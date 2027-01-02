'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto'),path=require('path');global.window=global;require('../france/data.js');require('../france/map-data.js');require('../france/module.js');
const {regions,groups,intro}=MRGEO059D_DATA,M=MRGEO059D_MAP;assert.equal(regions.length,18);assert.equal(regions.filter(v=>v.overseas).length,5);assert.equal(Object.keys(M.metro).length,13);assert.equal(Object.keys(M.overseas).length,5);
const ids=groups.flatMap(g=>g.ids);assert.equal(ids.length,20);assert.equal(new Set(ids).size,20);
function source(f,sha){let b=fs.readFileSync(path.join(__dirname,'../france/source',f));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),sha);return b.toString()}
const csv=source('cog-regions-2026.csv','d903566d9c0d263389d279baea6761917b7460749a07bec8ba37dd8f2ff7d98a');source('regions-2026.geojson','2a48c8a4a38532053f07045e6d5a8ba0b1b6ff20d9d883f155ba9ea2abdbe685');
for(const v of regions){assert.ok(ids.includes(v.id));assert.ok(csv.includes('"'+v.id+'","'+v.commune+'"'));assert.ok(v.overseas?M.overseas[v.id]:M.metro[v.id]);assert.ok(v.name&&v.capital&&v.place&&v.detail);}
let n=0,maps=0;const unique=new Set();
for(const g of groups){assert.equal(g.ids.length,5);for(const t of ['S','A']){const list=MRGEO059D.questions(g,t);assert.equal(list.length,10);for(const q of list){assert.ok(q.e&&q.p);assert.equal(new Set(q.o).size,3);assert.ok(q.o.includes(q.a));const k=t+q.id+q.index;assert.ok(!unique.has(k));unique.add(k);if(q.type==='map')maps++;n++}for(let seed=1;seed<=25;seed++){const counts=[0,0,0];list.forEach((q,i)=>{const opts=MRGEO059D.optionsFor(q,seed,i);assert.deepEqual(new Set(opts),new Set(q.o));counts[opts.indexOf(q.a)]++});assert.deepEqual(counts.sort(),[3,3,4]);}}}
assert.equal(n,80);assert.equal(maps,18);console.log(JSON.stringify({regions:18,metro:13,overseas:5,repers:20,questions:n,mapQuestions:maps,seeds:25}));
