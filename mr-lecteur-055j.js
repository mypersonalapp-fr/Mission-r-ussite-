/* MR-FR-055J : carnet de lecteur accompagné et lectures longues originales.
   Données limitées au profil, aucun score automatique pour une œuvre non lue. */
(function(root){'use strict';
const data=[
 {id:'recit',title:'Le message de la cabane',genre:'Récit',lines:[
 'Mercredi, Éloïse et Nino vont au parc avec leur grand-mère.',
 'Ils retrouvent la petite cabane en bois près du vieux chêne.',
 'Sur un banc, Éloïse aperçoit une enveloppe jaune.',
 'Elle n’ose pas l’ouvrir, car elle ne sait pas à qui elle appartient.',
 'Nino lit les mots écrits sur l’enveloppe : « Pour le gardien du parc ».',
 'Les enfants cherchent le gardien près de la mare, mais il n’est pas là.',
 'Ils demandent à leur grand-mère de les accompagner jusqu’au portail.',
 'Une dame arrose les plantes devant la loge.',
 'Elle leur indique que le gardien répare le grillage au fond du jardin.',
 'Les enfants le rejoignent et lui tendent l’enveloppe.',
 'Le gardien sourit : il attendait les plans de réparation de la cabane.',
 'Il remercie les enfants et leur propose de revenir samedi.',
 'Ce jour-là, la cabane sera de nouveau ouverte.',
 'En rentrant, Éloïse raconte l’aventure à son frère.',
 'Elle est fière d’avoir respecté ce qui ne lui appartenait pas.'],
 q:[['Pourquoi Éloïse ne veut-elle pas ouvrir l’enveloppe ?','Elle ne sait pas à qui elle appartient.',['Elle a peur du gardien.','Elle ne sait pas lire.'],'Elle explique qu’elle ignore à qui appartient l’enveloppe.'],['Où les enfants trouvent-ils finalement le gardien ?','Au fond du jardin.',['Près de la mare.','Sur le banc.'],'La dame indique ce lieu aux enfants.'],['Que contient l’enveloppe ?','Des plans de réparation.',['Une invitation à une fête.','Des graines pour les plantes.'],'Le gardien précise qu’il attendait les plans.'],['Quel titre correspond le mieux à cette histoire ?','Une enveloppe retrouvée',['La course dans le parc','Un pique-nique au bord de la mare'],'Le récit suit la recherche du destinataire de l’enveloppe.']]},
 {id:'document',title:'Le voyage de l’eau',genre:'Documentaire',lines:[
 'Quand le soleil réchauffe un lac, une partie de l’eau s’évapore.',
 'Elle devient de la vapeur d’eau qui se mélange à l’air.',
 'La vapeur d’eau est invisible.',
 'Plus haut dans le ciel, l’air peut être plus froid.',
 'De minuscules gouttes d’eau se forment alors.',
 'En très grand nombre, ces gouttes forment des nuages.',
 'Quand les gouttes deviennent assez grosses, elles peuvent tomber.',
 'C’est la pluie.',
 'S’il fait très froid, les précipitations peuvent prendre la forme de neige.',
 'Une partie de l’eau coule sur le sol et rejoint les ruisseaux.',
 'Une autre partie pénètre dans le sol.',
 'Les rivières ramènent une partie de l’eau vers la mer.',
 'Le soleil réchauffe encore l’eau à la surface de la Terre.',
 'De la vapeur d’eau se forme à nouveau.',
 'Ce phénomène qui recommence est appelé le cycle de l’eau.'],
 q:[['Qu’est-ce qui aide l’eau à s’évaporer ?','La chaleur du soleil.',['Le froid de la neige.','Le bruit des rivières.'],'Le soleil chauffe la surface de l’eau.'],['De quoi les nuages sont-ils composés dans ce texte ?','De petites gouttes d’eau.',['De fumée.','De grains de sable.'],'Les gouttes minuscules se rassemblent.'],['Que peut devenir une partie de la pluie une fois au sol ?','Elle peut pénétrer dans le sol.',['Elle devient de la lumière.','Elle disparaît sans aucun changement.'],'Le texte distingue l’eau qui ruisselle et celle qui s’infiltre.'],['Pourquoi appelle-t-on ce phénomène un « cycle » ?','Parce qu’il recommence.',['Parce qu’il se produit une seule fois.','Parce qu’il dure toujours une minute.'],'Le dernier passage explique que le phénomène se répète.']]},
 {id:'consigne',title:'Fabriquer un marque-page',genre:'Notice',lines:[
 'Pour garder ta page dans un livre, fabrique un marque-page.',
 'Prépare une feuille de papier épais, une règle et un crayon.',
 'Ajoute des crayons de couleur et une paire de ciseaux adaptée.',
 'Demande à un adulte de t’accompagner pour découper.',
 'Pose la feuille à plat sur une table.',
 'Trace un rectangle de cinq centimètres de largeur.',
 'Mesure quinze centimètres pour sa longueur.',
 'Découpe le rectangle en suivant les lignes tracées.',
 'Écris ton prénom au milieu du rectangle.',
 'Dessine un petit motif autour de ton prénom.',
 'Colorie ce dessin sans recouvrir les lettres.',
 'Retourne la feuille et invente un autre motif.',
 'Vérifie que le papier est propre et bien sec.',
 'Glisse le marque-page entre les pages de ton livre.',
 'Quand tu reprends ta lecture, retire-le et retrouve ta page.'],
 q:[['Quel matériel sert à mesurer le rectangle ?','Une règle.',['Un crayon de couleur.','Le livre.'],'La règle permet de mesurer les côtés.'],['Quelle est la longueur du rectangle ?','Quinze centimètres.',['Cinq centimètres.','Vingt centimètres.'],'Les quinze centimètres correspondent à la longueur ; cinq à la largeur.'],['Que faut-il faire avant de glisser le marque-page dans le livre ?','Vérifier que le papier est propre et sec.',['Déchirer la feuille.','Recouvrir le prénom.'],'La notice demande cette vérification avant l’utilisation.'],['À quoi sert cette notice ?','À expliquer comment fabriquer un objet.',['À raconter une aventure.','À donner la météo.'],'Le texte donne des étapes à suivre pour fabriquer le marque-page.']]}
];
const genres=['Album','Roman','Conte','Fable','Poésie','Théâtre','Documentaire','Autre'];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ctx,model,ret,period;
const el=id=>document.getElementById(id),bind=(id,f)=>{const b=el(id);if(b)b.onclick=f},norm=s=>String(s||'').trim().normalize('NFC').toLocaleLowerCase('fr').replace(/\s+/g,' ');
function state(){model.reader??={books:[],passages:{},draft:null};model.reader.books??=[];model.reader.passages??={};return model.reader}
function persist(){ctx.persist()}
function button(id,text,cls='h-primary',disabled=false){return '<button id="'+id+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+esc(text)+'</button>'}
function render(title,sub,content){const top=title==='Mon carnet de lecteur';if(!top)content=content.replace(button('j-menu','‹ Mon carnet','h-back h-link'),'').replace(button('j-menu','Retour au carnet'),'');ctx.render(button(top?'j-back':'j-menu',top?'‹ Période':'‹ Mon carnet','h-back')+'<h1>'+esc(title)+'</h1><p class="h-sub">'+esc(sub)+'</p>'+content);bind(top?'j-back':'j-menu',top?ret:menu)}
function card(html){return '<div class="h-card">'+html+'</div>'}
function count(){return state().books.filter(b=>b.complete).length}
function menu(){let books=state().books;render('Mon carnet de lecteur','Période '+period+' · lectures personnelles',card('<strong>'+count()+' œuvre(s) complète(s) lue(s) et notée(s)</strong><p class="h-muted">Repère annuel : 5 à 10 œuvres variées. Choisis des livres de la bibliothèque, de la maison ou avec un adulte. Le carnet ne remplace ni la lecture du livre ni les échanges sur celui-ci.</p>')+button('j-add','Ajouter une lecture')+(books.length?'<h2>Mes lectures</h2>'+books.map(b=>card('<strong>'+esc(b.title)+'</strong><p class="h-muted">'+esc(b.genre)+' · '+esc(b.author||'Auteur non renseigné')+' · '+(b.complete?'Lecture terminée':'En cours')+'</p><button class="h-back h-link" data-j-book="'+esc(b.id)+'">Voir ma fiche ›</button>')).join(''):'')+'<h2>Lectures longues</h2><p class="h-muted">Lis un texte entier, puis réponds aux questions en revenant au texte. Ces entraînements restent distincts des bilans de fin de période.</p>'+data.map(x=>card('<strong>'+esc(x.title)+'</strong><p class="h-muted">'+esc(x.genre)+' · '+(state().passages[x.id]?.best!==undefined?state().passages[x.id].best+'/4 meilleur résultat':'15 lignes à lire')+'</p><button class="h-back h-link" data-j-passage="'+x.id+'">Lire ›</button>')).join(''));bind('j-add',()=>form());document.querySelectorAll('[data-j-book]').forEach(b=>b.onclick=()=>form(b.dataset.jBook));document.querySelectorAll('[data-j-passage]').forEach(b=>b.onclick=()=>passage(b.dataset.jPassage))}
function form(id=null){const s=state(),existing=id?s.books.find(b=>b.id===id):null;let draft=s.draft?.id===(id||'new')?s.draft:{...(existing||{title:'',author:'',genre:'Album',complete:false,reading:'seul',opinion:'',link:'',summary:'',oral:false}),id:id||'new'};s.draft=draft;persist();render(existing?'Ma fiche de lecture':'Ma nouvelle lecture','Sur papier, livre ou lecture accompagnée',button('j-menu','‹ Mon carnet','h-back h-link')+card('<label for="j-title">Titre du livre *</label><input id="j-title" maxlength="160" value="'+esc(draft.title)+'"><label for="j-author">Auteur (facultatif)</label><input id="j-author" maxlength="120" value="'+esc(draft.author)+'"><label for="j-genre">Genre</label><select id="j-genre" style="min-height:44px;width:100%;font-size:16px;border-radius:12px;padding:8px;">'+genres.map(g=>'<option '+(draft.genre===g?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select><label><input type="checkbox" id="j-complete" '+(draft.complete?'checked':'')+'> J’ai lu toute l’œuvre.</label><label for="j-reading">Comment ai-je lu ?</label><select id="j-reading" style="min-height:44px;width:100%;font-size:16px;border-radius:12px;padding:8px;"><option value="seul" '+(draft.reading==='seul'?'selected':'')+'>Seul(e)</option><option value="accompagne" '+(draft.reading==='accompagne'?'selected':'')+'>Avec un adulte</option></select><h2>Je parle de ma lecture</h2><label for="j-opinion">Ce que j’ai aimé ou moins aimé</label><textarea rows="3" maxlength="1000" id="j-opinion">'+esc(draft.opinion)+'</textarea><label for="j-summary">Un résumé, ou une autre fin que j’imagine</label><textarea rows="3" maxlength="1000" id="j-summary">'+esc(draft.summary)+'</textarea><label for="j-link">Un lien avec une autre lecture ou ma vie</label><textarea rows="3" maxlength="1000" id="j-link">'+esc(draft.link)+'</textarea><label><input id="j-oral" type="checkbox" '+(draft.oral?'checked':'')+'> J’ai présenté ce livre à quelqu’un.</label><p class="h-muted">Ces notes personnelles ne sont pas notées automatiquement. Un adulte peut les relire avec toi.</p><p id="j-form-error" role="alert"></p>'+button('j-save','Enregistrer la fiche','h-primary',!draft.title.trim()))+(existing?button('j-delete','Supprimer cette fiche','h-back h-link'):''));
bind('j-menu',menu);for(const field of ['title','author','genre','reading','opinion','summary','link','complete','oral']){const input=el('j-'+field);input.oninput=input.onchange=()=>{draft[field]=input.type==='checkbox'?input.checked:input.value;persist();el('j-save').disabled=!draft.title.trim();el('j-form-error').textContent=''}}
bind('j-save',()=>{if(!draft.title.trim())return;const duplicate=s.books.find(b=>b.id!==id&&norm(b.title)===norm(draft.title)&&(!b.author||!draft.author||norm(b.author)===norm(draft.author)));if(duplicate){el('j-form-error').textContent='Cette œuvre est déjà dans ton carnet. Modifie sa fiche plutôt que de l’ajouter deux fois.';return}const book={...draft,title:draft.title.trim(),author:draft.author.trim(),id:id||('book-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),period,date:new Date().toISOString()};if(existing)s.books=s.books.map(b=>b.id===id?book:b);else s.books.push(book);s.draft=null;persist();menu()});bind('j-delete',()=>{if(!confirm('Supprimer uniquement cette fiche de lecture ?'))return;s.books=s.books.filter(b=>b.id!==id);s.draft=null;persist();menu()})}
function passage(id){const x=data.find(d=>d.id===id),s=state();s.passages[id]??={best:undefined,session:null};let r=s.passages[id];const content='<article id="j-text" style="line-height:1.55">'+x.lines.map(l=>'<p style="margin:5px 0">'+esc(l)+'</p>').join('')+'</article>';if(!r.session){render(x.title,x.genre,button('j-menu','‹ Mon carnet','h-back h-link')+card(content)+button('j-start','Je réponds aux questions'));bind('j-menu',menu);bind('j-start',()=>{r.session={pos:0,answers:[],orders:x.q.map(()=>{let a=[0,1,2];for(let j=2;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a})};persist();passage(id)});return}
let z=r.session,q=x.q[z.pos],selected=z.answers[z.pos];z.orders??=x.q.map(()=>[1,2,0]);render(x.title,'Question '+(z.pos+1)+' / 4',button('j-menu','‹ Mon carnet','h-back h-link')+card('<details><summary>Relire le texte</summary>'+content+'</details>')+card('<strong>'+esc(q[0])+'</strong>'+z.orders[z.pos].map(i=>'<button data-j-opt="'+i+'" class="h-opt" '+(selected!==undefined?'disabled':'')+'>'+esc([q[1],...q[2]][i])+'</button>').join('')+(selected!==undefined?'<p role="status">'+(selected===0?'✓ '+esc(q[3]):'À revoir : '+esc(q[1])+'. '+esc(q[3]))+'</p>'+button('j-next',z.pos===3?'Voir le résultat':'Suivant ›'):'')));
bind('j-menu',menu);document.querySelectorAll('[data-j-opt]').forEach(b=>b.onclick=()=>{if(z.answers[z.pos]!==undefined)return;z.answers[z.pos]=Number(b.dataset.jOpt);persist();passage(id)});bind('j-next',()=>{if(z.answers[z.pos]===undefined)return;if(z.pos<3){z.pos++;persist();passage(id)}else{let score=z.answers.filter(a=>a===0).length;r.best=Math.max(r.best??0,score);r.last=score;r.session=null;persist();render('Ma lecture',x.title,card('<p class="h-score">'+score+' / 4</p><p>Tu peux revenir au texte pour vérifier tes réponses. Cet entraînement ne change pas tes autres acquis.</p>')+button('j-menu','Retour au carnet'));bind('j-menu',menu)}})}
root.MRREADER055J={open(c,s,p,back){ctx=c;model=s;period=p;ret=back;menu()},data,count:s=>s.reader?.books?.filter(b=>b.complete).length||0};
})(typeof window==='undefined'?globalThis:window);
