'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto');
require('../../mr-math-mental-056f-data.js');require('../../mr-math-mental-visuels.js');
const D=MRMATHMENTAL056F_DATA,V=MRMentalVisuals,all=Object.values(D.tasks);
assert.equal(D.VERSION,'mental-056f-2');assert.equal(D.methods.length,37);
assert.equal(new Set(D.methods).size,37);
assert.equal(D.levels.length,74);assert.equal(all.length,3330);
const previous=crypto.createHash('sha1').update(Buffer.from('blob '+fs.statSync(__dirname+'/../legacy/056f-data-v1.js').size+'\0')).update(fs.readFileSync(__dirname+'/../legacy/056f-data-v1.js')).digest('hex');
assert.equal(previous,fs.readFileSync(__dirname+'/../legacy/056f-data-v1.sha','utf8').trim());
let visual=0,banks=0;
for(const l of D.levels){assert.equal(l.examples.length,2);assert.ok(l.examples[0].html.includes('Ma méthode'));assert.ok(l.examples[0].say.includes(D.methods[l.k-1]));for(const bank of l.banks){assert.equal(new Set(bank.map(D.signature)).size,10,l.id);banks++;}}
for(const q of all){assert.ok(q.id.startsWith('ment-v2-')&&q.visual&&q.explain);for(const b of [false,true]){let h=V.render(q,b);assert.ok(h.length>35&&!/NaN|undefined|Infinity/.test(h),q.id);visual++}for(const n of [q.data.a,q.data.b,...(Array.isArray(q.expected)?q.expected:[q.expected])])if(typeof n==='number')assert.ok(Number.isInteger(n)&&n>=0&&n<=1000,q.id)}
for(const m of ['s','a']){
 const table=D.getLevel(D.ID(27,m)).banks.flat();
 assert.deepEqual([...new Set(table.filter(q=>q.data.b!==25).map(q=>q.data.a))].sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i));
 assert.deepEqual([...new Set(table.filter(q=>q.data.b===25).map(q=>q.data.a))].sort((a,b)=>a-b),[1,2,3,4]);
 assert.ok(table.some(q=>q.data.missing)&&table.some(q=>!q.data.missing));
}
const rows=k=>D.getLevel(D.ID(k,'s')).banks.flat();
for(const k of [11,12]){const unit=k===11?10:100;assert.ok(rows(k).some(q=>q.data.b>unit&&q.data.a%unit!==0&&q.data.op==='+'));assert.ok(rows(k).some(q=>q.data.b>unit&&q.data.a%unit!==0&&q.data.op==='-'))}
assert.ok(rows(11).some(q=>q.data.op==='+'&&q.data.a%100+q.data.b>=100));
assert.ok(rows(21).some(q=>q.data.a%10>=q.data.b)&&rows(21).some(q=>q.data.a%10<q.data.b));
assert.ok(rows(8).some(q=>q.data.total%10!==0&&q.data.total>30));assert.ok(rows(15).some(q=>q.data.b===29&&q.data.op==='+'));
assert.ok(rows(30).every(q=>q.data.b>=11&&q.data.b<=19&&q.data.a<10));
// Keep active and old course IDs, historical version never masquerades as a new bank.
const m=[];D.install(m);assert.equal(m.length,74);assert.equal(new Set(m.map(x=>x.id)).size,74);
const q=m[0],old={certified:true,certifiedAt:123,active:{contentVersion:'mental-056f-1-b1',items:{10:{success:true}}},history:[{status:'passed',contentVersion:'mental-056f-1-b2'}]};
global.MRMATH056B={peek:()=>old};const original=JSON.stringify(old);D.prepare(q,{});assert.equal(q.mathContentVersion,'mental-056f-2-b0');assert.equal(JSON.stringify(old),original);
old.active.contentVersion='mental-056f-2-b0';D.prepare(q,{});assert.equal(q.mathContentVersion,'mental-056f-2-b1');
console.log(JSON.stringify({methods:37,levels:74,supports:3330,banks,uniqueWithinEveryBank:true,visualStates:visual,tables:'0–10 et 25–100',historicalBankExact:true}));
