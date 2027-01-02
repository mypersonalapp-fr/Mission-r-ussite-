/* MR-ESP-062L: links to real B–K units, no duplicated learning bank. */
(function(){'use strict';
const names=['Mes premiers pas','Ma famille et mon quotidien','Mes journées et mes goûts','Je me déplace et je discute','Je découvre le monde'];
const labels=['Découvrir','Écouter','Parler','Consolider'];
const dialogues=[1,2,3,2,1,1,5,4,5,6,6,6,7,7,7,7,8,8,10,10,10,11,11,12,13,13,14,14,15,15];
const weeks=window.MRESP062C_DATA.map((t,i)=>({id:t.id,period:t.period,week:i+1,label:t.label,icon:t.words[0].icon,expression:window.MRESP062E_DATA.themes.find(e=>e.id===t.id).S.id,dialogue:'ESP-F-'+String(dialogues[i]).padStart(2,'0')}));
const diagnostic=[
 {audio:'Hola',choices:['Bonjour','Merci','Au revoir'],correct:0},
 {audio:'Adiós',choices:['S’il te plaît','Au revoir','Bonjour'],correct:1},
 {audio:'Me llamo Ana',choices:['Je suis contente','J’ai sept ans','Je m’appelle Ana'],correct:2},
 {audio:'Estoy triste',choices:['Je suis triste','Je suis fatigué','Je suis content'],correct:0},
 {audio:'Dos',choices:['Un','Trois','Deux'],correct:2}
];
// Petits projets de médiation orale : transmettre du sens à quelqu’un, sans note.
const mediation=[
 {audio:'Hola, me llamo Ana.',scene:'Un enfant accueille ton ami en espagnol.',task:'Explique à ton ami ce que cette personne vient de dire.',help:'Elle dit bonjour et se présente : elle s’appelle Ana.'},
 {audio:'Dame el lápiz, por favor.',scene:'Un camarade n’a pas compris une demande.',task:'Explique-lui ce qu’il peut donner. Montre le crayon si tu veux.',help:'On lui demande de donner le crayon, poliment.'},
 {audio:'Hoy llueve. Me gusta leer.',scene:'Tu écoutes le message d’un correspondant fictif.',task:'Raconte à quelqu’un les deux informations que tu as comprises.',help:'Il pleut aujourd’hui. La personne aime lire.'},
 {audio:'Gira a la derecha.',scene:'Ton ami cherche son chemin et ne comprend pas l’espagnol.',task:'Explique-lui le chemin, avec un geste si tu veux.',help:'Il doit tourner à droite.'},
 {audio:'Vivo en México. Me gusta jugar.',scene:'Un enfant fictif présente son pays et une activité.',task:'Présente ce que tu as compris à un proche qui ne parle pas espagnol.',help:'L’enfant habite au Mexique et aime jouer.'}
];
window.MRESP062L_DATA={names,labels,weeks,diagnostic,mediation};
})();
