const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
global.window=globalThis;
require('../aventures/manuscrits/AV-001/manuscrit.js');
require('../lot-060c-bis/manuscrits.js');
require('../catalogue/catalogue-060a.js');
const E=require('../editorial/validate-book.js'),D=global.MRBOOK060_DATA;
console.log('catalogue loaded',Object.keys(global).filter(k=>k.startsWith('MRBOOK')));
const books=global.MRBOOK060_MANUSCRIPTS;
assert.equal(books.length,20);
assert.equal(new Set(books.map(b=>b.id)).size,20);
assert.deepEqual(books.map(b=>b.id).sort(),[...Array.from({length:15},(_,i)=>'MR-LIV-'+String(i+1).padStart(3,'0')),...Array.from({length:5},(_,i)=>'MR-LIV-'+String(i+36).padStart(3,'0'))]);
assert.equal(E.duplicateManuscripts(books).length,0);
const hashes=new Set(), map=new Map();
let words=0,chapters=0,illustrations=0,questions=0;
for(const b of books){
 assert.equal(b.status,'editorial_review');
 map.set(b.collectionId,(map.get(b.collectionId)||0)+1);
 const tmp={...b,status:'published',review:{...b.review,accessibility:true,reviewer:'Fixture locale de validation structurelle ; pas de validation humaine'}};
 const defects=E.validate(tmp,D.collections,D.levelBands);assert.deepEqual(defects,[],b.id+': '+defects.join(', '));
 words+=E.wc(b);chapters+=b.chapters.length;
 assert.equal(b.audioStatus,'browser-tts');
 for(const image of [b.cover,...b.illustrations]){
   const file=path.join(root,image.src);assert(fs.existsSync(file),file);
   const data=fs.readFileSync(file);assert(data.length>1000);
   const hash=require('node:crypto').createHash('sha256').update(data).digest('hex');assert(!hashes.has(hash),'Image dupliquée : '+file);hashes.add(hash);
 }
 illustrations+=b.illustrations.length;
 for(const q of b.questions||[]){assert(b.chapters.some(c=>c.id===q.chapterId));assert(q.options.length>=2);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,JSON.stringify(q));questions++}
 console.log(b.id,b.collectionId,E.wc(b),b.chapters.length,b.illustrations.length);
}
assert.equal(map.size,4);assert([...map.values()].every(n=>n===5));
assert.equal(E.published(D.books,D.collections,D.levelBands).length,0);
console.log(JSON.stringify({books:20,words,chapters,covers:20,illustrations,questions,duplicateManuscripts:0,productionPublished:0,collections:Object.fromEntries(map)}));
