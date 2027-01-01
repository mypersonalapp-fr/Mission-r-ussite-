const assert=require('node:assert/strict'); global.window=global; require('../vocabulaire/data.js');require('../expression/data.js');
const {themes,levels}=MRESP062E_DATA;assert.equal(themes.length,30);assert.equal(levels.length,60);
let practice=0,observations=0,ids=new Set();for(const t of themes)for(const tr of ['S','A']){
 const l=t[tr];assert.equal(l.period,Math.ceil(Number(t.id.slice(-2))/6));assert.equal(l.track,tr);assert.equal(l.practice.length,3);assert.equal(l.observations.length,3);
 assert(!ids.has(l.id));ids.add(l.id);assert.equal(new Set(l.observations.map(q=>q.prompt)).size,3);
 for(const q of l.practice){assert(!ids.has(q.id));ids.add(q.id);assert(q.icon&&q.prompt&&q.models.length&&q.models.every(Boolean)&&q.translation);practice++}
 for(const q of l.observations){assert(!ids.has(q.id));ids.add(q.id);assert(q.icon&&q.prompt&&q.examples.length&&q.examples.every(Boolean));observations++}
}
const four=themes[3];assert(four.S.practice.some(q=>q.models.includes('Cero.')));assert(four.A.practice.map(q=>q.models.join(' ')).join(' ').includes('dieciséis'));
assert(four.A.practice.map(q=>q.models.join(' ')).join(' ').includes('veinte'));
console.log(JSON.stringify({themes:30,levels:60,practice,observations,assessment:'human observation only'}));
