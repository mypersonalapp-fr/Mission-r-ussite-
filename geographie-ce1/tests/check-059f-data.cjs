'use strict';
const assert=require('node:assert/strict'),fs=require('fs');global.window=global;require('../orientation/data.js');require('../orientation/scenes.js');require('../orientation/module.js');
const {visits,groups}=MRGEO059F_DATA,all=groups.flatMap(g=>g.ids),qs=new Set();assert.equal(visits.length,20);assert.equal(groups.length,4);assert.equal(new Set(all).size,20);assert.equal(all.length,20);
let observed=0;const actual=new Set();
for(const v of visits){assert.ok(all.includes(v.id));assert.ok(v.description&&v.word&&v.definition&&Object.values(MRGEO059F_DATA.sources).includes(v.source));assert.equal(v.text.length,2);assert.ok(MRGEO059F_SCENES.ids.includes(v.scene));const svg=MRGEO059F_SCENES.draw(v);assert.ok(svg.length>400&&/viewBox="0 0 320 [0-9]+"/.test(svg));actual.add(svg);for(const q of [...v.school,...v.advanced])if(q.observe)observed++}
assert.ok(actual.size>=13);assert.ok(observed>=30);
for(const g of groups){assert.equal(g.ids.length,5);for(const t of ['S','A']){const list=MRGEO059F.questions(g,t);assert.equal(list.length,10);for(const q of list){assert.ok(q.e&&q.p);assert.equal(new Set(q.o).size,3);assert.ok(q.o.includes(q.a));assert.ok(!qs.has(q.p),q.p);qs.add(q.p)}for(let seed=1;seed<=25;seed++){const counts=[0,0,0];list.forEach((q,i)=>{const opts=MRGEO059F.optionsFor(q,seed,i);assert.deepEqual(new Set(opts),new Set(q.o));counts[opts.indexOf(q.a)]++});assert.deepEqual(counts.sort(),[3,3,4]);}}}
const D=MRGEO059F_DATA;
for(const r of D.routes){
 assert.equal(D.replay(r,[]),r.start);
 assert.ok(!r.blocked.includes(r.start)&&!r.blocked.includes(r.goal));
 const queue=[[r.start,[]]],seen=new Set([r.start]);let solution=null;
 while(queue.length){const [p,code]=queue.shift();if(p===r.goal){solution=code;break}for(const d of Object.keys(D.moves)){const n=D.step(r,p,d);if(n&&!seen.has(n)){seen.add(n);queue.push([n,[...code,d]])}}}
 assert.ok(solution);assert.equal(solution.length,r.maxMoves);assert.equal(D.replay(r,solution),r.goal);
}
assert.equal(D.step(D.routes[0],'A4','O'),null);assert.equal(D.step(D.routes[1],'A2','E'),null);
assert.equal(D.replay(D.routes[1],['E']),null);
assert.equal(qs.size,80);console.log(JSON.stringify({visits:20,groups:4,uniqueQuestions:qs.size,visualExercises:observed,distinctScenes:actual.size,routes:3,seedsPerTrack:25,sourceCount:new Set(visits.map(v=>v.source)).size}));
