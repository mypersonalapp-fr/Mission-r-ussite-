const assert=require('node:assert/strict');require('../mr-math-056d.js');
const {banks,ids,keys,steps}=MRMATH056D,denom=new Set([2,3,4,5,6,8,10]);
assert.equal(ids.length,5);assert.equal(new Set(ids).size,5);
let practice=0,evals=0,integrated=0,zero=0,whole=0;
const support=new Set();
for(const [key,b] of Object.entries(banks)){
 assert.equal(b.practice.length,4);assert.equal(b.forms.length,3);
 const tuples=new Set(),expectedDenoms=new Set(),fractionRepresentation=new Set(),dataSupports=new Set();
 for(const [i,form] of [b.practice,...b.forms].entries()){
  if(i===0)practice+=form.length;else{assert.equal(form.length,10);evals+=form.length}
  for(const q of form){
   assert.equal(q.t,'m056d');assert.equal(q.phase,i===0?'practice':'assessment');assert(q.q&&q.hint&&q.nt);
   const sig=q.kind==='fraction'?JSON.stringify([q.mode,q.op,q.n,q.a,q.b,q.q,q.expr]):JSON.stringify([q.mode,q.categories,q.observations,q.ask]);
   assert(!support.has(sig),'support dupliqué '+sig);support.add(sig);
   if(q.kind==='fraction'){
    assert(denom.has(q.n));assert(q.a>0&&q.a<=q.n&&q.b>0&&q.b<=q.n);
    const expected=q.op==='add'?q.a+q.b:q.op==='sub'?q.a-q.b:q.n-q.a;
    assert(expected>=0&&expected<=q.n);assert.equal(q.expected,expected);
    assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(q.ans>=0&&q.ans<3);
    assert(q.options[q.ans].includes(String(q.n)+' parts égales'));
    const representation=JSON.stringify([q.op,q.n,q.a,q.b,q.mode]);assert(!fractionRepresentation.has(representation),'Fait réutilisé dans une représentation identique '+key+' '+representation);fractionRepresentation.add(representation);
    if(i>0){const x=JSON.stringify([q.n,q.a,q.b]);assert(!tuples.has(x),'calcul répété dans une autre forme');tuples.add(x);expectedDenoms.add(q.n)}
    if(expected===0)zero++;if(expected===q.n)whole++;
   }else{
    assert(q.categories.length>=2&&q.categories.length<=5);assert.equal(new Set(q.categories).size,q.categories.length);assert(q.observations.length>0&&q.observations.length<100);
    const dataSig=JSON.stringify(q.mode==='bar'?[q.categories,q.counts]:[q.categories,q.observations]);assert(!dataSupports.has(dataSig),'Support de données répété '+key);dataSupports.add(dataSig);
    const counts=Array(q.categories.length).fill(0);q.observations.forEach(j=>{assert(j>=0&&j<counts.length);counts[j]++});assert.deepEqual(q.counts,counts);
    const expected=q.interp===0?q.observations.length:q.interp===1?counts[q.a]:Math.abs(counts[q.a]-counts[q.b]);assert.equal(q.answer,expected);
    if(q.integrated){assert.equal(q.mode,'bar');if(i>0)integrated++}
   }
  }
  if(i>0&&form[0].kind==='fraction')assert.equal(form.filter(x=>x.mode==='manip').length,5);
 }
 if(['add','sub','comp'].includes(key)){assert.deepEqual([...expectedDenoms].sort((a,b)=>a-b),[...denom]);assert.equal(tuples.size,30)}
 for(let i=0;i<3;i++){const s=steps(key,i);assert.equal(s.length,16);assert.equal(s.filter(x=>x.phase==='assessment').length,10);assert.equal(s.filter(x=>x.phase==='practice').length,4)}
}
assert.equal(practice,20);assert.equal(evals,150);assert.equal(support.size,170);assert(zero>0&&whole>0&&integrated>0);
console.log(JSON.stringify({courses:ids.length,practice,evals,unique:support.size,integratedEvaluation:integrated,zero,whole},null,2))
