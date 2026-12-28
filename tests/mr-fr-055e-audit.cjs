const assert=require('node:assert/strict'),fs=require('node:fs');
require('../mr-ecriture-055e-data.js');require('../mr-ecriture-055e.js');
const {check}=MRECR055E;
const C=MR055E_DATA;assert.equal(C.length,16);
let counts={train:0,test:0,retry:0,exact:0,flex:0,correct:0,open:0},variants=0;
for(const c of C){
 const seen=new Set();assert(c.title&&c.rule&&c.advancedRule&&c.example);
 for(const m of ['s','a']){
  assert.equal(c[m].length,13);
  for(const [i,q] of c[m].entries()){
   const signature=JSON.stringify([q.prompt,q.support,q.images]);
   assert(!seen.has(signature),c.id+' '+m+' '+signature);seen.add(signature);
   assert(q.prompt&&(q.support||q.images?.length));
   assert(!q.options&&!q.opt, 'No QCM');
   counts[i<5?'train':i<10?'test':'retry']++;counts[q.kind]++;
   assert.equal(check(q,'   ').status,'wrong');
   if(q.answers){for(const a of q.answers){assert.equal(check(q,a).status,'pass',a);variants++}}
   if(q.kind==='exact'){assert.equal(check(q,'zzzz').status,'wrong');if(q.answers[0].includes('é'))assert.equal(check(q,q.answers[0].replace('é','e')).status,'wrong')}
   if(q.kind==='open'){assert.equal(check(q,'Une phrase écrite librement.').status,'review');assert.equal(check(q,'bonjour').status,'review')}
   if(q.images)assert(q.alt);
  }
 }
}
assert.deepEqual(counts,{train:160,test:160,retry:96,exact:52,flex:26,correct:26,open:312});
assert(check(C[1].a[0],C[1].a[0].answers[0].replace('\n',' ')).issues.includes('lines'));
assert.equal(check(C[2].s[0],C[2].s[0].answers[1]).status,'pass');
assert.equal(check(C[2].s[0],'Lina mange du riz.').status,'review');
assert(check(C[2].s[0],'Lina mange du riz.').issues.includes('parts'));
assert.equal(check(C[4].s[0],'Lina arrose les roses.').status,'review');
assert.equal(check(C[4].s[0],'Lina arrose le potager.').status,'review');
assert(check(C[5].s[0],'lina joue').issues.includes('capital'));
assert(check(C[5].s[0],'lina joue').issues.includes('punctuation'));
const html=fs.readFileSync('index.html','utf8');assert(html.includes('mr-ecriture-055e-data.js?v=1')&&/<script\s+src="mr-ecriture-055e\.js\?v=[\w.-]+"\s*><\/script>/.test(html));
console.log(JSON.stringify({competences:C.length,parcours:2,...counts,formulationsAutomatiques:variants,syntaxe:'OK'}));
