/* MR-FR-055E — atelier de production écrite. Aucun texte envoyé à un service
   externe. Les écrits libres ne sont jamais validés par longueur ou mots seuls. */
(function(root){
'use strict';
const KEY='mr055e_v1';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s??'').normalize('NFC').replace(/[’‘]/g,"'").replace(/\r\n?/g,'\n').replace(/[ \t\u00a0\u202f]+/g,' ').replace(/ *([,.!?;:])/g,'$1').split('\n').map(l=>l.trim()).join('\n').trim();
const flat=s=>normalize(s).replace(/\n+/g,' ');
const tokens=s=>flat(s).match(/[\p{L}\p{M}]+(?:['-][\p{L}\p{M}]+)*/gu)||[];
const sentenceParts=s=>String(s).split(/[.!?…]+(?:\s|$)/u).map(x=>x.trim()).filter(Boolean);
const criteria=['Je respecte la consigne et les informations du support.','Mes phrases sont compréhensibles et reliées si nécessaire.','J’ai vérifié l’orthographe, les accords, les majuscules et la ponctuation.'];
const tips={
 copy:'Compare les lettres, les accents et les signes, un groupe de mots à la fois.',
 lines:'Observe où commence chaque ligne et garde les retours à la ligne du modèle.',
 spaces:'Garde un espace entre les mots, pas à l’intérieur d’un mot.',
 format:'Vérifie le type de texte et chacune des informations demandées.',
 amount:'Développe ton idée : ajoute les précisions ou étapes demandées.',
 sentences:'Relis chaque phrase : une majuscule, une idée et un signe final.',
 capital:'Vérifie la majuscule au début de chaque phrase.',
 punctuation:'Ajoute un point, un point d’interrogation ou d’exclamation en fin de phrase.',
 parts:'Relis les groupes donnés et utilise-les tous.',
 prefix:'Garde les mots du début de phrase.',
 task:'Relis la consigne et compare les idées dans ton texte avec le support.',
 meaning:'Lis ton texte à voix haute. Vérifie le sens, les liens entre les phrases et le sujet.',
 language:'Cherche les groupes nominaux et les verbes ; vérifie les accords, les conjugaisons et les mots fréquents.'
};
function check(q,raw){
 const v=normalize(raw),f=flat(raw),issues=[];
 if(!tokens(v).length)return {status:'wrong',issues:['amount']};
 if(q.kind==='exact'){
   const same=(q.lines?v:f)===(q.lines?normalize(q.answers[0]):flat(q.answers[0]));
   if(same)return {status:'pass',issues:[]};
   return {status:'wrong',issues:q.lines&&v.split('\n').length!==q.lines?['lines','copy']:['copy']};
 }
 if(q.answers?.some(x=>flat(x)===f))return {status:'pass',issues:[]};
 if(q.minWords&&tokens(v).length<q.minWords)issues.push('amount');
 const list=q.format==='liste',poem=q.format==='poème',nonSentence=list||poem||q.format==='affiche'||q.format==='dialogue';
 if(!nonSentence){
   if(q.minSent&&sentenceParts(v).length<q.minSent)issues.push('sentences');
   if(!/[.!?…]["»”)]?$/u.test(v))issues.push('punctuation');
   if(sentenceParts(v).some(s=>{const l=s.match(/\p{L}/u)?.[0];return l&&l!==l.toLocaleUpperCase('fr')}))issues.push('capital');
 }
 if(q.parts&&q.parts.some(p=>!(' '+f.toLocaleLowerCase('fr').replace(/[,.!?;:]/g,' ')+' ').includes(' '+flat(p).toLocaleLowerCase('fr')+' ')))issues.push('parts');
 if(q.prefix&&!f.toLocaleLowerCase('fr').startsWith(flat(q.prefix).toLocaleLowerCase('fr')+' '))issues.push('prefix');
 // Les seuils de longueur et les indices de surface sont des alertes, pas une
 // décision sémantique. Un adulte peut confirmer une formulation valide.
 return {status:'review',issues:[...new Set(issues)]};
}
let ctx,mode='s',active=null;
const el=id=>document.getElementById(id);
const bind=(id,fn)=>{const b=el(id);if(b)b.onclick=fn};
const course=(id=active)=>root.MR055E_DATA.find(c=>c.id===id);
const label={train:'Entraînement',test:'Évaluation',retry:'Nouvelle évaluation'};
const path=()=>mode==='s'?'Scolaire':'Avancé';
function state(){const s=ctx.getSave();s[KEY]??={mode:'s',courses:{}};s[KEY].courses??={};return s[KEY]}
function entry(id=active,m=mode){return state().courses[m+'-'+id]??={mastered:false,best:0,history:[],session:null}}
function allowed(id,m=mode){if(m==='a'&&!entry(id,'s').mastered)return false;return true}
function persist(){ctx.persist()}
function render(html){ctx.app.innerHTML=ctx.tabs('g')+'<style>'+css+'</style><section id="mr055e">'+html+'</section>';ctx.bindTabs();document.querySelectorAll('#mr055e [data-home]').forEach(b=>b.onclick=home);window.scrollTo(0,0)}
function head(t,sub='',back=true){return (back?'<button class="e-back" data-home>‹ Écriture</button>':'')+'<h1>'+esc(t)+'</h1>'+(sub?'<p class="e-muted">'+esc(sub)+'</p>':'')}
function card(txt){return '<div class="e-card">'+txt+'</div>'}
function primary(id,txt,disabled=false){return '<button class="e-primary" id="'+id+'" '+(disabled?'disabled':'')+'>'+esc(txt)+'</button>'}
function status(e){return e.mastered?'✓ Validé':e.session?(e.session.screen==='summary'?'Relecture à terminer':'À reprendre'):'À découvrir'}
const groups=[['Je copie avec soin','01','02'],['Je construis mes phrases','03','04','05','06'],['Je relie mes idées','07','08'],['Je raconte et je décris','09','10','11','12','13','14'],['Je relis et j’améliore','15','16']];
function home(){
 active=null;const cs=root.MR055E_DATA,done=cs.filter(c=>entry(c.id).mastered).length;
 const pending=cs.find(c=>entry(c.id).session);
 render(head('✍️ Production écrite','CE1 · Du mot à la phrase, puis au texte',false)+
 '<div class="e-switch"><button data-mode="s" aria-pressed="'+(mode==='s')+'">Scolaire</button><button data-mode="a" aria-pressed="'+(mode==='a')+'">Avancé</button></div>'+
 card('<strong>'+done+' / 16 compétences validées</strong><div class="e-bar"><i style="width:'+done/16*100+'%"></i></div><p class="e-muted">J’écris mes propres réponses, je me relis, puis je progresse. Les écrits libres sont relus avec un adulte.</p>'+(pending?primary('e-resume','Reprendre '+pending.title):''))+
 groups.map(([title,...ids])=>'<h2>'+esc(title)+'</h2><div class="e-grid">'+ids.map(id=>'<button class="e-tile" data-course="'+id+'" '+(!allowed(id)?'disabled':'')+'><small>'+id+'</small><strong>'+esc(course(id).title)+'</strong><span>'+(!allowed(id)?'🔒 Scolaire d’abord':status(entry(id)))+'</span></button>').join('')+'</div>').join('')+
 primary('e-parent','📚 Mes productions et progrès')+'<button class="e-back" id="e-foundations">‹ Français : grammaire et orthographe</button>');
 document.querySelectorAll('#mr055e [data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;state().mode=mode;persist();home()});
 document.querySelectorAll('#mr055e [data-course]').forEach(b=>b.onclick=()=>openCourse(b.dataset.course));
 bind('e-resume',()=>openCourse(pending.id));bind('e-parent',portfolio);bind('e-foundations',ctx.foundations);
if(root.MRNIV?.installFrenchReset)root.MRNIV.installFrenchReset(el('mr055e'),'writing',()=>{mode='s';home()});
}
function openCourse(id){if(!course(id)||!allowed(id))return;active=id;entry().session?draw():lesson()}
function lesson(){
 const c=course(),e=entry(),rule=mode==='a'?c.advancedRule:c.rule;
 render(head(c.title,path()+' · Mini-leçon')+card('<h2>Je découvre</h2><p>'+esc(rule)+'</p><button class="e-back" id="e-audio">🔊 Écouter la règle</button>')+
 card('<h2>Un exemple</h2><p class="e-support">'+esc(c.example)+'</p>')+
 card('<h2>Ma méthode</h2><p>1. Je lis la consigne.<br>2. Je prépare mes idées.<br>3. J’écris et je me relis.</p><p class="e-muted">'+(active==='01'||active==='02'?'Le clavier vérifie la copie du modèle ; l’écriture cursive se travaille aussi sur papier.':'Plusieurs réponses peuvent être justes. Les idées, le sens et la grammaire des écrits libres sont relus avec un adulte.')+'</p>')+
 (e.mastered?'<p class="e-muted">Déjà validée. Tu peux reprendre sans perdre ton acquis.</p>':'')+primary('e-start','Je m’entraîne ›'));
 bind('e-audio',()=>ctx.say(rule));bind('e-start',()=>begin('train'));
}
function begin(phase){
 const refs=phase==='train'?[0,1,2,3,4]:phase==='test'?[5,6,7,8,9]:[10,11,12];
 entry().session={phase,refs,pos:0,answers:[],draft:'',screen:'question'};persist();draw()
}
function qFor(ref){return course()[mode][ref]}
function draw(){const s=entry().session;if(!s)return lesson();if(s.screen==='summary')return summary();if(s.screen==='remediation')return remediation();question()}
function images(q){if(!q.images)return '';return '<div class="e-images '+(q.images.length===1?'single':'')+'" role="group" aria-label="'+esc(q.alt)+'">'+q.images.map((x,j)=>'<div class="e-picture" role="img" aria-label="'+esc('Image '+(j+1)+' : '+x)+'">'+(q.images.length>1?'<small>'+String(j+1)+'</small>':'')+'<span aria-hidden="true">'+esc(x)+'</span></div>').join('')+'</div>'}
function question(){
 const s=entry().session,q=qFor(s.refs[s.pos]),isCopy=q.kind==='exact',draft=s.draft||'';
 render(head(course().title,label[s.phase]+' · '+(s.pos+1)+' sur '+s.refs.length)+
 '<div class="e-bar"><i style="width:'+s.pos/s.refs.length*100+'%"></i></div>'+
 card('<h2>'+esc(q.prompt)+'</h2>'+images(q)+(q.support?'<div class="e-support" id="e-support">'+esc(q.support)+'</div>':'')+(s.phase==='train'&&q.hint?'<p class="e-muted">💡 '+esc(q.hint)+'</p>':''))+
 card('<label for="e-write">Mon écrit</label><textarea id="e-write" rows="'+(isCopy&&active==='01'?2:5)+'" maxlength="1500" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="off" placeholder="Écris ici…">'+esc(draft)+'</textarea><p class="e-muted" id="e-count"></p>'+
 '<details><summary>Ma petite checklist</summary><p>Ai-je respecté la consigne ? Mes mots sont-ils bien séparés ? Ai-je vérifié les majuscules, la ponctuation et les accords ?</p></details>')+
 primary('e-submit','Enregistrer mon écrit ›',!tokens(draft).length));
 const input=el('e-write');
 function update(){s.draft=input.value;el('e-count').textContent=tokens(s.draft).length+' mot(s)';el('e-submit').disabled=!tokens(s.draft).length;persist()}
 input.oninput=update;el('e-count').textContent=tokens(draft).length+' mot(s)';
 bind('e-submit',()=>{if(!tokens(input.value).length)return;const value=input.value,auto=check(q,value);s.answers.push({ref:s.refs[s.pos],text:value,status:auto.status,issues:auto.issues,adult:null,firstText:value});s.draft='';s.pos++;if(s.pos===s.refs.length)s.screen='summary';persist();draw()});
}
function rubric(q){
 if(q.format==='liste')return [q.criterion,'La liste est organisée, complète et facile à utiliser.','Les mots sont écrits correctement.'];
 if(q.format==='poème')return [q.criterion,'Les vers sont compréhensibles et respectent le thème.','Les mots sont écrits correctement.'];
 if(q.format==='affiche')return [q.criterion,'Le message est clair et facile à lire.','Les mots et les informations sont écrits correctement.'];
 return [q.criterion||criteria[0],criteria[1],criteria[2]]
}
function answerCard(a,i){
 const q=qFor(a.ref),review=a.status==='review'||a.adult!==null;
 const info=a.status==='pass'?(a.adult!==null?'✓ Validé avec un adulte':'✓ Réponse reconnue'):a.status==='wrong'?'À reprendre':'À relire avec un adulte';
 return card('<h2>Écrit '+(i+1)+' · '+esc(info)+'</h2><p>'+esc(q.prompt)+'</p>'+images(q)+(q.support?'<div class="e-support">'+esc(q.support)+'</div>':'')+
 '<p class="e-muted">Mon texte</p><div class="e-written">'+esc(a.text)+'</div>'+
 (a.issues.length?'<div class="e-alert"><strong>Points à vérifier</strong><ul>'+a.issues.map(x=>'<li>'+esc(tips[x]||x)+'</li>').join('')+'</ul></div>':'')+
 (q.model?'<details><summary>'+(q.kind==='exact'?'Modèle à comparer':'Un exemple possible, pas la seule réponse')+'</summary><p class="e-written">'+esc(q.model)+'</p></details>':'')+
 (review?'<div class="e-rubric"><p><strong>Relecture avec un adulte</strong></p><p class="e-muted">Lisez ensemble. Cochez uniquement les critères réussis. Une formulation différente peut être correcte.</p>'+
 rubric(q).map((text,j)=>'<label class="e-check"><input type="checkbox" data-mark="'+i+'-'+j+'" '+(a.adult?.[j]?'checked':'')+'><span>'+esc(text)+'</span></label>').join('')+
 '<button class="e-back e-full" data-grade="'+i+'">Enregistrer la relecture</button></div>':'')+
 (a.adult!==null?'<p class="e-muted">Relecture enregistrée : '+a.adult.filter(Boolean).length+'/3 critères.</p>':''));
}
function summary(){
 const s=entry().session,pending=s.answers.filter(x=>x.status==='review').length,pass=s.answers.filter(x=>x.status==='pass').length;
 render(head('Mes écrits',label[s.phase]+' · Relecture')+card('<strong>'+pass+' / '+s.refs.length+' écrits validés</strong><p class="e-muted">'+(pending?pending+' écrit(s) en attente de relecture. Le logiciel vérifie les formes connues ; il ne prétend pas juger le sens automatiquement.':'Toutes les réponses ont été relues. Tu peux poursuivre.')+'</p>')+
 s.answers.map(answerCard).join('')+primary('e-finish',s.phase==='train'?'Passer à l’évaluation':'Enregistrer le résultat',pending>0));
 document.querySelectorAll('#mr055e [data-grade]').forEach(b=>b.onclick=()=>{const i=+b.dataset.grade,a=s.answers[i];a.adult=[0,1,2].map(j=>document.querySelector('[data-mark="'+i+'-'+j+'"]').checked);a.status=a.adult.every(Boolean)?'pass':'wrong';persist();summary()});
 bind('e-finish',finish)
}
function missedTags(a){if(a.adult!==null)return ['task','meaning','language'].filter((_,j)=>!a.adult[j]).concat(a.issues);return a.issues.length?a.issues:['task']}
function finish(){
 const e=entry(),s=e.session;if(s.answers.some(a=>a.status==='review'))return;
 const score=Math.round(s.answers.filter(a=>a.status==='pass').length/s.refs.length*100);
 const record={phase:s.phase,score,date:new Date().toISOString(),answers:s.answers.map(a=>({...a}))};e.history.push(record);e.history=e.history.slice(-18);
 if(s.phase==='train'){e.session=null;persist();return begin('test')}
 e.best=Math.max(score,e.best||0);
 if(score>=90){e.mastered=true;e.session=null;persist();render(head('Bravo !',course().title)+card('<strong>✓ Compétence validée · '+score+' %</strong><p>Tu as écrit et relu tes réponses.</p>')+primary('e-home','Retour aux compétences'));bind('e-home',home);return}
 s.screen='remediation';persist();remediation();
}
function remediation(){
 const s=entry().session,missed=s.answers.filter(a=>a.status==='wrong');
 const tags=[...new Set(missed.flatMap(missedTags))];
 render(head('Ma reprise ciblée',course().title)+card('<h2>Les points à travailler</h2>'+tags.map(t=>'<p>• '+esc(tips[t]||t)+'</p>').join(''))+
 missed.map(a=>{const q=qFor(a.ref);return card('<h2>Je relis mon premier écrit</h2><div class="e-written">'+esc(a.text)+'</div><p>'+esc(q.criterion||q.prompt)+'</p>'+(q.model?'<p class="e-muted">Exemple ou modèle : '+esc(q.model)+'</p>':'')+'<label>Ma version améliorée<textarea data-revise="'+a.ref+'" rows="4" maxlength="1500" spellcheck="false" autocorrect="off" autocomplete="off">'+esc(a.revision||'')+'</textarea></label><p class="e-muted" id="e-rev-status-'+a.ref+'" role="status"></p><label class="e-check" id="e-rev-adult-row-'+a.ref+'" hidden><input type="checkbox" data-rev-adult="'+a.ref+'" '+(a.revisionAdult?'checked':'')+'><span>Adulte : j’ai vérifié le sens, la consigne et la langue.</span></label>')}).join('')+
 primary('e-retry','Nouvelle évaluation ›',missed.some(a=>!tokens(a.revision||'').length)));
 function updateRevision(){let ready=true;for(const a of missed){const q=qFor(a.ref),v=a.revision||'',res=check(q,v),status=el('e-rev-status-'+a.ref),row=el('e-rev-adult-row-'+a.ref);const adult=res.status==='review'&&tokens(v).length>0;row.hidden=!adult;row.style.display=adult?'flex':'none';if(!tokens(v).length){status.textContent='Écris une nouvelle réponse.';ready=false}else if(res.status==='wrong'){status.textContent='À revoir : '+res.issues.map(x=>tips[x]||x).join(' · ');ready=false}else if(adult&&!a.revisionAdult){status.textContent='Relis cette réponse libre avec un adulte.';ready=false}else status.textContent='✓ Reprise vérifiée.'}el('e-retry').disabled=!ready;persist()}
 document.querySelectorAll('#mr055e [data-revise]').forEach(input=>input.oninput=()=>{const a=missed.find(a=>a.ref===+input.dataset.revise);a.revision=input.value;a.revisionAdult=false;document.querySelector('[data-rev-adult="'+a.ref+'"]').checked=false;updateRevision()});
 document.querySelectorAll('#mr055e [data-rev-adult]').forEach(input=>input.onchange=()=>{const a=missed.find(a=>a.ref===+input.dataset.revAdult);a.revisionAdult=input.checked;updateRevision()});updateRevision();
 bind('e-retry',()=>{const e=entry(),last=e.history[e.history.length-1];if(last)last.revisions=missed.map(a=>({ref:a.ref,text:a.revision}));persist();begin(s.phase==='retry'?'test':'retry')});
}
function portfolio(){
 const cs=root.MR055E_DATA.filter(c=>entry(c.id).history.length||entry(c.id).session);
 render(head('Mes productions et progrès',path()+' · Écrits sauvegardés sur cet appareil')+
 (cs.length?cs.map(c=>{const e=entry(c.id),last=e.history[e.history.length-1];return card('<h2>'+esc(c.title)+'</h2><p>'+esc(status(e))+(last?' · '+last.score+' % au dernier atelier':'')+'</p>'+
 e.history.slice(-3).reverse().map(h=>'<details><summary>'+esc(label[h.phase])+' · '+h.score+' %</summary>'+h.answers.map(a=>'<p class="e-muted">'+esc(qForPortfolio(c,a.ref).prompt)+'</p><div class="e-written">'+esc(a.text)+'</div><p>'+esc(a.status==='pass'?'Validé':'À reprendre')+'</p>').join('')+(h.revisions||[]).map(r=>'<p>Version retravaillée</p><div class="e-written">'+esc(r.text)+'</div>').join('')+'</details>').join('')+'<button class="e-back e-full" data-open="'+c.id+'">Voir la compétence</button>')}).join(''):card('<p>Tu n’as pas encore enregistré de production écrite.</p>')));
 document.querySelectorAll('#mr055e [data-open]').forEach(b=>b.onclick=()=>openCourse(b.dataset.open))
}
function qForPortfolio(c,r){return c[mode][r]}
const css=`
body:has(#mr055e) #mrfab,body:has(#mr055e) #mrbar{display:none!important}
#mr055e{font:500 16px/1.5 var(--body,Nunito,system-ui,sans-serif);color:var(--ink);padding:4px 0 90px;overflow-wrap:break-word}
#mr055e *{box-sizing:border-box}#mr055e h1{font:800 clamp(23px,6vw,28px)/1.15 var(--display);text-align:center;margin:15px 0 8px}#mr055e h2{font:800 19px/1.25 var(--display);margin:14px 0 9px}#mr055e p{margin:8px 0}#mr055e .e-muted{font-size:13px;font-weight:700;color:var(--soft)}
#mr055e button{font:700 15px var(--body);min-height:44px;max-width:100%;border-radius:14px;cursor:pointer;white-space:normal}#mr055e button:disabled{opacity:.55;cursor:default}
#mr055e .e-back,#mr055e .e-switch button{background:var(--card);border:1px solid var(--line);color:var(--ink);padding:10px 14px}#mr055e .e-full{width:100%;margin-top:8px}
#mr055e .e-primary{display:block;width:100%;background:var(--gn);color:var(--card);border:0;padding:12px 14px;margin:12px 0;font-weight:800}
#mr055e .e-switch,#mr055e .e-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}#mr055e .e-switch [aria-pressed=true]{background:var(--gn);color:var(--card);border-color:var(--gn)}
#mr055e .e-card{background:var(--card);border:1px solid var(--line);padding:14px;border-radius:17px;margin:12px 0}#mr055e .e-tile{background:var(--card);border:2px solid var(--line);min-width:0;min-height:100px;padding:12px 10px;text-align:left;display:flex;flex-direction:column;justify-content:space-between;color:var(--ink);gap:7px;line-height:1.3}
#mr055e .e-tile strong{font-size:15px}#mr055e .e-tile small{font-size:12px;color:var(--gn)}#mr055e .e-tile span{font-size:11px;color:var(--gn);background:var(--gn-bg);padding:5px 7px;border-radius:10px}
#mr055e .e-bar{height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin:12px 0}#mr055e .e-bar i{display:block;height:100%;background:var(--gn);border-radius:8px}
#mr055e .e-support,#mr055e .e-written{white-space:pre-wrap;overflow-wrap:anywhere;border-radius:12px;background:var(--bg);padding:12px;font-size:18px;line-height:1.6;border-left:3px solid var(--gn)}
#mr055e textarea{display:block;width:100%;min-width:0;max-width:100%;font:500 18px/1.5 var(--body);color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px;resize:vertical;margin:8px 0}
#mr055e label{font-weight:800}#mr055e details{padding:10px 0;border-top:1px solid var(--line)}#mr055e summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700}#mr055e .e-alert{background:var(--gn-bg);border-radius:12px;padding:10px;margin:10px 0}
#mr055e .e-check{display:flex;align-items:center;gap:10px;min-height:44px;font-size:14px;font-weight:600;margin:8px 0}#mr055e .e-check input{flex:0 0 24px;width:24px;height:24px;accent-color:var(--gn)}
#mr055e .e-images{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0}#mr055e .e-images.single{grid-template-columns:1fr}#mr055e .e-picture{background:linear-gradient(180deg,#e1f4ff 0 74%,#c9e8c2 74%);min-height:105px;border:1px solid #b6d1d1;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#21374b;text-align:center}#mr055e .e-picture span{font-size:clamp(29px,9vw,44px);line-height:1.5}#mr055e .single .e-picture span{font-size:clamp(27px,10vw,54px);letter-spacing:1px}#mr055e .e-picture small{font-size:12px;font-weight:800}
`;
root.MRECR055E={open(c,opts=null){ctx=c;mode=opts?.mode==='a'?'a':opts?.mode==='s'?'s':state().mode==='a'?'a':'s';if(opts?.id&&course(opts.id)&&allowed(opts.id)){openCourse(opts.id);return}home()},check,normalize};
})(typeof window==='undefined'?globalThis:window);
