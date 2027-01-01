const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=globalThis;
require('../aventures/manuscrits/AV-001/manuscrit.js');require('../lot-060c-bis/manuscrits.js');require('../catalogue/catalogue-060a.js');
const E=require('../editorial/validate-book.js'),R=require('../lecteur/reader-contract.js'),D=global.MRBOOK060_DATA,books=global.MRBOOK060_MANUSCRIPTS;
let save={sentinel:42,'mr-library-060-v1':{schemaVersion:1,settings:{fontPx:20,night:false},books:{'MR-LIV-001':{completedChapters:['ch01'],bookmark:{chapterId:'ch02',paragraph:1,offset:0,version:1},lastMode:'seul'}},favorites:['MR-LIV-001'],journal:[]}},writable=true;
const store=R.createStore(()=>save,()=>writable),cal=require('../referentiel/060C-09-calibration.json'),art=require('../referentiel/060C-10-audit-illustrations.json');
let total=0,words=0,images=0,chapters=0,correct=0,reflect=0,counts={};
for(const b of books){assert.deepEqual(E.validate(b,D.collections,D.levelBands),[],b.id);const c=cal.books.find(x=>x.id===b.id);assert.equal(c.words,E.wc(b));assert.equal(c.level,b.level);words+=E.wc(b);images+=b.illustrations.length;chapters+=b.chapters.length;correct+=b.questions.length;reflect+=b.reflection.length;for(const ch of b.chapters){let n=b.illustrations.filter(x=>x.chapterId===ch.id).length;counts[n]=(counts[n]||0)+1;assert(n===3||n===4);}
for(const a of [b.cover,...b.illustrations]){assert(fs.existsSync(path.resolve(__dirname,'../..',a.src)),a.src)}
for(const w of store.glossary(b)){assert(w.definition&&w.term);assert(store.saveWord(b,w.id));total++}}
assert.equal(books.length,20);assert.equal(words,15597);assert.equal(images,257);assert.equal(chapters,84);assert.deepEqual(counts,{3:79,4:5});assert.equal(correct,115);assert.equal(reflect,67);assert.equal(total,95);assert.equal(Object.keys(store.read().wordEntries).length,85);
for(const x of art.corrections)assert(books.find(b=>b.id===x.id).illustrations.some(a=>a.src===x.new));
let before=JSON.stringify(save);writable=false;assert.equal(store.saveReflection(books[0],0,'test'),false);assert.equal(JSON.stringify(save),before);writable=true;
assert(store.saveReflection(books[0],0,'Réponse personnelle fictive.'));assert(store.saveBookmark(books[0],'ch02',1,false,'oral',0));assert.equal(store.read().books[books[0].id].lastMode,'oral');assert(store.saveBookmark(books[0],'ch02',1,true,'ensemble',0));assert(store.read().books[books[0].id].chapterModes.ch02.includes('ensemble'));assert(store.read().books[books[0].id].completedChapters.includes('ch01'));assert.equal(save.sentinel,42);assert(store.read().favorites.includes('MR-LIV-001'));
console.log('PASS 20 livres, calibrage, 277 références, 95 définitions / 85 termes, fonctions de sauvegarde et retour en cas d’échec.');
