const assert=require('node:assert/strict');global.window={};require('../vocabulaire/data.js');
const T=window.MRESP062C_DATA;assert.equal(T.length,30);
const ids=new Set(),wordIds=new Set(),signatures=new Set(),sequences=new Set();let items=0,maxGuess=0;
for(const t of T){assert.equal(t.words.length,10);assert.deepEqual(t.packs.map(p=>p.length),[4,3,3]);assert(t.period>=1&&t.period<=5);assert.equal(new Set(t.words.map(w=>w.es)).size,10);assert.equal(new Set(t.words.map(w=>w.fr)).size,10);
for(const w of t.words){assert(w.es&&w.fr&&w.example&&w.translation&&w.icon);assert(!wordIds.has(w.id));wordIds.add(w.id)}
for(const [track,banks] of Object.entries(t.banks)){assert.equal(banks.length,3);for(const bank of banks){assert.equal(bank.length,10);assert.equal(new Set(bank.map(q=>q.wordId)).size,10);let seq=bank.map(q=>q.correct);assert(!sequences.has(seq.join('')));sequences.add(seq.join(''));
for(const f of [()=>0,()=>1,i=>i%2,i=>1-i%2]){let n=seq.filter((x,i)=>x===f(i)).length;maxGuess=Math.max(maxGuess,n);assert(n<=7)}
for(const q of bank){assert(!ids.has(q.id));ids.add(q.id);let w=t.words.find(x=>x.id===q.wordId);assert(w);assert.equal(q.options.length,2);assert.equal(new Set(q.options).size,2);let sig=JSON.stringify([q.mode,q.audio,q.prompt,[...q.options].sort(),[...q.optionAudio].sort()]);assert(!signatures.has(sig),q.id);signatures.add(sig);
if(q.mode==='listen-word'){assert.deepEqual(q.audio,[w.es]);assert.equal(q.options[q.correct],w.fr)}
if(q.mode==='listen-context-word'){assert.deepEqual(q.audio,[w.example]);assert.equal(q.options[q.correct],w.fr)}
if(q.mode==='choose-audio-word'){assert.equal(q.prompt,w.fr);assert.equal(q.optionAudio[q.correct],w.es)}
if(q.mode==='listen-context'){assert.deepEqual(q.audio,[w.example]);assert.equal(q.options[q.correct],w.translation)}
if(q.mode==='choose-audio-context'){assert.equal(q.prompt,w.translation);assert.equal(q.optionAudio[q.correct],w.example)}
if(q.mode==='read-context-word'){assert.equal(q.prompt,w.translation);assert.equal(q.options[q.correct],w.es)}
items++}}}}
for(let p=1;p<=5;p++)assert.equal(T.filter(t=>t.period===p).length,6);
assert.equal(items,1800);assert.equal(ids.size,1800);assert.equal(wordIds.size,300);console.log(JSON.stringify({themes:T.length,lexicalEntries:wordIds.size,levels:60,banks:180,scoredItems:items,uniqueSignatures:signatures.size,uniqueAnswerSequences:sequences.size,maxGuessScore:maxGuess,miniPacks:90}));
