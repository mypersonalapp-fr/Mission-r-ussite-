const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=globalThis;
require('../aventures/manuscrits/AV-001/manuscrit.js');
require('../lot-060c-bis/manuscrits.js');require('../catalogue/catalogue-060a.js');
const E=require('../editorial/validate-book.js'),D=global.MRBOOK060_DATA,books=global.MRBOOK060_MANUSCRIPTS;
assert.equal(books.length,20);assert.equal(new Set(books.map(b=>b.id)).size,20);assert.equal(E.duplicateManuscripts(books).length,0);
const sources=[JSON.parse(fs.readFileSync(path.join(__dirname,'../aventures/manuscrits/AV-001/manuscrit.json'))),...['aventures','mysteres','animaux','contes'].flatMap(g=>JSON.parse(fs.readFileSync(path.join(__dirname,'../lot-060c-bis',g,'books.json'))))];
assert.deepEqual(books,sources);
let ch=0,art=0,qcount=0;
for(const b of books){assert.deepEqual(E.validate(b,D.collections,D.levelBands),[],b.id);ch+=b.chapters.length;art+=b.illustrations.length;qcount+=b.questions.length;for(const q of b.questions){assert(b.chapters.some(c=>c.id===q.chapterId));assert(q.options[q.answer]);}}
assert.equal(ch,84);assert.equal(art,257);assert(qcount>=80);
const get=n=>books.find(b=>b.id==='MR-LIV-'+String(n).padStart(3,'0'));
for(const [id,words,qs,rs] of [[2,315,5,4],[9,306,5,4],[12,260,5,3],[14,293,6,2],[36,315,5,4]]){const b=get(id);assert.equal(b.level,3);assert.equal(E.wc(b),words);assert.equal(b.questions.length,qs);assert.equal(b.reflection.length,rs);assert.equal(b.chapters.length,3);}
assert.equal([3,12,5].map(n=>String.fromCharCode(64+n)).join(''),'CLE');
assert.equal(get(9).questions.at(-1).options[get(9).questions.at(-1).answer],'CLE (clé)');
console.log('PASS 20 manuscrits, 84 chapitres, 257 illustrations, au moins 80 QCM, cinq niveaux 3.');
