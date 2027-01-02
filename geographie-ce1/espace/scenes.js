/* Schémas originaux : tailles, distances et trajectoires volontairement simplifiées. */
(function(root){'use strict';
const C=(x,y,r,f,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const E=(x,y,rx,ry,f,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const P=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const L=(x,y,a,b,s='#f3da85',w=2)=>P('M'+x+' '+y+' L'+a+' '+b,'none',s,w);
const T=(x,y,t,sz=12,f='#f6f7fb')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+f+'" font-family="system-ui,sans-serif" font-weight="650" font-size="'+sz+'">'+t+'</text>';
const R=(x,y,w,h,f,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const arrow=(x,y,a,b,f='#f5d365')=>{let ang=Math.atan2(b-y,a-x),z=8;return L(x,y,a,b,f,2.1)+P('M'+a+' '+b+' L'+(a-z*Math.cos(ang-.5))+' '+(b-z*Math.sin(ang-.5))+' L'+(a-z*Math.cos(ang+.5))+' '+(b-z*Math.sin(ang+.5))+' Z',f)};
const earth=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r/40+')">'+C(0,0,40,'#318bd0','#8edaf1',1.8)+P('M-34 -15 Q-22 -35 -6 -30 L2 -20 -6 -11 -17 -7 -12 8 -23 18 -33 5Z','#8bd18a')+P('M8 -24 Q24 -32 34 -12 L23 -3 18 5 20 21 9 32 2 17 6 6 0 -7Z','#94d58e')+P('M18 28 L27 23 32 27 24 33Z','#d4e4ae')+'</g>';
const sun=(x,y,r)=>C(x,y,r+5,'#eaa641')+C(x,y,r,'#ffd56d')+C(x-r*.2,y-r*.2,r*.46,'#ffec9e');
const moon=(x,y,r)=>C(x,y,r,'#c6cad1','#f0f3f9',1)+C(x-r*.33,y-r*.3,r*.22,'#8e98ac')+C(x+r*.36,y+r*.24,r*.25,'#9aa3b1')+C(x-r*.4,y+r*.35,r*.14,'#a2acba');
const label=(x,y,t)=>T(x,y,t,11);
const planet=(id,x,y,r)=>{
 switch(id){
 case 'Mercure':return moon(x,y,r);
 case 'Vénus':return C(x,y,r,'#e8c980')+P('M'+(x-r*.82)+' '+(y-r*.32)+' Q'+x+' '+(y-r*.75)+' '+(x+r*.82)+' '+(y-r*.32),'none','#fff1bb',r*.18);
 case 'Terre':return earth(x,y,r);
 case 'Mars':return C(x,y,r,'#da7954')+E(x-r*.3,y-r*.3,r*.33,r*.2,'#b9573e')+E(x+r*.2,y+r*.35,r*.5,r*.18,'#e9a27b');
 case 'Jupiter':return C(x,y,r,'#e5bd93')+E(x,y-r*.28,r*.92,r*.23,'#b67f63')+E(x,y+r*.24,r*.92,r*.19,'#9d6857')+E(x+r*.32,y+r*.32,r*.24,r*.13,'#c15240');
 case 'Saturne':return E(x,y,r*1.65,r*.5,'none','#ead1a0',r*.27)+C(x,y,r,'#e8c78b')+P('M'+(x-r*1.5)+' '+(y+2)+' Q'+x+' '+(y+r*.83)+' '+(x+r*1.5)+' '+(y+2),'none','#ffe2ac',r*.23);
 case 'Uranus':return C(x,y,r,'#89d9de')+E(x,y-r*.2,r*.83,r*.19,'#a2e8e4');
 case 'Neptune':return C(x,y,r,'#568dce')+E(x,y+r*.16,r*.8,r*.21,'#74a4e1');
 }
 return '';
};
const stars=Array.from({length:44},(_,i)=>C(7+(i*79)%308,7+(i*31)%157,i%5===0?1.35:.65,i%4?'#8295b4':'#e3eeff')).join('');
const wrap=(body)=>'<svg class="geo-h-scene" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="320" height="180" rx="12" fill="#121c39"/>'+stars+body+T(160,172,'Schéma simplifié · non à l’échelle',9,'#bbc7df')+'</svg>';
function dayNight(step=0){const angles=[Math.PI,Math.PI*1.5,0,Math.PI*.5],ang=angles[((step%4)+4)%4],x=216+33*Math.cos(ang),y=81+33*Math.sin(ang);return sun(48,81,32)+[58,81,104].map(y=>arrow(94,y,150,y)).join('')+earth(216,81,45)+P('M216 36 A45 45 0 0 1 216 126Z','#101b35cc')+P('M195 27 Q216 17 237 27','none','#f8e8a9',2)+arrow(230,25,237,27)+C(x,y,5,'#ffdb68','#fff',1.5)+label(48,135,'Soleil')+label(194,144,'Jour')+label(241,144,'Nuit')+T(160,156,'Le point jaune représente notre région.',10);}
const drawings={
sun:()=>sun(62,78,43)+earth(245,78,18)+[63,79,95].map(y=>arrow(116,y,211,y)).join('')+label(62,139,'Soleil')+label(245,113,'Terre'),
daynight:()=>dayNight(0),
year:()=>E(160,82,121,55,'none','#799abd',1.7)+sun(160,82,23)+[[39,82],[160,27],[281,82],[160,137]].map(([x,y])=>earth(x,y,14)).join('')+arrow(205,31,229,40,'#89d6de')+label(160,115,'Soleil')+T(160,155,'Une année : un tour complet',11),
seasons:()=>sun(160,77,27)+earth(65,77,33)+earth(255,77,33)+L(44,118,86,36,'#ffe7a0',2)+L(234,118,276,36,'#ffe7a0',2)+T(87,30,'N',12,'#ffda79')+T(277,30,'N',12,'#ffda79')+arrow(125,68,101,68)+arrow(195,68,219,68)+T(65,137,'Été au nord',11)+T(255,137,'Hiver au nord',11)+T(160,119,'Soleil',10),
safe:()=>sun(235,50,21)+C(235,50,35,'none','#fd8b84',4)+L(210,24,260,76,'#fd8b84',4)+moon(60,35,12)+C(83,100,14,'#d7ad84')+P('M64 149 Q63 116 83 115 Q106 116 109 149Z','#79a9e3')+P('M95 90 L135 58 147 67 106 103Z','#bac9df','#e7effa',1)+L(114,95,113,144,'#adbfd4',3)+L(113,132,91,150,'#adbfd4',3)+L(113,132,136,150,'#adbfd4',3)+T(235,102,'Soleil : jamais',12,'#ffb5a7')+T(235,118,'en regard direct',11,'#ffb5a7')+T(81,162,'Ciel nocturne',10),
moon:()=>E(155,78,103,54,'none','#6681a6',1.5)+earth(155,78,34)+moon(256,78,18)+arrow(195,30,216,36,'#8fd2dd')+label(155,123,'Terre')+label(256,111,'Lune'),
phases:()=>[50,124,196,270].map(x=>C(x,76,25,'#222d43','#a9b5c8',1.4)).join('')+P('M124 51 A25 25 0 0 1 124 101Z','#e7e5d9')+C(196,76,25,'#e7e5d9')+P('M270 51 A25 25 0 0 0 270 101Z','#e7e5d9')+['Nouvelle','1er quartier','Pleine','Dernier'].map((t,i)=>T([50,124,196,270][i],122,t,10)).join('')+T(270,135,'quartier',10)+T(160,151,'Aspect vu depuis la Terre (exemple au nord)',9),
eclipse:()=>P('M157 57 L298 72 L298 90 L157 105Z','#4a5269')+sun(45,81,29)+earth(155,81,25)+moon(263,81,12)+C(263,81,12,'#8d5961')+L(77,54,143,57,'#ffda77',1.4)+L(77,108,143,105,'#ffda77',1.4)+label(45,127,'Soleil')+label(155,127,'Terre')+label(263,127,'Lune')+T(226,54,'Ombre',11),
craters:()=>P('M8 62 Q80 41 167 60 Q250 40 312 70 V160H8Z','#85899a')+[[55,100,25,10],[134,77,17,7],[223,110,37,15],[285,74,14,7],[112,138,29,12]].map(([x,y,rx,ry])=>E(x,y,rx,ry,'#555f75','#bac0ca',3)+E(x,y+ry*.2,rx*.65,ry*.4,'#707a8b')).join('')+T(160,28,'Surface lunaire',14),
gravity:()=>earth(160,82,40)+[[160,16,160,40],[160,150,160,125],[79,82,116,82],[241,82,204,82]].map(([x,y,a,b])=>C(x,y,4,'#d9b685')+arrow(x,y,a,b,'#f8d37a')).join('')+T(160,82,'Centre',10,'#fff'),
order:()=>sun(18,76,11)+[['Mercure',49,5],['Vénus',82,8],['Terre',116,8],['Mars',146,6],['Jupiter',180,16],['Saturne',222,12],['Uranus',263,10],['Neptune',295,9]].map(([n,x,r],i)=>planet(n,x,76,r)+L(x,76+r+3,x,i%2?124:101,'#8d9eba',1)+T(x,i%2?135:113,n,8.5)).join('')+T(18,135,'Soleil',8.5)+T(160,23,'Du plus proche au plus éloigné',12),
inner:()=>planet('Mercure',83,80,31)+planet('Vénus',235,80,43)+label(83,135,'Mercure')+label(235,135,'Vénus'),
mars:()=>earth(84,79,41)+planet('Mars',236,79,31)+label(84,138,'Terre')+label(236,138,'Mars'),
giants:()=>planet('Jupiter',85,76,44)+planet('Saturne',236,76,34)+label(85,139,'Jupiter')+label(236,139,'Saturne'),
outer:()=>planet('Uranus',77,80,35)+L(24,72,130,86,'#fff1c1',2)+planet('Neptune',241,80,36)+L(226,38,256,122,'#fff1c1',2)+label(77,137,'Uranus')+label(241,137,'Neptune'),
asteroids:()=>planet('Mars',35,83,18)+planet('Jupiter',280,83,30)+Array.from({length:19},(_,i)=>{let x=88+i*7,y=42+(i*41)%73,r=3+i%5;return P('M'+(x-r)+' '+y+' l'+r+' '+(-r)+' '+r+' '+(r*.7)+' -2 '+r+' Z',['#b5a394','#7b8ba3','#ccb89d'][i%3]);}).join('')+label(35,128,'Mars')+label(280,128,'Jupiter')+T(160,146,'Ceinture principale',11),
comet:()=>sun(45,80,28)+P('M164 66 Q229 30 302 39 Q223 71 164 83Z','#6ebdd9')+P('M164 75 Q238 81 306 108 Q218 112 158 89Z','#d9c295')+C(157,80,15,'#99c6dc')+C(157,80,7,'#e6e9db')+arrow(80,80,128,80)+T(45,123,'Soleil',11)+T(161,110,'Noyau',11)+T(254,25,'Queue de gaz',10)+T(253,132,'Poussières',10),
pluto:()=>planet('Neptune',84,79,43)+moon(238,79,10)+label(84,139,'Neptune')+label(238,105,'Pluton'),
explore:()=>earth(52,109,40)+L(96,65,194,65,'#dbe1ec',7)+R(132,53,24,24,'#c5ceda')+[104,168].map(x=>R(x,32,25,66,'#416bb7')+L(x+12,32,x+12,98,'#a6d7f0',1)+[48,65,82].map(y=>L(x,y,x+25,y,'#a6d7f0',1)).join('')).join('')+T(145,23,'Station en orbite',10)+P('M210 114 Q257 93 312 113 V157H210Z','#ae6245')+R(241,111,43,20,'#d6c3a3')+L(264,111,264,96,'#e8d9bf',3)+R(258,92,16,7,'#eddfc9')+[243,263,283].map(x=>C(x,136,7,'#242b3f','#b8bdcb',1)).join('')+T(266,154,'Robot sur Mars',10),
galaxy:()=>E(145,87,105,47,'#413c70')+[0,Math.PI].map(a=>Array.from({length:55},(_,i)=>{let t=i/54*5.3,r=8+i*1.8,x=145+Math.cos(t+a)*r,y=87+Math.sin(t+a)*r*.47;return C(x,y,i%6===0?2:1.1,i%3===0?'#ffe9b3':'#bcb8fd')}).join('')).join('')+E(145,87,14,9,'#f3d9a1')+C(224,64,5,'#fbd575','#fff',1)+L(228,61,267,36,'#fbd575',1.5)+T(269,30,'Notre Soleil',10)+T(145,149,'Voie lactée',13)
};
const draw=v=>wrap(drawings[v.scene]());
root.MRGEO059H_SCENES=Object.freeze({ids:Object.keys(drawings),draw,dayNight:step=>wrap(dayNight(step))});
})(typeof window==='undefined'?globalThis:window);
