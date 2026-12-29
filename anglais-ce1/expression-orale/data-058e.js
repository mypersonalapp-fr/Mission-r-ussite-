/* MR-ANG-058E — productions originales, modèles facultatifs et tâches ouvertes. */
(function(root){'use strict';
const worlds=['All about me','My family','My feelings','Things I like','My daily life','Describe the world','Tell a story','My little speech'];
const ateliers=['Listen and repeat','Look and say','Finish the sentence','Make a sentence','Describe it','Guess and describe','Answer aloud','Ask a question','Speak about yourself','Tell me what you see','Tell a story','Give instructions','Record yourself','Listen to yourself','Speaking challenge'];
const raw=[
['Oser prendre la parole en anglais',0,14,'Dis un mot anglais de ton choix, même si tu hésites.','Hello'],
['Répéter un mot entendu',0,0,'Écoute puis répète le mot.','apple'],
['Répéter une expression',0,0,'Écoute puis répète l’expression.','Thank you'],
['Répéter une phrase complète',0,0,'Écoute puis répète la phrase entière.','I like apples'],
['Saluer une personne',0,6,'Salue le personnage que tu rencontres.','Good morning'],
['Prendre congé',0,6,'Prends congé du personnage.','See you tomorrow'],
['Se présenter',0,8,'Présente-toi avec une phrase naturelle.','My name is Sam'],
['Donner son prénom et son âge',0,8,'Donne ton prénom et ton âge (tu peux inventer).','My name is Sam. I am seven'],
['Présenter sa famille',1,8,'Présente un membre de ta famille réelle ou imaginaire.','This is my sister'],
['Présenter une autre personne',1,4,'Présente une personne fictive.','This is my friend'],
['Exprimer ses émotions',2,6,'Dis comment tu te sens.','I am happy'],
['Exprimer ses besoins',2,2,'Dis de quoi tu as besoin.','I need some water'],
['Exprimer ses goûts',3,8,'Dis ce que tu aimes.','I like apples'],
['Exprimer ce que l’on n’aime pas',3,8,'Dis ce que tu n’aimes pas.','I do not like carrots'],
['Exprimer une préférence',3,6,'Choisis un des deux objets et exprime ta préférence.','I prefer the apple'],
['Demander quelque chose poliment',3,7,'Formule une demande polie.','I would like some water, please'],
['Demander de l’aide',2,7,'Demande de l’aide dans cette situation.','Can you help me, please?'],
['Exprimer une capacité',0,3,'Dis ce que tu sais faire.','I can swim'],
['Exprimer une incapacité',0,3,'Dis ce que tu ne sais pas encore faire.','I cannot skate'],
['Nommer un objet',5,1,'Nomme l’objet que tu observes.','This is a ball'],
['Décrire un objet',5,4,'Décris un objet de ton choix.','It is blue and small'],
['Décrire une personne',5,4,'Décris un personnage fictif sans jugement.','She has brown hair'],
['Décrire un animal',5,5,'Décris cet animal pour le faire deviner.','It has four legs'],
['Décrire un lieu',5,4,'Décris le lieu et ce que tu peux y voir.','There is a tree'],
['Décrire une illustration',5,9,'Dis ce que tu vois dans la scène.','I see a book'],
['Indiquer une position',5,3,'Place un objet par rapport à un autre et explique sa position.','The ball is under the chair'],
['Donner une direction',5,11,'Donne une direction à ton partenaire.','Turn left'],
['Parler de la météo',4,6,'Décris la météo.','It is sunny'],
['Parler de ses activités quotidiennes',4,8,'Parle d’une activité habituelle.','I wake up in the morning'],
['Parler de ses loisirs',3,8,'Parle de tes loisirs.','I like drawing'],
['Raconter une journée',4,10,'Raconte une journée réelle ou inventée dans l’ordre.','First I get up. Then I have breakfast'],
['Raconter une courte histoire',6,10,'Invente une courte histoire à partir des images.','A cat finds a ball. Then it plays'],
['Décrire plusieurs événements successifs',6,10,'Dis plusieurs événements dans l’ordre.','First we read. Then we play'],
['Reformuler une phrase',6,3,'Redis l’idée autrement, sans réciter exactement le modèle.','I like playing outside'],
['Compléter oralement une phrase',6,2,'Complète le début de phrase avec ton idée.','I can…'],
['Construire une phrase spontanément',7,3,'Invente une phrase anglaise sur ce sujet.','I see a green tree'],
['Répondre sans modèle écrit',7,6,'Écoute la question et réponds avec tes propres mots.','What do you like?'],
['Poser une question simple',7,7,'Pose une question à ton partenaire.','What is your favourite colour?'],
['Donner une consigne',7,11,'Donne une consigne simple à ton partenaire.','Open your book'],
['Justifier une réponse simple',7,14,'Explique ton choix avec because.','I like it because it is fun'],
['Réaliser une courte présentation orale',7,8,'Présente un sujet en quelques phrases.','Hello. I like animals. Thank you'],
['Parler sans support visuel',7,14,'Écoute le sujet puis parle sans image ni texte modèle.','Tell me about your day'],
['S’écouter et s’autocorriger',7,13,'Répète une phrase, écoute-toi si tu le souhaites, puis améliore-la.','I can jump and run']];
const pool=[
['apple','🍎','pomme'],['book','📕','livre','scH_book.jpg'],['ball','⚽','ballon','toY_ball.jpg'],['carrot','🥕','carotte','foD_carrot.jpg'],['cake','🍰','gâteau','foD_cake.jpg'],['bread','🍞','pain','foD_bread.jpg'],['pencil','✏️','crayon'],['kite','🪁','cerf-volant'],['bus','🚌','bus','trA_bus.jpg'],['train','🚆','train','trA_train.jpg'],['bicycle','🚲','vélo','trA_bicycle.jpg'],['plane','✈️','avion','trA_airplane.jpg'],['umbrella','☂️','parapluie'],['chair','🪑','chaise'],['garden','🌷','jardin','hoU_garden.jpg'],['kitchen','🍳','cuisine','hoU_kitchen.jpg'],['sofa','🛋️','canapé','hoU_sofa.jpg'],['camera','📷','appareil photo','tvL_camera.jpg'],['map','🗺️','carte','tvL_map.jpg'],['dog','🐶','chien'],['cat','🐱','chat'],['rabbit','🐰','lapin'],['flower','🌸','fleur'],['hat','🎩','chapeau'],['shoe','👟','chaussure'],['bottle','🍼','biberon'],['gift','🎁','cadeau'],['clock','🕰️','horloge'],['window','🪟','fenêtre'],['lamp','💡','lampe']].map(([en,icon,label,asset])=>({en,icon,label,...(asset?{image:'img/en/'+asset}:{})}));
const scenes=['à l’école','à la maison','dans un parc','au marché','au zoo','à la bibliothèque','au terrain de sport','dans le jardin','au petit-déjeuner','avant de dormir','au musée','à la gare','à une fête','au café','dans la chambre','à la plage','dans la cour','au magasin','dans le bus','chez un ami','dans la salle de classe','à la cantine','au camping','en voyage','dans le salon','au cinéma','à la ferme','dans la rue','au club sportif','en vacances'];
const names=['Sam','Maya','Leo','Ava','Noah','Ella','Max','Ruby','Jack','Lina','Ben','Zoe','Ali','Lucy','Alex','Amir','Nina','Tom','Eve','Omar','Ivy','Rosa','Hugo','Grace','Finn','Lily','Jade','Ravi','Sofia','Owen'];
const feelings=['happy','sad','angry','scared','tired','excited','worried','calm','surprised','shy'], acts=['swim','run','jump','sing','dance','draw','read','write','cook','ride a bike','play football','clap','walk','skate','play tennis'], family=['mum','dad','sister','brother','grandmother','grandfather','aunt','uncle','cousin','baby'], animals=['cat','dog','rabbit','lion','elephant','giraffe','penguin','horse','monkey','turtle'], animalIcons=['🐱','🐶','🐰','🦁','🐘','🦒','🐧','🐴','🐒','🐢'], colours=['red','blue','green','yellow','pink','brown','purple','white','black','orange'], weathers=['sunny','rainy','cloudy','windy','snowy','foggy','hot','cold'], places=['school','park','library','market','zoo','beach','house','garden','station','museum'], routine=['wake up','get dressed','have breakfast','go to school','have lunch','read a book','play outside','water the plants','feed the cat','go to bed'], greetings=['Hello','Hi','Good morning','Good afternoon','Good evening'], farewells=['Goodbye','See you later','See you tomorrow','Take care','Have a nice day'], polite=['Please','Thank you','Excuse me','Sorry','Can you help me?','Could you repeat that?','No, thank you','Yes, please','May I come in?','After you'], needs=['some water','a pencil','a book','a rest','some help','a chair','an umbrella','a bag','a map','some food'], directions=['Turn left','Turn right','Go straight ahead','Stop here','Go past the tree','Walk to the door'], commands=['Open your book','Close your book','Sit down','Stand up','Clap your hands','Raise your hand','Point to the window','Turn around','Listen carefully','Put your pencil down'];
const at=(a,i)=>a[i%a.length], art=w=>['bread'].includes(w)?w:(/^[aeiou]/.test(w)?'an ':'a ')+w, pad=n=>String(n).padStart(2,'0');
function make(i,k,t){let j=k+(t==='A'?20:0),o=at(pool,j),o2=at(pool,j+8),a=at(acts,j),b=at(acts,j+5),name=at(names,j),scene=at(scenes,j),colour=at(colours,j),animal=at(animals,j),before=raw[i-1][3],model=raw[i-1][4],prompt=before+' Situation : '+scene+'.',visual=[o],spokenPrompt='',focus='vocabulaire';
switch(i){
case 1:prompt='Tu rencontres '+name+' '+scene+'. Dis un mot anglais, puis ce que tu veux.';model=at(greetings,j);focus='encouragement';break;
case 2:model=o.en;prompt='Répète le mot après l’écoute.';focus='phonétique';break;
case 3:model=at([...polite,'Good morning','Good afternoon','Good evening','Good night','See you tomorrow','Have a nice day','No problem','Well done','Come here','Please wait','I am thirsty','I am hungry','Nice to meet you','Take care','Let us play'],j);prompt='Répète cette expression '+scene+'.';focus='phonétique';break;
case 4:model='I can '+a+' '+at(['after school','on Monday','at the weekend','with my friend'],Math.floor(j/acts.length))+'.';prompt='Répète la phrase entière.';focus='ordre';break;
case 5:model=at(greetings,j)+' '+name;prompt='Tu rencontres '+name+' '+scene+'. Salue-le ou salue-la.';focus='structures';break;
case 6:model=at(farewells,j)+' '+name;prompt='Tu quittes '+name+' '+scene+'. Prends congé.';focus='structures';break;
case 7:model='My name is '+name;prompt='Un nouveau camarade te demande de te présenter '+scene+'.';focus='structures';break;
case 8:model='My name is '+name+'. I am '+(6+j%4)+' years old';prompt='Présente le personnage '+name+' ou toi-même, sans information réelle obligatoire.';focus='structures';break;
case 9:model='This is my '+at(family,j);prompt='Présente un membre de ta famille fictive dans la situation '+scene+'.';focus='structures';break;
case 10:model='This is '+name+'. This is my friend';prompt='Présente '+name+' à un camarade '+scene+'.';focus='structures';break;
case 11:model='I feel '+at(feelings,j);prompt='Imagine que tu es '+name+' '+scene+'. Exprime ton émotion.';focus='structures';break;
case 12:model='I need '+at(needs,j);prompt='Tu as besoin de quelque chose '+scene+'. Dis ce dont tu as besoin.';focus='structures';break;
case 13:model='I like '+a+'ing';if(/ride|play/.test(a))model='I like '+(a.startsWith('ride')?'riding a bike':a.replace('play','playing'));if(a==='run')model='I like running';if(a==='swim')model='I like swimming';if(a==='dance')model='I like dancing';if(a==='write')model='I like writing';if(a==='skate')model='I like skating';if(a==='clap')model='I like clapping';prompt='Dis ce que tu aimes faire '+scene+'.';focus='structures';break;
case 14:model='I do not like the '+o.en;prompt='Dis ce que tu n’aimes pas dans cette situation, avec tes propres préférences.';focus='structures';break;
case 15:model='I prefer the '+o.en;prompt='Choisis entre '+o.label+' et '+o2.label+'. Dis ta préférence.';visual=[o,o2];focus='structures';break;
case 16:model='I would like '+at(needs,j)+', please';prompt='Demande poliment quelque chose '+scene+'.';focus='structures';break;
case 17:model=j%2?'Could you help me, please?':'Can you help me, please?';prompt='Tu ne sais pas comment faire quelque chose '+scene+'. Demande de l’aide.';focus='structures';break;
case 18:model='I can '+a;prompt='Dis une capacité : ce que tu peux faire '+scene+'.';focus='structures';break;
case 19:model='I cannot '+a+' yet';prompt='Dis une capacité que tu n’as pas encore.';focus='structures';break;
case 20:model='This is '+art(o.en);prompt='Nomme l’objet en anglais.';focus='vocabulaire';break;
case 21:model='This is the '+o.en+'. It is '+colour;prompt='Imagine la couleur et la taille de cet objet. Décris-le.';focus='illustration';break;
case 22:model=name+' is my friend. '+name+' has '+colour+' glasses';prompt='Imagine '+name+' '+scene+'. Décris deux détails physiques ou vestimentaires, sans jugement.';focus='illustration';break;
case 23:model='I see '+art(animal)+'. It can move';prompt='Décris cet animal pour quelqu’un qui ne voit pas l’image.';visual=[{en:animal,icon:at(animalIcons,j),label:animal}];focus='illustration';break;
case 24:model='There is a '+at(places,j)+' nearby';prompt='Décris un lieu '+scene+'. Dis ce que tu y vois.';focus='illustration';break;
case 25:model='I see '+art(o.en)+'. There is also '+art(o2.en);prompt='Observe ces éléments. Décris ce que tu vois.';visual=[o,o2];focus='illustration';break;
case 26:model='The '+o.en+' is '+at(['under','next to','behind','in front of','above'],j)+' the '+o2.en;prompt='Imagine les positions des deux éléments et indique où est le premier.';visual=[o,o2];focus='ordre';break;
case 27:model=at(directions,j);prompt='Imagine un trajet '+scene+'. Donne une direction à ton partenaire.';focus='ordre';break;
case 28:model='It is '+at(weathers,j)+' today';prompt='Imagine la météo '+scene+'. Décris-la.';focus='vocabulaire';break;
case 29:model='Every day I '+at(routine,j);prompt='Décris une activité quotidienne '+scene+'.';focus='structures';break;
case 30:model='I like to '+a+' in my free time';prompt='Parle d’un loisir fictif ou réel.';focus='structures';break;
case 31:model='First I '+at(routine,j)+'. Then I '+at(routine,j+1);prompt='Raconte la journée de '+name+' dans l’ordre.';focus='séquençage';break;
case 32:model='One day, '+name+' found '+art(o.en)+'. Then '+name+' took it home';prompt='Invente une histoire avec '+name+' et ces deux objets.';visual=[o,o2];focus='séquençage';break;
case 33:model='First I '+a+'. Then I '+b+'. Finally I go home';prompt='Imagine trois événements qui se suivent '+scene+' et raconte-les.';focus='séquençage';break;
case 34:model='I like to '+a;spokenPrompt='I enjoy '+(a==='run'?'running':a==='swim'?'swimming':a==='dance'?'dancing':a==='write'?'writing':a==='skate'?'skating':a==='clap'?'clapping':a==='ride a bike'?'riding a bike':a.startsWith('play ')?a.replace('play','playing'):a+'ing')+'.';prompt='Écoute la phrase puis exprime la même idée autrement.';focus='structures';break;
case 35:spokenPrompt=at(['I can','I like','I need','I see','This is','There is','I want'],j);model=at(['I can '+a,'I like the '+o.en,'I need '+at(needs,j),'I see '+art(o.en),'This is '+art(o.en),'There is '+art(o.en),'I want '+art(o.en)],j);prompt='Écoute le début, puis termine-le avec une idée à toi.';focus='structures';break;
case 36:model='There is '+art(o.en)+' near the '+at(places,j);prompt='Invente une phrase anglaise à propos de cette situation '+scene+'.';focus='autonomie';break;
case 37:{let qs=['What is your name?','What do you like?','How are you?','What can you do?','What do you see?','Where are you going?','What would you like?','How old are you?','What is your favourite colour?','Who is your friend?','What do you do after school?','What are you wearing?','What is the weather like?','Do you like apples?','Can you swim?','What do you need?','Where is your bag?','What day is it?','What do you eat for breakfast?','What is your favourite animal?','Where do you live?','What do you play?','Are you tired?','What do you do at the weekend?','What are you drawing?'],ans=['My name is '+name,'I like the '+o.en,'I am '+at(feelings,j),'I can '+a,'I see '+art(o.en),'I am going to the '+at(places,j),'I would like '+at(needs,j),'I am seven','I like blue','This is '+name,'I read a book','I am wearing a jumper','It is sunny','Yes, I do','Yes, I can','I need help','It is next to the chair','It is Monday','I have bread for breakfast','I like rabbits','I live near the school','I play football','No, I am not','I play outside','I am drawing a tree'];spokenPrompt=at(qs,j);model=at(ans,j);}prompt='Écoute la question et réponds sans modèle écrit.';visual=[];focus='autonomie';break;
case 38:model=at(['What is your name?','How are you?','Can you '+a+'?','Where is the '+o.en+'?','Do you like the '+o.en+'?'],j);prompt='Pose une question à '+name+' '+scene+'.';focus='structures';break;
case 39:model=at(commands,j);prompt='Donne une consigne à '+name+' '+scene+'.';focus='ordre';break;
case 40:model='I like the '+o.en+' because it is useful';prompt='Choisis un objet et explique pourquoi tu le préfères.';visual=[o,o2];focus='structures';break;
case 41:model='Hello, my name is '+name+'. I like to '+a+'. Thank you';prompt='Fais une courte présentation à un partenaire '+scene+'.';focus='autonomie';break;
case 42:{let q=['Tell me about your favourite activity.','Tell me about your family.','What do you like to eat?','Tell me about your morning.','Tell me about a place you like.','Tell me about your favourite animal.','Describe your bedroom.','Tell me about your friend.','Describe your favourite colour.','Tell me what you can do.','What makes you happy?','Describe a day at school.','Tell me about your favourite toy.','Tell me about your weekend.','Describe a meal.','Tell me about a rainy day.','Tell me about a journey.','Describe a park.','Describe a birthday party.','Tell me about a game.','Describe a person.','Explain what you need today.','Tell me about a book.','Tell me about a sport.','Describe a classroom.'],ans=['I like to '+a,'This is my '+at(family,j),'I like bread','First I get up. Then I have breakfast','I like the '+at(places,j),'I like rabbits','There is a bed','This is my friend '+name,'My favourite colour is blue','I can swim','I like playing','I go to school','I like my ball','I play outside','I eat rice','It is rainy','I travel by train','There is a tree','I like cake','I play with my friends','This is my friend','I need a pencil','I like this book','I play tennis','There is a desk'];spokenPrompt=at(q,j);model=at(ans,j);}prompt='Écoute puis parle de ce sujet sans image ni modèle écrit.';visual=[];focus='autonomie';break;
case 43:model='I can '+a+' and '+b;prompt='Dis une phrase, puis réécoute-la si tu le souhaites. Améliore un élément ou répète avec un adulte.';focus='phonétique';break;
}
if(t==='A'){prompt+=' Puis développe : '+(i===2?'utilise le mot dans une expression nouvelle.':i===3||i===4?'modifie un élément tout en conservant le sens.':i>=31&&i<=33?'ajoute After that ou Finally et un détail inventé.':i===40?'donne une autre raison possible.':i===27||i===39?'donne une seconde consigne.':'ajoute un détail ou pose une question liée à la situation.');if(i!==42&&i!==37&&i!==2&&i!==3&&i!==4)visual=[...visual,o2].filter((x,i,a)=>a.indexOf(x)===i)}
// Repetition requires oral model; no written answer key. For the final two levels the support is deliberately absent.
if(!prompt.includes(scene)&&i!==42&&i!==37)prompt+=' Situation : '+scene+'.'; const stage=k<5?['Listen','Repeat','Change','Complete','Create'][k]:'Speak';
return {id:'058E-'+pad(i)+'-'+t+'-'+pad(k+1),stage,prompt,model:/[.!?…]$/.test(model)?model:model+'.',spokenPrompt,visual:i===42||i===37?[]:visual,focus,scene,atelier:i===43&&k%2===0?12:raw[i-1][2],requiredAudio:i===2||i===3||i===4||i===34||i===35||i===37||i===42,modelRequired:i===2||i===3||i===4};
}
const lessons=[];for(let i=1;i<=43;i++)for(let t of ['S','A']){let items=Array.from({length:25},(_,k)=>make(i,k,t));lessons.push({id:'058E-'+pad(i)+'-'+t,number:i,title:raw[i-1][0],world:raw[i-1][1],track:t,atelier:raw[i-1][2],prerequisites:t==='A'?['058E-'+pad(i)+'-S']:[],guided:items.slice(0,5),banks:[items.slice(5,10),items.slice(10,15),items.slice(15,20)],remedy:items.slice(20,25)})}
root.MRANG058E_DATA={lessons,worlds,ateliers};
})(typeof window!=='undefined'?window:globalThis);