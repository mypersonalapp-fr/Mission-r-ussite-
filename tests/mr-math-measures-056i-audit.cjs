const assert=require('node:assert/strict');global.window=globalThis;
for(const f of ['mr-math-056e-courses','mr-math-056e-plan','mr-math-num-056b-data','mr-math-add-056c-data','mr-math-mul-056d-data','mr-math-div-056e-data','mr-math-mental-056f-data','mr-math-problems-056g-data','mr-math-fractions-056h-data','mr-math-geometry-056j-data','mr-math-data-056k-data','mr-math-measures-056i-data','mr-math-measures-056i-visuels','mr-math-measures-056i'])require('../'+f+'.js');
const D=MRMATHMEASURES056I_DATA,V=MRMeasures056IVisuals,R=MRMATHMEASURES056I;
let b=MRMATH056E_PLAN.courses;for(const m of ['MRMATHNUM056B_DATA','MRMATHADD056C_DATA','MRMATHMUL056D_DATA','MRMATHDIV056E_DATA','MRMATHMENTAL056F_DATA','MRMATHPROBLEMS056G_DATA','MRMATHFRACTIONS056H_DATA','MRMATHGEOMETRY056J_DATA','MRMATHDATA056K_DATA'])b=global[m].plan(b);
const active=x=>x.filter(n=>!n.archived),a=D.plan(b),ids=new Set(a.map(x=>x.id));assert.equal(active(b).length,816);assert.equal(active(a).length,848);assert.equal(active(b).filter(x=>D.target(x.id)).length,48);assert(active(b).filter(x=>!['mes','money','temps'].includes(x.domain)).every(x=>active(a).some(y=>x.id===y.id)));assert(active(a).filter(x=>['mes','money','temps'].includes(x.domain)).every(x=>x.id.startsWith('m056i-')));assert.equal(D.levels.length,80);assert.equal(D.levels.filter(l=>l.mode==='s').length,38);for(const l of D.meta){assert(l.required.every(x=>ids.has(x)&&x.endsWith('-s')))}
function solve(d){const n=d.values.length,goal=d.goal,mem=new Set();function dp(i,t){if(i<0)return t===0?[]:null;if(mem.has(i+':'+t))return null;for(let k=Math.min(Math.floor(t/d.values[i]),d.limits[i]);k>=0;k--){let a=dp(i-1,t-k*d.values[i]);if(a)return [...a,k]}mem.add(i+':'+t);return null}return dp(n-1,goal)}
const keys=new Set(),kinds={},phase={};let charts=0,balances=0,money=0,len=0;
for(const q of Object.values(D.tasks)){const d=q.data,s=R.state(q);assert(!R.ready(q,s));kinds[q.kind]=(kinds[q.kind]||0)+1;phase[q.phase]=(phase[q.phase]||0)+1;
const key=JSON.stringify([q.skill,q.kind,q.prompt.replaceAll(q.person,'@'),q.kind==='choice'?{...d,options:[...d.options].sort()}:d,q.kind==='choice'?d.options[q.expected]:q.expected]);assert(!keys.has(key),q.id+' doublon');keys.add(key);
switch(q.kind){case'number':s.fields=[String(q.expected)];break;case'multi':s.fields=q.expected.map(String);break;case'balance':case'money':case'capacity':s.counts=solve(d);assert(s.counts,q.id+' somme impossible');s.touched=true;assert.equal(V.sumWeights(d,s),q.expected);if(q.kind==='money')money++;else if(q.kind==='balance')balances++;break;case'clock':s.time=q.expected;s.touched=true;assert.equal(d.target,q.expected);break;case'order':s.sequence=q.expected;break;default:s.choice=q.expected}
assert(R.correct(q,s),q.id);const v=V.render(q,s,true);assert(v&&!v.includes('NaN')&&!v.includes('undefined'),q.id);
if(d.show==='clock'||d.show==='clockBuild'){let t=d.minute??d.target;assert(t>=0&&t<1440);if(q.mode==='s')assert.equal(t%15,0);assert(v.includes('data-mi-hour')&&v.includes('data-mi-minute'));charts++}
if(d.show==='ruler'){if(q.kind==='ruler')assert.equal(q.expected-d.start,d.len);else assert.equal(d.end-d.start,q.expected);assert(v.includes('data-mi-segment'));len++}
if(d.show==='timeline'){assert.equal(d.end-d.start,q.expected);assert(d.end<1440);assert.equal((v.match(/data-mi-time-tick/g)||[]).length,1+q.expected/15)}
if(d.show==='wallet')assert.equal(D.sum(d.denoms),q.expected);
if(d.show==='walletPair')assert.equal(Math.sign(D.sum(d.a)-D.sum(d.b)),q.expected);
if(d.show==='balance')assert.equal(Math.sign(d.left-d.right),q.expected);
if(q.mode==='s')assert(!D.ADV_ONLY.has(q.skill));
}
assert.deepEqual(phase,{example:160,guided:240,practice:400,assessment:2400,remediation:400});assert.equal(keys.size,3600);
for(let l of D.levels){assert.equal(l.banks.length,3);assert.equal(new Set(l.banks.flat().map(q=>q.id)).size,30);assert.equal(l.examples.length,2);assert.equal(l.guided.length,3);assert.equal(l.practice.length,5);assert.equal(l.remedy.length,5)}
console.log('PASS 848 actifs, 48 anciens archivés, 80 niveaux, 3600 supports sans doublon par permutation, instruments vérifiés',kinds,phase,{charts,balances,money,len});