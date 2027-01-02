/* Schémas originaux et plan manipulable. Aucune localisation, aucun capteur. */
(function(root){'use strict';
const D=root.MRGEO059F_DATA,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,fill,rx=0,st='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${st}"/>`,
C=(x,y,r,fill,st='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${st}"/>`,
P=(d,fill='none',st='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
T=(x,y,t,sz=12,c='#17384a')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${sz}" fill="${c}">${esc(t)}</text>`,
L=(x,y,xx,yy,c,w=2)=>P(`M${x} ${y}L${xx} ${yy}`,'none',c,w);
const bg='#edf6f6',ink='#17495c',green='#dceecf',blue='#dcecfb',sand='#f5ebd7',line='#a7c7cf';
function wrap(w,h,html){return `<svg class="geo-f-scene" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${R(0,0,w,h,bg,12)}${html}</svg>`}
function arrow(x,y,xx,yy,c='#176d77',width=3){let dx=xx-x,dy=yy-y,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n;return L(x,y,xx,yy,c,width)+P(`M${xx} ${yy}L${xx-ux*8-uy*4} ${yy-uy*8+ux*4}L${xx-ux*8+uy*4} ${yy-uy*8-ux*4}Z`,c)}
function rose(cx,cy,r,eight=false,rot=0){const points=eight?['N','NE','E','SE','S','SO','O','NO']:['N','E','S','O'];let out=C(cx,cy,r-11,'#ffffff','#b0c9d1');for(let i=0;i<points.length;i++){let a=(i*360/points.length+rot-90)*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),l=r<35?r-13:i%2&&eight?r-23:r-21;out+=arrow(cx,cy,cx+dx*l,cy+dy*l,points[i]==='N'?'#bc3f4a':'#286777',points[i]==='N'?3:2)+T(cx+dx*r,cy+dy*r+4,points[i],eight?10:12,points[i]==='N'?'#9b2938':ink)}return out+C(cx,cy,4,ink)}
const colors={Tableau:blue,Bureau:sand,'Table 1':sand,'Table 2':sand,Armoire:sand,Porte:blue,Mare:blue,Arbre:green,Banc:sand,Fontaine:blue,'Entrée':sand,Jeux:green,'École':sand,Mairie:sand,Parc:green,Boulangerie:sand,'Bibliothèque':sand,Gare:blue,'Départ':blue,'Arrivée':green};
const label=(x,y,s,fs=10)=>T(x,y+4,s,s.length>=11?Math.min(fs,7.8):fs);
function grid(p,{paths=[],start=null,goal=null,trace=[],current=null}={}){
 const n=p.size,cell=n===5?46:58,ox=23,oy=27,sz=cell*n,W=320,H=oy+sz+(p.meters?30:10),center=pos=>{let [x,y]=D.parts(pos);return [ox+x*cell+cell/2,oy+y*cell+cell/2]};
 let out='';
 for(let i=0;i<n;i++){out+=T(ox+(i+.5)*cell,18,String.fromCharCode(65+i),11)+T(11,oy+(i+.5)*cell+4,i+1,11)}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const pos=String.fromCharCode(65+x)+(y+1),name=p.places?.[pos],ob=p.blocked?.includes(pos);out+=R(ox+x*cell,oy+y*cell,cell,cell,ob?'#d8dcdf':name?colors[name]||sand:'#fcffff',0,line);if(ob){let [cx,cy]=center(pos);out+=L(cx-11,cy-11,cx+11,cy+11,'#8b4e56',3)+L(cx-11,cy+11,cx+11,cy-11,'#8b4e56',3)}}
 for(const path of paths){for(let i=1;i<path.cells.length;i++){let [x,y]=center(path.cells[i-1]),[xx,yy]=center(path.cells[i]);out+=arrow(x,y+(path.offset||0),xx,yy+(path.offset||0),path.color||'#176d77',3)}}
 if(trace.length>1)for(let i=1;i<trace.length;i++){let [x,y]=center(trace[i-1]),[xx,yy]=center(trace[i]);out+=L(x,y,xx,yy,'#257ec4',3)}
 for(const [pos,name] of Object.entries(p.places||{})){const [cx,cy]=center(pos);out+=R(cx-cell/2+3,cy-9,cell-6,21,colors[name]||sand,5)+label(cx,cy,name,n===5?8:9.4)}
 if(start){let [cx,cy]=center(start);out+=C(cx-14,cy-18,5,'#257ec4')}
 if(goal){let [cx,cy]=center(goal);out+=C(cx+14,cy-18,6,'#147d57')+T(cx+14,cy-15,'★',8,'#fff')}
 if(current){let [cx,cy]=center(current);if(p.places?.[current])cy-=18;out+=C(cx,cy,11,'#12558a','#fff')+T(cx,cy+4,'●',9,'#fff')}
 out+=rose(285,55,26,false,p.north==='right'?90:0);
 if(p.meters)out+=L(ox+cell/2,oy+sz+10,ox+cell*1.5,oy+sz+10,ink,2)+T(ox+cell,oy+sz+24,p.meters+' m',11);
 return wrap(W,H,out)
}
const routeGrid=(p,code)=>{let cells=[p.start],now=p.start;for(const dir of code){const n=D.step(p,now,dir);if(!n)break;cells.push(n);now=n}return grid(p,{start:p.start,goal:p.goal,current:now,trace:cells})}
const simple=(html,h=160)=>wrap(320,h,html);
const boxes=[
  {x:23,y:30,w:83,h:94,t:'Pièce'},
  {x:118,y:30,w:83,h:94,t:'Quartier'},
  {x:213,y:30,w:83,h:94,t:'Monde'}
];
const drawings={
view:()=>simple(R(103,14,114,27,blue,4)+T(160,32,'Tableau')+arrow(160,85,160,52,'#276e85')+C(160,95,13,'#246f9d')+T(202,99,'Lina')+R(138,121,44,25,sand,4)+T(160,137,'Chaise',10)),
overhead:()=>simple(T(79,20,'Maquette')+P('M24 65L92 43L133 64L65 86Z','#b78d59',ink)+P('M35 69V112M113 70V105M65 86V129','none',ink,4)+P('M90 95L112 87L130 96L107 105Z','#739da8',ink)+L(107,105,107,125,ink,3)+L(130,96,130,117,ink,3)+arrow(141,80,176,80)+T(243,20,'Plan')+R(197,45,91,61,'#fff',3,line)+R(205,55,49,31,sand,2,ink)+R(263,80,17,17,blue,2,ink)+T(242,130,'Vue de dessus')),
legend:()=>simple([['#4e905d','Arbre'],['#4d9dcb','Mare'],['#9b754e','Banc']].map(([color,l],i)=>{let y=27+i*49;return R(22,y-13,276,39,'#fff',7,line)+(i===0?C(49,y+7,11,color):i===1?P(`M35 ${y+7} Q42 ${y-4} 50 ${y+2}T63 ${y+6}Q57 ${y+18} 45 ${y+16}Z`,color):R(33,y+1,32,12,color,3))+T(171,y+12,l,14)}).join(''),172),
sizes:()=>simple(boxes.map(b=>R(b.x,b.y,b.w,b.h,'#fff',7,line)+T(b.x+b.w/2,143,b.t,12)).join('')+R(35,42,58,66,sand,4,ink)+R(45,50,24,19,blue,2)+R(70,80,13,16,green,2)+R(130,42,59,68,green,4)+P('M132 64H187M157 44V109','none','#abb7b5',4)+R(136,47,14,12,sand,2)+R(165,84,17,18,sand,2)+C(254,77,32,'#88cce2')+P('M226 67l14 -8 9 5 -6 15 -7 4Z M256 51l14 7 11 12 -10 8 -5 16 -10 -3 -5 -18Z','#6eae79')),
rose:()=>simple(rose(160,90,73,false),180),
rose8:()=>simple(rose(160,90,73,true),180),
compass:()=>simple(C(160,86,67,'#fff','#a1bfc9')+T(160,35,'N',15,'#ab303b')+T(160,142,'S',15)+T(107,91,'O',15)+T(213,91,'E',15)+P('M160 45L149 86H171Z','#bc4149')+P('M160 127L149 86H171Z','#628fa4')+C(160,86,5,ink)+T(69,51,'Aiguille')+L(96,54,151,64,ink,1.5)+T(257,53,'Nord')+T(257,66,'magnétique',10)+L(226,58,169,48,'#9b2938',1.5),172),
route:()=>grid(D.plans.park,{paths:[{cells:['A4','B4','B3'],color:'#176d77'}],start:'A4',goal:'B3'}),
obstacle:()=>grid({size:4,north:'up',places:{A2:'Départ',C2:'Arrivée'},blocked:['B2']},{start:'A2',goal:'C2'}),
paths:()=>grid({size:4,north:'up',places:{A4:'Départ',C2:'Arrivée'}},{paths:[{cells:['A4','B4','C4','C3','C2'],color:'#2468af'},{cells:['A4','A3','A2','B2','C2'],color:'#b86922'}],start:'A4',goal:'C2'}),
safety:()=>simple(R(0,113,320,47,'#5d7684')+[0,1,2,3,4].map(i=>R(205+i*18,120,10,31,'#fff')).join('')+R(32,26,70,62,blue,5,ink)+T(67,49,'PLAN',13)+P('M44 62H90M59 55V78','none','#85aa95',3)+L(47,89,47,110,ink,4)+L(87,89,87,110,ink,4)+C(140,46,15,'#b58262')+R(130,62,20,43,'#267f86',6)+L(134,102,128,112,ink,5)+L(146,102,153,112,ink,5)+C(174,65,11,'#c38f68')+R(166,77,16,29,'#dda84e',5)+L(170,105,166,112,ink,4)+L(178,105,182,112,ink,4)+L(148,78,167,89,'#b58262',5))
};
function draw(v){if(D.plans[v.scene])return grid(D.plans[v.scene]);return drawings[v.scene]?.()||''}
root.MRGEO059F_SCENES=Object.freeze({draw,grid,routeGrid,ids:[...Object.keys(D.plans),...Object.keys(drawings)]});
})(typeof window==='undefined'?globalThis:window);
