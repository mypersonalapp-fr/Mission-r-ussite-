const assert=require('node:assert/strict'); global.window=global; require('../conversations/data.js');
const {skills,levels}=MRESP062F_DATA;assert.equal(skills.length,15);assert.equal(levels.length,30);
const ids=new Set(),themes=new Set(),signatures=new Set();let guided=0,observations=0,paths=0;
for(const s of skills){for(const id of s.themes)themes.add(id);for(const tr of ['S','A']){
 const l=s[tr];assert.equal(l.period,Math.ceil(Number(s.id.slice(-2))/3));assert.equal(l.track,tr);assert.equal(l.guided.length,3);assert.equal(l.observations.length,3);
 assert(!ids.has(l.id));ids.add(l.id);assert.equal(new Set(l.observations.map(q=>q.scene)).size,3);
 for(const q of l.guided){assert(!ids.has(q.id));ids.add(q.id);assert(q.scene&&q.icon);assert.equal(q.branches.length,2);assert.notEqual(q.branches[0].say.es,q.branches[1].say.es);assert.notEqual(q.branches[0].reply.es,q.branches[1].reply.es);
  for(const branch of q.branches){const lines=[q.opening,branch.say,branch.reply,q.close];assert(lines.every(x=>x.es&&x.fr));const sig=lines.map(x=>x.es).join('|');assert(!signatures.has(sig),q.id);signatures.add(sig);paths++;}guided++}
 for(const q of l.observations){assert(!ids.has(q.id));ids.add(q.id);assert(q.scene&&q.goal&&q.icon);assert(q.prompts.length===2&&q.prompts.every(x=>x.es&&x.fr));observations++}
}}
assert.equal(themes.size,30);console.log(JSON.stringify({skills:15,levels:30,guided,paths,observations,themes:themes.size,assessment:'open interaction, adult observation'}));
