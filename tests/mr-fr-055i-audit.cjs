const fs=require('node:fs'),assert=require('node:assert/strict');
const c=fs.readFileSync('mr-niveaux.js','utf8'),a=c.indexOf("var subjects=['Lina'"),b=c.indexOf('function acquired',a);
const f=new Function("var mode='s',current=0,phase='train';"+c.slice(a,b)+";return {mrIQuestion,mrIExamples,mrIOrthoRetry,run:(m,k,i,p='train')=>{mode=m;current=k;phase=p;return q(i)},titles,rules}")();
const sign=q=>q.prompt+'|'+(q.opts?[...q.opts].sort().join('|'):q.target),original=new Set(),newSet=new Set(),ex=new Set();
for(const m of ['s','a'])for(let k=0;k<220;k++)for(let i=0;i<10;i++)original.add(sign(f.run(m,k,i)));
assert.equal(original.size,4400);
for(const m of ['s','a'])for(let k=35;k<190;k++)for(let bank=0;bank<(k<155?2:1);bank++)for(let i=0;i<10;i++){
 const q=k<155?f.mrIQuestion(k,m,i,bank):f.mrIOrthoRetry(k,i,m),s=sign(q);assert(q.prompt&&q.success,k+' '+m);assert(!/undefined|null|NaN/.test(JSON.stringify(q)),s);assert(!newSet.has(s),'duplicate '+s);assert(!original.has(s),'overlap '+s);newSet.add(s);
 if(q.opts){assert(q.opts[q.answer]);assert.equal(new Set(q.opts).size,q.opts.length)}else assert(q.target,s);
}
for(let k=35;k<155;k++)for(const m of ['s','a']){const rows=f.mrIExamples(k,m);assert.equal(new Set(rows).size,3,k+' '+m);rows.forEach(x=>ex.add(x))}
assert.equal(newSet.size,5500);console.log(JSON.stringify({trainingsPreserved:original.size,distinctCoreAssessmentSupports:4800,orthographyRetrySupports:700,lessonExamples:720,distinctExampleTexts:ex.size,exactOverlap:0}));
