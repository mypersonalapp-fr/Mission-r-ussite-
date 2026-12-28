const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={};ctx.globalThis=ctx;ctx.window=ctx;vm.createContext(ctx);
for(const file of ['mr-lecture-055d-data.js','mr-ecriture-055e-data.js','mr-vocab-055f-data.js','mr-oral-055g-data.js','mr-periodes-055h-data.js','mr-periodes-055h-bilans.js','mr-lecteur-055j.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
const normalize=x=>String(x??'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' '),seen=new Map(),collisions=[];
function check(domain,q,key){const sig=JSON.stringify([normalize(q.prompt||q.question||q.ask||q.text),normalize(q.text||q.support||q.audio),q.options||q.opts||q.choices||q.words||q.images||[],q.answer??q.answers??q.target??q.model??q.anchor??'']);if(seen.has(sig))collisions.push([domain,key,seen.get(sig)]);else seen.set(sig,domain+':'+key)}
const counts={};
for(const [k,rows] of [['D',ctx.MR055D_DATA],['E',ctx.MR055E_DATA],['F',ctx.MR055F_DATA],['G',ctx.MR055G_DATA]]){let count=0;for(const c of rows)for(const m of ['s','a']){const q=k==='D'?c[m].concat(c[m==='s'?'rS':'rA']):k==='E'?c[m]:Object.values(c.banks[m]).flat();for(const [i,x] of q.entries()){check(k,x,c.id+'-'+m+'-'+i);count++}}counts[k]=count}
for(let n=1;n<=5;n++)for(const [b,bank] of ctx.MR055H_BILANS[n].entries())for(const [i,q] of bank.entries())check('H',q,n+'-'+b+'-'+i);
const long=ctx.MRREADER055J.data;assert.equal(long.length,3);for(const x of long){assert.equal(x.lines.length,15);assert.equal(x.q.length,4);for(const q of x.q){assert(q[0]&&q[1]&&q[3]);assert.equal(new Set([q[1],...q[2]]).size,3);check('J',{prompt:q[0],text:x.lines.join(' '),options:[q[1],...q[2]],answer:q[1]},x.id)}}
const html=fs.readFileSync('index.html','utf8');assert(html.includes('mr-lecteur-055j.js?v=1'));assert.equal(ctx.MR055D_DATA.length+ctx.MR055E_DATA.length+ctx.MR055F_DATA.length+ctx.MR055G_DATA.length+220,276);
// All cross-module exact signatures are audited; reading one passage with different question is intentionally distinct.
// Domain-specific audits further check exact options/IDs/answer shapes and mode-specific signatures.
console.log(JSON.stringify({counts,longReadingQuestions:12,periodQuestions:100,crossModuleSignatures:seen.size,collisions}));assert.equal(collisions.length,0);
