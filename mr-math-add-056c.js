/* MR-MATH-056C pédagogique — calcul écrit, méthodes choisies et remédiation. */
(function(root){'use strict';
const D=()=>root.MRMATHADD056C_DATA,V=()=>root.MRNumVisuals,K=()=>root.MRMathOpVisuals;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const theme=()=>({galaxie:'galaxy',iles:'island',avion:'plane','terre-etoiles':'earth'})[document.documentElement.dataset.voyage]||'galaxy';
const PHASE={guided:'Application guidée',practice:'Entraînement',assessment:'Évaluation',remediation:'Reprise ciblée'};
const LABEL={mental:'Calcul de tête',columns:'Opération posée',decompose:'Décomposer',objects:'Collections',line:'Droite graduée',bar:'Schéma en barres'};
const ERR={alignment:'Aligne les unités avec les unités, les dizaines avec les dizaines.',carry:'Vérifie l’échange de dix et la retenue au rang suivant.',exchange:'Vérifie les échanges entre unités, dizaines et centaines, sans changer la valeur.',direction:'Vérifie le sens du déplacement.',comprehension:'Relis l’histoire : que connais-tu et que cherches-tu ?',calculation:'Reprends le calcul avec la méthode de ton choix.',objects:'Recompte les objets sans en oublier.',line:'Vérifie le sens et la taille des sauts.',decompose:'Vérifie les valeurs de même rang.'};
const fields=q=>q.kind==='fields'?q.data.fields:['Ton résultat'];
const cleanInt=v=>/^\d{1,4}$/.test(String(v??'').trim())?Number(String(v).trim()):null;
const state=q=>({id:q.id,fields:[],chosen:null,method:q.method,align:0,tries:0,errors:[],locked:false,correct:false,message:'',kit:false});
const value=(q,s)=>q.kind==='choice'?s.chosen:q.kind==='story'?[s.chosen,cleanInt(s.fields[0])]:q.kind==='fields'?q.data.fields.map((_,i)=>cleanInt(s.fields[i])):cleanInt(s.fields[0]);
const correct=(q,s)=>JSON.stringify(value(q,s))===JSON.stringify(q.expected);
const ready=(q,s)=>!s.locked&&(q.kind==='choice'?s.chosen!==null:q.kind==='story'?s.chosen!==null&&cleanInt(s.fields[0])!==null:q.kind==='fields'?fields(q).every((_,i)=>cleanInt(s.fields[i])!==null):cleanInt(s.fields[0])!==null);
const symbol=o=>o==='-'?'−':'+';
function feedbackType(q,s){if(q.kind==='story'&&s.chosen!==q.expected[0])return 'comprehension';if(q.skill===3)return 'comprehension';if(q.skill===12&&cleanInt(s.fields[1])!==q.expected[1])return 'carry';if(q.skill===17&&cleanInt(s.fields[0])!==q.expected[0])return 'exchange';if(q.skill===29&&cleanInt(s.fields[0])!==q.expected[0])return 'comprehension';return 'calculation'}
function mark(q,s,config,ok,type=null){if(!config.rem&&cur&&root.MRMATH056B){if(ok)MRMATH056B.feedback(M[cur.m],cur.i,'ok');else MRMATH056B.feedback(M[cur.m],cur.i,'ko',type)}if(!ok&&type){s.errors.push(type);s.tries++}}
function fail(q,s,c,type){mark(q,s,c,false,type);s.message='Pas encore. '+(ERR[type]||ERR.calculation)}
function pass(q,s,c){mark(q,s,c,true);s.locked=true;s.correct=true;s.message='Bravo ! '+q.explain}
function reveal(q,s,c){if(s.locked||s.tries<2)return;if(!c.rem&&cur&&root.MRMATH056B)MRMATH056B.reveal(M[cur.m],cur.i);s.locked=true;s.correct=false;s.message='Correction : '+q.explain}
const numericField=(label,i,s)=>'<label class="a6-label">'+esc(label)+'<input type="text" inputmode="numeric" autocomplete="off" data-add-field="'+i+'" value="'+esc(s.fields[i]??'')+'" '+(s.locked?'disabled':'')+'></label>';
function choice(q,s){return '<div class="a6-choices" role="group" aria-label="Choix">'+q.data.options.map((o,i)=>'<button type="button" data-add-choice="'+i+'" aria-pressed="'+(s.chosen===o)+'" '+(s.locked?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'}
function controls(q,s){if(q.kind==='choice')return choice(q,s);if(q.kind==='story')return '<fieldset><legend>Quelle opération choisis-tu ?</legend>'+choice(q,s)+'</fieldset>'+numericField('Ton résultat',0,s);return fields(q).map((f,i)=>numericField(f,i,s)).join('')}
function bar(t){return '<div class="a6-bars">'+t.map((n,i)=>'<div class="a6-bar-row"><span>Quantité '+(i+1)+'</span><div class="a6-bar-track"><b style="width:'+Math.max(4,n/Math.max(...t)*100)+'%">'+n+'</b></div></div>').join('')+'</div>'}
function neutral(q){let d=q.data,t=d.terms;
 if(d.pattern){return '<div class="a6-chain"><b>Départ : '+t[0]+'</b><span>Première étape</span><em>'+(d.pattern[0]==='+'?'+ '+t[1]:'− '+t[2])+'</em><span>Deuxième étape</span><em>'+(d.pattern[1]==='+'?'+ '+t[1]:'− '+t[2])+'</em></div>'}
 if(q.skill===23||q.skill===3||q.skill===24||q.skill===25)return '';
 if(q.kind==='story'){if(q.method==='objects'&&t.every(n=>n<=60)){const visualTheme=q.prompt.includes('pommes')?'earth':theme();return '<div class="a6-collections">'+t.map((n,i)=>'<div><b>Quantité '+(i+1)+'</b>'+V().collection(n,visualTheme)+'</div>').join('')+'</div><p class="a6-object-note">Chaque objet dessiné représente un élément de l’histoire.</p>'}return bar(t)}
 if(q.skill===22)return bar(t);return null;
}
function possible(q){if(q.kind==='story'||q.kind==='choice'||q.kind==='fields')return q.alternatives.filter(x=>['mental','bar','decompose','columns'].includes(x));let t=q.data.terms,o=q.data.op;if(!t||q.skill===23||q.skill===25||q.skill===24||q.skill===22)return ['mental'];if(q.phase==='assessment'&&[4,5,6,7,8,9].includes(q.skill)){let methods=K().methods(K().trace(t,o));return [methods.includes(q.method)?q.method:'decompose']}return [...new Set([...q.alternatives.filter(x=>x==='mental'||x==='bar'||K().methods(K().trace(t,o)).includes(x)),'mental'])]}
function illustration(q,m,solution=false){
 let d=q.data,t=d.terms;if(!t)return '';
 if(d.pattern||q.kind==='story'||q.skill===22||[3,23,24,25].includes(q.skill)){let n=neutral(q);if(solution&&q.kind==='story'&&q.method==='objects'&&t.every(v=>v<=60)&&D().result(t,d.op)<=60){let z=D().result(t,d.op),v=q.prompt.includes('pommes')?'earth':theme();n+=(d.op==='+'?'<div class="a6-collection-result"><b>Collections réunies</b>':'<div class="a6-collection-result"><b>Objets restants</b>')+V().collection(z,v)+'<strong>'+z+' en tout.</strong></div>'}return n||''}
 if(m==='bar')return bar(t);
 if(m==='mental'&&!solution)return '';
 let method=m==='mental'?'decompose':m;if(!K().methods(K().trace(t,d.op)).includes(method))method='decompose';
 return K().render(t,d.op,method,theme(),{solution});
}
function isInteractive(q,s){if(q.kind==='column')return true;if(q.kind!=='number'||[22,23,24,25].includes(q.skill)||s.method==='mental'||s.method==='bar')return false;return true}
function methods(q,s){if(q.kind==='column'||q.kind==='choice'||q.kind==='story'||q.kind==='fields')return '';let avail=possible(q);if(avail.length<2)return '';return '<div class="a6-methods" role="group" aria-label="Méthode de calcul">'+avail.map(x=>'<button type="button" data-add-method="'+x+'" aria-pressed="'+(s.method===x)+'" '+(s.locked?'disabled':'')+'>'+LABEL[x]+'</button>').join('')+'</div>'}
const wrap=(body)=>'<div class="a6-panel">'+body+'</div>';
function alignGrid(t,idx,offset){let digits=String(t[idx]).split(''),top=String(t[0]).split('');let row=(list,shift)=>Array.from({length:4},(_,j)=>{let ix=j-(4-list.length-shift);return '<span class="a6-pos-'+j+'">'+(list[ix]??'')+'</span>'}).join('');return '<div class="a6-align-grid" aria-hidden="true"><div class="a6-pos-row a6-pos-head">'+['M','C','D','U'].map((x,i)=>'<b class="a6-pos-'+i+'">'+x+'</b>').join('')+'</div><div class="a6-pos-row">'+row(top,0)+'</div><div class="a6-pos-row">'+row(digits,offset)+'</div></div>'}
function alignment(q,s){let t=q.data.terms,idx=s.align+1;let options=[0,1,...(String(t[idx]).length<=2?[2]:[])];if((Number(q.id.split('-').at(-1))+idx)%2)options.reverse();else if(options.length===3)options=[1,0,2];return '<h3>Aligne le terme '+t[idx]+'</h3><p>Choisis la disposition où les chiffres de même rang sont alignés.</p><div class="a6-align-options">'+options.map((offset,i)=>'<button type="button" class="a6-align" data-add-align="'+offset+'" aria-label="Disposition '+String.fromCharCode(65+i)+'">'+alignGrid(t,idx,offset)+'<b>Disposition '+String.fromCharCode(65+i)+'</b></button>').join('')+'</div>'}
const status=(s)=>s.message?'<p role="status" class="a6-feedback '+(s.locked&&s.correct?'ok':'ko')+'">'+esc(s.message)+'</p>':'';
function actions(q,s,kit=false){if(s.locked)return '<button type="button" id="next" class="go a6-check">Suivant ›</button>';return (!kit?'<button type="button" id="add-check" class="go a6-check" '+(!ready(q,s)?'disabled':'')+'>Vérifier ma réponse</button>':'')+(s.tries>=2?'<button type="button" id="add-reveal" class="a6-secondary">Voir la correction et continuer</button>':'')}
function speak(q){try{if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)throw Error();speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(q.prompt);u.lang='fr-FR';u.rate=.88;speechSynthesis.speak(u)}catch(e){let x=document.querySelector('#add-audio-status');if(x)x.textContent='Audio indisponible : lis la consigne.'}}
function drawExercise(q,s,config){
 const host=config.host||app,headHTML=config.rem?'<div class="top"><button type="button" class="back" id="add-rem-back">‹ Retour aux résultats</button></div>':head();let t=q.data.terms,posed=q.kind==='column',needAlign=posed&&s.align<t.length-1&&!s.locked;
 let avail=possible(q);if(q.kind==='number'&&!avail.includes(s.method))s.method=avail.includes('decompose')?'decompose':avail.find(x=>x!=='mental')||'mental';
 let interactive=!needAlign&&!s.locked&&isInteractive(q,s),visual=needAlign?'':interactive?'':illustration(q,s.method,false);
 let body='<div class="a6-phase"><b>'+PHASE[q.phase]+' · '+esc(config.progress||'')+'</b><span>'+ (q.phase==='assessment'?'Réponse autonome':'Non noté')+'</span></div>'+wrap('<h2>'+esc(q.prompt)+'</h2>'+(!posed?methods(q,s):'')+(needAlign?alignment(q,s):interactive?([4,5].includes(q.skill)?'<p class="a6-object-note">Les objets dessinés représentent les éléments de l’histoire.</p>':'')+'<div id="add-kit"></div>':(visual?'<div class="a6-source">'+visual+'</div>':'')+(!s.locked?controls(q,s):'')+(!s.locked&&q.phase!=='assessment'&&[12,17].includes(q.skill)?'<button type="button" class="a6-secondary" id="add-manipulate">Manipuler le calcul pas à pas</button><div id="add-guide"></div>':''))+(q.phase!=='assessment'?'<button type="button" class="a6-secondary" id="add-audio">🔊 Écouter la consigne</button><small id="add-audio-status" role="status"></small>':'')+'<div id="add-feedback">'+status(s)+'</div><div id="add-actions">'+actions(q,s,interactive||needAlign)+'</div>');
 host.innerHTML=headHTML+'<section class="add056c mrnum" data-theme="'+theme()+'">'+body+'</section>';
 let section=host.querySelector('.add056c'),get=id=>host.querySelector('#'+id),redraw=()=>drawExercise(q,s,config);
 function bindActions(){if(get('next'))get('next').onclick=config.next;if(get('add-reveal'))get('add-reveal').onclick=()=>{reveal(q,s,config);redraw()};}
 function statusUpdate(){get('add-feedback').innerHTML=status(s);get('add-actions').innerHTML=actions(q,s,true);bindActions()}
 section.querySelectorAll('[data-add-align]').forEach(x=>x.onclick=()=>{if(+x.dataset.addAlign===0){s.align++;s.message='';redraw()}else{fail(q,s,config,'alignment');redraw()}});
 section.querySelectorAll('[data-add-field]').forEach(x=>x.oninput=()=>{s.fields[+x.dataset.addField]=x.value;if(get('add-check'))get('add-check').disabled=!ready(q,s)});
 section.querySelectorAll('[data-add-choice]').forEach(x=>x.onclick=()=>{s.chosen=q.data.options[+x.dataset.addChoice];redraw()});
 section.querySelectorAll('[data-add-method]').forEach(x=>x.onclick=()=>{if(s.locked)return;s.method=x.dataset.addMethod;s.message='';redraw()});
 if(get('add-check'))get('add-check').onclick=()=>{if(!ready(q,s))return;if(correct(q,s))pass(q,s,config);else fail(q,s,config,feedbackType(q,s));redraw()};
 if(get('add-audio'))get('add-audio').onclick=()=>speak(q);if(get('add-manipulate'))get('add-manipulate').onclick=()=>{get('add-manipulate').disabled=true;K().mount(get('add-guide'),{terms:t,operator:q.data.op,method:'columns',theme:theme(),mode:'guided',requireSteps:true,lockMethod:true})};
 if(config.rem&&get('add-rem-back'))get('add-rem-back').onclick=config.back;
 bindActions();
 if(interactive){
  let method=posed?'columns':s.method;if(!K().methods(K().trace(t,q.data.op)).includes(method))method='decompose';
  K().mount(get('add-kit'),{terms:t,operator:q.data.op,method,theme:theme(),mode:'assessment',requireSteps:true,lockMethod:true,onResult:r=>{
   if(s.locked)return;
   if(r.correct&&r.completed&&r.answer===q.expected)pass(q,s,config);else if(!r.correct)fail(q,s,config,r.errorType||'calculation');statusUpdate();
  }});
  // No decorative motion: emphasize only a successfully triggered mathematical action.
  const kit=get('add-kit');kit.addEventListener('click',e=>{if(root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;let b=e.target.closest('button');if(!b)return;let target=null;if(b.dataset.action==='step'&&kit.querySelector('.op-feedback')?.textContent==='Colonne correcte.')target=kit.querySelector('.op-step:last-child');else if(b.hasAttribute('data-line-delta')&&kit.querySelector('.op-feedback')?.textContent==='Saut correct.')target=[...kit.querySelectorAll('[data-jump]')].at(-1);else if(b.dataset.action==='next')target=kit.querySelector('.op-tray:last-child');if(target?.animate)target.animate([{opacity:.55,transform:'translateY(-3px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});});
 }
}
function draw(q){st.add056c=st.add056c?.id===q.id?st.add056c:state(q);const m=M[cur.m],total=m.steps.filter(x=>x.phase===q.phase).length,idx=m.steps.slice(0,cur.i+1).filter(x=>x.phase===q.phase).length;drawExercise(q,st.add056c,{progress:idx+' / '+total,next:()=>next()})}
let rem=null;
function remedySkill(q,type){if(type==='alignment')return q.data.op==='-'?18:13;if(type==='carry')return 12;if(type==='exchange')return 17;if(type==='direction'||type==='line')return q.data.op==='-'?7:6;if(type==='objects')return q.data.op==='-'?5:4;if(type==='decompose')return q.data.op==='-'?9:8;if(type==='comprehension')return q.data.pattern?29:q.data.op==='-'?28:27;return q.skill}
function openReview(m,result,onBack){let l=D().getLevel(m.id);if(!l)return;let skillSet=new Set();
 for(const i of result.misses){let q=m.steps[i];if(!q||!q.skill)continue;let e=result.items[i]?.errorTypes||[result.items[i]?.errorType||'calculation'];for(let type of e)skillSet.add(remedySkill(q,type));}
 let qs=[...skillSet].flatMap(k=>D().getLevel(D().ID(k,l.mode))?.remedy.slice(0,2)||[]);if(!qs.length)qs=l.remedy.slice(0,2);
 rem={pos:0,qs,onBack,state:null};cur=null;
 const render=()=>{let q=rem.qs[rem.pos];if(!q){app.innerHTML='<div class="top"><button type="button" id="add-rem-back" class="back">‹ Résultats</button></div><div class="card done"><h2>Reprise terminée</h2><p>Tu as retravaillé tes difficultés sans modifier ton résultat. Une autre banque sera proposée.</p><button type="button" id="add-rem-retry" class="go">Nouvelle évaluation avec d’autres supports</button></div>';document.getElementById('add-rem-back').onclick=onBack;document.getElementById('add-rem-retry').onclick=()=>start(M.indexOf(m));return}rem.state=state(q);drawExercise(q,rem.state,{rem:true,host:app,progress:(rem.pos+1)+' / '+rem.qs.length,next:()=>{rem.pos++;render()},back:onBack})};render();}
function hydrate(){for(const e of document.querySelectorAll('[data-add-v]:not([data-add-loaded])')){let q=D()?.tasks[e.dataset.addV];if(!q||!K()||!V())continue;e.dataset.addLoaded='1';e.className='mrnum add-example-visual';e.dataset.theme=theme();e.innerHTML=illustration(q,q.method,true)||'<div class="a6-equation">'+esc(q.explain)+'</div>'}}
if(typeof document!=='undefined'){new MutationObserver(hydrate).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',hydrate)}
root.MRMATHADD056C={install:M=>D().install(M),prepare:(m,s)=>D().prepare(m,s),plan:base=>D().plan(base),target:id=>D().target(id),historical:(s,id)=>D().historical(s,id),prereqSatisfied:(s,id)=>D().prereqSatisfied(s,id),draw,openReview,correct,ready,value,state,remedySkill,version:()=>D().VERSION};
})(typeof window==='undefined'?globalThis:window);
