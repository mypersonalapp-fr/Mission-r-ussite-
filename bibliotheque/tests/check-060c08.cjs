const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
global.window=globalThis;
require('../aventures/manuscrits/AV-001/manuscrit.js');
require('../lot-060c-bis/manuscrits.js');require('../catalogue/catalogue-060a.js');
const E=require('../editorial/validate-book.js'),D=global.MRBOOK060_DATA,books=global.MRBOOK060_MANUSCRIPTS;
assert.equal(books.length,20);assert.equal(new Set(books.map(b=>b.id)).size,20);assert.equal(E.duplicateManuscripts(books).length,0);
const sources=[JSON.parse(fs.readFileSync(path.join(root,'bibliotheque/aventures/manuscrits/AV-001/manuscrit.json'))),...['aventures','mysteres','animaux','contes'].flatMap(g=>JSON.parse(fs.readFileSync(path.join(root,'bibliotheque/lot-060c-bis',g,'books.json'))))];
assert.deepEqual(books,sources);
let words=0,chapters=0,illustrations=0,questions=0;
for(const b of books){
 assert.equal(b.status,'published');assert.deepEqual(E.validate(b,D.collections,D.levelBands),[],b.id);assert.equal(b.audioStatus,'browser-tts');
 words+=E.wc(b);chapters+=b.chapters.length;illustrations+=b.illustrations.length;
 for(const i of [b.cover,...b.illustrations]){assert(fs.existsSync(path.join(root,i.src)),i.src);if(i.chapterId){const c=b.chapters.find(c=>c.id===i.chapterId);assert(c&&i.paragraphIndex<c.paragraphs.length);}}
 for(const q of b.questions){assert(b.chapters.some(c=>c.id===q.chapterId));assert(q.options.length>=2&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);questions++}
 console.log(b.id,b.level,E.wc(b),b.chapters.length,b.illustrations.length,b.questions.length);
}
assert.equal(chapters,84);assert.equal(illustrations,257);
const get=n=>books.find(b=>b.id==='MR-LIV-'+String(n).padStart(3,'0'));
assert(get(10).questions.length===5&&get(10).reflection.length===5);
assert(get(11).chapters[0].paragraphs[1].includes('les hautes herbes bougent'));
assert(get(37).chapters[0].paragraphs[0].includes('plateau des pommes'));
assert(get(1).chapters[6].paragraphs[1].includes('initiales possibles'));
assert(get(7).chapters[3].paragraphs[3].includes('pouvait provenir'));
assert(get(8).chapters[3].paragraphs[2].includes('deux appareils'));
assert(get(15).chapters[0].paragraphs[7].includes('jeune femelle gnou'));
console.log(JSON.stringify({books:20,words,chapters,covers:20,illustrations,questions,duplicateManuscripts:0}));
