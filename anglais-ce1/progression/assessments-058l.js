/* Independent annual diagnostic and cumulative checks. Original contexts; no write to course mastery. */
(function(root){'use strict';
const q=(id,domain,prompt,answer,wrong,extra={})=>({id,domain,type:'choice',prompt,answer,options:[answer,...wrong],...extra});
const diagnosis=[];
const sounds=[['cat','Cat','Cut','Coat'],['ship','Ship','Sheep','Shop'],['three','Three','Tree','Free'],['hat','Hat','At','Hot'],['light','Light','Right','Late']];
sounds.forEach((v,i)=>diagnosis.push(q('DX-B'+i,'B','Listen. Which word did you hear?',v[1],v.slice(2),{audio:v[0]})));
const words=[['hello','Bonjour','Au revoir','Merci'],['green','Vert','Rouge','Bleu'],['seven','Sept','Cinq','Dix'],['pencil','Crayon','Livre','Sac'],['mother','Maman','Frère','Père'],['happy','Heureux','Fatigué','Triste'],['dog','Chien','Chat','Lapin'],['apple','Pomme','Poire','Orange'],['rain','Pluie','Soleil','Neige'],['train','Train','Bus','Vélo']];
words.forEach((v,i)=>diagnosis.push(q('DX-C'+i,'C','Quel est le sens du mot ?',v[1],v.slice(2),{audio:v[0]})));
const listening=[['Sit down, please.','Assieds-toi.','Lève-toi.','Cours.'],['Touch your nose.','Touche ton nez.','Touche ton pied.','Ferme les yeux.'],['My bag is blue.','Un sac bleu.','Un sac vert.','Un livre bleu.'],['I have two cats.','Deux chats.','Trois chats.','Deux chiens.'],['Open your book.','Ouvre ton livre.','Ferme ton livre.','Prends ton manteau.'],['It is raining.','Il pleut.','Il neige.','Il fait soleil.'],['The ball is under the chair.','Sous la chaise.','Sur la chaise.','Dans le sac.'],['I like bananas.','J’aime les bananes.','Je n’aime pas les bananes.','Je veux un jus.'],['Can you help me, please?','Demander de l’aide.','Dire au revoir.','Remercier.'],['Take the red pencil, then draw a circle.','Crayon rouge puis cercle.','Crayon bleu puis carré.','Cercle puis crayon rouge.']];
listening.forEach((v,i)=>diagnosis.push(q('DX-D'+i,'D','Écoute, puis choisis le sens.',v[1],v.slice(2),{audio:v[0]})));
const speech=[['Say hello and introduce a fictional character.','Une salutation et une présentation.'],['Say your favourite colour.','Une couleur exprimée, avec aide si nécessaire.'],['Describe a toy in two words.','Une description pertinente.'],['Ask for a glass of water politely.','Une demande compréhensible.'],['Ask a friend a simple question.','Question adaptée à la situation.']];
speech.forEach((v,i)=>diagnosis.push({id:'DX-E'+i,domain:'E',type:'observe',prompt:v[0],criteria:v[1]}));
[['a red ball','Un ballon rouge','Une pomme verte','Une balle bleue'],['I am happy.','Je suis heureux.','Je suis triste.','J’ai faim.'],['My little dog','Mon petit chien','Mon grand chat','Mon livre'],['Open the door.','Ouvre la porte.','Ferme le sac.','Prends le livre.'],['We play in the park.','Nous jouons au parc.','Nous dormons à la maison.','Nous allons à l’école.']].forEach((v,i)=>diagnosis.push(q('DX-G'+i,'G','Que signifie « '+v[0]+' » ?',v[1],v.slice(2))));
['I like apples.','She is happy.','I have a dog.','It is blue.','Can you help me?'].forEach((v,i)=>diagnosis.push({id:'DX-I'+i,domain:'I',type:'order',prompt:'Remets les mots dans l’ordre.',sentence:v,words:v.replace(/[.?]$/,'').split(' ')}));
[['Which country has London as its capital?','United Kingdom','Canada','Australia'],['Which continent is Canada in?','North America','Europe','Africa'],['Which city is the capital of Ireland?','Dublin','Sydney','Ottawa'],['Which animal is an example of Australian wildlife?','Kangaroo','Polar bear','Kiwi bird'],['People speak different languages. What is respectful?','We can listen and learn.','Everyone must speak the same language.','One accent is always better.']].forEach((v,i)=>diagnosis.push(q('DX-K'+i,'K',v[0],v[1],v.slice(2))));
// 10 genuine contexts per period; each used as distinct listening, reconstruction and application tasks.
const scenes=[
 [
 ['Hello, I am Alex.','Bonjour, je suis Alex.','Je suis triste.','Je pars.','Hello','Good night','Thank you'],
 ['My favourite colour is purple.','Ma couleur préférée est le violet.','Mon sac est rouge.','Il pleut.','purple','yellow','green'],
 ['I am eight years old.','J’ai huit ans.','J’ai trois livres.','Je suis à l’école.','eight','six','ten'],
 ['Open the blue book.','Ouvre le livre bleu.','Ferme le livre rouge.','Prends le sac.','book','chair','coat'],
 ['Good morning, teacher.','Bonjour, professeur.','Au revoir, professeur.','Merci, ami.','morning','night','afternoon'],
 ['I have a red pencil.','J’ai un crayon rouge.','J’ai un sac bleu.','J’ai un livre vert.','pencil','window','shoe'],
 ['Put the yellow ball here.','Mets le ballon jaune ici.','Mets le livre là.','Lance la balle bleue.','yellow','purple','black'],
 ['I am nine years old.','J’ai neuf ans.','J’ai dix ans.','Je suis heureux.','nine','seven','five'],
 ['See you tomorrow.','À demain.','Bonjour ce matin.','Merci beaucoup.','tomorrow','today','yesterday'],
 ['Please close the door.','Ferme la porte, s’il te plaît.','Ouvre la fenêtre.','Assieds-toi.','door','table','book']
 ],
 [
 ['My sister is sad.','Ma sœur est triste.','Mon frère est heureux.','Ma mère est grande.','sister','brother','father'],
 ['I have three books.','J’ai trois livres.','J’ai un sac.','J’ai deux crayons.','three','four','five'],
 ['My father is tall.','Mon père est grand.','Mon père est petit.','Ma mère est jeune.','tall','small','red'],
 ['Touch your left ear.','Touche ton oreille gauche.','Touche ton pied droit.','Ferme les yeux.','ear','hand','knee'],
 ['Put your ruler on the desk.','Mets ta règle sur le bureau.','Mets le livre sous la chaise.','Prends ton crayon.','ruler','door','shoe'],
 ['I feel tired today.','Je suis fatigué aujourd’hui.','Je vais bien demain.','Je suis en colère.','tired','happy','cold'],
 ['My cousin has brown eyes.','Mon cousin a les yeux marron.','Mon cousin a les yeux bleus.','Mon cousin a un ballon.','brown','green','blue'],
 ['This is my classroom.','Voici ma salle de classe.','Voici mon jardin.','Voici mon train.','classroom','bedroom','shop'],
 ['She is my friend.','Elle est mon amie.','Il est mon frère.','Elle est ma mère.','friend','teacher','sister'],
 ['We are at school.','Nous sommes à l’école.','Nous sommes au parc.','Nous mangeons.','school','park','home']
 ],
 [
 ['I would like a small sandwich.','Je voudrais un petit sandwich.','Je voudrais un grand gâteau.','Je voudrais un jus.','sandwich','pizza','rice'],
 ['I can swim but I cannot fly.','Je sais nager, mais je ne peux pas voler.','Je sais voler.','Je ne sais pas nager.','swim','read','jump'],
 ['The rabbit is in the garden.','Le lapin est dans le jardin.','Le chien est dans la maison.','Le chat est sous la table.','rabbit','cat','horse'],
 ['Please bring me some water.','Apporte-moi de l’eau, s’il te plaît.','Apporte-moi du pain.','Apporte-moi du lait.','water','milk','juice'],
 ['I do not like green peas.','Je n’aime pas les petits pois verts.','J’aime les pommes.','Je veux des carottes.','peas','pears','apples'],
 ['Put the red coat in the cupboard.','Mets le manteau rouge dans le placard.','Mets le sac sur le lit.','Mets le manteau bleu dehors.','coat','shirt','dress'],
 ['There are four oranges in the bowl.','Il y a quatre oranges dans le bol.','Il y a deux pommes.','Il y a cinq poires.','oranges','apples','pears'],
 ['The horse can run fast.','Le cheval peut courir vite.','Le lapin peut voler.','Le chat peut nager.','horse','dog','duck'],
 ['My bedroom is next to the kitchen.','Ma chambre est à côté de la cuisine.','Ma chambre est au-dessus du jardin.','La cuisine est dehors.','bedroom','garden','bathroom'],
 ['I prefer tea to milk.','Je préfère le thé au lait.','Je préfère le lait au thé.','Je n’aime pas les boissons.','tea','juice','milk']
 ],
 [
 ['Take the bus to the library.','Prends le bus pour la bibliothèque.','Prends le vélo pour le parc.','Prends le train pour l’école.','bus','train','bike'],
 ['It is sunny but cold.','Il fait soleil mais froid.','Il pleut et il fait chaud.','Il neige.','sunny','rainy','cloudy'],
 ['The bakery is on your left.','La boulangerie est à gauche.','La boulangerie est à droite.','Le musée est derrière toi.','left','right','behind'],
 ['Turn right at the station.','Tourne à droite à la gare.','Tourne à gauche à la bibliothèque.','Va tout droit au parc.','right','left','straight'],
 ['Put on your trainers and bring a ball.','Mets tes baskets et apporte un ballon.','Mets un bonnet et un livre.','Prends un manteau.','trainers','boots','gloves'],
 ['We play basketball on Saturday.','Nous jouons au basket le samedi.','Nous jouons au foot le lundi.','Nous courons le vendredi.','Saturday','Sunday','Monday'],
 ['The hotel is next to the museum.','L’hôtel est à côté du musée.','L’hôtel est derrière la gare.','Le musée est au parc.','museum','school','shop'],
 ['First wash your hands, then eat.','D’abord lave tes mains, puis mange.','D’abord mange, puis lave tes mains.','Lis ton livre.','wash','sleep','write'],
 ['In autumn the leaves can fall.','En automne les feuilles peuvent tomber.','En été il neige.','Au printemps les jours sont courts.','autumn','winter','summer'],
 ['I would like a ticket to London.','Je voudrais un billet pour Londres.','Je voudrais un livre sur Londres.','Je vais au musée.','ticket','book','map']
 ],
 [
 ['First I found a map, then I found a key.','D’abord j’ai trouvé une carte, puis une clé.','D’abord j’ai trouvé une clé, puis une carte.','J’ai perdu mon livre.','map','book','ball'],
 ['I like the park because it is quiet.','J’aime le parc parce qu’il est calme.','Je n’aime pas le parc.','Le parc est fermé.','quiet','noisy','bright'],
 ['My friend lives in Canada.','Mon ami vit au Canada.','Mon ami vit en Inde.','Mon ami vit en Australie.','Canada','India','Ireland'],
 ['The little bird has a broken wing.','Le petit oiseau a une aile blessée.','L’oiseau a un nouveau nid.','Le chat est perdu.','bird','cat','dog'],
 ['We can share the apples with our friends.','Nous pouvons partager les pommes avec nos amis.','Nous devons cacher les pommes.','Nous cherchons des poires.','share','hide','find'],
 ['She asks for help at the library.','Elle demande de l’aide à la bibliothèque.','Elle mange au restaurant.','Elle court à la gare.','library','museum','bakery'],
 ['The children speak different languages.','Les enfants parlent différentes langues.','Les enfants parlent tous de la même façon.','Les enfants ne parlent pas.','languages','colours','books'],
 ['I will tell a short story about a forest.','Je vais raconter une courte histoire sur une forêt.','Je vais acheter un train.','Je vais dessiner un poisson.','forest','station','school'],
 ['Let us compare two pictures.','Comparons deux images.','Ferme les deux livres.','Regarde un seul ballon.','compare','close','open'],
 ['Finally we arrive at the museum.','Enfin nous arrivons au musée.','Nous quittons le restaurant.','Nous partons au parc.','museum','school','garden']
 ]
];
function item(p,k,id,mode=0){let s=scenes[p-1][k%10],variant=Math.floor(k/10)%3,kind=(variant+mode)%3;if(kind===0)return q(id,'D','Écoute. Quelle phrase a le même sens ?',s[1],s.slice(2,4),{audio:s[0],sourcePeriod:p});if(kind===1)return {id,domain:'I',type:'order',prompt:'Remets ces mots dans l’ordre, après écoute.',sentence:s[0],words:s[0].replace(/[.?]$/,'').replace(/,/g,'').split(' '),audio:s[0],sourcePeriod:p};return q(id,'C','Écoute le mot utile. Lequel reconnais-tu ?',s[4],s.slice(5,7),{audio:s[4],sourcePeriod:p});}
const newCounts=[10,7,6,6,4];
function periodBank(period,bank){let n=newCounts[period-1],qs=[];for(let i=0;i<10;i++){let p=period,k=((bank*n+i)*11)%30;if(i>=n){let t=bank*(10-n)+i-n;p=1+(t%(period-1));k=(Math.floor(t/(period-1))*11+period*3)%30}qs.push(item(p,k,'P'+period+'-B'+bank+'-'+i))}return qs}
const correction=[
 [['Good afternoon, Sam.','Bonjour Sam, l’après-midi.','Bonne nuit Sam.','Merci Sam.'],['My bag is orange.','Mon sac est orange.','Mon livre est vert.','Mon sac est bleu.'],['Count to four, please.','Compte jusqu’à quatre.','Compte jusqu’à sept.','Dessine un carré.']],
 [['This is my sister.','C’est ma sœur.','C’est mon père.','C’est mon frère.'],['She is tired today.','Elle est fatiguée aujourd’hui.','Elle est heureuse.','Elle a faim.'],['Touch your ears.','Touche tes oreilles.','Touche tes pieds.','Ferme les yeux.']],
 [['I can jump high.','Je peux sauter haut.','Je peux nager.','Je ne peux pas courir.'],['The cat is on the bed.','Le chat est sur le lit.','Le chien est sous le lit.','Le chat est dans la cuisine.'],['I would like some juice.','Je voudrais du jus.','Je voudrais de l’eau.','Je voudrais du pain.']],
 [['Turn right at the bakery.','Tourne à droite à la boulangerie.','Tourne à gauche à la gare.','Arrête-toi au parc.'],['It is windy this morning.','Il y a du vent ce matin.','Il fait soleil ce matin.','Il neige ce soir.'],['We go to school by bus.','Nous allons à l’école en bus.','Nous allons au zoo en train.','Nous allons à pied au parc.']],
 [['The children found a golden key.','Les enfants ont trouvé une clé dorée.','Les enfants ont perdu une carte.','Les enfants ont trouvé un livre bleu.'],['She likes stories because they are funny.','Elle aime les histoires parce qu’elles sont drôles.','Elle déteste les histoires.','Elle aime les trains.'],['Our friends live in Ireland.','Nos amis vivent en Irlande.','Nos amis vivent au Canada.','Nos amis vivent en Australie.']]
];
function remedy(period,bank){return correction[period-1].map((s,i)=>q('P'+period+'-R'+bank+'-'+i,'D','Écoute et comprends ce nouvel exemple.',s[1],s.slice(2),{audio:s[0],sourcePeriod:period}))}
root.MRANG058L_ASSESS={diagnosis,periodBank,remedy,newCounts};
if(typeof module!=='undefined')module.exports=root.MRANG058L_ASSESS;
})(typeof window==='undefined'?globalThis:window);
