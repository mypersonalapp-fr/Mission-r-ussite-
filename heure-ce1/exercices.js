/* Ateliers d'entraînement : contenus déterminés à l'ouverture d'une série, pas de certification scolaire. */
(function(root){'use strict';
const C=()=>root.MRHEUREV2_CLOCK;
const KEY='mr_heure056i_v2_atelier';
const label={aiguilles:'Les deux aiguilles',entieres:'Heures entières',cinq:'Minutes de cinq en cinq',demie:'Demi-heures',quarts:'Quarts d’heure',exactes:'Minutes exactes (bonus)',journee:'Matin, après-midi, soir',durees:'Durées',bilan:'Bilan scolaire'};
const shuffle=(arr,seed)=>{let a=arr.slice(),x=seed>>>0||1;for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;let j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const read=(t,full=false,context='')=>({kind:'read',t,full,prompt:full?'Quelle heure est-il au format 24 h ? '+context:'Quelle heure indique cette horloge ?',expected:full?t:t%720,help:full?'Lis les deux aiguilles, puis tiens compte du moment de la journée.':'Lis la petite aiguille : quelle heure vient-elle de dépasser ? Compte les minutes depuis le 12.'});
const set=(t,full=false)=>({kind:'set',t,full,prompt:'Règle l’horloge sur '+C().format(t,full)+'.',initial:C().norm(t+((t%60===0)?120:67)),expected:full?t:t%720,help:'Déplace la petite aiguille pour l’heure et la grande pour les minutes. La petite avance avec la grande.'});
function genGroup(id,seed){let pool=[];const times=(mins,full=false)=>{for(let h=1;h<=12;h++)for(let m of mins){let t=h*60+m;pool.push(read(t,full),set(t,full))}};
switch(id){
case'aiguilles':
for(let h=1;h<=12;h++){pool.push({kind:'choice',t:h*60,prompt:'Quelle aiguille indique les heures ?',options:['La petite aiguille','La grande aiguille'],expected:0,help:'La petite est courte et large ; elle indique les heures.'});pool.push({kind:'choice',t:h*60+25,prompt:'Quelle aiguille indique les minutes ?',options:['La petite aiguille','La grande aiguille'],expected:1,help:'La grande est longue et fine ; elle indique les minutes.'});pool.push({kind:'number',t:h*60,prompt:'Quel nombre montre la petite aiguille ?',expected:h,unit:'h',help:'Cherche la petite aiguille bleue, puis lis le nombre vers lequel elle pointe.'});pool.push({kind:'choice',t:h*60,prompt:'La grande aiguille montre 12. Combien de minutes sont passées depuis l’heure entière ?',options:['0 minute','30 minutes','12 minutes'],expected:0,help:'Sur le 12, la grande aiguille commence un nouveau tour : zéro minute.'})}break;
case'entieres':times([0]);break;
case'cinq':times([5,10,20,25,35,40,50,55]);break;
case'demie':times([30]);break;
case'quarts':times([15,45]);for(let h=1;h<=12;h++){let t=h*60+45;pool.push({kind:'number',t,prompt:'Il est bientôt '+(h%12+1)+' h. Combien de minutes manque-t-il ?',expected:15,unit:'min',help:'De 45 à 60, il manque 15 minutes.'})}break;
case'exactes':times([1,4,8,13,16,19,23,27,34,37,41,46,49,53,57,59]);break;
case'journee':
for(let h=0;h<24;h++){const t=h*60+[0,15,30,45][h%4],ctx=h===0?'C’est le début de la nuit, juste après minuit.':h===12?'C’est l’heure du déjeuner, à midi ou juste après.':h<12?'C’est le matin.':h<18?'C’est l’après-midi.':'C’est le soir.';pool.push(read(t,true,ctx),set(t,true))}
break;
case'durees':
for(let h=1;h<=12;h++)for(const [m,d] of [[0,30],[15,45],[30,15],[45,15],[0,60],[15,30]]){const t=h*60+m;pool.push({kind:'number',t,prompt:'Une activité commence à '+C().format(t)+'. Elle se termine à '+C().format(t+d)+'. Combien de minutes dure-t-elle ?',expected:d,unit:'min',help:'Compte les minutes entre le début et la fin. Un tour entier de la grande aiguille vaut 60 minutes.'})}
break;
default:throw new Error('Atelier inconnu');}
return shuffle(pool,seed).slice(0,10).map((q,i)=>{if(q.kind==='choice'){const choice=q.options[q.expected],options=shuffle(q.options,seed+i*7919);q={...q,options,expected:options.indexOf(choice)}}return {...q,id:id+'-'+i,topic:id}});
}
function questions(topic,seed){if(topic!=='bilan')return genGroup(topic,seed);let groups=['aiguilles','entieres','demie','quarts','journee','durees'];return shuffle(groups.flatMap((id,i)=>genGroup(id,(seed+i*719)>>>0).slice(0,i<4?2:1)),seed).map((q,i)=>({...q,id:'bilan-'+i}))}
const fresh=(topic,seed)=>({version:1,topic,questions:questions(topic,seed),i:0,draft:null,results:[],done:false,seed,started:Date.now()});
function answer(q,draft){if(q.kind==='read'){if(!draft||!/^\d{1,2}$/.test(draft.h??'')||!/^\d{1,2}$/.test(draft.m??''))return null;const h=+draft.h,m=+draft.m;if(m>59||h>(q.full?23:12)||h<(q.full?0:1))return null;return q.full?h*60+m:(h%12)*60+m}
if(q.kind==='set')return Number.isInteger(draft)?(q.full?C().norm(draft):C().norm(draft)%720):null;
if(q.kind==='number')return /^\d{1,3}$/.test(draft??'')?Number(draft):null;
return Number.isInteger(draft)&&draft>=0&&draft<q.options.length?draft:null}
function solution(q){if(q.kind==='read'||q.kind==='set')return C().format(q.expected,q.full);if(q.kind==='number')return q.expected+' '+q.unit;return q.options[q.expected]}
function evaluate(q,draft){let value=answer(q,draft);return value===null?null:{id:q.id,topic:q.topic,correct:value===q.expected,value,expected:q.expected}}
function valid(a){return !!a&&a.version===1&&Object.hasOwn(label,a.topic)&&Array.isArray(a.questions)&&a.questions.length===10&&Number.isInteger(a.i)&&a.i>=0&&a.i<10&&Array.isArray(a.results)&&a.results.length<=10&&a.results.length>=a.i&&a.results.length<=a.i+1&&a.questions.every(q=>q&&['read','set','number','choice'].includes(q.kind))&&(!a.done||a.results.length===10)}
function state(save){const x=save[KEY];return x?.version===1&&Array.isArray(x.history)?x:{version:1,active:null,history:[]}}
function put(save,next){const existed=Object.hasOwn(save,KEY),old=save[KEY];try{save[KEY]=next;const raw=JSON.stringify(save);localStorage.setItem('mgram',raw);if(localStorage.getItem('mgram')!==raw)throw Error('Sauvegarde non confirmée');return true}catch(e){if(existed)save[KEY]=old;else delete save[KEY];return false}}
root.MRHEUREV2_EX={KEY,label,questions,fresh,answer,solution,evaluate,valid,state,put};
})(typeof window==='undefined'?globalThis:window);
