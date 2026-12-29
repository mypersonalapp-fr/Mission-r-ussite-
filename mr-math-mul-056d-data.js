/* MR-MATH-056D pédagogique : construire le sens de la multiplication avant les automatismes. */
(function(root){'use strict';
const VERSION='mul-056d-2-mbis',ID=(k,m)=>'m056m-'+String(k).padStart(2,'0')+'-'+m;
const raw=[
['Comprendre la multiplication',1,'Réunir plusieurs groupes contenant la même quantité.'],
['Reconnaître des groupes identiques',1,'Vérifier que tous les groupes contiennent autant d’objets.'],
['Constituer des groupes égaux',1,'Construire le nombre de groupes et la quantité demandée dans chacun.'],
['Distinguer les deux facteurs',1,'Distinguer nombre de groupes et quantité dans chaque groupe.'],
['Dessiner et représenter une multiplication',1,'Représenter les groupes ou les rangées par un dessin exact.'],
['Comprendre l’addition répétée',1,'Additionner plusieurs fois la même quantité.'],
['Passer de l’addition à la multiplication',1,'Compter les termes égaux et reconnaître leur valeur.'],
['Passer de la multiplication à l’addition',1,'Construire l’addition correspondant au nombre de groupes.'],
['Comprendre le signe ×',1,'Lire et utiliser le symbole de la multiplication.'],
['Multiplier sur une droite graduée',1,'Effectuer autant de sauts égaux que de groupes.'],
['Multiplier en lignes et colonnes',1,'Construire un tableau rectangulaire de cubes.'],
['Comprendre la commutativité',2,'Inverser rangées et colonnes sans modifier le total.'],
['Multiplier par zéro ou un',2,'Comprendre groupes vides, absence de groupe et groupe unique.'],
['Construire et connaître la table de 2',2,'Construire les faits avant de les retrouver dans les deux sens.'],
['Construire et connaître la table de 5',2,'Construire les groupes de cinq et les résultats associés.'],
['Construire et connaître la table de 10',2,'Relier les dizaines, les groupes de dix et les produits.'],
['Construire et connaître la table de 3',3,'Construire successivement les groupes de trois.'],
['Construire et connaître la table de 4',3,'Construire les groupes de quatre et retrouver les faits par les doubles.'],
['Construire et connaître la table de 6',4,'Construire les produits de six et utiliser des résultats connus.'],
['Construire et connaître la table de 7',4,'Construire les produits de sept et renforcer progressivement leur mémorisation.'],
['Construire et connaître la table de 8',5,'Construire les produits de huit et utiliser des faits connus.'],
['Construire et connaître la table de 9',5,'Construire les produits de neuf et identifier des relations numériques.'],
['Retrouver un produit grâce à une table connue',3,'S’appuyer sur un produit voisin ou sur deux faits connus.'],
['Multiplier par décomposition',4,'Séparer dizaines et unités ; multiplier et réunir les produits partiels.'],
['Retrouver un facteur manquant',4,'Retrouver le nombre de groupes ou la quantité dans chaque groupe.'],
['Comparer des produits',4,'Comparer les totaux de deux situations multiplicatives.'],
['Découvrir la multiplication posée',5,'Approfondissement facultatif de CE2 : aligner les chiffres et gérer la retenue.'],
['Résoudre des problèmes multiplicatifs',5,'Modéliser la situation en groupes égaux et choisir la multiplication.'],
['Résoudre des problèmes à plusieurs opérations',5,'Combiner multiplication et addition ou soustraction ; déterminer l’étape intermédiaire.'],
['Développer les automatismes multiplicatifs',5,'Restituer et retrouver les faits sans manipulation imposée ; chronomètre facultatif.'],
['Bilan cumulatif de multiplication',5,'Réinvestir le sens, les représentations, les tables et les stratégies dans des situations nouvelles.']
];
const specs=raw.map(([title,period,goal],i)=>({skill:i+1,title,period,goal}));
const PRE={2:[1],3:[2],4:[2],5:[3,4],6:[5],7:[6],8:[7],9:[8],10:[6,9],11:[5,9],12:[11],13:[9],14:[12,13],15:[14],16:[14],17:[14,15],18:[17],19:[17,18],20:[19],21:[20],22:[21],23:[17,18],24:[16,23],25:[17,23],26:[19,24],28:[24,25,26],29:[28],30:[14,15,16,17,18,19,20,21,22,23,25],31:[28,29,30]};
const tableFor={14:2,15:5,16:10,17:3,18:4,19:6,20:7,21:8,22:9};
const OLD={1:['m-mul','m056e-multiplication'],14:['m056e-multiplication','m-mult'],15:['as-5'],19:['c-t'],20:['as-7','as-56'],22:['as-9'],25:['pb-s7'],28:['pb-s5','p-gre'],30:['tb-rap'],31:['m-mult','m056e-multiplication','tb-rap']};
const replaceOld={'m-mul':1,'m056e-multiplication':14,'m-mult':14,'as-5':15,'c-t':19,'as-7':20,'as-56':20,'as-9':22,'tb-rap':30,'pb-s5':28,'pb-s7':25,'p-gre':28};
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const names=['Léo','Maya','Inès','Sam','Nora','Rico','Amir','Lina','Oscar','Zoé','Hugo','Mila','Lou','Émile','Aya','Nina','Maël','Ilyes','Sofia','Jade'];
const nouns=[['sachets','pommes'],['paniers','coquillages'],['boîtes','cubes'],['plateaux','perles'],['enveloppes','cartes'],['sacs','livres'],['paquets','jetons'],['boîtes','billes'],['pots','crayons'],['sachets','graines'],['pochettes','autocollants'],['boîtes','boutons'],['albums','images'],['enveloppes','timbres'],['casiers','figurines'],['liasses','tickets']];
const rng=seed=>{let x=seed>>>0||1;return(lo,hi)=>{x^=x<<13;x^=x>>>17;x^=x<<5;return lo+(x>>>0)%(hi-lo+1)}};
const repeated=(a,b)=>Array(a).fill(b),display=(a,b)=>a+' × '+b;
const explanation=(a,b)=>a===0?'Aucun groupe : le produit vaut 0.':b===0?a+' groupes vides : le produit vaut 0.':repeated(a,b).join(' + ')+' = '+a*b+'. '+display(a,b)+' = '+a*b+'.';
function writtenTrace(a,b){let rows=[],carry=0,n=b,i=0;do {let digit=n%10,total=a*digit+carry,write=total%10,next=Math.floor(total/10);rows.push({rank:i,digit,carryIn:carry,total,write,carryOut:next});carry=next;n=Math.floor(n/10);i++;}while(n>0);return {rows,finalCarry:carry,result:a*b}}
function mk(k,mode,seed,phase,preset=null,special=null){
 const r=rng(seed),advanced=mode==='a',person=names[r(0,names.length-1)],noun=nouns[r(0,nouns.length-1)],title=specs[k-1].title;
 const cap=phase==='example'||phase==='guided'?6:10;let a=r(2,cap),b=r(2,advanced?12:10),product=a*b;
 const set=(x,y)=>{a=x;b=y;product=a*b};if(preset)set(...preset);
 const base={skill:k,mode,nt:title};
 const make=(kind,prompt,data,expected,explain,method='mental',alternatives=['mental'])=>({...base,kind,prompt,data,expected,explain,method,alternatives});
 const payload={};const fact=(prompt,method='mental',alternatives=['mental','groups','array','decompose'])=>make('number',prompt,{a,b},product,explanation(a,b),method,alternatives);
 const kit=(prompt,method,extra={},expected=product)=>make('kit',prompt,{a,b,...extra},expected,extra.explain||explanation(a,b),method,[method]);
 const story=(prompt)=>make('story',prompt,{a,b,options:['+','−','×']},['×',product],explanation(a,b),'groups',['mental','groups']);
 const storyPrompt=()=>person+' dispose de '+a+' '+noun[0]+'. Chaque contenant renferme '+b+' '+noun[1]+'. Combien de '+noun[1]+' faut-il compter en tout ?';
 if(tableFor[k]){
  let tb=tableFor[k];set(a,tb);if(special==='construct')return make('kit',(advanced?'Construis de manière autonome':'Construis progressivement')+' toutes les lignes de la table de '+tb+', de 1 à 10. Explique chaque nouvelle ligne.',{a:1,b:tb,table:true,variant:mode},10*tb,'Chaque nouvelle ligne ajoute '+tb+' au résultat précédent. La dernière vaut '+10*tb+'.','table',['table']);
  let f=r(0,10),kind=r(0,advanced?9:8);set(f,tb);let tag='Table de '+tb+' : ';
  if(phase==='example'){if(preset)set(...preset);else set(r(2,6),tb);return fact(tag+'représente '+display(a,b)+' avec des groupes égaux.','groups',['groups','array','mental'])}
  if(kind===0)return fact(tag+'calcule '+display(a,b)+'.');
  if(kind===1)return fact(tag+'inverse les termes pour calculer '+display(b,a)+'.');
  if(kind===2){set(r(1,10),tb);return make('number',tag+'complète ? × '+b+' = '+product+'.',{a,b,missing:'groups'},a,'Le nombre de groupes est '+a+'. '+display(a,b)+' = '+product+'.','mental',['mental'])}
  if(kind===3){set(r(1,10),tb);return make('number',tag+'complète '+a+' × ? = '+product+'.',{a,b,missing:'quantity'},b,'Chaque groupe contient '+b+'. '+display(a,b)+' = '+product+'.','mental',['mental'])}
  if(kind===4){set(r(0,9),tb);return make('fields',tag+'donne '+display(a,b)+' puis '+display(a+1,b)+'.',{a,b,consecutive:true,fields:['Premier produit','Produit suivant']},[a*b,(a+1)*b],'Ajoute '+b+' pour passer de '+a*b+' à '+(a+1)*b+'.','mental',['mental'])}
  if(kind===5){set(r(2,10),tb);return make('repeated',tag+'construis l’addition répétée correspondant à '+display(a,b)+'.',{a,b,options:[...new Set([b,a,b+1,b-1].filter(n=>n>=0))]},repeated(a,b),explanation(a,b),'addition',['addition'])}
  if(kind===6){set(r(1,10),tb);return story(tag+storyPrompt())}
  if(kind===7){set(r(1,10),tb);return make('number',tag+'complète '+product+' = ? × '+b+'.',{a,b,missing:'groups',reverse:true},a,'Le facteur manquant est '+a+'.','mental',['mental'])}
  if(kind===8){set(r(0,10),tb);return make('choice',tag+'choisis le produit égal à '+display(a,b)+'.',{a,b,options:[String(product),String(product+b),String(product===0?1:product-1)],variant:'choice'},String(product),explanation(a,b),'mental',['mental'])}
  set(r(1,10),tb);return make('number',tag+'complète '+product+' = '+a+' × ?.',{a,b,missing:'quantity',reverse:true},b,'Le nombre répété est '+b+'.','mental',['mental']);
 }
 switch(k){
 case 1:{let p=preset?'Il y a 5 sachets de 6 pommes. Combien de pommes y a-t-il ?':storyPrompt();return kit(p,'groups')}
 case 2:{set(r(2,advanced?8:6),r(2,advanced?15:9));let equal=r(0,1)===1,groups=Array(a).fill(b);if(!equal){let i=r(0,a-1);groups[i]+=r(0,1)?1:-1}return make('choice','Observe les '+a+' groupes : '+groups.join(' ; ')+' objets. Sont-ils tous identiques ?', {a,b,groups,options:['Identiques','Différents']},equal?'Identiques':'Différents',equal?'Tous les groupes contiennent '+b+' objets.':'Pour multiplier, tous les groupes doivent avoir la même quantité.','groups',['groups'])}
 case 3:{return kit('Construis exactement '+a+' groupes, avec '+b+' objets dans chaque groupe. Combien d’objets as-tu construits ?','groups')}
 case 4:{return make('fields',person+' dessine '+a+' groupes de '+b+' objets. Indique les deux facteurs dans le bon ordre.',{a,b,fields:['Nombre de groupes','Objets par groupe']},[a,b],a+' groupes ; '+b+' objets dans chacun. '+display(a,b)+' = '+product+'.','groups',['groups'])}
 case 5:{return kit('Dessine '+a+' rangées de '+b+' cubes. Combien de cubes contient ton dessin ?','array')}
 case 6:{return kit('Construis '+a+' groupes de '+b+' objets et additionne les quantités de chaque groupe. Quel est le total ?','addition')}
 case 7:{return make('fields','Transforme '+repeated(a,b).join(' + ')+' en une multiplication. Quels sont les deux facteurs ?', {a,b,fields:['Nombre de termes','Valeur d’un terme']},[a,b],repeated(a,b).join(' + ')+' = '+display(a,b)+' = '+product+'.','mental',['mental'])}
 case 8:{return make('repeated','Construis l’addition répétée qui correspond à '+display(a,b)+'.',{a,b,options:[...new Set([b,a,b+1,b-1].filter(n=>n>=0))]},repeated(a,b),explanation(a,b),'addition',['addition'])}
 case 9:{if(a+b===product)set(a,b+1);return make('choice','Quel signe complète '+a+' ? '+b+' = '+product+' pour représenter '+a+' groupes de '+b+' ?', {a,b,options:['+','−','×','=']},'×','Le signe × indique combien de fois prendre '+b+'. '+display(a,b)+' = '+product+'.','mental',['mental'])}
 case 10:{if(!preset)set(r(2,advanced?7:10),r(advanced?11:1,advanced?30:10));if(product>100){if(advanced)set(r(2,Math.max(2,Math.floor(100/b))),b);else set(a,Math.floor(100/a))}return kit('Sur la droite, pars de zéro et fais '+a+' sauts égaux de '+b+'. Où arrives-tu ?','line')}
 case 11:{return kit('Construis '+a+' lignes de '+b+' cubes. Combien de cubes y a-t-il au total ?','array')}
 case 12:{return make('fields','Un rectangle contient '+a+' lignes de '+b+' cubes. Inverse lignes et colonnes, puis donne les nouvelles dimensions et le total.',{a,b,fields:['Nouvelles lignes','Cubes par nouvelle ligne','Total']},[b,a,product],display(a,b)+' = '+display(b,a)+' = '+product+'. La collection ne change pas.','array',['array','mental'])}
 case 13:{let side=r(0,3),v=r(2,advanced?20:10);set(side===0?0:side===1?1:Math.min(v,10),side===2?0:side===3?1:v);let f=r(0,3);if(f===0)return kit('Construis les groupes indiqués dans '+display(a,b)+'. Combien d’objets restent au total ?','zeroone')
  if(f===1)return fact('Complète : '+display(a,b)+' = …');
  if(f===2)return make('choice','Le produit '+display(a,b)+' est-il égal à zéro ?', {a,b,options:['Oui','Non'],variant:'zero'},product===0?'Oui':'Non',explanation(a,b),'mental',['mental']);
  return story(person+' compte '+a+' '+noun[0]+' contenant chacun '+b+' '+noun[1]+'. Quel est le total ?')}
 case 23:{set(r(advanced?5:3,10),r(advanced?11:2,advanced?20:10));let known=a-1;return make('number','Tu sais que '+display(known,b)+' = '+known*b+'. Utilise ce résultat pour retrouver '+display(a,b)+'.',{a,b,known,knownProduct:known*b},product,'Ajoute une fois '+b+' : '+known*b+' + '+b+' = '+product+'.','mental',['mental','groups','decompose'])}
 case 24:{set(r(advanced?4:2,advanced?10:7),r(advanced?40:11,advanced?99:39));if(preset)set(...preset);return kit('Décompose '+b+' en dizaines et unités pour calculer '+display(a,b)+'.','decompose',{explain:display(a,b)+' = '+a+' × '+(b-b%10)+' + '+a+' × '+b%10+' = '+a*(b-b%10)+' + '+a*(b%10)+' = '+product+'.'})}
 case 25:{set(r(1,10),r(1,advanced?20:10));let missing=r(0,1)?'groups':'quantity';let prompt='Trouve le facteur manquant : '+(missing==='groups'?'? × '+b:a+' × ?')+' = '+product+'.';return make(advanced?'number':'kit',prompt,{a,b,missing},missing==='groups'?a:b,'On retrouve '+a+' groupes de '+b+' objets. '+display(a,b)+' = '+product+'.',advanced?'mental':'missing',advanced?['mental']:['missing'])}
 case 26:{set(r(1,10),r(1,advanced?20:10));let c=r(1,10),d=r(1,advanced?20:10),other=c*d;return make('kit','Compare '+display(a,b)+' et '+display(c,d)+'. Choisis <, = ou >.',{a,b,c,d},product===other?'=':product<other?'<':'>',product+' '+(product===other?'=':product<other?'<':'>')+' '+other+'.','compare',['compare'])}
 case 27:{set(r(2,9),r(11,99));return make('written','Approfondissement facultatif : pose et calcule '+display(b,a)+'. Aligne les chiffres et traite les retenues.',{a,b},product,'Multiplie chaque chiffre de droite à gauche, avec les retenues. '+display(b,a)+' = '+product+'.','written',['written'])}
 case 28:{set(r(2,10),r(advanced?11:2,advanced?35:10));return story(storyPrompt())}
 case 29:{set(r(2,10),r(advanced?11:2,advanced?50:15));let minus=r(0,1)===1,delta=r(1,minus?Math.max(1,product-1):Math.min(100,1000-product)),final=minus?product-delta:product+delta;return make('fields',person+' prépare '+a+' '+noun[0]+' de '+b+' '+noun[1]+' chacun. '+(minus?person+' en donne ensuite '+delta+' éléments.':person+' ajoute ensuite '+delta+' éléments.')+' Indique le total avant et après ce changement.',{a,b,delta,minus,fields:['Total des groupes','Total final']},[product,final],display(a,b)+' = '+product+'. Puis '+product+(minus?' − ':' + ')+delta+' = '+final+'.','mental',['mental','groups','decompose'])}
 case 30:{set(r(0,10),r(0,10));let f=r(0,advanced?3:2);if(f===1&&a>0&&b>0)return make('number','Automatisme : complète '+a+' × ? = '+product+'.',{a,b,missing:'quantity'},b,'Le facteur manquant vaut '+b+'.','mental',['mental'])
 if(f===2&&a>0&&b>0)return make('number','Automatisme : complète '+product+' = ? × '+b+'.',{a,b,missing:'groups'},a,'Le facteur manquant vaut '+a+'.','mental',['mental'])
 return fact('Automatisme : calcule '+display(a,b)+'.')}
 default:throw Error('Compétence '+k)
 }
}
const seen=new Map(),prompts=new Set(),seq=new Map(),tasks={},levels=[];
function task(k,mode,phase,preset,special){let bank=seen.get(k)||new Set();seen.set(k,bank);let no=seq.get(k)||0;for(let j=0;j<12000;j++){no++;let q=mk(k,mode,(k*297221+no*18371+(mode==='a'?701:199))>>>0,phase,preset,special),data={...q.data};if(q.kind==='choice'||q.kind==='repeated')data.options=data.options.slice().sort();let sig=JSON.stringify([q.kind,data,q.expected,q.prompt.normalize('NFC').replace(/\s+/g,' ')]),pk=q.prompt.normalize('NFC').replace(/\s+/g,' ').toLocaleLowerCase('fr');if(bank.has(sig)||prompts.has(pk)){if(preset)preset=null;continue}bank.add(sig);prompts.add(pk);seq.set(k,no);return {...q,t:'m056m',phase,id:'mul-'+k+'-'+mode+'-'+no,sig,hint:q.explain,ok:'Oui. '+q.explain}}throw Error('Banque épuisée '+k+' '+mode+' '+phase)}
const example=q=>({t:'teach',title:q.nt+' · Exemple illustré',say:q.prompt+' '+q.explain,html:'<div class="mul-example"><p class="big">'+esc(q.prompt)+'</p><div data-mul-v="'+esc(q.id)+'"></div><p><strong>Je raisonne :</strong> '+esc(q.explain)+'</p></div>',mulExample:q.id});
const cum=[[1,4,7,10,13,16,19,22,25,28],[2,5,8,11,14,17,20,23,26,29],[3,6,9,12,15,18,21,24,30,27]];
const refs={1:[5,6],10:[4,3],11:[4,6],12:[4,6],24:[4,13],17:[3,3]};
function level(k,mode){let spec=specs[k-1],get=(phase,sk=k,preset=null,special=null)=>{let q=task(sk,mode,phase,preset,special);tasks[q.id]=q;return q};
 let ex=[get('example',k===31?1:k,mode==='s'?refs[k]:null),get('example',k===31?24:k)],guided=Array.from({length:3},(_,i)=>get('guided',k===31?[6,12,24][i]:k,null,tableFor[k]&&i===0?'construct':null)),practice=Array.from({length:5},(_,i)=>get('practice',k===31?[10,18,22,25,29][i]:k)),banks=cum.map(list=>Array.from({length:10},(_,i)=>get('assessment',k===31?(mode==='s'&&list[i]===27?28:list[i]):k))),remedy=Array.from({length:5},(_,i)=>get('remediation',k===31?[3,8,24,25,28][i]:k));
 return {id:ID(k,mode),k,mode,title:spec.title,goal:spec.goal,period:spec.period,examples:ex.map(example),guided,practice,banks,remedy}}
for(let {skill:k} of specs){if(k!==27)levels.push(level(k,'s'));levels.push(level(k,'a'))}
// MBIS : transfert du résultat connu en avancé, sans régénérer les banques.
// Les anciens calculs/réponses et IDs restent valables ; seule l'approche
// proposée change. Les facteurs manquants et produits avec zéro sont gardés.
const mbisElision=text=>text.replace(/\bde (Inès|Amir|Oscar|Émile|Aya|Ilyes|autocollants|images)\b/g,'d’$1');
for(const q of Object.values(tasks)){
 q.prompt=mbisElision(q.prompt);
 if(q.skill===30&&q.mode==='a'&&q.kind==='number'&&!q.data.missing&&q.data.a>0&&q.data.b>0){
  const {a,b}=q.data,z=a*b,known=a===1?2:a-1,knownProduct=known*b,delta=z-knownProduct;
  Object.assign(q.data,{known,knownProduct,mbisTransfer:true});
  q.prompt='Automatisme : tu sais que '+display(known,b)+' = '+knownProduct+'. Utilise ce résultat pour retrouver '+display(a,b)+'.';
  q.explain=(delta>0?'Ajoute une fois ':'Retire une fois ')+b+' : '+knownProduct+(delta>0?' + ':' − ')+b+' = '+z+'.';
  q.hint=q.explain;q.ok='Oui. '+q.explain;q.method='mental';q.alternatives=['mental','groups','decompose'];
 }
 const data={...q.data};if(q.kind==='choice'||q.kind==='repeated')data.options=data.options.slice().sort();
 q.sig=JSON.stringify([q.kind,data,q.expected,q.prompt.normalize('NFC').replace(/\s+/g,' ')]);
}
for(const l of levels)l.examples=l.examples.map(e=>example(tasks[e.mulExample]));

const meta=levels.map(l=>({id:l.id,period:l.period,domain:[28,29].includes(l.k)?'prob':'calc',track:l.mode,pre:(l.mode==='a'?[ID(l.k===27?24:l.k,'s')]:(PRE[l.k]||[]).map(k=>ID(k,'s'))).concat(l.k===29?['m056a-29-s']:[]),required:(l.mode==='a'?[ID(l.k===27?24:l.k,'s')]:(PRE[l.k]||[]).map(k=>ID(k,'s'))),...(l.mode==='a'?{reason:l.k===27?'Découverte facultative du calcul posé, attendu au CE2. Aucune compétence scolaire n’en dépend.':'Approfondissement facultatif : nouveaux contextes, facteurs à retrouver, raisonnements et nombres plus grands.'}:{})}));
const getLevel=id=>levels.find(x=>x.id===id);
const mission=(l,b=0)=>({id:l.id,name:l.title+(l.mode==='a'?' · Avancé':''),sub:l.goal,cls:'gn',badge:'✖️',mth:true,mathMul056D:true,_sp:true,mathContentVersion:VERSION+'-b'+b,steps:JSON.parse(JSON.stringify([...l.examples,...l.guided,...l.practice,...l.banks[b]]))});
function install(M){for(const l of levels)if(!M.some(x=>x.id===l.id))M.push(mission(l))}
function prepare(m,s){let l=getLevel(m.id);if(!l)return;let r=root.MRMATH056B?.peek(s,m.id),last=r?.active?.contentVersion||r?.last?.contentVersion,n=Number(last?.match(/-b([0-2])$/)?.[1]);Object.assign(m,mission(l,Number.isInteger(n)?(n+1)%3:0))}
const target=id=>replaceOld[id]?ID(replaceOld[id],'s'):null;
function plan(base){return [...base.map(x=>target(x.id)?{...x,archived:true}:x),...meta].sort((a,b)=>a.period-b.period)}
function historical(s,id){let l=getLevel(id);return !!l&&(OLD[l.k]||[]).some(k=>s[k]||root.MRMATH056B?.peek(s,k)?.certified)}
function prereqSatisfied(s,id){if(root.MRMATH056B?.peek(s,id)?.certified)return true;let t=target(id);return !!t&&!!root.MRMATH056B?.peek(s,t)?.certified}
root.MRMATHMUL056D_DATA={VERSION,ID,specs,levels,tasks,OLD,replaceOld,meta,tableFor,writtenTrace,repeated,getLevel,install,prepare,plan,target,historical,prereqSatisfied};
})(typeof window==='undefined'?globalThis:window);
