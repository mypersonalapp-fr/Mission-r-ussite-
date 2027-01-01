const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
global.window=globalThis;
require('../aventures/manuscrits/AV-001/manuscrit.js');require('../lot-060c-bis/manuscrits.js');require('../catalogue/catalogue-060a.js');
const E=require('../editorial/validate-book.js'),D=global.MRBOOK060_DATA,books=global.MRBOOK060_MANUSCRIPTS;
const sources=[JSON.parse(fs.readFileSync(path.join(root,'bibliotheque/aventures/manuscrits/AV-001/manuscrit.json'))),...['aventures','mysteres','animaux','contes'].flatMap(g=>JSON.parse(fs.readFileSync(path.join(root,'bibliotheque/lot-060c-bis',g,'books.json'))))];
assert.deepEqual(books,sources);assert.equal(books.length,20);assert.equal(new Set(books.map(b=>b.id)).size,20);assert.equal(new Set(books.map(b=>b.title)).size,20);assert.equal(E.duplicateManuscripts(books).length,0);
let ch=0,art=0,q=0,words=0,r=0;const levels={};
for(const b of books){assert.deepEqual(E.validate(b,D.collections,D.levelBands),[],b.id);const band=D.levelBands.find(x=>x.level===b.level);assert(E.wc(b)>=band.minWords&&E.wc(b)<=band.maxWords,b.id);levels[b.level]=(levels[b.level]||0)+1;words+=E.wc(b);ch+=b.chapters.length;art+=b.illustrations.length;q+=b.questions.length;r+=b.reflection.length;assert.equal(new Set(b.questions.map(x=>x.question)).size,b.questions.length);for(const pic of [b.cover,...b.illustrations]){assert(fs.existsSync(path.join(root,pic.src)),pic.src);if(pic.chapterId)assert(b.chapters.find(c=>c.id===pic.chapterId)?.paragraphs.length>pic.paragraphIndex);}
for(const question of b.questions){assert(b.chapters.some(c=>c.id===question.chapterId));assert(Number.isInteger(question.answer)&&question.options[question.answer]);}}
assert.deepEqual(levels,{2:3,3:5,4:6,5:5,7:1});assert.equal(ch,84);assert.equal(art,257);assert.equal(q,115);assert.equal(words,15590);assert.equal(r,67);
console.log('PASS 20 manuscrits, 84 chapitres, 257 illustrations, 115 QCM, 67 réflexions ; niveaux 2 à 7 conformes.');
