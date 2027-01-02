/* MR-ESP-062I – manipulations contextualisées. */
window.MRESP062I_DATA={
 "units": [
  {
   "id": "ESP-I11-S",
   "period": 1,
   "slot": 1,
   "track": "S",
   "label": "Je me présente",
   "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?",
   "icon": "👋",
   "guide": [
    {
     "id": "ESP-I11-S-1",
     "unit": "ESP-I11-S",
     "fr": "Je m’appelle Elena.",
     "stem": "… Elena.",
     "model": "Me llamo Elena.",
     "answer": "Me llamo",
     "choices": [
      "Tengo",
      "Me llamo",
      "Te llamas"
     ],
     "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
    },
    {
     "id": "ESP-I11-S-2",
     "unit": "ESP-I11-S",
     "fr": "Tu t’appelles Pablo.",
     "stem": "… Pablo.",
     "model": "Te llamas Pablo.",
     "answer": "Te llamas",
     "choices": [
      "Tengo",
      "Me llamo",
      "Te llamas"
     ],
     "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
    },
    {
     "id": "ESP-I11-S-3",
     "unit": "ESP-I11-S",
     "fr": "Comment t’appelles-tu, Ana ?",
     "stem": "¿Cómo …, Ana?",
     "model": "¿Cómo te llamas, Ana?",
     "answer": "te llamas",
     "choices": [
      "estoy",
      "me llamo",
      "te llamas"
     ],
     "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
    }
   ]
  },
  {
   "id": "ESP-I12-S",
   "period": 1,
   "slot": 2,
   "track": "S",
   "label": "Mon âge et mon prénom",
   "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible.",
   "icon": "🎂",
   "guide": [
    {
     "id": "ESP-I12-S-1",
     "unit": "ESP-I12-S",
     "fr": "Je m’appelle Elena (je suis Elena).",
     "stem": "… Elena.",
     "model": "Soy Elena.",
     "answer": "Soy",
     "choices": [
      "Tengo",
      "Estoy",
      "Soy"
     ],
     "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
    },
    {
     "id": "ESP-I12-S-2",
     "unit": "ESP-I12-S",
     "fr": "Je parle à Pablo : j’ai deux ans.",
     "stem": "… dos años.",
     "model": "Tengo dos años.",
     "answer": "Tengo",
     "choices": [
      "Soy",
      "Tengo",
      "Estoy"
     ],
     "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
    },
    {
     "id": "ESP-I12-S-3",
     "unit": "ESP-I12-S",
     "fr": "Je m’appelle Ana (je suis Ana).",
     "stem": "… Ana.",
     "model": "Soy Ana.",
     "answer": "Soy",
     "choices": [
      "Soy",
      "Estoy",
      "Tengo"
     ],
     "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
    }
   ]
  },
  {
   "id": "ESP-I11-A",
   "period": 1,
   "slot": 1,
   "track": "A",
   "label": "Je demande et je réponds",
   "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens.",
   "icon": "🙂",
   "guide": [
    {
     "id": "ESP-I11-A-1",
     "unit": "ESP-I11-A",
     "fr": "Je (un garçon) suis heureux.",
     "stem": "Yo … contento.",
     "model": "Yo estoy contento.",
     "answer": "estoy",
     "choices": [
      "es",
      "estoy",
      "estás"
     ],
     "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
    },
    {
     "id": "ESP-I11-A-2",
     "unit": "ESP-I11-A",
     "fr": "Tu (une fille) es fatiguée, Pablo.",
     "stem": "Tú … cansada, Pablo.",
     "model": "Tú estás cansada, Pablo.",
     "answer": "estás",
     "choices": [
      "soy",
      "estoy",
      "estás"
     ],
     "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
    },
    {
     "id": "ESP-I11-A-3",
     "unit": "ESP-I11-A",
     "fr": "Comment vas-tu, Ana ?",
     "stem": "¿Cómo …, Ana?",
     "model": "¿Cómo estás, Ana?",
     "answer": "estás",
     "choices": [
      "estoy",
      "estás",
      "tengo"
     ],
     "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
    }
   ]
  },
  {
   "id": "ESP-I12-A",
   "period": 1,
   "slot": 2,
   "track": "A",
   "label": "Garçon ou fille : les émotions",
   "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même.",
   "icon": "💬",
   "guide": [
    {
     "id": "ESP-I12-A-1",
     "unit": "ESP-I12-A",
     "fr": "Je suis un garçon et je suis heureux (Elena).",
     "stem": "Estoy …, Elena.",
     "model": "Estoy contento, Elena.",
     "answer": "contento",
     "choices": [
      "contenta",
      "triste",
      "contento"
     ],
     "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
    },
    {
     "id": "ESP-I12-A-2",
     "unit": "ESP-I12-A",
     "fr": "Je suis une fille et je suis fatiguée (Pablo).",
     "stem": "Estoy …, Pablo.",
     "model": "Estoy cansada, Pablo.",
     "answer": "cansada",
     "choices": [
      "triste",
      "cansado",
      "cansada"
     ],
     "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
    },
    {
     "id": "ESP-I12-A-3",
     "unit": "ESP-I12-A",
     "fr": "Je suis un garçon et je suis calme (Ana).",
     "stem": "Estoy …, Ana.",
     "model": "Estoy tranquilo, Ana.",
     "answer": "tranquilo",
     "choices": [
      "tranquilo",
      "tranquila",
      "triste"
     ],
     "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
    }
   ]
  },
  {
   "id": "ESP-I21-S",
   "period": 2,
   "slot": 1,
   "track": "S",
   "label": "Un ou une",
   "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa.",
   "icon": "📚",
   "guide": [
    {
     "id": "ESP-I21-S-1",
     "unit": "ESP-I21-S",
     "fr": "Un livre.",
     "stem": "… libro.",
     "model": "Un libro.",
     "answer": "Un",
     "choices": [
      "Una",
      "Dos",
      "Un"
     ],
     "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
    },
    {
     "id": "ESP-I21-S-2",
     "unit": "ESP-I21-S",
     "fr": "Un crayon.",
     "stem": "… lápiz.",
     "model": "Un lápiz.",
     "answer": "Un",
     "choices": [
      "Dos",
      "Un",
      "Una"
     ],
     "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
    },
    {
     "id": "ESP-I21-S-3",
     "unit": "ESP-I21-S",
     "fr": "Un cahier.",
     "stem": "… cuaderno.",
     "model": "Un cuaderno.",
     "answer": "Un",
     "choices": [
      "Dos",
      "Una",
      "Un"
     ],
     "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
    }
   ]
  },
  {
   "id": "ESP-I22-S",
   "period": 2,
   "slot": 2,
   "track": "S",
   "label": "Le ou la",
   "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble.",
   "icon": "🐕",
   "guide": [
    {
     "id": "ESP-I22-S-1",
     "unit": "ESP-I22-S",
     "fr": "Le livre.",
     "stem": "… libro.",
     "model": "El libro.",
     "answer": "El",
     "choices": [
      "El",
      "Los",
      "La"
     ],
     "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
    },
    {
     "id": "ESP-I22-S-2",
     "unit": "ESP-I22-S",
     "fr": "Le crayon.",
     "stem": "… lápiz.",
     "model": "El lápiz.",
     "answer": "El",
     "choices": [
      "El",
      "La",
      "Los"
     ],
     "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
    },
    {
     "id": "ESP-I22-S-3",
     "unit": "ESP-I22-S",
     "fr": "Le cahier.",
     "stem": "… cuaderno.",
     "model": "El cuaderno.",
     "answer": "El",
     "choices": [
      "Los",
      "La",
      "El"
     ],
     "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
    }
   ]
  },
  {
   "id": "ESP-I21-A",
   "period": 2,
   "slot": 1,
   "track": "A",
   "label": "Un ou plusieurs",
   "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices.",
   "icon": "🧺",
   "guide": [
    {
     "id": "ESP-I21-A-1",
     "unit": "ESP-I21-A",
     "fr": "Plusieurs : les livres.",
     "stem": "… libros.",
     "model": "Los libros.",
     "answer": "Los",
     "choices": [
      "El",
      "Las",
      "Los"
     ],
     "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
    },
    {
     "id": "ESP-I21-A-2",
     "unit": "ESP-I21-A",
     "fr": "Plusieurs : les crayons.",
     "stem": "… lápices.",
     "model": "Los lápices.",
     "answer": "Los",
     "choices": [
      "Los",
      "Las",
      "El"
     ],
     "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
    },
    {
     "id": "ESP-I21-A-3",
     "unit": "ESP-I21-A",
     "fr": "Plusieurs : les cahiers.",
     "stem": "… cuadernos.",
     "model": "Los cuadernos.",
     "answer": "Los",
     "choices": [
      "Las",
      "El",
      "Los"
     ],
     "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
    }
   ]
  },
  {
   "id": "ESP-I22-A",
   "period": 2,
   "slot": 2,
   "track": "A",
   "label": "Où est-il ?",
   "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs.",
   "icon": "🏠",
   "guide": [
    {
     "id": "ESP-I22-A-1",
     "unit": "ESP-I22-A",
     "fr": "Le livre est au-dessus de la table.",
     "stem": "El libro … encima de la mesa.",
     "model": "El libro está encima de la mesa.",
     "answer": "está",
     "choices": [
      "están",
      "soy",
      "está"
     ],
     "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
    },
    {
     "id": "ESP-I22-A-2",
     "unit": "ESP-I22-A",
     "fr": "Les crayons sont en dessous de la chaise.",
     "stem": "Los lápices … debajo de la silla.",
     "model": "Los lápices están debajo de la silla.",
     "answer": "están",
     "choices": [
      "están",
      "está",
      "soy"
     ],
     "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
    },
    {
     "id": "ESP-I22-A-3",
     "unit": "ESP-I22-A",
     "fr": "Le cahier est près de la maison.",
     "stem": "El cuaderno … cerca de la casa.",
     "model": "El cuaderno está cerca de la casa.",
     "answer": "está",
     "choices": [
      "soy",
      "está",
      "están"
     ],
     "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
    }
   ]
  },
  {
   "id": "ESP-I31-S",
   "period": 3,
   "slot": 1,
   "track": "S",
   "label": "Ce que je fais",
   "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno.",
   "icon": "☀️",
   "guide": [
    {
     "id": "ESP-I31-S-1",
     "unit": "ESP-I31-S",
     "fr": "Le lundi, je joue.",
     "stem": "El lunes ….",
     "model": "El lunes juego.",
     "answer": "juego",
     "choices": [
      "juego",
      "desayuno",
      "leo"
     ],
     "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
    },
    {
     "id": "ESP-I31-S-2",
     "unit": "ESP-I31-S",
     "fr": "Le mardi, je lis.",
     "stem": "El martes ….",
     "model": "El martes leo.",
     "answer": "leo",
     "choices": [
      "leo",
      "desayuno",
      "ceno"
     ],
     "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
    },
    {
     "id": "ESP-I31-S-3",
     "unit": "ESP-I31-S",
     "fr": "Le mercredi, je prends mon petit-déjeuner.",
     "stem": "El miércoles ….",
     "model": "El miércoles desayuno.",
     "answer": "desayuno",
     "choices": [
      "ceno",
      "como",
      "desayuno"
     ],
     "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
    }
   ]
  },
  {
   "id": "ESP-I32-S",
   "period": 3,
   "slot": 2,
   "track": "S",
   "label": "J’aime ou je n’aime pas",
   "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire.",
   "icon": "⚽",
   "guide": [
    {
     "id": "ESP-I32-S-1",
     "unit": "ESP-I32-S",
     "fr": "J’aime le football.",
     "stem": "… el fútbol.",
     "model": "Me gusta el fútbol.",
     "answer": "Me gusta",
     "choices": [
      "No me gusta",
      "Me gusta",
      "Tengo"
     ],
     "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
    },
    {
     "id": "ESP-I32-S-2",
     "unit": "ESP-I32-S",
     "fr": "Je n’aime pas le basket.",
     "stem": "… el baloncesto.",
     "model": "No me gusta el baloncesto.",
     "answer": "No me gusta",
     "choices": [
      "No me gusta",
      "Tengo",
      "Me gusta"
     ],
     "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
    },
    {
     "id": "ESP-I32-S-3",
     "unit": "ESP-I32-S",
     "fr": "J’aime le judo.",
     "stem": "… el judo.",
     "model": "Me gusta el judo.",
     "answer": "Me gusta",
     "choices": [
      "Tengo",
      "Me gusta",
      "No me gusta"
     ],
     "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
    }
   ]
  },
  {
   "id": "ESP-I31-A",
   "period": 3,
   "slot": 1,
   "track": "A",
   "label": "Moi et toi : actions",
   "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord.",
   "icon": "📖",
   "guide": [
    {
     "id": "ESP-I31-A-1",
     "unit": "ESP-I31-A",
     "fr": "Le mardi, je joue.",
     "stem": "Yo … el martes.",
     "model": "Yo juego el martes.",
     "answer": "juego",
     "choices": [
      "leo",
      "juegas",
      "juego"
     ],
     "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
    },
    {
     "id": "ESP-I31-A-2",
     "unit": "ESP-I31-A",
     "fr": "Le mercredi, tu lis.",
     "stem": "Tú … el miércoles.",
     "model": "Tú lees el miércoles.",
     "answer": "lees",
     "choices": [
      "desayuno",
      "leo",
      "lees"
     ],
     "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
    },
    {
     "id": "ESP-I31-A-3",
     "unit": "ESP-I31-A",
     "fr": "Le jeudi, je prends mon petit-déjeuner.",
     "stem": "Yo … el jueves.",
     "model": "Yo desayuno el jueves.",
     "answer": "desayuno",
     "choices": [
      "desayuno",
      "desayunas",
      "ceno"
     ],
     "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
    }
   ]
  },
  {
   "id": "ESP-I32-A",
   "period": 3,
   "slot": 2,
   "track": "A",
   "label": "Un goût pour plusieurs choses",
   "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel.",
   "icon": "💛",
   "guide": [
    {
     "id": "ESP-I32-A-1",
     "unit": "ESP-I32-A",
     "fr": "J’aime les livres.",
     "stem": "Me … los libros.",
     "model": "Me gustan los libros.",
     "answer": "gustan",
     "choices": [
      "gusta",
      "tengo",
      "gustan"
     ],
     "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
    },
    {
     "id": "ESP-I32-A-2",
     "unit": "ESP-I32-A",
     "fr": "Je n’aime pas les chiens.",
     "stem": "No me … los perros.",
     "model": "No me gustan los perros.",
     "answer": "gustan",
     "choices": [
      "gustan",
      "gusta",
      "tengo"
     ],
     "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
    },
    {
     "id": "ESP-I32-A-3",
     "unit": "ESP-I32-A",
     "fr": "J’aime les tables.",
     "stem": "Me … las mesas.",
     "model": "Me gustan las mesas.",
     "answer": "gustan",
     "choices": [
      "gusta",
      "tengo",
      "gustan"
     ],
     "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
    }
   ]
  },
  {
   "id": "ESP-I41-S",
   "period": 4,
   "slot": 1,
   "track": "S",
   "label": "Je vais quelque part",
   "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied.",
   "icon": "🚌",
   "guide": [
    {
     "id": "ESP-I41-S-1",
     "unit": "ESP-I41-S",
     "fr": "Je vais à pied vers le parc.",
     "stem": "Voy … hacia el parque.",
     "model": "Voy a pie hacia el parque.",
     "answer": "a pie",
     "choices": [
      "en pie",
      "de pie",
      "a pie"
     ],
     "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
    },
    {
     "id": "ESP-I41-S-2",
     "unit": "ESP-I41-S",
     "fr": "Je vais en train vers la bibliothèque.",
     "stem": "Voy … tren hacia la biblioteca.",
     "model": "Voy en tren hacia la biblioteca.",
     "answer": "en",
     "choices": [
      "en",
      "a",
      "de"
     ],
     "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
    },
    {
     "id": "ESP-I41-S-3",
     "unit": "ESP-I41-S",
     "fr": "Je vais en avion vers l’école.",
     "stem": "Voy … avión hacia el colegio.",
     "model": "Voy en avión hacia el colegio.",
     "answer": "en",
     "choices": [
      "en",
      "de",
      "a"
     ],
     "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
    }
   ]
  },
  {
   "id": "ESP-I42-S",
   "period": 4,
   "slot": 2,
   "track": "S",
   "label": "Je demande poliment",
   "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment.",
   "icon": "🍎",
   "guide": [
    {
     "id": "ESP-I42-S-1",
     "unit": "ESP-I42-S",
     "fr": "Je voudrais un pain, s’il te plaît.",
     "stem": "Quiero un pan, ….",
     "model": "Quiero un pan, por favor.",
     "answer": "por favor",
     "choices": [
      "por favor",
      "de nada",
      "hasta luego"
     ],
     "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
    },
    {
     "id": "ESP-I42-S-2",
     "unit": "ESP-I42-S",
     "fr": "Je voudrais deux pommes, s’il te plaît.",
     "stem": "… dos manzanas, por favor.",
     "model": "Quiero dos manzanas, por favor.",
     "answer": "Quiero",
     "choices": [
      "Quiero",
      "Soy",
      "Tengo"
     ],
     "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
    },
    {
     "id": "ESP-I42-S-3",
     "unit": "ESP-I42-S",
     "fr": "Je voudrais trois poires, s’il te plaît.",
     "stem": "Quiero tres peras, ….",
     "model": "Quiero tres peras, por favor.",
     "answer": "por favor",
     "choices": [
      "de nada",
      "por favor",
      "hasta luego"
     ],
     "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
    }
   ]
  },
  {
   "id": "ESP-I41-A",
   "period": 4,
   "slot": 1,
   "track": "A",
   "label": "Il y a ou il se trouve",
   "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié.",
   "icon": "🗺️",
   "guide": [
    {
     "id": "ESP-I41-A-1",
     "unit": "ESP-I41-A",
     "fr": "Il y a un parc ici.",
     "stem": "Aquí … un parque.",
     "model": "Aquí hay un parque.",
     "answer": "hay",
     "choices": [
      "está",
      "hay",
      "tengo"
     ],
     "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
    },
    {
     "id": "ESP-I41-A-2",
     "unit": "ESP-I41-A",
     "fr": "La bibliothèque est près du parc.",
     "stem": "La biblioteca … cerca del parque.",
     "model": "La biblioteca está cerca del parque.",
     "answer": "está",
     "choices": [
      "soy",
      "hay",
      "está"
     ],
     "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
    },
    {
     "id": "ESP-I41-A-3",
     "unit": "ESP-I41-A",
     "fr": "Il y a une école ici.",
     "stem": "Aquí … un colegio.",
     "model": "Aquí hay un colegio.",
     "answer": "hay",
     "choices": [
      "tengo",
      "está",
      "hay"
     ],
     "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
    }
   ]
  },
  {
   "id": "ESP-I42-A",
   "period": 4,
   "slot": 2,
   "track": "A",
   "label": "Combien ? Quel prix ?",
   "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs.",
   "icon": "🛒",
   "guide": [
    {
     "id": "ESP-I42-A-1",
     "unit": "ESP-I42-A",
     "fr": "Combien coûte le livre ?",
     "stem": "¿Cuánto … el libro?",
     "model": "¿Cuánto cuesta el libro?",
     "answer": "cuesta",
     "choices": [
      "gusta",
      "cuestan",
      "cuesta"
     ],
     "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
    },
    {
     "id": "ESP-I42-A-2",
     "unit": "ESP-I42-A",
     "fr": "Combien coûtent les crayons ?",
     "stem": "¿Cuánto … los lápices?",
     "model": "¿Cuánto cuestan los lápices?",
     "answer": "cuestan",
     "choices": [
      "cuesta",
      "gusta",
      "cuestan"
     ],
     "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
    },
    {
     "id": "ESP-I42-A-3",
     "unit": "ESP-I42-A",
     "fr": "Combien coûte le cahier ?",
     "stem": "¿Cuánto … el cuaderno?",
     "model": "¿Cuánto cuesta el cuaderno?",
     "answer": "cuesta",
     "choices": [
      "cuestan",
      "cuesta",
      "gusta"
     ],
     "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
    }
   ]
  },
  {
   "id": "ESP-I51-S",
   "period": 5,
   "slot": 1,
   "track": "S",
   "label": "Je dis où j’habite",
   "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de.",
   "icon": "🌍",
   "guide": [
    {
     "id": "ESP-I51-S-1",
     "unit": "ESP-I51-S",
     "fr": "J’habite dans ce lieu : France.",
     "stem": "… Francia.",
     "model": "Vivo en Francia.",
     "answer": "Vivo en",
     "choices": [
      "Vivo en",
      "Soy de",
      "Me llamo"
     ],
     "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
    },
    {
     "id": "ESP-I51-S-2",
     "unit": "ESP-I51-S",
     "fr": "Je suis originaire de ce lieu : Espagne.",
     "stem": "… España.",
     "model": "Soy de España.",
     "answer": "Soy de",
     "choices": [
      "Vivo en",
      "Tengo",
      "Soy de"
     ],
     "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
    },
    {
     "id": "ESP-I51-S-3",
     "unit": "ESP-I51-S",
     "fr": "J’habite dans ce lieu : Mexique.",
     "stem": "… México.",
     "model": "Vivo en México.",
     "answer": "Vivo en",
     "choices": [
      "Soy de",
      "Me llamo",
      "Vivo en"
     ],
     "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
    }
   ]
  },
  {
   "id": "ESP-I52-S",
   "period": 5,
   "slot": 2,
   "track": "S",
   "label": "D’abord, ensuite, enfin",
   "rule": "Primero annonce le début, después la suite, al final la fin.",
   "icon": "📚",
   "guide": [
    {
     "id": "ESP-I52-S-1",
     "unit": "ESP-I52-S",
     "fr": "D’abord, je prends mon petit-déjeuner.",
     "stem": "…, desayuno.",
     "model": "Primero, desayuno.",
     "answer": "Primero",
     "choices": [
      "Después",
      "Al final",
      "Primero"
     ],
     "rule": "Primero annonce le début, después la suite, al final la fin."
    },
    {
     "id": "ESP-I52-S-2",
     "unit": "ESP-I52-S",
     "fr": "Ensuite, je vais à l’école.",
     "stem": "…, voy al colegio.",
     "model": "Después, voy al colegio.",
     "answer": "Después",
     "choices": [
      "Al final",
      "Primero",
      "Después"
     ],
     "rule": "Primero annonce le début, después la suite, al final la fin."
    },
    {
     "id": "ESP-I52-S-3",
     "unit": "ESP-I52-S",
     "fr": "Enfin, je lis.",
     "stem": "…, leo.",
     "model": "Al final, leo.",
     "answer": "Al final",
     "choices": [
      "Al final",
      "Primero",
      "Después"
     ],
     "rule": "Primero annonce le début, después la suite, al final la fin."
    }
   ]
  },
  {
   "id": "ESP-I51-A",
   "period": 5,
   "slot": 1,
   "track": "A",
   "label": "D’où viens-tu ? Où habites-tu ?",
   "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie.",
   "icon": "✈️",
   "guide": [
    {
     "id": "ESP-I51-A-1",
     "unit": "ESP-I51-A",
     "fr": "Pour répondre : « Mon lieu de vie : France. » Quelle question ?",
     "stem": "¿…?",
     "model": "¿Dónde vives?",
     "answer": "Dónde vives",
     "choices": [
      "De dónde eres",
      "Dónde vives",
      "Cómo te llamas"
     ],
     "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
    },
    {
     "id": "ESP-I51-A-2",
     "unit": "ESP-I51-A",
     "fr": "Pour répondre : « Mon lieu d’origine : Espagne. » Quelle question ?",
     "stem": "¿…?",
     "model": "¿De dónde eres?",
     "answer": "De dónde eres",
     "choices": [
      "De dónde eres",
      "Dónde vives",
      "Cómo estás"
     ],
     "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
    },
    {
     "id": "ESP-I51-A-3",
     "unit": "ESP-I51-A",
     "fr": "Pour répondre : « Mon lieu de vie : Mexique. » Quelle question ?",
     "stem": "¿…?",
     "model": "¿Dónde vives?",
     "answer": "Dónde vives",
     "choices": [
      "Dónde vives",
      "De dónde eres",
      "Cómo te llamas"
     ],
     "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
    }
   ]
  },
  {
   "id": "ESP-I52-A",
   "period": 5,
   "slot": 2,
   "track": "A",
   "label": "Décrire et relier",
   "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison.",
   "icon": "🧩",
   "guide": [
    {
     "id": "ESP-I52-A-1",
     "unit": "ESP-I52-A",
     "fr": "Je vois le conte et un livre.",
     "stem": "Veo el cuento … un libro.",
     "model": "Veo el cuento y un libro.",
     "answer": "y",
     "choices": [
      "porque",
      "pero",
      "y"
     ],
     "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
    },
    {
     "id": "ESP-I52-A-2",
     "unit": "ESP-I52-A",
     "fr": "Je vois l’aventure, mais je ne vois pas le livre.",
     "stem": "Veo la aventura, … no veo el libro.",
     "model": "Veo la aventura, pero no veo el libro.",
     "answer": "pero",
     "choices": [
      "porque",
      "pero",
      "y"
     ],
     "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
    },
    {
     "id": "ESP-I52-A-3",
     "unit": "ESP-I52-A",
     "fr": "Je suis curieux parce que je vois le personnage.",
     "stem": "Tengo curiosidad … veo el personaje.",
     "model": "Tengo curiosidad porque veo el personaje.",
     "answer": "porque",
     "choices": [
      "porque",
      "pero",
      "y"
     ],
     "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
    }
   ]
  }
 ],
 "periods": [
  {
   "period": 1,
   "banks": {
    "S": [
     [
      {
       "id": "ESP-I11-S-5",
       "unit": "ESP-I11-S",
       "fr": "Tu t’appelles Lucía.",
       "stem": "… Lucía.",
       "model": "Te llamas Lucía.",
       "answer": "Te llamas",
       "choices": [
        "Tengo",
        "Te llamas",
        "Me llamo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-4",
       "unit": "ESP-I11-S",
       "fr": "Je m’appelle Leo.",
       "stem": "… Leo.",
       "model": "Me llamo Leo.",
       "answer": "Me llamo",
       "choices": [
        "Me llamo",
        "Te llamas",
        "Tengo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-8",
       "unit": "ESP-I11-S",
       "fr": "Tu t’appelles Lina.",
       "stem": "… Lina.",
       "model": "Te llamas Lina.",
       "answer": "Te llamas",
       "choices": [
        "Me llamo",
        "Tengo",
        "Te llamas"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-7",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle Sara (je suis Sara).",
       "stem": "… Sara.",
       "model": "Soy Sara.",
       "answer": "Soy",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-7",
       "unit": "ESP-I11-S",
       "fr": "Je m’appelle Sara.",
       "stem": "… Sara.",
       "model": "Me llamo Sara.",
       "answer": "Me llamo",
       "choices": [
        "Me llamo",
        "Tengo",
        "Te llamas"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-6",
       "unit": "ESP-I11-S",
       "fr": "Comment t’appelles-tu, Mateo ?",
       "stem": "¿Cómo …, Mateo?",
       "model": "¿Cómo te llamas, Mateo?",
       "answer": "te llamas",
       "choices": [
        "te llamas",
        "estoy",
        "me llamo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-4",
       "unit": "ESP-I12-S",
       "fr": "Je parle à Leo : j’ai quatre ans.",
       "stem": "… cuatro años.",
       "model": "Tengo cuatro años.",
       "answer": "Tengo",
       "choices": [
        "Estoy",
        "Tengo",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-5",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle Lucía (je suis Lucía).",
       "stem": "… Lucía.",
       "model": "Soy Lucía.",
       "answer": "Soy",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-6",
       "unit": "ESP-I12-S",
       "fr": "Je parle à Mateo : j’ai six ans.",
       "stem": "… seis años.",
       "model": "Tengo seis años.",
       "answer": "Tengo",
       "choices": [
        "Estoy",
        "Tengo",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-8",
       "unit": "ESP-I12-S",
       "fr": "Je parle à Lina : j’ai huit ans.",
       "stem": "… ocho años.",
       "model": "Tengo ocho años.",
       "answer": "Tengo",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      }
     ],
     [
      {
       "id": "ESP-I11-S-11",
       "unit": "ESP-I11-S",
       "fr": "Tu t’appelles Noah.",
       "stem": "… Noah.",
       "model": "Te llamas Noah.",
       "answer": "Te llamas",
       "choices": [
        "Me llamo",
        "Tengo",
        "Te llamas"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-9",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle David (je suis David).",
       "stem": "… David.",
       "model": "Soy David.",
       "answer": "Soy",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-10",
       "unit": "ESP-I12-S",
       "fr": "Je parle à Maya : j’ai dix ans.",
       "stem": "… diez años.",
       "model": "Tengo diez años.",
       "answer": "Tengo",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-10",
       "unit": "ESP-I11-S",
       "fr": "Je m’appelle Maya.",
       "stem": "… Maya.",
       "model": "Me llamo Maya.",
       "answer": "Me llamo",
       "choices": [
        "Tengo",
        "Te llamas",
        "Me llamo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-9",
       "unit": "ESP-I11-S",
       "fr": "Comment t’appelles-tu, David ?",
       "stem": "¿Cómo …, David?",
       "model": "¿Cómo te llamas, David?",
       "answer": "te llamas",
       "choices": [
        "te llamas",
        "me llamo",
        "estoy"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-12",
       "unit": "ESP-I12-S",
       "fr": "Je parle à Hugo : j’ai trois ans.",
       "stem": "… tres años.",
       "model": "Tengo tres años.",
       "answer": "Tengo",
       "choices": [
        "Estoy",
        "Tengo",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-12",
       "unit": "ESP-I11-S",
       "fr": "Comment t’appelles-tu, Hugo ?",
       "stem": "¿Cómo …, Hugo?",
       "model": "¿Cómo te llamas, Hugo?",
       "answer": "te llamas",
       "choices": [
        "te llamas",
        "me llamo",
        "estoy"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-13",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle Sofía (je suis Sofía).",
       "stem": "… Sofía.",
       "model": "Soy Sofía.",
       "answer": "Soy",
       "choices": [
        "Tengo",
        "Estoy",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-11",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle Noah (je suis Noah).",
       "stem": "… Noah.",
       "model": "Soy Noah.",
       "answer": "Soy",
       "choices": [
        "Soy",
        "Estoy",
        "Tengo"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-13",
       "unit": "ESP-I11-S",
       "fr": "Je m’appelle Sofía.",
       "stem": "… Sofía.",
       "model": "Me llamo Sofía.",
       "answer": "Me llamo",
       "choices": [
        "Te llamas",
        "Me llamo",
        "Tengo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      }
     ],
     [
      {
       "id": "ESP-I11-S-R1",
       "unit": "ESP-I11-S",
       "fr": "Bonjour, je m’appelle Inés.",
       "stem": "Hola, … Inés.",
       "model": "Hola, me llamo Inés.",
       "answer": "me llamo",
       "choices": [
        "te llamas",
        "me llamo",
        "tengo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-R4",
       "unit": "ESP-I11-S",
       "fr": "Comment t’appelles-tu, mon ami ?",
       "stem": "¿…, amigo?",
       "model": "¿Cómo te llamas, amigo?",
       "answer": "Cómo te llamas",
       "choices": [
        "Cómo te llamas",
        "Cómo me llamo",
        "Cuántos años tienes"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-R2",
       "unit": "ESP-I12-S",
       "fr": "Bonjour, je suis Marcos.",
       "stem": "Hola, … Marcos.",
       "model": "Hola, soy Marcos.",
       "answer": "soy",
       "choices": [
        "tengo",
        "estoy",
        "soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-R3",
       "unit": "ESP-I12-S",
       "fr": "Je suis Laura et j’ai six ans.",
       "stem": "Soy Laura y … seis años.",
       "model": "Soy Laura y tengo seis años.",
       "answer": "tengo",
       "choices": [
        "soy",
        "estoy",
        "tengo"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-R5",
       "unit": "ESP-I11-S",
       "fr": "Salut, je m’appelle Julia, et toi ?",
       "stem": "Hola, … Julia, ¿y tú?",
       "model": "Hola, me llamo Julia, ¿y tú?",
       "answer": "me llamo",
       "choices": [
        "tengo",
        "te llamas",
        "me llamo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I11-S-R3",
       "unit": "ESP-I11-S",
       "fr": "Tu t’appelles Isabel, n’est-ce pas ?",
       "stem": "… Isabel, ¿verdad?",
       "model": "Te llamas Isabel, ¿verdad?",
       "answer": "Te llamas",
       "choices": [
        "Te llamas",
        "Me llamo",
        "Tengo"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-R1",
       "unit": "ESP-I12-S",
       "fr": "J’ai huit ans, et toi ?",
       "stem": "… ocho años, ¿y tú?",
       "model": "Tengo ocho años, ¿y tú?",
       "answer": "Tengo",
       "choices": [
        "Soy",
        "Estoy",
        "Tengo"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I12-S-R5",
       "unit": "ESP-I12-S",
       "fr": "Je m’appelle Alba (je suis Alba).",
       "stem": "… Alba.",
       "model": "Soy Alba.",
       "answer": "Soy",
       "choices": [
        "Estoy",
        "Tengo",
        "Soy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      },
      {
       "id": "ESP-I11-S-R2",
       "unit": "ESP-I11-S",
       "fr": "Bonjour (l’après-midi), je m’appelle Daniel.",
       "stem": "Buenas tardes, … Daniel.",
       "model": "Buenas tardes, me llamo Daniel.",
       "answer": "me llamo",
       "choices": [
        "tengo",
        "me llamo",
        "te llamas"
       ],
       "rule": "Pour dire mon prénom : Me llamo. Pour demander celui de quelqu’un : ¿Cómo te llamas?"
      },
      {
       "id": "ESP-I12-S-R4",
       "unit": "ESP-I12-S",
       "fr": "J’ai neuf ans aujourd’hui.",
       "stem": "Hoy … nueve años.",
       "model": "Hoy tengo nueve años.",
       "answer": "tengo",
       "choices": [
        "tengo",
        "soy",
        "estoy"
       ],
       "rule": "Pour dire son âge, on utilise tener : Tengo siete años. Pour son prénom, Soy Elena est possible."
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-I12-A-7",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis fatigué (Sara).",
       "stem": "Estoy …, Sara.",
       "model": "Estoy cansado, Sara.",
       "answer": "cansado",
       "choices": [
        "cansado",
        "cansada",
        "triste"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-6",
       "unit": "ESP-I11-A",
       "fr": "Comment vas-tu, Mateo ?",
       "stem": "¿Cómo …, Mateo?",
       "model": "¿Cómo estás, Mateo?",
       "answer": "estás",
       "choices": [
        "tengo",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-4",
       "unit": "ESP-I11-A",
       "fr": "Je (un garçon) suis effrayé.",
       "stem": "Yo … asustado.",
       "model": "Yo estoy asustado.",
       "answer": "estoy",
       "choices": [
        "estás",
        "es",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-8",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis calme (Lina).",
       "stem": "Estoy …, Lina.",
       "model": "Estoy tranquila, Lina.",
       "answer": "tranquila",
       "choices": [
        "tranquila",
        "triste",
        "tranquilo"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-6",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis heureuse (Mateo).",
       "stem": "Estoy …, Mateo.",
       "model": "Estoy contenta, Mateo.",
       "answer": "contenta",
       "choices": [
        "contenta",
        "triste",
        "contento"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-5",
       "unit": "ESP-I11-A",
       "fr": "Tu (une fille) es fâchée, Lucía.",
       "stem": "Tú … enfadada, Lucía.",
       "model": "Tú estás enfadada, Lucía.",
       "answer": "estás",
       "choices": [
        "soy",
        "estoy",
        "estás"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-8",
       "unit": "ESP-I11-A",
       "fr": "Tu (une fille) es calme, Lina.",
       "stem": "Tú … tranquila, Lina.",
       "model": "Tú estás tranquila, Lina.",
       "answer": "estás",
       "choices": [
        "soy",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-4",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis effrayée (Leo).",
       "stem": "Estoy …, Leo.",
       "model": "Estoy asustada, Leo.",
       "answer": "asustada",
       "choices": [
        "asustada",
        "triste",
        "asustado"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-7",
       "unit": "ESP-I11-A",
       "fr": "Je (un garçon) suis fatigué.",
       "stem": "Yo … cansado.",
       "model": "Yo estoy cansado.",
       "answer": "estoy",
       "choices": [
        "estás",
        "es",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-5",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis fâché (Lucía).",
       "stem": "Estoy …, Lucía.",
       "model": "Estoy enfadado, Lucía.",
       "answer": "enfadado",
       "choices": [
        "enfadado",
        "triste",
        "enfadada"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      }
     ],
     [
      {
       "id": "ESP-I11-A-11",
       "unit": "ESP-I11-A",
       "fr": "Tu (une fille) es heureuse, Noah.",
       "stem": "Tú … contenta, Noah.",
       "model": "Tú estás contenta, Noah.",
       "answer": "estás",
       "choices": [
        "soy",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-10",
       "unit": "ESP-I11-A",
       "fr": "Je (un garçon) suis fâché.",
       "stem": "Yo … enfadado.",
       "model": "Yo estoy enfadado.",
       "answer": "estoy",
       "choices": [
        "es",
        "estoy",
        "estás"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-12",
       "unit": "ESP-I11-A",
       "fr": "Comment vas-tu, Hugo ?",
       "stem": "¿Cómo …, Hugo?",
       "model": "¿Cómo estás, Hugo?",
       "answer": "estás",
       "choices": [
        "tengo",
        "estoy",
        "estás"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-12",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis fatiguée (Hugo).",
       "stem": "Estoy …, Hugo.",
       "model": "Estoy cansada, Hugo.",
       "answer": "cansada",
       "choices": [
        "cansada",
        "triste",
        "cansado"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-11",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis heureux (Noah).",
       "stem": "Estoy …, Noah.",
       "model": "Estoy contento, Noah.",
       "answer": "contento",
       "choices": [
        "contento",
        "contenta",
        "triste"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-13",
       "unit": "ESP-I11-A",
       "fr": "Je (un garçon) suis calme.",
       "stem": "Yo … tranquilo.",
       "model": "Yo estoy tranquilo.",
       "answer": "estoy",
       "choices": [
        "estoy",
        "estás",
        "es"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-9",
       "unit": "ESP-I11-A",
       "fr": "Comment vas-tu, David ?",
       "stem": "¿Cómo …, David?",
       "model": "¿Cómo estás, David?",
       "answer": "estás",
       "choices": [
        "tengo",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-9",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis effrayé (David).",
       "stem": "Estoy …, David.",
       "model": "Estoy asustado, David.",
       "answer": "asustado",
       "choices": [
        "triste",
        "asustada",
        "asustado"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-10",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis fâchée (Maya).",
       "stem": "Estoy …, Maya.",
       "model": "Estoy enfadada, Maya.",
       "answer": "enfadada",
       "choices": [
        "triste",
        "enfadado",
        "enfadada"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-13",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis calme (Sofía).",
       "stem": "Estoy …, Sofía.",
       "model": "Estoy tranquilo, Sofía.",
       "answer": "tranquilo",
       "choices": [
        "triste",
        "tranquilo",
        "tranquila"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      }
     ],
     [
      {
       "id": "ESP-I12-A-R1",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis heureuse aujourd’hui.",
       "stem": "Hoy estoy ….",
       "model": "Hoy estoy contenta.",
       "answer": "contenta",
       "choices": [
        "cansada",
        "contento",
        "contenta"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-R1",
       "unit": "ESP-I11-A",
       "fr": "Je (garçon) suis content aujourd’hui.",
       "stem": "Hoy … contento.",
       "model": "Hoy estoy contento.",
       "answer": "estoy",
       "choices": [
        "es",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-R4",
       "unit": "ESP-I11-A",
       "fr": "Comment vas-tu aujourd’hui ?",
       "stem": "¿Cómo … hoy?",
       "model": "¿Cómo estás hoy?",
       "answer": "estás",
       "choices": [
        "estás",
        "es",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I11-A-R5",
       "unit": "ESP-I11-A",
       "fr": "Tu (garçon) es calme maintenant.",
       "stem": "Ahora … tranquilo.",
       "model": "Ahora estás tranquilo.",
       "answer": "estás",
       "choices": [
        "es",
        "estás",
        "estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-R3",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis calme maintenant.",
       "stem": "Ahora estoy ….",
       "model": "Ahora estoy tranquila.",
       "answer": "tranquila",
       "choices": [
        "tranquila",
        "enfadada",
        "tranquilo"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-R2",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis fatigué le soir.",
       "stem": "Por la noche estoy ….",
       "model": "Por la noche estoy cansado.",
       "answer": "cansado",
       "choices": [
        "cansado",
        "cansada",
        "contento"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I12-A-R5",
       "unit": "ESP-I12-A",
       "fr": "Je suis une fille et je suis fâchée.",
       "stem": "Estoy … ahora.",
       "model": "Estoy enfadada ahora.",
       "answer": "enfadada",
       "choices": [
        "tranquila",
        "enfadado",
        "enfadada"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-R3",
       "unit": "ESP-I11-A",
       "fr": "Je (fille) vais bien, merci.",
       "stem": "… bien, gracias.",
       "model": "Estoy bien, gracias.",
       "answer": "Estoy",
       "choices": [
        "Es",
        "Estás",
        "Estoy"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      },
      {
       "id": "ESP-I12-A-R4",
       "unit": "ESP-I12-A",
       "fr": "Je suis un garçon et je suis effrayé ; je ne veux pas entrer.",
       "stem": "Estoy …, no quiero entrar.",
       "model": "Estoy asustado, no quiero entrar.",
       "answer": "asustado",
       "choices": [
        "asustada",
        "contento",
        "asustado"
       ],
       "rule": "Certains adjectifs changent : contento/contenta. Triste reste le même."
      },
      {
       "id": "ESP-I11-A-R2",
       "unit": "ESP-I11-A",
       "fr": "Tu (fille) es fatiguée ce matin.",
       "stem": "Esta mañana … cansada.",
       "model": "Esta mañana estás cansada.",
       "answer": "estás",
       "choices": [
        "es",
        "estoy",
        "estás"
       ],
       "rule": "¿Cómo estás? demande comment tu vas. Estoy indique comment je me sens, estás comment tu te sens."
      }
     ]
    ]
   }
  },
  {
   "period": 2,
   "banks": {
    "S": [
     [
      {
       "id": "ESP-I22-S-4",
       "unit": "ESP-I22-S",
       "fr": "La cartable.",
       "stem": "… mochila.",
       "model": "La mochila.",
       "answer": "La",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-8",
       "unit": "ESP-I22-S",
       "fr": "Le chat.",
       "stem": "… gato.",
       "model": "El gato.",
       "answer": "El",
       "choices": [
        "Los",
        "La",
        "El"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-6",
       "unit": "ESP-I22-S",
       "fr": "La chaise.",
       "stem": "… silla.",
       "model": "La silla.",
       "answer": "La",
       "choices": [
        "Los",
        "La",
        "El"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-8",
       "unit": "ESP-I21-S",
       "fr": "Un chat.",
       "stem": "… gato.",
       "model": "Un gato.",
       "answer": "Un",
       "choices": [
        "Dos",
        "Un",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-6",
       "unit": "ESP-I21-S",
       "fr": "Une chaise.",
       "stem": "… silla.",
       "model": "Una silla.",
       "answer": "Una",
       "choices": [
        "Un",
        "Una",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-7",
       "unit": "ESP-I22-S",
       "fr": "Le chien.",
       "stem": "… perro.",
       "model": "El perro.",
       "answer": "El",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-5",
       "unit": "ESP-I22-S",
       "fr": "La table.",
       "stem": "… mesa.",
       "model": "La mesa.",
       "answer": "La",
       "choices": [
        "El",
        "La",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-4",
       "unit": "ESP-I21-S",
       "fr": "Une cartable.",
       "stem": "… mochila.",
       "model": "Una mochila.",
       "answer": "Una",
       "choices": [
        "Un",
        "Una",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-7",
       "unit": "ESP-I21-S",
       "fr": "Un chien.",
       "stem": "… perro.",
       "model": "Un perro.",
       "answer": "Un",
       "choices": [
        "Dos",
        "Un",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-5",
       "unit": "ESP-I21-S",
       "fr": "Une table.",
       "stem": "… mesa.",
       "model": "Una mesa.",
       "answer": "Una",
       "choices": [
        "Un",
        "Dos",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      }
     ],
     [
      {
       "id": "ESP-I22-S-11",
       "unit": "ESP-I22-S",
       "fr": "La brebis.",
       "stem": "… oveja.",
       "model": "La oveja.",
       "answer": "La",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-13",
       "unit": "ESP-I22-S",
       "fr": "La poire.",
       "stem": "… pera.",
       "model": "La pera.",
       "answer": "La",
       "choices": [
        "Los",
        "El",
        "La"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-11",
       "unit": "ESP-I21-S",
       "fr": "Une brebis.",
       "stem": "… oveja.",
       "model": "Una oveja.",
       "answer": "Una",
       "choices": [
        "Una",
        "Un",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-9",
       "unit": "ESP-I22-S",
       "fr": "Le oiseau.",
       "stem": "… pájaro.",
       "model": "El pájaro.",
       "answer": "El",
       "choices": [
        "Los",
        "El",
        "La"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-12",
       "unit": "ESP-I21-S",
       "fr": "Une pomme.",
       "stem": "… manzana.",
       "model": "Una manzana.",
       "answer": "Una",
       "choices": [
        "Dos",
        "Una",
        "Un"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-12",
       "unit": "ESP-I22-S",
       "fr": "La pomme.",
       "stem": "… manzana.",
       "model": "La manzana.",
       "answer": "La",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-10",
       "unit": "ESP-I21-S",
       "fr": "Une vache.",
       "stem": "… vaca.",
       "model": "Una vaca.",
       "answer": "Una",
       "choices": [
        "Una",
        "Dos",
        "Un"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-13",
       "unit": "ESP-I21-S",
       "fr": "Une poire.",
       "stem": "… pera.",
       "model": "Una pera.",
       "answer": "Una",
       "choices": [
        "Un",
        "Una",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-10",
       "unit": "ESP-I22-S",
       "fr": "La vache.",
       "stem": "… vaca.",
       "model": "La vaca.",
       "answer": "La",
       "choices": [
        "Los",
        "La",
        "El"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-9",
       "unit": "ESP-I21-S",
       "fr": "Un oiseau.",
       "stem": "… pájaro.",
       "model": "Un pájaro.",
       "answer": "Un",
       "choices": [
        "Una",
        "Dos",
        "Un"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      }
     ],
     [
      {
       "id": "ESP-I22-S-R1",
       "unit": "ESP-I22-S",
       "fr": "Le chien de ma sœur.",
       "stem": "… perro de mi hermana.",
       "model": "El perro de mi hermana.",
       "answer": "El",
       "choices": [
        "La",
        "Los",
        "El"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-R4",
       "unit": "ESP-I21-S",
       "fr": "Une maison bleue.",
       "stem": "… casa azul.",
       "model": "Una casa azul.",
       "answer": "Una",
       "choices": [
        "Un",
        "Dos",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-R4",
       "unit": "ESP-I22-S",
       "fr": "La maison de ma grand-mère.",
       "stem": "… casa de mi abuela.",
       "model": "La casa de mi abuela.",
       "answer": "La",
       "choices": [
        "Los",
        "La",
        "El"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I21-S-R5",
       "unit": "ESP-I21-S",
       "fr": "Un chat noir.",
       "stem": "… gato negro.",
       "model": "Un gato negro.",
       "answer": "Un",
       "choices": [
        "Un",
        "Una",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-R2",
       "unit": "ESP-I21-S",
       "fr": "Une pomme dans le panier.",
       "stem": "… manzana en la cesta.",
       "model": "Una manzana en la cesta.",
       "answer": "Una",
       "choices": [
        "Un",
        "Dos",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-R3",
       "unit": "ESP-I21-S",
       "fr": "Un crayon rouge.",
       "stem": "… lápiz rojo.",
       "model": "Un lápiz rojo.",
       "answer": "Un",
       "choices": [
        "Un",
        "Una",
        "Dos"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I21-S-R1",
       "unit": "ESP-I21-S",
       "fr": "Un chien dans le jardin.",
       "stem": "… perro en el jardín.",
       "model": "Un perro en el jardín.",
       "answer": "Un",
       "choices": [
        "Dos",
        "Un",
        "Una"
       ],
       "rule": "Un précède un mot masculin, una un mot féminin : un libro, una mesa."
      },
      {
       "id": "ESP-I22-S-R5",
       "unit": "ESP-I22-S",
       "fr": "Le livre bleu.",
       "stem": "… libro azul.",
       "model": "El libro azul.",
       "answer": "El",
       "choices": [
        "Los",
        "El",
        "La"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-R3",
       "unit": "ESP-I22-S",
       "fr": "Le cartable.",
       "stem": "… mochila.",
       "model": "La mochila.",
       "answer": "La",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      },
      {
       "id": "ESP-I22-S-R2",
       "unit": "ESP-I22-S",
       "fr": "La pomme rouge.",
       "stem": "… manzana roja.",
       "model": "La manzana roja.",
       "answer": "La",
       "choices": [
        "La",
        "El",
        "Los"
       ],
       "rule": "El accompagne les mots masculins ; la accompagne les mots féminins. Écoute les mots ensemble."
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-I22-A-6",
       "unit": "ESP-I22-A",
       "fr": "Les chaises sont au-dessus de la maison.",
       "stem": "Las sillas … encima de la casa.",
       "model": "Las sillas están encima de la casa.",
       "answer": "están",
       "choices": [
        "está",
        "están",
        "soy"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-4",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les cartables.",
       "stem": "… mochilas.",
       "model": "Las mochilas.",
       "answer": "Las",
       "choices": [
        "Los",
        "Las",
        "La"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-7",
       "unit": "ESP-I22-A",
       "fr": "Le chien est en dessous de la table.",
       "stem": "El perro … debajo de la mesa.",
       "model": "El perro está debajo de la mesa.",
       "answer": "está",
       "choices": [
        "está",
        "soy",
        "están"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-6",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les chaises.",
       "stem": "… sillas.",
       "model": "Las sillas.",
       "answer": "Las",
       "choices": [
        "Las",
        "La",
        "Los"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-5",
       "unit": "ESP-I22-A",
       "fr": "La table est devant la chaise.",
       "stem": "La mesa … delante de la silla.",
       "model": "La mesa está delante de la silla.",
       "answer": "está",
       "choices": [
        "están",
        "está",
        "soy"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-8",
       "unit": "ESP-I22-A",
       "fr": "Les chats sont près de la chaise.",
       "stem": "Los gatos … cerca de la silla.",
       "model": "Los gatos están cerca de la silla.",
       "answer": "están",
       "choices": [
        "está",
        "están",
        "soy"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-5",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les tables.",
       "stem": "… mesas.",
       "model": "Las mesas.",
       "answer": "Las",
       "choices": [
        "Los",
        "La",
        "Las"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-4",
       "unit": "ESP-I22-A",
       "fr": "Les cartables sont derrière la table.",
       "stem": "Las mochilas … detrás de la mesa.",
       "model": "Las mochilas están detrás de la mesa.",
       "answer": "están",
       "choices": [
        "soy",
        "están",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-8",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les chats.",
       "stem": "… gatos.",
       "model": "Los gatos.",
       "answer": "Los",
       "choices": [
        "Los",
        "Las",
        "El"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-7",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les chiens.",
       "stem": "… perros.",
       "model": "Los perros.",
       "answer": "Los",
       "choices": [
        "Las",
        "El",
        "Los"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      }
     ],
     [
      {
       "id": "ESP-I21-A-10",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les vaches.",
       "stem": "… vacas.",
       "model": "Las vacas.",
       "answer": "Las",
       "choices": [
        "La",
        "Las",
        "Los"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-9",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les oiseaus.",
       "stem": "… pájaros.",
       "model": "Los pájaros.",
       "answer": "Los",
       "choices": [
        "Las",
        "Los",
        "El"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-9",
       "unit": "ESP-I22-A",
       "fr": "Le oiseau est derrière la maison.",
       "stem": "El pájaro … detrás de la casa.",
       "model": "El pájaro está detrás de la casa.",
       "answer": "está",
       "choices": [
        "están",
        "soy",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-12",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les pommes.",
       "stem": "… manzanas.",
       "model": "Las manzanas.",
       "answer": "Las",
       "choices": [
        "Las",
        "Los",
        "La"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-11",
       "unit": "ESP-I22-A",
       "fr": "La brebis est au-dessus de la chaise.",
       "stem": "La oveja … encima de la silla.",
       "model": "La oveja está encima de la silla.",
       "answer": "está",
       "choices": [
        "soy",
        "están",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-11",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les brebis.",
       "stem": "… ovejas.",
       "model": "Las ovejas.",
       "answer": "Las",
       "choices": [
        "La",
        "Los",
        "Las"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-13",
       "unit": "ESP-I22-A",
       "fr": "La poire est près de la table.",
       "stem": "La pera … cerca de la mesa.",
       "model": "La pera está cerca de la mesa.",
       "answer": "está",
       "choices": [
        "está",
        "soy",
        "están"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-12",
       "unit": "ESP-I22-A",
       "fr": "Les pommes sont en dessous de la maison.",
       "stem": "Las manzanas … debajo de la casa.",
       "model": "Las manzanas están debajo de la casa.",
       "answer": "están",
       "choices": [
        "están",
        "soy",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I21-A-13",
       "unit": "ESP-I21-A",
       "fr": "Plusieurs : les poires.",
       "stem": "… peras.",
       "model": "Las peras.",
       "answer": "Las",
       "choices": [
        "Las",
        "La",
        "Los"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-10",
       "unit": "ESP-I22-A",
       "fr": "Les vaches sont devant la table.",
       "stem": "Las vacas … delante de la mesa.",
       "model": "Las vacas están delante de la mesa.",
       "answer": "están",
       "choices": [
        "está",
        "soy",
        "están"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      }
     ],
     [
      {
       "id": "ESP-I21-A-R3",
       "unit": "ESP-I21-A",
       "fr": "Les crayons bleus.",
       "stem": "… lápices azules.",
       "model": "Los lápices azules.",
       "answer": "Los",
       "choices": [
        "Las",
        "Los",
        "El"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-R5",
       "unit": "ESP-I21-A",
       "fr": "Les livres de mon frère.",
       "stem": "… libros de mi hermano.",
       "model": "Los libros de mi hermano.",
       "answer": "Los",
       "choices": [
        "Las",
        "Los",
        "El"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-R1",
       "unit": "ESP-I21-A",
       "fr": "Les chiens noirs.",
       "stem": "… perros negros.",
       "model": "Los perros negros.",
       "answer": "Los",
       "choices": [
        "Las",
        "Los",
        "El"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-R2",
       "unit": "ESP-I21-A",
       "fr": "Les pommes rouges.",
       "stem": "… manzanas rojas.",
       "model": "Las manzanas rojas.",
       "answer": "Las",
       "choices": [
        "La",
        "Las",
        "Los"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I21-A-R4",
       "unit": "ESP-I21-A",
       "fr": "Les maisons blanches.",
       "stem": "… casas blancas.",
       "model": "Las casas blancas.",
       "answer": "Las",
       "choices": [
        "Los",
        "Las",
        "La"
       ],
       "rule": "Au pluriel, el devient los et la devient las. Certains mots changent aussi, comme lápiz/lápices."
      },
      {
       "id": "ESP-I22-A-R2",
       "unit": "ESP-I22-A",
       "fr": "Les livres sont sur la table.",
       "stem": "Los libros … encima de la mesa.",
       "model": "Los libros están encima de la mesa.",
       "answer": "están",
       "choices": [
        "está",
        "están",
        "es"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-R3",
       "unit": "ESP-I22-A",
       "fr": "Le cartable est près de la porte.",
       "stem": "La mochila … cerca de la puerta.",
       "model": "La mochila está cerca de la puerta.",
       "answer": "está",
       "choices": [
        "es",
        "están",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-R4",
       "unit": "ESP-I22-A",
       "fr": "Les crayons sont devant le cahier.",
       "stem": "Los lápices … delante del cuaderno.",
       "model": "Los lápices están delante del cuaderno.",
       "answer": "están",
       "choices": [
        "están",
        "es",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-R1",
       "unit": "ESP-I22-A",
       "fr": "Le chat est sous la chaise.",
       "stem": "El gato … debajo de la silla.",
       "model": "El gato está debajo de la silla.",
       "answer": "está",
       "choices": [
        "está",
        "están",
        "es"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      },
      {
       "id": "ESP-I22-A-R5",
       "unit": "ESP-I22-A",
       "fr": "La chaise est derrière la table.",
       "stem": "La silla … detrás de la mesa.",
       "model": "La silla está detrás de la mesa.",
       "answer": "está",
       "choices": [
        "están",
        "es",
        "está"
       ],
       "rule": "Estar situe un objet ou un animal : está pour un objet ; están pour plusieurs."
      }
     ]
    ]
   }
  },
  {
   "period": 3,
   "banks": {
    "S": [
     [
      {
       "id": "ESP-I32-S-6",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas sauter.",
       "stem": "… saltar.",
       "model": "No me gusta saltar.",
       "answer": "No me gusta",
       "choices": [
        "Tengo",
        "Me gusta",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-6",
       "unit": "ESP-I31-S",
       "fr": "Le samedi, je dessine.",
       "stem": "El sábado ….",
       "model": "El sábado dibujo.",
       "answer": "dibujo",
       "choices": [
        "canto",
        "dibujo",
        "juego"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-4",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas la natation.",
       "stem": "… la natación.",
       "model": "No me gusta la natación.",
       "answer": "No me gusta",
       "choices": [
        "No me gusta",
        "Me gusta",
        "Tengo"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-8",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas dessiner.",
       "stem": "… dibujar.",
       "model": "No me gusta dibujar.",
       "answer": "No me gusta",
       "choices": [
        "Tengo",
        "No me gusta",
        "Me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-4",
       "unit": "ESP-I31-S",
       "fr": "Le jeudi, je dîne.",
       "stem": "El jueves ….",
       "model": "El jueves ceno.",
       "answer": "ceno",
       "choices": [
        "dibujo",
        "ceno",
        "como"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-5",
       "unit": "ESP-I31-S",
       "fr": "Le vendredi, je mange.",
       "stem": "El viernes ….",
       "model": "El viernes como.",
       "answer": "como",
       "choices": [
        "dibujo",
        "como",
        "canto"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-5",
       "unit": "ESP-I32-S",
       "fr": "J’aime courir.",
       "stem": "… correr.",
       "model": "Me gusta correr.",
       "answer": "Me gusta",
       "choices": [
        "Tengo",
        "Me gusta",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-7",
       "unit": "ESP-I32-S",
       "fr": "J’aime danser.",
       "stem": "… bailar.",
       "model": "Me gusta bailar.",
       "answer": "Me gusta",
       "choices": [
        "Tengo",
        "No me gusta",
        "Me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-8",
       "unit": "ESP-I31-S",
       "fr": "Le mardi, je joue.",
       "stem": "El martes ….",
       "model": "El martes juego.",
       "answer": "juego",
       "choices": [
        "juego",
        "leo",
        "desayuno"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-7",
       "unit": "ESP-I31-S",
       "fr": "Le dimanche, je chante.",
       "stem": "El domingo ….",
       "model": "El domingo canto.",
       "answer": "canto",
       "choices": [
        "canto",
        "juego",
        "leo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      }
     ],
     [
      {
       "id": "ESP-I31-S-9",
       "unit": "ESP-I31-S",
       "fr": "Le mercredi, je lis.",
       "stem": "El miércoles ….",
       "model": "El miércoles leo.",
       "answer": "leo",
       "choices": [
        "ceno",
        "leo",
        "desayuno"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-13",
       "unit": "ESP-I31-S",
       "fr": "Le dimanche, je dessine.",
       "stem": "El domingo ….",
       "model": "El domingo dibujo.",
       "answer": "dibujo",
       "choices": [
        "canto",
        "dibujo",
        "juego"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-12",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas le fromage.",
       "stem": "… el queso.",
       "model": "No me gusta el queso.",
       "answer": "No me gusta",
       "choices": [
        "Tengo",
        "Me gusta",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-13",
       "unit": "ESP-I32-S",
       "fr": "J’aime la pomme.",
       "stem": "… la manzana.",
       "model": "Me gusta la manzana.",
       "answer": "Me gusta",
       "choices": [
        "No me gusta",
        "Me gusta",
        "Tengo"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-11",
       "unit": "ESP-I32-S",
       "fr": "J’aime le pain.",
       "stem": "… el pan.",
       "model": "Me gusta el pan.",
       "answer": "Me gusta",
       "choices": [
        "Me gusta",
        "No me gusta",
        "Tengo"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-9",
       "unit": "ESP-I32-S",
       "fr": "J’aime lire.",
       "stem": "… leer.",
       "model": "Me gusta leer.",
       "answer": "Me gusta",
       "choices": [
        "Me gusta",
        "Tengo",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-10",
       "unit": "ESP-I31-S",
       "fr": "Le jeudi, je prends mon petit-déjeuner.",
       "stem": "El jueves ….",
       "model": "El jueves desayuno.",
       "answer": "desayuno",
       "choices": [
        "como",
        "desayuno",
        "ceno"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-12",
       "unit": "ESP-I31-S",
       "fr": "Le samedi, je mange.",
       "stem": "El sábado ….",
       "model": "El sábado como.",
       "answer": "como",
       "choices": [
        "como",
        "canto",
        "dibujo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-11",
       "unit": "ESP-I31-S",
       "fr": "Le vendredi, je dîne.",
       "stem": "El viernes ….",
       "model": "El viernes ceno.",
       "answer": "ceno",
       "choices": [
        "dibujo",
        "como",
        "ceno"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-10",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas chanter.",
       "stem": "… cantar.",
       "model": "No me gusta cantar.",
       "answer": "No me gusta",
       "choices": [
        "No me gusta",
        "Tengo",
        "Me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      }
     ],
     [
      {
       "id": "ESP-I32-S-R1",
       "unit": "ESP-I32-S",
       "fr": "J’aime jouer au basket.",
       "stem": "… jugar al baloncesto.",
       "model": "Me gusta jugar al baloncesto.",
       "answer": "Me gusta",
       "choices": [
        "No me gusta",
        "Me gusta",
        "Tengo"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-R4",
       "unit": "ESP-I31-S",
       "fr": "Je dessine une maison.",
       "stem": "… una casa.",
       "model": "Dibujo una casa.",
       "answer": "Dibujo",
       "choices": [
        "Ceno",
        "Juego",
        "Dibujo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I31-S-R5",
       "unit": "ESP-I31-S",
       "fr": "Le samedi, je chante.",
       "stem": "El sábado ….",
       "model": "El sábado canto.",
       "answer": "canto",
       "choices": [
        "canto",
        "como",
        "leo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-R3",
       "unit": "ESP-I32-S",
       "fr": "J’aime lire le soir.",
       "stem": "… leer por la noche.",
       "model": "Me gusta leer por la noche.",
       "answer": "Me gusta",
       "choices": [
        "Tengo",
        "Me gusta",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-R1",
       "unit": "ESP-I31-S",
       "fr": "Aujourd’hui, je lis un livre.",
       "stem": "Hoy … un libro.",
       "model": "Hoy leo un libro.",
       "answer": "leo",
       "choices": [
        "canto",
        "juego",
        "leo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-R5",
       "unit": "ESP-I32-S",
       "fr": "J’aime dessiner avec mon frère.",
       "stem": "… dibujar con mi hermano.",
       "model": "Me gusta dibujar con mi hermano.",
       "answer": "Me gusta",
       "choices": [
        "Tengo",
        "Me gusta",
        "No me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I32-S-R4",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas le fromage au goûter.",
       "stem": "… el queso para merendar.",
       "model": "No me gusta el queso para merendar.",
       "answer": "No me gusta",
       "choices": [
        "No me gusta",
        "Tengo",
        "Me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-R3",
       "unit": "ESP-I31-S",
       "fr": "Le matin, je prends mon petit-déjeuner.",
       "stem": "Por la mañana ….",
       "model": "Por la mañana desayuno.",
       "answer": "desayuno",
       "choices": [
        "canto",
        "ceno",
        "desayuno"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      },
      {
       "id": "ESP-I32-S-R2",
       "unit": "ESP-I32-S",
       "fr": "Je n’aime pas courir le matin.",
       "stem": "… correr por la mañana.",
       "model": "No me gusta correr por la mañana.",
       "answer": "No me gusta",
       "choices": [
        "Tengo",
        "No me gusta",
        "Me gusta"
       ],
       "rule": "Me gusta exprime un goût ; No me gusta exprime le contraire."
      },
      {
       "id": "ESP-I31-S-R2",
       "unit": "ESP-I31-S",
       "fr": "Le soir, je dîne avec ma famille.",
       "stem": "Por la noche … con mi familia.",
       "model": "Por la noche ceno con mi familia.",
       "answer": "ceno",
       "choices": [
        "dibujo",
        "ceno",
        "leo"
       ],
       "rule": "Pour parler de moi, j’écoute des formes telles que juego, leo, desayuno."
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-I31-A-6",
       "unit": "ESP-I31-A",
       "fr": "Le dimanche, tu dessines.",
       "stem": "Tú … el domingo.",
       "model": "Tú dibujas el domingo.",
       "answer": "dibujas",
       "choices": [
        "canto",
        "dibujo",
        "dibujas"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-4",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les pommes.",
       "stem": "No me … las manzanas.",
       "model": "No me gustan las manzanas.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "tengo",
        "gusta"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-7",
       "unit": "ESP-I31-A",
       "fr": "Le lundi, je chante.",
       "stem": "Yo … el lunes.",
       "model": "Yo canto el lunes.",
       "answer": "canto",
       "choices": [
        "cantas",
        "juego",
        "canto"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-5",
       "unit": "ESP-I32-A",
       "fr": "J’aime les chats.",
       "stem": "Me … los gatos.",
       "model": "Me gustan los gatos.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "tengo",
        "gusta"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-5",
       "unit": "ESP-I31-A",
       "fr": "Le samedi, je mange.",
       "stem": "Yo … el sábado.",
       "model": "Yo como el sábado.",
       "answer": "como",
       "choices": [
        "dibujo",
        "comes",
        "como"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-8",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les chaises.",
       "stem": "No me … las sillas.",
       "model": "No me gustan las sillas.",
       "answer": "gustan",
       "choices": [
        "tengo",
        "gustan",
        "gusta"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I32-A-6",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les poires.",
       "stem": "No me … las peras.",
       "model": "No me gustan las peras.",
       "answer": "gustan",
       "choices": [
        "tengo",
        "gusta",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-4",
       "unit": "ESP-I31-A",
       "fr": "Le vendredi, tu dînes.",
       "stem": "Tú … el viernes.",
       "model": "Tú cenas el viernes.",
       "answer": "cenas",
       "choices": [
        "como",
        "cenas",
        "ceno"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-7",
       "unit": "ESP-I32-A",
       "fr": "J’aime les chaussures.",
       "stem": "Me … los zapatos.",
       "model": "Me gustan los zapatos.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "tengo",
        "gusta"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-8",
       "unit": "ESP-I31-A",
       "fr": "Le mercredi, tu joues.",
       "stem": "Tú … el miércoles.",
       "model": "Tú juegas el miércoles.",
       "answer": "juegas",
       "choices": [
        "juegas",
        "juego",
        "leo"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      }
     ],
     [
      {
       "id": "ESP-I32-A-9",
       "unit": "ESP-I32-A",
       "fr": "J’aime les cahiers.",
       "stem": "Me … los cuadernos.",
       "model": "Me gustan los cuadernos.",
       "answer": "gustan",
       "choices": [
        "gusta",
        "gustan",
        "tengo"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I32-A-12",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les tee-shirts.",
       "stem": "No me … las camisetas.",
       "model": "No me gustan las camisetas.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "tengo",
        "gusta"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I32-A-10",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les brebis.",
       "stem": "No me … las ovejas.",
       "model": "No me gustan las ovejas.",
       "answer": "gustan",
       "choices": [
        "tengo",
        "gusta",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-11",
       "unit": "ESP-I31-A",
       "fr": "Le samedi, je dîne.",
       "stem": "Yo … el sábado.",
       "model": "Yo ceno el sábado.",
       "answer": "ceno",
       "choices": [
        "como",
        "cenas",
        "ceno"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I31-A-13",
       "unit": "ESP-I31-A",
       "fr": "Le lundi, je dessine.",
       "stem": "Yo … el lunes.",
       "model": "Yo dibujo el lunes.",
       "answer": "dibujo",
       "choices": [
        "dibujo",
        "dibujas",
        "canto"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-13",
       "unit": "ESP-I32-A",
       "fr": "J’aime les crayons.",
       "stem": "Me … los lápices.",
       "model": "Me gustan los lápices.",
       "answer": "gustan",
       "choices": [
        "gusta",
        "tengo",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-9",
       "unit": "ESP-I31-A",
       "fr": "Le jeudi, je lis.",
       "stem": "Yo … el jueves.",
       "model": "Yo leo el jueves.",
       "answer": "leo",
       "choices": [
        "lees",
        "leo",
        "desayuno"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I31-A-10",
       "unit": "ESP-I31-A",
       "fr": "Le vendredi, tu prends ton petit-déjeuner.",
       "stem": "Tú … el viernes.",
       "model": "Tú desayunas el viernes.",
       "answer": "desayunas",
       "choices": [
        "desayunas",
        "desayuno",
        "ceno"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-11",
       "unit": "ESP-I32-A",
       "fr": "J’aime les oiseaux.",
       "stem": "Me … los pájaros.",
       "model": "Me gustan los pájaros.",
       "answer": "gustan",
       "choices": [
        "tengo",
        "gusta",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-12",
       "unit": "ESP-I31-A",
       "fr": "Le dimanche, tu manges.",
       "stem": "Tú … el domingo.",
       "model": "Tú comes el domingo.",
       "answer": "comes",
       "choices": [
        "comes",
        "dibujo",
        "como"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      }
     ],
     [
      {
       "id": "ESP-I31-A-R4",
       "unit": "ESP-I31-A",
       "fr": "Moi, je chante dans ma chambre.",
       "stem": "Yo … en mi habitación.",
       "model": "Yo canto en mi habitación.",
       "answer": "canto",
       "choices": [
        "como",
        "canto",
        "cantas"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-R5",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les livres trop longs.",
       "stem": "No me … los libros muy largos.",
       "model": "No me gustan los libros muy largos.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "gusta",
        "tengo"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I32-A-R3",
       "unit": "ESP-I32-A",
       "fr": "Je n’aime pas les chaussures noires.",
       "stem": "No me … los zapatos negros.",
       "model": "No me gustan los zapatos negros.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "gusta",
        "tengo"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-R1",
       "unit": "ESP-I31-A",
       "fr": "Moi, je lis un conte.",
       "stem": "Yo … un cuento.",
       "model": "Yo leo un cuento.",
       "answer": "leo",
       "choices": [
        "lees",
        "juego",
        "leo"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-R4",
       "unit": "ESP-I32-A",
       "fr": "J’aime dessiner le samedi.",
       "stem": "Me … dibujar el sábado.",
       "model": "Me gusta dibujar el sábado.",
       "answer": "gusta",
       "choices": [
        "gusta",
        "tengo",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-R2",
       "unit": "ESP-I31-A",
       "fr": "Toi, tu dessines un chat.",
       "stem": "Tú … un gato.",
       "model": "Tú dibujas un gato.",
       "answer": "dibujas",
       "choices": [
        "cenas",
        "dibujo",
        "dibujas"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-R1",
       "unit": "ESP-I32-A",
       "fr": "J’aime les pommes rouges.",
       "stem": "Me … las manzanas rojas.",
       "model": "Me gustan las manzanas rojas.",
       "answer": "gustan",
       "choices": [
        "gustan",
        "gusta",
        "tengo"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-R3",
       "unit": "ESP-I31-A",
       "fr": "Toi, tu joues le samedi.",
       "stem": "Tú … el sábado.",
       "model": "Tú juegas el sábado.",
       "answer": "juegas",
       "choices": [
        "juegas",
        "lees",
        "juego"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      },
      {
       "id": "ESP-I32-A-R2",
       "unit": "ESP-I32-A",
       "fr": "J’aime le fromage.",
       "stem": "Me … el queso.",
       "model": "Me gusta el queso.",
       "answer": "gusta",
       "choices": [
        "tengo",
        "gusta",
        "gustan"
       ],
       "rule": "Me gusta le singulier ou une action ; me gustan les choses au pluriel."
      },
      {
       "id": "ESP-I31-A-R5",
       "unit": "ESP-I31-A",
       "fr": "Toi, tu manges une pomme.",
       "stem": "Tú … una manzana.",
       "model": "Tú comes una manzana.",
       "answer": "comes",
       "choices": [
        "como",
        "juegas",
        "comes"
       ],
       "rule": "Yo juego, tú juegas. Les formes changent selon la personne ; écoute d’abord."
      }
     ]
    ]
   }
  },
  {
   "period": 4,
   "banks": {
    "S": [
     [
      {
       "id": "ESP-I42-S-7",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais du riz, s’il te plaît.",
       "stem": "Quiero arroz, ….",
       "model": "Quiero arroz, por favor.",
       "answer": "por favor",
       "choices": [
        "hasta luego",
        "de nada",
        "por favor"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-6",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais du fromage, s’il te plaît.",
       "stem": "… queso, por favor.",
       "model": "Quiero queso, por favor.",
       "answer": "Quiero",
       "choices": [
        "Tengo",
        "Soy",
        "Quiero"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-8",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais du poulet, s’il te plaît.",
       "stem": "… pollo, por favor.",
       "model": "Quiero pollo, por favor.",
       "answer": "Quiero",
       "choices": [
        "Soy",
        "Tengo",
        "Quiero"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-7",
       "unit": "ESP-I41-S",
       "fr": "Je vais en métro vers la place.",
       "stem": "Voy … metro hacia la plaza.",
       "model": "Voy en metro hacia la plaza.",
       "answer": "en",
       "choices": [
        "de",
        "en",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-8",
       "unit": "ESP-I41-S",
       "fr": "Je vais en bus vers le musée.",
       "stem": "Voy … autobús hacia el museo.",
       "model": "Voy en autobús hacia el museo.",
       "answer": "en",
       "choices": [
        "en",
        "de",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-6",
       "unit": "ESP-I41-S",
       "fr": "Je vais en vélo vers la boulangerie.",
       "stem": "Voy … bicicleta hacia la panadería.",
       "model": "Voy en bicicleta hacia la panadería.",
       "answer": "en",
       "choices": [
        "de",
        "en",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-5",
       "unit": "ESP-I41-S",
       "fr": "Je vais à pied vers le magasin.",
       "stem": "Voy … hacia la tienda.",
       "model": "Voy a pie hacia la tienda.",
       "answer": "a pie",
       "choices": [
        "de pie",
        "a pie",
        "en pie"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-4",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais un jus, s’il te plaît.",
       "stem": "… un zumo, por favor.",
       "model": "Quiero un zumo, por favor.",
       "answer": "Quiero",
       "choices": [
        "Soy",
        "Tengo",
        "Quiero"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-5",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais une soupe, s’il te plaît.",
       "stem": "Quiero una sopa, ….",
       "model": "Quiero una sopa, por favor.",
       "answer": "por favor",
       "choices": [
        "hasta luego",
        "de nada",
        "por favor"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-4",
       "unit": "ESP-I41-S",
       "fr": "Je vais en bateau vers l’hôpital.",
       "stem": "Voy … barco hacia el hospital.",
       "model": "Voy en barco hacia el hospital.",
       "answer": "en",
       "choices": [
        "de",
        "a",
        "en"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      }
     ],
     [
      {
       "id": "ESP-I42-S-13",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais un dessert, s’il te plaît.",
       "stem": "Quiero un postre, ….",
       "model": "Quiero un postre, por favor.",
       "answer": "por favor",
       "choices": [
        "por favor",
        "hasta luego",
        "de nada"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-9",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais une salade, s’il te plaît.",
       "stem": "Quiero una ensalada, ….",
       "model": "Quiero una ensalada, por favor.",
       "answer": "por favor",
       "choices": [
        "hasta luego",
        "de nada",
        "por favor"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-11",
       "unit": "ESP-I41-S",
       "fr": "Je vais en bateau vers le parc.",
       "stem": "Voy … barco hacia el parque.",
       "model": "Voy en barco hacia el parque.",
       "answer": "en",
       "choices": [
        "en",
        "de",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-11",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais deux œufs, s’il te plaît.",
       "stem": "Quiero dos huevos, ….",
       "model": "Quiero dos huevos, por favor.",
       "answer": "por favor",
       "choices": [
        "de nada",
        "por favor",
        "hasta luego"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-10",
       "unit": "ESP-I41-S",
       "fr": "Je vais en avion vers la rue.",
       "stem": "Voy … avión hacia la calle.",
       "model": "Voy en avión hacia la calle.",
       "answer": "en",
       "choices": [
        "en",
        "de",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-10",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais quatre bananes, s’il te plaît.",
       "stem": "… cuatro plátanos, por favor.",
       "model": "Quiero cuatro plátanos, por favor.",
       "answer": "Quiero",
       "choices": [
        "Soy",
        "Tengo",
        "Quiero"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-12",
       "unit": "ESP-I41-S",
       "fr": "Je vais en voiture vers la bibliothèque.",
       "stem": "Voy … coche hacia la biblioteca.",
       "model": "Voy en coche hacia la biblioteca.",
       "answer": "en",
       "choices": [
        "en",
        "de",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-12",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais trois carottes, s’il te plaît.",
       "stem": "… tres zanahorias, por favor.",
       "model": "Quiero tres zanahorias, por favor.",
       "answer": "Quiero",
       "choices": [
        "Tengo",
        "Soy",
        "Quiero"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-13",
       "unit": "ESP-I41-S",
       "fr": "Je vais à pied vers l’école.",
       "stem": "Voy … hacia el colegio.",
       "model": "Voy a pie hacia el colegio.",
       "answer": "a pie",
       "choices": [
        "de pie",
        "en pie",
        "a pie"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-9",
       "unit": "ESP-I41-S",
       "fr": "Je vais à pied vers le cinéma.",
       "stem": "Voy … hacia el cine.",
       "model": "Voy a pie hacia el cine.",
       "answer": "a pie",
       "choices": [
        "a pie",
        "en pie",
        "de pie"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      }
     ],
     [
      {
       "id": "ESP-I42-S-R3",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais une pomme rouge, s’il te plaît.",
       "stem": "… una manzana roja, por favor.",
       "model": "Quiero una manzana roja, por favor.",
       "answer": "Quiero",
       "choices": [
        "Tengo",
        "Quiero",
        "Soy"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-R2",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais du pain, s’il te plaît.",
       "stem": "Quiero pan, ….",
       "model": "Quiero pan, por favor.",
       "answer": "por favor",
       "choices": [
        "adiós",
        "por favor",
        "hola"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-R4",
       "unit": "ESP-I41-S",
       "fr": "Je vais à la bibliothèque à pied.",
       "stem": "Voy … a la biblioteca.",
       "model": "Voy a pie a la biblioteca.",
       "answer": "a pie",
       "choices": [
        "a pie",
        "en pie",
        "de pie"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-R5",
       "unit": "ESP-I41-S",
       "fr": "Je vais au marché en voiture.",
       "stem": "Voy … coche al mercado.",
       "model": "Voy en coche al mercado.",
       "answer": "en",
       "choices": [
        "en",
        "de",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-R1",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais un verre d’eau, s’il te plaît.",
       "stem": "… un vaso de agua, por favor.",
       "model": "Quiero un vaso de agua, por favor.",
       "answer": "Quiero",
       "choices": [
        "Quiero",
        "Tengo",
        "Soy"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I42-S-R4",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais deux jus, s’il te plaît.",
       "stem": "Quiero dos zumos, ….",
       "model": "Quiero dos zumos, por favor.",
       "answer": "por favor",
       "choices": [
        "adiós",
        "de nada",
        "por favor"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-R1",
       "unit": "ESP-I41-S",
       "fr": "Je vais à l’école en bus.",
       "stem": "Voy … autobús al colegio.",
       "model": "Voy en autobús al colegio.",
       "answer": "en",
       "choices": [
        "de",
        "en",
        "a"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I41-S-R3",
       "unit": "ESP-I41-S",
       "fr": "Je vais au musée en train.",
       "stem": "Voy … tren al museo.",
       "model": "Voy en tren al museo.",
       "answer": "en",
       "choices": [
        "a",
        "de",
        "en"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      },
      {
       "id": "ESP-I42-S-R5",
       "unit": "ESP-I42-S",
       "fr": "Je voudrais une soupe chaude, s’il te plaît.",
       "stem": "… una sopa caliente, por favor.",
       "model": "Quiero una sopa caliente, por favor.",
       "answer": "Quiero",
       "choices": [
        "Tengo",
        "Quiero",
        "Soy"
       ],
       "rule": "Quiero indique ce que je voudrais. Por favor permet de demander poliment."
      },
      {
       "id": "ESP-I41-S-R2",
       "unit": "ESP-I41-S",
       "fr": "Je vais au parc à pied.",
       "stem": "Voy … al parque.",
       "model": "Voy a pie al parque.",
       "answer": "a pie",
       "choices": [
        "a pie",
        "en pie",
        "de pie"
       ],
       "rule": "Voy : je vais. En accompagne certains transports, a pie signifie à pied."
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-I42-A-5",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte la table ?",
       "stem": "¿Cuánto … la mesa?",
       "model": "¿Cuánto cuesta la mesa?",
       "answer": "cuesta",
       "choices": [
        "cuesta",
        "cuestan",
        "gusta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-5",
       "unit": "ESP-I41-A",
       "fr": "Il y a un magasin ici.",
       "stem": "Aquí … una tienda.",
       "model": "Aquí hay una tienda.",
       "answer": "hay",
       "choices": [
        "tengo",
        "está",
        "hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-4",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les cartables ?",
       "stem": "¿Cuánto … las mochilas?",
       "model": "¿Cuánto cuestan las mochilas?",
       "answer": "cuestan",
       "choices": [
        "cuestan",
        "gusta",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-8",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les chats ?",
       "stem": "¿Cuánto … los gatos?",
       "model": "¿Cuánto cuestan los gatos?",
       "answer": "cuestan",
       "choices": [
        "gusta",
        "cuesta",
        "cuestan"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-7",
       "unit": "ESP-I41-A",
       "fr": "Il y a une place ici.",
       "stem": "Aquí … una plaza.",
       "model": "Aquí hay una plaza.",
       "answer": "hay",
       "choices": [
        "hay",
        "está",
        "tengo"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-8",
       "unit": "ESP-I41-A",
       "fr": "Le musée est près du parc.",
       "stem": "El museo … cerca del parque.",
       "model": "El museo está cerca del parque.",
       "answer": "está",
       "choices": [
        "está",
        "soy",
        "hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-6",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les chaises ?",
       "stem": "¿Cuánto … las sillas?",
       "model": "¿Cuánto cuestan las sillas?",
       "answer": "cuestan",
       "choices": [
        "cuestan",
        "cuesta",
        "gusta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-4",
       "unit": "ESP-I41-A",
       "fr": "L’hôpital est près du parc.",
       "stem": "El hospital … cerca del parque.",
       "model": "El hospital está cerca del parque.",
       "answer": "está",
       "choices": [
        "hay",
        "está",
        "soy"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-6",
       "unit": "ESP-I41-A",
       "fr": "La boulangerie est près du parc.",
       "stem": "La panadería … cerca del parque.",
       "model": "La panadería está cerca del parque.",
       "answer": "está",
       "choices": [
        "soy",
        "está",
        "hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-7",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte le chien ?",
       "stem": "¿Cuánto … el perro?",
       "model": "¿Cuánto cuesta el perro?",
       "answer": "cuesta",
       "choices": [
        "cuestan",
        "gusta",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      }
     ],
     [
      {
       "id": "ESP-I41-A-10",
       "unit": "ESP-I41-A",
       "fr": "La rue est près du parc.",
       "stem": "La calle … cerca del parque.",
       "model": "La calle está cerca del parque.",
       "answer": "está",
       "choices": [
        "hay",
        "está",
        "soy"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-11",
       "unit": "ESP-I41-A",
       "fr": "Il y a un parc là-bas.",
       "stem": "Allí … un parque.",
       "model": "Allí hay un parque.",
       "answer": "hay",
       "choices": [
        "hay",
        "está",
        "tengo"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-10",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les vaches ?",
       "stem": "¿Cuánto … las vacas?",
       "model": "¿Cuánto cuestan las vacas?",
       "answer": "cuestan",
       "choices": [
        "gusta",
        "cuestan",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-13",
       "unit": "ESP-I41-A",
       "fr": "Il y a une école là-bas.",
       "stem": "Allí … un colegio.",
       "model": "Allí hay un colegio.",
       "answer": "hay",
       "choices": [
        "está",
        "hay",
        "tengo"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-11",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte la brebis ?",
       "stem": "¿Cuánto … la oveja?",
       "model": "¿Cuánto cuesta la oveja?",
       "answer": "cuesta",
       "choices": [
        "gusta",
        "cuesta",
        "cuestan"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-9",
       "unit": "ESP-I41-A",
       "fr": "Il y a un cinéma ici.",
       "stem": "Aquí … un cine.",
       "model": "Aquí hay un cine.",
       "answer": "hay",
       "choices": [
        "tengo",
        "hay",
        "está"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-13",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte la poire ?",
       "stem": "¿Cuánto … la pera?",
       "model": "¿Cuánto cuesta la pera?",
       "answer": "cuesta",
       "choices": [
        "gusta",
        "cuestan",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-9",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte le oiseau ?",
       "stem": "¿Cuánto … el pájaro?",
       "model": "¿Cuánto cuesta el pájaro?",
       "answer": "cuesta",
       "choices": [
        "cuestan",
        "gusta",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-12",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les pommes ?",
       "stem": "¿Cuánto … las manzanas?",
       "model": "¿Cuánto cuestan las manzanas?",
       "answer": "cuestan",
       "choices": [
        "cuesta",
        "cuestan",
        "gusta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-12",
       "unit": "ESP-I41-A",
       "fr": "La bibliothèque est près de la gare.",
       "stem": "La biblioteca … cerca de la estación.",
       "model": "La biblioteca está cerca de la estación.",
       "answer": "está",
       "choices": [
        "está",
        "soy",
        "hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      }
     ],
     [
      {
       "id": "ESP-I41-A-R4",
       "unit": "ESP-I41-A",
       "fr": "Le marché se trouve derrière la place.",
       "stem": "El mercado … detrás de la plaza.",
       "model": "El mercado está detrás de la plaza.",
       "answer": "está",
       "choices": [
        "están",
        "hay",
        "está"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-R2",
       "unit": "ESP-I41-A",
       "fr": "Le cinéma est près de l’école.",
       "stem": "El cine … cerca del colegio.",
       "model": "El cine está cerca del colegio.",
       "answer": "está",
       "choices": [
        "están",
        "hay",
        "está"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-R5",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte ce jus ?",
       "stem": "¿Cuánto … este zumo?",
       "model": "¿Cuánto cuesta este zumo?",
       "answer": "cuesta",
       "choices": [
        "cuesta",
        "cuestan",
        "quiero"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-R1",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte la pomme rouge ?",
       "stem": "¿Cuánto … la manzana roja?",
       "model": "¿Cuánto cuesta la manzana roja?",
       "answer": "cuesta",
       "choices": [
        "cuestan",
        "quiero",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I41-A-R5",
       "unit": "ESP-I41-A",
       "fr": "Il y a deux magasins dans la rue.",
       "stem": "… dos tiendas en la calle.",
       "model": "Hay dos tiendas en la calle.",
       "answer": "Hay",
       "choices": [
        "Hay",
        "Están",
        "Está"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-R1",
       "unit": "ESP-I41-A",
       "fr": "Il y a un parc dans ma ville.",
       "stem": "… un parque en mi ciudad.",
       "model": "Hay un parque en mi ciudad.",
       "answer": "Hay",
       "choices": [
        "Están",
        "Está",
        "Hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I41-A-R3",
       "unit": "ESP-I41-A",
       "fr": "Il y a une bibliothèque ici.",
       "stem": "… una biblioteca aquí.",
       "model": "Hay una biblioteca aquí.",
       "answer": "Hay",
       "choices": [
        "Está",
        "Están",
        "Hay"
       ],
       "rule": "Hay présente ce qui existe ; está indique où se trouve un lieu déjà identifié."
      },
      {
       "id": "ESP-I42-A-R2",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les deux livres ?",
       "stem": "¿Cuánto … los dos libros?",
       "model": "¿Cuánto cuestan los dos libros?",
       "answer": "cuestan",
       "choices": [
        "cuesta",
        "cuestan",
        "quiero"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-R3",
       "unit": "ESP-I42-A",
       "fr": "Combien coûte le crayon bleu ?",
       "stem": "¿Cuánto … el lápiz azul?",
       "model": "¿Cuánto cuesta el lápiz azul?",
       "answer": "cuesta",
       "choices": [
        "quiero",
        "cuestan",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      },
      {
       "id": "ESP-I42-A-R4",
       "unit": "ESP-I42-A",
       "fr": "Combien coûtent les chaussures noires ?",
       "stem": "¿Cuánto … los zapatos negros?",
       "model": "¿Cuánto cuestan los zapatos negros?",
       "answer": "cuestan",
       "choices": [
        "quiero",
        "cuestan",
        "cuesta"
       ],
       "rule": "¿Cuánto cuesta? pour un article ; ¿Cuánto cuestan? pour plusieurs."
      }
     ]
    ]
   }
  },
  {
   "period": 5,
   "banks": {
    "S": [
     [
      {
       "id": "ESP-I51-S-4",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de ce lieu : Colombie.",
       "stem": "… Colombia.",
       "model": "Soy de Colombia.",
       "answer": "Soy de",
       "choices": [
        "Tengo",
        "Soy de",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-6",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de ce lieu : Paris.",
       "stem": "… París.",
       "model": "Soy de París.",
       "answer": "Soy de",
       "choices": [
        "Vivo en",
        "Soy de",
        "Tengo"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-7",
       "unit": "ESP-I51-S",
       "fr": "J’habite dans ce lieu : Madrid.",
       "stem": "… Madrid.",
       "model": "Vivo en Madrid.",
       "answer": "Vivo en",
       "choices": [
        "Soy de",
        "Me llamo",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-5",
       "unit": "ESP-I51-S",
       "fr": "J’habite dans ce lieu : Argentine.",
       "stem": "… Argentina.",
       "model": "Vivo en Argentina.",
       "answer": "Vivo en",
       "choices": [
        "Me llamo",
        "Vivo en",
        "Soy de"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-5",
       "unit": "ESP-I52-S",
       "fr": "Ensuite, je joue.",
       "stem": "…, juego.",
       "model": "Después, juego.",
       "answer": "Después",
       "choices": [
        "Después",
        "Primero",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-6",
       "unit": "ESP-I52-S",
       "fr": "Enfin, je dîne.",
       "stem": "…, ceno.",
       "model": "Al final, ceno.",
       "answer": "Al final",
       "choices": [
        "Primero",
        "Al final",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-4",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je dessine.",
       "stem": "…, dibujo.",
       "model": "Primero, dibujo.",
       "answer": "Primero",
       "choices": [
        "Primero",
        "Al final",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-8",
       "unit": "ESP-I52-S",
       "fr": "Ensuite, je prends mon petit-déjeuner.",
       "stem": "…, desayuno.",
       "model": "Después, desayuno.",
       "answer": "Después",
       "choices": [
        "Después",
        "Al final",
        "Primero"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-8",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de ce lieu : Bogota.",
       "stem": "… Bogotá.",
       "model": "Soy de Bogotá.",
       "answer": "Soy de",
       "choices": [
        "Tengo",
        "Soy de",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-7",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je me couche.",
       "stem": "…, me acuesto.",
       "model": "Primero, me acuesto.",
       "answer": "Primero",
       "choices": [
        "Después",
        "Primero",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      }
     ],
     [
      {
       "id": "ESP-I51-S-12",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de ce lieu : Barcelone.",
       "stem": "… Barcelona.",
       "model": "Soy de Barcelona.",
       "answer": "Soy de",
       "choices": [
        "Tengo",
        "Vivo en",
        "Soy de"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-11",
       "unit": "ESP-I51-S",
       "fr": "J’habite dans ce lieu : Séville.",
       "stem": "… Sevilla.",
       "model": "Vivo en Sevilla.",
       "answer": "Vivo en",
       "choices": [
        "Soy de",
        "Me llamo",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-10",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je lis.",
       "stem": "…, leo.",
       "model": "Primero, leo.",
       "answer": "Primero",
       "choices": [
        "Primero",
        "Al final",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-13",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je dîne.",
       "stem": "…, ceno.",
       "model": "Primero, ceno.",
       "answer": "Primero",
       "choices": [
        "Después",
        "Primero",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-10",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de ce lieu : Mexico.",
       "stem": "… Ciudad de México.",
       "model": "Soy de Ciudad de México.",
       "answer": "Soy de",
       "choices": [
        "Soy de",
        "Tengo",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-13",
       "unit": "ESP-I51-S",
       "fr": "J’habite dans ce lieu : Lima.",
       "stem": "… Lima.",
       "model": "Vivo en Lima.",
       "answer": "Vivo en",
       "choices": [
        "Me llamo",
        "Soy de",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-11",
       "unit": "ESP-I52-S",
       "fr": "Ensuite, je dessine.",
       "stem": "…, dibujo.",
       "model": "Después, dibujo.",
       "answer": "Después",
       "choices": [
        "Primero",
        "Al final",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-12",
       "unit": "ESP-I52-S",
       "fr": "Enfin, je joue.",
       "stem": "…, juego.",
       "model": "Al final, juego.",
       "answer": "Al final",
       "choices": [
        "Después",
        "Primero",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-9",
       "unit": "ESP-I52-S",
       "fr": "Enfin, je vais à l’école.",
       "stem": "…, voy al colegio.",
       "model": "Al final, voy al colegio.",
       "answer": "Al final",
       "choices": [
        "Al final",
        "Después",
        "Primero"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-9",
       "unit": "ESP-I51-S",
       "fr": "J’habite dans ce lieu : Buenos Aires.",
       "stem": "… Buenos Aires.",
       "model": "Vivo en Buenos Aires.",
       "answer": "Vivo en",
       "choices": [
        "Soy de",
        "Me llamo",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      }
     ],
     [
      {
       "id": "ESP-I52-S-R2",
       "unit": "ESP-I52-S",
       "fr": "Ensuite, je me lave les mains.",
       "stem": "…, me lavo las manos.",
       "model": "Después, me lavo las manos.",
       "answer": "Después",
       "choices": [
        "Al final",
        "Primero",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-R1",
       "unit": "ESP-I51-S",
       "fr": "J’habite en Espagne avec ma famille.",
       "stem": "… España con mi familia.",
       "model": "Vivo en España con mi familia.",
       "answer": "Vivo en",
       "choices": [
        "Vivo en",
        "Tengo",
        "Soy de"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-R3",
       "unit": "ESP-I51-S",
       "fr": "J’habite à Madrid maintenant.",
       "stem": "Ahora … Madrid.",
       "model": "Ahora vivo en Madrid.",
       "answer": "vivo en",
       "choices": [
        "tengo",
        "vivo en",
        "soy de"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-R5",
       "unit": "ESP-I52-S",
       "fr": "Ensuite, je lis un conte.",
       "stem": "…, leo un cuento.",
       "model": "Después, leo un cuento.",
       "answer": "Después",
       "choices": [
        "Al final",
        "Primero",
        "Después"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-R2",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire du Mexique, mais j’habite en France.",
       "stem": "… México, pero vivo en Francia.",
       "model": "Soy de México, pero vivo en Francia.",
       "answer": "Soy de",
       "choices": [
        "Soy de",
        "Vivo en",
        "Tengo"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I52-S-R1",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je me lève.",
       "stem": "…, me levanto.",
       "model": "Primero, me levanto.",
       "answer": "Primero",
       "choices": [
        "Primero",
        "Después",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-R3",
       "unit": "ESP-I52-S",
       "fr": "À la fin, je range mes livres.",
       "stem": "…, ordeno mis libros.",
       "model": "Al final, ordeno mis libros.",
       "answer": "Al final",
       "choices": [
        "Primero",
        "Después",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I52-S-R4",
       "unit": "ESP-I52-S",
       "fr": "D’abord, je joue avec ma sœur.",
       "stem": "…, juego con mi hermana.",
       "model": "Primero, juego con mi hermana.",
       "answer": "Primero",
       "choices": [
        "Después",
        "Primero",
        "Al final"
       ],
       "rule": "Primero annonce le début, después la suite, al final la fin."
      },
      {
       "id": "ESP-I51-S-R5",
       "unit": "ESP-I51-S",
       "fr": "J’habite à Lima avec mon frère.",
       "stem": "… Lima con mi hermano.",
       "model": "Vivo en Lima con mi hermano.",
       "answer": "Vivo en",
       "choices": [
        "Soy de",
        "Vivo en",
        "Tengo"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      },
      {
       "id": "ESP-I51-S-R4",
       "unit": "ESP-I51-S",
       "fr": "Je suis originaire de Colombie et je vis au Pérou.",
       "stem": "… Colombia y vivo en Perú.",
       "model": "Soy de Colombia y vivo en Perú.",
       "answer": "Soy de",
       "choices": [
        "Soy de",
        "Tengo",
        "Vivo en"
       ],
       "rule": "Vivo en : j’habite à / en. Soy de : je suis originaire de."
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-I52-A-7",
       "unit": "ESP-I52-A",
       "fr": "Je vois la carte et un livre.",
       "stem": "Veo el mapa … un libro.",
       "model": "Veo el mapa y un libro.",
       "answer": "y",
       "choices": [
        "y",
        "porque",
        "pero"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I52-A-5",
       "unit": "ESP-I52-A",
       "fr": "Je vois la clé, mais je ne vois pas le livre.",
       "stem": "Veo la llave, … no veo el libro.",
       "model": "Veo la llave, pero no veo el libro.",
       "answer": "pero",
       "choices": [
        "pero",
        "porque",
        "y"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-8",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu d’origine : Bogota. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿De dónde eres?",
       "answer": "De dónde eres",
       "choices": [
        "Dónde vives",
        "De dónde eres",
        "Cómo estás"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-4",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu d’origine : Colombie. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿De dónde eres?",
       "answer": "De dónde eres",
       "choices": [
        "Cómo estás",
        "Dónde vives",
        "De dónde eres"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-4",
       "unit": "ESP-I52-A",
       "fr": "Je vois le trésor et un livre.",
       "stem": "Veo el tesoro … un libro.",
       "model": "Veo el tesoro y un libro.",
       "answer": "y",
       "choices": [
        "porque",
        "pero",
        "y"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-5",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu de vie : Argentine. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿Dónde vives?",
       "answer": "Dónde vives",
       "choices": [
        "Cómo te llamas",
        "De dónde eres",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-6",
       "unit": "ESP-I52-A",
       "fr": "Je suis curieux parce que je vois le cartable.",
       "stem": "Tengo curiosidad … veo la mochila.",
       "model": "Tengo curiosidad porque veo la mochila.",
       "answer": "porque",
       "choices": [
        "pero",
        "porque",
        "y"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-7",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu de vie : Madrid. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿Dónde vives?",
       "answer": "Dónde vives",
       "choices": [
        "De dónde eres",
        "Cómo te llamas",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-6",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu d’origine : Paris. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿De dónde eres?",
       "answer": "De dónde eres",
       "choices": [
        "Cómo estás",
        "De dónde eres",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-8",
       "unit": "ESP-I52-A",
       "fr": "Je vois la fleur, mais je ne vois pas le livre.",
       "stem": "Veo la flor, … no veo el libro.",
       "model": "Veo la flor, pero no veo el libro.",
       "answer": "pero",
       "choices": [
        "porque",
        "pero",
        "y"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      }
     ],
     [
      {
       "id": "ESP-I51-A-12",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu d’origine : Barcelone. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿De dónde eres?",
       "answer": "De dónde eres",
       "choices": [
        "Cómo estás",
        "Dónde vives",
        "De dónde eres"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-13",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu de vie : Lima. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿Dónde vives?",
       "answer": "Dónde vives",
       "choices": [
        "Dónde vives",
        "Cómo te llamas",
        "De dónde eres"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-9",
       "unit": "ESP-I52-A",
       "fr": "Je suis curieux parce que je vois l’arbre.",
       "stem": "Tengo curiosidad … veo el árbol.",
       "model": "Tengo curiosidad porque veo el árbol.",
       "answer": "porque",
       "choices": [
        "porque",
        "y",
        "pero"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I52-A-12",
       "unit": "ESP-I52-A",
       "fr": "Je suis curieux parce que je vois le gâteau.",
       "stem": "Tengo curiosidad … veo la tarta.",
       "model": "Tengo curiosidad porque veo la tarta.",
       "answer": "porque",
       "choices": [
        "y",
        "porque",
        "pero"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-10",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu d’origine : Mexico. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿De dónde eres?",
       "answer": "De dónde eres",
       "choices": [
        "De dónde eres",
        "Dónde vives",
        "Cómo estás"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-11",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu de vie : Séville. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿Dónde vives?",
       "answer": "Dónde vives",
       "choices": [
        "De dónde eres",
        "Cómo te llamas",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-10",
       "unit": "ESP-I52-A",
       "fr": "Je vois la rivière et un livre.",
       "stem": "Veo el río … un libro.",
       "model": "Veo el río y un libro.",
       "answer": "y",
       "choices": [
        "pero",
        "y",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I52-A-13",
       "unit": "ESP-I52-A",
       "fr": "Je vois l’invitation et un livre.",
       "stem": "Veo la invitación … un libro.",
       "model": "Veo la invitación y un libro.",
       "answer": "y",
       "choices": [
        "pero",
        "y",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-9",
       "unit": "ESP-I51-A",
       "fr": "Pour répondre : « Mon lieu de vie : Buenos Aires. » Quelle question ?",
       "stem": "¿…?",
       "model": "¿Dónde vives?",
       "answer": "Dónde vives",
       "choices": [
        "Dónde vives",
        "Cómo te llamas",
        "De dónde eres"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-11",
       "unit": "ESP-I52-A",
       "fr": "Je vois le cadeau, mais je ne vois pas le livre.",
       "stem": "Veo el regalo, … no veo el libro.",
       "model": "Veo el regalo, pero no veo el libro.",
       "answer": "pero",
       "choices": [
        "y",
        "pero",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      }
     ],
     [
      {
       "id": "ESP-I52-A-R2",
       "unit": "ESP-I52-A",
       "fr": "J’aime le conte, mais je ne comprends pas un mot.",
       "stem": "Me gusta el cuento, … no entiendo una palabra.",
       "model": "Me gusta el cuento, pero no entiendo una palabra.",
       "answer": "pero",
       "choices": [
        "pero",
        "y",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-R2",
       "unit": "ESP-I51-A",
       "fr": "Tu veux savoir où vit Ana maintenant.",
       "stem": "Ana, ¿… ahora?",
       "model": "Ana, ¿dónde vives ahora?",
       "answer": "dónde vives",
       "choices": [
        "dónde vives",
        "de dónde eres",
        "cómo estás"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-R3",
       "unit": "ESP-I52-A",
       "fr": "Je suis heureux parce que je trouve la clé.",
       "stem": "Estoy contento … encuentro la llave.",
       "model": "Estoy contento porque encuentro la llave.",
       "answer": "porque",
       "choices": [
        "pero",
        "y",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I52-A-R1",
       "unit": "ESP-I52-A",
       "fr": "Je vois une rivière et une montagne.",
       "stem": "Veo un río … una montaña.",
       "model": "Veo un río y una montaña.",
       "answer": "y",
       "choices": [
        "pero",
        "porque",
        "y"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-R1",
       "unit": "ESP-I51-A",
       "fr": "Tu veux connaître le pays d’origine de ton ami.",
       "stem": "¿…, amigo?",
       "model": "¿De dónde eres, amigo?",
       "answer": "De dónde eres",
       "choices": [
        "Cómo estás",
        "De dónde eres",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I52-A-R5",
       "unit": "ESP-I52-A",
       "fr": "Je lis le conte, mais mon frère joue.",
       "stem": "Leo el cuento, … mi hermano juega.",
       "model": "Leo el cuento, pero mi hermano juega.",
       "answer": "pero",
       "choices": [
        "y",
        "pero",
        "porque"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I52-A-R4",
       "unit": "ESP-I52-A",
       "fr": "Je vois une fleur et un arbre.",
       "stem": "Veo una flor … un árbol.",
       "model": "Veo una flor y un árbol.",
       "answer": "y",
       "choices": [
        "y",
        "porque",
        "pero"
       ],
       "rule": "Y signifie et ; pero signifie mais ; porque introduit une raison."
      },
      {
       "id": "ESP-I51-A-R3",
       "unit": "ESP-I51-A",
       "fr": "Je suis de France : demande l’origine au voyageur.",
       "stem": "Hola, ¿…?",
       "model": "Hola, ¿de dónde eres?",
       "answer": "de dónde eres",
       "choices": [
        "cómo estás",
        "dónde vives",
        "de dónde eres"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-R5",
       "unit": "ESP-I51-A",
       "fr": "Demande où habite le personnage.",
       "stem": "¿…, Leo?",
       "model": "¿Dónde vives, Leo?",
       "answer": "Dónde vives",
       "choices": [
        "Cómo estás",
        "De dónde eres",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      },
      {
       "id": "ESP-I51-A-R4",
       "unit": "ESP-I51-A",
       "fr": "Tu habites à Madrid : quelle question sur le domicile ?",
       "stem": "¿… entonces?",
       "model": "¿Dónde vives entonces?",
       "answer": "Dónde vives",
       "choices": [
        "Cómo estás",
        "De dónde eres",
        "Dónde vives"
       ],
       "rule": "¿De dónde eres? demande l’origine ; ¿Dónde vives? demande le lieu de vie."
      }
     ]
    ]
   }
  }
 ]
};
