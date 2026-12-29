const assert=require('node:assert/strict');
const d=require('../ecriture/data-058h.js'),seen=new Set(),ids=new Set();
assert.equal(d.lessons.length,92);assert.equal(d.worlds.length,8);
let training=0,evaluation=0,remedy=0,objective=0,free=0;
for(let l of d.lessons){
 assert.equal(d.lessons.filter(x=>x.number===l.number).length,2);
 assert.equal(l.guided.length,6);assert.equal(l.practice.length,6);assert.equal(l.banks.length,3);assert.equal(l.remedy.length,4);
 training+=l.guided.length+l.practice.length;evaluation+=l.banks.flat().length;remedy+=l.remedy.length;
 for(let q of [...l.guided,...l.practice,...l.banks.flat(),...l.remedy]){
  const signature=[q.prompt,q.audio,q.model,q.picture].join('|');assert(!seen.has(signature),q.id);seen.add(signature);assert(!ids.has(q.id));ids.add(q.id);assert(q.prompt&&q.criteria.length>0);
  if(q.mode==='free'){assert.equal(q.answer,null);assert.equal(q.accepted.length,0);free++;if(q.phase.startsWith('evaluation'))assert.equal(q.hint,'')}
  else{assert(q.answer&&q.accepted.includes(q.answer));objective++;if(q.mode==='dictation')assert.equal(q.audio,q.answer);if([6,7,8,16].includes(q.number))assert(q.prompt.includes(':'));if(q.number===16)assert(q.prompt.includes('___'));if(q.number===19)assert(q.answer.includes("don't")||q.answer.includes('do not'));if(q.number===20)assert(q.answer.endsWith('?'))}
 }
}
console.log(JSON.stringify({levels:d.lessons.length,training,evaluation,remedy,objective,free,unique:seen.size}));
