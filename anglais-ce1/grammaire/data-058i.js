/* MR-ANG-058I — contextual grammar, oral-first complementary workshop. */
(function(root){'use strict';
const worlds=['Build a sentence','Personal pronouns','Nouns and articles','Adjectives','Action words','Ask a question','Where is it?','Time and tenses','Connect your ideas','Grammar workshop'];
const icons=['🧩','🙋','🍎','🎨','🏃','❓','📦','⏰','🔗','✏️'];
const rows=[
['Reconnaître une phrase',0,'Une phrase complète exprime une idée.','I read a book.'],
['Respecter l’ordre des mots',0,'Dans une affirmation simple, le sujet précède souvent le verbe.','We play football.'],
['Identifier le sujet',0,'Le sujet indique qui ou quoi fait l’action ou se trouve dans un état.','The cat is sleeping.'],
['Identifier le verbe',0,'Le verbe indique une action ou un état.','She reads.'],
['Identifier le complément',0,'Un complément apporte une information sur l’action. Certaines phrases n’en ont pas.','I eat an apple.'],
['Reconnaître un nom',2,'Le nom peut désigner une personne, un animal, un objet ou une idée.','a book'],
['Reconnaître un adjectif',3,'Un adjectif apporte une précision sur un nom.','a blue bag'],
['Reconnaître un déterminant',2,'Un déterminant accompagne un nom.','the dog'],
['Utiliser les pronoms personnels',1,'I, you, he, she, it, we, they peuvent remplacer le sujet.','Emma is happy. → She is happy.'],
['Utiliser a et an',2,'A précède un son consonne ; an, un son voyelle, pas seulement une lettre.','a book · an apple'],
['Utiliser the',2,'The désigne un élément déjà connu ou identifié.','I see a cat. The cat is small.'],
['Distinguer singulier et pluriel',2,'Un nom au singulier désigne un élément ; le pluriel peut désigner plusieurs éléments.','one dog · two dogs'],
['Construire les pluriels réguliers',2,'On ajoute souvent s ; après certains sons, es ; consonne + y devient ies.','box → boxes · baby → babies'],
['Découvrir les pluriels irréguliers',2,'Certains pluriels changent de forme.','child → children'],
['Placer correctement un adjectif',3,'Un adjectif épithète se place habituellement avant le nom.','a small rabbit'],
['Utiliser this et that',2,'This désigne une chose proche ; that, une chose plus éloignée.','This is my book.'],
['Utiliser these et those',2,'These désigne plusieurs éléments proches ; those, plusieurs éloignés.','Those are my shoes.'],
['Utiliser les déterminants possessifs',1,'My, your, his, her, its, our, their indiquent à qui appartient quelque chose.','This is her bag.'],
['Exprimer la possession avec ’s',1,'Au singulier, ’s après le nom du propriétaire marque souvent la possession.','Tom’s pencil'],
['Utiliser to be',4,'I am, you/we/they are, he/she/it is.','She is happy.'],
['Utiliser to have',4,'I/you/we/they have, he/she/it has.','He has a book.'],
['Utiliser can et can’t',4,'Can exprime une capacité ; can’t l’absence de cette capacité. Le verbe garde sa forme de base.','I can swim.'],
['Utiliser there is et there are',4,'There is introduit un élément ; there are, plusieurs éléments.','There are two books.'],
['Construire une affirmation',0,'Dans une affirmation simple, exprime clairement qui réalise l’action.','She plays football.'],
['Construire une négation',5,'Avec un verbe courant au présent, do not ou does not précède la base verbale.','She does not play.'],
['Construire une interrogation',5,'Pour une question avec un verbe courant, do ou does vient avant le sujet.','Does Tom play?'],
['Utiliser do et does',5,'Do avec I/you/we/they ; does avec he/she/it.','Does she like apples?'],
['Utiliser don’t et doesn’t',5,'Don’t avec I/you/we/they ; doesn’t avec he/she/it.','She doesn’t like pears.'],
['Utiliser les formes contractées',4,'I am → I’m ; is not → isn’t. Une apostrophe remplace une lettre ou des lettres.','They are → They’re'],
['Utiliser les mots interrogatifs',5,'Who demande qui, where où, when quand, what quoi, how comment.','Where is my book?'],
['Utiliser les prépositions de lieu',6,'In, on, under, next to, behind, in front of décrivent une position.','The ball is under the chair.'],
['Utiliser les prépositions de temps',7,'At pour une heure, on pour un jour, in pour un mois ou une saison.','at eight o’clock · on Monday · in June'],
['Utiliser les adverbes de fréquence',7,'Always, often, sometimes, never indiquent la fréquence d’une habitude.','I always brush my teeth.'],
['Découvrir le présent simple',7,'Le présent simple décrit par exemple une habitude ; he/she/it prend souvent s au verbe.','He reads every day.'],
['Découvrir le présent en be + ing',7,'am/is/are + verbe en ing peut décrire une action en cours.','She is reading now.'],
['Distinguer habitude et action en cours',7,'Every day indique une habitude ; now indique ici une action en cours.','I play every day. I am playing now.'],
['Découvrir le passé simple anglais',7,'Yesterday peut introduire une action passée ; certains verbes prennent ed, d’autres sont irréguliers.','I played yesterday.'],
['Découvrir le futur avec will',7,'Will + base verbale peut annoncer une action ou une prédiction future.','I will visit tomorrow.'],
['Exprimer une intention avec going to',7,'am/is/are going to + base verbale exprime une intention ou un projet.','I am going to read.'],
['Donner une consigne à l’impératif',4,'Une consigne commence souvent par la base du verbe. Don’t la rend négative.','Open your book!'],
['Utiliser les connecteurs',8,'And ajoute ; but oppose ; because donne une raison ; so introduit une conséquence ; then enchaîne.','I like cats and dogs.'],
['Comparer deux éléments',3,'Les adjectifs courts prennent souvent er + than ; d’autres utilisent more.','bigger than'],
['Découvrir les superlatifs',3,'Le superlatif désigne une extrémité dans un ensemble.','the tallest'],
['Utiliser some et any',2,'Some est fréquent dans les affirmations ; any dans les négations et certaines questions.','I have some milk. I do not have any milk.'],
['Distinguer dénombrables et indénombrables',2,'On compte des objets distincts ; on mesure souvent une matière ou un liquide.','two apples · some water'],
['Transformer une phrase',9,'Transforme la phrase en conservant le sens demandé.','I am happy. → I am not happy.'],
['Enrichir une phrase',9,'Ajoute une information pertinente, sans imposer une réponse unique.','A bird flies. → A small bird flies in the garden.'],
['Identifier une erreur grammaticale',9,'Compare le sujet, le verbe et les autres mots.','She like apples. → She likes apples.'],
['Corriger une phrase',9,'Réécris la phrase tout en conservant son idée.','I has a dog. → I have a dog.'],
['Construire des phrases autonomes',9,'Choisis tes mots, puis relis la phrase pour vérifier le sens.','I like blue flowers.'],
['Réinvestir la grammaire dans une conversation',9,'Écoute, réponds, puis pose une question adaptée.','Do you like music? Yes, I do.']
];
const advancedOnly=new Set([14,19,32,33,35,36,37,38,39,42,43,44,45]);
const vocab=`book|books|a|livre|blue
apple|apples|an|pomme|red
dog|dogs|a|chien|small
cat|cats|a|chat|white
orange|oranges|an|orange|sweet
bird|birds|a|oiseau|little
chair|chairs|a|chaise|green
egg|eggs|an|œuf|white
house|houses|a|maison|big
table|tables|a|table|round
umbrella|umbrellas|an|parapluie|yellow
bus|buses|a|bus|red
box|boxes|a|boîte|square
dress|dresses|a|robe|pink
rabbit|rabbits|a|lapin|brown
pencil|pencils|a|crayon|long
car|cars|a|voiture|fast
island|islands|an|île|small
animal|animals|an|animal|friendly
elephant|elephants|an|éléphant|grey
horse|horses|a|cheval|tall
ball|balls|a|ballon|orange
hat|hats|a|chapeau|funny
cake|cakes|a|gâteau|big
flower|flowers|a|fleur|purple
tree|trees|a|arbre|tall
window|windows|a|fenêtre|small
door|doors|a|porte|blue
school|schools|a|école|large
park|parks|a|parc|green
beach|beaches|a|plage|sandy
brush|brushes|a|brosse|new
watch|watches|a|montre|gold
baby|babies|a|bébé|little
city|cities|a|ville|busy
story|stories|a|histoire|funny
butterfly|butterflies|a|papillon|colourful
toy|toys|a|jouet|new
day|days|a|jour|sunny
key|keys|a|clé|little
monkey|monkeys|a|singe|playful
cup|cups|a|tasse|white
plate|plates|a|assiette|round
spoon|spoons|a|cuillère|small
carrot|carrots|a|carotte|orange
banana|bananas|a|banane|yellow
pear|pears|a|poire|green
lemon|lemons|a|citron|yellow
tomato|tomatoes|a|tomate|red
potato|potatoes|a|pomme de terre|brown
guitar|guitars|a|guitare|wooden
drum|drums|a|tambour|noisy
train|trains|a|train|long
plane|planes|a|avion|fast
boat|boats|a|bateau|blue
bike|bikes|a|vélo|new
kite|kites|a|cerf-volant|red
gift|gifts|a|cadeau|small
hour|hours|an|heure|long
university|universities|a|université|large
European flag|European flags|a|drapeau européen|blue
honest person|honest people|an|personne honnête|kind
owl|owls|an|hibou|brown
eagle|eagles|an|aigle|big
igloo|igloos|an|igloo|white
unicorn|unicorns|a|licorne|pink
airport|airports|an|aéroport|busy
oven|ovens|an|four|hot
apron|aprons|an|tablier|clean
ant|ants|an|fourmi|tiny`.split('\n').map(l=>l.split('|'));
const verbs=`read|reads|read|reading|a book|lire un livre
play|plays|played|playing|football|jouer au football
eat|eats|ate|eating|an apple|manger une pomme
drink|drinks|drank|drinking|water|boire de l’eau
draw|draws|drew|drawing|a picture|dessiner
open|opens|opened|opening|the window|ouvrir la fenêtre
close|closes|closed|closing|the door|fermer la porte
carry|carries|carried|carrying|a bag|porter un sac
find|finds|found|finding|a shell|trouver un coquillage
write|writes|wrote|writing|a letter|écrire une lettre
watch|watches|watched|watching|a film|regarder un film
wash|washes|washed|washing|the dishes|laver la vaisselle
help|helps|helped|helping|a friend|aider un ami
visit|visits|visited|visiting|a museum|visiter un musée
make|makes|made|making|a cake|faire un gâteau
build|builds|built|building|a tower|construire une tour
buy|buys|bought|buying|a pencil|acheter un crayon
choose|chooses|chose|choosing|a toy|choisir un jouet
take|takes|took|taking|a photo|prendre une photo
ride|rides|rode|riding|a bike|faire du vélo
paint|paints|painted|painting|a fence|peindre une clôture
water|waters|watered|watering|the plants|arroser les plantes
feed|feeds|fed|feeding|the dog|nourrir le chien
see|sees|saw|seeing|a bird|voir un oiseau
hear|hears|heard|hearing|a bell|entendre une cloche
listen to|listens to|listened to|listening to|music|écouter de la musique
clean|cleans|cleaned|cleaning|the room|nettoyer la pièce
fold|folds|folded|folding|the paper|plier le papier
count|counts|counted|counting|the stars|compter les étoiles
pick|picks|picked|picking|a flower|cueillir une fleur
catch|catches|caught|catching|a ball|attraper un ballon
throw|throws|threw|throwing|a ball|lancer un ballon
send|sends|sent|sending|a postcard|envoyer une carte postale
wear|wears|wore|wearing|a hat|porter un chapeau
hold|holds|held|holding|a cup|tenir une tasse
move|moves|moved|moving|a chair|déplacer une chaise
push|pushes|pushed|pushing|a cart|pousser un chariot
pull|pulls|pulled|pulling|a rope|tirer une corde
cut|cuts|cut|cutting|the bread|couper le pain
mix|mixes|mixed|mixing|the soup|mélanger la soupe
peel|peels|peeled|peeling|a banana|éplucher une banane
collect|collects|collected|collecting|leaves|ramasser des feuilles
greet|greets|greeted|greeting|a visitor|saluer un visiteur
answer|answers|answered|answering|a question|répondre à une question
ask|asks|asked|asking|a question|poser une question
finish|finishes|finished|finishing|a puzzle|finir un puzzle
start|starts|started|starting|a game|commencer un jeu
learn|learns|learned|learning|a new word|apprendre un nouveau mot
practise|practises|practised|practising|the piano|travailler le piano
repair|repairs|repaired|repairing|a bicycle|réparer un vélo
sort|sorts|sorted|sorting|the crayons|trier les crayons
pack|packs|packed|packing|a suitcase|préparer une valise
plant|plants|planted|planting|a seed|planter une graine
shake|shakes|shook|shaking|a bottle|secouer une bouteille
show|shows|showed|showing|a map|montrer une carte
lend|lends|lent|lending|a pen|prêter un stylo
kiss|kisses|kissed|kissing|a teddy bear|embrasser une peluche
share|shares|shared|sharing|some fruit|partager des fruits
cook|cooks|cooked|cooking|dinner|cuisiner le dîner
touch|touches|touched|touching|the wall|toucher le mur
wash|washes|washed|washing|a shirt|laver une chemise
brush|brushes|brushed|brushing|the dog|brosser le chien
decorate|decorates|decorated|decorating|a cake|décorer un gâteau
colour|colours|coloured|colouring|a circle|colorier un cercle`.split('\n').map(l=>l.split('|'));
const subjects=[['I','I','my',0,'am'],['You','you','your',0,'are'],['Emma','she','her',1,'is'],['Tom','he','his',1,'is'],['The robot','it','its',1,'is'],['My friend and I','we','our',0,'are'],['The children','they','their',0,'are']];
const irregular=[['child','children'],['person','people'],['man','men'],['woman','women'],['tooth','teeth'],['foot','feet'],['mouse','mice'],['goose','geese'],['sheep','sheep'],['deer','deer'],['fish','fish'],['ox','oxen']];
const adjectives=[['small','smaller','smallest'],['tall','taller','tallest'],['fast','faster','fastest'],['slow','slower','slowest'],['big','bigger','biggest'],['hot','hotter','hottest'],['cold','colder','coldest'],['happy','happier','happiest'],['short','shorter','shortest'],['long','longer','longest'],['beautiful','more beautiful','most beautiful'],['careful','more careful','most careful'],['good','better','best'],['bad','worse','worst'],['easy','easier','easiest'],['heavy','heavier','heaviest']];
const places=[['in','dans'],['on','sur'],['under','sous'],['next to','à côté de'],['behind','derrière'],['in front of','devant']];
const time=[['at','seven o’clock'],['on','Monday'],['in','July'],['at','noon'],['on','Friday'],['in','winter'],['at','five o’clock'],['on','Sunday'],['in','March'],['at','midnight'],['on','Saturday'],['in','summer'],['at','eight o’clock'],['on','Tuesday'],['in','April'],['at','half past six'],['on','Wednesday'],['in','October'],['at','lunchtime'],['on','Thursday'],['in','spring'],['at','nine o’clock'],['on','Christmas Day'],['in','December']];
const questionWords=[['Who','Une personne'],['Where','Un lieu'],['When','Un moment'],['What','Une chose'],['How','Une manière'],['How many','Un nombre d’objets'],['How old','Un âge'],['Why','Une raison'],['Which','Un choix parmi plusieurs'],['How much','Un prix']];
const connects=[['and','et','ajoute une information'],['but','mais','oppose deux idées'],['because','parce que','donne une raison'],['so','donc','introduit une conséquence'],['then','puis','enchaîne des événements']];
const mass=['water','milk','rice','sand','sugar','flour','salt','juice','bread','butter','cheese','air','rain','soup','tea','coffee','oil','honey','information','music','homework','furniture','luggage','traffic','weather','snow','grass','gold','silver','ice','mud','wood','paper','soap','shampoo','toothpaste','jam','yoghurt','cream','pepper','flour'];
const pred=['ready','at school','in the garden','near the door','happy','at the library','at home','in the kitchen','tired','excited','outside','on the bus','at the park','in the classroom','in the playground','at the beach','on the train','at the station','in the shop','in the room','at the museum','at the bakery','in the forest','on the island','at the zoo','next to the window','near the table','in the hall','at the pool','on holiday','with a friend','in the garden today','at the market','in the music room','at the airport','in the bathroom','in the garage','at the cinema','at the stadium','at the party','at the picnic','on the coast','in the mountains','at the concert','at the bus stop','in the town square','under the tree','in the living room','in the dining room','near the gate','at the farm','on the path','at the crossing','in the hospital','at the restaurant','by the sea','in the tent','on the boat','at the campsite','in the village','at the playground today','near the exit','in the art room','at the sports club'];
const movable=['ball','book','pencil','apple','toy car','teddy bear','cup','spoon','sock','hat','shell','key','small box','balloon','toy train','little robot','toy plane','bag','orange','pear','brush','crayon','notebook','bottle','glove','toy boat','map','gift','puzzle','leaf','flower','ruler','eraser','rubber duck','small drum','pencil case','toy elephant','clock','toy horse','toy truck','toy rabbit','toy bus','toy dinosaur','little basket','paper boat','card','paper star','paper heart','toy guitar','toy frog'];
const pad=n=>String(n).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1),unique=a=>[...new Set(a)],lo=s=>['I','Emma','Tom'].includes(s)?s:s[0].toLowerCase()+s.slice(1),end=s=>s.replace(/[.?!]$/,'');
const scramble=(s,k)=>{let a=s.match(/[\wÀ-ÿ’'-]+|[.?!]/g)||[];let j=(k%Math.max(1,a.length-1))+1;return a.slice(j).concat(a.slice(0,j))};
function question(n,track,k,phase){
 let a=track==='A',index=(k+n*3+(a?17:0))%verbs.length, [base,third,past,ing,obj,fr]=verbs[index],v=vocab[(k+n*7+(a?26:0))%vocab.length], [noun,plural,art,trad,adj]=v;
 let [su,pro,poss,thirdPerson,be]=subjects[(k+n+(a?2:0))%subjects.length],ver=thirdPerson?third:base,doWord=thirdPerson?'Does':'Do',neg=thirdPerson?'does not':'do not',contract=thirdPerson?"doesn't":"don't";
 let state=pred[(k+n+(a?14:0))%pred.length],noun2=vocab[(k*3+n*5+19)%vocab.length],simple=su+' '+ver+' '+obj+'.',timeWord=a?' every Saturday':' every day',context=su+' '+ver+' '+obj+timeWord+'.',prompt='',answer='',choices=[],mode='choice',explain=rows[n-1][2],visual=null,modelParts=[su,ver,obj],alternatives=[];
 const pick=(p,key,opts,why)=>{prompt=p;answer=key;choices=unique([key,...opts].filter(x=>x!==undefined&&x!==null));if(why)explain=why};
 const order=(p,key)=>{mode='order';prompt=p;answer=key;choices=scramble(key,k)};
 const typed=(p,key,alts=[])=>{mode='text';prompt=p;answer=key;alternatives=alts};
 switch(n){
 case 1:pick('Quelle proposition forme une phrase complète ?',[simple,context][+a],[su+' '+obj+'.','A '+adj+' '+noun+'.','In the garden.'], 'Une phrase complète donne ici le sujet et le verbe.');break;
 case 2:order('Construis une affirmation avec tous les blocs.',a?context:simple);break;
 case 3:pick('Qui fait l’action dans cette phrase ? '+(a?context:simple),su,[ver,obj,'every day'],'Le sujet est « '+su+' ».');break;
 case 4:pick('Quel est le verbe ou groupe verbal ? '+(a?context:simple),ver,[su,obj,'every day']);break;
 case 5:pick('Quel groupe complète le verbe dans cette phrase ? '+(a?context:simple),obj,[su,ver,'The '+noun],'Le groupe « '+obj+' » complète ici le verbe.');break;
 case 6:pick(a?'Dans cette phrase, retrouve le nom après le déterminant : '+su+' '+(thirdPerson?'sees':'see')+' '+art+' '+adj+' '+noun+'.':'Quel est le nom qui désigne un objet ou un être ? '+cap(art)+' '+adj+' '+noun+'.',noun,[art,adj,a?(thirdPerson?'sees':'see'):'very']);break;
 case 7:pick(a?'Quel adjectif décrit le nom dans cette phrase ? '+su+' '+(thirdPerson?'sees':'see')+' '+art+' '+adj+' '+noun+'.':'Quel mot décrit le nom ? '+cap(art)+' '+adj+' '+noun+'.',adj,[art,noun,a?(thirdPerson?'sees':'see'):'is']);break;
 case 8:pick(a?'Retrouve le déterminant possessif de la phrase : This is '+poss+' '+adj+' '+noun+'.':'Quel est le déterminant ? '+cap(art)+' '+adj+' '+noun+'.',a?poss:cap(art),[adj,noun,a?'is':'very']);break;
 case 9:{let name=['Emma','Tom','The robot','Emma and Tom','My brother and I'][k%5],pronoun=['She','He','It','They','We'][k%5],b=['is','is','is','are','are'][k%5];pick('Remplace le sujet : '+name+' '+b+' '+ing+' '+obj+'.',pronoun,['She','He','It','They','We'].filter(x=>x!==pronoun));break}
 case 10:if(a){pick('Choisis les deux articles selon le son initial : ___ '+noun+' and ___ '+noun2[0]+'.',art+' / '+noun2[2],['a / a','a / an','an / a','an / an'],'Le son initial détermine a ou an : '+art+' '+noun+', '+noun2[2]+' '+noun2[0]+'.')}else pick('Complète : ___ '+noun+' ('+trad+').',art,['a','an'],'Écoute le premier son de « '+noun+' ». '+(art==='an'?'Il commence par un son voyelle.':'Il commence par un son consonne.'));break;
 case 11:if(a)pick('Première mention, puis objet déjà identifié : I see ___ '+noun+'. ___ '+noun+' is '+adj+'.',art+' / the',['a / the','an / the','the / a','the / an']);else pick('On retrouve le même objet : I see '+art+' '+noun+'. ___ '+noun+' is '+adj+'.','The',['A','An']);break;
 case 12:{let qty=(k%5)+1;pick('Choisis le nom pour '+qty+' : '+qty+' ___ ( '+trad+' ).',qty===1?noun:plural,[noun,plural],'Un seul : '+noun+'. Plusieurs : '+plural+'.');break}
 case 13:{let vv=vocab.filter(x=>!['honest person'].includes(x[0]));let t=vv[(k+n*3+(a?15:0))%vv.length];typed('Écris le pluriel de « '+t[0]+' » : '+(2+k%7)+' éléments.',t[1]);break}
 case 14:{let [one,many]=irregular[k%irregular.length],qty=2+Math.floor(k/irregular.length)%5;typed('Transforme dans la scène : one '+one+' → '+qty+' ___.',many);break}
 case 15:order(a?'Construis une phrase complète : place l’adjectif devant le nom.':'Remets les mots dans l’ordre : un nom précédé d’un adjectif.',a?'The '+adj+' '+noun+' is here.':art+' '+adj+' '+noun);break;
 case 16:case 17:{let near=k%2===0,pluralMode=n===17;let key=pluralMode?(near?'These':'Those'):(near?'This':'That'),loc=near?'près de':'loin de',phrase=key+' '+(pluralMode?'are '+plural:'is '+art+' '+noun)+'.';if(a)order((pluralMode?'Les objets sont ':'L’objet est ')+loc+' la personne qui parle. Construis la phrase pour montrer '+trad+'.',phrase);else pick((pluralMode?'Les objets sont ':'L’objet est ')+loc+' la personne qui parle. Complète : ___ '+(pluralMode?'are '+plural:'is '+art+' '+noun)+'.',key,['This','That','These','Those']);break}
 case 18:pick('Le propriétaire est '+su+'. Complète : '+cap(pro)+' '+be+' holding ___ '+noun+'.',poss,['my','your','his','her','its','our','their'].filter(x=>x!==poss).slice(k%3,k%3+3));break;
 case 19:{let owner=['Emma','Tom','my brother','my sister','the teacher','the neighbour'][k%6];typed('Le/la '+trad+' appartient à '+owner+'. Écris le groupe anglais avec ’s.',owner+"'s "+noun);break}
 case 20:pick(a?'Complète la question : ___ '+lo(su)+' '+state+'?':su+' ___ '+state+'.',a?cap(be):be,a?['Am','Is','Are']:['am','is','are']);break;
 case 21:pick(su+' ___ '+art+' '+noun+'.',thirdPerson?'has':'have',['has','have','am','are']);break;
 case 22:{let able=k%2===0;pick((able?'La personne sait faire cette action.':'La personne ne sait pas faire cette action.')+' '+su+' ___ '+base+' '+obj+'.',able?'can':"can't",['can',"can't",'is']);break}
 case 23:{let many=k%2===0,qty=2+(k%5);if(a)order('Construis une phrase avec there is ou there are : '+(many?qty+' '+plural:'un seul '+noun)+' se '+(many?'trouvent':'trouve')+' ici.',(many?'There are '+qty+' '+plural:'There is '+art+' '+noun)+' here.');else pick('Il y a '+(many?qty+' '+plural:'un seul '+noun)+'. ___ '+(many?qty+' '+plural:art+' '+noun)+'.',many?'There are':'There is',['There is','There are','There am']);break}
 case 24:typed('Construis une phrase affirmative. Sujet : '+su+'. Action : '+fr+'. Complément anglais : '+obj+'. Verbe de base : '+base+'.'+(a?' Indique aussi « every Saturday ».':''),a?context:simple);break;
 case 25:order('Mets cette affirmation à la forme négative avec la forme complète : '+(a?context:simple),su+' '+neg+' '+base+' '+obj+(a?timeWord:'')+'.');break;
 case 26:order('Transforme en question : '+(a?context:simple),doWord+' '+lo(su)+' '+base+' '+obj+(a?timeWord:'')+'?');break;
 case 27:pick('___ '+lo(su)+' '+base+' '+obj+(a?timeWord:'')+'?',doWord,['Do','Does','Am','Is']);break;
 case 28:pick(su+' ___ '+base+' '+obj+(a?timeWord:'')+'.',contract,["don't","doesn't",'not','no']);break;
 case 29:{let key=be==='am'?"I'm":be==='are'?cap(pro)+"'re":cap(pro)+"'s";if(a)typed('Développe la contraction : '+key+' '+state+'.',cap(pro)+' '+be+' '+state+'.');else typed('Écris la forme contractée de : '+cap(pro)+' '+be+' '+state+'.',key+' '+state+'.');break}
 case 30:{let keys=['Who','Where','When','What','How','How many','How old','Why','Which','How much'],i=k%keys.length,key=keys[i],stem=['___ has '+art+' '+noun+'? (demande l’identité de la personne)','___ is the '+noun+'? (demande le lieu)','___ do you use the '+noun+'? (demande le moment)','___ is your favourite '+noun+'? (demande ce que c’est)','___ do you use the '+noun+'? (demande comment)','___ '+plural+' are there? (demande le nombre)','___ is the '+noun+'? (demande l’âge)','___ do you like the '+noun+'? (demande la raison)','___ '+noun+' do you prefer, this one or that one? (demande un choix)','___ is this '+noun+'? (demande le prix)'][i];pick('Complète la question : '+stem,key,keys.filter(x=>x!==key).slice(k%3,k%3+3));break}
 case 31:{let [pre,desc]=places[k%places.length],thing=movable[(k+(a?9:0))%movable.length];if(a){visual={pre:'next to',object:thing,target:pre};pick('Place the '+thing+' '+pre+' the box. Déplace l’objet avec les touches de position.',pre,places.map(x=>x[0]));mode='move'}else{visual={pre,object:thing};pick('Observe le dessin. The '+thing+' is ___ the box.',pre,places.map(x=>x[0]))}break}
 case 32:{let [pre,t]=time[k%time.length];pick('Complète cette information : '+su+' '+ver+' '+obj+' ___ '+t+'.',pre,['at','on','in']);break}
 case 33:{let freq=['toujours','souvent','parfois','jamais'][k%4],key=['always','often','sometimes','never'][k%4];pick('La personne fait cette action '+freq+'. '+su+' ___ '+ver+' '+obj+'.',key,['always','often','sometimes','never']);break}
 case 34:pick('Une habitude : '+su+' ___ '+obj+timeWord+'.',ver,[base,third,ing,past]);break;
 case 35:pick('Action en cours : '+su+' ___ '+obj+' now.',be+' '+ing,[be+' '+base,ver,be+' '+past]);break;
 case 36:{let now=k%2===0;pick(now?'Action en cours au moment où on parle : '+su+' ___ '+obj+' now.':'Habitude : '+su+' ___ '+obj+' every day.',now?be+' '+ing:ver,[be+' '+ing,ver]);break}
 case 37:pick('Action terminée hier : '+su+' ___ '+obj+' yesterday.',past,[base,third,ing],'Prétérit de '+base+' : '+past+'.');break;
 case 38:order('Annonce pour demain : utilise will et la base du verbe.',su+' will '+base+' '+obj+' tomorrow.');break;
 case 39:order('Exprime ce projet : utilise going to précédé de to be.',su+' '+be+' going to '+base+' '+obj+'.');break;
 case 40:{let negative=k%2===0;order('Donne '+(negative?'une consigne négative (Don’t…)':'une consigne affirmative')+' à quelqu’un : '+fr+'.',negative?"Don't "+base+' '+obj+'!':cap(base)+' '+obj+'!');break}
 case 41:{let i=a?k%5:k%2,[key,tr,meaning]=connects[i],p=['I have '+art+' '+noun+' ___ '+noun2[2]+' '+noun2[0]+'.','I like '+plural+' ___ I do not like '+noun2[1]+'.','I want '+art+' '+noun+' ___ I need it.','I cannot find the '+noun+', ___ I ask for help.','I put the '+noun+' away, ___ I close the box.'][i];pick('Complète avec le connecteur qui '+meaning+' : '+p,key,connects.map(x=>x[0]));break}
 case 42:{let [ad,comp]=adjectives[k%adjectives.length];pick('Complète avec le comparatif de « '+ad+' » : The first '+noun+' is ___ than the second one.',comp,[ad,'more '+ad,'the '+ad]);break}
 case 43:{let [ad,,sup]=adjectives[k%adjectives.length];pick('Parmi plusieurs éléments, le '+noun+' est le plus « '+ad+' ». It is the ___ '+noun+'.',sup,[ad,'more '+ad,'most '+ad]);break}
 case 44:{let negated=k%2===0,word=mass[k%mass.length];pick('Choisis some ou any : '+su+' '+(negated?neg+' have':thirdPerson?'has':'have')+' ___ '+word+'.',negated?'any':'some',['some','any']);break}
 case 45:{let countable=k%2===0,word=countable?noun:mass[k%mass.length];pick('Classe le nom « '+word+' » dans son sens ordinaire, sans parler de portions ou de récipients.',countable?'Countable':'Uncountable',['Countable','Uncountable']);break}
 case 46:typed(a?'Transforme en question : '+context:'Transforme en négation : '+simple,a?doWord+' '+lo(su)+' '+base+' '+obj+timeWord+'?':su+' '+neg+' '+base+' '+obj+'.',a?[]:[su+' '+contract+' '+base+' '+obj+'.']);break;
 case 47:case 50:case 51:{mode='free';prompt=n===47?'Enrichis cette phrase avec un détail utile : '+simple:n===50?'Écris une phrase autonome sur cette scène : '+fr+'. Objet disponible : '+noun+'.':'Invente un échange : une question sur '+fr+', puis une réponse appropriée.';if(a)prompt+=' Ajoute une précision et justifie ou développe ton idée, si cela a du sens.';answer=null;break}
 case 48:{let bad=thirdPerson?base:third;pick('Dans « '+su+' '+bad+' '+obj+'. », quel mot ou groupe faut-il corriger ?',bad,[su,obj,'Aucune erreur'],'Le verbe doit s’accorder avec le sujet.');break}
 case 49:{let bad=thirdPerson?base:third;typed('Corrige la phrase en gardant son sens : '+su+' '+bad+' '+obj+(a?timeWord:'')+'.',a?context:simple);break}
 }
 if(mode==='choice'||mode==='move'){choices=choices.filter(x=>x!==answer);let t=k%(choices.length+1);choices.splice(t,0,answer)}
 let audioText=answer||simple;
 if(n===10)audioText=a?art+' '+noun+' and '+noun2[2]+' '+noun2[0]+'.':art+' '+noun;
 if(n===11)audioText='I see '+art+' '+noun+'. The '+noun+' is '+adj+'.';
 if(n===20)audioText=a?cap(be)+' '+lo(su)+' '+state+'?':su+' '+be+' '+state+'.';
 if(n===21)audioText=su+' '+(thirdPerson?'has':'have')+' '+art+' '+noun+'.';
 if(n===27)audioText=doWord+' '+lo(su)+' '+base+' '+obj+'?';
 if(n===28)audioText=su+' '+contract+' '+base+' '+obj+'.';
 if(n===31)audioText=a?'Place the '+visual.object+' '+answer+' the box.':'The '+visual.object+' is '+answer+' the box.';
 return {audioText,id:'058I-'+pad(n)+'-'+track+'-'+phase+'-'+pad(k),n,track,phase,mode,prompt,answer,choices,explain,visual,modelParts,alternatives,example:simple};
}
const lessons=[];
for(let n=1;n<=51;n++)for(const track of ['S','A']){
 if(track==='S'&&advancedOnly.has(n))continue;
 let [title,world,lesson,example]=rows[n-1],free=[47,50,51].includes(n),size=track==='S'?14:13,prereq=advancedOnly.has(n)?([14].includes(n)?13:[19].includes(n)?18:[32,33].includes(n)?31:[35,36,37,38,39].includes(n)?34:[42,43].includes(n)?15:12):n;
 const build=(phase,start,count)=>Array.from({length:count},(_,i)=>question(n,track,start+i,phase));
 const guided=build('guided',0,7),practice=build('practice',7,size-7),banks=[0,1,2].map(b=>build('evaluation'+b,size+b*(free?4:10),free?4:10)),remedy=build('remedy',size+(free?12:30),4);
 lessons.push({id:'058I-'+pad(n)+'-'+track,n,track,title,world,lesson,example,advancedOnly:advancedOnly.has(n),prereq:'058I-'+pad(prereq)+'-S',objective:!free,guided,practice,banks,remedy});
}
const out={worlds,icons,lessons};if(typeof module!=='undefined'&&module.exports)module.exports=out;else root.MRANG058I_DATA=out;
})(typeof window==='undefined'?globalThis:window);
