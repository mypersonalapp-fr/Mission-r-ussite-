/* Independent advanced cumulative assessments: contexts require choosing, reasoning and sequencing. */
(function(root){'use strict';
const names=['Alex','Mia','Leo','Noor','Eva','Sam'],colours=['red','blue','green','yellow','purple','orange'],objects=['pencil','book','ruler','ball','bag','pen'],hobbies=['drawing','swimming','football','reading','dancing','cycling'],days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],foods=['apple','banana','sandwich','pear','carrot','yoghurt'],places=['library','museum','park','station','bakery','school'],weather=['rainy','windy','sunny','cold','cloudy','hot'],animals=['cat','dog','rabbit','bird','horse','duck'];
const pick=(a,i)=>a[(i+a.length)%a.length],cap=s=>s[0].toUpperCase()+s.slice(1);
function q(p,k,audio,prompt,answer,wrong,explain){const opts=[answer,...wrong],n=(k*7+Math.floor(k/6))%3;return {id:'ADV-P'+p+'-Q'+k,sourcePeriod:p,domain:'D',type:'choice',audio,prompt,answer,options:opts.slice(n).concat(opts.slice(0,n)),explain}}
function make(p,k){let i=k%6,t=Math.floor(k/6),n=names[i],m=pick(names,i+1),c=colours[i],d=pick(colours,i+1),o=objects[i],h=hobbies[i],h2=pick(hobbies,i+2),day=days[i],other=pick(days,i+1),f=foods[i],f2=pick(foods,i+2),place=places[i],place2=pick(places,i+1),w=weather[i],a=animals[i];
 let scenarios=[
 [
 [
 [n+' says hello to '+m+'. '+m+' asks: What is your name?','Quelle réponse complète convient ?', 'My name is '+n+'.',['I am fine, thank you.','Good night.'],'Il faut répondre au prénom demandé.'],
 ['A teacher says: Good morning! Nice to meet you.','Quelle réponse convient ?', 'Nice to meet you, too.',['It is blue.','I have three pencils.'],'Réponds à la formule de présentation.'],
 ['A friend says: Goodbye, see you tomorrow!','Quelle réponse convient ?', 'See you tomorrow!',['Good morning.','I am eight.'],'La conversation se termine.'],
 ['A visitor says: Hello. How are you? The child feels happy.','Quelle réponse donne la bonne information ?', 'I am happy, thank you.',['I am tired.','My pencil is green.'],'Réponds à la question sur l’état de la personne.'],
 ['A friend asks: How old are you? The child is seven.','Quelle réponse est correcte ?', 'I am seven years old.',['My name is Seven.','I am sad.'],'La question porte sur l’âge.'],
 ['A friend gives you a pencil and says: Here you are.','Quelle réponse est polie ?', 'Thank you.',['Good night.','I have a dog.'],'Remercie la personne qui t’aide.']
 ][i],
 ['There are '+(i+2)+' '+c+' pencils and '+(i+3)+' '+d+' pencils. Take the '+d+' ones.','Combien de crayons faut-il prendre ?',String(i+3),[String(i+2),String(i+5)],'La deuxième couleur est demandée.'],
 ['First take your '+o+'. Then '+['sit down','stand up','open your book','close the door','draw a circle','raise your hand'][i]+'.','Quelle action faut-il faire après avoir pris l’objet ?', cap(['sit down','stand up','open your book','close the door','draw a circle','raise your hand'][i])+'.',['Go outside.','Put the '+o+' away.'],'Then indique ce qui suit.'],
 [n+' is '+(i+6)+' years old. '+m+' is '+(i+7)+'. A club is for children aged '+(i+7)+'.','Qui peut rejoindre ce club ?',m,[n,'Both children'],'Compare chaque âge avec la condition.'],
 ['A teacher says: Good morning, class. '+n+' wants to answer politely.','Que peut-il dire ?', 'Good morning, teacher.',['Good night, teacher.','My bag is blue.'],'Le contexte est une salutation du matin.']
 ],
 [
 [
 ['A child is tired and needs to rest.','Quelle réponse est adaptée ?', 'You can rest.',['Let’s run now.','Open the window quickly.'],'L’émotion et le besoin guident la réponse.'],
 ['A child is thirsty and has no drink.','Quelle réponse est adaptée ?', 'Have some water.',['Wear a hat.','Read a book.'],'La soif appelle une boisson.'],
 ['A child is sad because a toy is broken.','Quelle réponse est adaptée ?', 'Can I help you?',['Go away.','Run quickly.'],'Propose de l’aide.'],
 ['A child is cold and has no coat.','Quelle réponse est adaptée ?', 'You can wear my coat.',['Eat an ice cream.','Open your book.'],'Le besoin est de se réchauffer.'],
 ['A child is hungry after school.','Quelle réponse est adaptée ?', 'Would you like a snack?',['Do you need a pencil?','Turn right.'],'Le besoin est de manger.'],
 ['A child is happy because they won a game.','Quelle réponse est adaptée ?', 'Well done!',['I am sorry you lost.','Close your bag.'],'Félicite le personnage.']
 ][i],
 ['Take the '+c+' '+o+'. Leave the '+d+' one on the desk.','Quel objet faut-il laisser ?',d+' '+o,[c+' '+o,'Both objects'],'Leave signifie laisser, pas prendre.'],
 [n+' likes '+h+'. '+m+' likes '+h2+'. They want to choose something '+n+' enjoys.','Quelle activité choisissent-ils ?', h,[h2,'sleeping'],'Identifie la préférence de la personne concernée.'],
 ['My '+o+' is on the chair, not in the bag. My coat is in the bag.','Quel objet est dans le sac ?', 'The coat.',['The '+o+'.','Both objects.'],'Distingue les deux positions.'],
 [n+' cannot find a pencil. The teacher has one.','Que peut-il demander ?', 'Can I have a pencil, please?',['Can I have a sandwich?','Where is the zoo?'],'La question doit correspondre au besoin.']
 ],
 [
 ['At the café, '+n+' wants a '+f+' and water. There is also '+f2+'.','Quelle commande respecte ses goûts ?',f+' and water',[f2+' and water',f+' and milk'],'Il faut retenir l’aliment et la boisson.'],
 ['This '+a+' can jump. It cannot fly.','Quelle affirmation est cohérente ?', 'It can jump, but it cannot fly.',['It can fly.','It cannot move.'],'But relie une capacité et une incapacité.'],
 ['The '+c+' '+o+' is in the bedroom. The '+d+' '+o+' is in the kitchen.','Quel objet faut-il chercher dans la cuisine ?',d+' '+o,[c+' '+o,'Both objects'],'Croise la couleur et la pièce.'],
 ['A shirt costs £'+(i+4)+'. A hat costs £'+(i+7)+'. '+n+' has £'+(i+5)+'.','Quel achat est possible ?', 'The shirt.',['The hat.','Both.'],'Compare les deux prix au budget.'],
 [n+' likes '+f+', but does not like '+f2+'. A friend offers both.','Quelle réponse respecte ses préférences ?', 'I would like '+f+', please.',['I would like '+f2+', please.','I don’t like '+f+'.'],'Repère la négation.']
 ],
 [
 ['Today it is '+w+'. '+n+' is going outside.','Que peut-il prévoir ?', ['An umbrella.','A windproof jacket.','A sun hat.','A warm coat.','A light jacket.','A bottle of water.'][i],['A television.','A bed.'],'Choisis un objet adapté à la météo annoncée.'],
 ['From the '+place+', go straight, then turn left at the '+place2+'.','Quelle est la dernière action ?', 'Turn left at the '+place2+'.',['Turn right at the '+place2+'.','Go back to the '+place+'.'],'Retrouve l’ordre des directions.'],
 [n+' has '+h+' on '+day+' and '+h2+' on '+other+'. A friend invites them on '+day+'.','Quel jour risque d’être déjà occupé ?',day,[other,pick(days,i+2)],'L’activité prévue et l’invitation se chevauchent.'],
 ['You are at the '+place+'. You need to find the '+place2+'.','Quelle demande est adaptée ?', 'Where is the '+place2+'?',['How old is the teacher?','What colour is your bag?'],'La demande porte sur le lieu recherché.'],
 ['First take the '+o+', then draw '+(i+2)+' circles in '+c+'.','Quelle consigne faut-il exécuter en dernier ?', 'Draw '+(i+2)+' '+c+' circles.',['Draw one '+d+' circle.','Put the '+o+' away.'],'Retrouve quantité, couleur et action.']
 ],
 [
 [n+' lost a map at the '+place+'. '+m+' found it and gave it back.','Pourquoi '+n+' peut-il poursuivre son voyage ?', 'A friend returned the map.',['The map is still lost.','They bought a bike.'],'Le problème a été résolu.'],
 [n+' likes '+h+' because it is fun. '+m+' prefers '+h2+'.','Quelle phrase exprime la préférence et sa raison ?', 'I like '+h+' because it is fun.',['I like '+h2+'.','I do not like '+h+'.'],'Because introduit une raison.'],
 ['The museum opens on '+day+' but is closed on '+other+'. The children can only visit on '+other+'.','Que faut-il décider ?', 'Choose another day.',['Visit on '+other+'.','The museum is always open.'],'Compare les horaires à la disponibilité.'],
 [
 ['A friend speaks English and French. Another speaks English and Spanish. They want to play together.','Quelle langue peuvent-ils utiliser ensemble ?', 'English.',['Only French.','Only Spanish.'],'Ils parlent tous les deux anglais.'],
 ['A child does not understand an English instruction. Their friend can explain it.','Quelle demande peut-il faire ?', 'Can you help me, please?',['Go away.','I am seven.'],'Demander de l’aide permet de communiquer.'],
 ['Two friends say lift and elevator for the same object.','Quelle conclusion est juste ?', 'Both words can be correct.',['Only one accent is good.','The objects are always different.'],'Les variantes peuvent désigner le même objet.'],
 ['A child visits a school in another country. The timetable is different.','Quelle attitude est respectueuse ?', 'Ask and learn about the timetable.',['Laugh at the timetable.','Say every school must be the same.'],'Les habitudes peuvent varier.'],
 ['A visitor speaks slowly because they are learning English.','Comment peut-on l’aider ?', 'Listen patiently and offer help.',['Interrupt every word.','Refuse to speak.'],'La patience soutient la communication.'],
 ['A friend says a word you do not know. You want to understand.','Quelle expression est utile ?', 'What does that mean?',['See you tomorrow.','I am hungry.'],'On peut demander le sens d’un mot.']
 ][i],
 ['First '+n+' went to the '+place+'. Then they visited the '+place2+'. Finally they went home.','Quel récit respecte la chronologie ?',cap(place)+' → '+place2+' → home',[cap(place2)+' → '+place+' → home','Home → '+place2+' → '+place],'First, then et finally donnent l’ordre.']
 ]
 ];
 let x=scenarios[p-1][t];
 // Vary the meaningful listening context in each item, not the distractor order alone.
 return q(p,k,...x)
}
const counts=[10,7,6,6,4];
function bank(period,b){let n=counts[period-1],qs=[];for(let i=0;i<10;i++){let p=period,k=((b*n+i)*11)%30;if(i>=n){let t=b*(10-n)+i-n;p=1+t%(period-1);k=(Math.floor(t/(period-1))*11+period*3)%30}let z=make(p,k);qs.push({...z,id:'ADV-P'+period+'-B'+b+'-'+i})}return qs}
function remedy(period,b){let out=[];for(let i=0;i<3;i++){let day=days[(period+b+i)%6],other=pick(days,period+b+i+1),name=names[(period+i)%6],x=period<3?[name+' is free on '+day+' and has school on '+other+'.','Quel jour le personnage est-il libre ?',day,[other,'Every day'],'Free signifie disponible.']:period<5?[name+' needs a '+objects[i]+'. It is '+colours[(b+i)%6]+'. The shop has one in that colour.','Quel objet doit-il choisir ?',colours[(b+i)%6]+' '+objects[i],[pick(colours,b+i+1)+' '+objects[i],colours[(b+i)%6]+' '+pick(objects,i+1)],'Combine la couleur et l’objet.']:[name+' found a ticket at the '+places[i]+'. Their friend was looking for it.','Quelle action aide leur ami ?', 'Give the ticket to the friend.',['Throw it away.','Hide it.'],'Le contexte indique que l’ami cherchait le billet.'];out.push(q(period,100+b*3+i,...x))}return out}
root.MRANG058M_ADV={bank,remedy};if(typeof module!=='undefined')module.exports=root.MRANG058M_ADV;
})(typeof window==='undefined'?globalThis:window);
