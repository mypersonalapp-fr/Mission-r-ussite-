/* MR-ESP-062K — 20 discoveries, primary source IDs; text originally written for CE1. */
const fs=require('node:fs'),path=require('node:path');
const sources={
 m49:{title:'Nations Unies · régions géographiques',url:'https://unstats.un.org/unsd/methodology/m49/'},
 cerv:{title:'Instituto Cervantes · langues officielles et diversité',url:'https://cvc.cervantes.es/Lengua/anuario/anuario_24/moreno-alvarez/cuadros.htm'},
 patios:{title:'UNESCO · patios de Cordoue',url:'https://ich.unesco.org/es/RL/fiesta-de-los-patios-de-cordoba-00846'},
 mexico:{title:'UNESCO · cuisine traditionnelle mexicaine',url:'https://ich.unesco.org/en/RL/traditional-mexican-cuisine-community-family-and-communal-00400'},
 cartagena:{title:'UNESCO · Carthagène, port et fortifications',url:'https://whc.unesco.org/en/list/285/'},
 marimba:{title:'UNESCO · marimba de Colombie et d’Équateur',url:'https://ich.unesco.org/es/RL/la-musica-de-marimba-y-los-cantos-y-bailes-tradicionales-01099'},
 peru:{title:'UNESCO · sanctuaire historique du Machu Picchu',url:'https://whc.unesco.org/en/list/274/'},
 tango:{title:'UNESCO · le tango, Argentine et Uruguay',url:'https://ich.unesco.org/es/RL/el-tango-00258'},
 chile:{title:'UNESCO · Humberstone et Santa Laura',url:'https://whc.unesco.org/en/list/1178/'},
 costa:{title:'UNESCO · aire de conservation Guanacaste',url:'https://whc.unesco.org/en/list/928/'},
 dom:{title:'UNESCO · musique et danse du merengue',url:'https://ich.unesco.org/en/RL/music-and-dance-of-the-merengue-in-the-dominican-republic-01162'},
 bioko:{title:'UNESCO · réserve de biosphère de l’île de Bioko',url:'https://www.unesco.org/en/mab/isla-de-bioko'},
 guinea:{title:'Instituto Cervantes · multilinguisme de Guinée équatoriale',url:'https://cvc.cervantes.es/lengua/anuario/anuario_24/bibang-larre/p03.htm'},
 guineal:{title:'Instituto Cervantes · usage des langues en Guinée équatoriale',url:'https://cvc.cervantes.es/lengua/anuario/anuario_24/bibang-larre/p04.htm'},
 colectivo:{title:'ASALE · colectivo, Diccionario de americanismos',url:'https://www.asale.org/damer/colectivo'},
 bus:{title:'RAE / ASALE · autobús, Diccionario del estudiante',url:'https://temporalweb.asale.org/diccionario-estudiante/autob%C3%BAs'}
};
let seed=6221;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const units=[];
const q=(icon,fact,es,fr,prompt,answer,w1,w2,refs)=>({icon,fact,es,fr,prompt,answer,choices:shuffle([answer,w1,w2]),refs});
function add(period,slot,track,country,esCountry,region,flag,title,items){const base='ESP-K'+period+slot,id=base+'-'+track;units.push({id,base,period,slot,track,country,esCountry,region,flag,title,items:items.map((x,i)=>({...x,id:id+'-'+(i+1)}))});}
add(1,1,'S','Espagne','España','Europe','🇪🇸','Un voyage en Espagne',[
 q('🗺️','L’Espagne est un pays d’Europe, comme la France.','España.','Espagne.','Sur quel continent se trouve l’Espagne ?','Europe','Afrique','Océanie',['m49']),
 q('👋','L’espagnol est une des langues parlées en Espagne.','¡Hola!','Bonjour !','Quelle expression espagnole sert à saluer ?','Hola','Merci','Au revoir',['cerv']),
 q('🌎','On parle aussi espagnol dans plusieurs pays d’Amérique et en Guinée équatoriale.','Muchas lenguas.','Beaucoup de langues.','L’espagnol est-il parlé uniquement en Espagne ?','Non, aussi dans d’autres pays','Oui, seulement en Espagne','Oui, seulement en France',['cerv'])]);
add(1,1,'A','Espagne','España','Europe','🇪🇸','Les patios de Cordoue',[
 q('🌼','À Cordoue, des habitants décorent des cours intérieures avec des plantes.','Un patio con flores.','Une cour avec des fleurs.','Que décorent les habitants ?','Des cours intérieures','Des bateaux','Des avions',['patios']),
 q('🪴','Des familles et voisins préparent les cours ensemble.','Las flores.','Les fleurs.','Que trouve-t-on dans ces patios ?','Des plantes et des fleurs','De la neige','Des poissons océaniques',['patios']),
 q('🤝','Ce savoir-faire est surtout associé à la ville de Cordoue ; chaque famille a ses habitudes.','Juntos.','Ensemble.','Est-ce que tous les Espagnols vivent dans des patios ?','Non, les habitudes varient','Oui, tous vivent pareil','Oui, tous décorent comme à Cordoue',['patios'])]);
add(1,2,'S','Mexique','México','Amérique','🇲🇽','Bonjour le Mexique',[
 q('🗺️','Le Mexique se situe en Amérique.','México.','Mexique.','Sur quel continent se trouve le Mexique ?','Amérique','Europe','Afrique',['m49']),
 q('👋','L’espagnol est parlé au Mexique, parmi d’autres langues.','Buenos días.','Bonjour (le matin).','Peut-on entendre « Buenos días » au Mexique ?','Oui','Non, jamais','Seulement en Espagne',['cerv']),
 q('🌽','Le maïs est un aliment important dans des cuisines mexicaines.','El maíz.','Le maïs.','Quel aliment avons-nous découvert ?','Le maïs','La pomme','Le fromage',['mexico'])]);
add(1,2,'A','Mexique','México','Amérique','🇲🇽','De la ferme à la table',[
 q('🌽','Au Mexique, des familles cultivent le maïs et des haricots.','El maíz y los frijoles.','Le maïs et les haricots.','Qu’est-ce qui est cultivé ?','Du maïs et des haricots','Des pierres','Des crayons',['mexico']),
 q('🫓','Certaines tortillas mexicaines sont préparées avec du maïs.','Una tortilla de maíz.','Une tortilla de maïs.','De quoi est faite cette tortilla ?','Maïs','Poisson','Pomme',['mexico']),
 q('🍅','La cuisine traditionnelle utilise aussi plusieurs sortes de légumes, comme la tomate et la courge.','El tomate.','La tomate.','Quel légume est cité ?','La tomate','La banane','Le melon',['mexico'])]);
add(2,1,'S','Colombie','Colombia','Amérique du Sud','🇨🇴','Un port en Colombie',[
 q('🗺️','La Colombie est un pays d’Amérique du Sud.','Colombia.','Colombie.','Dans quelle partie du monde se trouve la Colombie ?','Amérique du Sud','Europe du Nord','Afrique centrale',['m49']),
 q('🚢','Carthagène des Indes est une ville portuaire au bord de la mer des Caraïbes.','El mar.','La mer.','Où se trouve ce port ?','Au bord de la mer','Au milieu d’un désert','Sur une planète',['cartagena']),
 q('🧱','De grandes murailles font partie du patrimoine de la vieille ville.','La ciudad.','La ville.','Que voit-on dans la vieille ville ?','Des murailles','Des glaciers','Des fusées',['cartagena'])]);
add(2,1,'A','Colombie et Équateur','Colombia y Ecuador','Amérique du Sud','🇨🇴 🇪🇨','Un instrument partagé',[
 q('🪵','Dans des communautés du Pacifique sud colombien et d’Esmeraldas en Équateur, on joue de la marimba.','La marimba.','La marimba.','Quels pays partagent cette tradition ?','Colombie et Équateur','Espagne et France','Pérou et Chili',['marimba']),
 q('🎶','La marimba traditionnelle comporte des lames en bois que l’on frappe.','La madera.','Le bois.','Comment produit-on le son ?','En frappant des lames de bois','En soufflant dans un tube','En pinçant des cordes',['marimba']),
 q('🤝','Les familles transmettent la musique et la danse entre générations.','La familia.','La famille.','Pourquoi transmettre un savoir-faire ?','Pour le partager et le conserver','Pour interdire toute autre musique','Pour obliger tous à jouer pareil',['marimba'])]);
add(2,2,'S','Pérou','Perú','Amérique du Sud','🇵🇪','Une ville dans les montagnes',[
 q('🗺️','Le Pérou est un pays d’Amérique du Sud.','Perú.','Pérou.','Sur quel continent se trouve le Pérou ?','Amérique du Sud','Afrique','Europe',['m49']),
 q('⛰️','Le Machu Picchu est un ancien site au milieu des montagnes des Andes.','La montaña.','La montagne.','Dans quel paysage se trouve le site ?','Des montagnes','Une ville sous la mer','Une plaine de glace',['peru']),
 q('🪨','On peut y voir des constructions de pierre héritées des Incas.','La piedra.','La pierre.','Quel matériau voit-on dans les bâtiments ?','La pierre','Le plastique','Le carton',['peru'])]);
add(2,2,'A','Pérou','Perú','Amérique du Sud','🇵🇪','Les Andes et le patrimoine',[
 q('🏔️','Le Machu Picchu se trouve dans les Andes, près de la zone amazonienne.','Los Andes.','Les Andes.','Quel nom portent ces montagnes ?','Les Andes','Les Alpes','Les Pyrénées',['peru']),
 q('🏘️','Les Incas ont construit leur cité sur des pentes en utilisant des matériaux du lieu.','Una ciudad antigua.','Une ville ancienne.','Quel peuple a laissé cette cité ?','Les Incas','Les Romains','Les Vikings',['peru']),
 q('🌿','Le sanctuaire protège à la fois un ancien site humain et un paysage naturel.','Cuidar la naturaleza.','Prendre soin de la nature.','Que protège-t-on ?','Le site et la nature','Seulement un parking','Seulement une enseigne',['peru'])]);
add(3,1,'S','Argentine','Argentina','Amérique du Sud','🇦🇷','Un voyage en Argentine',[
 q('🗺️','L’Argentine se situe en Amérique du Sud.','Argentina.','Argentine.','Dans quelle région se trouve l’Argentine ?','Amérique du Sud','Asie orientale','Europe',['m49']),
 q('🎶','Le tango est une forme de musique et de danse connue en Argentine et en Uruguay.','La música.','La musique.','Quel art avons-nous découvert ?','Le tango','Le judo','Le dessin',['tango']),
 q('🤝','Des musiciens, danseurs et enseignants transmettent cette tradition.','Bailar.','Danser.','Quel mot espagnol veut dire danser ?','Bailar','Comer','Dormir',['tango'])]);
add(3,1,'A','Argentine et Uruguay','Argentina y Uruguay','Amérique du Sud','🇦🇷 🇺🇾','Le tango : une histoire partagée',[
 q('🌆','Le tango urbain s’est développé notamment à Buenos Aires et Montevideo.','Dos ciudades.','Deux villes.','De quelles villes parle-t-on ?','Buenos Aires et Montevideo','Paris et Madrid','Lima et Bogota',['tango']),
 q('🎼','Des personnes d’origines différentes ont contribué à cette tradition musicale et dansée.','La diversidad.','La diversité.','D’où vient cette richesse ?','De plusieurs influences culturelles','D’une seule personne','D’un seul instrument inventé hier',['tango']),
 q('🗣️','Le tango s’est répandu dans d’autres pays et a changé avec le temps.','La música viaja.','La musique voyage.','Une tradition peut-elle évoluer ?','Oui, avec de nouvelles rencontres','Non, jamais','Seulement si elle disparaît',['tango'])]);
add(3,2,'S','Chili','Chile','Amérique du Sud','🇨🇱','Un paysage très sec',[
 q('🗺️','Le Chili se situe en Amérique du Sud.','Chile.','Chili.','Dans quelle partie du monde se trouve le Chili ?','Amérique du Sud','Afrique','Europe',['m49']),
 q('🏜️','Dans le nord du Chili, certaines régions sont extrêmement sèches.','El desierto.','Le désert.','Quel paysage découvrons-nous ?','Un désert','Une forêt enneigée','Un océan',['chile']),
 q('🚂','À Humberstone et Santa Laura, d’anciens sites de travail étaient reliés par le chemin de fer.','El tren.','Le train.','Quel transport reliait ces lieux ?','Le train','Le sous-marin','La fusée',['chile'])]);
add(3,2,'A','Chili','Chile','Amérique du Sud','🇨🇱','Des métiers au milieu du désert',[
 q('🏜️','Humberstone et Santa Laura sont des témoins d’un ancien travail industriel dans une région désertique chilienne.','El trabajo.','Le travail.','De quoi ces sites témoignent-ils ?','D’anciens métiers industriels','D’un parc d’attractions moderne','D’une station spatiale',['chile']),
 q('🚂','Les ouvriers de différents lieux étaient reliés par des voies ferrées.','La vía del tren.','La voie ferrée.','Qu’est-ce qui reliait les sites ?','Le chemin de fer','Une piste de ski','Des ponts flottants',['chile']),
 q('🧱','On préserve aujourd’hui les traces de ces bâtiments pour garder en mémoire leur histoire.','La historia.','L’histoire.','Pourquoi conserve-t-on ces bâtiments ?','Pour connaître le passé','Pour les effacer de l’histoire','Pour en faire des objets jetables',['chile'])]);
add(4,1,'S','Costa Rica','Costa Rica','Amérique centrale','🇨🇷','Un refuge pour la nature',[
 q('🗺️','Le Costa Rica se situe en Amérique centrale.','Costa Rica.','Costa Rica.','Où se situe le Costa Rica ?','Amérique centrale','Europe','Afrique australe',['m49']),
 q('🌳','Guanacaste est une aire de protection de la nature au Costa Rica.','El bosque.','La forêt.','Que protège cette aire ?','Des milieux naturels','Seulement des voitures','Des immeubles de bureaux',['costa']),
 q('🐦','On y protège des plantes et des animaux, y compris des espèces rares.','Los animales.','Les animaux.','Quels êtres vivants sont protégés ?','Des plantes et des animaux','Des téléphones','Des jouets',['costa'])]);
add(4,1,'A','Costa Rica','Costa Rica','Amérique centrale','🇨🇷','Plusieurs forêts dans un même lieu',[
 q('🌵','Guanacaste comporte notamment des forêts tropicales sèches.','El bosque seco.','La forêt sèche.','Quel milieu particulier trouve-t-on là ?','Une forêt sèche','Une banquise','Un désert de sel uniquement',['costa']),
 q('🌿','L’aire comprend aussi des forêts humides, des mangroves et des espaces marins.','El mar y el bosque.','La mer et la forêt.','Quels espaces sont représentés ?','Des espaces terrestres et marins','Seulement des routes','Seulement de la glace',['costa']),
 q('🐒','Préserver plusieurs habitats aide les espèces qui en dépendent.','Proteger la naturaleza.','Protéger la nature.','Pourquoi protéger des milieux différents ?','Les espèces ont des besoins différents','Tous les animaux vivent partout pareil','Les plantes n’ont besoin d’aucun milieu',['costa'])]);
add(4,2,'S','République dominicaine','República Dominicana','Caraïbes','🇩🇴','Musique des Caraïbes',[
 q('🌊','La République dominicaine se trouve dans la région des Caraïbes.','El Caribe.','Les Caraïbes.','Dans quelle région se situe ce pays ?','Caraïbes','Europe','Afrique du Nord',['m49']),
 q('🎶','Le merengue est une musique et une danse de la République dominicaine.','El merengue.','Le merengue.','Quel art découvrons-nous ?','Une musique et une danse','Un plat de riz','Un animal marin',['dom']),
 q('🤝','Des personnes de différentes générations partagent cette tradition.','Bailamos juntos.','Nous dansons ensemble.','Que peuvent réunir musique et danse ?','Plusieurs générations','Seulement des machines','Seulement des animaux',['dom'])]);
add(4,2,'A','République dominicaine','República Dominicana','Caraïbes','🇩🇴','Une tradition qui voyage',[
 q('🎷','Parmi les instruments qui peuvent accompagner le merengue, on trouve des tambours, saxophones ou accordéons.','Un tambor.','Un tambour.','Quel instrument est cité ?','Tambour','Pinceau','Boussole',['dom']),
 q('🌎','Le merengue est aussi pratiqué dans d’autres pays de la région, avec des variantes.','La música viaja.','La musique voyage.','La musique reste-t-elle dans un seul pays ?','Non, elle peut voyager','Oui, toujours','Seulement dans les musées',['dom']),
 q('👫','L’UNESCO décrit cette pratique comme un élément du patrimoine vivant dominicain.','El patrimonio.','Le patrimoine.','Que veut dire « patrimoine vivant » ici ?','Une pratique transmise et encore pratiquée','Une roche qui parle','Une chanson que personne ne connaît',['dom'])]);
add(5,1,'S','Guinée équatoriale','Guinea Ecuatorial','Afrique centrale','🇬🇶','L’espagnol en Afrique',[
 q('🗺️','La Guinée équatoriale est un pays d’Afrique centrale.','Guinea Ecuatorial.','Guinée équatoriale.','Sur quel continent est-ce ?','Afrique','Europe','Amérique',['m49']),
 q('👋','L’espagnol est une langue officielle de Guinée équatoriale, avec le français et le portugais.','¡Hola!','Bonjour !','Peut-on y parler espagnol ?','Oui','Non, jamais','Seulement dans un autre pays',['guinea']),
 q('🌳','L’île de Bioko, en Guinée équatoriale, possède de riches forêts.','La isla.','L’île.','Que trouve-t-on sur Bioko ?','Des forêts','Seulement du sable','Une station spatiale',['bioko'])]);
add(5,1,'A','Guinée équatoriale','Guinea Ecuatorial','Afrique centrale','🇬🇶','Des langues et des paysages',[
 q('🗣️','Le français et le portugais sont aussi des langues officielles ; d’autres langues comme le fang et le bubi sont parlées.','Muchas lenguas.','Beaucoup de langues.','Dans un pays, peut-on parler plusieurs langues ?','Oui','Non','Seulement à l’école',['guinea','guineal']),
 q('🏝️','Bioko est une île de Guinée équatoriale qui comporte des forêts de basse altitude et de montagne.','El bosque y la montaña.','La forêt et la montagne.','Quels paysages existent à Bioko ?','Des forêts et des montagnes','Uniquement une ville de béton','Uniquement une banquise',['bioko']),
 q('🐒','La réserve de biosphère de Bioko protège une faune diverse, notamment des singes et des oiseaux.','Los monos y los pájaros.','Les singes et les oiseaux.','Quels animaux sont cités ?','Singes et oiseaux','Dinosaures vivants','Ours polaires et manchots',['bioko'])]);
add(5,2,'S','Des mots dans le monde','Palabras del mundo','Europe, Amérique, Afrique','🌍','Des mots pour se comprendre',[
 q('🚌','Le mot autobús signifie autobus. Dans plusieurs régions, il existe d’autres mots pour ce véhicule.','El autobús.','L’autobus.','Que désigne autobús ?','Un autobus','Une chaise','Un bateau',['bus']),
 q('🚌','En Argentine, on peut aussi entendre colectivo pour un autobus.','El colectivo.','L’autobus (en Argentine).','Que désigne colectivo en Argentine dans ce contexte ?','Un autobus','Un avion','Un vélo',['colectivo']),
 q('🤝','Les mots et accents peuvent varier selon les lieux ; cela n’empêche pas d’apprendre ensemble.','Nos entendemos.','Nous nous comprenons.','Que faire quand un mot est nouveau pour toi ?','Demander ce qu’il signifie','Se moquer de la personne','Refuser de l’écouter',['bus','colectivo'])]);
add(5,2,'A','Des mots dans le monde','Palabras del mundo','Europe, Amérique, Afrique','🌍','Un même trajet, plusieurs mots',[
 q('🚌','Dans la langue courante de plusieurs pays, on peut dire colectivo pour certains transports collectifs. En Argentine, ce mot désigne un autobus.','Voy en colectivo.','Je vais en bus (contexte argentin).','Dans ce contexte, quel transport ?','Autobus','Bateau','Train',['colectivo']),
 q('🚌','Les dictionnaires de la langue espagnole recensent plusieurs mots régionaux pour l’autobus.','Voy en autobús.','Je vais en bus.','Si deux mots ont le même sens ici, lequel est forcément supérieur ?','Aucun, les usages varient','Le mot le plus long','Le mot qui ressemble au français',['bus']),
 q('🗣️','La langue espagnole est utilisée dans plusieurs régions du monde, parmi d’autres langues.','¿Qué significa?','Qu’est-ce que cela signifie ?','Comment demander gentiment le sens d’un mot ?','¿Qué significa?','Adiós.','Tengo hambre.',['cerv','bus'])]);
for(const u of units){for(let i=0;i<100;i++){u.items=u.items.map(q=>({...q,choices:shuffle(q.choices)}));const order=u.items.map(q=>q.choices.indexOf(q.answer));if(new Set(order).size>1&&!(order[0]===order[2]&&order[0]!==order[1])&&order.join('')!=='012'&&order.join('')!=='210')break}}
const data={units,periods:[1,2,3,4,5],sources};fs.writeFileSync(path.join(__dirname,'data.js'),'/* MR-ESP-062K — culture contextualisée, sources officielles. */\nwindow.MRESP062K_DATA='+JSON.stringify(data,null,1)+';\n');
