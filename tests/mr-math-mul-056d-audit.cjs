/* Independent audit of every multiplication support, the school scope and active inventory. */
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
let box={console};vm.createContext(box);for(let f of ['mr-math-mul-visuels.js','mr-math-num-056b-data.js','mr-math-056e-plan.js','mr-math-add-056c-data.js','mr-math-mul-056d-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),box);
const K=box.MRMathMulVisuals,D=box.MRMATHMUL056D_DATA,base=box.MRMATHADD056C_DATA.plan(box.MRMATHNUM056B_DATA.plan(box.MRMATH056E_PLAN.courses)),plan=D.plan(base);
const norm=x=>JSON.stringify(x),equal=(x,y,msg)=>assert.equal(norm(x),norm(y),msg);
const seen=new Set(),cnt={},kinds={},traces={simple:0,compare:0,multi:0,written:0,table:0};
for(let q of Object.values(D.tasks)){
 assert(!seen.has(q.prompt.toLocaleLowerCase('fr')),q.id+' prompt répété');seen.add(q.prompt.toLocaleLowerCase('fr'));cnt[q.phase]=(cnt[q.phase]||0)+1;kinds[q.kind]=(kinds[q.kind]||0)+1;
 const d=q.data,a=d.a,b=d.b,z=a*b,k=q.skill;assert(Number.isInteger(a)&&a>=0&&a<=10&&Number.isInteger(b)&&b>=0&&b<=100&&z<=1000,q.id);
 const tr=K.trace(a,b);assert.equal(tr.result,z,q.id);assert.equal(tr.addition.reduce((x,y)=>x+y,0),z);assert.equal(tr.positions.length,a+1);assert.equal(tr.positions.at(-1),z);
 let expected=z;
 if(q.kind==='choice'){
  assert.equal(new Set(d.options).size,d.options.length,q.id+' choix doublons');
  if(k===2)expected=d.groups.every(n=>n===d.groups[0])?'Identiques':'Différents';
  else if(k===9){expected='×';assert(a+b!==z&&a-b!==z&&a!==b||a===b&&a+b!==z&&a-b!==z,q.id+' signe ambigu')}
  else if(k===13)expected=z===0?'Oui':'Non';
  else expected=String(z);
  assert(d.options.includes(expected),q.id);
 }else if(q.kind==='story'){expected=['×',z];assert(d.options.includes('×'))}
 else if(q.kind==='fields'){
  if(k===4||k===7)expected=[a,b];
  else if(k===12)expected=[b,a,z];
  else if(k===29){let final=d.minus?z-d.delta:z+d.delta;assert(final>=0&&final<=1000);expected=[z,final];traces.multi++}
  else if(d.consecutive){expected=[a*b,(a+1)*b];assert(a<10)}
  else throw Error('Champs inconnus '+q.id);
 }else if(q.kind==='repeated'){expected=Array(a).fill(b);assert(a>0&&d.options.includes(b));assert.equal(new Set(d.options).size,d.options.length)}
 else if(d.missing){assert(a>0&&b>0);expected=d.missing==='groups'?a:b}
 else if(q.method==='compare'){const other=d.c*d.d;assert(d.c<=10&&d.d<=20);assert.equal(K.trace(d.c,d.d).result,other);expected=z===other?'=':z<other?'<':'>';traces.compare++}
 else if(q.method==='table'){assert(d.table&&q.phase==='guided');assert.equal(a,1);expected=10*b;traces.table++}
 else if(q.kind==='written'){assert.equal(q.mode,'a');let tr=D.writtenTrace(a,b),carry=0,digits=[];for(let i=0;i<2;i++){let d=Math.floor(b/10**i)%10,n=a*d+carry;digits.push(n%10);carry=Math.floor(n/10);assert.equal(tr.rows[i].write,n%10);assert.equal(tr.rows[i].carryOut,carry)}if(carry)digits.push(carry);assert.equal(digits.reduce((s,n,i)=>s+n*10**i,0),z);traces.written++}
 else traces.simple++;
 equal(expected,q.expected,q.id);
 if(q.method==='line'){assert(b>0&&z<=100,q.id)}
 if(q.kind==='kit'&&['groups','addition','array','zeroone','missing','compare','table'].includes(q.method))assert(b<=20,q.id);
 if(k===13)assert(a===0||b===0||a===1||b===1,q.id);
 if(k===23)assert.equal(d.knownProduct,d.known*b,q.id);
 if(D.tableFor[k])assert.equal(b,D.tableFor[k],q.id);
}
assert.equal(D.levels.length,61);assert.equal(Object.keys(D.tasks).length,2745);
equal(cnt,{example:122,guided:183,practice:305,assessment:1830,remediation:305},'quotas');
for(let l of D.levels){assert.equal(l.examples.length,2);assert.equal(l.guided.length,3);assert.equal(l.practice.length,5);assert.equal(l.remedy.length,5);assert.equal(l.banks.length,3);let ids=l.banks.flat().map(q=>q.sig);assert.equal(ids.length,30);assert.equal(new Set(ids).size,30);if(D.tableFor[l.k])assert(l.guided.some(q=>q.method==='table'))}
let active=plan.filter(c=>!c.archived);assert.equal(active.length,326);assert.equal(active.filter(c=>c.id.startsWith('m056m-')).length,61);
let old=Object.keys(D.replaceOld);assert.equal(old.length,12);for(let id of old){assert(base.some(c=>c.id===id&&!c.archived));assert(plan.find(c=>c.id===id).archived);assert(active.some(c=>c.id===D.target(id)))}
for(let c of active){for(let id of c.required){let p=plan.find(x=>x.id===id);assert(p,c.id+' prereq missing '+id);if(c.track==='s')assert.equal(p.track,'s');assert(p.period<=c.period||!c.id.startsWith('m056m-'))}}
const visited=new Set(),pending=new Set();function visit(id){if(visited.has(id))return;assert(!pending.has(id),'Cycle '+id);pending.add(id);const c=D.meta.find(x=>x.id===id);if(c)c.required.forEach(visit);pending.delete(id);visited.add(id)}D.meta.forEach(c=>visit(c.id));
assert(!D.getLevel('m056m-27-s')&&D.getLevel('m056m-27-a'));assert.equal(D.meta.filter(c=>c.track==='s').length,30);
assert.equal(D.meta.filter(c=>c.track==='a').length,31);
for(let f of [2,3,4,5,6,7,8,9,10])assert(D.levels.some(l=>l.mode==='s'&&D.tableFor[l.k]===f));
const examples=D.levels.flatMap(l=>l.examples.map(e=>D.tasks[e.mulExample]));for(let [k,a,b] of [[1,5,6],[10,4,3],[11,4,6],[12,4,6],[24,4,13],[17,3,3]])assert(examples.some(q=>q.skill===k&&q.data.a===a&&q.data.b===b),'Référence absente '+k);
console.log('PASS',JSON.stringify({levels:D.levels.length,supports:Object.keys(D.tasks).length,phase:cnt,kinds,traces,retired:old.length,active:active.length,uniquePrompts:seen.size}));
