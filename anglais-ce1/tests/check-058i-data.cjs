const assert=require('node:assert/strict'),d=require('../grammaire/data-058i.js');
assert.equal(d.lessons.length,89);assert.equal(d.worlds.length,10);
let ids=new Set(),keys=new Set(),training=0,evaluation=0,remedy=0,modes={};
for(const l of d.lessons){
 if(l.advancedOnly)assert.equal(l.track,'A');
 if(l.track==='A')assert(d.lessons.some(x=>x.id===l.prereq&&x.track==='S'));
 assert.equal(l.banks.length,3);training+=l.guided.length+l.practice.length;evaluation+=l.banks.flat().length;remedy+=l.remedy.length;
 for(const q of [...l.guided,...l.practice,...l.banks.flat(),...l.remedy]){
  assert(!ids.has(q.id),q.id);ids.add(q.id);let key=q.mode==='order'?q.prompt+'|'+q.answer:q.prompt+'|'+q.answer+'|'+[...q.choices].sort().join('|');assert(!keys.has(key),q.id);keys.add(key);modes[q.mode]=(modes[q.mode]||0)+1;
  assert(q.explain&&q.audioText&&q.prompt);
  if(q.mode==='choice'||q.mode==='move'){assert(q.choices.length>=2&&q.choices.includes(q.answer),q.id);}
  if(q.mode==='order'){const actual=q.answer.match(/[\wÀ-ÿ’'-]+|[.?!]/g).sort();assert.deepEqual([...q.choices].sort(),actual,q.id);}
  if(q.mode==='free')assert.equal(q.answer,null);else assert(q.answer);
  if(q.n===10&&q.track==='S'&&q.prompt.includes('university'))assert.equal(q.answer,'a');
  if(q.n===10&&q.track==='S'&&q.prompt.includes('hour'))assert.equal(q.answer,'an');
 }
}
assert.deepEqual({training,evaluation,remedy},{training:1195,evaluation:2562,remedy:356});
console.log(JSON.stringify({levels:d.lessons.length,training,evaluation,remedy,unique:keys.size,modes}));
