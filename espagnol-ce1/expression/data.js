/* MR-ESP-062E – oral production. Models and open prompts, not automatic scoring. */
(function(){'use strict';
const authored=[
 [
  [
   "👋",
   "Tu rencontres quelqu’un.",
   "Hola.",
   "Bonjour."
  ],
  [
   "🌅",
   "Tu salues le matin.",
   "Buenos días.",
   "Bonjour (le matin)."
  ],
  [
   "👋",
   "Tu quittes un ami.",
   "Adiós.",
   "Au revoir."
  ],
  [
   "☀️",
   "Tu arrives après le déjeuner.",
   "Buenas tardes, profe.",
   "Bonjour, maître ou maîtresse (l’après-midi)."
  ],
  [
   "📅",
   "Tu revois ton ami demain.",
   "Hasta mañana, amigo.",
   "À demain, mon ami."
  ],
  [
   "🤝",
   "On te prête un crayon.",
   "Muchas gracias.",
   "Merci beaucoup."
  ],
  [
   "👋",
   "Tu entres dans la classe : salue quelqu’un.",
   "Hola."
  ],
  [
   "🌅",
   "Tu vois ton père au petit-déjeuner : dis bonjour.",
   "Buenos días."
  ],
  [
   "🚪",
   "Tu pars de chez un ami : dis au revoir.",
   "Adiós."
  ],
  [
   "📚",
   "Tu quittes la bibliothèque et tu reviendras demain.",
   "Hasta mañana."
  ],
  [
   "🎁",
   "Un camarade te donne un cadeau : remercie-le.",
   "Muchas gracias."
  ],
  [
   "🌇",
   "Tu rencontres ta voisine l’après-midi puis tu pars.",
   "Buenas tardes. Hasta luego."
  ]
 ],
 [
  [
   "🧒",
   "Dis un prénom, réel ou inventé.",
   "Me llamo Hugo.",
   "Je m’appelle Hugo."
  ],
  [
   "🙋",
   "Donne un autre prénom.",
   "Soy Eva.",
   "Je suis Eva."
  ],
  [
   "🤝",
   "Tu rencontres un ami.",
   "Mucho gusto.",
   "Enchanté."
  ],
  [
   "👋",
   "Salue et présente-toi.",
   "Hola, me llamo Marcos.",
   "Bonjour, je m’appelle Marcos."
  ],
  [
   "👥",
   "Présente un ami fictif.",
   "Este es mi amigo Pablo.",
   "Voici mon ami Pablo."
  ],
  [
   "🎒",
   "Présente-toi à l’école.",
   "Soy Ana. Mucho gusto.",
   "Je suis Ana. Enchantée."
  ],
  [
   "🧒",
   "Présente-toi sous le prénom Leo.",
   "Me llamo Leo."
  ],
  [
   "👧",
   "Joue le rôle de Nina : dis qui tu es.",
   "Soy Nina."
  ],
  [
   "🤝",
   "Tu rencontres une nouvelle camarade : dis que tu es ravi.",
   "Mucho gusto."
  ],
  [
   "🎒",
   "Joue le rôle d’Elena : salue et donne ton prénom.",
   "Hola, me llamo Elena."
  ],
  [
   "👥",
   "Présente ton amie fictive Sara.",
   "Esta es mi amiga Sara."
  ],
  [
   "🙋",
   "Présente-toi avec deux petites expressions.",
   "Soy Daniel. Mucho gusto."
  ]
 ],
 [
  [
   "🙂",
   "Tu vas bien.",
   "Estoy bien.",
   "Je vais bien."
  ],
  [
   "😢",
   "Tu es triste.",
   "Estoy triste.",
   "Je suis triste."
  ],
  [
   "😄",
   "Tu es heureux ou heureuse.",
   "Estoy contento. / Estoy contenta.",
   "Je suis content(e)."
  ],
  [
   "😴",
   "Tu as besoin de repos.",
   "Estoy cansado. / Estoy cansada.",
   "Je suis fatigué(e)."
  ],
  [
   "😨",
   "Tu expliques ta peur.",
   "Tengo miedo.",
   "J’ai peur."
  ],
  [
   "😌",
   "Tu retrouves ton calme.",
   "Ahora estoy tranquilo. / Ahora estoy tranquila.",
   "Maintenant je suis calme."
  ],
  [
   "🙂",
   "Imagine que tu vas bien : dis-le.",
   "Estoy bien."
  ],
  [
   "😢",
   "Le personnage pleure : dis « je suis triste » pour lui.",
   "Estoy triste."
  ],
  [
   "😃",
   "Le personnage sourit : dis qu’il est content en jouant son rôle.",
   "Estoy contento. / Estoy contenta."
  ],
  [
   "😴",
   "Tu as beaucoup joué et tu es fatigué : explique-le.",
   "Estoy cansado. / Estoy cansada."
  ],
  [
   "😨",
   "Un bruit te surprend : dis que tu as peur.",
   "Tengo miedo."
  ],
  [
   "😌",
   "Tu étais inquiet, mais maintenant tu es calme.",
   "Ahora estoy tranquilo. / Ahora estoy tranquila."
  ]
 ],
 [
  [
   "0️⃣",
   "Il n’y a aucun ballon.",
   "Cero.",
   "Zéro."
  ],
  [
   "🔢",
   "Compte trois objets.",
   "Uno, dos, tres.",
   "Un, deux, trois."
  ],
  [
   "🎂",
   "Dis un âge fictif.",
   "Tengo siete años.",
   "J’ai sept ans."
  ],
  [
   "🔢",
   "Écoute et compte de 11 à 13.",
   "Once, doce, trece.",
   "Onze, douze, treize."
  ],
  [
   "🔢",
   "Écoute et compte de 14 à 16.",
   "Catorce, quince, dieciséis.",
   "Quatorze, quinze, seize."
  ],
  [
   "🔢",
   "Écoute et compte de 17 à 20.",
   "Diecisiete, dieciocho, diecinueve, veinte.",
   "Dix-sept, dix-huit, dix-neuf, vingt."
  ],
  [
   "0️⃣",
   "Un panier vide : dis combien il contient de pommes.",
   "Cero."
  ],
  [
   "🍎🍎🍎",
   "Compte ces trois pommes.",
   "Uno, dos, tres."
  ],
  [
   "🎂",
   "Imagine que tu as huit ans : dis ton âge.",
   "Tengo ocho años."
  ],
  [
   "🔢",
   "Dis les nombres 11, 12 et 13 dans l’ordre.",
   "Once, doce, trece."
  ],
  [
   "🔢",
   "Dis les nombres 14, 15 et 16 dans l’ordre.",
   "Catorce, quince, dieciséis."
  ],
  [
   "🔢",
   "Compte de 17 jusqu’à 20.",
   "Diecisiete, dieciocho, diecinueve, veinte."
  ]
 ],
 [
  [
   "🔴",
   "Nomme cette couleur.",
   "Rojo.",
   "Rouge."
  ],
  [
   "🟦",
   "Nomme cette forme.",
   "Un cuadrado.",
   "Un carré."
  ],
  [
   "🔺",
   "Nomme cette forme.",
   "Un triángulo.",
   "Un triangle."
  ],
  [
   "🔵",
   "Décris ce cercle.",
   "Es un círculo azul.",
   "C’est un cercle bleu."
  ],
  [
   "🟩",
   "Décris ce carré.",
   "Es un cuadrado verde.",
   "C’est un carré vert."
  ],
  [
   "🟨",
   "Décris ce rectangle jaune.",
   "Es un rectángulo amarillo.",
   "C’est un rectangle jaune."
  ],
  [
   "🔵",
   "Dis la couleur bleue.",
   "Azul."
  ],
  [
   "🔴",
   "Nomme la forme ronde.",
   "Un círculo."
  ],
  [
   "🟨",
   "Dis la couleur jaune.",
   "Amarillo."
  ],
  [
   "🟥",
   "Décris le carré rouge.",
   "Es un cuadrado rojo."
  ],
  [
   "🔻",
   "Décris le triangle rouge.",
   "Es un triángulo rojo."
  ],
  [
   "⚪",
   "Décris le cercle blanc.",
   "Es un círculo blanco."
  ]
 ],
 [
  [
   "📚",
   "Nomme un objet de la classe.",
   "El libro.",
   "Le livre."
  ],
  [
   "✏️",
   "Nomme un crayon.",
   "El lápiz.",
   "Le crayon."
  ],
  [
   "👂",
   "Demande à quelqu’un d’écouter.",
   "Escucha.",
   "Écoute."
  ],
  [
   "📓",
   "Donne une consigne à un camarade.",
   "Abre el cuaderno.",
   "Ouvre le cahier."
  ],
  [
   "🎒",
   "Demande ton cartable poliment.",
   "Mi mochila, por favor.",
   "Mon cartable, s’il te plaît."
  ],
  [
   "🚪",
   "Demande la permission d’entrer.",
   "¿Puedo entrar?",
   "Puis-je entrer ?"
  ],
  [
   "📓",
   "Nomme le cahier.",
   "El cuaderno."
  ],
  [
   "🎒",
   "Nomme le cartable.",
   "La mochila."
  ],
  [
   "👀",
   "Dis à ton camarade de regarder.",
   "Mira."
  ],
  [
   "📖",
   "Demande d’ouvrir le livre.",
   "Abre el libro."
  ],
  [
   "✏️",
   "Demande un crayon poliment.",
   "Un lápiz, por favor."
  ],
  [
   "🪑",
   "Demande à un ami de s’asseoir.",
   "Siéntate, por favor."
  ]
 ],
 [
  [
   "👩",
   "Présente une maman fictive.",
   "Mi mamá.",
   "Ma maman."
  ],
  [
   "👨",
   "Présente un papa fictif.",
   "Mi papá.",
   "Mon papa."
  ],
  [
   "👵",
   "Présente une grand-mère.",
   "Mi abuela.",
   "Ma grand-mère."
  ],
  [
   "👴",
   "Présente un grand-père fictif.",
   "Este es mi abuelo.",
   "Voici mon grand-père."
  ],
  [
   "👧",
   "Parle d’une sœur imaginaire.",
   "Tengo una hermana.",
   "J’ai une sœur."
  ],
  [
   "👨‍👩‍👧",
   "Présente une famille fictive.",
   "Esta es mi familia.",
   "Voici ma famille."
  ],
  [
   "👦",
   "Nomme un frère fictif.",
   "Mi hermano."
  ],
  [
   "👵",
   "Nomme une grand-mère.",
   "Mi abuela."
  ],
  [
   "👩",
   "Nomme une tante.",
   "Mi tía."
  ],
  [
   "👧",
   "Présente une sœur fictive qui s’appelle Ana.",
   "Esta es mi hermana Ana."
  ],
  [
   "👦",
   "Imagine que tu as un frère : dis-le.",
   "Tengo un hermano."
  ],
  [
   "👴",
   "Présente ton grand-père fictif Luis.",
   "Este es mi abuelo Luis."
  ]
 ],
 [
  [
   "👃",
   "Montre et nomme le nez.",
   "La nariz.",
   "Le nez."
  ],
  [
   "👀",
   "Montre et nomme les yeux.",
   "Los ojos.",
   "Les yeux."
  ],
  [
   "✋",
   "Montre et nomme la main.",
   "La mano.",
   "La main."
  ],
  [
   "🙆",
   "Dis que tu as deux bras.",
   "Tengo dos brazos.",
   "J’ai deux bras."
  ],
  [
   "🦷",
   "Explique que tu brosses tes dents.",
   "Me cepillo los dientes.",
   "Je me brosse les dents."
  ],
  [
   "🤕",
   "Imagine un mal de tête.",
   "Me duele la cabeza.",
   "J’ai mal à la tête."
  ],
  [
   "👂",
   "Nomme les oreilles.",
   "Las orejas."
  ],
  [
   "👄",
   "Nomme la bouche.",
   "La boca."
  ],
  [
   "🦶",
   "Nomme le pied.",
   "El pie."
  ],
  [
   "👀",
   "Dis que tu as deux yeux.",
   "Tengo dos ojos."
  ],
  [
   "👐",
   "Dis que tu te laves les mains.",
   "Me lavo las manos."
  ],
  [
   "🦵",
   "Imagine que tu as mal à la jambe : dis-le.",
   "Me duele la pierna."
  ]
 ],
 [
  [
   "🐕",
   "Nomme le chien.",
   "El perro.",
   "Le chien."
  ],
  [
   "🐈",
   "Nomme le chat.",
   "El gato.",
   "Le chat."
  ],
  [
   "🐦",
   "Nomme l’oiseau.",
   "El pájaro.",
   "L’oiseau."
  ],
  [
   "🐟",
   "Décris ce que fait le poisson.",
   "El pez nada.",
   "Le poisson nage."
  ],
  [
   "🐘",
   "Décris l’éléphant.",
   "El elefante es grande.",
   "L’éléphant est grand."
  ],
  [
   "🐇",
   "Dis quel animal tu aimes.",
   "Me gusta el conejo.",
   "J’aime le lapin."
  ],
  [
   "🐇",
   "Nomme le lapin.",
   "El conejo."
  ],
  [
   "🐄",
   "Nomme la vache.",
   "La vaca."
  ],
  [
   "🐎",
   "Nomme le cheval.",
   "El caballo."
  ],
  [
   "🐕",
   "Imagine un chien qui court : décris-le.",
   "El perro corre."
  ],
  [
   "🦁",
   "Imagine un lion qui dort : décris-le.",
   "El león duerme."
  ],
  [
   "🐈",
   "Dis que tu aimes le chat.",
   "Me gusta el gato."
  ]
 ],
 [
  [
   "💧",
   "Demande de l’eau.",
   "Agua, por favor.",
   "De l’eau, s’il te plaît."
  ],
  [
   "🍎",
   "Nomme une pomme.",
   "Una manzana.",
   "Une pomme."
  ],
  [
   "🍞",
   "Nomme le pain.",
   "El pan.",
   "Le pain."
  ],
  [
   "🥛",
   "Demande un verre de lait.",
   "Quiero un vaso de leche.",
   "Je veux un verre de lait."
  ],
  [
   "🍐",
   "Dis que tu aimes la poire.",
   "Me gusta la pera.",
   "J’aime la poire."
  ],
  [
   "🍚",
   "Explique ce que tu manges.",
   "Como arroz con queso.",
   "Je mange du riz avec du fromage."
  ],
  [
   "🍌",
   "Nomme une banane.",
   "Un plátano."
  ],
  [
   "🥕",
   "Nomme une carotte.",
   "Una zanahoria."
  ],
  [
   "🥛",
   "Demande du lait poliment.",
   "Leche, por favor."
  ],
  [
   "🍎",
   "Demande une pomme poliment.",
   "Quiero una manzana, por favor."
  ],
  [
   "🍳",
   "Dis que tu manges un œuf.",
   "Como un huevo."
  ],
  [
   "💧",
   "Tu veux de l’eau et pas du lait : dis-le.",
   "Quiero agua, no leche."
  ]
 ],
 [
  [
   "👕",
   "Nomme le tee-shirt.",
   "La camiseta.",
   "Le tee-shirt."
  ],
  [
   "👟",
   "Nomme les chaussures.",
   "Los zapatos.",
   "Les chaussures."
  ],
  [
   "🧥",
   "Nomme le manteau.",
   "El abrigo.",
   "Le manteau."
  ],
  [
   "👗",
   "Décris une robe bleue.",
   "Un vestido azul.",
   "Une robe bleue."
  ],
  [
   "🧢",
   "Décris ta casquette imaginaire.",
   "Llevo una gorra roja.",
   "Je porte une casquette rouge."
  ],
  [
   "🧣",
   "Parle d’une écharpe verte.",
   "Mi bufanda es verde.",
   "Mon écharpe est verte."
  ],
  [
   "🧦",
   "Nomme les chaussettes.",
   "Los calcetines."
  ],
  [
   "👖",
   "Nomme le pantalon.",
   "El pantalón."
  ],
  [
   "🧢",
   "Nomme la casquette.",
   "La gorra."
  ],
  [
   "👕",
   "Dis que tu portes un tee-shirt blanc.",
   "Llevo una camiseta blanca."
  ],
  [
   "👟",
   "Décris des chaussures noires.",
   "Los zapatos son negros."
  ],
  [
   "🧥",
   "Dis que tu mets ton manteau bleu.",
   "Me pongo el abrigo azul."
  ]
 ],
 [
  [
   "🏠",
   "Nomme la maison.",
   "La casa.",
   "La maison."
  ],
  [
   "🚪",
   "Nomme la porte.",
   "La puerta.",
   "La porte."
  ],
  [
   "🛏️",
   "Nomme le lit.",
   "La cama.",
   "Le lit."
  ],
  [
   "🍳",
   "Dis que tu es dans la cuisine.",
   "Estoy en la cocina.",
   "Je suis dans la cuisine."
  ],
  [
   "⚽",
   "Imagine un ballon sous la table.",
   "La pelota está debajo de la mesa.",
   "Le ballon est sous la table."
  ],
  [
   "📕",
   "Imagine un livre sur le canapé.",
   "El libro está encima del sofá.",
   "Le livre est sur le canapé."
  ],
  [
   "🪟",
   "Nomme la fenêtre.",
   "La ventana."
  ],
  [
   "🛋️",
   "Nomme le canapé.",
   "El sofá."
  ],
  [
   "🛁",
   "Nomme la salle de bains.",
   "El baño."
  ],
  [
   "🛏️",
   "Dis que tu es dans la chambre.",
   "Estoy en el dormitorio."
  ],
  [
   "📚",
   "Dis que le livre est sur le lit.",
   "El libro está encima de la cama."
  ],
  [
   "🎒",
   "Dis que le cartable est sous la table.",
   "La mochila está debajo de la mesa."
  ]
 ],
 [
  [
   "📅",
   "Imagine que nous sommes lundi.",
   "Hoy es lunes.",
   "Aujourd’hui, c’est lundi."
  ],
  [
   "📅",
   "Imagine que nous sommes mardi.",
   "Hoy es martes.",
   "Aujourd’hui, c’est mardi."
  ],
  [
   "📅",
   "Imagine que demain est vendredi.",
   "Mañana es viernes.",
   "Demain, c’est vendredi."
  ],
  [
   "📆",
   "Parle d’hier dans un calendrier fictif.",
   "Ayer fue miércoles.",
   "Hier, c’était mercredi."
  ],
  [
   "🏀",
   "Annonce une activité le samedi.",
   "El sábado juego al baloncesto.",
   "Samedi, je joue au basket."
  ],
  [
   "📚",
   "Annonce une lecture le dimanche.",
   "El domingo leo un libro.",
   "Dimanche, je lis un livre."
  ],
  [
   "📅",
   "Imagine que nous sommes jeudi.",
   "Hoy es jueves."
  ],
  [
   "📅",
   "Imagine que demain est mercredi.",
   "Mañana es miércoles."
  ],
  [
   "📅",
   "Nomme le dimanche.",
   "Domingo."
  ],
  [
   "📅",
   "Imagine que c’est vendredi, demain samedi.",
   "Hoy es viernes. Mañana es sábado."
  ],
  [
   "🏀",
   "Dis que tu fais du judo le mardi.",
   "El martes practico judo."
  ],
  [
   "📆",
   "Imagine que dimanche était hier.",
   "Ayer fue domingo."
  ]
 ],
 [
  [
   "☀️",
   "Dis qu’il fait chaud.",
   "Hace calor.",
   "Il fait chaud."
  ],
  [
   "❄️",
   "Dis qu’il fait froid.",
   "Hace frío.",
   "Il fait froid."
  ],
  [
   "🌧️",
   "Dis qu’il pleut.",
   "Llueve.",
   "Il pleut."
  ],
  [
   "🌬️",
   "Décris le vent aujourd’hui.",
   "Hoy hace viento.",
   "Aujourd’hui, il y a du vent."
  ],
  [
   "🌨️",
   "Décris un paysage hivernal sous la neige.",
   "Está nevando.",
   "Il neige."
  ],
  [
   "🌸",
   "Parle d’une saison fictive.",
   "Es primavera y hay flores.",
   "C’est le printemps et il y a des fleurs."
  ],
  [
   "☀️",
   "Dis qu’il y a du soleil.",
   "Hay sol."
  ],
  [
   "🌨️",
   "Dis qu’il neige.",
   "Nieva."
  ],
  [
   "🍂",
   "Nomme l’automne.",
   "El otoño."
  ],
  [
   "🌧️",
   "Imagine une journée froide et pluvieuse : décris-la.",
   "Hace frío y llueve."
  ],
  [
   "🌞",
   "Imagine une journée d’été chaude.",
   "Es verano y hace calor."
  ],
  [
   "🌬️",
   "Dis qu’il y a du vent mais pas de pluie.",
   "Hace viento, pero no llueve."
  ]
 ],
 [
  [
   "🌅",
   "Dis que tu te lèves.",
   "Me levanto.",
   "Je me lève."
  ],
  [
   "🥣",
   "Dis que tu prends le petit-déjeuner.",
   "Desayuno.",
   "Je prends le petit-déjeuner."
  ],
  [
   "🎒",
   "Dis que tu vas à l’école.",
   "Voy al colegio.",
   "Je vais à l’école."
  ],
  [
   "🪥",
   "Raconte deux actions du matin.",
   "Me lavo y me visto.",
   "Je me lave et je m’habille."
  ],
  [
   "📚",
   "Raconte ton après-midi imaginaire.",
   "Por la tarde leo un cuento.",
   "L’après-midi, je lis un conte."
  ],
  [
   "🌙",
   "Raconte deux actions du soir.",
   "Ceno y me acuesto.",
   "Je dîne et je me couche."
  ],
  [
   "🧼",
   "Dis que tu te laves.",
   "Me lavo."
  ],
  [
   "👕",
   "Dis que tu t’habilles.",
   "Me visto."
  ],
  [
   "🛏️",
   "Dis que tu te couches.",
   "Me acuesto."
  ],
  [
   "🎒",
   "Raconte deux actions avant l’école.",
   "Primero me levanto y después desayuno."
  ],
  [
   "🎲",
   "Dis que tu joues après l’école.",
   "Juego después del colegio."
  ],
  [
   "🌙",
   "Dis que tu lis puis tu te couches.",
   "Leo y después me acuesto."
  ]
 ],
 [
  [
   "🕖",
   "Dis l’heure indiquée.",
   "Son las siete.",
   "Il est sept heures."
  ],
  [
   "🕗",
   "Dis l’heure indiquée.",
   "Son las ocho.",
   "Il est huit heures."
  ],
  [
   "🌙",
   "Nomme le moment de la journée.",
   "La noche.",
   "La nuit."
  ],
  [
   "🌅",
   "Dis ce que tu fais à huit heures.",
   "A las ocho desayuno.",
   "À huit heures, je prends le petit-déjeuner."
  ],
  [
   "🌇",
   "Dis que tu joues l’après-midi.",
   "Por la tarde juego.",
   "L’après-midi, je joue."
  ],
  [
   "🕘",
   "Annonce une lecture à neuf heures.",
   "A las nueve leo un libro.",
   "À neuf heures, je lis un livre."
  ],
  [
   "🕘",
   "Dis qu’il est neuf heures.",
   "Son las nueve."
  ],
  [
   "🕛",
   "Dis qu’il est midi ou douze heures.",
   "Son las doce."
  ],
  [
   "🌞",
   "Nomme le matin.",
   "La mañana."
  ],
  [
   "🕖",
   "Dis que tu te lèves à sept heures.",
   "A las siete me levanto."
  ],
  [
   "🌙",
   "Dis que tu lis le soir.",
   "Por la noche leo."
  ],
  [
   "🕗",
   "Annonce que tu vas à l’école à huit heures.",
   "A las ocho voy al colegio."
  ]
 ],
 [
  [
   "⚽",
   "Nomme le football.",
   "El fútbol.",
   "Le football."
  ],
  [
   "🏀",
   "Nomme le basket.",
   "El baloncesto.",
   "Le basket."
  ],
  [
   "🥋",
   "Dis quel sport tu aimes.",
   "Me gusta el judo.",
   "J’aime le judo."
  ],
  [
   "🏊",
   "Parle de la natation.",
   "Me gusta nadar.",
   "J’aime nager."
  ],
  [
   "🎨",
   "Dis ce que tu fais après l’école.",
   "Dibujo después del colegio.",
   "Je dessine après l’école."
  ],
  [
   "🏃",
   "Décris deux activités.",
   "Me gusta correr y saltar.",
   "J’aime courir et sauter."
  ],
  [
   "🥋",
   "Nomme le judo.",
   "El judo."
  ],
  [
   "🏀",
   "Dis que tu joues au basket.",
   "Juego al baloncesto."
  ],
  [
   "📚",
   "Dis que tu aimes lire.",
   "Me gusta leer."
  ],
  [
   "⚽",
   "Dis que tu joues au football le samedi.",
   "Juego al fútbol el sábado."
  ],
  [
   "🎵",
   "Dis que tu aimes danser et chanter.",
   "Me gusta bailar y cantar."
  ],
  [
   "🏊",
   "Dis que tu nages avec un ami.",
   "Nado con un amigo."
  ]
 ],
 [
  [
   "🍞",
   "Dis que tu aimes le pain.",
   "Me gusta el pan.",
   "J’aime le pain."
  ],
  [
   "🍋",
   "Dis que tu n’aimes pas le citron.",
   "No me gusta el limón.",
   "Je n’aime pas le citron."
  ],
  [
   "🔵",
   "Dis la couleur que tu préfères.",
   "Prefiero el azul.",
   "Je préfère le bleu."
  ],
  [
   "🍐",
   "Compare deux fruits.",
   "Me gusta la manzana, pero prefiero la pera.",
   "J’aime la pomme, mais je préfère la poire."
  ],
  [
   "📚",
   "Dis ce que tu adores faire.",
   "Me encanta leer cuentos.",
   "J’adore lire des histoires."
  ],
  [
   "🥛",
   "Refuse poliment une boisson et choisis-en une autre.",
   "No quiero leche, gracias. Quiero agua.",
   "Je ne veux pas de lait, merci. Je veux de l’eau."
  ],
  [
   "🍎",
   "Dis que tu aimes la pomme.",
   "Me gusta la manzana."
  ],
  [
   "🟢",
   "Dis que tu préfères le vert.",
   "Prefiero el verde."
  ],
  [
   "🥛",
   "Dis que tu ne veux pas de lait.",
   "No quiero leche."
  ],
  [
   "🐕",
   "Dis que tu aimes le chien mais que tu préfères le chat.",
   "Me gusta el perro, pero prefiero el gato."
  ],
  [
   "🎨",
   "Dis que tu adores dessiner.",
   "Me encanta dibujar."
  ],
  [
   "🍞",
   "Dis que tu aimes le pain avec du fromage.",
   "Me gusta el pan con queso."
  ]
 ],
 [
  [
   "🚗",
   "Nomme la voiture.",
   "El coche.",
   "La voiture."
  ],
  [
   "🚌",
   "Nomme le bus.",
   "El autobús.",
   "Le bus."
  ],
  [
   "🚆",
   "Dis que tu vas en train.",
   "Voy en tren.",
   "Je vais en train."
  ],
  [
   "🚲",
   "Dis que tu vas à l’école à vélo.",
   "Voy al colegio en bicicleta.",
   "Je vais à l’école à vélo."
  ],
  [
   "🚶",
   "Dis que tu te déplaces à pied.",
   "Voy a pie.",
   "Je vais à pied."
  ],
  [
   "✈️",
   "Annonce un voyage fictif en avion.",
   "Viajo en avión con mi familia.",
   "Je voyage en avion avec ma famille."
  ],
  [
   "✈️",
   "Nomme l’avion.",
   "El avión."
  ],
  [
   "🚢",
   "Nomme le bateau.",
   "El barco."
  ],
  [
   "🚲",
   "Dis que tu vas à vélo.",
   "Voy en bicicleta."
  ],
  [
   "🚌",
   "Dis que tu vas à l’école en bus.",
   "Voy al colegio en autobús."
  ],
  [
   "🚆",
   "Dis que tu prends le train demain.",
   "Mañana voy en tren."
  ],
  [
   "🚶",
   "Dis que tu vas au parc à pied.",
   "Voy al parque a pie."
  ]
 ],
 [
  [
   "🌳",
   "Nomme le parc.",
   "El parque.",
   "Le parc."
  ],
  [
   "📚",
   "Nomme la bibliothèque.",
   "La biblioteca.",
   "La bibliothèque."
  ],
  [
   "🥖",
   "Nomme la boulangerie.",
   "La panadería.",
   "La boulangerie."
  ],
  [
   "🏫",
   "Dis que tu vas à l’école.",
   "Voy al colegio.",
   "Je vais à l’école."
  ],
  [
   "🎬",
   "Propose un déplacement au cinéma.",
   "Vamos al cine.",
   "Allons au cinéma."
  ],
  [
   "🏛️",
   "Décris un musée fictif près d’un parc.",
   "El museo está cerca del parque.",
   "Le musée est près du parc."
  ],
  [
   "🏥",
   "Nomme l’hôpital.",
   "El hospital."
  ],
  [
   "🛍️",
   "Nomme le magasin.",
   "La tienda."
  ],
  [
   "🏛️",
   "Nomme le musée.",
   "El museo."
  ],
  [
   "📚",
   "Dis que tu vas à la bibliothèque.",
   "Voy a la biblioteca."
  ],
  [
   "🥖",
   "Dis que tu achètes du pain à la boulangerie.",
   "Compro pan en la panadería."
  ],
  [
   "🌳",
   "Dis que le parc est près de l’école.",
   "El parque está cerca del colegio."
  ]
 ],
 [
  [
   "➡️",
   "Indique la droite.",
   "A la derecha.",
   "À droite."
  ],
  [
   "⬅️",
   "Indique la gauche.",
   "A la izquierda.",
   "À gauche."
  ],
  [
   "⬆️",
   "Indique tout droit.",
   "Recto.",
   "Tout droit."
  ],
  [
   "🚶",
   "Donne deux indications.",
   "Sigue recto y gira a la derecha.",
   "Va tout droit et tourne à droite."
  ],
  [
   "📍",
   "Explique qu’un lieu est proche.",
   "La tienda está cerca.",
   "Le magasin est proche."
  ],
  [
   "🗺️",
   "Décris une position imaginaire.",
   "El parque está detrás del colegio.",
   "Le parc est derrière l’école."
  ],
  [
   "➡️",
   "Demande à un ami de tourner à droite.",
   "Gira a la derecha."
  ],
  [
   "⬅️",
   "Demande à un ami de tourner à gauche.",
   "Gira a la izquierda."
  ],
  [
   "📍",
   "Dis que tu es ici.",
   "Estoy aquí."
  ],
  [
   "⬆️⬅️",
   "Indique tout droit puis à gauche.",
   "Sigue recto y gira a la izquierda."
  ],
  [
   "📚",
   "Dis que la bibliothèque est loin.",
   "La biblioteca está lejos."
  ],
  [
   "🏫",
   "Dis qu’une école est devant le parc.",
   "El colegio está delante del parque."
  ]
 ],
 [
  [
   "💶",
   "Demande le prix.",
   "¿Cuánto cuesta?",
   "Combien ça coûte ?"
  ],
  [
   "🪙",
   "Annonce un euro.",
   "Un euro.",
   "Un euro."
  ],
  [
   "🍐🍐",
   "Demande deux poires.",
   "Dos peras, por favor.",
   "Deux poires, s’il te plaît."
  ],
  [
   "🍎",
   "Demande un kilo de pommes.",
   "Un kilo de manzanas, por favor.",
   "Un kilo de pommes, s’il te plaît."
  ],
  [
   "🍚",
   "Demande un demi-kilo de riz.",
   "Quiero medio kilo de arroz.",
   "Je veux un demi-kilo de riz."
  ],
  [
   "🛍️",
   "Explique ton achat imaginaire.",
   "Compro pan y queso.",
   "J’achète du pain et du fromage."
  ],
  [
   "💶",
   "Annonce deux euros.",
   "Dos euros."
  ],
  [
   "🍎",
   "Demande une pomme poliment.",
   "Una manzana, por favor."
  ],
  [
   "🛍️",
   "Demande un sac poliment.",
   "Una bolsa, por favor."
  ],
  [
   "🍐",
   "Demande un kilo de poires.",
   "Un kilo de peras, por favor."
  ],
  [
   "🥖",
   "Annonce que le pain coûte deux euros.",
   "El pan cuesta dos euros."
  ],
  [
   "🧀",
   "Dis que le fromage est cher.",
   "El queso es caro."
  ]
 ],
 [
  [
   "📋",
   "Demande la carte.",
   "La carta, por favor.",
   "La carte, s’il te plaît."
  ],
  [
   "🥣",
   "Demande de la soupe.",
   "Sopa, por favor.",
   "De la soupe, s’il te plaît."
  ],
  [
   "🧃",
   "Demande un jus.",
   "Un zumo, por favor.",
   "Un jus, s’il te plaît."
  ],
  [
   "🍗",
   "Commande un plat de poulet.",
   "Quiero un plato de pollo.",
   "Je veux un plat de poulet."
  ],
  [
   "🥗",
   "Choisis une salade et de l’eau.",
   "Quiero ensalada y agua.",
   "Je veux de la salade et de l’eau."
  ],
  [
   "🧾",
   "Demande l’addition et remercie.",
   "La cuenta, por favor. Muchas gracias.",
   "L’addition, s’il vous plaît. Merci beaucoup."
  ],
  [
   "🥗",
   "Nomme la salade.",
   "La ensalada."
  ],
  [
   "🍗",
   "Nomme le poulet.",
   "El pollo."
  ],
  [
   "🧾",
   "Demande l’addition poliment.",
   "La cuenta, por favor."
  ],
  [
   "🥣",
   "Commande de la soupe et un verre d’eau.",
   "Quiero sopa y un vaso de agua."
  ],
  [
   "🍰",
   "Demande un dessert poliment.",
   "Un postre, por favor."
  ],
  [
   "🧃",
   "Dis que tu veux du jus et pas de lait.",
   "Quiero zumo, no leche."
  ]
 ],
 [
  [
   "🤝",
   "Demande de l’aide.",
   "¿Me ayudas?",
   "Tu m’aides ?"
  ],
  [
   "👋",
   "Invite quelqu’un à venir.",
   "Ven.",
   "Viens."
  ],
  [
   "⏳",
   "Demande à quelqu’un d’attendre.",
   "Espera, por favor.",
   "Attends, s’il te plaît."
  ],
  [
   "🎲",
   "Invite un ami à jouer.",
   "¿Quieres jugar conmigo?",
   "Veux-tu jouer avec moi ?"
  ],
  [
   "🙂",
   "Accepte une invitation.",
   "Claro, vamos juntos.",
   "Bien sûr, allons-y ensemble."
  ],
  [
   "😌",
   "Refuse poliment.",
   "Lo siento, no puedo.",
   "Désolé, je ne peux pas."
  ],
  [
   "👋",
   "Demande à un ami de venir ici.",
   "Ven aquí."
  ],
  [
   "🎲",
   "Invite un ami à jouer.",
   "¿Quieres jugar?"
  ],
  [
   "🤝",
   "Demande de l’aide poliment.",
   "¿Me ayudas, por favor?"
  ],
  [
   "📚",
   "Demande de l’aide avec un livre.",
   "¿Me ayudas con el libro?"
  ],
  [
   "🏀",
   "Accepte de jouer au basket.",
   "Claro, vamos a jugar."
  ],
  [
   "📅",
   "Refuse une invitation parce que tu ne peux pas venir.",
   "Lo siento, no puedo venir."
  ]
 ],
 [
  [
   "🇫🇷",
   "Nomme la France.",
   "Francia.",
   "La France."
  ],
  [
   "🇪🇸",
   "Nomme l’Espagne.",
   "España.",
   "L’Espagne."
  ],
  [
   "🇲🇽",
   "Nomme le Mexique.",
   "México.",
   "Le Mexique."
  ],
  [
   "🌍",
   "Dis où tu habites, réellement ou dans un rôle.",
   "Vivo en Francia.",
   "J’habite en France."
  ],
  [
   "🧳",
   "Annonce un voyage fictif.",
   "Viajo a Colombia.",
   "Je voyage en Colombie."
  ],
  [
   "👋",
   "Présente un personnage qui vient d’Argentine.",
   "Soy de Argentina.",
   "Je viens d’Argentine."
  ],
  [
   "🇨🇴",
   "Nomme la Colombie.",
   "Colombia."
  ],
  [
   "🇦🇷",
   "Nomme l’Argentine.",
   "Argentina."
  ],
  [
   "🗺️",
   "Nomme une carte.",
   "El mapa."
  ],
  [
   "🇪🇸",
   "Joue un personnage qui vient d’Espagne.",
   "Soy de España."
  ],
  [
   "🇲🇽",
   "Imagine que tu habites au Mexique.",
   "Vivo en México."
  ],
  [
   "🧳",
   "Annonce un voyage fictif en Argentine avec ta famille.",
   "Viajo a Argentina con mi familia."
  ]
 ],
 [
  [
   "🌊",
   "Nomme la mer.",
   "El mar.",
   "La mer."
  ],
  [
   "⛰️",
   "Nomme la montagne.",
   "La montaña.",
   "La montagne."
  ],
  [
   "🌳",
   "Nomme l’arbre.",
   "El árbol.",
   "L’arbre."
  ],
  [
   "🏞️",
   "Décris un paysage avec une rivière.",
   "Hay un río y un bosque.",
   "Il y a une rivière et une forêt."
  ],
  [
   "🌼",
   "Décris deux fleurs jaunes.",
   "Veo dos flores amarillas.",
   "Je vois deux fleurs jaunes."
  ],
  [
   "♻️",
   "Explique une action de protection.",
   "Recojo la basura para cuidar el parque.",
   "Je ramasse les déchets pour protéger le parc."
  ],
  [
   "🏖️",
   "Nomme la plage.",
   "La playa."
  ],
  [
   "🌲",
   "Nomme la forêt.",
   "El bosque."
  ],
  [
   "🌷",
   "Nomme la fleur.",
   "La flor."
  ],
  [
   "⛰️",
   "Décris un paysage avec deux montagnes.",
   "Hay dos montañas."
  ],
  [
   "🌊",
   "Dis qu’il ne faut pas jeter de déchets dans la mer.",
   "No tires basura al mar."
  ],
  [
   "💧",
   "Dis que tu veux protéger l’eau.",
   "Quiero cuidar el agua."
  ]
 ],
 [
  [
   "🎂",
   "Souhaite un joyeux anniversaire.",
   "¡Feliz cumpleaños!",
   "Joyeux anniversaire !"
  ],
  [
   "🎁",
   "Nomme un cadeau.",
   "El regalo.",
   "Le cadeau."
  ],
  [
   "🎈",
   "Nomme une fête.",
   "La fiesta.",
   "La fête."
  ],
  [
   "🎂",
   "Décris le gâteau d’une fête fictive.",
   "Hay una tarta con velas.",
   "Il y a un gâteau avec des bougies."
  ],
  [
   "🎵",
   "Décris une fête en musique.",
   "Hay música y baile.",
   "Il y a de la musique et de la danse."
  ],
  [
   "📨",
   "Invite un camarade à une fête fictive.",
   "¿Vienes a mi fiesta?",
   "Viens-tu à ma fête ?"
  ],
  [
   "🕯️",
   "Nomme les bougies.",
   "Las velas."
  ],
  [
   "🎂",
   "Nomme le gâteau.",
   "La tarta."
  ],
  [
   "🎵",
   "Nomme la musique.",
   "La música."
  ],
  [
   "🎂",
   "Souhaite un joyeux anniversaire à Leo.",
   "¡Feliz cumpleaños, Leo!"
  ],
  [
   "🎁",
   "Présente un cadeau que tu offres.",
   "Tengo un regalo para ti."
  ],
  [
   "💃",
   "Dis qu’à la fête vous allez danser.",
   "En la fiesta vamos a bailar."
  ]
 ],
 [
  [
   "📖",
   "Nomme une histoire.",
   "El cuento.",
   "Le conte."
  ],
  [
   "🔑",
   "Nomme une clé.",
   "La llave.",
   "La clé."
  ],
  [
   "🗺️",
   "Nomme un trésor.",
   "El tesoro.",
   "Le trésor."
  ],
  [
   "🏕️",
   "Commence une aventure fictive.",
   "Primero, Ana llega al bosque.",
   "D’abord, Ana arrive dans la forêt."
  ],
  [
   "🔑",
   "Continue le récit.",
   "Después, encuentra una llave.",
   "Ensuite, elle trouve une clé."
  ],
  [
   "🏡",
   "Termine le récit.",
   "Al final, vuelve a casa.",
   "À la fin, elle rentre chez elle."
  ],
  [
   "📚",
   "Dis que tu lis un conte.",
   "Leo un cuento."
  ],
  [
   "🗺️",
   "Nomme une carte au trésor.",
   "Un mapa del tesoro."
  ],
  [
   "🤫",
   "Nomme un secret.",
   "El secreto."
  ],
  [
   "👦🔑",
   "Invente deux étapes : Leo arrive puis trouve une clé.",
   "Primero llega Leo. Después encuentra una llave."
  ],
  [
   "🌳🏠",
   "Raconte : Ana va dans la forêt puis rentre.",
   "Primero Ana va al bosque. Después vuelve a casa."
  ],
  [
   "📚🤝",
   "Termine un récit : les amis partagent un livre.",
   "Al final, los amigos comparten un libro."
  ]
 ],
 [
  [
   "👩‍⚕️",
   "Nomme une médecin.",
   "La médica.",
   "La médecin."
  ],
  [
   "👩‍🏫",
   "Nomme une maîtresse.",
   "La maestra.",
   "La maîtresse."
  ],
  [
   "🥖",
   "Nomme un boulanger.",
   "El panadero.",
   "Le boulanger."
  ],
  [
   "🧑‍🍳",
   "Décris le travail d’un cuisinier.",
   "El cocinero prepara la comida.",
   "Le cuisinier prépare le repas."
  ],
  [
   "🐾",
   "Décris le travail d’une vétérinaire.",
   "La veterinaria cuida a los animales.",
   "La vétérinaire soigne les animaux."
  ],
  [
   "🚒",
   "Parle d’un métier fictif.",
   "Quiero ser bombera.",
   "Je veux être pompière."
  ],
  [
   "✈️",
   "Nomme un pilote.",
   "El piloto."
  ],
  [
   "🔬",
   "Nomme une scientifique.",
   "La científica."
  ],
  [
   "🎨",
   "Nomme une artiste.",
   "La artista."
  ],
  [
   "🥖",
   "Dis que le boulanger prépare du pain.",
   "El panadero prepara pan."
  ],
  [
   "🌿",
   "Dis que le jardinier s’occupe des fleurs.",
   "El jardinero cuida las flores."
  ],
  [
   "🎨",
   "Imagine que tu veux être artiste : dis-le.",
   "Quiero ser artista."
  ]
 ],
 [
  [
   "👋",
   "Salue et donne un prénom inventé.",
   "Hola, me llamo Sara.",
   "Bonjour, je m’appelle Sara."
  ],
  [
   "🎂",
   "Donne un âge fictif.",
   "Tengo nueve años.",
   "J’ai neuf ans."
  ],
  [
   "🏀",
   "Dis un loisir que tu aimes.",
   "Me gusta el baloncesto.",
   "J’aime le basket."
  ],
  [
   "🧒",
   "Présente un personnage fictif.",
   "Soy Hugo. Vivo en Francia.",
   "Je suis Hugo. J’habite en France."
  ],
  [
   "📚",
   "Parle de deux activités.",
   "Me gusta leer y dibujar.",
   "J’aime lire et dessiner."
  ],
  [
   "🤝",
   "Termine ta présentation.",
   "Muchas gracias. ¡Hasta pronto!",
   "Merci beaucoup. À bientôt !"
  ],
  [
   "👋",
   "Joue le rôle d’Ana, salue et donne son prénom.",
   "Hola, me llamo Ana."
  ],
  [
   "🎂",
   "Imagine que tu as sept ans : dis-le.",
   "Tengo siete años."
  ],
  [
   "🐈",
   "Dis que ton animal préféré est le chat.",
   "Mi animal favorito es el gato."
  ],
  [
   "🙋",
   "Présente ton personnage : prénom et âge fictifs.",
   "Me llamo Lucas. Tengo ocho años."
  ],
  [
   "🌍",
   "Présente un personnage vivant en France et aimant le judo.",
   "Vivo en Francia. Me gusta el judo."
  ],
  [
   "🎙️",
   "Présente ton personnage en deux phrases et prends congé.",
   "Soy Eva. Me gusta leer. ¡Hasta luego!"
  ]
 ]
];
const themes=window.MRESP062C_DATA.map((t,i)=>{
 const r=authored[i],build=(tr,offset)=>({
 id:t.id+'-E-'+tr,theme:t.id,period:t.period,track:tr,label:t.label,icon:t.words[0].icon,
 practice:r.slice(offset,offset+3).map(([icon,prompt,model,translation],j)=>({id:t.id+'-E-'+tr+'-P'+(j+1),icon,prompt,models:model.split(' / '),translation})),
 observations:r.slice(6+offset,9+offset).map(([icon,prompt,example],j)=>({id:t.id+'-E-'+tr+'-O'+(j+1),icon,prompt,examples:example.split(' / ')}))
 });
 return {id:t.id,period:t.period,label:t.label,icon:t.words[0].icon,S:build('S',0),A:build('A',3)};
});
window.MRESP062E_DATA={themes,levels:themes.flatMap(t=>[t.S,t.A])};
})();
