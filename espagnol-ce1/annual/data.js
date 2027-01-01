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
window.MRESP062L_DATA={names,labels,weeks,diagnostic};
})();
