/* MR-GEO-059J : parcours conseillé en 5 périodes. Les extensions restent libres. */
(function(root){'use strict';
const q=(p,a,b,c,e)=>({p,a,o:[a,b,c],e});
const t=(id,title,core=true)=>({id,module:id[0],title,core});
const p=(id,title,icon,goal,steps,questions)=>({id,title,icon,goal,steps,questions});
const periods=[
p('P1','Autour de moi','🏡','Me situer, décrire un lieu et lire un plan simple.',[
t('F01','Me situer et me repérer'),t('F02','Lire un plan et sa légende'),t('E01','Observer mon quartier'),t('D03','De ma commune à mon pays'),t('F03','Découvrir la boussole',false),t('F04','Choisir un itinéraire',false)
],[
q('Sur un plan de classe, à quoi correspond le dessin d’une table ?','À une table vue du dessus','À la hauteur du plafond','Au nom de chaque élève','Un plan représente souvent les objets vus du dessus.'),
q('Le banc est entre deux arbres. Que signifie « entre » ?','Le banc se trouve dans l’espace qui les sépare.','Le banc est forcément sous les deux arbres.','Les arbres sont dans le banc.','Entre indique une position relative.'),
q('Ton plan utilise un carré vert pour le jardin. Où retrouver ce sens ?','Dans la légende','Dans la date de naissance du jardinier','Dans un calendrier','La légende explique les symboles.'),
q('Pour dessiner le trajet de la maison à l’école, quel document est le plus adapté ?','Un plan du quartier','Une carte de tout l’univers','Une carte des fonds marins','Un plan local aide à repérer les rues.'),
q('Quels éléments appartiennent généralement à un paysage urbain ?','Des rues et des bâtiments rapprochés','Uniquement des glaciers','Uniquement des vagues','Un quartier urbain comporte de nombreuses constructions.'),
q('Dans un village, on aperçoit beaucoup de champs et peu d’immeubles. Quel paysage peut-on décrire ?','Un paysage rural','Un port spatial','Un désert de glace','Champ et village sont des repères ruraux.'),
q('Quel lieu est le plus proche de ta vie quotidienne ?','Ta commune','Un continent entier','L’ensemble du système solaire','La commune est le territoire de proximité.'),
q('Dans quel ordre agrandit-on le territoire ?','Commune, région, pays','Pays, commune, région','Région, pays, commune','On va du milieu local vers le pays.'),
q('Un passage est fermé sur un plan. Que faire ?','Chercher un autre chemin autorisé','Passer quand même à travers','Effacer le plan','Il faut tenir compte des obstacles et de la sécurité.'),
q('Deux personnes regardent une même rue de deux endroits différents. Leurs vues peuvent-elles être différentes ?','Oui, le point de vue change.','Non, toutes les vues sont toujours identiques.','Non, la rue disparaît.','La position de l’observateur change ce qu’il voit.')
]),
p('P2','La France et ses paysages','🇫🇷','Reconnaître les paysages, l’eau et quelques repères de France.',[
t('E02','Reliefs, eau et végétation'),t('E03','Observer les milieux et la météo'),t('D01','Le nord et l’ouest de la France'),t('D02','Le centre et l’est',false),t('D04','Les cinq régions d’outre-mer',false),t('E04','Climats et protection',false)
],[
q('Une vallée se trouve généralement…','Entre des reliefs plus élevés','Au sommet d’un nuage','Dans un immeuble','Les vallées sont des espaces plus bas entre les reliefs.'),
q('Une plaine est un espace…','Assez plat','Toujours une très haute montagne','Toujours sous l’océan','Le relief d’une plaine est peu marqué.'),
q('Un cours d’eau rejoint directement la mer. Quel mot convient ?','Fleuve','Sommet','Glacier','Un fleuve se jette dans la mer ou l’océan.'),
q('La météo annonce de la pluie demain. Cela décrit…','Le temps à court terme','Le climat de plusieurs siècles','La forme de la Terre','La météo décrit notamment les conditions à court terme.'),
q('Quel paysage peut avoir très peu de précipitations ?','Un désert','Toutes les forêts tropicales','Toutes les rivières','Le désert se caractérise par la rareté des précipitations.'),
q('Une forêt possède beaucoup d’arbres. Comment la protéger lors d’une promenade ?','Respecter les sentiers et ne rien jeter','Abandonner ses déchets','Casser les jeunes arbres','Les gestes respectueux protègent le milieu.'),
q('Dans quel pays se trouve Paris ?','La France','Le Sénégal','L’Espagne','Paris est la capitale française.'),
q('Le nord et l’ouest sont…','Des directions','Des températures','Des noms de fleuves','Les directions aident à repérer les lieux.'),
q('Tous les territoires français sont-ils voisins de Paris ?','Non, la France possède aussi des territoires éloignés.','Oui, ils sont tous dans la même rue.','Oui, ils sont tous dans la même ville.','La France est présente aussi au-delà de l’Europe.'),
q('Quel outil aide à comparer les paysages de plusieurs régions ?','Une carte avec une légende adaptée','Une balance de cuisine','Un réveil','Une carte peut montrer les reliefs ou les milieux.')
]),
p('P3','Notre planète','🌍','Passer du globe aux continents et aux océans.',[
t('A01','Le globe et le planisphère'),t('A02','Les continents'),t('A03','Les cinq océans'),t('A05','De chez moi au monde'),t('A04','Équateur et pôles',false),t('B01','La France et ses voisins',false)
],[
q('Une carte du monde est étalée sur la table. Quel est son nom courant ?','Un planisphère','Un microscope','Un thermomètre','Un planisphère représente la surface terrestre à plat.'),
q('Quel objet permet de montrer la forme arrondie de notre planète ?','Un globe','Un tableau de multiplication','Une règle plate','Le globe est une représentation en volume.'),
q('Quel exemple est un continent ?','L’Asie','Le Pacifique','Paris','L’Asie est une grande étendue de terres.'),
q('Dans notre convention, l’Amérique du Nord et celle du Sud forment…','Un continent appelé Amérique','Deux océans','Deux planètes','Le cours adopte une convention à six continents.'),
q('Quelle grande étendue d’eau se trouve entre l’Europe et l’Amérique ?','L’océan Atlantique','Le Sahara','Le lac Léman','L’Atlantique sépare ces continents.'),
q('Quel nom désigne un océan ?','Pacifique','Italie','Antarctique','Le Pacifique est l’un des cinq océans.'),
q('Les océans du monde sont-ils reliés ?','Oui, ils forment un ensemble d’eaux connectées.','Non, ils sont séparés par des murs.','Non, chaque océan est un lac fermé.','Les océans sont des parties d’un ensemble marin connecté.'),
q('Dans quel continent se situe la France métropolitaine ?','L’Europe','L’Océanie','L’Antarctique','La France métropolitaine appartient à l’Europe.'),
q('Quel est le bon ordre, du plus petit au plus vaste ?','Pays, continent, planète','Planète, pays, continent','Continent, planète, pays','Les pays se trouvent sur des continents de la planète.'),
q('Sur un globe, ton ami ne voit pas un continent de son côté. Que lui proposes-tu ?','Tourner le globe','Effacer le continent','Regarder sa montre','Le globe possède une autre face visible en le tournant.')
]),
p('P4','Voyager et rencontrer','🧳','Découvrir les modes de vie et respecter les différences.',[
t('C01','Saveurs et savoir-faire'),t('C03','Se retrouver et partager'),t('C02','Gestes et matières',false),t('C04','Fabriquer et voyager',false),t('B10','Voyage en Afrique centrale',false),t('B11','Voyage en Afrique de l’Ouest et du Nord',false)
],[
q('Dans une famille, une recette se transmet entre générations. Quel exemple cela représente-t-il ?','Un savoir-faire culturel','Une nouvelle planète','Un changement de continent','Des gestes et recettes peuvent faire partie du patrimoine culturel.'),
q('Deux familles d’un même pays préparent un plat différent. Que peut-on en conclure ?','Les habitudes varient même dans un pays.','L’une des familles ne vit pas dans ce pays.','Le pays possède deux Soleils.','Les façons de vivre sont diverses.'),
q('Pour comprendre un sport traditionnel inconnu, quelle attitude aide ?','Écouter les explications et respecter les règles','Se moquer des joueurs','Changer le nom de tous les joueurs','La curiosité et le respect facilitent la découverte.'),
q('Un artisan apprend son métier à un jeune. Que fait-il ?','Il transmet un savoir-faire.','Il déplace un continent.','Il invente une capitale pour chaque objet.','L’apprentissage permet de conserver des gestes.'),
q('Deux pays voisins partagent une même tradition musicale. Est-ce possible ?','Oui, les cultures peuvent se transmettre au-delà des frontières.','Non, une tradition s’arrête forcément à la frontière.','Non, seul un pays par continent possède une musique.','Des traditions peuvent être communes à plusieurs pays.'),
q('Pour découvrir un pays inconnu, quel outil permet d’abord de le situer ?','Un atlas','Une recette isolée','Un dictionnaire des prénoms','L’atlas permet de localiser les pays.'),
q('Un camarade décrit sa façon de manger à la maison. Comment réagir ?','L’écouter et poser une question respectueuse.','Dire que toutes les familles doivent faire pareil.','Se moquer du repas.','Le respect aide à comprendre les habitudes.'),
q('Un groupe prépare une fête de quartier. Quelle idée commune peut-on retenir ?','Se retrouver et partager.','Ne parler à personne.','Changer la forme de la planète.','Les moments partagés font partie de la vie sociale.'),
q('Deux photographies montrent des villages différents du même pays. Peut-on décrire tout le pays avec une seule photo ?','Non, il faut tenir compte de sa diversité.','Oui, une seule image suffit toujours.','Oui, tous les villages sont identiques.','Une image est un exemple, pas le portrait de tout un pays.'),
q('Quelle question aide à comprendre une tradition sans inventer ?','Comment cette pratique est-elle réalisée et transmise ?','Pourquoi toutes les personnes sont-elles identiques ?','Peut-on deviner sans écouter ?','Les questions et les sources permettent de mieux comprendre.')
]),
p('P5','Du ciel à l’espace','🪐','Comprendre le jour, la nuit, les mouvements de la Terre et la Lune.',[
t('H01','La Terre et le ciel'),t('H02','La Lune et la gravité'),t('H03','Les huit planètes',false),t('H04','Aux confins de l’espace',false),t('G01','Monuments de France et d’Europe',false),t('G02','Patrimoine d’Afrique et du Proche-Orient',false)
],[
q('Le Soleil éclaire ton jardin. D’où vient cette lumière ?','De notre étoile','De la Lune seule','Du sol de Mars','Le Soleil produit la lumière du jour.'),
q('Lorsque notre région est sur le côté sombre de la Terre, c’est…','La nuit','Le printemps dans tous les pays','Toujours midi','La nuit correspond à l’absence de lumière solaire directe dans cette région.'),
q('Que fait la Terre pendant une journée d’environ 24 heures ?','Elle tourne sur elle-même.','Elle fait le tour complet du Soleil.','Elle ne bouge jamais.','Une journée correspond approximativement à une rotation.'),
q('La Terre effectue son voyage autour du Soleil en environ…','Un an','Une minute','Une journée','Son orbite autour du Soleil dure environ une année.'),
q('L’axe incliné de la Terre contribue à expliquer…','Les saisons','Les noms des pays','La formation d’une étiquette','L’inclinaison modifie l’éclairage au cours de l’année.'),
q('La Lune se déplace autour de…','La Terre','Un lampadaire','Un arbre','La Lune est le satellite naturel de la Terre.'),
q('La Lune apparaît comme un croissant. A-t-elle perdu une partie de sa roche ?','Non, une partie de sa moitié éclairée est visible.','Oui, elle est devenue plate.','Oui, sa moitié s’est détachée.','Les phases changent l’aspect, pas la forme de la Lune.'),
q('Il y a un Soleil très brillant. Comment protéger tes yeux ?','Ne jamais le regarder directement.','Le regarder avec des lunettes ordinaires.','Le regarder avec des jumelles ordinaires.','Un regard direct vers le Soleil est dangereux.'),
q('Tu lâches une balle au-dessus du sol. Pourquoi tombe-t-elle vers la Terre ?','La gravité terrestre attire la balle.','Les étoiles s’éteignent.','Le sol devient transparent.','La gravité est une attraction.'),
q('Le Soleil, la Terre et la Lune sont-ils trois objets de même nature ?','Non : étoile, planète et satellite naturel.','Oui, trois étoiles.','Oui, trois continents.','Le Soleil est une étoile, la Terre une planète, la Lune un satellite.')
])
];
root.MRGEO059J_DATA=Object.freeze({periods});
})(typeof window==='undefined'?globalThis:window);
