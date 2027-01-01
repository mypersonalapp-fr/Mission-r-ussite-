/* Storage contract: separate library state for every profile; not a CE1 grade or assessment. */
(function(root){'use strict';
const key='mr-library-060-v1';
function createStore(getSave,persist,{preview=false}={}){
 const storageKey=preview?'mr-library-editorial-preview-v1':key,canRead=book=>book?.status==='published'||preview&&book?.status==='editorial_review';
 function read(){const x=getSave()?.[storageKey];return x?.schemaVersion===1?x:{schemaVersion:1,settings:{fontPx:20,night:false},books:{},favorites:[],journal:[]}}
 function update(fn){const s=getSave();if(!s||typeof s!=='object')return false;const before=s[storageKey],draft=JSON.parse(JSON.stringify(read()));if(!fn(draft))return false;s[storageKey]=draft;try{if(persist()!==true)throw Error('Écriture non confirmée');return true}catch(e){if(before===undefined)delete s[storageKey];else s[storageKey]=before;return false}}
 function saveBookmark(book,chapterId,paragraph,done=false,mode='seul',offset=0){const chapter=book?.chapters?.find(c=>c.id===chapterId);if(!canRead(book)||!chapter||!Number.isInteger(paragraph)||paragraph<0||paragraph>=chapter.paragraphs.length||!Number.isInteger(offset)||offset<0||offset>=((chapter.paragraphs[paragraph].match(/\S+/g)||[]).length||1))return false;
 return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.bookmark={chapterId,paragraph,offset,version:book.version};b.lastMode=['seul','audio','oral','ensemble'].includes(mode)?mode:'seul';if(done){if(!b.completedChapters.includes(chapterId))b.completedChapters.push(chapterId);b.chapterModes??={};const modes=b.chapterModes[chapterId]??[];if(!modes.includes(b.lastMode))modes.push(b.lastMode);b.chapterModes[chapterId]=modes;}x.books[book.id]=b;x.lastRead=book.id;return true})}
 function toggleFavorite(book){if(!canRead(book))return false;return update(x=>{x.favorites=x.favorites.includes(book.id)?x.favorites.filter(id=>id!==book.id):[...x.favorites,book.id];return true})}
 function markAudioPage(book,chapterId,paragraph,offset=0){if(!canRead(book)||!book.chapters?.some(c=>c.id===chapterId&&Number.isInteger(paragraph)&&paragraph>=0&&paragraph<c.paragraphs.length))return false;return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.audioPages??=[];const id=chapterId+':'+paragraph+(offset?':'+offset:'');if(!b.audioPages.includes(id))b.audioPages.push(id);x.books[book.id]=b;return true})}
 function setSettings(p){return update(x=>{if(Number.isInteger(p.fontPx)&&p.fontPx>=16&&p.fontPx<=32)x.settings.fontPx=p.fontPx;if(typeof p.night==='boolean')x.settings.night=p.night;return true})}
 function wordKey(term){return String(term).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ')}
 function glossary(book){return String(book?.vocabularyNotes||'').split(/\.\s+(?=[^.:]+\s:\s)/u).map(part=>{const i=part.indexOf(' : ');return i>0?{id:wordKey(part.slice(0,i)),term:part.slice(0,i).trim(),definition:part.slice(i+3).trim().replace(/^./u,c=>c.toLocaleUpperCase('fr-FR')).replace(/\.?$/u,'.')}:null}).filter(Boolean)}
 function saveWord(book,id){const word=glossary(book).find(w=>w.id===id);if(!canRead(book)||!word)return false;return update(x=>{x.wordEntries??={};if(!x.wordEntries[id])x.wordEntries[id]={...word,bookId:book.id};return true})}
 function saveReflection(book,index,value){if(!canRead(book)||!Number.isInteger(index)||typeof book.reflection?.[index]!=='string'||typeof value!=='string'||value.length>1000)return false;return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.reflections??={};if(value.trim())b.reflections[index]=value.trim();else delete b.reflections[index];x.books[book.id]=b;return true})}
 return {read,saveBookmark,toggleFavorite,setSettings,markAudioPage,wordKey,glossary,saveWord,saveReflection};
}
const api={key,createStore};root.MRBOOK060_READER=api;if(typeof module!=='undefined')module.exports=api
})(typeof window==='undefined'?globalThis:window);
