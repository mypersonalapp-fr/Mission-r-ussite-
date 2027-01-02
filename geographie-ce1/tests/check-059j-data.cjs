'use strict';
const assert=require('node:assert/strict');global.window=global;
require('../terre/data.js');require('../pays/data.js');
for(const folder of ['cultures','france','paysages','orientation','monuments','espace'])require('../'+folder+'/data.js');
require('../progression/data.js');require('../progression/module.js');
const D=MRGEO059J_DATA.periods,M=MRGEO059J,all=D.flatMap(x=>x.steps),qs=new Set(),existing=new Set();
for(const u of MRGEO059A_DATA.units)existing.add(u.id);for(const g of MRGEO059B_GROUPS)existing.add(g.id);
for(const c of ['C','D','E','F','G','H'])for(const g of global['MRGEO059'+c+'_DATA'].groups)existing.add(g.id);
assert.equal(D.length,5);assert.equal(all.length,30);assert.equal(new Set(all.map(t=>t.id)).size,30);
for(const p of D){assert.equal(p.steps.length,6);assert.ok(p.steps.some(x=>x.core)&&p.steps.some(x=>!x.core));for(const t of p.steps)assert.ok(existing.has(t.id),t.id);assert.equal(p.questions.length,10);
 for(const q of p.questions){assert.ok(q.e&&q.p);assert.equal(new Set(q.o).size,3);assert.ok(q.o.includes(q.a));assert.ok(!qs.has(q.p),q.p);qs.add(q.p)}
 for(let seed=1;seed<=25;seed++){const counts=[0,0,0];p.questions.forEach((q,i)=>{const opts=M.optionsFor(q,seed,i);assert.deepEqual(new Set(opts),new Set(q.o));counts[opts.indexOf(q.a)]++});assert.deepEqual(counts.sort(),[3,3,4]);}}
assert.equal(qs.size,50);
const s={};const p=D[0];assert.deepEqual(M.progress(s,p),{core:0,total:4,extra:0,extraTotal:2,bilan:null,validated:false});
for(const t of p.steps.filter(x=>x.core)){const k='mr-geo-ce1-059'+t.module.toLowerCase()+'-v1';s[k]??={groups:{}};s[k].groups[t.id]={S:{best:9}}}
assert.equal(M.progress(s,p).core,4);assert.ok(!M.progress(s,p).validated);
s['mr-geo-ce1-059j-v1']={bilans:{P1:{best:8}}};assert.ok(!M.progress(s,p).validated);
s['mr-geo-ce1-059j-v1'].bilans.P1.best=9;assert.ok(M.progress(s,p).validated);
assert.equal(M.progress(s,p).extra,0);s['mr-geo-ce1-059f-v1'].groups.F01.S.best='9';assert.ok(!M.progress(s,p).validated);
const old=JSON.stringify(s);M.progress(s,p);assert.equal(JSON.stringify(s),old);
console.log(JSON.stringify({periods:5,steps:30,coreSteps:all.filter(x=>x.core).length,optionalSteps:all.filter(x=>!x.core).length,questions:50,seedsPerPeriod:25,existingSteps:existing.size,threshold:9,optionalNotRequired:true}));
