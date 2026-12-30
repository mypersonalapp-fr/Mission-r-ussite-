/* Technical publication gate. Editorial suitability must be checked by a human, never inferred from keywords. */
(function(root){'use strict';
const stages=['planned','draft','editorial_review','approved','published','archived'];
const transitions={planned:['draft','archived'],draft:['editorial_review','archived'],editorial_review:['draft','approved','archived'],approved:['editorial_review','published','archived'],published:['archived'],archived:[]};
const present=x=>typeof x==='string'&&x.trim().length>0;
const words=text=>String(text??'').trim().match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length||0;
const wc=b=>(b.chapters||[]).flatMap(c=>c.paragraphs||[]).reduce((n,t)=>n+words(t),0);
function validate(book,collections,levels){
 const issues=[],need=(v,x)=>{if(!v)issues.push(x)};
 need(/^MR-LIV-\d{3,}$/.test(book?.id||''),'Identifiant stable');
 need(collections.some(c=>c.id===book.collectionId),'Collection existante');need(present(book.title),'Titre');
 need(stages.includes(book.status),'Statut');need(book.language==='fr','Langue du livre');
 if(['planned','archived'].includes(book.status))return issues;
 need(book.original===true,'Création originale');need(present(book.synopsis),'Synopsis');const band=levels.find(l=>l.level===book.level);need(!!band,'Niveau de difficulté');
 if(!['approved','published'].includes(book.status))return issues;
 need(Number.isInteger(book.version)&&book.version>0,'Version éditoriale');
 need(Number.isInteger(book.minAge)&&book.minAge>0,'Âge indicatif');
 need(['fiction','documentary','historical','fable','novel','mini','illustrated','wisdom','short-story','first-novel','long-novel','series','biography','travel-diary','comic','theatre','poetry'].includes(book.kind),'Type d’ouvrage');
 need(book.cover&&present(book.cover.src)&&present(book.cover.alt)&&book.cover.original===true&&present(book.cover.rights),'Couverture originale et droits');
 need(Array.isArray(book.characters)&&book.characters.every(c=>present(c.id)&&present(c.name)&&present(c.bible)),'Fiches personnages (tableau vide autorisé pour un documentaire sans personnage)');
 need(present(book.synopsis)&&present(book.structure)&&present(book.vocabularyNotes),'Intrigue/structure et vocabulaire');
 need(Array.isArray(book.chapters)&&book.chapters.length>0&&book.chapters.every(c=>present(c.id)&&present(c.title)&&Array.isArray(c.paragraphs)&&c.paragraphs.length>0&&c.paragraphs.every(present)),'Chapitres entièrement rédigés');
 const chapterIds=(book.chapters||[]).map(c=>c.id);need(new Set(chapterIds).size===chapterIds.length,'Identifiants de chapitres uniques');
 need(!['novel','first-novel','long-novel'].includes(book.kind)||(book.chapters||[]).length>=2,'Roman : chapitres véritables (relecture éditoriale indispensable)');
 need(!book.plannedChapters||book.chapters?.length===book.plannedChapters,'Nombre de chapitres prévu');
 const count=wc(book),lengthMatches=band&&count>=band.minWords&&(band.maxWords===null||count<=band.maxWords);
 need(lengthMatches||!!(band&&book.classification&&typeof book.classification.exceptionReason==='string'&&book.classification.exceptionReason.trim().length>20&&book.classification.reviewed===true),'Longueur cohérente avec niveau ou exception éditoriale motivée');
 need(Array.isArray(book.illustrations)&&book.illustrations.length>0&&book.illustrations.every(i=>present(i.src)&&present(i.alt)&&present(i.rights)&&i.consistent===true),'Illustrations, droits et cohérence visuelle');
 const review=book.review||{};
 for(const flag of ['language','age','charter','originality','narrative','visual','accessibility','noCopy'])need(review[flag]===true,'Relecture : '+flag);
 need(present(review.reviewer)&&/^\d{4}-\d{2}-\d{2}$/.test(review.date||''),'Relecture datée et attribuée');
 if(['documentary','historical','biography'].includes(book.kind)){need(review.facts===true,'Vérification factuelle');need(Array.isArray(book.sources)&&book.sources.length>0&&book.sources.every(x=>present(x.title)&&present(x.reference)),'Sources documentaires');}
 return issues;
}
function canTransition(book,next,collections,levels){if(!(transitions[book.status]||[]).includes(next))return false;return validate({...book,status:next},collections,levels).length===0}
function published(books,collections,levels){return books.filter(b=>b.status==='published'&&!validate(b,collections,levels).length)}
function duplicateManuscripts(books){let seen=new Map,dupes=[];for(const b of books){const text=(b.chapters||[]).flatMap(c=>c.paragraphs||[]).join(' ').normalize('NFC').replace(/\s+/g,' ').trim().toLowerCase();if(!text)continue;if(seen.has(text))dupes.push([seen.get(text),b.id]);else seen.set(text,b.id)}return dupes}
const api={stages,validate,canTransition,published,words,wc,duplicateManuscripts};root.MRBOOK060_ED=api;if(typeof module!=='undefined')module.exports=api
})(typeof window==='undefined'?globalThis:window);
