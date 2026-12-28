/* MR-FR-055G — écouter, agir, répondre, décrire, dialoguer. Supports originaux. */
(function(root){'use strict';
const data=[],rows=s=>s.trim().split('\n').map(l=>l.split('|').map(v=>v.trim()));
function add(id,title,icon,rule,advanced,example,source,make){const entries=Array.isArray(source)?source:rows(source);if(entries.length!==26)throw Error(id+' : 26 supports attendus, '+entries.length);const banks={};['s','a'].forEach((m,j)=>{const a=entries.slice(j*13,j*13+13).map((r,i)=>({...make(r,m,i),id:id+'-'+m+'-'+(i+1)}));banks[m]={train:a.slice(0,5),test:a.slice(5,10),retry:a.slice(10)}});data.push({id,title,icon,rule,advanced,example,banks})}
const icons={'le cercle':'🔵','le triangle':'🔺','le carré':'🟨','l’étoile':'⭐','la lune':'🌙','le soleil':'☀️','le livre':'📘','le crayon':'✏️','la gomme':'🧽','le sac':'🎒','la pomme':'🍎','la poire':'🍐','la banane':'🍌','la fraise':'🍓','la carotte':'🥕','la tomate':'🍅','le citron':'🍋','le vélo':'🚲','le bus':'🚌','le train':'🚆','le bateau':'⛵','l’avion':'✈️','la voiture':'🚗','le chat':'🐱','le chien':'🐶','le lapin':'🐰','le poisson':'🐟','l’oiseau':'🐦','le cheval':'🐴','la tortue':'🐢','le hérisson':'🦔','le parapluie':'☂️','la chaussure':'👟','le chapeau':'👒','la tasse':'☕','la clé':'🔑','le ballon':'⚽','la cloche':'🔔','la maison':'🏠','l’arbre':'🌳','la fleur':'🌷','le champignon':'🍄','le papillon':'🦋','la guitare':'🎸','le tambour':'🥁','le téléphone':'📱','l’horloge':'🕰️','le réveil':'⏰','le pinceau':'🖌️','le savon':'🧼','le verre':'🥛','la bougie':'🕯️','le cadeau':'🎁','le cerf-volant':'🪁','la bicyclette':'🚲'};
const label=w=>(icons[w]||'')+' '+w;
const choice=([audio,a,b,c,detail])=>({kind:'choice',audio,options:[a,b,c],answer:a,why:detail||'L’information attendue est : '+a+'.'});
const speak=({audio,anchor,criteria,visual=[],turns=null})=>({kind:'speech',audio,anchor,criteria,visual,turns});
add('01','Écouter une consigne simple','👂','Écoute jusqu’au bout. Repère l’action et l’élément demandé avant de répondre.','Sois attentif à un détail qui distingue deux objets. Ne te précipite pas.','On entend « Touche le cercle ». On cherche le cercle parmi les images puis on le touche.',`
Touche le cercle.|le cercle|le carré|le triangle
Montre l’étoile.|l’étoile|le soleil|la lune
Choisis le crayon.|le crayon|le livre|la gomme
Appuie sur la pomme.|la pomme|la poire|la fraise
Montre le vélo.|le vélo|le bus|le train
Touche le chat.|le chat|le chien|le lapin
Choisis la carotte.|la carotte|la tomate|le citron
Montre le parapluie.|le parapluie|la chaussure|le chapeau
Appuie sur la clé.|la clé|la tasse|le téléphone
Touche la cloche.|la cloche|le réveil|l’horloge
Choisis la fleur.|la fleur|l’arbre|le champignon
Montre le poisson.|le poisson|l’oiseau|la tortue
Appuie sur le bateau.|le bateau|l’avion|la voiture
Choisis l’instrument à cordes que l’on tient contre soi : la guitare.|la guitare|le tambour|la cloche
Touche le fruit jaune allongé, la banane.|la banane|le citron|la poire
Montre le moyen de transport qui roule sur des rails : le train.|le train|le bus|le vélo
Choisis l’objet qui sert à peindre avec des poils : le pinceau.|le pinceau|le crayon|le livre
Appuie sur l’objet qui donne de la lumière quand on l’allume : la bougie.|la bougie|la tasse|le cadeau
Touche l’objet qui sert à se laver les mains : le savon.|le savon|la gomme|la clé
Montre l’appareil qui sonne le matin pour nous réveiller : le réveil.|le réveil|le téléphone|la cloche
Choisis l’animal qui a des piquants, le hérisson.|le hérisson|la tortue|le cheval
Montre le fruit rouge avec de petites graines à l’extérieur : la fraise.|la fraise|la pomme|la tomate
Appuie sur l’objet rond avec lequel on joue au football : le ballon.|le ballon|le cercle|la pomme
Touche ce que l’on fait voler avec une ficelle : le cerf-volant.|le cerf-volant|l’avion|l’oiseau
Montre l’objet que tu portes sur la tête : le chapeau.|le chapeau|le sac|la chaussure
Choisis l’animal qui vole et a des ailes colorées : le papillon.|le papillon|l’oiseau|la fleur`,([audio,a,b,c])=>({kind:'choice',audio,options:[a,b,c].map(label),answer:label(a),why:'La consigne demandait précisément '+a+'.'}));
add('02','Comprendre plusieurs consignes successives','🔢','Écoute toutes les actions avant de commencer. Fais-les dans l’ordre demandé.','Retiens trois éléments et les mots d’ordre : d’abord, ensuite, enfin, avant ou après.','On écoute « Touche la lune, puis l’étoile ». On touche d’abord la lune, ensuite l’étoile.',`
le cercle|le carré|le triangle|l’étoile
la pomme|le citron|la poire|la banane
le chat|la tortue|le chien|le cheval
le train|l’avion|le bus|le bateau
la gomme|le crayon|le sac|le livre
la fleur|le soleil|l’arbre|le papillon
la clé|le téléphone|la bougie|la tasse
le lapin|le poisson|l’oiseau|le hérisson
la tomate|la fraise|la carotte|la pomme
la maison|l’arbre|le vélo|la voiture
le chapeau|la chaussure|le parapluie|le sac
la cloche|le réveil|l’horloge|le cadeau
le tambour|la guitare|le ballon|le pinceau
le bateau|le papillon|le citron|le chat
la lune|le crayon|la poire|le vélo
le cheval|la tasse|le soleil|le livre
le triangle|la banane|le téléphone|le pinceau
la bougie|la tortue|la chaussure|la gomme
le bus|la fleur|le réveil|la maison
le poisson|le cadeau|le carré|le tambour
le hérisson|l’arbre|le parapluie|la fraise
le soleil|la clé|le chien|la tomate
le train|le savon|l’étoile|le verre
la pomme|le livre|le chapeau|la guitare
le cerf-volant|le lapin|le crayon|le bateau
l’avion|la carotte|la cloche|la tasse`,([a,b,c,d],m,i)=>{let order=m==='a'?[a,b,c]:[a,b],audio=m==='a'?(i%2?'Touche '+a+'. Ensuite '+b+'. Pour finir, '+c+'.':'D’abord, touche '+a+', puis '+b+' et enfin '+c+'.'):(i%2?'Touche '+a+' avant de toucher '+b+'.':'Touche d’abord '+a+', puis '+b+'.');return {kind:'sequence',audio,options:[a,b,c,d].map(label),answer:order.map(label),why:'L’ordre demandé était : '+order.join(', puis ')+'.'}});
add('03','Écouter et comprendre une phrase','🎧','Écoute la phrase et repère de qui on parle, ce qui se passe et où.','Écoute les précisions de lieu, de moment, de quantité ou de cause.','« Lina range son livre dans le sac. » Que range-t-elle ? Son livre.',`
Sami pose son goûter sur le banc. Où est le goûter ?|sur le banc|dans le sac|sous la table
Nina prend une écharpe rouge. De quelle couleur est son écharpe ?|rouge|bleue|verte
Le chien de Malo aboie dans le jardin. Quel animal aboie ?|le chien|le chat|le lapin
Éva remplit sa gourde avant le sport. Que remplit-elle ?|sa gourde|son cartable|son bol
Les enfants dessinent un bateau. Que dessinent-ils ?|un bateau|un avion|un arbre
Adam met ses bottes pour sortir. Que met-il ?|ses bottes|son bonnet|ses gants
Le facteur remet une lettre à Rose. Qui reçoit la lettre ?|Rose|le facteur|le voisin
Le merle chante près de la fenêtre. Où chante-t-il ?|près de la fenêtre|dans le grenier|sous le pont
Le père d’Ana prépare une omelette. Que prépare-t-il ?|une omelette|une salade|une soupe
Yanis apporte deux pommes à sa sœur. Combien de pommes apporte-t-il ?|deux|trois|quatre
Le train quitte la gare à midi. Quand quitte-t-il la gare ?|à midi|le soir|la nuit
Le chaton s’endort sur le coussin. Où dort-il ?|sur le coussin|sous la chaise|dans la cour
La maîtresse distribue des feuilles. Que distribue-t-elle ?|des feuilles|des stylos|des livres
Après le déjeuner, Imane rapporte la boîte à la cuisine. Quand rapporte-t-elle la boîte ?|après le déjeuner|avant le déjeuner|le matin avant l’école
Le petit renard se cache derrière le buisson pour éviter le bruit. Pourquoi se cache-t-il ?|pour éviter le bruit|pour prendre un goûter|pour se baigner
Avant de ranger la table, Noah finit son dessin. Quelle action fait-il en premier ?|il finit son dessin|il range la table|il sort du jardin
La cloche sonne pendant que les élèves lisent. Quelle activité font les élèves ?|ils lisent|ils dessinent|ils mangent
Le sac bleu d’Abel contient un cahier et trois crayons. Combien de crayons contient-il ?|trois|deux|quatre
Lola préfère le pull vert au pull jaune car il est plus chaud. Quel pull choisit-elle ?|le vert|le jaune|le bleu
Le vélo est rangé à gauche de la porte, près du banc. Où est le vélo ?|à gauche de la porte|à droite de la porte|sur le toit
Bien que la pluie s’arrête, Mila garde son parapluie ouvert. Que garde-t-elle ouvert ?|son parapluie|la porte|la fenêtre
Le marin attache la corde avant de quitter le port. Quelle action vient d’abord ?|il attache la corde|il quitte le port|il lève la voile
Le professeur montre le dessin du hérisson, pas celui du lapin. Quel dessin montre-t-il ?|le hérisson|le lapin|le chien
Sofia place le dictionnaire sous le cahier, au milieu de la table. Quel objet est sous le cahier ?|le dictionnaire|la trousse|la règle
Le bus ne s’arrête pas à la mairie mais à la gare. Où s’arrête-t-il ?|à la gare|à la mairie|au stade
Léo termine sa soupe parce qu’il a encore faim. Pour quelle raison la termine-t-il ?|il a encore faim|il a froid|il n’aime pas la soupe`,choice);
add('04','Écouter et comprendre une histoire','📖','Écoute le début, ce qui arrive au personnage et la fin. Cherche les informations utiles à la question.','Repère un lien entre les événements et les indices qui expliquent ce que fait le personnage.','Une fillette perd son gant. Son ami le retrouve dans la cour. Elle le remercie. Qui retrouve le gant ? Son ami.',`
La famille de Lou part au parc. Lou oublie sa gourde sur la table. Son frère la lui apporte avant le départ. Quel objet Lou avait-il oublié ?|sa gourde|son ballon|sa veste
Au marché, Amir choisit des pommes pour une tarte. Il les range dans un panier. En rentrant, il aide son père à les couper. Que vont-ils préparer ?|une tarte|une soupe|un gâteau au chocolat
Zoé voit un oiseau blessé dans la cour. Elle appelle un adulte qui contacte un centre de soins. Zoé attend un peu plus loin. Qui appelle-t-elle ?|un adulte|un enfant inconnu|un chien
Le vent emporte la casquette de Tom. Elle tombe près d’un arbre. Lina la ramasse et la lui rend. Où tombe la casquette ?|près d’un arbre|dans une rivière|sur un toit
Nora cherche un livre de contes. Elle va à la bibliothèque. La bibliothécaire lui indique une étagère. Où cherche-t-elle le livre ?|à la bibliothèque|à la piscine|au marché
Un chaton se cache sous un meuble. Il a peur du bruit de l’aspirateur. Rose attend que le bruit s’arrête pour l’appeler. Où se cache le chaton ?|sous un meuble|dans un arbre|sur un vélo
Le mercredi, Malik prépare son sac de judo. Il prend sa ceinture et sa tenue. Puis il rejoint le club avec sa mère. Quelle activité pratique Malik ?|le judo|la natation|le football
Il pleut au moment de sortir. Emma trouve un grand parapluie. Elle le partage avec son amie. Que partage Emma ?|un parapluie|un manteau|un gâteau
Le petit bateau de Jules flotte dans la mare. Le vent le pousse jusqu’au bord. Jules le récupère avec un bâton. Que récupère-t-il ?|le bateau|un poisson|une plume
Anna plante une graine. Elle l’arrose chaque matin. Quelques jours plus tard, une petite pousse apparaît. Que fait Anna chaque matin ?|elle arrose la graine|elle la déterre|elle cueille la fleur
Les élèves préparent un spectacle. Ils répètent une chanson. Le vendredi, leurs familles viennent les écouter. Quel jour les familles viennent-elles ?|vendredi|lundi|mardi
Noé monte dans le bus avec son père. Ils descendent devant le musée. Noé regarde des tableaux colorés. Où vont-ils ?|au musée|au parc|à la gare
Élise trouve un bonnet dans le couloir. Elle voit le prénom de Léo sur l’étiquette. Elle le rapporte à son camarade. À qui appartient le bonnet ?|Léo|Élise|la maîtresse
Le groupe de randonnée s’arrête au pied d’une colline. Aya remarque des traces d’animaux dans la boue. Le guide explique qu’elles sont fraîches. Ils les observent sans les effacer. Qu’a observé Aya ?|des traces d’animaux|des fleurs coupées|une carte
Le vélo de Maya a un pneu dégonflé. Elle veut rejoindre ses amis mais ne peut pas rouler normalement. Son oncle lui prête une pompe. Elle regonfle le pneu avant de partir. Pourquoi emprunte-t-elle la pompe ?|pour regonfler le pneu|pour laver le vélo|pour changer le casque
Le train de Lina est annoncé avec du retard. Elle attend avec sa mère sur le quai. Un message indique une nouvelle heure. Elles décident de rester à la gare. Pourquoi attendent-elles ?|le train a du retard|la gare est fermée|elles ont perdu leurs chaussures
Louis découvre une plante aux feuilles sèches. Il regarde la terre et constate qu’elle est sèche aussi. Il verse un peu d’eau. Le lendemain, les feuilles se redressent. Quel indice suggère un manque d’eau ?|la terre est sèche|les feuilles sont vertes|le pot est rond
À la piscine, Inès cherche ses lunettes. Elle les avait posées près de la serviette. Son amie lui montre le banc à côté. Inès les trouve et la remercie. Où devaient se trouver les lunettes ?|près de la serviette|dans le bassin|dans le bus
Un groupe construit une cabane avec des cartons. Le toit s’effondre car les côtés ne tiennent pas. Adam propose de fixer les bords. Après la réparation, le toit reste en place. Quelle était la difficulté ?|le toit s’effondrait|les cartons étaient mouillés|la cabane était trop haute
Sacha prépare une lettre pour son cousin. Il écrit le message puis ferme l’enveloppe. Il oublie le timbre ; sa sœur le lui signale. Il colle le timbre avant de poster la lettre. Que manquait-il ?|le timbre|l’enveloppe|le message complet
La classe visite un moulin. Le guide montre les ailes qui tournent grâce au vent. Les élèves observent aussi la farine fabriquée à partir du grain. Ils notent deux découvertes. Qu’est-ce qui fait tourner les ailes ?|le vent|la farine|la pluie
Le hérisson sort le soir et cherche des aliments. Lorsqu’il entend un chien, il se met en boule. Le chien s’éloigne. Le hérisson reprend sa recherche. Pourquoi se met-il en boule ?|pour se protéger|pour dormir sur un coussin|pour rouler plus vite
Le chef du groupe annonce une chasse au trésor. Chaque enfant reçoit un indice. Lila rassemble les indices avant que le groupe choisisse une direction. Ils trouvent le coffre ensemble. Qu’est-ce qui les a aidés ?|rassembler les indices|partir seuls|ignorer la carte
La pluie a interrompu le pique-nique. Les amis se réfugient dans un abri. Ils partagent leurs sandwichs à l’intérieur. Dès que la pluie cesse, ils jouent dehors. Pourquoi changent-ils de lieu ?|à cause de la pluie|à cause du vent dès le matin|pour acheter un repas
Le cahier de musique de Samir est resté chez lui. Il demande poliment à partager celui de son voisin. Ils suivent ensemble la partition. Après le cours, Samir prépare son sac pour ne plus l’oublier. Comment résout-il son problème ?|il partage le cahier du voisin|il quitte le cours|il emprunte une guitare
Une affiche du musée indique que certaines salles sont fermées. La famille choisit un autre parcours. Elle visite les sculptures puis les portraits. Elle gardera les salles fermées pour une autre fois. Pourquoi modifie-t-elle le parcours ?|certaines salles sont fermées|le musée est vide|les portraits sont interdits`,choice);
add('05','Retenir les informations importantes','🧠','Un message oral donne parfois un lieu, un moment ou une action à retenir. Écoute ce qui est utile.','Distingue les détails secondaires des informations nécessaires à l’action. Tu peux te répéter mentalement les renseignements.','« Rendez-vous à la bibliothèque mardi à 15 heures. » Retenir le lieu et l’heure.',`
Demain, apporte un cahier vert pour l’activité en classe. Quel cahier faut-il apporter ?|le cahier vert|le cahier rouge|le cahier bleu
Le goûter est à seize heures dans la salle bleue. À quelle heure est le goûter ?|seize heures|quinze heures|dix-sept heures
La sortie a lieu jeudi. Les sacs restent en classe. Quel jour a lieu la sortie ?|jeudi|vendredi|mercredi
L’atelier de dessin se déroule dans la salle trois. Quelle salle ?|salle trois|salle deux|salle quatre
À la récréation, rends le livre à Maria. À qui faut-il rendre le livre ?|Maria|Louis|Sami
Pour le jardinage, apporte une petite bouteille d’eau. Que faut-il apporter ?|une bouteille d’eau|un ballon|un crayon
Le match commence à dix heures. Sois prêt avant le début. À quelle heure commence le match ?|dix heures|neuf heures|onze heures
Le rendez-vous est devant la mairie. Où faut-il se retrouver ?|devant la mairie|devant la gare|devant le musée
Le bus part à neuf heures et demie. À quelle heure part-il ?|neuf heures et demie|neuf heures|dix heures et demie
La trousse rouge appartient à Léna. À qui appartient-elle ?|Léna|Nora|Emma
Le panier de fruits est sur le meuble du hall. Où est-il ?|sur le meuble du hall|sous la table|dans le garage
Le professeur demande trois feuilles blanches. Combien de feuilles ?|trois|deux|quatre
Le cours de danse est déplacé à mercredi. Quel jour faut-il retenir ?|mercredi|mardi|vendredi
Pour la sortie de vendredi, arrive à huit heures devant l’école avec un pique-nique. Quelle combinaison est correcte ?|vendredi, huit heures, pique-nique|jeudi, huit heures, ballon|vendredi, neuf heures, cahier
L’atelier de musique aura lieu mardi dans la salle quatre. Apporte ton cahier de chansons. Que faut-il retenir ?|mardi, salle quatre, cahier de chansons|lundi, salle quatre, trousse|mardi, salle trois, ballon
Le train est bleu, mais il faut retenir son départ à dix heures vingt, quai cinq. À quel quai se rend-on ?|quai cinq|quai quatre|quai deux
Le musée est dans une grande rue. La visite commence à quatorze heures ; le groupe se retrouve devant l’entrée. Quand commence la visite ?|quatorze heures|quinze heures|treize heures
Le programme annonce mardi peinture et jeudi sport. Pour le sport, prépare tes baskets. Quel jour faut-il les apporter ?|jeudi|mardi|lundi
La bibliothèque ferme à dix-sept heures. Le livre doit être rendu aujourd’hui avant la fermeture. Quelle information est essentielle ?|rendre le livre aujourd’hui avant dix-sept heures|rendre le livre demain soir|lire après dix-sept heures
Le cours de piscine est à quinze heures. Apporte ton maillot et ta serviette. Quel ensemble faut-il emporter ?|maillot et serviette|casque et vélo|cahier et trousse
Le spectacle du samedi commence à quinze heures. Les participants arrivent à quatorze heures et demie. À quelle heure doivent arriver les participants ?|quatorze heures et demie|quinze heures|seize heures
La cantine sert un dessert aux pommes. La classe se retrouve à midi, devant la porte de la cantine. Quel lieu et moment sont à retenir ?|devant la cantine à midi|devant la salle de sport à midi|devant la cantine à treize heures
La salle habituelle est fermée. Mardi, le groupe aura rendez-vous dans la salle six au lieu de la salle deux. Quelle salle faut-il retenir ?|salle six|salle deux|salle quatre
Le professeur distribue des feuilles jaunes. Pour demain, chacun doit préparer un exposé sur un animal. Quelle est la tâche pour demain ?|préparer un exposé sur un animal|colorier les feuilles|préparer un dessin de la classe
Le pique-nique est annulé à cause de la pluie. Apporte quand même tes affaires de classe. Que faut-il retenir ?|apporter les affaires de classe|apporter seulement un pique-nique|rester chez soi
La promenade se termine à seize heures au parc. Les parents retrouvent les enfants à la grille principale. Quel rendez-vous est correct ?|seize heures à la grille principale|quinze heures à la gare|seize heures à la piscine`,choice);
const coreSpeech=['La réponse respecte ce qui est demandé.','L’idée est compréhensible. Les pauses, le bégaiement et l’accent ne comptent pas contre l’enfant.'];
add('06','Répondre oralement à une question','🗣️','Écoute la question, prends le temps de réfléchir et réponds à voix haute.','Donne une réponse précise et ajoute, si la question le demande, un détail important.','Si on demande « Où est le livre ? », réponds « Le livre est sur la table. »',`
Quel animal a des ailes et peut voler dans le ciel ?|un oiseau, ou un autre animal volant adapté
Que fais-tu avec une gomme ?|effacer un trait ou une écriture
Quel objet permet de savoir l’heure ?|une montre, une horloge ou un réveil
Quelle saison vient après l’hiver en France ?|le printemps
À quoi sert un parapluie ?|se protéger de la pluie
Où peut-on emprunter un livre ?|à la bibliothèque ou un autre lieu adapté
Que boit-on quand on a soif ?|de l’eau ou une boisson adaptée
Que fais-tu avec une règle pour tracer un trait ?|tracer un trait droit
Quel métier prépare le pain ?|boulanger ou boulangère
Que fait un feu tricolore rouge pour les véhicules ?|il leur demande de s’arrêter
Quel fruit est jaune, courbé et s’épluche ?|la banane
Comment appelle-t-on l’endroit où les trains s’arrêtent pour prendre les voyageurs ?|une gare
Quel animal miaule ?|le chat
Le sac de Léa est sous la chaise. Où se trouve-t-il ?|sous la chaise, dans une phrase
La classe prépare un gâteau avec des œufs et de la farine. Quels sont les deux ingrédients cités ?|œufs et farine
Le train part à huit heures du quai trois. Quel quai faut-il retenir ?|quai trois
L’eau du lac est transparente. Que peut-on voir au fond ?|les éléments visibles, par exemple les cailloux
Le ciel devient très sombre et on entend le tonnerre. Quel événement météo est probable ?|un orage
Le poisson nage dans un aquarium. À quoi servent ses nageoires ?|à l’aider à nager ou se diriger
La bicyclette a deux pneus dégonflés. Quel outil peut aider à les regonfler ?|une pompe
Le boulanger sort la baguette du four. Pourquoi faut-il faire attention en la tenant ?|elle peut être chaude
Le chien de Noé se met à l’ombre après avoir couru. Pourquoi peut-il chercher l’ombre ?|pour se rafraîchir ou se reposer
Sofia lit une histoire à son petit frère. Qui écoute l’histoire ?|le petit frère de Sofia
Le bus ne s’arrête pas à la mairie, mais à l’école. Où s’arrête-t-il ?|à l’école
Le panier contient des fraises, des pommes et des poires. Nomme les trois fruits.|les fraises, les pommes et les poires
Le spectacle commence à quinze heures, mais les acteurs arrivent une heure avant. À quelle heure arrivent-ils ?|quatorze heures`,([audio,anchor],m)=>speak({audio,anchor,criteria:[m==='a'?'Les informations demandées sont exactes et suffisamment précises.':'La réponse apporte une information juste.', 'L’enfant répond à voix haute par une phrase ou un groupe oral compréhensible.',coreSpeech[1]]}));
add('07','Formuler une phrase orale complète','💬','Dis de qui ou de quoi tu parles, puis ce que cette personne ou chose fait.','Ajoute une précision utile de lieu, de moment ou de manière tout en gardant une phrase claire.','Avec chat + dormir : « Le chat dort. »',`
🐶|le chien|court|dans le parc
👧|la fillette|dessine|en classe
🐦|l’oiseau|chante|sur une branche
👦|le garçon|lit|à la bibliothèque
🐱|le chat|saute|sur le fauteuil
👩‍🍳|la cuisinière|prépare le repas|dans la cuisine
🐟|le poisson|nage|dans le bassin
👨‍🌾|le jardinier|plante une graine|dans le jardin
🚂|le train|s’arrête|à la gare
🐢|la tortue|avance|sur le chemin
👧|la petite fille|chante|dans la cour
🌧️|la pluie|tombe|sur les toits
🧑‍🎨|le peintre|peint|dans son atelier
🏀|le sportif|lance le ballon|au gymnase
🐝|l’abeille|butine une fleur|dans le verger
🧑‍🚒|la pompière|range le matériel|à la caserne
🦋|le papillon|vole|au-dessus des fleurs
👩‍🏫|la maîtresse|explique une règle|au tableau
🐴|le cheval|galope|dans le pré
🧑‍🔬|la scientifique|observe une feuille|au laboratoire
🚲|le cycliste|pédale|sur la piste
🧑‍🎤|le chanteur|répète un refrain|sur scène
🧑‍🍳|le pâtissier|décore un gâteau|dans son atelier
🐿️|l’écureuil|ramasse des noix|près du chêne
🧑‍🚀|l’astronaute|flotte|dans la station spatiale
🌊|la vague|se brise|sur le rivage`,([icon,subject,action,place],m)=>speak({audio:'Fais une phrase complète avec : '+subject+' ; '+action+(m==='a'?' ; '+place:'')+'.',anchor:'Exemple possible : '+subject[0].toUpperCase()+subject.slice(1)+' '+action+(m==='a'?' '+place:'')+'.',visual:[icon],criteria:['La phrase indique de qui ou de quoi on parle.','Elle indique une action'+(m==='a'?' et une précision de lieu.':'.'),coreSpeech[1]]}));
add('08','Reformuler une consigne','🔁','Écoute la consigne. Explique avec tes propres mots ce qu’il faut faire.','Reformule les actions sans en oublier et conserve leur ordre.','« Entoure le verbe. » Tu peux dire : « Je dois faire un rond autour du verbe. »',`
Entoure le mot « chien ».|faire un rond autour du mot chien
Souligne la date sur le cahier.|tracer un trait sous la date
Range les nombres du plus petit au plus grand.|classer les nombres en ordre croissant
Barre le mot qui n’appartient pas à la liste.|rayer l’intrus
Coche la bonne réponse.|faire une marque dans la case de la bonne réponse
Recopie la phrase sans changer les mots.|écrire exactement la phrase
Relie chaque animal à son nom.|joindre chaque image d’animal à son nom
Colorie le triangle en bleu.|mettre du bleu à l’intérieur du triangle
Complète le mot avec la lettre manquante.|écrire la lettre qui manque
Lis le texte à voix haute.|dire les mots du texte oralement
Dessine quatre étoiles.|faire quatre dessins d’étoiles
Choisis le plus grand des deux objets.|sélectionner celui qui est le plus grand
Justifie ta réponse.|expliquer pourquoi on a répondu ainsi
Lis la phrase, puis souligne le verbe.|lire puis tracer un trait sous le verbe
Écris la date avant de recopier la consigne.|écrire la date puis la consigne
Colorie les carrés en rouge et les cercles en vert.|rouge pour carrés, vert pour cercles
Compte les pommes puis ajoute deux poires au dessin.|compter les pommes puis dessiner deux poires
Observe l’image, décris le personnage puis explique ce qu’il fait.|regarder, nommer/décrire le personnage, dire son action
Recopie le titre, saute une ligne et commence ton texte.|recopier titre, laisser ligne vide, écrire texte
Lis les deux propositions avant de cocher celle qui est juste.|lire les deux réponses puis cocher la bonne
Range les mots dans l’ordre alphabétique, puis recopie-les.|classer selon l’alphabet, ensuite écrire les mots
Entoure les noms et souligne seulement les verbes.|ronds autour des noms, traits sous les verbes
Cherche l’intrus, barre-le et explique ton choix.|trouver, rayer, expliquer pourquoi
Écoute l’histoire puis raconte le début, le milieu et la fin.|écouter et raconter les trois parties dans l’ordre
Prends une règle, mesure le segment et écris la longueur.|prendre la règle, mesurer, noter longueur
Compare les deux images et cite une ressemblance et une différence.|observer les deux images, dire ce qui est pareil et ce qui diffère`,([audio,anchor],m)=>speak({audio:'Écoute cette consigne et redis avec tes mots ce que tu dois faire. '+audio,anchor,criteria:['La reformulation conserve l’action et les éléments demandés.',m==='a'?'Elle conserve toutes les étapes et leur ordre.':'L’enfant utilise ses propres mots, sans être obligé de répéter exactement.',coreSpeech[1]]}));
add('09','Décrire une image, une personne ou un lieu','🖼️','Observe la scène. Nomme les éléments visibles et donne une précision.','Organise ta description : commence par le lieu ou le personnage principal, puis ajoute plusieurs détails.','Si tu vois un arbre, un vélo et une maison, tu peux dire : « Je vois une maison avec un arbre et un vélo. »',`
🏠 🌳 🚲|maison, arbre, vélo
🐱 🛋️ 🧶|chat, canapé, pelote
🌳 🐦 ☀️|arbre, oiseau, soleil
👧 📚 🎒|fillette, livres, sac
🏖️ ☂️ ⚽|plage, parasol, ballon
🐟 🌿 💧|poisson, plantes, eau
🚂 🚉 🧳|train, gare, valise
👨‍🍳 🍲 🥄|personne qui cuisine, plat, cuillère
🐶 🦴 🏡|chien, os, maison
🎂 🎈 🎁|gâteau, ballon, cadeau
🌂 🌧️ 👟|parapluie, pluie, chaussure
🌷 🐝 🌿|fleur, abeille, plante
🧑‍🎨 🎨 🖌️|peintre, palette, pinceau
🏔️ 🏕️ 🎒 🥾|montagne, tente, sac, chaussure de randonnée
🏫 📘 ✏️ 🪑|école, livre, crayon, chaise
🌊 ⛵ 🗼 ☀️|mer, bateau, tour, soleil
🌳 🦋 🍄 🐿️|arbre, papillon, champignon, écureuil
🚦 🚙 🚸 🛣️|feu, voiture, passage, route
🛒 🍎 🥕 🥖|chariot, pomme, carotte, pain
🏟️ 🏀 👟 🥇|stade, ballon, chaussure, médaille
🧑‍🚀 🚀 🌙 ⭐|astronaute, fusée, lune, étoile
👵 🧶 🪑 ☕|personne âgée, laine, chaise, tasse
🏰 👑 🐴 🌳|château, couronne, cheval, arbre
🐮 🐔 🌾 🚜|vache, poule, champ, tracteur
🏞️ 🌉 🐦 🛶|paysage, pont, oiseau, embarcation
🧒 🕰️ 🖼️ 🏠|enfant, horloge, tableau, maison`,([scene,anchor],m)=>speak({audio:m==='s'?'Observe cette scène en pictogrammes. Décris ce que tu vois.':'Observe ces pictogrammes. Présente la scène, puis décris au moins deux détails que tu peux réellement voir.',anchor:'Éléments visibles : '+anchor+'. N’exige pas un lieu ou une action non représentée.',visual:scene.split(' '),criteria:['L’enfant nomme des éléments qui figurent dans les pictogrammes.',m==='a'?'Il ou elle organise la description et donne au moins deux détails.':'Il ou elle formule une description avec au moins deux éléments.',coreSpeech[1]]}));
add('10','Raconter les événements dans l’ordre','⏳','Explique ce qui arrive d’abord, ensuite, puis à la fin.','Utilise des mots de liaison pour raconter une suite d’événements en conservant le sens et l’ordre.','D’abord, Léa prépare son sac. Ensuite, elle se rend à l’école. Enfin, elle s’installe en classe.',`
Malo mélange la pâte. Il verse la pâte dans un moule. Il met le moule au four.|mélanger, verser, mettre au four
Anna plante une graine. Elle l’arrose. Plusieurs jours après, une pousse apparaît.|planter, arroser, pousse
Le père ferme la valise. La famille monte dans le train. Elle arrive à la mer.|fermer valise, train, mer
Lina ramasse une pomme. Elle la lave. Elle la mange.|ramasser, laver, manger
Le peintre prépare les couleurs. Il peint la toile. Il lave ses pinceaux.|préparer, peindre, laver
Le chien entend la sonnette. Il court vers la porte. Son maître l’appelle.|entend, court, appel
Nina prend un livre. Elle lit une page. Elle referme le livre.|prendre, lire, refermer
La classe enfile ses manteaux. Elle sort dans la cour. Elle revient en classe.|manteaux, sortie, retour
Un papillon sort de sa chrysalide. Il déplie ses ailes. Il s’envole.|sortir, déplier ailes, s’envoler
Le facteur trie les lettres. Il part à vélo. Il dépose les lettres.|trier, partir, déposer
Sami prépare sa tenue. Il rejoint le gymnase. Il fait son échauffement.|tenue, gymnase, échauffement
Le ciel se couvre. La pluie commence. Nous ouvrons le parapluie.|nuages, pluie, parapluie
Rose coupe une feuille de papier. Elle plie le papier. Elle fabrique une petite boîte.|couper, plier, fabriquer
Le jardinier observe une plante fanée. Il touche la terre sèche. Il arrose la plante. Le lendemain, les feuilles se redressent.|observer, terre sèche, arroser, redressement
Le bus arrive. Les voyageurs montent. Le conducteur ferme les portes. Le bus part.|arrivée, montée, fermeture, départ
Mina oublie sa trousse. Elle essaie de la chercher dans son cartable. Son voisin lui prête un stylo. Elle commence l’exercice.|oubli, recherche, prêt, travail
Le petit bateau s’éloigne du bord. Le vent le pousse vers les roseaux. Jules le récupère avec une épuisette. Il repart avec son jouet.|éloignement, roseaux, récupérer, repartir
L’atelier débute par une explication. Les enfants découpent les formes. Ils les assemblent. Ils présentent leurs affiches.|explication, découper, assembler, présenter
Le gâteau est prêt. Il refroidit. Les enfants le décorent. Ils le partagent au goûter.|gâteau prêt, refroidissement, décoration, partage
La bibliothèque reçoit de nouveaux livres. La bibliothécaire les enregistre. Elle les classe. Les lecteurs peuvent les emprunter.|réception, enregistrement, classement, emprunt
Yanis ramasse les déchets du parc. Il les trie. Il les dépose dans les bacs adaptés. Le parc est plus propre.|ramasser, trier, déposer, résultat
Une roue de vélo est crevée. Léo la fait réparer. Il vérifie la pression du pneu. Il reprend sa promenade.|crevaison, réparer, vérifier, promenade
Le chat grimpe dans l’arbre. Il hésite à descendre. Une adulte le rassure. Il rejoint le sol.|grimpe, hésite, rassuré, descend
Le guide montre une carte. Les randonneurs choisissent le sentier. Ils suivent les marques. Ils atteignent le refuge.|carte, choix, marques, refuge
L’orage commence. La famille rentre dans la maison. Elle attend que la pluie cesse. Elle ressort quand le ciel s’éclaircit.|orage, rentrer, attendre, ressortir
La classe s’entraîne à une chanson. Elle répète avec les instruments. Elle présente le spectacle. Les familles applaudissent.|entraînement, répétition, spectacle, applaudissements`,([story,anchor],m)=>speak({audio:story+' '+(m==='a'?'Raconte cette histoire à quelqu’un qui ne l’a pas entendue. Utilise des mots de liaison.':'Redis les événements dans leur ordre.'),anchor,criteria:['Les étapes essentielles sont racontées dans le bon ordre.',m==='a'?'La narration utilise des mots de liaison, comme d’abord, puis ou enfin.':'L’enfant distingue le début et la fin.',coreSpeech[1]]}));
add('11','Exprimer ses émotions et ses opinions','💛','Tu peux dire ce que tu ressens ou ce que tu préfères. Les personnes peuvent avoir des avis différents.','Exprime ton avis et explique pourquoi, avec respect. Tu peux aussi proposer une autre idée.','« Je préfère les histoires d’animaux parce qu’elles me font rire. »',`
Imagine un personnage qui découvre un cadeau surprise. Que pourrait-il ressentir ?|un sentiment plausible lié à la surprise
Imagine une fillette qui rate un lancer après avoir beaucoup essayé. Quel sentiment pourrait-elle ressentir ?|un sentiment plausible ; pas de sentiment imposé
Imagine un enfant qui réussit un puzzle difficile. Comment pourrait-il se sentir ?|un sentiment lié à la réussite
Quel jeu préfères-tu, le puzzle ou le ballon ?|une préférence libre
Que préfères-tu dessiner, un animal ou un paysage ?|un choix libre
Un personnage est seul à la récréation. Que pourrait-il ressentir ?|un sentiment plausible sans jugement
Ton équipe gagne un petit jeu. Comment pourrais-tu te sentir ?|une émotion choisie
Tu goûtes un fruit nouveau. Quel est ton avis ?|un avis libre et respectueux
Tu lis une histoire amusante. Qu’as-tu envie de dire à propos de l’histoire ?|une impression personnelle
Imagine le premier jour dans un nouveau club. Quel sentiment pourrait avoir le personnage ?|une émotion plausible
Tu peux choisir un livre ou un jeu de construction. Que préfères-tu ?|une préférence libre
Imagine un animal de dessin animé qui a perdu son jouet. Que pourrait-il ressentir ?|un sentiment plausible
Quel moment de la journée aimes-tu le plus ?|un choix libre
Un ami préfère un autre sport que toi. Dis ton avis avec respect et donne une raison.|exprimer son avis sans dévaloriser celui de l’autre
Choisis entre apprendre une chanson ou une danse. Explique ton choix.|préférence et raison
Imagine qu’un personnage trouve le chemin difficile en randonnée. Comment pourrait-il se sentir et que pourrait-il demander ?|émotion plausible et demande d’aide
Deux enfants ne sont pas d’accord sur un jeu. Propose ton avis et une solution.|avis respectueux et solution possible
Que penses-tu d’un livre avec beaucoup d’images et peu de texte ? Justifie ton avis.|opinion et raison
Tu préfères une sortie au musée ou au parc. Explique pourquoi.|choix et raison
Un personnage fait une erreur puis réussit au second essai. Décris ce qu’il pourrait ressentir.|émotions plausibles liées aux deux moments
Imagine que tu veuilles changer les règles d’un jeu. Propose une idée et explique-la.|proposition claire et raison
Que penses-tu de partager ses jouets lors d’un jeu ? Donne une raison.|avis respectueux et raison
Un camarade propose un dessin collectif. Dis si cela te plaît et explique pourquoi.|avis libre et raison
Préfères-tu découvrir une nouvelle recette ou une nouvelle chanson ? Explique.|choix libre et raison
Un enfant reçoit une bonne nouvelle et un autre reste déçu. Comment peuvent-ils ressentir des choses différentes ?|deux émotions plausibles, sans critique
Quel changement proposerais-tu pour rendre le coin lecture plus agréable ? Explique ton idée.|proposition et justification`,([audio,anchor],m)=>speak({audio,anchor,criteria:['L’enfant formule un sentiment, un choix ou une idée en lien avec la situation.',m==='a'?'Il ou elle ajoute une raison ou une proposition et respecte les avis différents.':'Il ou elle exprime son idée librement, sans réponse imposée.',coreSpeech[1]]}));
add('12','Expliquer et justifier une réponse','💡','Quand on te demande pourquoi, donne une raison. Tu peux utiliser « parce que ».','Explique avec un ou plusieurs indices et relie ton idée à la situation.','« Je prends un manteau parce qu’il fait froid. »',`
Pourquoi faut-il fermer le robinet après s’être lavé les mains ?|éviter de gaspiller l’eau
Pourquoi porte-t-on un casque à vélo ?|protéger la tête
Pourquoi met-on les livres dans un sac lorsqu’on les transporte ?|les protéger ou faciliter le transport
Pourquoi arrose-t-on une plante quand sa terre est sèche ?|elle a besoin d’eau
Pourquoi utilise-t-on une règle pour tracer un trait droit ?|la règle guide le trait
Pourquoi attend-on le feu vert avant de traverser lorsqu’il y a un feu piéton ?|traverser selon les règles de sécurité
Pourquoi range-t-on les jouets après avoir joué ?|éviter de les perdre, ranger l’espace ou prévenir les chutes
Pourquoi met-on des chaussures pour marcher dehors ?|protéger les pieds
Pourquoi relit-on un devoir ?|repérer ou corriger les erreurs
Pourquoi utilise-t-on un parapluie quand il pleut ?|rester au sec
Pourquoi met-on des aliments au réfrigérateur quand ils doivent rester frais ?|les conserver au frais
Pourquoi partage-t-on les cartes avant de jouer ?|chacun ait sa part et puisse jouer
Pourquoi demande-t-on de l’aide si une consigne n’est pas comprise ?|pouvoir comprendre et réaliser l’activité
Le sol est mouillé et difficile à traverser sans glisser. Pourquoi marcher lentement ?|éviter de glisser ; s’appuyer sur l’indice du sol humide
Un album est prêté par la bibliothèque. Pourquoi le ranger soigneusement et le rendre à temps ?|le préserver et permettre à d’autres de le lire
La nuit tombe et le cycliste veut être vu. Pourquoi allume-t-il son éclairage ?|voir et être visible
Le jardin est plein de petits déchets. Pourquoi les trier plutôt que les mélanger tous ?|les déposer dans les bacs adaptés ou faciliter le recyclage
Deux élèves ont des résultats différents au même calcul. Comment peuvent-ils vérifier leur réponse ?|refaire le calcul ou utiliser une opération inverse ; justifier
Le cahier porte le prénom de Mila. Comment sais-tu à qui il appartient ?|indice du prénom
Il faut mesurer une table. Pourquoi est-il plus utile de prendre un mètre ruban qu’une petite règle ?|mesurer plus facilement une grande longueur
Le groupe veut entendre une histoire. Pourquoi chacun parle-t-il à son tour ?|écouter et comprendre les autres
Une graine est placée dans un pot avec de la terre. Pourquoi surveiller l’humidité de la terre ?|eau nécessaire à la croissance, éviter l’excès
Un texte raconte que le héros tremble et cherche un abri pendant l’orage. Quel indice peut suggérer sa peur ?|tremble ou cherche un abri ; expliquer que c’est une hypothèse
Le dessin est presque terminé mais il manque une fenêtre comme sur le modèle. Pourquoi comparer au modèle avant de finir ?|repérer ce qui manque
Il y a deux chemins : l’un est boueux, l’autre sec. Lequel choisirais-tu pour garder tes chaussures sèches ? Justifie.|chemin sec, la boue peut mouiller/salir les chaussures
Un camarade n’a pas entendu le début de l’histoire. Pourquoi reformuler plutôt que simplement répondre oui ou non ?|lui donner les informations nécessaires`,([audio,anchor],m)=>speak({audio,anchor,criteria:['La réponse explique la raison au lieu de répéter la question.',m==='a'?'Elle s’appuie sur un indice ou une explication précise.':'Elle utilise des mots pour donner une raison, par exemple « parce que ».',coreSpeech[1]]}));
add('13','Participer à un dialogue','👥','Écoute ton interlocuteur. Attends ton tour, réponds à ce qu’il dit et reste poli.','Réagis à plusieurs interventions, pose une question utile ou propose une solution en respectant l’autre.','L’autre dit « Bonjour, puis-je jouer ? » Tu réponds, puis tu écoutes la suite de l’échange.',`
Bonjour ! Puis-je emprunter ta règle ?|Merci. Quand dois-je te la rendre ?|réponse à la demande puis moment ou condition de retour
Bonjour, tu cherches un livre ?|Aimes-tu les histoires d’animaux ?|réponse sur le livre puis préférence
Peux-tu me montrer où est la porte ?|Merci, et où est la fenêtre ?|direction pour chaque élément
Salut ! Tu veux jouer au ballon ?|Quel jeu voudrais-tu faire avec le ballon ?|réponse puis jeu proposé
Bonjour ! As-tu compris la consigne ?|Qu’est-ce qu’on doit faire en premier ?|dire si compris puis indiquer une étape ou demander une explication
Pardon, ce crayon est-il à toi ?|Où dois-je le poser ?|répondre à la propriété puis proposer un lieu
Quel fruit aimerais-tu ?|D’accord, veux-tu aussi de l’eau ?|choix puis réponse sur la boisson
Tu as l’air heureux !|Qu’est-ce qui t’a fait plaisir ?|répondre puis expliquer un motif possible
Je n’arrive pas à porter ce carton. Peux-tu m’aider ?|Merci ! Où peut-on le poser ?|répondre à la demande et proposer un emplacement
Tu veux lire avec moi ?|Quelle histoire choisis-tu ?|réponse puis choix
Bonjour ! Veux-tu participer au dessin collectif ?|Quelle partie voudrais-tu dessiner ?|accord ou refus poli puis idée
As-tu vu le ballon ?|Peux-tu proposer un endroit où chercher ?|répondre sans inventer puis proposer un lieu
Le jeu commence bientôt. Tu es prêt ?|De quel matériel as-tu besoin ?|réponse puis matériel nécessaire
Je préfère jouer au calme plutôt que courir. Quel est ton avis ?|Comment pourrions-nous trouver un jeu qui nous plaise à tous les deux ?|avis respectueux et compromis
La bibliothèque ferme à dix-sept heures. Que me conseilles-tu ?|Si j’arrive après dix-sept heures, quelle autre solution puis-je choisir ?|tenir compte de l’horaire et proposer une solution
Le musée est nouveau pour moi. Je cherche la salle des sculptures.|Quelle question pourrais-je poser à l’accueil ?|réagir et formuler une question utile
Je n’ai pas entendu le début de cette histoire. Peux-tu m’aider ?|Qu’est-ce que tu as retenu d’important ?|proposer de reformuler et mentionner un élément ou demander la reprise
Je n’arrive pas à comprendre ce mot. Comment puis-je faire ?|Et si le contexte ne suffit pas ?|proposer les indices puis demander/aider avec dictionnaire
Notre groupe doit préparer une affiche. Quel rôle voudrais-tu prendre ?|Comment allons-nous répartir le travail ensemble ?|choisir un rôle et suggérer une organisation
Je veux faire un dessin, mais je n’ai pas de feutres. Que proposes-tu ?|Comment pourrais-tu demander poliment à un camarade ?|proposer solution puis formule polie
Je ne suis pas d’accord avec ton idée. Peux-tu expliquer ton choix ?|Comment pourrions-nous écouter aussi l’avis d’un autre camarade ?|justification respectueuse et prise en compte d’autrui
Le terrain est mouillé. Je pense qu’il vaut mieux jouer à l’intérieur.|Quelle activité pourrais-tu proposer à la place ?|réagir à l’indice, proposer activité adaptée
J’ai trouvé une trousse avec un prénom. Que faudrait-il faire ?|Comment pourrais-tu demander à qui elle appartient ?|proposer de la rendre et question polie
Notre équipe a perdu une partie. Que pouvons-nous dire aux autres joueurs ?|Que proposerais-tu pour la prochaine partie ?|respect des joueurs et idée constructive
Je n’ai pas compris ta description. Peux-tu préciser le lieu ?|Quels détails visuels pourrais-tu ajouter ?|préciser le lieu puis deux détails pertinents
Je voudrais apprendre à jouer d’un instrument. As-tu une idée pour commencer ?|Quelle question poserais-tu à un professeur de musique ?|proposition réaliste puis question utile`,([a,b,anchor],m)=>speak({audio:a,turns:[a,b],anchor,criteria:['Les deux réponses sont en lien avec les interventions de l’interlocuteur.',m==='a'?'L’enfant donne une idée, un détail pertinent ou une question utile.':'L’enfant écoute et répond à chacun des deux tours.', 'L’échange est respectueux et compréhensible, sans noter l’accent ou la fluidité.']}));
add('14','Enrichir son expression orale','✨','Ajoute un mot précis, une description ou une indication utile à ta phrase.','Utilise des précisions de lieu, de temps, de manière ou de cause et des mots du lexique étudié.','« Le chat dort. » peut devenir « Le petit chat noir dort sur le canapé. »',`
Le bateau avance.|préciser, par exemple, le lieu ou la manière
La fille lit.|préciser quoi ou où
Le chien joue.|préciser avec quoi ou où
L’oiseau vole.|préciser où ou comment
Le garçon range.|préciser ce qu’il range
La pluie tombe.|préciser le moment ou l’intensité
Le jardinier travaille.|préciser une action du jardinier
Le chat se cache.|préciser le lieu
Le bus arrive.|préciser où ou quand
L’enfant dessine.|préciser le sujet du dessin
Le poisson nage.|préciser le lieu
La maîtresse parle.|préciser à qui ou de quoi
Le cuisinier prépare un plat.|préciser le plat ou un ingrédient
Le train part.|donner deux précisions, par exemple du quai et à une heure
L’abeille butine.|décrire la fleur et le lieu
Le boulanger pétrit la pâte.|préciser la manière et le lieu
La famille se promène.|préciser le lieu et la raison ou le moment
Le musicien joue.|préciser instrument et manière ou lieu
Le peintre dessine.|préciser sujet du dessin et couleurs ou support
Le marin attache une corde.|préciser où et pourquoi
Le scientifique observe.|préciser quoi et avec quel outil
Le cycliste pédale.|préciser le trajet et la manière
Le chien se repose.|préciser le lieu et la raison
Le ciel se couvre.|préciser ce que l’on voit et ce qui peut suivre
La classe prépare une affiche.|préciser le thème et le matériel utilisé
Le randonneur progresse.|préciser lieu et difficulté ou manière`,([line,anchor],m)=>speak({audio:(m==='a'?'Enrichis cette phrase en ajoutant au moins deux précisions utiles : ':'Enrichis cette phrase en ajoutant une précision utile : ')+line,anchor:'Plusieurs formulations possibles : '+anchor+'.',criteria:['La phrase conserve l’idée de départ.',m==='a'?'Elle contient au moins deux précisions utiles et des mots adaptés.':'Elle contient au moins une précision utile.',coreSpeech[1]]}));
root.MR055G_DATA=data;
})(typeof window==='undefined'?globalThis:window);
