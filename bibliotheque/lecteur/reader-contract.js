/* Storage contract: separate library state for every profile; not a CE1 grade or assessment. */
(function(root){'use strict';
const key='mr-library-060-v1';
function createStore(getSave,persist,{preview=false}={}){
 const storageKey=preview?'mr-library-editorial-preview-v1':key,canRead=book=>book?.status==='published'||preview&&book?.status==='editorial_review';
 function read(){const x=getSave()?.[storageKey];return x?.schemaVersion===1?x:{schemaVersion:1,settings:{fontPx:20,night:false},books:{},favorites:[],journal:[]}}
 function update(fn){const s=getSave();if(!s||typeof s!=='object')return false;const before=s[storageKey],draft=JSON.parse(JSON.stringify(read()));if(!fn(draft))return false;s[storageKey]=draft;try{if(persist()!==true)throw Error('Écriture non confirmée');return true}catch(e){if(before===undefined)delete s[storageKey];else s[storageKey]=before;return false}}
 function saveBookmark(book,chapterId,paragraph,done=false,mode='seul',offset=0){const chapter=book?.chapters?.find(c=>c.id===chapterId);if(!canRead(book)||!chapter||!Number.isInteger(paragraph)||paragraph<0||paragraph>=chapter.paragraphs.length||!Number.isInteger(offset)||offset<0||offset>=((chapter.paragraphs[paragraph].match(/\S+/g)||[]).length||1))return false;
 return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.bookmark={chapterId,paragraph,offset,version:book.version};b.lastMode=mode==='audio'?'audio':'seul';if(done&&!b.completedChapters.includes(chapterId))b.completedChapters.push(chapterId);x.books[book.id]=b;x.lastRead=book.id;return true})}
 function toggleFavorite(book){if(!canRead(book))return false;return update(x=>{x.favorites=x.favorites.includes(book.id)?x.favorites.filter(id=>id!==book.id):[...x.favorites,book.id];return true})}
 function markAudioPage(book,chapterId,paragraph,offset=0){if(!canRead(book)||!book.chapters?.some(c=>c.id===chapterId&&Number.isInteger(paragraph)&&paragraph>=0&&paragraph<c.paragraphs.length))return false;return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.audioPages??=[];const id=chapterId+':'+paragraph+(offset?':'+offset:'');if(!b.audioPages.includes(id))b.audioPages.push(id);x.books[book.id]=b;return true})}
 function setSettings(p){return update(x=>{if(Number.isInteger(p.fontPx)&&p.fontPx>=16&&p.fontPx<=32)x.settings.fontPx=p.fontPx;if(typeof p.night==='boolean')x.settings.night=p.night;return true})}
 return {read,saveBookmark,toggleFavorite,setSettings,markAudioPage};
}
const api={key,createStore};root.MRBOOK060_READER=api;if(typeof module!=='undefined')module.exports=api
})(typeof window==='undefined'?globalThis:window);
