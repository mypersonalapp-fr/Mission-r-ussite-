const assert=require('node:assert/strict'); global.window={}; require('../phonetique/data.js');
const L=window.MRESP062B_DATA,C=window.MRESP062B_CORPUS;
assert.equal(L.length,56);assert.equal(new Set(L.map(c=>c.id)).size,56);
assert.equal(L.filter(c=>c.banks).length,32);assert.equal(L.filter(c=>c.oral).length,24);
const allIds=new Set(),allSig=new Set(),answerPatterns=new Set();let items=0,guided=0,worstBlindScore=0;
for(const r of C.rows){const target=new Set();assert.equal(new Set(r.groups.flat()).size,60);
for(const c of L.filter(x=>x.number===r.number)){assert.equal(c.optional,c.track==='A');assert.deepEqual(c.prerequisites,c.track==='A'?[c.id.replace(/A$/,'S')]:[]);assert(c.models.length>=4&&c.modelTask&&c.tip);assert.equal(c.banks.length,3);assert.equal(c.guided.length,4);
for(const q of c.guided){assert(c.models.includes(q.audio[0]));assert.equal(q.optionAudio.length,2);assert.equal(q.correct,q.optionAudio.findIndex(x=>c.models.indexOf(x)%2===c.models.indexOf(q.audio[0])%2));guided++}
for(const [bi,bank] of c.banks.entries()){assert.equal(bank.length,10);const pattern=bank.map(q=>q.correct);assert(!answerPatterns.has(pattern.join('')),'reused answer sequence '+c.id);answerPatterns.add(pattern.join(''));const ones=pattern.reduce((a,b)=>a+b,0);assert(ones>=4&&ones<=6);for(const guess of [()=>0,()=>1,i=>i%2,i=>1-i%2]){const k=pattern.filter((v,i)=>v===guess(i)).length;assert(k<=7,'blind strategy '+c.id);worstBlindScore=Math.max(k,worstBlindScore);}assert(!/0000|1111/.test(pattern.join('')));for(const q of bank){assert(!allIds.has(q.id));allIds.add(q.id);let sig=JSON.stringify([q.kind,q.audio,q.optionAudio,q.options]);assert(!allSig.has(sig),'duplicate semantic question '+q.id);allSig.add(sig);assert(!target.has(q.audio[0]));target.add(q.audio[0]);assert(!r.models.includes(q.audio[0]));assert.equal(q.group,r.groups.findIndex(g=>g.includes(q.audio[0])));assert.equal(q.options.length,2);assert(q.correct===0||q.correct===1);
if(c.track==='S'){assert.equal(q.kind,'same-group');assert.equal(q.optionAudio.length,2);assert.equal(q.group,c.models.indexOf(q.optionAudio[q.correct])%2);}
else{assert.equal(q.kind,'same-feature-pair');assert.equal(q.optionAudio.length,0);assert.equal(q.correct,q.group===c.models.indexOf(q.audio[1])%2?0:1);}items++}}
}
assert.equal(target.size,60);}
for(const c of L.filter(x=>x.oral)){assert(c.models.length>=4);assert(!c.banks);assert(c.modelTask);assert.deepEqual(c.prerequisites,c.track==='A'?[c.id.replace(/A$/,'S')]:[]);}
assert.equal(items,960);assert.equal(guided,128);console.log(JSON.stringify({levels:L.length,assessed:32,oral:24,items,guided,uniqueTargetsPerContrast:60,duplicateSignatures:0,advancedOptional:true,uniqueAnswerPatterns:answerPatterns.size,worstBlindScore}));
