const assert=require('node:assert/strict'); global.window=global; require('../vocabulaire/data.js'); require('../ecoute/data.js');
const {themes,periods}=MRESP062D_DATA,all=themes.flatMap(t=>t.items);
assert.equal(themes.length,30);assert.equal(periods.length,5);assert.equal(all.length,300);
assert.equal(new Set(all.map(q=>q.id)).size,300);assert.equal(new Set(all.map(q=>q.audio.toLowerCase())).size,300);
const c=new Set(MRESP062C_DATA.flatMap(t=>t.words.map(w=>w.example.toLowerCase())));
assert.equal(all.filter(q=>c.has(q.audio.toLowerCase())).length,0);
const allUsed=new Set(),positions=new Set();let worst=0;
for(const t of themes)for(const tr of ['S','A']){assert.equal(t.items.filter(q=>q.track===tr).length,5);assert.equal(t.guide[tr].length,3);assert.equal(new Set(t.guide[tr].map(q=>q.meaning)).size,3)}
for(const p of periods)for(const tr of ['S','A']){assert.equal(p.banks[tr].length,3);for(const b of p.banks[tr]){assert.equal(b.length,10);assert.equal(new Set(b.map(q=>q.theme)).size,6);
 const seq=b.map(q=>q.answer);assert(!positions.has(seq.join('')));positions.add(seq.join(''));assert(!/0000|1111/.test(seq.join('')));
 for(const strategy of [()=>0,()=>1,i=>i%2,i=>1-i%2])worst=Math.max(worst,seq.filter((v,i)=>v===strategy(i)).length);
 for(const q of b){assert(!allUsed.has(q.id));allUsed.add(q.id);assert.equal(q.options[q.answer],q.correct);assert.notEqual(q.correct,q.other);assert.equal(q.track,tr);assert(p.themeIds.includes(q.theme));}
}}
assert.equal(allUsed.size,300);assert(worst<9);
console.log(JSON.stringify({themes:30,guidedCards:180,periodLevels:10,banks:30,distinctSituations:300,overlapWithC:0,worstBlindScore:worst}));
