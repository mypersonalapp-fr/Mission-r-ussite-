/* Annual CE1 planner: indexes real module records; never writes validation into modules. */
(function(root){'use strict';
const domains=[['B','Phonétique','🔊'],['C','Vocabulaire','🗣️'],['D','Compréhension orale','👂'],['E','Expression orale','🎤'],['F','Conversations','💬'],['G','Lecture complémentaire','📖'],['H','Écriture complémentaire','✏️'],['I','Grammaire complémentaire','🧩'],['J','Histoires et chansons','🎭'],['K','Culture anglophone','🌍']];
const periods=[
 {number:1,title:'My first steps',fr:'Découvrir l’anglais',months:'Septembre – octobre',mission:'My first presentation',objective:'Saluer, se présenter et comprendre une consigne simple.'},
 {number:2,title:'My little world',fr:'Parler de son environnement',months:'Novembre – décembre',mission:'Meet my family',objective:'Parler de personnes, d’émotions et de la classe.'},
 {number:3,title:'Discover and communicate',fr:'Décrire et communiquer',months:'Janvier – février',mission:'At the restaurant',objective:'Exprimer ses goûts et capacités; répondre à une demande.'},
 {number:4,title:'Explore the world',fr:'Comprendre et interagir',months:'Mars – avril',mission:'Find the school!',objective:'Comprendre un itinéraire et demander un renseignement.'},
 {number:5,title:'I can speak English',fr:'Réinvestir et devenir autonome',months:'Mai – juillet',mission:'My World',objective:'Raconter, présenter et interagir à son rythme.'}
];
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
// Objective-based distribution. All existing IDs are retained, including the 13 grammar-only advanced extensions.
const groups={
 G:[[1,2],[3,4],[5,6],[7,8],[9,10]],
 B:[[1,2,3,4,5,6,23,27],seq(7,14),seq(15,19),[20,21,22,24,25],[26,28]],
 C:[[1,2,3,5,7,14],[4,6,8,9,10,11,12,13,25,30],seq(15,24),[26,27,28,29,31,32,33,34,35,36,37],[38,39,40]],
 D:[[1,2,3,4,5,6,7,8,9,11,12],[13,14,16,19,23,35],[15,20,24,25,28,31,34],[10,17,18,21,22,26,27,29,30],[32,33,36,37,38]],
 E:[[1,2,3,4,5,6,7,8,20,35],[9,10,11,12,16,17,21,22,38,39],[13,14,15,18,19,23,25,36],[24,26,27,28,29,30,37,40],[31,32,33,34,41,42,43]],
 F:[[1,2,3,4,5,9,11,12,13,42],[6,7,8,10,14,15,16,17,30,31,32],[18,19,20,21,22,23,27,28,29,33,34],[24,25,26,35,36,37,38],[39,40,41]],
 H:[[1,2,3,4,5,6,7,8,12,13],[9,10,11,14,15,16,17,21,23,24,25],[18,19,20,22,26,27,28,29,31,32],[30,33,34,35,36,40,41],[37,38,39,42,43,44,45,46]],
 I:[[1,2,9,20,24,40],[3,4,5,6,7,8,15,18,19,21],[10,11,12,13,14,16,17,22,23],[...seq(25,39),46,47],[41,42,43,44,45,48,49,50,51]],
 J:[[...seq(1,8),9,10],[11,12,13,14,15,16,17,18],[...seq(19,26),27,28],seq(29,37),[38,39,40]],
 K:[[1,2,3,5,6],[7,8,9,10,11,23],[12,13,4,26,27,33,34],[14,15,16,24,25,28,29,30,31,32,35,36,37],[...seq(17,22),...seq(38,46)]]
};
const key=l=>'mr-ang-ce1-058'+l.toLowerCase()+'-v1';
function inventory(source=root){let arr=[];for(const [l,title] of domains){let d=source['MRANG058'+l+'_DATA'];if(!d)continue;let list=Array.isArray(d)?d:d.lessons||d.courses||[];for(const raw of list){let n=raw.number||raw.n||raw.theme||Number(raw.id.match(/058[A-Z]-(\d+)/)?.[1]),p=groups[l]?.findIndex(a=>a.includes(n))+1||0;if(!p)throw Error('Missing annual assignment '+raw.id);
 let pre=raw.prerequisites|| (raw.track==='A'&&raw.prereq?[raw.prereq]:raw.track==='A'?[raw.id.replace('-A','-S')]:[]);
 arr.push({id:raw.id,module:l,domain:title,number:n,track:raw.track,title:raw.title,context:raw.context||'',period:p,pre,complement:['H','I','G'].includes(l),advancedOnly:!!raw.advancedOnly,optional:raw.track==='A'||['H','I','G'].includes(l),store:key(l),bucket:l==='C'?'lessons':'courses'});}}
 const ids=new Map(arr.map(x=>[x.id,x]));
 for(const c of arr){for(const id of c.pre){const p=ids.get(id);if(!p)throw Error('Missing prerequisite '+id);if(p.period>c.period)c.period=p.period;}}
 // Suggested preceding concept is guidance only, not a blocking rule in school.
 for(const c of arr){const prior=arr.filter(x=>x.track==='S'&&x.module===c.module&&x.period<=c.period&&x.number<c.number).sort((a,b)=>b.period-a.period||b.number-a.number)[0];c.suggested=prior?.id||null}
 return arr.sort((a,b)=>a.period-b.period||a.module.localeCompare(b.module)||a.number-b.number||a.id.localeCompare(b.id));}
const progress=(s,c)=>s[c.store]?.[c.bucket]?.[c.id]||{};
function status(s,c){const p=progress(s,c),history=p.history||[],evaluated=!!(history.length||p.mastered||p.failed||p.last&&typeof p.last==='object'),worked=evaluated||!!(p.practised||p.practiced||p.active||p.draft||p.pages?.length||p.lessonDone);
 return {worked,evaluated,mastered:!!p.mastered,consolidate:!!(p.failed||p.pending||p.pendingRemedy),hasDraft:!!(p.draft||p.active)};}
function eligible(s,c,list){return c.pre.every(id=>{const p=list.find(x=>x.id===id);return p&&progress(s,p).mastered})}
const dateKey=d=>{const t=d instanceof Date?d:new Date(d);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const addDay=(d,n)=>{let t=new Date(d+'T12:00:00');t.setDate(t.getDate()+n);return dateKey(t)},days=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000);
const calendars={
 '2026-27':{A:[['2026-09-01','2026-10-17'],['2026-11-02','2026-12-19'],['2027-01-04','2027-02-13'],['2027-03-01','2027-04-10'],['2027-04-26','2027-07-03']],B:[['2026-09-01','2026-10-17'],['2026-11-02','2026-12-19'],['2027-01-04','2027-02-20'],['2027-03-08','2027-04-17'],['2027-05-03','2027-07-03']],C:[['2026-09-01','2026-10-17'],['2026-11-02','2026-12-19'],['2027-01-04','2027-02-06'],['2027-02-22','2027-04-03'],['2027-04-19','2027-07-03']]}
};
function schoolCalendar(zone,day){const year=day.slice(0,4);let y=+year-(+day.slice(5,7)<9?1:0),yearKey=y+'-'+String(y+1).slice(2),dates=calendars[yearKey]?.[zone];if(!dates)return {period:Math.max(1,Math.min(5,[3,3,4,4,5,5,5,5,1,1,2,2][+day.slice(5,7)-1])),holiday:false,official:false,year:yearKey,dates:[]};let i=dates.findIndex(([a,b])=>day>=a&&day<=b),next=dates.findIndex(([a])=>day<a);return {period:i>=0?i+1:next>=0?Math.max(1,next):5,holiday:i<0||day==='2027-05-07',upcoming:next>=0?next+1:null,official:true,year:yearKey,dates}}
const dayDomains=[[],['B','C'],['D'],['E','F'],['G','H','I'],['J','K'],['B','C','D','E','F','J','K']];
const dayLabel=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],dayTitle=['Repos ou activité libre','Phonétique et vocabulaire','Compréhension orale','Expression et conversation','Lecture et phrases (compléments)','Histoires, chansons et culture','Révisions et défi'];
const defaultSettings={zone:'C',minutes:15,days:[1,2,3,4,5,6],vacation:false,period:null};
function sessionTimes(m){m=[10,15,20,30].includes(m)?m:15;let weights=[3,3,3,4,2],a=weights.map(w=>Math.floor(m*w/15));let k=m-a.reduce((s,n)=>s+n,0);for(let i=0;k>0;i=(i+1)%5){a[i]++;k--}return a}
const reviewIntervals=[1,2,4,7,16,30,60];
function historyEvent(p){let h=(p.history||[]).at(-1);if(!h)return null;let pass=typeof h.passed==='boolean'?h.passed:typeof h.judgement==='string'?h.judgement==='attested':Number.isFinite(h.correct)&&h.total>0?h.correct/h.total>=.9:Number.isFinite(h.score)&&h.total>0?h.score/h.total>=.9:Number.isFinite(h.score)?h.score>=90:h.observation==='Attesté'||h.results?.every(r=>r.pass===true);return {pass:!!pass,date:typeof h.date==='string'?h.date.slice(0,10):null,fingerprint:(p.history||[]).length+':'+JSON.stringify(h)}}
function reconcileReview(old,p,today){if(!p.mastered)return old||null;let event=historyEvent(p);if(!old){let start=event?.date&&event.date<=today?event.date:today;return {stage:0,due:addDay(start,1),first:start,lastAt:start,fingerprint:event?.fingerprint||'legacy',estimated:!event?.date}}
 if(!event||event.fingerprint===old.fingerprint)return old;let date=event.date&&event.date<=today?event.date:today;if(!event.pass)return {...old,stage:0,due:today,fingerprint:event.fingerprint};
 let stage=old.stage;if(date>=old.due&&date!==old.lastAt)stage=Math.min(reviewIntervals.length-1,old.stage+1);
 return {...old,stage,due:date>=old.due&&date!==old.lastAt?addDay(date,reviewIntervals[stage]):old.due,lastAt:date,fingerprint:event.fingerprint};}
function dueCourses(s,list,reviews,today,t='S'){return list.filter(c=>c.track===t&&progress(s,c).mastered&&reviews[c.id]?.due<=today).sort((a,b)=>reviews[a.id].due.localeCompare(reviews[b.id].due))}
function recommend(s,list,review,settings,today,t='S',diagnostic=null){let cal=schoolCalendar(settings.zone,today),period=settings.period||cal.period,day=new Date(today+'T12:00:00').getDay(),holiday=cal.holiday,week=dayDomains[day],pool=list.filter(c=>c.track===t&&c.period<=period&&eligible(s,c,list)),due=dueCourses(s,list,review,today,t);let prefer=holiday||day===0?['J','K']:week,rank=c=>{let st=status(s,c),d=diagnostic?.[c.module],earlier=d&&d.total>0&&d.correct/d.total<.5;return (st.consolidate?120:0)+(st.hasDraft?100:0)+(prefer.includes(c.module)?45:0)+(c.complement?-18:0)+(c.period===period?25:earlier?30:0)+(c.suggested&&!progress(s,list.find(x=>x.id===c.suggested)||c).mastered?-3:0)};let available=pool.filter(x=>!progress(s,x).mastered||status(s,x).consolidate).sort((a,b)=>rank(b)-rank(a)||a.period-b.period||a.number-b.number);if(holiday&&settings.vacation){available=available.filter(c=>['J','K'].includes(c.module));}
 return {period,cal,day,scheduled:settings.days.includes(day)&&!holiday,review:due[0]||null,next:available[0]||due[0]||null,available}}
root.MRANG058L_DATA={domains,periods,inventory,progress,status,eligible,key,schoolCalendar,dateKey,addDay,days,dayDomains,dayLabel,dayTitle,defaultSettings,sessionTimes,reviewIntervals,historyEvent,reconcileReview,dueCourses,recommend,calendars};
if(typeof module!=='undefined')module.exports=root.MRANG058L_DATA;
})(typeof window==='undefined'?globalThis:window);
