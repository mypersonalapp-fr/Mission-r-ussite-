/* Enrichissement ciblé des 4 paires faibles après génération.
   Avec --previous /chemin/checkout/7b91ad2e, contrôle chaque ID, réponse
   et emplacement de banque avant/après, sans aucune donnée utilisateur.
 */
const assert=require('node:assert/strict'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const files=[['mr-math-add-056c-data.js','MRMATHADD056C_DATA'],['mr-math-mul-056d-data.js','MRMATHMUL056D_DATA'],['mr-math-measures-056i-data.js','MRMATHMEASURES056I_DATA']];
const reader=`global.window=globalThis;const path=require('node:path'),root=process.argv[1];const files=${JSON.stringify(files)};for(const [f] of files)require(path.join(root,f));const result=files.map(([,name])=>{let d=global[name];return {name,levels:d.levels,tasks:d.tasks}});console.log(JSON.stringify(result));`;
const read=dir=>JSON.parse(execFileSync(process.execPath,['-e',reader,dir],{maxBuffer:24*1024*1024,encoding:'utf8'}));
const current=read(root),by=Object.fromEntries(current.map(x=>[x.name,x]));
const schoolCounts={m30:0,i21:0,i31:0,i32:0},changed={m30:0,i21:0,i31:0,i32:0,example:0};
const ePattern=/\bde (Inès|Amir|Oscar|Émile|Aya|Ilyes|autocollants|images)\b/,sum=a=>a.reduce((x,y)=>x+y,0);
for(const m of current)for(const q of Object.values(m.tasks))assert(!ePattern.test(q.prompt),q.id+' ancienne faute');
for(const q of Object.values(by.MRMATHMUL056D_DATA.tasks)){
 const d=q.data;if(q.skill===30&&q.mode==='s'&&d.mbisTransfer)schoolCounts.m30++;
 if(!d.mbisTransfer)continue;changed.m30++;
 assert(q.skill===30&&q.mode==='a'&&q.kind==='number'&&!d.missing&&d.a>0&&d.b>0,q.id);
 assert.equal(d.known*d.b,d.knownProduct);
 assert.equal(Math.abs(d.a-d.known),1);
 assert.equal(d.knownProduct+(d.a-d.known)*d.b,q.expected);
}
const m30=by.MRMATHMUL056D_DATA.levels.find(l=>l.id==='m056m-30-a');
assert(m30.banks.every(b=>b.some(q=>q.data.mbisTransfer)&&b.some(q=>q.data.missing)),'chaque banque mêle produit connu et facteur manquant');
for(const q of Object.values(by.MRMATHMEASURES056I_DATA.tasks)){
 const d=q.data,tag=q.skill===21?'i21':q.skill===31?'i31':q.skill===32?'i32':null;
 if(q.mode==='s'&&tag&&(d.mbisEqualAddition||d.mbisSourceMinute!==undefined))schoolCounts[tag]++;
 if(q.mode==='a'&&tag){
  changed[tag]++;
  if(tag==='i21'){
   assert(d.mbisEqualAddition&&sum(d.addedA)===d.mbisEqualAddition&&sum(d.addedB)===d.mbisEqualAddition,q.id);
   assert.equal(Math.sign(sum(d.a)-sum(d.b)),q.expected);
   assert.equal(Math.sign(sum(d.a.slice(0,-d.addedA.length))-sum(d.b.slice(0,-d.addedB.length))),q.expected);
   assert(d.a.some(x=>x>=500)&&d.b.some(x=>x>=500)&&Math.max(...d.a,...d.b)>=1000,q.id);
  }else{
   assert(d.mbisSourceMinute>=0&&d.mbisSourceMinute<1440,q.id);
   assert.equal(d.mbisSourceMinute+d.mbisDeltaMinutes,d.mbisTargetMinute,q.id);
   assert(d.mbisTargetMinute>=0&&d.mbisTargetMinute<1440,q.id);
   if(tag==='i31'){
    assert.equal(d.minute,d.mbisSourceMinute);
    assert.equal(Math.abs(d.mbisDeltaMinutes),720);
    assert.deepEqual(q.expected,q.kind==='number'?Math.floor(d.mbisTargetMinute/60):[Math.floor(d.mbisTargetMinute/60),d.mbisTargetMinute%60],q.id);
   }else{
    assert.equal(d.target,d.mbisTargetMinute);assert.equal(q.expected,d.target);
    assert([45,-30].includes(d.mbisDeltaMinutes));
   }
  }
 }
 if(q.id==='measure-30-a-3135'){assert(q.prompt.includes('Camille')&&q.explain.includes('4 h'));assert.equal(q.expected,4);changed.example++}
}
assert.deepEqual(schoolCounts,{m30:0,i21:0,i31:0,i32:0});
assert(changed.m30>0&&changed.example===1);
assert.deepEqual([changed.i21,changed.i31,changed.i32],[46,46,46]);
console.log('PASS contraintes réelles, calculs et invariance des corrections',changed);
if(process.argv[2]==='--previous'){
 const old=read(path.resolve(process.argv[3]));
 const counts={};
 for(let i=0;i<old.length;i++){
  const prev=old[i],next=current[i],name=prev.name;
  assert.equal(next.name,name);assert.deepEqual(Object.keys(next.tasks),Object.keys(prev.tasks),name+' ID et ordre des supports');
  const levels=l=>l.map(x=>({id:x.id,mode:x.mode,title:x.title,goal:x.goal,period:x.period,examples:x.examples.map(e=>e.addExample||e.mulExample||e.measureExample),guided:x.guided.map(q=>q.id),practice:x.practice.map(q=>q.id),banks:x.banks.map(b=>b.map(q=>q.id)),remedy:x.remedy.map(q=>q.id)}));
  assert.deepEqual(levels(prev.levels),levels(next.levels),name+' implantation des banques');
  const stat={tasks:Object.keys(prev.tasks).length,modified:0,prompt:0,data:0,grammarOnly:0};
  for(const [id,p] of Object.entries(prev.tasks)){
   const q=next.tasks[id];assert.deepEqual(q.expected,p.expected,id+' réponse');assert.equal(q.kind,p.kind,id);
   if(JSON.stringify(q)!==JSON.stringify(p)){
    stat.modified++;if(q.prompt!==p.prompt)stat.prompt++;
    if(JSON.stringify(q.data)!==JSON.stringify(p.data)){stat.data++;assert(q.mode==='a'&&((name==='MRMATHMUL056D_DATA'&&q.skill===30&&q.data.mbisTransfer)||(name==='MRMATHMEASURES056I_DATA'&&[21,31,32].includes(q.skill))),id+' donnée modifiée hors cible')}
    else if(ePattern.test(p.prompt))stat.grammarOnly++;
    else assert(id==='measure-30-a-3135',id+' changement hors cible');
   }
  }
  counts[name]=stat;
 }
 console.log('PASS comparatif 7b91ad2e : tous les IDs, réponses, objectifs, périodes et emplacement des banques identiques.',counts);
}
