/* MR-ESP-062C – authentic lexical inventory. Word/phrase repetitions across
themes are intentional spiral review; assessment banks are different retrieval
tasks over the same learned vocabulary, not 1800 new lexical concepts. */
(function(){'use strict';
const themes=[
 {
  "id": "ESP-T01",
  "period": 1,
  "label": "Saluer et prendre congé",
  "model": "Hola. Buenos días. Hasta luego.",
  "task": "Salue un camarade puis prends congé.",
  "words": [
   {
    "id": "ESP-T01-W01",
    "es": "Hola",
    "fr": "Bonjour",
    "icon": "👋",
    "example": "Hola, Ana.",
    "translation": "Bonjour, Ana."
   },
   {
    "id": "ESP-T01-W02",
    "es": "Buenos días",
    "fr": "Bonjour le matin",
    "icon": "🌅",
    "example": "Buenos días, profe.",
    "translation": "Bonjour, maître / maîtresse."
   },
   {
    "id": "ESP-T01-W03",
    "es": "Buenas tardes",
    "fr": "Bonjour l’après-midi",
    "icon": "☀️",
    "example": "Buenas tardes, Leo.",
    "translation": "Bonjour, Leo."
   },
   {
    "id": "ESP-T01-W04",
    "es": "Adiós",
    "fr": "Au revoir",
    "icon": "👋",
    "example": "Adiós, mamá.",
    "translation": "Au revoir, maman."
   },
   {
    "id": "ESP-T01-W05",
    "es": "Hasta luego",
    "fr": "À plus tard",
    "icon": "🕓",
    "example": "Hasta luego, Pablo.",
    "translation": "À plus tard, Pablo."
   },
   {
    "id": "ESP-T01-W06",
    "es": "Hasta mañana",
    "fr": "À demain",
    "icon": "📅",
    "example": "Hasta mañana, Sara.",
    "translation": "À demain, Sara."
   },
   {
    "id": "ESP-T01-W07",
    "es": "Gracias",
    "fr": "Merci",
    "icon": "😊",
    "example": "Gracias, amigo.",
    "translation": "Merci, mon ami."
   },
   {
    "id": "ESP-T01-W08",
    "es": "Por favor",
    "fr": "S’il te plaît",
    "icon": "🙏",
    "example": "Agua, por favor.",
    "translation": "De l’eau, s’il te plaît."
   },
   {
    "id": "ESP-T01-W09",
    "es": "Perdón",
    "fr": "Pardon",
    "icon": "😌",
    "example": "Perdón, Elena.",
    "translation": "Pardon, Elena."
   },
   {
    "id": "ESP-T01-W10",
    "es": "De nada",
    "fr": "De rien",
    "icon": "🤝",
    "example": "De nada, Luis.",
    "translation": "De rien, Luis."
   }
  ]
 },
 {
  "id": "ESP-T02",
  "period": 1,
  "label": "Se présenter et demander le prénom",
  "model": "Me llamo Elena. ¿Cómo te llamas?",
  "task": "Échange deux prénoms sans traduction.",
  "words": [
   {
    "id": "ESP-T02-W01",
    "es": "Me llamo",
    "fr": "Je m’appelle",
    "icon": "🧒",
    "example": "Me llamo Leo.",
    "translation": "Je m’appelle Leo."
   },
   {
    "id": "ESP-T02-W02",
    "es": "¿Cómo te llamas?",
    "fr": "Comment t’appelles-tu ?",
    "icon": "❓",
    "example": "Hola, ¿cómo te llamas?",
    "translation": "Bonjour, comment t’appelles-tu ?"
   },
   {
    "id": "ESP-T02-W03",
    "es": "Soy",
    "fr": "Je suis",
    "icon": "🙋",
    "example": "Soy Ana.",
    "translation": "Je suis Ana."
   },
   {
    "id": "ESP-T02-W04",
    "es": "Mi nombre",
    "fr": "Mon prénom",
    "icon": "📛",
    "example": "Mi nombre es Luis.",
    "translation": "Mon prénom est Luis."
   },
   {
    "id": "ESP-T02-W05",
    "es": "Tu nombre",
    "fr": "Ton prénom",
    "icon": "📛",
    "example": "Dime tu nombre.",
    "translation": "Dis-moi ton prénom."
   },
   {
    "id": "ESP-T02-W06",
    "es": "Mucho gusto",
    "fr": "Enchanté",
    "icon": "🤝",
    "example": "Hola, mucho gusto.",
    "translation": "Bonjour, enchanté."
   },
   {
    "id": "ESP-T02-W07",
    "es": "Un amigo",
    "fr": "Un ami",
    "icon": "👦",
    "example": "Pablo es un amigo.",
    "translation": "Pablo est un ami."
   },
   {
    "id": "ESP-T02-W08",
    "es": "Una amiga",
    "fr": "Une amie",
    "icon": "👧",
    "example": "Sara es una amiga.",
    "translation": "Sara est une amie."
   },
   {
    "id": "ESP-T02-W09",
    "es": "Yo",
    "fr": "Moi, je",
    "icon": "🙋",
    "example": "Yo soy Elena.",
    "translation": "Moi, je suis Elena."
   },
   {
    "id": "ESP-T02-W10",
    "es": "Tú",
    "fr": "Toi, tu",
    "icon": "👉",
    "example": "Tú eres mi amigo.",
    "translation": "Tu es mon ami."
   }
  ]
 },
 {
  "id": "ESP-T03",
  "period": 1,
  "label": "Émotions et état",
  "model": "Estoy bien. Estoy triste. ¿Cómo estás?",
  "task": "Réponds au salut selon l'image.",
  "words": [
   {
    "id": "ESP-T03-W01",
    "es": "Bien",
    "fr": "Bien",
    "icon": "🙂",
    "example": "Estoy bien.",
    "translation": "Je vais bien."
   },
   {
    "id": "ESP-T03-W02",
    "es": "Mal",
    "fr": "Mal",
    "icon": "😟",
    "example": "Hoy estoy mal.",
    "translation": "Aujourd’hui, je ne vais pas bien."
   },
   {
    "id": "ESP-T03-W03",
    "es": "Contento",
    "fr": "Content",
    "icon": "😊",
    "example": "Estoy contento.",
    "translation": "Je suis content."
   },
   {
    "id": "ESP-T03-W04",
    "es": "Triste",
    "fr": "Triste",
    "icon": "😢",
    "example": "Ana está triste.",
    "translation": "Ana est triste."
   },
   {
    "id": "ESP-T03-W05",
    "es": "Cansado",
    "fr": "Fatigué",
    "icon": "😴",
    "example": "Leo está cansado.",
    "translation": "Leo est fatigué."
   },
   {
    "id": "ESP-T03-W06",
    "es": "Enfadado",
    "fr": "En colère",
    "icon": "😠",
    "example": "Luis está enfadado.",
    "translation": "Luis est en colère."
   },
   {
    "id": "ESP-T03-W07",
    "es": "Asustado",
    "fr": "Effrayé",
    "icon": "😨",
    "example": "Estoy asustado.",
    "translation": "J’ai peur."
   },
   {
    "id": "ESP-T03-W08",
    "es": "Tranquilo",
    "fr": "Calme",
    "icon": "😌",
    "example": "Pablo está tranquilo.",
    "translation": "Pablo est calme."
   },
   {
    "id": "ESP-T03-W09",
    "es": "¿Cómo estás?",
    "fr": "Comment vas-tu ?",
    "icon": "❓",
    "example": "Hola, ¿cómo estás?",
    "translation": "Bonjour, comment vas-tu ?"
   },
   {
    "id": "ESP-T03-W10",
    "es": "Muy bien",
    "fr": "Très bien",
    "icon": "😃",
    "example": "Estoy muy bien.",
    "translation": "Je vais très bien."
   }
  ]
 },
 {
  "id": "ESP-T04",
  "period": 1,
  "label": "Les nombres et l’âge",
  "model": "Tengo siete años. ¿Cuántos años tienes?",
  "task": "Demande l’âge et compte des objets de 0 à 20.",
  "words": [
   {
    "id": "ESP-T04-W01",
    "es": "Uno",
    "fr": "Un",
    "icon": "1️⃣",
    "example": "Tengo uno.",
    "translation": "J’en ai un."
   },
   {
    "id": "ESP-T04-W02",
    "es": "Dos",
    "fr": "Deux",
    "icon": "2️⃣",
    "example": "Tengo dos libros.",
    "translation": "J’ai deux livres."
   },
   {
    "id": "ESP-T04-W03",
    "es": "Tres",
    "fr": "Trois",
    "icon": "3️⃣",
    "example": "Hay tres mesas.",
    "translation": "Il y a trois tables."
   },
   {
    "id": "ESP-T04-W04",
    "es": "Cuatro",
    "fr": "Quatre",
    "icon": "4️⃣",
    "example": "Veo cuatro sillas.",
    "translation": "Je vois quatre chaises."
   },
   {
    "id": "ESP-T04-W05",
    "es": "Cinco",
    "fr": "Cinq",
    "icon": "5️⃣",
    "example": "Tengo cinco dedos.",
    "translation": "J’ai cinq doigts."
   },
   {
    "id": "ESP-T04-W06",
    "es": "Seis",
    "fr": "Six",
    "icon": "6️⃣",
    "example": "Hay seis manzanas.",
    "translation": "Il y a six pommes."
   },
   {
    "id": "ESP-T04-W07",
    "es": "Siete",
    "fr": "Sept",
    "icon": "7️⃣",
    "example": "Tengo siete años.",
    "translation": "J’ai sept ans."
   },
   {
    "id": "ESP-T04-W08",
    "es": "Ocho",
    "fr": "Huit",
    "icon": "8️⃣",
    "example": "Veo ocho pájaros.",
    "translation": "Je vois huit oiseaux."
   },
   {
    "id": "ESP-T04-W09",
    "es": "Nueve",
    "fr": "Neuf",
    "icon": "9️⃣",
    "example": "Hay nueve lápices.",
    "translation": "Il y a neuf crayons."
   },
   {
    "id": "ESP-T04-W10",
    "es": "Diez",
    "fr": "Dix",
    "icon": "🔟",
    "example": "Tengo diez canicas.",
    "translation": "J’ai dix billes."
   }
  ]
 },
 {
  "id": "ESP-T05",
  "period": 1,
  "label": "Couleurs et formes",
  "model": "Es un círculo rojo. Es azul.",
  "task": "Trouve la forme demandée à l’oral.",
  "words": [
   {
    "id": "ESP-T05-W01",
    "es": "Rojo",
    "fr": "Rouge",
    "icon": "🔴",
    "example": "El balón es rojo.",
    "translation": "Le ballon est rouge."
   },
   {
    "id": "ESP-T05-W02",
    "es": "Azul",
    "fr": "Bleu",
    "icon": "🔵",
    "example": "El cielo es azul.",
    "translation": "Le ciel est bleu."
   },
   {
    "id": "ESP-T05-W03",
    "es": "Verde",
    "fr": "Vert",
    "icon": "🟢",
    "example": "La hoja es verde.",
    "translation": "La feuille est verte."
   },
   {
    "id": "ESP-T05-W04",
    "es": "Amarillo",
    "fr": "Jaune",
    "icon": "🟡",
    "example": "El sol es amarillo.",
    "translation": "Le soleil est jaune."
   },
   {
    "id": "ESP-T05-W05",
    "es": "Blanco",
    "fr": "Blanc",
    "icon": "⚪",
    "example": "El papel es blanco.",
    "translation": "Le papier est blanc."
   },
   {
    "id": "ESP-T05-W06",
    "es": "Negro",
    "fr": "Noir",
    "icon": "⚫",
    "example": "El gato es negro.",
    "translation": "Le chat est noir."
   },
   {
    "id": "ESP-T05-W07",
    "es": "Un círculo",
    "fr": "Un cercle",
    "icon": "⭕",
    "example": "Dibuja un círculo.",
    "translation": "Dessine un cercle."
   },
   {
    "id": "ESP-T05-W08",
    "es": "Un cuadrado",
    "fr": "Un carré",
    "icon": "🟦",
    "example": "Veo un cuadrado.",
    "translation": "Je vois un carré."
   },
   {
    "id": "ESP-T05-W09",
    "es": "Un triángulo",
    "fr": "Un triangle",
    "icon": "🔺",
    "example": "Es un triángulo rojo.",
    "translation": "C’est un triangle rouge."
   },
   {
    "id": "ESP-T05-W10",
    "es": "Un rectángulo",
    "fr": "Un rectangle",
    "icon": "▭",
    "example": "El libro tiene forma de rectángulo.",
    "translation": "Le livre a la forme d’un rectangle."
   }
  ]
 },
 {
  "id": "ESP-T06",
  "period": 1,
  "label": "École et consignes",
  "model": "Abre el cuaderno. Escucha. ¿Puedo entrar?",
  "task": "Exécute une consigne puis demande la permission.",
  "words": [
   {
    "id": "ESP-T06-W01",
    "es": "El libro",
    "fr": "Le livre",
    "icon": "📚",
    "example": "Abre el libro.",
    "translation": "Ouvre le livre."
   },
   {
    "id": "ESP-T06-W02",
    "es": "El lápiz",
    "fr": "Le crayon",
    "icon": "✏️",
    "example": "Dame el lápiz.",
    "translation": "Donne-moi le crayon."
   },
   {
    "id": "ESP-T06-W03",
    "es": "El cuaderno",
    "fr": "Le cahier",
    "icon": "📓",
    "example": "Abre el cuaderno.",
    "translation": "Ouvre le cahier."
   },
   {
    "id": "ESP-T06-W04",
    "es": "La mochila",
    "fr": "Le cartable",
    "icon": "🎒",
    "example": "La mochila es azul.",
    "translation": "Le cartable est bleu."
   },
   {
    "id": "ESP-T06-W05",
    "es": "La mesa",
    "fr": "La table",
    "icon": "🪑",
    "example": "El libro está en la mesa.",
    "translation": "Le livre est sur la table."
   },
   {
    "id": "ESP-T06-W06",
    "es": "La silla",
    "fr": "La chaise",
    "icon": "🪑",
    "example": "Hay una silla.",
    "translation": "Il y a une chaise."
   },
   {
    "id": "ESP-T06-W07",
    "es": "Escucha",
    "fr": "Écoute",
    "icon": "👂",
    "example": "Escucha a Ana.",
    "translation": "Écoute Ana."
   },
   {
    "id": "ESP-T06-W08",
    "es": "Mira",
    "fr": "Regarde",
    "icon": "👀",
    "example": "Mira el dibujo.",
    "translation": "Regarde le dessin."
   },
   {
    "id": "ESP-T06-W09",
    "es": "Repite",
    "fr": "Répète",
    "icon": "🗣️",
    "example": "Repite la palabra.",
    "translation": "Répète le mot."
   },
   {
    "id": "ESP-T06-W10",
    "es": "Siéntate",
    "fr": "Assieds-toi",
    "icon": "🪑",
    "example": "Siéntate aquí.",
    "translation": "Assieds-toi ici."
   }
  ]
 },
 {
  "id": "ESP-T07",
  "period": 2,
  "label": "Famille",
  "model": "Esta es mi abuela. Tengo un hermano.",
  "task": "Présente une famille fictive à partir d'une image.",
  "words": [
   {
    "id": "ESP-T07-W01",
    "es": "Mi mamá",
    "fr": "Ma maman",
    "icon": "👩",
    "example": "Esta es mi mamá.",
    "translation": "Voici ma maman."
   },
   {
    "id": "ESP-T07-W02",
    "es": "Mi papá",
    "fr": "Mon papa",
    "icon": "👨",
    "example": "Este es mi papá.",
    "translation": "Voici mon papa."
   },
   {
    "id": "ESP-T07-W03",
    "es": "Mi hermano",
    "fr": "Mon frère",
    "icon": "👦",
    "example": "Mi hermano juega.",
    "translation": "Mon frère joue."
   },
   {
    "id": "ESP-T07-W04",
    "es": "Mi hermana",
    "fr": "Ma sœur",
    "icon": "👧",
    "example": "Mi hermana canta.",
    "translation": "Ma sœur chante."
   },
   {
    "id": "ESP-T07-W05",
    "es": "Mi abuela",
    "fr": "Ma grand-mère",
    "icon": "👵",
    "example": "Mi abuela lee.",
    "translation": "Ma grand-mère lit."
   },
   {
    "id": "ESP-T07-W06",
    "es": "Mi abuelo",
    "fr": "Mon grand-père",
    "icon": "👴",
    "example": "Mi abuelo cocina.",
    "translation": "Mon grand-père cuisine."
   },
   {
    "id": "ESP-T07-W07",
    "es": "Mi tía",
    "fr": "Ma tante",
    "icon": "👩",
    "example": "Mi tía vive cerca.",
    "translation": "Ma tante habite près d’ici."
   },
   {
    "id": "ESP-T07-W08",
    "es": "Mi tío",
    "fr": "Mon oncle",
    "icon": "👨",
    "example": "Mi tío tiene un perro.",
    "translation": "Mon oncle a un chien."
   },
   {
    "id": "ESP-T07-W09",
    "es": "Mi primo",
    "fr": "Mon cousin",
    "icon": "👦",
    "example": "Mi primo juega al fútbol.",
    "translation": "Mon cousin joue au football."
   },
   {
    "id": "ESP-T07-W10",
    "es": "Mi familia",
    "fr": "Ma famille",
    "icon": "🏠",
    "example": "Esta es mi familia.",
    "translation": "Voici ma famille."
   }
  ]
 },
 {
  "id": "ESP-T08",
  "period": 2,
  "label": "Corps et visage",
  "model": "Tengo dos ojos. Me duele la cabeza.",
  "task": "Identifie des parties du corps et exprime un besoin.",
  "words": [
   {
    "id": "ESP-T08-W01",
    "es": "La cabeza",
    "fr": "La tête",
    "icon": "🙂",
    "example": "Me duele la cabeza.",
    "translation": "J’ai mal à la tête."
   },
   {
    "id": "ESP-T08-W02",
    "es": "Los ojos",
    "fr": "Les yeux",
    "icon": "👀",
    "example": "Tengo dos ojos.",
    "translation": "J’ai deux yeux."
   },
   {
    "id": "ESP-T08-W03",
    "es": "La nariz",
    "fr": "Le nez",
    "icon": "👃",
    "example": "Toca la nariz.",
    "translation": "Touche le nez."
   },
   {
    "id": "ESP-T08-W04",
    "es": "La boca",
    "fr": "La bouche",
    "icon": "👄",
    "example": "Abre la boca.",
    "translation": "Ouvre la bouche."
   },
   {
    "id": "ESP-T08-W05",
    "es": "Las orejas",
    "fr": "Les oreilles",
    "icon": "👂",
    "example": "Tengo dos orejas.",
    "translation": "J’ai deux oreilles."
   },
   {
    "id": "ESP-T08-W06",
    "es": "La mano",
    "fr": "La main",
    "icon": "✋",
    "example": "Levanta la mano.",
    "translation": "Lève la main."
   },
   {
    "id": "ESP-T08-W07",
    "es": "El brazo",
    "fr": "Le bras",
    "icon": "💪",
    "example": "Levanta el brazo.",
    "translation": "Lève le bras."
   },
   {
    "id": "ESP-T08-W08",
    "es": "La pierna",
    "fr": "La jambe",
    "icon": "🦵",
    "example": "Dobla la pierna.",
    "translation": "Plie la jambe."
   },
   {
    "id": "ESP-T08-W09",
    "es": "El pie",
    "fr": "Le pied",
    "icon": "🦶",
    "example": "Mueve el pie.",
    "translation": "Bouge le pied."
   },
   {
    "id": "ESP-T08-W10",
    "es": "Los dientes",
    "fr": "Les dents",
    "icon": "🦷",
    "example": "Me lavo los dientes.",
    "translation": "Je me brosse les dents."
   }
  ]
 },
 {
  "id": "ESP-T09",
  "period": 2,
  "label": "Animaux",
  "model": "El perro es pequeño. ¿Dónde está el gato?",
  "task": "Décris un animal et retrouve celui entendu.",
  "words": [
   {
    "id": "ESP-T09-W01",
    "es": "El perro",
    "fr": "Le chien",
    "icon": "🐕",
    "example": "El perro corre.",
    "translation": "Le chien court."
   },
   {
    "id": "ESP-T09-W02",
    "es": "El gato",
    "fr": "Le chat",
    "icon": "🐈",
    "example": "El gato duerme.",
    "translation": "Le chat dort."
   },
   {
    "id": "ESP-T09-W03",
    "es": "El pájaro",
    "fr": "L’oiseau",
    "icon": "🐦",
    "example": "El pájaro canta.",
    "translation": "L’oiseau chante."
   },
   {
    "id": "ESP-T09-W04",
    "es": "El pez",
    "fr": "Le poisson",
    "icon": "🐟",
    "example": "El pez nada.",
    "translation": "Le poisson nage."
   },
   {
    "id": "ESP-T09-W05",
    "es": "El conejo",
    "fr": "Le lapin",
    "icon": "🐇",
    "example": "El conejo come hierba.",
    "translation": "Le lapin mange de l’herbe."
   },
   {
    "id": "ESP-T09-W06",
    "es": "El caballo",
    "fr": "Le cheval",
    "icon": "🐎",
    "example": "El caballo camina.",
    "translation": "Le cheval marche."
   },
   {
    "id": "ESP-T09-W07",
    "es": "La vaca",
    "fr": "La vache",
    "icon": "🐄",
    "example": "La vaca está en el campo.",
    "translation": "La vache est dans le champ."
   },
   {
    "id": "ESP-T09-W08",
    "es": "La oveja",
    "fr": "Le mouton",
    "icon": "🐑",
    "example": "La oveja come hierba.",
    "translation": "Le mouton mange de l’herbe."
   },
   {
    "id": "ESP-T09-W09",
    "es": "El león",
    "fr": "Le lion",
    "icon": "🦁",
    "example": "El león descansa.",
    "translation": "Le lion se repose."
   },
   {
    "id": "ESP-T09-W10",
    "es": "El elefante",
    "fr": "L’éléphant",
    "icon": "🐘",
    "example": "El elefante es grande.",
    "translation": "L’éléphant est grand."
   }
  ]
 },
 {
  "id": "ESP-T10",
  "period": 2,
  "label": "Aliments et boissons",
  "model": "Me gusta la manzana. Quiero agua, por favor.",
  "task": "Choisis un goûter et demande une boisson.",
  "words": [
   {
    "id": "ESP-T10-W01",
    "es": "El agua",
    "fr": "L’eau",
    "icon": "💧",
    "example": "Quiero agua.",
    "translation": "Je veux de l’eau."
   },
   {
    "id": "ESP-T10-W02",
    "es": "La leche",
    "fr": "Le lait",
    "icon": "🥛",
    "example": "Bebo leche.",
    "translation": "Je bois du lait."
   },
   {
    "id": "ESP-T10-W03",
    "es": "El pan",
    "fr": "Le pain",
    "icon": "🍞",
    "example": "Como pan.",
    "translation": "Je mange du pain."
   },
   {
    "id": "ESP-T10-W04",
    "es": "La manzana",
    "fr": "La pomme",
    "icon": "🍎",
    "example": "Quiero una manzana.",
    "translation": "Je veux une pomme."
   },
   {
    "id": "ESP-T10-W05",
    "es": "El plátano",
    "fr": "La banane",
    "icon": "🍌",
    "example": "El plátano es amarillo.",
    "translation": "La banane est jaune."
   },
   {
    "id": "ESP-T10-W06",
    "es": "La pera",
    "fr": "La poire",
    "icon": "🍐",
    "example": "Como una pera.",
    "translation": "Je mange une poire."
   },
   {
    "id": "ESP-T10-W07",
    "es": "El arroz",
    "fr": "Le riz",
    "icon": "🍚",
    "example": "Me gusta el arroz.",
    "translation": "J’aime le riz."
   },
   {
    "id": "ESP-T10-W08",
    "es": "El queso",
    "fr": "Le fromage",
    "icon": "🧀",
    "example": "Hay queso en la mesa.",
    "translation": "Il y a du fromage sur la table."
   },
   {
    "id": "ESP-T10-W09",
    "es": "La zanahoria",
    "fr": "La carotte",
    "icon": "🥕",
    "example": "La zanahoria es naranja.",
    "translation": "La carotte est orange."
   },
   {
    "id": "ESP-T10-W10",
    "es": "El huevo",
    "fr": "L’œuf",
    "icon": "🥚",
    "example": "Quiero un huevo.",
    "translation": "Je veux un œuf."
   }
  ]
 },
 {
  "id": "ESP-T11",
  "period": 2,
  "label": "Vêtements",
  "model": "Llevo una camiseta verde. ¿De qué color es?",
  "task": "Décris une tenue.",
  "words": [
   {
    "id": "ESP-T11-W01",
    "es": "La camiseta",
    "fr": "Le tee-shirt",
    "icon": "👕",
    "example": "Llevo una camiseta azul.",
    "translation": "Je porte un tee-shirt bleu."
   },
   {
    "id": "ESP-T11-W02",
    "es": "El pantalón",
    "fr": "Le pantalon",
    "icon": "👖",
    "example": "El pantalón es negro.",
    "translation": "Le pantalon est noir."
   },
   {
    "id": "ESP-T11-W03",
    "es": "El vestido",
    "fr": "La robe",
    "icon": "👗",
    "example": "El vestido es rojo.",
    "translation": "La robe est rouge."
   },
   {
    "id": "ESP-T11-W04",
    "es": "La falda",
    "fr": "La jupe",
    "icon": "👗",
    "example": "La falda es verde.",
    "translation": "La jupe est verte."
   },
   {
    "id": "ESP-T11-W05",
    "es": "Los zapatos",
    "fr": "Les chaussures",
    "icon": "👟",
    "example": "Mis zapatos son blancos.",
    "translation": "Mes chaussures sont blanches."
   },
   {
    "id": "ESP-T11-W06",
    "es": "Los calcetines",
    "fr": "Les chaussettes",
    "icon": "🧦",
    "example": "Tengo dos calcetines.",
    "translation": "J’ai deux chaussettes."
   },
   {
    "id": "ESP-T11-W07",
    "es": "El abrigo",
    "fr": "Le manteau",
    "icon": "🧥",
    "example": "Llevo el abrigo.",
    "translation": "Je porte le manteau."
   },
   {
    "id": "ESP-T11-W08",
    "es": "La gorra",
    "fr": "La casquette",
    "icon": "🧢",
    "example": "Mi gorra es azul.",
    "translation": "Ma casquette est bleue."
   },
   {
    "id": "ESP-T11-W09",
    "es": "El sombrero",
    "fr": "Le chapeau",
    "icon": "👒",
    "example": "Tengo un sombrero.",
    "translation": "J’ai un chapeau."
   },
   {
    "id": "ESP-T11-W10",
    "es": "La bufanda",
    "fr": "L’écharpe",
    "icon": "🧣",
    "example": "La bufanda es amarilla.",
    "translation": "L’écharpe est jaune."
   }
  ]
 },
 {
  "id": "ESP-T12",
  "period": 2,
  "label": "Maison",
  "model": "La pelota está debajo de la mesa.",
  "task": "Retrouve un objet selon sa position.",
  "words": [
   {
    "id": "ESP-T12-W01",
    "es": "La casa",
    "fr": "La maison",
    "icon": "🏠",
    "example": "Mi casa es pequeña.",
    "translation": "Ma maison est petite."
   },
   {
    "id": "ESP-T12-W02",
    "es": "La puerta",
    "fr": "La porte",
    "icon": "🚪",
    "example": "Cierra la puerta.",
    "translation": "Ferme la porte."
   },
   {
    "id": "ESP-T12-W03",
    "es": "La ventana",
    "fr": "La fenêtre",
    "icon": "🪟",
    "example": "Abre la ventana.",
    "translation": "Ouvre la fenêtre."
   },
   {
    "id": "ESP-T12-W04",
    "es": "La cocina",
    "fr": "La cuisine",
    "icon": "🍳",
    "example": "Mi papá está en la cocina.",
    "translation": "Mon papa est dans la cuisine."
   },
   {
    "id": "ESP-T12-W05",
    "es": "El baño",
    "fr": "La salle de bains",
    "icon": "🛁",
    "example": "El baño está aquí.",
    "translation": "La salle de bains est ici."
   },
   {
    "id": "ESP-T12-W06",
    "es": "El dormitorio",
    "fr": "La chambre",
    "icon": "🛏️",
    "example": "Este es mi dormitorio.",
    "translation": "Voici ma chambre."
   },
   {
    "id": "ESP-T12-W07",
    "es": "La cama",
    "fr": "Le lit",
    "icon": "🛏️",
    "example": "El gato está en la cama.",
    "translation": "Le chat est sur le lit."
   },
   {
    "id": "ESP-T12-W08",
    "es": "El sofá",
    "fr": "Le canapé",
    "icon": "🛋️",
    "example": "Ana está en el sofá.",
    "translation": "Ana est sur le canapé."
   },
   {
    "id": "ESP-T12-W09",
    "es": "Encima",
    "fr": "Au-dessus",
    "icon": "⬆️",
    "example": "El cuadro está encima del sofá.",
    "translation": "Le tableau est au-dessus du canapé."
   },
   {
    "id": "ESP-T12-W10",
    "es": "Debajo",
    "fr": "En dessous",
    "icon": "⬇️",
    "example": "La pelota está debajo de la mesa.",
    "translation": "Le ballon est sous la table."
   }
  ]
 },
 {
  "id": "ESP-T13",
  "period": 3,
  "label": "Jours et calendrier",
  "model": "Hoy es lunes. Mañana es martes.",
  "task": "Identifie le jour et annonce un rendez-vous.",
  "words": [
   {
    "id": "ESP-T13-W01",
    "es": "Lunes",
    "fr": "Lundi",
    "icon": "📅",
    "example": "Hoy es lunes.",
    "translation": "Aujourd’hui, c’est lundi."
   },
   {
    "id": "ESP-T13-W02",
    "es": "Martes",
    "fr": "Mardi",
    "icon": "📅",
    "example": "El martes tengo judo.",
    "translation": "Mardi, j’ai judo."
   },
   {
    "id": "ESP-T13-W03",
    "es": "Miércoles",
    "fr": "Mercredi",
    "icon": "📅",
    "example": "Hoy es miércoles.",
    "translation": "Aujourd’hui, c’est mercredi."
   },
   {
    "id": "ESP-T13-W04",
    "es": "Jueves",
    "fr": "Jeudi",
    "icon": "📅",
    "example": "Mañana es jueves.",
    "translation": "Demain, c’est jeudi."
   },
   {
    "id": "ESP-T13-W05",
    "es": "Viernes",
    "fr": "Vendredi",
    "icon": "📅",
    "example": "El viernes voy al parque.",
    "translation": "Vendredi, je vais au parc."
   },
   {
    "id": "ESP-T13-W06",
    "es": "Sábado",
    "fr": "Samedi",
    "icon": "📅",
    "example": "El sábado juego.",
    "translation": "Samedi, je joue."
   },
   {
    "id": "ESP-T13-W07",
    "es": "Domingo",
    "fr": "Dimanche",
    "icon": "📅",
    "example": "El domingo descanso.",
    "translation": "Dimanche, je me repose."
   },
   {
    "id": "ESP-T13-W08",
    "es": "Hoy",
    "fr": "Aujourd’hui",
    "icon": "📆",
    "example": "Hoy tengo clase.",
    "translation": "Aujourd’hui, j’ai cours."
   },
   {
    "id": "ESP-T13-W09",
    "es": "Mañana",
    "fr": "Demain",
    "icon": "➡️",
    "example": "Mañana voy al colegio.",
    "translation": "Demain, je vais à l’école."
   },
   {
    "id": "ESP-T13-W10",
    "es": "Ayer",
    "fr": "Hier",
    "icon": "⬅️",
    "example": "Ayer fue lunes.",
    "translation": "Hier, c’était lundi."
   }
  ]
 },
 {
  "id": "ESP-T14",
  "period": 3,
  "label": "Saisons et météo",
  "model": "Hace frío. Está lloviendo.",
  "task": "Présente une météo avec pictogrammes.",
  "words": [
   {
    "id": "ESP-T14-W01",
    "es": "El sol",
    "fr": "Le soleil",
    "icon": "☀️",
    "example": "Sale el sol.",
    "translation": "Le soleil se lève."
   },
   {
    "id": "ESP-T14-W02",
    "es": "La lluvia",
    "fr": "La pluie",
    "icon": "🌧️",
    "example": "Escucho la lluvia.",
    "translation": "J’entends la pluie."
   },
   {
    "id": "ESP-T14-W03",
    "es": "La nieve",
    "fr": "La neige",
    "icon": "❄️",
    "example": "Hay nieve en la montaña.",
    "translation": "Il y a de la neige sur la montagne."
   },
   {
    "id": "ESP-T14-W04",
    "es": "El viento",
    "fr": "Le vent",
    "icon": "💨",
    "example": "Sopla el viento.",
    "translation": "Le vent souffle."
   },
   {
    "id": "ESP-T14-W05",
    "es": "Hace calor",
    "fr": "Il fait chaud",
    "icon": "🌞",
    "example": "Hoy hace calor.",
    "translation": "Aujourd’hui, il fait chaud."
   },
   {
    "id": "ESP-T14-W06",
    "es": "Hace frío",
    "fr": "Il fait froid",
    "icon": "🥶",
    "example": "Hoy hace frío.",
    "translation": "Aujourd’hui, il fait froid."
   },
   {
    "id": "ESP-T14-W07",
    "es": "La primavera",
    "fr": "Le printemps",
    "icon": "🌷",
    "example": "En primavera hay flores.",
    "translation": "Au printemps, il y a des fleurs."
   },
   {
    "id": "ESP-T14-W08",
    "es": "El verano",
    "fr": "L’été",
    "icon": "🏖️",
    "example": "En verano hace calor.",
    "translation": "En été, il fait chaud."
   },
   {
    "id": "ESP-T14-W09",
    "es": "El otoño",
    "fr": "L’automne",
    "icon": "🍂",
    "example": "En otoño caen hojas.",
    "translation": "En automne, des feuilles tombent."
   },
   {
    "id": "ESP-T14-W10",
    "es": "El invierno",
    "fr": "L’hiver",
    "icon": "⛄",
    "example": "En invierno llevo abrigo.",
    "translation": "En hiver, je porte un manteau."
   }
  ]
 },
 {
  "id": "ESP-T15",
  "period": 3,
  "label": "Routines quotidiennes",
  "model": "Me levanto. Desayuno. Voy al colegio.",
  "task": "Remets une journée en ordre et décris-la.",
  "words": [
   {
    "id": "ESP-T15-W01",
    "es": "Me levanto",
    "fr": "Je me lève",
    "icon": "🛏️",
    "example": "Me levanto temprano.",
    "translation": "Je me lève tôt."
   },
   {
    "id": "ESP-T15-W02",
    "es": "Me lavo",
    "fr": "Je me lave",
    "icon": "🧼",
    "example": "Me lavo las manos.",
    "translation": "Je me lave les mains."
   },
   {
    "id": "ESP-T15-W03",
    "es": "Me visto",
    "fr": "Je m’habille",
    "icon": "👕",
    "example": "Me visto por la mañana.",
    "translation": "Je m’habille le matin."
   },
   {
    "id": "ESP-T15-W04",
    "es": "Desayuno",
    "fr": "Je prends mon petit-déjeuner",
    "icon": "🥣",
    "example": "Desayuno con mi mamá.",
    "translation": "Je prends mon petit-déjeuner avec maman."
   },
   {
    "id": "ESP-T15-W05",
    "es": "Voy al colegio",
    "fr": "Je vais à l’école",
    "icon": "🏫",
    "example": "Voy al colegio a pie.",
    "translation": "Je vais à l’école à pied."
   },
   {
    "id": "ESP-T15-W06",
    "es": "Como",
    "fr": "Je mange",
    "icon": "🍽️",
    "example": "Como con mis amigos.",
    "translation": "Je mange avec mes amis."
   },
   {
    "id": "ESP-T15-W07",
    "es": "Juego",
    "fr": "Je joue",
    "icon": "⚽",
    "example": "Juego en el parque.",
    "translation": "Je joue au parc."
   },
   {
    "id": "ESP-T15-W08",
    "es": "Leo",
    "fr": "Je lis",
    "icon": "📖",
    "example": "Leo un cuento.",
    "translation": "Je lis un conte."
   },
   {
    "id": "ESP-T15-W09",
    "es": "Ceno",
    "fr": "Je dîne",
    "icon": "🍲",
    "example": "Ceno en casa.",
    "translation": "Je dîne à la maison."
   },
   {
    "id": "ESP-T15-W10",
    "es": "Me acuesto",
    "fr": "Je me couche",
    "icon": "🌙",
    "example": "Me acuesto a las nueve.",
    "translation": "Je me couche à neuf heures."
   }
  ]
 },
 {
  "id": "ESP-T16",
  "period": 3,
  "label": "Heures et moments de la journée",
  "model": "Son las ocho. Por la tarde juego.",
  "task": "Associe une heure entière à un moment.",
  "words": [
   {
    "id": "ESP-T16-W01",
    "es": "La mañana",
    "fr": "Le matin",
    "icon": "🌅",
    "example": "Leo por la mañana.",
    "translation": "Je lis le matin."
   },
   {
    "id": "ESP-T16-W02",
    "es": "La tarde",
    "fr": "L’après-midi",
    "icon": "☀️",
    "example": "Juego por la tarde.",
    "translation": "Je joue l’après-midi."
   },
   {
    "id": "ESP-T16-W03",
    "es": "La noche",
    "fr": "Le soir, la nuit",
    "icon": "🌙",
    "example": "Duermo por la noche.",
    "translation": "Je dors la nuit."
   },
   {
    "id": "ESP-T16-W04",
    "es": "Las siete",
    "fr": "Sept heures",
    "icon": "🕖",
    "example": "Son las siete.",
    "translation": "Il est sept heures."
   },
   {
    "id": "ESP-T16-W05",
    "es": "Las ocho",
    "fr": "Huit heures",
    "icon": "🕗",
    "example": "Son las ocho.",
    "translation": "Il est huit heures."
   },
   {
    "id": "ESP-T16-W06",
    "es": "Las nueve",
    "fr": "Neuf heures",
    "icon": "🕘",
    "example": "Son las nueve.",
    "translation": "Il est neuf heures."
   },
   {
    "id": "ESP-T16-W07",
    "es": "Las doce",
    "fr": "Douze heures",
    "icon": "🕛",
    "example": "Son las doce.",
    "translation": "Il est douze heures."
   },
   {
    "id": "ESP-T16-W08",
    "es": "Temprano",
    "fr": "Tôt",
    "icon": "🌄",
    "example": "Me levanto temprano.",
    "translation": "Je me lève tôt."
   },
   {
    "id": "ESP-T16-W09",
    "es": "Tarde",
    "fr": "Tard",
    "icon": "🌆",
    "example": "Hoy llego tarde.",
    "translation": "Aujourd’hui, j’arrive tard."
   },
   {
    "id": "ESP-T16-W10",
    "es": "Ahora",
    "fr": "Maintenant",
    "icon": "⏱️",
    "example": "Ahora vamos al colegio.",
    "translation": "Maintenant, nous allons à l’école."
   }
  ]
 },
 {
  "id": "ESP-T17",
  "period": 3,
  "label": "Sports et loisirs",
  "model": "Juego al baloncesto. Me gusta el judo.",
  "task": "Échange sur les préférences sportives.",
  "words": [
   {
    "id": "ESP-T17-W01",
    "es": "El fútbol",
    "fr": "Le football",
    "icon": "⚽",
    "example": "Juego al fútbol.",
    "translation": "Je joue au football."
   },
   {
    "id": "ESP-T17-W02",
    "es": "El baloncesto",
    "fr": "Le basketball",
    "icon": "🏀",
    "example": "Practico baloncesto.",
    "translation": "Je pratique le basketball."
   },
   {
    "id": "ESP-T17-W03",
    "es": "El judo",
    "fr": "Le judo",
    "icon": "🥋",
    "example": "Practico judo.",
    "translation": "Je pratique le judo."
   },
   {
    "id": "ESP-T17-W04",
    "es": "La natación",
    "fr": "La natation",
    "icon": "🏊",
    "example": "Me gusta la natación.",
    "translation": "J’aime la natation."
   },
   {
    "id": "ESP-T17-W05",
    "es": "Correr",
    "fr": "Courir",
    "icon": "🏃",
    "example": "Me gusta correr.",
    "translation": "J’aime courir."
   },
   {
    "id": "ESP-T17-W06",
    "es": "Saltar",
    "fr": "Sauter",
    "icon": "🦘",
    "example": "Puedo saltar.",
    "translation": "Je peux sauter."
   },
   {
    "id": "ESP-T17-W07",
    "es": "Bailar",
    "fr": "Danser",
    "icon": "💃",
    "example": "Ana quiere bailar.",
    "translation": "Ana veut danser."
   },
   {
    "id": "ESP-T17-W08",
    "es": "Dibujar",
    "fr": "Dessiner",
    "icon": "🎨",
    "example": "Me gusta dibujar.",
    "translation": "J’aime dessiner."
   },
   {
    "id": "ESP-T17-W09",
    "es": "Leer",
    "fr": "Lire",
    "icon": "📚",
    "example": "Quiero leer.",
    "translation": "Je veux lire."
   },
   {
    "id": "ESP-T17-W10",
    "es": "Cantar",
    "fr": "Chanter",
    "icon": "🎤",
    "example": "Vamos a cantar.",
    "translation": "Nous allons chanter."
   }
  ]
 },
 {
  "id": "ESP-T18",
  "period": 3,
  "label": "Goûts et choix",
  "model": "Prefiero el libro azul. No me gusta el limón.",
  "task": "Exprime un choix et écoute celui d’un ami.",
  "words": [
   {
    "id": "ESP-T18-W01",
    "es": "Me gusta",
    "fr": "J’aime",
    "icon": "❤️",
    "example": "Me gusta el queso.",
    "translation": "J’aime le fromage."
   },
   {
    "id": "ESP-T18-W02",
    "es": "No me gusta",
    "fr": "Je n’aime pas",
    "icon": "🙅",
    "example": "No me gusta el limón.",
    "translation": "Je n’aime pas le citron."
   },
   {
    "id": "ESP-T18-W03",
    "es": "Me encanta",
    "fr": "J’adore",
    "icon": "🤩",
    "example": "Me encanta bailar.",
    "translation": "J’adore danser."
   },
   {
    "id": "ESP-T18-W04",
    "es": "Prefiero",
    "fr": "Je préfère",
    "icon": "⭐",
    "example": "Prefiero el libro azul.",
    "translation": "Je préfère le livre bleu."
   },
   {
    "id": "ESP-T18-W05",
    "es": "Quiero",
    "fr": "Je veux",
    "icon": "🙋",
    "example": "Quiero agua, por favor.",
    "translation": "Je veux de l’eau, s’il te plaît."
   },
   {
    "id": "ESP-T18-W06",
    "es": "No quiero",
    "fr": "Je ne veux pas",
    "icon": "✋",
    "example": "No quiero más pan.",
    "translation": "Je ne veux plus de pain."
   },
   {
    "id": "ESP-T18-W07",
    "es": "También",
    "fr": "Aussi",
    "icon": "➕",
    "example": "A mí también me gusta.",
    "translation": "Moi aussi, j’aime cela."
   },
   {
    "id": "ESP-T18-W08",
    "es": "Sí",
    "fr": "Oui",
    "icon": "👍",
    "example": "Sí, quiero jugar.",
    "translation": "Oui, je veux jouer."
   },
   {
    "id": "ESP-T18-W09",
    "es": "No",
    "fr": "Non",
    "icon": "👎",
    "example": "No, gracias.",
    "translation": "Non, merci."
   },
   {
    "id": "ESP-T18-W10",
    "es": "Mi favorito",
    "fr": "Mon préféré",
    "icon": "🏅",
    "example": "El rojo es mi favorito.",
    "translation": "Le rouge est mon préféré."
   }
  ]
 },
 {
  "id": "ESP-T19",
  "period": 4,
  "label": "Transports",
  "model": "Voy en autobús. Vamos a pie.",
  "task": "Choisis un trajet et explique comment te déplacer.",
  "words": [
   {
    "id": "ESP-T19-W01",
    "es": "El coche",
    "fr": "La voiture",
    "icon": "🚗",
    "example": "Voy en coche.",
    "translation": "Je vais en voiture."
   },
   {
    "id": "ESP-T19-W02",
    "es": "El autobús",
    "fr": "Le bus",
    "icon": "🚌",
    "example": "Vamos en autobús.",
    "translation": "Nous allons en bus."
   },
   {
    "id": "ESP-T19-W03",
    "es": "El tren",
    "fr": "Le train",
    "icon": "🚆",
    "example": "El tren llega.",
    "translation": "Le train arrive."
   },
   {
    "id": "ESP-T19-W04",
    "es": "El avión",
    "fr": "L’avion",
    "icon": "✈️",
    "example": "El avión vuela.",
    "translation": "L’avion vole."
   },
   {
    "id": "ESP-T19-W05",
    "es": "El barco",
    "fr": "Le bateau",
    "icon": "⛵",
    "example": "El barco está en el puerto.",
    "translation": "Le bateau est au port."
   },
   {
    "id": "ESP-T19-W06",
    "es": "La bicicleta",
    "fr": "Le vélo",
    "icon": "🚲",
    "example": "Voy en bicicleta.",
    "translation": "Je vais à vélo."
   },
   {
    "id": "ESP-T19-W07",
    "es": "A pie",
    "fr": "À pied",
    "icon": "🚶",
    "example": "Voy a pie.",
    "translation": "Je vais à pied."
   },
   {
    "id": "ESP-T19-W08",
    "es": "La estación",
    "fr": "La gare",
    "icon": "🚉",
    "example": "Vamos a la estación.",
    "translation": "Nous allons à la gare."
   },
   {
    "id": "ESP-T19-W09",
    "es": "El billete",
    "fr": "Le billet",
    "icon": "🎫",
    "example": "Tengo un billete de tren.",
    "translation": "J’ai un billet de train."
   },
   {
    "id": "ESP-T19-W10",
    "es": "El viaje",
    "fr": "Le voyage",
    "icon": "🧳",
    "example": "Me gusta el viaje.",
    "translation": "J’aime le voyage."
   }
  ]
 },
 {
  "id": "ESP-T20",
  "period": 4,
  "label": "Lieux de la ville",
  "model": "La biblioteca está cerca del parque.",
  "task": "Localise des lieux sur un plan simple.",
  "words": [
   {
    "id": "ESP-T20-W01",
    "es": "El parque",
    "fr": "Le parc",
    "icon": "🌳",
    "example": "Juego en el parque.",
    "translation": "Je joue au parc."
   },
   {
    "id": "ESP-T20-W02",
    "es": "La biblioteca",
    "fr": "La bibliothèque",
    "icon": "📚",
    "example": "Voy a la biblioteca.",
    "translation": "Je vais à la bibliothèque."
   },
   {
    "id": "ESP-T20-W03",
    "es": "El colegio",
    "fr": "L’école",
    "icon": "🏫",
    "example": "El colegio está cerca.",
    "translation": "L’école est proche."
   },
   {
    "id": "ESP-T20-W04",
    "es": "El hospital",
    "fr": "L’hôpital",
    "icon": "🏥",
    "example": "El hospital está lejos.",
    "translation": "L’hôpital est loin."
   },
   {
    "id": "ESP-T20-W05",
    "es": "La tienda",
    "fr": "Le magasin",
    "icon": "🏪",
    "example": "Entro en la tienda.",
    "translation": "J’entre dans le magasin."
   },
   {
    "id": "ESP-T20-W06",
    "es": "La panadería",
    "fr": "La boulangerie",
    "icon": "🥖",
    "example": "Compro pan en la panadería.",
    "translation": "J’achète du pain à la boulangerie."
   },
   {
    "id": "ESP-T20-W07",
    "es": "La plaza",
    "fr": "La place",
    "icon": "🏙️",
    "example": "Hay una plaza grande.",
    "translation": "Il y a une grande place."
   },
   {
    "id": "ESP-T20-W08",
    "es": "El museo",
    "fr": "Le musée",
    "icon": "🏛️",
    "example": "Visitamos el museo.",
    "translation": "Nous visitons le musée."
   },
   {
    "id": "ESP-T20-W09",
    "es": "El cine",
    "fr": "Le cinéma",
    "icon": "🎬",
    "example": "Voy al cine.",
    "translation": "Je vais au cinéma."
   },
   {
    "id": "ESP-T20-W10",
    "es": "La calle",
    "fr": "La rue",
    "icon": "🛣️",
    "example": "La calle es larga.",
    "translation": "La rue est longue."
   }
  ]
 },
 {
  "id": "ESP-T21",
  "period": 4,
  "label": "Orientation",
  "model": "Gira a la derecha. Sigue recto.",
  "task": "Fais suivre un itinéraire court.",
  "words": [
   {
    "id": "ESP-T21-W01",
    "es": "A la derecha",
    "fr": "À droite",
    "icon": "➡️",
    "example": "Gira a la derecha.",
    "translation": "Tourne à droite."
   },
   {
    "id": "ESP-T21-W02",
    "es": "A la izquierda",
    "fr": "À gauche",
    "icon": "⬅️",
    "example": "Gira a la izquierda.",
    "translation": "Tourne à gauche."
   },
   {
    "id": "ESP-T21-W03",
    "es": "Recto",
    "fr": "Tout droit",
    "icon": "⬆️",
    "example": "Sigue recto.",
    "translation": "Continue tout droit."
   },
   {
    "id": "ESP-T21-W04",
    "es": "Cerca",
    "fr": "Près",
    "icon": "📍",
    "example": "El parque está cerca.",
    "translation": "Le parc est proche."
   },
   {
    "id": "ESP-T21-W05",
    "es": "Lejos",
    "fr": "Loin",
    "icon": "🏞️",
    "example": "El museo está lejos.",
    "translation": "Le musée est loin."
   },
   {
    "id": "ESP-T21-W06",
    "es": "Aquí",
    "fr": "Ici",
    "icon": "📍",
    "example": "La tienda está aquí.",
    "translation": "Le magasin est ici."
   },
   {
    "id": "ESP-T21-W07",
    "es": "Allí",
    "fr": "Là-bas",
    "icon": "👉",
    "example": "La plaza está allí.",
    "translation": "La place est là-bas."
   },
   {
    "id": "ESP-T21-W08",
    "es": "Delante",
    "fr": "Devant",
    "icon": "⬆️",
    "example": "Está delante del colegio.",
    "translation": "C’est devant l’école."
   },
   {
    "id": "ESP-T21-W09",
    "es": "Detrás",
    "fr": "Derrière",
    "icon": "↩️",
    "example": "El jardín está detrás de la casa.",
    "translation": "Le jardin est derrière la maison."
   },
   {
    "id": "ESP-T21-W10",
    "es": "¿Dónde está?",
    "fr": "Où est-ce ?",
    "icon": "❓",
    "example": "¿Dónde está el parque?",
    "translation": "Où est le parc ?"
   }
  ]
 },
 {
  "id": "ESP-T22",
  "period": 4,
  "label": "Achats et quantités",
  "model": "¿Cuánto cuesta? Quiero dos peras.",
  "task": "Joue un dialogue au marché.",
  "words": [
   {
    "id": "ESP-T22-W01",
    "es": "Comprar",
    "fr": "Acheter",
    "icon": "🛒",
    "example": "Quiero comprar pan.",
    "translation": "Je veux acheter du pain."
   },
   {
    "id": "ESP-T22-W02",
    "es": "Vender",
    "fr": "Vendre",
    "icon": "🏪",
    "example": "Ella quiere vender fruta.",
    "translation": "Elle veut vendre des fruits."
   },
   {
    "id": "ESP-T22-W03",
    "es": "¿Cuánto cuesta?",
    "fr": "Combien ça coûte ?",
    "icon": "❓",
    "example": "¿Cuánto cuesta la manzana?",
    "translation": "Combien coûte la pomme ?"
   },
   {
    "id": "ESP-T22-W04",
    "es": "Un euro",
    "fr": "Un euro",
    "icon": "🪙",
    "example": "Cuesta un euro.",
    "translation": "Cela coûte un euro."
   },
   {
    "id": "ESP-T22-W05",
    "es": "Dos euros",
    "fr": "Deux euros",
    "icon": "🪙",
    "example": "El pan cuesta dos euros.",
    "translation": "Le pain coûte deux euros."
   },
   {
    "id": "ESP-T22-W06",
    "es": "Un kilo",
    "fr": "Un kilo",
    "icon": "⚖️",
    "example": "Quiero un kilo de peras.",
    "translation": "Je veux un kilo de poires."
   },
   {
    "id": "ESP-T22-W07",
    "es": "Medio kilo",
    "fr": "Un demi-kilo",
    "icon": "⚖️",
    "example": "Quiero medio kilo de arroz.",
    "translation": "Je veux un demi-kilo de riz."
   },
   {
    "id": "ESP-T22-W08",
    "es": "La bolsa",
    "fr": "Le sac",
    "icon": "🛍️",
    "example": "Necesito una bolsa.",
    "translation": "J’ai besoin d’un sac."
   },
   {
    "id": "ESP-T22-W09",
    "es": "Barato",
    "fr": "Bon marché",
    "icon": "💰",
    "example": "El lápiz es barato.",
    "translation": "Le crayon est bon marché."
   },
   {
    "id": "ESP-T22-W10",
    "es": "Caro",
    "fr": "Cher",
    "icon": "💰",
    "example": "El reloj es caro.",
    "translation": "La montre est chère."
   }
  ]
 },
 {
  "id": "ESP-T23",
  "period": 4,
  "label": "Restaurant et politesse",
  "model": "La cuenta, por favor. Muchas gracias.",
  "task": "Demande un plat et remercie.",
  "words": [
   {
    "id": "ESP-T23-W01",
    "es": "La carta",
    "fr": "Le menu",
    "icon": "📋",
    "example": "La carta, por favor.",
    "translation": "Le menu, s’il vous plaît."
   },
   {
    "id": "ESP-T23-W02",
    "es": "El plato",
    "fr": "Le plat",
    "icon": "🍽️",
    "example": "Quiero este plato.",
    "translation": "Je veux ce plat."
   },
   {
    "id": "ESP-T23-W03",
    "es": "La sopa",
    "fr": "La soupe",
    "icon": "🥣",
    "example": "La sopa está caliente.",
    "translation": "La soupe est chaude."
   },
   {
    "id": "ESP-T23-W04",
    "es": "La ensalada",
    "fr": "La salade",
    "icon": "🥗",
    "example": "Quiero una ensalada.",
    "translation": "Je veux une salade."
   },
   {
    "id": "ESP-T23-W05",
    "es": "El pollo",
    "fr": "Le poulet",
    "icon": "🍗",
    "example": "Me gusta el pollo.",
    "translation": "J’aime le poulet."
   },
   {
    "id": "ESP-T23-W06",
    "es": "El zumo",
    "fr": "Le jus de fruit",
    "icon": "🧃",
    "example": "Un zumo, por favor.",
    "translation": "Un jus de fruit, s’il vous plaît."
   },
   {
    "id": "ESP-T23-W07",
    "es": "El postre",
    "fr": "Le dessert",
    "icon": "🍰",
    "example": "Quiero un postre.",
    "translation": "Je veux un dessert."
   },
   {
    "id": "ESP-T23-W08",
    "es": "El vaso",
    "fr": "Le verre",
    "icon": "🥛",
    "example": "Un vaso de agua, por favor.",
    "translation": "Un verre d’eau, s’il vous plaît."
   },
   {
    "id": "ESP-T23-W09",
    "es": "La cuenta",
    "fr": "L’addition",
    "icon": "🧾",
    "example": "La cuenta, por favor.",
    "translation": "L’addition, s’il vous plaît."
   },
   {
    "id": "ESP-T23-W10",
    "es": "Muchas gracias",
    "fr": "Merci beaucoup",
    "icon": "😊",
    "example": "Muchas gracias por la comida.",
    "translation": "Merci beaucoup pour le repas."
   }
  ]
 },
 {
  "id": "ESP-T24",
  "period": 4,
  "label": "Invitations et entraide",
  "model": "¿Quieres jugar? ¿Me ayudas, por favor?",
  "task": "Invite quelqu'un, accepte ou refuse poliment.",
  "words": [
   {
    "id": "ESP-T24-W01",
    "es": "¿Quieres jugar?",
    "fr": "Veux-tu jouer ?",
    "icon": "⚽",
    "example": "Hola, ¿quieres jugar?",
    "translation": "Bonjour, veux-tu jouer ?"
   },
   {
    "id": "ESP-T24-W02",
    "es": "¿Me ayudas?",
    "fr": "Peux-tu m’aider ?",
    "icon": "🤝",
    "example": "¿Me ayudas con el libro?",
    "translation": "Peux-tu m’aider avec le livre ?"
   },
   {
    "id": "ESP-T24-W03",
    "es": "Claro",
    "fr": "Bien sûr",
    "icon": "👍",
    "example": "Claro, te ayudo.",
    "translation": "Bien sûr, je t’aide."
   },
   {
    "id": "ESP-T24-W04",
    "es": "Lo siento",
    "fr": "Je suis désolé",
    "icon": "😔",
    "example": "Lo siento, Ana.",
    "translation": "Je suis désolé, Ana."
   },
   {
    "id": "ESP-T24-W05",
    "es": "No puedo",
    "fr": "Je ne peux pas",
    "icon": "✋",
    "example": "Hoy no puedo jugar.",
    "translation": "Aujourd’hui, je ne peux pas jouer."
   },
   {
    "id": "ESP-T24-W06",
    "es": "Vamos",
    "fr": "Allons-y",
    "icon": "🚶",
    "example": "Vamos al parque.",
    "translation": "Allons au parc."
   },
   {
    "id": "ESP-T24-W07",
    "es": "Ven",
    "fr": "Viens",
    "icon": "👋",
    "example": "Ven a mi casa.",
    "translation": "Viens chez moi."
   },
   {
    "id": "ESP-T24-W08",
    "es": "Espera",
    "fr": "Attends",
    "icon": "⏳",
    "example": "Espera un momento.",
    "translation": "Attends un instant."
   },
   {
    "id": "ESP-T24-W09",
    "es": "Juntos",
    "fr": "Ensemble",
    "icon": "🤝",
    "example": "Jugamos juntos.",
    "translation": "Nous jouons ensemble."
   },
   {
    "id": "ESP-T24-W10",
    "es": "Ayuda",
    "fr": "Aide",
    "icon": "🆘",
    "example": "Necesito ayuda.",
    "translation": "J’ai besoin d’aide."
   }
  ]
 },
 {
  "id": "ESP-T25",
  "period": 5,
  "label": "Voyages et pays",
  "model": "Vivo en Francia. ¿De dónde eres?",
  "task": "Situe des pays et présente sa provenance.",
  "words": [
   {
    "id": "ESP-T25-W01",
    "es": "Francia",
    "fr": "La France",
    "icon": "🇫🇷",
    "example": "Vivo en Francia.",
    "translation": "J’habite en France."
   },
   {
    "id": "ESP-T25-W02",
    "es": "España",
    "fr": "L’Espagne",
    "icon": "🇪🇸",
    "example": "Viajo a España.",
    "translation": "Je voyage en Espagne."
   },
   {
    "id": "ESP-T25-W03",
    "es": "México",
    "fr": "Le Mexique",
    "icon": "🇲🇽",
    "example": "México está en América.",
    "translation": "Le Mexique est en Amérique."
   },
   {
    "id": "ESP-T25-W04",
    "es": "Colombia",
    "fr": "La Colombie",
    "icon": "🇨🇴",
    "example": "Mi primo vive en Colombia.",
    "translation": "Mon cousin habite en Colombie."
   },
   {
    "id": "ESP-T25-W05",
    "es": "Argentina",
    "fr": "L’Argentine",
    "icon": "🇦🇷",
    "example": "Voy a Argentina.",
    "translation": "Je vais en Argentine."
   },
   {
    "id": "ESP-T25-W06",
    "es": "El país",
    "fr": "Le pays",
    "icon": "🌍",
    "example": "España es un país.",
    "translation": "L’Espagne est un pays."
   },
   {
    "id": "ESP-T25-W07",
    "es": "La ciudad",
    "fr": "La ville",
    "icon": "🏙️",
    "example": "Madrid es una ciudad.",
    "translation": "Madrid est une ville."
   },
   {
    "id": "ESP-T25-W08",
    "es": "El mapa",
    "fr": "La carte",
    "icon": "🗺️",
    "example": "Miro el mapa.",
    "translation": "Je regarde la carte."
   },
   {
    "id": "ESP-T25-W09",
    "es": "¿De dónde eres?",
    "fr": "D’où viens-tu ?",
    "icon": "❓",
    "example": "Hola, ¿de dónde eres?",
    "translation": "Bonjour, d’où viens-tu ?"
   },
   {
    "id": "ESP-T25-W10",
    "es": "Vivo en",
    "fr": "J’habite à / en",
    "icon": "🏠",
    "example": "Vivo en París.",
    "translation": "J’habite à Paris."
   }
  ]
 },
 {
  "id": "ESP-T26",
  "period": 5,
  "label": "Paysages et environnement",
  "model": "Hay un río y montañas. Cuida el agua.",
  "task": "Décris un paysage et une action écologique.",
  "words": [
   {
    "id": "ESP-T26-W01",
    "es": "El río",
    "fr": "La rivière, le fleuve",
    "icon": "🏞️",
    "example": "Hay un río aquí.",
    "translation": "Il y a une rivière ici."
   },
   {
    "id": "ESP-T26-W02",
    "es": "La montaña",
    "fr": "La montagne",
    "icon": "⛰️",
    "example": "Veo una montaña.",
    "translation": "Je vois une montagne."
   },
   {
    "id": "ESP-T26-W03",
    "es": "El mar",
    "fr": "La mer",
    "icon": "🌊",
    "example": "El mar es azul.",
    "translation": "La mer est bleue."
   },
   {
    "id": "ESP-T26-W04",
    "es": "El bosque",
    "fr": "La forêt",
    "icon": "🌲",
    "example": "Caminamos por el bosque.",
    "translation": "Nous marchons dans la forêt."
   },
   {
    "id": "ESP-T26-W05",
    "es": "El árbol",
    "fr": "L’arbre",
    "icon": "🌳",
    "example": "El árbol es alto.",
    "translation": "L’arbre est grand."
   },
   {
    "id": "ESP-T26-W06",
    "es": "La flor",
    "fr": "La fleur",
    "icon": "🌸",
    "example": "La flor es roja.",
    "translation": "La fleur est rouge."
   },
   {
    "id": "ESP-T26-W07",
    "es": "La playa",
    "fr": "La plage",
    "icon": "🏖️",
    "example": "Vamos a la playa.",
    "translation": "Nous allons à la plage."
   },
   {
    "id": "ESP-T26-W08",
    "es": "La basura",
    "fr": "Les déchets",
    "icon": "🗑️",
    "example": "No tires basura.",
    "translation": "Ne jette pas de déchets."
   },
   {
    "id": "ESP-T26-W09",
    "es": "Reciclar",
    "fr": "Recycler",
    "icon": "♻️",
    "example": "Podemos reciclar papel.",
    "translation": "Nous pouvons recycler le papier."
   },
   {
    "id": "ESP-T26-W10",
    "es": "Cuidar",
    "fr": "Prendre soin de",
    "icon": "🌱",
    "example": "Vamos a cuidar el agua.",
    "translation": "Nous allons prendre soin de l’eau."
   }
  ]
 },
 {
  "id": "ESP-T27",
  "period": 5,
  "label": "Fêtes et traditions",
  "model": "¡Feliz cumpleaños! Hay música y comida.",
  "task": "Compare deux célébrations sans généralisation.",
  "words": [
   {
    "id": "ESP-T27-W01",
    "es": "El cumpleaños",
    "fr": "L’anniversaire",
    "icon": "🎂",
    "example": "Hoy es mi cumpleaños.",
    "translation": "Aujourd’hui, c’est mon anniversaire."
   },
   {
    "id": "ESP-T27-W02",
    "es": "¡Feliz cumpleaños!",
    "fr": "Joyeux anniversaire !",
    "icon": "🎉",
    "example": "¡Feliz cumpleaños, Ana!",
    "translation": "Joyeux anniversaire, Ana !"
   },
   {
    "id": "ESP-T27-W03",
    "es": "El regalo",
    "fr": "Le cadeau",
    "icon": "🎁",
    "example": "Tengo un regalo para ti.",
    "translation": "J’ai un cadeau pour toi."
   },
   {
    "id": "ESP-T27-W04",
    "es": "La tarta",
    "fr": "Le gâteau",
    "icon": "🎂",
    "example": "Comemos una tarta.",
    "translation": "Nous mangeons un gâteau."
   },
   {
    "id": "ESP-T27-W05",
    "es": "Las velas",
    "fr": "Les bougies",
    "icon": "🕯️",
    "example": "Hay siete velas.",
    "translation": "Il y a sept bougies."
   },
   {
    "id": "ESP-T27-W06",
    "es": "La música",
    "fr": "La musique",
    "icon": "🎵",
    "example": "Escuchamos música.",
    "translation": "Nous écoutons de la musique."
   },
   {
    "id": "ESP-T27-W07",
    "es": "La fiesta",
    "fr": "La fête",
    "icon": "🎊",
    "example": "Vamos a la fiesta.",
    "translation": "Nous allons à la fête."
   },
   {
    "id": "ESP-T27-W08",
    "es": "El baile",
    "fr": "La danse",
    "icon": "💃",
    "example": "El baile empieza.",
    "translation": "La danse commence."
   },
   {
    "id": "ESP-T27-W09",
    "es": "La invitación",
    "fr": "L’invitation",
    "icon": "✉️",
    "example": "Leo la invitación.",
    "translation": "Je lis l’invitation."
   },
   {
    "id": "ESP-T27-W10",
    "es": "Celebrar",
    "fr": "Célébrer",
    "icon": "🎈",
    "example": "Vamos a celebrar juntos.",
    "translation": "Nous allons célébrer ensemble."
   }
  ]
 },
 {
  "id": "ESP-T28",
  "period": 5,
  "label": "Histoires et personnages",
  "model": "Primero llega Ana. Después encuentra un mapa.",
  "task": "Reconstitue une aventure illustrée.",
  "words": [
   {
    "id": "ESP-T28-W01",
    "es": "El cuento",
    "fr": "Le conte",
    "icon": "📖",
    "example": "Escucho un cuento.",
    "translation": "J’écoute un conte."
   },
   {
    "id": "ESP-T28-W02",
    "es": "El personaje",
    "fr": "Le personnage",
    "icon": "🧒",
    "example": "Ana es un personaje.",
    "translation": "Ana est un personnage."
   },
   {
    "id": "ESP-T28-W03",
    "es": "La aventura",
    "fr": "L’aventure",
    "icon": "🧭",
    "example": "Empieza la aventura.",
    "translation": "L’aventure commence."
   },
   {
    "id": "ESP-T28-W04",
    "es": "El tesoro",
    "fr": "Le trésor",
    "icon": "🪙",
    "example": "Buscan un tesoro.",
    "translation": "Ils cherchent un trésor."
   },
   {
    "id": "ESP-T28-W05",
    "es": "La llave",
    "fr": "La clé",
    "icon": "🔑",
    "example": "Leo encuentra una llave.",
    "translation": "Leo trouve une clé."
   },
   {
    "id": "ESP-T28-W06",
    "es": "El secreto",
    "fr": "Le secret",
    "icon": "🤫",
    "example": "El secreto es una sorpresa.",
    "translation": "Le secret est une surprise."
   },
   {
    "id": "ESP-T28-W07",
    "es": "Primero",
    "fr": "D’abord",
    "icon": "1️⃣",
    "example": "Primero llega Ana.",
    "translation": "D’abord, Ana arrive."
   },
   {
    "id": "ESP-T28-W08",
    "es": "Después",
    "fr": "Ensuite",
    "icon": "2️⃣",
    "example": "Después llega Leo.",
    "translation": "Ensuite, Leo arrive."
   },
   {
    "id": "ESP-T28-W09",
    "es": "Al final",
    "fr": "À la fin",
    "icon": "🏁",
    "example": "Al final vuelven a casa.",
    "translation": "À la fin, ils rentrent chez eux."
   },
   {
    "id": "ESP-T28-W10",
    "es": "El final",
    "fr": "La fin",
    "icon": "📕",
    "example": "Me gusta el final.",
    "translation": "J’aime la fin."
   }
  ]
 },
 {
  "id": "ESP-T29",
  "period": 5,
  "label": "Professions",
  "model": "Es médica. El panadero hace pan.",
  "task": "Associe des métiers à leurs activités et présente un métier.",
  "words": [
   {
    "id": "ESP-T29-W01",
    "es": "El médico",
    "fr": "Le médecin",
    "icon": "🩺",
    "example": "El médico ayuda a los pacientes.",
    "translation": "Le médecin aide les patients."
   },
   {
    "id": "ESP-T29-W02",
    "es": "La maestra",
    "fr": "La maîtresse",
    "icon": "👩‍🏫",
    "example": "La maestra enseña.",
    "translation": "La maîtresse enseigne."
   },
   {
    "id": "ESP-T29-W03",
    "es": "El panadero",
    "fr": "Le boulanger",
    "icon": "🥖",
    "example": "El panadero hace pan.",
    "translation": "Le boulanger fait du pain."
   },
   {
    "id": "ESP-T29-W04",
    "es": "La bombera",
    "fr": "La pompière",
    "icon": "👩‍🚒",
    "example": "La bombera ayuda a la gente.",
    "translation": "La pompière aide les gens."
   },
   {
    "id": "ESP-T29-W05",
    "es": "El cocinero",
    "fr": "Le cuisinier",
    "icon": "👨‍🍳",
    "example": "El cocinero prepara la sopa.",
    "translation": "Le cuisinier prépare la soupe."
   },
   {
    "id": "ESP-T29-W06",
    "es": "La científica",
    "fr": "La scientifique",
    "icon": "👩‍🔬",
    "example": "La científica estudia los animales.",
    "translation": "La scientifique étudie les animaux."
   },
   {
    "id": "ESP-T29-W07",
    "es": "El piloto",
    "fr": "Le pilote",
    "icon": "👨‍✈️",
    "example": "El piloto dirige el avión.",
    "translation": "Le pilote dirige l’avion."
   },
   {
    "id": "ESP-T29-W08",
    "es": "La veterinaria",
    "fr": "La vétérinaire",
    "icon": "🐕",
    "example": "La veterinaria cuida al perro.",
    "translation": "La vétérinaire soigne le chien."
   },
   {
    "id": "ESP-T29-W09",
    "es": "El jardinero",
    "fr": "Le jardinier",
    "icon": "🌱",
    "example": "El jardinero planta flores.",
    "translation": "Le jardinier plante des fleurs."
   },
   {
    "id": "ESP-T29-W10",
    "es": "La artista",
    "fr": "L’artiste",
    "icon": "🎨",
    "example": "La artista pinta un cuadro.",
    "translation": "L’artiste peint un tableau."
   }
  ]
 },
 {
  "id": "ESP-T30",
  "period": 5,
  "label": "Projet final",
  "model": "Hola, soy Leo. Vivo en Francia. Me gusta leer.",
  "task": "Présente-toi, raconte une activité et réponds à deux questions.",
  "words": [
   {
    "id": "ESP-T30-W01",
    "es": "Mi presentación",
    "fr": "Ma présentation",
    "icon": "🙋",
    "example": "Preparo mi presentación.",
    "translation": "Je prépare ma présentation."
   },
   {
    "id": "ESP-T30-W02",
    "es": "Mi edad",
    "fr": "Mon âge",
    "icon": "🎂",
    "example": "Digo mi edad.",
    "translation": "Je dis mon âge."
   },
   {
    "id": "ESP-T30-W03",
    "es": "Mi ciudad",
    "fr": "Ma ville",
    "icon": "🏙️",
    "example": "París es mi ciudad.",
    "translation": "Paris est ma ville."
   },
   {
    "id": "ESP-T30-W04",
    "es": "Mi colegio",
    "fr": "Mon école",
    "icon": "🏫",
    "example": "Este es mi colegio.",
    "translation": "Voici mon école."
   },
   {
    "id": "ESP-T30-W05",
    "es": "Mi deporte",
    "fr": "Mon sport",
    "icon": "🥋",
    "example": "Mi deporte favorito es el judo.",
    "translation": "Mon sport préféré est le judo."
   },
   {
    "id": "ESP-T30-W06",
    "es": "Mi comida favorita",
    "fr": "Mon plat préféré",
    "icon": "🍽️",
    "example": "Mi comida favorita es el arroz.",
    "translation": "Mon plat préféré est le riz."
   },
   {
    "id": "ESP-T30-W07",
    "es": "Mi animal favorito",
    "fr": "Mon animal préféré",
    "icon": "🐘",
    "example": "Mi animal favorito es el elefante.",
    "translation": "Mon animal préféré est l’éléphant."
   },
   {
    "id": "ESP-T30-W08",
    "es": "Mi amigo",
    "fr": "Mon ami",
    "icon": "🤝",
    "example": "Leo es mi amigo.",
    "translation": "Leo est mon ami."
   },
   {
    "id": "ESP-T30-W09",
    "es": "Mi historia",
    "fr": "Mon histoire",
    "icon": "📖",
    "example": "Esta es mi historia.",
    "translation": "Voici mon histoire."
   },
   {
    "id": "ESP-T30-W10",
    "es": "¡Hasta pronto!",
    "fr": "À bientôt !",
    "icon": "👋",
    "example": "Gracias, ¡hasta pronto!",
    "translation": "Merci, à bientôt !"
   }
  ]
 }
];
const patterns=[];
for(let mask=0;mask<1024;mask++){
 const p=Array.from({length:10},(_,i)=>(mask>>i)&1);
 const n=p.reduce((a,b)=>a+b,0),alt=p.filter((v,i)=>v===i%2).length;
 if(n<4||n>6||alt<3||alt>7||/0000|1111/.test(p.join('')))continue;
 patterns.push(p);
}
let seed=621031;for(let i=patterns.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[patterns[i],patterns[j]]=[patterns[j],patterns[i]];}
const modes={S:['listen-word','choose-audio-word','listen-context-word'],A:['listen-context','choose-audio-context','read-context-word']};
function makeQuestion(t,track,bank,index,wordIndex){
 const w=t.words[wordIndex],mode=modes[track][bank];
 const norm=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const bare=s=>norm(s).replace(/^(el|la|los|las|un|una|le|les|l|mon|ma|mes|mi) /,'');
 const contains=(s,x)=>(' '+norm(s)+' ').includes(' '+bare(x)+' ');
 const candidates=t.words.filter(x=>x!==w&&!contains(w.example,x.es)&&!contains(w.translation,x.fr)&&!contains(w.es,x.es)&&!contains(x.es,w.es)&&!contains(w.fr,x.fr)&&!contains(x.fr,w.fr));
 if(!candidates.length)throw Error('No unambiguous distractor '+w.id);
 const d=candidates[(bank+Math.floor(index/3)+t.period+wordIndex)%candidates.length];
 const position=patterns[(themes.indexOf(t)*6+(track==='S'?0:3)+bank)%patterns.length][index],options=position?[d,w]:[w,d];
 return {id:t.id+'-C-'+track+'-E'+(bank+1)+'-'+(index+1),wordId:w.id,mode,correct:position,
  prompt:mode==='choose-audio-word'?w.fr:mode==='choose-audio-context'||mode==='read-context-word'?w.translation:'',
  audio:mode==='listen-word'?[w.es]:mode==='listen-context'||mode==='listen-context-word'?[w.example]:[],
  options:options.map(x=>mode==='listen-context'?x.translation:mode==='read-context-word'?x.es:mode==='choose-audio-word'||mode==='choose-audio-context'?'Écoute '+(options.indexOf(x)+1):x.fr),
  optionAudio:mode==='choose-audio-word'?options.map(x=>x.es):mode==='choose-audio-context'?options.map(x=>x.example):[],
  optionIcons:(mode==='listen-word'||mode==='listen-context-word')&&w.icon!==d.icon?options.map(x=>x.icon):[],
  explain:w.es+' · '+w.fr+' — '+w.example+' ('+w.translation+')'};
}
for(const t of themes){t.banks={};for(const track of ['S','A'])t.banks[track]=Array.from({length:3},(_,b)=>Array.from({length:10},(_,i)=>makeQuestion(t,track,b,i,(i*(b===1?3:b===2?7:1)+b*3+(track==='A'?2:0))%10)));t.packs=[t.words.slice(0,4),t.words.slice(4,7),t.words.slice(7,10)];}
window.MRESP062C_DATA=themes;
})();
