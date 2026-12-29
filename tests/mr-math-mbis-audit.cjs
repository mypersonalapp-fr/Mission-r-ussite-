/* MR-MATH-056M-BIS: inventory/pair integrity, not a reconstruction.
 * Run node tests/mr-math-mbis-audit.cjs
 * Historical comparison: node tests/mr-math-mbis-audit.cjs --baseline /path/to/1a81c70-checkout
 */
const assert=require('node:assert/strict'),path=require('node:path');
const baseline=process.argv[2]==='--baseline', root=baseline?path.resolve(process.argv[3]):path.resolve(__dirname,'..');
global.window=globalThis;
const modules=[
 ['B Numération','num-056b','MRMATHNUM056B_DATA'],
 ['C Addition et soustraction','add-056c','MRMATHADD056C_DATA'],
 ['D Multiplication','mul-056d','MRMATHMUL056D_DATA'],
 ['E Division et partage','div-056e','MRMATHDIV056E_DATA'],
 ['F Calcul mental','mental-056f','MRMATHMENTAL056F_DATA'],
 ['G Résolution de problèmes','problems-056g','MRMATHPROBLEMS056G_DATA'],
 ['H Fractions','fractions-056h','MRMATHFRACTIONS056H_DATA'],
 ['J Espace et géométrie','geometry-056j','MRMATHGEOMETRY056J_DATA'],
 ['K Données','data-056k','MRMATHDATA056K_DATA'],
 ...(!baseline?[['I Grandeurs et mesures','measures-056i','MRMATHMEASURES056I_DATA'],
 ['L/M Compléments','lm','MRMATHLM_DATA']]:[])
];
const load=n=>require(path.join(root,n+'.js'));
load('mr-math-056e-courses');load('mr-math-056e-plan');
let all=MRMATH056E_PLAN.courses;
for(const [,file,name] of modules){load('mr-math-'+file+'-data');all=global[name].plan(all)}
const active=all.filter(x=>!x.archived),by=new Map(active.map(x=>[x.id,x]));
const school=active.filter(x=>x.track==='s'), advanced=active.filter(x=>x.track==='a');
assert.equal(active.length,by.size);
const advancedID=id=>id.replace(/-s$/,'-a'),schoolID=id=>id.replace(/-a$/,'-s');
const pairs=school.filter(x=>/-s$/.test(x.id)&&by.get(advancedID(x.id))?.track==='a');
const missing=school.filter(x=>!pairs.includes(x));
const periods=Object.fromEntries([1,2,3,4,5].map(i=>[i,{s:0,a:0}]));
for(const c of active){assert(periods[c.period],c.id);periods[c.period][c.track]++}
const known=new Set(modules.flatMap(([, ,name])=>global[name].levels.map(l=>l.id)));
const legacy=active.filter(x=>!known.has(x.id));
if(baseline){
 assert.deepEqual([active.length,school.length,advanced.length,pairs.length,legacy.length],[816,410,406,367,63]);
 assert.deepEqual([legacy.filter(x=>x.track==='s').length,legacy.filter(x=>x.track==='a').length],[43,20]);
 console.log(JSON.stringify({version:'1a81c70',active:active.length,school:school.length,advanced:advanced.length,exactPairs:pairs.length,legacy:legacy.map(x=>({id:x.id,track:x.track,domain:x.domain,period:x.period})),periods},null,2));process.exit(0)
}
assert.deepEqual([active.length,school.length,advanced.length,pairs.length,legacy.length,missing.length],[846,412,434,412,0,0]);
load('mr-math-056b');
assert.equal(MRMATH056B.passed(8,10,true),false);assert.equal(MRMATH056B.passed(9,10,true),true);assert.equal(MRMATH056B.passed(10,10,false),false);
const ext=advanced.filter(x=>!by.has(schoolID(x.id)));
assert.equal(ext.length,22);
const shape=q=>JSON.stringify([q.kind,Object.keys(q.data||{}).sort(),Array.isArray(q.expected)?'array:'+q.expected.length:typeof q.expected,Object.keys(q.visual||{}).sort()]);
// Exploratory differentiation heuristic only: structural modes, nonnumeric prompts and contexts.
const flags=['variant','task','op','slot','pattern','missing','consecutive','reverse','minus','askRemainder','grouping','schema','drawing','liquid','order','direction','feature','show','hideTitle'];
const controlSig=q=>JSON.stringify([q.kind,q.method,q.alternatives,Object.fromEntries(flags.filter(k=>k in (q.data||{})).map(k=>[k,q.data[k]]))]);
const promptWithoutNumbers=q=>q.prompt.toLowerCase().replace(/\d+(?:[,.]\d+)?/g,'#').replace(/\s+/g,' ').trim();
const setSig=(q,s)=>JSON.stringify([...new Set(q.map(s))].sort());
const sameShapeDetails={control:[],context:[],numberOnlyCandidate:[]};

const sig=q=>JSON.stringify([q.prompt,q.data,q.visual,q.expected]);
const allTaskIDs=new Set(),summary=[],extensions=[];
let crossSameNarration=0,crossSameShape=0,distinctShape=0,evals=0,exampleCount=0;const periodOverrides=[];
for(const [domain,,name] of modules){
 const mod=global[name],levels=mod.levels.filter(l=>by.has(l.id)),levelBy=new Map(levels.map(l=>[l.id,l]));
 const S=levels.filter(l=>l.mode==='s'),A=levels.filter(l=>l.mode==='a');
 const count={domain,school:S.length,advanced:A.length,exactPairs:S.length,extension:0,levels:levels.length,supports:0,evaluation:0,assessmentShapeDifferent:0,assessmentShapeSame:0,exampleNarrationSame:0};
 for(const l of levels){
  const c=by.get(l.id);
  assert.equal(c.track,l.mode,l.id);
  if(c.period!==l.period){assert(['m056f-29-s','m056f-29-a'].includes(l.id)&&l.period===3&&c.period===4,l.id+' période non prévue');periodOverrides.push(l.id)}
  assert(l.title&&l.goal,l.id);
  assert.equal(l.examples.length,2,l.id);assert.equal(l.guided.length,3,l.id);assert.equal(l.practice.length,5,l.id);assert.equal(l.remedy.length,5,l.id);
  assert.equal(l.banks.length,3,l.id);assert(l.banks.every(b=>b.length===10),l.id);
  for(const ex of l.examples){assert(ex.say&&ex.html&&ex.title,l.id)}
  exampleCount+=l.examples.length;
  const qs=[...l.guided,...l.practice,...l.banks.flat(),...l.remedy];
  assert.equal(new Set(qs.map(sig)).size,qs.length,'doublon exact : '+l.id);
  for(const [phase,bank] of [['guided',l.guided],['practice',l.practice],['assessment',l.banks.flat()],['remediation',l.remedy]]){
   for(const q of bank){assert.equal(q.phase,phase,l.id);assert.equal(q.mode,l.mode,q.id);assert(q.id&&q.prompt&&q.explain&&q.expected!==undefined,q.id);assert(!allTaskIDs.has(q.id),'id répété : '+q.id);allTaskIDs.add(q.id)}
  }
  count.supports+=qs.length+l.examples.length;count.evaluation+=l.banks.flat().length;evals+=l.banks.flat().length;
  for(const id of new Set([...(c.pre||[]),...(c.required||[])])){
   const parent=by.get(id);assert(parent&&parent.period<=c.period,l.id+' prérequis '+id);
   if(l.mode==='s')assert.equal(parent.track,'s',l.id)
  }
  if(l.mode==='a'&&!levelBy.has(schoolID(l.id))){
   count.extension++;
   assert(c.reason&&c.reason.toLowerCase().includes('facultat'),l.id+' motif absent');
   const prereq=[...new Set([...(c.pre||[]),...(c.required||[])])];
   assert(prereq.length&&prereq.every(id=>by.get(id)?.track==='s'),l.id+' prérequis scolaire');
   extensions.push({id:l.id,title:l.title,prereq,reason:c.reason})
  }
 }
 for(const s of S){
  const a=levelBy.get(advancedID(s.id)),c=by.get(a.id);
  assert(a&&a.mode==='a'&&a.title===s.title&&a.goal===s.goal&&a.period===s.period&&by.get(s.id).period===c.period,s.id);
  assert.equal(s.k??s.key,a.k??a.key,s.id+' compétence');
  assert((c.required||[]).includes(s.id),s.id+' prérequis direct obligatoire');
  const bs=s.banks.flat(),ba=a.banks.flat(),sigs=new Set(bs.map(sig));
  assert(ba.every(q=>!sigs.has(sig(q))),'même question exacte sur les deux cursus : '+s.id);
  const x=[...new Set(bs.map(shape))].sort(),y=[...new Set(ba.map(shape))].sort();
  if(JSON.stringify(x)!==JSON.stringify(y)){count.assessmentShapeDifferent++;distinctShape++}
  else {count.assessmentShapeSame++;crossSameShape++;const tag=setSig(bs,controlSig)!==setSig(ba,controlSig)?'control':setSig(bs,promptWithoutNumbers)!==setSig(ba,promptWithoutNumbers)?'context':'numberOnlyCandidate';sameShapeDetails[tag].push(s.id)}
  for(const ex of s.examples)for(const e of a.examples)if(ex.say===e.say){count.exampleNarrationSame++;crossSameNarration++}
 }
 summary.push(count)
}
assert.deepEqual(periodOverrides.sort(),['m056f-29-a','m056f-29-s']);
assert.deepEqual([evals,exampleCount,allTaskIDs.size],[25380,1692,36378]);
assert.deepEqual([distinctShape,crossSameShape],[55,357]);
assert.deepEqual(Object.values(sameShapeDetails).map(x=>x.length),[7,307,43]);
assert.equal(crossSameNarration,0); // après micro-correction de l'exemple d'horloge
assert.deepEqual(periods,{1:{s:75,a:75},2:{s:99,a:99},3:{s:92,a:95},4:{s:78,a:86},5:{s:68,a:79}});
let visiting=new Set(),done=new Set();
function dfs(id){if(done.has(id))return;assert(!visiting.has(id),'cycle '+id);visiting.add(id);for(const parent of [...new Set([...(by.get(id).pre||[]),...(by.get(id).required||[])])])dfs(parent);visiting.delete(id);done.add(id)}
for(const c of active)dfs(c.id);
const archives=all.filter(c=>c.archived).map(c=>{
 const direct=modules.flatMap(([, ,name])=>{const target=global[name].target?.(c.id);return target?[{module:name,target}]:[]});
 let id=c.id,seen=new Set();while(!by.has(id)&&!seen.has(id)){seen.add(id);const next=modules.map(([, ,name])=>global[name].target?.(id)).find(Boolean);if(!next){id=null;break}id=next}
 return {id:c.id,domain:c.domain,track:c.track,period:c.period,direct,activeTarget:id&&by.has(id)?id:null};
});
assert.equal(archives.length,232);assert(archives.every(x=>x.activeTarget),'Archive sans redirection active');
if(process.env.MR_ARCHIVE_OUT)require('node:fs').writeFileSync(process.env.MR_ARCHIVE_OUT,JSON.stringify(archives,null,2)+'\n');
console.log('Archives:',archives.length,'avec correspondance active explicite:',archives.filter(x=>x.activeTarget).length);

console.log(JSON.stringify({active:active.length,archived:all.length-active.length,school:school.length,advanced:advanced.length,exactPairs:pairs.length,extensions,periods,summary,periodOverrides,sameShapeDetails,evals,exampleCount,exactOverlaps:0,distinctShape,crossSameShape,crossSameNarration},null,2));
console.log('PASS M-BIS : 412 paires ID/titre/objectif/compétence/période, prérequis direct et banques indépendantes, 22 extensions facultatives ; aucun niveau scolaire manquant.');
