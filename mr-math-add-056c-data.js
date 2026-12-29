/* MR-MATH-056C pédagogique : addition et soustraction CE1, indépendant du chantier historique de variantes. */
(function(root){'use strict';
const VERSION='add-056c-2-mbis',ID=(k,m)=>'m056a-'+String(k).padStart(2,'0')+'-'+m;
const raw=[
['Comprendre l’addition',1,'Réunir ou augmenter une quantité.'],
['Comprendre la soustraction',1,'Retirer, comparer ou chercher ce qui manque.'],
['Comprendre les signes +, − et =',1,'Choisir le signe qui rend une égalité vraie.'],
['Ajouter des objets',1,'Réunir physiquement deux collections sans compter deux fois.'],
['Enlever des objets',1,'Retirer exactement la quantité demandée puis dénombrer ce qui reste.'],
['Additionner sur une droite graduée',1,'Avancer sur la droite du nombre de pas demandé.'],
['Soustraire sur une droite graduée',1,'Reculer sur la droite du nombre de pas demandé.'],
['Additionner par décomposition',2,'Décomposer les nombres, réunir les valeurs de même rang et passer par une dizaine.'],
['Soustraire par décomposition',2,'Retirer les centaines, dizaines, puis unités sans perdre la quantité.'],
['Calculer avec unités et dizaines',2,'Ajouter ou retirer des unités et des dizaines.'],
['Calculer avec des centaines',2,'Ajouter ou retirer des centaines, en conservant les autres chiffres.'],
['Comprendre le principe de la retenue',1,'Échanger dix unités contre une dizaine, ou dix dizaines contre une centaine.'],
['Poser une addition sans retenue',1,'Aligner chaque rang et calculer de droite à gauche.'],
['Poser une addition avec une retenue',2,'Échanger au rang nécessaire et reporter la retenue une seule fois.'],
['Poser une addition avec plusieurs retenues',3,'Effectuer plusieurs échanges successifs dans des colonnes alignées.'],
['Additionner trois nombres',3,'Regrouper ou poser trois termes sans dépasser mille.'],
['Comprendre les échanges en soustraction',3,'Décomposer une dizaine ou une centaine sans modifier le nombre de départ.'],
['Poser une soustraction sans échange',3,'Aligner les chiffres et retirer rang par rang.'],
['Poser une soustraction avec un échange',3,'Échanger au rang nécessaire pour pouvoir soustraire.'],
['Poser une soustraction avec plusieurs échanges',4,'Effectuer des échanges successifs de droite à gauche.'],
['Soustraire lorsqu’il y a des zéros',4,'Traverser un rang nul sans inventer ni perdre de valeur.'],
['Relier addition et soustraction',4,'Utiliser les opérations inverses pour retrouver le tout ou une partie.'],
['Retrouver un nombre manquant',4,'Résoudre une égalité à trou, un complément ou un terme inconnu.'],
['Comprendre la commutativité de l’addition',4,'Changer l’ordre des termes d’une somme, pas celui des termes d’une soustraction.'],
['Estimer un résultat',4,'Donner un ordre de grandeur avec des nombres arrondis.'],
['Vérifier un calcul',5,'Contrôler un résultat en utilisant une méthode différente ou l’opération inverse.'],
['Résoudre des problèmes additifs',5,'Choisir une addition pour réunir, augmenter ou retrouver une quantité plus grande.'],
['Résoudre des problèmes soustractifs',5,'Choisir une soustraction pour retirer, comparer ou retrouver une quantité manquante.'],
['Résoudre des problèmes à plusieurs opérations',5,'Identifier et enchaîner les étapes nécessaires dans le bon ordre.'],
['Bilan cumulatif addition et soustraction',5,'Mobiliser l’ensemble des méthodes sans aide imposée.']
];
const specs=raw.map(([title,period,goal],i)=>({skill:i+1,title,period,goal}));
const PRE={3:[1,2],4:[1,3],5:[2,3],6:[4],7:[5],8:[6],9:[7],10:[8,9],11:[10],12:[4,6],13:[12],14:[13],15:[14],16:[14,15],17:[12,9],18:[17],19:[18],20:[19],21:[20],22:[19,16],23:[22],24:[8,22],25:[11,22],26:[23,25],27:[22,24],28:[22,23],29:[27,28],30:[26,27,28,29]};
// Correspondances d'orientation uniquement : jamais une certification automatique.
const OLD={1:['m056e-add-sens','m-add'],2:['m-sou'],4:['m056e-add-sens','pb-s1','pb-s2'],5:['pb-s4','m-sou','as-m5'],6:['m056e-add-line','ta-1'],7:['m056e-sub-line','m-soul'],8:['m-addl','m056e-add-line','cm-add','ta-1','c-9'],9:['m-soul','m056e-sub-line','cm-sou','c-9'],10:['cm-diz'],11:['cm-cen'],13:['m056e-add-posed','m-addp'],14:['m056e-add-posed','m-addp'],15:['m-addp'],17:['m056e-sub-posed','m-soup'],18:['m056e-sub-posed','m-soup'],19:['m056e-sub-posed','m-soup'],20:['m-soup'],21:['m-soup'],22:['m-sou'],23:['c-at','c-st'],26:['m-sou'],27:['pb-s1','pb-s2','pb-s6','p-fac'],28:['pb-s3','pb-s4','pb-s9','p-cmp','p-fac']};
const replaceOld={'m056e-add-sens':1,'m-add':1,'m-sou':2,'as-m5':5,'m056e-add-line':6,'ta-1':8,'m-addl':8,'cm-add':8,'c-9':8,'m056e-sub-line':7,'m-soul':9,'cm-sou':9,'cm-diz':10,'cm-cen':11,'m056e-add-posed':13,'m-addp':14,'m056e-sub-posed':18,'m-soup':19,'c-at':23,'c-st':23,'pb-s1':27,'pb-s2':27,'pb-s3':28,'pb-s4':28,'pb-s6':27,'pb-s9':28,'p-cmp':28,'p-fac':27};
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const names=['Léo','Maya','Inès','Sam','Nora','Rico','Amir','Lina','Oscar','Zoé','Hugo','Mila','Lou','Émile','Aya','Nina','Maël','Ilyes','Sofia','Jade'];
const nouns=[['pommes','pommes'],['coquillages','coquillages'],['cubes','cubes'],['perles','perles'],['cartes','cartes'],['livres','livres'],['jetons','jetons'],['billes','billes'],['crayons','crayons'],['graines','graines'],['autocollants','autocollants'],['boutons','boutons'],['images','images'],['timbres','timbres'],['figurines','figurines'],['tickets','tickets']];
const rng=seed=>{let x=seed>>>0||1;return(lo,hi)=>{x^=x<<13;x^=x>>>17;x^=x<<5;return lo+(x>>>0)%(hi-lo+1)}};
const sum=terms=>terms.reduce((a,b)=>a+b,0),result=(terms,op)=>op==='+'?sum(terms):terms.slice(1).reduce((a,b)=>a-b,terms[0]);
const digits=n=>[n%10,Math.floor(n/10)%10,Math.floor(n/100)%10,Math.floor(n/1000)%10];
const display=(terms,op)=>terms.join(op==='+'?' + ':' − ');
function trace(terms,op){
 const d=terms.map(digits),rows=[];let out=[],carry=[];
 if(op==='+'){let c=0;for(let i=0;i<4;i++){const vals=d.map(x=>x[i]),n=sum(vals)+c;rows.push({rank:i,values:vals,carryIn:c,digit:n%10,carryOut:Math.floor(n/10)});out.push(n%10);carry.push(Math.floor(n/10));c=Math.floor(n/10)}}
 else {let a=d[0].slice(),b=d[1],events=[];for(let i=0;i<4;i++){let borrowed=[];if(a[i]<b[i]){let j=i+1;while(j<4&&a[j]===0)j++;if(j===4)throw Error('Soustraction négative');while(j>i){a[j]--;a[j-1]+=10;borrowed.push([j,j-1]);events.push([j,j-1]);j--}}rows.push({rank:i,available:a[i],remove:b[i],borrowed,digit:a[i]-b[i]});out.push(a[i]-b[i]);}carry=events}
 return {rows,events:carry,result:out.reduce((a,x,i)=>a+x*10**i,0)}
}
function choosePair(r,a,op,condition=()=>true,max=1000,min=a?100:10){for(let i=0;i<5000;i++){let x=r(min,max-1),y=r(min,Math.max(min,max-1));if(op==='-'&&x<y)[x,y]=[y,x];let t=[x,y],z=result(t,op);if(z>=0&&z<=max&&condition(t,trace(t,op)))return t;}throw Error('Couple indisponible '+op+' '+min+' '+max)}
function arithmetic(r,a,op,opts={}){return choosePair(r,a,op,opts.condition,opts.max|| (a?999:99),opts.min??(a?101:10))}
const ranks=['unités','dizaines','centaines','milliers'];
const explanation=(t,o)=>display(t,o)+' = '+result(t,o)+'.';
function mk(k,mode,seed,preset=null){
 const r=rng(seed),a=mode==='a',person=names[r(0,names.length-1)],other=names[(names.indexOf(person)+r(1,names.length-1))%names.length],noun=nouns[r(0,nouns.length-1)][0],base={skill:k,mode,nt:specs[k-1].title};let t,o,z;
 const make=(kind,prompt,data,expected,explain,method='mental',alternatives=['mental'])=>({...base,kind,prompt,data,expected,explain,method,alternatives});
 const calc=(terms,op,method='mental',prompt=null,explain=null,alternatives=['mental','decompose','columns'])=>make('number',prompt||'Calcule '+display(terms,op)+'.',{terms,op},result(terms,op),explain||explanation(terms,op),method,alternatives);
 const posed=(terms,op,prompt,explain=null)=>make('column',prompt||'Pose et calcule '+display(terms,op)+'.',{terms,op},result(terms,op),explain||explanation(terms,op),'columns',['columns']);
 const story=(terms,op,prompt,method='objects')=>make('story',prompt,{terms,op,options:['+','−']},[op==='-'?'−':'+',result(terms,op)],explanation(terms,op),method,['objects','line','decompose','mental']);
 switch(k){
 case 1:case 4:{t=preset||[r(a?11:2,a?45:18),r(a?11:2,a?45:18)];let p=preset?'Léo a 5 pommes. Il reçoit 3 pommes. Combien de pommes a maintenant Léo ?':person+' a '+t[0]+' '+noun+'. '+other+' en donne encore '+t[1]+'. Quelle est la quantité totale de '+person+' désormais ?';return k===1?story(t,'+',p,'objects'):calc(t,'+','objects',p,'Réunis les deux collections, sans compter deux fois. '+explanation(t,'+'),['objects','decompose','line','mental'])}
 case 2:case 5:{t=[r(a?24:7,a?95:30),0];t[1]=r(1,t[0]-1);let p=person+' possède '+t[0]+' '+noun+'. '+person+' en retire '+t[1]+'. Combien en reste-t-il ?';return k===2?story(t,'-',p):calc(t,'-','objects',p,'Retire exactement '+t[1]+' objets, puis compte ceux qui restent. '+explanation(t,'-'),['objects','decompose','line','mental'])}
 case 3:{o=r(0,1)?'+':'-';t=arithmetic(r,a,o);z=result(t,o);let sign=r(0,2)===0?'=':o==='+'?'+':'−';let p=sign==='='?display(t,o)+' ? '+z:t[0]+' ? '+t[1]+' = '+z;return make('choice','Quel signe complète l’égalité : '+p+' ?', {terms:t,op:o,slot:sign==='='?'equal':'operator',options:['+','−','=']},sign,'Le signe + réunit, le signe − retire, le signe = affirme que les deux membres ont la même valeur. '+explanation(t,o),'mental',['mental'])}
 case 6:case 7:{o=k===6?'+':'-';if(preset)t=preset;else{let x=r(a?180:5,a?890:80),y=r(a?11:2,a?99:19);if(o==='-'&&x<y)x=y+r(1,20);t=[x,y]}z=result(t,o);return calc(t,o,'line','Sur la droite graduée, pars de '+t[0]+'. '+(o==='+'?'Avance':'Recule')+' de '+t[1]+'. Où arrives-tu ?','Pars de '+t[0]+' ; '+(o==='+'?'avance':'recule')+' de '+t[1]+'. '+explanation(t,o),['line','decompose','mental'])}
 case 8:case 9:{o=k===8?'+':'-';t=preset||arithmetic(r,a,o,{min:a?101:12});let d=digits(t[1]),s=[d[2]*100,d[1]*10,d[0]].filter(Boolean).join(' + ');return calc(t,o,'decompose','Décompose les nombres pour calculer '+display(t,o)+'.',(o==='+'?'Réunis les valeurs de même rang : '+[2,1,0].filter(i=>digits(t[0])[i]||digits(t[1])[i]).map(i=>digits(t[0])[i]*10**i+' + '+digits(t[1])[i]*10**i).join(' ; ')+'. ':'Décompose '+t[1]+' en '+s+' ; retire chaque partie. ')+explanation(t,o),['decompose','line','mental','columns'])}
 case 10:case 11:{o=r(0,1)?'+':'-';let unit=k===11?100:10;let x=r(k===11?(a?501:201):a?110:21,k===11?(a?899:499):a?899:89),y=unit*r(1,k===11?Math.min(5,o==='+'?Math.floor((999-x)/100):Math.floor(x/100)):Math.min(8,o==='+'?Math.floor((999-x)/10):Math.floor(x/10)));if(y<unit)y=unit;t=[x,y];return calc(t,o,'decompose','Calcule '+display(t,o)+' en observant les '+(k===11?'centaines':'dizaines')+'.','Le deuxième terme représente '+y/unit+' '+(k===11?'centaine(s)':'dizaine(s)')+'. '+explanation(t,o),['decompose','line','mental','columns'])}
 case 12:{t=arithmetic(r,a,'+',{condition:(v,tr)=>tr.rows[0].carryOut>0||tr.rows[1].carryOut>0});let tr=trace(t,'+'),rank=tr.rows[0].carryOut?0:1,c=tr.rows[rank];return make('fields','Pour '+display(t,'+')+', observe la colonne des '+ranks[rank]+'. Quel chiffre écris-tu et combien reportes-tu au rang suivant ?', {terms:t,op:'+',rank,fields:['Chiffre écrit','Retenue']},[c.digit,c.carryOut],sum(c.values)+c.carryIn+' = '+10*c.carryOut+' + '+c.digit+' : écris '+c.digit+' et reporte '+c.carryOut+'.','decompose',['decompose','columns','mental'])}
 case 13:case 14:case 15:{let wanted=k-13;t=preset||arithmetic(r,a,'+',{min:k===15?(a?250:101):a?101:12,max:k===15?(a?999:499):a?999:99,condition:(v,tr)=>tr.events.filter(Boolean).length===wanted});return posed(t,'+','Pose et calcule '+display(t,'+')+'. Aligne les chiffres de même rang.','Additionne chaque colonne de droite à gauche. '+(wanted?'Reporte les retenues au rang suivant. ':'Aucune retenue n’est nécessaire. ')+explanation(t,'+'))}
 case 16:{t=[];for(let i=0;i<3;i++)t.push(r(a?101:12,a?300:99));if(!a&&r(0,1)){t[r(0,2)]=r(101,650);}return calc(t,'+','columns','Calcule '+display(t,'+')+'. Tu peux poser les trois termes ou choisir de les regrouper.','Additionne les termes en conservant chacun. '+explanation(t,'+'),['columns','decompose','mental'])}
 case 17:{t=arithmetic(r,a,'-',{min:a?101:12,condition:(v,tr)=>tr.events.length>0});let tr=trace(t,'-'),row=tr.rows.find(x=>x.borrowed.length);return make('fields','Dans '+display(t,'-')+', effectue les échanges nécessaires à la colonne des '+ranks[row.rank]+'. Combien y a-t-il alors à retirer et combien reste-t-il ?', {terms:t,op:'-',rank:row.rank,fields:['Quantité disponible après échange','Reste dans cette colonne']},[row.available,row.digit],'Un échange conserve la valeur. '+row.available+' − '+row.remove+' = '+row.digit+'.','columns',['columns','decompose','mental'])}
 case 18:case 19:case 20:case 21:{let cond=(v,tr)=>k===18?tr.events.length===0:k===19?tr.events.length===1:k===20?tr.events.length>=2&&v[0]%10!==0&&Math.floor(v[0]/10)%10!==0:k===21?digits(v[0]).slice(0,2).some(x=>x===0)&&tr.events.length>=1:true;t=preset||arithmetic(r,a,'-',{min:k>=20?(a?250:101):a?101:12,max:k>=20?(a?999:499):a?999:99,condition:cond});return posed(t,'-','Pose et calcule '+display(t,'-')+'. Aligne les chiffres et effectue les échanges nécessaires.','Retire colonne par colonne. '+(k===18?'Aucun échange n’est nécessaire. ':'Une centaine vaut dix dizaines et une dizaine vaut dix unités ; les échanges conservent le nombre. ')+explanation(t,'-'))}
 case 22:{t=arithmetic(r,a,'+');z=result(t,'+');let i=r(0,1);return make('number','Si '+display(t,'+')+' = '+z+', complète '+z+' − '+t[i]+' = …',{terms:t,op:'+',known:i,whole:z},t[1-i],'L’addition et la soustraction sont inverses : '+z+' − '+t[i]+' = '+t[1-i]+'.','bar',['bar','mental','decompose'])}
 case 23:{let kind=r(0,4);o=kind>=3?'-':'+';t=arithmetic(r,a,o);z=result(t,o);if(kind===2){z=a?1000:r(0,1)?10:100;t=[r(1,z-1),0];t[1]=z-t[0];}let idx=kind===0||kind===3?0:1;let p=(idx===0?'?':t[0])+(o==='+'?' + ':' − ')+(idx===1?'?':t[1])+' = '+z;return make('number','Trouve le nombre manquant : '+p+'.',{terms:t,op:o,missing:idx,whole:z},t[idx],'Utilise l’opération inverse pour retrouver le terme manquant : '+explanation(t,o),'mental',['mental'])}
 case 24:{t=arithmetic(r,a,'+');z=result(t,'+');if(a&&r(0,1)&&t[0]!==t[1]){if(t[0]<t[1])t.reverse();return make('choice','Peut-on intervertir les deux termes pour calculer '+display(t,'-')+' sans changer le résultat ?',{terms:t,op:'-',options:['Oui','Non']},'Non','L’ordre des termes d’une soustraction compte. Une addition, en revanche, est commutative.','mental',['mental'])}return make('number','Complète en utilisant la commutativité : '+display(t,'+')+' = '+t[1]+' + …',{terms:t,op:'+'},t[0],'On peut inverser les termes d’une addition sans changer la somme. '+explanation(t,'+'),'mental',['mental','decompose'])}
 case 25:{o=r(0,1)?'+':'-';t=arithmetic(r,a,o);let unit=a?100:10,round=n=>Math.floor((n+unit/2)/unit)*unit,z=result(t.map(round),o);return make('number','Arrondis chaque terme '+(a?'à la centaine':'à la dizaine')+' la plus proche (à mi-chemin, choisis le nombre supérieur), puis estime '+display(t,o)+'.',{terms:t,op:o,unit},z,'Les nombres arrondis sont '+t.map(round).join(' et ')+'. '+display(t.map(round),o)+' = '+z+' (estimation, pas résultat exact).','mental',['mental','decompose'])}
 case 26:{o=r(0,1)?'+':'-';t=arithmetic(r,a,o);z=result(t,o);let candidate=r(0,1)?z:Math.max(0,Math.min(1000,z+(r(0,1)?1:-1)*r(1,9)));return make('fields','Un enfant annonce '+display(t,o)+' = '+candidate+'. Vérifie puis indique le résultat correct et la différence avec son annonce.',{terms:t,op:o,candidate,fields:['Résultat exact','Écart positif ou nul']},[z,Math.abs(z-candidate)],'Vérifie par l’opération inverse. '+explanation(t,o)+' L’écart est '+Math.abs(z-candidate)+'.','mental',['mental','decompose','columns'])}
 case 27:{t=arithmetic(r,a,'+',{min:a?101:10});let p=r(0,1)?person+' a '+t[0]+' '+noun+' ; '+other+' en a '+t[1]+' de plus. Combien de '+noun+' possède '+other+' ?':person+' apporte '+t[0]+' '+noun+' à une réserve qui en contient '+t[1]+'. Combien y en a-t-il en tout ?';return story(t,'+',p,'bar')}
 case 28:{t=arithmetic(r,a,'-',{min:a?101:10});let p=r(0,1)?person+' a '+t[0]+' '+noun+' ; '+other+' en a '+t[1]+'. Quel est l’écart entre les deux collections ?':person+' possède '+t[0]+' '+noun+' et en donne '+t[1]+'. Combien lui en reste-t-il ?';return story(t,'-',p,'bar')}
 case 29:{let x=r(a?200:25,a?600:90),y=r(a?45:10,a?200:50),b=r(a?20:5,a?200:50),pattern=r(0,1)?'+-':'-+';if(pattern==='-+'&&b>x)b=x-1;let mid=pattern==='+-'?x+y:x-b,final=pattern==='+-'?mid-b:mid+y;if(final<0||mid>1000||final>1000)return mk(k,mode,seed+7);let p=person+' a '+x+' '+noun+'. '+(pattern==='+-'?person+' en reçoit '+y+', puis en donne '+b+'.':person+' en donne '+b+', puis en reçoit '+y+'.')+' Combien d’objets reste-t-il après chaque étape ?';return make('fields',p,{terms:[x,y,b],pattern,op:pattern[0],fields:['Après la première étape','Après la deuxième étape']},[mid,final],'Première étape : '+x+(pattern==='+-'?' + '+y:' − '+b)+' = '+mid+'. Deuxième étape : '+mid+(pattern==='+-'?' − '+b:' + '+y)+' = '+final+'.','bar',['bar','mental','decompose'])}
 default:throw Error('Compétence '+k)
 }
}
const seen=new Map(),allPrompts=new Set(),seq=new Map(),tasks={},levels=[];
function task(k,mode,phase,preset){let bank=seen.get(k)||new Set();seen.set(k,bank);let no=seq.get(k)||0;for(let j=0;j<8000;j++){no++;let q=mk(k,mode,(k*297221+no*18371+(mode==='a'?701:199))>>>0,preset);let sig=JSON.stringify([q.kind,q.data,q.expected]);let promptKey=q.prompt.normalize('NFC').replace(/\s+/g,' ').toLocaleLowerCase('fr');if(bank.has(sig)||allPrompts.has(promptKey)){if(preset)preset=null;continue}bank.add(sig);allPrompts.add(promptKey);seq.set(k,no);return {...q,t:'m056a',phase,id:'add-'+k+'-'+mode+'-'+no,sig,hint:q.explain,ok:'Oui. '+q.explain}}throw Error('Banque épuisée '+k)}
const example=q=>({t:'teach',title:q.nt+' · Exemple illustré',say:q.prompt+' '+q.explain,html:'<div class="add-example"><p class="big">'+esc(q.prompt)+'</p><div data-add-v="'+esc(q.id)+'"></div><p><strong>Je raisonne :</strong> '+esc(q.explain)+'</p></div>',addExample:q.id});
const cum=[[1,4,7,10,13,16,19,23,27,29],[2,5,8,11,14,17,20,22,25,28],[3,6,9,12,15,18,21,24,26,29]],refs={1:[5,3],6:[7,4],8:[34,25],14:[47,28],21:[700,296]};
function level(k,mode){let spec=specs[k-1],get=(phase,sk=k,preset=null)=>{let q=task(sk,mode,phase,preset);tasks[q.id]=q;return q};
 const ex=[get('example',k===30?4:k,mode==='s'?refs[k]:k===21?[904,58]:null),get('example',k===30?18:k)],guided=Array.from({length:3},(_,i)=>get('guided',k===30?[8,14,21][i]:k)),practice=Array.from({length:5},(_,i)=>get('practice',k===30?[6,9,17,23,29][i]:k)),banks=cum.map((list,b)=>Array.from({length:10},(_,i)=>get('assessment',k===30?list[i]:k))),remedy=Array.from({length:5},(_,i)=>get('remediation',k===30?[2,12,19,25,28][i]:k));
 return {id:ID(k,mode),k,mode,title:spec.title,goal:spec.goal,period:spec.period,examples:ex.map(example),guided,practice,banks,remedy}}
for(let {skill:k} of specs)levels.push(level(k,'s'),level(k,'a'));
// MBIS micro-correction linguistique après génération : aucun tirage, ID,
// ordre de banque, contenu numérique ou réponse attendue ne change.
const elision=text=>text.replace(/\bde (Inès|Amir|Oscar|Émile|Aya|Ilyes|autocollants|images)\b/g,'d’$1');
for(const q of Object.values(tasks))q.prompt=elision(q.prompt);
for(const l of levels)l.examples=l.examples.map(e=>example(tasks[e.addExample]));

const meta=levels.map(l=>({id:l.id,period:l.period,domain:[27,28,29].includes(l.k)?'prob':'calc',track:l.mode,pre:(l.mode==='a'?[ID(l.k,'s')]:(PRE[l.k]||[]).map(k=>ID(k,'s'))),required:(l.mode==='a'?[ID(l.k,'s')]:(PRE[l.k]||[]).map(k=>ID(k,'s'))),...(l.mode==='a'?{reason:'Approfondissement facultatif : nombres plus grands jusqu’à mille, nouveaux contextes, échanges et raisonnement plus exigeants.'}:{})}));
const getLevel=id=>levels.find(x=>x.id===id);
const mission=(l,b=0)=>({id:l.id,name:l.title+(l.mode==='a'?' · Avancé':''),sub:l.goal,cls:'gn',badge:'🧮',mth:true,mathAdd056C:true,_sp:true,mathContentVersion:VERSION+'-b'+b,steps:JSON.parse(JSON.stringify([...l.examples,...l.guided,...l.practice,...l.banks[b]]))});
function install(M){for(const l of levels)if(!M.some(x=>x.id===l.id))M.push(mission(l))}
function prepare(m,s){let l=getLevel(m.id);if(!l)return;let r=root.MRMATH056B?.peek(s,m.id),last=r?.active?.contentVersion||r?.last?.contentVersion,n=Number(last?.match(/-b([0-2])$/)?.[1]);Object.assign(m,mission(l,Number.isInteger(n)?(n+1)%3:0))}
const target=id=>replaceOld[id]?ID(replaceOld[id],'s'):null;
function plan(base){return [...base.map(x=>target(x.id)?{...x,archived:true}:x),...meta].sort((a,b)=>a.period-b.period)}
function historical(s,id){let l=getLevel(id);return !!l&&(OLD[l.k]||[]).some(k=>s[k]||root.MRMATH056B?.peek(s,k)?.certified)}
function prereqSatisfied(s,id){if(root.MRMATH056B?.peek(s,id)?.certified)return true;let t=target(id);return !!t&&!!root.MRMATH056B?.peek(s,t)?.certified}
root.MRMATHADD056C_DATA={VERSION,ID,specs,levels,tasks,OLD,replaceOld,meta,trace,result,digits,display,getLevel,install,prepare,plan,target,historical,prereqSatisfied};
})(typeof window==='undefined'?globalThis:window);
