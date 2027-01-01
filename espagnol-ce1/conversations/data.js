/* MR-ESP-062F – authored branching dialogues; choices are intentions, not scored answers. */
(function(){'use strict';
const authored=[
 {
  "id": "ESP-F-01",
  "period": 1,
  "label": "Saluer et prendre congé",
  "icon": "👋",
  "themes": [
   "ESP-T01"
  ],
  "g": [
   [
    "🌅",
    "Tu arrives à l’école.",
    "¡Hola!~Bonjour !",
    "Buenos días.~Bonjour (le matin).",
    "¡Bienvenido!~Bienvenue !",
    "¡Hola!~Salut !",
    "Me alegro de verte.~Je suis content de te voir.",
    "¡Hasta luego!~À plus tard !"
   ],
   [
    "🏫",
    "La classe se termine.",
    "¡Hasta mañana!~À demain !",
    "¡Adiós!~Au revoir !",
    "Que descanses.~Repose-toi bien.",
    "¡Hasta mañana!~À demain !",
    "Nos vemos mañana.~On se voit demain.",
    "¡Gracias!~Merci !"
   ],
   [
    "☀️",
    "Tu rencontres une amie l’après-midi.",
    "Buenas tardes.~Bonjour (l’après-midi).",
    "¡Hola!~Salut !",
    "¡Qué alegría!~Quelle joie !",
    "Buenas tardes.~Bonjour (l’après-midi).",
    "¡Encantado de verte!~Ravi de te voir !",
    "¡Hasta luego!~À plus tard !"
   ],
   [
    "📚",
    "Tu quittes la bibliothèque.",
    "Nos vemos otro día.~On se verra un autre jour.",
    "Hasta pronto.~À bientôt.",
    "Que tengas un buen día.~Passe une bonne journée.",
    "Hasta mañana.~À demain.",
    "Sí, mañana nos vemos.~Oui, à demain.",
    "Gracias, igualmente.~Merci, de même."
   ],
   [
    "👋",
    "Tu es invité chez quelqu’un.",
    "¡Hola! ¡Pasa!~Bonjour ! Entre !",
    "Buenos días, gracias.~Bonjour, merci.",
    "Ponte cómodo.~Installe-toi.",
    "Hola, qué gusto verte.~Bonjour, quel plaisir de te voir.",
    "¡Igualmente!~Moi aussi !",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "🕔",
    "Tu pars après avoir joué.",
    "¿Te vas ya?~Tu pars déjà ?",
    "Sí, hasta mañana.~Oui, à demain.",
    "Hasta mañana, amigo.~À demain, mon ami.",
    "Sí, hasta pronto.~Oui, à bientôt.",
    "Hasta pronto, cuídate.~À bientôt, prends soin de toi.",
    "¡Adiós!~Au revoir !"
   ]
  ],
  "o": [
   [
    "🌅",
    "Tu rencontres un adulte le matin, puis tu pars.",
    "Buenos días.~Bonjour.",
    "Nos vemos mañana.~On se voit demain.",
    "Salue puis prends congé."
   ],
   [
    "🎒",
    "Un camarade te dit bonjour après l’école.",
    "¡Hola!~Salut !",
    "¡Hasta luego!~À plus tard !",
    "Réponds au salut puis à l’au revoir."
   ],
   [
    "🏠",
    "Tu rends visite à un ami, puis tu quittes sa maison.",
    "Buenas tardes.~Bonjour (l’après-midi).",
    "¡Adiós!~Au revoir !",
    "Salue de façon adaptée et quitte poliment."
   ],
   [
    "📚",
    "Un adulte te souhaite une bonne journée en sortant.",
    "Buenos días, ¿qué tal?~Bonjour, comment ça va ?",
    "Que tengas un buen día.~Passe une bonne journée.",
    "Salue, réponds simplement, puis remercie."
   ],
   [
    "👋",
    "Tu rejoins une amie pendant l’après-midi.",
    "¡Qué gusto verte!~Quel plaisir de te voir !",
    "Hasta pronto.~À bientôt.",
    "Réponds à la rencontre et à la séparation."
   ],
   [
    "🌇",
    "Tu quittes un entraînement et reverras ton partenaire demain.",
    "¡Hola de nuevo!~Rebonjour !",
    "Nos vemos mañana.~On se voit demain.",
    "Réponds à la salutation puis annonce le prochain rendez-vous."
   ]
  ]
 },
 {
  "id": "ESP-F-02",
  "period": 1,
  "label": "Se présenter, prénom et âge",
  "icon": "🙋",
  "themes": [
   "ESP-T02",
   "ESP-T04"
  ],
  "g": [
   [
    "🧒",
    "Tu rencontres un enfant fictif.",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "Me llamo Leo.~Je m’appelle Leo.",
    "¡Mucho gusto, Leo!~Enchanté, Leo !",
    "Soy Ana.~Je suis Ana.",
    "¡Mucho gusto, Ana!~Enchanté, Ana !",
    "Mucho gusto.~Enchanté."
   ],
   [
    "🎂",
    "On te demande ton âge fictif.",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "Tengo siete años.~J’ai sept ans.",
    "¡Siete!~Sept !",
    "Tengo ocho años.~J’ai huit ans.",
    "¡Ocho!~Huit !",
    "Sí.~Oui."
   ],
   [
    "👋",
    "Un camarade se présente.",
    "Soy Pablo.~Je suis Pablo.",
    "Soy Eva.~Je suis Eva.",
    "Hola, Eva.~Salut, Eva.",
    "Me llamo Hugo.~Je m’appelle Hugo.",
    "Hola, Hugo.~Salut, Hugo.",
    "¡Hola!~Salut !"
   ],
   [
    "🎒",
    "Tu joues un personnage dans une nouvelle classe.",
    "Hola, ¿cómo te llamas?~Bonjour, comment t’appelles-tu ?",
    "Me llamo Lucía. Tengo ocho años.~Je m’appelle Lucía. J’ai huit ans.",
    "Encantado, Lucía.~Enchanté, Lucía.",
    "Soy Mateo. Tengo siete años.~Je suis Mateo. J’ai sept ans.",
    "Encantado, Mateo.~Enchanté, Mateo.",
    "Mucho gusto.~Enchanté."
   ],
   [
    "🎂",
    "Tu compares deux âges fictifs.",
    "Tengo nueve años. ¿Y tú?~J’ai neuf ans. Et toi ?",
    "Yo tengo nueve años también.~Moi aussi, j’ai neuf ans.",
    "¡Tenemos la misma edad!~Nous avons le même âge !",
    "Tengo ocho años.~J’ai huit ans.",
    "Un año menos.~Un an de moins.",
    "¡Sí!~Oui !"
   ],
   [
    "🤝",
    "Tu demandes le prénom d’un ami.",
    "¿Quién eres?~Qui es-tu ?",
    "Soy Elena. ¿Y tú?~Je suis Elena. Et toi ?",
    "Me llamo Luis.~Je m’appelle Luis.",
    "Me llamo Diego. ¿Cómo te llamas?~Je m’appelle Diego. Comment t’appelles-tu ?",
    "Soy Clara.~Je suis Clara.",
    "Mucho gusto.~Enchanté."
   ]
  ],
  "o": [
   [
    "🧒",
    "Choisis un prénom fictif et un âge de 7 à 9 ans.",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "Donne le prénom et l’âge du personnage."
   ],
   [
    "👧",
    "Joue une enfant fictive qui s’appelle Marta.",
    "¿Quién eres?~Qui es-tu ?",
    "¡Mucho gusto!~Enchanté !",
    "Donne son prénom et réponds à la rencontre."
   ],
   [
    "🎂",
    "Joue un enfant fictif de dix ans.",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "Donne dix ans et un prénom inventé."
   ],
   [
    "🎒",
    "En classe, présente un personnage que tu inventes.",
    "Hola, ¿cómo te llamas?~Bonjour, comment t’appelles-tu ?",
    "¿Tienes ocho años?~As-tu huit ans ?",
    "Donne prénom et âge; réponds oui ou non selon ton choix."
   ],
   [
    "🤝",
    "Tu rencontres un nouveau camarade.",
    "Me llamo Javier.~Je m’appelle Javier.",
    "¿Y tú?~Et toi ?",
    "Salue et présente-toi, puis relance avec une question."
   ],
   [
    "🎂",
    "Joue un personnage de onze ans dans une fête fictive.",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "Dis l’âge et un prénom fictif."
   ]
  ]
 },
 {
  "id": "ESP-F-03",
  "period": 1,
  "label": "Exprimer comment on se sent",
  "icon": "🙂",
  "themes": [
   "ESP-T03"
  ],
  "g": [
   [
    "🙂",
    "Un ami te demande comment tu vas.",
    "¿Cómo estás?~Comment vas-tu ?",
    "Estoy bien.~Je vais bien.",
    "¡Me alegro!~Je suis content !",
    "Estoy triste.~Je suis triste.",
    "Lo siento.~Je suis désolé.",
    "Gracias.~Merci."
   ],
   [
    "😴",
    "On remarque que tu es fatigué.",
    "¿Estás cansado?~Es-tu fatigué ?",
    "Sí.~Oui.",
    "Descansa un poco.~Repose-toi un peu.",
    "No, estoy bien.~Non, je vais bien.",
    "Bien, me alegro.~Bien, je suis content.",
    "Gracias.~Merci."
   ],
   [
    "😃",
    "Un ami veut savoir si tu es prêt à jouer.",
    "¿Estás bien?~Vas-tu bien ?",
    "Sí, muy bien.~Oui, très bien.",
    "¡Vamos!~Allons-y !",
    "No, tengo miedo.~Non, j’ai peur.",
    "Vamos despacio.~Allons doucement.",
    "Vale.~D’accord."
   ],
   [
    "🎲",
    "Après un jeu, exprime ton ressenti.",
    "¿Cómo te sientes?~Comment te sens-tu ?",
    "Estoy contento.~Je suis content.",
    "¡Qué bien!~Super !",
    "Estoy un poco triste.~Je suis un peu triste.",
    "Podemos hablar.~On peut en parler.",
    "Gracias por escuchar.~Merci de m’écouter."
   ],
   [
    "😌",
    "Un ami demande si tu veux une pause.",
    "¿Quieres descansar?~Veux-tu te reposer ?",
    "Sí, estoy cansada.~Oui, je suis fatiguée.",
    "Descansa aquí.~Repose-toi ici.",
    "No, estoy tranquila.~Non, je suis calme.",
    "De acuerdo, seguimos.~D’accord, continuons.",
    "Vale, gracias.~D’accord, merci."
   ],
   [
    "🧒",
    "Tu expliques une émotion d’un personnage.",
    "¿Qué te pasa?~Qu’est-ce qui t’arrive ?",
    "Tengo miedo, ¿me ayudas?~J’ai peur, tu m’aides ?",
    "Claro, estoy contigo.~Bien sûr, je suis avec toi.",
    "Estoy enfadado, necesito una pausa.~Je suis en colère, j’ai besoin d’une pause.",
    "Tómate tu tiempo.~Prends ton temps.",
    "Gracias.~Merci."
   ]
  ],
  "o": [
   [
    "🙂",
    "Choisis une émotion pour un personnage fictif.",
    "¿Cómo estás?~Comment vas-tu ?",
    "¿Estás bien?~Vas-tu bien ?",
    "Exprime son état et réponds de façon cohérente."
   ],
   [
    "😴",
    "Imagine que tu es fatigué après le sport.",
    "¿Qué tal?~Comment ça va ?",
    "¿Quieres descansar?~Veux-tu te reposer ?",
    "Dis ton état et choisis une réponse."
   ],
   [
    "😢",
    "Imagine qu’un personnage est triste.",
    "¿Estás triste?~Es-tu triste ?",
    "Estoy aquí.~Je suis là.",
    "Réponds et remercie."
   ],
   [
    "🎮",
    "Tu as perdu une partie avec un ami.",
    "¿Cómo te sientes?~Comment te sens-tu ?",
    "Podemos jugar otra vez.~On peut rejouer.",
    "Dis ton émotion et accepte ou refuse."
   ],
   [
    "🌧️",
    "Imagine un personnage inquiet par un orage.",
    "¿Tienes miedo?~As-tu peur ?",
    "¿Quieres ayuda?~Veux-tu de l’aide ?",
    "Exprime l’émotion et réponds à la proposition."
   ],
   [
    "🏀",
    "Tu as réussi un panier fictif.",
    "¿Estás contento?~Es-tu content ?",
    "¡Muy bien!~Très bien !",
    "Exprime ta joie et réponds avec courtoisie."
   ]
  ]
 },
 {
  "id": "ESP-F-04",
  "period": 2,
  "label": "Demander la permission et écouter les consignes",
  "icon": "🎒",
  "themes": [
   "ESP-T05",
   "ESP-T06"
  ],
  "g": [
   [
    "🚪",
    "Tu arrives devant la salle de classe.",
    "Hola, ¿qué necesitas?~Bonjour, de quoi as-tu besoin ?",
    "¿Puedo entrar?~Puis-je entrer ?",
    "Sí, pasa.~Oui, entre.",
    "¿Puedo esperar aquí?~Puis-je attendre ici ?",
    "Sí, espera aquí.~Oui, attends ici.",
    "Gracias.~Merci."
   ],
   [
    "✏️",
    "Il te manque du matériel.",
    "¿Qué quieres?~Que veux-tu ?",
    "Un lápiz, por favor.~Un crayon, s’il te plaît.",
    "Aquí tienes un lápiz.~Voici un crayon.",
    "Un libro, por favor.~Un livre, s’il te plaît.",
    "Aquí tienes un libro.~Voici un livre.",
    "Gracias.~Merci."
   ],
   [
    "📓",
    "Tu entends une consigne.",
    "Abre el cuaderno.~Ouvre le cahier.",
    "Vale.~D’accord.",
    "Muy bien.~Très bien.",
    "Sí, profe.~Oui, maître ou maîtresse.",
    "Gracias.~Merci.",
    "De nada.~De rien."
   ],
   [
    "🎨",
    "Tu veux du matériel pour dessiner.",
    "¿Qué necesitas para dibujar?~De quoi as-tu besoin pour dessiner ?",
    "Un lápiz rojo, por favor.~Un crayon rouge, s’il te plaît.",
    "Aquí tienes el rojo.~Voici le rouge.",
    "Un lápiz azul, por favor.~Un crayon bleu, s’il te plaît.",
    "Aquí tienes el azul.~Voici le bleu.",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "📚",
    "Tu veux emprunter un livre.",
    "Mira estos dos libros.~Regarde ces deux livres.",
    "¿Puedo tomar el verde?~Puis-je prendre le vert ?",
    "Sí, es el verde.~Oui, c’est le vert.",
    "¿Puedo tomar el azul?~Puis-je prendre le bleu ?",
    "Claro, es el azul.~Bien sûr, c’est le bleu.",
    "Gracias.~Merci."
   ],
   [
    "👂",
    "Tu n’as pas bien entendu une consigne.",
    "Escucha y repite.~Écoute et répète.",
    "¿Puedes repetir, por favor?~Peux-tu répéter, s’il te plaît ?",
    "Claro. Escucha y repite.~Bien sûr. Écoute et répète.",
    "Más despacio, por favor.~Plus lentement, s’il te plaît.",
    "Sí, despacio: escucha y repite.~Oui, lentement : écoute et répète.",
    "Ahora entiendo.~Maintenant, je comprends."
   ]
  ],
  "o": [
   [
    "🚪",
    "Tu veux entrer dans une salle.",
    "Hola, ¿qué quieres?~Bonjour, que veux-tu ?",
    "Sí, pasa.~Oui, entre.",
    "Demande la permission puis remercie."
   ],
   [
    "✏️",
    "Tu as oublié ton crayon.",
    "¿Qué necesitas?~De quoi as-tu besoin ?",
    "Aquí tienes.~Tiens.",
    "Demande un crayon puis remercie."
   ],
   [
    "📕",
    "Un adulte te donne une consigne en classe.",
    "Abre el libro.~Ouvre le livre.",
    "Muy bien.~Très bien.",
    "Acquiesce et mime ou réalise la consigne."
   ],
   [
    "🔴",
    "Demande un crayon rouge à l’adulte.",
    "¿Qué color quieres?~Quelle couleur veux-tu ?",
    "Aquí tienes.~Tiens.",
    "Demande le rouge, puis remercie."
   ],
   [
    "📓",
    "Tu n’as pas compris ce qu’il faut faire.",
    "Cierra el cuaderno.~Ferme le cahier.",
    "Cierra el cuaderno, por favor.~Ferme le cahier, s’il te plaît.",
    "Demande de répéter, puis confirme ou demande encore."
   ],
   [
    "🪑",
    "Tu veux t’asseoir près d’un ami.",
    "¿Qué necesitas?~De quoi as-tu besoin ?",
    "Sí, claro.~Oui, bien sûr.",
    "Demande la permission de t’asseoir et remercie."
   ]
  ]
 },
 {
  "id": "ESP-F-05",
  "period": 2,
  "label": "Présenter famille et animaux",
  "icon": "🐾",
  "themes": [
   "ESP-T07",
   "ESP-T08",
   "ESP-T09"
  ],
  "g": [
   [
    "👪",
    "Tu présentes une famille fictive.",
    "¿Quién es?~Qui est-ce ?",
    "Mi mamá.~Ma maman.",
    "¡Hola, mamá!~Bonjour, maman !",
    "Mi abuela.~Ma grand-mère.",
    "¡Hola, abuela!~Bonjour, grand-mère !",
    "¡Hola!~Bonjour !"
   ],
   [
    "🐕",
    "Tu parles d’un animal fictif.",
    "¿Tienes un animal?~As-tu un animal ?",
    "Sí, un perro.~Oui, un chien.",
    "¡Un perro!~Un chien !",
    "Sí, un gato.~Oui, un chat.",
    "¡Un gato!~Un chat !",
    "Sí.~Oui."
   ],
   [
    "🐈",
    "Tu choisis un animal à dessiner.",
    "¿Qué animal quieres?~Quel animal veux-tu ?",
    "Un gato.~Un chat.",
    "Dibujamos un gato.~Dessinons un chat.",
    "Un conejo.~Un lapin.",
    "Dibujamos un conejo.~Dessinons un lapin.",
    "Vale.~D’accord."
   ],
   [
    "👥",
    "Tu présentes deux personnes imaginaires.",
    "¿Quién es esta persona?~Qui est cette personne ?",
    "Es mi hermana Ana.~C’est ma sœur Ana.",
    "Encantado, Ana.~Enchanté, Ana.",
    "Es mi abuela Rosa.~C’est ma grand-mère Rosa.",
    "Encantado, Rosa.~Enchanté, Rosa.",
    "Mucho gusto.~Enchanté."
   ],
   [
    "🐦",
    "Tu décris un animal au parc.",
    "¿Qué ves?~Que vois-tu ?",
    "Veo un pájaro que vuela.~Je vois un oiseau qui vole.",
    "¡Mira, un pájaro!~Regarde, un oiseau !",
    "Veo un perro que corre.~Je vois un chien qui court.",
    "Corre muy rápido.~Il court très vite.",
    "¡Sí!~Oui !"
   ],
   [
    "🙋",
    "Tu expliques un besoin simple.",
    "¿Qué te pasa?~Qu’est-ce qui ne va pas ?",
    "Me duele la cabeza.~J’ai mal à la tête.",
    "Vamos a descansar.~Allons nous reposer.",
    "Me duele la mano.~J’ai mal à la main.",
    "Vamos a pedir ayuda.~Allons demander de l’aide.",
    "Gracias.~Merci."
   ]
  ],
  "o": [
   [
    "👴",
    "Joue une présentation de famille fictive.",
    "¿Quién es?~Qui est-ce ?",
    "¡Hola!~Bonjour !",
    "Présente un grand-père ou un autre membre de la famille et salue."
   ],
   [
    "🐇",
    "Imagine que tu as un lapin.",
    "¿Tienes un animal?~As-tu un animal ?",
    "¡Un conejo!~Un lapin !",
    "Dis que tu as un lapin et acquiesce."
   ],
   [
    "🐦",
    "Choisis un animal à dessiner.",
    "¿Qué animal quieres?~Quel animal veux-tu ?",
    "Vale, empezamos.~D’accord, commençons.",
    "Nomme un animal et réponds."
   ],
   [
    "👩",
    "Présente une tante fictive qui s’appelle Eva.",
    "¿Quién es esta persona?~Qui est cette personne ?",
    "Mucho gusto.~Enchanté.",
    "Présente Eva et réponds à la formule."
   ],
   [
    "🐟",
    "Imagine un poisson qui nage.",
    "¿Qué ves?~Que vois-tu ?",
    "¿Es grande?~Est-il grand ?",
    "Nomme le poisson puis décris sa taille."
   ],
   [
    "🦵",
    "Imagine une douleur à la jambe.",
    "¿Qué te pasa?~Que t’arrive-t-il ?",
    "¿Quieres ayuda?~Veux-tu de l’aide ?",
    "Exprime le besoin et réponds poliment."
   ]
  ]
 },
 {
  "id": "ESP-F-06",
  "period": 2,
  "label": "Exprimer un choix au goûter ou à la maison",
  "icon": "🍎",
  "themes": [
   "ESP-T10",
   "ESP-T11",
   "ESP-T12"
  ],
  "g": [
   [
    "🍎",
    "Tu choisis un fruit.",
    "¿Qué fruta quieres?~Quel fruit veux-tu ?",
    "Una manzana.~Une pomme.",
    "Aquí tienes la manzana.~Voici la pomme.",
    "Una pera.~Une poire.",
    "Aquí tienes la pera.~Voici la poire.",
    "Gracias.~Merci."
   ],
   [
    "🥤",
    "Tu choisis une boisson.",
    "¿Agua o leche?~Eau ou lait ?",
    "Agua, por favor.~De l’eau, s’il te plaît.",
    "Aquí tienes agua.~Voici de l’eau.",
    "Leche, por favor.~Du lait, s’il te plaît.",
    "Aquí tienes leche.~Voici du lait.",
    "Gracias.~Merci."
   ],
   [
    "🧥",
    "Tu choisis un vêtement.",
    "¿Qué quieres?~Que veux-tu ?",
    "La camiseta.~Le tee-shirt.",
    "Aquí tienes la camiseta.~Voici le tee-shirt.",
    "El abrigo.~Le manteau.",
    "Aquí tienes el abrigo.~Voici le manteau.",
    "Gracias.~Merci."
   ],
   [
    "🍽️",
    "Tu demandes un goûter.",
    "¿Tienes hambre?~As-tu faim ?",
    "Sí, quiero pan con queso.~Oui, je veux du pain avec du fromage.",
    "Aquí tienes pan y queso.~Voici du pain et du fromage.",
    "Sí, quiero un plátano.~Oui, je veux une banane.",
    "Toma un plátano.~Prends une banane.",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "🧢",
    "Tu choisis une tenue.",
    "¿Qué gorra prefieres?~Quelle casquette préfères-tu ?",
    "Prefiero la gorra azul.~Je préfère la casquette bleue.",
    "La azul está aquí.~La bleue est ici.",
    "Prefiero la gorra roja.~Je préfère la casquette rouge.",
    "La roja está aquí.~La rouge est ici.",
    "Vale, gracias.~D’accord, merci."
   ],
   [
    "🏠",
    "Tu cherches un objet chez toi.",
    "¿Dónde está tu libro?~Où est ton livre ?",
    "Encima de la cama.~Sur le lit.",
    "Voy a buscarlo.~Je vais le chercher.",
    "Debajo del sofá.~Sous le canapé.",
    "Miro debajo del sofá.~Je regarde sous le canapé.",
    "Gracias por ayudarme.~Merci de m’aider."
   ]
  ],
  "o": [
   [
    "🍌",
    "Choisis une banane ou une pomme.",
    "¿Qué fruta quieres?~Quel fruit veux-tu ?",
    "Aquí tienes.~Tiens.",
    "Nomme le fruit et remercie."
   ],
   [
    "🥛",
    "Demande du lait ou de l’eau.",
    "¿Qué quieres beber?~Que veux-tu boire ?",
    "Toma.~Tiens.",
    "Demande la boisson puis remercie."
   ],
   [
    "👟",
    "Tu cherches tes chaussures.",
    "¿Qué necesitas?~De quoi as-tu besoin ?",
    "Aquí están.~Elles sont ici.",
    "Nomme les chaussures puis réponds."
   ],
   [
    "🧀",
    "Tu souhaites du pain et du fromage.",
    "¿Qué quieres comer?~Que veux-tu manger ?",
    "¿Quieres agua también?~Veux-tu aussi de l’eau ?",
    "Demande les deux aliments puis accepte ou refuse."
   ],
   [
    "👕",
    "Choisis un tee-shirt vert ou blanc.",
    "¿Qué camiseta prefieres?~Quel tee-shirt préfères-tu ?",
    "Aquí tienes.~Tiens.",
    "Exprime le choix et remercie."
   ],
   [
    "🎒",
    "Indique que ton cartable est sous la table.",
    "¿Dónde está la mochila?~Où est le cartable ?",
    "Voy a buscarla.~Je vais le chercher.",
    "Donne la position et remercie."
   ]
  ]
 },
 {
  "id": "ESP-F-07",
  "period": 3,
  "label": "Parler des jours, de la météo et des routines",
  "icon": "📅",
  "themes": [
   "ESP-T13",
   "ESP-T14",
   "ESP-T15",
   "ESP-T16"
  ],
  "g": [
   [
    "📅",
    "Tu regardes un calendrier fictif.",
    "¿Qué día es hoy?~Quel jour sommes-nous ?",
    "Hoy es lunes.~Aujourd’hui, c’est lundi.",
    "Mañana es martes.~Demain, c’est mardi.",
    "Hoy es viernes.~Aujourd’hui, c’est vendredi.",
    "Mañana es sábado.~Demain, c’est samedi.",
    "Sí.~Oui."
   ],
   [
    "☀️",
    "Tu imagines la météo du jour.",
    "¿Qué tiempo hace?~Quel temps fait-il ?",
    "Hace calor.~Il fait chaud.",
    "Bebe agua.~Bois de l’eau.",
    "Hace frío.~Il fait froid.",
    "Ponte el abrigo.~Mets ton manteau.",
    "Vale.~D’accord."
   ],
   [
    "🌅",
    "Tu racontes ton matin.",
    "¿Qué haces por la mañana?~Que fais-tu le matin ?",
    "Desayuno.~Je prends mon petit-déjeuner.",
    "¡Buen desayuno!~Bon petit-déjeuner !",
    "Voy al colegio.~Je vais à l’école.",
    "¡Buen día!~Bonne journée !",
    "Gracias.~Merci."
   ],
   [
    "🕗",
    "Tu racontes ton horaire fictif.",
    "¿A qué hora desayunas?~À quelle heure déjeunes-tu le matin ?",
    "A las siete.~À sept heures.",
    "¡Muy temprano!~Très tôt !",
    "A las ocho.~À huit heures.",
    "A las ocho también desayuno yo.~Moi aussi, je déjeune à huit heures.",
    "¡Qué bien!~Super !"
   ],
   [
    "🌦️",
    "Tu choisis une activité selon une météo imaginaire.",
    "¿Llueve hoy?~Pleut-il aujourd’hui ?",
    "Sí, leo en casa.~Oui, je lis chez moi.",
    "Buena idea, en casa.~Bonne idée, à la maison.",
    "No, hace sol.~Non, il y a du soleil.",
    "Podemos jugar en el parque.~Nous pouvons jouer au parc.",
    "Vale.~D’accord."
   ],
   [
    "🌙",
    "Tu décris deux actions du soir.",
    "¿Qué haces por la noche?~Que fais-tu le soir ?",
    "Ceno y leo.~Je dîne et je lis.",
    "¡Qué buen plan!~Quel bon programme !",
    "Ceno y me acuesto.~Je dîne et je me couche.",
    "Que descanses.~Repose-toi bien.",
    "Gracias.~Merci."
   ]
  ],
  "o": [
   [
    "📆",
    "Imagine que nous sommes mercredi.",
    "¿Qué día es hoy?~Quel jour sommes-nous ?",
    "Mañana es jueves.~Demain, c’est jeudi.",
    "Annonce mercredi et acquiesce."
   ],
   [
    "🌧️",
    "Imagine qu’il pleut.",
    "¿Qué tiempo hace?~Quel temps fait-il ?",
    "Lleva un paraguas.~Prends un parapluie.",
    "Dis qu’il pleut et réponds."
   ],
   [
    "🌙",
    "Raconte une action du soir.",
    "¿Qué haces por la noche?~Que fais-tu le soir ?",
    "Buenas noches.~Bonne nuit.",
    "Donne une action puis souhaite bonne nuit."
   ],
   [
    "🕘",
    "Imagine que tu vas à l’école à neuf heures.",
    "¿A qué hora vas al colegio?~À quelle heure vas-tu à l’école ?",
    "Que tengas un buen día.~Passe une bonne journée.",
    "Donne l’heure et réponds."
   ],
   [
    "🌨️",
    "Imagine une journée d’hiver froide.",
    "¿Qué tiempo hace?~Quel temps fait-il ?",
    "¿Quieres un abrigo?~Veux-tu un manteau ?",
    "Décris le temps puis réponds au choix."
   ],
   [
    "📚",
    "Raconte deux activités du samedi fictif.",
    "¿Qué haces el sábado?~Que fais-tu samedi ?",
    "¡Qué bien!~Super !",
    "Dis deux activités et réponds avec une formule courte."
   ]
  ]
 },
 {
  "id": "ESP-F-08",
  "period": 3,
  "label": "Échanger ses goûts et ses loisirs",
  "icon": "🏀",
  "themes": [
   "ESP-T17",
   "ESP-T18"
  ],
  "g": [
   [
    "🏀",
    "Tu parles d’un sport.",
    "¿Qué deporte te gusta?~Quel sport aimes-tu ?",
    "El baloncesto.~Le basket.",
    "¡Me gusta también!~Moi aussi, j’aime !",
    "El judo.~Le judo.",
    "¡Qué interesante!~Que c’est intéressant !",
    "Sí.~Oui."
   ],
   [
    "🎨",
    "Tu choisis une activité.",
    "¿Quieres dibujar o leer?~Veux-tu dessiner ou lire ?",
    "Dibujar.~Dessiner.",
    "Vamos a dibujar.~Dessinons.",
    "Leer.~Lire.",
    "Vamos a leer.~Lisons.",
    "Vale.~D’accord."
   ],
   [
    "🍋",
    "Tu dis si tu aimes le citron.",
    "¿Te gusta el limón?~Aimes-tu le citron ?",
    "Sí, me gusta.~Oui, j’aime.",
    "A mí también.~Moi aussi.",
    "No me gusta.~Je n’aime pas.",
    "No pasa nada.~Ce n’est pas grave.",
    "Vale.~D’accord."
   ],
   [
    "⚽",
    "Tu compares les sports.",
    "Me gusta el fútbol. ¿Y a ti?~J’aime le football. Et toi ?",
    "Me gusta el fútbol también.~J’aime aussi le football.",
    "¡Jugamos juntos!~Jouons ensemble !",
    "Prefiero el baloncesto.~Je préfère le basket.",
    "Podemos jugar al baloncesto otro día.~On pourra jouer au basket un autre jour.",
    "¡Buena idea!~Bonne idée !"
   ],
   [
    "📚",
    "Tu parles de tes loisirs fictifs.",
    "¿Qué haces después del colegio?~Que fais-tu après l’école ?",
    "Me gusta leer cuentos.~J’aime lire des contes.",
    "¿En la biblioteca?~À la bibliothèque ?",
    "Me gusta dibujar animales.~J’aime dessiner des animaux.",
    "¡Puedes dibujar en casa!~Tu peux dessiner chez toi !",
    "Sí.~Oui."
   ],
   [
    "🍎",
    "Tu choisis un goûter différent de celui de ton ami.",
    "Prefiero la manzana. ¿Y tú?~Je préfère la pomme. Et toi ?",
    "Prefiero la pera.~Je préfère la poire.",
    "Tomamos cosas diferentes.~Nous prenons des choses différentes.",
    "También prefiero la manzana.~Moi aussi je préfère la pomme.",
    "¡Tomamos manzanas!~Prenons des pommes !",
    "Vale.~D’accord."
   ]
  ],
  "o": [
   [
    "🥋",
    "Dis quel sport tu aimes.",
    "¿Qué deporte te gusta?~Quel sport aimes-tu ?",
    "¡Muy bien!~Très bien !",
    "Nomme un sport et réponds simplement."
   ],
   [
    "📚",
    "Choisis de lire ou dessiner.",
    "¿Quieres leer o dibujar?~Veux-tu lire ou dessiner ?",
    "Vamos.~Allons-y.",
    "Exprime ta préférence et acquiesce."
   ],
   [
    "🍞",
    "Dis si tu aimes le pain.",
    "¿Te gusta el pan?~Aimes-tu le pain ?",
    "De acuerdo.~D’accord.",
    "Réponds oui ou non, sans te sentir obligé d’aimer."
   ],
   [
    "🏊",
    "Échange avec un ami qui aime nager.",
    "Me gusta nadar. ¿Y a ti?~J’aime nager. Et toi ?",
    "¡Qué bien!~Super !",
    "Exprime ton propre goût et relance."
   ],
   [
    "🎵",
    "Tu aimes chanter ou danser.",
    "¿Qué prefieres hacer?~Que préfères-tu faire ?",
    "¿También te gusta leer?~Aimes-tu aussi lire ?",
    "Exprime ton choix et réponds à la seconde question."
   ],
   [
    "🍌",
    "Tu n’aimes pas un fruit proposé.",
    "¿Te gusta el plátano?~Aimes-tu la banane ?",
    "Puedes elegir otra fruta.~Tu peux choisir un autre fruit.",
    "Exprime un goût différent et propose une alternative."
   ]
  ]
 },
 {
  "id": "ESP-F-09",
  "period": 3,
  "label": "Demander de répéter et relancer",
  "icon": "👂",
  "themes": [
   "ESP-T06",
   "ESP-T17",
   "ESP-T18"
  ],
  "g": [
   [
    "👂",
    "Tu n’as pas entendu ton ami.",
    "Hola, ¿cómo estás?~Bonjour, comment vas-tu ?",
    "¿Puedes repetir?~Peux-tu répéter ?",
    "Hola, ¿cómo estás?~Bonjour, comment vas-tu ?",
    "Más despacio, por favor.~Plus lentement, s’il te plaît.",
    "Hola… ¿cómo estás?~Bonjour… comment vas-tu ?",
    "Estoy bien.~Je vais bien."
   ],
   [
    "🎒",
    "Tu ne comprends pas un mot.",
    "Dame el lápiz.~Donne-moi le crayon.",
    "No entiendo.~Je ne comprends pas.",
    "Un lápiz: esto.~Un crayon : ceci.",
    "¿Qué es un lápiz?~Qu’est-ce qu’un crayon ?",
    "Es para escribir.~C’est pour écrire.",
    "Gracias.~Merci."
   ],
   [
    "🤝",
    "Tu veux poursuivre la conversation.",
    "Me gusta leer.~J’aime lire.",
    "¿También dibujas?~Dessines-tu aussi ?",
    "Sí, también dibujo.~Oui, je dessine aussi.",
    "A mí también.~Moi aussi.",
    "¡Qué bien!~Super !",
    "Sí.~Oui."
   ],
   [
    "🗣️",
    "Tu n’as pas compris une invitation.",
    "¿Vienes a jugar al parque?~Viens-tu jouer au parc ?",
    "No entiendo. ¿Puedes repetir?~Je ne comprends pas. Peux-tu répéter ?",
    "¿Vienes al parque?~Viens-tu au parc ?",
    "Más despacio, por favor.~Plus lentement, s’il te plaît.",
    "¿Vienes… al parque?~Viens-tu… au parc ?",
    "Sí, gracias.~Oui, merci."
   ],
   [
    "📅",
    "Tu demandes une précision.",
    "La fiesta es mañana.~La fête est demain.",
    "¿Mañana, no hoy?~Demain, pas aujourd’hui ?",
    "Sí, mañana.~Oui, demain.",
    "¿A qué hora?~À quelle heure ?",
    "A las cuatro.~À quatre heures.",
    "Gracias.~Merci."
   ],
   [
    "🏀",
    "Tu relances ton partenaire.",
    "Juego al baloncesto.~Je joue au basket.",
    "¿Cuándo juegas?~Quand joues-tu ?",
    "El sábado.~Samedi.",
    "¿Dónde juegas?~Où joues-tu ?",
    "En el colegio.~À l’école.",
    "¡Qué bien!~Super !"
   ]
  ],
  "o": [
   [
    "👂",
    "Tu n’as pas bien entendu une formule.",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "Demande de répéter puis réponds avec un prénom fictif."
   ],
   [
    "🧒",
    "Tu ne comprends pas la question.",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "¿Cuántos años tienes?~Quel âge as-tu ?",
    "Demande de ralentir ou répéter puis donne un âge fictif."
   ],
   [
    "🎒",
    "Tu entends un mot inconnu.",
    "Mira el cuaderno.~Regarde le cahier.",
    "Es esto.~C’est ceci.",
    "Demande ce que signifie le mot, puis remercie."
   ],
   [
    "🗺️",
    "Tu n’as pas entendu la destination.",
    "Voy a la biblioteca.~Je vais à la bibliothèque.",
    "Voy a la biblioteca.~Je vais à la bibliothèque.",
    "Demande de répéter, puis confirme ce que tu as compris."
   ],
   [
    "🏀",
    "Tu souhaites relancer une conversation sur un sport.",
    "Me gusta el judo.~J’aime le judo.",
    "El martes.~Mardi.",
    "Pose une question sur le jour, puis acquiesce."
   ],
   [
    "🍽️",
    "Tu hésites sur ce qui a été commandé.",
    "Quiero sopa.~Je veux de la soupe.",
    "Sí, sopa.~Oui, de la soupe.",
    "Demande une précision puis reformule."
   ]
  ]
 },
 {
  "id": "ESP-F-10",
  "period": 4,
  "label": "Demander son chemin et parler des déplacements",
  "icon": "🗺️",
  "themes": [
   "ESP-T19",
   "ESP-T20",
   "ESP-T21"
  ],
  "g": [
   [
    "🚆",
    "Tu choisis un transport.",
    "¿Cómo vas?~Comment y vas-tu ?",
    "En tren.~En train.",
    "¡Buen viaje en tren!~Bon voyage en train !",
    "En autobús.~En bus.",
    "¡Buen viaje en autobús!~Bon voyage en bus !",
    "Gracias.~Merci."
   ],
   [
    "🗺️",
    "Tu demandes une direction.",
    "¿Dónde quieres ir?~Où veux-tu aller ?",
    "Al parque.~Au parc.",
    "A la derecha.~À droite.",
    "Al colegio.~À l’école.",
    "A la izquierda.~À gauche.",
    "Gracias.~Merci."
   ],
   [
    "🏙️",
    "Tu cherches un endroit fictif.",
    "¿Qué buscas?~Que cherches-tu ?",
    "La biblioteca.~La bibliothèque.",
    "Está cerca.~Elle est proche.",
    "El museo.~Le musée.",
    "Está lejos.~Il est loin.",
    "Vale.~D’accord."
   ],
   [
    "🚌",
    "Tu expliques ton déplacement.",
    "¿Cómo vas al colegio?~Comment vas-tu à l’école ?",
    "Voy a pie.~Je vais à pied.",
    "Llegamos juntos a pie.~Nous arrivons ensemble à pied.",
    "Voy en autobús.~Je vais en bus.",
    "El autobús llega pronto.~Le bus arrive bientôt.",
    "Vale.~D’accord."
   ],
   [
    "🗺️",
    "Tu demandes une précision sur un plan imaginaire.",
    "¿Dónde quieres ir?~Où veux-tu aller ?",
    "A la panadería, por favor.~À la boulangerie, s’il vous plaît.",
    "Sigue recto y gira a la derecha.~Tout droit, puis à droite.",
    "Al hospital, por favor.~À l’hôpital, s’il vous plaît.",
    "Sigue recto y gira a la izquierda.~Tout droit, puis à gauche.",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "🚲",
    "Tu choisis un trajet pour aller au parc.",
    "¿Vamos al parque?~Allons-nous au parc ?",
    "Sí, en bicicleta.~Oui, à vélo.",
    "Traigo mi bicicleta.~J’apporte mon vélo.",
    "Sí, vamos a pie.~Oui, à pied.",
    "Caminamos juntos.~Marchons ensemble.",
    "¡Vamos!~Allons-y !"
   ]
  ],
  "o": [
   [
    "🚆",
    "Tu veux aller à un lieu fictif en train.",
    "¿Cómo vas?~Comment y vas-tu ?",
    "¡Buen viaje!~Bon voyage !",
    "Indique le transport et remercie."
   ],
   [
    "🏛️",
    "Tu demandes où se trouve le musée.",
    "¿Qué buscas?~Que cherches-tu ?",
    "Está cerca.~Il est proche.",
    "Nomme le musée et remercie."
   ],
   [
    "➡️",
    "Sur un plan imaginaire, indique la droite.",
    "¿A dónde voy?~Où vais-je ?",
    "Gracias.~Merci.",
    "Donne la direction et réponds à la formule."
   ],
   [
    "📚",
    "Tu cherches la bibliothèque sur un plan.",
    "¿Dónde quieres ir?~Où veux-tu aller ?",
    "Sigue recto.~Va tout droit.",
    "Demande la bibliothèque puis confirme."
   ],
   [
    "🚲",
    "Imagine que tu vas à l’école à vélo.",
    "¿Cómo vas al colegio?~Comment vas-tu à l’école ?",
    "¿Y mañana?~Et demain ?",
    "Explique le transport; répète ou modifie pour demain."
   ],
   [
    "⬆️⬅️",
    "Indique tout droit puis à gauche sur le plan fictif.",
    "¿Cómo llego al parque?~Comment aller au parc ?",
    "Muchas gracias.~Merci beaucoup.",
    "Donne les deux indications, puis réponds poliment."
   ]
  ]
 },
 {
  "id": "ESP-F-11",
  "period": 4,
  "label": "Acheter et commander poliment",
  "icon": "🛍️",
  "themes": [
   "ESP-T22",
   "ESP-T23"
  ],
  "g": [
   [
    "🍐",
    "Tu fais un achat fictif.",
    "¿Qué quieres?~Que veux-tu ?",
    "Dos peras.~Deux poires.",
    "Aquí tienes dos peras.~Voici deux poires.",
    "Una manzana.~Une pomme.",
    "Aquí tienes una manzana.~Voici une pomme.",
    "Gracias.~Merci."
   ],
   [
    "💶",
    "Tu demandes un prix fictif.",
    "Hola, ¿qué quieres saber?~Bonjour, que veux-tu savoir ?",
    "¿Cuánto cuesta?~Combien ça coûte ?",
    "Un euro.~Un euro.",
    "¿Cuánto cuesta el pan?~Combien coûte le pain ?",
    "Dos euros.~Deux euros.",
    "Gracias.~Merci."
   ],
   [
    "🥣",
    "Tu commandes un plat fictif.",
    "¿Sopa o ensalada?~Soupe ou salade ?",
    "Sopa, por favor.~De la soupe, s’il vous plaît.",
    "Aquí tienes la sopa.~Voici la soupe.",
    "Ensalada, por favor.~De la salade, s’il vous plaît.",
    "Aquí tienes la ensalada.~Voici la salade.",
    "Gracias.~Merci."
   ],
   [
    "🍎",
    "Tu fais des achats au marché imaginaire.",
    "¿Qué fruta quieres comprar?~Quel fruit veux-tu acheter ?",
    "Un kilo de manzanas.~Un kilo de pommes.",
    "Aquí tienes un kilo.~Voici un kilo.",
    "Medio kilo de peras.~Un demi-kilo de poires.",
    "Aquí tienes medio kilo.~Voici un demi-kilo.",
    "Gracias.~Merci."
   ],
   [
    "🥤",
    "Tu commandes au restaurant fictif.",
    "¿Qué quieres beber?~Que veux-tu boire ?",
    "Un vaso de agua, por favor.~Un verre d’eau, s’il vous plaît.",
    "Aquí tienes el agua.~Voici l’eau.",
    "Un zumo, por favor.~Un jus, s’il vous plaît.",
    "Aquí tienes el zumo.~Voici le jus.",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "🧾",
    "Tu termines le repas fictif.",
    "¿Quieres algo más?~Veux-tu autre chose ?",
    "Sí, un postre.~Oui, un dessert.",
    "Aquí tienes la carta de postres.~Voici la carte des desserts.",
    "No, la cuenta, por favor.~Non, l’addition, s’il vous plaît.",
    "Aquí tienes la cuenta.~Voici l’addition.",
    "Gracias.~Merci."
   ]
  ],
  "o": [
   [
    "🍎",
    "Demande une pomme dans un jeu de marché.",
    "¿Qué quieres?~Que veux-tu ?",
    "Aquí tienes.~Tiens.",
    "Demande une pomme puis remercie."
   ],
   [
    "💶",
    "Demande un prix dans un jeu de magasin.",
    "Hola.~Bonjour.",
    "Cuesta dos euros.~Ça coûte deux euros.",
    "Demande le prix et réponds."
   ],
   [
    "🥛",
    "Commande une boisson fictive.",
    "¿Qué quieres beber?~Que veux-tu boire ?",
    "Aquí tienes.~Tiens.",
    "Demande de l’eau ou du lait, puis remercie."
   ],
   [
    "🍐",
    "Au marché fictif, demande deux poires et le prix.",
    "¿Qué quieres comprar?~Que veux-tu acheter ?",
    "Dos euros.~Deux euros.",
    "Demande deux poires puis le prix si nécessaire; remercie."
   ],
   [
    "🍗",
    "Au restaurant fictif, commande du poulet.",
    "¿Qué quieres comer?~Que veux-tu manger ?",
    "¿Quieres agua también?~Veux-tu aussi de l’eau ?",
    "Commande poliment et réponds à la boisson."
   ],
   [
    "🧾",
    "Tu as terminé le repas fictif.",
    "¿Quieres algo más?~Veux-tu autre chose ?",
    "Aquí tienes.~Tiens.",
    "Refuse un autre plat, demande l’addition et remercie."
   ]
  ]
 },
 {
  "id": "ESP-F-12",
  "period": 4,
  "label": "Inviter, accepter, refuser et aider",
  "icon": "🤝",
  "themes": [
   "ESP-T24"
  ],
  "g": [
   [
    "🎲",
    "Un ami t’invite à jouer.",
    "¿Quieres jugar?~Veux-tu jouer ?",
    "Sí, claro.~Oui, bien sûr.",
    "¡Vamos!~Allons-y !",
    "No, gracias.~Non, merci.",
    "De acuerdo.~D’accord.",
    "Vale.~D’accord."
   ],
   [
    "🤝",
    "Tu demandes de l’aide.",
    "¿Qué necesitas?~De quoi as-tu besoin ?",
    "¿Me ayudas?~Tu m’aides ?",
    "Claro.~Bien sûr.",
    "Ayuda, por favor.~De l’aide, s’il te plaît.",
    "Estoy aquí.~Je suis là.",
    "Gracias.~Merci."
   ],
   [
    "🕓",
    "Un ami te propose de partir.",
    "¿Vamos?~On y va ?",
    "Sí.~Oui.",
    "¡Vamos juntos!~Allons-y ensemble !",
    "Espera, por favor.~Attends, s’il te plaît.",
    "Vale, espero.~D’accord, j’attends.",
    "Gracias.~Merci."
   ],
   [
    "📚",
    "Un ami a besoin d’aide pour lire.",
    "¿Me ayudas con el libro?~Tu m’aides avec le livre ?",
    "Claro, leemos juntos.~Bien sûr, lisons ensemble.",
    "Muchas gracias.~Merci beaucoup.",
    "Lo siento, ahora no puedo.~Désolé, maintenant je ne peux pas.",
    "Está bien, otro día.~D’accord, un autre jour.",
    "Vale.~D’accord."
   ],
   [
    "🏀",
    "Tu proposes une activité.",
    "¿Qué quieres hacer?~Que veux-tu faire ?",
    "¿Quieres jugar al baloncesto?~Veux-tu jouer au basket ?",
    "Sí, buena idea.~Oui, bonne idée.",
    "¿Quieres dibujar conmigo?~Veux-tu dessiner avec moi ?",
    "Claro, vamos a dibujar.~Bien sûr, dessinons.",
    "¡Vamos!~Allons-y !"
   ],
   [
    "🎁",
    "Un camarade t’invite demain.",
    "¿Vienes a mi fiesta mañana?~Viens-tu à ma fête demain ?",
    "Sí, gracias por invitarme.~Oui, merci de m’inviter.",
    "¡Hasta mañana!~À demain !",
    "Lo siento, no puedo ir.~Désolé, je ne peux pas venir.",
    "No pasa nada.~Ce n’est pas grave.",
    "Hasta pronto.~À bientôt."
   ]
  ],
  "o": [
   [
    "🎲",
    "Un ami t’invite à jouer.",
    "¿Quieres jugar conmigo?~Veux-tu jouer avec moi ?",
    "De acuerdo.~D’accord.",
    "Accepte ou refuse poliment puis réponds."
   ],
   [
    "📚",
    "Tu as besoin d’aide pour un livre.",
    "¿Qué necesitas?~De quoi as-tu besoin ?",
    "Claro, te ayudo.~Bien sûr, je t’aide.",
    "Demande de l’aide puis remercie."
   ],
   [
    "🕓",
    "Tu n’es pas encore prêt à partir.",
    "¿Vamos?~On y va ?",
    "Vale, te espero.~D’accord, je t’attends.",
    "Demande d’attendre et remercie."
   ],
   [
    "🎨",
    "Tu proposes de dessiner ensemble.",
    "¿Qué quieres hacer?~Que veux-tu faire ?",
    "Sí, me gusta.~Oui, j’aime.",
    "Invite un ami et réponds à son accord."
   ],
   [
    "🏀",
    "Tu ne peux pas participer à l’activité proposée.",
    "¿Quieres jugar al fútbol?~Veux-tu jouer au football ?",
    "No pasa nada.~Ce n’est pas grave.",
    "Refuse poliment, propose éventuellement un autre moment."
   ],
   [
    "🤝",
    "Un camarade te demande de l’aide.",
    "¿Me ayudas, por favor?~Tu m’aides, s’il te plaît ?",
    "Muchas gracias.~Merci beaucoup.",
    "Accepte ou indique une limite poliment, puis réponds à son merci."
   ]
  ]
 },
 {
  "id": "ESP-F-13",
  "period": 5,
  "label": "Parler de pays et d’un voyage fictif",
  "icon": "🌍",
  "themes": [
   "ESP-T25"
  ],
  "g": [
   [
    "🌍",
    "Tu joues le rôle d’un visiteur.",
    "¿De dónde eres?~D’où viens-tu ?",
    "Soy de Francia.~Je viens de France.",
    "Ah, Francia. ¡Mucho gusto!~Ah, la France. Enchanté !",
    "Soy de España.~Je viens d’Espagne.",
    "Ah, España. ¡Mucho gusto!~Ah, l’Espagne. Enchanté !",
    "Mucho gusto.~Enchanté."
   ],
   [
    "🗺️",
    "Tu choisis une destination imaginaire.",
    "¿Adónde vas?~Où vas-tu ?",
    "A México.~Au Mexique.",
    "¡Buen viaje a México!~Bon voyage au Mexique !",
    "A Colombia.~En Colombie.",
    "¡Buen viaje a Colombia!~Bon voyage en Colombie !",
    "Gracias.~Merci."
   ],
   [
    "🏠",
    "Tu présentes un personnage fictif.",
    "¿Dónde vives?~Où habites-tu ?",
    "Vivo en Francia.~J’habite en France.",
    "Francia, muy bien.~La France, très bien.",
    "Vivo en Argentina.~J’habite en Argentine.",
    "Argentina, muy bien.~L’Argentine, très bien.",
    "Sí.~Oui."
   ],
   [
    "✈️",
    "Tu annonces un voyage imaginaire.",
    "¿Adónde viajas mañana?~Où voyages-tu demain ?",
    "Viajo a España con mi familia.~Je voyage en Espagne avec ma famille.",
    "¡Buen viaje a España!~Bon voyage en Espagne !",
    "Viajo a México con mi familia.~Je voyage au Mexique avec ma famille.",
    "¡Buen viaje a México!~Bon voyage au Mexique !",
    "Muchas gracias.~Merci beaucoup."
   ],
   [
    "🧳",
    "Tu racontes deux informations sur un personnage.",
    "¿De dónde eres y dónde vives?~D’où viens-tu et où habites-tu ?",
    "Soy de Colombia y vivo en Francia.~Je viens de Colombie et j’habite en France.",
    "¡Ah, vives en Francia!~Ah, tu habites en France !",
    "Soy de Argentina y vivo en España.~Je viens d’Argentine et j’habite en Espagne.",
    "¡Ah, vives en España!~Ah, tu habites en Espagne !",
    "Gracias.~Merci."
   ],
   [
    "🚆",
    "Tu choisis une destination et un transport fictifs.",
    "¿Adónde vas y cómo?~Où vas-tu et comment ?",
    "Voy a España en tren.~Je vais en Espagne en train.",
    "Buen viaje en tren.~Bon voyage en train.",
    "Voy a Argentina en avión.~Je vais en Argentine en avion.",
    "Buen viaje en avión.~Bon voyage en avion.",
    "Gracias.~Merci."
   ]
  ],
  "o": [
   [
    "🌎",
    "Joue un personnage venu du Mexique.",
    "¿De dónde eres?~D’où viens-tu ?",
    "Mucho gusto.~Enchanté.",
    "Indique son pays d’origine puis réponds."
   ],
   [
    "🗺️",
    "Choisis entre Espagne et France pour un voyage imaginaire.",
    "¿Adónde vas?~Où vas-tu ?",
    "¡Buen viaje!~Bon voyage !",
    "Nomme la destination et remercie."
   ],
   [
    "🏠",
    "Joue un personnage habitant en Colombie.",
    "¿Dónde vives?~Où habites-tu ?",
    "¡Hola!~Bonjour !",
    "Dis où il habite et salue."
   ],
   [
    "✈️",
    "Imagine que tu voyages au Mexique avec ta famille.",
    "¿Adónde viajas?~Où voyages-tu ?",
    "¿Con quién?~Avec qui ?",
    "Donne la destination et le compagnon de voyage."
   ],
   [
    "🌍",
    "Joue un personnage venu d’Espagne qui vit en France.",
    "¿De dónde eres?~D’où viens-tu ?",
    "¿Dónde vives?~Où habites-tu ?",
    "Donne les deux informations fictives."
   ],
   [
    "🧳",
    "Imagine un voyage en Colombie en avion.",
    "¿Adónde vas?~Où vas-tu ?",
    "¿Cómo vas?~Comment y vas-tu ?",
    "Donne le pays et le transport."
   ]
  ]
 },
 {
  "id": "ESP-F-14",
  "period": 5,
  "label": "Raconter une découverte et une fête",
  "icon": "📖",
  "themes": [
   "ESP-T26",
   "ESP-T27",
   "ESP-T28"
  ],
  "g": [
   [
    "🏞️",
    "Tu regardes un paysage fictif.",
    "¿Qué ves?~Que vois-tu ?",
    "Un río.~Une rivière.",
    "Un río bonito.~Une jolie rivière.",
    "Una montaña.~Une montagne.",
    "Una montaña alta.~Une haute montagne.",
    "Sí.~Oui."
   ],
   [
    "🎂",
    "Tu assistes à un anniversaire fictif.",
    "¡Hoy es mi cumpleaños!~Aujourd’hui, c’est mon anniversaire !",
    "¡Feliz cumpleaños!~Joyeux anniversaire !",
    "¡Gracias por venir!~Merci d’être venu !",
    "¡Felicidades!~Félicitations !",
    "Muchas gracias.~Merci beaucoup.",
    "De nada.~De rien."
   ],
   [
    "📚",
    "Tu choisis un récit.",
    "¿Qué quieres leer?~Que veux-tu lire ?",
    "Un cuento.~Un conte.",
    "Vamos a leer un cuento.~Lisons un conte.",
    "Una aventura.~Une aventure.",
    "Vamos a leer una aventura.~Lisons une aventure.",
    "Vale.~D’accord."
   ],
   [
    "🌳",
    "Tu proposes de protéger un lieu fictif.",
    "¿Qué podemos cuidar?~Que pouvons-nous protéger ?",
    "El bosque. Recogemos la basura.~La forêt. Ramassons les déchets.",
    "Sí, cuidamos el bosque.~Oui, protégeons la forêt.",
    "La playa. No tiramos basura.~La plage. Ne jetons pas de déchets.",
    "Sí, cuidamos la playa.~Oui, protégeons la plage.",
    "¡Buena idea!~Bonne idée !"
   ],
   [
    "🎈",
    "Tu racontes une fête fictive.",
    "¿Qué hay en la fiesta?~Qu’y a-t-il à la fête ?",
    "Hay una tarta y velas.~Il y a un gâteau et des bougies.",
    "¡Qué bonita tarta!~Quel joli gâteau !",
    "Hay música y regalos.~Il y a de la musique et des cadeaux.",
    "¡Qué alegría!~Quelle joie !",
    "Sí.~Oui."
   ],
   [
    "🔑",
    "Tu racontes une aventure fictive.",
    "¿Qué encuentra Ana?~Que trouve Ana ?",
    "Primero encuentra una llave.~Elle trouve d’abord une clé.",
    "Después abre una caja.~Puis elle ouvre une boîte.",
    "Primero encuentra un mapa.~Elle trouve d’abord une carte.",
    "Después busca el tesoro.~Puis elle cherche le trésor.",
    "¡Qué aventura!~Quelle aventure !"
   ]
  ],
  "o": [
   [
    "🏖️",
    "Imagine que tu vois la mer.",
    "¿Qué ves?~Que vois-tu ?",
    "¡Qué bonito!~Que c’est beau !",
    "Nomme la mer et acquiesce."
   ],
   [
    "🎂",
    "Un personnage fête son anniversaire.",
    "¡Es mi cumpleaños!~C’est mon anniversaire !",
    "Muchas gracias.~Merci beaucoup.",
    "Souhaite un joyeux anniversaire et réponds au merci."
   ],
   [
    "📖",
    "Choisis un livre d’aventure fictif.",
    "¿Qué quieres leer?~Que veux-tu lire ?",
    "Vamos a leer.~Lisons.",
    "Nomme le type de récit et accepte."
   ],
   [
    "🌊",
    "Imagine une plage à protéger.",
    "¿Qué ves?~Que vois-tu ?",
    "¿Cómo podemos cuidarla?~Comment pouvons-nous la protéger ?",
    "Nomme la plage et propose une action simple."
   ],
   [
    "🎉",
    "Raconte ce qu’il y a à une fête imaginaire.",
    "¿Qué hay en la fiesta?~Qu’y a-t-il à la fête ?",
    "¿Hay música también?~Y a-t-il aussi de la musique ?",
    "Nomme deux éléments et réponds à la question."
   ],
   [
    "🗺️",
    "Invente deux étapes d’une petite aventure.",
    "¿Qué encuentra Leo primero?~Que trouve Leo d’abord ?",
    "¿Y después?~Et ensuite ?",
    "Raconte deux étapes cohérentes."
   ]
  ]
 },
 {
  "id": "ESP-F-15",
  "period": 5,
  "label": "Découvrir les métiers et tenir une petite conversation",
  "icon": "🎙️",
  "themes": [
   "ESP-T29",
   "ESP-T30"
  ],
  "g": [
   [
    "👩‍🏫",
    "Tu joues le rôle d’un enfant qui présente une personne fictive.",
    "¿Quién es?~Qui est-ce ?",
    "La maestra.~La maîtresse.",
    "¡Hola, maestra!~Bonjour, maîtresse !",
    "El panadero.~Le boulanger.",
    "¡Hola, panadero!~Bonjour, boulanger !",
    "¡Hola!~Bonjour !"
   ],
   [
    "🐾",
    "Tu choisis un métier imaginaire.",
    "¿Qué quieres ser?~Que veux-tu devenir ?",
    "Veterinario.~Vétérinaire.",
    "¡Para cuidar animales!~Pour soigner des animaux !",
    "Piloto.~Pilote.",
    "¡Para volar en avión!~Pour voler en avion !",
    "Sí.~Oui."
   ],
   [
    "🎙️",
    "Tu présentes un personnage fictif à un camarade.",
    "¡Hola! ¿Quién eres?~Salut ! Qui es-tu ?",
    "Soy Nora.~Je suis Nora.",
    "Hola, Nora.~Salut, Nora.",
    "Me llamo Bruno.~Je m’appelle Bruno.",
    "Hola, Bruno.~Salut, Bruno.",
    "Mucho gusto.~Enchanté."
   ],
   [
    "🚒",
    "Tu choisis et expliques un métier fictif.",
    "¿Qué quieres ser?~Que veux-tu devenir ?",
    "Quiero ser bombera. Me gusta ayudar.~Je veux être pompière. J’aime aider.",
    "Ayudar es importante.~Aider est important.",
    "Quiero ser artista. Me gusta dibujar.~Je veux être artiste. J’aime dessiner.",
    "¡Qué creativo!~Que c’est créatif !",
    "Gracias.~Merci."
   ],
   [
    "🎙️",
    "Tu présentes deux informations fictives.",
    "Cuéntame algo de ti.~Raconte-moi quelque chose sur toi.",
    "Tengo ocho años y me gusta el judo.~J’ai huit ans et j’aime le judo.",
    "¡Me gusta el judo también!~Moi aussi, j’aime le judo !",
    "Vivo en Francia y me gusta leer.~J’habite en France et j’aime lire.",
    "¡Leer es divertido!~Lire est amusant !",
    "Sí.~Oui."
   ],
   [
    "🎓",
    "Tu termines une mission de conversation.",
    "¿Qué quieres hacer mañana?~Que veux-tu faire demain ?",
    "Quiero leer y dibujar.~Je veux lire et dessiner.",
    "¡Qué buen plan!~Quel bon programme !",
    "Quiero jugar al baloncesto.~Je veux jouer au basket.",
    "¡Vamos a jugar juntos!~Jouons ensemble !",
    "¡Hasta mañana!~À demain !"
   ]
  ],
  "o": [
   [
    "👩‍⚕️",
    "Présente une médecin fictive.",
    "¿Quién es?~Qui est-ce ?",
    "¡Hola!~Bonjour !",
    "Nomme le métier et salue."
   ],
   [
    "🎨",
    "Choisis un métier fictif.",
    "¿Qué quieres ser?~Que veux-tu devenir ?",
    "¡Muy bien!~Très bien !",
    "Nomme le métier et réponds."
   ],
   [
    "🙋",
    "Présente un personnage qui s’appelle Alex.",
    "¿Cómo te llamas?~Comment t’appelles-tu ?",
    "¿Qué te gusta hacer?~Qu’aimes-tu faire ?",
    "Donne le prénom et un loisir."
   ],
   [
    "🐾",
    "Imagine que tu veux être vétérinaire.",
    "¿Qué quieres ser?~Que veux-tu devenir ?",
    "¿Por qué?~Pourquoi ?",
    "Nomme le métier et explique un motif simple."
   ],
   [
    "🎙️",
    "Présente un personnage fictif en deux phrases.",
    "¿Quién eres?~Qui es-tu ?",
    "¿Qué te gusta?~Qu’aimes-tu ?",
    "Donne un prénom et une préférence; relance si possible."
   ],
   [
    "🏁",
    "Termine une conversation avec un ami fictif.",
    "¿Qué haces mañana?~Que fais-tu demain ?",
    "¡Hasta mañana!~À demain !",
    "Annonce une activité puis prends congé."
   ]
  ]
 }
];
const line=s=>{const [es,fr]=s.split('~');return {es,fr}};
const skills=authored.map(g=>{
const build=(tr,offset)=>({id:g.id+'-'+tr,skill:g.id,period:g.period,label:g.label,track:tr,
guided:g.g.slice(offset,offset+3).map(([icon,scene,opening,a,ar,b,br,close],i)=>({id:g.id+'-'+tr+'-G'+(i+1),icon,scene,opening:line(opening),branches:[{say:line(a),reply:line(ar)},{say:line(b),reply:line(br)}],close:line(close)})),
observations:g.o.slice(offset,offset+3).map(([icon,scene,p1,p2,goal],i)=>({id:g.id+'-'+tr+'-O'+(i+1),icon,scene,prompts:[line(p1),line(p2)],goal}))});
return {id:g.id,period:g.period,label:g.label,icon:g.icon,themes:g.themes,S:build('S',0),A:build('A',3)};
});
window.MRESP062F_DATA={skills,levels:skills.flatMap(g=>[g.S,g.A])};
})();
