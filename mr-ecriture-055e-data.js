/* MR-FR-055E — production écrite CE1. Les supports de chaque parcours sont
   distincts entre entraînement, évaluation et reprise. Aucun QCM. */
(function(root){
'use strict';
const titles=[
['Copier des mots sans erreur','Lis le mot en entier, mémorise un morceau, écris-le puis compare lettre par lettre.','Copie aussi les accents, les lettres muettes et les groupes de mots.','forêt : garde le ê.'],
['Copier des phrases et de petits textes','Repère la majuscule, les espaces et la ponctuation. Copie par groupes de mots.','Respecte aussi les sauts de ligne et les accords du modèle.','Le chat dort. Il rêve.'],
['Construire une phrase à partir de mots','Place un sujet, un verbe et les autres mots pour donner du sens.','Une précision de temps ou de lieu peut changer de place sans changer le sens.','Ce matin, Lina lit un livre. / Lina lit un livre ce matin.'],
['Construire une phrase à partir d’une image','Observe qui est là et ce qui se passe. Écris une phrase complète.','Ajoute une précision de lieu, de manière ou de temps qui convient à l’image.','Un enfant arrose une plante dans le jardin.'],
['Compléter une phrase','Relis le début. Ajoute des mots qui terminent l’idée.','Vérifie le sens, les accords et le temps du verbe. Plusieurs fins sont possibles.','Le chat se cache… sous le lit.'],
['Enrichir une phrase','Ajoute une précision : où, quand, comment ou quel détail ?','Ajoute deux précisions utiles et accorde les adjectifs.','Un oiseau chante. → Un petit oiseau chante dans le jardin.'],
['Relier plusieurs phrases','Les phrases doivent parler de la même situation. Évite les répétitions.','Utilise un pronom ou un mot de liaison, sans perdre les informations.','Lina prend un livre. Elle l’ouvre.'],
['Utiliser les connecteurs logiques et temporels','Les mots puis, ensuite, parce que et mais aident à suivre les idées.','Choisis un connecteur qui exprime la bonne relation : temps, cause, opposition ou conséquence.','Il pleut, donc je prends mon parapluie.'],
['Décrire une personne, un animal ou un lieu','Dis ce que tu observes : la taille, les couleurs, la forme, les détails.','Organise tes précisions et utilise des adjectifs accordés.','Le lapin blanc a de longues oreilles.'],
['Raconter une action ou un événement','Raconte qui agit, ce qui arrive et la fin.','Garde un temps cohérent et ajoute un détail qui explique l’événement.','Hier, j’ai planté une graine. Puis je l’ai arrosée.'],
['Écrire une histoire à partir d’images séquentielles','Observe les images dans l’ordre. Écris ce qui se passe sur chacune.','Relie les étapes et ajoute une fin vraisemblable.','D’abord, Tom sème. Ensuite, il arrose. Enfin, la plante pousse.'],
['Inventer la suite d’une histoire','Garde les personnages et la situation de départ. Imagine ce qui arrive ensuite.','Construis une suite avec un événement et une résolution.','Mila entend un bruit. Elle ouvre la porte et découvre son chat.'],
['Rédiger un petit texte cohérent','Prépare trois idées : un début, une action, une fin. Relis le tout.','Écris plusieurs phrases liées, avec des pronoms et des connecteurs.','Le matin, nous allons au parc. Nous jouons. Puis nous rentrons.'],
['Écrire différents types de textes','Une lettre, une recette, une consigne ou un récit n’ont pas la même forme.','Pense à ton lecteur et respecte les caractéristiques du type de texte.','Invitation : Bonjour ! Viens samedi à 15 h. À bientôt !'],
['Se relire, repérer et corriger ses erreurs','Relis une fois pour la majuscule et le point, puis pour les accords.','Vérifie aussi les accents, les terminaisons et les mots oubliés.','les chats joue → Les chats jouent.'],
['Améliorer sa production écrite','Relis ton texte. Remplace un mot vague, ajoute un détail et évite une répétition.','Réécris le passage sans changer les faits ; vérifie le sens, les temps et les accords.','Le chien fait du bruit. → Le grand chien aboie près du portail.']
];
// [personnage, complément temporel, action, lieu, icônes de scène, deuxième action, troisième]
const scenes=[
['Lina','Ce matin','arrose les fleurs','dans le jardin','👧 🚿 🌷','remplit son arrosoir','observe une abeille'],
['Tom','Après le goûter','lit un album','à la bibliothèque','👦 📖 📚','choisit un album','le range sur une étagère'],
['Mila','Aujourd’hui','nourrit les canards','près du lac','👧 🦆 🌊','observe les canards','les regarde nager'],
['Noé','À midi','prépare une salade','dans la cuisine','👦 🥗 🍅','lave les tomates','pose le saladier sur la table'],
['Sara','Ce soir','dessine un bateau','dans sa chambre','👧 🖍️ ⛵','prend ses crayons','accroche son dessin'],
['Ilyes','Samedi','construit une tour','sur le tapis','👦 🧱 🏠','empile des cubes','admire sa construction'],
['Aya','Tout à l’heure','plante une graine','dans un pot','👧 🌱 🪴','creuse un petit trou','arrose la terre'],
['Nino','Au réveil','ouvre les rideaux','dans sa chambre','👦 🪟 ☀️','se lève','regarde le soleil'],
['Rose','Mercredi','joue du tambour','dans la salle de musique','👧 🥁 🎵','prend les baguettes','joue un rythme'],
['Adam','Ce dimanche','ramasse des feuilles','dans le parc','👦 🍂 🌳','prend un panier','trie les feuilles'],
['Zoé','À la récréation','saute à la corde','dans la cour','👧 🪢 🏫','déplie sa corde','range la corde'],
['Léo','Après la classe','répare son vélo','dans le garage','👦 🚲 🔧','cherche une clé','fait rouler le vélo'],
['Inès','Ce matin','décore un gâteau','dans la cuisine','👧 🎂 🍓','coupe des fraises','sert le gâteau'],
['Yanis','Avant le repas','met la table','dans la salle à manger','👦 🍽️ 🥛','sort les assiettes','place les verres'],
['Nora','Au printemps','photographie un papillon','dans le jardin','👧 📷 🦋','approche doucement','regarde la photo'],
['Émile','Le mercredi','pêche avec son père','au bord de la rivière','👦 🎣 🌊','prépare sa canne','relâche un poisson'],
['Lou','Après la pluie','enfile ses bottes','devant la maison','👧 🥾 🌧️','prend ses bottes','saute dans une flaque'],
['Malik','À la fin du cours','range les pinceaux','dans l’atelier','👦 🖌️ 🎨','rince les pinceaux','essuie la table'],
['Jade','En rentrant','écrit une carte','dans le salon','👧 ✉️ ✏️','choisit une carte','glisse la carte dans une enveloppe'],
['Sami','Avant la sortie','prépare son sac','dans l’entrée','👦 🎒 🧢','choisit une gourde','ferme son sac'],
['Lila','Pendant les vacances','fabrique un cerf-volant','sur la plage','👧 🪁 🏖️','attache une ficelle','fait voler le cerf-volant'],
['Oscar','Au petit déjeuner','tartine du pain','à table','👦 🍞 🍯','prend un couteau','mange sa tartine'],
['Maëlle','Après le sport','boit de l’eau','près du terrain','👧 💧 ⚽','ouvre sa gourde','reprend son souffle'],
['Hugo','À l’automne','cherche des marrons','sous un arbre','👦 🌰 🌳','regarde par terre','remplit ses poches'],
['Anna','En fin de journée','donne du foin au lapin','près du clapier','👧 🐇 🌾','prend une poignée de foin','referme le clapier'],
['Eliott','Avant de dormir','lit une histoire','dans son lit','👦 📚 🛏️','allume sa lampe','éteint la lumière']
];
const words=['lapin','soleil','jardin','chaise','mouton','bonbon','étoile','fourmi','cartable','nuage','gâteau','plume','renard','châtaigne','écureuil','une bibliothèque','le printemps','une grenouille','épais brouillard','un champignon','des papillons','merveilleux','des feuilles jaunes','coquillage','une coccinelle','mon réveil'];
const corrected=[
['le chat dort','Le chat dort.'],['les enfants joue.','Les enfants jouent.'],['Mila a un velo.','Mila a un vélo.'],['Les fleurs son rouges.','Les fleurs sont rouges.'],['le chien aboit.','Le chien aboie.'],['Les oiseau chantent.','Les oiseaux chantent.'],['Jai une pomme.','J’ai une pomme.'],['La petite souris cour.','La petite souris court.'],['Il fait froi.','Il fait froid.'],['Les chat dorment.','Les chats dorment.'],['Lina vas à l’école.','Lina va à l’école.'],['Le bateaux avance.','Le bateau avance.'],['Les lapins sont blan.','Les lapins sont blancs.'],
['les petit chats joue','Les petits chats jouent.'],['Nous avons acheter deux pomme.','Nous avons acheté deux pommes.'],['Les grand arbres perd ses feuilles.','Les grands arbres perdent leurs feuilles.'],['Elle a rougit et a souri.','Elle a rougi et a souri.'],['Demain, nous iront au parc.','Demain, nous irons au parc.'],['Mes souliers sont salle.','Mes souliers sont sales.'],['Les fille ramasse les noix.','Les filles ramassent les noix.'],['Tu a fini ton travaille.','Tu as fini ton travail.'],['Les feuilles jaune tombe.','Les feuilles jaunes tombent.'],['Samedi, ils on jouer au ballon.','Samedi, ils ont joué au ballon.'],['Il y à des fleur devant la maison.','Il y a des fleurs devant la maison.'],['Les deux petit oiseau s’envole.','Les deux petits oiseaux s’envolent.'],['Jai vu des étoile brillantes.','J’ai vu des étoiles brillantes.']
];
const seq=[
['🌱','🚿','🌷','Une graine est semée, arrosée, puis pousse.'],['🛒','🍎','🥧','On achète des pommes, puis on prépare une tarte.'],['☁️','🌧️','🌈','Des nuages arrivent ; la pluie tombe ; un arc-en-ciel apparaît.'],['🥚','🐣','🐥','Un œuf éclot et un poussin sort.'],['🧶','🧣','🎁','On tricote une écharpe puis on l’offre.'],['📄','✂️','🪁','On découpe du papier puis on construit un cerf-volant.'],['📚','📖','🛏️','On choisit un livre, on le lit, on se couche.'],['🌾','🍞','🥪','Le blé permet de faire du pain, puis un sandwich.'],['🚌','🏫','🎒','On prend le bus pour aller à l’école et on prépare ses affaires.'],['🥕','🍲','🍽️','On prépare des légumes puis on sert la soupe.'],['⚽','🥅','🏆','On joue au ballon, on marque puis on gagne.'],['🎨','🖼️','👏','On peint, on expose le tableau et on applaudit.'],['🧊','☀️','💧','De la glace fond au soleil.'],
['🌲','🪵','🏠','On transporte du bois et on construit une cabane.'],['🎒','🚶','⛰️','On prépare le sac, on marche puis on atteint la montagne.'],['🍇','🧺','🧃','On cueille les raisins, on les met dans un panier, puis on prépare du jus.'],['🐾','🐕','🏡','On suit des traces et on ramène le chien chez lui.'],['📦','🎀','🎉','On emballe un cadeau puis on le remet pendant la fête.'],['🚲','🔧','🚴','On répare un vélo et on repart.'],['🌊','🐚','🪣','On trouve des coquillages puis on les dépose dans un seau.'],['📝','✉️','📮','On rédige une lettre, on l’enveloppe puis on la poste.'],['🥛','🥣','🍪','On prépare une pâte puis des biscuits.'],['🌨️','⛄','🧤','On fait un bonhomme de neige et on se réchauffe les mains.'],['🎈','🎂','🎁','On décore, on fête un anniversaire puis on ouvre les cadeaux.'],['🎵','🎹','👏','On joue au piano puis on applaudit.'],['🔦','🗺️','🏕️','On cherche le chemin et on arrive au campement.']
];
const beginnings=['Une enveloppe glisse sous la porte.','Un petit chien attend devant la grille.','Une lumière brille au fond du jardin.','Un ballon arrive dans la cour.','Un oiseau se pose sur la fenêtre.','Un sac étrange est posé sur le banc.','Une clé tombe du manteau.','Un bruit résonne dans la cave.','Une boîte bouge sur la table.','Une plume traverse la rue.','Un bateau de papier flotte dans la flaque.','Un chat se cache derrière un rideau.','Une cloche sonne dans la maison.','Le vent emporte une page du carnet.','Une carte indique un chemin secret.','La porte du cabanon est entrouverte.','Le pont est couvert de feuilles.','Une tortue avance au milieu du sentier.','Une jardinière découvre une plante inconnue.','Le train s’arrête dans une petite gare.','Un cerf-volant reste coincé dans un arbre.','Un livre tombe d’une étagère.','Une lampe s’éteint pendant la lecture.','Un poisson saute près du quai.','Une boîte à musique joue toute seule.','Un message apparaît sur le tableau.'];
const formats=[
['invitation','Invite un ami à une fête : indique le jour et le lieu.'],['liste','Écris une liste de quatre objets utiles pour un pique-nique.'],['consigne','Écris deux consignes pour prendre soin d’un livre.'],['carte','Écris une petite carte pour remercier une personne.'],['recette','Explique en deux étapes comment préparer une tartine.'],['dialogue','Écris deux répliques entre deux amis qui se prêtent un crayon.'],['message','Préviens quelqu’un que tu as trouvé sa trousse.'],['description','Décris un objet perdu pour aider à le retrouver.'],['récit','Raconte brièvement une promenade sous la pluie.'],['poème','Écris deux vers qui parlent du soleil ; la rime est facultative.'],['affiche','Écris une affiche pour rappeler de fermer le robinet.'],['invitation','Invite un cousin à une partie de ballon : précise quand et où.'],['liste','Écris quatre choses à emporter pour la piscine.'],
['lettre','Écris une lettre de 3 à 5 phrases pour raconter une sortie et dire au revoir.'],['recette','Écris une recette de salade de fruits avec un titre et trois actions dans l’ordre.'],['consigne','Rédige trois consignes pour emprunter un livre et le rendre.'],['dialogue','Écris quatre répliques entre deux enfants qui cherchent un chien.'],['affiche','Annonce un spectacle : indique le lieu, le jour et l’heure.'],['description','Rédige un avis de recherche pour un chat imaginaire en trois phrases.'],['récit','Raconte un jeu en équipe, du début à la fin, en quatre phrases.'],['poème','Écris quatre vers sur l’hiver ; joue avec un mot ou un son.'],['message','Écris un message expliquant pourquoi tu es en retard et quand tu arrives.'],['notice','Explique en trois étapes comment construire un bateau en papier.'],['liste','Prépare une liste de courses de six éléments, rangés en deux catégories.'],['invitation','Invite une personne à une exposition : titre, date, lieu et formule de fin.'],['lettre','Écris une lettre de remerciement avec une salutation, deux raisons et une formule finale.']
];
const criteria={
 3:'Tous les groupes de mots sont utilisés, dans un ordre qui donne du sens.',
 4:'La phrase décrit bien une action visible et son personnage.',
 5:'La phrase prolonge le début sans changer son sens.',
 6:'Les faits de départ sont conservés et les détails sont utiles.',
 7:'Les informations sont conservées et les phrases s’enchaînent.',
 8:'Le connecteur choisi exprime la relation demandée.',
 9:'Les détails décrivent bien le sujet demandé.',
 10:'Le récit présente un événement compréhensible dans un ordre logique.',
 11:'Les trois images sont racontées dans le bon ordre.',
 12:'La suite conserve le début, les personnages et une fin cohérente.',
 13:'Les phrases forment un texte avec un début, un développement et une fin.',
 14:'La forme et les informations demandées correspondent au type de texte.',
 15:'Les erreurs du modèle sont corrigées sans changer les faits.',
 16:'Les faits sont conservés et le texte est réellement amélioré.'
};
const subjects=['un chien brun','un petit parc','une boulangère','un papillon jaune','une bibliothèque','un cheval','un jardinier','un ours en peluche','une plage','une tortue','une place de village','un facteur','un lapin blanc','une gare','un perroquet','une cycliste','un marché','un hérisson','un atelier','une danseuse','un renard','un sentier','une voisine','un musée','un écureuil','un jardin à l’automne'];
function lower(s){return s[0].toLowerCase()+s.slice(1)}
function make(n,i){
 const a=i>=13,[who,when,action,where,icons,first,last]=scenes[i];
 const base=who+' '+action+'.', full=who+' '+action+' '+where+'.';
 const open=(prompt,support,model,minWords,minSent,extra={})=>({kind:'open',prompt,support,model,minWords,minSent,criterion:criteria[n],...extra});
 switch(n){
 case 1:return {kind:'exact',prompt:'Recopie exactement ce mot.',support:words[i],answers:[words[i]],model:words[i]};
 case 2:{const v=a?when+', '+lower(who)+' '+action+' '+where+'.\n'+who+' '+last+'.':base+' '+who+' '+last+'.'; // prénom conserve la majuscule
 const t=v.replace(when+', '+lower(who),when+', '+who);
 return {kind:'exact',prompt:a?'Recopie les deux lignes, avec la ponctuation.':'Recopie les deux phrases, avec les espaces et les points.',support:t,answers:[t],model:t,lines:a?2:1};}
 case 3:{const end=when.toLowerCase();const options=a?[when+', '+who+' '+action+' '+where+'.',who+' '+action+' '+where+' '+end+'.',who+' '+action+' '+end+' '+where+'.']:[full,where[0].toUpperCase()+where.slice(1)+', '+who+' '+action+'.'];return {kind:'flex',prompt:'Écris une phrase avec tous ces groupes. Tu peux déplacer le complément.',support:[where,action,who,...(a?[end]:[])].join('  ·  '),answers:options,model:options[0],parts:[where,action,who,...(a?[end]:[])],criterion:criteria[n],minWords:4,minSent:1};}
 case 4:return open(a?'Observe l’image. Écris une phrase qui décrit l’action et ajoute une précision.':'Observe l’image. Écris une phrase complète qui raconte ce que tu vois.','',full,a?7:4,1,{images:[icons],alt:'Image : '+icons.replaceAll(' ',' ; '),hint:'Qui ? Que fait cette personne ? Où ?'});
 case 5:return open(a?'Recopie le début, termine la phrase et ajoute un détail.':'Recopie le début et termine la phrase avec tes propres mots.',who+' '+action.split(' ')[0]+'…',full,a?8:4,1,{answers:a?[full,who+' '+action+' '+when.toLowerCase()+'.']:[base,full],prefix:who+' '+action.split(' ')[0],hint:'Relis à voix haute : ton idée est-elle complète ?'});
 case 6:return open(a?'Réécris cette phrase en ajoutant deux précisions utiles.':'Réécris cette phrase en ajoutant au moins une précision.',base,a?when+', '+who+' '+action+' '+where+'.':full,a?8:5,1,{answers:a?[when+', '+who+' '+action+' '+where+'.',who+' '+action+' '+where+' '+when.toLowerCase()+'.']:[full,when+', '+who+' '+action+'.'],hint:'Où ? Quand ? Comment ?'});
 case 7:return open(a?'Réécris les trois phrases en évitant les répétitions. Tu peux les relier.':'Relie les deux phrases par un pronom ou un mot de liaison.',who+' '+first+'. '+who+' '+action+'.'+(a?' '+who+' '+last+'.':''),who+' '+first+'. Puis '+(icons.startsWith('👧')?'elle':'il')+' '+action+'.'+(a?' Enfin, '+(icons.startsWith('👧')?'elle':'il')+' '+last+'.':''),a?10:6,1);
 case 8:{const examples=[['Action à suivre','D’abord, '+lower(who)+' '+first+'. '+who+' '+action+'.','D’abord, '+lower(who)+' '+first+'. Ensuite, '+who+' '+action+'.'],['Cause','Il pleut. '+who+' reste à l’intérieur.',who+' reste à l’intérieur parce qu’il pleut.'],['Opposition','Le vent souffle. '+who+' continue son activité.','Le vent souffle, mais '+who+' continue son activité.'],['Conséquence','Le soleil se couche. '+who+' rentre.', 'Le soleil se couche, donc '+who+' rentre.']][i%4];return open('Relie les idées avec un connecteur qui indique : '+examples[0].toLowerCase()+'.',examples[1].replace('D’abord, '+lower(who),'D’abord, '+who),examples[2].replace('D’abord, '+lower(who),'D’abord, '+who),5,1,{hint:'Temps : puis, ensuite. Cause : parce que. Opposition : mais. Conséquence : donc.'});}
 case 9:return open(a?'Décris ce sujet en trois phrases avec des détails précis.':'Décris ce sujet en deux phrases.',subjects[i],null,a?12:7,a?3:2,{hint:'Imagine la taille, les couleurs, la forme, le lieu. Accorde les adjectifs.'});
 case 10:return open(a?'Raconte cet événement en quatre phrases. Précise le début, les actions et la fin.':'Raconte cet événement en trois phrases.',when+' : '+who+' '+action+' '+where+'.',null,a?15:10,a?4:3);
 case 11:return open(a?'Écris quatre phrases qui racontent les trois images dans l’ordre, avec une fin.':'Écris trois phrases, une pour chaque étape.', '',null,a?14:9,a?4:3,{images:seq[i].slice(0,3),alt:'Trois images : '+seq[i].slice(0,3).join(' / '),hint:'D’abord… Ensuite… Enfin…'});
 case 12:return open(a?'Invente la suite en quatre phrases : un événement et une résolution.':'Invente la suite en deux ou trois phrases.',beginnings[i],null,a?14:7,a?4:2,{hint:'Qui découvre cela ? Que fait cette personne ? Comment se termine l’histoire ?'});
 case 13:return open(a?'Écris un texte de cinq phrases ou plus sur cette situation.':'Écris un texte de trois à cinq phrases sur cette situation.',when+' : '+who+' '+action+' '+where+'.',null,a?22:12,a?5:3,{hint:'Brouillon : qui, où, début, action, fin.'});
 case 14:{const [type,prompt]=formats[i];return open(prompt,'Type : '+type,null,type==='liste'?a?6:4:a?12:5,0,{format:type,hint:'Vérifie les informations demandées, le lecteur et la mise en page.'});}
 case 15:return {kind:'correct',prompt:'Recopie la phrase en corrigeant ses erreurs sans changer le sens.',support:corrected[i][0],answers:[corrected[i][1]],model:corrected[i][1],criterion:criteria[n],minWords:3,minSent:1};
 case 16:{const p=who+' '+action+'. '+who+' '+last+'.';return open(a?'Améliore ce texte : évite une répétition, ajoute deux détails utiles et relis les accords.':'Améliore ce texte : évite une répétition et ajoute un détail.',p,null,a?12:8,2,{hint:'Remplace un nom répété par un pronom adapté. Ajoute où ou quand.'});}
 }
}
root.MR055E_DATA=titles.map(([title,rule,advancedRule,example],j)=>({id:String(j+1).padStart(2,'0'),title,rule,advancedRule,example,
 s:Array.from({length:13},(_,i)=>make(j+1,i)),a:Array.from({length:13},(_,i)=>make(j+1,i+13))}));
})(typeof window==='undefined'?globalThis:window);
