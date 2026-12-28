/* Independent calculation and scope audit of the pedagogic addition/subtraction bank. */
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const box={console};vm.createContext(box);
for(const f of ['mr-math-num-visuels.js','mr-math-op-visuels.js','mr-math-num-056b-data.js','mr-math-056e-plan.js','mr-math-add-056c-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),box);
const D=box.MRMATHADD056C_DATA,K=box.MRMathOpVisuals,N=box.MRMATHNUM056B_DATA,base=N.plan(box.MRMATH056E_PLAN.courses),plan=D.plan(base);
const norm=x=>JSON.stringify(x),equal=(x,y,msg)=>assert.equal(norm(x),norm(y),msg);
const op=(t,s)=>s==='+'?t.reduce((a,b)=>a+b,0):t.slice(1).reduce((a,b)=>a-b,t[0]),digit=(n,i)=>Math.floor(n/10**i)%10;
function verifySub(terms){let a=Array.from({length:4},(_,i)=>digit(terms[0],i)),b=Array.from({length:4},(_,i)=>digit(terms[1],i)),rows=[];for(let i=0;i<4;i++){let count=0;if(a[i]<b[i]){let j=i+1;while(!a[j])j++;while(j>i){const before=a.reduce((s,n,k)=>s+n*10**k,0);a[j]-=1;a[j-1]+=10;assert.equal(a.reduce((s,n,k)=>s+n*10**k,0),before);count++;j--;}}rows.push({count,available:a[i],remain:a[i]-b[i]});}return rows;}
const seen=new Set(),signatures=new Map(),cnt={},kinds={},traces={plus:0,minus:0},errors={};
for(const q of Object.values(D.tasks)){
 assert(!seen.has(q.prompt.toLocaleLowerCase('fr')),q.id+' prompt répété');seen.add(q.prompt.toLocaleLowerCase('fr'));let k=q.skill,d=q.data,t=d.terms,actual;cnt[q.phase]=(cnt[q.phase]||0)+1;kinds[q.kind]=(kinds[q.kind]||0)+1;
 assert(t.every(n=>Number.isInteger(n)&&n>=0&&n<=1000),q.id);let sig=signatures.get(k)||new Set();assert(!sig.has(q.sig),q.id);sig.add(q.sig);signatures.set(k,sig);
 if(k===29){let x=t[0],y=t[1],b=t[2],m=d.pattern==='+-'?x+y:x-b;actual=[m,d.pattern==='+-'?m-b:m+y];assert(actual.every(v=>v>=0&&v<=1000));}
 else{
  let z=op(t,d.op);assert(z>=0&&z<=1000,q.id+' hors périmètre');
  let tr=D.trace(t,d.op),kt=K.trace(t,d.op);assert.equal(tr.result,z,q.id+' trace');assert.equal(kt.result,z,q.id+' visuel');traces[d.op==='+'?'plus':'minus']++;
  if(d.op==='+'){let carry=0;for(let i=0;i<kt.width;i++){let total=t.map(n=>digit(n,i)).reduce((a,b)=>a+b,carry);assert.equal(kt.steps[i].digit,total%10);carry=Math.floor(total/10);assert.equal(kt.steps[i].carry,carry);assert.equal(tr.rows[i].carryOut,carry);}}
  else {let r=verifySub(t);for(let i=0;i<kt.width;i++){assert.equal(kt.steps[i].digit,r[i].remain);assert.equal(kt.steps[i].exchanges.length,r[i].count);assert.equal(tr.rows[i].available,r[i].available);}}
  if(k===3)actual=d.slot==='equal'?'=':d.op==='+'?'+':'−';
  else if(q.kind==='story')actual=[d.op==='+'?'+':'−',z];
  else if(k===12){let carry=0,total;for(let i=0;i<=d.rank;i++){total=t.map(n=>digit(n,i)).reduce((a,b)=>a+b,carry);carry=Math.floor(total/10)}actual=[total%10,carry];assert(carry>0);}
  else if(k===17){let row=verifySub(t)[d.rank];actual=[row.available,row.remain];assert(row.count>0);}
  else if(k===22)actual=t[1-d.known];
  else if(k===23)actual=t[d.missing];
  else if(k===24)actual=q.kind==='choice'?'Non':t[0];
  else if(k===25)actual=op(t.map(n=>Math.round(n/d.unit)*d.unit),d.op);
  else if(k===26)actual=[z,Math.abs(z-d.candidate)];
  else actual=z;
  if([13,14,15].includes(k))assert.equal(tr.events.filter(Boolean).length,k-13,q.id+' retenues');
  if(k===18||k===19)assert.equal(tr.events.length,k-18,q.id+' échanges');
  if(k===20)assert(tr.events.length>=2,q.id);
  if(k===21)assert(tr.events.length>=1&&(digit(t[0],0)===0||digit(t[0],1)===0),q.id);
  if(k===24&&q.kind==='choice')assert(t[0]!==t[1],q.id);
 }
 equal(actual,q.expected,q.id);assert(q.explain&&q.nt&&q.prompt.trim(),q.id);
}
assert.equal(D.getLevel('m056a-13-s').period,1);assert.equal(D.getLevel('m056a-14-s').period,2);assert.equal(D.getLevel('m056a-18-s').period,3);assert(Object.values(D.tasks).some(q=>q.skill===16&&q.mode==='s'&&q.data.terms.some(n=>n>=100)));
assert.equal(D.levels.length,60);assert.equal(Object.keys(D.tasks).length,2700);
equal(cnt,{example:120,guided:180,practice:300,assessment:1800,remediation:300},'quotas');
for(let l of D.levels){assert.equal(l.examples.length,2);assert.equal(l.guided.length,3);assert.equal(l.practice.length,5);assert.equal(l.remedy.length,5);assert.equal(l.banks.length,3);let ids=l.banks.flat().map(q=>q.sig);assert.equal(ids.length,30);assert.equal(new Set(ids).size,30);assert.equal(l.banks.every(b=>b.length===10),true);}
let active=plan.filter(c=>!c.archived);assert.equal(active.length,277);assert.equal(active.filter(c=>c.id.startsWith('m056a-')).length,60);
let old=Object.keys(D.replaceOld);assert.equal(old.length,28);for(let id of old){assert(base.some(c=>c.id===id&&!c.archived));assert(plan.find(c=>c.id===id).archived);assert(active.some(c=>c.id===D.target(id)));}
for(let c of active){for(let id of c.required){let p=plan.find(x=>x.id===id);assert(p,c.id+' prereq missing '+id);if(c.track==='s')assert.equal(p.track,'s',c.id+' requires advanced');assert(p.period<=c.period||!c.id.startsWith('m056a-'));}}
const visited=new Set(),pending=new Set();function visit(id){if(visited.has(id))return;assert(!pending.has(id),'Cycle '+id);pending.add(id);const c=D.meta.find(x=>x.id===id);if(c)c.required.forEach(visit);pending.delete(id);visited.add(id)}D.meta.forEach(c=>visit(c.id));
for(let c of D.meta){let l=D.getLevel(c.id);if(l.mode==='a')equal(c.required,[D.ID(l.k,'s')]);else assert(c.required.every(p=>p.endsWith('-s')))}
const examples=D.levels.flatMap(l=>l.examples.map(e=>D.tasks[e.addExample]));for(let [k,t,o] of [[1,[5,3],'+'],[6,[7,4],'+'],[8,[34,25],'+'],[14,[47,28],'+'],[21,[700,296],'-'],[21,[904,58],'-']])assert(examples.some(q=>q.skill===k&&norm(q.data.terms)===norm(t)&&q.data.op===o),'référence absente '+k);
console.log('PASS',JSON.stringify({levels:D.levels.length,supports:Object.keys(D.tasks).length,phase:cnt,kinds,traces,retired:old.length,active:active.length,uniquePrompts:seen.size}));
