const fs=require('fs'),path=require('path'),vm=require('vm');
const context={window:{}},here=__dirname;
for(const p of ['../vocabulaire/data.js','../lecture/data.js'])vm.runInNewContext(fs.readFileSync(path.join(here,p),'utf8'),context);
const dictionary=context.window.MRESP062C_DATA,g=context.window.MRESP062G_DATA;
let seed=6208;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const normalize=s=>s.trim().replace(/\s+/gu,' ').normalize('NFC');
function tokens(es){
 const words=es.split(/\s+/);const a=words.length>1?words:Array.from(es);
 if(a.length<2||new Set(a).size<2)throw Error('short target');
 let b=shuffle(a);if(b.join('')===a.join(''))b=[b[a.length-1],...b.slice(0,-1)];
 if(b.join('')===a.join(''))throw Error('predictable tokens');
 return {tiles:b,join:words.length>1?' ':'',target:a.join(words.length>1?' ':'')};
}
function item(t,tr,id,kind,word){
 const q={id:t.id+'-'+tr+'-'+id,theme:t.id,track:tr,kind,answer:normalize(word.es),fr:word.fr,example:word.example,icon:word.icon||'✏️'};
 if(kind==='build')Object.assign(q,tokens(q.answer));
 return q;
}
const themes=dictionary.map(t=>{
 const out={id:t.id,period:t.period,label:t.label,icon:t.words[0].icon,guide:{},items:{},journal:{}};
 for(const [j,tr] of ['S','A'].entries()){
  const ws=t.words.slice(j*3,j*3+3);
  out.guide[tr]=[item(t,tr,'P1','copy',ws[0]),item(t,tr,'P2','build',ws[1]),item(t,tr,'P3','copy',ws[2])];
  // Advanced writing draws on the same year's learned words and a short text.
  let phrase=g.periods[t.period-1].banks[tr].flat().find(q=>q.theme===t.id&&q.kind==='text');
  out.items[tr]=[
   item(t,tr,'Q1','copy',ws[0]),
   item(t,tr,'Q2','build',ws[1]),
   item(t,tr,'Q3','copy',ws[2]),
   item(t,tr,'Q4','build',ws[0]),
   item(t,tr,'Q5',tr==='S'?'recall':'copy',tr==='S'?ws[2]:{es:phrase.text,fr:'Recopie la petite phrase.',example:phrase.text,icon:'✏️'})
  ];
  out.journal[tr]={prompt:tr==='S'?'Écris ou recopie un mot espagnol de ce thème que tu aimes.':'Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.',model:tr==='S'?ws[0].es:phrase.text,meaning:tr==='S'?ws[0].fr:phrase.question};
 }
 return out;
});
const periods=Array.from({length:5},(_,i)=>{
 const period=i+1,ts=themes.filter(t=>t.period===period),banks={};
 for(const tr of ['S','A']){
  const b=[[],[],[]];ts.forEach((t,index)=>{for(let k=0;k<5;k++)b[(k+index)%3].push(t.items[tr][k])});
  if(b.some(x=>x.length!==10))throw Error('bank size');banks[tr]=b.map(shuffle);
 }
 return {period,themeIds:ts.map(t=>t.id),banks};
});
const out={themes:themes.map(({items,...t})=>t),periods};
fs.writeFileSync(path.join(here,'data.js'),'/* MR-ESP-062H — écriture complémentaire, mots déjà entendus et lus. */\nwindow.MRESP062H_DATA='+JSON.stringify(out,null,1)+';\n');
