(function(root){'use strict';
const VERSION='056j-1',ID=(k,m)=>'m056j-'+String(k).padStart(3,'0')+'-'+m;
const titles=`Se repérer dans son environnement
Distinguer la gauche et la droite
Distinguer devant et derrière
Situations dessus, dessous et entre
Décrire la position d’un objet
Situer un objet par rapport à un autre
Comprendre les changements de point de vue
Se déplacer sur un quadrillage
Repérer une case
Repérer un nœud
Lire les coordonnées d’une case
Placer un objet selon ses coordonnées
Suivre un déplacement codé
Coder un déplacement
Compléter un itinéraire
Corriger un déplacement incorrect
Lire un plan simple
Construire un itinéraire sur un plan
Reconnaître les figures géométriques
Reconnaître un carré
Reconnaître un rectangle
Reconnaître un triangle
Reconnaître un cercle
Reconnaître un losange
Reconnaître d’autres polygones
Distinguer polygones et non-polygones
Identifier les côtés
Identifier les sommets
Compter les côtés et les sommets
Connaître les propriétés du carré
Connaître les propriétés du rectangle
Connaître les propriétés du triangle
Distinguer cercle et disque
Reconnaître une figure dans toutes les orientations
Classer selon les propriétés
Identifier une figure par sa description
Repérer un point
Reconnaître une ligne
Distinguer droites, courbes et lignes brisées
Distinguer lignes ouvertes et fermées
Reconnaître un segment
Utiliser la règle pour tracer
Relier des points à la règle
Reconnaître des points alignés
Vérifier un alignement
Mesurer un segment
Tracer un segment de longueur donnée
Reconnaître un angle droit
Utiliser une équerre
Vérifier un angle droit
Tracer un angle droit
Construire un carré
Construire un rectangle
Construire un triangle
Découvrir le compas
Tracer un cercle
Reproduire sur un quadrillage
Compléter une figure
Suivre un programme de construction
Rédiger un programme de construction
Comprendre la symétrie
Reconnaître une figure symétrique
Reconnaître une figure non symétrique
Identifier un axe de symétrie
Vérifier par pliage
Compléter par symétrie
Reproduire une figure par symétrie
Reconnaître un axe vertical
Reconnaître un axe horizontal
Reconnaître un axe oblique
Identifier plusieurs axes
Corriger une erreur de symétrie
Distinguer figures planes et solides
Reconnaître le cube
Reconnaître le pavé droit
Reconnaître la boule
Reconnaître le cylindre
Reconnaître le cône
Reconnaître la pyramide
Identifier les faces
Identifier les arêtes
Identifier les sommets d’un solide
Compter faces, arêtes et sommets
Associer les solides aux objets du quotidien
Classer des solides selon leurs propriétés
Reconnaître les formes des faces
Reconnaître un solide sous différents angles
Découvrir les patrons
Construire un cube à partir de son patron
Assembler des figures
Décomposer une figure complexe
Reproduire un assemblage
Manipuler un tangram
Compléter une frise
Reconnaître une régularité
Construire un pavage simple
Agrandir une figure sur quadrillage
Réduire une figure sur quadrillage
Découvrir le périmètre par manipulation
Résoudre des problèmes géométriques
Évaluations et remédiation personnalisée`.split('\n');
const univers=[['Île des explorateurs','🏝️'],['Cité des formes','🏙️'],['Atelier des architectes','📐'],['Jardin des miroirs','🪞'],['Planète des solides','🪐'],['Fabrique des puzzles','🧩']];
const section=k=>k<=18?0:k<=36?1:k<=60?2:k<=72?3:k<=89?4:5;
const ADV_ONLY=new Set([60,70,88,89,97,98,99]);
// Le BO CE1 exige le compas et le tracé du cercle. Les anciennes banques et leurs numéros sont conservés.
const previousAdvancedOnly=new Set([55,56,...ADV_ONLY]);
const spec=titles.map((title,i)=>({k:i+1,title,goal:title+'. Je manipule, observe et explique ma réponse.',section:section(i+1),period:[1,2,3,4,4,5][section(i+1)],advancedOnly:ADV_ONLY.has(i+1)}));
const names=['Lina','Paul','Maya','Amir','Nora','Rico','Zoé','Inès','Mila','Lou','Hugo','Sofia','Émile','Aya','Sam','Oscar','Jade','Maël','Nina','Léo','Léa','Ali','Camille','Yanis','Emma','Noé','Rose','Adam','Lila','Tom','Aïcha','Marius','Chloé','Anna','Ilyes','Milo','Sara','Lucie','Louis','Éva'];
const places=['dans le jardin','au musée','près du phare','dans la classe','à la bibliothèque','au parc','sur la plage','à la ferme','au marché','à la gare','dans la forêt','au château','au village','au centre sportif','dans le port','près du moulin','dans l’atelier','au camping','dans la cour','au zoo','dans le laboratoire','à l’aéroport'];
const letters='ABCDEFGH',DIR={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]},DN={U:'haut',D:'bas',L:'gauche',R:'droite'},opposite={U:'D',D:'U',L:'R',R:'L'},norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();
const shapeNames={square:'carré',rectangle:'rectangle',triangle:'triangle',circle:'cercle',disk:'disque',rhombus:'losange',pentagon:'pentagone',hexagon:'hexagone',open:'ligne ouverte',curve:'ligne courbe',righttriangle:'triangle rectangle',trapezoid:'trapèze',line:'droite',segment:'segment',broken:'ligne brisée',closed:'ligne fermée'};
const shapeProps={square:[4,4,4,4],rectangle:[4,4,4,2],triangle:[3,3,0,0],righttriangle:[3,3,1,0],rhombus:[4,4,0,4],pentagon:[5,5,0,5],hexagon:[6,6,0,6],trapezoid:[4,4,0,0],circle:[0,0,0,0],disk:[0,0,0,0],open:[0,0,0,0],curve:[0,0,0,0]};
const solidNames={cube:'cube',cuboid:'pavé droit',sphere:'boule',cylinder:'cylindre',cone:'cône',pyramid:'pyramide à base carrée'};
const solidArticle=s=>s==='sphere'||s==='pyramid'?'une ':'un ';
const solids={cube:{faces:6,edges:12,vertices:8,curved:0,objects:['dé à jouer','cube de construction','glaçon cubique'],face:'carré'},cuboid:{faces:6,edges:12,vertices:8,curved:0,objects:['boîte à chaussures','brique','paquet de céréales'],face:'rectangle'},sphere:{faces:0,edges:0,vertices:0,curved:1,objects:['ballon','bille','globe terrestre'],face:'aucune face plane'},cylinder:{faces:2,edges:0,vertices:0,curved:1,objects:['boîte de conserve','rouleau de papier','pile cylindrique'],face:'disque'},cone:{faces:1,edges:0,vertices:1,curved:1,objects:['cornet de glace','cône de circulation','chapeau pointu'],face:'disque'},pyramid:{faces:5,edges:8,vertices:5,curved:0,objects:['pyramide décorative','maquette de pyramide','toit pyramidal'],face:'triangles et carré'}};
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
function make(k,m,i,phase,slot){
 let adv=m==='a',seed=(i*297221+k*18371+(adv?919:197))>>>0||1;
 const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n},pick=a=>a[rnd(a.length)],shuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){let h=rnd(j+1);[a[j],a[h]]=[a[h],a[j]]}return a};
 let who=names[rnd(names.length)],place=places[rnd(places.length)],ctx=who+' se trouve '+place+'.',sz=adv?6:5;
 const q=(kind,prompt,data,expected,explain,visual,hint)=>({skill:k,mode:m,kind,prompt:ctx+' '+prompt,data,expected,explain,visual,hint});
 const choice=(p,options,answer,e,vis,h='Observe attentivement les propriétés, puis choisis.')=>q('choice',p,{options:shuffle([...new Set(options)])},answer,e,vis,h);
 const number=(p,answer,e,vis,h='Observe et compte chaque élément une seule fois.')=>q('number',p,{},answer,e,vis,h);
 const text=(p,alts,e,vis,h)=>q('text',p,{},alts,e,vis,h);
 const grid=(p,v,ans,e,h='Lis la colonne de gauche à droite, puis la ligne de haut en bas.')=>q('grid',p,{},ans,e,v,h);
 const route=(p,v,expected,e,h='Avance d’une seule case par flèche, sans sortir du plan.')=>q('route',p,{},expected,e,v,h);
 const trace=(p,v,expected,e,h='Sélectionne les extrémités dans l’ordre et vérifie le tracé.')=>q('trace',p,{},expected,e,v,h);
 const select=(p,v,expected,e,h='Touche les éléments demandés, un par un.')=>q('select',p,{},expected,e,v,h);
 const shape=(s,label='A',mark='',angle=null)=>({shape:s,label,mark,angle:angle??(adv?rnd(12)*30:rnd(4)*45),scale:80+rnd(21)});
 const fig=(...f)=>({type:'figures',figures:f});
 const shapePool=['square','rectangle','triangle','righttriangle','circle','disk','rhombus','pentagon','hexagon','trapezoid'];
 const poly=shapePool.filter(s=>!['circle','disk'].includes(s));
 const coord=()=>[rnd(sz),rnd(sz)],letter=p=>letters[p[0]]+(p[1]+1),at=(p,d)=>[p[0]+DIR[d][0],p[1]+DIR[d][1]],inBounds=p=>p.every(x=>x>=0&&x<sz);
 const layout=(node=false,extra={})=>({type:'grid',size:sz,node,...extra});
 const distinct=(p)=>{let r;do{r=coord()}while(r[0]===p[0]&&r[1]===p[1]);return r};
 const posPhrase=d=>({L:'à gauche',R:'à droite',U:'au-dessus',D:'au-dessous'})[d];
 const targetShape=(s)=>{let opts=shuffle([s,...shuffle(shapePool.filter(x=>x!==s&&!(s==='triangle'&&x==='righttriangle')&&!(s==='rectangle'&&x==='square')&&!(s==='rhombus'&&x==='square'))).slice(0,3)]),labels=opts.map((_,j)=>letters[j]);return choice('Touche la lettre du dessin qui représente '+(s==='righttriangle'?'un triangle rectangle':s==='circle'?'un cercle':s==='disk'?'un disque':'un '+shapeNames[s])+' (choisis la forme la plus précise).',labels,labels[opts.indexOf(s)],'La figure '+labels[opts.indexOf(s)]+' est un '+shapeNames[s]+'. Son orientation ne change pas sa nature.',fig(...opts.map((x,j)=>shape(x,labels[j]))));};
 if(k<=7){let ref=[Math.floor(sz/2),Math.floor(sz/2)],d=pick(k===2?['L','R']:k===3?['U','D']:['L','R','U','D']),target=at(ref,d),objs=[{x:ref[0],y:ref[1],label:'Cabane',icon:'🏠'},{x:target[0],y:target[1],label:'Trésor',icon:'🧰'}];if(k===1){let a=coord(),b=distinct(a);return grid('Retrouve le trésor sur le plan et touche sa case.',layout(false,{objects:[{x:a[0],y:a[1],label:'Trésor',icon:'🧰'},{x:b[0],y:b[1],label:'Cabane',icon:'🏠'}]}),a,'Le trésor se trouve en '+letter(a)+'.');}
 if(k===3){let ans=d==='U'?'devant':'derrière';return choice('L’explorateur regarde vers le haut du plan (la flèche indique son regard). Le trésor est-il devant ou derrière la cabane ?', ['devant','derrière'],ans,'Dans ce point de vue, le trésor est '+ans+' la cabane.',layout(false,{objects:objs,view:'U'}),'Repère d’abord le sens de la flèche du regard.');}
 if(k===4){if(rnd(3)===0){objs=[{x:1,y:2,label:'Arbre',icon:'🌳'},{x:3,y:2,label:'Rocher',icon:'🪨'}];return grid('Place le trésor exactement entre l’arbre et le rocher.',layout(false,{objects:objs}),[2,2],'La case centrale est C3, entre B3 et D3.');}d=pick(['U','D']);target=at(ref,d);objs[1].x=target[0];objs[1].y=target[1];}
 if(k===7){let face=pick(['U','D']),relative=pick(['L','R']);let absolute=face==='D'?opposite[relative]:relative;target=at(ref,absolute);return grid('L’explorateur regarde vers le '+DN[face]+'. Place le trésor à sa '+DN[relative]+', et non à ta '+DN[relative]+'.',layout(false,{objects:[{x:ref[0],y:ref[1],label:'Explorateur',icon:'🧑'}],view:face}),target,'Quand son regard est orienté '+DN[face]+', sa '+DN[relative]+' correspond à la '+DN[absolute]+' du plan.');}
 if(k===6)return grid('Place le trésor '+posPhrase(d)+' de la cabane, sur la case voisine.',layout(false,{objects:[objs[0]]}),target,'La bonne case est '+letter(target)+', '+posPhrase(d)+' de la cabane.');
 let ans=posPhrase(d);return k===5?text('Décris où est le trésor par rapport à la cabane. Écris une phrase courte.',[ans+' de la cabane','Le trésor est '+ans+' de la cabane','Il est '+ans+' de la cabane','Le trésor se trouve '+ans+' de la cabane','Le trésor se situe '+ans+' de la cabane',ans], 'Le trésor est '+ans+' de la cabane.',layout(false,{objects:objs}),'Utilise le vocabulaire de position précis.'):choice('Où se trouve le trésor par rapport à la cabane ?',k===2?['à gauche','à droite']:k===4?['au-dessus','au-dessous','entre']:['à gauche','à droite','au-dessus','au-dessous'],ans,'Le trésor est '+ans+' de la cabane.',layout(false,{objects:objs}));}
 if(k>=8&&k<=18){let p=coord(),r=distinct(p),node=k===10;let paths=[],prev=p;for(let j=0;j<(adv?5:3);j++){let ds=Object.keys(DIR).filter(d=>inBounds(at(prev,d))&&(j===0||d!==opposite[paths[j-1]]));let d=pick(ds);paths.push(d);prev=at(prev,d)}if(k===18&&prev[0]===p[0]&&prev[1]===p[1]){let d=Object.keys(DIR).find(d=>inBounds(at(prev,d)));paths.push(d);prev=at(prev,d);}let end=prev,coords=[p];paths.forEach(d=>coords.push(at(coords.at(-1),d)));let code=paths.map(d=>({U:'↑',D:'↓',L:'←',R:'→'})[d]).join(' ');
 if(k===9||k===10||k===12)return grid('Place '+(node?'le point au nœud':'le trésor dans la case')+' '+letter(p)+'.',layout(node),p,'La colonne '+letters[p[0]]+' croise la ligne '+(p[1]+1)+(node?' au nœud ':' dans la case ')+letter(p)+'.');
 if(k===11)return text('Lis les coordonnées de la case marquée par l’étoile. Écris la lettre suivie du nombre.',[letter(p),letters[p[0]]+' '+(p[1]+1)],'La colonne est '+letters[p[0]]+' et la ligne est '+(p[1]+1)+'.',layout(false,{objects:[{x:p[0],y:p[1],label:'Étoile',icon:'⭐'}]}),'Repère d’abord la lettre de la colonne.');
 if(k===8||k===13)return route('Depuis le départ, suis le code '+code+' et déplace l’explorateur case par case.',layout(false,{start:p,goal:end,showGoal:false}),paths,'Le chemin codé mène à la case '+letter(end)+'.');
 if(k===14)return route('Reproduis exactement le trajet bleu. Code-le avec les flèches.',layout(false,{start:p,goal:end,route:coords}),paths,'Le code est '+code+'.');
 if(k===15){let prefix=paths.slice(0,2),rest=paths.slice(2);return route('Les deux premiers pas sont déjà effectués ('+prefix.map(d=>DN[d]).join(', ')+'). Termine le trajet bleu.',layout(false,{start:coords[2],goal:end,route:coords.slice(2)}),rest,'Les pas manquants sont '+rest.map(d=>DN[d]).join(', ')+'.');}
 if(k===16){let errs=paths.slice();errs[0]=opposite[paths[0]];return route('Ce code commence par un pas incorrect ('+errs.map(d=>DN[d]).join(', ')+'). Efface-le et code le trajet bleu.',layout(false,{start:p,goal:end,route:coords,initial:errs}),paths,'Le premier pas correct est vers le '+DN[paths[0]]+'. Le code complet est '+code+'.');}
 if(k===17)return grid('Sur le plan, repère la bibliothèque marquée par un livre et touche sa case.',layout(false,{objects:[{x:p[0],y:p[1],label:'Bibliothèque',icon:'📚'},{x:r[0],y:r[1],label:'École',icon:'🏫'}]}),p,'La bibliothèque est en '+letter(p)+'.');
 // Itinerary: any path ending at destination, bounded, no obstacles, shortest not mandatory.
 return q('destination','Construis un itinéraire jusqu’au trésor. Plusieurs chemins sont possibles.',{},end,'Ton itinéraire doit rester sur le plan et atteindre '+letter(end)+'.',layout(false,{start:p,goal:end,showGoal:true}),'Le trésor est visible ; utilise les flèches et évite de sortir du plan.');}
 if(k>=19&&k<=36){let s=pick(poly),pr=shapeProps[s],angle=adv?rnd(12)*30:rnd(4)*45;
 if(k===23&&rnd(4)===0){let radius=1+rnd(2);return q('compass','Utilise le compas virtuel : ouvre-le à '+radius+' unités, puis trace le cercle de centre O.',{radius},radius,'Un cercle est le contour dont tous les points sont à la même distance du centre O.',{type:'compass',radius},'La pointe du compas reste sur O.');}if(k>=20&&k<=24)return targetShape(['square','rectangle','triangle','circle','rhombus'][k-20]);
 if(k===19||k===34)return targetShape(pick(['square','rectangle','triangle','circle','rhombus','pentagon','hexagon']));
 if(k===25)return targetShape(pick(['pentagon','hexagon','trapezoid']));
 if(k===26){let opts=shuffle([s,'circle','curve','open']),ans=letters[opts.indexOf(s)];return choice('Quel dessin est un polygone, c’est-à-dire une ligne fermée composée de segments ?',opts.map((_,j)=>letters[j]),ans,'La figure '+ans+' est fermée et composée uniquement de segments.',fig(...opts.map((x,j)=>shape(x,letters[j]))));}
 if(k===27||k===28){let mark=k===27?'sides':'vertices';return select('Touche chacun des '+(k===27?'côtés bleus':'sommets rouges')+' du polygone une seule fois.',fig({...shape(s,'A',mark),select:mark}),Array.from({length:pr[0]},(_,j)=>j),'Ce '+shapeNames[s]+' possède '+pr[0]+' côtés et '+pr[1]+' sommets.','Un sommet est un point de rencontre ; un côté est un segment.');}
 if(k===29){let v=rnd(2)?'sommets':'côtés';return number('Combien de '+v+' possède le polygone ?',pr[0],'Le '+shapeNames[s]+' possède '+pr[0]+' côtés et '+pr[1]+' sommets.',fig(shape(s,'A',v==='sommets'?'vertices':'sides')));}
 if(k===30||k===31||k===32){s=k===30?'square':k===31?'rectangle':pick(['triangle','righttriangle']);let props=shapeProps[s],opts=k===30?['4 côtés égaux et 4 angles droits','2 côtés seulement','3 côtés égaux']:k===31?['4 angles droits et côtés opposés de même longueur','4 angles aigus','3 côtés']:['3 côtés et 3 sommets','4 côtés et 4 sommets','Aucun sommet'];return choice('Choisis la propriété toujours vraie de cette famille : '+shapeNames[s]+'.',opts,opts[0],opts[0]+'.',fig(shape(s,'A','vertices',angle)));}
 if(k===33){let a=rnd(2)?'circle':'disk';return choice('Ce dessin représente-t-il seulement le contour, ou toute la surface délimitée ?', ['cercle','disque'],shapeNames[a],a==='circle'?'Le cercle est le contour.':'Le disque comprend le cercle et tout son intérieur.',fig(shape(a,'A','',0)));}
 if(k===35){let opts=shuffle(['square','rectangle','rhombus','triangle']),ans=opts.map((s,j)=>shapeProps[s][2]===4?letters[j]:null).filter(Boolean);return q('multi','Sélectionne toutes les figures qui ont quatre angles droits.',{options:opts.map((_,j)=>letters[j])},ans,'Le carré et le rectangle ont quatre angles droits, quelle que soit leur orientation.',fig(...opts.map((s,j)=>shape(s,letters[j]))),'Vérifie avec l’angle droit, pas avec l’orientation.');}
 return text('Écris le nom le plus précis de la figure qui a '+pr[0]+' côtés, '+pr[1]+' sommets'+(pr[2]?', et '+pr[2]+' angle'+(pr[2]>1?'s':'')+' droit'+(pr[2]>1?'s':''):'')+'. Observe le dessin.',[shapeNames[s],'un '+shapeNames[s],...(s==='righttriangle'?['triangle']:[])], 'Cette figure est un '+shapeNames[s]+'.',fig(shape(s)),'Vérifie les propriétés puis écris son nom.');}
 if(k>=37&&k<=60){let a=[1,1],b=[sz-2,1],c=[sz-2,sz-2],d=[1,sz-2],len=2+rnd(adv?4:3),p=coord(),r=distinct(p);
 if(k===37)return grid('Place le point '+letter(p)+' sur le quadrillage de nœuds.',layout(true),p,'Un point indique une position exacte : '+letter(p)+'.');
 if(k===38||k===39||k===40||k===41){let s=k===38?pick(['line','curve','broken']):k===39?pick(['line','curve','broken']):k===40?pick(['open','closed']):'segment';let labels=k===40?['ouverte','fermée']:k===41?['segment','droite','courbe']:['droite','ligne courbe','ligne brisée'],ans=k===40?s==='open'?'ouverte':'fermée':shapeNames[s];return choice('Nomme correctement la ligne représentée.',labels,ans,'Il s’agit de '+ans+'.',fig(shape(s,'A','',0)));}
 if(k===42||k===43||k===47){let x=1,y=1+rnd(sz-2);if(k===47)len=1+rnd(sz-2);let e=[x+Math.min(len,sz-1-x),y],st=[x,y];if(k!==47){st=coord();e=distinct(st);x=st[0];y=st[1];}return trace(k===47?'À l’aide de la règle virtuelle, trace un segment de '+(e[0]-x)+' cm à droite du point A.':'Relie précisément le point A au point B avec la règle virtuelle.',layout(true,{points:[{x,y,label:'A'},...(k===47?[]:[{x:e[0],y:e[1],label:'B'}])],instrument:'ruler',scale:1,showRuler:true}),[st,e],k===47?'Le segment mesure '+(e[0]-x)+' unités de la règle virtuelle.':'Le segment relie précisément les deux extrémités.','Un intervalle de la grille représente 1 cm virtuel ; l’écran n’est pas calibré en centimètres physiques.');}
 if(k===44||k===45){let aligned=rnd(2)===0,pts=[{x:0,y:1,label:'A'},{x:2,y:1,label:'B'},{x:sz-1,y:aligned?1:2,label:'C'}];return choice('Les trois points sont-ils alignés ?'+(k===45?' Ajuste la règle pour vérifier.':''),['Oui','Non'],aligned?'Oui':'Non',aligned?'Les trois points appartiennent à la même droite.':'Le point C n’appartient pas à la droite qui passe par A et B.',layout(true,{points:pts,instrument:'ruler',showRuler:true}),'Un bord de la règle doit passer par chacun des trois points.');}
 if(k===46){let n=1+rnd(sz-2);return number('Mesure ce segment avec la règle graduée virtuelle. Combien de centimètres virtuels mesure-t-il ?',n,'Le segment va de 0 à '+n+' : il mesure '+n+' cm virtuels.',{type:'measure',length:n,offset:rnd(3)},'Lis la différence entre graduation finale et graduation de départ.');}
 if(k>=48&&k<=51){let orientation=pick(adv?[0,30,45,60,90,120,135,180,225,270]:[0,45,90,135,180,225,270]),a=k===48||k===50?pick([45,60,90,120,135]):90,vis={type:'angle',angle:a,orientation,instrument:'square'};if(k===50&&rnd(2)===0)return choice('Après avoir vérifié avec l’équerre, quel est le type de cet angle ?', ['aigu','droit','obtus'],a===90?'droit':a<90?'aigu':'obtus',a===90?'L’angle est droit.':a<90?'L’angle est plus petit qu’un angle droit : il est aigu.':'L’angle est plus grand qu’un angle droit : il est obtus.',vis,'Compare l’ouverture avec l’angle droit de l’équerre.');if(k===48||k===50)return choice('L’angle bleu est-il un angle droit ? Utilise l’équerre virtuelle.',['Oui','Non'],a===90?'Oui':'Non',a===90?'Les deux côtés coïncident avec l’équerre : c’est un angle droit.':'Les côtés ne coïncident pas avec les deux bords de l’équerre.',vis,'Tourne l’équerre pour aligner son bord bleu sur un côté.');return q('angle',k===49?'Tourne l’équerre pour aligner son côté bleu avec le rayon bleu.':'Aligne l’équerre sur le rayon bleu puis trace l’autre côté de l’angle droit.',{target:orientation},orientation,'L’équerre est alignée à '+orientation+'° ; ses deux bords forment exactement un angle droit.',{...vis,hideSecond:k===51},'Ajuste l’orientation puis, pour le tracé, touche « Tracer le bord perpendiculaire ».');}
 if(k===55||k===56){let radius=1+rnd(adv?3:2);return q('compass','Ouvre le compas virtuel à '+radius+' unités et trace le cercle de centre O.',{radius},radius,'Tous les points du cercle sont à '+radius+' unités du centre O.',{type:'compass',radius},'Le rayon est la distance du centre au tracé circulaire.');}
 if(k===52||k===53||k===54||k===57||k===58||k===59||k===60){let rect=k===53,tri=k===54,pts=tri?[a,b,c,a]:[a,b,rect?[sz-2,2]:c,rect?[1,2]:d,a],known=k===58?pts.slice(0,2):[];
 if(k===60){let alts=['Relie A à B, B à C, C à D et D à A','Relie A à B B à C C à D D à A','A B C D A','A-B-C-D-A'];return q('adult','Rédige un programme de construction pour la figure. Un adulte vérifiera la précision et l’ordre de tes étapes.',{},alts,'Exemple possible : relie A à B, B à C, C à D, puis D à A. Une autre formulation précise convient.',layout(true,{points:pts.slice(0,-1).map((p,j)=>({x:p[0],y:p[1],label:letters[j]})),route:pts,instrument:'ruler'}),'Nomme les sommets, indique l’ordre des segments et précise comment fermer la figure.');}
 return trace(k===52?'Construis le carré en reliant les quatre sommets. Ferme la figure.':k===53?'Construis le rectangle en reliant les quatre sommets. Ferme la figure.':k===54?'Construis le triangle en reliant les trois sommets. Ferme la figure.':k===57?'Reproduis le modèle pointillé de la figure sur le même quadrillage.':k===58?'Complète la figure dont le premier côté est déjà tracé.':'Suis le programme : relie A à B, B à C, C à D, puis D à A.',layout(true,{points:pts.slice(0,-1).map((p,j)=>({x:p[0],y:p[1],label:letters[j]})),model:k===57?pts:undefined,route:known,instrument:'ruler',showRuler:true}),k===58?pts.slice(1):pts,'La figure se ferme quand on revient au point A ; chaque segment relie deux sommets.', 'Suis l’ordre des sommets sans déplacer les points.');}
 }
 if(k>=61&&k<=72){let axis=k===68?'vertical':k===69?'horizontal':k===70?'diagonal':pick(['vertical','horizontal']),s=sz%2?sz:sz+1,mid=(s-1)/2,reflect=p=>axis==='vertical'?[2*mid-p[0],p[1]]:axis==='horizontal'?[p[0],2*mid-p[1]]:[p[1],p[0]],left=axis==='vertical'?[[0,0],[1,1],[0,2]]:axis==='horizontal'?[[0,0],[1,1],[2,0]]:[[1,0],[2,0],[2,1]],delta=rnd(2);left=left.map(([x,y])=>axis==='vertical'?[x,y+delta]:axis==='horizontal'?[x+delta,y]:[x+delta,y+delta]);let right=left.map(reflect),bad=right.map(p=>p.slice());bad[0]=axis==='vertical'?[bad[0][0],(bad[0][1]+1)%s]:axis==='horizontal'?[(bad[0][0]+1)%s,bad[0][1]]:[bad[0][0],(bad[0][1]+1)%s];
 let vis={type:'symmetry',size:s,axis,source:left,reflection:right};if([62,63,65].includes(k)){let yes=rnd(2)===0;return choice(k===63?'Le reflet comporte-t-il une erreur par rapport à l’axe rouge ?':'Les deux moitiés se superposeraient-elles exactement si on pliait sur l’axe rouge ?', ['Oui','Non'],k===63?(yes?'Non':'Oui'):(yes?'Oui':'Non'),yes?'Chaque point a son reflet à la même distance de l’axe.':'Un point n’a pas son reflet à la même distance de l’axe.',{...vis,shown:yes?right:bad,fold:true},'Utilise « Superposer par pliage » pour examiner les deux moitiés.');}
 if(k===64){let options=['vertical','horizontal','diagonal'];return choice('Quel est l’axe rouge représenté sur ce quadrillage ?',options,axis,'L’axe est '+axis+'.',vis,'Un axe vertical monte, horizontal traverse, oblique est incliné.');}
 if(k===71){let square=rnd(2)===0;return number('Combien d’axes de symétrie possède cette figure ?',square?4:2,square?'Le carré possède quatre axes : deux médiatrices et deux diagonales.':'Le rectangle non carré possède deux axes : ses médiatrices.',fig(shape(square?'square':'rectangle','A','',0)),'Les diagonales d’un rectangle non carré ne sont pas des axes.');}
 return q('symmetry',k===72?'Corrige le reflet : efface le point mal placé puis complète exactement le dessin.':'Complète la figure en plaçant les points symétriques de l’autre côté de l’axe rouge.',{},right,'Chaque point est placé à la même distance de l’axe, du côté opposé.',{...vis,initial:k===72?bad:[]},'Compte les intervalles perpendiculairement à l’axe et reproduis la position.');}
 if(k>=73&&k<=89){let keys=Object.keys(solids),s=k>=74&&k<=79?keys[k-74]:pick(keys),pr=solids[s],vis={type:'solid',solid:s,rotation:[adv?30+rnd(80):25,30+rnd(60)]};
 if(k===73){let isSolid=rnd(2)===1;return choice('Cet objet est-il une figure plane ou un solide en volume ?', ['Figure plane','Solide'],isSolid?'Solide':'Figure plane','Un solide a un volume ; une figure plane n’a que deux dimensions.',isSolid?vis:fig(shape(pick(poly))));}
 if(k>=74&&k<=79||k===87)return choice('Tourne l’objet sur lui-même puis choisis son nom.',Object.values(solidNames),solidNames[s],'Ce solide est '+solidArticle(s)+solidNames[s]+'.',vis,'Observe la forme sous plusieurs angles.');
 if(k===80||k===81||k===82){let feature=k===80?'faces':k===81?'edges':'vertices';return q('solidselect','Tourne le solide et sélectionne '+(feature==='faces'?'chaque face plane':feature==='edges'?'chaque arête droite':'chaque sommet')+'. Si aucun élément de ce type n’existe, indique zéro.',{feature},Array.from({length:pr[feature]},(_,j)=>j),solidNames[s]+' : '+pr[feature]+' '+(feature==='faces'?(pr[feature]>1?'faces planes':'face plane'):feature==='edges'?(pr[feature]>1?'arêtes droites':'arête droite'):(pr[feature]>1?'sommets':'sommet'))+'.',{...vis,feature},'Une surface courbe n’est pas une face plane ; un bord circulaire n’est pas une arête droite.');}
 if(k===83){let f=pick(['faces','edges','vertices']);return number('Fais tourner le solide et indique le nombre de '+{faces:'faces planes',edges:'arêtes droites',vertices:'sommets'}[f]+'.',pr[f],solidNames[s]+' : '+pr.faces+' '+(pr.faces>1?'faces planes':'face plane')+', '+pr.edges+' '+(pr.edges>1?'arêtes droites':'arête droite')+', '+pr.vertices+' '+(pr.vertices>1?'sommets':'sommet')+'.',{...vis,feature:f});}
 if(k===84){let obj=pick(pr.objects);return choice('À quelle forme ressemble cet objet du quotidien : '+obj+' ?',Object.values(solidNames),solidNames[s],'L’objet « '+obj+' » ressemble à '+solidArticle(s)+solidNames[s]+'.',vis,'Imagine sa forme et compare les propriétés.');}
 if(k===85){let cs=shuffle(keys).slice(0,4),yes=cs.filter(x=>solids[x].curved===0);if(!yes.length){cs[0]='cube';yes=['cube'];}return q('multi','Sélectionne tous les solides dépourvus de surface courbe.',{options:cs.map(x=>solidNames[x])},yes.map(x=>solidNames[x]),'Les solides à faces planes uniquement sont ici : '+yes.map(x=>solidNames[x]).join(', ')+'.',{type:'solids',solids:cs},'Distingue les surfaces planes et courbes.');}
 if(k===86)return choice('De quelle forme sont les faces planes de ce solide ?', ['carré','rectangle','disque','triangles et carré','aucune face plane'],pr.face,'Ce solide a '+pr.faces+' face(s) plane(s) : '+pr.face+'.',vis);
 if(k===88||k===89){let good=pick([0,1,2]),options=shuffle([0,1,2,3]);return q('net','Choisis un patron qui se replie en cube, puis lance le pliage virtuel.',{valid:[0,1,2],options},good,'Un patron de cube réunit six carrés et se replie sans superposition. Les carrés alignés en une seule longue bande ne forment pas un cube.',{type:'net',patterns:options},'Imagine les quatre faces latérales, la face du dessus et celle du dessous. Plusieurs patrons sont valides.');}
 }
 if(k>=90&&k<=100){let p0=[0,0],pattern=[[0,0],[1,0],[0,1]],dx=rnd(2),dy=rnd(2),size=adv?6:5;let cells=pattern.map(([x,y])=>[x+dx,y+dy]);if((k===90||k===92)&&rnd(3)===0){let target=[[0,0,0],[1,0,0],[0,1,0]],extra=adv?3:2;for(let j=0;j<extra;j++){let p=pick(target);let zz=target.filter(x=>x[0]===p[0]&&x[1]===p[1]).length;if(zz<3)target.push([p[0],p[1],zz]);else target.push([2,j,0]);}return q('cubeassembly','Reproduis l’assemblage de cubes du modèle. Ajoute les cubes l’un sur l’autre sur les bonnes cases.',{},target,'Le nombre de cubes et la hauteur de chaque pile sont identiques au modèle.',{type:'cubeassembly',size:3,target},'Observe les piles et reproduis-les case par case, à partir du sol.');}if(k===93){let parts=shuffle([0,1,2,3,4,5,6]);return q('tangram','Assemble les sept pièces du tangram en un carré. Choisis une pièce, tourne-la si nécessaire, puis touche le bon emplacement.',{order:parts,angles:parts.map(()=>45*rnd(8))},[0,1,2,3,4,5,6],'Les sept pièces recouvrent exactement le carré : deux grands triangles, un triangle moyen, deux petits triangles, un carré et un parallélogramme.',{type:'tangram',parts},'Compare les tailles et les formes, puis tourne la pièce pour aligner ses côtés.');} if(k===90||k===91||k===92||k===96){let target=k===93?[[1,1,0],[1,1,1]]:k===96?[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]:cells;return q('assembly',k===91?'Décompose le modèle en carreaux unitaires, puis place chacun au bon endroit.':k===93?'Assemble les deux triangles en un carré : sélectionne puis place les deux moitiés.':k===96?'Complète le pavage sans trou ni chevauchement.':'Reproduis l’assemblage en plaçant chaque pièce sur le modèle.',{pieces:target.length},target,'Chaque pièce occupe sa place ; il n’y a ni trou ni chevauchement.',{type:'assembly',size,target,triangle:k===93},'Observe la silhouette, choisis une pièce et pose-la.');}
 if(k===94||k===95){let seq=pick([['square','triangle'],['circle','square','triangle'],['triangle','circle'],['rhombus','square','circle']]),n=adv?7:5,shown=Array.from({length:n},(_,j)=>seq[j%seq.length]),next=seq[n%seq.length];return choice(k===94?'Quel motif faut-il ajouter pour compléter la frise ?':'Quel motif revient à la prochaine position ?', ['carré','triangle','cercle','losange'],shapeNames[next],'La régularité est : '+seq.map(s=>shapeNames[s]).join(', ')+'. Le prochain est '+shapeNames[next]+'.',{type:'frieze',sequence:shown});}
 if(k===97||k===98){let base=[[0,0],[1+rnd(2),0],[0,1+rnd(2)]],double=base.map(p=>p.map(n=>2*n)),src=k===97?base:double,target=k===97?double:base;return q('symmetry',(k===97?'Double':'Divise par deux')+' chaque distance depuis l’origine et place les trois nouveaux points.',{},target,'Les distances entre points '+(k===97?'sont doublées':'sont divisées par deux')+'.',{type:'scale',size,source:src,target},'Garde la forme et multiplie ou divise les distances, pas seulement la position.');}
 if(k===99){let w=2+rnd(3),h=1+rnd(3);return number('Compte les unités tout autour du rectangle. Quel est son périmètre ?',2*(w+h),'Le contour comprend '+w+' + '+h+' + '+w+' + '+h+' = '+2*(w+h)+' unités.',{type:'perimeter',w,h},'Compte uniquement le contour, pas les carreaux intérieurs.');}
 let w=2+rnd(3),h=1+rnd(3),problem=rnd(adv?4:3);if(problem===1){let solid=pick(['cube','cuboid','pyramid']);return number('Le modèle de '+solidNames[solid]+' doit être fabriqué avec une pièce pour chaque face plane. Combien de pièces faut-il ?',solids[solid].faces,'Il faut '+solids[solid].faces+' pièces, une par face plane.',{type:'solid',solid,rotation:[35,40]});}if(problem===2){let n=2+rnd(sz-2);return number('Une ficelle relie les extrémités du segment. Combien d’unités de longueur faut-il ?',n,'Il faut '+n+' unités de ficelle.',{type:'measure',length:n,offset:1});}if(problem===3){return number('Un cadre rectangulaire doit être entouré d’un ruban. Combien d’unités faut-il ?',2*(w+h),'Le ruban mesure '+w+' + '+h+' + '+w+' + '+h+' = '+2*(w+h)+' unités.',{type:'perimeter',w,h});}return number('Une mosaïque rectangulaire contient '+w+' colonnes de '+h+' carreaux. Combien de carreaux faut-il ?',w*h,w+' × '+h+' = '+w*h+' carreaux.',{type:'perimeter',w,h},'Compte les carreaux ou utilise une multiplication.');
 }throw Error('Compétence '+k);}
const levels=[],tasks={},seen=new Set();let serial=0;
function task(k,m,phase,slot,level){for(let tr=0;tr<200000;tr++){let i=++serial,q=make(k,m,i,phase,slot),key=q.prompt.normalize('NFC').toLowerCase();if(seen.has(key))continue;seen.add(key);q={...q,id:'geo-'+k+'-'+m+'-'+i,t:'m056cJ',phase,level,nt:titles[k-1],ok:'Bravo ! '+q.explain};tasks[q.id]=q;return q;}throw Error('Banque épuisée '+k+' '+phase);}
function exemplar(q){const practical={55:'Avec un vrai compas et un adulte, place la pointe sèche sur O et le crayon sur un point A. Garde la même ouverture.',56:'Sur papier, marque deux points O et A. Trace le cercle de centre O qui passe par A, en gardant la pointe du compas sur O.',74:'Avec des carrés de carton identiques, assemble les six faces d’un cube avec un adulte.',75:'Avec six rectangles en carton, assemble un pavé droit. Vérifie que les faces opposées sont de même taille.',79:'Avec un carré et quatre triangles en carton, assemble une pyramide à base carrée. Repère ses cinq sommets.',49:'Utilise une véritable équerre sur papier : vérifie que les deux bords coïncident avec les côtés de l’angle.'}[q.skill];return {t:'teach',title:titles[q.skill-1]+' · Exemple illustré',say:q.prompt+' '+q.explain,html:'<div class="gj-example"><p class="big">'+esc(q.prompt)+'</p><div data-geometry-v="'+esc(q.id)+'"></div><p><strong>Je comprends :</strong> '+esc(q.explain)+'</p>'+(practical?'<div class="gj-practical"><strong>À manipuler en vrai :</strong> '+esc(practical)+'</div>':'')+'</div>',geometryExample:q.id};}
const pool=[2,6,8,10,12,14,18,20,22,26,28,31,33,36,37,43,45,46,47,49,51,52,54,57,59,61,65,66,67,71,72,74,76,80,81,82,83,84,86,90,92,93,94,96,100];
function level(k,m){let s=spec[k-1],mix=m==='s'?pool:[...pool,55,56,60,70,88,89,97,98,99],get=(p,i)=>task(k===101?mix[(i+(p==='guided'?5:p==='practice'?12:p==='remediation'?25:0))%mix.length]:k,m,p,i,k);return {id:ID(k,m),k,mode:m,title:s.title,goal:s.goal,period:s.period,section:s.section,examples:[0,1].map(i=>exemplar(get('example',i))),guided:[0,1,2].map(i=>get('guided',i)),practice:Array.from({length:5},(_,i)=>get('practice',i)),banks:Array.from({length:3},(_,b)=>Array.from({length:10},(_,i)=>get('assessment',b*10+i))),remedy:Array.from({length:5},(_,i)=>get('remediation',i))};}
for(let k=1;k<=101;k++){if(!previousAdvancedOnly.has(k))levels.push(level(k,'s'));levels.push(level(k,'a'));}
// Ajouter après les anciennes banques : les identifiants historiques ne changent pas.
for(const k of [55,56])levels.push(level(k,'s'));
const roots=[1,19,37,61,73,90],prior=k=>{let p=k-1;while(ADV_ONLY.has(p))p--;return p};
const meta=levels.map(l=>{let pre=l.mode==='a'?[ID(ADV_ONLY.has(l.k)?prior(l.k):l.k,'s')]:(roots.includes(l.k)?[]:l.k===101?[18,36,59,87,100].map(k=>ID(k,'s')):[ID(prior(l.k),'s')]);return {id:l.id,track:l.mode,domain:'geo',period:l.period,section:l.section,universe:univers[l.section][0],pre,required:pre.slice(),...(l.mode==='a'?{reason:'Approfondissement facultatif : autonomie et situations variées, sans blocage du parcours scolaire.'}:l.section===3?{reason:'Enrichissement visuel : symétrie préparatoire au CE2.'}:null)}});
const getLevel=id=>levels.find(x=>x.id===id);
const mission=(l,b=0)=>({id:l.id,name:l.title+(l.mode==='a'?' · Avancé':''),sub:l.goal,cls:'pro',badge:univers[l.section][1],mth:true,mathGeometry056J:true,_sp:true,mathContentVersion:VERSION+'-b'+b,steps:JSON.parse(JSON.stringify([...l.examples,...l.guided,...l.practice,...l.banks[b]]))});
function install(M){for(const l of levels)if(!M.some(x=>x.id===l.id))M.push(mission(l));}
function prepare(m,s){let l=getLevel(m.id);if(!l)return;let r=root.MRMATH056B?.peek(s,m.id),last=r?.active?.contentVersion||r?.last?.contentVersion,n=Number(last?.match(/-b([0-2])$/)?.[1]);Object.assign(m,mission(l,Number.isInteger(n)?(n+1)%3:0));}
const old={'g-fig':19,'g-cot':27,'g-cpt':29,'g-qua':30,'g-sol':73,'lab-1':8,'es-ori':2,'g-seg':41,'ge-1':57,'lab-2':13,'g-dep':13,'g-ang':48,'ge-3':52,'m056e-triangle':54,'lab-3':14,'prg-1':59,'m056e-circle':23,'prg-2':59,'g-fsa':83,'g-dev':88,'lab-bil':18,'ge-fin':101,'pav-1':96,'pav-2':94,'g-sym':61,'g-spt':66,'g-cer':56,'g-per':99,'pav-3':96,'pav-bil':96};
const oldAdv=new Set(['pav-1','pav-2','g-sym','g-spt','g-cer','g-per','pav-3','pav-bil','g-dev']);
const target=id=>old[id]?ID(old[id],oldAdv.has(id)||ADV_ONLY.has(old[id])?'a':'s'):null;
function plan(base){return [...base.map(x=>target(x.id)?{...x,archived:true}:x.id==='g-mil'?{...x,section:2,universe:univers[2][0]}:x.id==='g-air'?{...x,section:5,universe:univers[5][0]}:x),...meta].sort((a,b)=>a.period-b.period)}
function historical(s,id){return Object.keys(old).some(k=>id===target(k)&&(s[k]||root.MRMATH056B?.peek(s,k)?.certified))}
function prereqSatisfied(s,id){let t=target(id);return !!root.MRMATH056B?.peek(s,t||id)?.certified;}
root.MRMATHGEOMETRY056J_DATA={VERSION,ID,spec,levels,tasks,meta,getLevel,install,prepare,plan,target,historical,prereqSatisfied,old,norm,shapeProps,shapeNames,solidNames,solids,ADV_ONLY,univers,section,DIR,DN};
})(typeof window==='undefined'?globalThis:window);
