/* Fichiers déposés (stockage Supabase privé « fichiers ») et analyse par Gemini :
   - TD, dossiers d'exercices, DM (+ corrigé) → liste des exercices avec temps estimé ;
   - cours → définitions, propriétés, théorèmes… recopiés tels quels, pour les quiz. */
var Files = (function(){
  var BUCKET="fichiers", running={};
  function sb(){ return (typeof Sync!=="undefined" && Sync.client && Sync.user())? Sync.client() : null; }
  function S(){ var s=Store.get(); s.files=s.files||{}; s.mathsEx=s.mathsEx||{}; s.mathsCours=s.mathsCours||{}; return s; }
  function clean(n){ return String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9._-]+/g,"_").slice(-80); }
  function mimeOf(f){ if(f.type) return f.type; var e=(f.name.split(".").pop()||"").toLowerCase(); return {pdf:"application/pdf",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",heic:"image/heic",txt:"text/plain"}[e]||"application/octet-stream"; }
  function upload(file, meta){
    var c=sb(); if(!c) return Promise.reject(new Error("Connecte-toi d'abord (Plus → Compte)."));
    if(!file.size) return Promise.reject(new Error("« "+file.name+" » est vide (0 octet) : il n'est sans doute pas téléchargé sur cet appareil (iCloud, Drive…). Ouvre-le une fois pour le télécharger, puis redépose-le."));
    if(file.size>50*1024*1024) return Promise.reject(new Error("« "+file.name+" » dépasse 50 Mo, la limite de ton espace Supabase : compresse le PDF puis redépose-le."));
    var id=uid("f"), path=Sync.user().id+"/"+(meta.sub||"autre")+"/"+id+"-"+clean(file.name);
    return c.storage.from(BUCKET).upload(path,file,{contentType:mimeOf(file),upsert:false}).then(function(r){
      if(r.error) throw new Error(/bucket/i.test(r.error.message||"")?"Espace « fichiers » absent : lance le script fichiers.sql dans Supabase.":r.error.message);
      var f={id:id, sub:meta.sub, kind:meta.kind, chap:meta.chap||"", name:file.name, label:meta.label||"", path:path, mime:mimeOf(file), size:file.size, at:new Date().toISOString(), pair:meta.pair||null, target:meta.target||null, due:meta.due||null, status:"stored"};
      S().files[id]=f; Store.save(); return f;
    });
  }
  var BUSY=/503|high demand|overload|surcharg|satur|429|quota|UNAVAILABLE|546|WORKER|ressources|trop lent|timed? ?out|Failed to fetch|NetworkError/i, timers={};
  function schedule(id){ var f=S().files[id]; if(!f||f.status!=="retry"||timers[id]) return; var ms=Math.max(1000,new Date(f.retryAt).getTime()-Date.now());
    timers[id]=setTimeout(function(){ delete timers[id]; var g=S().files[id]; if(g && g.status==="retry" && sb()) analyze(id).then(function(){ if(window.__toast) window.__toast("Analyse terminée : "+g.name); if(typeof Plan!=="undefined") Plan.invalidate(); if(window.__prepaRefresh) window.__prepaRefresh(); },function(){}); },ms); }
  /* au démarrage : reprendre les analyses en attente de nouvel essai */
  setTimeout(function(){ var s=S(); Object.keys(s.files).forEach(function(k){ var f=s.files[k];
    if(f.status==="err" && BUSY.test(f.err||"") && (f.tries||0)<5){ f.status="retry"; f.tries=(f.tries||0)+1; f.retryAt=new Date(Date.now()+60000).toISOString(); f.err=""; }
    if(f.status==="retry") schedule(k); }); Store.save(); emit(); },3000);
  function analysable(f){ return f && f.sub==="maths" && ["cours","td","exos","dm"].indexOf(f.kind)>=0; }
  /* Recueil des TD de l'autre classe pour toute l'année (kind « tdannee ») : rien n'est affiché d'avance.
     À chaque nouveau chapitre en cours, une « tranche » (TD virtuel) est créée avec les seuls exercices de ce chapitre. */
  function norm(x){ return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim(); }
  function syncYear(chap){
    var s=S(), out=[]; if(!chap || !sb()) return out;
    Object.keys(s.files).map(function(k){ return s.files[k]; }).filter(function(f){ return f.kind==="tdannee"; }).forEach(function(P){
      P.chaps=P.chaps||[]; if(P.chaps.some(function(c){ return norm(c)===norm(chap); })) return;
      P.chaps.push(chap);
      var vid=P.id+"~"+P.chaps.length, d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+13);
      s.files[vid]={id:vid, sub:"maths", kind:"td", chap:chap, name:"TD de l'autre classe", label:"", path:P.path, mime:P.mime, size:0, at:new Date().toISOString(), parent:P.id, virtual:true,
        target:iso(d), status:"stored"};
      Store.save(); out.push(analyze(vid).catch(function(){}));
    });
    if(out.length) emit();
    return out;
  }
  function analyze(id, onStep){
    var s=S(), f=s.files[id]; if(!f) return Promise.reject(new Error("Fichier introuvable."));
    if(f.kind==="corrige"){ return f.pair? analyze(f.pair,onStep) : Promise.resolve(); }
    if(!analysable(f)) return Promise.resolve();
    if(running[id]) return running[id];
    if(timers[id]){ clearTimeout(timers[id]); delete timers[id]; }
    f.status="analyse"; f.err=""; Store.save(); emit();
    var p;
    if(f.kind==="cours"){
      var items=[], chap="";
      var up={}, total=0;
      var step=function(k){ return Sync.invoke({mode:"doc",kind:"cours",chap:f.chap,chunk:k,chunks:total||undefined,files:[{path:f.path,name:f.name,mime:f.mime,role:"cours",uri:up.uri,umime:up.umime}]}).then(function(r){
        if(r.uri){ up.uri=r.uri; up.umime=r.umime; } total=total||r.chunks||1;
        items=items.concat((r.items||[]).filter(function(x){ return x && x.enonce; })); chap=chap||r.chapitre;
        f.progress=Math.round((k+1)/total*100); Store.save(); emit(); if(onStep) onStep(f);
        if(k+1<total && k<40) return step(k+1);
      }); };
      p=step(0).then(function(){ S().mathsCours[id]={chap:f.chap||chap, items:items, at:new Date().toISOString()}; f.n=items.length; setTimeout(titles,500); });
    } else {
      var corr=Object.keys(s.files).map(function(k){ return s.files[k]; }).filter(function(x){ return x.kind==="corrige" && (x.pair===id || (f.parent && x.pair===f.parent)); });
      var list=[{path:f.path,name:f.name,mime:f.mime,role:"enonce"}].concat(corr.slice(0,2).map(function(x){ return {path:x.path,name:x.name,mime:x.mime,role:"corrige"}; }));
      p=Sync.invoke({mode:"doc",kind:f.kind==="dm"?"dm":"exos",chap:f.chap,only:f.parent?f.chap:undefined,files:list}).then(function(r){
        /* tranche d'un recueil annuel : une fonction Gemini pas encore redéployée renverrait TOUS les exercices de l'année */
        if(f.parent && r.only!==f.chap) throw new Error("Redéploie la fonction « gemini » dans Supabase : elle ne sait pas encore extraire un seul chapitre du recueil.");
        var old=(S().mathsEx[id]||{}).exos||[];
        S().mathsEx[id]={chap:f.chap||r.chapitre||"", exos:(r.exercices||[]).map(function(e,i){ var o=old[i]; if(o && o.num===e.num && o.perso) e.minutes=o.minutes, e.perso=true; return e; }), corrige:!!r.corrige, at:new Date().toISOString()};
        f.n=(r.exercices||[]).length; f.corrige=!!r.corrige;
        if(f.kind==="dm") dmTask(f);
      });
    }
    running[id]=p.then(function(){ f.status="ok"; f.progress=100; f.tries=0; delete f.retryAt; Store.save(); delete running[id]; emit(); return f; },
      function(e){ var msg=String(e&&e.message||e);
        /* Gemini saturé (503, 429, surcharge, coupure) : nouvel essai automatique plus tard, jusqu'à 5 fois (2, 5, 15, 30, 60 min) */
        if(BUSY.test(msg) && (f.tries||0)<5){ var w=[2,5,15,30,60][f.tries||0]; f.tries=(f.tries||0)+1; f.status="retry"; f.retryAt=new Date(Date.now()+w*60000).toISOString(); f.err=""; Store.save(); delete running[id]; emit(); schedule(id); throw new Error("Gemini est saturé : nouvel essai automatique dans "+w+" min."); }
        f.status="err"; f.err=msg.slice(0,300); Store.save(); delete running[id]; emit(); throw e; });
    return running[id];
  }
  /* DM : une tâche « DM » (découpée jeudi, vendredi, dimanche), durée = somme des exercices */
  function dmTask(f){
    var s=S(), ex=(s.mathsEx[f.id]||{}).exos||[], tot=ex.reduce(function(a,e){ return a+(e.minutes||30); },0)||240;
    var t=s.tasks.find(function(x){ return x.file===f.id; });
    if(!t){ t={id:uid("t"),title:"DM de maths"+(f.label?" · "+f.label:""),sub:"maths",type:"DM",action:"dm",due:f.due,prio:2,done:false,created:new Date().toISOString(),progress:0,spent:0,file:f.id}; s.tasks.push(t); }
    t.dur=Math.round(tot*1.1); t.due=f.due||t.due;
  }
  function open(id){
    var f=S().files[id], c=sb(); if(!f||!c) return;
    var w=window.open("","_blank");
    c.storage.from(BUCKET).createSignedUrl(f.path,3600).then(function(r){ if(r.error){ if(w) w.close(); if(window.__toast) window.__toast(r.error.message); return; } if(w) w.location=r.data.signedUrl; else location.href=r.data.signedUrl; });
  }
  function remove(id){
    var s=S(), f=s.files[id]; if(!f) return;
    var c=sb(); if(c && !f.virtual) c.storage.from(BUCKET).remove([f.path]).then(function(){});
    if(f.kind==="tdannee") Object.keys(s.files).forEach(function(k){ if(s.files[k].parent===id){ delete s.files[k]; delete s.mathsEx[k]; } });
    delete s.files[id]; delete s.mathsEx[id]; delete s.mathsCours[id];
    Object.keys(s.files).forEach(function(k){ if(s.files[k].pair===id) s.files[k].pair=null; });
    s.tasks=s.tasks.filter(function(t){ return t.file!==id || t.done; });
    Store.save(); emit();
  }
  /* titres descriptifs des énoncés (« Définition de la fonction de répartition »…) pour les quiz */
  var titling=null;
  var TPROMPT="Pour chaque énoncé de cours de maths (prépa ECG2) ci-dessous, écris un TITRE court qui nomme ce que l'énoncé définit, ou le nom du théorème ou de la propriété ; s'il n'a pas de nom, ce qu'il permet de montrer ou ce qu'il caractérise. Modèles : « Définition de la somme de deux sous-espaces vectoriels », « Théorème du rang », « Caractérisation d'une somme directe », « Propriété : linéarité de l'espérance ». Ne recopie jamais un simple numéro (pas de « Définition 2.1.1 »). Ne révèle pas le contenu de l'énoncé. Réponds UNIQUEMENT avec une ligne par énoncé, au format exact : numéro|titre\n\n";
  function askTitles(part){
    var prompt=TPROMPT+part.map(function(x,j){ return j+"|"+x.it.type+" « "+x.it.nom+" » (partie : "+(x.it.section||"")+") : "+String(x.it.enonce).slice(0,300).replace(/\s+/g," "); }).join("\n");
    return Sync.invoke({mode:"chat",context:"",messages:[{role:"user",text:prompt}]}).then(function(r){
      var got=0;
      String(r&&r.text||"").split(/\n/).forEach(function(l){ var m=l.replace(/^[\s*\-`]+/,"").match(/^\[?(\d+)\]?\s*[|:)\-–]\s*(.+)$/); if(!m) return; var x=part[+m[1]], t=m[2].replace(/^["«\s]+|["»\s]+$/g,"").trim(); if(x && t && !/^(d[ée]finition|th[ée]or[èe]me|propri[ée]t[ée]|proposition|lemme|corollaire)\s*[\d.]+$/i.test(t)){ x.it.titre=t.slice(0,120); got++; } });
      part.forEach(function(x){ if(!x.it.titre) x.it.titreTry=(x.it.titreTry||0)+1; });
      Store.save(); emit(); return got;
    },function(){ part.forEach(function(x){ x.it.titreTry=(x.it.titreTry||0)+1; }); Store.save(); return 0; });
  }
  function missing(){ var s=S(), todo=[]; Object.keys(s.mathsCours).forEach(function(fid){ (s.mathsCours[fid].items||[]).forEach(function(it,i){ if(!it.titre && (it.titreTry||0)<4) todo.push({fid:fid,i:i,it:it}); }); }); return todo; }
  function titles(){
    if(titling || !sb()) return titling||Promise.resolve();
    var todo=missing(); if(!todo.length) return Promise.resolve();
    var batch=function(k){ var part=todo.slice(k,k+8); if(!part.length) return Promise.resolve(); return askTitles(part).then(function(){ return batch(k+8); }); };
    titling=batch(0).then(function(){ titling=null; },function(){ titling=null; });
    return titling;
  }
  /* un seul énoncé, tout de suite (affiché dans le quiz) */
  function titleOne(fid,i){ var it=((S().mathsCours[fid]||{}).items||[])[i]; if(!it||it.titre||!sb()) return Promise.resolve(); return askTitles([{fid:fid,i:i,it:it}]); }
  var ls=[]; function emit(){ ls.forEach(function(f){ try{ f(); }catch(e){} }); }
  function of(sub){ var s=S(); return Object.keys(s.files).map(function(k){ return s.files[k]; }).filter(function(f){ return f.sub===sub; }).sort(function(a,b){ return b.at.localeCompare(a.at); }); }
  return {syncYear:syncYear, titles:titles, titleOne:titleOne, upload:upload, analyze:analyze, analysable:analysable, open:open, remove:remove, of:of, on:function(f){ ls.push(f); }, busy:function(id){ return !!running[id]; }};
})();
