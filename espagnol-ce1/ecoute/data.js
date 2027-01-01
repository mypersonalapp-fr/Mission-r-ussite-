/* MR-ESP-062D – 300 original listening situations (five per theme and track).
   S progresses from short utterances to simple directions; A is optional.
   No transcription displayed during ordinary listening; adult support explicit. */
(function(){'use strict';
const authored=[
 [
  [
   "Hola, Julia.",
   "Bonjour Julia",
   "Au revoir Julia"
  ],
  [
   "Buenos días, Luis.",
   "Bonjour le matin",
   "Bonne soirée"
  ],
  [
   "Adiós, profe.",
   "Au revoir",
   "Merci"
  ],
  [
   "Hasta mañana, Eva.",
   "À demain",
   "À tout à l'heure"
  ],
  [
   "Gracias, Sofía.",
   "Merci",
   "Pardon"
  ],
  [
   "—Buenos días, Mateo. —Hola, Alba.",
   "Ils se saluent le matin",
   "Ils se disent au revoir"
  ],
  [
   "—Hasta luego, Carlos. —Adiós, Inés.",
   "Ils se quittent",
   "Ils se présentent"
  ],
  [
   "—El libro, por favor. —Aquí tienes.",
   "On demande un livre poliment",
   "On demande une chaise"
  ],
  [
   "—Gracias por el agua. —De nada.",
   "On remercie pour l'eau",
   "On demande pardon"
  ],
  [
   "Perdón, Leo. Hasta mañana.",
   "On s'excuse et dit à demain",
   "On remercie et dit bonjour"
  ]
 ],
 [
  [
   "Me llamo Lola.",
   "Lola",
   "Eva"
  ],
  [
   "Soy Mario.",
   "Mario",
   "Pablo"
  ],
  [
   "¿Cómo te llamas?",
   "On demande le prénom",
   "On demande une couleur"
  ],
  [
   "Mi nombre es Hugo.",
   "Hugo",
   "Lucas"
  ],
  [
   "Mucho gusto, Clara.",
   "Ravi de te rencontrer",
   "À demain"
  ],
  [
   "—¿Cómo te llamas? —Me llamo Elisa.",
   "Elisa répond",
   "Clara répond"
  ],
  [
   "—Soy Tomás. ¿Y tú? —Soy Irene.",
   "Irene se présente après Tomás",
   "Tomás se présente après Irene"
  ],
  [
   "Mi amiga se llama Nora.",
   "L'amie s'appelle Nora",
   "L'amie s'appelle Noa"
  ],
  [
   "Yo soy Álex y tú eres Leo.",
   "Je suis Álex",
   "Je suis Leo"
  ],
  [
   "—Mi nombre es Rosa. —Mucho gusto, Rosa.",
   "On rencontre Rosa",
   "On prend congé de Rosa"
  ]
 ],
 [
  [
   "Estoy bien, mamá.",
   "Je vais bien",
   "Je vais mal"
  ],
  [
   "Estoy triste.",
   "Je suis triste",
   "Je suis content"
  ],
  [
   "Estoy cansada.",
   "Je suis fatiguée",
   "Je suis calme"
  ],
  [
   "Estoy enfadado.",
   "Je suis en colère",
   "Je suis heureux"
  ],
  [
   "Estoy asustada.",
   "J'ai peur",
   "Je suis fatiguée"
  ],
  [
   "—¿Cómo estás, Ana? —Muy bien, gracias.",
   "Ana va très bien",
   "Ana a peur"
  ],
  [
   "Luis está triste, pero Elena está contenta.",
   "Luis est triste",
   "Elena est triste"
  ],
  [
   "—¿Estás cansado? —No, estoy tranquilo.",
   "Il est calme",
   "Il est fatigué"
  ],
  [
   "Marta está enfadada y Pablo está asustado.",
   "Pablo a peur",
   "Pablo est en colère"
  ],
  [
   "—¿Cómo estás hoy? —Mal, estoy triste.",
   "La personne va mal",
   "La personne va très bien"
  ]
 ],
 [
  [
   "Dos lápices.",
   "2 crayons",
   "4 crayons"
  ],
  [
   "Cinco libros.",
   "5 livres",
   "3 livres"
  ],
  [
   "Siete manzanas.",
   "7 pommes",
   "9 pommes"
  ],
  [
   "Nueve sillas.",
   "9 chaises",
   "8 chaises"
  ],
  [
   "Diez pelotas.",
   "10 ballons",
   "6 ballons"
  ],
  [
   "Tengo siete años y mi hermano tiene diez.",
   "J'ai 7 ans",
   "J'ai 10 ans"
  ],
  [
   "En la mesa hay tres libros y seis lápices.",
   "Il y a 6 crayons",
   "Il y a 3 crayons"
  ],
  [
   "Tengo ocho peras y una manzana.",
   "8 poires",
   "8 pommes"
  ],
  [
   "—¿Cuántos años tienes? —Tengo nueve.",
   "9 ans",
   "6 ans"
  ],
  [
   "Hay cuatro perros y dos gatos.",
   "4 chiens",
   "2 chiens"
  ]
 ],
 [
  [
   "Un círculo rojo.",
   "Cercle rouge",
   "Cercle bleu"
  ],
  [
   "Un cuadrado azul.",
   "Carré bleu",
   "Carré rouge"
  ],
  [
   "Un triángulo verde.",
   "Triangle vert",
   "Triangle jaune"
  ],
  [
   "Un rectángulo amarillo.",
   "Rectangle jaune",
   "Rectangle vert"
  ],
  [
   "Un lápiz negro.",
   "Crayon noir",
   "Crayon blanc"
  ],
  [
   "El círculo es blanco y el cuadrado es negro.",
   "Le carré est noir",
   "Le carré est blanc"
  ],
  [
   "Quiero el libro verde, no el rojo.",
   "Livre vert",
   "Livre rouge"
  ],
  [
   "Hay dos círculos azules y un triángulo rojo.",
   "Deux cercles bleus",
   "Deux triangles rouges"
  ],
  [
   "Mira el rectángulo verde que está al lado del círculo.",
   "Rectangle vert",
   "Cercle vert"
  ],
  [
   "La mochila es amarilla y el lápiz es azul.",
   "Le crayon est bleu",
   "Le crayon est jaune"
  ]
 ],
 [
  [
   "Abre el libro, Eva.",
   "Ouvrir le livre",
   "Fermer le livre"
  ],
  [
   "Mira la mochila.",
   "Regarder le cartable",
   "Regarder le cahier"
  ],
  [
   "Escucha.",
   "Écouter",
   "S'asseoir"
  ],
  [
   "Repite, por favor.",
   "Répéter",
   "Écrire"
  ],
  [
   "Siéntate en la silla.",
   "S'asseoir sur la chaise",
   "Poser le cahier"
  ],
  [
   "Pon el lápiz encima de la mesa.",
   "Le crayon sur la table",
   "Le crayon sous la table"
  ],
  [
   "Primero escucha y después repite.",
   "Écouter puis répéter",
   "Répéter puis écouter"
  ],
  [
   "Abre el cuaderno y mira el dibujo.",
   "Ouvrir le cahier puis regarder",
   "Fermer le cahier puis écouter"
  ],
  [
   "La mochila está al lado de la silla.",
   "Cartable près de la chaise",
   "Cartable près de la porte"
  ],
  [
   "No abras el libro todavía. Escucha primero.",
   "Écouter d'abord",
   "Ouvrir le livre d'abord"
  ]
 ],
 [
  [
   "Mi abuela se llama Ana.",
   "Ma grand-mère",
   "Ma sœur"
  ],
  [
   "Mira, este es mi papá.",
   "Mon père",
   "Mon frère"
  ],
  [
   "Esta es mi hermana.",
   "Ma sœur",
   "Ma tante"
  ],
  [
   "Hola, abuelo.",
   "Bonjour grand-père",
   "Bonjour maman"
  ],
  [
   "Mi primo juega.",
   "Mon cousin joue",
   "Mon oncle joue"
  ],
  [
   "Mi hermano se llama Nico y mi primo se llama Luis.",
   "Mon cousin est Luis",
   "Mon cousin est Nico"
  ],
  [
   "Mi mamá lee con mi abuela.",
   "Maman lit avec grand-mère",
   "Maman lit avec grand-père"
  ],
  [
   "—¿Es tu hermana? —No, es mi tía.",
   "Ma tante",
   "Ma sœur"
  ],
  [
   "Mi abuelo está en casa y mi papá está en el parque.",
   "Papa est au parc",
   "Papa est à la maison"
  ],
  [
   "Mi familia y yo comemos con mi tío.",
   "Je mange avec mon oncle",
   "Je mange avec mon cousin"
  ]
 ],
 [
  [
   "Toca tu nariz.",
   "Toucher le nez",
   "Toucher la bouche"
  ],
  [
   "Mueve la mano.",
   "Bouger la main",
   "Bouger le pied"
  ],
  [
   "Cierra los ojos.",
   "Fermer les yeux",
   "Ouvrir les yeux"
  ],
  [
   "Abre la boca, por favor.",
   "Ouvrir la bouche",
   "Fermer la bouche"
  ],
  [
   "Levanta un brazo.",
   "Lever le bras",
   "Lever la jambe"
  ],
  [
   "Me duele la cabeza, no el pie.",
   "J'ai mal à la tête",
   "J'ai mal au pied"
  ],
  [
   "Toca primero las orejas y después la nariz.",
   "Oreilles puis nez",
   "Nez puis oreilles"
  ],
  [
   "Tengo dos manos y dos pies.",
   "Deux mains et deux pieds",
   "Une main et un pied"
  ],
  [
   "Lola mueve la pierna y Pablo mueve el brazo.",
   "Pablo bouge le bras",
   "Pablo bouge la jambe"
  ],
  [
   "Cepíllate los dientes antes de acostarte.",
   "Brosser les dents",
   "Laver les mains"
  ]
 ],
 [
  [
   "Veo un gato.",
   "Un chat",
   "Un chien"
  ],
  [
   "El pájaro vuela.",
   "Un oiseau vole",
   "Un poisson nage"
  ],
  [
   "El caballo corre.",
   "Un cheval court",
   "Un lapin saute"
  ],
  [
   "Un elefante grande.",
   "Un grand éléphant",
   "Un petit lion"
  ],
  [
   "La vaca come.",
   "Une vache mange",
   "Un mouton mange"
  ],
  [
   "El conejo está debajo de la mesa.",
   "Lapin sous la table",
   "Lapin sur la table"
  ],
  [
   "El pez nada y el perro corre.",
   "Le poisson nage",
   "Le chien nage"
  ],
  [
   "Hay dos ovejas y una vaca.",
   "Deux moutons",
   "Deux vaches"
  ],
  [
   "No veo al gato, pero veo al pájaro.",
   "On voit l'oiseau",
   "On voit le chat"
  ],
  [
   "El león duerme y el elefante bebe agua.",
   "Le lion dort",
   "Le lion boit"
  ]
 ],
 [
  [
   "Agua, por favor, mamá.",
   "De l'eau",
   "Du lait"
  ],
  [
   "Una manzana roja.",
   "Une pomme rouge",
   "Une poire verte"
  ],
  [
   "Pan y queso.",
   "Pain et fromage",
   "Riz et œuf"
  ],
  [
   "Un plátano, por favor.",
   "Une banane",
   "Une carotte"
  ],
  [
   "Bebo leche ahora.",
   "Je bois du lait",
   "Je bois de l'eau"
  ],
  [
   "Quiero arroz con huevo, sin queso.",
   "Riz avec œuf, sans fromage",
   "Riz avec fromage, sans œuf"
  ],
  [
   "—¿Qué fruta quieres? —Una pera, gracias.",
   "Une poire",
   "Une pomme"
  ],
  [
   "Ana come pan y Hugo come zanahoria.",
   "Hugo mange de la carotte",
   "Hugo mange du pain"
  ],
  [
   "No quiero leche. Quiero un vaso de agua.",
   "Un verre d'eau",
   "Un verre de lait"
  ],
  [
   "Tengo dos plátanos y una manzana en la bolsa.",
   "Deux bananes",
   "Deux pommes"
  ]
 ],
 [
  [
   "Una camiseta verde.",
   "T-shirt vert",
   "T-shirt bleu"
  ],
  [
   "Los zapatos negros.",
   "Chaussures noires",
   "Chaussettes noires"
  ],
  [
   "Un vestido rojo.",
   "Robe rouge",
   "Jupe rouge"
  ],
  [
   "Ponte el abrigo.",
   "Mettre le manteau",
   "Mettre le chapeau"
  ],
  [
   "Una gorra azul.",
   "Casquette bleue",
   "Écharpe bleue"
  ],
  [
   "Llevo pantalones negros y una camiseta blanca.",
   "Pantalon noir, t-shirt blanc",
   "Pantalon blanc, t-shirt noir"
  ],
  [
   "Hace frío. Me pongo la bufanda y el abrigo.",
   "Écharpe et manteau",
   "Casquette et sandales"
  ],
  [
   "La falda es amarilla, pero el vestido es verde.",
   "La robe est verte",
   "La robe est jaune"
  ],
  [
   "No encuentro los calcetines. Los zapatos están aquí.",
   "Chaussettes introuvables",
   "Chaussures introuvables"
  ],
  [
   "Marta lleva un sombrero y Hugo lleva una gorra.",
   "Hugo porte une casquette",
   "Hugo porte un chapeau"
  ]
 ],
 [
  [
   "La puerta está abierta.",
   "Porte ouverte",
   "Fenêtre ouverte"
  ],
  [
   "Estoy en la cocina.",
   "Dans la cuisine",
   "Dans la chambre"
  ],
  [
   "El libro está encima de la cama.",
   "Sur le lit",
   "Sous le lit"
  ],
  [
   "La pelota está debajo del sofá.",
   "Sous le canapé",
   "Sur le canapé"
  ],
  [
   "Voy al baño.",
   "Je vais à la salle de bains",
   "Je vais à la cuisine"
  ],
  [
   "La mochila está en el dormitorio, no en la cocina.",
   "Cartable dans la chambre",
   "Cartable dans la cuisine"
  ],
  [
   "Mira por la ventana de la casa.",
   "Regarder par la fenêtre",
   "Ouvrir la porte"
  ],
  [
   "El gato está encima del sofá y el perro debajo de la mesa.",
   "Chat sur le canapé",
   "Chat sous la table"
  ],
  [
   "—¿Dónde está Ana? —En el baño.",
   "Ana est à la salle de bains",
   "Ana est dans la chambre"
  ],
  [
   "Primero cierro la ventana y después la puerta.",
   "Fenêtre puis porte",
   "Porte puis fenêtre"
  ]
 ],
 [
  [
   "Hola, hoy es lunes.",
   "Aujourd'hui lundi",
   "Aujourd'hui mardi"
  ],
  [
   "Mañana es viernes.",
   "Demain vendredi",
   "Demain jeudi"
  ],
  [
   "Ayer fue domingo.",
   "Hier dimanche",
   "Hier samedi"
  ],
  [
   "El martes voy al colegio.",
   "Mardi",
   "Mercredi"
  ],
  [
   "Juego el sábado.",
   "Samedi",
   "Dimanche"
  ],
  [
   "Hoy es miércoles y mañana es jueves.",
   "Demain jeudi",
   "Demain mercredi"
  ],
  [
   "Ayer fue lunes. Hoy es martes.",
   "Aujourd'hui mardi",
   "Aujourd'hui lundi"
  ],
  [
   "El viernes leo y el sábado juego.",
   "Samedi je joue",
   "Samedi je lis"
  ],
  [
   "El domingo no voy al colegio.",
   "Dimanche pas d'école",
   "Vendredi pas d'école"
  ],
  [
   "Hoy es jueves. La fiesta es mañana.",
   "Fête vendredi",
   "Fête jeudi"
  ]
 ],
 [
  [
   "Hace frío.",
   "Il fait froid",
   "Il fait chaud"
  ],
  [
   "Llueve.",
   "Il pleut",
   "Il neige"
  ],
  [
   "Hay sol.",
   "Il y a du soleil",
   "Il y a du vent"
  ],
  [
   "Está nevando.",
   "Il neige",
   "Il pleut"
  ],
  [
   "Es primavera.",
   "C'est le printemps",
   "C'est l'automne"
  ],
  [
   "En verano hace calor y en invierno hace frío.",
   "Chaud en été",
   "Chaud en hiver"
  ],
  [
   "Hoy hay viento, pero no llueve.",
   "Du vent sans pluie",
   "De la pluie sans vent"
  ],
  [
   "Está nevando. Ponte el abrigo.",
   "Neige, mettre le manteau",
   "Soleil, mettre la casquette"
  ],
  [
   "En otoño caen hojas de los árboles.",
   "Les feuilles tombent",
   "Les fleurs poussent"
  ],
  [
   "—¿Hace calor? —No, hace frío.",
   "Il fait froid",
   "Il fait chaud"
  ]
 ],
 [
  [
   "Me levanto.",
   "Je me lève",
   "Je me couche"
  ],
  [
   "Desayuno.",
   "Je prends le petit-déjeuner",
   "Je dîne"
  ],
  [
   "Voy al colegio.",
   "Je vais à l'école",
   "Je vais au parc"
  ],
  [
   "Leo un libro.",
   "Je lis un livre",
   "Je dessine"
  ],
  [
   "Me visto.",
   "Je m'habille",
   "Je me lave"
  ],
  [
   "Primero me lavo y después me visto.",
   "Se laver puis s'habiller",
   "S'habiller puis se laver"
  ],
  [
   "Desayuno antes de ir al colegio.",
   "Petit-déjeuner avant l'école",
   "Petit-déjeuner après l'école"
  ],
  [
   "Por la tarde juego y por la noche leo.",
   "Je joue l'après-midi",
   "Je joue la nuit"
  ],
  [
   "Ceno con mi familia y luego me acuesto.",
   "Dîner puis se coucher",
   "Se coucher puis dîner"
  ],
  [
   "Ana lee mientras Pablo juega.",
   "Ana lit",
   "Ana joue"
  ]
 ],
 [
  [
   "Mira, son las siete.",
   "7 heures",
   "9 heures"
  ],
  [
   "Ya son las ocho.",
   "8 heures",
   "12 heures"
  ],
  [
   "Es de noche.",
   "C'est la nuit",
   "C'est le matin"
  ],
  [
   "Por la tarde.",
   "L'après-midi",
   "Le matin"
  ],
  [
   "Ahora son las doce.",
   "12 heures",
   "10 heures"
  ],
  [
   "A las ocho desayuno y a las nueve voy al colegio.",
   "École à 9 h",
   "École à 8 h"
  ],
  [
   "Leo por la mañana y juego por la tarde.",
   "Je lis le matin",
   "Je lis l'après-midi"
  ],
  [
   "Son las siete de la noche.",
   "19 h",
   "7 h"
  ],
  [
   "Ahora son las nueve, no las ocho.",
   "9 h",
   "8 h"
  ],
  [
   "Me levanto temprano y me acuesto tarde.",
   "Je me lève tôt",
   "Je me lève tard"
  ]
 ],
 [
  [
   "Hoy juego al fútbol.",
   "Football",
   "Basket"
  ],
  [
   "Me gusta el judo.",
   "Judo",
   "Natation"
  ],
  [
   "Vamos a nadar.",
   "Aller nager",
   "Aller courir"
  ],
  [
   "Quiero dibujar.",
   "Dessiner",
   "Chanter"
  ],
  [
   "Me gusta bailar.",
   "Danser",
   "Lire"
  ],
  [
   "Ana juega al baloncesto y Mateo practica judo.",
   "Mateo fait du judo",
   "Mateo joue au basket"
  ],
  [
   "Primero corremos y después saltamos.",
   "Courir puis sauter",
   "Sauter puis courir"
  ],
  [
   "No me gusta cantar, pero me gusta bailar.",
   "Danser",
   "Chanter"
  ],
  [
   "El sábado nado con mi hermana.",
   "Je nage avec ma sœur",
   "Je cours avec ma sœur"
  ],
  [
   "Leo un cuento y luego dibujo un animal.",
   "Lire puis dessiner",
   "Dessiner puis lire"
  ]
 ],
 [
  [
   "Me gusta el pan.",
   "J'aime le pain",
   "Je n'aime pas le pain"
  ],
  [
   "El limón no me gusta.",
   "Je n'aime pas le citron",
   "J'adore le citron"
  ],
  [
   "Prefiero el azul.",
   "Je préfère le bleu",
   "Je préfère le vert"
  ],
  [
   "Quiero una pera.",
   "Je veux une poire",
   "Je ne veux pas de poire"
  ],
  [
   "Me encanta leer.",
   "J'adore lire",
   "Je déteste lire"
  ],
  [
   "Me gusta el queso, pero prefiero el pan.",
   "Je préfère le pain",
   "Je préfère le fromage"
  ],
  [
   "—¿Quieres leche? —No, gracias. Quiero agua.",
   "De l'eau",
   "Du lait"
  ],
  [
   "A Julia le gusta correr y a mí también.",
   "Nous aimons courir",
   "Julia seule aime courir"
  ],
  [
   "Mi animal favorito es el perro, no el gato.",
   "Chien préféré",
   "Chat préféré"
  ],
  [
   "—¿Te gusta el judo? —Sí, me encanta.",
   "J'adore le judo",
   "Je n'aime pas le judo"
  ]
 ],
 [
  [
   "Voy en tren.",
   "En train",
   "En bus"
  ],
  [
   "Viajo en avión.",
   "En avion",
   "En bateau"
  ],
  [
   "Vamos a pie.",
   "À pied",
   "À vélo"
  ],
  [
   "Un billete de autobús.",
   "Billet de bus",
   "Billet de train"
  ],
  [
   "Mi bicicleta es roja.",
   "Vélo rouge",
   "Voiture rouge"
  ],
  [
   "Voy a la estación en coche y después tomo el tren.",
   "Voiture puis train",
   "Train puis voiture"
  ],
  [
   "Ana va al colegio a pie y Pablo va en autobús.",
   "Pablo prend le bus",
   "Pablo marche"
  ],
  [
   "El barco sale y el avión llega.",
   "Le bateau part",
   "L'avion part"
  ],
  [
   "No vamos en coche. Vamos en bicicleta.",
   "À vélo",
   "En voiture"
  ],
  [
   "Necesito un billete para el tren de las ocho.",
   "Train de 8 h",
   "Bus de 8 h"
  ]
 ],
 [
  [
   "Voy al parque.",
   "Au parc",
   "Au musée"
  ],
  [
   "Estoy en la biblioteca.",
   "À la bibliothèque",
   "Au cinéma"
  ],
  [
   "Voy a la panadería a comprar pan.",
   "À la boulangerie",
   "À l'hôpital"
  ],
  [
   "La plaza es grande.",
   "La place est grande",
   "La rue est grande"
  ],
  [
   "Vamos al cine.",
   "Au cinéma",
   "À l'école"
  ],
  [
   "El museo está cerca de la plaza.",
   "Musée près de la place",
   "Musée loin de la place"
  ],
  [
   "Primero voy a la tienda y después al parque.",
   "Magasin puis parc",
   "Parc puis magasin"
  ],
  [
   "El colegio está al lado de la biblioteca.",
   "École près de la bibliothèque",
   "École près de l'hôpital"
  ],
  [
   "Mi mamá trabaja en el hospital.",
   "Maman travaille à l'hôpital",
   "Maman travaille au musée"
  ],
  [
   "—¿Dónde está el pan? —En la panadería de esta calle.",
   "Boulangerie de cette rue",
   "Bibliothèque de cette rue"
  ]
 ],
 [
  [
   "A la derecha, por favor.",
   "Tourner à droite",
   "Tourner à gauche"
  ],
  [
   "Ahora gira a la izquierda.",
   "Tourner à gauche",
   "Aller tout droit"
  ],
  [
   "Vamos recto.",
   "Tout droit",
   "À droite"
  ],
  [
   "Está cerca el parque.",
   "Parc proche",
   "Parc éloigné"
  ],
  [
   "Estoy aquí.",
   "Je suis ici",
   "Je suis là-bas"
  ],
  [
   "Sigue recto y gira a la izquierda.",
   "Tout droit puis gauche",
   "Gauche puis tout droit"
  ],
  [
   "La biblioteca está delante del colegio.",
   "Bibliothèque devant l'école",
   "Bibliothèque derrière l'école"
  ],
  [
   "La tienda está lejos, pero el parque está cerca.",
   "Le parc est proche",
   "Le magasin est proche"
  ],
  [
   "El gato está detrás de la puerta, no delante.",
   "Derrière la porte",
   "Devant la porte"
  ],
  [
   "Gira a la derecha después de la plaza.",
   "Droite après la place",
   "Droite avant la place"
  ]
 ],
 [
  [
   "El pan cuesta un euro.",
   "1 euro",
   "2 euros"
  ],
  [
   "Quiero dos peras.",
   "Deux poires",
   "Deux pommes"
  ],
  [
   "Un kilo de arroz.",
   "1 kilo de riz",
   "1 kilo de fromage"
  ],
  [
   "Medio kilo de manzanas.",
   "Demi-kilo de pommes",
   "1 kilo de pommes"
  ],
  [
   "Es muy caro.",
   "Très cher",
   "Très bon marché"
  ],
  [
   "—¿Cuánto cuesta el pan? —Dos euros.",
   "Pain à 2 euros",
   "Pain à 1 euro"
  ],
  [
   "Quiero un kilo de peras y medio kilo de manzanas.",
   "1 kg de poires",
   "1 kg de pommes"
  ],
  [
   "La bolsa roja cuesta un euro y la verde cuesta dos.",
   "Sac vert à 2 euros",
   "Sac vert à 1 euro"
  ],
  [
   "Voy a comprar pan, no voy a venderlo.",
   "J'achète du pain",
   "Je vends du pain"
  ],
  [
   "—¿Es caro? —No, es barato.",
   "Bon marché",
   "Cher"
  ]
 ],
 [
  [
   "Hola, la carta, por favor.",
   "La carte du restaurant",
   "L'addition"
  ],
  [
   "Quiero sopa.",
   "Soupe",
   "Salade"
  ],
  [
   "Un plato de pollo.",
   "Poulet",
   "Fromage"
  ],
  [
   "Un vaso de zumo.",
   "Verre de jus",
   "Verre de lait"
  ],
  [
   "Gracias. La cuenta, por favor.",
   "L'addition",
   "Le dessert"
  ],
  [
   "De primero quiero sopa y después pollo.",
   "Soupe puis poulet",
   "Poulet puis soupe"
  ],
  [
   "No quiero postre. Quiero un vaso de agua.",
   "Eau, pas de dessert",
   "Dessert, pas d'eau"
  ],
  [
   "—¿Sopa o ensalada? —Ensalada, gracias.",
   "Salade",
   "Soupe"
  ],
  [
   "El pollo es para mi papá y la sopa es para mí.",
   "Je prends la soupe",
   "Je prends le poulet"
  ],
  [
   "Muchas gracias. ¿Me trae la cuenta, por favor?",
   "Demander l'addition",
   "Demander la carte"
  ]
 ],
 [
  [
   "¿Quieres jugar conmigo?",
   "Inviter à jouer",
   "Demander de l'eau"
  ],
  [
   "¿Me ayudas, por favor?",
   "Demander de l'aide",
   "Demander son prénom"
  ],
  [
   "Ven aquí.",
   "Viens ici",
   "Attends là-bas"
  ],
  [
   "Espera, por favor.",
   "Attendre",
   "Courir"
  ],
  [
   "No puedo.",
   "Je ne peux pas",
   "Bien sûr"
  ],
  [
   "—¿Quieres jugar? —Claro, vamos.",
   "Invitation acceptée",
   "Invitation refusée"
  ],
  [
   "—¿Puedes venir hoy? —Lo siento, no puedo.",
   "La personne ne peut pas venir",
   "La personne accepte"
  ],
  [
   "Espera a tu amigo. Vamos juntos.",
   "Attendre son ami pour partir ensemble",
   "Partir seul sans attendre"
  ],
  [
   "—¿Me ayudas con el libro? —Sí, claro.",
   "Aide acceptée pour le livre",
   "Aide refusée pour le livre"
  ],
  [
   "No puedo correr ahora, pero puedo dibujar contigo.",
   "Dessiner ensemble",
   "Courir ensemble"
  ]
 ],
 [
  [
   "Hola, vivo en Francia.",
   "J'habite en France",
   "J'habite en Espagne"
  ],
  [
   "Soy de México.",
   "Je viens du Mexique",
   "Je viens de Colombie"
  ],
  [
   "Un mapa de España.",
   "Carte de l'Espagne",
   "Carte de l'Argentine"
  ],
  [
   "Voy a Colombia.",
   "Je vais en Colombie",
   "Je vais au Mexique"
  ],
  [
   "¿De dónde eres?",
   "On demande d'où tu viens",
   "On demande ton âge"
  ],
  [
   "Vivo en Francia, pero soy de Argentina.",
   "Je viens d'Argentine",
   "Je viens de France"
  ],
  [
   "El mapa de México está al lado del mapa de España.",
   "Carte du Mexique près de celle d'Espagne",
   "Carte du Mexique sous celle d'Espagne"
  ],
  [
   "Ana vive en Colombia y Leo vive en México.",
   "Leo habite au Mexique",
   "Leo habite en Colombie"
  ],
  [
   "—¿De dónde eres? —Soy de España.",
   "Je viens d'Espagne",
   "Je viens d'Argentine"
  ],
  [
   "Viajo a una ciudad de Colombia con mi familia.",
   "Voyage en Colombie en famille",
   "Voyage en Espagne en famille"
  ]
 ],
 [
  [
   "Un río azul.",
   "Rivière bleue",
   "Montagne bleue"
  ],
  [
   "Desde aquí veo una montaña.",
   "Je vois une montagne",
   "Je vois un arbre"
  ],
  [
   "Hoy vamos a la playa.",
   "À la plage",
   "Dans la forêt"
  ],
  [
   "Hay flores.",
   "Il y a des fleurs",
   "Il y a des poissons"
  ],
  [
   "Cuida el agua.",
   "Protéger l'eau",
   "Gaspiller l'eau"
  ],
  [
   "El río pasa cerca del bosque y lejos de la playa.",
   "Rivière près de la forêt",
   "Rivière près de la plage"
  ],
  [
   "Recoge la basura y ponla en el contenedor.",
   "Ramasser les déchets et les jeter correctement",
   "Laisser les déchets au sol"
  ],
  [
   "Hay un árbol grande y dos flores rojas.",
   "Deux fleurs rouges",
   "Deux arbres rouges"
  ],
  [
   "No tires basura al mar.",
   "Ne pas jeter de déchets en mer",
   "Jeter les déchets en mer"
  ],
  [
   "Primero cuidamos el bosque y después limpiamos la playa.",
   "Forêt puis plage",
   "Plage puis forêt"
  ]
 ],
 [
  [
   "¡Feliz cumpleaños, Leo!",
   "Joyeux anniversaire",
   "Bon voyage"
  ],
  [
   "Aquí tienes un regalo.",
   "Voici un cadeau",
   "Voici une carte de ville"
  ],
  [
   "Una tarta con velas.",
   "Gâteau avec bougies",
   "Gâteau sans bougies"
  ],
  [
   "Hay música.",
   "Il y a de la musique",
   "Il n'y a pas de musique"
  ],
  [
   "Vamos a bailar.",
   "Allons danser",
   "Allons lire"
  ],
  [
   "La fiesta es mañana, no hoy.",
   "Fête demain",
   "Fête aujourd'hui"
  ],
  [
   "Hay siete velas en la tarta de Ana.",
   "Sept bougies",
   "Dix bougies"
  ],
  [
   "Primero abrimos los regalos y después comemos la tarta.",
   "Cadeaux puis gâteau",
   "Gâteau puis cadeaux"
  ],
  [
   "Julia trae la música y Leo trae la tarta.",
   "Leo apporte le gâteau",
   "Leo apporte la musique"
  ],
  [
   "—¿Vienes a mi fiesta? —Sí, gracias por la invitación.",
   "Invitation acceptée",
   "Invitation refusée"
  ]
 ],
 [
  [
   "Una llave pequeña.",
   "Petite clé",
   "Grand livre"
  ],
  [
   "Leo un cuento nuevo.",
   "Je lis une histoire",
   "Je lis un menu"
  ],
  [
   "Un mapa del tesoro.",
   "Carte au trésor",
   "Carte de restaurant"
  ],
  [
   "Ana llega primero.",
   "Ana arrive en premier",
   "Ana arrive en dernier"
  ],
  [
   "Al final, todos vuelven a casa.",
   "Tout le monde rentre à la fin",
   "Tout le monde part à la fin"
  ],
  [
   "Primero encuentran una llave y después un mapa.",
   "Clé puis carte",
   "Carte puis clé"
  ],
  [
   "Pablo busca el tesoro, pero encuentra un libro.",
   "Il trouve un livre",
   "Il trouve un trésor"
  ],
  [
   "La historia empieza en el bosque y termina en la playa.",
   "Forêt puis plage",
   "Plage puis forêt"
  ],
  [
   "Ana conoce el secreto, pero Leo no lo conoce.",
   "Ana connaît le secret",
   "Leo connaît le secret"
  ],
  [
   "Al final del cuento, los amigos comparten el tesoro.",
   "Les amis partagent le trésor",
   "Les amis cachent le trésor"
  ]
 ],
 [
  [
   "Mi mamá es médica.",
   "Mère médecin",
   "Mère pilote"
  ],
  [
   "La maestra lee.",
   "La maîtresse lit",
   "La vétérinaire lit"
  ],
  [
   "El panadero prepara pan.",
   "Le boulanger fait du pain",
   "Le cuisinier fait de la soupe"
  ],
  [
   "La bombera ayuda.",
   "La pompière aide",
   "L'artiste aide"
  ],
  [
   "El jardinero cuida las flores.",
   "Le jardinier soigne les fleurs",
   "Le pilote soigne les fleurs"
  ],
  [
   "La veterinaria cuida a los animales y la médica atiende a las personas.",
   "La vétérinaire soigne les animaux",
   "La médecin soigne les animaux"
  ],
  [
   "Mi tío es piloto y mi tía es científica.",
   "Ma tante est scientifique",
   "Ma tante est pilote"
  ],
  [
   "El cocinero prepara la sopa y el panadero prepara el pan.",
   "Le cuisinier prépare la soupe",
   "Le cuisinier prépare le pain"
  ],
  [
   "La artista dibuja y la maestra enseña.",
   "L'artiste dessine",
   "L'artiste enseigne"
  ],
  [
   "Quiero ser bombero porque me gusta ayudar.",
   "Devenir pompier pour aider",
   "Devenir boulanger pour cuisiner"
  ]
 ],
 [
  [
   "Me llamo Daniel.",
   "Daniel",
   "Gabriel"
  ],
  [
   "Tengo ocho años.",
   "8 ans",
   "7 ans"
  ],
  [
   "Vivo en una ciudad pequeña.",
   "Petite ville",
   "Grand village"
  ],
  [
   "Mi deporte favorito es el baloncesto.",
   "Basket",
   "Football"
  ],
  [
   "Mi animal favorito es el conejo.",
   "Lapin",
   "Chat"
  ],
  [
   "Soy Sara, tengo nueve años y vivo en Francia.",
   "Sara a 9 ans",
   "Sara a 7 ans"
  ],
  [
   "Me gusta el judo, pero mi amigo prefiere nadar.",
   "Mon ami préfère nager",
   "Mon ami préfère le judo"
  ],
  [
   "Mi comida favorita es el arroz con pollo.",
   "Riz et poulet",
   "Pain et fromage"
  ],
  [
   "Voy al colegio por la mañana y leo por la tarde.",
   "Je lis l'après-midi",
   "Je lis le matin"
  ],
  [
   "Hasta pronto. Gracias por escuchar mi historia.",
   "On remercie et prend congé",
   "On demande le prénom et l'âge"
  ]
 ]
];
const themes=window.MRESP062C_DATA.map((t,i)=>({id:t.id,label:t.label,period:t.period,icon:t.words[0].icon,
 guide:{S:t.words.slice(0,3).map(w=>({audio:w.example,meaning:w.translation,icon:w.icon})),A:t.words.slice(3,6).map(w=>({audio:w.example,meaning:w.translation,icon:w.icon}))},
 items:authored[i].map(([audio,correct,other],j)=>({id:t.id+'-D'+String(j+1).padStart(2,'0'),theme:t.id,audio,correct,other,track:j<5?'S':'A'}))}));
function random(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function shuffle(a,r){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const used=new Set();
function positions(seed){const r=random(seed);for(let n=0;n<10000;n++){let p=Array.from({length:10},()=>Math.floor(r()*2)),s=p.join('');if(used.has(s)||p.reduce((a,b)=>a+b,0)<4||p.reduce((a,b)=>a+b,0)>6||/0000|1111/.test(s)||[0,1,2,3].some(k=>p.filter((x,i)=>x===(k<2?k:(i+k)%2)).length>7))continue;used.add(s);return p}throw Error('bank positions')}
const periods=Array.from({length:5},(_,p)=>{const subset=themes.filter(t=>t.period===p+1);const banks={};for(const track of ['S','A']){const groups=[[],[],[]];subset.forEach((t,i)=>t.items.filter(q=>q.track===track).forEach((q,j)=>groups[(i*5+j)%3].push(q)));
 banks[track]=groups.map((g,b)=>{const seed=620400+(p+1)*101+(track==='A'?1001:0)+b*17,positionsHere=positions(seed);return shuffle(g,random(seed+89)).map((q,i)=>({...q,options:positionsHere[i]?[q.other,q.correct]:[q.correct,q.other],answer:positionsHere[i]}))})}
 return {period:p+1,themeIds:subset.map(t=>t.id),banks};});
window.MRESP062D_DATA={themes,periods};
})();
