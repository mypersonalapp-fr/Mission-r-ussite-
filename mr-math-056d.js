/* MR-MATH-056D — compléments du programme CE1, distincts du chantier général.
 * Programme BO 31/10/2024, annexe 4, fractions d'un tout et gestion des données.
 * Activités concrètes interactives, verbalisation puis écriture symbolique.
 * Trois banques d'évaluation par compétence, entraînement distinct, moteur P0.
 */
(function(root){
'use strict';
const version='056d-1',denoms=[2,3,4,5,6,8,10],ids=['m056d-fr-add','m056d-fr-sub','m056d-fr-complement','m056d-data-table','m056d-data-bar'];
const safe=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={add:'Additionner des fractions d’un même tout',sub:'Soustraire des fractions d’un même tout',comp:'Compléter une fraction jusqu’à 1',table:'Recueillir des données et construire un tableau',bar:'Construire un diagramme en barres'};
function nth(n){return ({2:'demi',3:'tiers',4:'quart',5:'cinquième',6:'sixième',8:'huitième',10:'dixième'})[n]}
function f(n,d){return n+'/'+d}
function model(op,n){return op==='add'?'J’ajoute les parts prises. Le tout reste partagé en '+n+' parts égales.':op==='sub'?'Je retire des parts prises. Le tout reste partagé en '+n+' parts égales.':'Je cherche les parts manquantes pour recouvrir le tout, partagé en '+n+' parts égales.'}
const otherModels=['Je change le nombre de parts du tout parce que le résultat change.','J’utilise des parts de tailles différentes pour compter plus vite.'];
function fraction(op,n,a,b,phase,kind,context){
 const expected=op==='add'?a+b:op==='sub'?a-b:n-a;
 let expr=op==='comp'?f(a,n)+' + ? = 1':f(a,n)+(op==='add'?' + ':' − ')+f(b,n)+' = ?';
 const q=kind==='manip'?(op==='add'?'Colorie '+b+' part'+(b>1?'s':'')+' supplémentaire'+(b>1?'s':'')+' du même tout.':op==='sub'?'Retire '+b+' part'+(b>1?'s':'')+' parmi celles déjà coloriées.':'Colorie les parts qui manquent pour obtenir le tout.'): 'Écris la fraction manquante, avec le même dénominateur.';
 const m=model(op,n),rotation=(a+n)%3,choices=[m,...otherModels],options=choices.slice(rotation).concat(choices.slice(0,rotation));
 return {t:'m056d',phase,kind:'fraction',mode:kind,op,n,a,b,expr,context,q:context+' '+q,expected,options,ans:options.indexOf(m),nt:labels[op],hint:op==='comp'?'Soustrais le nombre de parts déjà coloriées au nombre total de parts. Le dénominateur reste le même.':'Additionne ou soustrais les nombres de parts prises, sans modifier le nombre de parts égales du tout.',ok:'Oui : '+f(expected,n)+(expected===n?' = 1.':'.')};
}
const examples={add:[6,2,3],sub:[5,4,2],comp:[10,6,4]};
const training={add:[[4,1,2],[5,2,1],[8,3,2],[10,4,5]],sub:[[4,3,1],[5,5,2],[8,6,3],[10,9,5]],comp:[[5,4,1],[8,5,3],[10,7,3],[4,1,3]]};
// Deliberately balanced forms: small/large denominators, unit/non-unit terms,
// cases with remainder zero and a complete whole. Each evaluation tuple is unique.
const sets={
 add:[
 [[2,1,1],[3,1,2],[4,1,1],[5,2,2],[6,3,2],[8,2,4],[10,3,4],[6,4,2],[8,5,1],[10,6,4]],
 [[3,2,1],[4,2,2],[5,1,3],[6,1,4],[8,3,4],[10,2,6],[5,3,2],[6,2,2],[8,6,2],[10,5,3]],
 [[3,1,1],[4,3,1],[5,4,1],[6,4,1],[8,4,3],[10,4,4],[6,3,3],[8,2,5],[10,7,2],[10,3,7]]],
 sub:[
 [[2,1,1],[3,2,1],[4,4,1],[5,3,2],[6,5,3],[8,6,2],[10,7,3],[6,4,1],[8,8,4],[10,10,5]],
 [[2,2,1],[3,3,2],[4,2,1],[5,4,1],[6,6,3],[8,5,2],[10,8,4],[5,2,2],[8,7,4],[10,6,1]],
 [[3,3,1],[4,4,3],[5,5,1],[6,3,2],[8,8,3],[10,9,3],[6,5,1],[8,4,4],[10,10,2],[10,5,4]]],
 comp:[
 [[2,1],[4,1],[5,1],[6,2],[8,2],[10,2],[6,5],[8,6],[10,7],[10,9]],
 [[3,1],[4,2],[5,2],[6,1],[8,1],[10,1],[5,4],[8,5],[10,5],[10,8]],
 [[3,2],[4,3],[5,3],[6,3],[8,3],[10,3],[6,4],[8,4],[8,7],[10,4]]]
};
function chooseFractions(op){return sets[op].flat().map(([n,a,b])=>[n,a,op==='comp'?n-a:b])}
const frContexts=['Imagine une feuille de papier partagée en parts égales.','Imagine la même tablette rectangulaire.','Imagine un ruban partagé exactement.','Observe un seul rectangle quadrillé.','Imagine un tout transparent colorié.','Observe les parts égales d’un seul tout.'];
const symbolContexts=['Écriture sans dessin.','Calcul de parts égales.','Calcul symbolique du même tout.','Écriture fractionnaire du résultat.','Même tout, sans manipulation.'];
function friction(op){
 const practice=training[op].map(([n,a,b],i)=>fraction(op,n,a,b,'practice',i<3?'manip':'symbol',['Exerce-toi sur une bande.','Exerce-toi avec des carreaux.','Exerce-toi avec une bande de papier.','Réinvestis la méthode sans dessin.'][i]));
 const all=chooseFractions(op),forms=Array.from({length:3},(_,p)=>all.slice(p*10,p*10+10).map(([n,a,b],i)=>fraction(op,n,a,b,'assessment',i<5?'manip':'symbol',(i<5?frContexts:symbolContexts)[(p+i)%(i<5?frContexts.length:symbolContexts.length)])));
 return {practice,forms};
}
const topics=[
 ['Choix fictifs d’un fruit',['pomme','poire','banane','orange']],
 ['Choix fictifs d’un sport',['judo','basket','danse','vélo']],
 ['Couleurs choisies pour un dessin',['rouge','bleu','vert','jaune']],
 ['Trajets fictifs vers l’école',['à pied','bus','vélo','voiture']],
 ['Choix fictifs d’un animal',['chat','chien','lapin','oiseau']],
 ['Livres empruntés par thème',['contes','animaux','aventures']],
 ['Garnitures choisies pour une crêpe',['miel','citron','chocolat']],
 ['Objets choisis pour la classe',['règle','gomme','crayon','cahier']],
 ['Choix fictifs d’une fleur',['rose','tulipe','iris','lilas']],
 ['Activités choisies à la récréation',['corde','ballon','marelle','course']],
 ['Formes retenues pour une affiche',['rond','carré','triangle','rectangle']],
 ['Choix fictifs de boissons',['eau','jus','lait']],
 ['Objets récoltés dans une boîte',['jeton','bille','cube','perle']],
 ['Choix fictifs d’un atelier',['dessin','lecture','musique','jeu','sport']],
 ['Choix fictifs d’un goûter',['pain','fruit','biscuit','compote']],
 ['Choix fictifs de légumes',['carotte','tomate','navet','poireau']],
 ['Choix fictifs d’un instrument',['flûte','tambour','piano','guitare']],
 ['Objets trouvés lors d’une chasse au trésor',['galet','feuille','plume','gland']]
];
function makeData(index,kind,phase){
 const topic=topics[(index+(kind==='bar'?7:0))%topics.length],categories=topic[1].slice();
 // Integer counts 1–5, with occasional zero representing a category not observed.
 const counts=categories.map((_,j)=>(index*3+j*2+Math.floor(index/3)*j+(kind==='bar'?2:0))%5+1);
 if(index%6===0)counts[(index+2)%counts.length]=0;
 let pool=[];counts.forEach((c,j)=>{for(let k=0;k<c;k++)pool.push(j)});
 // Deterministic interleaving: genuinely collect one observation at a time.
 let s=(index+1)*7919+(kind==='bar'?17:3);for(let i=pool.length-1;i>0;i--){s=(s*48271)%2147483647;let j=s%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}
 const a=(index+1)%counts.length,b=(a+1)%counts.length,kindInterp=index%3,answer=kindInterp===0?counts.reduce((x,y)=>x+y,0):kindInterp===1?counts[a]:Math.abs(counts[a]-counts[b]);
 const ask=kindInterp===0?'Combien d’observations y a-t-il en tout ?':kindInterp===1?'Combien d’observations correspondent à « '+categories[a]+' » ?':'Quel est l’écart entre les effectifs de « '+categories[a]+' » et « '+categories[b]+' » ?';
 // Index explicit for stable distinct data sets. No actual children or surveys.
 const integrated=kind==='bar'&&index%3===0;return {t:'m056d',phase,kind:'data',mode:kind,integrated,topic:topic[0],categories,counts,observations:pool,interp:kindInterp,a,b,ask,answer,q:topic[0]+'. '+(kind==='table'?'Classe chaque observation, complète le tableau et réponds à la question.':integrated?'Recueille et classe les observations, produis le tableau, puis construis le diagramme.':'Construis un diagramme en barres à partir du tableau, puis réponds à la question.'),nt:labels[kind],hint:kind==='table'?'Classe chaque observation une seule fois puis compte les marques de chaque catégorie.':'Une graduation vaut une observation. Chaque barre doit atteindre le nombre du tableau.',index};
}
function dataBank(kind){return {practice:Array.from({length:4},(_,i)=>makeData(i,kind,'practice')),forms:Array.from({length:3},(_,p)=>Array.from({length:10},(_,i)=>makeData(4+p*10+i,kind,'assessment')))}}
const banks={add:friction('add'),sub:friction('sub'),comp:friction('comp'),table:dataBank('table'),bar:dataBank('bar')};
const keys=['add','sub','comp','table','bar'];
const catalogue=keys.map((key,i)=>({id:ids[i],key,name:labels[key],sub:i<3?'Parts égales · manipulation puis calcul':'Enquête fictive · construction et interprétation',badge:i<3?'🍕':'📊',cls:'gn',mth:true,mathCoverage:true}));
function strip(n,a,b=0,mode='add'){
 return '<div role="img" aria-label="Schéma de parts égales" style="display:grid;grid-template-columns:repeat('+n+',minmax(0,1fr));width:100%;max-width:270px;margin:10px auto;gap:2px">'+Array.from({length:n},(_,i)=>'<span style="min-height:36px;border:1px solid #2459e6;background:'+(mode==='sub'?i<a-b?'#91b7ff':i<a?'#efb0b0':'#fff':i<a?'#91b7ff':i<a+b?'#9fe0b9':'#fff')+';display:grid;place-items:center;font-weight:700">'+(mode==='sub'&&i>=a-b&&i<a?'×':'')+'</span>').join('')+'</div>';
}
function tableHTML(categories,counts){
 return '<table style="width:100%;max-width:330px;margin:8px auto;border-collapse:collapse"><caption style="font-weight:700">Résultats de la collecte fictive</caption><thead><tr><th style="border:1px solid #9db2d7;padding:5px">Catégorie</th><th style="border:1px solid #9db2d7;padding:5px">Effectif</th></tr></thead><tbody>'+categories.map((c,i)=>'<tr><th scope="row" style="text-align:left;border:1px solid #9db2d7;padding:5px;overflow-wrap:anywhere">'+safe(c)+'</th><td style="text-align:center;border:1px solid #9db2d7;padding:5px">'+counts[i]+'</td></tr>').join('')+'</tbody></table>';
}
function chartHTML(categories,heights,max){
 const w=300,h=190,base=150,top=15,left=35,space=(w-left-8)/categories.length,delta=(base-top)/Math.max(1,max);
 let body='';for(let i=0;i<=max;i++){let y=base-i*delta;body+='<line x1="'+left+'" x2="'+(w-8)+'" y1="'+y+'" y2="'+y+'" stroke="#c2d0e8" stroke-width="1"/><text x="27" y="'+(y+4)+'" font-size="11" text-anchor="end" fill="#24324d">'+i+'</text>'}
 body+='<line x1="'+left+'" x2="'+left+'" y1="'+top+'" y2="'+base+'" stroke="#24324d" stroke-width="2"/><line x1="'+left+'" x2="'+(w-8)+'" y1="'+base+'" y2="'+base+'" stroke="#24324d" stroke-width="2"/>';
 heights.forEach((n,i)=>{let center=left+space*(i+.5),barWidth=Math.min(38,space-12);body+='<rect data-bar="'+i+'" x="'+(center-barWidth/2)+'" y="'+(base-delta*n)+'" width="'+barWidth+'" height="'+(delta*n)+'" fill="#5379d3" stroke="#25498f"/><text x="'+center+'" y="'+(base+15)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#24324d">'+(i+1)+'</text>'});
 return '<svg viewBox="0 0 '+w+' '+h+'" width="100%" style="max-width:330px;display:block;margin:auto" role="img" aria-label="Diagramme en barres, axe vertical gradué de un en un">'+body+'</svg><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:.9em">'+categories.map((c,i)=>'<span>'+(i+1)+' = '+safe(c)+'</span>').join(' · ')+'</div>';
}
function lessons(key){
 if(key==='add'||key==='sub'||key==='comp'){
  const [n,a,b]=examples[key],r=key==='add'?a+b:key==='sub'?a-b:n-a;
  const title=labels[key],expr=key==='comp'?f(a,n)+' + '+f(r,n)+' = '+f(n,n)+' = 1':f(a,n)+(key==='add'?' + ':' − ')+f(b,n)+' = '+f(r,n);
  let intro=key==='add'?'On réunit des parts prises dans deux fractions du même tout.':key==='sub'?'On retire des parts prises dans un même tout.':'Le tout entier correspond à toutes ses parts égales.';
  let html='<p>'+intro+'</p><p>Le tout est partagé en <b>'+n+' parts égales</b>.</p>'+strip(n,a,key==='comp'?r:b,key==='sub'?'sub':'add')+'<p>'+safe(key==='sub'?'Les cases barrées sont les parts retirées.':'Le bleu montre les parts de départ ; le vert montre les parts ajoutées.')+'</p><p class="big">'+expr+'</p><p><b>'+safe(model(key,n))+'</b></p><p>Le dénominateur reste '+n+'. Explique à voix haute pourquoi. Ensuite cache le dessin avec une feuille et refais le calcul.</p>';
  return [{t:'teach',title,say:intro+' '+expr+'. '+model(key,n),html},{t:'teach',title:'Du papier au calcul',say:'Plie une bande de papier en parts égales. Colorie, ajoute ou retire les parts nécessaires. Explique le calcul avec tes mots.',html:'<p>Si tu as une feuille de papier, trace une bande partagée en parts égales. Avec un crayon, représente les parts de départ, puis les parts ajoutées ou retirées.</p><p>Dis à voix haute : « Mon tout est partagé en … parts égales. Je cherche … parts. » La taille des parts ne change pas.</p><p>Quatre entraînements guidés sont suivis de dix exercices évalués, qui mesureront tes premières réponses. Une lecture orale ne sera pas notée automatiquement.</p>'}];
 }
 const exCats=['carré','rond','triangle'],ex=[0,1,2,0,1,0,2,1,0],counts=[4,3,2];
 const html=key==='table'?'<p>Une enquête fictive demande de choisir une forme. Voici les observations, dans l’ordre :</p><p class="big">'+ex.map(i=>exCats[i]).join(' · ')+'</p><p>Je classe chaque choix dans la bonne catégorie, sans l’oublier ni le compter deux fois. Je compte ensuite les marques.</p>'+tableHTML(exCats,counts)+'<p>4 + 3 + 2 = 9 observations.</p>':'<p>Le tableau donne les résultats d’une enquête fictive sur les formes préférées.</p>'+tableHTML(exCats,counts)+'<p>Sur le diagramme, chaque graduation représente une observation. Une barre de 4 atteint la graduation 4 ; une barre de 3 atteint 3.</p>'+chartHTML(exCats,counts,4)+'<p>Le carré est choisi 4 fois : c’est une observation de plus que le rond (4 − 3 = 1).</p>';
 return [{t:'teach',title:labels[key],say:key==='table'?'Pour faire un tableau, je classe chaque observation une fois. Je compte chaque catégorie et j’écris son effectif.':'Pour construire un diagramme, je choisis une barre par catégorie. Chaque graduation représente une observation.',html},{t:'teach',title:'Je vérifie et j’explique',say:'Explique avec tes mots pourquoi la somme des effectifs est le nombre total d’observations. Tu peux refaire le tableau ou le diagramme sur papier.',html:'<p><b>À toi de manipuler :</b> sur une feuille, représente chaque observation par une petite marque. '+(key==='table'?'Range les marques par catégorie, compte-les et complète un tableau.':'Dessine une règle verticale graduée de un en un et une barre par catégorie. Utilise les carreaux du cahier pour garder la même unité.')+'</p><p>Explique ensuite ta réponse à voix haute. La collecte ci-dessous est fictive ; aucun nom ni renseignement personnel n’est demandé.</p><p>Quatre exercices guidés précèdent dix évaluations distinctes. Seules les évaluations déterminent la validation.</p>'}];
}
function steps(key,form){const b=banks[key];return [...lessons(key),...b.practice,...b.forms[form]].map(q=>JSON.parse(JSON.stringify(q)))}
function install(M){catalogue.forEach(c=>{if(!M.some(m=>m.id===c.id))M.push({...c,_sp:1,steps:steps(c.key,0),mathContentVersion:version+'-b0'})});}
function prepare(m,s){if(!m?.mathCoverage)return;const r=root.MRMATH056B?.peek(s,m.id),last=r?.active?.contentVersion||r?.last?.contentVersion;let prev=/\-b([012])$/.exec(last||'');const form=prev?(+prev[1]+1)%3:0;m.steps=steps(m.key,form);m._sp=1;m.mathContentVersion=version+'-b'+form;}
const css='<style>#m056d .m6grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:5px;max-width:310px;width:100%;margin:10px auto}#m056d button{min-height:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere}#m056d .m6field{width:72px;max-width:100%;font-size:18px;min-height:44px;box-sizing:border-box;padding:6px;border:2px solid #9fb2d9;border-radius:8px;text-align:center}#m056d .m6row{display:flex;gap:7px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:8px 0}#m056d .m6obs{display:flex;flex-wrap:wrap;gap:4px;max-width:100%;overflow-wrap:anywhere}#m056d .m6mark{border-radius:100%;background:#9fb6e9;width:12px;height:12px;display:inline-block}#m056d .m6prompt{font-size:1.1rem;line-height:1.45;margin:8px 0}#m056d .m6status{font-weight:700;font-size:.95rem;color:#526077}#m056d .m6bar{display:grid;grid-template-columns:minmax(60px,1fr) 44px 44px 44px;gap:4px;align-items:center;margin:5px 0}#m056d .m6bar b{text-align:center}#m056d .m6bar span{overflow-wrap:anywhere}#m056d td,#m056d th{overflow-wrap:anywhere;max-width:100%;}#m056d input{max-width:100%}</style>';
const field=(id,value,label)=>'<input class="m6field" type="text" inputmode="numeric" autocomplete="off" maxlength="3" id="'+id+'" aria-label="'+safe(label)+'" value="'+safe(value||'')+'">';
const validInt=x=>typeof x==='string'&&/^\d{1,3}$/.test(x.trim())?Number(x):null;
function draw(q){
 const w=st.m056d||(st.m056d={selected:[],n:'',d:'',model:-1,obs:0,groups:q.categories?.map(()=>[])||[],fields:q.categories?.map(()=> '')||[],bars:q.categories?.map(()=>0)||[],answer:'',stage:q.mode==='table'||q.integrated?'collect':'chart',done:false,msg:''});
 function grade(ok,msg){w.msg=fbBox(ok?'ok':'ko',msg);w.done=ok;render()}
 function render(){
  let body='<div class="m6status">'+(q.phase==='practice'?'Entraînement guidé · ne compte pas dans la note':'Évaluation · réponse au premier essai')+'</div><p class="m6prompt">'+safe(q.q)+'</p>';
  if(q.kind==='fraction'){
   body+='<p class="big" style="text-align:center;font-size:1.25rem">'+safe(q.expr)+'</p>';
   if(q.mode==='manip'){
    body+='<p>Un même tout partagé en '+q.n+' parts égales. '+(q.op==='sub'?'Touche les parts bleues à retirer.':'Touche les parts libres à colorier.')+'</p><div class="m6grid" style="grid-template-columns:repeat('+(q.n<=5?q.n:q.n/2)+',minmax(44px,1fr))" role="group" aria-label="Parts égales à manipuler">';
    for(let i=0;i<q.n;i++){let initial=i<q.a,picked=w.selected.includes(i),off=q.op==='sub'?!initial:initial,bg=initial?(q.op==='sub'&&picked?'#efb0b0':'#91b7ff'):(picked?'#9fe0b9':'#fff');
     body+='<button data-m6-part="'+i+'" aria-pressed="'+picked+'" aria-label="Part '+(i+1)+(initial?' déjà coloriée':' libre')+'" '+(off||w.done?'disabled':'')+' style="background:'+bg+';border:2px solid #5379d3;border-radius:6px;color:#172a4d;opacity:1">'+(picked?q.op==='sub'?'×':'✓':initial?'●':'○')+'</button>'}
    body+='</div><p class="m6status">'+(q.op==='sub'?'Parts retirées : ':'Parts ajoutées : ')+w.selected.length+'.</p>';
   }
   body+='<p><b>Écris la fraction '+(q.op==='comp'?'manquante':'résultat')+' : même dénominateur.</b></p><div style="display:grid;justify-content:center;text-align:center;gap:4px">'+field('m6-n',w.n,'Numérateur')+'<div style="border-top:4px solid #24324d"></div>'+field('m6-d',w.d,'Dénominateur')+'</div>';
   body+='<p>Comment expliques-tu ta démarche ? Choisis la phrase, puis dis-la avec tes mots.</p><div role="group" aria-label="Choisir une explication">'+q.options.map((o,i)=>'<button class="opt" data-m6-model="'+i+'" aria-pressed="'+(w.model===i)+'" style="display:block;width:100%;margin:5px 0;'+(w.model===i?'background:#dbe7ff;border:2px solid #2459e6':'')+'" '+(w.done?'disabled':'')+'>'+safe(o)+'</button>').join('')+'</div>';
  }else if(w.stage==='collect'){
   if(w.obs<q.observations.length){body+='<p><b>Observation '+(w.obs+1)+' / '+q.observations.length+' : '+safe(q.categories[q.observations[w.obs]])+'.</b></p><p>Touche la catégorie correspondante pour classer l’observation.</p><div class="m6grid">'+q.categories.map((c,i)=>'<button class="opt" data-m6-group="'+i+'">'+safe(c)+'</button>').join('')+'</div>'}
   else body+='<p>Collecte terminée. Compte les marques dans chaque catégorie et complète le tableau.</p>';
   body+='<table style="width:100%;border-collapse:collapse;margin:8px 0"><caption>Mon tableau de collecte</caption><thead><tr><th style="border:1px solid #9fb2d9;padding:4px">Catégorie</th><th style="border:1px solid #9fb2d9;padding:4px">Marques</th><th style="border:1px solid #9fb2d9;padding:4px">Effectif</th></tr></thead><tbody>'+q.categories.map((c,i)=>'<tr><th scope="row" style="text-align:left;border:1px solid #9fb2d9;padding:4px">'+safe(c)+'</th><td style="border:1px solid #9fb2d9;padding:4px"><div class="m6obs" aria-label="Marques de la catégorie">'+w.groups[i].map(()=>'<span class="m6mark"></span>').join('')+'</div></td><td style="border:1px solid #9fb2d9;padding:4px">'+(w.obs===q.observations.length?field('m6-table-'+i,w.fields[i],'Effectif '+c):'—')+'</td></tr>').join('')+'</tbody></table>';
   if(w.obs===q.observations.length&&!q.integrated)body+='<p><b>'+safe(q.ask)+'</b></p>'+field('m6-answer',w.answer,'Réponse à la question');
  }else{
   body+=tableHTML(q.categories,q.counts);
   body+='<p>Fais grandir ou diminuer chaque barre. Une graduation vaut exactement une observation.</p>'+chartHTML(q.categories,w.bars,Math.max(1,...q.counts)+2);
   body+=q.categories.map((c,i)=>'<div class="m6bar"><span>'+safe(c)+'</span><button class="ghost" data-m6-minus="'+i+'" aria-label="Diminuer '+safe(c)+'" '+(w.done?'disabled':'')+'>−</button><b aria-live="polite">'+w.bars[i]+'</b><button class="ghost" data-m6-plus="'+i+'" aria-label="Augmenter '+safe(c)+'" '+(w.done?'disabled':'')+'>+</button></div>').join('');
   body+='<p><b>'+safe(q.ask)+'</b></p>'+field('m6-answer',w.answer,'Réponse à la question');
  }
  if(q.phase==='practice')body+='<p class="note">Indice : '+safe(q.hint)+'</p>';
  if(q.kind!=='data'||w.stage!=='collect'||w.obs===q.observations.length)body+=w.done?nextBtn():'<button class="go" id="m6-check">'+(q.integrated&&w.stage==='collect'?'Vérifier le tableau et construire le diagramme ›':'Vérifier ✓')+'</button>';
  body+='<div aria-live="polite">'+w.msg+'</div>';
  app.innerHTML=head()+css+'<div id="m056d" class="card">'+body+'</div>';
  const g=id=>document.getElementById(id),bind=(id,key)=>{const e=g(id);if(e)e.oninput=()=>{w[key]=e.value}};
  bind('m6-n','n');bind('m6-d','d');bind('m6-answer','answer');
  q.categories?.forEach((_,i)=>{const e=g('m6-table-'+i);if(e)e.oninput=()=>w.fields[i]=e.value});
  if(w.done)app.querySelectorAll('#m056d input').forEach(e=>e.disabled=true);
  app.querySelectorAll('[data-m6-part]').forEach(e=>e.onclick=()=>{if(w.done)return;const i=+e.dataset.m6Part;w.selected.includes(i)?w.selected.splice(w.selected.indexOf(i),1):w.selected.push(i);render()});
  app.querySelectorAll('[data-m6-model]').forEach(e=>e.onclick=()=>{w.model=+e.dataset.m6Model;render()});
  app.querySelectorAll('[data-m6-group]').forEach(e=>e.onclick=()=>{const i=+e.dataset.m6Group;if(w.done||w.obs>=q.observations.length)return;
   if(i!==q.observations[w.obs]){w.msg=fbBox('ko','Cette observation appartient à une autre catégorie. Relis son nom.');render();return}
   w.groups[i].push(w.obs);w.obs++;w.msg='';render()});
  app.querySelectorAll('[data-m6-plus]').forEach(e=>e.onclick=()=>{const i=+e.dataset.m6Plus;if(w.done||w.bars[i]>=Math.max(...q.counts)+2)return;w.bars[i]++;render()});
  app.querySelectorAll('[data-m6-minus]').forEach(e=>e.onclick=()=>{const i=+e.dataset.m6Minus;if(w.done||w.bars[i]<=0)return;w.bars[i]--;render()});
  const ck=g('m6-check');if(ck)ck.onclick=()=>{
   if(w.done)return;
   if(q.kind==='fraction'){
    const needed=q.op==='comp'?q.n-q.a:q.b;
    if(q.mode==='manip'&&w.selected.length!==needed)return grade(false,'Vérifie le nombre de parts '+(q.op==='sub'?'retirées':'ajoutées')+'.');
    if(validInt(w.n)!==q.expected||validInt(w.d)!==q.n)return grade(false,'Recompte les parts cherchées. Le dénominateur reste '+q.n+'.');
    if(w.model!==q.ans)return grade(false,'Le tout ne change pas : les parts restent égales. Revois ton explication.');
    return grade(true,q.ok);
   }
   if(w.stage==='collect'&&w.fields.some((v,i)=>validInt(v)!==q.counts[i]))return grade(false,'Recompte les marques pour compléter chaque ligne du tableau.');
   if(q.integrated&&w.stage==='collect'){w.stage='chart';w.msg='';render();return}
   if(q.mode==='bar'&&w.bars.some((v,i)=>v!==q.counts[i]))return grade(false,'Compare la hauteur de chaque barre à l’effectif écrit dans le tableau.');
   if(validInt(w.answer)!==q.answer)return grade(false,'Relis la question : elle demande une lecture, un total ou un écart.');
   return grade(true,'Oui : tu as construit '+(q.mode==='table'?'le tableau':'le diagramme')+' et répondu correctement. Résultat : '+q.answer+'.');
  };
  const nx=g('next');if(nx)nx.onclick=next;const back=g('back');if(back)back.onclick=maths;const prev=g('prevst');if(prev)prev.onclick=()=>{cur.i=Math.max(0,cur.i-1);st={};step()};
 }
 render()
}
root.MRMATH056D={version,ids,keys,labels,catalogue,banks,steps,install,prepare,draw};
})(typeof window!=='undefined'?window:globalThis);
