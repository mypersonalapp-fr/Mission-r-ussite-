global.window=global;const root=require('node:path').resolve(__dirname,'..')+'/';
const paths={B:'phonetique/data.js',C:'vocabulaire/data-058c.js',D:'comprehension-orale/data-058d.js',E:'expression-orale/data-058e.js',F:'conversations/data-058f.js',G:'lecture/data-058g.js',H:'ecriture/data-058h.js',I:'grammaire/data-058i.js',J:'immersion/data-058j.js',K:'culture/data-058k.js'};
for(const [l,f] of Object.entries(paths)){let v=require(root+f);global['MRANG058'+l+'_DATA']??=v}
const D=require(root+'progression/data-058l.js'),list=D.inventory();
const clean=x=>JSON.stringify(x),sort=a=>[...a].sort((a,b)=>clean(a).localeCompare(clean(b)));
function sig(m,q){
 switch(m){
 case 'B':return clean([q.kind,q.audio,sort(q.options),q.options[q.correct],q.optionAudio?.length?sort(q.optionAudio):null]);
 case 'C':return clean([q.kind,q.audio,q.prompt,sort(q.options.map((x,i)=>[x,q.optionAudio?.[i]||null])),[q.options[q.correct],q.optionAudio?.[q.correct]||null]]);
 case 'D':{let t=q.task;if(t.kind==='choose'||t.opts){return clean([q.lines,q.prompt,t.kind,sort(t.opts||[]),t.opts?.[t.answer]??t.answer])}return clean([q.lines,q.prompt,t])}
 case 'E':return clean([q.stage,q.prompt,q.model,q.spokenPrompt,q.visual,q.focus,q.requiredAudio,q.modelRequired]);
 case 'F':return clean([q.first,q.context,q.graph]);
 case 'G':return clean([q.text,q.prompt,q.answer,sort(q.options)]);
 case 'H':return clean([q.mode,q.prompt,q.model,q.audio,q.picture,q.answer,sort(q.accepted||[])]);
 case 'I':return clean([q.mode,q.prompt,q.audioText,q.visual,q.answer,sort(q.choices||[]),sort(q.alternatives||[])]);
 default:return clean(q)
 }
}
const assert=require('node:assert/strict');let pairSummary=[];
assert.equal(list.length,809);assert.equal(new Set(list.map(c=>c.id)).size,809);
for(let m of Object.keys(paths)){const ls=list.filter(c=>c.module===m),s=ls.filter(c=>c.track==='S'),a=ls.filter(c=>c.track==='A'),linked=new Set(a.flatMap(c=>c.pre));assert(s.every(c=>linked.has(c.id)),m);assert(a.every(c=>c.pre.length>0&&c.pre.every(id=>list.some(x=>x.id===id&&x.track==='S'&&x.period<=c.period))));assert(s.every(c=>c.pre.every(id=>list.some(x=>x.id===id&&x.track==='S'))));pairSummary.push({module:m,school:s.length,advanced:a.length,advancedOnly:a.filter(c=>c.advancedOnly).length})};console.log('PAIRS',JSON.stringify(pairSummary));
for(let m of 'BCDEFGHI'){
 let raw=global['MRANG058'+m+'_DATA'],data=Array.isArray(raw)?raw:raw.lessons||raw.courses,total=0,local=0,across=0,globalSeen=new Set(),crossTrack=0,sets={S:new Set(),A:new Set()},countBanks={},remedyMin=0,trainMin=0;
 for(let c of data){let xs=c.banks?.flat()||[],seen=new Set();if(c.banks){let b=c.banks.map(b=>b.length).join('/');countBanks[b]=(countBanks[b]||0)+1}if((c.remedy||[]).length<5)remedyMin++;if((c.guided||[]).length<3||(c.practice||c.autonomous||[]).length<5)trainMin++;for(let q of xs){let k=sig(m,q);total++;if(seen.has(k))local++;seen.add(k);if(globalSeen.has(k))across++;globalSeen.add(k);sets[c.track].add(k)}}
 crossTrack=[...sets.S].filter(x=>sets.A.has(x)).length;assert.equal(local,0,m+' duplicate within evaluation banks');assert.equal(across,0,m+' exact duplicate between levels');assert.equal(crossTrack,0,m+' exact duplicate between tracks');console.log('AUDIT',m,JSON.stringify({total,local,across,crossTrack,countBanks,remedyMin,trainMin}));
}
