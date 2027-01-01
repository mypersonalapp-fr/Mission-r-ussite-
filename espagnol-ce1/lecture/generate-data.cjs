const fs=require('fs'),path=require('path'),vm=require('vm');
const here=__dirname, context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(here,'../vocabulaire/data.js'),'utf8'),context);
const dictionary=context.window.MRESP062C_DATA;
const rows=fs.readFileSync(path.join(here,'texts.tsv'),'utf8').trim().split('\n').map(l=>l.trim().split('|').map(v=>v.trim()));
if(rows.length!==120||rows.some(r=>r.length!==6))throw Error('passages');
let seed=6207;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const themes=dictionary.map((t,idx)=>{
 const out={id:t.id,label:t.label,period:t.period,icon:t.words[0].icon,guide:{},items:{}};
 for(const [j,track] of ['S','A'].entries()){
  const ws=t.words.slice(j*3,j*3+3);out.guide[track]=ws;
  const items=ws.map((w,k)=>{
   const others=ws.filter(x=>x.id!==w.id);
   return {id:t.id+'-'+track+'-W'+(k+1),theme:t.id,track,kind:'word',text:w.es,question:'Que signifie ce mot ou cette expression ?',correct:w.fr,distractors:others.map(x=>x.fr),explanation:w.example+' = '+w.translation};
  });
  for(let k=0;k<2;k++){
   const [id,txt,question,correct,a,b]=rows[idx*4+j*2+k];
   if(+id!==idx+1)throw Error('theme-order '+id);
   items.push({id:t.id+'-'+track+'-T'+(k+1),theme:t.id,track,kind:'text',text:txt,question,correct,distractors:[a,b],explanation:'Relis calmement la phrase pour retrouver la réponse.'});
  }
  out.items[track]=items;
 }
 return out;
});
function assign(qs){
 let positions;
 for(let retry=0;retry<10000;retry++){
  positions=Array.from({length:10},()=>Math.floor(rand()*3));
  const counts=[0,1,2].map(p=>positions.filter(x=>x===p).length);
  if(counts.some(n=>n<2||n>4))continue;
  const strat=[...Array.from({length:3},(_,a)=>Array(10).fill(a)),...Array.from({length:3},(_,a)=>Array.from({length:10},(_,i)=>(i+a)%3)),...Array.from({length:3},(_,a)=>Array.from({length:10},(_,i)=>(a-i+30)%3)),...Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>Array.from({length:10},(_,i)=>i%2?b:a))).flatMap((a,i)=>i<9?[a]:a)];
  if(strat.every(a=>a.filter((x,i)=>x===positions[i]).length<=7))break;
  positions=null;
 }
 if(!positions)throw Error('answer balance');
 return qs.map((q,i)=>{const a=shuffle(q.distractors);a.splice(positions[i],0,q.correct);const {distractors,...rest}=q;return {...rest,options:a,answer:positions[i]}});
}
const periods=Array.from({length:5},(_,i)=>{
 const period=i+1,ts=themes.filter(t=>t.period===period),banks={};
 for(const track of ['S','A']){
  const b=[[],[],[]];
  ts.forEach((t,index)=>{for(let k=0;k<5;k++)b[(k+index)%3].push(t.items[track][k])});
  if(b.some(x=>x.length!==10))throw Error('bank size');
  banks[track]=b.map(x=>assign(shuffle(x)));
 }
 return {period,themeIds:ts.map(t=>t.id),banks};
});
const out={themes:themes.map(({items,...t})=>t),periods};
fs.writeFileSync(path.join(here,'data.js'),'/* MR-ESP-062G — 120 textes originaux, vocabulaire réinvesti et banques distinctes. */\nwindow.MRESP062G_DATA='+JSON.stringify(out,null,1)+';\n');
