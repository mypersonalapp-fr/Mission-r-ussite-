/* Storage contract: separate library state for every profile; not a CE1 grade or assessment. */
(function(root){'use strict';
const key='mr-library-060-v1';
function createStore(getSave,persist){
 function read(){const x=getSave()?.[key];return x?.schemaVersion===1?x:{schemaVersion:1,settings:{fontPx:20,night:false},books:{},favorites:[],journal:[]}}
 function update(fn){const s=getSave();if(!s||typeof s!=='object')return false;const before=s[key],draft=JSON.parse(JSON.stringify(read()));if(!fn(draft))return false;s[key]=draft;try{if(persist()!==true)throw Error('Écriture non confirmée');return true}catch(e){if(before===undefined)delete s[key];else s[key]=before;return false}}
 function saveBookmark(book,chapterId,paragraph,done=false){const chapter=book?.chapters?.find(c=>c.id===chapterId);if(book?.status!=='published'||!chapter||!Number.isInteger(paragraph)||paragraph<0||paragraph>=chapter.paragraphs.length)return false;
 return update(x=>{const b=x.books[book.id]||{completedChapters:[]};b.bookmark={chapterId,paragraph,version:book.version};if(done&&!b.completedChapters.includes(chapterId))b.completedChapters.push(chapterId);x.books[book.id]=b;return true})}
 function toggleFavorite(book){if(book?.status!=='published')return false;return update(x=>{x.favorites=x.favorites.includes(book.id)?x.favorites.filter(id=>id!==book.id):[...x.favorites,book.id];return true})}
 function setSettings(p){return update(x=>{if(Number.isInteger(p.fontPx)&&p.fontPx>=16&&p.fontPx<=32)x.settings.fontPx=p.fontPx;if(typeof p.night==='boolean')x.settings.night=p.night;return true})}
 return {read,saveBookmark,toggleFavorite,setSettings};
}
const api={key,createStore};root.MRBOOK060_READER=api;if(typeof module!=='undefined')module.exports=api
})(typeof window==='undefined'?globalThis:window);
