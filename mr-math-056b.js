/* MR-MATH-056B — preuve d'acquisition CE1, indépendante des anciennes coches.
 * Leçon et aides restent libres. Une étape interactive est juste au premier
 * essai seulement si le moteur a produit une réussite et aucune erreur.
 * La note est calculée sur toutes les étapes évaluables, jamais sur le nombre
 * de clics. Les corrections guidées ne valent pas une réponse autonome.
 */
(function(root){
'use strict';
const KEY='mr_math_056b_v1', LIMIT=20, THRESHOLD=0.9;
const TYPES=new Set(['choice','num','col','ck','fr','build','match','sort','tabnb','bpick','fic','fic2','tapmany','colorie','banque','forme','tap','demo','detective','swap','m056d','m056n','m056a','m056m','m056v','m056cF','m056cG','m056cH','m056cJ','m056cK','m056cI','m056lm']);
const assessed=(step)=>(step.t==='m056d'||step.t==='m056n'||step.t==='m056a'||step.t==='m056m'||step.t==='m056v'||step.t==='m056cF'||step.t==='m056cG'||step.t==='m056cH'||step.t==='m056cJ'||step.t==='m056cK'||step.t==='m056cI'||step.t==='m056lm')?step.phase==='assessment':step.t!=='teach'||['w-pick','w-grid','w-line','w-cut','w-fl','w-tube','w-rkt'].includes(step.js)||step.js==='w-clk'&&step.mode!=='free'||step.js==='w-cal'&&!!step.target;
const scope=()=>typeof root.MRNIV!=='undefined'&&root.MRNIV.lv()==='CE1';
const eligible=m=>scope()&&!!m&&m.mth&&!m.cp&&!m.ce2&&!m.hist&&!m.train&&Array.isArray(m.steps)&&(!/^rem/.test(m.id)||m.id==='rem');
const record=(s,id)=>{
 if(!s[KEY]||typeof s[KEY]!=='object')s[KEY]={courses:{}};
 if(!s[KEY].courses)s[KEY].courses={};
 const courses=s[KEY].courses;
 if(!courses[id])courses[id]={history:[],certified:false};
 return courses[id];
};
const peek=(s,id)=>s[KEY]?.courses?.[id]||null;
const goal=n=>Math.ceil(n*THRESHOLD);
const passed=(correct,total,complete)=>complete&&Number.isInteger(correct)&&Number.isInteger(total)&&total>0&&correct>=0&&correct<=total&&correct>=goal(total);
let run=null; 
function begin(s,m,write){
 if(!eligible(m)){run=null;return}
 // Visiting/leaving a mission or reloading never converts an unfinished attempt into a success.
 const r=record(s,m.id);if(r.active){r.history.push({...r.active,status:'interrupted',ended:Date.now()});r.history=r.history.slice(-LIMIT)}
 const expected=m.steps.map((step,i)=>assessed(step)?i:-1).filter(i=>i>=0);
 const a={started:Date.now(),expected,items:{},status:'in-progress',kind:m.id==='rem'?'review':'course',version:1,contentVersion:m.mathContentVersion||'legacy-bank'};
 r.active=a;run={s,m,a,write};write();
}
function current(m,i){
 if(!run||!eligible(m)||run.m!==m||!run.a.expected.includes(i))return null;
 return run.a.items[i]||(run.a.items[i]={observed:false,error:false,complete:false});
}
function feedback(m,i,cls,errorType=null,validation=null){
 const item=current(m,i);if(!item||item.complete)return;
 if(cls==='ko'&&errorType){item.errorType=item.errorType||errorType;item.errorTypes=[...new Set([...(item.errorTypes||[]),errorType])];run.write()}
 if(cls==='ko'&&!item.error){item.error=true;item.observed=true;run.write();const name=m.steps[i]?.nt;if(name&&typeof root.mrRemErr==='function')root.mrRemErr(name)}
 if(cls==='ok'&&!item.observed){item.observed=true;run.write()}
 if(cls==='ok'&&!item.success){item.success=true;if(validation==='adult')item.validation='adult';run.write()}
}
function advance(m,i){
 const item=current(m,i);if(!item||item.complete)return;
 const step=m.steps[i];item.complete=!!(item.success||item.revealed)&&(TYPES.has(step.t)||assessed(step)&&step.t==='teach');run.write();
}
function reveal(m,i){const item=current(m,i);if(item&&!item.complete){item.error=true;item.revealed=true;item.observed=true;run.write()}}
function end(s,m,write){
 if(!eligible(m))return null;
 const r=record(s,m.id),a=run&&run.s===s&&run.m===m?run.a:null;
 const expected=a?.expected||m.steps.map((st,i)=>assessed(st)?i:-1).filter(i=>i>=0);
 const items=a?.items||{};
 const correct=expected.filter(i=>items[i]?.complete&&items[i]?.success&&!items[i]?.error).length;
 const misses=expected.filter(i=>!items[i]?.complete||!items[i]?.success||items[i]?.error);
 const total=expected.length,complete=expected.every(i=>items[i]?.complete);
 // Numeric questions may end after seeing the solution: telemetry marks error and records completion
 // through the explicit advance hook. Such a question never adds to correct.
 const valid=passed(correct,total,complete);
 const summary={kind:m.id==='rem'?'review':'course',contentVersion:a?.contentVersion||m.mathContentVersion||'legacy-bank',started:a?.started||Date.now(),ended:Date.now(),expected,items,correct,total,complete,misses,status:valid?'passed':'review',threshold:goal(total)};
 if(m.mathMul056D&&root.MRMATHMUL056D){let f=MRMATHMUL056D.finishFluence(m);if(f)summary.fluency=f;}
 if(m.mathMental056F&&root.MRMATHMENTAL056F){let f=MRMATHMENTAL056F.finish(s,m,summary);if(f)summary.fluency=f;}
 r.history.push(summary);r.history=r.history.slice(-LIMIT);r.last=summary;delete r.active;
 if(valid&&m.id!=='rem'){r.certified=true;r.certifiedAt=Date.now();s[m.id]=1}
 // Do not erase a prior historical completion or prior confirmed acquisition after a subsequent failure.
 if(root.MRMATHLM)MRMATHLM.recordReview(s,m,summary);delete s.last;run=null;write();return summary;
}
function external(s,id,correct,total,write,extra={}){
 if(!scope()||!Number.isInteger(correct)||!Number.isInteger(total)||total<1||correct<0||correct>total)return null;
 const r=record(s,id),valid=passed(correct,total,true),summary={kind:'external',correct,total,complete:true,threshold:goal(total),status:valid?'passed':'review',ended:Date.now(),...extra};
 r.history.push(summary);r.history=r.history.slice(-LIMIT);r.last=summary;
 if(valid){r.certified=true;r.certifiedAt=Date.now();s[id]=1}if(root.MRMATHLM)MRMATHLM.recordReview(s,{id},summary);write();return summary;
}
function badge(s,m){
 if(!eligible(m)&&!(scope()&&m&&(m.tbl||m.lgu||m.ori||m.ech)))return s[m.id]?'★ Réussi':'';
 const r=peek(s,m.id);if(r?.certified)return '★ Validé';
 if(s[m.id])return 'Historique · à confirmer';
 if(r?.last?.status==='review')return 'À retravailler';
 return '';
}
function pending(s,ms){return ms.filter(m=>m.id!=='rem'&&peek(s,m.id)?.last?.status==='review')}
function beforeLegacyReview(m,names){if(!run||run.m!==m||m.id!=='rem')return;const items=run.a.items;for(const name of names){const expected=run.a.expected.filter(i=>{const nt=m.steps[i]?.nt;return (root.mrRemCanon?root.mrRemCanon(nt):nt)===name});if(!expected.length||expected.some(i=>!items[i]?.complete||!items[i]?.success||items[i]?.error))root.mrRunErr[name]=(root.mrRunErr[name]||0)+1}}
function safe(t){return String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function summaryHTML(s,m,res){
 const v=res.status==='passed',old=!!s[m.id]&&!peek(s,m.id)?.certified;
 return '<div class="top"><button class="back" id="back">‹ Maths</button></div><div class="card done"><div class="star">'+(v?'⭐':'🎯')+'</div><h2>'+(v?'Mission validée !':'Mission terminée · à retravailler')+'</h2><p><b>'+res.correct+' / '+res.total+'</b> étapes justes au premier essai'+(res.total?' · objectif '+res.threshold+'/'+res.total:'')+'</p><p>'+(v?'Réussite mesurée sur cette série.':'Une correction guidée ne compte pas comme une réponse juste au premier essai. Reprends tes difficultés puis refais la série.')+'</p>'+(!res.complete?' <p>Certains exercices n’ont pas fourni une preuve complète : aucun nouvel acquis n’a été validé.</p>':'')+(old?'<p>Ta progression historique est conservée, mais cette tentative ne la confirme pas.</p>':'')+(res.fluency?m.mathMental056F?'<p><b>Défi personnel :</b> '+res.fluency.correctFirstMinute+' réponses justes pendant la première minute. Meilleur score : '+res.fluency.personalBest+'. Tu progresses à ton rythme, sans effet sur la validation.</p>':'<p><b>Chronomètre facultatif :</b> '+res.fluency.correctFirstMinute+' réponses justes au premier essai pendant la première minute (repère : 8). Ce résultat ne conditionne pas la validation.</p>':'')+((m.mathProblems056G||m.mathGeometry056J)&&Object.values(res.items).some(i=>i.validation==='adult')?'<p>Dont '+Object.values(res.items).filter(i=>i.validation==='adult').length+' réponses vérifiées par l’adulte accompagnant (validation déclarative, non automatique).</p>':'')+(m.mathLMCheck?'<p>Ce bilan ne valide pas automatiquement les compétences individuelles.</p>':'')+(res.misses.length?'<button class="go" id="math-review">Revoir mes difficultés ('+res.misses.length+')</button>':'')+'<button class="go" id="math-retry">Nouvel essai sur cette série</button><button class="ghost" id="menu">Retour aux missions</button></div>';
}
function reviewHTML(m,res){
 const rows=res.misses.map(i=>{const st=m.steps[i]||{},title=st.prompt||st.nt||st.q||('Exercice '+(i+1)),hint=st.hint||st.ko||st.tip||st.why||'Relis la leçon et refais cet exercice avec la méthode.';
 const names=st.nt&&typeof root.mrRemCanon==='function'?root.mrRemCanon(st.nt):st.nt;
 const available=names&&root.MRREM?.comps?.[names];
 return '<div class="card" style="margin:8px 0;overflow-wrap:anywhere"><b>'+safe(title)+'</b><p>'+safe(String(hint).replace(/<[^>]*>/g,''))+'</p>'+(available?'<button class="ghost" data-math-rem="'+safe(names)+'">Exercices de reprise ciblée</button>':'')+'</div>'
 }).join('');
 return '<div class="top"><button class="back" id="math-summary">‹ Résultat</button></div><h2>Je retravaille mes difficultés</h2>'+rows+'<button class="go" id="math-retry">Refaire la série complète</button>';
}
root.MRMATH056B={KEY,TYPES,assessed,scope,eligible,begin,feedback,advance,reveal,end,external,badge,pending,beforeLegacyReview,peek,passed,summaryHTML,reviewHTML};
})(typeof window!=='undefined'?window:globalThis);
