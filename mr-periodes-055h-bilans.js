/* Bilans originaux de fin de période, deux séries cumulatives distinctes. */
(function(root){'use strict';
const q=(domain,target,prompt,answer,bad,why,extra={})=>({kind:'choice',domain,target,prompt,answer,options:[answer,...bad],why,...extra});
const w=(domain,target,prompt,answer,why,extra={})=>({kind:'write',domain,target,prompt,answer,why,...extra});
const listen=(target,audio,answer,bad,why)=>q('o',target,'Écoute, puis choisis la réponse.',answer,bad,why,{audio});
const dict=(target,audio,answer)=>{const sentence=Number(target.split(':')[1])>=210;return w('dictee',target,sentence?'Écoute, puis écris la dictée en respectant les majuscules et les points.':'Écoute puis écris les mots dictés, sans ponctuation finale.',sentence?answer.replace(/(^|\. )([a-zéèê])/g,(_,p,c)=>p+c.toUpperCase()):answer,'Compare ton écrit à ce qui a été dicté.',{audio:sentence?audio.replace(/\./g,', point.'):audio,caseSensitive:sentence})};
const written=(target,prompt,anchor,criteria)=>({kind:'adultWrite',domain:'e',target,prompt,anchor,criteria});
const oral=(target,audio,anchor,criteria)=>({kind:'adultOral',domain:'o',target,prompt:'Écoute la consigne puis parle à voix haute.',audio,anchor,criteria});
const rubric=(a,b)=>[a,b,'Le message est compréhensible ; l’adulte observe sans pénaliser les pauses ni les difficultés d’expression.'];
const textRubric=(a,b)=>[a,b,'La relecture vérifie majuscules, ponctuation et orthographe en lien avec les notions étudiées.'];
const B={
1:[[
q('r','r:05','Un pigeon se pose près de la mare. Il y boit un peu d’eau. Où se pose le pigeon ?','près de la mare',['sur une chaise','dans le garage'],'Le texte indique « près de la mare ». '),
listen('o:01','Touche l’objet qui sert à se protéger de la pluie.','☂️ parapluie',['📕 livre','🚲 vélo'],'Le parapluie protège de la pluie.'),
q('phrase','c:0','Choisis la phrase correctement écrite.','La poule picore.',['la poule picore.','picore poule La.'],'La phrase a une majuscule, des mots dans l’ordre et un point.'),
q('nom','c:35','Quel mot désigne un animal ?','tortue',['rapidement','danse'],'Un nom peut désigner un animal.'),
q('verbe','c:75','Dans « Hugo ferme la porte. », quel mot exprime l’action ?','ferme',['Hugo','porte'],'Ferme est le verbe conjugué.'),
w('ortho','c:155','Écris le mot « ecole » avec son accent.','école','Le premier e porte un accent aigu.'),
dict('c:195','Une bougie.','une bougie'),
q('v','v:01','Un ananas appartient à quelle catégorie ?','fruit',['meuble','outil'],'L’ananas est un fruit.'),
written('e:03','Écris une ou deux phrases pour dire ce que fait un enfant dans un parc.','Plusieurs réponses possibles : un sujet, une action et un lieu cohérent.',textRubric('Une ou deux phrases portent un sens.','Le sujet et le verbe expriment une idée complète.')),
oral('o:07','Dis une phrase complète avec : le cheval, courir.','Exemple : Le cheval court.',rubric('Le cheval est le sujet.','L’action de courir est exprimée dans une phrase.'))
],[
q('r','r:05','Une mésange entre dans le nichoir. Elle apporte un petit brin d’herbe. Que transporte-t-elle ?','un brin d’herbe',['une pierre','un livre'],'Elle apporte un brin d’herbe.'),
listen('o:01','Choisis l’instrument qui sert à mesurer une longueur.','📏 règle',['🥄 cuillère','🎈 ballon'],'Une règle permet de mesurer une longueur.'),
q('phrase','c:0','Choisis la phrase complète et bien rangée.','Un papillon se pose.',['un papillon se pose','pose Un se papillon.'],'Une phrase transmet une idée avec une majuscule et un point.'),
q('nom','c:35','Quel mot désigne un objet ?','fourchette',['court','gentiment'],'Une fourchette est un objet nommé.'),
q('verbe','c:75','Dans « La neige fond. », quel est le verbe ?','fond',['neige','La'],'Fond indique ce qui se passe.'),
w('ortho','c:155','Écris le mot « eleve » avec les bons accents.','élève','Élève commence par é et contient è.'),
dict('c:195','Un melon.','un melon'),
q('v','v:01','Une botte est :','une chaussure',['une boisson','un arbre'],'Une botte appartient à la catégorie des chaussures.'),
written('e:04','Écris une ou deux phrases pour décrire un animal près d’un arbre.','Un animal, un détail et une phrase complète.',textRubric('Une ou deux phrases décrivent un animal.','Une action, une caractéristique ou le lieu est donné.')),
oral('o:06','À quoi sert une brosse à dents ? Réponds par une phrase.','Elle sert à nettoyer / brosser les dents.',rubric('La réponse indique le rôle de la brosse à dents.','L’enfant répond à voix haute par une phrase compréhensible.'))
]],
2:[[
q('r','r:08','Noor prépare son cartable avant de partir. Elle y met son cahier puis sa règle. Quel objet range-t-elle en dernier ?','sa règle',['son cahier','ses chaussures'],'La règle est indiquée après le cahier.'),
listen('o:03','Le facteur met deux lettres dans la boîte bleue. Combien de lettres dépose-t-il ?','deux',['trois','quatre'],'Deux lettres.'),
q('phrase','c:20','Quelle phrase pose une question ?','As-tu reçu mon message ?',['J’ai reçu ton message.','Lis mon message.'],'Le point d’interrogation et la formulation marquent une question.'),
q('nom','c:55','Choisis le pluriel correct : un moulin.','des moulins',['des moulin','des moulinx'],'Le nom moulin prend s au pluriel.'),
q('verbe','c:100','Complète : Nous ___ prêts. (être au présent)','sommes',['sont','êtes'],'Avec nous, être se conjugue sommes.'),
w('ortho','c:165','Complète avec c ou ç : un gar__on. Écris le mot entier.','garçon','Devant o, ç donne le son s.'),
dict('c:205','Une valise rouge.','une valise rouge'),
q('v','v:03','Dans « Noé est content », quel mot a un sens proche ?','heureux',['fâché','lent'],'Content et heureux expriment une joie.'),
written('e:07','Raconte en deux ou trois phrases comment tu prépares ton sac avant de sortir.','Au moins deux actions liées ; un connecteur possible.',textRubric('Deux ou trois phrases racontent les étapes.','Les actions s’enchaînent de façon compréhensible.')),
oral('o:02','Reformule cette consigne à voix haute : prends un cahier, puis écris ton prénom.','Prendre le cahier puis écrire le prénom, dans cet ordre.',rubric('Les deux actions sont présentes.','L’ordre des actions est respecté.'))
],[
q('r','r:07','La chatte de Basile se cache sous la commode. Basile la retrouve en cherchant sa balle. Qui retrouve la chatte ?','Basile',['la chatte','son voisin'],'Basile la retrouve.'),
listen('o:03','Avant le repas, Jade lave trois assiettes. Quel objet lave-t-elle ?','des assiettes',['des verres','des chaussures'],'La phrase dit qu’elle lave des assiettes.'),
q('phrase','c:20','Quelle phrase donne une consigne ?','Ferme doucement la fenêtre.',['La fenêtre est ouverte.','Où est la fenêtre ?'],'L’impératif sert notamment à donner une consigne.'),
q('nom','c:50','Quel groupe est au féminin ?','une musicienne',['un musicien','le tambour'],'Une musicienne est un nom féminin.'),
q('verbe','c:100','Complète : Tu ___ une règle. (avoir au présent)','as',['a','ai'],'Avec tu, avoir se conjugue as.'),
w('ortho','c:165','Écris le mot avec gu pour obtenir le son g : une __itare.','guitare','Gu devant i conserve le son g.'),
dict('c:205','Un joli ruban.','un joli ruban'),
q('v','v:04','Quel est le contraire de « un bol plein » ?','un bol vide',['un bol rond','un bol bleu'],'Plein et vide sont de sens contraire.'),
written('e:06','Écris deux phrases sur une sortie au marché. Ajoute une précision sur le lieu ou un objet.','Deux phrases liées avec une précision.',textRubric('Deux phrases parlent de la même sortie.','Un détail utile est ajouté.')),
oral('o:02','Écoute et redis ce que tu dois faire : ouvre ton carnet, puis dessine une étoile.','Ouvrir carnet puis dessiner étoile.',rubric('Les deux actions sont citées.','Leur ordre est exact.'))
]],
3:[[
q('r','r:09','Le vent commence à souffler. Zoé ferme la fenêtre pour protéger les papiers posés près du bord. Pourquoi ferme-t-elle la fenêtre ?','pour que les papiers ne s’envolent pas',['pour allumer la lumière','pour ranger son sac'],'Le vent pourrait emporter les papiers proches de la fenêtre.'),
listen('o:05','Le pique-nique de mardi est annulé. Emporte ton cartable normalement. Que faut-il apporter mardi ?','le cartable',['le pique-nique','le maillot'],'Le message maintient seulement les affaires de classe.'),
q('phrase','c:25','Transforme « Le bus roule. » en phrase négative.','Le bus ne roule pas.',['Le bus roule pas.','Le bus ne pas roule.'],'Ne et pas encadrent le verbe conjugué.'),
q('nom','c:60','Quel groupe contient un déterminant, un nom et un adjectif ?','une petite lampe',['une lampe','elle brille'],'Une est le déterminant, lampe le nom, petite l’adjectif.'),
q('verbe','c:110','Hier, nous ___ dans la cour. (jouer à l’imparfait)','jouions',['jouons','jouerons'],'L’imparfait avec nous : jouions.'),
w('ortho','c:170','Écris le mot « ti__bre » avec n ou m.','timbre','Devant b, on écrit souvent m : timbre.'),
dict('c:205','Les roses jaunes.','les roses jaunes'),
q('v','v:05','Quel mot est de la famille de « fleur » ?','fleuriste',['fleuve','flocon'],'Fleuriste et fleur partagent un radical et un sens.'),
written('e:10','Raconte en trois ou quatre phrases une petite aventure au jardin : un début, une action, une fin.','Plusieurs récits possibles comportant ces trois étapes.',textRubric('Le texte contient trois ou quatre phrases cohérentes.','On distingue un début, une action et une fin.')),
oral('o:10','Raconte dans l’ordre : Ella ouvre son sac, prend un cahier et écrit la date.','Ouvrir sac, prendre cahier, écrire date.',rubric('Les trois actions sont présentes.','L’ordre des actions est cohérent.'))
],[
q('r','r:09','Le panier est vide. Sami a fini de ranger les fruits sur l’étal. Où sont probablement les fruits ?','sur l’étal',['dans le panier','dans le bus'],'Le texte indique que les fruits ont été rangés sur l’étal.'),
listen('o:05','Le rendez-vous est à la bibliothèque jeudi à quinze heures. Apporte le livre emprunté. Quel lieu faut-il retenir ?','la bibliothèque',['le stade','le musée'],'Le lieu indiqué est la bibliothèque.'),
q('phrase','c:25','Quelle phrase est négative ?','Le jardinier n’arrose pas les fleurs.',['Le jardinier arrose les fleurs.','Arrose les fleurs !'],'N’… pas forme la négation.'),
q('nom','c:65','Quel est l’adjectif dans « un manteau épais » ?','épais',['manteau','un'],'Épais précise le nom manteau.'),
q('verbe','c:110','Autrefois, tu ___ près de l’école. (habiter à l’imparfait)','habitais',['habites','habiteras'],'Avec tu, l’imparfait d’habiter se termine par -ais.'),
w('ortho','c:170','Écris le mot « ca__ping » avec n ou m.','camping','Devant p, le n devient souvent m.'),
dict('c:205','Des lapins gris.','des lapins gris'),
q('v','v:06','Que signifie « déplier » ?','ouvrir ce qui est plié',['plier une seconde fois','plier plus fort'],'Le préfixe dé- indique ici une action inverse.'),
written('e:11','Écris trois ou quatre phrases : un enfant trouve une plume, la montre à un ami, puis la range.','Récit dans cet ordre, librement formulé.',textRubric('Les trois événements sont racontés dans l’ordre.','Les phrases sont reliées et compréhensibles.')),
oral('o:09','Imagine un dessin avec une maison, un arbre et un vélo. Décris cette scène à voix haute.','Nommer les éléments et donner au moins une précision.',rubric('Les éléments annoncés sont nommés.','Une précision utile est donnée.'))
]],
4:[[
q('r','r:12','Le couloir est exigu : les deux enfants ne peuvent pas y marcher côte à côte. Que signifie exigu ?','très étroit',['très lumineux','très bruyant'],'L’indice « ne peuvent pas marcher côte à côte » montre que le couloir est étroit.'),
listen('o:04','Un élève oublie sa trousse. Son voisin lui prête un stylo. Il peut alors commencer le travail. Comment l’élève résout-il son problème ?','son voisin lui prête un stylo',['il quitte la classe','il trouve un ballon'],'Le voisin lui prête un stylo.'),
q('sujet','c:145','Remplace « Les filles » par un pronom : Les filles chantent.','Elles',['Ils','Elle'],'Elles reprend un groupe féminin pluriel.'),
q('nom','c:70','Choisis le groupe nominal correctement accordé.','des bottes bleues',['des bottes bleu','des botte bleues'],'Le nom et l’adjectif prennent les marques du pluriel.'),
q('verbe','c:115','Demain, je ___ la fenêtre. (fermer au futur)','fermerai',['ferme','fermais'],'Au futur, je fermerai.'),
w('ortho','c:180','Complète avec a ou à : Elle va ___ la bibliothèque.','à','Ici à est une préposition.'),
dict('c:210','Les oiseaux chantent.','les oiseaux chantent.'),
q('v','v:09','La « ligne » du pêcheur tombe dans l’eau. Que désigne ligne ici ?','un fil de pêche',['une rangée de texte','un transport en bus'],'Le contexte de la pêche indique un fil.'),
written('e:13','Écris quatre phrases sur un enfant qui doit retrouver un objet oublié. Utilise au moins un connecteur.','Récit cohérent, problème et résolution, connecteur.',textRubric('Le récit présente un problème puis une résolution.','Les phrases sont liées par un connecteur et l’ordre est clair.')),
oral('o:12','Ta bouteille d’eau est vide avant une promenade. Explique pourquoi tu dois la remplir.', 'Pour avoir de l’eau à boire pendant la promenade.',rubric('La réponse explique la raison.','L’explication s’appuie sur la situation.'))
],[
q('r','r:12','Le tissu est friable : quand on le touche, de petits morceaux se détachent. Que signifie friable ?','qui s’effrite facilement',['très souple','très brillant'],'De petits morceaux se détachent ; le tissu s’effrite.'),
listen('o:04','Nina prépare une carte pour sa grand-mère. Elle dessine une fleur puis écrit un message. Que fait-elle d’abord ?','elle dessine une fleur',['elle écrit le message','elle range les cartes'],'Elle dessine la fleur avant d’écrire.'),
q('sujet','c:145','Remplace « Hugo et Amir » : Hugo et Amir jouent.','Ils',['Elles','Il'],'Ils remplace deux garçons.'),
q('nom','c:70','Choisis le groupe correctement accordé.','une longue écharpe',['un longue écharpe','une long écharpe'],'Le nom écharpe est féminin singulier.'),
q('verbe','c:115','Demain, vous ___ le jardin. (arroser au futur)','arroserez',['arrosez','arrosiez'],'Au futur, vous arroserez.'),
w('ortho','c:180','Complète avec et ou est : Ce dessin ___ terminé.','est','Est est une forme du verbe être.'),
dict('c:210','Les petites tortues avancent.','les petites tortues avancent.'),
q('v','v:11','« Elle a la main verte » signifie :','elle sait prendre soin des plantes',['sa main est peinte en vert','elle tient une feuille'],'Le sens est figuré.'),
written('e:12','Imagine la suite : « Le vent emporta le chapeau de Malo… » Écris quatre phrases avec un début et une fin.','Suite plausible, ordre et résolution.',textRubric('La suite respecte le début proposé.','Les événements sont enchaînés et le récit se termine.')),
oral('o:11','Deux amis veulent jouer à des jeux différents. Propose une solution et explique ton avis.','Toute solution respectueuse et justifiée.',rubric('L’enfant donne une proposition.','Il ou elle justifie son avis sans dévaloriser les autres.'))
]],
5:[[
q('r','r:14','L’affiche indique : « Atelier jardinage, samedi à 10 heures. Apporte une petite bouteille d’eau. Inscription à l’accueil. » Que faut-il apporter ?','une petite bouteille d’eau',['un roman','un ballon'],'L’affiche demande une bouteille d’eau.'),
listen('o:05','Mercredi le groupe part au musée à neuf heures. Apporte un carnet et un crayon. Quels objets faut-il apporter ?','un carnet et un crayon',['un ballon et des bottes','un livre et une assiette'],'Le carnet et le crayon sont les deux objets demandés.'),
q('phrase','c:30','Quelle phrase répond à la consigne : ajoute un détail de lieu à « Le castor nage. » ?','Le castor nage dans la rivière.',['Le castor nage vite.','Le castor dort.'],'Dans la rivière indique le lieu.'),
q('sujet','c:140','Choisis la phrase avec l’accord sujet-verbe correct.','Les enfants construisent.',['Les enfants construit.','Les enfant construisent.'],'Les enfants est pluriel ; construisent s’accorde avec le sujet.'),
q('verbe','c:120','Hier, elle ___ le ballon. (lancer au passé composé)','a lancé',['lance','lancera'],'Le passé composé de lancer utilise avoir + lancé.'),
w('ortho','c:55','Écris chat au pluriel : des ___','chats','Le pluriel régulier de chat : chats.'),
dict('c:215','Nora prépare son sac. Elle range ses livres.','nora prépare son sac. elle range ses livres.'),
q('v','v:12','Pour éviter la répétition de « automobile », quel mot proche peux-tu employer ?','voiture',['maison','paysage'],'Une automobile est une voiture.'),
written('e:13','Raconte en cinq ou six phrases une journée où tu découvres quelque chose de nouveau. Prépare un début, une suite et une fin, puis relis-toi.','Récit personnel ou fictif cohérent, connecteurs et précision.',textRubric('Le texte forme un récit cohérent avec un début, une suite et une fin.','Au moins un connecteur et des mots précis sont employés.')),
oral('o:14','Enrichis cette phrase à voix haute : « Le bateau avance. » Ajoute au moins deux détails utiles.','Exemple : Le grand bateau avance lentement sur la mer. Plusieurs réponses possibles.',rubric('L’idée du bateau qui avance reste présente.','Deux précisions utiles donnent plus d’informations.'))
],[
q('r','r:14','La recette dit : laver les fraises, les couper, puis les mélanger avec les morceaux de pomme. Que fait-on après avoir lavé les fraises ?','on les coupe',['on les cuit','on les met au four'],'La deuxième action est de couper les fraises.'),
listen('o:05','L’atelier de musique commence vendredi à quatorze heures dans la salle deux. Quel jour et quelle salle faut-il retenir ?','vendredi, salle deux',['jeudi, salle deux','vendredi, salle trois'],'Le message indique vendredi et salle deux.'),
q('phrase','c:30','Choisis la phrase qui précise le moment : « Le cycliste pédale. »','Ce matin, le cycliste pédale.',['Le cycliste pédale vite.','Le cycliste s’arrête.'],'Ce matin indique le moment.'),
q('sujet','c:140','Choisis l’accord sujet-verbe correct.','Les fleurs poussent.',['Les fleurs pousse.','Les fleur poussent.'],'Le sujet pluriel commande poussent.'),
q('verbe','c:120','Hier, nous ___ une chanson. (chanter au passé composé)','avons chanté',['chantons','chanterons'],'Avoir au présent + chanté exprime le passé composé.'),
w('ortho','c:180','Complète avec son ou sont : Les cahiers ___ sur la table.','sont','Sont est le verbe être conjugué, accordé avec les cahiers.'),
dict('c:215','Le jardinier arrose les fleurs. Les oiseaux chantent.','le jardinier arrose les fleurs. les oiseaux chantent.'),
q('v','v:12','Quel mot précis désigne l’appareil qui mesure la température ?','thermomètre',['chronomètre','pinceau'],'Le thermomètre mesure la température.'),
written('e:14','Écris une petite lettre de cinq ou six phrases à un ami pour l’inviter à une activité. Indique le lieu, le moment et ce que vous ferez.','Une lettre ou un message avec destinataire et renseignements utiles.',textRubric('La lettre est compréhensible et indique lieu, moment et activité.','Les phrases sont cohérentes et délimitées.')),
oral('o:13','Imagine que ton camarade ne comprend pas une consigne. Explique comment tu peux l’aider et propose une phrase à lui dire.','Une proposition d’aide respectueuse et une formulation claire.',rubric('L’enfant explique comment aider.','Une phrase claire et respectueuse est formulée.'))
]]};
for(const [p,banks] of Object.entries(B))banks.forEach((b,j)=>b.forEach((x,i)=>x.id=p+'-'+(j+1)+'-'+(i+1)));
root.MR055H_BILANS=B;
})(typeof window==='undefined'?globalThis:window);
