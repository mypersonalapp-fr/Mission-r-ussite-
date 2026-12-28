const A=require('node:assert/strict');require('../mr-math-056e-plan.js');require('../mr-math-num-visuels.js');require('../mr-math-num-056b-data.js');require('../mr-math-056b.js');
const D=MRMATHNUM056B_DATA,V=MRNumVisuals,P=MRMATH056E_PLAN,c=MRMATH056B;
A.equal(D.levels.length,48);A.equal(D.specs.length,24);A.equal(Object.keys(D.tasks).length,2160);
let sigs=new Set(),counts={},byPhase={},SK=new Map();const value=g=>g[0]*100+g[1]*10+g[2],digits=n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
for(let n=0;n<=1000;n++)A.equal(D.normWord(D.fr(n)),D.normWord(V.words(n)),'Nom '+n);
A.equal(D.fr(80),'quatre-vingts');A.equal(D.fr(81),'quatre-vingt-un');A.equal(D.fr(200),'deux-cents');A.equal(D.fr(201),'deux-cent-un');A.equal(D.fr(1000),'mille');A.notEqual(D.normWord('deux cents un'),D.normWord(D.fr(201)));
for(const q of Object.values(D.tasks)){const d=q.data,k=q.skill;counts[k]=(counts[k]||0)+1;byPhase[q.phase]=(byPhase[q.phase]||0)+1;let signature=k+'|'+q.sig;A(!sigs.has(signature),'Doublon des données '+q.id);sigs.add(signature);let x;switch(k){
case 1:x=value(d.groups);break;
case 2:A.equal(value(d.start),d.number);A.equal(value(d.target),d.number);A.notDeepEqual(d.start,d.target);x=digits(d.number);break;
case 3:x=digits(d.number).slice(1);break;
case 4:x=digits(d.number);break;
case 5:{let g=d.groups.slice();g[d.missing]=q.expected;A.equal(value(g),1000);x=(1000-value(d.groups.map(v=>v??0)))/[100,10,1][d.missing];break}
case 6:x=D.normWord(V.words(d.number));A.equal(D.normWord(q.expected),x);x=q.expected;break;
case 7:A.equal(D.normWord(d.word),D.normWord(V.words(d.number)));x=d.number;break;
case 8:x=D.normWord(V.words(d.number));A.equal(D.normWord(q.expected),x);x=q.expected;break;
case 9:x=digits(d.number).map((v,i)=>v*[100,10,1][i]);break;
case 10:x=value(d.groups);break;
case 11:x=digits(d.number)[d.pos]*[100,10,1][d.pos];break;
case 12:A.equal(value(d.start),d.number);A.equal(value(d.target),d.number);A.notDeepEqual(d.start,d.target);x=d.target;break;
case 13:x=d.numbers[0]<d.numbers[1]?'<':d.numbers[0]>d.numbers[1]?'>':'=';break;
case 14:case 15:x=d.values.slice().sort((a,b)=>k===14?a-b:b-a);break;
case 16:x=[Math.floor(d.number/d.step)*d.step,Math.ceil(d.number/d.step)*d.step];A(x[0]<d.number&&d.number<x[1]);break;
case 17:if(q.kind==='linePlace'){x=(d.target-d.start)/d.step;A(Number.isInteger(x)&&x>=0&&x<d.ticks)}else{x=d.start+d.step*d.pos;A(V.numberLine(d.start,d.start+d.step*(d.ticks-1),d.step,x,{hide:x}).includes('<svg'))}A(d.start>=0&&d.start+d.step*(d.ticks-1)<=1000);break;
case 18:x=[d.number-1,d.number+1];break;
case 19:case 20:x=d.values[0]+d.missing*d.step;break;
case 21:x=q.kind==='multi'?d.values.filter(v=>v%2===0).sort((a,b)=>a-b):d.number%2===0?'Pair':'Impair';break;
case 22:{let v=d.values[0];for(let i=1;i<=d.missing;i++)v+=d.steps[(i-1)%2];x=v;break}
case 23:x=d.task==='compose'?value(d.groups):d.task==='change'?d.number+d.delta:d.goal-d.number;break;
default:throw Error('Compétence non testée '+k)}
A.deepEqual(q.expected,x,q.id+' '+q.prompt);
if(q.kind==='choice'){A(q.data.options.includes(q.expected));A.equal(new Set(q.data.options).size,q.data.options.length)}
if(q.kind==='order'||q.kind==='multi')A.equal(new Set(q.data.values).size,q.data.values.length);
if(typeof x==='number')A(x>=0&&x<=1000);
A.equal(c.assessed(q),q.phase==='assessment',q.id);
}
A.deepEqual(byPhase,{example:96,guided:144,practice:240,assessment:1440,remediation:240});
let combined=D.plan(P.courses),active=combined.filter(x=>!x.archived);A.equal(combined.filter(x=>x.archived).length,35);A.equal(active.length,245);A.equal(active.filter(x=>x.domain==='nb').length,51);
for(const x of combined.filter(x=>x.archived))A(D.target(x.id),'Redirection manquante '+x.id);
const map=new Map(combined.map(x=>[x.id,x]));for(const l of D.levels){A.equal(l.examples.length,2);A.equal(l.guided.length,3);A.equal(l.practice.length,5);A.equal(l.banks.length,3);A(l.banks.every(b=>b.length===10));A.equal(new Set(l.banks.flat().map(q=>q.sig)).size,30);let m=map.get(l.id);for(let id of m.required){let pre=map.get(id);A(pre&&pre.track==='s'&&!pre.archived);A(pre.period<=m.period)}if(l.mode==='a')A.deepEqual(m.required,[D.ID(l.k,'s')])}
let m=[];D.install(m);A.equal(m.length,48);let s={};let v=m[0];D.prepare(v,s);A.equal(v.mathContentVersion,D.VERSION+'-b0');let old=v.steps.filter(q=>q.phase==='assessment').map(q=>q.sig);s[c.KEY]={courses:{[v.id]:{last:{contentVersion:D.VERSION+'-b0'}}}};D.prepare(v,s);A.equal(v.mathContentVersion,D.VERSION+'-b1');A(v.steps.filter(q=>q.phase==='assessment').every(q=>!old.includes(q.sig)));
console.log('PASS 48 niveaux, 2160 supports indépendants, 1440 évaluations en trois banques, 144 guidages, 240 entraînements, 96 exemples, 240 reprises. 1001 graphies. 35 anciennes entrées inactives, 3 distinctes et toutes les clés préservées.');

