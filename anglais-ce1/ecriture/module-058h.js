/* MR-ANG-058H — isolated CE1 writing workshop. No external writing service or automatic free-text grade. */
(function(){'use strict';
const {lessons,worlds,icons}=window.MRANG058H_DATA,KEY='mr-ang-ce1-058h-v1',byId=new Map(lessons.map(l=>[l.id,l]));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll('#ang058h '+s)],on=(id,f)=>{if($(id))$(id).onclick=f},button=(id,t,attrs='')=>'<button type="button" id="'+id+'" '+attrs+'>'+esc(t)+'</button>';
const pad=n=>String(n).padStart(2,'0'),state=()=>{save[KEY]??={courses:{},journal:{}};return save[KEY]},entry=id=>state().courses[id]||{},allowed=l=>l.track==='S'||entry('058H-'+pad(l.number)+'-S').mastered,
put=(id,v)=>{state().courses[id]={...entry(id),...v};persist()},record=id=>state().journal[id]||{},saveRecord=(id,v)=>{state().journal[id]={...record(id),...v};persist()};
let annualBack=null;
let track='S',world=0,course=null,view='menu',run=null,observ=null,epoch=0,heard=false,memoryHidden=false,checked=false,last='',audioRate=1;
const checkItems=['J’ai répondu à la consigne.','J’ai vérifié les majuscules.','J’ai choisi les bons mots.','J’ai vérifié l’ordre des mots.','J’ai relu l’orthographe.','J’ai vérifié la ponctuation.','J’ai relu ma production.'];
const current=()=>run.items[run.pos], testing=()=>run.phase==='test';
function stop(){epoch++;try{speechSynthesis.cancel()}catch{}}
window.addEventListener('pagehide',stop);
function render(html){
 stop();app.innerHTML=tabs('k')+'<main id="ang058h"><header>'+button('h-back','‹ Retour')+'<strong>English · CE1</strong><small>'+(track==='S'?'Scolaire':'Avancé')+'</small></header>'+html+'</main>';
 bindTabs();on('h-back',()=>{if((view==='lesson')&&annualBack){const fn=annualBack;annualBack=null;fn();return;}if(view==='menu'){CG.ka=null;culture()}else if(view==='world'||view==='journal')menu();else if(view==='lesson')worldMenu();else lesson()});
 observ?.disconnect();observ=new MutationObserver(()=>{if(!$('ang058h')){stop();observ.disconnect()}});observ.observe(app,{childList:true});
}
function menu(){view='menu';render('<h1>My writing workshop</h1><div class="h-hero"><img src="img/nv/rico.jpg" alt="Rico"><p>Découvre les mots écrits et exprime tes idées. Atelier facultatif, en complément de l’oral.</p></div><div class="h-grid">'+button('h-school','Scolaire','aria-pressed="'+(track==='S')+'"')+button('h-advanced','Avancé · facultatif','aria-pressed="'+(track==='A')+'"')+'</div><div class="h-grid">'+worlds.map((w,i)=>{let l=lessons.filter(x=>x.track===track&&x.world===i);return '<button data-world="'+i+'"><span class="h-icon">'+icons[i]+'</span><b>'+esc(w)+'</b><small>'+l.filter(x=>entry(x.id).mastered).length+' / '+l.length+' acquis</small></button>'}).join('')+'</div>'+button('h-journal','📒 Mon carnet d’écrivain'));on('h-school',()=>{track='S';menu()});on('h-advanced',()=>{track='A';menu()});on('h-journal',journal);all('[data-world]').forEach(b=>b.onclick=()=>{world=+b.dataset.world;worldMenu()})}
function worldMenu(){view='world';render('<h1>'+esc(worlds[world])+'</h1><div class="h-grid">'+lessons.filter(l=>l.world===world&&l.track===track).map(l=>'<button data-course="'+l.id+'" '+(allowed(l)?'':'disabled')+'><small>'+pad(l.number)+' · '+(entry(l.id).mastered?'Validé':allowed(l)?'À pratiquer':'Scolaire à valider')+'</small><b>'+esc(l.title)+'</b></button>').join('')+'</div>');all('[data-course]').forEach(b=>b.onclick=()=>{course=byId.get(b.dataset.course);lesson()})}
function lesson(){view='lesson';let p=entry(course.id);
 render('<h1>'+esc(course.title)+'</h1><section class="h-card"><p>'+esc(course.lesson)+'</p><div class="h-example">'+esc(course.example)+'</div><p>Découvre le modèle, pratique, puis écris seul. La compréhension et la communication orales restent prioritaires.</p></section><div class="h-grid">'+button('h-guided','📖 Entraînement guidé')+button('h-practice','✏️ Écrire seul')+(p.pending?button('h-remedy','🛠️ Remédiation'):'')+button('h-test',p.failed?'Nouvelle évaluation':p.mastered?'Révision':course.objective?'Évaluation':'Observation avec un adulte',p.pending?'disabled':'')+(p.active?button('h-resume','▶ Reprendre ma séance'):'')+'</div><p class="h-note">'+(course.objective?'Validation à 90 % sur les réponses objectivement évaluables.':'Production libre : aucun score automatique. Une observation qualitative de l’adulte est nécessaire.')+'</p>');
 on('h-guided',()=>start('guided'));on('h-practice',()=>start('practice'));on('h-remedy',()=>start('remedy'));on('h-test',()=>start('test'));on('h-resume',resume);
}
function stash(){put(course.id,{active:{phase:run.phase,bank:run.bank,reused:run.reused,recovery:!!run.recovery,pos:run.pos,results:run.results,locked:run.locked||null}})}
function itemsFor(phase,bank){return phase==='test'?course.banks[bank]:course[phase]}
function start(phase){
 const p=entry(course.id);
 if(phase==='test'&&p.pending)return;
 let bank=phase==='test'?(p.nextBank||0):0,reused=false;
 if(phase==='test'&&bank>=course.banks.length){view='summary';render('<h1>Révisions</h1><section class="h-card"><p>Les trois banques inédites ont été utilisées. Une reprise accompagnée sur une banque connue est possible après la remédiation. Ce n’est pas une banque nouvelle.</p>'+button('h-review','Réviser la première banque')+button('h-return','Retour au cours')+'</section>');on('h-return',lesson);on('h-review',()=>{const recovery=!p.mastered;if(recovery&&!confirm('Un adulte confirme-t-il que l’enfant a terminé la remédiation et refait cette évaluation sans les réponses sous les yeux ?'))return;beginRun(phase,0,true,recovery)});return}
 beginRun(phase,bank,reused||!!p.mastered&&phase==='test');
}
function beginRun(phase,bank,reused,recovery=false){run={recovery,phase,bank,reused,items:itemsFor(phase,bank),pos:0,results:[]};stash();question()}
function resume(){let a=entry(course.id).active;if(!a)return;run={...a,items:itemsFor(a.phase,a.bank)};if(run.pos>=run.items.length)finish();else question()}
const normalize=s=>String(s).trim().normalize('NFC').replace(/[’‘]/g,"'");
const letters=s=>normalize(s).toLowerCase().replace(/[^a-z]/g,'');
const punctuation=s=>normalize(s).replace(/[.!?]/g,'');
function same(a,b){return normalize(a)===normalize(b)}
function checkObjective(q,s){
 let v=normalize(s);if(q.accepted.some(a=>same(a,v)))return {correct:true,notes:['Réponse correcte.']};
 let a=q.answer,notes=[];
 if(v.toLowerCase()===a.toLowerCase()&&v!==a)notes.push('Majuscules et minuscules : respecte exactement la casse attendue.');
 else{
  if(/\bi\b/.test(v)&&/\bI\b/.test(a)||/^[a-z]/.test(v)&&/^[A-Z]/.test(a))notes.push('Majuscule : vérifie la première lettre et le pronom I.');
  if(/[.?!]$/.test(a)&&!v.endsWith(a.slice(-1)))notes.push('Ponctuation : termine avec le signe demandé (« '+a.slice(-1)+' »).');
  if(letters(v)===letters(a)&&punctuation(v).replaceAll(' ','').toLowerCase()===punctuation(a).replaceAll(' ','').toLowerCase()&&v.split(' ').length!==a.split(' ').length)notes.push('Espaces : sépare correctement les mots.');
  if(/\bI likes\b/i.test(v))notes.push('Grammaire : après I, écris like, sans s.');
  if(/\bdo(?:n't| not) likes\b/i.test(v))notes.push('Grammaire : après do not ou don’t, utilise la base verbale like.');
  if(/\bapels\b/i.test(v)&&/\bapples\b/i.test(a))notes.push('Orthographe : apples contient deux p.');
 }
 if(!notes.length)notes.push('Compare ta réponse à la forme demandée. Relis les lettres, les mots et la consigne.');
 return {correct:false,notes};
}
function freeHints(v){
 let notes=[];
 if(/^[a-z]/.test(v)&&!/^https?:/.test(v))notes.push('Majuscule : vérifie le début de la phrase.');
 if(/\bi\b/.test(v))notes.push('Majuscule : le pronom I s’écrit en majuscule.');
 if(/\bI likes\b/i.test(v))notes.push('Grammaire : avec I, on écrit like, pas likes.');
 if(/\bapels\b/i.test(v))notes.push('Orthographe : si tu veux dire pommes, écris apples.');
 if(!/[.?!]$/.test(v)&&current().number!==32)notes.push('Ponctuation : si tu as écrit une phrase complète, ajoute le signe final adapté.');
 if(/ {2,}/.test(v))notes.push('Espaces : vérifie les espaces entre les mots.');
 return notes.length?notes:['Relis le sens, les mots et la consigne avec un adulte. Le correcteur ne sait pas valider toutes les formulations.'];
}
function audioControls(q){
 return q.audio?'<div class="h-grid">'+button('h-listen','🔊 Écouter')+button('h-slow','🐢 Ralentir')+button('h-segment','Écouter par segment')+'</div><p id="h-audio-status" role="status">Écoute avant de répondre.</p><details><summary>Si le son est indisponible : aide adulte</summary><p>Attention, texte réservé à l’adulte.</p><p>'+esc(q.audio)+'</p>'+button('h-adult-listen','L’adulte a dicté à voix haute')+'</details>':'';
}
function speak(q,rate,segments){
 stop();const token=epoch;let voice;
 try{voice=speechSynthesis.getVoices().find(v=>/^en[-_]GB$/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en[-_]/i.test(v.lang));if(!voice)throw Error('voice');let a=segments?q.audio.match(/.{1,24}(?:\s|$)|\S+/g)||[q.audio]:[q.audio];const play=i=>{if(token!==epoch)return;if(i>=a.length){heard=true;status('Écoute terminée.');enable();return}let u=new SpeechSynthesisUtterance(a[i]);u.lang=voice.lang;u.voice=voice;u.rate=rate;u.onend=()=>{if(token===epoch)setTimeout(()=>play(i+1),segments?700:0)};u.onerror=()=>{if(token===epoch)status('Audio indisponible. Demande à un adulte de dicter. Aucune pénalité.')};speechSynthesis.speak(u)};status('Écoute…');play(0)}catch(e){status('Aucune voix anglaise disponible. Demande à un adulte de dicter. Aucune pénalité.')}
}
function status(s){if($('h-audio-status'))$('h-audio-status').textContent=s}
function enable(){if($('h-check'))$('h-check').disabled=(!$('h-text')?.value.trim()||!heard||!memoryHidden)}
function question(){
 view='question';let q=current(),p=record(q.id);heard=!q.audio;memoryHidden=q.mode!=='memory';checked=false;last='';
 let title=(testing()?(run.recovery?'Reprise accompagnée':run.reused?'Révision':'Évaluation'):run.phase==='remedy'?'Remédiation':run.phase==='guided'?'Guidé':'Autonome');
 render('<h1>'+esc(course.title)+'</h1><p class="h-note">'+title+' · '+(run.pos+1)+'/'+run.items.length+'</p><section class="h-card">'+(q.picture?'<div class="h-picture" role="img" aria-label="Illustration">'+esc(q.picture)+'</div>':'')+'<p class="h-prompt">'+esc(q.prompt)+'</p>'+(q.model?'<div id="h-model" class="h-example">'+esc(q.model)+'</div>':'')+(q.mode==='memory'?button('h-hide','Cacher le modèle'):'')+(!testing()&&q.hint?'<details><summary>Un exemple pour m’aider</summary><p>'+esc(q.hint)+'</p></details>':'')+audioControls(q)+'<label for="h-text">Ta production</label><textarea id="h-text" rows="'+(q.mode==='free'?4:2)+'" lang="en" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="off" placeholder="Write here…">'+esc(p.draft||'')+'</textarea><p id="h-count" class="h-note" aria-live="polite"></p>'+button('h-check',q.mode==='free'?'Relire et vérifier':'Vérifier ma réponse')+'<div id="h-feedback" aria-live="polite"></div></section>');
 const field=$('h-text');if(q.mode==='memory')field.disabled=true;
 function count(){let t=field.value.trim();$('h-count').textContent=(t?t.split(/\s+/).length:0)+' mot(s) · Brouillon sauvegardé sur cet appareil'}
 field.oninput=()=>{checked=false;$('h-feedback').innerHTML='';saveRecord(q.id,{draft:field.value,course:course.id,updated:new Date().toISOString()});count();enable()};count();enable();
 on('h-hide',()=>{$('h-model').hidden=true;$('h-hide').hidden=true;memoryHidden=true;field.disabled=false;field.focus();enable()});
 on('h-listen',()=>speak(q,1,false));on('h-slow',()=>speak(q,.75,false));on('h-segment',()=>speak(q,.85,true));on('h-adult-listen',()=>{heard=true;status('Dictée adulte confirmée.');enable()});
 on('h-check',()=>review(q,field.value));if(run.locked&&run.locked.id===q.id){field.value=run.locked.value;field.disabled=false;heard=true;memoryHidden=true;enable();review(q,run.locked.value)}
}
function review(q,v){
 if($('h-check').disabled)return;
 last=v.trim();checked=true;const old=record(q.id),notes=q.mode==='free'?freeHints(last):checkObjective(q,last).notes;
 const versions=[...(old.versions||[])];if(!versions.length||versions.at(-1).text!==last)versions.push({text:last,notes,at:new Date().toISOString()});
 saveRecord(q.id,{draft:last,course:course.id,prompt:q.prompt,versions,status:'À relire',updated:new Date().toISOString()});
 let objective=q.mode!=='free',result=objective?checkObjective(q,last):null,reviewItems=[21,32].includes(q.number)?[checkItems[0],checkItems[2],checkItems[4],checkItems[6]]:checkItems;
 $('h-feedback').innerHTML='<div class="h-feedback"><strong>'+ (objective?(result.correct?'Bravo !':'À corriger'):'Relis ta production')+'</strong><ul>'+notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>'+(objective&&!result.correct?'<p>Modèle attendu : <b>'+esc(q.answer)+'</b></p>':'')+(!objective?'<p>Aucune note automatique : la pertinence et les autres formulations doivent être examinées par un adulte.</p><fieldset><legend>Ma relecture</legend>'+reviewItems.map((x,i)=>'<label><input type="checkbox" data-review="'+i+'"> '+esc(x)+'</label>').join('')+'</fieldset>':'')+(objective?(testing()?button('h-next','Suivant'):button('h-next','Suivant')+(!result.correct?button('h-edit','Corriger ma réponse'):'') ):button('h-edit','Améliorer mon texte')+(testing()?'<fieldset><legend>Observation adulte</legend>'+q.criteria.map((c,i)=>'<label>'+esc(c)+'<select data-criterion="'+i+'"><option value="">Choisir</option><option value="yes">Atteint</option><option value="help">Avec aide</option><option value="review">À travailler</option></select></label>').join('')+'<label><input type="checkbox" id="h-attest"> J’ai lu la production et j’accepte toute formulation pertinente.</label>'+button('h-next','Attester et continuer','disabled')+'</fieldset>':button('h-next','Enregistrer et continuer','disabled')))+'</div>';
 if(objective&&testing()){run.locked={id:q.id,value:last};stash();$('h-text').readOnly=true;$('h-check').disabled=true}
 const validate=()=>{if(!$('h-next')||objective)return;let n=all('[data-review]').filter(x=>x.checked).length;let needed=reviewItems.length;let criteria=all('[data-criterion]');$('h-next').disabled=n<needed||(testing()&&(!criteria.every(x=>x.value)||!$('h-attest').checked))};
 all('[data-review],[data-criterion],#h-attest').forEach(el=>el.onchange=validate);validate();
 on('h-edit',()=>{$('h-feedback').innerHTML='';$('h-text').focus();checked=false;enable()});
 on('h-next',()=>{if(!checked||$('h-next').disabled)return;let adult=all('[data-criterion]').map(x=>x.value),resultObj=objective?checkObjective(q,last):null;let pass=objective?resultObj.correct:testing()?adult.every(x=>x==='yes'||x==='help'):null;
  saveRecord(q.id,{status:objective?(pass?'Correct':'À améliorer'):testing()?(pass?'Attesté':'À améliorer'):'Relu',adult,draft:last});
  run.results.push({id:q.id,pass,notes,adult});run.locked=null;run.pos++;stash();if(run.pos>=run.items.length)finish();else question()
 });
}
function finish(){
 view='summary';let p=entry(course.id),score=course.objective?Math.round(run.results.filter(r=>r.pass).length*100/run.results.length):null,ok=course.objective?score>=90:run.results.every(r=>r.pass===true),test=testing();
 if(test){put(course.id,{active:null,mastered:!!p.mastered||((!run.reused||run.recovery)&&ok),failed:!ok,pending:!ok,nextBank:run.reused?(p.nextBank||0):Math.max(p.nextBank||0,run.bank+1),history:[...(p.history||[]),{bank:run.bank,reused:run.reused,recovery:!!run.recovery,score,observation:course.objective?null:ok?'Attesté':'À travailler',results:run.results,date:new Date().toISOString()}]})}
 else put(course.id,{active:null,...(run.phase==='remedy'?{pending:false,remedyAt:new Date().toISOString()}:{} )});
 let title=test?(ok?'Bravo !':'À consolider'):'Atelier terminé';
 render('<h1>'+title+'</h1><section class="h-card"><p>'+(test?(course.objective?score+' % · '+(ok?'Seuil atteint':'Remédiation nécessaire'):(ok?'Production attestée par l’adulte':'Production à retravailler')):'Tes productions sont conservées dans le carnet.')+'</p>'+(test&&run.reused&&!run.recovery?'<p>Révision, non comptée comme une validation nouvelle.</p>':'')+(!ok&&test?'<p>Reprends la remédiation. Les questions de la prochaine banque seront différentes tant qu’une banque inédite reste disponible.</p>':'')+button('h-return','Retour au cours')+button('h-to-journal','Voir mon carnet')+'</section>');
 on('h-return',lesson);on('h-to-journal',journal);
}
function journal(){
 view='journal';let list=Object.entries(state().journal).filter(([id,r])=>r.course&&byId.get(r.course)?.track===track);
 render('<h1>My writing journal</h1><div class="h-grid"><div class="h-stat"><b>'+list.length+'</b><small>Productions et brouillons</small></div><div class="h-stat"><b>'+list.filter(([id,r])=>r.status==='Attesté'||r.status==='Correct'||r.status==='Relu').length+'</b><small>Terminées</small></div></div>'+(list.length?list.sort((a,b)=>(b[1].updated||'').localeCompare(a[1].updated||'')).map(([id,r])=>'<details class="h-card"><summary>'+esc(byId.get(r.course)?.title||'Atelier')+' · '+esc(r.status||'Brouillon')+'</summary><p>'+esc(r.prompt||'Brouillon en cours')+'</p><p class="h-example">'+esc(r.draft)+'</p>'+ (r.versions||[]).map((v,i)=>'<section><h3>Version '+(i+1)+'</h3><p class="h-example">'+esc(v.text)+'</p><ul>'+v.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></section>').join('')+'</details>').join(''):'<p>Tu n’as encore rien écrit.</p>'));
}
window.MRANG058H={openCourse(id,back){const c=byId.get(id);if(!c||!(allowed(c)))return false;annualBack=back;track=c.track;world=c.world;course=c;lesson();return true},open(){annualBack=null;track='S';menu()},checkObjective};
})();
