/* ---------- Notes (façon Apple Notes / OneNote) : liste des notes à gauche, feuille blanche à droite ----------
   Mise en forme : gras, italique, souligné, barré, surligné, titres, listes à puces, numérotées et cochables.
   Raccourcis Google Docs : Ctrl/Cmd+B, I, U ; Ctrl/Cmd+Alt+1/2/3 titres, +0 texte normal ; Ctrl/Cmd+Shift+7 liste numérotée,
   +8 liste à puces, +9 liste cochable ; Alt+Shift+5 (ou Cmd+Shift+X) barré ; Ctrl/Cmd+\ efface la mise en forme.
   Markdown en début de ligne, suivi d'une espace : #, ##, ### titres ; - ou * puces ; 1. numérotée ; [] ou [ ] case à cocher. */
var MEMO_IC_UNUSED='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h9l4 4V20a.5.5 0 0 1-.5.5h-12.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14.5 3.5V8h4.5M8.5 12h7M8.5 15.5h7M8.5 8.5h3"/></svg>';
function memos(){ var s=st(); s.memos=s.memos||[]; s.memos.forEach(function(m){ if(m.html&&m.html.indexOf("→")>=0) m.html=m.html.replace(/→/g,"⟶"); }); return s.memos; }
function memoById(id){ return memos().find(function(m){ return m.id===id; }); }
var MEMO_OK={H1:"h1",H2:"h2",H3:"h3",B:"b",STRONG:"b",I:"i",EM:"i",U:"u",S:"s",STRIKE:"s",DEL:"s",MARK:"mark",UL:"ul",OL:"ol",LI:"li",DIV:"div",P:"div",BR:"br",BLOCKQUOTE:"blockquote"};
function memoClean(html){
  var box=document.createElement("div"); box.innerHTML=html||"";
  (function walk(n){
    Array.prototype.slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3) return;
      if(c.nodeType!==1){ c.remove(); return; }
      walk(c);
      var stl=c.getAttribute("style")||"", tag=MEMO_OK[c.tagName], wrap=[];
      if(/font-weight\s*:\s*(bold|[6-9]00)/i.test(stl) && tag!=="b" && !/^h\d/.test(tag||"")) wrap.push("b");
      if(/font-style\s*:\s*italic/i.test(stl)) wrap.push("i");
      if(/text-decoration[^;]*underline/i.test(stl)) wrap.push("u");
      if(/text-decoration[^;]*line-through/i.test(stl)) wrap.push("s");
      if(/background(-color)?\s*:\s*(?!transparent|rgba\(0, 0, 0, 0\)|initial|inherit)[^;]+/i.test(stl) && tag!=="mark") wrap.push("mark");
      var out;
      if(tag){ out=document.createElement(tag); if(tag==="ul" && c.classList.contains("chk")) out.className="chk"; if(tag==="li" && c.getAttribute("data-done")==="1") out.setAttribute("data-done","1"); while(c.firstChild) out.appendChild(c.firstChild); }
      else { out=document.createDocumentFragment(); while(c.firstChild) out.appendChild(c.firstChild); }
      wrap.forEach(function(w){ var e=document.createElement(w); e.appendChild(out); out=e; });
      c.parentNode.replaceChild(out,c);
    });
  })(box);
  return box.innerHTML;
}
function memoLines(m){ var d=document.createElement("div"); d.innerHTML=String(m.html||"").replace(/<br\s*\/?>/gi,"\n").replace(/<\/(h1|h2|h3|div|li|blockquote)>/gi,"\n"); return (d.textContent||"").split("\n").map(function(x){ return x.trim(); }).filter(Boolean); }
function memoTitle(m){ return memoLines(m)[0]||"Nouvelle note"; }
function memoWhen(t){ if(!t) return ""; var d=new Date(t), td=iso(today()), di=iso(d); if(di===td) return pad(d.getHours())+":"+pad(d.getMinutes()); if(di===iso(addDays(today(),-1))) return "Hier"; return d.getDate()+" "+["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][d.getMonth()]+(d.getFullYear()!==today().getFullYear()?" "+d.getFullYear():""); }
function memoSorted(){ var q=norm(S.memoQ||""); return memos().slice().filter(function(m){ return !q || norm(memoLines(m).join(" ")).indexOf(q)>=0; }).sort(function(a,b){ return (b.pin?1:0)-(a.pin?1:0) || String(b.updated).localeCompare(String(a.updated)); }); }
function memoListHTML(){
  var L=memoSorted(), cur=S.memoId;
  if(!L.length) return '<div class="memo-empty small muted">'+(S.memoQ?"Aucune note ne contient « "+esc(S.memoQ)+" ».":"Aucune note pour l'instant.")+'</div>';
  return L.map(function(m){ var ln=memoLines(m), todo=(String(m.html).match(/<li(?! data-done="1")[^>]*>/g)||[]).length, chk=/class="chk"/.test(m.html||"");
    var left=chk?(String(m.html).match(/<ul class="chk">[\s\S]*?<\/ul>/g)||[]).join("").split("<li").length-1-(String(m.html).match(/<li data-done="1"/g)||[]).length:0;
    return '<button class="memo-it'+(m.id===cur?" on":"")+'" data-a="memoopen" data-id="'+m.id+'" data-key="mi-'+m.id+'"><b>'+(m.pin?'<span class="memo-pin" aria-label="Épinglée">●</span> ':'')+esc(ln[0]||"Nouvelle note")+'</b><span class="memo-sub"><span>'+memoWhen(m.updated)+'</span> '+esc((ln[1]||"Pas d'autre texte").slice(0,70))+'</span>'+(left>0?'<span class="memo-left">'+left+' à faire</span>':'')+'</button>'; }).join("");
}
var MEMO_BTNS=[["bold","<b>G</b>","Gras (Ctrl/Cmd+B)"],["italic","<i>I</i>","Italique (Ctrl/Cmd+I)"],["underline","<u>S</u>","Souligné (Ctrl/Cmd+U)"],["strikeThrough","<s>ab</s>","Barré (Alt+Maj+5)"],["mark",'<span class="rte-hl">Surligner</span>',"Surligner"],
  ["h1","Titre","Titre (# puis espace, ou Ctrl/Cmd+Alt+1)"],["h2","Sous-titre","Sous-titre (## puis espace, ou Ctrl/Cmd+Alt+2)"],["h3","Intertitre","Intertitre (### puis espace)"],
  ["chk",'<span class="memo-bub"></span>Cases',"Liste cochable ([] puis espace, ou Ctrl/Cmd+Maj+9)"],["ul","• Puces","Liste à puces (- puis espace, ou Ctrl/Cmd+Maj+8)"],["ol","1. Liste","Liste numérotée (1. puis espace, ou Ctrl/Cmd+Maj+7)"],["clear","Effacer","Effacer la mise en forme (Ctrl/Cmd+\\)"]];
function vMemo(){
  var L=memoSorted(); if(S.memoId && !memoById(S.memoId)) S.memoId=null;
  var wide=window.innerWidth>=760; if(wide && !S.memoId && L.length) S.memoId=L[0].id;
  var m=S.memoId?memoById(S.memoId):null, mobileOpen=!wide && m;
  var h='<div class="memo'+(mobileOpen?" open":"")+'"><aside class="memo-side"><div class="memo-side-h"><h1>Notes</h1><button class="icon-btn" data-a="memonew" aria-label="Nouvelle note" title="Nouvelle note">'+I.plus+'</button></div>'+
    '<input class="field memo-q" id="memo-q" type="search" placeholder="Rechercher" value="'+esc(S.memoQ||"")+'" autocomplete="off"><div class="memo-list" id="memo-list">'+memoListHTML()+'</div></aside>';
  if(!m) return h+'<section class="memo-main memo-none"><div class="empty"><b>Aucune note ouverte</b>Crée une note avec le bouton +.<div style="margin-top:12px"><button class="btn primary sm" data-a="memonew">Nouvelle note</button></div></div></section></div>';
  h+='<section class="memo-main"><div class="memo-bar"><button class="link-btn memo-back" data-a="memoback">'+I.left+' Notes</button><div class="memo-tools" role="toolbar" aria-label="Mise en forme">'+MEMO_BTNS.map(function(b){ return '<button type="button" class="rte-b" data-memo="'+b[0]+'" title="'+b[2]+'" aria-label="'+b[2]+'">'+b[1]+'</button>'; }).join("")+'</div>'+
    '<div class="memo-acts"><span class="small muted memo-date">'+esc(memoWhen(m.updated))+'</span><button class="icon-btn" data-a="memopin" title="'+(m.pin?"Désépingler":"Épingler en haut")+'" aria-label="Épingler">'+(m.pin?"★":"☆")+'</button><button class="icon-btn del-btn" data-a="memodel" title="Supprimer la note" aria-label="Supprimer la note">'+I.trash+'</button></div></div>'+
    '<div class="memo-ed" id="memo-ed" contenteditable="true" spellcheck="true" autocorrect="off" data-keep="memo" data-note="'+m.id+'" role="textbox" aria-multiline="true" aria-label="Note">'+(m.html||"<h1><br></h1>")+'</div></section></div>';
  return h;
}
function memoNew(){
  var m={id:uid("memo"),html:"<h1><br></h1>",created:new Date().toISOString(),updated:new Date().toISOString()};
  memos().unshift(m); S.memoId=m.id; S.memoQ=""; save(); render();
  setTimeout(function(){ var ed=document.getElementById("memo-ed"); if(ed){ ed.focus(); var r=document.createRange(); r.selectNodeContents(ed.firstChild||ed); r.collapse(true); var s=getSelection(); s.removeAllRanges(); s.addRange(r); } },30);
}
var memoT=null;
function memoSaveNow(){
  var ed=document.getElementById("memo-ed"); if(!ed) return; var m=memoById(ed.getAttribute("data-note")); if(!m) return;
  var h=memoClean(ed.innerHTML); if(h===m.html) return;
  m.html=h; m.updated=new Date().toISOString(); save();
  var L=document.getElementById("memo-list"); if(L) L.innerHTML=memoListHTML();
  var dt=document.querySelector(".memo-date"); if(dt) dt.textContent=memoWhen(m.updated);
}
function memoSave(){ clearTimeout(memoT); memoT=setTimeout(memoSaveNow,350); }
/* listes */
function memoBlock(){ var s=getSelection(); if(!s.rangeCount) return null; var n=s.anchorNode; while(n && n.nodeType===3) n=n.parentNode; return n; }
function memoListOf(){ var n=memoBlock(); while(n && n.id!=="memo-ed"){ if(n.tagName==="UL"||n.tagName==="OL") return n; n=n.parentNode; } return null; }
function memoCmd(c){
  var ed=document.getElementById("memo-ed"); if(!ed) return; if(!ed.contains(getSelection().anchorNode)) ed.focus();
  try{ document.execCommand("styleWithCSS",false,false); document.execCommand("defaultParagraphSeparator",false,"div"); }catch(e){}
  if(c==="h1"||c==="h2"||c==="h3"){ var b=memoBlock(); var cur=b&&b.closest&&b.closest("h1,h2,h3"); document.execCommand("formatBlock",false,cur&&cur.tagName.toLowerCase()===c?"div":c); }
  else if(c==="p") document.execCommand("formatBlock",false,"div");
  else if(c==="ul"||c==="chk"){
    var l=memoListOf();
    if(l && l.tagName==="UL"){ if(c==="chk" && !l.classList.contains("chk")){ l.classList.add("chk"); } else if(c==="ul" && l.classList.contains("chk")){ l.classList.remove("chk"); } else document.execCommand("insertUnorderedList"); }
    else { document.execCommand("insertUnorderedList"); var l2=memoListOf(); if(l2 && c==="chk") l2.classList.add("chk"); if(l2 && c==="ul") l2.classList.remove("chk"); }
  }
  else if(c==="ol") document.execCommand("insertOrderedList");
  else if(c==="mark"){ var n=memoBlock(), mk=n&&n.closest&&n.closest("mark");
    if(mk){ var p=mk.parentNode; while(mk.firstChild) p.insertBefore(mk.firstChild,mk); p.removeChild(mk); }
    else { document.execCommand("styleWithCSS",false,true); document.execCommand("hiliteColor",false,"rgb(255, 229, 143)"); document.execCommand("styleWithCSS",false,false); } }
  else if(c==="clear"){ document.execCommand("removeFormat"); var n2=memoBlock(), mk2=n2&&n2.closest&&n2.closest("mark"); if(mk2){ var p2=mk2.parentNode; while(mk2.firstChild) p2.insertBefore(mk2.firstChild,mk2); p2.removeChild(mk2); } }
  else document.execCommand(c);
  memoSave(); memoState();
}
function memoState(){
  var bar=document.querySelector(".memo-tools"); if(!bar) return;
  ["bold","italic","underline","strikeThrough"].forEach(function(c){ var x=bar.querySelector('[data-memo="'+c+'"]'); if(x) try{ x.classList.toggle("on",document.queryCommandState(c)); }catch(e){} });
  var b=memoBlock(), l=memoListOf();
  ["h1","h2","h3"].forEach(function(t){ var x=bar.querySelector('[data-memo="'+t+'"]'); if(x) x.classList.toggle("on",!!(b&&b.closest&&b.closest(t))); });
  var on={chk:!!(l&&l.classList.contains("chk")), ul:!!(l&&l.tagName==="UL"&&!l.classList.contains("chk")), ol:!!(l&&l.tagName==="OL"), mark:!!(b&&b.closest&&b.closest("mark"))};
  Object.keys(on).forEach(function(k){ var x=bar.querySelector('[data-memo="'+k+'"]'); if(x) x.classList.toggle("on",on[k]); });
}
/* flèches : « --> » donne ⟶ (flèche longue), « -> » reste tel quel (y compris si le clavier du système l'a déjà transformé) */
function memoArrow(e_sys){
  var s=getSelection(); if(!s.rangeCount || !s.isCollapsed) return;
  var node=s.anchorNode, off=s.anchorOffset; if(!node || node.nodeType!==3) return;
  var t=node.textContent, b=t.slice(Math.max(0,off-3),off), rep=null, n=0;
  if(/-->$/.test(b)){ rep="⟶"; n=3; }
  else if(/[-—–][→⟶]$/.test(b)||/[—–]>$/.test(b)){ rep="⟶"; n=2; }   /* clavier qui a déjà converti « -> » ou « -- » */
  else if(/[→⟶]$/.test(b)&&!/[-—–][→⟶]$/.test(b)&&e_sys){ rep="->"; n=1; }     /* « -> » transformé par le système : on le remet */
  if(!rep) return;
  node.textContent=t.slice(0,off-n)+rep+t.slice(off);
  var r=document.createRange(), p=off-n+rep.length; r.setStart(node,p); r.collapse(true); s.removeAllRanges(); s.addRange(r);
}
/* markdown en début de ligne */
function memoMarkdown(ed){
  var s=getSelection(); if(!s.rangeCount || !s.isCollapsed) return false;
  var node=s.anchorNode, off=s.anchorOffset; if(!node || node.nodeType!==3) return false;
  var before=node.textContent.slice(0,off), blk=node.parentNode;
  while(blk && blk!==ed && !/^(DIV|H1|H2|H3|LI|P|BLOCKQUOTE)$/.test(blk.tagName)) blk=blk.parentNode;
  /* le texte doit être en tout début de bloc */
  var r0=document.createRange(); r0.selectNodeContents(blk||ed); r0.setEnd(node,off); var head=r0.toString().replace(/ /g," ");
  var m=head.match(/^(#{1,3}|[-*]|1[.)]|\[ ?\]|\[x\]) $/i); if(!m) return false;
  var del=document.createRange(); del.setStart(r0.startContainer,r0.startOffset); del.setEnd(node,off); s.removeAllRanges(); s.addRange(del); document.execCommand("delete");
  var k=m[1].toLowerCase();
  if(k[0]==="#") memoCmd("h"+k.length); else if(k==="-"||k==="*") memoCmd("ul"); else if(/^1/.test(k)) memoCmd("ol"); else { memoCmd("chk"); if(k==="[x]"){ var li=memoBlock(); li=li&&li.closest&&li.closest("li"); if(li) li.setAttribute("data-done","1"); } }
  return true;
}
(function(){
  document.addEventListener("mousedown",function(e){ if(e.target.closest && e.target.closest("[data-memo]")) e.preventDefault(); });
  document.addEventListener("click",function(e){ var b=e.target.closest && e.target.closest("[data-memo]"); if(!b) return; e.preventDefault(); memoCmd(b.getAttribute("data-memo")); });
  /* cocher une bulle : clic dans la marge gauche de la ligne */
  document.addEventListener("pointerdown",function(e){
    var li=e.target.closest && e.target.closest("#memo-ed ul.chk > li"); if(!li) return;
    var x=e.clientX-li.getBoundingClientRect().left; if(x>26) return;
    e.preventDefault(); li.setAttribute("data-done",li.getAttribute("data-done")==="1"?"0":"1"); if(li.getAttribute("data-done")==="0") li.removeAttribute("data-done");
    li.classList.add("pop"); setTimeout(function(){ li.classList.remove("pop"); },300); memoSave();
  });
  document.addEventListener("input",function(e){
    var ed=e.target; if(!ed || ed.id!=="memo-ed"){ if(e.target && e.target.id==="memo-q"){ S.memoQ=e.target.value; var L=document.getElementById("memo-list"); if(L) L.innerHTML=memoListHTML(); } return; }
    if(e.inputType==="insertText" && e.data===" ") memoMarkdown(ed);
    if((e.inputType==="insertText"&&e.data&&/[>→⟶]$/.test(e.data))||e.inputType==="insertReplacementText") memoArrow(true);
    /* une nouvelle ligne dans une liste cochable n'hérite pas de la coche */
    if(e.inputType==="insertParagraph"){ var li=memoBlock(); li=li&&li.closest&&li.closest("li"); if(li && !li.textContent.trim()) li.removeAttribute("data-done"); }
    if(!ed.firstChild){ ed.innerHTML="<div><br></div>"; }
    memoSave();
  });
  document.addEventListener("keydown",function(e){
    var ed=document.getElementById("memo-ed"); if(!ed || document.activeElement!==ed) return;
    var mod=e.ctrlKey||e.metaKey, c=e.code;
    if(mod && e.altKey && /^Digit[0-3]$/.test(c)){ e.preventDefault(); memoCmd(c==="Digit0"?"p":"h"+c.slice(-1)); return; }
    if(mod && e.shiftKey && c==="Digit7"){ e.preventDefault(); memoCmd("ol"); return; }
    if(mod && e.shiftKey && c==="Digit8"){ e.preventDefault(); memoCmd("ul"); return; }
    if(mod && e.shiftKey && c==="Digit9"){ e.preventDefault(); memoCmd("chk"); return; }
    if((e.altKey && e.shiftKey && c==="Digit5") || (e.metaKey && e.shiftKey && c==="KeyX")){ e.preventDefault(); memoCmd("strikeThrough"); return; }
    if(mod && (c==="Backslash" || e.key==="\\")){ e.preventDefault(); memoCmd("clear"); return; }
    if(mod && e.shiftKey && c==="KeyH"){ e.preventDefault(); memoCmd("mark"); return; }
    if(e.key==="Tab"){ var l=memoListOf(); if(l){ e.preventDefault(); document.execCommand(e.shiftKey?"outdent":"indent"); memoSave(); } }
  });
  document.addEventListener("selectionchange",function(){ if(document.activeElement && document.activeElement.id==="memo-ed") memoState(); });
  document.addEventListener("paste",function(e){ var ed=e.target.closest && e.target.closest("#memo-ed"); if(!ed) return; e.preventDefault(); var t=(e.clipboardData||window.clipboardData).getData("text/plain"); document.execCommand("insertText",false,t); });
  window.addEventListener("beforeunload",memoSaveNow); document.addEventListener("visibilitychange",function(){ if(document.hidden) memoSaveNow(); });
})();
