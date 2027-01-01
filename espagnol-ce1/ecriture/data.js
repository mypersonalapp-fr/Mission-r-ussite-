/* MR-ESP-062H — écriture complémentaire, mots déjà entendus et lus. */
window.MRESP062H_DATA={
 "themes": [
  {
   "id": "ESP-T01",
   "period": 1,
   "label": "Saluer et prendre congé",
   "icon": "👋",
   "guide": {
    "S": [
     {
      "id": "ESP-T01-S-P1",
      "theme": "ESP-T01",
      "track": "S",
      "kind": "copy",
      "answer": "Hola",
      "fr": "Bonjour",
      "example": "Hola, Ana.",
      "icon": "👋"
     },
     {
      "id": "ESP-T01-S-P2",
      "theme": "ESP-T01",
      "track": "S",
      "kind": "build",
      "answer": "Buenos días",
      "fr": "Bonjour le matin",
      "example": "Buenos días, profe.",
      "icon": "🌅",
      "tiles": [
       "días",
       "Buenos"
      ],
      "join": " ",
      "target": "Buenos días"
     },
     {
      "id": "ESP-T01-S-P3",
      "theme": "ESP-T01",
      "track": "S",
      "kind": "copy",
      "answer": "Buenas tardes",
      "fr": "Bonjour l’après-midi",
      "example": "Buenas tardes, Leo.",
      "icon": "☀️"
     }
    ],
    "A": [
     {
      "id": "ESP-T01-A-P1",
      "theme": "ESP-T01",
      "track": "A",
      "kind": "copy",
      "answer": "Adiós",
      "fr": "Au revoir",
      "example": "Adiós, mamá.",
      "icon": "👋"
     },
     {
      "id": "ESP-T01-A-P2",
      "theme": "ESP-T01",
      "track": "A",
      "kind": "build",
      "answer": "Hasta luego",
      "fr": "À plus tard",
      "example": "Hasta luego, Pablo.",
      "icon": "🕓",
      "tiles": [
       "luego",
       "Hasta"
      ],
      "join": " ",
      "target": "Hasta luego"
     },
     {
      "id": "ESP-T01-A-P3",
      "theme": "ESP-T01",
      "track": "A",
      "kind": "copy",
      "answer": "Hasta mañana",
      "fr": "À demain",
      "example": "Hasta mañana, Sara.",
      "icon": "📅"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Hola",
     "meaning": "Bonjour"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Eva dice: «Buenas tardes». Leo responde: «Hola».",
     "meaning": "Que dit Eva ?"
    }
   }
  },
  {
   "id": "ESP-T02",
   "period": 1,
   "label": "Se présenter et demander le prénom",
   "icon": "🧒",
   "guide": {
    "S": [
     {
      "id": "ESP-T02-S-P1",
      "theme": "ESP-T02",
      "track": "S",
      "kind": "copy",
      "answer": "Me llamo",
      "fr": "Je m’appelle",
      "example": "Me llamo Leo.",
      "icon": "🧒"
     },
     {
      "id": "ESP-T02-S-P2",
      "theme": "ESP-T02",
      "track": "S",
      "kind": "build",
      "answer": "¿Cómo te llamas?",
      "fr": "Comment t’appelles-tu ?",
      "example": "Hola, ¿cómo te llamas?",
      "icon": "❓",
      "tiles": [
       "llamas?",
       "te",
       "¿Cómo"
      ],
      "join": " ",
      "target": "¿Cómo te llamas?"
     },
     {
      "id": "ESP-T02-S-P3",
      "theme": "ESP-T02",
      "track": "S",
      "kind": "copy",
      "answer": "Soy",
      "fr": "Je suis",
      "example": "Soy Ana.",
      "icon": "🙋"
     }
    ],
    "A": [
     {
      "id": "ESP-T02-A-P1",
      "theme": "ESP-T02",
      "track": "A",
      "kind": "copy",
      "answer": "Mi nombre",
      "fr": "Mon prénom",
      "example": "Mi nombre es Luis.",
      "icon": "📛"
     },
     {
      "id": "ESP-T02-A-P2",
      "theme": "ESP-T02",
      "track": "A",
      "kind": "build",
      "answer": "Tu nombre",
      "fr": "Ton prénom",
      "example": "Dime tu nombre.",
      "icon": "📛",
      "tiles": [
       "nombre",
       "Tu"
      ],
      "join": " ",
      "target": "Tu nombre"
     },
     {
      "id": "ESP-T02-A-P3",
      "theme": "ESP-T02",
      "track": "A",
      "kind": "copy",
      "answer": "Mucho gusto",
      "fr": "Enchanté",
      "example": "Hola, mucho gusto.",
      "icon": "🤝"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Me llamo",
     "meaning": "Je m’appelle"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "—¿Cómo te llamas? —Me llamo Carla.",
     "meaning": "Quel prénom entend-on dans la réponse écrite ?"
    }
   }
  },
  {
   "id": "ESP-T03",
   "period": 1,
   "label": "Émotions et état",
   "icon": "🙂",
   "guide": {
    "S": [
     {
      "id": "ESP-T03-S-P1",
      "theme": "ESP-T03",
      "track": "S",
      "kind": "copy",
      "answer": "Bien",
      "fr": "Bien",
      "example": "Estoy bien.",
      "icon": "🙂"
     },
     {
      "id": "ESP-T03-S-P2",
      "theme": "ESP-T03",
      "track": "S",
      "kind": "build",
      "answer": "Mal",
      "fr": "Mal",
      "example": "Hoy estoy mal.",
      "icon": "😟",
      "tiles": [
       "l",
       "M",
       "a"
      ],
      "join": "",
      "target": "Mal"
     },
     {
      "id": "ESP-T03-S-P3",
      "theme": "ESP-T03",
      "track": "S",
      "kind": "copy",
      "answer": "Contento",
      "fr": "Content",
      "example": "Estoy contento.",
      "icon": "😊"
     }
    ],
    "A": [
     {
      "id": "ESP-T03-A-P1",
      "theme": "ESP-T03",
      "track": "A",
      "kind": "copy",
      "answer": "Triste",
      "fr": "Triste",
      "example": "Ana está triste.",
      "icon": "😢"
     },
     {
      "id": "ESP-T03-A-P2",
      "theme": "ESP-T03",
      "track": "A",
      "kind": "build",
      "answer": "Cansado",
      "fr": "Fatigué",
      "example": "Leo está cansado.",
      "icon": "😴",
      "tiles": [
       "d",
       "n",
       "o",
       "a",
       "C",
       "s",
       "a"
      ],
      "join": "",
      "target": "Cansado"
     },
     {
      "id": "ESP-T03-A-P3",
      "theme": "ESP-T03",
      "track": "A",
      "kind": "copy",
      "answer": "Enfadado",
      "fr": "En colère",
      "example": "Luis está enfadado.",
      "icon": "😠"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Bien",
     "meaning": "Bien"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Tomás está enfadado. Respira y ahora está tranquilo.",
     "meaning": "Comment Tomás se sent-il à la fin ?"
    }
   }
  },
  {
   "id": "ESP-T04",
   "period": 1,
   "label": "Les nombres et l’âge",
   "icon": "1️⃣",
   "guide": {
    "S": [
     {
      "id": "ESP-T04-S-P1",
      "theme": "ESP-T04",
      "track": "S",
      "kind": "copy",
      "answer": "Uno",
      "fr": "Un",
      "example": "Tengo uno.",
      "icon": "1️⃣"
     },
     {
      "id": "ESP-T04-S-P2",
      "theme": "ESP-T04",
      "track": "S",
      "kind": "build",
      "answer": "Dos",
      "fr": "Deux",
      "example": "Tengo dos libros.",
      "icon": "2️⃣",
      "tiles": [
       "o",
       "D",
       "s"
      ],
      "join": "",
      "target": "Dos"
     },
     {
      "id": "ESP-T04-S-P3",
      "theme": "ESP-T04",
      "track": "S",
      "kind": "copy",
      "answer": "Tres",
      "fr": "Trois",
      "example": "Hay tres mesas.",
      "icon": "3️⃣"
     }
    ],
    "A": [
     {
      "id": "ESP-T04-A-P1",
      "theme": "ESP-T04",
      "track": "A",
      "kind": "copy",
      "answer": "Cuatro",
      "fr": "Quatre",
      "example": "Veo cuatro sillas.",
      "icon": "4️⃣"
     },
     {
      "id": "ESP-T04-A-P2",
      "theme": "ESP-T04",
      "track": "A",
      "kind": "build",
      "answer": "Cinco",
      "fr": "Cinq",
      "example": "Tengo cinco dedos.",
      "icon": "5️⃣",
      "tiles": [
       "i",
       "o",
       "n",
       "C",
       "c"
      ],
      "join": "",
      "target": "Cinco"
     },
     {
      "id": "ESP-T04-A-P3",
      "theme": "ESP-T04",
      "track": "A",
      "kind": "copy",
      "answer": "Seis",
      "fr": "Six",
      "example": "Hay seis manzanas.",
      "icon": "6️⃣"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Uno",
     "meaning": "Un"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Tengo siete años. Mi amigo tiene ocho.",
     "meaning": "Quel âge a mon ami ?"
    }
   }
  },
  {
   "id": "ESP-T05",
   "period": 1,
   "label": "Couleurs et formes",
   "icon": "🔴",
   "guide": {
    "S": [
     {
      "id": "ESP-T05-S-P1",
      "theme": "ESP-T05",
      "track": "S",
      "kind": "copy",
      "answer": "Rojo",
      "fr": "Rouge",
      "example": "El balón es rojo.",
      "icon": "🔴"
     },
     {
      "id": "ESP-T05-S-P2",
      "theme": "ESP-T05",
      "track": "S",
      "kind": "build",
      "answer": "Azul",
      "fr": "Bleu",
      "example": "El cielo es azul.",
      "icon": "🔵",
      "tiles": [
       "A",
       "l",
       "u",
       "z"
      ],
      "join": "",
      "target": "Azul"
     },
     {
      "id": "ESP-T05-S-P3",
      "theme": "ESP-T05",
      "track": "S",
      "kind": "copy",
      "answer": "Verde",
      "fr": "Vert",
      "example": "La hoja es verde.",
      "icon": "🟢"
     }
    ],
    "A": [
     {
      "id": "ESP-T05-A-P1",
      "theme": "ESP-T05",
      "track": "A",
      "kind": "copy",
      "answer": "Amarillo",
      "fr": "Jaune",
      "example": "El sol es amarillo.",
      "icon": "🟡"
     },
     {
      "id": "ESP-T05-A-P2",
      "theme": "ESP-T05",
      "track": "A",
      "kind": "build",
      "answer": "Blanco",
      "fr": "Blanc",
      "example": "El papel es blanco.",
      "icon": "⚪",
      "tiles": [
       "c",
       "B",
       "l",
       "o",
       "n",
       "a"
      ],
      "join": "",
      "target": "Blanco"
     },
     {
      "id": "ESP-T05-A-P3",
      "theme": "ESP-T05",
      "track": "A",
      "kind": "copy",
      "answer": "Negro",
      "fr": "Noir",
      "example": "El gato es negro.",
      "icon": "⚫"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Rojo",
     "meaning": "Rouge"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "El triángulo es verde. El círculo es amarillo.",
     "meaning": "Quelle forme est jaune ?"
    }
   }
  },
  {
   "id": "ESP-T06",
   "period": 1,
   "label": "École et consignes",
   "icon": "📚",
   "guide": {
    "S": [
     {
      "id": "ESP-T06-S-P1",
      "theme": "ESP-T06",
      "track": "S",
      "kind": "copy",
      "answer": "El libro",
      "fr": "Le livre",
      "example": "Abre el libro.",
      "icon": "📚"
     },
     {
      "id": "ESP-T06-S-P2",
      "theme": "ESP-T06",
      "track": "S",
      "kind": "build",
      "answer": "El lápiz",
      "fr": "Le crayon",
      "example": "Dame el lápiz.",
      "icon": "✏️",
      "tiles": [
       "lápiz",
       "El"
      ],
      "join": " ",
      "target": "El lápiz"
     },
     {
      "id": "ESP-T06-S-P3",
      "theme": "ESP-T06",
      "track": "S",
      "kind": "copy",
      "answer": "El cuaderno",
      "fr": "Le cahier",
      "example": "Abre el cuaderno.",
      "icon": "📓"
     }
    ],
    "A": [
     {
      "id": "ESP-T06-A-P1",
      "theme": "ESP-T06",
      "track": "A",
      "kind": "copy",
      "answer": "La mochila",
      "fr": "Le cartable",
      "example": "La mochila es azul.",
      "icon": "🎒"
     },
     {
      "id": "ESP-T06-A-P2",
      "theme": "ESP-T06",
      "track": "A",
      "kind": "build",
      "answer": "La mesa",
      "fr": "La table",
      "example": "El libro está en la mesa.",
      "icon": "🪑",
      "tiles": [
       "mesa",
       "La"
      ],
      "join": " ",
      "target": "La mesa"
     },
     {
      "id": "ESP-T06-A-P3",
      "theme": "ESP-T06",
      "track": "A",
      "kind": "copy",
      "answer": "La silla",
      "fr": "La chaise",
      "example": "Hay una silla.",
      "icon": "🪑"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El libro",
     "meaning": "Le livre"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "La maestra dice: «Escucha y repite».",
     "meaning": "Que demande la maîtresse ?"
    }
   }
  },
  {
   "id": "ESP-T07",
   "period": 2,
   "label": "Famille",
   "icon": "👩",
   "guide": {
    "S": [
     {
      "id": "ESP-T07-S-P1",
      "theme": "ESP-T07",
      "track": "S",
      "kind": "copy",
      "answer": "Mi mamá",
      "fr": "Ma maman",
      "example": "Esta es mi mamá.",
      "icon": "👩"
     },
     {
      "id": "ESP-T07-S-P2",
      "theme": "ESP-T07",
      "track": "S",
      "kind": "build",
      "answer": "Mi papá",
      "fr": "Mon papa",
      "example": "Este es mi papá.",
      "icon": "👨",
      "tiles": [
       "papá",
       "Mi"
      ],
      "join": " ",
      "target": "Mi papá"
     },
     {
      "id": "ESP-T07-S-P3",
      "theme": "ESP-T07",
      "track": "S",
      "kind": "copy",
      "answer": "Mi hermano",
      "fr": "Mon frère",
      "example": "Mi hermano juega.",
      "icon": "👦"
     }
    ],
    "A": [
     {
      "id": "ESP-T07-A-P1",
      "theme": "ESP-T07",
      "track": "A",
      "kind": "copy",
      "answer": "Mi hermana",
      "fr": "Ma sœur",
      "example": "Mi hermana canta.",
      "icon": "👧"
     },
     {
      "id": "ESP-T07-A-P2",
      "theme": "ESP-T07",
      "track": "A",
      "kind": "build",
      "answer": "Mi abuela",
      "fr": "Ma grand-mère",
      "example": "Mi abuela lee.",
      "icon": "👵",
      "tiles": [
       "abuela",
       "Mi"
      ],
      "join": " ",
      "target": "Mi abuela"
     },
     {
      "id": "ESP-T07-A-P3",
      "theme": "ESP-T07",
      "track": "A",
      "kind": "copy",
      "answer": "Mi abuelo",
      "fr": "Mon grand-père",
      "example": "Mi abuelo cocina.",
      "icon": "👴"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Mi mamá",
     "meaning": "Ma maman"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Mi abuela está en casa. Mi abuelo está en el jardín.",
     "meaning": "Qui est dans la maison ?"
    }
   }
  },
  {
   "id": "ESP-T08",
   "period": 2,
   "label": "Corps et visage",
   "icon": "🙂",
   "guide": {
    "S": [
     {
      "id": "ESP-T08-S-P1",
      "theme": "ESP-T08",
      "track": "S",
      "kind": "copy",
      "answer": "La cabeza",
      "fr": "La tête",
      "example": "Me duele la cabeza.",
      "icon": "🙂"
     },
     {
      "id": "ESP-T08-S-P2",
      "theme": "ESP-T08",
      "track": "S",
      "kind": "build",
      "answer": "Los ojos",
      "fr": "Les yeux",
      "example": "Tengo dos ojos.",
      "icon": "👀",
      "tiles": [
       "ojos",
       "Los"
      ],
      "join": " ",
      "target": "Los ojos"
     },
     {
      "id": "ESP-T08-S-P3",
      "theme": "ESP-T08",
      "track": "S",
      "kind": "copy",
      "answer": "La nariz",
      "fr": "Le nez",
      "example": "Toca la nariz.",
      "icon": "👃"
     }
    ],
    "A": [
     {
      "id": "ESP-T08-A-P1",
      "theme": "ESP-T08",
      "track": "A",
      "kind": "copy",
      "answer": "La boca",
      "fr": "La bouche",
      "example": "Abre la boca.",
      "icon": "👄"
     },
     {
      "id": "ESP-T08-A-P2",
      "theme": "ESP-T08",
      "track": "A",
      "kind": "build",
      "answer": "Las orejas",
      "fr": "Les oreilles",
      "example": "Tengo dos orejas.",
      "icon": "👂",
      "tiles": [
       "orejas",
       "Las"
      ],
      "join": " ",
      "target": "Las orejas"
     },
     {
      "id": "ESP-T08-A-P3",
      "theme": "ESP-T08",
      "track": "A",
      "kind": "copy",
      "answer": "La mano",
      "fr": "La main",
      "example": "Levanta la mano.",
      "icon": "✋"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "La cabeza",
     "meaning": "La tête"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Me lavo las manos y los dientes.",
     "meaning": "Que se lave le personnage ?"
    }
   }
  },
  {
   "id": "ESP-T09",
   "period": 2,
   "label": "Animaux",
   "icon": "🐕",
   "guide": {
    "S": [
     {
      "id": "ESP-T09-S-P1",
      "theme": "ESP-T09",
      "track": "S",
      "kind": "copy",
      "answer": "El perro",
      "fr": "Le chien",
      "example": "El perro corre.",
      "icon": "🐕"
     },
     {
      "id": "ESP-T09-S-P2",
      "theme": "ESP-T09",
      "track": "S",
      "kind": "build",
      "answer": "El gato",
      "fr": "Le chat",
      "example": "El gato duerme.",
      "icon": "🐈",
      "tiles": [
       "gato",
       "El"
      ],
      "join": " ",
      "target": "El gato"
     },
     {
      "id": "ESP-T09-S-P3",
      "theme": "ESP-T09",
      "track": "S",
      "kind": "copy",
      "answer": "El pájaro",
      "fr": "L’oiseau",
      "example": "El pájaro canta.",
      "icon": "🐦"
     }
    ],
    "A": [
     {
      "id": "ESP-T09-A-P1",
      "theme": "ESP-T09",
      "track": "A",
      "kind": "copy",
      "answer": "El pez",
      "fr": "Le poisson",
      "example": "El pez nada.",
      "icon": "🐟"
     },
     {
      "id": "ESP-T09-A-P2",
      "theme": "ESP-T09",
      "track": "A",
      "kind": "build",
      "answer": "El conejo",
      "fr": "Le lapin",
      "example": "El conejo come hierba.",
      "icon": "🐇",
      "tiles": [
       "conejo",
       "El"
      ],
      "join": " ",
      "target": "El conejo"
     },
     {
      "id": "ESP-T09-A-P3",
      "theme": "ESP-T09",
      "track": "A",
      "kind": "copy",
      "answer": "El caballo",
      "fr": "Le cheval",
      "example": "El caballo camina.",
      "icon": "🐎"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El perro",
     "meaning": "Le chien"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "El pez nada y el pájaro vuela.",
     "meaning": "Quel animal nage ?"
    }
   }
  },
  {
   "id": "ESP-T10",
   "period": 2,
   "label": "Aliments et boissons",
   "icon": "💧",
   "guide": {
    "S": [
     {
      "id": "ESP-T10-S-P1",
      "theme": "ESP-T10",
      "track": "S",
      "kind": "copy",
      "answer": "El agua",
      "fr": "L’eau",
      "example": "Quiero agua.",
      "icon": "💧"
     },
     {
      "id": "ESP-T10-S-P2",
      "theme": "ESP-T10",
      "track": "S",
      "kind": "build",
      "answer": "La leche",
      "fr": "Le lait",
      "example": "Bebo leche.",
      "icon": "🥛",
      "tiles": [
       "leche",
       "La"
      ],
      "join": " ",
      "target": "La leche"
     },
     {
      "id": "ESP-T10-S-P3",
      "theme": "ESP-T10",
      "track": "S",
      "kind": "copy",
      "answer": "El pan",
      "fr": "Le pain",
      "example": "Como pan.",
      "icon": "🍞"
     }
    ],
    "A": [
     {
      "id": "ESP-T10-A-P1",
      "theme": "ESP-T10",
      "track": "A",
      "kind": "copy",
      "answer": "La manzana",
      "fr": "La pomme",
      "example": "Quiero una manzana.",
      "icon": "🍎"
     },
     {
      "id": "ESP-T10-A-P2",
      "theme": "ESP-T10",
      "track": "A",
      "kind": "build",
      "answer": "El plátano",
      "fr": "La banane",
      "example": "El plátano es amarillo.",
      "icon": "🍌",
      "tiles": [
       "plátano",
       "El"
      ],
      "join": " ",
      "target": "El plátano"
     },
     {
      "id": "ESP-T10-A-P3",
      "theme": "ESP-T10",
      "track": "A",
      "kind": "copy",
      "answer": "La pera",
      "fr": "La poire",
      "example": "Como una pera.",
      "icon": "🍐"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El agua",
     "meaning": "L’eau"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Para merendar, Ana tiene una pera y queso.",
     "meaning": "Quel fruit a Ana ?"
    }
   }
  },
  {
   "id": "ESP-T11",
   "period": 2,
   "label": "Vêtements",
   "icon": "👕",
   "guide": {
    "S": [
     {
      "id": "ESP-T11-S-P1",
      "theme": "ESP-T11",
      "track": "S",
      "kind": "copy",
      "answer": "La camiseta",
      "fr": "Le tee-shirt",
      "example": "Llevo una camiseta azul.",
      "icon": "👕"
     },
     {
      "id": "ESP-T11-S-P2",
      "theme": "ESP-T11",
      "track": "S",
      "kind": "build",
      "answer": "El pantalón",
      "fr": "Le pantalon",
      "example": "El pantalón es negro.",
      "icon": "👖",
      "tiles": [
       "pantalón",
       "El"
      ],
      "join": " ",
      "target": "El pantalón"
     },
     {
      "id": "ESP-T11-S-P3",
      "theme": "ESP-T11",
      "track": "S",
      "kind": "copy",
      "answer": "El vestido",
      "fr": "La robe",
      "example": "El vestido es rojo.",
      "icon": "👗"
     }
    ],
    "A": [
     {
      "id": "ESP-T11-A-P1",
      "theme": "ESP-T11",
      "track": "A",
      "kind": "copy",
      "answer": "La falda",
      "fr": "La jupe",
      "example": "La falda es verde.",
      "icon": "👗"
     },
     {
      "id": "ESP-T11-A-P2",
      "theme": "ESP-T11",
      "track": "A",
      "kind": "build",
      "answer": "Los zapatos",
      "fr": "Les chaussures",
      "example": "Mis zapatos son blancos.",
      "icon": "👟",
      "tiles": [
       "zapatos",
       "Los"
      ],
      "join": " ",
      "target": "Los zapatos"
     },
     {
      "id": "ESP-T11-A-P3",
      "theme": "ESP-T11",
      "track": "A",
      "kind": "copy",
      "answer": "Los calcetines",
      "fr": "Les chaussettes",
      "example": "Tengo dos calcetines.",
      "icon": "🧦"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "La camiseta",
     "meaning": "Le tee-shirt"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Hace frío. Me pongo el abrigo y la bufanda.",
     "meaning": "Quel accessoire met le personnage ?"
    }
   }
  },
  {
   "id": "ESP-T12",
   "period": 2,
   "label": "Maison",
   "icon": "🏠",
   "guide": {
    "S": [
     {
      "id": "ESP-T12-S-P1",
      "theme": "ESP-T12",
      "track": "S",
      "kind": "copy",
      "answer": "La casa",
      "fr": "La maison",
      "example": "Mi casa es pequeña.",
      "icon": "🏠"
     },
     {
      "id": "ESP-T12-S-P2",
      "theme": "ESP-T12",
      "track": "S",
      "kind": "build",
      "answer": "La puerta",
      "fr": "La porte",
      "example": "Cierra la puerta.",
      "icon": "🚪",
      "tiles": [
       "puerta",
       "La"
      ],
      "join": " ",
      "target": "La puerta"
     },
     {
      "id": "ESP-T12-S-P3",
      "theme": "ESP-T12",
      "track": "S",
      "kind": "copy",
      "answer": "La ventana",
      "fr": "La fenêtre",
      "example": "Abre la ventana.",
      "icon": "🪟"
     }
    ],
    "A": [
     {
      "id": "ESP-T12-A-P1",
      "theme": "ESP-T12",
      "track": "A",
      "kind": "copy",
      "answer": "La cocina",
      "fr": "La cuisine",
      "example": "Mi papá está en la cocina.",
      "icon": "🍳"
     },
     {
      "id": "ESP-T12-A-P2",
      "theme": "ESP-T12",
      "track": "A",
      "kind": "build",
      "answer": "El baño",
      "fr": "La salle de bains",
      "example": "El baño está aquí.",
      "icon": "🛁",
      "tiles": [
       "baño",
       "El"
      ],
      "join": " ",
      "target": "El baño"
     },
     {
      "id": "ESP-T12-A-P3",
      "theme": "ESP-T12",
      "track": "A",
      "kind": "copy",
      "answer": "El dormitorio",
      "fr": "La chambre",
      "example": "Este es mi dormitorio.",
      "icon": "🛏️"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "La casa",
     "meaning": "La maison"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Mi mamá está en la cocina. Mi hermano está en el baño.",
     "meaning": "Où est mon frère ?"
    }
   }
  },
  {
   "id": "ESP-T13",
   "period": 3,
   "label": "Jours et calendrier",
   "icon": "📅",
   "guide": {
    "S": [
     {
      "id": "ESP-T13-S-P1",
      "theme": "ESP-T13",
      "track": "S",
      "kind": "copy",
      "answer": "Lunes",
      "fr": "Lundi",
      "example": "Hoy es lunes.",
      "icon": "📅"
     },
     {
      "id": "ESP-T13-S-P2",
      "theme": "ESP-T13",
      "track": "S",
      "kind": "build",
      "answer": "Martes",
      "fr": "Mardi",
      "example": "El martes tengo judo.",
      "icon": "📅",
      "tiles": [
       "a",
       "r",
       "t",
       "s",
       "M",
       "e"
      ],
      "join": "",
      "target": "Martes"
     },
     {
      "id": "ESP-T13-S-P3",
      "theme": "ESP-T13",
      "track": "S",
      "kind": "copy",
      "answer": "Miércoles",
      "fr": "Mercredi",
      "example": "Hoy es miércoles.",
      "icon": "📅"
     }
    ],
    "A": [
     {
      "id": "ESP-T13-A-P1",
      "theme": "ESP-T13",
      "track": "A",
      "kind": "copy",
      "answer": "Jueves",
      "fr": "Jeudi",
      "example": "Mañana es jueves.",
      "icon": "📅"
     },
     {
      "id": "ESP-T13-A-P2",
      "theme": "ESP-T13",
      "track": "A",
      "kind": "build",
      "answer": "Viernes",
      "fr": "Vendredi",
      "example": "El viernes voy al parque.",
      "icon": "📅",
      "tiles": [
       "V",
       "e",
       "n",
       "s",
       "e",
       "r",
       "i"
      ],
      "join": "",
      "target": "Viernes"
     },
     {
      "id": "ESP-T13-A-P3",
      "theme": "ESP-T13",
      "track": "A",
      "kind": "copy",
      "answer": "Sábado",
      "fr": "Samedi",
      "example": "El sábado juego.",
      "icon": "📅"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Lunes",
     "meaning": "Lundi"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Ayer fue martes. Hoy es miércoles.",
     "meaning": "Quel jour était hier ?"
    }
   }
  },
  {
   "id": "ESP-T14",
   "period": 3,
   "label": "Saisons et météo",
   "icon": "☀️",
   "guide": {
    "S": [
     {
      "id": "ESP-T14-S-P1",
      "theme": "ESP-T14",
      "track": "S",
      "kind": "copy",
      "answer": "El sol",
      "fr": "Le soleil",
      "example": "Sale el sol.",
      "icon": "☀️"
     },
     {
      "id": "ESP-T14-S-P2",
      "theme": "ESP-T14",
      "track": "S",
      "kind": "build",
      "answer": "La lluvia",
      "fr": "La pluie",
      "example": "Escucho la lluvia.",
      "icon": "🌧️",
      "tiles": [
       "lluvia",
       "La"
      ],
      "join": " ",
      "target": "La lluvia"
     },
     {
      "id": "ESP-T14-S-P3",
      "theme": "ESP-T14",
      "track": "S",
      "kind": "copy",
      "answer": "La nieve",
      "fr": "La neige",
      "example": "Hay nieve en la montaña.",
      "icon": "❄️"
     }
    ],
    "A": [
     {
      "id": "ESP-T14-A-P1",
      "theme": "ESP-T14",
      "track": "A",
      "kind": "copy",
      "answer": "El viento",
      "fr": "Le vent",
      "example": "Sopla el viento.",
      "icon": "💨"
     },
     {
      "id": "ESP-T14-A-P2",
      "theme": "ESP-T14",
      "track": "A",
      "kind": "build",
      "answer": "Hace calor",
      "fr": "Il fait chaud",
      "example": "Hoy hace calor.",
      "icon": "🌞",
      "tiles": [
       "calor",
       "Hace"
      ],
      "join": " ",
      "target": "Hace calor"
     },
     {
      "id": "ESP-T14-A-P3",
      "theme": "ESP-T14",
      "track": "A",
      "kind": "copy",
      "answer": "Hace frío",
      "fr": "Il fait froid",
      "example": "Hoy hace frío.",
      "icon": "🥶"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El sol",
     "meaning": "Le soleil"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Es invierno. Hay nieve en la montaña.",
     "meaning": "Quelle est la saison ?"
    }
   }
  },
  {
   "id": "ESP-T15",
   "period": 3,
   "label": "Routines quotidiennes",
   "icon": "🛏️",
   "guide": {
    "S": [
     {
      "id": "ESP-T15-S-P1",
      "theme": "ESP-T15",
      "track": "S",
      "kind": "copy",
      "answer": "Me levanto",
      "fr": "Je me lève",
      "example": "Me levanto temprano.",
      "icon": "🛏️"
     },
     {
      "id": "ESP-T15-S-P2",
      "theme": "ESP-T15",
      "track": "S",
      "kind": "build",
      "answer": "Me lavo",
      "fr": "Je me lave",
      "example": "Me lavo las manos.",
      "icon": "🧼",
      "tiles": [
       "lavo",
       "Me"
      ],
      "join": " ",
      "target": "Me lavo"
     },
     {
      "id": "ESP-T15-S-P3",
      "theme": "ESP-T15",
      "track": "S",
      "kind": "copy",
      "answer": "Me visto",
      "fr": "Je m’habille",
      "example": "Me visto por la mañana.",
      "icon": "👕"
     }
    ],
    "A": [
     {
      "id": "ESP-T15-A-P1",
      "theme": "ESP-T15",
      "track": "A",
      "kind": "copy",
      "answer": "Desayuno",
      "fr": "Je prends mon petit-déjeuner",
      "example": "Desayuno con mi mamá.",
      "icon": "🥣"
     },
     {
      "id": "ESP-T15-A-P2",
      "theme": "ESP-T15",
      "track": "A",
      "kind": "build",
      "answer": "Voy al colegio",
      "fr": "Je vais à l’école",
      "example": "Voy al colegio a pie.",
      "icon": "🏫",
      "tiles": [
       "Voy",
       "colegio",
       "al"
      ],
      "join": " ",
      "target": "Voy al colegio"
     },
     {
      "id": "ESP-T15-A-P3",
      "theme": "ESP-T15",
      "track": "A",
      "kind": "copy",
      "answer": "Como",
      "fr": "Je mange",
      "example": "Como con mis amigos.",
      "icon": "🍽️"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Me levanto",
     "meaning": "Je me lève"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Por la tarde juego. Por la noche leo y me acuesto.",
     "meaning": "Que fait-il juste avant de se coucher ?"
    }
   }
  },
  {
   "id": "ESP-T16",
   "period": 3,
   "label": "Heures et moments de la journée",
   "icon": "🌅",
   "guide": {
    "S": [
     {
      "id": "ESP-T16-S-P1",
      "theme": "ESP-T16",
      "track": "S",
      "kind": "copy",
      "answer": "La mañana",
      "fr": "Le matin",
      "example": "Leo por la mañana.",
      "icon": "🌅"
     },
     {
      "id": "ESP-T16-S-P2",
      "theme": "ESP-T16",
      "track": "S",
      "kind": "build",
      "answer": "La tarde",
      "fr": "L’après-midi",
      "example": "Juego por la tarde.",
      "icon": "☀️",
      "tiles": [
       "tarde",
       "La"
      ],
      "join": " ",
      "target": "La tarde"
     },
     {
      "id": "ESP-T16-S-P3",
      "theme": "ESP-T16",
      "track": "S",
      "kind": "copy",
      "answer": "La noche",
      "fr": "Le soir, la nuit",
      "example": "Duermo por la noche.",
      "icon": "🌙"
     }
    ],
    "A": [
     {
      "id": "ESP-T16-A-P1",
      "theme": "ESP-T16",
      "track": "A",
      "kind": "copy",
      "answer": "Las siete",
      "fr": "Sept heures",
      "example": "Son las siete.",
      "icon": "🕖"
     },
     {
      "id": "ESP-T16-A-P2",
      "theme": "ESP-T16",
      "track": "A",
      "kind": "build",
      "answer": "Las ocho",
      "fr": "Huit heures",
      "example": "Son las ocho.",
      "icon": "🕗",
      "tiles": [
       "ocho",
       "Las"
      ],
      "join": " ",
      "target": "Las ocho"
     },
     {
      "id": "ESP-T16-A-P3",
      "theme": "ESP-T16",
      "track": "A",
      "kind": "copy",
      "answer": "Las nueve",
      "fr": "Neuf heures",
      "example": "Son las nueve.",
      "icon": "🕘"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "La mañana",
     "meaning": "Le matin"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Son las ocho. Voy al colegio.",
     "meaning": "À quelle heure va-t-il à l’école ?"
    }
   }
  },
  {
   "id": "ESP-T17",
   "period": 3,
   "label": "Sports et loisirs",
   "icon": "⚽",
   "guide": {
    "S": [
     {
      "id": "ESP-T17-S-P1",
      "theme": "ESP-T17",
      "track": "S",
      "kind": "copy",
      "answer": "El fútbol",
      "fr": "Le football",
      "example": "Juego al fútbol.",
      "icon": "⚽"
     },
     {
      "id": "ESP-T17-S-P2",
      "theme": "ESP-T17",
      "track": "S",
      "kind": "build",
      "answer": "El baloncesto",
      "fr": "Le basketball",
      "example": "Practico baloncesto.",
      "icon": "🏀",
      "tiles": [
       "baloncesto",
       "El"
      ],
      "join": " ",
      "target": "El baloncesto"
     },
     {
      "id": "ESP-T17-S-P3",
      "theme": "ESP-T17",
      "track": "S",
      "kind": "copy",
      "answer": "El judo",
      "fr": "Le judo",
      "example": "Practico judo.",
      "icon": "🥋"
     }
    ],
    "A": [
     {
      "id": "ESP-T17-A-P1",
      "theme": "ESP-T17",
      "track": "A",
      "kind": "copy",
      "answer": "La natación",
      "fr": "La natation",
      "example": "Me gusta la natación.",
      "icon": "🏊"
     },
     {
      "id": "ESP-T17-A-P2",
      "theme": "ESP-T17",
      "track": "A",
      "kind": "build",
      "answer": "Correr",
      "fr": "Courir",
      "example": "Me gusta correr.",
      "icon": "🏃",
      "tiles": [
       "C",
       "r",
       "r",
       "e",
       "o",
       "r"
      ],
      "join": "",
      "target": "Correr"
     },
     {
      "id": "ESP-T17-A-P3",
      "theme": "ESP-T17",
      "track": "A",
      "kind": "copy",
      "answer": "Saltar",
      "fr": "Sauter",
      "example": "Puedo saltar.",
      "icon": "🦘"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El fútbol",
     "meaning": "Le football"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Ana practica natación y Luis juega al baloncesto.",
     "meaning": "Quel sport pratique Luis ?"
    }
   }
  },
  {
   "id": "ESP-T18",
   "period": 3,
   "label": "Goûts et choix",
   "icon": "❤️",
   "guide": {
    "S": [
     {
      "id": "ESP-T18-S-P1",
      "theme": "ESP-T18",
      "track": "S",
      "kind": "copy",
      "answer": "Me gusta",
      "fr": "J’aime",
      "example": "Me gusta el queso.",
      "icon": "❤️"
     },
     {
      "id": "ESP-T18-S-P2",
      "theme": "ESP-T18",
      "track": "S",
      "kind": "build",
      "answer": "No me gusta",
      "fr": "Je n’aime pas",
      "example": "No me gusta el limón.",
      "icon": "🙅",
      "tiles": [
       "gusta",
       "No",
       "me"
      ],
      "join": " ",
      "target": "No me gusta"
     },
     {
      "id": "ESP-T18-S-P3",
      "theme": "ESP-T18",
      "track": "S",
      "kind": "copy",
      "answer": "Me encanta",
      "fr": "J’adore",
      "example": "Me encanta bailar.",
      "icon": "🤩"
     }
    ],
    "A": [
     {
      "id": "ESP-T18-A-P1",
      "theme": "ESP-T18",
      "track": "A",
      "kind": "copy",
      "answer": "Prefiero",
      "fr": "Je préfère",
      "example": "Prefiero el libro azul.",
      "icon": "⭐"
     },
     {
      "id": "ESP-T18-A-P2",
      "theme": "ESP-T18",
      "track": "A",
      "kind": "build",
      "answer": "Quiero",
      "fr": "Je veux",
      "example": "Quiero agua, por favor.",
      "icon": "🙋",
      "tiles": [
       "r",
       "u",
       "o",
       "e",
       "Q",
       "i"
      ],
      "join": "",
      "target": "Quiero"
     },
     {
      "id": "ESP-T18-A-P3",
      "theme": "ESP-T18",
      "track": "A",
      "kind": "copy",
      "answer": "No quiero",
      "fr": "Je ne veux pas",
      "example": "No quiero más pan.",
      "icon": "✋"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Me gusta",
     "meaning": "J’aime"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Quiero agua. No quiero zumo.",
     "meaning": "Quelle boisson le personnage veut-il ?"
    }
   }
  },
  {
   "id": "ESP-T19",
   "period": 4,
   "label": "Transports",
   "icon": "🚗",
   "guide": {
    "S": [
     {
      "id": "ESP-T19-S-P1",
      "theme": "ESP-T19",
      "track": "S",
      "kind": "copy",
      "answer": "El coche",
      "fr": "La voiture",
      "example": "Voy en coche.",
      "icon": "🚗"
     },
     {
      "id": "ESP-T19-S-P2",
      "theme": "ESP-T19",
      "track": "S",
      "kind": "build",
      "answer": "El autobús",
      "fr": "Le bus",
      "example": "Vamos en autobús.",
      "icon": "🚌",
      "tiles": [
       "autobús",
       "El"
      ],
      "join": " ",
      "target": "El autobús"
     },
     {
      "id": "ESP-T19-S-P3",
      "theme": "ESP-T19",
      "track": "S",
      "kind": "copy",
      "answer": "El tren",
      "fr": "Le train",
      "example": "El tren llega.",
      "icon": "🚆"
     }
    ],
    "A": [
     {
      "id": "ESP-T19-A-P1",
      "theme": "ESP-T19",
      "track": "A",
      "kind": "copy",
      "answer": "El avión",
      "fr": "L’avion",
      "example": "El avión vuela.",
      "icon": "✈️"
     },
     {
      "id": "ESP-T19-A-P2",
      "theme": "ESP-T19",
      "track": "A",
      "kind": "build",
      "answer": "El barco",
      "fr": "Le bateau",
      "example": "El barco está en el puerto.",
      "icon": "⛵",
      "tiles": [
       "barco",
       "El"
      ],
      "join": " ",
      "target": "El barco"
     },
     {
      "id": "ESP-T19-A-P3",
      "theme": "ESP-T19",
      "track": "A",
      "kind": "copy",
      "answer": "La bicicleta",
      "fr": "Le vélo",
      "example": "Voy en bicicleta.",
      "icon": "🚲"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El coche",
     "meaning": "La voiture"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Mi hermana va en bicicleta. Yo voy a pie.",
     "meaning": "Comment se déplace ma sœur ?"
    }
   }
  },
  {
   "id": "ESP-T20",
   "period": 4,
   "label": "Lieux de la ville",
   "icon": "🌳",
   "guide": {
    "S": [
     {
      "id": "ESP-T20-S-P1",
      "theme": "ESP-T20",
      "track": "S",
      "kind": "copy",
      "answer": "El parque",
      "fr": "Le parc",
      "example": "Juego en el parque.",
      "icon": "🌳"
     },
     {
      "id": "ESP-T20-S-P2",
      "theme": "ESP-T20",
      "track": "S",
      "kind": "build",
      "answer": "La biblioteca",
      "fr": "La bibliothèque",
      "example": "Voy a la biblioteca.",
      "icon": "📚",
      "tiles": [
       "biblioteca",
       "La"
      ],
      "join": " ",
      "target": "La biblioteca"
     },
     {
      "id": "ESP-T20-S-P3",
      "theme": "ESP-T20",
      "track": "S",
      "kind": "copy",
      "answer": "El colegio",
      "fr": "L’école",
      "example": "El colegio está cerca.",
      "icon": "🏫"
     }
    ],
    "A": [
     {
      "id": "ESP-T20-A-P1",
      "theme": "ESP-T20",
      "track": "A",
      "kind": "copy",
      "answer": "El hospital",
      "fr": "L’hôpital",
      "example": "El hospital está lejos.",
      "icon": "🏥"
     },
     {
      "id": "ESP-T20-A-P2",
      "theme": "ESP-T20",
      "track": "A",
      "kind": "build",
      "answer": "La tienda",
      "fr": "Le magasin",
      "example": "Entro en la tienda.",
      "icon": "🏪",
      "tiles": [
       "tienda",
       "La"
      ],
      "join": " ",
      "target": "La tienda"
     },
     {
      "id": "ESP-T20-A-P3",
      "theme": "ESP-T20",
      "track": "A",
      "kind": "copy",
      "answer": "La panadería",
      "fr": "La boulangerie",
      "example": "Compro pan en la panadería.",
      "icon": "🥖"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El parque",
     "meaning": "Le parc"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Compro pan en la panadería. Después voy a la plaza.",
     "meaning": "Où achète-t-il son pain ?"
    }
   }
  },
  {
   "id": "ESP-T21",
   "period": 4,
   "label": "Orientation",
   "icon": "➡️",
   "guide": {
    "S": [
     {
      "id": "ESP-T21-S-P1",
      "theme": "ESP-T21",
      "track": "S",
      "kind": "copy",
      "answer": "A la derecha",
      "fr": "À droite",
      "example": "Gira a la derecha.",
      "icon": "➡️"
     },
     {
      "id": "ESP-T21-S-P2",
      "theme": "ESP-T21",
      "track": "S",
      "kind": "build",
      "answer": "A la izquierda",
      "fr": "À gauche",
      "example": "Gira a la izquierda.",
      "icon": "⬅️",
      "tiles": [
       "izquierda",
       "la",
       "A"
      ],
      "join": " ",
      "target": "A la izquierda"
     },
     {
      "id": "ESP-T21-S-P3",
      "theme": "ESP-T21",
      "track": "S",
      "kind": "copy",
      "answer": "Recto",
      "fr": "Tout droit",
      "example": "Sigue recto.",
      "icon": "⬆️"
     }
    ],
    "A": [
     {
      "id": "ESP-T21-A-P1",
      "theme": "ESP-T21",
      "track": "A",
      "kind": "copy",
      "answer": "Cerca",
      "fr": "Près",
      "example": "El parque está cerca.",
      "icon": "📍"
     },
     {
      "id": "ESP-T21-A-P2",
      "theme": "ESP-T21",
      "track": "A",
      "kind": "build",
      "answer": "Lejos",
      "fr": "Loin",
      "example": "El museo está lejos.",
      "icon": "🏞️",
      "tiles": [
       "L",
       "e",
       "s",
       "o",
       "j"
      ],
      "join": "",
      "target": "Lejos"
     },
     {
      "id": "ESP-T21-A-P3",
      "theme": "ESP-T21",
      "track": "A",
      "kind": "copy",
      "answer": "Aquí",
      "fr": "Ici",
      "example": "La tienda está aquí.",
      "icon": "📍"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "A la derecha",
     "meaning": "À droite"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "La tienda está a la izquierda. La plaza está a la derecha.",
     "meaning": "Où se trouve le magasin ?"
    }
   }
  },
  {
   "id": "ESP-T22",
   "period": 4,
   "label": "Achats et quantités",
   "icon": "🛒",
   "guide": {
    "S": [
     {
      "id": "ESP-T22-S-P1",
      "theme": "ESP-T22",
      "track": "S",
      "kind": "copy",
      "answer": "Comprar",
      "fr": "Acheter",
      "example": "Quiero comprar pan.",
      "icon": "🛒"
     },
     {
      "id": "ESP-T22-S-P2",
      "theme": "ESP-T22",
      "track": "S",
      "kind": "build",
      "answer": "Vender",
      "fr": "Vendre",
      "example": "Ella quiere vender fruta.",
      "icon": "🏪",
      "tiles": [
       "e",
       "n",
       "V",
       "r",
       "e",
       "d"
      ],
      "join": "",
      "target": "Vender"
     },
     {
      "id": "ESP-T22-S-P3",
      "theme": "ESP-T22",
      "track": "S",
      "kind": "copy",
      "answer": "¿Cuánto cuesta?",
      "fr": "Combien ça coûte ?",
      "example": "¿Cuánto cuesta la manzana?",
      "icon": "❓"
     }
    ],
    "A": [
     {
      "id": "ESP-T22-A-P1",
      "theme": "ESP-T22",
      "track": "A",
      "kind": "copy",
      "answer": "Un euro",
      "fr": "Un euro",
      "example": "Cuesta un euro.",
      "icon": "🪙"
     },
     {
      "id": "ESP-T22-A-P2",
      "theme": "ESP-T22",
      "track": "A",
      "kind": "build",
      "answer": "Dos euros",
      "fr": "Deux euros",
      "example": "El pan cuesta dos euros.",
      "icon": "🪙",
      "tiles": [
       "euros",
       "Dos"
      ],
      "join": " ",
      "target": "Dos euros"
     },
     {
      "id": "ESP-T22-A-P3",
      "theme": "ESP-T22",
      "track": "A",
      "kind": "copy",
      "answer": "Un kilo",
      "fr": "Un kilo",
      "example": "Quiero un kilo de peras.",
      "icon": "⚖️"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Comprar",
     "meaning": "Acheter"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "—¿Cuánto cuesta? —Dos euros, por favor.",
     "meaning": "Quel prix est annoncé ?"
    }
   }
  },
  {
   "id": "ESP-T23",
   "period": 4,
   "label": "Restaurant et politesse",
   "icon": "📋",
   "guide": {
    "S": [
     {
      "id": "ESP-T23-S-P1",
      "theme": "ESP-T23",
      "track": "S",
      "kind": "copy",
      "answer": "La carta",
      "fr": "Le menu",
      "example": "La carta, por favor.",
      "icon": "📋"
     },
     {
      "id": "ESP-T23-S-P2",
      "theme": "ESP-T23",
      "track": "S",
      "kind": "build",
      "answer": "El plato",
      "fr": "Le plat",
      "example": "Quiero este plato.",
      "icon": "🍽️",
      "tiles": [
       "plato",
       "El"
      ],
      "join": " ",
      "target": "El plato"
     },
     {
      "id": "ESP-T23-S-P3",
      "theme": "ESP-T23",
      "track": "S",
      "kind": "copy",
      "answer": "La sopa",
      "fr": "La soupe",
      "example": "La sopa está caliente.",
      "icon": "🥣"
     }
    ],
    "A": [
     {
      "id": "ESP-T23-A-P1",
      "theme": "ESP-T23",
      "track": "A",
      "kind": "copy",
      "answer": "La ensalada",
      "fr": "La salade",
      "example": "Quiero una ensalada.",
      "icon": "🥗"
     },
     {
      "id": "ESP-T23-A-P2",
      "theme": "ESP-T23",
      "track": "A",
      "kind": "build",
      "answer": "El pollo",
      "fr": "Le poulet",
      "example": "Me gusta el pollo.",
      "icon": "🍗",
      "tiles": [
       "pollo",
       "El"
      ],
      "join": " ",
      "target": "El pollo"
     },
     {
      "id": "ESP-T23-A-P3",
      "theme": "ESP-T23",
      "track": "A",
      "kind": "copy",
      "answer": "El zumo",
      "fr": "Le jus de fruit",
      "example": "Un zumo, por favor.",
      "icon": "🧃"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "La carta",
     "meaning": "Le menu"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Pido ensalada y pollo. Después, un postre.",
     "meaning": "Que prend le personnage après son plat ?"
    }
   }
  },
  {
   "id": "ESP-T24",
   "period": 4,
   "label": "Invitations et entraide",
   "icon": "⚽",
   "guide": {
    "S": [
     {
      "id": "ESP-T24-S-P1",
      "theme": "ESP-T24",
      "track": "S",
      "kind": "copy",
      "answer": "¿Quieres jugar?",
      "fr": "Veux-tu jouer ?",
      "example": "Hola, ¿quieres jugar?",
      "icon": "⚽"
     },
     {
      "id": "ESP-T24-S-P2",
      "theme": "ESP-T24",
      "track": "S",
      "kind": "build",
      "answer": "¿Me ayudas?",
      "fr": "Peux-tu m’aider ?",
      "example": "¿Me ayudas con el libro?",
      "icon": "🤝",
      "tiles": [
       "ayudas?",
       "¿Me"
      ],
      "join": " ",
      "target": "¿Me ayudas?"
     },
     {
      "id": "ESP-T24-S-P3",
      "theme": "ESP-T24",
      "track": "S",
      "kind": "copy",
      "answer": "Claro",
      "fr": "Bien sûr",
      "example": "Claro, te ayudo.",
      "icon": "👍"
     }
    ],
    "A": [
     {
      "id": "ESP-T24-A-P1",
      "theme": "ESP-T24",
      "track": "A",
      "kind": "copy",
      "answer": "Lo siento",
      "fr": "Je suis désolé",
      "example": "Lo siento, Ana.",
      "icon": "😔"
     },
     {
      "id": "ESP-T24-A-P2",
      "theme": "ESP-T24",
      "track": "A",
      "kind": "build",
      "answer": "No puedo",
      "fr": "Je ne peux pas",
      "example": "Hoy no puedo jugar.",
      "icon": "✋",
      "tiles": [
       "puedo",
       "No"
      ],
      "join": " ",
      "target": "No puedo"
     },
     {
      "id": "ESP-T24-A-P3",
      "theme": "ESP-T24",
      "track": "A",
      "kind": "copy",
      "answer": "Vamos",
      "fr": "Allons-y",
      "example": "Vamos al parque.",
      "icon": "🚶"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "¿Quieres jugar?",
     "meaning": "Veux-tu jouer ?"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "«Espera, vamos juntos», dice Leo.",
     "meaning": "Que propose Leo ?"
    }
   }
  },
  {
   "id": "ESP-T25",
   "period": 5,
   "label": "Voyages et pays",
   "icon": "🇫🇷",
   "guide": {
    "S": [
     {
      "id": "ESP-T25-S-P1",
      "theme": "ESP-T25",
      "track": "S",
      "kind": "copy",
      "answer": "Francia",
      "fr": "La France",
      "example": "Vivo en Francia.",
      "icon": "🇫🇷"
     },
     {
      "id": "ESP-T25-S-P2",
      "theme": "ESP-T25",
      "track": "S",
      "kind": "build",
      "answer": "España",
      "fr": "L’Espagne",
      "example": "Viajo a España.",
      "icon": "🇪🇸",
      "tiles": [
       "E",
       "ñ",
       "a",
       "p",
       "a",
       "s"
      ],
      "join": "",
      "target": "España"
     },
     {
      "id": "ESP-T25-S-P3",
      "theme": "ESP-T25",
      "track": "S",
      "kind": "copy",
      "answer": "México",
      "fr": "Le Mexique",
      "example": "México está en América.",
      "icon": "🇲🇽"
     }
    ],
    "A": [
     {
      "id": "ESP-T25-A-P1",
      "theme": "ESP-T25",
      "track": "A",
      "kind": "copy",
      "answer": "Colombia",
      "fr": "La Colombie",
      "example": "Mi primo vive en Colombia.",
      "icon": "🇨🇴"
     },
     {
      "id": "ESP-T25-A-P2",
      "theme": "ESP-T25",
      "track": "A",
      "kind": "build",
      "answer": "Argentina",
      "fr": "L’Argentine",
      "example": "Voy a Argentina.",
      "icon": "🇦🇷",
      "tiles": [
       "t",
       "A",
       "n",
       "i",
       "e",
       "n",
       "r",
       "g",
       "a"
      ],
      "join": "",
      "target": "Argentina"
     },
     {
      "id": "ESP-T25-A-P3",
      "theme": "ESP-T25",
      "track": "A",
      "kind": "copy",
      "answer": "El país",
      "fr": "Le pays",
      "example": "España es un país.",
      "icon": "🌍"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Francia",
     "meaning": "La France"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Soy de México. Mi amiga vive en Colombia.",
     "meaning": "Où vit mon amie ?"
    }
   }
  },
  {
   "id": "ESP-T26",
   "period": 5,
   "label": "Paysages et environnement",
   "icon": "🏞️",
   "guide": {
    "S": [
     {
      "id": "ESP-T26-S-P1",
      "theme": "ESP-T26",
      "track": "S",
      "kind": "copy",
      "answer": "El río",
      "fr": "La rivière, le fleuve",
      "example": "Hay un río aquí.",
      "icon": "🏞️"
     },
     {
      "id": "ESP-T26-S-P2",
      "theme": "ESP-T26",
      "track": "S",
      "kind": "build",
      "answer": "La montaña",
      "fr": "La montagne",
      "example": "Veo una montaña.",
      "icon": "⛰️",
      "tiles": [
       "montaña",
       "La"
      ],
      "join": " ",
      "target": "La montaña"
     },
     {
      "id": "ESP-T26-S-P3",
      "theme": "ESP-T26",
      "track": "S",
      "kind": "copy",
      "answer": "El mar",
      "fr": "La mer",
      "example": "El mar es azul.",
      "icon": "🌊"
     }
    ],
    "A": [
     {
      "id": "ESP-T26-A-P1",
      "theme": "ESP-T26",
      "track": "A",
      "kind": "copy",
      "answer": "El bosque",
      "fr": "La forêt",
      "example": "Caminamos por el bosque.",
      "icon": "🌲"
     },
     {
      "id": "ESP-T26-A-P2",
      "theme": "ESP-T26",
      "track": "A",
      "kind": "build",
      "answer": "El árbol",
      "fr": "L’arbre",
      "example": "El árbol es alto.",
      "icon": "🌳",
      "tiles": [
       "árbol",
       "El"
      ],
      "join": " ",
      "target": "El árbol"
     },
     {
      "id": "ESP-T26-A-P3",
      "theme": "ESP-T26",
      "track": "A",
      "kind": "copy",
      "answer": "La flor",
      "fr": "La fleur",
      "example": "La flor es roja.",
      "icon": "🌸"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El río",
     "meaning": "La rivière, le fleuve"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Veo basura cerca del río. La recojo con un adulto.",
     "meaning": "Où sont les déchets ?"
    }
   }
  },
  {
   "id": "ESP-T27",
   "period": 5,
   "label": "Fêtes et traditions",
   "icon": "🎂",
   "guide": {
    "S": [
     {
      "id": "ESP-T27-S-P1",
      "theme": "ESP-T27",
      "track": "S",
      "kind": "copy",
      "answer": "El cumpleaños",
      "fr": "L’anniversaire",
      "example": "Hoy es mi cumpleaños.",
      "icon": "🎂"
     },
     {
      "id": "ESP-T27-S-P2",
      "theme": "ESP-T27",
      "track": "S",
      "kind": "build",
      "answer": "¡Feliz cumpleaños!",
      "fr": "Joyeux anniversaire !",
      "example": "¡Feliz cumpleaños, Ana!",
      "icon": "🎉",
      "tiles": [
       "cumpleaños!",
       "¡Feliz"
      ],
      "join": " ",
      "target": "¡Feliz cumpleaños!"
     },
     {
      "id": "ESP-T27-S-P3",
      "theme": "ESP-T27",
      "track": "S",
      "kind": "copy",
      "answer": "El regalo",
      "fr": "Le cadeau",
      "example": "Tengo un regalo para ti.",
      "icon": "🎁"
     }
    ],
    "A": [
     {
      "id": "ESP-T27-A-P1",
      "theme": "ESP-T27",
      "track": "A",
      "kind": "copy",
      "answer": "La tarta",
      "fr": "Le gâteau",
      "example": "Comemos una tarta.",
      "icon": "🎂"
     },
     {
      "id": "ESP-T27-A-P2",
      "theme": "ESP-T27",
      "track": "A",
      "kind": "build",
      "answer": "Las velas",
      "fr": "Les bougies",
      "example": "Hay siete velas.",
      "icon": "🕯️",
      "tiles": [
       "velas",
       "Las"
      ],
      "join": " ",
      "target": "Las velas"
     },
     {
      "id": "ESP-T27-A-P3",
      "theme": "ESP-T27",
      "track": "A",
      "kind": "copy",
      "answer": "La música",
      "fr": "La musique",
      "example": "Escuchamos música.",
      "icon": "🎵"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El cumpleaños",
     "meaning": "L’anniversaire"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Hay música en la fiesta. Los niños bailan.",
     "meaning": "Que font les enfants ?"
    }
   }
  },
  {
   "id": "ESP-T28",
   "period": 5,
   "label": "Histoires et personnages",
   "icon": "📖",
   "guide": {
    "S": [
     {
      "id": "ESP-T28-S-P1",
      "theme": "ESP-T28",
      "track": "S",
      "kind": "copy",
      "answer": "El cuento",
      "fr": "Le conte",
      "example": "Escucho un cuento.",
      "icon": "📖"
     },
     {
      "id": "ESP-T28-S-P2",
      "theme": "ESP-T28",
      "track": "S",
      "kind": "build",
      "answer": "El personaje",
      "fr": "Le personnage",
      "example": "Ana es un personaje.",
      "icon": "🧒",
      "tiles": [
       "personaje",
       "El"
      ],
      "join": " ",
      "target": "El personaje"
     },
     {
      "id": "ESP-T28-S-P3",
      "theme": "ESP-T28",
      "track": "S",
      "kind": "copy",
      "answer": "La aventura",
      "fr": "L’aventure",
      "example": "Empieza la aventura.",
      "icon": "🧭"
     }
    ],
    "A": [
     {
      "id": "ESP-T28-A-P1",
      "theme": "ESP-T28",
      "track": "A",
      "kind": "copy",
      "answer": "El tesoro",
      "fr": "Le trésor",
      "example": "Buscan un tesoro.",
      "icon": "🪙"
     },
     {
      "id": "ESP-T28-A-P2",
      "theme": "ESP-T28",
      "track": "A",
      "kind": "build",
      "answer": "La llave",
      "fr": "La clé",
      "example": "Leo encuentra una llave.",
      "icon": "🔑",
      "tiles": [
       "llave",
       "La"
      ],
      "join": " ",
      "target": "La llave"
     },
     {
      "id": "ESP-T28-A-P3",
      "theme": "ESP-T28",
      "track": "A",
      "kind": "copy",
      "answer": "El secreto",
      "fr": "Le secret",
      "example": "El secreto es una sorpresa.",
      "icon": "🤫"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El cuento",
     "meaning": "Le conte"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Primero, Clara encuentra una llave. Después abre la caja.",
     "meaning": "Que trouve Clara en premier ?"
    }
   }
  },
  {
   "id": "ESP-T29",
   "period": 5,
   "label": "Professions",
   "icon": "🩺",
   "guide": {
    "S": [
     {
      "id": "ESP-T29-S-P1",
      "theme": "ESP-T29",
      "track": "S",
      "kind": "copy",
      "answer": "El médico",
      "fr": "Le médecin",
      "example": "El médico ayuda a los pacientes.",
      "icon": "🩺"
     },
     {
      "id": "ESP-T29-S-P2",
      "theme": "ESP-T29",
      "track": "S",
      "kind": "build",
      "answer": "La maestra",
      "fr": "La maîtresse",
      "example": "La maestra enseña.",
      "icon": "👩‍🏫",
      "tiles": [
       "maestra",
       "La"
      ],
      "join": " ",
      "target": "La maestra"
     },
     {
      "id": "ESP-T29-S-P3",
      "theme": "ESP-T29",
      "track": "S",
      "kind": "copy",
      "answer": "El panadero",
      "fr": "Le boulanger",
      "example": "El panadero hace pan.",
      "icon": "🥖"
     }
    ],
    "A": [
     {
      "id": "ESP-T29-A-P1",
      "theme": "ESP-T29",
      "track": "A",
      "kind": "copy",
      "answer": "La bombera",
      "fr": "La pompière",
      "example": "La bombera ayuda a la gente.",
      "icon": "👩‍🚒"
     },
     {
      "id": "ESP-T29-A-P2",
      "theme": "ESP-T29",
      "track": "A",
      "kind": "build",
      "answer": "El cocinero",
      "fr": "Le cuisinier",
      "example": "El cocinero prepara la sopa.",
      "icon": "👨‍🍳",
      "tiles": [
       "cocinero",
       "El"
      ],
      "join": " ",
      "target": "El cocinero"
     },
     {
      "id": "ESP-T29-A-P3",
      "theme": "ESP-T29",
      "track": "A",
      "kind": "copy",
      "answer": "La científica",
      "fr": "La scientifique",
      "example": "La científica estudia los animales.",
      "icon": "👩‍🔬"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "El médico",
     "meaning": "Le médecin"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "La veterinaria cuida a un perro enfermo.",
     "meaning": "Quel animal soigne-t-elle ?"
    }
   }
  },
  {
   "id": "ESP-T30",
   "period": 5,
   "label": "Projet final",
   "icon": "🙋",
   "guide": {
    "S": [
     {
      "id": "ESP-T30-S-P1",
      "theme": "ESP-T30",
      "track": "S",
      "kind": "copy",
      "answer": "Mi presentación",
      "fr": "Ma présentation",
      "example": "Preparo mi presentación.",
      "icon": "🙋"
     },
     {
      "id": "ESP-T30-S-P2",
      "theme": "ESP-T30",
      "track": "S",
      "kind": "build",
      "answer": "Mi edad",
      "fr": "Mon âge",
      "example": "Digo mi edad.",
      "icon": "🎂",
      "tiles": [
       "edad",
       "Mi"
      ],
      "join": " ",
      "target": "Mi edad"
     },
     {
      "id": "ESP-T30-S-P3",
      "theme": "ESP-T30",
      "track": "S",
      "kind": "copy",
      "answer": "Mi ciudad",
      "fr": "Ma ville",
      "example": "París es mi ciudad.",
      "icon": "🏙️"
     }
    ],
    "A": [
     {
      "id": "ESP-T30-A-P1",
      "theme": "ESP-T30",
      "track": "A",
      "kind": "copy",
      "answer": "Mi colegio",
      "fr": "Mon école",
      "example": "Este es mi colegio.",
      "icon": "🏫"
     },
     {
      "id": "ESP-T30-A-P2",
      "theme": "ESP-T30",
      "track": "A",
      "kind": "build",
      "answer": "Mi deporte",
      "fr": "Mon sport",
      "example": "Mi deporte favorito es el judo.",
      "icon": "🥋",
      "tiles": [
       "deporte",
       "Mi"
      ],
      "join": " ",
      "target": "Mi deporte"
     },
     {
      "id": "ESP-T30-A-P3",
      "theme": "ESP-T30",
      "track": "A",
      "kind": "copy",
      "answer": "Mi comida favorita",
      "fr": "Mon plat préféré",
      "example": "Mi comida favorita es el arroz.",
      "icon": "🍽️"
     }
    ]
   },
   "journal": {
    "S": {
     "prompt": "Écris ou recopie un mot espagnol de ce thème que tu aimes.",
     "model": "Mi presentación",
     "meaning": "Ma présentation"
    },
    "A": {
     "prompt": "Écris une très courte phrase inspirée de ce thème. Tu peux conserver le modèle ou le modifier.",
     "model": "Tengo siete años. Me gusta leer y dibujar. ¡Hasta pronto!",
     "meaning": "Quel âge a le personnage ?"
    }
   }
  }
 ],
 "periods": [
  {
   "period": 1,
   "themeIds": [
    "ESP-T01",
    "ESP-T02",
    "ESP-T03",
    "ESP-T04",
    "ESP-T05",
    "ESP-T06"
   ],
   "banks": {
    "S": [
     [
      {
       "id": "ESP-T06-S-Q2",
       "theme": "ESP-T06",
       "track": "S",
       "kind": "build",
       "answer": "El lápiz",
       "fr": "Le crayon",
       "example": "Dame el lápiz.",
       "icon": "✏️",
       "tiles": [
        "lápiz",
        "El"
       ],
       "join": " ",
       "target": "El lápiz"
      },
      {
       "id": "ESP-T04-S-Q1",
       "theme": "ESP-T04",
       "track": "S",
       "kind": "copy",
       "answer": "Uno",
       "fr": "Un",
       "example": "Tengo uno.",
       "icon": "1️⃣"
      },
      {
       "id": "ESP-T02-S-Q3",
       "theme": "ESP-T02",
       "track": "S",
       "kind": "copy",
       "answer": "Soy",
       "fr": "Je suis",
       "example": "Soy Ana.",
       "icon": "🙋"
      },
      {
       "id": "ESP-T01-S-Q1",
       "theme": "ESP-T01",
       "track": "S",
       "kind": "copy",
       "answer": "Hola",
       "fr": "Bonjour",
       "example": "Hola, Ana.",
       "icon": "👋"
      },
      {
       "id": "ESP-T05-S-Q3",
       "theme": "ESP-T05",
       "track": "S",
       "kind": "copy",
       "answer": "Verde",
       "fr": "Vert",
       "example": "La hoja es verde.",
       "icon": "🟢"
      },
      {
       "id": "ESP-T01-S-Q4",
       "theme": "ESP-T01",
       "track": "S",
       "kind": "build",
       "answer": "Hola",
       "fr": "Bonjour",
       "example": "Hola, Ana.",
       "icon": "👋",
       "tiles": [
        "H",
        "l",
        "a",
        "o"
       ],
       "join": "",
       "target": "Hola"
      },
      {
       "id": "ESP-T04-S-Q4",
       "theme": "ESP-T04",
       "track": "S",
       "kind": "build",
       "answer": "Uno",
       "fr": "Un",
       "example": "Tengo uno.",
       "icon": "1️⃣",
       "tiles": [
        "o",
        "U",
        "n"
       ],
       "join": "",
       "target": "Uno"
      },
      {
       "id": "ESP-T06-S-Q5",
       "theme": "ESP-T06",
       "track": "S",
       "kind": "recall",
       "answer": "El cuaderno",
       "fr": "Le cahier",
       "example": "Abre el cuaderno.",
       "icon": "📓"
      },
      {
       "id": "ESP-T03-S-Q5",
       "theme": "ESP-T03",
       "track": "S",
       "kind": "recall",
       "answer": "Contento",
       "fr": "Content",
       "example": "Estoy contento.",
       "icon": "😊"
      },
      {
       "id": "ESP-T03-S-Q2",
       "theme": "ESP-T03",
       "track": "S",
       "kind": "build",
       "answer": "Mal",
       "fr": "Mal",
       "example": "Hoy estoy mal.",
       "icon": "😟",
       "tiles": [
        "l",
        "M",
        "a"
       ],
       "join": "",
       "target": "Mal"
      }
     ],
     [
      {
       "id": "ESP-T01-S-Q2",
       "theme": "ESP-T01",
       "track": "S",
       "kind": "build",
       "answer": "Buenos días",
       "fr": "Bonjour le matin",
       "example": "Buenos días, profe.",
       "icon": "🌅",
       "tiles": [
        "días",
        "Buenos"
       ],
       "join": " ",
       "target": "Buenos días"
      },
      {
       "id": "ESP-T05-S-Q4",
       "theme": "ESP-T05",
       "track": "S",
       "kind": "build",
       "answer": "Rojo",
       "fr": "Rouge",
       "example": "El balón es rojo.",
       "icon": "🔴",
       "tiles": [
        "j",
        "R",
        "o",
        "o"
       ],
       "join": "",
       "target": "Rojo"
      },
      {
       "id": "ESP-T02-S-Q1",
       "theme": "ESP-T02",
       "track": "S",
       "kind": "copy",
       "answer": "Me llamo",
       "fr": "Je m’appelle",
       "example": "Me llamo Leo.",
       "icon": "🧒"
      },
      {
       "id": "ESP-T01-S-Q5",
       "theme": "ESP-T01",
       "track": "S",
       "kind": "recall",
       "answer": "Buenas tardes",
       "fr": "Bonjour l’après-midi",
       "example": "Buenas tardes, Leo.",
       "icon": "☀️"
      },
      {
       "id": "ESP-T05-S-Q1",
       "theme": "ESP-T05",
       "track": "S",
       "kind": "copy",
       "answer": "Rojo",
       "fr": "Rouge",
       "example": "El balón es rojo.",
       "icon": "🔴"
      },
      {
       "id": "ESP-T06-S-Q3",
       "theme": "ESP-T06",
       "track": "S",
       "kind": "copy",
       "answer": "El cuaderno",
       "fr": "Le cahier",
       "example": "Abre el cuaderno.",
       "icon": "📓"
      },
      {
       "id": "ESP-T04-S-Q2",
       "theme": "ESP-T04",
       "track": "S",
       "kind": "build",
       "answer": "Dos",
       "fr": "Deux",
       "example": "Tengo dos libros.",
       "icon": "2️⃣",
       "tiles": [
        "D",
        "s",
        "o"
       ],
       "join": "",
       "target": "Dos"
      },
      {
       "id": "ESP-T03-S-Q3",
       "theme": "ESP-T03",
       "track": "S",
       "kind": "copy",
       "answer": "Contento",
       "fr": "Content",
       "example": "Estoy contento.",
       "icon": "😊"
      },
      {
       "id": "ESP-T02-S-Q4",
       "theme": "ESP-T02",
       "track": "S",
       "kind": "build",
       "answer": "Me llamo",
       "fr": "Je m’appelle",
       "example": "Me llamo Leo.",
       "icon": "🧒",
       "tiles": [
        "llamo",
        "Me"
       ],
       "join": " ",
       "target": "Me llamo"
      },
      {
       "id": "ESP-T04-S-Q5",
       "theme": "ESP-T04",
       "track": "S",
       "kind": "recall",
       "answer": "Tres",
       "fr": "Trois",
       "example": "Hay tres mesas.",
       "icon": "3️⃣"
      }
     ],
     [
      {
       "id": "ESP-T05-S-Q2",
       "theme": "ESP-T05",
       "track": "S",
       "kind": "build",
       "answer": "Azul",
       "fr": "Bleu",
       "example": "El cielo es azul.",
       "icon": "🔵",
       "tiles": [
        "l",
        "A",
        "z",
        "u"
       ],
       "join": "",
       "target": "Azul"
      },
      {
       "id": "ESP-T04-S-Q3",
       "theme": "ESP-T04",
       "track": "S",
       "kind": "copy",
       "answer": "Tres",
       "fr": "Trois",
       "example": "Hay tres mesas.",
       "icon": "3️⃣"
      },
      {
       "id": "ESP-T03-S-Q4",
       "theme": "ESP-T03",
       "track": "S",
       "kind": "build",
       "answer": "Bien",
       "fr": "Bien",
       "example": "Estoy bien.",
       "icon": "🙂",
       "tiles": [
        "n",
        "B",
        "e",
        "i"
       ],
       "join": "",
       "target": "Bien"
      },
      {
       "id": "ESP-T06-S-Q4",
       "theme": "ESP-T06",
       "track": "S",
       "kind": "build",
       "answer": "El libro",
       "fr": "Le livre",
       "example": "Abre el libro.",
       "icon": "📚",
       "tiles": [
        "libro",
        "El"
       ],
       "join": " ",
       "target": "El libro"
      },
      {
       "id": "ESP-T02-S-Q2",
       "theme": "ESP-T02",
       "track": "S",
       "kind": "build",
       "answer": "¿Cómo te llamas?",
       "fr": "Comment t’appelles-tu ?",
       "example": "Hola, ¿cómo te llamas?",
       "icon": "❓",
       "tiles": [
        "te",
        "¿Cómo",
        "llamas?"
       ],
       "join": " ",
       "target": "¿Cómo te llamas?"
      },
      {
       "id": "ESP-T03-S-Q1",
       "theme": "ESP-T03",
       "track": "S",
       "kind": "copy",
       "answer": "Bien",
       "fr": "Bien",
       "example": "Estoy bien.",
       "icon": "🙂"
      },
      {
       "id": "ESP-T06-S-Q1",
       "theme": "ESP-T06",
       "track": "S",
       "kind": "copy",
       "answer": "El libro",
       "fr": "Le livre",
       "example": "Abre el libro.",
       "icon": "📚"
      },
      {
       "id": "ESP-T05-S-Q5",
       "theme": "ESP-T05",
       "track": "S",
       "kind": "recall",
       "answer": "Verde",
       "fr": "Vert",
       "example": "La hoja es verde.",
       "icon": "🟢"
      },
      {
       "id": "ESP-T02-S-Q5",
       "theme": "ESP-T02",
       "track": "S",
       "kind": "recall",
       "answer": "Soy",
       "fr": "Je suis",
       "example": "Soy Ana.",
       "icon": "🙋"
      },
      {
       "id": "ESP-T01-S-Q3",
       "theme": "ESP-T01",
       "track": "S",
       "kind": "copy",
       "answer": "Buenas tardes",
       "fr": "Bonjour l’après-midi",
       "example": "Buenas tardes, Leo.",
       "icon": "☀️"
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-T06-A-Q5",
       "theme": "ESP-T06",
       "track": "A",
       "kind": "copy",
       "answer": "La maestra dice: «Escucha y repite».",
       "fr": "Recopie la petite phrase.",
       "example": "La maestra dice: «Escucha y repite».",
       "icon": "✏️"
      },
      {
       "id": "ESP-T02-A-Q3",
       "theme": "ESP-T02",
       "track": "A",
       "kind": "copy",
       "answer": "Mucho gusto",
       "fr": "Enchanté",
       "example": "Hola, mucho gusto.",
       "icon": "🤝"
      },
      {
       "id": "ESP-T06-A-Q2",
       "theme": "ESP-T06",
       "track": "A",
       "kind": "build",
       "answer": "La mesa",
       "fr": "La table",
       "example": "El libro está en la mesa.",
       "icon": "🪑",
       "tiles": [
        "mesa",
        "La"
       ],
       "join": " ",
       "target": "La mesa"
      },
      {
       "id": "ESP-T04-A-Q1",
       "theme": "ESP-T04",
       "track": "A",
       "kind": "copy",
       "answer": "Cuatro",
       "fr": "Quatre",
       "example": "Veo cuatro sillas.",
       "icon": "4️⃣"
      },
      {
       "id": "ESP-T01-A-Q1",
       "theme": "ESP-T01",
       "track": "A",
       "kind": "copy",
       "answer": "Adiós",
       "fr": "Au revoir",
       "example": "Adiós, mamá.",
       "icon": "👋"
      },
      {
       "id": "ESP-T03-A-Q2",
       "theme": "ESP-T03",
       "track": "A",
       "kind": "build",
       "answer": "Cansado",
       "fr": "Fatigué",
       "example": "Leo está cansado.",
       "icon": "😴",
       "tiles": [
        "a",
        "n",
        "s",
        "C",
        "o",
        "d",
        "a"
       ],
       "join": "",
       "target": "Cansado"
      },
      {
       "id": "ESP-T01-A-Q4",
       "theme": "ESP-T01",
       "track": "A",
       "kind": "build",
       "answer": "Adiós",
       "fr": "Au revoir",
       "example": "Adiós, mamá.",
       "icon": "👋",
       "tiles": [
        "ó",
        "d",
        "s",
        "i",
        "A"
       ],
       "join": "",
       "target": "Adiós"
      },
      {
       "id": "ESP-T03-A-Q5",
       "theme": "ESP-T03",
       "track": "A",
       "kind": "copy",
       "answer": "Tomás está enfadado. Respira y ahora está tranquilo.",
       "fr": "Recopie la petite phrase.",
       "example": "Tomás está enfadado. Respira y ahora está tranquilo.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T04-A-Q4",
       "theme": "ESP-T04",
       "track": "A",
       "kind": "build",
       "answer": "Cuatro",
       "fr": "Quatre",
       "example": "Veo cuatro sillas.",
       "icon": "4️⃣",
       "tiles": [
        "u",
        "o",
        "r",
        "a",
        "t",
        "C"
       ],
       "join": "",
       "target": "Cuatro"
      },
      {
       "id": "ESP-T05-A-Q3",
       "theme": "ESP-T05",
       "track": "A",
       "kind": "copy",
       "answer": "Negro",
       "fr": "Noir",
       "example": "El gato es negro.",
       "icon": "⚫"
      }
     ],
     [
      {
       "id": "ESP-T03-A-Q3",
       "theme": "ESP-T03",
       "track": "A",
       "kind": "copy",
       "answer": "Enfadado",
       "fr": "En colère",
       "example": "Luis está enfadado.",
       "icon": "😠"
      },
      {
       "id": "ESP-T02-A-Q4",
       "theme": "ESP-T02",
       "track": "A",
       "kind": "build",
       "answer": "Mi nombre",
       "fr": "Mon prénom",
       "example": "Mi nombre es Luis.",
       "icon": "📛",
       "tiles": [
        "nombre",
        "Mi"
       ],
       "join": " ",
       "target": "Mi nombre"
      },
      {
       "id": "ESP-T02-A-Q1",
       "theme": "ESP-T02",
       "track": "A",
       "kind": "copy",
       "answer": "Mi nombre",
       "fr": "Mon prénom",
       "example": "Mi nombre es Luis.",
       "icon": "📛"
      },
      {
       "id": "ESP-T01-A-Q5",
       "theme": "ESP-T01",
       "track": "A",
       "kind": "copy",
       "answer": "Eva dice: «Buenas tardes». Leo responde: «Hola».",
       "fr": "Recopie la petite phrase.",
       "example": "Eva dice: «Buenas tardes». Leo responde: «Hola».",
       "icon": "✏️"
      },
      {
       "id": "ESP-T06-A-Q3",
       "theme": "ESP-T06",
       "track": "A",
       "kind": "copy",
       "answer": "La silla",
       "fr": "La chaise",
       "example": "Hay una silla.",
       "icon": "🪑"
      },
      {
       "id": "ESP-T04-A-Q5",
       "theme": "ESP-T04",
       "track": "A",
       "kind": "copy",
       "answer": "Tengo siete años. Mi amigo tiene ocho.",
       "fr": "Recopie la petite phrase.",
       "example": "Tengo siete años. Mi amigo tiene ocho.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T05-A-Q4",
       "theme": "ESP-T05",
       "track": "A",
       "kind": "build",
       "answer": "Amarillo",
       "fr": "Jaune",
       "example": "El sol es amarillo.",
       "icon": "🟡",
       "tiles": [
        "i",
        "m",
        "A",
        "a",
        "l",
        "l",
        "r",
        "o"
       ],
       "join": "",
       "target": "Amarillo"
      },
      {
       "id": "ESP-T01-A-Q2",
       "theme": "ESP-T01",
       "track": "A",
       "kind": "build",
       "answer": "Hasta luego",
       "fr": "À plus tard",
       "example": "Hasta luego, Pablo.",
       "icon": "🕓",
       "tiles": [
        "luego",
        "Hasta"
       ],
       "join": " ",
       "target": "Hasta luego"
      },
      {
       "id": "ESP-T05-A-Q1",
       "theme": "ESP-T05",
       "track": "A",
       "kind": "copy",
       "answer": "Amarillo",
       "fr": "Jaune",
       "example": "El sol es amarillo.",
       "icon": "🟡"
      },
      {
       "id": "ESP-T04-A-Q2",
       "theme": "ESP-T04",
       "track": "A",
       "kind": "build",
       "answer": "Cinco",
       "fr": "Cinq",
       "example": "Tengo cinco dedos.",
       "icon": "5️⃣",
       "tiles": [
        "c",
        "n",
        "C",
        "i",
        "o"
       ],
       "join": "",
       "target": "Cinco"
      }
     ],
     [
      {
       "id": "ESP-T06-A-Q4",
       "theme": "ESP-T06",
       "track": "A",
       "kind": "build",
       "answer": "La mochila",
       "fr": "Le cartable",
       "example": "La mochila es azul.",
       "icon": "🎒",
       "tiles": [
        "mochila",
        "La"
       ],
       "join": " ",
       "target": "La mochila"
      },
      {
       "id": "ESP-T02-A-Q2",
       "theme": "ESP-T02",
       "track": "A",
       "kind": "build",
       "answer": "Tu nombre",
       "fr": "Ton prénom",
       "example": "Dime tu nombre.",
       "icon": "📛",
       "tiles": [
        "nombre",
        "Tu"
       ],
       "join": " ",
       "target": "Tu nombre"
      },
      {
       "id": "ESP-T04-A-Q3",
       "theme": "ESP-T04",
       "track": "A",
       "kind": "copy",
       "answer": "Seis",
       "fr": "Six",
       "example": "Hay seis manzanas.",
       "icon": "6️⃣"
      },
      {
       "id": "ESP-T01-A-Q3",
       "theme": "ESP-T01",
       "track": "A",
       "kind": "copy",
       "answer": "Hasta mañana",
       "fr": "À demain",
       "example": "Hasta mañana, Sara.",
       "icon": "📅"
      },
      {
       "id": "ESP-T05-A-Q5",
       "theme": "ESP-T05",
       "track": "A",
       "kind": "copy",
       "answer": "El triángulo es verde. El círculo es amarillo.",
       "fr": "Recopie la petite phrase.",
       "example": "El triángulo es verde. El círculo es amarillo.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T05-A-Q2",
       "theme": "ESP-T05",
       "track": "A",
       "kind": "build",
       "answer": "Blanco",
       "fr": "Blanc",
       "example": "El papel es blanco.",
       "icon": "⚪",
       "tiles": [
        "c",
        "o",
        "n",
        "B",
        "a",
        "l"
       ],
       "join": "",
       "target": "Blanco"
      },
      {
       "id": "ESP-T03-A-Q4",
       "theme": "ESP-T03",
       "track": "A",
       "kind": "build",
       "answer": "Triste",
       "fr": "Triste",
       "example": "Ana está triste.",
       "icon": "😢",
       "tiles": [
        "r",
        "t",
        "e",
        "i",
        "T",
        "s"
       ],
       "join": "",
       "target": "Triste"
      },
      {
       "id": "ESP-T03-A-Q1",
       "theme": "ESP-T03",
       "track": "A",
       "kind": "copy",
       "answer": "Triste",
       "fr": "Triste",
       "example": "Ana está triste.",
       "icon": "😢"
      },
      {
       "id": "ESP-T06-A-Q1",
       "theme": "ESP-T06",
       "track": "A",
       "kind": "copy",
       "answer": "La mochila",
       "fr": "Le cartable",
       "example": "La mochila es azul.",
       "icon": "🎒"
      },
      {
       "id": "ESP-T02-A-Q5",
       "theme": "ESP-T02",
       "track": "A",
       "kind": "copy",
       "answer": "—¿Cómo te llamas? —Me llamo Carla.",
       "fr": "Recopie la petite phrase.",
       "example": "—¿Cómo te llamas? —Me llamo Carla.",
       "icon": "✏️"
      }
     ]
    ]
   }
  },
  {
   "period": 2,
   "themeIds": [
    "ESP-T07",
    "ESP-T08",
    "ESP-T09",
    "ESP-T10",
    "ESP-T11",
    "ESP-T12"
   ],
   "banks": {
    "S": [
     [
      {
       "id": "ESP-T09-S-Q5",
       "theme": "ESP-T09",
       "track": "S",
       "kind": "recall",
       "answer": "El pájaro",
       "fr": "L’oiseau",
       "example": "El pájaro canta.",
       "icon": "🐦"
      },
      {
       "id": "ESP-T09-S-Q2",
       "theme": "ESP-T09",
       "track": "S",
       "kind": "build",
       "answer": "El gato",
       "fr": "Le chat",
       "example": "El gato duerme.",
       "icon": "🐈",
       "tiles": [
        "gato",
        "El"
       ],
       "join": " ",
       "target": "El gato"
      },
      {
       "id": "ESP-T12-S-Q2",
       "theme": "ESP-T12",
       "track": "S",
       "kind": "build",
       "answer": "La puerta",
       "fr": "La porte",
       "example": "Cierra la puerta.",
       "icon": "🚪",
       "tiles": [
        "puerta",
        "La"
       ],
       "join": " ",
       "target": "La puerta"
      },
      {
       "id": "ESP-T07-S-Q4",
       "theme": "ESP-T07",
       "track": "S",
       "kind": "build",
       "answer": "Mi mamá",
       "fr": "Ma maman",
       "example": "Esta es mi mamá.",
       "icon": "👩",
       "tiles": [
        "mamá",
        "Mi"
       ],
       "join": " ",
       "target": "Mi mamá"
      },
      {
       "id": "ESP-T10-S-Q1",
       "theme": "ESP-T10",
       "track": "S",
       "kind": "copy",
       "answer": "El agua",
       "fr": "L’eau",
       "example": "Quiero agua.",
       "icon": "💧"
      },
      {
       "id": "ESP-T08-S-Q3",
       "theme": "ESP-T08",
       "track": "S",
       "kind": "copy",
       "answer": "La nariz",
       "fr": "Le nez",
       "example": "Toca la nariz.",
       "icon": "👃"
      },
      {
       "id": "ESP-T11-S-Q3",
       "theme": "ESP-T11",
       "track": "S",
       "kind": "copy",
       "answer": "El vestido",
       "fr": "La robe",
       "example": "El vestido es rojo.",
       "icon": "👗"
      },
      {
       "id": "ESP-T10-S-Q4",
       "theme": "ESP-T10",
       "track": "S",
       "kind": "build",
       "answer": "El agua",
       "fr": "L’eau",
       "example": "Quiero agua.",
       "icon": "💧",
       "tiles": [
        "agua",
        "El"
       ],
       "join": " ",
       "target": "El agua"
      },
      {
       "id": "ESP-T07-S-Q1",
       "theme": "ESP-T07",
       "track": "S",
       "kind": "copy",
       "answer": "Mi mamá",
       "fr": "Ma maman",
       "example": "Esta es mi mamá.",
       "icon": "👩"
      },
      {
       "id": "ESP-T12-S-Q5",
       "theme": "ESP-T12",
       "track": "S",
       "kind": "recall",
       "answer": "La ventana",
       "fr": "La fenêtre",
       "example": "Abre la ventana.",
       "icon": "🪟"
      }
     ],
     [
      {
       "id": "ESP-T11-S-Q1",
       "theme": "ESP-T11",
       "track": "S",
       "kind": "copy",
       "answer": "La camiseta",
       "fr": "Le tee-shirt",
       "example": "Llevo una camiseta azul.",
       "icon": "👕"
      },
      {
       "id": "ESP-T10-S-Q2",
       "theme": "ESP-T10",
       "track": "S",
       "kind": "build",
       "answer": "La leche",
       "fr": "Le lait",
       "example": "Bebo leche.",
       "icon": "🥛",
       "tiles": [
        "leche",
        "La"
       ],
       "join": " ",
       "target": "La leche"
      },
      {
       "id": "ESP-T08-S-Q4",
       "theme": "ESP-T08",
       "track": "S",
       "kind": "build",
       "answer": "La cabeza",
       "fr": "La tête",
       "example": "Me duele la cabeza.",
       "icon": "🙂",
       "tiles": [
        "cabeza",
        "La"
       ],
       "join": " ",
       "target": "La cabeza"
      },
      {
       "id": "ESP-T12-S-Q3",
       "theme": "ESP-T12",
       "track": "S",
       "kind": "copy",
       "answer": "La ventana",
       "fr": "La fenêtre",
       "example": "Abre la ventana.",
       "icon": "🪟"
      },
      {
       "id": "ESP-T08-S-Q1",
       "theme": "ESP-T08",
       "track": "S",
       "kind": "copy",
       "answer": "La cabeza",
       "fr": "La tête",
       "example": "Me duele la cabeza.",
       "icon": "🙂"
      },
      {
       "id": "ESP-T11-S-Q4",
       "theme": "ESP-T11",
       "track": "S",
       "kind": "build",
       "answer": "La camiseta",
       "fr": "Le tee-shirt",
       "example": "Llevo una camiseta azul.",
       "icon": "👕",
       "tiles": [
        "camiseta",
        "La"
       ],
       "join": " ",
       "target": "La camiseta"
      },
      {
       "id": "ESP-T10-S-Q5",
       "theme": "ESP-T10",
       "track": "S",
       "kind": "recall",
       "answer": "El pan",
       "fr": "Le pain",
       "example": "Como pan.",
       "icon": "🍞"
      },
      {
       "id": "ESP-T09-S-Q3",
       "theme": "ESP-T09",
       "track": "S",
       "kind": "copy",
       "answer": "El pájaro",
       "fr": "L’oiseau",
       "example": "El pájaro canta.",
       "icon": "🐦"
      },
      {
       "id": "ESP-T07-S-Q5",
       "theme": "ESP-T07",
       "track": "S",
       "kind": "recall",
       "answer": "Mi hermano",
       "fr": "Mon frère",
       "example": "Mi hermano juega.",
       "icon": "👦"
      },
      {
       "id": "ESP-T07-S-Q2",
       "theme": "ESP-T07",
       "track": "S",
       "kind": "build",
       "answer": "Mi papá",
       "fr": "Mon papa",
       "example": "Este es mi papá.",
       "icon": "👨",
       "tiles": [
        "papá",
        "Mi"
       ],
       "join": " ",
       "target": "Mi papá"
      }
     ],
     [
      {
       "id": "ESP-T12-S-Q4",
       "theme": "ESP-T12",
       "track": "S",
       "kind": "build",
       "answer": "La casa",
       "fr": "La maison",
       "example": "Mi casa es pequeña.",
       "icon": "🏠",
       "tiles": [
        "casa",
        "La"
       ],
       "join": " ",
       "target": "La casa"
      },
      {
       "id": "ESP-T08-S-Q5",
       "theme": "ESP-T08",
       "track": "S",
       "kind": "recall",
       "answer": "La nariz",
       "fr": "Le nez",
       "example": "Toca la nariz.",
       "icon": "👃"
      },
      {
       "id": "ESP-T11-S-Q2",
       "theme": "ESP-T11",
       "track": "S",
       "kind": "build",
       "answer": "El pantalón",
       "fr": "Le pantalon",
       "example": "El pantalón es negro.",
       "icon": "👖",
       "tiles": [
        "pantalón",
        "El"
       ],
       "join": " ",
       "target": "El pantalón"
      },
      {
       "id": "ESP-T11-S-Q5",
       "theme": "ESP-T11",
       "track": "S",
       "kind": "recall",
       "answer": "El vestido",
       "fr": "La robe",
       "example": "El vestido es rojo.",
       "icon": "👗"
      },
      {
       "id": "ESP-T07-S-Q3",
       "theme": "ESP-T07",
       "track": "S",
       "kind": "copy",
       "answer": "Mi hermano",
       "fr": "Mon frère",
       "example": "Mi hermano juega.",
       "icon": "👦"
      },
      {
       "id": "ESP-T12-S-Q1",
       "theme": "ESP-T12",
       "track": "S",
       "kind": "copy",
       "answer": "La casa",
       "fr": "La maison",
       "example": "Mi casa es pequeña.",
       "icon": "🏠"
      },
      {
       "id": "ESP-T08-S-Q2",
       "theme": "ESP-T08",
       "track": "S",
       "kind": "build",
       "answer": "Los ojos",
       "fr": "Les yeux",
       "example": "Tengo dos ojos.",
       "icon": "👀",
       "tiles": [
        "ojos",
        "Los"
       ],
       "join": " ",
       "target": "Los ojos"
      },
      {
       "id": "ESP-T10-S-Q3",
       "theme": "ESP-T10",
       "track": "S",
       "kind": "copy",
       "answer": "El pan",
       "fr": "Le pain",
       "example": "Como pan.",
       "icon": "🍞"
      },
      {
       "id": "ESP-T09-S-Q1",
       "theme": "ESP-T09",
       "track": "S",
       "kind": "copy",
       "answer": "El perro",
       "fr": "Le chien",
       "example": "El perro corre.",
       "icon": "🐕"
      },
      {
       "id": "ESP-T09-S-Q4",
       "theme": "ESP-T09",
       "track": "S",
       "kind": "build",
       "answer": "El perro",
       "fr": "Le chien",
       "example": "El perro corre.",
       "icon": "🐕",
       "tiles": [
        "perro",
        "El"
       ],
       "join": " ",
       "target": "El perro"
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-T07-A-Q4",
       "theme": "ESP-T07",
       "track": "A",
       "kind": "build",
       "answer": "Mi hermana",
       "fr": "Ma sœur",
       "example": "Mi hermana canta.",
       "icon": "👧",
       "tiles": [
        "hermana",
        "Mi"
       ],
       "join": " ",
       "target": "Mi hermana"
      },
      {
       "id": "ESP-T12-A-Q5",
       "theme": "ESP-T12",
       "track": "A",
       "kind": "copy",
       "answer": "Mi mamá está en la cocina. Mi hermano está en el baño.",
       "fr": "Recopie la petite phrase.",
       "example": "Mi mamá está en la cocina. Mi hermano está en el baño.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T09-A-Q5",
       "theme": "ESP-T09",
       "track": "A",
       "kind": "copy",
       "answer": "El pez nada y el pájaro vuela.",
       "fr": "Recopie la petite phrase.",
       "example": "El pez nada y el pájaro vuela.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T10-A-Q4",
       "theme": "ESP-T10",
       "track": "A",
       "kind": "build",
       "answer": "La manzana",
       "fr": "La pomme",
       "example": "Quiero una manzana.",
       "icon": "🍎",
       "tiles": [
        "manzana",
        "La"
       ],
       "join": " ",
       "target": "La manzana"
      },
      {
       "id": "ESP-T11-A-Q3",
       "theme": "ESP-T11",
       "track": "A",
       "kind": "copy",
       "answer": "Los calcetines",
       "fr": "Les chaussettes",
       "example": "Tengo dos calcetines.",
       "icon": "🧦"
      },
      {
       "id": "ESP-T12-A-Q2",
       "theme": "ESP-T12",
       "track": "A",
       "kind": "build",
       "answer": "El baño",
       "fr": "La salle de bains",
       "example": "El baño está aquí.",
       "icon": "🛁",
       "tiles": [
        "baño",
        "El"
       ],
       "join": " ",
       "target": "El baño"
      },
      {
       "id": "ESP-T10-A-Q1",
       "theme": "ESP-T10",
       "track": "A",
       "kind": "copy",
       "answer": "La manzana",
       "fr": "La pomme",
       "example": "Quiero una manzana.",
       "icon": "🍎"
      },
      {
       "id": "ESP-T07-A-Q1",
       "theme": "ESP-T07",
       "track": "A",
       "kind": "copy",
       "answer": "Mi hermana",
       "fr": "Ma sœur",
       "example": "Mi hermana canta.",
       "icon": "👧"
      },
      {
       "id": "ESP-T08-A-Q3",
       "theme": "ESP-T08",
       "track": "A",
       "kind": "copy",
       "answer": "La mano",
       "fr": "La main",
       "example": "Levanta la mano.",
       "icon": "✋"
      },
      {
       "id": "ESP-T09-A-Q2",
       "theme": "ESP-T09",
       "track": "A",
       "kind": "build",
       "answer": "El conejo",
       "fr": "Le lapin",
       "example": "El conejo come hierba.",
       "icon": "🐇",
       "tiles": [
        "conejo",
        "El"
       ],
       "join": " ",
       "target": "El conejo"
      }
     ],
     [
      {
       "id": "ESP-T11-A-Q4",
       "theme": "ESP-T11",
       "track": "A",
       "kind": "build",
       "answer": "La falda",
       "fr": "La jupe",
       "example": "La falda es verde.",
       "icon": "👗",
       "tiles": [
        "falda",
        "La"
       ],
       "join": " ",
       "target": "La falda"
      },
      {
       "id": "ESP-T11-A-Q1",
       "theme": "ESP-T11",
       "track": "A",
       "kind": "copy",
       "answer": "La falda",
       "fr": "La jupe",
       "example": "La falda es verde.",
       "icon": "👗"
      },
      {
       "id": "ESP-T12-A-Q3",
       "theme": "ESP-T12",
       "track": "A",
       "kind": "copy",
       "answer": "El dormitorio",
       "fr": "La chambre",
       "example": "Este es mi dormitorio.",
       "icon": "🛏️"
      },
      {
       "id": "ESP-T07-A-Q2",
       "theme": "ESP-T07",
       "track": "A",
       "kind": "build",
       "answer": "Mi abuela",
       "fr": "Ma grand-mère",
       "example": "Mi abuela lee.",
       "icon": "👵",
       "tiles": [
        "abuela",
        "Mi"
       ],
       "join": " ",
       "target": "Mi abuela"
      },
      {
       "id": "ESP-T09-A-Q3",
       "theme": "ESP-T09",
       "track": "A",
       "kind": "copy",
       "answer": "El caballo",
       "fr": "Le cheval",
       "example": "El caballo camina.",
       "icon": "🐎"
      },
      {
       "id": "ESP-T08-A-Q4",
       "theme": "ESP-T08",
       "track": "A",
       "kind": "build",
       "answer": "La boca",
       "fr": "La bouche",
       "example": "Abre la boca.",
       "icon": "👄",
       "tiles": [
        "boca",
        "La"
       ],
       "join": " ",
       "target": "La boca"
      },
      {
       "id": "ESP-T10-A-Q2",
       "theme": "ESP-T10",
       "track": "A",
       "kind": "build",
       "answer": "El plátano",
       "fr": "La banane",
       "example": "El plátano es amarillo.",
       "icon": "🍌",
       "tiles": [
        "plátano",
        "El"
       ],
       "join": " ",
       "target": "El plátano"
      },
      {
       "id": "ESP-T07-A-Q5",
       "theme": "ESP-T07",
       "track": "A",
       "kind": "copy",
       "answer": "Mi abuela está en casa. Mi abuelo está en el jardín.",
       "fr": "Recopie la petite phrase.",
       "example": "Mi abuela está en casa. Mi abuelo está en el jardín.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T08-A-Q1",
       "theme": "ESP-T08",
       "track": "A",
       "kind": "copy",
       "answer": "La boca",
       "fr": "La bouche",
       "example": "Abre la boca.",
       "icon": "👄"
      },
      {
       "id": "ESP-T10-A-Q5",
       "theme": "ESP-T10",
       "track": "A",
       "kind": "copy",
       "answer": "Para merendar, Ana tiene una pera y queso.",
       "fr": "Recopie la petite phrase.",
       "example": "Para merendar, Ana tiene una pera y queso.",
       "icon": "✏️"
      }
     ],
     [
      {
       "id": "ESP-T09-A-Q4",
       "theme": "ESP-T09",
       "track": "A",
       "kind": "build",
       "answer": "El pez",
       "fr": "Le poisson",
       "example": "El pez nada.",
       "icon": "🐟",
       "tiles": [
        "pez",
        "El"
       ],
       "join": " ",
       "target": "El pez"
      },
      {
       "id": "ESP-T12-A-Q4",
       "theme": "ESP-T12",
       "track": "A",
       "kind": "build",
       "answer": "La cocina",
       "fr": "La cuisine",
       "example": "Mi papá está en la cocina.",
       "icon": "🍳",
       "tiles": [
        "cocina",
        "La"
       ],
       "join": " ",
       "target": "La cocina"
      },
      {
       "id": "ESP-T11-A-Q2",
       "theme": "ESP-T11",
       "track": "A",
       "kind": "build",
       "answer": "Los zapatos",
       "fr": "Les chaussures",
       "example": "Mis zapatos son blancos.",
       "icon": "👟",
       "tiles": [
        "zapatos",
        "Los"
       ],
       "join": " ",
       "target": "Los zapatos"
      },
      {
       "id": "ESP-T09-A-Q1",
       "theme": "ESP-T09",
       "track": "A",
       "kind": "copy",
       "answer": "El pez",
       "fr": "Le poisson",
       "example": "El pez nada.",
       "icon": "🐟"
      },
      {
       "id": "ESP-T12-A-Q1",
       "theme": "ESP-T12",
       "track": "A",
       "kind": "copy",
       "answer": "La cocina",
       "fr": "La cuisine",
       "example": "Mi papá está en la cocina.",
       "icon": "🍳"
      },
      {
       "id": "ESP-T11-A-Q5",
       "theme": "ESP-T11",
       "track": "A",
       "kind": "copy",
       "answer": "Hace frío. Me pongo el abrigo y la bufanda.",
       "fr": "Recopie la petite phrase.",
       "example": "Hace frío. Me pongo el abrigo y la bufanda.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T08-A-Q5",
       "theme": "ESP-T08",
       "track": "A",
       "kind": "copy",
       "answer": "Me lavo las manos y los dientes.",
       "fr": "Recopie la petite phrase.",
       "example": "Me lavo las manos y los dientes.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T08-A-Q2",
       "theme": "ESP-T08",
       "track": "A",
       "kind": "build",
       "answer": "Las orejas",
       "fr": "Les oreilles",
       "example": "Tengo dos orejas.",
       "icon": "👂",
       "tiles": [
        "orejas",
        "Las"
       ],
       "join": " ",
       "target": "Las orejas"
      },
      {
       "id": "ESP-T07-A-Q3",
       "theme": "ESP-T07",
       "track": "A",
       "kind": "copy",
       "answer": "Mi abuelo",
       "fr": "Mon grand-père",
       "example": "Mi abuelo cocina.",
       "icon": "👴"
      },
      {
       "id": "ESP-T10-A-Q3",
       "theme": "ESP-T10",
       "track": "A",
       "kind": "copy",
       "answer": "La pera",
       "fr": "La poire",
       "example": "Como una pera.",
       "icon": "🍐"
      }
     ]
    ]
   }
  },
  {
   "period": 3,
   "themeIds": [
    "ESP-T13",
    "ESP-T14",
    "ESP-T15",
    "ESP-T16",
    "ESP-T17",
    "ESP-T18"
   ],
   "banks": {
    "S": [
     [
      {
       "id": "ESP-T13-S-Q4",
       "theme": "ESP-T13",
       "track": "S",
       "kind": "build",
       "answer": "Lunes",
       "fr": "Lundi",
       "example": "Hoy es lunes.",
       "icon": "📅",
       "tiles": [
        "e",
        "n",
        "u",
        "s",
        "L"
       ],
       "join": "",
       "target": "Lunes"
      },
      {
       "id": "ESP-T15-S-Q2",
       "theme": "ESP-T15",
       "track": "S",
       "kind": "build",
       "answer": "Me lavo",
       "fr": "Je me lave",
       "example": "Me lavo las manos.",
       "icon": "🧼",
       "tiles": [
        "lavo",
        "Me"
       ],
       "join": " ",
       "target": "Me lavo"
      },
      {
       "id": "ESP-T16-S-Q4",
       "theme": "ESP-T16",
       "track": "S",
       "kind": "build",
       "answer": "La mañana",
       "fr": "Le matin",
       "example": "Leo por la mañana.",
       "icon": "🌅",
       "tiles": [
        "mañana",
        "La"
       ],
       "join": " ",
       "target": "La mañana"
      },
      {
       "id": "ESP-T17-S-Q3",
       "theme": "ESP-T17",
       "track": "S",
       "kind": "copy",
       "answer": "El judo",
       "fr": "Le judo",
       "example": "Practico judo.",
       "icon": "🥋"
      },
      {
       "id": "ESP-T15-S-Q5",
       "theme": "ESP-T15",
       "track": "S",
       "kind": "recall",
       "answer": "Me visto",
       "fr": "Je m’habille",
       "example": "Me visto por la mañana.",
       "icon": "👕"
      },
      {
       "id": "ESP-T18-S-Q2",
       "theme": "ESP-T18",
       "track": "S",
       "kind": "build",
       "answer": "No me gusta",
       "fr": "Je n’aime pas",
       "example": "No me gusta el limón.",
       "icon": "🙅",
       "tiles": [
        "me",
        "No",
        "gusta"
       ],
       "join": " ",
       "target": "No me gusta"
      },
      {
       "id": "ESP-T18-S-Q5",
       "theme": "ESP-T18",
       "track": "S",
       "kind": "recall",
       "answer": "Me encanta",
       "fr": "J’adore",
       "example": "Me encanta bailar.",
       "icon": "🤩"
      },
      {
       "id": "ESP-T14-S-Q3",
       "theme": "ESP-T14",
       "track": "S",
       "kind": "copy",
       "answer": "La nieve",
       "fr": "La neige",
       "example": "Hay nieve en la montaña.",
       "icon": "❄️"
      },
      {
       "id": "ESP-T13-S-Q1",
       "theme": "ESP-T13",
       "track": "S",
       "kind": "copy",
       "answer": "Lunes",
       "fr": "Lundi",
       "example": "Hoy es lunes.",
       "icon": "📅"
      },
      {
       "id": "ESP-T16-S-Q1",
       "theme": "ESP-T16",
       "track": "S",
       "kind": "copy",
       "answer": "La mañana",
       "fr": "Le matin",
       "example": "Leo por la mañana.",
       "icon": "🌅"
      }
     ],
     [
      {
       "id": "ESP-T14-S-Q4",
       "theme": "ESP-T14",
       "track": "S",
       "kind": "build",
       "answer": "El sol",
       "fr": "Le soleil",
       "example": "Sale el sol.",
       "icon": "☀️",
       "tiles": [
        "sol",
        "El"
       ],
       "join": " ",
       "target": "El sol"
      },
      {
       "id": "ESP-T17-S-Q4",
       "theme": "ESP-T17",
       "track": "S",
       "kind": "build",
       "answer": "El fútbol",
       "fr": "Le football",
       "example": "Juego al fútbol.",
       "icon": "⚽",
       "tiles": [
        "fútbol",
        "El"
       ],
       "join": " ",
       "target": "El fútbol"
      },
      {
       "id": "ESP-T16-S-Q2",
       "theme": "ESP-T16",
       "track": "S",
       "kind": "build",
       "answer": "La tarde",
       "fr": "L’après-midi",
       "example": "Juego por la tarde.",
       "icon": "☀️",
       "tiles": [
        "tarde",
        "La"
       ],
       "join": " ",
       "target": "La tarde"
      },
      {
       "id": "ESP-T15-S-Q3",
       "theme": "ESP-T15",
       "track": "S",
       "kind": "copy",
       "answer": "Me visto",
       "fr": "Je m’habille",
       "example": "Me visto por la mañana.",
       "icon": "👕"
      },
      {
       "id": "ESP-T14-S-Q1",
       "theme": "ESP-T14",
       "track": "S",
       "kind": "copy",
       "answer": "El sol",
       "fr": "Le soleil",
       "example": "Sale el sol.",
       "icon": "☀️"
      },
      {
       "id": "ESP-T13-S-Q2",
       "theme": "ESP-T13",
       "track": "S",
       "kind": "build",
       "answer": "Martes",
       "fr": "Mardi",
       "example": "El martes tengo judo.",
       "icon": "📅",
       "tiles": [
        "M",
        "a",
        "s",
        "e",
        "t",
        "r"
       ],
       "join": "",
       "target": "Martes"
      },
      {
       "id": "ESP-T16-S-Q5",
       "theme": "ESP-T16",
       "track": "S",
       "kind": "recall",
       "answer": "La noche",
       "fr": "Le soir, la nuit",
       "example": "Duermo por la noche.",
       "icon": "🌙"
      },
      {
       "id": "ESP-T13-S-Q5",
       "theme": "ESP-T13",
       "track": "S",
       "kind": "recall",
       "answer": "Miércoles",
       "fr": "Mercredi",
       "example": "Hoy es miércoles.",
       "icon": "📅"
      },
      {
       "id": "ESP-T17-S-Q1",
       "theme": "ESP-T17",
       "track": "S",
       "kind": "copy",
       "answer": "El fútbol",
       "fr": "Le football",
       "example": "Juego al fútbol.",
       "icon": "⚽"
      },
      {
       "id": "ESP-T18-S-Q3",
       "theme": "ESP-T18",
       "track": "S",
       "kind": "copy",
       "answer": "Me encanta",
       "fr": "J’adore",
       "example": "Me encanta bailar.",
       "icon": "🤩"
      }
     ],
     [
      {
       "id": "ESP-T18-S-Q1",
       "theme": "ESP-T18",
       "track": "S",
       "kind": "copy",
       "answer": "Me gusta",
       "fr": "J’aime",
       "example": "Me gusta el queso.",
       "icon": "❤️"
      },
      {
       "id": "ESP-T14-S-Q5",
       "theme": "ESP-T14",
       "track": "S",
       "kind": "recall",
       "answer": "La nieve",
       "fr": "La neige",
       "example": "Hay nieve en la montaña.",
       "icon": "❄️"
      },
      {
       "id": "ESP-T17-S-Q5",
       "theme": "ESP-T17",
       "track": "S",
       "kind": "recall",
       "answer": "El judo",
       "fr": "Le judo",
       "example": "Practico judo.",
       "icon": "🥋"
      },
      {
       "id": "ESP-T13-S-Q3",
       "theme": "ESP-T13",
       "track": "S",
       "kind": "copy",
       "answer": "Miércoles",
       "fr": "Mercredi",
       "example": "Hoy es miércoles.",
       "icon": "📅"
      },
      {
       "id": "ESP-T18-S-Q4",
       "theme": "ESP-T18",
       "track": "S",
       "kind": "build",
       "answer": "Me gusta",
       "fr": "J’aime",
       "example": "Me gusta el queso.",
       "icon": "❤️",
       "tiles": [
        "gusta",
        "Me"
       ],
       "join": " ",
       "target": "Me gusta"
      },
      {
       "id": "ESP-T15-S-Q4",
       "theme": "ESP-T15",
       "track": "S",
       "kind": "build",
       "answer": "Me levanto",
       "fr": "Je me lève",
       "example": "Me levanto temprano.",
       "icon": "🛏️",
       "tiles": [
        "levanto",
        "Me"
       ],
       "join": " ",
       "target": "Me levanto"
      },
      {
       "id": "ESP-T17-S-Q2",
       "theme": "ESP-T17",
       "track": "S",
       "kind": "build",
       "answer": "El baloncesto",
       "fr": "Le basketball",
       "example": "Practico baloncesto.",
       "icon": "🏀",
       "tiles": [
        "baloncesto",
        "El"
       ],
       "join": " ",
       "target": "El baloncesto"
      },
      {
       "id": "ESP-T15-S-Q1",
       "theme": "ESP-T15",
       "track": "S",
       "kind": "copy",
       "answer": "Me levanto",
       "fr": "Je me lève",
       "example": "Me levanto temprano.",
       "icon": "🛏️"
      },
      {
       "id": "ESP-T14-S-Q2",
       "theme": "ESP-T14",
       "track": "S",
       "kind": "build",
       "answer": "La lluvia",
       "fr": "La pluie",
       "example": "Escucho la lluvia.",
       "icon": "🌧️",
       "tiles": [
        "lluvia",
        "La"
       ],
       "join": " ",
       "target": "La lluvia"
      },
      {
       "id": "ESP-T16-S-Q3",
       "theme": "ESP-T16",
       "track": "S",
       "kind": "copy",
       "answer": "La noche",
       "fr": "Le soir, la nuit",
       "example": "Duermo por la noche.",
       "icon": "🌙"
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-T16-A-Q1",
       "theme": "ESP-T16",
       "track": "A",
       "kind": "copy",
       "answer": "Las siete",
       "fr": "Sept heures",
       "example": "Son las siete.",
       "icon": "🕖"
      },
      {
       "id": "ESP-T16-A-Q4",
       "theme": "ESP-T16",
       "track": "A",
       "kind": "build",
       "answer": "Las siete",
       "fr": "Sept heures",
       "example": "Son las siete.",
       "icon": "🕖",
       "tiles": [
        "siete",
        "Las"
       ],
       "join": " ",
       "target": "Las siete"
      },
      {
       "id": "ESP-T15-A-Q2",
       "theme": "ESP-T15",
       "track": "A",
       "kind": "build",
       "answer": "Voy al colegio",
       "fr": "Je vais à l’école",
       "example": "Voy al colegio a pie.",
       "icon": "🏫",
       "tiles": [
        "al",
        "Voy",
        "colegio"
       ],
       "join": " ",
       "target": "Voy al colegio"
      },
      {
       "id": "ESP-T17-A-Q3",
       "theme": "ESP-T17",
       "track": "A",
       "kind": "copy",
       "answer": "Saltar",
       "fr": "Sauter",
       "example": "Puedo saltar.",
       "icon": "🦘"
      },
      {
       "id": "ESP-T18-A-Q5",
       "theme": "ESP-T18",
       "track": "A",
       "kind": "copy",
       "answer": "Quiero agua. No quiero zumo.",
       "fr": "Recopie la petite phrase.",
       "example": "Quiero agua. No quiero zumo.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T18-A-Q2",
       "theme": "ESP-T18",
       "track": "A",
       "kind": "build",
       "answer": "Quiero",
       "fr": "Je veux",
       "example": "Quiero agua, por favor.",
       "icon": "🙋",
       "tiles": [
        "u",
        "Q",
        "e",
        "o",
        "i",
        "r"
       ],
       "join": "",
       "target": "Quiero"
      },
      {
       "id": "ESP-T14-A-Q3",
       "theme": "ESP-T14",
       "track": "A",
       "kind": "copy",
       "answer": "Hace frío",
       "fr": "Il fait froid",
       "example": "Hoy hace frío.",
       "icon": "🥶"
      },
      {
       "id": "ESP-T13-A-Q4",
       "theme": "ESP-T13",
       "track": "A",
       "kind": "build",
       "answer": "Jueves",
       "fr": "Jeudi",
       "example": "Mañana es jueves.",
       "icon": "📅",
       "tiles": [
        "v",
        "e",
        "J",
        "s",
        "u",
        "e"
       ],
       "join": "",
       "target": "Jueves"
      },
      {
       "id": "ESP-T15-A-Q5",
       "theme": "ESP-T15",
       "track": "A",
       "kind": "copy",
       "answer": "Por la tarde juego. Por la noche leo y me acuesto.",
       "fr": "Recopie la petite phrase.",
       "example": "Por la tarde juego. Por la noche leo y me acuesto.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T13-A-Q1",
       "theme": "ESP-T13",
       "track": "A",
       "kind": "copy",
       "answer": "Jueves",
       "fr": "Jeudi",
       "example": "Mañana es jueves.",
       "icon": "📅"
      }
     ],
     [
      {
       "id": "ESP-T14-A-Q1",
       "theme": "ESP-T14",
       "track": "A",
       "kind": "copy",
       "answer": "El viento",
       "fr": "Le vent",
       "example": "Sopla el viento.",
       "icon": "💨"
      },
      {
       "id": "ESP-T18-A-Q3",
       "theme": "ESP-T18",
       "track": "A",
       "kind": "copy",
       "answer": "No quiero",
       "fr": "Je ne veux pas",
       "example": "No quiero más pan.",
       "icon": "✋"
      },
      {
       "id": "ESP-T17-A-Q1",
       "theme": "ESP-T17",
       "track": "A",
       "kind": "copy",
       "answer": "La natación",
       "fr": "La natation",
       "example": "Me gusta la natación.",
       "icon": "🏊"
      },
      {
       "id": "ESP-T17-A-Q4",
       "theme": "ESP-T17",
       "track": "A",
       "kind": "build",
       "answer": "La natación",
       "fr": "La natation",
       "example": "Me gusta la natación.",
       "icon": "🏊",
       "tiles": [
        "natación",
        "La"
       ],
       "join": " ",
       "target": "La natación"
      },
      {
       "id": "ESP-T13-A-Q2",
       "theme": "ESP-T13",
       "track": "A",
       "kind": "build",
       "answer": "Viernes",
       "fr": "Vendredi",
       "example": "El viernes voy al parque.",
       "icon": "📅",
       "tiles": [
        "s",
        "e",
        "i",
        "n",
        "e",
        "r",
        "V"
       ],
       "join": "",
       "target": "Viernes"
      },
      {
       "id": "ESP-T14-A-Q4",
       "theme": "ESP-T14",
       "track": "A",
       "kind": "build",
       "answer": "El viento",
       "fr": "Le vent",
       "example": "Sopla el viento.",
       "icon": "💨",
       "tiles": [
        "viento",
        "El"
       ],
       "join": " ",
       "target": "El viento"
      },
      {
       "id": "ESP-T15-A-Q3",
       "theme": "ESP-T15",
       "track": "A",
       "kind": "copy",
       "answer": "Como",
       "fr": "Je mange",
       "example": "Como con mis amigos.",
       "icon": "🍽️"
      },
      {
       "id": "ESP-T16-A-Q5",
       "theme": "ESP-T16",
       "track": "A",
       "kind": "copy",
       "answer": "Son las ocho. Voy al colegio.",
       "fr": "Recopie la petite phrase.",
       "example": "Son las ocho. Voy al colegio.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T16-A-Q2",
       "theme": "ESP-T16",
       "track": "A",
       "kind": "build",
       "answer": "Las ocho",
       "fr": "Huit heures",
       "example": "Son las ocho.",
       "icon": "🕗",
       "tiles": [
        "ocho",
        "Las"
       ],
       "join": " ",
       "target": "Las ocho"
      },
      {
       "id": "ESP-T13-A-Q5",
       "theme": "ESP-T13",
       "track": "A",
       "kind": "copy",
       "answer": "Ayer fue martes. Hoy es miércoles.",
       "fr": "Recopie la petite phrase.",
       "example": "Ayer fue martes. Hoy es miércoles.",
       "icon": "✏️"
      }
     ],
     [
      {
       "id": "ESP-T16-A-Q3",
       "theme": "ESP-T16",
       "track": "A",
       "kind": "copy",
       "answer": "Las nueve",
       "fr": "Neuf heures",
       "example": "Son las nueve.",
       "icon": "🕘"
      },
      {
       "id": "ESP-T15-A-Q4",
       "theme": "ESP-T15",
       "track": "A",
       "kind": "build",
       "answer": "Desayuno",
       "fr": "Je prends mon petit-déjeuner",
       "example": "Desayuno con mi mamá.",
       "icon": "🥣",
       "tiles": [
        "a",
        "y",
        "D",
        "e",
        "o",
        "s",
        "u",
        "n"
       ],
       "join": "",
       "target": "Desayuno"
      },
      {
       "id": "ESP-T18-A-Q1",
       "theme": "ESP-T18",
       "track": "A",
       "kind": "copy",
       "answer": "Prefiero",
       "fr": "Je préfère",
       "example": "Prefiero el libro azul.",
       "icon": "⭐"
      },
      {
       "id": "ESP-T17-A-Q2",
       "theme": "ESP-T17",
       "track": "A",
       "kind": "build",
       "answer": "Correr",
       "fr": "Courir",
       "example": "Me gusta correr.",
       "icon": "🏃",
       "tiles": [
        "C",
        "r",
        "r",
        "e",
        "o",
        "r"
       ],
       "join": "",
       "target": "Correr"
      },
      {
       "id": "ESP-T18-A-Q4",
       "theme": "ESP-T18",
       "track": "A",
       "kind": "build",
       "answer": "Prefiero",
       "fr": "Je préfère",
       "example": "Prefiero el libro azul.",
       "icon": "⭐",
       "tiles": [
        "f",
        "e",
        "r",
        "i",
        "o",
        "P",
        "e",
        "r"
       ],
       "join": "",
       "target": "Prefiero"
      },
      {
       "id": "ESP-T17-A-Q5",
       "theme": "ESP-T17",
       "track": "A",
       "kind": "copy",
       "answer": "Ana practica natación y Luis juega al baloncesto.",
       "fr": "Recopie la petite phrase.",
       "example": "Ana practica natación y Luis juega al baloncesto.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T15-A-Q1",
       "theme": "ESP-T15",
       "track": "A",
       "kind": "copy",
       "answer": "Desayuno",
       "fr": "Je prends mon petit-déjeuner",
       "example": "Desayuno con mi mamá.",
       "icon": "🥣"
      },
      {
       "id": "ESP-T14-A-Q5",
       "theme": "ESP-T14",
       "track": "A",
       "kind": "copy",
       "answer": "Es invierno. Hay nieve en la montaña.",
       "fr": "Recopie la petite phrase.",
       "example": "Es invierno. Hay nieve en la montaña.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T14-A-Q2",
       "theme": "ESP-T14",
       "track": "A",
       "kind": "build",
       "answer": "Hace calor",
       "fr": "Il fait chaud",
       "example": "Hoy hace calor.",
       "icon": "🌞",
       "tiles": [
        "calor",
        "Hace"
       ],
       "join": " ",
       "target": "Hace calor"
      },
      {
       "id": "ESP-T13-A-Q3",
       "theme": "ESP-T13",
       "track": "A",
       "kind": "copy",
       "answer": "Sábado",
       "fr": "Samedi",
       "example": "El sábado juego.",
       "icon": "📅"
      }
     ]
    ]
   }
  },
  {
   "period": 4,
   "themeIds": [
    "ESP-T19",
    "ESP-T20",
    "ESP-T21",
    "ESP-T22",
    "ESP-T23",
    "ESP-T24"
   ],
   "banks": {
    "S": [
     [
      {
       "id": "ESP-T20-S-Q3",
       "theme": "ESP-T20",
       "track": "S",
       "kind": "copy",
       "answer": "El colegio",
       "fr": "L’école",
       "example": "El colegio está cerca.",
       "icon": "🏫"
      },
      {
       "id": "ESP-T24-S-Q5",
       "theme": "ESP-T24",
       "track": "S",
       "kind": "recall",
       "answer": "Claro",
       "fr": "Bien sûr",
       "example": "Claro, te ayudo.",
       "icon": "👍"
      },
      {
       "id": "ESP-T21-S-Q2",
       "theme": "ESP-T21",
       "track": "S",
       "kind": "build",
       "answer": "A la izquierda",
       "fr": "À gauche",
       "example": "Gira a la izquierda.",
       "icon": "⬅️",
       "tiles": [
        "izquierda",
        "la",
        "A"
       ],
       "join": " ",
       "target": "A la izquierda"
      },
      {
       "id": "ESP-T19-S-Q4",
       "theme": "ESP-T19",
       "track": "S",
       "kind": "build",
       "answer": "El coche",
       "fr": "La voiture",
       "example": "Voy en coche.",
       "icon": "🚗",
       "tiles": [
        "coche",
        "El"
       ],
       "join": " ",
       "target": "El coche"
      },
      {
       "id": "ESP-T21-S-Q5",
       "theme": "ESP-T21",
       "track": "S",
       "kind": "recall",
       "answer": "Recto",
       "fr": "Tout droit",
       "example": "Sigue recto.",
       "icon": "⬆️"
      },
      {
       "id": "ESP-T19-S-Q1",
       "theme": "ESP-T19",
       "track": "S",
       "kind": "copy",
       "answer": "El coche",
       "fr": "La voiture",
       "example": "Voy en coche.",
       "icon": "🚗"
      },
      {
       "id": "ESP-T22-S-Q4",
       "theme": "ESP-T22",
       "track": "S",
       "kind": "build",
       "answer": "Comprar",
       "fr": "Acheter",
       "example": "Quiero comprar pan.",
       "icon": "🛒",
       "tiles": [
        "o",
        "p",
        "m",
        "r",
        "C",
        "a",
        "r"
       ],
       "join": "",
       "target": "Comprar"
      },
      {
       "id": "ESP-T22-S-Q1",
       "theme": "ESP-T22",
       "track": "S",
       "kind": "copy",
       "answer": "Comprar",
       "fr": "Acheter",
       "example": "Quiero comprar pan.",
       "icon": "🛒"
      },
      {
       "id": "ESP-T23-S-Q3",
       "theme": "ESP-T23",
       "track": "S",
       "kind": "copy",
       "answer": "La sopa",
       "fr": "La soupe",
       "example": "La sopa está caliente.",
       "icon": "🥣"
      },
      {
       "id": "ESP-T24-S-Q2",
       "theme": "ESP-T24",
       "track": "S",
       "kind": "build",
       "answer": "¿Me ayudas?",
       "fr": "Peux-tu m’aider ?",
       "example": "¿Me ayudas con el libro?",
       "icon": "🤝",
       "tiles": [
        "ayudas?",
        "¿Me"
       ],
       "join": " ",
       "target": "¿Me ayudas?"
      }
     ],
     [
      {
       "id": "ESP-T24-S-Q3",
       "theme": "ESP-T24",
       "track": "S",
       "kind": "copy",
       "answer": "Claro",
       "fr": "Bien sûr",
       "example": "Claro, te ayudo.",
       "icon": "👍"
      },
      {
       "id": "ESP-T20-S-Q4",
       "theme": "ESP-T20",
       "track": "S",
       "kind": "build",
       "answer": "El parque",
       "fr": "Le parc",
       "example": "Juego en el parque.",
       "icon": "🌳",
       "tiles": [
        "parque",
        "El"
       ],
       "join": " ",
       "target": "El parque"
      },
      {
       "id": "ESP-T19-S-Q2",
       "theme": "ESP-T19",
       "track": "S",
       "kind": "build",
       "answer": "El autobús",
       "fr": "Le bus",
       "example": "Vamos en autobús.",
       "icon": "🚌",
       "tiles": [
        "autobús",
        "El"
       ],
       "join": " ",
       "target": "El autobús"
      },
      {
       "id": "ESP-T23-S-Q4",
       "theme": "ESP-T23",
       "track": "S",
       "kind": "build",
       "answer": "La carta",
       "fr": "Le menu",
       "example": "La carta, por favor.",
       "icon": "📋",
       "tiles": [
        "carta",
        "La"
       ],
       "join": " ",
       "target": "La carta"
      },
      {
       "id": "ESP-T23-S-Q1",
       "theme": "ESP-T23",
       "track": "S",
       "kind": "copy",
       "answer": "La carta",
       "fr": "Le menu",
       "example": "La carta, por favor.",
       "icon": "📋"
      },
      {
       "id": "ESP-T22-S-Q2",
       "theme": "ESP-T22",
       "track": "S",
       "kind": "build",
       "answer": "Vender",
       "fr": "Vendre",
       "example": "Ella quiere vender fruta.",
       "icon": "🏪",
       "tiles": [
        "V",
        "e",
        "d",
        "n",
        "r",
        "e"
       ],
       "join": "",
       "target": "Vender"
      },
      {
       "id": "ESP-T22-S-Q5",
       "theme": "ESP-T22",
       "track": "S",
       "kind": "recall",
       "answer": "¿Cuánto cuesta?",
       "fr": "Combien ça coûte ?",
       "example": "¿Cuánto cuesta la manzana?",
       "icon": "❓"
      },
      {
       "id": "ESP-T21-S-Q3",
       "theme": "ESP-T21",
       "track": "S",
       "kind": "copy",
       "answer": "Recto",
       "fr": "Tout droit",
       "example": "Sigue recto.",
       "icon": "⬆️"
      },
      {
       "id": "ESP-T19-S-Q5",
       "theme": "ESP-T19",
       "track": "S",
       "kind": "recall",
       "answer": "El tren",
       "fr": "Le train",
       "example": "El tren llega.",
       "icon": "🚆"
      },
      {
       "id": "ESP-T20-S-Q1",
       "theme": "ESP-T20",
       "track": "S",
       "kind": "copy",
       "answer": "El parque",
       "fr": "Le parc",
       "example": "Juego en el parque.",
       "icon": "🌳"
      }
     ],
     [
      {
       "id": "ESP-T24-S-Q4",
       "theme": "ESP-T24",
       "track": "S",
       "kind": "build",
       "answer": "¿Quieres jugar?",
       "fr": "Veux-tu jouer ?",
       "example": "Hola, ¿quieres jugar?",
       "icon": "⚽",
       "tiles": [
        "jugar?",
        "¿Quieres"
       ],
       "join": " ",
       "target": "¿Quieres jugar?"
      },
      {
       "id": "ESP-T20-S-Q2",
       "theme": "ESP-T20",
       "track": "S",
       "kind": "build",
       "answer": "La biblioteca",
       "fr": "La bibliothèque",
       "example": "Voy a la biblioteca.",
       "icon": "📚",
       "tiles": [
        "biblioteca",
        "La"
       ],
       "join": " ",
       "target": "La biblioteca"
      },
      {
       "id": "ESP-T20-S-Q5",
       "theme": "ESP-T20",
       "track": "S",
       "kind": "recall",
       "answer": "El colegio",
       "fr": "L’école",
       "example": "El colegio está cerca.",
       "icon": "🏫"
      },
      {
       "id": "ESP-T23-S-Q5",
       "theme": "ESP-T23",
       "track": "S",
       "kind": "recall",
       "answer": "La sopa",
       "fr": "La soupe",
       "example": "La sopa está caliente.",
       "icon": "🥣"
      },
      {
       "id": "ESP-T21-S-Q4",
       "theme": "ESP-T21",
       "track": "S",
       "kind": "build",
       "answer": "A la derecha",
       "fr": "À droite",
       "example": "Gira a la derecha.",
       "icon": "➡️",
       "tiles": [
        "A",
        "derecha",
        "la"
       ],
       "join": " ",
       "target": "A la derecha"
      },
      {
       "id": "ESP-T24-S-Q1",
       "theme": "ESP-T24",
       "track": "S",
       "kind": "copy",
       "answer": "¿Quieres jugar?",
       "fr": "Veux-tu jouer ?",
       "example": "Hola, ¿quieres jugar?",
       "icon": "⚽"
      },
      {
       "id": "ESP-T21-S-Q1",
       "theme": "ESP-T21",
       "track": "S",
       "kind": "copy",
       "answer": "A la derecha",
       "fr": "À droite",
       "example": "Gira a la derecha.",
       "icon": "➡️"
      },
      {
       "id": "ESP-T23-S-Q2",
       "theme": "ESP-T23",
       "track": "S",
       "kind": "build",
       "answer": "El plato",
       "fr": "Le plat",
       "example": "Quiero este plato.",
       "icon": "🍽️",
       "tiles": [
        "plato",
        "El"
       ],
       "join": " ",
       "target": "El plato"
      },
      {
       "id": "ESP-T19-S-Q3",
       "theme": "ESP-T19",
       "track": "S",
       "kind": "copy",
       "answer": "El tren",
       "fr": "Le train",
       "example": "El tren llega.",
       "icon": "🚆"
      },
      {
       "id": "ESP-T22-S-Q3",
       "theme": "ESP-T22",
       "track": "S",
       "kind": "copy",
       "answer": "¿Cuánto cuesta?",
       "fr": "Combien ça coûte ?",
       "example": "¿Cuánto cuesta la manzana?",
       "icon": "❓"
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-T23-A-Q3",
       "theme": "ESP-T23",
       "track": "A",
       "kind": "copy",
       "answer": "El zumo",
       "fr": "Le jus de fruit",
       "example": "Un zumo, por favor.",
       "icon": "🧃"
      },
      {
       "id": "ESP-T21-A-Q2",
       "theme": "ESP-T21",
       "track": "A",
       "kind": "build",
       "answer": "Lejos",
       "fr": "Loin",
       "example": "El museo está lejos.",
       "icon": "🏞️",
       "tiles": [
        "j",
        "s",
        "e",
        "L",
        "o"
       ],
       "join": "",
       "target": "Lejos"
      },
      {
       "id": "ESP-T22-A-Q1",
       "theme": "ESP-T22",
       "track": "A",
       "kind": "copy",
       "answer": "Un euro",
       "fr": "Un euro",
       "example": "Cuesta un euro.",
       "icon": "🪙"
      },
      {
       "id": "ESP-T19-A-Q4",
       "theme": "ESP-T19",
       "track": "A",
       "kind": "build",
       "answer": "El avión",
       "fr": "L’avion",
       "example": "El avión vuela.",
       "icon": "✈️",
       "tiles": [
        "avión",
        "El"
       ],
       "join": " ",
       "target": "El avión"
      },
      {
       "id": "ESP-T24-A-Q2",
       "theme": "ESP-T24",
       "track": "A",
       "kind": "build",
       "answer": "No puedo",
       "fr": "Je ne peux pas",
       "example": "Hoy no puedo jugar.",
       "icon": "✋",
       "tiles": [
        "puedo",
        "No"
       ],
       "join": " ",
       "target": "No puedo"
      },
      {
       "id": "ESP-T19-A-Q1",
       "theme": "ESP-T19",
       "track": "A",
       "kind": "copy",
       "answer": "El avión",
       "fr": "L’avion",
       "example": "El avión vuela.",
       "icon": "✈️"
      },
      {
       "id": "ESP-T20-A-Q3",
       "theme": "ESP-T20",
       "track": "A",
       "kind": "copy",
       "answer": "La panadería",
       "fr": "La boulangerie",
       "example": "Compro pan en la panadería.",
       "icon": "🥖"
      },
      {
       "id": "ESP-T21-A-Q5",
       "theme": "ESP-T21",
       "track": "A",
       "kind": "copy",
       "answer": "La tienda está a la izquierda. La plaza está a la derecha.",
       "fr": "Recopie la petite phrase.",
       "example": "La tienda está a la izquierda. La plaza está a la derecha.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T22-A-Q4",
       "theme": "ESP-T22",
       "track": "A",
       "kind": "build",
       "answer": "Un euro",
       "fr": "Un euro",
       "example": "Cuesta un euro.",
       "icon": "🪙",
       "tiles": [
        "euro",
        "Un"
       ],
       "join": " ",
       "target": "Un euro"
      },
      {
       "id": "ESP-T24-A-Q5",
       "theme": "ESP-T24",
       "track": "A",
       "kind": "copy",
       "answer": "«Espera, vamos juntos», dice Leo.",
       "fr": "Recopie la petite phrase.",
       "example": "«Espera, vamos juntos», dice Leo.",
       "icon": "✏️"
      }
     ],
     [
      {
       "id": "ESP-T23-A-Q4",
       "theme": "ESP-T23",
       "track": "A",
       "kind": "build",
       "answer": "La ensalada",
       "fr": "La salade",
       "example": "Quiero una ensalada.",
       "icon": "🥗",
       "tiles": [
        "ensalada",
        "La"
       ],
       "join": " ",
       "target": "La ensalada"
      },
      {
       "id": "ESP-T19-A-Q5",
       "theme": "ESP-T19",
       "track": "A",
       "kind": "copy",
       "answer": "Mi hermana va en bicicleta. Yo voy a pie.",
       "fr": "Recopie la petite phrase.",
       "example": "Mi hermana va en bicicleta. Yo voy a pie.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T22-A-Q2",
       "theme": "ESP-T22",
       "track": "A",
       "kind": "build",
       "answer": "Dos euros",
       "fr": "Deux euros",
       "example": "El pan cuesta dos euros.",
       "icon": "🪙",
       "tiles": [
        "euros",
        "Dos"
       ],
       "join": " ",
       "target": "Dos euros"
      },
      {
       "id": "ESP-T22-A-Q5",
       "theme": "ESP-T22",
       "track": "A",
       "kind": "copy",
       "answer": "—¿Cuánto cuesta? —Dos euros, por favor.",
       "fr": "Recopie la petite phrase.",
       "example": "—¿Cuánto cuesta? —Dos euros, por favor.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T23-A-Q1",
       "theme": "ESP-T23",
       "track": "A",
       "kind": "copy",
       "answer": "La ensalada",
       "fr": "La salade",
       "example": "Quiero una ensalada.",
       "icon": "🥗"
      },
      {
       "id": "ESP-T19-A-Q2",
       "theme": "ESP-T19",
       "track": "A",
       "kind": "build",
       "answer": "El barco",
       "fr": "Le bateau",
       "example": "El barco está en el puerto.",
       "icon": "⛵",
       "tiles": [
        "barco",
        "El"
       ],
       "join": " ",
       "target": "El barco"
      },
      {
       "id": "ESP-T21-A-Q3",
       "theme": "ESP-T21",
       "track": "A",
       "kind": "copy",
       "answer": "Aquí",
       "fr": "Ici",
       "example": "La tienda está aquí.",
       "icon": "📍"
      },
      {
       "id": "ESP-T20-A-Q1",
       "theme": "ESP-T20",
       "track": "A",
       "kind": "copy",
       "answer": "El hospital",
       "fr": "L’hôpital",
       "example": "El hospital está lejos.",
       "icon": "🏥"
      },
      {
       "id": "ESP-T20-A-Q4",
       "theme": "ESP-T20",
       "track": "A",
       "kind": "build",
       "answer": "El hospital",
       "fr": "L’hôpital",
       "example": "El hospital está lejos.",
       "icon": "🏥",
       "tiles": [
        "hospital",
        "El"
       ],
       "join": " ",
       "target": "El hospital"
      },
      {
       "id": "ESP-T24-A-Q3",
       "theme": "ESP-T24",
       "track": "A",
       "kind": "copy",
       "answer": "Vamos",
       "fr": "Allons-y",
       "example": "Vamos al parque.",
       "icon": "🚶"
      }
     ],
     [
      {
       "id": "ESP-T24-A-Q4",
       "theme": "ESP-T24",
       "track": "A",
       "kind": "build",
       "answer": "Lo siento",
       "fr": "Je suis désolé",
       "example": "Lo siento, Ana.",
       "icon": "😔",
       "tiles": [
        "siento",
        "Lo"
       ],
       "join": " ",
       "target": "Lo siento"
      },
      {
       "id": "ESP-T23-A-Q5",
       "theme": "ESP-T23",
       "track": "A",
       "kind": "copy",
       "answer": "Pido ensalada y pollo. Después, un postre.",
       "fr": "Recopie la petite phrase.",
       "example": "Pido ensalada y pollo. Después, un postre.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T20-A-Q5",
       "theme": "ESP-T20",
       "track": "A",
       "kind": "copy",
       "answer": "Compro pan en la panadería. Después voy a la plaza.",
       "fr": "Recopie la petite phrase.",
       "example": "Compro pan en la panadería. Después voy a la plaza.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T24-A-Q1",
       "theme": "ESP-T24",
       "track": "A",
       "kind": "copy",
       "answer": "Lo siento",
       "fr": "Je suis désolé",
       "example": "Lo siento, Ana.",
       "icon": "😔"
      },
      {
       "id": "ESP-T23-A-Q2",
       "theme": "ESP-T23",
       "track": "A",
       "kind": "build",
       "answer": "El pollo",
       "fr": "Le poulet",
       "example": "Me gusta el pollo.",
       "icon": "🍗",
       "tiles": [
        "pollo",
        "El"
       ],
       "join": " ",
       "target": "El pollo"
      },
      {
       "id": "ESP-T19-A-Q3",
       "theme": "ESP-T19",
       "track": "A",
       "kind": "copy",
       "answer": "La bicicleta",
       "fr": "Le vélo",
       "example": "Voy en bicicleta.",
       "icon": "🚲"
      },
      {
       "id": "ESP-T21-A-Q4",
       "theme": "ESP-T21",
       "track": "A",
       "kind": "build",
       "answer": "Cerca",
       "fr": "Près",
       "example": "El parque está cerca.",
       "icon": "📍",
       "tiles": [
        "e",
        "r",
        "a",
        "C",
        "c"
       ],
       "join": "",
       "target": "Cerca"
      },
      {
       "id": "ESP-T22-A-Q3",
       "theme": "ESP-T22",
       "track": "A",
       "kind": "copy",
       "answer": "Un kilo",
       "fr": "Un kilo",
       "example": "Quiero un kilo de peras.",
       "icon": "⚖️"
      },
      {
       "id": "ESP-T21-A-Q1",
       "theme": "ESP-T21",
       "track": "A",
       "kind": "copy",
       "answer": "Cerca",
       "fr": "Près",
       "example": "El parque está cerca.",
       "icon": "📍"
      },
      {
       "id": "ESP-T20-A-Q2",
       "theme": "ESP-T20",
       "track": "A",
       "kind": "build",
       "answer": "La tienda",
       "fr": "Le magasin",
       "example": "Entro en la tienda.",
       "icon": "🏪",
       "tiles": [
        "tienda",
        "La"
       ],
       "join": " ",
       "target": "La tienda"
      }
     ]
    ]
   }
  },
  {
   "period": 5,
   "themeIds": [
    "ESP-T25",
    "ESP-T26",
    "ESP-T27",
    "ESP-T28",
    "ESP-T29",
    "ESP-T30"
   ],
   "banks": {
    "S": [
     [
      {
       "id": "ESP-T25-S-Q4",
       "theme": "ESP-T25",
       "track": "S",
       "kind": "build",
       "answer": "Francia",
       "fr": "La France",
       "example": "Vivo en Francia.",
       "icon": "🇫🇷",
       "tiles": [
        "c",
        "n",
        "r",
        "i",
        "a",
        "a",
        "F"
       ],
       "join": "",
       "target": "Francia"
      },
      {
       "id": "ESP-T28-S-Q1",
       "theme": "ESP-T28",
       "track": "S",
       "kind": "copy",
       "answer": "El cuento",
       "fr": "Le conte",
       "example": "Escucho un cuento.",
       "icon": "📖"
      },
      {
       "id": "ESP-T27-S-Q5",
       "theme": "ESP-T27",
       "track": "S",
       "kind": "recall",
       "answer": "El regalo",
       "fr": "Le cadeau",
       "example": "Tengo un regalo para ti.",
       "icon": "🎁"
      },
      {
       "id": "ESP-T26-S-Q3",
       "theme": "ESP-T26",
       "track": "S",
       "kind": "copy",
       "answer": "El mar",
       "fr": "La mer",
       "example": "El mar es azul.",
       "icon": "🌊"
      },
      {
       "id": "ESP-T27-S-Q2",
       "theme": "ESP-T27",
       "track": "S",
       "kind": "build",
       "answer": "¡Feliz cumpleaños!",
       "fr": "Joyeux anniversaire !",
       "example": "¡Feliz cumpleaños, Ana!",
       "icon": "🎉",
       "tiles": [
        "cumpleaños!",
        "¡Feliz"
       ],
       "join": " ",
       "target": "¡Feliz cumpleaños!"
      },
      {
       "id": "ESP-T30-S-Q5",
       "theme": "ESP-T30",
       "track": "S",
       "kind": "recall",
       "answer": "Mi ciudad",
       "fr": "Ma ville",
       "example": "París es mi ciudad.",
       "icon": "🏙️"
      },
      {
       "id": "ESP-T25-S-Q1",
       "theme": "ESP-T25",
       "track": "S",
       "kind": "copy",
       "answer": "Francia",
       "fr": "La France",
       "example": "Vivo en Francia.",
       "icon": "🇫🇷"
      },
      {
       "id": "ESP-T29-S-Q3",
       "theme": "ESP-T29",
       "track": "S",
       "kind": "copy",
       "answer": "El panadero",
       "fr": "Le boulanger",
       "example": "El panadero hace pan.",
       "icon": "🥖"
      },
      {
       "id": "ESP-T28-S-Q4",
       "theme": "ESP-T28",
       "track": "S",
       "kind": "build",
       "answer": "El cuento",
       "fr": "Le conte",
       "example": "Escucho un cuento.",
       "icon": "📖",
       "tiles": [
        "cuento",
        "El"
       ],
       "join": " ",
       "target": "El cuento"
      },
      {
       "id": "ESP-T30-S-Q2",
       "theme": "ESP-T30",
       "track": "S",
       "kind": "build",
       "answer": "Mi edad",
       "fr": "Mon âge",
       "example": "Digo mi edad.",
       "icon": "🎂",
       "tiles": [
        "edad",
        "Mi"
       ],
       "join": " ",
       "target": "Mi edad"
      }
     ],
     [
      {
       "id": "ESP-T25-S-Q5",
       "theme": "ESP-T25",
       "track": "S",
       "kind": "recall",
       "answer": "México",
       "fr": "Le Mexique",
       "example": "México está en América.",
       "icon": "🇲🇽"
      },
      {
       "id": "ESP-T28-S-Q5",
       "theme": "ESP-T28",
       "track": "S",
       "kind": "recall",
       "answer": "La aventura",
       "fr": "L’aventure",
       "example": "Empieza la aventura.",
       "icon": "🧭"
      },
      {
       "id": "ESP-T29-S-Q1",
       "theme": "ESP-T29",
       "track": "S",
       "kind": "copy",
       "answer": "El médico",
       "fr": "Le médecin",
       "example": "El médico ayuda a los pacientes.",
       "icon": "🩺"
      },
      {
       "id": "ESP-T28-S-Q2",
       "theme": "ESP-T28",
       "track": "S",
       "kind": "build",
       "answer": "El personaje",
       "fr": "Le personnage",
       "example": "Ana es un personaje.",
       "icon": "🧒",
       "tiles": [
        "personaje",
        "El"
       ],
       "join": " ",
       "target": "El personaje"
      },
      {
       "id": "ESP-T26-S-Q1",
       "theme": "ESP-T26",
       "track": "S",
       "kind": "copy",
       "answer": "El río",
       "fr": "La rivière, le fleuve",
       "example": "Hay un río aquí.",
       "icon": "🏞️"
      },
      {
       "id": "ESP-T25-S-Q2",
       "theme": "ESP-T25",
       "track": "S",
       "kind": "build",
       "answer": "España",
       "fr": "L’Espagne",
       "example": "Viajo a España.",
       "icon": "🇪🇸",
       "tiles": [
        "a",
        "ñ",
        "s",
        "a",
        "p",
        "E"
       ],
       "join": "",
       "target": "España"
      },
      {
       "id": "ESP-T26-S-Q4",
       "theme": "ESP-T26",
       "track": "S",
       "kind": "build",
       "answer": "El río",
       "fr": "La rivière, le fleuve",
       "example": "Hay un río aquí.",
       "icon": "🏞️",
       "tiles": [
        "río",
        "El"
       ],
       "join": " ",
       "target": "El río"
      },
      {
       "id": "ESP-T27-S-Q3",
       "theme": "ESP-T27",
       "track": "S",
       "kind": "copy",
       "answer": "El regalo",
       "fr": "Le cadeau",
       "example": "Tengo un regalo para ti.",
       "icon": "🎁"
      },
      {
       "id": "ESP-T30-S-Q3",
       "theme": "ESP-T30",
       "track": "S",
       "kind": "copy",
       "answer": "Mi ciudad",
       "fr": "Ma ville",
       "example": "París es mi ciudad.",
       "icon": "🏙️"
      },
      {
       "id": "ESP-T29-S-Q4",
       "theme": "ESP-T29",
       "track": "S",
       "kind": "build",
       "answer": "El médico",
       "fr": "Le médecin",
       "example": "El médico ayuda a los pacientes.",
       "icon": "🩺",
       "tiles": [
        "médico",
        "El"
       ],
       "join": " ",
       "target": "El médico"
      }
     ],
     [
      {
       "id": "ESP-T27-S-Q1",
       "theme": "ESP-T27",
       "track": "S",
       "kind": "copy",
       "answer": "El cumpleaños",
       "fr": "L’anniversaire",
       "example": "Hoy es mi cumpleaños.",
       "icon": "🎂"
      },
      {
       "id": "ESP-T30-S-Q1",
       "theme": "ESP-T30",
       "track": "S",
       "kind": "copy",
       "answer": "Mi presentación",
       "fr": "Ma présentation",
       "example": "Preparo mi presentación.",
       "icon": "🙋"
      },
      {
       "id": "ESP-T25-S-Q3",
       "theme": "ESP-T25",
       "track": "S",
       "kind": "copy",
       "answer": "México",
       "fr": "Le Mexique",
       "example": "México está en América.",
       "icon": "🇲🇽"
      },
      {
       "id": "ESP-T30-S-Q4",
       "theme": "ESP-T30",
       "track": "S",
       "kind": "build",
       "answer": "Mi presentación",
       "fr": "Ma présentation",
       "example": "Preparo mi presentación.",
       "icon": "🙋",
       "tiles": [
        "presentación",
        "Mi"
       ],
       "join": " ",
       "target": "Mi presentación"
      },
      {
       "id": "ESP-T26-S-Q5",
       "theme": "ESP-T26",
       "track": "S",
       "kind": "recall",
       "answer": "El mar",
       "fr": "La mer",
       "example": "El mar es azul.",
       "icon": "🌊"
      },
      {
       "id": "ESP-T26-S-Q2",
       "theme": "ESP-T26",
       "track": "S",
       "kind": "build",
       "answer": "La montaña",
       "fr": "La montagne",
       "example": "Veo una montaña.",
       "icon": "⛰️",
       "tiles": [
        "montaña",
        "La"
       ],
       "join": " ",
       "target": "La montaña"
      },
      {
       "id": "ESP-T27-S-Q4",
       "theme": "ESP-T27",
       "track": "S",
       "kind": "build",
       "answer": "El cumpleaños",
       "fr": "L’anniversaire",
       "example": "Hoy es mi cumpleaños.",
       "icon": "🎂",
       "tiles": [
        "cumpleaños",
        "El"
       ],
       "join": " ",
       "target": "El cumpleaños"
      },
      {
       "id": "ESP-T29-S-Q5",
       "theme": "ESP-T29",
       "track": "S",
       "kind": "recall",
       "answer": "El panadero",
       "fr": "Le boulanger",
       "example": "El panadero hace pan.",
       "icon": "🥖"
      },
      {
       "id": "ESP-T28-S-Q3",
       "theme": "ESP-T28",
       "track": "S",
       "kind": "copy",
       "answer": "La aventura",
       "fr": "L’aventure",
       "example": "Empieza la aventura.",
       "icon": "🧭"
      },
      {
       "id": "ESP-T29-S-Q2",
       "theme": "ESP-T29",
       "track": "S",
       "kind": "build",
       "answer": "La maestra",
       "fr": "La maîtresse",
       "example": "La maestra enseña.",
       "icon": "👩‍🏫",
       "tiles": [
        "maestra",
        "La"
       ],
       "join": " ",
       "target": "La maestra"
      }
     ]
    ],
    "A": [
     [
      {
       "id": "ESP-T28-A-Q1",
       "theme": "ESP-T28",
       "track": "A",
       "kind": "copy",
       "answer": "El tesoro",
       "fr": "Le trésor",
       "example": "Buscan un tesoro.",
       "icon": "🪙"
      },
      {
       "id": "ESP-T25-A-Q4",
       "theme": "ESP-T25",
       "track": "A",
       "kind": "build",
       "answer": "Colombia",
       "fr": "La Colombie",
       "example": "Mi primo vive en Colombia.",
       "icon": "🇨🇴",
       "tiles": [
        "C",
        "o",
        "i",
        "m",
        "a",
        "l",
        "o",
        "b"
       ],
       "join": "",
       "target": "Colombia"
      },
      {
       "id": "ESP-T27-A-Q5",
       "theme": "ESP-T27",
       "track": "A",
       "kind": "copy",
       "answer": "Hay música en la fiesta. Los niños bailan.",
       "fr": "Recopie la petite phrase.",
       "example": "Hay música en la fiesta. Los niños bailan.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T30-A-Q2",
       "theme": "ESP-T30",
       "track": "A",
       "kind": "build",
       "answer": "Mi deporte",
       "fr": "Mon sport",
       "example": "Mi deporte favorito es el judo.",
       "icon": "🥋",
       "tiles": [
        "deporte",
        "Mi"
       ],
       "join": " ",
       "target": "Mi deporte"
      },
      {
       "id": "ESP-T28-A-Q4",
       "theme": "ESP-T28",
       "track": "A",
       "kind": "build",
       "answer": "El tesoro",
       "fr": "Le trésor",
       "example": "Buscan un tesoro.",
       "icon": "🪙",
       "tiles": [
        "tesoro",
        "El"
       ],
       "join": " ",
       "target": "El tesoro"
      },
      {
       "id": "ESP-T25-A-Q1",
       "theme": "ESP-T25",
       "track": "A",
       "kind": "copy",
       "answer": "Colombia",
       "fr": "La Colombie",
       "example": "Mi primo vive en Colombia.",
       "icon": "🇨🇴"
      },
      {
       "id": "ESP-T29-A-Q3",
       "theme": "ESP-T29",
       "track": "A",
       "kind": "copy",
       "answer": "La científica",
       "fr": "La scientifique",
       "example": "La científica estudia los animales.",
       "icon": "👩‍🔬"
      },
      {
       "id": "ESP-T26-A-Q3",
       "theme": "ESP-T26",
       "track": "A",
       "kind": "copy",
       "answer": "La flor",
       "fr": "La fleur",
       "example": "La flor es roja.",
       "icon": "🌸"
      },
      {
       "id": "ESP-T30-A-Q5",
       "theme": "ESP-T30",
       "track": "A",
       "kind": "copy",
       "answer": "Tengo siete años. Me gusta leer y dibujar. ¡Hasta pronto!",
       "fr": "Recopie la petite phrase.",
       "example": "Tengo siete años. Me gusta leer y dibujar. ¡Hasta pronto!",
       "icon": "✏️"
      },
      {
       "id": "ESP-T27-A-Q2",
       "theme": "ESP-T27",
       "track": "A",
       "kind": "build",
       "answer": "Las velas",
       "fr": "Les bougies",
       "example": "Hay siete velas.",
       "icon": "🕯️",
       "tiles": [
        "velas",
        "Las"
       ],
       "join": " ",
       "target": "Las velas"
      }
     ],
     [
      {
       "id": "ESP-T25-A-Q5",
       "theme": "ESP-T25",
       "track": "A",
       "kind": "copy",
       "answer": "Soy de México. Mi amiga vive en Colombia.",
       "fr": "Recopie la petite phrase.",
       "example": "Soy de México. Mi amiga vive en Colombia.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T28-A-Q5",
       "theme": "ESP-T28",
       "track": "A",
       "kind": "copy",
       "answer": "Primero, Clara encuentra una llave. Después abre la caja.",
       "fr": "Recopie la petite phrase.",
       "example": "Primero, Clara encuentra una llave. Después abre la caja.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T26-A-Q4",
       "theme": "ESP-T26",
       "track": "A",
       "kind": "build",
       "answer": "El bosque",
       "fr": "La forêt",
       "example": "Caminamos por el bosque.",
       "icon": "🌲",
       "tiles": [
        "bosque",
        "El"
       ],
       "join": " ",
       "target": "El bosque"
      },
      {
       "id": "ESP-T25-A-Q2",
       "theme": "ESP-T25",
       "track": "A",
       "kind": "build",
       "answer": "Argentina",
       "fr": "L’Argentine",
       "example": "Voy a Argentina.",
       "icon": "🇦🇷",
       "tiles": [
        "r",
        "e",
        "t",
        "i",
        "g",
        "a",
        "n",
        "n",
        "A"
       ],
       "join": "",
       "target": "Argentina"
      },
      {
       "id": "ESP-T27-A-Q3",
       "theme": "ESP-T27",
       "track": "A",
       "kind": "copy",
       "answer": "La música",
       "fr": "La musique",
       "example": "Escuchamos música.",
       "icon": "🎵"
      },
      {
       "id": "ESP-T29-A-Q4",
       "theme": "ESP-T29",
       "track": "A",
       "kind": "build",
       "answer": "La bombera",
       "fr": "La pompière",
       "example": "La bombera ayuda a la gente.",
       "icon": "👩‍🚒",
       "tiles": [
        "bombera",
        "La"
       ],
       "join": " ",
       "target": "La bombera"
      },
      {
       "id": "ESP-T26-A-Q1",
       "theme": "ESP-T26",
       "track": "A",
       "kind": "copy",
       "answer": "El bosque",
       "fr": "La forêt",
       "example": "Caminamos por el bosque.",
       "icon": "🌲"
      },
      {
       "id": "ESP-T29-A-Q1",
       "theme": "ESP-T29",
       "track": "A",
       "kind": "copy",
       "answer": "La bombera",
       "fr": "La pompière",
       "example": "La bombera ayuda a la gente.",
       "icon": "👩‍🚒"
      },
      {
       "id": "ESP-T28-A-Q2",
       "theme": "ESP-T28",
       "track": "A",
       "kind": "build",
       "answer": "La llave",
       "fr": "La clé",
       "example": "Leo encuentra una llave.",
       "icon": "🔑",
       "tiles": [
        "llave",
        "La"
       ],
       "join": " ",
       "target": "La llave"
      },
      {
       "id": "ESP-T30-A-Q3",
       "theme": "ESP-T30",
       "track": "A",
       "kind": "copy",
       "answer": "Mi comida favorita",
       "fr": "Mon plat préféré",
       "example": "Mi comida favorita es el arroz.",
       "icon": "🍽️"
      }
     ],
     [
      {
       "id": "ESP-T26-A-Q2",
       "theme": "ESP-T26",
       "track": "A",
       "kind": "build",
       "answer": "El árbol",
       "fr": "L’arbre",
       "example": "El árbol es alto.",
       "icon": "🌳",
       "tiles": [
        "árbol",
        "El"
       ],
       "join": " ",
       "target": "El árbol"
      },
      {
       "id": "ESP-T30-A-Q4",
       "theme": "ESP-T30",
       "track": "A",
       "kind": "build",
       "answer": "Mi colegio",
       "fr": "Mon école",
       "example": "Este es mi colegio.",
       "icon": "🏫",
       "tiles": [
        "colegio",
        "Mi"
       ],
       "join": " ",
       "target": "Mi colegio"
      },
      {
       "id": "ESP-T29-A-Q2",
       "theme": "ESP-T29",
       "track": "A",
       "kind": "build",
       "answer": "El cocinero",
       "fr": "Le cuisinier",
       "example": "El cocinero prepara la sopa.",
       "icon": "👨‍🍳",
       "tiles": [
        "cocinero",
        "El"
       ],
       "join": " ",
       "target": "El cocinero"
      },
      {
       "id": "ESP-T30-A-Q1",
       "theme": "ESP-T30",
       "track": "A",
       "kind": "copy",
       "answer": "Mi colegio",
       "fr": "Mon école",
       "example": "Este es mi colegio.",
       "icon": "🏫"
      },
      {
       "id": "ESP-T25-A-Q3",
       "theme": "ESP-T25",
       "track": "A",
       "kind": "copy",
       "answer": "El país",
       "fr": "Le pays",
       "example": "España es un país.",
       "icon": "🌍"
      },
      {
       "id": "ESP-T29-A-Q5",
       "theme": "ESP-T29",
       "track": "A",
       "kind": "copy",
       "answer": "La veterinaria cuida a un perro enfermo.",
       "fr": "Recopie la petite phrase.",
       "example": "La veterinaria cuida a un perro enfermo.",
       "icon": "✏️"
      },
      {
       "id": "ESP-T27-A-Q4",
       "theme": "ESP-T27",
       "track": "A",
       "kind": "build",
       "answer": "La tarta",
       "fr": "Le gâteau",
       "example": "Comemos una tarta.",
       "icon": "🎂",
       "tiles": [
        "tarta",
        "La"
       ],
       "join": " ",
       "target": "La tarta"
      },
      {
       "id": "ESP-T28-A-Q3",
       "theme": "ESP-T28",
       "track": "A",
       "kind": "copy",
       "answer": "El secreto",
       "fr": "Le secret",
       "example": "El secreto es una sorpresa.",
       "icon": "🤫"
      },
      {
       "id": "ESP-T27-A-Q1",
       "theme": "ESP-T27",
       "track": "A",
       "kind": "copy",
       "answer": "La tarta",
       "fr": "Le gâteau",
       "example": "Comemos una tarta.",
       "icon": "🎂"
      },
      {
       "id": "ESP-T26-A-Q5",
       "theme": "ESP-T26",
       "track": "A",
       "kind": "copy",
       "answer": "Veo basura cerca del río. La recojo con un adulto.",
       "fr": "Recopie la petite phrase.",
       "example": "Veo basura cerca del río. La recojo con un adulto.",
       "icon": "✏️"
      }
     ]
    ]
   }
  }
 ]
};
