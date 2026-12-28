/* Sept réseaux complémentaires. Les dix-huit réseaux historiques sont importés sans déplacer leurs données. */
(function(root){
const rows=[
['food','Alimentation','🍎',`une céréale|une plante dont on mange les grains, comme le blé|Le boulanger utilise de la farine de blé.
un légume|une partie de plante que l’on mange, comme la carotte|Nous préparons une salade de légumes.
un fruit|une partie de plante qui contient souvent des graines|La poire est un fruit.
un produit laitier|un aliment préparé à partir du lait|Le yaourt est un produit laitier.
une portion|une quantité servie à une personne|Je prends une portion de riz.
une recette|les instructions pour préparer un plat|Nous suivons la recette des crêpes.
mélanger|réunir plusieurs ingrédients en les remuant|Elle mélange la farine et le lait.
une boisson|un liquide destiné à être bu|L’eau est une boisson.`],
['feelings','Émotions et attitudes','💛',`la joie|un sentiment de bonheur|Il éprouve de la joie en retrouvant son ami.
la tristesse|un sentiment de chagrin|Elle ressent de la tristesse après le départ de son chat.
la colère|un sentiment fort face à ce qui contrarie|Il exprime calmement sa colère.
la peur|un sentiment lorsqu’on croit être en danger|La peur lui fait chercher un adulte.
la surprise|un sentiment devant quelque chose d’inattendu|Elle ouvre grand les yeux de surprise.
la fierté|la satisfaction d’avoir accompli quelque chose|Il éprouve de la fierté après ses efforts.
la patience|la capacité à attendre sans se décourager|Elle attend son tour avec patience.
rassurer|aider quelqu’un à retrouver le calme ou la confiance|L’adulte rassure l’enfant inquiet.`],
['sport','Sports et mouvements','⚽',`un arbitre|une personne qui fait respecter les règles d’un jeu sportif|L’arbitre siffle la fin du match.
un coéquipier|une personne qui joue dans la même équipe|Il passe le ballon à son coéquipier.
un parcours|un trajet à suivre ou un ensemble d’obstacles|Nous terminons le parcours de motricité.
un échauffement|des mouvements qui préparent le corps à l’effort|Avant de courir, on fait un échauffement.
viser|diriger un lancer vers une cible|Elle vise le panier.
esquiver|éviter un obstacle ou un mouvement|Le joueur esquive son adversaire.
équilibrer|garder ou retrouver une position stable|Il équilibre son corps sur un pied.
coopérer|agir ensemble pour atteindre un objectif|Les enfants coopèrent pour réussir.`],
['arts','Arts et musique','🎨',`un portrait|une représentation de l’apparence d’une personne|Elle dessine le portrait de son grand-père.
un paysage|une représentation d’un lieu naturel ou aménagé|Le peintre réalise un paysage de montagne.
une sculpture|une création en volume|Le musée expose une sculpture en argile.
une nuance|une légère différence de couleur ou de sens|Ce bleu a une nuance plus claire.
le rythme|l’organisation des sons et des silences dans le temps|Le tambour marque le rythme.
une mélodie|une suite de notes formant un air musical|Nous fredonnons la mélodie.
un refrain|la partie d’une chanson qui revient|La classe chante le refrain.
une scène|l’espace où se déroule un spectacle|Les acteurs montent sur la scène.`],
['maths','Les mots des mathématiques','🔢',`une somme|le résultat d’une addition|La somme de cinq et trois vaut huit.
une différence|le résultat d’une soustraction|La différence entre dix et six vaut quatre.
un produit|le résultat d’une multiplication|Le produit de deux par trois vaut six.
un multiple|un nombre obtenu en multipliant un autre nombre par un entier|Douze est un multiple de trois.
une longueur|la mesure de la distance entre deux points|Nous mesurons la longueur du cahier.
un angle|l’ouverture formée par deux demi-droites de même origine|Le coin du cahier forme un angle droit.
un sommet|un point où se rejoignent des côtés d’une figure|Le carré a quatre sommets.
un partage|une répartition en plusieurs parts|Nous faisons un partage équitable des cartes.`],
['time','Temps et calendrier','🕒',`un instant|un moment très court|Attends un instant avant de partir.
une durée|le temps écoulé entre le début et la fin d’une action|La durée du film est d’une heure.
une semaine|une période de sept jours|Une semaine commence le lundi dans notre calendrier scolaire.
un mois|une partie de l’année, de 28 à 31 jours selon le mois|Janvier est le premier mois de l’année.
une saison|une des quatre grandes périodes de l’année en France métropolitaine|En automne, de nombreuses feuilles tombent.
une décennie|une période de dix années|Une décennie contient dix ans.
avant|à un moment qui précède un autre|Nous goûtons avant le cours de sport.
ensuite|après une autre action|Je ferme mon cartable, ensuite je pars.`],
['home','Habitat et objets du quotidien','🏠',`une habitation|un lieu où des personnes vivent|Cet appartement est une habitation.
une façade|la face extérieure principale d’un bâtiment|La façade de la maison est blanche.
un étage|un niveau d’un bâtiment au-dessus ou au-dessous du rez-de-chaussée|Nous vivons au deuxième étage.
un seuil|la partie basse d’une entrée que l’on franchit|Elle franchit le seuil de la porte.
un placard|un espace de rangement fermé par une porte|Je range mon manteau dans le placard.
un ustensile|un objet utilisé pour accomplir une tâche, notamment en cuisine|La louche est un ustensile.
un luminaire|un appareil qui sert à éclairer|Le luminaire du salon est allumé.
aérer|faire circuler l’air dans un lieu|Nous ouvrons la fenêtre pour aérer la pièce.`]
];
root.MR055F_EXTRA_NETWORKS=rows.map(([id,title,icon,raw])=>({id,title,icon,fiches:raw.split('\n').map(l=>{const [w,say,ex]=l.split('|');return {w,say,ex,e:icon}})}));
})(typeof window==='undefined'?globalThis:window);
