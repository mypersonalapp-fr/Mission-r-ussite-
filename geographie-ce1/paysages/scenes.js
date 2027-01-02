/* Schémas vectoriels originaux. Les dimensions et les scènes ne constituent pas des observations mesurées. */
(function(root){'use strict';
const R=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
P=(d,c,s='none',sw=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`,
T=(x,y,t,c='#183548',size=11)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${c}">${t}</text>`,
sky=R(0,0,320,180,'#c7e9f5'),land=(c='#96b964')=>R(0,112,320,68,c),
sun=(x=279,y=27)=>C(x,y,15,'#ffca4a'),
cloud=(x,y)=>C(x,y,12,'#f8fcff')+C(x+13,y-5,16,'#f8fcff')+C(x+29,y,12,'#f8fcff')+R(x,y,29,12,'#f8fcff'),
rain=(x,y)=>cloud(x,y)+[0,12,24,36].map(d=>P(`M${x+d} ${y+16}l-5 12`,'none','#428dbb',2.4)).join(''),
tree=(x,y,s=1,col='#346d47')=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-3,-25,6,25,'#835d43')}${C(0,-29,15,col)}${C(-10,-20,11,col)}${C(10,-20,11,col)}</g>`,
pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-3,-14,6,14,'#78533d')}${P('M-16 -9 L0 -49 L16 -9Z','#2e705d')}${P('M-12 -24 L0 -51 L12 -24Z','#3c866d')}</g>`,
house=(x,y,s=1,col='#f4ddba')=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-18,-28,36,28,col,1)}${P('M-22 -28 L0 -47 L22 -28Z','#9a5147')}${R(-4,-14,8,14,'#805b48')}${R(-13,-21,8,7,'#6fa8b9')}${R(7,-21,8,7,'#6fa8b9')}</g>`,
tower=(x,y,w,h,col)=>R(x,y-h,w,h,col,2)+Array.from({length:Math.floor(h/13)-1},(_,i)=>R(x+5,y-h+7+i*13,7,6,'#e1f3fc',1)+R(x+w-12,y-h+7+i*13,7,6,'#e1f3fc',1)).join(''),
grass=(x,y)=>P(`M${x-4} ${y-8}l4 8 4 -11`,'none','#587a33',2),
hills=P('M0 112 Q55 48 110 112 Q185 24 265 112 Q300 80 320 112V180H0Z','#85aa82'),
field=P('M0 118L133 111L210 180H0Z','#dcba62')+P('M137 111L320 112V180H219Z','#79a65c')+[0,1,2,3].map(i=>P(`M${15+i*29} 119L${28+i*43} 179`,'none','#b99741',2)).join(''),
mount=P('M0 130L66 25L130 126L216 20L320 132V180H0Z','#7896a0')+P('M40 66L66 25L93 68L67 58Z M183 66L216 20L248 64L216 54Z','#f4f9fa'),
sea=R(180,105,140,75,'#4299c7')+P('M195 119q12 -6 24 0t24 0m-24 19q12 -6 24 0t24 0m-58 17q12 -6 24 0t24 0','none','#cbf0f9',2),
badge=(x,y,label)=>R(x-35,y-12,70,19,'#fff',8)+T(x,y+1,label),
divider=R(157,0,6,180,'#f8fcff');
function palm(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0Q-5 -27 4 -52','none','#8c6040',7)}${P('M4 -51Q-23 -72 -39 -40Q-11 -56 4 -51Q19 -75 39 -45Q18 -55 4 -51Q-5 -80 -20 -72Q-9 -55 4 -51Q27 -57 39 -26Q21 -43 4 -51Z','#28784c')}</g>`;}
function road(){return R(0,125,320,40,'#667b8b')+P('M0 145H320','none','#f8f2d4',2)}
const scenes={
city:sky+sun()+land('#acc98b')+tower(8,125,40,82,'#7898ab')+tower(54,125,45,103,'#b67e64')+tower(105,125,42,66,'#6885a9')+tower(157,125,40,87,'#a5a9af')+tower(202,125,36,58,'#b18e79')+tree(278,125,1.3)+road()+R(103,132,62,18,'#f9c84e',5)+R(111,134,42,8,'#385768',2)+C(115,152,5,'#213d4a')+C(153,152,5,'#213d4a'),
village:sky+sun()+hills+field+house(54,122,.8)+house(89,118,.72)+house(127,123,.84)+tree(191,116,.66)+tree(215,118,.7)+P('M130 180L89 128L101 128L160 180Z','#bcb7a1'),
planes:sky+hills+land()+house(175,117,.65)+house(207,122,.75)+house(243,119,.7)+tree(48,175,2.2)+R(93,143,39,7,'#85543a',2)+R(97,150,4,10,'#85543a')+R(125,150,4,10,'#85543a')+badge(45,17,'1er plan')+badge(250,18,'Au loin'),
plain:sky+sun()+land()+field+house(245,115,.56)+tree(268,115,.5)+P('M0 165L320 165','none','#a58b59',5),
plateau:sky+sun()+P('M0 145L60 145L128 64H265L320 137V180H0Z','#b98960')+P('M60 145L128 64H265L320 137L269 137L248 74H138L72 145Z','#8bb860')+P('M0 145H60V180H0Z M320 137V180H268Z','#90b663')+tree(168,64,.55)+tree(229,64,.6)+badge(197,34,'Plateau'),
mountain:sky+mount+P('M0 150L120 136L160 155L200 136L320 150V180H0Z','#9bbb73')+P('M150 140Q139 152 165 159T162 180','none','#3d9bce',11)+pine(38,142,.76)+pine(73,137,.7)+pine(253,139,.8)+badge(161,112,'Vallée'),
coast:sky+sun()+land('#78af74')+sea+P('M0 97L94 77L165 104V133L128 141L0 139Z','#b9a288')+P('M134 148Q175 111 183 110L184 180H126Z','#f5d399')+R(232,142,55,5,'#835d49')+R(232,142,5,21,'#835d49')+P('M242 154L278 154L269 163H252Z','#f9f8eb')+P('M260 153V130L274 151Z','#ef8b55')+house(50,91,.65),
river:R(0,0,320,180,'#b4ce92')+R(291,0,29,180,'#4ba8d1')+P('M15 35Q62 65 93 86T158 101','none','#28a9ab',10)+P('M15 150Q85 121 150 102T291 100','none','#266d9d',17)+tree(65,118,.55)+tree(220,154,.65)+P('M97 82l9 8 -12 1 M224 90l11 1 -8 6 M267 96l11 4 -11 4','none','#f5fbff',2)+T(64,20,'Rivière')+T(204,81,'Fleuve')+T(303,26,'Mer','#163b56',9),
forest:sky+land('#88a768')+[24,88,146,224,288].map((x,i)=>tree(x,133,i%2?1.6:1.9)).join('')+[45,118,186,259].map(x=>pine(x,160,1.2)).join('')+P('M115 180L152 139L168 139L211 180Z','#d4c098'),
grass:sky+land('#b6c66b')+R(160,112,160,68,'#d7c580')+[25,46,74,108,137,180,205,252,282,308].map(x=>grass(x,145+x%20)).join('')+tree(223,127,.77,'#547c37')+P('M270 133L273 86L277 133Z','#765338')+P('M248 90Q273 54 299 90Z','#4b763e')+divider+badge(80,19,'Prairie')+badge(240,19,'Savane'),
deserts:sky+R(0,106,160,74,'#ddae6b')+sun(125,37)+P('M0 136Q45 80 85 134Q125 101 160 147V180H0Z','#f0c77c')+P('M22 150L36 132L57 154Z','#967354')+R(160,98,160,82,'#e8f4f7')+P('M160 112L207 38L242 110L281 60L320 110Z','#e7f8ff','#a2c6d8',1)+divider+badge(80,19,'Chaud')+badge(240,19,'Froid'),
tropical:sky+rain(238,30)+land('#5e9d54')+[15,48,90,121,177,200,266,303].map((x,i)=>tree(x,130+(i%2)*15,1.5+(i%3)*.33,['#2d7950','#458b48','#267249'][i%3])).join('')+palm(34,173,1.15)+palm(280,172,1.1)+P('M140 123Q195 145 173 180H225Q219 153 160 123Z','#529ec5'),
weather:sky+rain(55,56)+land('#a0bf82')+house(75,151,.9)+R(162,0,158,180,'#ecf4fa')+[0,1,2].map((n)=>{let x=179+n*43;return R(x,43,37,77,'#fff',4)+R(x,43,37,13,'#5d9bb6',3)+T(x+18,75,'An')+T(x+18,90,String(n+1))+[0,1,2].map(j=>R(x+4+j*10,98-j*3,5,15+j*3,['#3d9ccd','#e1b751','#70aa69'][j])).join('')}).join('')+T(242,141,'… plusieurs décennies','#183548',10)+divider+badge(80,18,'Aujourd’hui'),
zones:R(0,0,320,180,'#eaf6ff')+`<defs><clipPath id="geo-e-circle"><circle cx="160" cy="90" r="77"/></clipPath></defs><g clip-path="url(#geo-e-circle)">`+R(83,13,154,26,'#afdced')+R(83,39,154,21,'#70b5b4')+R(83,60,154,60,'#f1c96b')+R(83,120,154,21,'#70b5b4')+R(83,141,154,26,'#afdced')+P('M83 90H237','none','#97692a',1.8)+'</g>'+ `<circle cx="160" cy="90" r="77" fill="none" stroke="#286775" stroke-width="2"/>`+T(160,29,'Froide')+T(160,53,'Tempérée')+T(160,80,'Tropicale')+T(160,108,'Équateur')+T(160,134,'Tempérée')+T(160,154,'Froide'),
seasons:sky+[0,1,2,3].map((i)=>{let x=i*80;return R(x,112,80,68,['#92bc6e','#88b95c','#cdbb78','#edf3f7'][i])+R(x+37,73,6,78,'#835d43')+(i===3?P(`M${x+40} 103l-13 -21m13 13l15 -25m-15 10l-11 -23`,'none','#835d43',3):C(x+40,70,25,['#9ac96c','#39844d','#dc9446'][i]))+(i===0?C(x+30,60,4,'#e98aa5')+C(x+50,77,4,'#e98aa5'):'')+T(x+40,19,['Printemps','Été','Automne','Hiver'][i],'#183548',10)}).join('')+[80,160,240].map(x=>R(x,0,2,180,'#f8fcff')).join(''),
oceanic:sky+rain(43,38)+rain(133,51)+cloud(251,29)+land('#8eba72')+R(0,137,138,43,'#4d9cca')+P('M0 147q12 -5 24 0t24 0v0m10 15q12 -5 24 0t24 0','none','#cfedf5',3)+house(230,147,1.15)+tree(285,147,1.1),
continental:R(0,0,160,180,'#bfdbe6')+R(160,0,160,180,'#c7e9f5')+R(0,123,160,57,'#edf5fa')+R(160,123,160,57,'#93b968')+cloud(48,31)+sun(280,36)+house(80,146,1.1)+house(240,146,1.1)+pine(28,145,.9)+tree(288,145,.9)+divider+badge(80,19,'Hiver')+badge(240,19,'Été'),
med:sky+sun(264,27)+P('M0 112Q80 47 153 112Q205 88 320 112V180H0Z','#cdb67a')+sea+house(66,128,.95)+house(111,119,.65)+tree(146,141,1,'#84904a')+P('M0 157H180','none','#a18a62',3),
altitude:sky+P('M0 143L80 35L160 142V180H0Z','#7896a0')+P('M51 74L80 35L107 73L81 64Z','#f6fbfb')+R(0,148,160,32,'#a0bf82')+pine(29,148,.65)+R(160,130,160,50,'#55a9cd')+P('M160 161Q236 81 320 155V180H160Z','#e6ce83')+palm(241,153,.95)+sun(285,32)+divider+badge(80,19,'Altitude')+badge(240,19,'Tropiques'),
change:sky+R(0,112,320,68,'#d6d3c7')+tower(12,120,35,65,'#8ba3ad')+tower(107,120,35,65,'#ad8b75')+tower(172,120,35,65,'#8ba3ad')+tower(267,120,35,65,'#ad8b75')+road()+R(163,159,157,21,'#8cba6a')+tree(211,158,1.13)+tree(251,163,.9)+tree(300,168,.8)+divider+badge(80,19,'Avant')+badge(240,19,'Après')
};
function draw(v){return `<svg class="geo-e-scene" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${scenes[v.scene]||''}</svg>`}
root.MRGEO059E_SCENES=Object.freeze({draw,ids:Object.keys(scenes)});
})(typeof window==='undefined'?globalThis:window);
