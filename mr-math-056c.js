/* MR-MATH-056C — variantes de supports mathématiques CE1.
 * Chaque entrée remplace une occurrence strictement dupliquée, à l'index
 * d'origine. Les données structurées produisent le visuel et le corrigé.
 * Les cours, les étapes, les clés de progression et les acquis restent en place.
 */
(function(root){
'use strict';
const patches={},cases=[];
// Signatures des supports d'origine, sans champs de compétence ni feedback.
const signatures={"lab-bil:1":"afee38e5","lab-bil:2":"f2264aeb","lab-bil:3":"8e45e1fe","lab-bil:4":"e583f5c2","lab-bil:5":"7784746c","lab-bil:6":"8f11492a","lab-bil:7":"3b1e0c49","lab-bil:8":"d479581b","lab-bil:9":"95fabfbb","lab-bil:10":"a4f8989e","lab-bil:11":"2b8449e2","lab-bil:12":"fb92057a","lab-bil:13":"cd679d7b","lab-bil:14":"4fc7c695","pav-bil:1":"4d707c1d","pav-bil:2":"731050b2","pav-bil:3":"e3a8d6bc","pav-bil:4":"f4ad8730","pav-bil:5":"6b054ddd","pav-bil:6":"3f092394","pav-bil:7":"9b7b5816","pav-bil:8":"1898066b","pav-bil:9":"906d1ac5","pav-bil:10":"27ebc849","pav-bil:11":"b46e86e7","pav-bil:12":"d3da16d2","pav-bil:13":"5635afb3","pav-bil:14":"d55456ef","pt-bil:1":"64269989","pt-bil:2":"6baf627c","pt-bil:3":"cacc9d06","pt-bil:4":"4977478f","pt-bil:5":"1a9912d8","pt-bil:6":"682aa51f","pt-bil:7":"22b5fbe9","pt-bil:8":"1373fea8","pt-bil:9":"c4cfa420","pt-bil:10":"520106fa","pt-bil:11":"30d69e9f","pt-bil:12":"b521e3ac","pt-bil:13":"d0e49e74","pt-bil:14":"9e42fd67","he-bil:1":"477c73f","he-bil:2":"242c6ea6","he-bil:3":"6735411f","he-bil:4":"2dee6440","he-bil:5":"c197bf37","he-bil:6":"5c030a8d","he-bil:7":"6f9e84fa","he-bil:8":"f680b664","he-bil:9":"c283f286","he-bil:10":"5de8f4eb","he-bil:11":"97ca038c","he-bil:13":"c371bc27","he-bil:12":"76aeeab6","he-bil:14":"7ab6ae68","sui-bil:6":"27d9b182","n-s1:11":"edea3ab9","c-10:10":"145624a3","c-10:11":"b16fa457","c-10:12":"57d1324","c-10:13":"5261bc6","c-10:14":"56e62ada","c-10:15":"5b9f8408","g-seg:3":"ed7f8a4b","g-seg:4":"d40a4dd2","g-seg:5":"ed7f8a4b","g-seg:7":"ed7f8a4b","g-seg:8":"3bf66b13","g-seg:11":"81dc816d","g-seg:12":"37a94f4","g-seg:13":"81dc816d","g-seg:14":"37a94f4","g-seg:15":"81dc816d","g-reg:4":"c8350f0a","g-reg:9":"6572647c","g-reg:15":"cc8b417e","g-per:7":"58a2d249","g-per:10":"9c2ea4c3","g-per:13":"2d2867fe","g-per:15":"ce75be18","g-air:6":"41c8590a","g-air:10":"ac20e080","g-air:14":"a5402d60","g-fsa:13":"1eab4d43","g-fsa:14":"198e72fc","g-fsa:15":"fbb4c40","g-ang:6":"3473f110","dv-3:9":"9d16452a","dv-3:10":"8b1e5a2f","dv-3:11":"5ea2d218","dv-4:8":"6d5521de","c-t:15":"1b9719be","c-t:12":"6b2c0394","c-t:7":"4724fe7e","c-t:10":"6d858b70","c-t:6":"69490627","as-56:2":"14c18b4f","g-air:13":"9be4b3dd","p-tmp:12":"4a7b147e","p-dbm:7":"5698e89d","p-dbm:12":"33c2be52","n-c999:11":"fba25eaf","fh-eg:11":"89cc2ba6","fh-eg:15":"3b4475cd","fh-col:24":"cd5e2243"};
const signature=s=>{let v=JSON.stringify([s.t,s.q,s.opts,s.ans,s.pic,s.vis,s.pairs]);let h=2166136261;for(let i=0;i<v.length;i++)h=Math.imul(h^v.charCodeAt(i),16777619);return(h>>>0).toString(16)};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(w,h,body,label='Figure mathématique')=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="display:block;max-width:280px;margin:8px auto" role="img" aria-label="${esc(label)}">${body}</svg>`;
const text=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="#24324d">${esc(v)}</text>`;
const line=(a,b,extra='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2459e6" stroke-width="3" ${extra}/>`;
function choice(q,answer,others,ok,ko,pic,rotation=0){
 const base=[String(answer),...others.map(String)];if(new Set(base).size!==base.length)throw Error('Options non distinctes : '+q);
 const r=rotation%base.length,opts=base.slice(r).concat(base.slice(0,r));
 return {t:'choice',q,opts,ans:opts.indexOf(String(answer)),ok,ko,...(pic?{pic}:{})};
}
function num(q,ans,ok,hint,vis,lead){return {t:'num',q,ans,ok,hint,...(vis?{vis}:{}),lead:lead||'Calcule'}}
function put(id,i,src,step,meta){if(!patches[id])patches[id]={};if(patches[id][i])throw Error('Index en double');patches[id][i]={src,step};cases.push({id,i,step,...meta});}
const letters='ABCDE';
const DIR={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]};
function maze(rows){
 const n=rows.length,w=rows[0].length;
 let start,end;rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='S')start=[x,y];if(v==='E')end=[x,y]}));
 if(!start||!end||rows.some(r=>r.length!==w))throw Error('Labyrinthe invalide');
 const cell=(x,y)=>rows[y]?.[x],coord=([x,y])=>letters[x]+(y+1),qs=[[...start,0]],seen=new Set([start.join(',')]);let dist;
 while(qs.length){const [x,y,d]=qs.shift();if(x===end[0]&&y===end[1]){dist=d;break}for(const [dx,dy] of Object.values(DIR)){const a=x+dx,b=y+dy,k=a+','+b;if(cell(a,b)&&cell(a,b)!=='#'&&!seen.has(k)){seen.add(k);qs.push([a,b,d+1])}}}
 if(!Number.isInteger(dist))throw Error('Sortie inaccessible');
 const run=(moves)=>{let [x,y]=start;for(const m of moves){const [dx,dy]=DIR[m],a=x+dx,b=y+dy;if(!cell(a,b))return {blocked:'bord'};if(cell(a,b)==='#')return {blocked:'mur'};x=a;y=b}return {at:coord([x,y]),exit:x===end[0]&&y===end[1]}};
 const sz=30,p=22;
 let b='';for(let x=0;x<w;x++)b+=text(p+x*sz+sz/2,15,letters[x]);for(let y=0;y<n;y++){b+=text(10,p+y*sz+sz/2+4,y+1);for(let x=0;x<w;x++){let v=cell(x,y),xx=p+x*sz,yy=p+y*sz;b+=`<rect x="${xx}" y="${yy}" width="${sz}" height="${sz}" rx="2" fill="${v==='#'?'#26354e':'#eef4ff'}" stroke="#acbad1"/>`;if(v==='S'||v==='E')b+=`<text x="${xx+sz/2}" y="${yy+sz/2+6}" text-anchor="middle" font-size="20">${v==='S'?'🐸':'🏁'}</text>`}}
 return {start:coord(start),end:coord(end),dist,run,pic:svg(p+w*sz+2,p+n*sz+2,b,'Plan quadrillé avec murs, départ et sortie')};
}
const lab=[
 [['.S...','.##..','...#.','.#...','...E.'],'end'],
 [['S..#.','##.#.','...#.','.###.','....E'],'dist'],
 [['.....','..S#.','.#...','...#.','E....'],'start'],
 [['E....','##.#.','...#.','.#...','.S...'],'end'],
 [['..S..','###..','.....','..###','E....'],'dist'],
 [['...E.','..#..','.....','.S#..','.....'],'start'],
 [['....S','..#..','..#..','...E.','.....'],'end'],
 [['S#...','.#.#.','...#.','##.#.','....E'],'dist'],
 [['.....','S....','.....','..#..','...E.'],'path',['→','→','↓']],
 [['.....','..S..','.....','...#.','E....'],'path',['←','↓','↓','←']],
 [['..E..','.....','...S.','.....','.#...'],'path',['↑','←','←','↓','↓']],
 [['.....','.#...','...S.','.....','E....'],'path',['↓','→','↑','↑','←']],
 [['...E.','.....','.S...','.....','..#..'],'path',['→','↑','→','↑']],
 [['.....','S.#..','.....','.....','....E'],'blocked',['→','→','↓']]
];
lab.forEach(([rows,kind,moves],j)=>{
 const m=maze(rows),i=j+1,all=rows.flatMap((r,y)=>[...r].map((v,x)=>v!=='#'?letters[x]+(y+1):null).filter(Boolean));
 let q,answer,others,ok,src;const ko='Repère les lettres et les nombres de la grille. Avance d’une case à la fois sans traverser les murs.';
 if(kind==='end'||kind==='start'){q=kind==='end'?'Quelle case contient la sortie 🏁 ?':'Dans quelle case se trouve Craplave 🐸 au départ ?';answer=m[kind];others=all.filter(v=>v!==answer).slice(-2);ok='Oui : '+(kind==='end'?'la sortie se trouve':'le départ se trouve')+' en '+answer+'.';src=kind==='end'?'Quelle case porte la sortie 🏁 ?':'Quelle case porte Craplave 🐸 au départ ?'}
 else if(kind==='dist'){q='Combien de déplacements faut-il au minimum pour atteindre la sortie ?';answer=m.dist;others=[answer-1,answer+2];ok='Oui : le trajet le plus court compte '+answer+' déplacements. On ne compte pas la case de départ.';src='Combien de pas pour aller à la sortie par le chemin le plus court ?'}
 else if(kind==='path'){const r=m.run(moves);if(!r.at)throw Error('Chemin variant bloqué');q='Craplave suit les flèches '+moves.join(' ')+' depuis 🐸. Dans quelle case arrive-t-il ?';answer=r.at;others=all.filter(v=>v!==answer).slice(-2);ok='Oui : en suivant les '+moves.length+' flèches, il arrive en '+answer+'.';src=null}
 else{if(m.run(moves).blocked!=='mur')throw Error('Obstacle attendu');q='Craplave tente le trajet '+moves.join(' ')+'. Que se passe-t-il ?';answer='Il rencontre un mur.';others=['Il atteint la sortie.','Il sort de la grille.'];ok='Oui : la deuxième flèche le mène sur un mur. Il doit choisir un autre trajet.';src=null}
 put('lab-bil',i,src,choice(q,answer,others,ok,ko,m.pic,j),{kind:'maze',rows,mode:kind,moves,answer});
});
// Pavages : les chiffres et les motifs sont déduits du support, avec une case « ? » explicite.
const COLOR={B:'#4c7dff',J:'#ffd45c',V:'#54bb82',X:'#a4c2ff','?':'#f7f9fd'};
const NAMES={B:'bleu',J:'jaune',V:'vert'};
function tiles(rows){
 let b='',w=Math.max(...rows.map(r=>r.length)),n=rows.length,sz=Math.min(30,260/w);
 rows.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='.')return;let xx=x*sz+3,yy=y*sz+3;b+=`<rect x="${xx}" y="${yy}" width="${sz}" height="${sz}" fill="${COLOR[v]||COLOR.X}" stroke="#fff" stroke-width="2"/>`;if(v==='?')b+=text(xx+sz/2,yy+sz/2+4,'?')}));
 return svg(w*sz+6,n*sz+6,b,'Pavage de carreaux');
}
const shapes=[
 ['XXXXX','XXXXX','XXXXX','XXXXX'],['XXXX','XXXX','XXXX','XXXX','XXXX'],
 ['XXX.','XXXX','..XX'],['.XXX','XX..','XX..','XXX.'],['XXXX','XX.X','X.XX']
];
shapes.forEach((rows,j)=>{
 let count=rows.join('').replace(/\./g,'').length,fill=j===4,missing=rows.length*Math.max(...rows.map(r=>r.length))-count,answer=fill?missing:count;
 let q=fill?'Combien de carreaux manque-t-il pour compléter le rectangle ?':'Combien de carreaux compte cette figure ?';
 put('pav-bil',j+1,null,choice(q,answer,[answer-1,answer+2],fill?'Oui : il manque '+missing+' carreaux.':'Oui : il y a '+count+' carreaux.','Compte les carreaux ligne par ligne.',tiles(rows),j),{kind:'tiles',rows,mode:fill?'missing':'count',answer});
});
const colored=[['BJBJ','JBBJ','JBJB'],['BBJVJ','JBVBB','VJBBJ'],['JJVJ','VJJB','BJVJ','JBBV'],['VBBV','BVBJ','JVBV','BBJV']];
colored.forEach((rows,j)=>{let c=j%2?'B':'J',answer=[...rows.join('')].filter(x=>x===c).length;
 put('pav-bil',6+j,null,choice('Combien de carreaux '+(c==='B'?'bleus':'jaunes')+' contient ce pavage ?',answer,[answer-1,answer+1],'Oui : '+answer+' carreaux '+(c==='B'?'bleus':'jaunes')+'.','Compte uniquement la couleur demandée.',tiles(rows),j),{kind:'tiles',rows,mode:'color',color:c,answer});
});
[['BJV','BJV BJV B?V'.replace(/ /g,'')],['JVB','JVB JV? JVB'.replace(/ /g,'')]].forEach(([pattern,row],j)=>{const pos=row.indexOf('?'),answer=pattern[pos%pattern.length];
 if([...row].some((v,i)=>v!=='?'&&v!==pattern[i%pattern.length]))throw Error('motif faux');
 put('pav-bil',10+j,null,choice('Quelle couleur complète le motif répété à la place du « ? » ?',NAMES[answer],Object.keys(NAMES).filter(x=>x!==answer).map(x=>NAMES[x]),'Oui : le motif '+[...pattern].map(x=>NAMES[x]).join(', ')+' se répète.','Repère les trois couleurs qui se répètent.',tiles([row]),j),{kind:'pattern',pattern,row,answer});
});
[[4,7,'Une terrasse possède quatre rangées de sept dalles. Combien de dalles faut-il ?','mul'],[24,4,'Une mosaïque utilise 24 carreaux. On place 4 carreaux par rangée. Combien de rangées complètes obtient-on ?','div'],[35,5,'Il faut ranger 35 carreaux dans des paquets de 5. Combien de paquets complets peut-on préparer ?','div']].forEach(([a,b,q,mode],j)=>{let ans=mode==='mul'?a*b:a/b;put('pav-bil',12+j,null,choice(q,ans,[ans+1,ans+2],'Oui : '+a+(mode==='mul'?' × ':' ÷ ')+b+' = '+ans+'.','Repère le nombre de groupes et le nombre dans chaque groupe.',null,j),{kind:'arith',a,b,op:mode==='mul'?'*':'/',answer:ans})});
// Tableaux nouveaux : objets empruntés, prix d'une boutique, inscriptions sportives.
function table(headers,rows){return '<table style="border-collapse:collapse;margin:8px auto;max-width:100%;width:auto;font-size:.95rem" aria-label="Tableau des données"><thead><tr>'+headers.map(h=>'<th scope="col" style="border:1px solid #8da5cc;background:#e1ebff;padding:5px">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row" style="border:1px solid #8da5cc;padding:5px;text-align:left">'+esc(x)+'</th>':'<td style="border:1px solid #8da5cc;padding:5px;text-align:center">'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
const days=['lundi','mardi','mercredi','jeudi','vendredi'],amount=[18,11,23,15,27],dayPic=table(['Jour','Livres empruntés'],days.map((d,i)=>[d,amount[i]]));
const dq=[
 ['Combien de livres ont été empruntés lundi ?',amount[0],[amount[1],amount[3]],'Lis la ligne du lundi.','at',[0]],
 ['Combien de livres ont été empruntés jeudi ?',amount[3],[amount[2],amount[0]],'Lis la ligne du jeudi.','at',[3]],
 ['Quel jour a-t-on emprunté le moins de livres ?',days[amount.indexOf(Math.min(...amount))],['jeudi','lundi'],'Compare tous les nombres de la colonne.','min',[]],
 ['Combien de livres de plus a-t-on empruntés vendredi que mercredi ?',amount[4]-amount[2],[amount[4]+amount[2],amount[4]-amount[1]],'Calcule 27 moins 23.','diff',[4,2]],
 ['Combien de livres a-t-on empruntés en tout mardi et mercredi ?',amount[1]+amount[2],[amount[2]-amount[1],amount[0]+amount[2]],'Additionne les deux nombres des jours demandés.','sum',[1,2]],
 ['Combien de livres a-t-on empruntés en tout jeudi et vendredi ?',amount[3]+amount[4],[amount[4]-amount[3],amount[3]+amount[2]],'Additionne 15 et 27.','sum',[3,4]],
 ['Quel est l’écart entre le nombre de livres empruntés le lundi et celui du jeudi ?',amount[0]-amount[3],[amount[0]+amount[3],amount[2]-amount[3]],'Soustrais le plus petit nombre au plus grand.','diff',[0,3]]
];
dq.forEach(([q,a,o,h,mode,args],j)=>put('pt-bil',j+1,null,choice(q,a,o,'Oui : '+a+(mode==='min'?'.':' livres.'),h,dayPic,j),{kind:'table',values:amount,labels:days,mode,args,answer:a}));
const prices=[2,4,3,5],articles=['crayon','cahier','colle','trousse'],shop=table(['Article','Prix'],articles.map((a,i)=>[a,prices[i]+' €']));
[
 ['Quel prix faut-il payer pour deux cahiers ?',prices[1]*2,[6,7],'Deux fois le prix du cahier.','mul',[1,2]],
 ['Combien coûtent trois crayons ?',prices[0]*3,[4,8],'Multiplie le prix du crayon par 3.','mul',[0,3]],
 ['J’achète une colle et une trousse. Combien dois-je payer ?',prices[2]+prices[3],[7,9],'Additionne les deux prix.','sum',[2,3]],
 ['Je paie une trousse avec un billet de 10 €. Quelle monnaie doit-on me rendre ?',10-prices[3],[4,6],'Calcule 10 moins le prix de la trousse.','change',[10,3]],
 ['Quel article a le prix le plus élevé ?',articles[prices.indexOf(Math.max(...prices))],['cahier','colle'],'Compare les quatre prix.','max',[]]
].forEach(([q,a,o,h,mode,args],j)=>put('pt-bil',8+j,null,choice(q,typeof a==='number'?a+' €':a,o.map(x=>typeof x==='number'?x+' €':x),'Oui : '+(typeof a==='number'?a+' €': 'la '+a)+'.',h,shop,j),{kind:'table',values:prices,labels:articles,mode,args,answer:a}));
const clubs=[['Danse',12,7],['Handball',9,13],['Judo',8,11]],clubPic=table(['Activité','Filles','Garçons'],clubs);
[[13,'Combien de filles sont inscrites au handball ?',1,1],[14,'Combien de garçons sont inscrits au judo ?',2,2]].forEach(([i,q,r,c],j)=>{const a=clubs[r][c];put('pt-bil',i,null,choice(q,a,[clubs[0][1],clubs[1][2]],'Oui : '+a+' enfants.','Lis la ligne de l’activité et la colonne demandée.',clubPic,j),{kind:'double',rows:clubs,r,c,answer:a})});
// Heure : supports de lecture distincts, calculs de durées en minutes.
function digital(h,m){return '<div style="text-align:center;margin:8px 0"><span style="display:inline-block;background:#1f2a44;color:#7dffb0;font-family:monospace;font-size:2rem;padding:6px 12px;border-radius:10px">'+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+'</span></div>'}
function time(h,m){return h+' h'+(m?' '+String(m).padStart(2,'0'):'')}
function he(i,q,a,o,h,k,meta,pic){put('he-bil',i,null,choice(q,a,o,'Oui : '+a+'.',h,pic,k),meta)}
he(1,'L’école ouvre à 8 h 20. À quel moment de la journée ?', 'Le matin',['Le soir','La nuit'],'8 h 20 est avant midi.',0,{kind:'dayPart',hour:8,answer:'Le matin'});
he(2,'Le soleil disparaît à 20 h. À quel moment de la journée ?', 'Le soir',['Le matin','À midi'],'20 h correspond au soir.',1,{kind:'dayPart',hour:20,answer:'Le soir'});
he(3,'Il est 16 h. Comment dire cette heure dans l’après-midi ?', '4 h de l’après-midi',['6 h de l’après-midi','4 h du matin'],'Retire 12 à 16.',2,{kind:'hour12',hour:16,answer:4});
const pairs=[{l:'7 h 30',r:'Le matin'},{l:'13 h',r:'Le début d’après-midi'},{l:'18 h 30',r:'Le soir'},{l:'23 h 30',r:'La nuit'}];
put('he-bil',4,null,{t:'match',q:'Relie chaque horaire au moment de la journée.',pairs},{kind:'dayMatch',pairs});
[[5,7,45],[6,18,20]].forEach(([i,h,m],j)=>he(i,'Quelle heure indique cette horloge numérique ?',time(h,m),[time(h,m===45?15:40),time(h+1,m)],'Lis les deux chiffres des heures puis ceux des minutes.',j,{kind:'digital',hour:h,minute:m,answer:time(h,m)},digital(h,m)));
he(7,'Sur cette horloge, combien de minutes se sont écoulées depuis l’heure pile ?', '35 minutes',['14 minutes','53 minutes'],'Les minutes sont indiquées après les deux-points.',0,{kind:'minute',hour:14,minute:35,answer:35},digital(14,35));
he(8,'Combien d’heures y a-t-il dans deux jours entiers ?', '48 heures',['24 heures','36 heures'],'Un jour dure 24 heures. Additionne deux jours.',1,{kind:'arith',a:24,b:2,op:'*',answer:48});
he(9,'Combien de minutes durent trois quarts d’heure ?', '45 minutes',['30 minutes','60 minutes'],'Un quart d’heure dure 15 minutes.',2,{kind:'arith',a:15,b:3,op:'*',answer:45});
he(10,'Quelle unité convient pour mesurer la durée d’une course de 100 mètres ?', 'La seconde',['Le jour','L’année'],'Une course de 100 mètres dure très peu de temps.',0,{kind:'unit',answer:'La seconde'});
function hm(minutes){return time(Math.floor(minutes/60)%24,minutes%60)}
[[11,8*60+30,120,'Une visite commence à 8 h 30 et dure 2 h. À quelle heure se termine-t-elle ?'],[13,17*60+40,25,'Le cours de musique commence à 17 h 40 et dure 25 min. À quelle heure finit-il ?']].forEach(([i,a,b,q],j)=>he(i,q,hm(a+b),[hm(a+b-10),hm(a+b+10)],'Ajoute la durée à l’heure de début, en passant à l’heure suivante si besoin.',j,{kind:'timeEnd',start:a,duration:b,answer:a+b}));
[[12,13*60,17*60+30,'Combien de temps s’écoule de 13 h à 17 h 30 ?'],[14,9*60+15,10*60,'Combien de temps dure un trajet de 9 h 15 à 10 h ?']].forEach(([i,a,b,q],j)=>{let d=b-a,fmt=n=>n>=60?Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':''):n+' min';he(i,q,fmt(d),[fmt(d-15),fmt(d+15)],'Compte les heures entières puis les minutes restantes.',j,{kind:'duration',start:a,end:b,answer:d})});
// Suite différente : motif ternaire avec objets et positions nouvelles.
put('sui-bil',6,'Que vient-il après ? 🔴🔵🔴🔵🔴',choice('Quel symbole vient ensuite : 🔺⭐⚪🔺⭐⚪🔺 ?','⭐',['⚪','🔺'],'Oui : après chaque triangle, vient une étoile.','Repère le bloc de trois symboles.',null,1),{kind:'sequencePattern',pattern:['🔺','⭐','⚪'],shown:7,answer:'⭐'});
function seq(a){return '<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin:8px">'+a.map(x=>'<span style="padding:7px;border:2px solid #9fb6e8;border-radius:7px;background:#eff5ff">'+esc(x)+'</span>').join('')+'</div>'}
put('n-s1',11,'Quel nombre manque dans la suite ?',num('Quel nombre manque dans cette suite qui augmente de 1 ?',100,'Oui : 98, 99, 100, 101, 102.','Compte de 1 en 1 en passant à la centaine.',seq([98,99,'?',101,102]),'Complète la suite'),{kind:'seq',start:98,increment:1,missing:2,answer:100});
// Compléments : six supports nouveaux, non simples permutations d'opérations.
const comp=[
 [3,'Lina a reçu 3 images. Elle veut en avoir 10. Combien lui en manque-t-il ?','stickers'],
 [7,'Il y a 7 œufs dans une boîte de 10 places. Combien de places sont encore vides ?','eggs'],
 [4,'Un collier doit avoir 10 perles. 4 sont déjà enfilées. Combien faut-il en ajouter ?','beads'],
 [6,'Le panier doit contenir 10 pommes. Il en contient 6. Combien manque-t-il de pommes ?','apples'],
 [2,'Une rame a 10 places. 2 places sont occupées. Combien de places restent libres ?','seats'],
 [8,'Pour obtenir 10 points, j’en ai déjà marqué 8. Combien dois-je encore marquer ?','points']
];
comp.forEach(([a,q,ctx],j)=>{let b=10-a,vis=ctx==='eggs'||ctx==='seats'?tiles(['XXXXX','XXXXX'].map((r,y)=>[...r].map((_,x)=>y*5+x<a?'B':'?').join(''))):undefined; // neutral ten-frame without answer labels
 // Use no empty cells on the other contexts: solve the complement from the story.
 put('c-10',10+j,null,num(q,b,'Oui : '+a+' + '+b+' = 10.','Cherche ce qu’il faut ajouter pour atteindre 10.',vis,'Complète à 10'),{kind:'arith',a:10,b:a,op:'-',answer:b});
});
// Segments / droites : nouveaux tracés, et alignements dont les points se calculent.
function geoLine(a,b,isSegment){let drawing=line(a,b);if(isSegment)drawing+=`<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="#e23b3b"/><circle cx="${b[0]}" cy="${b[1]}" r="5" fill="#e23b3b"/>`;else{[ [a,b],[b,a] ].forEach(([p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy);const ux=dx/n,uy=dy/n;drawing+=`<polygon points="${p.join(',')} ${p[0]+11*ux-5*uy},${p[1]+11*uy+5*ux} ${p[0]+11*ux+5*uy},${p[1]+11*uy-5*ux}" fill="#2459e6"/>`})}return svg(200,130,drawing,'Tracé rectiligne')}
[[3,[26,26],[150,96],true],[4,[15,104],[183,18],false],[5,[45,105],[120,15],true],[7,[55,20],[55,110],true],[8,[20,39],[166,82],false]].forEach(([i,a,b,isSeg],j)=>{
 const ans=isSeg?'Un segment':'Une droite';put('g-seg',i,'Segment ou droite ?',choice('S’agit-il d’un segment ou d’une droite ?',ans,[isSeg?'Une droite':'Un segment'],isSeg?'Oui : les deux points limitent le segment.':'Oui : les flèches indiquent que la droite se prolonge.','Observe les extrémités du tracé.',geoLine(a,b,isSeg),j),{kind:'line',a,b,isSeg,answer:ans});
});
function points(p){return svg(200,130,p.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="#e23b3b"/>`+text(x,y-10,['A','B','C'][i])).join(''),'Trois points nommés A, B et C')}
[[11,[[32,35],[82,55],[157,85]]],[12,[[25,85],[89,72],[154,20]]],[13,[[70,25],[70,65],[70,105]]],[14,[[25,45],[88,45],[167,80]]],[15,[[25,95],[105,55],[165,25]]]].forEach(([i,p],j)=>{
 let [a,b,c]=p,yes=(b[0]-a[0])*(c[1]-a[1])===(b[1]-a[1])*(c[0]-a[0]),ans=yes?'Oui, ils sont alignés.':'Non, ils ne sont pas alignés.';
 put('g-seg',i,'Les points A, B et C sont-ils alignés ?',choice('Les trois points A, B et C peuvent-ils être reliés par une seule droite ?',ans,[yes?'Non, ils ne sont pas alignés.':'Oui, ils sont alignés.'],yes?'Oui : B appartient à la droite passant par A et C.':'Non : B n’appartient pas à la droite passant par A et C.','Imagine une règle passant par A et C.',points(p),j),{kind:'alignment',points:p,answer:yes});
});
// Règle : pas de promesse de dimension physique sur écran, graduations lisibles.
function ruler(a,b){let z='';for(let i=0;i<=15;i++){let x=14+i*18;z+=`<line x1="${x}" x2="${x}" y1="52" y2="72" stroke="#24324d" stroke-width="1.5"/>`+text(x,86,i)}
return svg(300,96,`<rect x="6" y="50" width="288" height="42" fill="#ffedbc" stroke="#c17b00"/>`+z+line([14+a*18,30],[14+b*18,30])+[a,b].map(v=>`<line x1="${14+v*18}" y1="30" x2="${14+v*18}" y2="50" stroke="#2459e6" stroke-dasharray="3 3"/><circle cx="${14+v*18}" cy="30" r="4" fill="#e23b3b"/>`).join(''),'Règle graduée en centimètres avec un segment');
}
[[4,0,7],[9,0,12],[15,5,14]].forEach(([i,a,b])=>{let n=b-a;put('g-reg',i,'Combien mesure ce segment (en cm) ?',num('Lis les graduations de la règle : quelle est la longueur du segment, en centimètres ?',n,'Oui : '+b+' − '+a+' = '+n+' cm.','Soustrais la graduation de départ à celle d’arrivée.',ruler(a,b),'Mesure'),{kind:'ruler',a,b,answer:n})});
// Cases irrégulières : calcul du contour par côtés exposés et aire par comptage.
function area(rows){return [...rows.join('')].filter(x=>x==='X').length}
function perimeter(rows){let n=0;rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='X')for(let [a,b] of Object.values(DIR))if(rows[y+b]?.[x+a]!=='X')n++}));return n}
[[7,['XX..','XX..','XXXX']],[10,['XXX.','..X.','..XX']],[13,['.X.','XXX','.X.']],[15,['XXXX','X...','XXX.']]].forEach(([i,rows])=>{let n=perimeter(rows);put('g-per',i,null,num('Combien de côtés de carreau forment le contour de cette figure ?',n,'Oui : '+n+' côtés extérieurs.','Suis le contour et ne compte pas les côtés entre deux carreaux.',tiles(rows),'Périmètre'),{kind:'perimeter',rows,answer:n})});
[[6,['XXXX','XXXX','XX..','XXX.']],[10,['.XX','XXX','X..']],[14,['XX..','XXXX','..XX']]].forEach(([i,rows])=>{let n=area(rows);put('g-air',i,null,num('Combien de carreaux colorés composent la figure ?',n,'Oui : '+n+' carreaux.','Compte les carreaux colorés rangée par rangée.',tiles(rows),'Compte'),{kind:'area',rows,answer:n})});
// Solides : problèmes de faces, sommets et arêtes qui demandent un nouveau raisonnement.
function solid(kind){const cube=kind==='cube',a=cube?[50,53]:[31,68],b=cube?[108,53]:[133,68],c=cube?[108,111]:[133,112],d=cube?[50,111]:[31,112],e=cube?[79,24]:[56,41],f=cube?[137,24]:[158,41],g=cube?[137,82]:[158,85];if(kind==='pyramid')return svg(200,140,`<polygon points="35,99 112,122 164,90 85,68" fill="#dbe7ff" stroke="#2459e6" stroke-width="3"/>`+[[35,99],[112,122],[164,90],[85,68]].map((p,i)=>line([98,8],p,i===3?'stroke-dasharray="5 4"':'')).join(''),'Pyramide à base carrée');return svg(200,140,`<polygon points="${[a,b,c,d].map(p=>p.join(',')).join(' ')}" fill="#dbe7ff" stroke="#2459e6" stroke-width="3"/><polygon points="${[a,e,f,b].map(p=>p.join(',')).join(' ')}" fill="#b8d1ff" stroke="#2459e6" stroke-width="3"/><polygon points="${[b,f,g,c].map(p=>p.join(',')).join(' ')}" fill="#95b9fa" stroke="#2459e6" stroke-width="3"/>` ,cube?'Cube en perspective':'Pavé droit en perspective')}
[[13,'On colle une étiquette sur chaque face d’un cube, sauf celle posée sur la table. Combien d’étiquettes sont nécessaires ?',5,'Un cube a 6 faces. On laisse une face sans étiquette : 6 − 1 = 5.','cube',6,1],[14,'Sur un pavé, on colorie les quatre sommets de la face avant. Combien de sommets restent à colorier ?',4,'Un pavé a 8 sommets. Il en reste 8 − 4 = 4.','pave',8,4],[15,'Une pyramide à base carrée a quatre arêtes à sa base. Combien d’arêtes relient la base au sommet du haut ?',4,'Elle a 8 arêtes au total : les 4 de sa base et les 4 qui montent vers le sommet.','pyramid',8,4]].forEach(([i,q,a,ok,kind,total,removed])=>put('g-fsa',i,null,num(q,a,ok,'Compte le total, puis distingue les éléments déjà indiqués.',solid(kind),'Solide'),{kind:'solid',solid:kind,total,removed,answer:a}));
// Angle droit orienté autrement, sans marque qui donnerait directement la solution.
const v=[98,65],a=[53,20],b=[143,20];put('g-ang',6,'Cet angle est…',choice('Cet angle est…','droit',['aigu','obtus'],'Oui : les deux côtés forment un angle droit.','Imagine le coin d’une feuille tourné dans cette direction.',svg(200,115,line(v,a)+line(v,b),'Deux côtés formant un angle'),1),{kind:'angle',vertex:v,a,b,answer:'droit'});
// 18 supports supplémentaires, répétés à l'identique une fois le feedback retiré.
// Les faits de calcul originaux restent dans leur leçon ; les réinvestissements changent la tâche.
const shares=[
 ['dv-3',9,20,4,'On distribue 20 cartes entre 4 joueurs, en parts égales. Combien chaque joueur reçoit-il ?','partage'],
 ['dv-3',10,24,6,'On prépare des boîtes de 6 crayons avec 24 crayons. Combien de boîtes peut-on remplir ?','groupement'],
 ['dv-3',11,18,3,'Un jardinier dispose 18 plants dans des rangées de 3 plants. Combien de rangées complète-t-il ?','groupement'],
 ['dv-4',8,16,4,'Dessine 4 paniers et répartis 16 pommes en parts égales. Combien de pommes y a-t-il dans chaque panier ?','partage']
];
shares.forEach(([id,i,a,b,q,kind],j)=>{const n=a/b;put(id,i,null,choice(q,n,[n+1,n+2],'Oui : '+a+' ÷ '+b+' = '+n+(kind==='partage'?' objets par personne ou panier.':' groupes.'),kind==='partage'?'Cherche la quantité reçue par chacun.':'Cherche le nombre de groupes.',null,j),{kind:'arith',a,b,op:'/',answer:n})});
const tables=[
 [15,7,4,'Une boîte contient 4 cubes. Combien de cubes y a-t-il dans 7 boîtes identiques ?'],
 [12,7,6,'Une étagère a 7 compartiments de 6 livres chacun. Combien de livres contient-elle ?'],
 [7,7,9,'Dans un album, 7 pages contiennent chacune 9 images. Combien d’images y a-t-il ?'],
 [10,9,9,'Un carré de mosaïque comporte 9 rangées de 9 carreaux. Combien de carreaux le composent ?'],
 [6,7,8,'Une équipe prépare 8 sachets de 7 perles chacun. Combien de perles lui faut-il ?']
];
tables.forEach(([i,a,b,q])=>put('c-t',i,null,num(q,a*b,'Oui : '+a+' × '+b+' = '+a*b+'.','Repère le nombre de groupes et le nombre d’objets par groupe.',undefined,'Tables en situation'),{kind:'arith',a,b,op:'*',answer:a*b}));
put('as-56',2,'7 × 8 = ?',choice('Quel produit permet de retrouver 56 ?','7 × 8',['7 × 7','8 × 8'],'Oui : 7 × 8 = 56 ; retiens la suite 5, 6, 7, 8.','Cherche le produit qui vaut 56.',undefined,1),{kind:'productChoice',answer:'7 × 8',total:56});
const extraShape=['..XX','XXXX','.XX.'];put('g-air',13,null,num('Combien de carreaux colorés composent cette figure en escalier ?',area(extraShape),'Oui : 2 + 4 + 2 = 8 carreaux.','Compte les carreaux de chacune des trois rangées.',tiles(extraShape),'Compte'),{kind:'area',rows:extraShape,answer:8});
put('p-tmp',12,null,num('Pendant un séjour de 4 semaines, Lina colle une gommette chaque jour dans son carnet. Combien de gommettes lui faut-il ?',28,'Oui : 4 × 7 = 28 jours, donc 28 gommettes.','Une semaine compte 7 jours.',undefined,'Problème 12/15'),{kind:'arith',a:4,b:7,op:'*',answer:28});
put('p-dbm',7,null,num('Un carnet coûte 6 €. Quel prix faut-il payer pour deux carnets identiques ?',12,'Oui : 6 + 6 = 12 €.', 'Calcule le double de 6.',undefined,'Problème 7/15'),{kind:'arith',a:6,b:2,op:'*',answer:12});
put('p-dbm',12,null,num('Deux enfants se partagent 46 cartes en parts égales. Combien de cartes reçoit chacun ?',23,'Oui : 46 ÷ 2 = 23 cartes.', 'Cherche la moitié de 46.',undefined,'Problème 12/15'),{kind:'arith',a:46,b:2,op:'/',answer:23});
put('n-c999',11,null,num('Dans la suite des nombres, quel nombre précède immédiatement 600 ?',599,'Oui : 599 vient juste avant 600.','Recule d’une unité.',seq([597,598,'?',600,601]),'Avant'),{kind:'seq',start:597,increment:1,missing:2,answer:599});
// Un tout différent du disque/de la tablette d'origine : bandes de parts égales
// de dénominateurs distincts, puis coloriage de trois dixièmes (pas un huitième).
function fracCount(i,n,word,fa){const options=['4','5','6'].filter(x=>Number(x)!==n).slice(0,2);const o=[...options];o.splice(fa,0,String(n));
 put('fh-eg',i,null,{t:'fr',k:'count',q:'Compte toutes les parts égales de '+word+' en les touchant une à une.',food:'cells',n,fq:'Combien de parts égales contient ce tout ?',fo:o,fa,ok:'Tu as compté '+n+' parts.',fok:'Oui : '+n+' parts égales.',fko:'Compte toutes les parts du tout.'},{kind:'fractionCount',n,answer:n})}
fracCount(11,5,'cette bande',1);fracCount(15,6,'ce rectangle',2);
put('fh-col',24,null,{t:'fr',k:'tap',q:'Colorie trois dixièmes de cette bande : touche trois parts sur dix.',food:'cells',n:10,target:3,fr:[3,10],showfr:true,ok:'Oui : 3 parts sur 10.',ko:'Compte le nombre de parts à colorier.',fq:'Comment se lit la fraction coloriée ?',fo:['trois cinquièmes','un dixième','trois dixièmes'],fa:2,fok:'Oui : 3/10 se lit « trois dixièmes ».',fko:'Le dénominateur est 10 : on dit « dixièmes ».'},{kind:'fractionTap',n:10,p:3,answer:'trois dixièmes'});
function apply(M){
 let changed=0,fixes=0,skipped=[];
 for(const [id,variants] of Object.entries(patches)){
  const m=M.find(x=>x.id===id);
  if(m?.mathContentVersion==='056c-1')continue;
  if(!m||!Array.isArray(m.steps)){skipped.push(id);continue}
  // Verify every planned replacement before touching this course: avoid partial overwrite on a later bank revision.
  const entries=Object.entries(variants),invalid=entries.filter(([key,{src,step}])=>{
   const i=Number(key),old=m.steps[i];return !old||old.t!==step.t||src&&old.q!==src||signature(old)!==signatures[id+':'+i]
  });
  if(invalid.length){skipped.push(...invalid.map(([key])=>id+':'+key));continue}
  for(const [key,{step}] of entries){
   const i=Number(key),old=m.steps[i];
   // Preserve the existing competence and all non-answer metadata.
   const copy={...old,...step};if(!Object.hasOwn(step,'pic'))delete copy.pic;if(!Object.hasOwn(step,'vis'))delete copy.vis;
   if(step.t==='match'){delete copy.opts;delete copy.ans;delete copy.ok;delete copy.ko}
   m.steps[i]=copy;changed++;
  }
  m.mathContentVersion='056c-1';
 }
 // Corrections éditoriales ciblées, sans changer les réponses ni supprimer d'étapes.
 M.forEach(m=>{if(!m||!m.mth&&m.id!=='pt-3'&&m.id!=='g-fsa'||!Array.isArray(m.steps))return;
  m.steps.forEach(q=>{for(const field of ['q','ok','ko','hint','say','html','pic','vis'])if(typeof q[field]==='string'){
   const before=q[field];q[field]=before.replace(/\b1 heures\b/g,'1 heure').replace(/\b1 carreaux\b/g,'1 carreau').replace(/((?:Léa|Zoé|Nina) part[^.]+\.) Combien de temps est-il parti/g,'$1 Combien de temps est-elle partie').replace(/((?:Léa|Zoé) a[^.]+\.) Il en donne la moitié à sa sœur\. Combien en donne-t-il/g,'$1 Elle en donne la moitié à sa sœur. Combien en donne-t-elle').replace(/\bun colle\b/g,'une colle').replace(/\bUn colle\b/g,'Une colle').replace(/\bde arêtes\b/g,'d’arêtes').replace(/\b1 carreaux\b/g,'1 carreau').replace(/\b0 face plate\b/g,'aucune face plane');
   if(before!==q[field])fixes++;
  }})
 });
 return {changed,fixes,skipped};
}
root.MRMATH056C={apply,cases,version:'056c-1'};
})(typeof window!=='undefined'?window:globalThis);
