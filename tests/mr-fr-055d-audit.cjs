const fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('mr-lecture-055d-data.js','utf8');
const sandbox={};new Function('window',code)(sandbox);
const data=sandbox.MR055D_DATA;
assert.equal(data.length,14);
assert.deepEqual(data.map(c=>c.id),Array.from({length:14},(_,i)=>String(i+1).padStart(2,'0')));
const normalize=t=>t.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
const supports=new Set(),signatures=new Set();let train=0,test=0,retry=0;
for(const c of data){
  assert(c.title&&c.rule&&c.advancedRule);assert.equal(c.examples.length,2);
  for(const m of ['s','a']){
    assert.equal(c[m].length,20,c.id+m);
    const r=m==='s'?'rS':'rA';
    assert.equal(c[r].length,5,c.id+r);
    for(const [section,bank] of [['train',c[m].slice(0,10)],['test',c[m].slice(10)],['retry',c[r]]]){
      const distribution=[0,0,0];
      for(const q of bank){
        assert(q.text.trim()&&q.question.trim()&&q.hint.trim()&&q.why.trim(),JSON.stringify(q));
        assert.equal(q.options.length,3);assert.equal(new Set(q.options.map(v=>v.normalize('NFC').trim().replace(/\s+/g,' '))).size,3);if(new Set(q.options.map(normalize)).size!==3)assert(/majuscule/i.test(q.text),'Distracteurs uniquement différenciés par la casse');
        assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);
        assert(q.options[q.answer].trim());
        for(const v of [q.text,q.question,q.hint,q.why,...q.options]) assert(!/[<>]/.test(v)||c.id==='03'||c.id==='04',JSON.stringify(q));
        const supp=normalize(q.text),sig=[supp,normalize(q.question),...q.options.map(normalize).sort()].join('|');
        assert(!supports.has(supp),'Support répété : '+q.text);
        assert(!signatures.has(sig),'Question répétée : '+q.question);
        supports.add(supp);signatures.add(sig);
        distribution[q.answer]++;
        if(section==='train')train++;else if(section==='test')test++;else retry++;
      }
      assert.equal(distribution.reduce((a,b)=>a+b),bank.length);
    }
  }
}
assert.equal(train,280);assert.equal(test,280);assert.equal(retry,140);
new Function(fs.readFileSync('mr-lecture-055d.js','utf8'));
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('mr-lecture-055d-data.js?v=1')&&/<script\s+src="mr-lecture-055d\.js\?v=[\w.-]+"\s*><\/script>/.test(html));
const start=html.indexOf('const FLD='),end=html.indexOf('let fl=',start);
const lists=new Function(html.slice(start,end)+';return FLD')();
assert.equal(lists.length,20);
assert(lists.every(x=>x.w.length===70||x.w.length===100));
assert(lists.every(x=>x.tw.length===3&&x.tw.every(t=>x.w.includes(t)&&x.s[t])));
console.log(JSON.stringify({competences:14,parcours:2,entrainements:train,evaluations:test,reevaluations:retry,supportsUniques:supports.size,seancesMotsHistoriques:lists.length,syntax:'OK'}));
