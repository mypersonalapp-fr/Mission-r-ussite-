/* MR-FR-055D — CE1 lecture et compréhension. Conserve les missions historiques
   et les données de profil mgram ; le parcours avancé est un approfondissement. */
(function(root){
  'use strict';
  const KEY='mr055d_v1';
  const groups=[
    ['Lire avec précision','📖',['01','02']],
    ['Comprendre ce qu’on lit','🧭',['03','04','05','06']],
    ['Devenir détective du texte','🔎',['07','08','09','10','11']],
    ['Comprendre et raconter','💬',['12','13','14']]
  ];
  const labels={train:'Entraînement',test:'Évaluation',review:'Ma reprise ciblée',retry:'Nouvelle évaluation'};
  const pathName=m=>m==='s'?'Scolaire':'Avancé';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const getCourse=id=>root.MR055D_DATA.find(c=>c.id===id);
  const mastery=(correct,total)=>total>0&&correct/total>=.9;
  let ctx,mode='s',activeId=null,oral=null,clock=null;
  function state(){
    const save=ctx.getSave();
    if(!save[KEY]||typeof save[KEY]!=='object')save[KEY]={mode:'s',courses:{},fluence:{}};
    const s=save[KEY];s.courses??={};s.fluence??={};return s;
  }
  function entry(id=activeId,m=mode){
    const s=state(),key=m+'-'+id;
    return s.courses[key]??=( {mastered:false,best:0,history:[],session:null});
  }
  function setMode(m){mode=m;state().mode=m;ctx.persist();home()}
  function allowed(id,m=mode){return m==='s'||!!entry(id,'s').mastered}
  function stopTimer(){if(clock){clearInterval(clock);clock=null}}
  function cancelSpeech(){try{root.speechSynthesis?.cancel()}catch(_){}}
  function render(html){
    ctx.app.innerHTML=ctx.tabs('r')+'<style>'+css+'</style><section id="mr055d">'+html+'</section>';
    ctx.bindTabs();document.querySelectorAll('#mr055d [data-home]').forEach(b=>b.onclick=()=>{stopTimer();cancelSpeech();home()});
  }
  function el(id){return document.getElementById(id)}
  function bind(id,fn){const b=el(id);if(b)b.onclick=fn}
  function title(h,sub='',back=true){return (back?'<button class="mr55-back" data-home>‹ Lecture</button>':'')+'<h1>'+esc(h)+'</h1>'+(sub?'<p class="mr55-muted">'+esc(sub)+'</p>':'')}
  function pill(txt,cls=''){return '<span class="mr55-pill '+cls+'">'+esc(txt)+'</span>'}
  function home(){
    stopTimer();cancelSpeech();activeId=null;oral=null;
    const s=state(),total=root.MR055D_DATA.length,done=root.MR055D_DATA.filter(c=>entry(c.id,mode).mastered).length;
    const pending=root.MR055D_DATA.filter(c=>entry(c.id,mode).session);
    const cards=groups.map(([name,icon,ids])=>'<section class="mr55-group"><h2>'+icon+' '+esc(name)+'</h2><div class="mr55-grid">'+ids.map(id=>{
      const c=getCourse(id),e=entry(id,mode),locked=!allowed(id);
      return '<button class="mr55-tile" data-course="'+id+'" '+(locked?'disabled aria-label="'+esc(c.title+' : valide le parcours scolaire')+'"':'')+'><span class="mr55-num">'+id+'</span><strong>'+esc(c.title)+'</strong>'+pill(locked?'🔒 Scolaire d’abord':e.mastered?'✓ Validé':e.session?'À reprendre':'À découvrir',e.mastered?'ok':'')+'</button>';
    }).join('')+'</div></section>').join('');
    render(title('📖 Lecture et compréhension','CE1 · Lire, comprendre et expliquer.',false)+
      '<div class="mr55-switch" role="group" aria-label="Parcours"><button data-mode="s" aria-pressed="'+(mode==='s')+'">Scolaire</button><button data-mode="a" aria-pressed="'+(mode==='a')+'">Avancé</button></div>'+
      '<div class="mr55-card"><div class="mr55-row"><strong>'+done+' / '+total+' compétences validées</strong>'+pill(pathName(mode))+'</div><div class="mr55-bar"><i style="width:'+(done/total*100)+'%"></i></div><p class="mr55-muted">Chaque compétence contient une mini-leçon, des exercices, une évaluation et une reprise ciblée.</p>'+(pending.length?'<button class="mr55-primary" id="mr55-resume">Reprendre '+esc(pending[0].title)+'</button>':'')+'</div>'+
      '<button class="mr55-tile mr55-wide" id="mr55-fluence"><strong>⏱️ Lecture à voix haute</strong><small>Lire des mots et des textes, avec un adulte.</small></button>'+
      cards+'<section class="mr55-group"><h2>Mes autres ressources</h2><div class="mr55-grid"><button class="mr55-tile" id="mr55-legacy"><strong>📚 Activités déjà présentes</strong><small>Mes anciennes missions et acquis</small></button><button class="mr55-tile" id="mr55-follow"><strong>📊 Mes progrès</strong><small>Résultats et compétences à revoir</small></button></div></section>');
    document.querySelectorAll('#mr055d [data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
    document.querySelectorAll('#mr055d [data-course]').forEach(b=>b.onclick=()=>openCourse(b.dataset.course));
    bind('mr55-resume',()=>openCourse(pending[0].id));bind('mr55-legacy',()=>ctx.legacy());bind('mr55-fluence',fluenceMenu);bind('mr55-follow',report);
  if(root.MRNIV?.installFrenchReset)root.MRNIV.installFrenchReset(el('mr055d'),'reading',()=>{mode='s';home()});
  }
  function report(){
    const cs=root.MR055D_DATA.map(c=>{const e=entry(c.id,mode);const h=(e.history||[]).slice(-1)[0];return '<button class="mr55-tile mr55-wide" data-course="'+c.id+'" '+(!allowed(c.id)?'disabled':'')+'><strong>'+esc(c.title)+'</strong><small>'+(e.mastered?'Validé · meilleur score '+e.best+' %':h?'Dernier résultat : '+h.percent+' % · '+(e.session?'reprise disponible':'à travailler'):'Pas encore évalué')+'</small></button>'}).join('');
    render(title('Mes progrès',pathName(mode)+' · résultats au premier essai')+cs);
    document.querySelectorAll('#mr055d [data-course]').forEach(b=>b.onclick=()=>openCourse(b.dataset.course));
  }
  function openCourse(id){
    if(!getCourse(id)||!allowed(id))return;
    activeId=id;const e=entry();
    if(e.session){drawSession();return}
    lesson();
  }
  function lesson(){
    const c=getCourse(activeId),e=entry(),rule=mode==='a'?c.advancedRule:c.rule;
    render(title(c.title,pathName(mode)+' · Mini-leçon')+'<div class="mr55-card"><h2>Je découvre</h2><p>'+esc(rule)+'</p><button class="mr55-outline" id="mr55-sayrule">🔊 Écouter la règle</button></div>'+
      '<div class="mr55-card"><h2>Exemples expliqués</h2>'+c.examples.map(x=>'<p class="mr55-example">'+esc(typeof x==='string'?x:JSON.stringify(x))+'</p>').join('')+'</div>'+
      (activeId==='01'||activeId==='02'?'<div class="mr55-card mr55-note">Lis le texte à voix haute. Le quiz vérifie les repères de lecture, pas ta prononciation. Un adulte peut t’aider avec les séances de lecture à voix haute.</div><button class="mr55-outline" id="mr55-fl-from-skill">⏱️ Séances de lecture à voix haute</button>':'')+
      (activeId==='13'?'<div class="mr55-card mr55-note">Avant de choisir une reformulation, essaie de raconter le texte avec tes propres mots. Le choix proposé vérifie le sens, sans noter automatiquement ton expression orale.</div>':'')+
      (e.mastered?'<p class="mr55-muted">Compétence déjà validée. Tu peux refaire les exercices sans perdre cette validation.</p>':'')+
      '<button class="mr55-primary" id="mr55-start">Je m’entraîne ›</button>');
    bind('mr55-sayrule',()=>ctx.say(rule));bind('mr55-start',()=>begin('train'));bind('mr55-fl-from-skill',fluenceMenu);
  }
  // Les références sont stables : les banques ne sont jamais mélangées entre les parcours.
  function bankRef(q){const c=getCourse(activeId);return q.pool==='r'?(c[mode==='s'?'rS':'rA']||[])[q.i]:c[mode][q.i]}
  function refs(phase){
    if(phase==='retry'&&(getCourse(activeId)[mode==='s'?'rS':'rA']||[]).length===5)
      return Array.from({length:5},(_,i)=>({pool:'r',i}));
    return Array.from({length:10},(_,i)=>({pool:'q',i:i+(phase==='train'?0:10)}));
  }
  function begin(phase,custom=null,after=null){
    const tasks=shuffle(custom||refs(phase));
    const s={phase,after,refs:tasks,orders:tasks.map(()=>shuffle([0,1,2])),p:0,answers:[],attempt:0,locked:false,chosen:null,feedback:null};
    entry().session=s;ctx.persist();drawSession();
  }
  function question(s){return bankRef(s.refs[s.p])}
  function submit(choice){
    const e=entry(),s=e.session,q=question(s);
    if(s.locked||!Number.isInteger(choice)||choice<0||choice>2)return;
    const correct=choice===q.answer;
    if(s.attempt===0)s.answers[s.p]={first:choice,correct};
    s.attempt++;s.chosen=choice;
    if(s.phase==='test'||s.phase==='retry'){s.locked=true;s.feedback='Réponse enregistrée.'}
    else if(correct){s.locked=true;s.feedback=q.why}
    else if(s.attempt>=2){s.locked=true;s.feedback='La réponse est « '+q.options[q.answer]+' ». '+q.why}
    else{s.feedback=q.hint}
    ctx.persist();drawSession();
  }
  function next(){
    const s=entry().session;if(!s.locked)return;
    if(s.p===s.refs.length-1){finish();return}
    s.p++;s.attempt=0;s.chosen=null;s.locked=false;s.feedback=null;ctx.persist();drawSession();
  }
  function drawSession(){
    const c=getCourse(activeId),s=entry().session;
    if(s.phase==='summary'){summary();return}
    const q=question(s),assessment=s.phase==='test'||s.phase==='retry';
    if(!q){entry().session=null;ctx.persist();lesson();return}
    const options=s.orders[s.p].map(i=>'<button class="mr55-opt '+(!assessment&&s.chosen===i?(i===q.answer?'right':'wrong'):'')+'" data-opt="'+i+'" '+(s.locked?'disabled':'')+'>'+esc(q.options[i])+'</button>').join('');
    render(title(c.title,labels[s.phase]+' · '+pathName(mode))+
      '<div class="mr55-row"><strong>Question '+(s.p+1)+' / '+s.refs.length+'</strong>'+pill(labels[s.phase])+'</div><div class="mr55-bar"><i style="width:'+((s.p+1)*100/s.refs.length)+'%"></i></div>'+
      '<article class="mr55-card"><h2>Je lis</h2><p id="mr55-text" class="mr55-reading">'+esc(q.text)+'</p>'+(!assessment&&s.phase!=='review'?'<button class="mr55-outline" id="mr55-audio">🔊 Écouter après avoir lu</button>':'')+'</article>'+
      '<article class="mr55-card"><h2>Je comprends</h2><p class="mr55-question">'+esc(q.question)+'</p>'+options+
      (s.feedback?'<p role="status" id="mr55-feedback" class="mr55-fb '+(assessment?'neutral':s.chosen===q.answer?'ok':'again')+'">'+esc(s.feedback)+'</p>':'')+'</article>'+
      (s.locked?'<button class="mr55-primary" id="mr55-next">'+(s.p+1===s.refs.length?'Voir mon résultat':'Question suivante ›')+'</button>':''));
    document.querySelectorAll('#mr055d [data-opt]').forEach(b=>b.onclick=()=>submit(Number(b.dataset.opt)));
    bind('mr55-audio',()=>ctx.say(q.text));bind('mr55-next',next);
  }
  function finish(){
    const e=entry(),s=e.session,n=s.refs.length,correct=s.answers.filter(x=>x.correct).length,percent=Math.round(100*correct/n);
    const missed=s.refs.filter((_,i)=>!s.answers[i]?.correct);
    const passed=mastery(correct,n);
    e.history=(e.history||[]).concat({phase:s.phase,correct,total:n,percent,at:new Date().toISOString(),errors:missed.map(r=>({...r}))}).slice(-40);
    if(s.phase==='test'||s.phase==='retry'){e.best=Math.max(e.best||0,percent);if(passed)e.mastered=true}
    let action,after;
    if(s.phase==='review'){
      action=s.after||'test';
      // A repeated review never blocks a learner indefinitely; test again on new examples.
    }else if(passed){action=s.phase==='train'?'test':'done'}
    else{action='review';after=s.phase==='train'||s.phase==='retry'?'test':'retry'}
    e.session={phase:'summary',from:s.phase,correct,total:n,percent,passed,missed,action,after,refs:s.refs,answers:s.answers};
    ctx.persist();summary();
  }
  function summary(){
    const c=getCourse(activeId),e=entry(),s=e.session;
    const success=s.action==='done';
    const feedback=s.action==='review'?'Nous allons reprendre les questions que tu as manquées. La mini-leçon et les indices t’aideront.':
      success?'Compétence validée ! Le parcours avancé est accessible une fois le niveau scolaire validé.':
      s.action==='test'?'Tu vas maintenant lire de nouveaux supports, sans aide.':'Tu vas vérifier tes acquis avec de nouveaux exemples.';
    const errorList=s.action==='review'?'<details class="mr55-card"><summary>Les indices à retenir ('+s.missed.length+')</summary>'+s.missed.map(r=>{const q=bankRef(r);return '<p class="mr55-example"><b>'+esc(q.question)+'</b><br>'+esc(q.why)+'</p>'}).join('')+'</details>':'';
    render(title(success?'Bravo ! 🌟':'Mon bilan',c.title+' · '+labels[s.from])+
      '<div class="mr55-card"><p class="mr55-score">'+s.correct+' / '+s.total+'</p><p class="mr55-muted">Bonnes réponses au premier essai · '+s.percent+' %</p><p>'+esc(feedback)+'</p></div>'+errorList+
      '<button class="mr55-primary" id="mr55-continue">'+(success?'Retour à mes compétences':s.action==='review'?'Je retravaille mes erreurs':s.action==='retry'?'Nouvelle évaluation':'Commencer l’évaluation')+'</button>');
    bind('mr55-continue',()=>{
      if(s.action==='done'){e.session=null;ctx.persist();home();return}
      if(s.action==='review'){begin('review',s.missed,s.after);return}
      begin(s.action);
    });
  }
  // Lectures chronométrées de textes (mesure accompagnée, aucune reconnaissance vocale).
  const passages=[
    {id:'p1',name:'Le cartable oublié',text:"Ce matin, Lina arrive devant la grille de l’école. Elle cherche son cartable, mais ses mains sont vides. Son père le voit sur le siège de la voiture. Il revient vite et lui tend le sac. Lina le remercie et entre dans la cour. En classe, elle sort son cahier, sa règle et sa trousse. Elle est prête pour la journée. À la récréation, elle raconte son petit oubli à son amie.",q:"Où était le cartable ?",options:["Sur le siège de la voiture","Dans la cour","Dans la trousse"],a:0,why:"Son père le voit sur le siège de la voiture."},
    {id:'p2',name:'Le jardin de la classe',text:"Au printemps, les élèves préparent un petit jardin près de leur école. Ils creusent des trous et déposent des graines dans la terre. Chaque groupe arrose son carré. La maîtresse leur demande de noter les changements dans un cahier. Après quelques jours, de petites tiges vertes apparaissent. Les enfants sont ravis. Ils comprennent qu’une plante a besoin d’eau, de lumière et de temps. Ils continuent à observer les feuilles sans les arracher.",q:"Pourquoi les élèves notent-ils les changements ?",options:["Pour suivre la croissance des plantes","Pour compter les cahiers","Pour dessiner la cour"],a:0,why:"Ils observent les tiges et les feuilles au fil des jours."},
    {id:'p3',name:'Une surprise à la bibliothèque',text:"Mercredi, Sami se rend à la bibliothèque avec sa grande sœur. Il veut emprunter un livre sur les animaux. Près de la fenêtre, il aperçoit une petite exposition de dessins. Une bibliothécaire lui explique que les enfants du quartier ont dessiné leurs animaux préférés. Sami choisit un livre sur les renards, puis il regarde les œuvres. Sa sœur lui propose de revenir samedi avec un dessin. Sami accepte avec joie et décide de dessiner une chouette.",q:"Que veut faire Sami samedi ?",options:["Apporter un dessin","Rendre son cahier","Chercher un renard dehors"],a:0,why:"Sa sœur propose de revenir avec un dessin et Sami accepte."},
    {id:'p4',name:'Préparer un goûter',text:"Pour préparer une salade de fruits avec un adulte, il faut d’abord laver soigneusement les fruits. Épluche une banane et demande à l’adulte de couper la pomme en petits morceaux. Mets les fruits dans un saladier, puis ajoute quelques quartiers de mandarine. Mélange doucement avec une grande cuillère. Place le saladier au frais jusqu’au goûter. Avant de servir, vérifie que chacun peut manger les fruits choisis. Tu peux décorer chaque bol avec une feuille de menthe lavée.",q:"Quelle est la première étape ?",options:["Laver les fruits","Mélanger la salade","Servir les bols"],a:0,why:"Le texte commence par le lavage des fruits."},
    {id:'p5',name:'Une nuit chez les hérissons',text:"Le hérisson sort surtout quand la lumière du jour diminue. Il parcourt les jardins et cherche de petits animaux dont il se nourrit. Ses piquants le protègent de certains dangers. Lorsqu’il est inquiet, il peut se rouler en boule. Il ne faut pas le déranger ni lui donner de lait. Dans un jardin tranquille, un tas de feuilles peut lui offrir un abri. Si l’on aperçoit un hérisson, mieux vaut rester à distance pour le laisser poursuivre son chemin.",q:"Pourquoi le hérisson se roule-t-il parfois en boule ?",options:["Pour se protéger d’un danger","Pour chercher du lait","Pour ramasser des feuilles"],a:0,why:"Ses piquants le protègent et il se roule en boule lorsqu’il est inquiet."},
    {id:'p6',name:'Le spectacle de la classe',text:"Depuis plusieurs jours, la classe répète une courte pièce de théâtre. Le vendredi, les élèves installent les décors dans la salle. Mia joue le rôle de la voyageuse et son ami Noé raconte le début de l’histoire. Au moment de monter sur scène, Mia a un peu peur. Elle respire lentement, puis Noé lui sourit pour l’encourager. Le spectacle commence. Les enfants parlent assez fort et attendent leur tour. À la fin, les familles applaudissent. Mia est fière d’avoir réussi malgré son inquiétude.",q:"Comment Noé aide-t-il Mia ?",options:["Il lui sourit pour l’encourager","Il quitte la salle","Il parle à sa place"],a:0,why:"Le sourire de Noé encourage Mia lorsqu’elle a peur."}
  ];
  function fluenceMenu(){
    stopTimer();oral=null;const records=state().fluence;
    render(title('Lecture à voix haute','Précision, ponctuation, rythme et compréhension.')+
      '<div class="mr55-card"><h2>Lire juste, pas seulement vite</h2><p>Un adulte écoute et compte les mots correctement lus. Le repère de fin de CE1 est de 70 mots correctement lus par minute sur un texte adapté, sans en faire une note obligatoire.</p></div>'+
      '<button class="mr55-tile mr55-wide" id="mr55-words"><strong>Les 20 séances de mots déjà présentes</strong><small>Je retrouve mes séances et mes anciens résultats.</small></button><h2>Textes de lecture chronométrée</h2><div class="mr55-grid">'+passages.map(p=>{const r=records[p.id]?.slice(-1)[0];return '<button class="mr55-tile" data-passage="'+p.id+'"><strong>'+esc(p.name)+'</strong><small>'+p.text.split(/\s+/).length+' mots'+(r?' · dernier : '+r.rate+' MCLM':'')+'</small></button>'}).join('')+'</div><p class="mr55-muted">Aucun enregistrement de voix. Les résultats sont saisis par l’adulte. Le comptage du texte utilise les mots séparés par des espaces ; ce n’est pas une passation standardisée.</p>');
    bind('mr55-words',()=>ctx.fluence());document.querySelectorAll('#mr055d [data-passage]').forEach(b=>b.onclick=()=>{oral={p:passages.find(p=>p.id===b.dataset.passage),stage:'prep'};oralDraw()});
  }
  function oralDraw(){
    if(!oral)return;
    const p=oral.p,words=p.text.trim().split(/\s+/),n=words.length;
    const back='<button class="mr55-back" id="mr55-fl-back">‹ Textes de lecture</button>';
    if(oral.stage==='prep'){
      render(back+'<h1>'+esc(p.name)+'</h1><p class="mr55-muted">'+n+' mots · 60 secondes maximum</p><div class="mr55-card"><p>Lis à voix haute. L’adulte lance le chrono, suit le texte et compte les erreurs. Il arrête uniquement si tu as lu tout le texte ou attend la fin de la minute.</p><p class="mr55-reading">'+esc(p.text)+'</p></div><button class="mr55-primary" id="mr55-fl-start">▶ Commencer la lecture</button>');
      bind('mr55-fl-start',()=>{oral.stage='read';oral.started=performance.now();oralDraw();clock=setInterval(()=>tick(),100)});
    }else if(oral.stage==='read'){
      render(back+'<h1>'+esc(p.name)+'</h1><p id="mr55-clock" class="mr55-score" aria-live="off">60 s</p><div class="mr55-card"><p class="mr55-reading">'+esc(p.text)+'</p></div><button class="mr55-primary" id="mr55-fl-done">Tout le texte a été lu</button><button class="mr55-outline" id="mr55-fl-cancel">Arrêter sans résultat</button>');
      bind('mr55-fl-done',()=>endReading(true));bind('mr55-fl-cancel',fluenceMenu);
    }else if(oral.stage==='score'){
      render(back+'<h1>Mon résultat accompagné</h1><div class="mr55-card"><p>Temps écoulé : <b>'+oral.seconds.toFixed(1)+' s</b>. Pour compter correctement, indique le dernier mot lu et le nombre d’erreurs.</p><label for="mr55-last">Dernier mot lu (numéro)</label><select id="mr55-last" '+(oral.full?'disabled':'')+'>'+Array.from({length:n+1},(_,i)=>'<option value="'+i+'" '+(i===(oral.full?n:0)?'selected':'')+'>'+i+(i?' · '+esc(words[i-1]):' · Aucun mot')+'</option>').join('')+'</select><label for="mr55-errors">Nombre d’erreurs parmi ces mots</label><input id="mr55-errors" type="number" min="0" max="'+n+'" step="1" value="0" inputmode="numeric"><p id="mr55-fl-error" role="status"></p></div><button class="mr55-primary" id="mr55-fl-save">Vérifier la compréhension</button>');
      bind('mr55-fl-save',()=>{const last=Number(el('mr55-last').value),errors=Number(el('mr55-errors').value);
        if(!Number.isInteger(last)||last<0||last>n||!Number.isInteger(errors)||errors<0||errors>last||el('mr55-errors').value===''){el('mr55-fl-error').textContent='Les erreurs ne peuvent pas dépasser les mots lus.';return}
        oral.last=last;oral.errors=errors;oral.correct=last-errors;oral.rate=Math.round(oral.correct*60/oral.seconds);oral.stage='compr';oralDraw()});
    }else if(oral.stage==='compr'){
      render(back+'<h1>J’ai compris ce que j’ai lu</h1><div class="mr55-card"><p class="mr55-reading">'+esc(p.text)+'</p><p class="mr55-question">'+esc(p.q)+'</p>'+shuffle([0,1,2]).map(i=>'<button class="mr55-opt" data-fl-option="'+i+'">'+esc(p.options[i])+'</button>').join('')+'</div>');
      document.querySelectorAll('#mr055d [data-fl-option]').forEach(b=>b.onclick=()=>{oral.understood=Number(b.dataset.flOption)===p.a;const records=state().fluence;records[p.id]=(records[p.id]||[]).concat({at:new Date().toISOString(),seconds:oral.seconds,attempted:oral.last,errors:oral.errors,correct:oral.correct,rate:oral.rate,understood:oral.understood}).slice(-30);ctx.persist();oral.stage='result';oralDraw()});
    }else{
      render(back+'<h1>Mon bilan</h1><div class="mr55-card"><p class="mr55-score">'+oral.rate+' MCLM</p><p>Mots correctement lus par minute (mesure accompagnée)</p><p>'+oral.correct+' mots corrects sur '+oral.last+' tentés · '+oral.errors+' erreur(s) · '+oral.seconds.toFixed(1)+' s</p><p><strong>'+(oral.understood?'✓ Compréhension : juste':'Compréhension : à revoir')+'</strong></p><p>'+esc(p.why)+'</p></div><button class="mr55-primary" id="mr55-fl-menu">Toutes les lectures</button>');
      bind('mr55-fl-menu',fluenceMenu);
    }
    bind('mr55-fl-back',fluenceMenu);
  }
  function tick(){
    if(!oral||oral.stage!=='read'||!el('mr55-clock')){stopTimer();return}
    const elapsed=(performance.now()-oral.started)/1000;
    el('mr55-clock').textContent=Math.max(0,Math.ceil(60-elapsed))+' s';
    if(elapsed>=60)endReading(false);
  }
  function endReading(full){
    if(!oral||oral.stage!=='read')return;
    const elapsed=Math.min(60,(performance.now()-oral.started)/1000);
    // Une lecture instantanée ne doit pas produire un score artificiellement élevé.
    if(full&&elapsed<5){el('mr55-clock').textContent='Lis le texte avant de terminer.';return}
    stopTimer();oral.full=full;oral.seconds=full?Math.max(1,Math.round(elapsed*10)/10):60;oral.stage='score';oralDraw();
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&oral?.stage==='read'&&el('mr55-clock')){stopTimer();oral.stage='prep';oralDraw()}
  });
  const css=`
  #mr055d{font-family:var(--body,Nunito,system-ui,sans-serif);color:var(--ink);padding:4px 0 90px;overflow-wrap:break-word}
  #mr055d *{box-sizing:border-box}#mr055d h1{font-family:var(--display);font-size:clamp(23px,6vw,28px);line-height:1.15;text-align:center;margin:14px 0 7px}#mr055d h2{font-family:var(--display);font-size:19px;line-height:1.25;margin:0 0 8px}#mr055d p{margin:8px 0;line-height:1.55}#mr055d .mr55-muted{font-size:13px;color:var(--soft);font-weight:700}
  #mr055d button,#mr055d input,#mr055d select{font:700 15px var(--body);min-height:44px;max-width:100%;border-radius:14px;cursor:pointer}#mr055d button:disabled{opacity:.65;cursor:default}
  #mr055d .mr55-back,#mr055d .mr55-outline{background:var(--card);border:1px solid var(--line);color:var(--ink);padding:10px 14px}#mr055d .mr55-primary{display:block;width:100%;border:0;background:var(--gn);color:var(--card);padding:12px 16px;margin:12px 0;font-weight:800}
  #mr055d .mr55-switch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:14px 0}#mr055d .mr55-switch button{border:1px solid var(--line);background:var(--card);color:var(--ink)}#mr055d .mr55-switch [aria-pressed=true]{background:var(--gn);color:var(--card);border-color:var(--gn)}
  #mr055d .mr55-card{margin:12px 0;background:var(--card);border:1px solid var(--line);padding:15px;border-radius:17px}#mr055d .mr55-group{margin:19px 0}#mr055d .mr55-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #mr055d .mr55-tile{background:var(--card);border:2px solid var(--line);padding:13px 10px;text-align:left;display:flex;flex-direction:column;gap:8px;align-items:flex-start;color:var(--ink);min-width:0;min-height:110px;line-height:1.3}
  #mr055d .mr55-tile strong{font-size:15px;overflow-wrap:anywhere}#mr055d .mr55-tile small{font-size:12px;color:var(--soft)}#mr055d .mr55-wide{width:100%;min-height:68px;margin:10px 0}#mr055d .mr55-num{font-size:12px;color:var(--gn);font-weight:800}#mr055d .mr55-pill{display:inline-block;font-size:11px;font-weight:800;line-height:1.3;border-radius:12px;background:var(--gn-bg);color:var(--gn);padding:5px 8px}#mr055d .mr55-pill.ok{background:var(--pro-bg);color:var(--pro)}
  #mr055d .mr55-row{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}#mr055d .mr55-bar{height:9px;background:var(--line);border-radius:10px;margin:8px 0;overflow:hidden}#mr055d .mr55-bar i{display:block;height:100%;background:var(--gn);border-radius:10px}
  #mr055d .mr55-reading{font-size:19px;line-height:1.65;white-space:pre-line;text-align:left;overflow-wrap:anywhere}#mr055d .mr55-question{font-weight:800;font-size:17px}#mr055d .mr55-opt{display:block;width:100%;margin:8px 0;text-align:left;padding:13px;border:2px solid var(--line);background:var(--card);color:var(--ink);line-height:1.35;overflow-wrap:anywhere}
  #mr055d .mr55-opt.right{border-color:var(--ok);background:var(--pro-bg)}#mr055d .mr55-opt.wrong{border-color:var(--ko)}#mr055d .mr55-fb{border-radius:12px;padding:12px;background:var(--gn-bg);font-size:15px;font-weight:700}#mr055d .mr55-fb.ok{background:var(--pro-bg);color:var(--pro)}#mr055d .mr55-fb.again{border-left:4px solid var(--ko)}#mr055d .mr55-score{text-align:center;font-family:var(--display);font-size:32px;font-weight:800;color:var(--gn)}
  #mr055d .mr55-example{padding:10px;border-left:3px solid var(--gn);background:var(--bg);border-radius:8px;white-space:pre-line}#mr055d label{display:block;font-weight:800;margin:10px 0 5px}#mr055d select,#mr055d input{width:100%;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px;font-size:16px}
  #mr055d .mr55-note{font-size:13px;color:var(--soft)}
  `;
  root.MRLECT055D={open(c,opts=null){ctx=c;mode=opts?.mode==='a'?'a':opts?.mode==='s'?'s':state().mode==='a'?'a':'s';if(opts?.id&&getCourse(opts.id)&&allowed(opts.id)){openCourse(opts.id);return}home()},passages,mastery};
})(window);
