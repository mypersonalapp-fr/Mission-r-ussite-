/* MR-MATH-056I-HEURE-V2 : parcours de découverte non certifiant. */
(function(root){'use strict';
const courses=[
 {id:'aiguilles',title:'Les deux aiguilles',icon:'🕒',pages:[
 ['Observe le cadran','Le cadran porte les nombres de 1 à 12. Il comporte aussi 60 petits traits.','Une petite aiguille indique les heures. Une grande aiguille indique les minutes.',3,0,'hands'],
 ['La petite aiguille','La petite aiguille est courte et large. Elle indique l’heure.','À 3 heures, elle montre le 3. À 7 heures, elle montre le 7.',7,0,'hours'],
 ['La grande aiguille','La grande aiguille est longue et fine. Elle compte les minutes.','Quand elle montre 12, il est pile une heure : zéro minute passée.',7,0,'minutes'],
 ['À toi de manipuler','Fais avancer la grande aiguille. Observe la petite : elle avance aussi, doucement.','Un tour complet de la grande aiguille fait avancer la petite d’une heure.',2,0,'hands']]},
 {id:'entieres',title:'Les heures entières',icon:'🕐',pages:[
 ['Il est pile 4 heures','La grande aiguille montre 12. La petite aiguille montre 4.','On lit : quatre heures. On écrit 4 h 00.',4,0,'hours'],
 ['Lis une autre heure','Commence toujours par la petite aiguille. Vérifie ensuite la grande.','La petite montre 9 et la grande 12 : il est 9 h 00.',9,0,'hours'],
 ['Règle ton horloge','Fais tourner la petite aiguille pour montrer 6 heures. Laisse la grande sur 12.','Vérifie : petite sur 6, grande sur 12.',1,0,'hands',360],
 ['Douze n’est pas zéro sur le cadran','Quand les deux aiguilles montrent 12, on lit douze heures sur une horloge à aiguilles.','Il peut être midi ou minuit : il faut connaître le moment de la journée.',12,0,'hands']]},
 {id:'cinq',title:'Compter les minutes',icon:'⏱️',pages:[
 ['Les petits traits','Un petit trait vaut une minute. Entre deux gros nombres, il y a cinq minutes.','Le 12 correspond à 0 minute ; le 1 à 5 minutes.',2,5,'five'],
 ['Compte de cinq en cinq','Commence au 12 : 5, 10, 15, 20, 25, 30…','La grande aiguille est sur 4 : 4 groupes de 5, soit 20 minutes.',2,20,'five'],
 ['La petite aiguille avance','À 2 h 40, la petite aiguille est entre 2 et 3. Elle n’a pas encore atteint le 3.','La dernière heure passée est 2 heures, et il y a 40 minutes.',2,40,'five'],
 ['Un tour complet','60 minutes forment 1 heure. Après 2 h 55, 5 minutes plus tard, il est 3 h 00.','Avance de cinq minutes et observe le changement d’heure.',2,55,'five',180]]},
 {id:'demie',title:'Les demi-heures',icon:'◐',pages:[
 ['La moitié du cadran','La moitié de 60 minutes vaut 30 minutes.','La grande aiguille montre 6. La petite est au milieu de deux heures.',8,30,'five'],
 ['Huit heures et demie','8 h 30 se lit aussi huit heures et demie.','La petite entre 8 et 9 : huit heures sont passées.',8,30,'hands'],
 ['À toi','Règle l’horloge sur 5 h 30.','Grande sur 6 ; petite à mi-chemin entre 5 et 6.',5,0,'five',330]]},
 {id:'quarts',title:'Les quarts d’heure',icon:'◔',pages:[
 ['Un quart du cadran','Un quart de 60 minutes vaut 15 minutes.','À 3 h 15, la grande aiguille montre 3 : trois heures et quart.',3,15,'five'],
 ['Trois quarts d’heure','45 minutes correspondent à trois quarts d’heure.','À 3 h 45, la grande montre 9. La petite est presque sur 4.',3,45,'five'],
 ['Moins le quart','3 h 45 se dit aussi 4 heures moins le quart.','Il manque 15 minutes pour arriver à 4 heures.',3,45,'hands'],
 ['À toi','Règle 10 h 15 : dix heures et quart.','Grande sur 3, petite juste après 10.',10,0,'five',615]]},
 {id:'exactes',title:'Les minutes une à une',icon:'🔍',bonus:true,pages:[
 ['Chaque graduation compte','Entre 10 et 15 minutes, on trouve 11, 12, 13 et 14.','La grande aiguille dépasse 2 de trois petits traits : 10 + 3 = 13.',6,13,'five'],
 ['Lis les deux aiguilles','La petite est entre 6 et 7. Compte les minutes à partir du 12.','Les minutes indiquent 47 : il est 6 h 47.',6,47,'five'],
 ['Juste avant l’heure suivante','À 11 h 59, il manque une minute pour atteindre 12 heures.','Fais avancer la grande aiguille d’un trait.',11,59,'five',720],
 ['À toi','Règle l’horloge sur 7 h 23.','20 minutes puis trois petits traits.',7,20,'five',443]]},
 {id:'journee',title:'Matin, après-midi et soir',icon:'☀️',pages:[
 ['Deux tours dans une journée','Une journée dure 24 heures. La petite aiguille fait deux tours du cadran.','3 heures peuvent désigner 3 h du matin ou 15 h de l’après-midi.',3,0,'hands'],
 ['Le format 24 heures','Après midi, on ajoute 12 aux heures du cadran de 1 à 11.','3 h de l’après-midi = 15 h. Midi = 12 h.',15,0,'24'],
 ['Midi et minuit','À midi, il est 12 h. À minuit, on commence une nouvelle journée : 0 h.','Le cadran ressemble au même 12 ; le contexte permet de distinguer.',12,0,'24'],
 ['Changer de journée','À 23 h 59, il reste une minute avant minuit.','Avance d’une minute : 0 h 00. Une nouvelle journée commence.',23,59,'24',0]]},
 {id:'durees',title:'Mesurer les durées',icon:'⌛',pages:[
 ['Un moment et une durée','Il est 8 h : c’est un moment. Un trajet de 30 min : c’est une durée.','Si je pars à 8 h et voyage 30 min, j’arrive à 8 h 30.',8,0,'five',510],
 ['Additionner des minutes','Une activité commence à 9 h 15 et dure 45 minutes.','15 + 45 = 60 min, soit une heure : elle finit à 10 h.',9,15,'five',600],
 ['Calculer une durée','De 10 h 30 à 11 h, il reste la moitié d’une heure.','Cette durée vaut 30 minutes.',10,30,'five',660],
 ['Comparer deux durées','Une heure vaut 60 minutes. 45 minutes durent moins longtemps qu’une heure.','Une demi-heure + un quart d’heure = 30 + 15 = 45 minutes.',2,45,'five']]}
];
root.MRHEUREV2_DATA={courses};
})(typeof window==='undefined'?globalThis:window);
