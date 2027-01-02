const A=require('node:assert/strict');require('../clock.js');require('../exercices.js');const C=global.MRHEUREV2_CLOCK,E=global.MRHEUREV2_EX;
let n=0,labels=Object.keys(E.label);
for(let seed=1;seed<=100;seed++)for(let topic of labels){let a=E.fresh(topic,seed);A(E.valid(a));A.equal(a.questions.length,10);A.equal(new Set(a.questions.map(q=>q.id)).size,10);for(let q of a.questions){let draft=q.kind==='read'?{h:String(q.full?Math.floor(q.expected/60):Math.floor(q.expected/60)||12),m:String(q.expected%60)}:q.kind==='set'?q.expected:q.kind==='choice'?q.expected:String(q.expected);A.equal(E.evaluate(q,draft).correct,true);A(E.solution(q));n++}if(topic==='bilan')A(!a.questions.some(q=>q.topic==='exactes'||q.topic==='cinq'))}
A.equal(E.answer({kind:'read',full:false},{h:'0',m:'22'}),null);
A.equal(E.answer({kind:'read',full:true},{h:'24',m:'00'}),null);
A.equal(E.answer({kind:'read',full:false},{h:'12',m:'60'}),null);
A.equal(E.answer({kind:'read',full:false},{h:'12',m:'30'}),30);
A.equal(E.answer({kind:'read',full:true},{h:'12',m:'30'}),750);
let store={};global.localStorage={setItem:(k,v)=>store[k]=v,getItem:k=>store[k]};let save={x:1},s=E.state(save);A(!Object.hasOwn(save,E.KEY));A(E.put(save,{...s,active:E.fresh('bilan',1)}));A.equal(JSON.parse(store.mgram).x,1);const old=JSON.stringify(save);global.localStorage.setItem=()=>{throw Error('quota')};A(!E.put(save,s));A.equal(JSON.stringify(save),old);
console.log(n,'questions générées et résolues, 900 séries, sauvegarde/échec vérifiés');
