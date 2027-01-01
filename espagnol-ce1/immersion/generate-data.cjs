/* MR-ESP-062J. Original texts, author-designed pedagogical prompts, original instrumental motifs. */
const fs=require('node:fs'),path=require('node:path');
let seed=6220;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const units=[];
const q=(icon,es,fr,prompt,answer,wrong1,wrong2)=>({icon,es,fr,prompt,answer,choices:shuffle([answer,wrong1,wrong2])});
const r=(icon,es,fr,prompt,answer,meaning,wrong1,wrong2)=>({...q(icon,es,fr,prompt,answer,wrong1,wrong2),meaning});
const c=(icon,es,fr)=>({icon,es,fr});
function add(period,track,kind,title,es,icon,items,notes=[]){const slot={story:0,role:1,rhythm:2}[kind],id='ESP-J'+period+'-'+track+'-'+kind;units.push({id,period,track,kind,title,es,icon,themeIds:[1,2].map(n=>'ESP-T'+String((period-1)*6+slot*2+n).padStart(2,'0')),items:items.map((x,i)=>({...x,id:id+'-'+(i+1)})),notes})}
// Three picture-supported scenes per original story, not exam or translation drill.
add(1,'S','story','Un nouvel ami','Un nuevo amigo','👋',[
 q('👧','Hola. Me llamo Ana.','Bonjour. Je m’appelle Ana.','Comment s’appelle la fille ?','Ana','Lina','Sara'),
 q('👦','Hola. Me llamo Leo.','Bonjour. Je m’appelle Leo.','Comment s’appelle le garçon ?','Leo','Pablo','David'),
 q('👋','Ana dice: «Hasta luego, Leo».','Ana dit : « À plus tard, Leo. »','Que dit Ana pour prendre congé ?','À plus tard','Merci','Bonne nuit')]);
add(1,'A','story','La rencontre au parc','Un encuentro en el parque','🌳',[
 q('🌳','Es por la mañana. Lina ve a Mateo en el parque.','C’est le matin. Lina voit Mateo au parc.','Quand se rencontrent-ils ?','Le matin','Le soir','À minuit'),
 q('💬','Lina pregunta: «¿Cómo te llamas?». «Me llamo Mateo».','Lina demande son prénom. Mateo se présente.','Quelle information Lina apprend-elle ?','Son prénom','Son âge','Son sport'),
 q('🤝','Mateo dice: «Mucho gusto». Lina sonríe. Son nuevos amigos.','Mateo dit « Enchanté ». Lina sourit. Ils sont de nouveaux amis.','Que signifie « Mucho gusto » ici ?','Enchanté','Au revoir','Pardon')]);
add(1,'S','role','Comment vas-tu ?','¿Cómo estás?','😊',[
 r('🙂','¿Cómo estás?','Comment vas-tu ?','Tu vas bien. Réponds.','Estoy bien.','Je vais bien.','Tengo siete años.','Adiós.'),
 r('🎂','¿Cuántos años tienes?','Quel âge as-tu ?','Tu as sept ans.','Tengo siete años.','J’ai sept ans.','Estoy cansado.','Tengo dos años.'),
 r('😴','¿Cómo estás?','Comment vas-tu ?','Tu es fatigué (un garçon).','Estoy cansado.','Je suis fatigué.','Estoy contento.','Tengo ocho años.')]);
add(1,'A','role','Une visite à la fête','Una visita a la fiesta','🎂',[
 r('🎈','¿Cuántos años tienes hoy?','Quel âge as-tu aujourd’hui ?','Tu as huit ans.','Tengo ocho años.','J’ai huit ans.','Tengo seis años.','Estoy bien.'),
 r('😢','¿Cómo estás, Lucía?','Comment vas-tu, Lucía ?','Tu es une fille, tu es triste.','Estoy triste.','Je suis triste.','Estoy contenta.','Tengo diez años.'),
 r('🤗','¿Estás más tranquila?','Es-tu plus calme ?','Oui, tu es plus calme (une fille).','Sí, estoy tranquila.','Oui, je suis calme.','No, tengo tres años.','Sí, estoy enfadada.')]);
add(1,'S','rhythm','Les couleurs à l’école','Colores en clase','🎨',[
 c('🔴','Rojo, rojo. Mira.','Rouge, rouge. Regarde.'),c('🔵','Azul, azul. Escucha.','Bleu, bleu. Écoute.'),c('🟢','Verde, verde. Repite.','Vert, vert. Répète.')],[[62,.4],[65,.25],[64,.45],[67,.35],[62,.65],[66,.4],[64,.25],[60,.7]]);
add(1,'A','rhythm','Le petit artiste','El pequeño artista','🖍️',[
 c('🟡','Un círculo amarillo.','Un cercle jaune.'),c('⬛','Un cuadrado negro.','Un carré noir.'),c('🔺','Mira: un triángulo rojo.','Regarde : un triangle rouge.')],[[64,.35],[67,.55],[63,.25],[66,.4],[69,.55],[65,.3],[67,.3],[61,.6]]);
add(2,'S','story','Chez grand-mère','En casa de mi abuela','👵',[
 q('👵','Hola, abuela.','Bonjour, grand-mère.','Qui est salué ?','Grand-mère','Un frère','Un ami'),
 q('🙌','Mira: dibujo dos manos.','Regarde : je dessine deux mains.','Qu’est-ce qui est dessiné ?','Les mains','Les yeux','Les pieds'),
 q('🤗','Mi abuela sonríe.','Ma grand-mère sourit.','Que fait grand-mère ?','Elle sourit','Elle dort','Elle court')]);
add(2,'A','story','Le dessin de famille','El dibujo de la familia','🖼️',[
 q('🖍️','Sara dibuja a su mamá y a su hermano.','Sara dessine sa maman et son frère.','Qui dessine-t-elle ?','Sa mère et son frère','Son père et sa sœur','Ses deux amis'),
 q('👁️','Dibuja los ojos y la boca con cuidado.','Elle dessine soigneusement les yeux et la bouche.','Quelles parties du visage dessine-t-elle ?','Les yeux et la bouche','Les oreilles et le nez','Les bras et les jambes'),
 q('😊','Su hermano mira el dibujo y sonríe.','Son frère regarde le dessin et sourit.','Comment réagit son frère ?','Il sourit','Il ferme les yeux et dort','Il part en courant')]);
add(2,'S','role','Un goûter avec les animaux','La merienda','🐶',[
 r('🐶','¿Qué animal es?','Quel animal est-ce ?','Tu vois un chien.','Es un perro.','C’est un chien.','Es un gato.','Es una vaca.'),
 r('🍎','¿Qué quieres comer?','Que veux-tu manger ?','Tu voudrais une pomme.','Quiero una manzana.','Je voudrais une pomme.','Quiero una pera.','Quiero agua.'),
 r('🥛','¿Qué quieres beber?','Que veux-tu boire ?','Tu voudrais du lait.','Leche, por favor.','Du lait, s’il te plaît.','Pan, por favor.','Un gato, por favor.')]);
add(2,'A','role','Au refuge animalier','En el refugio de animales','🐦',[
 r('🐦','¿Qué animal está aquí?','Quel animal est ici ?','Un oiseau est ici.','Hay un pájaro.','Il y a un oiseau.','Hay un conejo.','Hay queso.'),
 r('🐰','¿Qué come el conejo en el dibujo?','Que mange le lapin sur le dessin ?','Il mange une carotte.','Come una zanahoria.','Il mange une carotte.','Come arroz.','Bebe leche.'),
 r('🍐','¿Quieres una pera o una manzana?','Veux-tu une poire ou une pomme ?','Choisis une poire.','Una pera, por favor.','Une poire, s’il te plaît.','Una manzana, por favor.','No veo un conejo.')]);
add(2,'S','rhythm','Dans ma chambre','En mi dormitorio','🏠',[
 c('👕','Mi camiseta.','Mon tee-shirt.'),c('🛏️','Mi cama.','Mon lit.'),c('👟','Mis zapatos.','Mes chaussures.')],[[60,.5],[64,.25],[62,.25],[65,.6],[63,.25],[68,.4],[65,.25],[62,.65]]);
add(2,'A','rhythm','Je retrouve mes affaires','Encuentro mi ropa','👟',[
 c('👟','Los zapatos están debajo de la cama.','Les chaussures sont sous le lit.'),c('🧢','La gorra está encima de la silla.','La casquette est sur la chaise.'),c('👕','La camiseta está aquí.','Le tee-shirt est ici.')],[[65,.3],[68,.45],[64,.3],[62,.6],[67,.35],[66,.25],[63,.3],[60,.75]]);
add(3,'S','story','Le lundi ensoleillé','Un lunes de sol','☀️',[
 q('📅','Hoy es lunes.','Aujourd’hui, c’est lundi.','Quel jour sommes-nous ?','Lundi','Jeudi','Dimanche'),
 q('🌞','Hace calor.','Il fait chaud.','Quel temps fait-il ?','Il fait chaud','Il fait froid','Il neige'),
 q('🌧️','Mañana llueve.','Demain, il pleut.','Que prévoit-on pour demain ?','De la pluie','Du soleil','De la neige')]);
add(3,'A','story','Un samedi de neige','Un sábado de nieve','❄️',[
 q('📅','Hoy es sábado. En el pueblo hace frío.','Aujourd’hui, c’est samedi. Il fait froid dans le village.','Quel jour fait-il froid ?','Samedi','Lundi','Vendredi'),
 q('❄️','Empieza a nevar. Nora mira por la ventana.','Il commence à neiger. Nora regarde par la fenêtre.','Que voit-elle ?','La neige','Le soleil brûlant','Un orage de sable'),
 q('🌤️','El domingo sale el sol. Nora pasea con su familia.','Le dimanche, le soleil revient. Nora se promène avec sa famille.','Que font-ils dimanche ?','Une promenade','Un match de basket','Ils dorment toute la journée')]);
add(3,'S','role','Ma matinée','Mi mañana','⏰',[
 r('🕖','¿Qué hora es?','Quelle heure est-il ?','Il est sept heures.','Son las siete.','Il est sept heures.','Son las ocho.','Es lunes.'),
 r('🥣','¿Qué haces por la mañana?','Que fais-tu le matin ?','Tu prends ton petit-déjeuner.','Desayuno.','Je prends mon petit-déjeuner.','Ceno.','Me acuesto.'),
 r('🏫','¿Adónde vas?','Où vas-tu ?','Tu vas à l’école.','Voy al colegio.','Je vais à l’école.','Voy al mercado.','Leo un libro.')]);
add(3,'A','role','Raconter ma journée','Mi día','🕘',[
 r('🕗','¿A qué hora desayunas?','À quelle heure déjeunes-tu le matin ?','Tu déjeunes à huit heures.','Desayuno a las ocho.','Je prends mon petit-déjeuner à huit heures.','Ceno a las ocho.','Desayuno a las siete.'),
 r('📚','¿Qué haces por la tarde?','Que fais-tu l’après-midi ?','Tu lis un livre.','Leo un libro.','Je lis un livre.','Me levanto.','Voy a dormir.'),
 r('🌙','¿Qué haces por la noche antes de dormir?','Que fais-tu le soir avant de dormir ?','Tu te couches.','Me acuesto.','Je me couche.','Me levanto.','Desayuno.')]);
add(3,'S','rhythm','Bouger en espagnol','¡A movernos!','🏀',[
 c('🏀','Me gusta el baloncesto.','J’aime le basket.'),c('🥋','Me gusta el judo.','J’aime le judo.'),c('⚽','Prefiero el fútbol.','Je préfère le football.')],[[63,.35],[67,.25],[65,.45],[70,.6],[66,.25],[64,.4],[62,.35],[65,.7]]);
add(3,'A','rhythm','Nos différentes passions','Nuestros gustos','🎵',[
 c('🏊','Me gusta nadar.','J’aime nager.'),c('🎨','Prefiero dibujar.','Je préfère dessiner.'),c('🎤','No me gusta correr, me encanta cantar.','Je n’aime pas courir, j’adore chanter.')],[[67,.4],[64,.2],[69,.5],[66,.4],[62,.5],[65,.25],[61,.3],[63,.65]]);
add(4,'S','story','Une sortie en bus','Un paseo en autobús','🚌',[
 q('🚌','Voy en autobús.','Je vais en bus.','Comment se déplace-t-on ?','En bus','En train','À vélo'),
 q('📚','Aquí está la biblioteca.','Voici la bibliothèque.','Quel lieu est montré ?','La bibliothèque','Le parc','Le musée'),
 q('🌳','Después voy al parque.','Ensuite, je vais au parc.','Où va-t-on ensuite ?','Au parc','À la boulangerie','À l’hôpital')]);
add(4,'A','story','Le billet pour le musée','El billete para el museo','🎫',[
 q('🚉','Daniel va a la estación con su padre. Tienen dos billetes.','Daniel va à la gare avec son père. Ils ont deux billets.','Combien de billets ont-ils ?','Deux','Un','Trois'),
 q('🚆','Viajan en tren hasta la ciudad.','Ils voyagent en train jusqu’à la ville.','Quel transport empruntent-ils ?','Le train','Le bateau','L’avion'),
 q('🏛️','El museo está cerca de la estación. Caminan hasta allí.','Le musée est près de la gare. Ils y vont à pied.','Où est le musée ?','Près de la gare','Dans le train','Très loin de la gare')]);
add(4,'S','role','Au marché','En el mercado','🛍️',[
 r('↗️','¿Dónde está la tienda?','Où se trouve le magasin ?','Il est à droite.','A la derecha.','À droite.','A la izquierda.','Muy lejos.'),
 r('🍐','¿Qué quieres comprar?','Que veux-tu acheter ?','Tu veux deux poires.','Dos peras, por favor.','Deux poires, s’il te plaît.','Tres peras, por favor.','Dos manzanas, por favor.'),
 r('💶','¿Cuánto cuesta?','Combien ça coûte ?','Ça coûte un euro.','Un euro.','Un euro.','Dos euros.','Un kilo.')]);
add(4,'A','role','Une demande de chemin','Preguntar el camino','🗺️',[
 r('📚','¿Dónde está la biblioteca?','Où est la bibliothèque ?','Elle est près du parc.','Está cerca del parque.','Elle est près du parc.','Está lejos del parque.','Cuesta dos euros.'),
 r('⬅️','¿Giro a la derecha?','Je tourne à droite ?','Non, tourne à gauche.','No, a la izquierda.','Non, à gauche.','Sí, a la derecha.','No, dos euros.'),
 r('🛍️','Las dos manzanas cuestan dos euros. ¿Cuánto cuestan?','Les deux pommes coûtent deux euros. Combien coûtent-elles ?','Réponds au prix annoncé.','Cuestan dos euros.','Elles coûtent deux euros.','Cuestan tres euros.','Cuestan un euro.')]);
add(4,'S','rhythm','À table, ensemble','A la mesa','🍽️',[
 c('🥣','Una sopa, por favor.','Une soupe, s’il vous plaît.'),c('🥤','Un zumo, por favor.','Un jus, s’il vous plaît.'),c('🤝','Muchas gracias.','Merci beaucoup.')],[[62,.3],[66,.45],[63,.3],[67,.6],[65,.2],[61,.35],[64,.4],[60,.65]]);
add(4,'A','rhythm','Une table pour tous','Una mesa para todos','🪑',[
 c('🍗','Quiero pollo y una ensalada.','Je voudrais du poulet et une salade.'),c('🤝','¿Me ayudas, por favor?','Tu m’aides, s’il te plaît ?'),c('🙂','Claro. Comemos juntos.','Bien sûr. Nous mangeons ensemble.')],[[68,.35],[64,.5],[66,.2],[62,.5],[65,.45],[70,.25],[67,.35],[63,.65]]);
add(5,'S','story','Mon carnet de voyage','Mi cuaderno de viaje','🌍',[
 q('🗺️','Vivo en Francia.','J’habite en France.','Dans quel pays habite le personnage ?','France','Espagne','Mexique'),
 q('🌊','Veo el mar.','Je vois la mer.','Quel paysage voit-il ?','La mer','La montagne','La forêt'),
 q('🌳','Hay un árbol. Cuido la naturaleza.','Il y a un arbre. Je prends soin de la nature.','Que veut-il protéger ?','La nature','Un trophée','Un vélo')]);
add(5,'A','story','Le carnet de Sofia','El cuaderno de Sofía','🌿',[
 q('🌍','Sofía vive en Francia. Su amiga vive en Colombia.','Sofía habite en France. Son amie vit en Colombie.','Où vit son amie ?','En Colombie','En Espagne','En France'),
 q('🏞️','Por videollamada, miran fotos de un río y una montaña.','En appel vidéo, elles regardent des photos d’une rivière et d’une montagne.','Quels paysages découvrent-elles ?','Une rivière et une montagne','Une plage et un musée','Une ville et un stade'),
 q('♻️','Después, Sofía recoge un papel del suelo y lo pone en una papelera.','Ensuite, Sofía ramasse un papier et le met à la poubelle.','Que fait Sofía pour la nature ?','Elle ramasse un déchet','Elle laisse le papier au sol','Elle gaspille l’eau')]);
add(5,'S','role','Un anniversaire et un livre','Un cumpleaños y un cuento','🎁',[
 r('🎂','Hoy es mi cumpleaños.','C’est mon anniversaire aujourd’hui.','Souhaite un bon anniversaire.','¡Feliz cumpleaños!','Joyeux anniversaire !','Hasta mañana.','Buenos días.'),
 r('🎁','¿Qué regalo hay aquí?','Quel cadeau est ici ?','Tu vois un conte, un livre d’histoires.','Un cuento.','Un conte.','Una tarta.','Un balón.'),
 r('📖','¿Quieres leer conmigo?','Veux-tu lire avec moi ?','Accepte.','Sí, quiero leer.','Oui, je veux lire.','No quiero leer.','Tengo ocho años.')]);
add(5,'A','role','Créer une histoire ensemble','Creamos un cuento','📚',[
 r('🎈','¿Qué celebramos hoy?','Que fêtons-nous aujourd’hui ?','C’est l’anniversaire de Lina.','El cumpleaños de Lina.','L’anniversaire de Lina.','El lunes de Lina.','El museo de Lina.'),
 r('🗝️','¿Qué encuentra el personaje?','Que trouve le personnage ?','Il trouve une clé.','Encuentra una llave.','Il trouve une clé.','Encuentra una tarta.','Encuentra un vaso.'),
 r('🤝','¿Cómo termina el cuento?','Comment se termine le conte ?','Les amis partagent le trésor.','Los amigos comparten el tesoro.','Les amis partagent le trésor.','Los amigos esconden la tarta.','El personaje se va solo.')]);
add(5,'S','rhythm','Mon petit projet','Mi presentación','✨',[
 c('👋','Me llamo Leo.','Je m’appelle Leo.'),c('🏀','Mi deporte favorito es el baloncesto.','Mon sport préféré est le basket.'),c('🧑‍🍳','Quiero ser cocinero.','Je voudrais être cuisinier.')],[[61,.35],[65,.5],[62,.25],[68,.4],[64,.45],[67,.3],[63,.3],[60,.65]]);
add(5,'A','rhythm','Les métiers qui me plaisent','Los oficios que me gustan','🧑‍🔬',[
 c('🧑‍🔬','Me gusta aprender. Quiero ser científica.','J’aime apprendre. Je voudrais être scientifique.'),c('🧑‍🚒','Mi amigo quiere ser bombero.','Mon ami voudrait être pompier.'),c('👋','Presentamos nuestros sueños. ¡Hasta pronto!','Nous présentons nos rêves. À bientôt !')],[[66,.3],[69,.45],[65,.3],[62,.5],[68,.35],[64,.4],[67,.25],[61,.7]]);
// Guided items are not graded examinations; randomisation still avoids patterns.
for(const u of units){if(u.items.length!==3)throw Error(u.id);if(u.kind==='rhythm')continue;for(let i=0;i<100;i++){u.items=u.items.map(q=>({...q,choices:shuffle(q.choices)}));const order=u.items.map(q=>q.choices.indexOf(q.answer));if(new Set(order).size>1&&!(order[0]===order[2]&&order[0]!==order[1])&&order.join('')!=='012'&&order.join('')!=='210')break}}
const data={units,periods:[1,2,3,4,5]};fs.writeFileSync(path.join(__dirname,'data.js'),'/* MR-ESP-062J – œuvres et motifs originaux. */\nwindow.MRESP062J_DATA='+JSON.stringify(data,null,1)+';\n');
