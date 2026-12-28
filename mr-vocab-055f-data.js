/* MR-FR-055F — Lexique CE1. Banques séparées, vocabulaire en contexte. */
(function(root){'use strict';
const courses=[];
const split=s=>s.trim().split('\n').map(l=>l.split('|').map(v=>v.trim()));
const make=(id,title,icon,rule,advanced,examples,rows,ask)=>{
 const lines=split(rows);if(lines.length!==26)throw Error(id+' : 26 supports attendus, '+lines.length);
 const banks={};['s','a'].forEach((m,j)=>{const a=lines.slice(j*13,j*13+13).map((r,i)=>({...ask(r,m,i),id:id+'-'+m+'-'+(i+1)}));banks[m]={train:a.slice(0,5),test:a.slice(5,10),retry:a.slice(10)}});
 courses.push({id,title,icon,rule,advanced,examples,banks});
};
const choice=(prompt,answer,distractors,why)=>({kind:'choice',prompt,answer,options:[answer,...distractors],why});
const written=(prompt,answer,why,accepted=[])=>({kind:'write',prompt,answer,accepted,why});
const rel=(label,explain)=>([word,a,b,c,detail],m,i)=>choice(label(word),a,[b,c],detail||explain(word,a));
make('01','Classer les mots et trouver leur catégorie','🗂️','Un mot générique nomme une catégorie. Une pomme est un fruit ; une poire aussi.','Les catégories peuvent être larges ou précises. Une mésange est un oiseau, et un oiseau est un animal.',['🥕 Carotte, courgette, radis → légumes.','Une flûte et un tambour sont des instruments de musique.','Un pull : un vêtement, pas un meuble.'],`
une poire|un fruit|un meuble|un outil
un pantalon|un vêtement|un animal|un véhicule
une règle|du matériel scolaire|une boisson|un instrument de musique
une tulipe|une fleur|un fruit|un poisson
un bus|un véhicule|un meuble|un légume
une clarinette|un instrument de musique|un bijou|un ustensile de cuisine
un hérisson|un animal|une matière|un aliment préparé
une chaise|un meuble|un vêtement|un fruit
un marteau|un outil|une boisson|une fleur
une pêche|un fruit|un poisson|un meuble
une assiette|de la vaisselle|un vêtement|un outil de jardin
un pommier|un arbre|un insecte|une boisson
une libellule|un insecte|un mammifère|un poisson
un brochet|un poisson|un oiseau|un insecte
un érable|un arbre|une céréale|un fruit
une jonquille|une fleur|un arbre fruitier|un légume
un violoncelle|un instrument à cordes|un instrument à vent|un instrument à percussion
une casserole|un ustensile de cuisine|un outil de jardin|un vêtement
un tournevis|un outil de bricolage|un instrument de musique|un objet de vaisselle
une trottinette|un moyen de déplacement|un appareil de cuisson|un animal domestique
un roman|un type de livre|un vêtement|un instrument de musique
une salamandre|un amphibien|un oiseau|un insecte
une abeille|un insecte|un poisson|un mammifère
un verre à pied|un objet de vaisselle|un outil de mesure du temps|un meuble
un mètre ruban|un outil de mesure de longueur|un outil pour peser|un récipient
un dauphin|un mammifère marin|un poisson|un crustacé`,rel(w=>'Dans quelle catégorie précise peut-on ranger « '+w+' » ?', (w,a)=>w.charAt(0).toUpperCase()+w.slice(1)+' appartient à la catégorie : '+a+'.'));
make('02','Les champs lexicaux','🌸','Des mots différents peuvent parler du même sujet. Plage, vagues, sable et nager sont liés à la mer.','Dans un champ lexical, on peut réunir des noms, des verbes et des adjectifs. Cherche le thème commun, pas des lettres identiques.',['Montagne : sommet, sentier, grimper.','Musique : mélodie, chanter, sonore.','Cuisine : casserole, mélanger, chaud.'],`
farine, four, pétrir|la boulangerie|le jardinage|la natation
livre, rayon, emprunter|la bibliothèque|la piscine|le marché
tapis, cerceau, sauter|le sport|la cuisine|la météo
racine, tige, pousser|les plantes|le train|les vêtements
étoile, planète, satellite|l’espace|la ferme|la forêt
train, quai, billet|le voyage en train|la boulangerie|la peinture
museau, patte, aboyer|le chien|les fruits|la musique
ciseaux, colle, découper|les travaux manuels|la mer|la nuit
parapluie, gouttes, flaque|la pluie|la neige|la lecture
carotte, salade, courgette|les légumes|les transports|les chaussures
brosse, dentifrice, rincer|l’hygiène des dents|la danse|la peinture
sifflet, ballon, arbitre|un match|la cuisine|un concert
tirer, pousser, déplacer|les mouvements|les couleurs|les fruits
sumo, tatami, ceinture|les sports de combat|les instruments|les saisons
pluie fine, éclaircie, orage|la météo|le système solaire|la vaisselle
foyer, fumée, bûche|le feu|la rivière|la salle de classe
éclosion, nid, poussin|la naissance des oiseaux|la cuisine|le train
écran, clavier, cliquer|l’informatique|le jardinage|la randonnée
boussole, carte, orientation|se repérer|la pâtisserie|la musique
raccommoder, fil, dé à coudre|la couture|le bricolage du bois|l’espace
alliage, vis, écrou|le métal et le bricolage|la lecture|la flore
rythme, refrain, couplet|la chanson|la géométrie|la cuisine
angle, côté, sommet|la géométrie|les émotions|l’eau
étal, monnaie, peser|le marché|la bibliothèque|le stade
rivage, marée, coquillage|le bord de mer|la montagne|les transports aériens
bourgeon, fleurir, printemps|les plantes au printemps|la pêche maritime|l’hiver`,rel(w=>'Quel est le thème commun à ces mots : '+w+' ?', (w,a)=>'Ces mots ont un lien avec '+a+' : ils appartiennent au même champ lexical.'));
make('03','Les synonymes et les nuances','🔎','Des synonymes sont des mots de sens proche. Ils ne conviennent pas forcément dans toutes les phrases.','Pour remplacer un mot, conserve sa classe grammaticale et le sens précis du contexte.',['Content et heureux : un sentiment proche.','Rapide et vif : un mouvement qui ne prend pas beaucoup de temps.','Maison et habitation : des noms, pas des verbes.'],`
Le bébé est « content ».|heureux|fâché|fatigué|Content et heureux expriment une joie.
L’escargot avance « lentement ».|doucement|bruyamment|vivement|Ici, doucement veut dire sans vitesse.
Un « énorme » rocher bloque la route.|immense|minuscule|léger|Énorme et immense indiquent une très grande taille.
Lina choisit un « joli » bracelet.|beau|cassé|lourd|Joli et beau expriment une appréciation positive.
Le vélo roule « rapidement ».|vite|tard|loin|Rapidement et vite indiquent la vitesse.
Le garçon est « triste ».|malheureux|joyeux|surpris|Triste et malheureux décrivent ici le chagrin.
L’eau du lac est « glacée ».|très froide|tiède|chaude|Glacée indique une température très basse.
Le jardin est « calme ».|paisible|agité|sombre|Calme et paisible indiquent l’absence d’agitation.
Mila « débute » son dessin.|commence|termine|efface|Débuter veut dire commencer.
Le sol est « humide ».|mouillé|rugueux|sec|Humide signifie légèrement mouillé ; dans ce contexte les sens sont proches.
Le facteur arrive « soudain ».|brusquement|demain|doucement|Soudain et brusquement indiquent un événement inattendu.
Un « petit » chaton s’approche.|minuscule|géant|épais|Minuscule veut dire très petit, avec une nuance plus forte.
Le maître « explique » la règle.|clarifie|cache|oublie|Clarifier rend une idée plus facile à comprendre.
Le vent est « violent ».|fort|doux|silencieux|Un vent violent souffle très fort.
Le village est « désert ».|vide|bruyant|animé|Désert indique ici qu’il n’y a personne.
Elle a un regard « inquiet ».|préoccupé|rassuré|amusé|Inquiet et préoccupé désignent ici une inquiétude.
Il « examine » une feuille à la loupe.|observe|jette|froisse|Examiner, c’est observer attentivement.
La tortue « demeure » immobile.|reste|court|part|Demeurer signifie ici rester.
Le tissu est « délicat ».|fragile|robuste|grossier|Dans ce contexte, délicat se dit d’un tissu à traiter avec précaution.
Le randonneur est « épuisé ».|très fatigué|très pressé|très joyeux|Épuisé marque une grande fatigue.
Le hibou « se dissimule » sous les branches.|se cache|s’envole|s’illumine|Se dissimuler signifie se cacher.
Le garde « interroge » le visiteur.|questionne|accompagne|félicite|Interroger, c’est poser des questions.
La chanteuse « hésite » avant d’entrer en scène.|doute|fonce|applaudit|Hésiter veut dire ne pas être sûr de son choix.
Le peintre « achève » son portrait.|termine|entame|déchire|Achever veut dire terminer.
Le jardinier « contemple » le paysage.|admire|détruit|cultive|Contempler signifie ici regarder avec attention et plaisir.
Une voix « faible » vient du couloir.|peu forte|très aiguë|très grave|Faible se rapporte ici à l’intensité du son.`,([w,a,b,c,d],m,i)=>choice('Quel mot ou groupe de mots a le sens le plus proche du mot entre guillemets dans cette phrase ? '+w,a,[b,c],d));
make('04','Les mots de sens contraire','↔️','Des antonymes sont des mots de sens opposé : chaud et froid, ouvrir et fermer.','Les contraires dépendent du contexte et restent de même classe grammaticale. Léger s’oppose à lourd pour un sac, mais à grave pour une blessure.',['Monter ↔ descendre.','Propre ↔ sale.','Une pièce claire ↔ une pièce sombre.'],`
un verre « plein »|vide|fragile|rond
un manteau « sec »|mouillé|large|neuf
un escalier « haut »|bas|long|large
« ouvrir » une fenêtre|fermer|nettoyer|dessiner
une poignée « chaude »|froide|douce|petite
une voix « forte »|faible|haute|longue
« arriver » à l’école|partir|marcher|rester
un enfant « courageux »|peureux|attentif|rapide
une rue « propre »|sale|large|droite
un dessin « facile »|difficile|beau|rapide
une pièce « sombre »|claire|froide|grande
« avancer » dans la cour|reculer|sauter|courir
un sac « lourd »|léger|grand|épais
un chemin « étroit »|large|court|plat
un texte « court »|long|difficile|joli
une équipe « gagnante »|perdante|rapide|nombreuse
une règle « souple »|rigide|bleue|courte
un voyage « agréable »|désagréable|rapide|lointain
un enfant « attentif »|distrait|silencieux|sage
un outil « utile »|inutile|neuf|cassé
« remplir » une bouteille|vider|laver|porter
un résultat « exact »|inexact|rapide|complet
un passage « autorisé »|interdit|ouvert|large
une blessure « légère »|grave|blanche|rapide
le prix « augmente »|diminue|reste|change
une réponse « possible »|impossible|simple|courte`,rel(w=>'Quel est le contraire du mot entre guillemets dans : '+w+' ?', (w,a)=>'Dans cette expression, le contraire attendu est « '+a+' ».'));
make('05','Les familles de mots','🌳','Les mots d’une même famille partagent une partie commune et un lien de sens. Jardin, jardiner et jardinier appartiennent à une famille.','Le radical aide à comprendre un mot. Une ressemblance de lettres ne suffit pas : terre et terrible ne font pas partie de la même famille.',['Lait → laitier, laiterie.','Dent → dentiste, dentaire.','Chanter → chanteur, chanson (le radical peut varier ; ici on travaille surtout les radicaux stables).'],`
jardin|jardinier|jarre|jaune
fleur|fleurir|fleuve|flocon
lait|laitier|laine|lame
dent|dentiste|danser|dedans
chant|chanteur|champ|chapeau
porte|portière|portrait|poire
bois|boisé|boisson|boîte
neige|neigeux|nez|neuf
vent|venteux|vendre|ventre
plume|plumeau|pluie|plus
montagne|montagnard|montre|mouton
terre|terrien|terrible|têtu
livre|livret|livraison|lierre
peindre|peinture|peine|peigne
pêche (le fruit)|pêcher (l’arbre)|pêcheur (poissons)|pépin
route|routier|roue|rouge
colle|coller|collier|colline
rouleau|rouler|roumain|rougeur
nuage|nuageux|nageur|nuit
ombre|ombragé|nombre|homme
fruit|fruitier|friture|fuir
dessin|dessiner|dessein|dessert
feuille|feuillage|feu|feutre
savon|savonner|savant|sablier
courage|courageux|courir|courant
poisson|poissonnier|poison|poire`,rel(w=>'Quel mot appartient à la même famille que « '+w+' » ?', (w,a)=>'« '+w+' » et « '+a+' » ont un lien de sens et une partie commune.'));
make('06','Les préfixes','🧩','Un préfixe se place au début d’un mot et modifie son sens. Refaire signifie faire de nouveau.','Re- peut marquer la répétition ; dé- peut marquer une action inverse ; in-, im- et mal- peuvent modifier le sens vers l’opposé. Le préfixe n’a pas toujours le même sens.',['Relire : lire de nouveau.','Défaire : annuler une action.','Impossible : qui n’est pas possible.'],`
relire|lire de nouveau|lire très vite|lire à l’envers
revoir|voir de nouveau|voir au loin|ne rien voir
défaire|annuler ce qui a été fait|faire deux fois|faire plus vite
rejouer|jouer de nouveau|jouer très longtemps|arrêter de jouer
redessiner|dessiner de nouveau|dessiner très petit|effacer un dessin
déplier|ouvrir ce qui était plié|plier plus fort|plier une seconde fois
impossible|qui ne peut pas se faire|qui se fait souvent|qui se fait vite
malheureux|qui n’est pas heureux|qui est très content|qui travaille dur
recompter|compter de nouveau|compter à l’envers|arrêter de compter
décoller|séparer ce qui était collé|coller plus fort|coller deux objets
inconnu|que l’on ne connaît pas|que l’on connaît bien|que l’on voit souvent
déverrouiller|ouvrir ce qui était verrouillé|fermer à clé|peindre une serrure
malpoli|qui manque de politesse|qui parle doucement|qui remercie
reconstruire|construire de nouveau|détruire complètement|construire très haut
débrancher|retirer une prise ou un branchement|brancher plus fort|brancher une seconde fois
irrégulier|qui n’est pas régulier|qui revient toujours pareil|qui est très rapide
illisible|qu’on ne peut pas lire facilement|qui est bien écrit|qui est très court
impatient|qui a du mal à attendre|qui attend calmement|qui parle lentement
injuste|qui n’est pas juste|qui est très lourd|qui est très long
rallumer|allumer de nouveau|éteindre|allumer faiblement
désobéir|ne pas obéir|obéir de nouveau|obéir plus vite
maladroit|qui manque d’adresse|qui sait bien se débrouiller|qui marche lentement
recharger|charger de nouveau|vider entièrement|casser le chargeur
désinfecter|éliminer des microbes sur une surface|salir davantage|peindre une surface
préhistoire|période avant les premiers écrits|période après le Moyen Âge|histoire inventée
invisible|qu’on ne peut pas voir|qu’on voit de loin|qu’on voit deux fois`,rel(w=>'Que signifie le mot « '+w+' » ?', (w,a)=>'« '+w+' » veut dire ici : '+a+'.'));
make('07','Les suffixes','🧱','Un suffixe s’ajoute à la fin d’un mot pour construire un mot nouveau. Une maisonnette est une petite maison.','Un suffixe peut former un nom de personne, un diminutif ou un adjectif. Appuie-toi aussi sur le sens du radical.',['Jardin → jardinier (personne).','Maison → maisonnette (petite maison).','Sable → sableux (avec du sable).'],`
maisonnette|une petite maison|une grande maison|un toit
fillette|une petite fille|une grande balle|un fil
jardinier|une personne qui jardine|une personne qui nage|un outil de jardin
chanteur|une personne qui chante|une personne qui peint|une chanson
danseuse|une personne qui danse|une personne qui nage|une chaussure
poissonnier|une personne qui vend du poisson|une personne qui vend du pain|un poisson
laiterie|un lieu où l’on traite ou vend du lait|un magasin de chaussures|un lieu où l’on lit
bergerie|un abri pour les moutons|une boulangerie|un arbre fruitier
neigeux|couvert de neige ou avec de la neige|couvert de sable|sans nuage
pluvieux|avec beaucoup de pluie|très sec|très froid
sableux|qui contient du sable|qui contient du bois|qui contient du fer
ronfleur|une personne qui ronfle|une personne qui peint|une personne qui chante
clochette|une petite cloche|une sonnette de vélo uniquement|un grand clocher
feuillage|l’ensemble des feuilles d’un arbre|une seule graine|un bouquet de fleurs
lecteur|une personne qui lit|une personne qui fabrique du lait|un outil pour mesurer
vendeuse|une personne qui vend|une personne qui dresse des animaux|une reine
fruitier (arbre)|un arbre qui produit des fruits|un arbre qui donne du bois uniquement|un fruit découpé
boisé|couvert d’arbres ou de bois|couvert d’eau|couvert de neige
nuageux|avec des nuages|sans soleil uniquement|couvert de poussière
ombragé|où il y a de l’ombre|où il fait toujours nuit|où il n’y a pas d’arbres
courageux|qui fait preuve de courage|qui court très vite|qui est toujours triste
fragilité|le caractère de ce qui est fragile|une personne très forte|un tissu très épais
doucement|d’une manière douce|d’une manière bruyante|d’une manière rapide
joyeusement|avec joie|avec colère|avec tristesse
musicien|une personne qui joue ou compose de la musique|une personne qui observe les étoiles|un appareil photo
coiffeuse (métier)|une personne qui coiffe|une personne qui prépare des boissons|une coiffe`,rel(w=>'Que signifie « '+w+' » ?', (w,a)=>'Le mot construit se comprend ici par son radical et son suffixe : '+a+'.'));
make('08','Un mot, plusieurs sens','🔄','Un même mot peut avoir plusieurs sens. La souris peut être un animal ou un objet d’ordinateur.','La phrase permet de choisir le sens qui convient. Il ne faut pas apprendre une seule définition pour tous les contextes.',['Le bouton du manteau / le bouton de la sonnette.','Une feuille de papier / une feuille d’arbre.','Un bouchon de bouteille / un bouchon sur la route.'],`
Elle mange une « pêche ».|un fruit|l’action de pêcher|une couleur
Le bateau part à la « pêche ».|une activité pour attraper des poissons|un fruit|une couleur
Il appuie sur le « bouton » de l’ascenseur.|une commande|une pièce d’un vêtement|une fleur
Une « feuille » tombe du marronnier.|une partie d’une plante|un papier|un outil
Noé dessine sur une « feuille ».|du papier|une partie d’une plante|une boisson
Le « pot » de peinture est vide.|un récipient|une chance|une coiffure
Le chat attrape une « souris ».|un petit animal|un accessoire informatique|un jouet de sport
Il déplace la « souris » sur le bureau.|un accessoire informatique|un rongeur vivant|une fleur
Elle ouvre le « menu » de la tablette.|une liste de commandes|la liste des plats d’un restaurant|une boîte
Le « bouchon » ferme la bouteille.|un objet qui ferme la bouteille|un embouteillage|un sac
La « glace » fond dans le cornet.|un dessert glacé|un miroir|du verre
Il se regarde dans la « glace ».|un miroir|un dessert glacé|un glaçon
Tu as du « pot » : tu as gagné le jeu !|de la chance|un récipient|une chaussure
Le coureur arrive sur la « piste ».|un terrain de course|un indice|une suite de lettres
Le détective suit une « piste ».|un indice|un terrain de course|un terrain de football
La « manche » du pull est déchirée.|une partie du vêtement|une partie d’un jeu|un animal
Nous gagnons la deuxième « manche ».|une partie d’un jeu|une partie du vêtement|un repas
Il respire l’« air » frais.|le mélange de gaz qu’on respire|une mélodie|un récipient
Le musicien connaît cet « air ».|une mélodie|le mélange de gaz qu’on respire|un instrument
La « clé » ouvre le cadenas.|un objet qui ouvre|la solution d’une énigme|une liste
La « clé » de l’énigme est dans ce dessin.|la solution|un objet pour une serrure|un instrument
Les voitures sont dans un « bouchon ».|un embouteillage|un objet qui ferme|un ballon
Le peintre utilise une « toile ».|un tissu pour peindre|un réseau de fils d’araignée|un pot
L’araignée tisse sa « toile ».|un réseau de fils|un tissu pour peindre|une chaussure
La joueuse lance un « dé ».|un petit cube numéroté|un outil de couture|un verre
La couturière porte un « dé » à coudre.|une protection pour le doigt|un cube de jeu|une pièce de monnaie`,rel(w=>w+' Quel est le sens du mot entre guillemets ici ?', (w,a)=>'Dans cette phrase, le contexte indique : '+a+'.'));
make('09','Comprendre un mot inconnu grâce aux indices','🕵️','Quand un mot t’est inconnu, relis la phrase et cherche les indices autour de lui.','Les indices peuvent être une description, une explication ou un exemple. Une hypothèse doit rester compatible avec tout le texte.',['La terre est aride : il ne pleut presque jamais. Aride veut dire très sèche.','Le chien se tapit derrière la haie : il se cache.','Le vase est fêlé : il a une fissure.'],`
Aya est « frigorifiée ». Ses mains sont glacées.|elle a très froid|elle a très chaud|elle est pressée
Le chien est « affamé ». Il cherche quelque chose à manger.|il a très faim|il dort|il est malade
Le grenier est « obscur ». Aucune lumière n’entre.|il fait sombre|il est humide|il fait chaud
Léo est « épuisé » après sa longue marche.|il est très fatigué|il est très joyeux|il est très rapide
Le goûter est « délicieux » : tous les enfants en veulent encore.|il est très bon|il est amer|il est froid
Le sac est « encombrant » : il prend toute la place dans le coffre.|il prend beaucoup de place|il est vide|il est léger
La balle « rebondit » : elle repart vers le haut après avoir touché le sol.|elle revient vers le haut|elle fond|elle disparaît
Le bébé « somnole ». Ses paupières se ferment.|il s’endort|il court|il rit
La rivière « déborde » : l’eau envahit le chemin.|elle dépasse ses bords|elle devient sèche|elle disparaît
La corde est « nouée » : on a fait un nœud.|elle a un nœud|elle est coupée|elle est droite
Le bois est « rugueux » : il accroche la main quand on le touche.|il n’est pas lisse|il est liquide|il est tout mou
Le renard est « furtif ». Il passe sans faire de bruit.|il agit discrètement|il fait beaucoup de bruit|il est en colère
Le chien est « assoiffé ». Il cherche de l’eau.|il a très soif|il a froid|il a faim
Le chemin est « escarpé ». Il grimpe très fort vers le sommet.|il est très pentu|il est bien plat|il est tout droit
Le bruit est « assourdissant » : il faut se boucher les oreilles.|il est très fort|il est faible|il est musical
Le vent « s’intensifie » : il souffle de plus en plus fort.|il devient plus fort|il s’arrête|il change de couleur
La pièce est « exiguë » : on y entre à peine à trois.|elle est très petite|elle est gigantesque|elle est lumineuse
La pluie est « intermittente » : elle s’arrête puis recommence.|elle revient par moments|elle ne cesse jamais|elle ne tombe jamais
Le tableau est « terne ». Les couleurs manquent d’éclat.|il manque de brillance|il est très coloré|il est neuf
La pâte est « friable » : elle se casse en miettes.|elle s’effrite facilement|elle est liquide|elle est élastique
Le visiteur est « perplexe » : il hésite, ne sachant que penser.|il ne comprend pas bien|il est certain|il est en colère
La petite cabane est « vétuste » : le toit et les murs sont très abîmés.|elle est vieille et abîmée|elle est neuve|elle est luxueuse
Le tapis est « moelleux » : on s’y enfonce un peu en marchant.|il est souple et doux|il est dur|il est brûlant
La source est « limpide » : on voit les cailloux au fond.|l’eau est transparente|l’eau est bouillante|l’eau est boueuse
La feuille se « recroqueville » : ses bords se replient vers l’intérieur.|elle se replie|elle s’étale|elle se déchire
Le chien « s’immobilise » en entendant le sifflet : il ne bouge plus.|il s’arrête de bouger|il accélère|il s’endort`,rel(w=>w+' Que veut dire le mot entre guillemets ?', (w,a)=>'Les indices du texte permettent de comprendre : '+a+'.'));
make('10','Ordre alphabétique et dictionnaire','🔤','Pour ranger les mots, compare d’abord la première lettre. Si elle est identique, compare la suivante.','Le dictionnaire range les entrées dans l’ordre alphabétique. Un mot peut avoir plusieurs définitions ; le contexte aide à choisir.',['chat, école, vélo.','banc, bateau, biberon : regarde la deuxième et la troisième lettre.','museau, musée, musical : compare au premier endroit où les lettres diffèrent.'],`
chat|avion|vélo
lapin|abeille|zèbre
soleil|étoile|lune
table|chaise|armoire
souris|renard|poule
pomme|banane|cerise
cahier|stylo|gomme
rose|tulipe|iris
train|bus|avion
vache|mouton|chèvre
glace|eau|jus
piano|guitare|tambour
fleur|fruit|feuille
cabane|cacao|cadeau
mouton|mousse|moustache
camion|campagne|camping
branche|brancard|brave
cheval|chevreuil|chien
musée|museau|musical
plante|planète|plage
chapeau|chameau|chaton
marin|maritime|mare
cartable|carte|carton
pêche|peigne|pelote
lumière|lunette|lune
frisson|frise|frite`,([a,b,c],m,i)=>{const dictionary={
  0:['Dans un dictionnaire, entre « calamar » et « canard », quel mot est à sa place ?','camion',['cahier','castor'],'Camion se range après calamar et avant canard.'],
  3:['Tu lis « Les tortues nagent ». Quelle entrée chercher pour comprendre nagent ?','nager',['nageaient','nageoires'],'On cherche normalement le verbe à l’infinitif.'],
  5:['Tu cherches le sens de « les chevaux ». Quelle est l’entrée du dictionnaire ?','cheval',['chevaux','chevalier'],'On cherche le nom au singulier : cheval.'],
  8:['MUSEAU, nom masculin : partie avant de la tête de certains animaux. À quoi sert cette définition ?','à comprendre le mot museau',['à donner un synonyme de musée','à expliquer comment écrire musique'],'Une définition explique le sens du mot recherché.'],
  10:['La page commence par « PLAGE » et finit par « PLUME ». Quel mot peut s’y trouver ?','pluie',['place','poire'],'Pluie est après plage et avant plume dans l’ordre alphabétique.'],
  12:['Le dictionnaire donne : LUNE, nom féminin. Que veut dire « nom féminin » ?','on dit une lune',['on dit un lune','c’est un verbe'],'La mention nom féminin indique la classe grammaticale et le genre.']};
 if(m==='a'&&dictionary[i]){const [p,a,o,w]=dictionary[i];return choice(p,a,o,w)}
 const words=[a,b,c],norm=s=>s.normalize('NFD').replace(/\p{M}/gu,''),result=words.slice().sort((x,y)=>norm(x).localeCompare(norm(y),'fr')).join(' · ');return {kind:'order',prompt:'Range ces trois mots dans l’ordre alphabétique.',words,answer:result,why:'Compare les lettres une à une : '+result+'.'}});
make('11','Les expressions imagées','💬','Certaines expressions ne se comprennent pas mot à mot. Avoir la tête dans les nuages veut dire être peu attentif à ce qui se passe.','Le sens d’une expression se repère dans le contexte. Explique-la avec des mots simples avant de la réemployer.',['Avoir un cœur d’or : être très généreux.','Avoir les yeux plus gros que le ventre : prendre trop à manger.','Donner sa langue au chat : renoncer à chercher une réponse.'],`
Il donne sa langue au chat après plusieurs essais.|il renonce à trouver la réponse|il nourrit son chat|il se met à chanter
Elle a la tête dans les nuages en classe.|elle rêve et manque d’attention|elle est dans le ciel|elle a très froid
Le garçon a un cœur d’or.|il est très généreux|son cœur est en métal|il est très riche
Il pleut des cordes dehors.|il pleut très fort|des cordes tombent|il fait beau
Lina a les yeux plus gros que le ventre.|elle prend plus à manger qu’elle ne peut avaler|elle a de très grands yeux|elle regarde un gâteau
Ce devoir est un jeu d’enfant pour lui.|il le trouve très facile|c’est forcément un jeu|il refuse de travailler
Malo a la main verte : ses plantes poussent bien.|il sait bien s’occuper des plantes|sa main est verte|il a peint un mur
Nora est aux anges après la bonne nouvelle.|elle est très heureuse|elle est montée au ciel|elle est fâchée
Ce petit film m’a donné la chair de poule.|j’ai eu peur ou froid|je suis devenu une poule|j’ai mangé du poulet
Il se met sur son trente-et-un pour la fête.|il s’habille élégamment|il compte jusqu’à trente-et-un|il monte sur une chaise
Il fait un froid de canard.|il fait très froid|un canard nage|il fait très chaud
Maman garde un œil sur le repas qui cuit.|elle surveille le repas|elle pose un œil sur la table|elle mange déjà
Le bébé dort à poings fermés.|il dort profondément|il joue avec ses mains|il est réveillé
Il prend ses jambes à son cou en voyant le chien grogner.|il s’enfuit très vite|il met un pied derrière son cou|il avance lentement
Après avoir promis de ne rien dire, elle crache le morceau.|elle a révélé le secret|elle a mangé un morceau|elle a avalé un bonbon
Après une dispute, ils enterrent la hache de guerre.|ils font la paix|ils enterrent un objet|ils préparent une bataille
Il tourne autour du pot au lieu de répondre.|il évite de dire le sujet directement|il tourne en rond dans la cuisine|il range un pot
Cette nouvelle lui a coupé le souffle.|il a été très surpris|il a perdu ses poumons|il a respiré doucement
L’équipe met les bouchées doubles pour finir à temps.|elle fait deux fois plus d’efforts|elle mange deux repas|elle quitte le travail
Zoé met du sien dans le rangement.|elle fait des efforts personnels|elle met son prénom sur les boîtes|elle cache tout
Il tombe des nues en apprenant le résultat.|il est extrêmement surpris|il tombe d’un nuage|il va dormir
Ne baisse pas les bras après cet échec.|n’abandonne pas|lève les bras au plafond|fais du sport
Cet élève a plus d’un tour dans son sac.|il a plusieurs bonnes idées ou astuces|il cache un dé|il transporte des jouets
Cette histoire ne tient pas debout.|elle est peu crédible|elle est écrite sur une chaise|elle se lit en marchant
Ils sont sur la même longueur d’onde.|ils se comprennent bien|ils mesurent une corde|ils utilisent la même règle
Jade a mis la puce à l’oreille de sa mère avec son indice.|elle lui a fait soupçonner quelque chose|elle lui a donné un insecte|elle lui a raconté la météo`,rel(w=>w+' Que veut dire cette expression ?', (w,a)=>'Le sens imagé de l’expression, dans cette situation, est : '+a+'.'));
make('12','Choisir et réemployer le mot précis','✏️','Choisis un mot qui correspond au message. Un mot bien choisi donne plus de précisions.','Réutilise le vocabulaire dans une nouvelle phrase. Une formulation différente peut être correcte ; les exercices à trou demandent ici un mot précis selon l’indice.',['Miauler : le verbe précis pour le cri du chat.','Un orage : pluie, tonnerre et éclairs.','Un thermomètre sert à mesurer la température.'],`
Le chat pousse son cri : il ___.|miaule|aboie|hennit|miaule
Le cheval pousse son cri : il ___.|hennit|miaule|meugle|hennit
Nous découpons du papier avec des ___.|ciseaux|pinceaux|gants|ciseaux
Je mesure la température avec un ___.|thermomètre|chronomètre|mètre ruban|thermomètre
Le jardinier verse de l’eau sur ses fleurs : il les ___.|arrose|essuie|peint|arrose
Pour ouvrir une serrure, je prends une ___.|clé|cuillère|gomme|clé/clef
Le facteur distribue le ___.|courrier|thé|sable|courrier
Le poisson avance grâce à ses ___.|nageoires|pattes|ailes|nageoires
Pour connaître l’heure, elle regarde sa ___.|montre|boussole|carte|montre
La pluie a formé une petite étendue d’eau dans la cour : une ___.|flaque|colline|branche|flaque
Une personne qui prépare du pain est un ___.|boulanger|peintre|marin|boulanger
Nous traversons la rivière grâce à un ___.|pont|nuage|tunnel aérien|pont
Le renard vit dans un abri creusé dans le sol : un ___.|terrier|nid|aquarium|terrier
Un mot plus précis pour « regarder attentivement » est ___.|observer|grimper|partir|observer/examiner
Le botaniste regarde une feuille à la loupe. Il l’___.|observe|arrose|plie|observe/examine
Le peintre utilise une surface en tissu pour son tableau : une ___.|toile|serviette|feuille morte|toile
La ___ permet de connaître le nord et le sud.|boussole|gobelet|montre|boussole
Le marin lance l’___ pour immobiliser le bateau.|ancre|hélice|voile|ancre
L’épais brouillard rend la route difficile à voir : la ___ est réduite.|visibilité|température|vitesse|visibilité
La chenille devient un papillon par une ___.|métamorphose|migration|évaporation|métamorphose
Le passager attend le train sur le ___.|quai|pont-levis|sommet|quai
Pour demander poliment, on dit : « ___ me prêter ton crayon ? »|Pourrais-tu|Donne|Débrouille-toi|pourrais-tu/peux-tu
Le musicien rejoue plusieurs fois avant le concert : il ___.|répète|découpe|répare|répète
Le scientifique observe des choses très petites avec un ___.|microscope|télescope|parapluie|microscope
Pour évaluer le poids d’un fruit, la vendeuse utilise une ___.|balance|règle|horloge|balance
Quand l’eau liquide devient de la vapeur, elle ___.|s’évapore|gèle|se solidifie|s’évapore`,([w,a,b,c,alt],m,i)=>{
 const accepted=alt.split('/').filter(v=>v!==a);
 // Active recall : the clue explicitly selects a word. Other correct variants are accepted where listed.
 return (i===1||i===3||i===6||i===8||i===11)?written('Écris le mot qui complète la phrase. '+w,a,'Le mot attendu est « '+a+' ». Il donne le sens précis demandé.',accepted):choice('Choisis le mot qui complète la phrase. '+w,a,[b,c],'Le mot « '+a+' » convient au contexte et au sens précis de cette phrase.');
});
root.MR055F_DATA=courses;
})(typeof window==='undefined'?globalThis:window);
