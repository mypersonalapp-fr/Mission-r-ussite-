const assert=require('node:assert/strict');global.window={};require('../lecture/data.js');require('../vocabulaire/data.js');
const {themes,periods}=window.MRESP062G_DATA;
assert.equal(themes.length,30);assert.equal(periods.length,5);
const ids=new Set(),texts=new Set(),signatures=new Set();let items=0,guided=0,maxTrivial=0;
const strategies=[];for(let a=0;a<3;a++){strategies.push(Array(10).fill(a),Array.from({length:10},(_,i)=>(i+a)%3),Array.from({length:10},(_,i)=>(a-i+30)%3));for(let b=0;b<3;b++)strategies.push(Array.from({length:10},(_,i)=>i%2?b:a))}
for(const t of themes)for(const tr of ['S','A']){
 const known=window.MRESP062C_DATA.find(x=>x.id===t.id).words;assert.equal(t.guide[tr].length,3);for(const w of t.guide[tr]){assert(known.some(x=>x.id===w.id&&x.es===w.es&&x.fr===w.fr));guided++}
}
for(const p of periods)for(const tr of ['S','A']){
 assert.equal(p.themeIds.length,6);assert.equal(p.banks[tr].length,3);const count=new Map;
 for(const bank of p.banks[tr]){
  assert.equal(bank.length,10);assert.equal(new Set(bank.map(q=>q.theme)).size,6);
  for(const s of strategies){const n=s.filter((v,i)=>v===bank[i].answer).length;maxTrivial=Math.max(maxTrivial,n);assert(n<=7)}
  for(const q of bank){
   assert(p.themeIds.includes(q.theme));assert.equal(q.track,tr);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.equal(q.options[q.answer],q.correct);assert(!ids.has(q.id));ids.add(q.id);items++;
   const sig=JSON.stringify([q.text,q.question,q.correct]);assert(!signatures.has(sig));signatures.add(sig);if(q.kind==='text'){assert(!texts.has(q.text));texts.add(q.text)}
   count.set(q.theme,(count.get(q.theme)||0)+1);
  }
 }
 assert([...count.values()].every(n=>n===5));
}
assert.equal(items,300);assert.equal(texts.size,120);assert.equal(guided,180);
console.log(JSON.stringify({themes:30,guided,periods:5,banks:30,items,originalTexts:texts.size,maxTrivial}));
