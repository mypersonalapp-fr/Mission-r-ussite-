/* MR-LECTURE-060A — programme éditorial. Un titre planifié n'est pas un livre publié. */
(function(root){'use strict';
const rows=[
['aventures','Aventures','Les Aventuriers de l’horizon','Explorations, voyages et trésors','🧭','#d7ecdf',80,['Le Trésor de l’île oubliée','Prisonniers de la montagne','La Traversée du désert','Le Pont de la dernière chance','L’Expédition du grand canyon']],
['mysteres','Mystères et enquêtes','Le Club des petits détectives','Indices, secrets et investigations','🔎','#f8e6bf',80,['Le Mystère du cartable disparu','Qui a volé le trophée ?','Le Secret de la maison abandonnée','L’Énigme du message codé','Le Mensonge de trop']],
['animaux','Animaux','Les Gardiens de la savane','Nature et vie animale','🦁','#f9e3cb',60,['Le Petit Lion courageux','L’Éléphant qui protégeait les siens','Le Retour des hirondelles','Le Dauphin perdu','La Grande Migration']],
['dinosaures','Dinosaures','Les Explorateurs du temps','Préhistoire et découvertes','🦕','#dce9cf',40,['Sur les traces du T-Rex','Le Fossile mystérieux','Une journée au temps des dinosaures','Les Géants de la préhistoire','L’Expédition des paléontologues']],
['espace','Espace','Mission Galaxie','Planètes et astronautes','🚀','#dce8f9',50,['Destination Mars','Le Voyage vers Saturne','Une panne dans la station spatiale','Le Mystère de la planète rouge','Le Premier Pas sur la Lune']],
['sciences','Sciences','Le Laboratoire des génies','Expériences et inventions','🔬','#dfedf1',60,['Pourquoi le ciel est-il bleu ?','L’Incroyable Voyage d’une goutte d’eau','Le Secret de l’électricité','À l’intérieur du corps humain','Le Robot qui ne fonctionnait pas']],
['sports','Sports','Les Champions de demain','Effort, compétition et esprit d’équipe','🏀','#fae2cf',60,['Le Panier de la victoire','Le Judoka qui refusait d’abandonner','Le Capitaine trop fier','La Course de la dernière chance','Une équipe, une victoire']],
['contes','Contes de sagesse','Les Contes du vieux sage','Fables et récits sans magie','📜','#f5e7cc',60,['Le Roi et le jeune berger','Le Marchand malhonnête','Les Deux Frères et leur héritage','Le Village qui avait oublié le partage','Le Prince qui devait apprendre à écouter']],
['quotidien','Vie quotidienne','Les Petits Défis de la vie','Famille, école et amitié','🏡','#e6e9fa',70,['Mon premier jour dans une nouvelle école','La Promesse oubliée','Le Nouveau Voisin','Une journée sans écran','Le Cadeau que je ne voulais pas partager']],
['geographie','Géographie','Un passeport pour le monde','Voyages et cultures','🌍','#dbeff0',50,['Une semaine au Japon','À la découverte du Congo','Mon voyage au Canada','Les Secrets de l’Égypte','L’Australie et ses incroyables animaux']],
['histoire','Histoire','Les Grandes Aventures de l’Histoire','Civilisations et personnages','🏛️','#f3e5d6',50,['Un enfant au temps des pharaons','Une journée dans la Rome antique','Sur les traces de l’empire du Mali','Le Petit Apprenti du Moyen Âge','Les Premiers Avions']],
['emotions','Émotions humaines','Les Secrets du cœur','Comprendre ses sentiments','💛','#f9dfdc',70,['Le Jour où ma colère a débordé','Pourquoi suis-je jaloux ?','Le Garçon qui avait peur d’échouer','Quand mon ami me manque','J’ai le droit d’être triste']],
['valeurs','Valeurs et morale','Les Choix qui changent tout','Respect, courage et honnêteté','🤝','#e6ebd6',70,['Le Courage de dire la vérité','La Force du pardon','Le Prix de la tricherie','Celui qui défendait les plus faibles','La Richesse du partage']],
['humour','Humour','Quelle drôle de journée !','Des situations drôles du quotidien','😄','#ffefd0',40,['La Journée des catastrophes','Mon papa a raté le gâteau','Le Pantalon à l’envers','Un poulet dans la cuisine','La Photo de classe impossible']],
['inventeurs','Inventeurs et inventions','Ils ont changé le monde','Créativité et persévérance','💡','#e3e5fa',40,['Les Rêves de Léonard de Vinci','L’Aventure des frères Wright','Louis Pasteur et les microbes','Marie Curie et ses découvertes','George Washington Carver et les plantes']],
['metiers','Métiers','Quand je serai grand','Découvrir le monde professionnel','🛠️','#d9e8f5',40,['Une journée avec les pompiers','Le Petit Architecte','Dans les coulisses d’un hôpital','Le Mystère du chantier','Mon premier vol avec un pilote']],
['environnement','Nature et environnement','Les Protecteurs de la Terre','Comprendre et protéger la planète','🌿','#d9ecd8',40,['La Rivière qui étouffait','Sauvons la forêt','Le Village sans eau','La Plage retrouvée','Le Jardin des petits protecteurs']],
['romans','Romans jeunesse','Les Grandes Histoires de Mission Réussite','Histoires en plusieurs chapitres','📚','#e8dff8',40,['Les Sept Indices','Le Secret des trois frères','L’Équipe des invincibles','Le Voyage extraordinaire de Samuel','Les Aventuriers de la vallée perdue']]
];
const collections=rows.map(([id,name,series,description,icon,tint,target])=>Object.freeze({id,name,series,description,icon,tint,target}));
const planned=rows.flatMap(([id,name,series,description,icon,tint,target,titles],ci)=>titles.map((title,i)=>({id:'MR-LIV-'+String(ci*5+i+1).padStart(3,'0'),collectionId:id,title,status:'planned',language:'fr',original:true})));
const sample=planned.find(b=>b.title==='Le Panier de la victoire');
Object.assign(sample,{minAge:7,plannedChapters:8,tags:['Amitié','Jalousie','Persévérance','Sport'],synopsis:'Nathan rêve de devenir le meilleur joueur de son équipe de basket. Lorsqu’Adam rejoint le club, la jalousie conduit Nathan à prendre une mauvaise décision. Il découvre que devenir un véritable champion ne signifie pas seulement marquer des paniers.',chapterPlan:['Le rêve de Nathan','Le nouveau joueur','Une jalousie grandissante','La mauvaise décision','Le match perdu','Le courage d’avouer','Une équipe retrouvée','La véritable victoire']});
const levelBands=[
[1,'Apprenti lecteur',20,80],[2,'Lecteur débutant',80,200],[3,'Petit lecteur',200,400],[4,'Lecteur en progression',400,800],[5,'Lecteur autonome',800,1500],[6,'Lecteur confirmé',1500,3000],[7,'Jeune romancier',3000,6000],[8,'Grand lecteur',6000,12000],[9,'Lecteur expérimenté',12000,25000],[10,'Lecteur expert',25000,null]
].map(([level,label,minWords,maxWords])=>Object.freeze({level,label,minWords,maxWords}));
const emotions=['Joie','Tristesse','Colère','Peur','Surprise','Jalousie','Déception','Honte','Inquiétude','Frustration','Soulagement','Fierté','Affection','Solitude','Culpabilité','Admiration','Espoir','Sérénité'];
const values=['Honnêteté','Respect','Courage','Patience','Fidélité','Loyauté','Pardon','Générosité','Humilité','Discipline','Persévérance','Responsabilité','Justice','Bienveillance','Gratitude','Sagesse','Maîtrise de soi','Empathie','Solidarité','Prudence','Travail','Confiance','Engagement','Discernement'];
const stages=['Charte éditoriale et architecture','Niveaux de lecture et progression','Aventures','Mystères et enquêtes','Animaux et dinosaures','Espace et astronomie','Sciences et inventions','Sports','Contes de sagesse et fables','Vie quotidienne et famille','Géographie et cultures','Histoire et civilisations','Émotions humaines','Valeurs et morale','Humour','Métiers et environnement','Romans jeunesse et séries','Lecteur numérique et audio','Compréhension et vocabulaire','Fluence et lecture à voix haute','Carnet de lecteur','Défis et programme quotidien','Suivi parental','Contrôle éditorial et recette générale'].map((title,i)=>({id:'MR-LECTURE-060'+String.fromCharCode(65+i),title}));
// Manuscripts are separate versioned files; matching a planned ID does not imply publication.
function assemble(manuscripts=[]){
 const by=new Map(planned.map(b=>[b.id,{...b}]));
 const seen=new Set;
 for(const x of manuscripts){
  if(!x||!/^MR-LIV-\d{3,}$/.test(x.id||'')||seen.has(x.id)||!collections.some(c=>c.id===x.collectionId)||!String(x.title||'').trim())throw Error('Manuscrit invalide ou dupliqué');
  seen.add(x.id);const prior=by.get(x.id);
  if(prior&&(x.collectionId!==prior.collectionId||x.title!==prior.title))throw Error('Identité du titre planifié modifiée');
  by.set(x.id,{...prior,...x});
 }
 return [...by.values()].map(b=>Object.freeze(b));
}
const books=assemble(root.MRBOOK060_MANUSCRIPTS||[]);
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ').replace(/\s+/g,' ').trim();
const byCollection=id=>books.filter(b=>b.collectionId===id);
const search=(term='',collectionId=null,status=null)=>{const q=norm(term);return books.filter(b=>(!collectionId||b.collectionId===collectionId)&&(!status||b.status===status)&&(!q||norm([b.title,collections.find(c=>c.id===b.collectionId)?.name,collections.find(c=>c.id===b.collectionId)?.series,b.synopsis,...(b.tags||[])].join(' ')).includes(q)))};
const data=Object.freeze({schemaVersion:1,collections:Object.freeze(collections),books:Object.freeze(books.map(b=>Object.freeze(b))),levelBands:Object.freeze(levelBands),emotions:Object.freeze(emotions),values:Object.freeze(values),stages:Object.freeze(stages),assemble,norm,byCollection,search});
root.MRBOOK060_DATA=data;if(typeof module!=='undefined')module.exports=data;
})(typeof window==='undefined'?globalThis:window);
