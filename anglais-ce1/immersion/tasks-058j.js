/* Pedagogical tasks are derived from original supports, each skill has its own objective.
   Correct indices are stable in data; the player changes the order without changing the key. */
(function(root){'use strict';
const D=root.MRANG058J_DATA||(typeof require==='function'?require('./data-058j.js'):null);
const other=(a,v,key,n=2)=>a.filter(x=>x.id!==v.id&&x[key]!==v[key]).map(x=>x[key]).filter((x,i,l)=>l.indexOf(x)===i).slice(0,n);
const originalWord=(v,lib)=>lib.filter(x=>x.id!==v.id&&!v.lines.join(' ').toLowerCase().includes(x.word.toLowerCase())).map(x=>x.word).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2);
const storyText=v=>[v.scenes[0],v.scenes[1]+' '+v.person+' feels '+v.feeling+'.',v.scenes[2]];
function taskFor(c,v){
 const A=c.track==='A',k=c.kind,lib=D.libraries[c.world];
 const base={id:c.id+':'+v.id,art:v.art,title:v.title,source:v.id,kind:k,track:c.track,lines:v.lines||v.scenes||[],hint:'Réécoute par petits morceaux. Cherche un mot connu avant de répondre.'};
 const choice=(prompt,opts,explain,lines=base.lines)=>({...base,type:'choice',prompt,options:opts,answer:0,explain,lines});
 const observed=(prompt,criteria,model='',lines=base.lines,extra={})=>({...base,type:'observe',prompt,criteria,model,lines,...extra});
 const creativity=['c-rhyme','c-story','c-project'].includes(k);
 if(c.world===0){
  const words=[v.word,...originalWord(v,lib)],rh=[v.rhyme[1],...v.decoys];
  if(k==='r-listen')return A?observed('Listen. Tell us what happens in the rhyme, in your own words.','Explique une idée réellement entendue, sans imposer une formulation.','Look at the words you heard.',v.lines):choice('What is the rhyme about?',[v.topic,...other(lib,v,'topic')],'Listen for the main idea: '+v.topic+'.');
  if(k==='r-word')return A?choice('Which pair of words is in the rhyme?',[v.rhyme.join(' / '),v.rhyme[0]+' / '+v.decoys[0],v.decoys.join(' / ')],'Both words occur in the rhyme: '+v.rhyme.join(' and ')+'.'):choice('Which word did you hear?',words,'The rhyme contains the word '+v.word+'.');
  if(k==='r-repeat')return observed(A?'Repeat both lines, then change one word to make a new line.':'Listen and repeat one line.',A?'Deux lignes intelligibles et une modification cohérente.':'Une courte ligne répétée à son rythme.',A?v.lines.join(' '):v.lines[0],v.lines);
  if(k==='r-memory')return observed(A?'Listen, hide the words, and say both lines from memory.':'Listen, hide the words, and remember the first line.',A?'Restitution des deux idées principales, aide si nécessaire.':'Restitution d’une ligne ou de son sens.',v.lines[0],v.lines,{hideModel:true});
  if(k==='r-rhyme')return A?choice('Which two words rhyme?',[v.rhyme.join(' / '),v.rhyme[0]+' / '+v.decoys[0],v.rhyme[1]+' / '+v.decoys[1]],'Listen to the ending sounds: '+v.rhyme.join(' and ')+'.'):choice('Which word rhymes with “'+v.rhyme[0]+'”?',rh,'The ending sounds match: '+v.rhyme.join(' / ')+'.');
  if(k==='r-beat')return {...base,type:'beat',prompt:A?'Listen to the two patterns. Build the whole rhythm.':'Listen and build the rhythm.',pattern:A?[...v.beats,...v.beats.slice().reverse()]:v.beats,explain:'A beat is a sound; a pause is silence. Listen again, then build it at your own pace.',hint:'Écoute le battement et repère les silences. Aucun chronomètre ni notation de vitesse.'};
  if(k==='r-tone')return observed(A?'Say the rhyme with an expressive voice, then as a quiet question.':'Repeat a line with a gentle rise or fall in your voice.','L’enfant essaie une intonation adaptée, sans jugement de l’accent ni des hésitations.',v.lines[0],v.lines);
  if(k==='r-act')return observed(A?'Listen and choose a second gesture that fits the rhyme. Show both gestures.':'Listen to the instruction and act it out.','Le geste correspond à la consigne; tout geste équivalent est accepté.',v.gesture,[v.gesture,...v.lines]);
 }
 if(c.world===1){
  if(k==='m-listen')return A?observed('Listen to the chant. Name two things you heard.','Deux éléments réellement entendus, même exprimés simplement.','',v.lines,{music:true,notes:v.notes}):choice('Which line did you hear first?',[v.lines[0],...other(lib,v,'title').map(t=>lib.find(x=>x.title===t).lines[0])],'The first line was: '+v.lines[0]+'.');
  if(k==='m-topic')return A?observed('What is the theme? Give one example from the words.','Le thème est pertinent et l’exemple provient du texte.',v.topic,v.lines,{music:true,notes:v.notes}):choice('What is this song about?',v.options,'The theme is '+v.topic+'.');
  if(k==='m-meaning')return A?observed('Explain the message of the song in a short English phrase.','Une idée compréhensible liée au texte, sans exiger une phrase exacte.','',v.lines,{music:true,notes:v.notes}):choice('What can you do to act out these words?',[v.gesture,...other(lib,v,'gesture')],'This action fits the words: '+v.gesture);
  if(k==='m-word'){const l=v.lines.find(x=>x.toLowerCase().includes(v.word.toLowerCase()));return choice((A?'Listen closely. Complete the line: ':'Complete the line: ')+l.replace(new RegExp(v.word,'i'),'___'),[v.word,...originalWord(v,lib)],'The missing word is '+v.word+'.');}
  if(k==='m-sing'||k==='m-solo')return observed(k==='m-solo'?'Try the words from memory with the instrumental music.':A?'Sing or chant both verses; invent a gesture for the music.':'Listen to the words, then sing or chant with the instrumental music.','Participation libre, rythme ou mots compréhensibles; pas de note de justesse, de vitesse ou de voix.',k==='m-solo'?'':v.lines.join(' '),v.lines,{music:true,notes:v.notes,hideModel:k==='m-solo'});
 }
 if(c.world===2){
  const lines=storyText(v),scene2=v.scenes[1];
  if(k==='s-listen')return A?choice(v.infer,v.inference,'The story gives this clue: '+v.inference[0],lines):choice('Which title fits the story?',[v.title,...other(lib,v,'title')],'The story is about '+v.title+'.',lines);
  if(k==='s-person')return A?observed('Who is the main character? Describe one thing they do.','Personnage identifié et une action exacte.','It is '+v.person+'.',lines):choice('Who is the main character?',[v.person,...other(lib,v,'person')],'The main character is '+v.person+'.',lines);
  if(k==='s-place')return A?observed('Where does the story happen? Give a word or detail that proves it.','Lieu exact et un indice cohérent issu de l’histoire.',v.place,lines):choice('Where does the story begin?',[v.place,...other(lib,v,'place')],'The story begins in or at the '+v.place+'.',lines);
  if(k==='s-feeling')return A?observed('How does the character feel? Explain why.','Émotion plausible et cause liée à un événement; formulations alternatives acceptées.',v.feeling,lines):choice('How does '+v.person+' feel in the middle of the story?',[v.feeling,...other(lib,v,'feeling')],v.person+' feels '+v.feeling+'.',lines);
  if(k==='s-action')return A?observed('Describe one action and why it helps.','Action exacte et lien simple avec son résultat.','',lines):choice('What happens in the middle of the story?',[scene2,v.scenes[0],v.scenes[2]],'The middle event is: '+scene2,lines);
  if(k==='s-problem')return A?observed('Explain the problem and its consequence.','Le problème et une conséquence cohérente sont exprimés.',v.problem,lines):choice('What is the problem?',[v.problem,...other(lib,v,'problem')],v.problem,lines);
  if(k==='s-solution')return A?observed('Explain the solution and why it works.','La solution correspond à l’histoire et une explication cohérente est donnée.',v.solution,lines):choice('How is the problem solved?',[v.solution,...other(lib,v,'solution')],v.solution,lines);
  if(k==='s-order')return {...base,type:'order',lines,prompt:A?'Listen, then put the four events in order.':'Listen, then put the three events in order.',events:A?[v.scenes[0],scene2,v.person+' feels '+v.feeling+'.',v.scenes[2]]:v.scenes,explain:'First the story begins, then there is a problem, finally the solution.'};
  if(k==='s-anticipate')return A?observed('Stop before the ending. Invent a possible solution and explain it.','Fin plausible et justification cohérente; plusieurs solutions possibles.','',lines.slice(0,2)):choice('What might happen next in this story?',[v.scenes[2],...other(lib,v,'solution')],'In this version: '+v.scenes[2],lines.slice(0,2));
  if(k==='s-retell')return observed(A?'Retell the story using first, then and finally.':'Retell the story with three short ideas.','Restitution cohérente du début, du problème et de la fin.',A?'First… Then… Finally…':v.scenes.join(' '),lines);
  if(k==='s-picture')return observed(A?'Look at the picture, then tell the story with one new detail.':'Use the picture and tell one or two things about the story.','Récit pertinent avec l’image; les détails inventés cohérents sont acceptés.',v.scenes[0],lines);
  if(k==='s-free')return observed(A?'Tell the whole story without a written model. Add a feeling.':'Tell the story in a few words without reading.','Idées principales et cohérence; aucun jugement de fluidité ou de prononciation.','',lines,{hideModel:true});
 }
 if(c.world===3)return {...base,type:'branch',prompt:A?'Listen, choose a route and complete its two actions. Explain your choice.':'Listen, choose the object, then take a route.',instruction:v.instruction,choices:v.choices,routes:v.routes,lines:[v.instruction],hint:'Écoute la consigne, puis sélectionne l’objet. Tu choisis ensuite librement ton itinéraire.'};
 if(c.world===4){
  const lines=[A?v.advanced:v.instruction],opts=A?v.answers:v.choices;
  if(k==='t-place')return A?observed('Where are you? Explain which words tell you the place.','Lieu et un indice de situation corrects.',v.title,lines):choice('Where are you?', [v.title,...other(lib,v,'title')], 'You are at the '+v.title.toLowerCase()+'.',lines);
  if(k==='t-vocab')return A?observed('Use the vocabulary in a new sentence about this place.','Au moins un mot du contexte, phrase pertinente.',opts[0],lines):choice('Choose the useful object or action.',opts,'The useful response is: '+opts[0],lines);
  if(k==='t-structure')return observed(A?'Make a new polite request or instruction with two pieces of information.':'Say a short request or instruction in English.','Structure et sens adaptés, formulation libre acceptée.',A?'':v.instruction,lines);
  return choice(k==='t-english'?'Listen, then choose the action.':k==='t-understand'?'What does the speaker ask you to do?':'Choose what you need.',opts,'The instruction asks for: '+opts[0]+'.',lines);
 }
 if(c.world===5)return {...base,type:'dialogue',prompt:k==='h-role'?(A?'Play the role without a model and change one detail.':'Play the customer or friend.'):k==='h-scene'?(A?'Keep the scene going for two turns without a model.':'Respond to both turns of the scene.'):(A?'Ask an unexpected question to continue the conversation.':'Listen and answer, then ask a question.'),role:v.role,first:v.first,follow:v.follow,model:v.model,reply:v.reply,criteria:v.criteria,lines:[v.first],hint:'Écoute le personnage et réponds librement. Tu peux demander de répéter.'};
 if(c.world===6)return choice(A?'Use all the clues. Where is the '+v.object+'?':'Where is the '+v.object+'?',v.choices,'The clues point to '+v.choices[0].toLowerCase()+'.',[A?v.advanced:v.clue]);
 if(creativity)return {...base,type:'creative',prompt:k==='c-rhyme'?(A?'Write or say four original lines with a repeated idea or rhyme.':'Write or say two short rhyming lines.'):k==='c-story'?(A?'Invent a short story with a problem and a solution.':'Invent a little story in two or three sentences.'):(A?'Create a short English mission with a question and a conclusion.':'Create a short English scene or mini-mission.'),idea:k==='c-rhyme'?'Choose words from this topic and find a rhyming word.':k==='c-story'?'Invent a new beginning, middle and ending based on this picture.':A?v.advanced:v.prompt,words:v.words,model:A?'':v.starter,criteria:k==='c-rhyme'?'Deux mots qui riment ou un rythme repérable, idée originale.':k==='c-story'?'Histoire cohérente avec au moins un événement.':'Projet compréhensible avec au moins une action en anglais.',lines:[A?v.advanced:v.prompt]};
 throw Error('Unsupported skill '+k);
}
root.MRANG058J_TASKS={taskFor};
if(typeof module!=='undefined')module.exports=root.MRANG058J_TASKS;
})(typeof window==='undefined'?globalThis:window);
