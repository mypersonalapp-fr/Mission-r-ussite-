const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const D=require('../immersion/data-058j.js'),T=require('../immersion/tasks-058j.js');
assert.equal(D.worlds.length,8);assert.equal(D.courses.length,80);assert.deepEqual(D.refs.map(x=>x[0]),Array.from({length:40},(_,i)=>i+1));
const supports=D.libraries.flat();assert.equal(supports.length,99);assert.equal(new Set(supports.map(s=>s.id)).size,99);
for(const s of supports){assert.ok(fs.existsSync(path.resolve(__dirname,'../..',s.art)),s.art);assert.ok(s.title)}
let instances=0,objective=0,qualitative=0;const unique=new Set();
for(const c of D.courses){assert.ok(D.courses.some(a=>a.number===c.number&&a.track!==c.track));const phases=[D.supportFor(c,'practice'),D.supportFor(c,'remedy'),...Array.from({length:3},(_,b)=>D.supportFor(c,'test',b))];const ids=phases.flat().map(x=>x.id);assert.equal(ids.length,12);assert.equal(new Set(ids).size,12,c.id);for(const v of phases.flat()){
  const t=T.taskFor(c,v);assert.ok(t.prompt,c.id);assert.ok(t.hint);if(t.type==='choice'){assert.equal(t.options.length,3);assert.equal(new Set(t.options).size,3);assert.equal(t.answer,0);assert.ok(t.options.every(Boolean));}if(t.type==='order'){assert.equal(t.events.length,c.track==='A'?4:3);assert.equal(new Set(t.events).size,t.events.length)}if(t.type==='beat'){assert.equal(t.pattern.length,c.track==='A'?8:4);assert(t.pattern.every(x=>x===1||x===0))}if(t.type==='branch'){assert.equal(t.routes.length,2);assert.notEqual(t.routes[0].instruction,t.routes[1].instruction);assert(t.routes.every(r=>new Set(r.choices).size===3&&r.ending));}
  if(['observe','dialogue','creative'].includes(t.type)){assert(t.criteria);qualitative++}else objective++;
  // Reused identical tasks are counted once. Exclude labels/track/id to measure actual content.
  unique.add(JSON.stringify([t.type,t.prompt,t.lines,t.options,t.events,t.pattern,t.instruction,t.routes,t.idea,t.criteria,t.model,t.first,t.follow,t.reply]));instances++;
}}
assert.equal(instances,960);assert.equal(D.libraries[1].length,12);for(const s of D.libraries[1]){assert.equal(s.notes.length,12);assert(s.notes.every(n=>n>=48&&n<=84));assert.equal(s.lines.length,4);}
assert.equal(new Set(D.libraries[1].map(s=>s.notes.join(','))).size,12);
console.log(JSON.stringify({supports:supports.length,worlds:8,paths:D.courses.length,activityInstances:instances,uniqueTaskSignatures:unique.size,objectiveInstances:objective,qualitativeInstances:qualitative,originalInstrumentalMotifs:12},null,2));
