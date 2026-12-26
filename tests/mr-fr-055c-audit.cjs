const fs=require('node:fs'),assert=require('node:assert/strict');
const c=fs.readFileSync(process.argv[2]||'mr-niveaux.js','utf8');
new Function(c);
const a=c.indexOf("var subjects=['Lina'"),b=c.indexOf("function acquired",a);
const f=new Function("var mode='s',current=0,phase='train';"+c.slice(a,b)+";return {run:(m,k,i,p='train')=>{mode=m;current=k;phase=p;return q(i)},titles,rules}")();
const signatures=new Set(),targets=new Set();
for(const m of ['s','a'])for(let k=0;k<220;k++)for(let i=0;i<10;i++){const q=f.run(m,k,i);const sig=q.prompt+'|'+(q.opts?q.opts.slice().sort().join('|'):q.target);assert(!signatures.has(sig),sig);signatures.add(sig);if(q.dictation&&q.target)targets.add(q.target);if(q.opts){assert(q.opts[q.answer]);assert.equal(new Set(q.opts).size,q.opts.length)}}
const s=c.indexOf('var mrDictLevelBank='),e=c.indexOf('var evalOrder',s);
const bank=new Function(c.slice(s,e)+';return {mrDictLevelBank,mrDictRetryBank,mrDictLevelTarget}')();
const rs=c.indexOf('var mrReviewItems='),re=c.indexOf('function evalQuestion()',rs);
const review=new Function(c.slice(rs,re)+';return {mrReviewBank,mrReviewPrecise,mrReviewKey,mrMakeReview}')();
const reviews=Object.values(review.mrReviewBank).flat().concat(Object.values(review.mrReviewPrecise).flat());
assert.equal(new Set(reviews).size,63);for(const x of reviews)assert(!targets.has(x),x);
const ortho=new Set();for(const m of ['s','a'])for(let k=155;k<190;k++)for(const p of ['train','test'])for(let i=0;i<10;i++){let q=f.run(m,k,i,p),sig=q.prompt+'|'+(q.opts?q.opts.slice().sort().join('|'):q.target);assert(!ortho.has(sig),sig);ortho.add(sig);assert(f.titles[m][k]&&f.rules[m][k]);if(q.opts){assert(q.opts[q.answer]);assert.equal(new Set(q.opts).size,q.opts.length)}else assert(q.target)};assert.equal(ortho.size,1400);
const tests=new Set();for(let k=190;k<220;k++)for(const m of ['s','a'])for(let i=0;i<10;i++)for(let n=0;n<2;n++){const x=bank.mrDictLevelTarget(k,m,i,n);assert(x);assert(!tests.has(x),x);assert(!targets.has(x),x);assert(!reviews.includes(x),x);assert(!/\\b(?:de le|à le)\\b/.test(x),x);tests.add(x)}
assert.equal(tests.size,1200);assert.equal(signatures.size,4400);
for(const [a,b,k] of [['a','à','homophones:à'],['ecole','école','accents'],['chat','chats','accords']])assert.equal(review.mrReviewKey(a,b),k);
console.log(JSON.stringify({training:signatures.size,orthographyTrainAndAssessment:ortho.size,dictationTraining:targets.size,review:reviews.length,evaluation:tests.size,syntax:'OK',exactOverlap:0}));