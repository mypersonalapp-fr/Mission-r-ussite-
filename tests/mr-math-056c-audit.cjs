const assert=require('node:assert/strict');require('../mr-math-056c.js');
const {cases}=MRMATH056C;
assert.equal(cases.length,106);
assert.equal(new Set(cases.map(x=>x.id+':'+x.i)).size,106);
const numbers=x=>Number(String(x).match(/\d+/)?.[0]);
const coord=(x,y)=>'ABCDE'[x]+(y+1);
function independentMaze(rows,mode,moves){
 let s,e;for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){if(rows[y][x]==='S')s=[x,y];if(rows[y][x]==='E')e=[x,y]}
 assert(s&&e);let dist=Array.from({length:rows.length},()=>Array(rows[0].length).fill(Infinity));dist[s[1]][s[0]]=0;
 for(let k=0;k<rows.length*rows[0].length;k++)for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++)if(rows[y][x]!=='#')for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(rows[y+b]?.[x+a]&&rows[y+b][x+a]!=='#')dist[y][x]=Math.min(dist[y][x],dist[y+b][x+a]+1);
 assert(Number.isFinite(dist[e[1]][e[0]]));
 if(mode==='start')return coord(...s);if(mode==='end')return coord(...e);if(mode==='dist')return dist[e[1]][e[0]];
 let [x,y]=s;for(let c of moves){if(c==='→')x++;if(c==='←')x--;if(c==='↓')y++;if(c==='↑')y--;if(!rows[y]?.[x])return 'Il sort de la grille.';if(rows[y][x]==='#')return 'Il rencontre un mur.'}return coord(x,y);
}
function area(rows){return rows.reduce((n,r)=>n+[...r].filter(c=>c==='X').length,0)}
function perimeter(rows){let cells=0,contacts=0;for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++)if(rows[y][x]==='X'){cells++;if(rows[y][x+1]==='X')contacts++;if(rows[y+1]?.[x]==='X')contacts++}return 4*cells-2*contacts}
function strTime(m){return Math.floor(m/60)%24+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'')}
function dur(m){return m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):m+' min'}
let kinds={};
for(let c of cases){let {step:s,kind}=c;kinds[kind]=(kinds[kind]||0)+1;
 assert(s.q&&s.q[0]===s.q[0].toUpperCase()&&/[?.]$/.test(s.q)||s.q==='Cet angle est…',c.id+':'+c.i);
 let given=s.t==='choice'?s.opts[s.ans]:s.t==='fr'?s.fo[s.fa]:s.ans,expected=c.answer,actual=given;
 if(s.t==='choice'){assert.equal(new Set(s.opts).size,s.opts.length);assert(s.ans>=0&&s.ans<s.opts.length)}
 switch(kind){
 case 'maze':expected=independentMaze(c.rows,c.mode,c.moves);if(typeof expected==='number')actual=Number(given);assert.equal((s.pic.match(/<rect /g)||[]).length,c.rows.length*c.rows[0].length);break;
 case 'tiles':{let v=c.rows.join('');expected=c.mode==='missing'?v.length-v.replace(/\./g,'').length:c.mode==='color'?[...v].filter(x=>x===c.color).length:v.replace(/\./g,'').length;actual=Number(given);assert.equal((s.pic.match(/<rect /g)||[]).length,v.replace(/\./g,'').length);break}
 case 'pattern':expected={B:'bleu',J:'jaune',V:'vert'}[c.pattern[c.row.indexOf('?')%c.pattern.length]];assert([...c.row].every((v,i)=>v==='?'||v===c.pattern[i%c.pattern.length]));break;
 case 'arith':expected=c.op==='*'?c.a*c.b:c.op==='/'?c.a/c.b:c.a-c.b;actual=numbers(given);break;
 case 'table':{let v=c.values,[a,b]=c.args;expected=c.mode==='at'?v[a]:c.mode==='min'?c.labels[v.indexOf(Math.min(...v))]:c.mode==='max'?c.labels[v.indexOf(Math.max(...v))]:c.mode==='sum'?v[a]+v[b]:c.mode==='diff'?Math.abs(v[a]-v[b]):c.mode==='mul'?v[a]*b:a-v[b];if(typeof expected==='number')actual=numbers(given);for(let x of v)assert(s.pic.includes('>'+x+'</td>')||s.pic.includes('>'+x+' €</td>'));break}
 case 'double':expected=c.rows[c.r][c.c];actual=Number(given);assert(s.pic.includes('>'+expected+'</td>'));break;
 case 'dayPart':expected=c.hour<12?'Le matin':c.hour>=18?'Le soir':'L’après-midi';break;
 case 'hour12':expected=c.hour-12;actual=numbers(given);break;
 case 'dayMatch':assert.deepEqual(s.pairs,c.pairs);assert(s.pairs.every(p=>p.l&&p.r));assert.equal(new Set(s.pairs.map(p=>p.r)).size,s.pairs.length);continue;
 case 'digital':expected=strTime(c.hour*60+c.minute);assert(s.pic.includes(String(c.hour).padStart(2,'0')+':'+String(c.minute).padStart(2,'0')));break;
 case 'minute':expected=c.minute;actual=numbers(given);assert(s.pic.includes(String(c.hour).padStart(2,'0')+':'+String(c.minute).padStart(2,'0')));break;
 case 'unit':expected='La seconde';break;
 case 'timeEnd':expected=strTime(c.start+c.duration);break;
 case 'duration':expected=dur(c.end-c.start);break;
 case 'sequencePattern':expected=c.pattern[c.shown%c.pattern.length];break;
 case 'seq':expected=c.start+c.increment*c.missing;assert(s.vis.includes('>?<'));break;
 case 'line':expected=c.isSeg?'Un segment':'Une droite';assert.equal((s.pic.match(/<circle /g)||[]).length,c.isSeg?2:0);assert.equal((s.pic.match(/<polygon /g)||[]).length,c.isSeg?0:2);break;
 case 'alignment':{let [a,b,d]=c.points,det=a[0]*(b[1]-d[1])+b[0]*(d[1]-a[1])+d[0]*(a[1]-b[1]);expected=det===0?'Oui, ils sont alignés.':'Non, ils ne sont pas alignés.';assert.equal((s.pic.match(/<circle /g)||[]).length,3);break}
 case 'ruler':expected=c.b-c.a;assert(s.vis.includes('cx="'+(14+18*c.a)+'"')&&s.vis.includes('cx="'+(14+18*c.b)+'"'));break;
 case 'perimeter':expected=perimeter(c.rows);assert.equal((s.vis.match(/<rect /g)||[]).length,area(c.rows));break;
 case 'area':expected=area(c.rows);assert.equal((s.vis.match(/<rect /g)||[]).length,expected);break;
 case 'solid':expected=({cube:6,pave:8,pyramid:8}[c.solid])-c.removed;assert(s.vis.includes('<polygon'));break;
 case 'productChoice':{let [a,b]=given.split(' × ').map(Number);assert.equal(a*b,c.total);expected='7 × 8';break}
 case 'fractionCount':expected=c.n;actual=Number(given);assert(s.k==='count'&&s.food==='cells'&&s.n===c.n);break;
 case 'fractionTap':expected='trois dixièmes';assert(s.k==='tap'&&s.food==='cells'&&s.target===c.p&&s.n===c.n&&s.fr[0]===c.p&&s.fr[1]===c.n);break;
 case 'angle':{let [x,y]=c.vertex,a=c.a,b=c.b,d=(a[0]-x)*(b[0]-x)+(a[1]-y)*(b[1]-y);expected=d===0?'droit':d>0?'aigu':'obtus';break}
 default:throw Error('Type non testé '+kind)
 }assert.equal(actual,expected,c.id+':'+c.i+' '+s.q)
}
console.log(JSON.stringify({variants:cases.length,kinds,correct:cases.length},null,2));
