const assert=require('node:assert/strict');
for(const f of ['mr-math-056e-plan','mr-math-num-056b-data','mr-math-add-056c-data','mr-math-mul-056d-data','mr-math-div-056e-data','mr-math-mental-056f-data','mr-math-problems-056g-data','mr-math-fractions-056h-data','mr-math-data-056k-data','mr-math-data-056k-visuals','mr-math-data-056k'])require('../'+f+'.js');
const D=MRMATHDATA056K_DATA,V=MRData056KVisuals,R=MRMATHDATA056K;
assert.equal(D.spec.length,61);assert.equal(D.levels.length,119);assert.equal(D.levels.filter(l=>l.mode==='s').length,58);assert.equal(D.levels.filter(l=>l.mode==='a').length,61);
let plan=MRMATH056E_PLAN.courses;for(const mod of ['MRMATHNUM056B_DATA','MRMATHADD056C_DATA','MRMATHMUL056D_DATA','MRMATHDIV056E_DATA','MRMATHMENTAL056F_DATA','MRMATHPROBLEMS056G_DATA','MRMATHFRACTIONS056H_DATA'])plan=global[mod].plan(plan);
assert.equal(plan.filter(c=>!c.archived).length,546);let all=D.plan(plan);
assert.equal(all.filter(c=>!c.archived).length,653);assert.equal(all.filter(c=>Object.hasOwn(D.old,c.id)&&c.archived).length,12);assert.equal(D.projectSpecs.length,8);
for(const c of D.meta){let l=D.getLevel(c.id);assert.equal(l.k,c.id.split('-')[1]*1);assert(c.required.every(p=>D.getLevel(p)));if(c.track==='s')assert(c.required.every(p=>p.endsWith('-s')))}
const phase={},kinds={},keys=new Set(),ids=new Set();let exactCharts=0,exactTables=0,objects=0,answers=0;
function solve(q){let s=R.state(q);switch(q.kind){
case 'number':s.fields=[String(q.expected)];break;
case 'multi':case 'tableBuild':case 'matrixBuild':s.fields=q.expected.map(String);break;
case 'projectBuild':s.fields=q.expected.map(String);s.counts=q.expected.slice();s.touched=true;break;
case 'survey':case 'barsBuild':case 'pictBuild':s.counts=q.expected.slice();s.touched=true;break;
case 'select':case 'classify':case 'categories':s.selected=q.expected.slice();s.touched=true;break;
case 'sortObjects':s.assignment=q.expected.slice();s.touched=true;break;
case 'order':s.sequence=q.expected.slice();break;
default:s.choice=q.expected;
}assert(R.ready(q,s)&&R.correct(q,s),q.id);let wrong=R.state(q);assert(!R.correct(q,wrong),q.id);answers++}
for(const q of Object.values(D.tasks)){assert(!ids.has(q.id));ids.add(q.id);const sem=JSON.stringify([q.skill,q.prompt.replaceAll('d’'+q.person,'de @').replaceAll(q.person,'@'),{...q.data,title:q.data.title?.replaceAll('d’'+q.person,'de @').replaceAll(q.person,'@')},q.expected]);assert(!keys.has(sem),q.id);keys.add(sem);phase[q.phase]=(phase[q.phase]||0)+1;kinds[q.kind]=(kinds[q.kind]||0)+1;assert(q.explain&&q.hint&&q.prompt);solve(q);const d=q.data;
if(d.values){assert(d.values.every(n=>Number.isInteger(n)&&n>=0));assert.equal(d.values.length,d.cats.length);if(q.mode==='s')assert(d.values.reduce((a,b)=>a+b,0)<100,q.id)}
if(d.objects&&q.kind!=='classify'){let n=Array(d.values.length).fill(0);for(let z of d.objects)n[z]++;assert.deepEqual(n,d.values,q.id);objects++;if(q.kind==='select'){assert(q.expected.length>0);assert(q.expected.every(z=>d.objects[z]===d.objects[q.expected[0]]));assert.equal(q.expected.length,n[d.objects[q.expected[0]]])}if(q.kind==='sortObjects')assert.deepEqual(q.expected,d.objects)}
if(d.cells){assert.equal(d.cells.length,d.rows.length);assert(d.cells.every(row=>row.length===d.cols.length));exactTables++;if(q.kind==='matrixBuild')assert.deepEqual(q.expected,d.cells.flat());if(q.kind==='matrixCell')assert(q.expected>=0&&q.expected<d.rows.length*d.cols.length)}
if(q.kind==='barsBuild'||q.kind==='tableBuild'||q.kind==='projectBuild'||q.kind==='survey')assert.deepEqual(q.expected,d.values,q.id);
if(q.kind==='pictBuild')assert.deepEqual(q.expected.map(x=>x*d.scale),d.values);
if(['bar','line','checkBar','table'].includes(d.show)&&d.values){let t=V.bars(d,d.values,{line:d.show==='line'});const max=Number(t.match(/data-dk-max="(\d+)"/)[1]),step=Number(t.match(/data-dk-scale="(\d+)"/)[1]);assert(max>=Math.max(...d.values));if(q.mode==='s'&&!['pictBuild'].includes(q.kind))assert.equal(step,1);let tick=[...t.matchAll(/data-dk-tick="(\d+)"/g)].map(m=>+m[1]);assert.equal(tick[0],0);assert.equal(tick.at(-1),max);assert(tick.slice(1).every((v,i)=>v-tick[i]===step));if(d.show!=='line'){let heights=[...t.matchAll(/data-dk-height="([^"]+)"/g)].map(m=>+m[1]);assert.equal(heights.length,d.values.length);heights.forEach((v,i)=>assert(Math.abs(v-d.values[i]/max*145)<1e-8,q.id))}exactCharts++}
if(d.show==='pie'){let a=[...V.pie(d).matchAll(/data-dk-angle="([^"]+)"/g)].map(m=>+m[1]);assert(Math.abs(a.reduce((a,b)=>a+b)-360)<1e-7);assert(a.every((v,i)=>Math.abs(v-d.values[i]*360/D.sum(d.values))<1e-7));exactCharts++}
if(q.skill===42)assert(q.expected>=0);if(q.skill===43)assert.equal(q.expected,D.sum(d.values));if(q.skill===55)assert.equal(D.sum(d.values),7);
}
assert.equal(ids.size,5355);assert.deepEqual(phase,{example:238,guided:357,practice:595,assessment:3570,remediation:595});assert.equal(answers,5355);assert(Object.keys(kinds).length>=15);
for(let l of D.levels){assert.equal(l.banks.length,3);assert(l.banks.every(b=>b.length===10));assert.equal(new Set(l.banks.flat().map(q=>q.id)).size,30)}
let f=D.getLevel('m056k-07-s').guided[0];assert.deepEqual(f.data.values,[5,3,5,2]);assert.equal(D.sum(f.data.values),15);let matrix=D.getLevel('m056k-18-s').guided[0];assert.deepEqual(matrix.data.cells,[[2,3,1],[1,2,4],[3,1,2]]);assert.equal(matrix.expected,5);let pict=D.getLevel('m056k-26-s').guided[0];assert.equal(pict.expected,8);assert.equal(pict.data.scale,2);let bars=D.getLevel('m056k-33-s').guided[0];assert.deepEqual(bars.expected,[5,3,7,4]);
console.log('PASS 119 niveaux, 5355 supports, 653 actifs, 12 anciens archivés ;',answers,'réponses et états initiaux,',exactCharts,'graphiques exacts,',exactTables,'tableaux double entrée,',objects,'collections,',JSON.stringify(kinds),JSON.stringify(phase));
