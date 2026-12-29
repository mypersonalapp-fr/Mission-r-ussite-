/* MR-ANG-058H: original writing activities, CE1 complementary literacy workshop. */
(function(root){
'use strict';
const worlds=['My first letters','My first words','Build a sentence','All about me','Describe the world','Letters and messages','Write a story','My writing workshop'];
const icons=['🔤','🍎','🧩','🙋','🌳','✉️','📖','✏️'];
const rows=[
['Reconnaître les lettres de l’alphabet',0,'Associe les majuscules et les minuscules.','A → a'],
['Copier une lettre',0,'Observe la lettre, puis reproduis-la au clavier.','B'],
['Copier un mot',1,'Lis le modèle lettre par lettre, puis copie le mot.','apple'],
['Copier une expression',1,'Respecte chaque mot et les espaces.','a little bird'],
['Copier une phrase',1,'Reproduis la majuscule, les espaces et la ponctuation.','The cat is sleeping.'],
['Respecter l’ordre des lettres',0,'Chaque lettre a une place. Remets-les dans le bon ordre.','t a c → cat'],
['Compléter un mot',1,'Retrouve les lettres manquantes. Écris le mot complet.','b _ g → bag'],
['Reconstituer un mot',1,'Utilise toutes les lettres données une seule fois.','o g d → dog'],
['Écrire un mot à partir d’une illustration',1,'Observe l’objet et écris son nom anglais.','🍎 → apple'],
['Écrire un mot entendu',1,'Écoute, puis écris sans regarder le modèle.','Écouter : fish'],
['Mémoriser l’orthographe',1,'Observe le modèle, cache-le, puis écris de mémoire.','school'],
['Distinguer majuscules et minuscules',0,'En anglais, I et les prénoms prennent une majuscule.','i am Tom. → I am Tom.'],
['Respecter les espaces',2,'Sépare les mots par un seul espace.','Ilikecats. → I like cats.'],
['Utiliser la ponctuation',2,'Le point termine une affirmation. Le point d’interrogation termine une question.','I like cats. / Do you like cats?'],
['Reconstituer une phrase',2,'Remets les mots en ordre puis écris toute la phrase.','like / I / cats / . → I like cats.'],
['Compléter une phrase',2,'Ajoute le mot demandé dans la phrase.','I like … (pommes) → I like apples.'],
['Transformer une phrase',2,'Change uniquement ce qui est demandé.','I am happy. → I am not happy.'],
['Construire une affirmation',2,'Place le sujet avant le verbe.','I like milk.'],
['Construire une négation',2,'Avec I, on peut utiliser don’t devant le verbe.','I don’t like milk.'],
['Construire une question',2,'Avec un verbe courant, Do peut ouvrir une question.','Do you like milk?'],
['Écrire une réponse courte',2,'Réponds au sens de la question.','Yes, I do.'],
['Écrire une réponse complète',2,'Reprends une partie de la question dans ta réponse.','I like swimming.'],
['Se présenter à l’écrit',3,'Utilise un prénom fictif, un âge et un goût.','My name is Tom. I am seven.'],
['Présenter sa famille',3,'Tu peux inventer les personnes de ta famille.','This is my sister.'],
['Exprimer ses émotions',3,'Explique comment se sent le personnage.','I am happy.'],
['Exprimer ses goûts',3,'Dis ce que tu aimes ou ce que tu n’aimes pas.','I like pears.'],
['Décrire un objet',4,'Nomme l’objet, sa couleur ou sa taille.','It is a small blue bag.'],
['Décrire une personne',4,'Décris un personnage fictif, sans jugement sur son corps.','She has a red hat.'],
['Décrire un animal',4,'Nomme l’animal et une caractéristique ou une action.','The rabbit is small.'],
['Décrire un lieu',4,'Dis ce qu’il y a et où se trouvent les objets.','There is a tree in the park.'],
['Décrire une illustration',4,'Observe les éléments et relie tes idées.','A dog is next to a tree.'],
['Écrire une liste',5,'Une liste contient des éléments séparés et lisibles.','Milk\nBread\nApples'],
['Écrire une invitation',5,'Indique une activité et des détails pratiques fictifs.','Come to my party on Saturday!'],
['Écrire une carte postale',5,'Salue, raconte une chose, puis prends congé.','Hello! I am at the beach. Bye!'],
['Écrire un message court',5,'Explique clairement le but du message.','Please bring a pencil. Thank you!'],
['Écrire un dialogue',5,'Alterne les prises de parole de deux personnages.','A: Hello!\nB: Hi!'],
['Raconter sa journée',6,'Raconte les activités dans l’ordre où elles arrivent.','First, I wake up. Then, I eat.'],
['Raconter une histoire illustrée',6,'Observe les étapes et raconte ce qui arrive.','First, ... Then, ...'],
['Inventer la suite d’une histoire',6,'Imagine une suite cohérente, sans réponse unique.','Then the door opens.'],
['Utiliser des connecteurs simples',6,'And ajoute une idée ; then indique l’ordre.','I eat and I drink. Then I play.'],
['Enrichir une phrase',7,'Ajoute un détail utile plutôt que de répéter la même information.','A dog → A small dog is running.'],
['Organiser plusieurs phrases',7,'Présente le sujet, ajoute des détails, puis termine.','I have a dog. It is small. I love it.'],
['Relire sa production',7,'Relis le sens, les majuscules, les espaces et la fin.','I like apples.'],
['Identifier ses erreurs',7,'Repère une erreur et explique-la.','i am happy → I am happy.'],
['Corriger et améliorer son texte',7,'Garde ton idée et améliore la forme.','I like apples. I eat them at lunch.'],
['Écrire sans modèle',7,'Choisis tes mots et construis un texte personnel.','Aucune réponse imposée.']
];
const lex=[
['🍎','pomme','apple'],['🐈','chat','cat'],['🐕','chien','dog'],['🐟','poisson','fish'],['🎒','cartable','schoolbag'],['📕','livre','book'],['🖊️','stylo','pen'],['✏️','crayon','pencil'],['🪑','chaise','chair'],['🛏️','lit','bed'],['🚪','porte','door'],['🪟','fenêtre','window'],['🏠','maison','house'],['🐦','oiseau','bird'],['🐸','grenouille','frog'],['🦆','canard','duck'],['🐴','cheval','horse'],['🐄','vache','cow'],['🐑','mouton','sheep'],['🐇','lapin','rabbit'],['🦊','renard','fox'],['🦁','lion','lion'],['🐘','éléphant','elephant'],['🐒','singe','monkey'],['🐢','tortue terrestre','tortoise'],['🍌','banane','banana'],['🍊','orange','orange'],['🍐','poire','pear'],['🍓','fraise','strawberry'],['🍇','raisin','grapes'],['🥕','carotte','carrot'],['🍅','tomate','tomato'],['🥔','pomme de terre','potato'],['🥛','lait','milk'],['💧','eau','water'],['🍞','pain','bread'],['🧀','fromage','cheese'],['🥚','œuf','egg'],['👕','tee-shirt','T-shirt'],['👒','chapeau','hat'],['🧦','chaussettes','socks'],['👟','chaussures','shoes'],['🧤','gants','gloves'],['🌧️','pluie','rain'],['☀️','soleil','sun'],['🌙','lune','moon'],['⭐','étoile','star'],['🌳','arbre','tree'],['🌷','tulipe','tulip'],['🏖️','plage','beach'],['🚗','voiture','car'],['🚌','bus','bus'],['🚲','vélo','bike'],['✈️','avion','plane'],['🚂','train','train'],['⛵','bateau à voile','sailboat'],['🏀','basket-ball','basketball'],['⚽','football','football'],['🎁','cadeau','gift'],['🗺️','carte géographique','map'],['🕰️','horloge','clock'],['☂️','parapluie','umbrella'],['🧸','ours en peluche','teddy bear'],['🦋','papillon','butterfly'],['🐝','abeille','bee'],['🥄','cuillère','spoon'],['🍽️','assiette','plate'],['🥣','bol','bowl'],['🧁','petit gâteau','cupcake'],['🧩','puzzle','puzzle'],['🏰','château','castle'],['🏝️','île','island'],['🕯️','bougie','candle'],['🎈','ballon gonflable','balloon'],['🎸','guitare','guitar'],['🐋','baleine','whale'],['🦀','crabe','crab'],['🐚','coquillage','shell'],['🦒','girafe','giraffe'],['🦓','zèbre','zebra'],['💎','diamant','diamond'],['🍉','pastèque','watermelon'],['🧅','oignon','onion'],['🍋','citron','lemon'],['🥒','concombre','cucumber'],['🧴','bouteille','bottle'],['🪁','cerf-volant','kite'],['🕶️','lunettes de soleil','sunglasses'],['🎨','peinture','paint'],['🥁','tambour','drum'],['🐬','dauphin','dolphin'],['🐿️','écureuil','squirrel'],['🦉','hibou','owl'],['🦔','hérisson','hedgehog'],['🎻','violon','violin'],['🏔️','montagne','mountain'],['🌈','arc-en-ciel','rainbow'],['🥭','mangue','mango'],['🧊','glaçon','ice cube'],['🔔','cloche','bell']
];
const contexts=[
['🍎','Au marché','apples','I like apples.','I bought apples at the market.','Les pommes sont rouges, le marchand est souriant.','Write about a visit to a fruit market.'],
['🚌','À l’arrêt de bus','buses','I see buses.','I wait for a bus with my friend.','Le bus arrive, un enfant attend avec son sac.','Write about a bus journey.'],
['🌦️','Une journée de pluie','rain','I like rain.','I need an umbrella because it is raining.','Les nuages sont gris ; une fille ouvre son parapluie.','Write about a rainy day.'],
['🐇','Dans le jardin','rabbits','I see rabbits.','The rabbit hides under a leaf.','Un lapin blanc saute près des fleurs jaunes.','Write about an animal in a garden.'],
['⚽','Au stade','football','I play football.','I play football with my cousin on Sundays.','Deux enfants jouent et un ballon roule vers le but.','Write about a sports day.'],
['🎂','À une fête','cake','I like cake.','We share a cake with our friends.','Un gâteau, des ballons et un cadeau attendent les invités.','Write about a party.'],
['✈️','À l’aéroport','planes','I see planes.','We take a plane to visit an island.','Un avion se prépare au départ ; une valise est bleue.','Write about a trip.'],
['🐚','À la plage','shells','I find shells.','I collect shells near the sea.','Des coquillages sont près d’un seau de sable.','Write about a day at the beach.'],
['📚','À la bibliothèque','books','I read books.','I read a story about a castle.','Trois livres et un fauteuil sont près d’une fenêtre.','Write about books and stories.'],
['🌳','Dans un parc','trees','I see trees.','I sit under a tree when it is sunny.','Un grand arbre protège un banc du soleil.','Write about a park.'],
['🎨','À l’atelier','paint','I like paint.','I use blue paint to make a picture.','Une palette de couleurs est à côté de deux pinceaux.','Write about making art.'],
['🥛','Au petit-déjeuner','milk','I drink milk.','I drink milk and eat toast before school.','Du lait, du pain et une banane sont sur la table.','Write about breakfast.'],
['🏔️','À la montagne','mountains','I see mountains.','I walk in the mountains with my family.','Un chemin monte vers un sommet enneigé.','Write about a mountain walk.'],
['🐋','Dans un aquarium','whales','I like whales.','The whale swims far from the boat.','Une baleine nage à côté de poissons bleus.','Write about sea animals.'],
['🚲','Une balade à vélo','bikes','I ride bikes.','I ride my bike to the park.','Un vélo vert est devant la maison.','Write about cycling.'],
['🌙','Une nuit étoilée','stars','I see stars.','I look at the stars before bedtime.','La lune et les étoiles brillent derrière une fenêtre.','Write about the night sky.'],
['🎻','À la musique','music','I like music.','I listen to music with my brother.','Un violon est posé près d’un pupitre.','Write about music.'],
['🚂','À la gare','trains','I see trains.','I take a train to see my grandmother.','Un train arrive ; une famille regarde l’horloge.','Write about a train journey.'],
['🏰','Devant un château','castles','I like castles.','I imagine a secret room in the castle.','Une grande porte et deux tours entourent le château.','Write about a castle adventure.'],
['🐝','Dans un champ de fleurs','bees','I see bees.','A bee flies from flower to flower.','Une abeille butine une fleur rose.','Write about insects.'],
['🧩','Un jeu de construction','puzzles','I like puzzles.','I finish a puzzle with my friend.','Des pièces de puzzle sont étalées sur une table.','Write about a game.'],
['🛍️','Dans un magasin','bags','I see bags.','I choose a small bag for school.','Une vendeuse présente un sac et une étiquette de prix.','Write about shopping.'],
['🍋','Une limonade','lemons','I like lemons.','I mix lemons with water to make a drink.','Un citron coupé est à côté d’un verre.','Write about making a drink.'],
['🪁','Un cerf-volant','kites','I fly kites.','I fly a kite when the wind blows.','Un cerf-volant rouge vole au-dessus d’une colline.','Write about a windy day.'],
['🐘','Au zoo','elephants','I see elephants.','The elephant drinks water with its trunk.','Un éléphant prend de l’eau près d’un arbre.','Write about a zoo visit.'],
['🍲','À la cuisine','soup','I like soup.','I help to make soup with vegetables.','Deux carottes et une casserole sont sur le plan de travail.','Write about cooking.'],
['📮','À la poste','letters','I write letters.','I send a letter to a friend.','Une enveloppe jaune est déposée dans une boîte.','Write about sending a letter.'],
['🧤','Une promenade en hiver','gloves','I need gloves.','I wear gloves when it is cold.','Un manteau et des gants sont près de la porte.','Write about winter clothes.'],
['🏝️','Sur une île','islands','I like islands.','We look for a map on the island.','Une carte indique un arbre et un rocher.','Write about exploring an island.'],
['🐦','Un oiseau blessé','birds','I like birds.','I ask an adult to help a bird.','Un petit oiseau est au sol près d’une branche.','Write about helping an animal.'],
['🧁','À la boulangerie','cupcakes','I like cupcakes.','I choose a cupcake for a snack.','Trois petits gâteaux sont derrière une vitrine.','Write about a bakery.'],
['🕰️','Le matin à l’école','clocks','I see clocks.','I look at the clock before class.','L’horloge est au-dessus de la porte de classe.','Write about a school morning.'],
['🐢','Au bord d’un étang','tortoises','I like tortoises.','I watch a tortoise in the grass.','Une tortue avance près de l’herbe.','Write about a slow animal.'],
['🌈','Après l’orage','rainbows','I see rainbows.','A rainbow appears after the rain.','Le soleil revient et un arc-en-ciel apparaît.','Write about changing weather.'],
['🎁','Un cadeau surprise','gifts','I like gifts.','I make a gift for my friend.','Un paquet fermé est posé sur une chaise.','Write about a surprise gift.'],
['🥁','Un petit concert','drums','I hear drums.','I hear drums at the concert.','Un enfant tient deux baguettes devant un tambour.','Write about a concert.'],
['🦋','Une serre','butterflies','I see butterflies.','A butterfly lands on a flower.','Un papillon orange se pose sur une fleur.','Write about a greenhouse.'],
['🧀','Un pique-nique','cheese','I like cheese.','We eat cheese and bread in the park.','Un panier contient du pain, du fromage et deux bouteilles.','Write about a picnic.'],
['🗺️','Une chasse au trésor','maps','I use maps.','I follow a map to find a treasure.','Une carte montre un chemin passant près de trois arbres.','Write about finding a treasure.'],
['🏃','Une course','running','I like running.','I run with my friends in the playground.','Deux enfants courent vers une ligne d’arrivée.','Write about a race.'],
['🌱','Le potager','plants','I water plants.','I water the plants every morning.','Une pousse verte sort d’un pot de terre.','Write about growing a plant.'],
['🦉','Une sortie en forêt','owls','I see owls.','We hear an owl in the forest.','Un hibou est perché dans un arbre.','Write about a forest walk.'],
['🧸','Dans une chambre','toys','I like toys.','I put my toys in a box.','Un ours et un robot sont devant une boîte ouverte.','Write about a bedroom.'],
['🏊','À la piscine','swimming','I like swimming.','I swim with my teacher at the pool.','Une serviette est posée au bord de la piscine.','Write about a swimming lesson.'],
['🍉','Un goûter d’été','watermelon','I like watermelon.','I share watermelon with my friends.','Une pastèque est coupée en parts.','Write about a summer snack.'],
['🦀','Sur les rochers','crabs','I see crabs.','A crab hides behind a rock.','Un crabe rouge sort d’une petite mare.','Write about a rock pool.'],
['🚗','Un voyage en voiture','cars','I see cars.','We drive to the countryside.','Une voiture bleue passe devant une ferme.','Write about a car journey.'],
['🏠','Une visite chez un ami','houses','I see houses.','I visit my friend after school.','Deux enfants se saluent devant la porte.','Write about visiting a friend.']
];
const pad=n=>String(n).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1),unique=a=>[...new Set(a)];
function scramble(s){return s.split('').reverse().join(' ').trim()}
function symbols(s){return s.replace(/ /g,'').split('').reverse().join(' ')}
function shuffleTokens(s){let a=s.replace(/([.?!])/g,' $1').trim().split(/\s+/);return a.reverse().join(' / ')}
function negative(s){return s.replace(/^I (like|see|play|find|read|drink|ride|hear|write|need|fly|use|water) /,"I don't $1 ")}
function question(s){return s.replace(/^I (like|see|play|find|read|drink|ride|hear|write|need|fly|use|water) /,"Do you $1 ").replace(/\.$/,'?')}
const modelSentences=contexts.map(x=>x[3]);
function task(number,track,k,phase){
 let a=track==='A',w=lex[(k+(a?47:0)+number*3)%lex.length],c=contexts[(k+number*2+(a?23:0))%contexts.length], [icon,fr,word]=w, [ci,place,thing,short,long,scene,writing]=c;
 const v=a?long:short, id='058H-'+pad(number)+'-'+track+'-'+phase+'-'+pad(k);
 let prompt='',answer=null,model='',audio='',picture='',mode='text',hint='',criteria=['Réponse adaptée à la consigne','Phrase compréhensible','Orthographe et grammaire adaptées','Majuscule et ponctuation'];
 switch(number){
 case 1:{let letter=String.fromCharCode(65+k%26),upper=k>=26;prompt=(upper?'Écris la majuscule de ':'Écris la minuscule de ')+(upper?letter.toLowerCase():letter)+(a?' puis vérifie la casse.':'.');answer=upper?letter:letter.toLowerCase();if(a){prompt='Écris les deux formes dans cet ordre : '+(upper?'minuscule, majuscule':'majuscule, minuscule')+' pour la lettre '+letter+'. Sépare par un espace.';answer=upper?letter.toLowerCase()+' '+letter:letter+' '+letter.toLowerCase()}break}
 case 2:{let letter=String.fromCharCode(65+k%26);model=a?letter+letter.toLowerCase():k>=26?letter.toLowerCase():letter; if(a&&k>=26)model=letter.toLowerCase()+letter;prompt='Copie exactement '+(a?'les deux lettres.':'la lettre.');answer=model;break}
 case 3: model=a?word+' '+lex[(k+11+number*3)%lex.length][2]:word;prompt='Copie exactement '+(a?'les deux mots dans l’ordre.':'le mot.');answer=model;picture=icon;break;
 case 4: model=a?'Look at the '+word+'.':'the '+word;prompt='Copie '+(a?'l’expression avec sa ponctuation.':'l’expression.');answer=model;break;
 case 5: model=v;prompt='Copie la phrase en respectant les espaces et la ponctuation.';answer=model;break;
 case 6: {let z=word.replace(/ /g,'');prompt='Replace les lettres dans leur ordre. Mot : '+fr+'. Lettres : '+scramble(z)+'.'+(a?' Écris ensuite le mot, avec un espace si nécessaire.':'');answer=word;picture=icon;break}
 case 7: {let z=word.split('').map((ch,i)=>i% (a?2:3)===1&&ch!==' '?'_':ch).join('');prompt='Complète le mot entier : '+z+' ('+fr+').';answer=word;picture=icon;break}
 case 8: prompt='Reconstitue le nom anglais : '+symbols(word)+'. Mot : '+fr+'.';answer=word;picture=icon;if(a){prompt+=' Puis écris « the » devant le mot.';answer='the '+word}break;
 case 9: prompt='Écris '+(a?'une expression avec « the » et le nom anglais de ':'le nom anglais de ')+fr+'.';answer=a?'the '+word:word;picture=icon;break;
 case 10: prompt='Écoute et écris '+(a?'la phrase complète.':'le mot.');audio=a?(k%3===0?v+' '+['It is my favourite activity.','I tell my friend about it.','I draw a picture of it.'][k%9/3]:v):word;answer=audio;mode='dictation';if(a&&k%3===0)prompt='Écoute, puis écris les deux phrases dans l’ordre.';break;
 case 11: prompt='Observe le modèle, cache-le, puis écris de mémoire.';model=a?v:word;answer=model;mode='memory';break;
 case 12: prompt='Corrige uniquement les majuscules : '+v.toLowerCase();answer=v;break;
 case 13: prompt='Replace les espaces : '+v.replaceAll(' ','');answer=v;break;
 case 14: {let q=k%2===0?question(short):v;prompt='Ajoute '+(q.endsWith('?')?'le point d’interrogation':'le point final')+' : '+q.slice(0,-1);answer=q;break}
 case 15: prompt='Remets les mots en ordre, puis écris la phrase : '+shuffleTokens(v);answer=v;break;
 case 16: prompt='Complète avec le mot anglais demandé entre parenthèses : '+short.replace(thing,'___')+' ('+thing+').';answer=short;if(a){prompt='Complète la phrase avec les mots exacts : '+long.split(' ').map((x,i,arr)=>i===arr.length-2?'___':x).join(' ')+' (mot : '+long.split(' ').at(-2)+').';answer=long}break;
 case 17: prompt='Mets cette phrase à la forme négative : '+short;answer=negative(short);if(a){prompt='Transforme cette affirmation en question : '+short;answer=question(short)}break;
 case 18: prompt='Écris une affirmation complète à partir des indices. Sujet : I. Verbe et complément : '+v.replace(/^I /,'').replace(/\.$/,'')+'.';answer=v;break;
 case 19: prompt='Écris la phrase négative correspondant à : '+short;answer=negative(short);if(a){prompt+=' Écris « do not » en entier.';answer=answer.replace("don't","do not")}break;
 case 20: prompt=a?'Pose la question au sujet d’une autre personne avec « Does she » : '+short:'Pose à quelqu’un la question correspondant à : '+short;answer=a?question(short).replace(/^Do you /,'Does she '):question(short);break;
 default:{
 picture=ci;mode='free';
 const prompts={
 21:'Réponds brièvement à cette question : '+question(short),
 22:'Réponds à la question par une phrase complète : '+question(short),
 23:'Invente un personnage qui aime cette activité. Présente son prénom fictif et un goût.',
 24:'Présente un membre fictif de ta famille dans cette situation.',
 25:'Imagine comment ton personnage se sent dans cette situation. Décris son émotion.',
 26:'Dis ce que tu aimes ou n’aimes pas à propos de cette situation.',
 27:'Décris un objet de la scène, avec un détail sur sa forme, sa taille ou sa couleur.',
 28:'Décris un personnage fictif de la scène : son vêtement ou ce qu’il fait.',
 29:'Imagine un animal dans ce lieu. Décris une caractéristique ou une action.',
 30:'Décris le lieu ou ce qui s’y trouve.',
 31:'Décris cette scène avec tes propres mots.',
 32:'Écris une liste de choses utiles pour cette situation.',
 33:'Invite un personnage fictif à cette activité. Indique un jour ou une heure, sans adresse réelle.',
 34:'Écris une carte postale fictive depuis ce lieu, avec une salutation et une nouvelle.',
 35:'Écris un message utile à un ami dans cette situation.',
 36:'Imagine un échange avec deux personnages qui se répondent dans cette situation.',
 37:'Raconte une journée fictive pendant laquelle tu fais cette activité.',
 38:'À partir de la scène, raconte ce qui arrive, dans l’ordre.',
 39:'Imagine ce qui arrive ensuite. Le début de l’histoire : '+scene,
 40:'Relie deux événements de la scène dans l’ordre, avec « and » ou « then ».',
 41:'Enrichis cette phrase avec un détail de ton choix : '+short,
 42:'Organise tes idées pour présenter cette expérience du début à la fin.',
 43:'Écris une phrase à propos de la scène. Relis-la à l’aide de la grille, puis améliore-la.',
 44:'Le modèle contient une erreur de majuscule. Explique-la et réécris la phrase : '+short.toLowerCase(),
 45:'Améliore cette phrase en gardant son sens et en ajoutant un détail : '+short.toLowerCase().replace(/\.$/,''),
 46:writing+' Invente ta propre réponse, sans modèle.'
 };
 prompt=prompts[number]+' Situation : '+place+'. '+(number===39?'':scene);
 if(a){prompt+=' Ajoute une précision et organise ta réponse. '+(number===32?'Ajoute au moins quatre éléments.':number===36?'Écris au moins quatre répliques.':number===40?'Essaie aussi « but », « because » ou « finally » si cela a du sens.':'Utilise deux à quatre phrases si la consigne s’y prête.')}
 else if(number===32)prompt+=' Écris deux ou trois éléments.';
 else if(number===36)prompt+=' Écris deux répliques.';
 else if([33,34,37,38,39,42,46].includes(number))prompt+=' Une ou deux phrases suffisent.';
 if(phase==='guide'||phase==='remedy')hint=number===32?'Exemple : '+thing+'\n'+word: number===36?'A: Hello!\nB: Hi!':a?long:short;
 if(number===21)criteria=['Réponse courte adaptée','Réponse compréhensible','Mots pertinents'];
 if(number===32)criteria=['Éléments liés à la situation','Liste lisible','Orthographe adaptée'];
 if(number===36)criteria=['Deux interlocuteurs','Répliques cohérentes','Ponctuation et vocabulaire'];
 if(number===44)criteria=['Erreur repérée et expliquée','Phrase réécrite correctement','Sens initial conservé'];
 }
 }
 // Alternatives are explicit and unknown meaningful productions are reviewed, never rejected by a language model.
 let accepted=answer===null?[]:[answer];
 if(answer?.includes("don't")&&!(number===19&&a))accepted.push(answer.replace("don't","do not"));
 if(answer==='bike'&&[8,9].includes(number))accepted.push('bicycle');
 if(answer==='gift'&&[8,9].includes(number))accepted.push('present');
 if(answer==='schoolbag'&&[8,9].includes(number))accepted.push('school bag');
 return {id,number,track,phase,mode,prompt,answer,accepted:unique(accepted),model,audio,picture,hint,criteria}
}
const lessons=[];
for(let n=1;n<=46;n++)for(const track of ['S','A']){
 const [title,world,lesson,example]=rows[n-1],isFree=n>20;
 // 12 practice items across six guided and six autonomous; 3 independent evaluation banks and a separate remediation bank.
 const build=(phase,start,count)=>Array.from({length:count},(_,i)=>task(n,track,start+i,phase));
 const guided=build('guide',0,6),practice=build('practice',6,6),banks=Array.from({length:3},(_,b)=>build('evaluation'+b,12+b*(isFree?4:10),isFree?4:10)),remedy=build('remedy',isFree?24:42,4);
 lessons.push({id:'058H-'+pad(n)+'-'+track,number:n,track,title,world,lesson,example,objective:!isFree,guided,practice,banks,remedy});
}
const api={worlds,icons,lessons};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MRANG058H_DATA=api;
})(typeof window==='undefined'?globalThis:window);
