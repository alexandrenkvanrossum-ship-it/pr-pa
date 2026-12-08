/* Annales de maths approfondies (base de BJAPP, d'après le répertoire Major Prépa) et sujets de colle de BJcolle.
   - Ann : 984 exercices (écrits 2000-2026, oraux HEC/ESCP, DS de Ginette), faisabilité selon le calendrier
     des chapitres, pertinence sur 100, suivi par exercice.
   - Colles : sujets de colle de maths (PDF déposés sur BJcolle), programme de colle par quinzaine,
     deux sujets proposés chaque vendredi pour le trinôme du vendredi suivant. */
var Ann = (function(){
  var EPS = {
    EML:{s:"emlyon",n:"emlyon",m:"EM",c:"pink",full:"Maths emlyon"},
    EDHEC:{s:"EDHEC",n:"EDHEC",m:"ED",c:"green",full:"Maths EDHEC"},
    ECRI:{s:"Ecricome",n:"Ecricome",m:"EC",c:"teal",full:"Maths Ecricome"},
    HE:{s:"Maths I",n:"Maths I HEC/ESSEC",m:"I",c:"indigo",full:"Maths I HEC/ESSEC (depuis 2019)"},
    M2:{s:"Maths II",n:"Maths II HEC/ESCP",m:"II",c:"red",full:"Maths II HEC/ESCP"},
    HEC:{s:"HEC ≤ 2018",n:"HEC",m:"H",c:"brown",full:"Maths I HEC (2000 à 2018)"},
    ESSEC:{s:"ESSEC ≤ 2018",n:"ESSEC",m:"S",c:"yellow",full:"Maths I ESSEC (2000 à 2018)"},
    OH:{s:"Oral HEC",n:"Oral HEC",m:"OH",c:"blue",full:"Oral de maths HEC"},
    OE:{s:"Oral ESCP",n:"Oral ESCP",m:"OE",c:"purple",full:"Oral de maths ESCP"},
    DS:{s:"DS Ginette",n:"DS Ginette",m:"G",c:"gray",full:"Devoirs de Ginette"},
    ESCPW:{s:"ESCP ≤ 2005",n:"ESCP écrit",m:"EP",c:"purple",full:"Maths ESCP écrit (1996 à 2005)"},
    ESSEC2:{s:"ESSEC II ≤ 2005",n:"ESSEC II",m:"S2",c:"yellow",full:"Maths II ESSEC (1996 à 2005), très probas"}
  };
  var EP_ORDER=["EML","EDHEC","ECRI","HE","M2","HEC","ESSEC","ESSEC2","ESCPW"], OEP_ORDER=["OH","OE"];
  var LBL={e1:"Exercice 1",e2:"Exercice 2",e3:"Exercice 3",p:"Problème",p1:"Problème 1",p2:"Problème 2",p3:"Problème 3",p4:"Problème 4",s:"Sujet complet",ex:"Exercice principal",qsp:"Question sans préparation",sj:"Exercice",ds:"Devoir"};
  var DIFF={f:{n:"Facile",c:"green",o:1},m:{n:"Moyen",c:"orange",o:2},d:{n:"Difficile",c:"red",o:3},td:{n:"Très difficile",c:"purple",o:4}};
  var DOM={A:{n:"Analyse",g:"∫"},L:{n:"Algèbre",g:"λ"},P:{n:"Probabilités",g:"Ω"}};
  /* chapitres : 1re année, puis 2e année avec les dates de la progression (corrigeables à la main) */
  var CHL=[
    {id:"A1",n:"Suites et séries",y:1,d:"A"},{id:"A2",n:"Fonctions, DL, Taylor",y:1,d:"A"},{id:"A3",n:"Intégration",y:1,d:"A"},
    {id:"L1",n:"Algèbre linéaire, polynômes",y:1,d:"L"},{id:"P1",n:"Probabilités discrètes",y:1,d:"P"},
    {id:"C0",k:0,n:"Intégrales généralisées",y:2,d:"A",a:"2026-09-07",b:"2026-09-25",demo:"IPP et changement de variable sur intervalle quelconque"},
    {id:"C1",k:1,n:"Variables aléatoires à densité",y:2,d:"P",a:"2026-09-21",b:"2026-10-16",demo:"Positivité de l'espérance, König-Huygens, V(aX+b), stabilité affine, convergence de Γ(x)"},
    {id:"C2",k:2,n:"Compléments d'algèbre linéaire",y:2,d:"L",a:"2026-10-12",b:"2026-11-06",demo:"Invariance de la trace par changement de base"},
    {id:"C3",k:3,n:"Diagonalisation",y:2,d:"L",a:"2026-11-02",b:"2026-11-20",demo:"Valeurs propres des matrices triangulaires, famille libre de vecteurs propres, somme directe des sous-espaces propres, projecteurs diagonalisables"},
    {id:"C4",k:4,n:"Variables aléatoires discrètes",y:2,d:"P",a:"2026-11-16",b:"2026-12-04",demo:"Loi d'une somme indépendante, stabilité binomiale/Poisson, Huygens pour la covariance, V(X+Y)"},
    {id:"C5",k:5,n:"Algèbre bilinéaire",y:2,d:"L",a:"2026-11-30",b:"2027-01-08",demo:"Cauchy-Schwarz et cas d'égalité, complétion en b.o.n., (F⊥)⊥ = F, théorème de minimisation"},
    {id:"C6",k:6,n:"Endomorphismes symétriques",y:2,d:"L",a:"2027-01-04",b:"2027-01-15",demo:"Projecteur orthogonal ⇔ symétrique, orthogonalité des sous-espaces propres, stabilité de l'orthogonal"},
    {id:"C7",k:7,n:"Fonctions de plusieurs variables",y:2,d:"A",a:"2027-01-18",b:"2027-02-05",demo:"Bornes atteintes, Schwarz, conditions d'ordre 1 et 2"},
    {id:"C8",k:8,n:"Optimisation sous contraintes linéaires",y:2,d:"A",a:"2027-02-01",b:"2027-02-12",demo:"Condition ∇f(a) ∈ Vect(∇gᵢ(a))"},
    {id:"C9",k:9,n:"Convergences de suites de VA",y:2,d:"P",a:"2027-02-08",b:"2027-02-28",demo:"Markov, Bienaymé-Tchebychev, loi faible des grands nombres"},
    {id:"C10",k:10,n:"Estimation",y:2,d:"P",a:"2027-02-24",b:"2027-03-12",demo:"Intervalles de confiance pour une Bernoulli (deux méthodes)"}
  ];
  var CH={}; CHL.forEach(function(c){ CH[c.id]=c; });
  var CH2=CHL.filter(function(c){ return c.y===2; });
  /* programme de colle de maths : un nouveau toutes les deux semaines (date = lundi où il commence) */
  var PROG=[
    {d:"2026-09-21",n:"Colle 1",t:"Révisions d'analyse et intégrales généralisées",main:["C0"],prev:["A1","A2","A3"]},
    {d:"2026-10-05",n:"Colle 2",t:"Variables aléatoires à densité",main:["C1"],prev:["C0"]},
    {d:"2026-11-02",n:"Colle 3",t:"Algèbre linéaire : 1re année et compléments (+ densités)",main:["C2","L1"],prev:["C1"]},
    {d:"2026-11-16",n:"Colle 4",t:"Algèbre linéaire et réduction",main:["C3"],prev:["C2","L1"]},
    {d:"2026-11-30",n:"Colle 5",t:"Variables et vecteurs aléatoires discrets",main:["C4"],prev:["C3"]},
    {d:"2026-12-14",n:"Pas de colle",t:"Concours blanc",main:["C4"],prev:["C3","C5"]},
    {d:"2027-01-04",n:"Colle 6",t:"Espaces euclidiens et endomorphismes symétriques",main:["C5","C6"],prev:["C3"]},
    {d:"2027-02-01",n:"Colle 7",t:"Fonctions de plusieurs variables, extrema (avec contraintes)",main:["C7","C8"],prev:["C6"]},
    {d:"2027-02-15",n:"Colle 8",t:"Convergences, estimation",main:["C9","C10"],prev:["C7"]}
  ];

  /* échéances de maths (DS de Ginette) avec les DS des promos précédentes à refaire avant */
  var ALL2=CH2.map(function(c){ return c.id; }), SEEN1=["A1","A2","A3","L1","P1"];
  var EVENTS=[
    {d:"2026-11-21",n:"DS 2",ds:["DS-2425-DST2","DS-2526-DST2"],ch:["C0","C1","C2","C3"],t:"Intégrales généralisées, v.a. à densité, algèbre linéaire (changement de base, trace), diagonalisation",prep:"DS 2 de 2024-25 et DST 2 de 2025-26, avec leurs rapports."},
    {d:"2026-12-16",n:"Concours blanc, épreuve 1",ds:["DS-2425-CB1","DS-2526-CB2"],ch:["C0","C1","C2","C3","C4","C5"],t:"Tout le programme vu jusqu'à mi-décembre + 1re année",prep:"Les deux concours blancs 2024-25 et 2025-26, en conditions réelles pendant la semaine du 7 décembre."},
    {d:"2026-12-17",n:"Concours blanc, épreuve 2",ds:["DS-2526-CB2","DS-2425-CB1"],ch:["C0","C1","C2","C3","C4","C5"],t:"Idem ; l'an dernier le sujet portait surtout sur les v.a. à densité (fonction génératrice des moments)",prep:"Les deux concours blancs, en conditions réelles."},
    {d:"2027-01-23",n:"DS 3",ds:["DS-2425-DST3","DS-2526-DST3"],ch:["C5","C6","C3"],t:"Espaces euclidiens, endomorphismes symétriques (+ réduction) ; l'an dernier : matrices normales",prep:"DS 3 bis 2024-25 et DST 3 2025-26."},
    {d:"2027-03-13",n:"DS 4",ds:["DS-2425-DST4","DS-2526-DS4"],ch:["C0","C1","C2","C3","C4","C5","C6","C7","C8","C9"],t:"Sujet type concours complet (l'an dernier : HEC-ESSEC 2019)",prep:"DS 4 2024-25 et le sujet HEC-ESSEC 2019, puis les écrits HEC 2025 corrigés."},
    {d:"2027-04-14",n:"Écrits BCE",approx:true,ch:ALL2,t:"Vers mi-avril, dates à vérifier",prep:"Sujets complets récents en conditions réelles."}
  ];
  var WEEKS=[
    {d:"2026-09-21",c:"Ch. 0 Intégrales généralisées → Ch. 1 v.a. à densité",k:"Colle 1 : révisions d'analyse + intégrales généralisées",dm:"DM 2 (21/09)",f:["C0","C1"]},
    {d:"2026-09-28",c:"Ch. 1 v.a. à densité",k:"Colle 1 (suite)",f:["C1"]},
    {d:"2026-10-05",c:"Ch. 1 (lois usuelles, loi γ)",k:"Colle 2 : v.a. à densité",dm:"DM 3 (05/10)",f:["C1"]},
    {d:"2026-10-12",c:"Fin ch. 1 → Ch. 2 Compléments d'algèbre linéaire",k:"Colle 2 (suite)",dm:"DM 4 (12/10)",f:["C1","C2"]},
    {d:"2026-10-19",vac:1,c:"Vacances de la Toussaint",k:"",f:["C0","C1"].concat(SEEN1)},
    {d:"2026-10-26",vac:1,c:"Vacances de la Toussaint",k:"",f:["C0","C1"].concat(SEEN1)},
    {d:"2026-11-02",c:"Ch. 2 (changement de base, trace) → Ch. 3 Diagonalisation",k:"Colle 3 : densité + algèbre linéaire 1A + compléments",dm:"DM 5 (02/11)",f:["C2","C3"]},
    {d:"2026-11-09",c:"Ch. 3 Diagonalisation",k:"Colle 3 (suite)",dm:"DM 6 (09/11)",f:["C3"]},
    {d:"2026-11-16",c:"Fin ch. 3 → Ch. 4 v.a. discrètes",k:"Colle 4 : algèbre linéaire + réduction",dm:"DM 7 (16/11)",ev:"DS 2 sam. 21/11",f:["C0","C1","C2","C3"]},
    {d:"2026-11-23",c:"Ch. 4 (couples, covariance)",k:"Colle 4 (suite)",f:["C4"]},
    {d:"2026-11-30",c:"Ch. 4 (vecteurs aléatoires) → Ch. 5 Algèbre bilinéaire",k:"Colle 5 : v.a. et vecteurs aléatoires discrets",dm:"DM 8 (30/11)",f:["C4","C5"]},
    {d:"2026-12-07",c:"Ch. 5 (produit scalaire, orthogonalité)",k:"Colle 5 (suite)",dm:"DM 9 (07/12)",f:["C5"],note:"Refais les deux concours blancs 2024-25 et 2025-26 en conditions réelles cette semaine."},
    {d:"2026-12-14",c:"Concours blanc",k:"Pas de colle",ev:"Concours blanc mer. 16 + jeu. 17/12",f:["C0","C1","C2","C3","C4","C5"]},
    {d:"2026-12-21",vac:1,c:"Vacances de Noël",k:"",f:["C0","C1","C2","C3","C4","C5"].concat(SEEN1)},
    {d:"2026-12-28",vac:1,c:"Vacances de Noël",k:"",f:["C0","C1","C2","C3","C4","C5"].concat(SEEN1)},
    {d:"2027-01-04",c:"Ch. 5 (projecteurs orthogonaux, matrices orthogonales) → Ch. 6",k:"Colle 6 : espaces euclidiens",dm:"DM 10 (04/01)",f:["C5"]},
    {d:"2027-01-11",c:"Ch. 6 Endomorphismes symétriques",k:"Colle 6 : euclidiens + endo. symétriques",dm:"DM 11 (11/01)",f:["C6"]},
    {d:"2027-01-18",c:"Ch. 7 Fonctions de plusieurs variables",k:"Colle 6 (suite)",dm:"DM 12 (≈18/01)",ev:"DS 3 sam. 23/01",f:["C5","C6","C3"]},
    {d:"2027-01-25",c:"Ch. 7 (C¹, C², hessienne)",k:"Colle 6 (suite)",f:["C7"]},
    {d:"2027-02-01",c:"Ch. 7 (extrema) → Ch. 8 Optimisation sous contraintes linéaires",k:"Colle 7 : fonctions de plusieurs variables",dm:"DM 13 (01/02)",f:["C7","C8"]},
    {d:"2027-02-08",c:"Ch. 8 → Ch. 9 Convergences de suites de v.a.",k:"Colle 7 : + extrema sous contraintes",dm:"DM 14 (08/02)",f:["C8","C7"]},
    {d:"2027-02-15",c:"Ch. 9 Convergences → Ch. 10 Estimation",k:"Colle 8 : convergences",f:["C9"]},
    {d:"2027-02-22",c:"Ch. 9 → Ch. 10 Estimation",k:"Colle 8 : estimateurs et intervalles de confiance",f:["C9","C10"]},
    {d:"2027-03-01",c:"Ch. 10 Estimation",k:"Colle 8 (suite)",f:["C10"]},
    {d:"2027-03-08",c:"Ch. 10 Estimation",k:"Colle 8 (suite)",dm:"DM 15 (08/03)",ev:"DS 4 sam. 13/03",f:["C7","C9","C10"]},
    {d:"2027-03-15",full:1,c:"Programme terminé : révisions, sujets de concours, oraux blancs",k:"Colles de révision",f:[]},
    {d:"2027-03-22",full:1,c:"Révisions, sujets de concours",k:"Colles de révision",f:[]},
    {d:"2027-03-29",full:1,c:"Révisions, sujets de concours",k:"Colles de révision",f:[]},
    {d:"2027-04-05",full:1,c:"Dernière ligne droite",k:"Écrits BCE vers mi-avril (dates à vérifier)",f:[]}
  ];
  var ANTICIPER=[
    ["Avance d'un chapitre","Lis le cours suivant le week-end avant qu'il commence, puis fais ses exercices de cours."],
    ["Avant chaque colle","Rédige au propre les démonstrations exigibles listées dans les chapitres."],
    ["DS 2 (21/11)","DS 2 de 2024-25 et DST 2 de 2025-26, avec leurs rapports."],
    ["Concours blanc (16-17/12)","Les deux concours blancs 2024-25 et 2025-26, en conditions réelles pendant la semaine du 7 décembre."],
    ["DS 3 (23/01)","DS 3 bis 2024-25 et DST 3 2025-26 (euclidien, matrices normales)."],
    ["DS 4 (13/03)","DS 4 2024-25 et le sujet HEC-ESSEC 2019, puis les écrits HEC 2025 corrigés."]
  ];
  var PER={ecg:"ECG 2023 à 2026",ecs2:"ECS 2014 à 2022",ecs1:"ECS 2000 à 2013"};
  function per(y){ return y>=2023?"ecg":(y>=2014?"ecs2":"ecs1"); }
  var LAL={e1:"ex1 ex 1 exo 1",e2:"ex2 ex 2 exo 2",e3:"ex3 ex 3 exo 3",p:"pb probleme",p1:"pb1 pb 1 probleme 1",p2:"pb2 pb 2 probleme 2",p3:"pb3",p4:"pb4",s:"sujet complet",ex:"exercice principal oral",qsp:"qsp question sans preparation",sj:"sujet oral",ds:"ds dst devoir"};
  var AL={EML:"em lyon emlyon eml",EDHEC:"edhec",ECRI:"ecricome",HE:"hec essec maths 1 maths i parisienne parisiennes",M2:"hec escp maths 2 maths ii parisienne parisiennes",HEC:"hec maths 1 maths i parisienne",ESSEC:"essec maths 1 maths i parisienne",OH:"oral hec qsp question sans preparation",OE:"oral escp qsp question sans preparation",ESCPW:"escp ecrit maths escp",ESSEC2:"essec maths 2 maths ii essec 2 parisienne",DS:"ds dst devoir concours blanc ginette sainte genevieve besbes"};
  var PAGE={EML:"toutes-les-annales-emlyon-maths-approfondies/",EDHEC:"toutes-les-annales-edhec-maths-approfondies/",ECRI:"toutes-les-annales-ecricome-maths-approfondies/",HE:"toutes-les-annales-emlyon-maths-i-hec-essec/",M2:"toutes-les-annales-maths-ii-approfondies/",HEC:"toutes-les-annales-maths-hec-2000-2018/",ESSEC:"toutes-les-annales-maths-essec-2000-2018/",OH:"annales-oraux-maths-hec-approfondies/",OE:"annales-oraux-maths-escp-approfondies/",ESCPW:"annales-historiques-de-maths-escp-1978-2005/",ESSEC2:"annales-historiques-de-maths-ii-essec-s-1978-2005/"};
  Object.keys(PAGE).forEach(function(k){ EPS[k].page="https://major-prepa.com/mathematiques/"+PAGE[k]; });
  function hpList(it){ return Array.isArray(it.hp)?it.hp.map(function(h){ return h.n; }):(it.hp?String(it.hp).split(/,(?![^()]*\))/).map(function(x){ return x.trim(); }).filter(Boolean):[]); }
  function hpLinks(it){ return Array.isArray(it.hp)?it.hp:hpList(it).map(function(n){ return {n:n,u:""}; }); }

  var D=null, ITEMS=[], BY={}, SUBJ={}, SUBJL=[], OY=[], IDX={}, loading=null, ls=[];
  var CACHE="prepa-annales", PATH=function(){ return Sync.user().id+"/annales/annales.json"; };
  function emit(){ ls.forEach(function(f){ try{ f(); }catch(e){} }); }
  /* compléments : oraux ESCP 2014-2019 (absents de la base), écrits ESCP et ESSEC II 1996-2005,
     et chapitre « v.a. discrètes (2e année) » pour les exercices de couples, sommes, covariance */
  var C4RX=/couple|covariance|correlation|independan|somme de v|sommes de v|loi conjointe|loi du couple|vecteur aleatoire|vecteurs aleatoires|min ?\(|max ?\(|minimum|maximum|loi de la somme|stabilite/;
  function extend(o){
    if(o.__ext) return o; o.__ext=1;
    var X=window.ANN_EXTRA; o.items=o.items||[]; o.subjects=o.subjects||[];
    var have={}; o.items.forEach(function(it){ have[it.id]=1; }); var hs={}; o.subjects.forEach(function(s){ hs[s.sid]=1; });
    var dmOf=function(tg){ var d=""; if(tg.some(function(t){ return /^(A1|A2|A3|C0|C7|C8)$/.test(t); })) d+="A"; if(tg.some(function(t){ return /^(L1|C2|C3)$/.test(t); })) d+="L"; if(tg.some(function(t){ return /^(C5|C6)$/.test(t); })) d+="B"; if(tg.some(function(t){ return /^(P1|C1|C4|C9|C10)$/.test(t); })) d+="P"; return d||"A"; };
    var lvOf=function(tg){ return tg.some(function(t){ return /^C/.test(t); })?2:1; };
    if(X){
      (X.oe||[]).forEach(function(r){ var y=r[0], n=r[1], id="OE-"+y+"-"+n; if(have[id]) return; var tg=r[3].split(" ").filter(Boolean);
        o.items.push({id:id,sid:id,ep:"OE",y:y,sub:"exercice "+n,lb:"sj",dm:dmOf(tg),th:r[4],no:"Exercice "+n+" des annales officielles (énoncé et corrigé du jury, p. "+r[2]+")",tg:tg,lv:lvOf(tg),k:"o",tm:30,xt:1});
        if(!hs[id]) o.subjects.push({ep:"OE",y:y,sid:id,su:X.base+X.oeFiles[y]+"#page="+r[2]}); });
      (X.w||[]).forEach(function(r){ var ep=r[0], y=r[1], sid=ep+"-"+y, id=sid+"-p"; if(have[id]) return; var tg=r[4].split(" ").filter(Boolean);
        o.items.push({id:id,sid:sid,ep:ep,y:y,lb:"p",dm:dmOf(tg),th:r[5],no:r[6]||"",tg:tg,lv:lvOf(tg),tm:240,xt:1});
        if(!hs[sid]) o.subjects.push({ep:ep,y:y,sid:sid,su:X.base+"2024/03/"+r[2],co:r[3]?X.base+"2024/03/"+r[3]:""}); });
    }
    var FIX={"HEC-2009":"https://major-prepa.com/wp-content/uploads/2014/05/HEC-2009-Enonc%C3%A9.pdf","HEC-2011":"https://major-prepa.com/wp-content/uploads/2014/05/HEC-2011-Enonc%C3%A9.pdf","ESSEC-2014":"https://major-prepa.com/wp-content/uploads/2014/05/ESSEC-2014-Enonc%C3%A91.pdf"};
    o.subjects.forEach(function(sj){ if(!sj.su&&FIX[sj.sid]) sj.su=FIX[sj.sid]; });
    o.items.forEach(function(it){ var tg=it.tg||[]; if(tg.indexOf("C4")>=0||it.xt) return;
      if(!tg.some(function(t){ return t==="P1"||t==="C1"; })&&!/P/.test(it.dm||"")) return;
      if(C4RX.test(norm((it.th||"")+" "+(it.no||"")+" "+(it.nt||"")))){ it.tg=tg.concat(["C4"]); }
    });
    return o;
  }
  function setData(o){
    extend(o);
    D=o; ITEMS=o.items||[]; OY=o.oy||[]; BY={}; SUBJ={}; SUBJL=o.subjects||[];
    SUBJL.forEach(function(s){ SUBJ[s.sid]=s; });
    ITEMS.forEach(function(it){ BY[it.id]=it; it.tg=it.tg||[]; it.hp=hpLinks(it); var e=EPS[it.ep]||{};
      IDX[it.id]=norm([e.n,e.m,e.full,AL[it.ep]||"",it.y,it.sub||"",it.qc||"",it.dsn||"",it.orig||"",LBL[it.lb]||"",LAL[it.lb]||"",it.th,it.no||"",hpList(it).join(" "),it.nt||"",it.rd?"super classique rouge":"",it.py?"python "+it.py.map(function(p){ return p.th; }).join(" "):"",it.tg.map(function(t){ return CH[t]?CH[t].n:""; }).join(" "),DIFF[it.di]?DIFF[it.di].n:"",doms(it).map(function(d){ return DOM[d].n; }).join(" ")].join(" "));
    });
  }
  /* la base est rangée dans ton espace privé « fichiers » (pas dans le dépôt public) */
  function load(){
    if(D) return Promise.resolve(D);
    if(window.__ANN_DATA){ setData(window.__ANN_DATA); return Promise.resolve(D); }
    if(loading) return loading;
    loading=(window.caches?caches.open(CACHE).then(function(c){ return c.match("annales.json"); }).then(function(r){ return r?r.json():null; }).catch(function(){ return null; }):Promise.resolve(null)).then(function(j){
      if(j){ setData(j); emit(); return D; }
      if(typeof Sync==="undefined"||!Sync.user()) throw new Error("Connecte-toi pour charger les annales.");
      return Sync.client().storage.from("fichiers").download(PATH()).then(function(r){
        if(r.error) throw new Error("Base d'annales introuvable dans ton espace.");
        return r.data.text();
      }).then(function(t){
        var o=JSON.parse(t); setData(o); emit();
        if(window.caches) caches.open(CACHE).then(function(c){ c.put("annales.json",new Response(t,{headers:{"content-type":"application/json"}})); }).catch(function(){});
        return D;
      });
    }).catch(function(e){ loading=null; throw e; });
    return loading;
  }
  function S(){ var s=Store.get(); s.ann=s.ann||{}; s.ann.it=s.ann.it||{}; s.ann.ov=s.ann.ov||{}; s.ann.days=s.ann.days||{}; return s.ann; }

  /* ---------- chapitres et faisabilité ---------- */
  function T(){ return iso(today()); }
  function chStatus(id,date){
    date=date||T(); var c=CH[id]; if(!c||c.y===1) return "seen";
    var o=S().ov[id]; if(o===true) return "seen"; if(o===false) return date>=c.a?"cur":"future";
    if(date>c.b) return "seen"; if(date>=c.a) return "cur"; return "future";
  }
  function curChapters(date){ return CH2.filter(function(c){ return chStatus(c.id,date)==="cur"; }).map(function(c){ return c.id; }); }
  function defaultFocus(date){ var p=progAt(date||T()); if(p) return p.main.slice(0,1); var cur=curChapters(date); return cur.length?[cur[cur.length-1]]:["C0"]; }
  function focusNow(){ return S().focus?[S().focus]:defaultFocus(); }
  function feas(it,date){
    if(it.ex) return {k:"hp"};
    var t2=it.tg.filter(function(t){ return CH[t]&&CH[t].y===2; });
    var miss=t2.filter(function(t){ return chStatus(t,date)==="future"; }), cur=t2.filter(function(t){ return chStatus(t,date)==="cur"; });
    if(!miss.length) return {k:cur.length?"cur":"ok",cur:cur};
    var last=miss.map(function(t){ return CH[t]; }).sort(function(a,b){ return a.b<b.b?-1:1; }).pop();
    return {k:(it.pa||it.lv===1)?"part":"later",miss:miss,last:last};
  }
  function feasText(it){
    var f=feas(it);
    if(f.k==="hp") return {c:"red",s:"Hors programme ECG",l:"Repose sur une notion hors programme : masqué des recommandations."};
    if(f.k==="ok") return {c:"green",s:"Faisable maintenant",l:"Tous les chapitres nécessaires sont vus."};
    if(f.k==="cur") return {c:"blue",s:"Chapitre en cours",l:"Utilise "+f.cur.map(function(t){ return CH[t].n; }).join(", ")+", que tu travailles en ce moment."};
    var when=f.last?"après « "+f.last.n+" » (vers le "+fmtDay(f.last.b)+")":"plus tard";
    if(f.k==="part") return {c:"orange",s:"Partiellement faisable",l:"Une partie se fait déjà ; le reste "+when+"."};
    return {c:"gray",s:"À garder pour plus tard",l:"Faisable "+when+"."};
  }
  /* épreuves des parisiennes (écrits HEC, ESSEC, ESCP et leurs oraux) : la source d'entraînement prioritaire */
  var PARIS={HE:1,M2:1,HEC:1,ESSEC:1,ESSEC2:1,ESCPW:1,OH:1,OE:1};
  function isParis(it){ return !!PARIS[it.ep]; }
  /* pertinence sur 100 : intérêt 40 %, lien avec le chapitre 30 %, programme actuel 15 %, accessibilité 15 % */
  function score(it,focus,date){
    if(it.ex) return 0;
    var I=it.st?it.st/3:0.55, txt=norm((it.nt||"")+" "+((SUBJ[it.sid]||{}).vi||""));
    if(/classique|a faire absolument/.test(txt)) I=Math.min(1,I+0.1);
    if(it.rd) I=1.12; if(it.k==="d") I=1.05;
    var E=it.y>=2023?1:(it.y>=2014?0.85:0.7), f=feas(it,date);
    var F=f.k==="later"?0.1:(f.k==="part"?0.35:0.6);
    if(focus&&focus.length&&f.k!=="later"&&it.tg.some(function(t){ return focus.indexOf(t)>=0; })) F=1;
    var Dd=({f:1,m:0.9,d:0.7,td:0.5})[it.di]; if(Dd==null) Dd=0.7;
    var s=100*(0.40*I+0.30*F+0.15*E+0.15*Dd)-Math.min(15,5*(it.hp||[]).length);
    if(it.lb==="s") s-=8;
    if(PARIS[it.ep]) s+=(it.lb==="qsp"?4:10);
    return Math.max(0,Math.min(100,Math.round(s)));
  }
  function doms(it){ var s={}; String(it.dm||"").split("").forEach(function(ch){ if(ch==="A") s.A=1; if(ch==="L"||ch==="B") s.L=1; if(ch==="P") s.P=1; if(ch==="T"){ s.A=s.L=s.P=1; } }); return Object.keys(s); }
  function statusOf(id){ var r=S().it[id]; return r&&r.s||"todo"; }
  function recommend(focus,n,o){
    o=o||{}; var date=o.date||T(), ex=o.exclude||{};
    var cand=ITEMS.filter(function(it){ return !it.ex&&!ex[it.id]&&statusOf(it.id)!=="done"&&(o.allowFull||it.lb!=="s")&&(!o.paris||PARIS[it.ep])
        &&(!it.k||(it.k==="o"&&o.orals!==false&&(it.lb!=="qsp"||o.orals))||(it.k==="d"&&o.ds))&&(!o.maxT||(it.tm||0)<=o.maxT)&&(!o.minT||(it.tm||0)>=o.minT)
        &&(!o.chs||it.tg.every(function(t){ return !CH[t]||CH[t].y===1||o.chs.indexOf(t)>=0; })); })
      .map(function(it){ return {it:it,f:feas(it,date),s:score(it,focus,date)}; }).filter(function(x){ return x.f.k==="ok"||x.f.k==="cur"; });
    var inF=function(x){ return focus.length&&x.it.tg.some(function(t){ return focus.indexOf(t)>=0; }); };
    cand.sort(function(a,b){ return (inF(b)-inF(a))||(b.s-a.s); });
    /* au moins la moitié des propositions vient des parisiennes (écrits ou oraux HEC, ESSEC, ESCP) */
    /* choix varié : on évite d'enchaîner le même chapitre ou le même sujet (épreuve + année) */
    var out=[], cntC={}, cntS={}, key=function(x){ var c=x.it.tg.filter(function(t){ return focus.indexOf(t)>=0; })[0]||x.it.tg[0]||""; return c; };
    var take=function(pool,k){ var P=pool.slice(); while(out.length<k&&P.length){ var bi=0, bv=-1e9; P.forEach(function(x,i){ var v=x.s+(inF(x)?30:0)-8*(cntC[key(x)]||0)-12*(cntS[x.it.ep+x.it.y]||0); if(v>bv){ bv=v; bi=i; } }); var x=P.splice(bi,1)[0]; if(out.indexOf(x)>=0) continue; out.push(x); cntC[key(x)]=(cntC[key(x)]||0)+1; cntS[x.it.ep+x.it.y]=(cntS[x.it.ep+x.it.y]||0)+1; } };
    take(cand.filter(function(x){ return PARIS[x.it.ep]; }).slice(0,80),Math.ceil(n/2));
    take(cand.slice(0,120),n);
    out.sort(function(a,b){ return (inF(b)-inF(a))||(b.s-a.s); });
    return out.map(function(x){ return x.it; });
  }
  /* recherche et filtres (Grange) */
  /* ---------- recherche en langage naturel ----------
     « un sujet avec que de l'algèbre linéaire jusqu'à diagonalisation (sans endo symétriques, sans bilinéarité) »
     → chapitres autorisés {L1, C2, C3}, exclus {C5, C6}. Rien n'est envoyé à un serveur : instantané et toujours disponible. */
  var SYN=[
    ["C0",/integrales? (generalisees?|impropres?)|integrale generalisee/],
    ["C1",/(variables? aleatoires? |v\.?a\.? |lois? )?a densite|densites?\b|loi (normale|exponentielle|gamma|uniforme continue)/],
    ["C2",/complements? d.algebre lineaire|changements? de base|matrices? semblables|\btrace\b|matrice de passage/],
    ["C3",/diagonalis\w*|reduction|valeurs? propres?|vecteurs? propres?|sous.espaces? propres?|polynomes? annulateurs?|spectre/],
    ["C4",/variables? aleatoires? discretes?|v\.?a\.? discretes?|couples? de (variables|v\.?a)|covariance|lois? (binomiale|de poisson|geometrique)/],
    ["C5",/bilineari\w*|algebre bilineaire|produits? scalaires?|euclidien\w*|orthogona\w*|gram.schmidt|cauchy.schwarz/],
    ["C6",/endo\w* symetriques?|matrices? symetriques?|theoreme spectral|auto.adjoint/],
    ["C7",/plusieurs variables|gradient|hessienne|extremums?|extrema|points? critiques?|derivees? partielles?/],
    ["C8",/optimisation sous contraintes?|sous contraintes?|lagrange/],
    ["C9",/convergences? (de suites de v|en loi|en probabilite)|loi (faible )?des grands nombres|tchebychev|bienayme|\bmarkov\b|theoreme central limite/],
    ["C10",/estimat\w*|intervalles? de confiance|biais/],
    ["A1",/suites?|series?\b/],["A2",/developpements? limites?|\bdl\b|taylor|fonctions? d.une variable|etude de fonctions?/],
    ["A3",/integration|integrales?(?! generalisee)/],["P1",/probabilites? discretes?|denombrement/]
  ];
  var DOMCH={L:["L1","C2","C3","C5","C6"],A:["A1","A2","A3","C0","C7","C8"],P:["P1","C1","C4","C9","C10"]};
  var EPSYN=[["EML",/em ?lyon|\beml\b/],["EDHEC",/edhec/],["ECRI",/ecricome/],["HE",/maths? (1|i)\b|hec.essec/],["M2",/maths? (2|ii)\b|hec.escp/],["HEC",/\bhec\b/],["ESSEC",/\bessec\b/],["ESSEC2",/\bessec\b/],["ESCPW",/\bescp\b(?! ?oral)(?!.*\boral\b)/],["OH",/oral hec/],["OE",/oral escp|\bescp\b/]];
  function chIn(txt){ var out=[]; var t=" "+txt+" ";
    if(/algebre lineaire|\balgebre\b(?! bilineaire)/.test(t) && !/complements? d.algebre lineaire/.test(t)) out.push("L1");
    SYN.forEach(function(x){ if(x[1].test(t) && out.indexOf(x[0])<0) out.push(x[0]); });
    if(/\banalyse\b/.test(t)) DOMCH.A.forEach(function(c){ if(out.indexOf(c)<0) out.push(c); });
    if(/\bprobas?\b|probabilites?(?! discretes)/.test(t) && !out.some(function(c){ return DOMCH.P.indexOf(c)>=0; })) DOMCH.P.forEach(function(c){ if(out.indexOf(c)<0) out.push(c); });
    return out; }
  function smart(q){
    var n=" "+norm(q||"").replace(/[’']/g," ").replace(/[(),;.!?]/g," ").replace(/\s+/g," ")+" ";
    var R={on:false, only:null, any:[], excl:[], eps:[], y0:null, y1:null, diff:null, dur:null, sujet:/\bsujets?\b/.test(n), notes:[]};
    /* exclusions : « sans X », « pas de X », « hors X », « sauf X », jusqu'au prochain mot-clé */
    n=n.replace(/\b(sans|pas de|pas d|hors|sauf|excepte|ni)\b(.*?)(?=\b(sans|pas de|pas d|hors|sauf|ni|avec|que de|que d|uniquement|seulement|jusqu|depuis|apres|avant|entre)\b|$)/g,function(m,k,body){ chIn(body).forEach(function(c){ if(R.excl.indexOf(c)<0) R.excl.push(c); }); R.on=true; return " "; });
    /* « jusqu'à X » : tous les chapitres du même domaine jusqu'à X, dans l'ordre du programme */
    var upto=[]; n=n.replace(/\bjusqu ?a(ux?)?\b(.*?)(?=\b(avec|que de|que d|uniquement|seulement|depuis|apres|avant|entre|sujet)\b|$)/g,function(m,x,body){ chIn(body).forEach(function(c){ Object.keys(DOMCH).forEach(function(d){ var L=DOMCH[d], i=L.indexOf(c); if(i>=0) L.slice(0,i+1).forEach(function(z){ if(upto.indexOf(z)<0) upto.push(z); }); }); }); R.on=true; return " "; });
    var only=/\b(que de|que d|qu avec|uniquement|seulement|rien que|exclusivement|pur|pure|100 ?%)\b/.test(n);
    var men=chIn(n).concat(upto).filter(function(c,i,a){ return a.indexOf(c)===i && R.excl.indexOf(c)<0; });
    if(men.length){ R.on=true; if(only||upto.length) R.only=men; else R.any=men; }
    (function(){ /* écoles et épreuves : « hec » = toutes les épreuves conçues par HEC, « maths 1 » = Maths I (avant et après la fusion), les deux se croisent */
      var add=function(L){ L.forEach(function(e){ if(R.eps.indexOf(e)<0) R.eps.push(e); }); R.on=true; };
      var oral=/\boral|\boraux\b/.test(n), ecrit=/\becrits?\b|\bsujets?\b|\bparisiennes?\b/.test(n);
      var sch=null, pap=null, uni=function(a,b){ return a?a.concat(b.filter(function(x){ return a.indexOf(x)<0; })):b.slice(); };
      if(/\bhec\b/.test(n)) sch=uni(sch,oral&&!ecrit?["OH"]:["HE","M2","HEC"].concat(ecrit?[]:["OH"]));
      if(/\bessec\b/.test(n)) sch=uni(sch,["HE","ESSEC","ESSEC2"]);
      if(/\bescp\b/.test(n)) sch=uni(sch,oral&&!ecrit?["OE"]:["M2","ESCPW"].concat(ecrit?[]:["OE"]));
      if(/\bparisiennes?\b/.test(n)) sch=uni(sch,["HE","M2","HEC","ESSEC","ESSEC2","ESCPW"]);
      if(/maths? ?(1|i)\b/.test(n)) pap=uni(pap,["HE","HEC","ESSEC","OH","OE"]);
      if(/maths? ?(2|ii)\b/.test(n)) pap=uni(pap,["M2","ESSEC2","OH","OE"]);
      var both=sch&&pap?sch.filter(function(e){ return pap.indexOf(e)>=0; }):(sch||pap);
      if(both) add(both.length?both:uni(sch,pap));
      if(/em ?lyon|\beml\b/.test(n)) add(["EML"]); if(/edhec/.test(n)) add(["EDHEC"]); if(/ecricome/.test(n)) add(["ECRI"]);
    })();
    var m; if((m=n.match(/\b(depuis|apres|a partir de)\s+(19|20)(\d\d)\b/))){ R.y0=+(m[2]+m[3]); R.on=true; }
    if((m=n.match(/\bavant\s+(19|20)(\d\d)\b/))){ R.y1=+(m[1]+m[2]); R.on=true; }
    if((m=n.match(/\bentre\s+(20\d\d)\s+et\s+(20\d\d)\b/))){ R.y0=+m[1]; R.y1=+m[2]; R.on=true; }
    if(!R.y0 && !R.y1 && (m=n.match(/\b(20\d\d|19\d\d)\b/))){ R.y0=R.y1=+m[1]; R.on=true; }
    if(/\brecents?\b|\bdernier(e|s|es)? (annee|sujet)/.test(n)){ R.y0=R.y0||2019; R.on=true; }
    if(/tres difficile/.test(n)) R.diff="td"; else if(/\bdifficiles?\b|\bdur\b/.test(n)) R.diff="d"; else if(/\bfaciles?\b|\bsimples?\b/.test(n)) R.diff="f"; else if(/\bmoyens?\b/.test(n)) R.diff="m";
    if(R.diff) R.on=true;
    if(/\bcourts?\b|rapides?/.test(n)){ R.dur=60; R.on=true; }
    return R;
  }
  function smartOk(it,R){
    var tg=it.tg.filter(function(t){ return CH[t]; });
    if(R.excl.length && tg.some(function(t){ return R.excl.indexOf(t)>=0; })) return false;
    if(R.only && (!tg.length || !tg.every(function(t){ return R.only.indexOf(t)>=0; }))) return false;
    if(R.any.length && !tg.some(function(t){ return R.any.indexOf(t)>=0; })) return false;
    if(R.eps.length && R.eps.indexOf(it.ep)<0) return false;
    if(R.y0 && it.y<R.y0) return false; if(R.y1 && it.y>R.y1) return false;
    if(R.diff && it.di!==R.diff) return false;
    if(R.dur && (it.tm||0)>R.dur) return false;
    return true;
  }
  /* sujets entiers (concepteur + année) dont TOUTES les parties respectent la demande */
  function smartSubjects(R){
    var by={}; ITEMS.forEach(function(it){ if(it.k||it.ex) return; var k=it.ep+"|"+it.y; (by[k]=by[k]||[]).push(it); });
    return Object.keys(by).filter(function(k){ var L=by[k]; return L.every(function(it){ return smartOk(it,R); }); })
      .map(function(k){ var p=k.split("|"); return {ep:p[0], y:+p[1], n:by[k].length}; }).sort(function(a,b){ return b.y-a.y; });
  }
  function smartLabel(R){
    var c=function(l){ return l.map(function(x){ return CH[x]?CH[x].n:x; }).join(", "); }, out=[];
    if(R.only) out.push("uniquement : "+c(R.only)); if(R.any.length) out.push("avec : "+c(R.any)); if(R.excl.length) out.push("sans : "+c(R.excl));
    if(R.eps.length) out.push(R.eps.map(function(e){ return EPS[e].n; }).join(", "));
    if(R.y0&&R.y1&&R.y0===R.y1) out.push(String(R.y0)); else { if(R.y0) out.push("depuis "+R.y0); if(R.y1) out.push("jusqu'à "+R.y1); }
    if(R.diff) out.push((DIFF[R.diff]||{}).n); if(R.dur) out.push("≤ 1 h");
    return out;
  }
  function search(q,f){
    f=f||{}; var SM=f.raw?{on:false}:smart(q), words=SM.on?[]:norm(q||"").split(/\s+/).filter(Boolean), focus=(f.chs&&f.chs.length)?f.chs:(SM.only||SM.any&&SM.any.length?(SM.only||SM.any):focusNow());
    var kind=f.mode==="oral"?"o":f.mode==="ds"?"d":undefined;
    var L=ITEMS.filter(function(it){
      if(it.k!==kind) return false; if(it.ex&&!f.hp) return false;
      if(f.eps&&f.eps.length&&f.eps.indexOf(it.ep)<0) return false;
      if(f.chs&&f.chs.length&&!it.tg.some(function(t){ return f.chs.indexOf(t)>=0; })) return false;
      if(f.dur){ var t=it.tm||0; if(f.dur==="long"?t<180:t>+f.dur) return false; }
      if(f.diff&&f.diff.length&&f.diff.indexOf(it.di)<0) return false;
      if(f.stars===4?!it.rd:(f.stars&&(it.st||0)<f.stars)) return false;
      if(f.dom&&doms(it).indexOf(f.dom)<0) return false;
      if(f.per&&f.per.length&&f.per.indexOf(per(it.y))<0) return false;
      if(f.py&&!(it.py||it.tg.indexOf("PY")>=0)) return false;
      if(kind==="o"&&f.ot&&f.ot.length&&f.ot.indexOf(it.lb==="qsp"?"qsp":"ex")<0) return false;
      if(f.feas){ var k=feas(it).k; if(f.feas==="now"&&!(k==="ok"||k==="cur")) return false; if(f.feas==="part"&&!(k==="ok"||k==="cur"||k==="part")) return false; }
      var stl=f.stat?(Array.isArray(f.stat)?f.stat:[f.stat]):[];
      if(stl.length){ var s=statusOf(it.id), r=S().it[it.id]; if(!stl.some(function(x){ return x==="fav"?(r&&r.f):x===s; })) return false; }
      if(words.length){ var h=IDX[it.id]; if(!words.every(function(w){ return h.indexOf(w)>=0; })) return false; }
      if(SM.on && !smartOk(it,SM)) return false;
      return true;
    });
    var sc={}; L.forEach(function(it){ sc[it.id]=score(it,focus); });
    var by={score:function(a,b){ return sc[b.id]-sc[a.id]||b.y-a.y; },recent:function(a,b){ return b.y-a.y||a.ep.localeCompare(b.ep); },easy:function(a,b){ return ((DIFF[a.di]||{o:5}).o-(DIFF[b.di]||{o:5}).o)||sc[b.id]-sc[a.id]; },stars:function(a,b){ return (b.st||0)-(a.st||0)||sc[b.id]-sc[a.id]; },date:function(a,b){ return String(a.dsd||"").localeCompare(String(b.dsd||"")); }}[f.sort||"score"]||function(){ return 0; };
    L.sort(by);
    /* en écrits : les exercices d'oral HEC/ESCP qui répondent à la même recherche, à proposer à côté */
    var paris=null;
    if(kind===undefined&&!f.noParis){ var o2=Object.assign({},f,{mode:"oral",eps:[],ot:["ex"],sort:"score",noParis:true}); if(o2.dur==="long") delete o2.dur;
      var py={}; paris=search(q,o2).L.filter(function(it){ var k=feas(it).k; if(!(k==="ok"||k==="cur")) return false; var y=it.ep+it.y; py[y]=(py[y]||0)+1; return py[y]<=2; }).slice(0,8); }
    return {L:L,sc:sc,paris:paris,smart:SM.on?{label:smartLabel(SM),subjects:(kind===undefined&&(SM.only||SM.excl.length))?smartSubjects(SM):null}:null};
  }
  /* suivi */
  function rec(id){ return S().it[id]||null; }
  function patch(id,p){ var r=Object.assign({s:"todo"},S().it[id]||{},p); if(r.s==="todo"&&r.n==null&&!r.t&&!r.c&&!r.f) delete S().it[id]; else S().it[id]=r; Store.save(); emit(); }
  function dayRec(){ var d=S().days[T()]; if(!d) d=S().days[T()]={n:0,m:0}; return d; }
  /* change le statut et renvoie ce qui a changé côté jeu (XP, niveau, badges) pour l'afficher */
  function setStatus(id,s){
    var before=totalXP(), r=Object.assign({s:"todo"},S().it[id]||{}), prev=r.s;
    if(s==="done"&&prev!=="done"){ r.d=T(); r.dc=(r.dc||0)+1; if(prev==="redo") r.r=(r.r||0)+1; dayRec().n=(dayRec().n||0)+1; }
    if(s==="doing"&&r.p==null) r.p=25; r.s=s; if(s==="redo") r.rd=T(); if(s!=="todo") dayRec().a=1;
    S().it[id]=r; patch(id,{});
    return afterGame(before);
  }
  function addTime(id,m){ var d=dayRec(); d.m=(d.m||0)+m; d.a=1; patch(id,{t:((rec(id)||{}).t||0)+m}); }
  function mondayIso(dISO){ return iso(mondayOf(parseISO(dISO||T()))); }
  function weekStats(mon){
    mon=mon||mondayIso(); var end=iso(addDays(parseISO(mon),6)), ex=0, min=0, eps={};
    Object.keys(S().it).forEach(function(id){ var r=S().it[id]; if(r.d&&r.d>=mon&&r.d<=end&&(r.s==="done"||r.s==="redo")&&BY[id]){ ex++; eps[BY[id].ep]=1; } });
    Object.keys(S().days).forEach(function(d){ if(d>=mon&&d<=end) min+=S().days[d].m||0; });
    return {ex:ex,min:min,eps:Object.keys(eps).length};
  }
  function goal(){ var g=S().goal; if(!g) g=S().goal={ex:4,min:300,ep:3}; return g; }
  function xpOf(it,r){
    if(!r) return 0;
    var dm=({f:0.9,m:1,d:1.15,td:1.3})[it.di]||1, x=(it.tm||60)*1.6*dm+(it.st||0)*10+(it.rd?15:0);
    var frac=(r.s==="done"||r.s==="redo")?1:(r.s==="doing"?(r.p||0)/100:0); x*=frac;
    if(frac===1&&r.n!=null&&r.n>=14) x*=1.15;
    x+=40*(r.r||0); return Math.round(x);
  }
  function potentialXP(it){ return xpOf(it,{s:"done"}); }
  function totalXP(){ var t=0; Object.keys(S().it).forEach(function(id){ if(BY[id]) t+=xpOf(BY[id],S().it[id]); }); return t; }
  var LV=[0,300,800,1500,2500,4000,6000,8500,12000,16000,21000];
  var LVN=["Premiers pas","Échauffement","Régulier","Solide","Méthodique","Redoutable","Admissible","Parisien","Top 10","Major","Légende"];
  function level(xp){ var i=0; while(i<LV.length-1&&xp>=LV[i+1]) i++; var lo=LV[i], hi=LV[i+1]!=null?LV[i+1]:lo+6000; return {i:i,n:LVN[i],lo:lo,hi:hi,next:LVN[i+1]||"Légende+",p:Math.min(1,(xp-lo)/(hi-lo))}; }
  function streak(){
    function has(d){ var x=S().days[d]; return x&&(x.n>0||x.m>0||x.a); }
    var d=T(); if(!has(d)) d=iso(addDays(parseISO(d),-1)); var n=0;
    while(has(d)){ n++; d=iso(addDays(parseISO(d),-1)); }
    return n;
  }
  function gameStats(){
    var s={done:0,red:0,oral:0,qsp:0,ds:0,eps:{},paris:0,ch:{},dom:{A:0,L:0,P:0},hard:0,three:0,redone:0,good:0,best:Math.max(S().best||0,streak()),maxWeekMin:0,notes:[],minutes:0};
    Object.keys(S().it).forEach(function(id){
      var r=S().it[id], it=BY[id]; if(!it) return; s.minutes+=r.t||0; if(r.n!=null) s.notes.push(r.n);
      if(r.s!=="done"&&r.s!=="redo") return;
      s.done++; s.eps[it.ep]=1; if(["M2","HE","HEC","ESSEC"].indexOf(it.ep)>=0) s.paris++;
      if(it.k==="o") s.oral++; if(it.lb==="qsp") s.qsp++; if(it.k==="d") s.ds++;
      it.tg.forEach(function(t){ s.ch[t]=(s.ch[t]||0)+1; }); doms(it).forEach(function(d){ s.dom[d]++; });
      if(it.di==="d"||it.di==="td") s.hard++; if(it.st===3) s.three++; if(it.rd) s.red++; if(r.r) s.redone++; if(r.n!=null&&r.n>=16) s.good++;
    });
    var wk={}; Object.keys(S().days).forEach(function(d){ var m=mondayIso(d); wk[m]=(wk[m]||0)+(S().days[d].m||0); });
    Object.keys(wk).forEach(function(k){ s.maxWeekMin=Math.max(s.maxWeekMin,wk[k]); });
    /* au-delà des annales : exercices de tes TD cochés, footings, sujets de colle faits en trinôme */
    var st=Store.get(); s.td=Object.keys(st.mathsDone||{}).length;
    s.runs=Object.keys(st.runs||{}).filter(function(k){ return st.runs[k]&&st.runs[k].done; }).length;
    s.trin=0; Object.keys(st.trin||{}).forEach(function(k){ var x=st.trin[k]; if(x&&x.done) s.trin+=Object.keys(x.done).filter(function(j){ return x.done[j]; }).length; });
    return s;
  }
  var BADGES=[
    {id:"b1",n:"Premier pas",d:"1 exercice d'annale terminé",g:"1",c:"green",t:function(s){ return s.done>=1; }},
    {id:"b10",n:"Dizaine",d:"10 exercices terminés",g:"10",c:"teal",t:function(s){ return s.done>=10; }},
    {id:"b50",n:"Cinquantaine",d:"50 exercices terminés",g:"50",c:"blue",t:function(s){ return s.done>=50; }},
    {id:"b100",n:"Centurion",d:"100 exercices terminés",g:"100",c:"indigo",t:function(s){ return s.done>=100; }},
    {id:"tour",n:"Tour des concours",d:"Un exercice emlyon, EDHEC, Ecricome, Maths I et Maths II",g:"5",c:"pink",t:function(s){ return ["EML","EDHEC","ECRI","M2"].every(function(e){ return s.eps[e]; })&&["HE","HEC","ESSEC"].some(function(e){ return s.eps[e]; }); }},
    {id:"paris",n:"Parisien",d:"Un problème de Maths I ou II terminé",g:"P",c:"red",t:function(s){ return s.paris>=1; }},
    {id:"s7",n:"Semaine de feu",d:"7 jours de maths d'affilée",g:"7j",c:"orange",t:function(s){ return s.best>=7; }},
    {id:"s30",n:"Inarrêtable",d:"30 jours d'affilée",g:"30j",c:"red",t:function(s){ return s.best>=30; }},
    {id:"dens",n:"Densités",d:"10 exercices de VA à densité",g:"f",c:"orange",t:function(s){ return (s.ch.C1||0)>=10; }},
    {id:"red",n:"Réduction",d:"10 exercices de diagonalisation",g:"λ",c:"purple",t:function(s){ return (s.ch.C3||0)>=10; }},
    {id:"eucl",n:"Euclidien",d:"10 exercices d'algèbre bilinéaire",g:"⊥",c:"indigo",t:function(s){ return (s.ch.C5||0)+(s.ch.C6||0)>=10; }},
    {id:"ana",n:"Analyste",d:"15 exercices d'analyse",g:"∫",c:"blue",t:function(s){ return s.dom.A>=15; }},
    {id:"proba",n:"Probabiliste",d:"15 exercices de probabilités",g:"Ω",c:"orange",t:function(s){ return s.dom.P>=15; }},
    {id:"hard",n:"Sans peur",d:"5 exercices difficiles",g:"!",c:"red",t:function(s){ return s.hard>=5; }},
    {id:"classic",n:"Les classiques",d:"20 exercices ★★★",g:"★",c:"yellow",t:function(s){ return s.three>=20; }},
    {id:"redst",n:"Astuces gravées",d:"10 super classiques (★★★ rouges)",g:"★",c:"red",t:function(s){ return s.red>=10; }},
    {id:"back",n:"Retour gagnant",d:"Refaire un exercice marqué à refaire",g:"↻",c:"green",t:function(s){ return s.redone>=1; }},
    {id:"rig",n:"Rigueur",d:"5 notes d'au moins 16/20 au barème strict",g:"16",c:"teal",t:function(s){ return s.good>=5; }},
    {id:"oral",n:"Devant le jury",d:"5 exercices d'oral HEC ou ESCP",g:"O",c:"blue",t:function(s){ return s.oral>=5; }},
    {id:"qsp",n:"Réflexes",d:"10 questions sans préparation",g:"Q",c:"purple",t:function(s){ return s.qsp>=10; }},
    {id:"dsg",n:"Mémoire de classe",d:"2 DS des années passées refaits",g:"G",c:"gray",t:function(s){ return s.ds>=2; }},
    {id:"mara",n:"Marathon",d:"10 heures d'annales dans la semaine",g:"10h",c:"pink",t:function(s){ return s.maxWeekMin>=600; }},
    {id:"td20",n:"TD carrés",d:"20 exercices de tes TD et accompagnements cochés",g:"TD",c:"yellow",t:function(s){ return s.td>=20; }},
    {id:"td60",n:"Bûcheron",d:"60 exercices de tes TD et accompagnements cochés",g:"60",c:"orange",t:function(s){ return s.td>=60; }},
    {id:"trin",n:"Trinôme soudé",d:"6 sujets de colle faits avec le trinôme",g:"3",c:"teal",t:function(s){ return s.trin>=6; }},
    {id:"run4",n:"Foulées",d:"4 footings de 30 min dans Versailles",g:"🏃",c:"green",t:function(s){ return s.runs>=4; }},
    {id:"run12",n:"Endurant",d:"12 footings",g:"12",c:"teal",t:function(s){ return s.runs>=12; }}
  ];
  function checkBadges(){
    var b=S().badges||(S().badges={}), gs=gameStats(), fresh=[];
    BADGES.forEach(function(x){ if(!b[x.id]&&x.t(gs)){ b[x.id]=T(); fresh.push(x); } });
    var st=streak(); if(st>(S().best||0)) S().best=st;
    if(fresh.length) Store.save();
    return fresh;
  }
  function afterGame(before){
    var xp=totalXP(), l0=level(before), l1=level(xp), fresh=checkBadges();
    return {xp:xp-before,level:l1.i>l0.i?l1:null,badges:fresh};
  }
  /* plan d'annales semaine par semaine : 3 par semaine, 5 en vacances, sujets complets en fin d'année, jamais deux fois le même */
  function weekPlan(){
    var cur=mondayIso(), used={}, plan={};
    WEEKS.forEach(function(w){
      if(w.d<cur) return; var end=iso(addDays(parseISO(w.d),6)), picks;
      if(w.full){
        picks=ITEMS.filter(function(it){ return !it.ex&&!used[it.id]&&statusOf(it.id)!=="done"&&(it.lb==="s"||(["M2","HE"].indexOf(it.ep)>=0&&it.st===3)); })
          .sort(function(a,b){ return ((b.lb==="s")-(a.lb==="s"))||b.y-a.y; }).slice(0,3);
      } else picks=recommend(w.f,w.vac?5:3,{date:end,exclude:used});
      picks.forEach(function(it){ used[it.id]=1; }); plan[w.d]=picks;
    });
    return plan;
  }
  function nextEvent(){ var t=T(); return EVENTS.filter(function(e){ return e.d>=t; })[0]||null; }

  /* ---------- programme de colle ---------- */
  function progAt(date){ var p=null; PROG.forEach(function(x){ if(x.d<=date) p=x; }); var o=(Store.get().ann||{}).progOv; if(o&&o.from<=date&&(!o.to||date<=o.to)) return Object.assign({},p||{},o.p); return p; }

  function title(it){ if(it.k==="d") return "DS "+(it.sub||"")+", "+(it.dsn||""); if(it.k==="o") return EPS[it.ep].n+" "+it.y+", "+(it.sub||""); return EPS[it.ep].n+" "+it.y+(it.sub?" ("+it.sub+")":"")+(LBL[it.lb]?", "+LBL[it.lb].toLowerCase():""); }
  function dur(t){ if(!t) return ""; if(t<60) return t+" min"; var h=Math.floor(t/60), m=t%60; return h+" h"+(m?" "+(m<10?"0":"")+m:""); }
  return {load:load, ready:function(){ return !!D; }, on:function(f){ ls.push(f); }, items:function(){ return ITEMS; }, get:function(id){ return BY[id]; }, subj:function(sid){ return SUBJ[sid]||{}; }, oy:function(){ return OY; },
    smart:smart, EPS:EPS, EP_ORDER:EP_ORDER, OEP_ORDER:OEP_ORDER, LBL:LBL, DIFF:DIFF, DOM:DOM, CHL:CHL, CH:CH, CH2:CH2, PROG:PROG,
    chStatus:chStatus, focusNow:focusNow, defaultFocus:defaultFocus, feas:feas, feasText:feasText, score:score, doms:doms, recommend:recommend, search:search,
    statusOf:statusOf, rec:rec, patch:patch, setStatus:setStatus, addTime:addTime, weekStats:weekStats, progAt:progAt, title:title, dur:dur, state:S,
    EVENTS:EVENTS, WEEKS:WEEKS, PARIS:PARIS, isParis:isParis, ANTICIPER:ANTICIPER, PER:PER, per:per, hpList:hpList, hpLinks:hpLinks, subjects:function(){ return SUBJL; }, idx:function(id){ return IDX[id]||""; },
    goal:goal, xpOf:xpOf, potentialXP:potentialXP, totalXP:totalXP, level:level, streak:streak, gameStats:gameStats, BADGES:BADGES, checkBadges:checkBadges, weekPlan:weekPlan, nextEvent:nextEvent, mondayIso:mondayIso};
})();

/* ---------- sujets de colle de maths (BJcolle) ---------- */
var Colles = (function(){
  var BASE="https://www.bjcolle.fr/", running={}, queue=[], busy=false, ls=[];
  function emit(){ ls.forEach(function(f){ try{ f(); }catch(e){} }); }
  function key(u){ var h=0; for(var i=0;i<u.length;i++){ h=(h*31+u.charCodeAt(i))|0; } return "k"+(h>>>0).toString(36); }
  function st(){ var s=Store.get(); s.colleSujets=s.colleSujets||{}; s.colleEx=s.colleEx||{}; s.trin=s.trin||{}; return s; }
  function isPdf(p){ return /\.pdf$/i.test(p.u||"")||/\.pdf$/i.test(p.n||""); }
  /* toutes les feuilles de colle de maths avec un sujet en PDF : relevé initial + ce que le robot ajoute */
  function all(){
    var s=st(), m={};
    function add(o){ (o.pj||[]).filter(isPdf).forEach(function(p){ var u=/^https?:/.test(p.u)?p.u:BASE+String(p.u).replace(/^\.?\//,""); var k=key(u); var x=m[k]; if(!x) x=m[k]={k:k,u:u,n:p.n,d:o.d,c:o.c,a:o.a,dates:[]}; if(o.d&&x.dates.indexOf(o.d)<0) x.dates.push(o.d); if(o.d<x.d) x.d=o.d; }); }
    Object.keys(s.colleSujets).forEach(function(k){ add(s.colleSujets[k]); });
    /* même PDF déposé pour chaque élève du groupe : on fusionne colleur + semaine + nom de fichier */
    var g={};
    Object.keys(m).forEach(function(k){ var x=m[k], w=iso(mondayOf(parseISO(x.d))), gk=norm(x.c)+"|"+w+"|"+norm(x.n).replace(/[^a-z0-9]/g,""); if(!g[gk]||(s.colleEx[k]&&!s.colleEx[g[gk].k])) g[gk]=x; });
    return Object.keys(g).map(function(k){ var x=g[k]; x.ex=s.colleEx[x.k]||null; x.cur=x.a==="2026-2027"||x.d>="2026-08-15"; return x; }).sort(function(a,b){ return b.d.localeCompare(a.d); });
  }
  /* chapitres d'un sujet : ceux relevés par l'analyse, sinon le programme de colle de la semaine (année en cours) */
  function chapters(x){
    if(x.ex&&x.ex.exercices){ var m={}; x.ex.exercices.forEach(function(e){ (e.chapitres||[]).forEach(function(c){ if(Ann.CH[c]) m[c]=1; }); }); var l=Object.keys(m); if(l.length) return l; }
    if(x.cur){ var p=Ann.progAt(x.d); if(p) return p.main.slice(); }
    return [];
  }
  function chLabel(id){ var c=Ann.CH[id]; return c?(c.y===2?"Ch. "+c.k+" "+c.n:c.n+" (1A)"):id; }

  /* ---------- trinôme du vendredi ---------- */
  function inVac(d){ return (typeof VACANCES!=="undefined"?VACANCES:[]).some(function(v){ return d>=v.from&&d<=v.to; }); }
  /* chaque vendredi, on prépare le vendredi suivant (hors vacances) */
  function target(){
    var t=today(), back=(t.getDay()-5+7)%7, lastFri=addDays(t,-back), d=addDays(lastFri,7);
    for(var i=0;i<8&&inVac(iso(d));i++) d=addDays(d,7);
    return iso(d);
  }
  function scoreFor(chs,p){ var s=0; chs.forEach(function(c){ if(p.main.indexOf(c)>=0) s+=3; else if(p.prev.indexOf(c)>=0) s+=1; else s-=1; }); return s; }
  function usedBefore(tg){ var u={}, T=st().trin; Object.keys(T).forEach(function(d){ if(d!==tg) (T[d].picks||[]).forEach(function(p){ u[p.ref]=1; }); }); return u; }
  function candidates(tg){
    var p=Ann.progAt(tg); if(!p) return [];
    var used=usedBefore(tg), out=[];
    all().forEach(function(x){ var chs=chapters(x), s=scoreFor(chs,p); if(chs.length&&s>0) out.push({kind:"colle",ref:x.k,s:s+(x.ex?1:0)-(used[x.k]?5:0)+(x.cur?0.5:0),x:x}); });
    if(Ann.ready()) Ann.items().forEach(function(it){ if(it.k==="o"&&it.lb!=="qsp"&&!it.ex){ var s=scoreFor(it.tg.filter(function(t){ return Ann.CH[t]; }),p); if(s>=3) out.push({kind:"ann",ref:it.id,s:s-2+(it.st||0)*0.3-(used[it.id]?5:0)}); } });
    return out.sort(function(a,b){ return b.s-a.s; });
  }
  function pick(tg,force){
    var T=st().trin, cur=T[tg];
    var nAll=all().length, nEx=Object.keys(st().colleEx).length;
    if(cur&&cur.picks&&cur.picks.length>=2&&!force&&(cur.touched||(cur.n===nAll&&cur.nx===nEx))) return cur;
    var c=candidates(tg); if(!c.length) return cur||null;
    if(cur&&!force&&!cur.touched){ var best=c.slice(0,2).map(function(x){ return x.ref; }).sort().join(), have=cur.picks.map(function(p){ return p.ref; }).sort().join(); if(cur.picks.length>=2&&best===have){ cur.n=nAll; cur.nx=nEx; return cur; } cur=null; }
    var keep=(cur&&cur.picks||[]).filter(function(p){ return p.keep; });
    var picks=keep.slice();
    /* d'abord deux sujets de colle si possible, sinon des exercices d'oral */
    var pool=c.filter(function(x){ return !picks.some(function(p){ return p.ref===x.ref; })&&!(cur&&cur.skip&&cur.skip[x.ref]); });
    var top=pool.slice(0,6); top.sort(function(){ return Math.random()-0.5; }); top.sort(function(a,b){ return Math.round(b.s)-Math.round(a.s); });
    while(picks.length<2&&top.length){ var x=top.shift(); picks.push({kind:x.kind,ref:x.ref}); }
    if(!force&&!cur){ picks=c.slice(0,2).map(function(x){ return {kind:x.kind,ref:x.ref}; }); }
    T[tg]={picks:picks,at:new Date().toISOString(),skip:(cur&&cur.skip)||{},done:(cur&&cur.done)||{},n:nAll,nx:nEx,touched:!!(cur&&cur.touched)||!!force};
    Store.save(); return T[tg];
  }
  function swap(tg,i){ var T=st().trin, cur=T[tg]; if(!cur) return; var old=cur.picks[i]; cur.skip=cur.skip||{}; if(old) cur.skip[old.ref]=1; cur.picks.forEach(function(p,j){ p.keep=j!==i; }); cur.picks.splice(i,1); var r=pick(tg,true); r.picks.forEach(function(p){ delete p.keep; }); Store.save(); emit(); }
  function toggleDone(tg,ref){ var cur=st().trin[tg]; if(!cur) return; cur.touched=true; cur.done=cur.done||{}; if(cur.done[ref]) delete cur.done[ref]; else cur.done[ref]=iso(today()); Store.save(); emit(); }

  /* ---------- analyse des PDF par Gemini (énoncés, chapitres) ---------- */
  function chList(){ return Ann.CHL.map(function(c){ return c.id+" = "+c.n+(c.y===1?" (1re année)":""); }).join(" ; "); }
  function analyze(k){
    if(running[k]) return running[k];
    var x=all().find(function(y){ return y.k===k; }); if(!x) return Promise.resolve(null);
    running[k]=Sync.invoke({mode:"doc",kind:"colle",chapitres:chList(),files:[{url:x.u,name:x.n,mime:"application/pdf"}]}).then(function(r){
      st().colleEx[k]={question_cours:r.question_cours||"",exercices:(r.exercices||[]).filter(function(e){ return e&&e.enonce; }),at:new Date().toISOString()};
      Store.save(); delete running[k]; emit(); return st().colleEx[k];
    },function(e){ var m=String(e&&e.message||e).slice(0,200); delete running[k];
      /* ancienne version de la fonction gemini (pas encore redéployée) : on n'enregistre pas d'échec, on attend la mise à jour */
      if(/reading 'split'|Aucun fichier|Mode inconnu|Fichier illisible \(400\)/.test(m)){ needDeploy=true; emit(); throw new Error("La fonction Gemini n'est pas encore à jour : redéploie-la dans Supabase."); }
      st().colleEx[k]={err:m,at:new Date().toISOString(),exercices:null}; Store.save(); emit(); throw e; });
    return running[k];
  }
  /* file d'attente en arrière-plan : propositions d'abord, puis l'année en cours, puis l'archive */
  var needDeploy=false;
  function pump(){
    if(busy||needDeploy||typeof Sync==="undefined"||!Sync.user()) return;
    var ce=st().colleEx; Object.keys(ce).forEach(function(k){ if(ce[k]&&ce[k].err&&/reading 'split'/.test(ce[k].err)) delete ce[k]; });
    var s=st(), tg=target(), cur=s.trin[tg], want=(cur&&cur.picks||[]).filter(function(p){ return p.kind==="colle"; }).map(function(p){ return p.ref; });
    var L=all().filter(function(x){ var e=s.colleEx[x.k]; return !e||(e.err&&Date.now()-new Date(e.at)>3*3600e3); });
    L.sort(function(a,b){ return (want.indexOf(b.k)>=0)-(want.indexOf(a.k)>=0)||(b.cur-a.cur)||b.d.localeCompare(a.d); });
    var x=L[0]; if(!x) return; busy=true;
    analyze(x.k).catch(function(){}).then(function(){ busy=false; pumped++; if(pumped<12) setTimeout(pump,4000); });
  }
  var pumped=0;
  /* nouveaux sujets relevés par le robot (pièces jointes des feuilles de colle de maths) */
  var refreshed=0;
  /* relevé initial (toutes les feuilles de colle de maths lues une fois), rangé dans ton espace privé */
  function importOnce(){
    var s=st(); if(s.colleImport) return Promise.resolve();
    return Sync.client().storage.from("fichiers").download(Sync.user().id+"/annales/colles-bjcolle.json").then(function(r){
      if(r.error) return; return r.data.text().then(function(t){ var o=JSON.parse(t), n=0; (o.colles||[]).forEach(function(c){ if(!s.colleSujets[c.id]){ s.colleSujets[c.id]={d:c.d,c:c.c,a:c.a,pj:c.pj}; n++; } }); s.colleImport=o.at||new Date().toISOString(); Store.save(); if(n) emit(); });
    }).catch(function(){});
  }
  function refresh(){
    if(typeof Sync==="undefined"||!Sync.user()||Date.now()-refreshed<10*60e3) return Promise.resolve();
    refreshed=Date.now();
    return importOnce().then(function(){ return Sync.client().from("bj_colles").select("id,date,colleur,annee,pj:champs->_pj").eq("discipline","Mathématiques").not("champs->_pj","is",null).order("date",{ascending:false}).limit(1000).then(function(r){
      if(r.error||!r.data) return; var s=st(), n=0;
      r.data.forEach(function(c){ if(!c.pj||!c.pj.length) return; var o=s.colleSujets[c.id]; if(o&&o.pj&&o.pj.length) return; s.colleSujets[c.id]={d:c.date,c:c.colleur,a:c.annee,pj:c.pj}; n++; });
      if(n){ Store.save(); emit(); }
    }); }).catch(function(){});
  }
  return {needDeploy:function(){ return needDeploy; }, refresh:refresh, all:all, chapters:chapters, chLabel:chLabel, target:target, pick:pick, swap:swap, toggleDone:toggleDone, candidates:candidates, analyze:analyze, pump:pump, busy:function(k){ return !!running[k]; }, key:key, on:function(f){ ls.push(f); }, inVac:inVac};
})();
