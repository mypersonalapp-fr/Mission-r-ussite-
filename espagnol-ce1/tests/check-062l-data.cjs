const assert=require('node:assert/strict');global.window=global;for(const m of ['vocabulaire','ecoute','expression','conversations','lecture','ecriture','grammaire','immersion','culture','annual'])require('../'+m+'/data.js');const L=MRESP062L_DATA;
assert.equal(L.weeks.length,30);assert.equal(new Set(L.weeks.map(x=>x.id)).size,30);
for(let p=1;p<=5;p++){assert.equal(L.weeks.filter(x=>x.period===p).length,6);assert(MRESP062I_DATA.units.some(x=>x.id==='ESP-I'+p+'1-S'));assert(MRESP062J_DATA.units.some(x=>x.id==='ESP-J'+p+'-S-story'));assert(MRESP062K_DATA.units.some(x=>x.id==='ESP-K'+p+'1-S'))}
for(const [i,w] of L.weeks.entries()){assert.equal(w.week,i+1);assert.equal(w.period,1+Math.floor(i/6));assert(MRESP062C_DATA.some(x=>x.id===w.id&&x.packs.every(p=>p.length>=3&&p.length<=5)));assert(MRESP062D_DATA.themes.some(x=>x.id===w.id));assert(MRESP062E_DATA.themes.some(x=>x.id===w.id&&x.S.id===w.expression));assert(MRESP062F_DATA.skills.some(x=>x.id===w.dialogue));assert(MRESP062G_DATA.themes.some(x=>x.id===w.id));assert(MRESP062H_DATA.themes.some(x=>x.id===w.id))}
assert.equal(L.mediation.length,5);assert(L.mediation.every(q=>q.audio&&q.scene&&q.task&&q.help));assert.equal(L.diagnostic.length,5);for(const q of L.diagnostic){assert(q.audio&&q.choices.length===3&&q.choices[q.correct]);assert.equal(new Set(q.choices).size,3)}
const state={};window.MRESP_HOST={state:()=>state};require('../annual/module.js');const t=L.weeks[0],m=MRESP062L;assert.equal(m.next(t).act,'c');assert(!m.explored(t));
state['mr-esp-ce1-062c-v1']={courses:{[t.id+'-S']:{packs:[0,1,2]}}};assert.equal(m.next(t).act,'d');
state['mr-esp-ce1-062d-v1']={guides:{[t.id+'-S']:{done:true}}};assert.equal(m.next(t).act,'e');
state['mr-esp-ce1-062e-v1']={courses:{[t.expression]:{practiced:true}}};assert(m.explored(t));assert(!m.evidence(t).observed);assert(!m.evidence(t).mastered);assert.equal(m.next(t).act,'c');
state['mr-esp-ce1-062c-v1'].courses[t.id+'-S'].mastered=true;assert.equal(m.next(t).act,'f');assert(!m.evidence(t).observed);
assert(!state[m.key]);console.log(JSON.stringify({periods:5,weeks:30,diagnostic:5,linksChecked:true,progressReadOnly:true}));
