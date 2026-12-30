const assert=require('node:assert/strict'),D=require('../niveaux-lecture/data-060b.js'),R=require('../niveaux-lecture/diagnostic-060b.js');
assert.equal(D.bands.length,10);assert.equal(D.diagnostic.length,10);assert.equal(D.diagnostic.flatMap(d=>d.questions).length,30);
assert.equal(new Set(D.diagnostic.flatMap(d=>d.questions.map(q=>q.id))).size,30);
for(const d of D.diagnostic){assert(d.passage);for(const q of d.questions){assert(q.options.length===3&&new Set(q.options).size===3&&q.answer>=0&&q.answer<3)}}
function run(stop){let s=R.initial();while(!s.complete){const d=D.diagnostic[s.level-1];for(const q of d.questions){const r=R.answer(s,q.id,s.level===stop?(q.answer+1)%3:q.answer);assert(!r.error);s=r.state;}}return R.result(s)}
assert.equal(run(1).level,1);assert.equal(run(5).level,4);assert.equal(run(99).level,10);for(const n of [1,5,99])assert.equal(run(n).bookAccess,'all');
let save={french:12,math:7,english:4},actual=save,second={},write=true;
let store=R.createStore(()=>actual,()=>write);const q=D.diagnostic[0].questions[0];assert(store.submit(q.id,q.answer));assert(!store.submit(q.id,q.answer));assert.equal(store.read().attempt.answers[q.id],q.answer);
actual=second;assert.deepEqual(store.read().attempt.answers,{});write=false;assert(!store.adultRecommendation(4));assert.equal(R.KEY in second,false);write=true;assert(store.adultRecommendation(4));assert.equal(store.read().recommendation.level,4);actual=save;assert.equal(store.read().recommendation,null);assert.equal(save.french,12);assert.equal(save.math,7);assert.equal(save.english,4);
console.log('PASS 10 niveaux, 30 questions originales, orientation provisoire adaptative, aucun verrou, profil isolé et échec de sauvegarde.');
