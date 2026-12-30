/* MR-VOYAGE-004 : habillage indépendant. La progression reste gérée par les moteurs existants. */
(function(){
'use strict';
const D=document, app=D.getElementById('app'), KEY='mr-voyage-universe-v1', PIN='mr-voyage-parent-pin-v1';
if(!app)return;
const themes={
 'galaxie':{label:'Galaxie',icon:'🌌',sprites:['planete-anneaux','planete-violette','planete-bleue','fusee']},
 'iles':{label:'Îles',icon:'🏝️',sprites:['vague','nuage-long','nuage-volumineux']},
 'avion':{label:'Avion',icon:'✈️',sprites:['nuage-long','nuage-volumineux','avion','helicoptere']},
 'terre-etoiles':{label:'Terre & étoiles',icon:'🌍',sprites:['planete-anneaux','nuage-long','fusee']}
};
const ctx=()=>window.MRNIV?.voyageContext?.(),act=k=>MRNIV.voyageAction(k),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch(_){return f}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}}
function theme(){const t=read(KEY,{})[ctx()?.id];return Object.hasOwn(themes,t)?t:'galaxie'}
function apply(){D.documentElement.dataset.voyage=theme()}
function setTheme(t){const c=ctx();if(!c||!Object.hasOwn(themes,t))return false;const prefs=read(KEY,{});prefs[c.id]=t;if(!write(KEY,prefs))return false;apply();return true}
function art(t=theme()){return themes[t].sprites.map((s,i)=>'<img class="mv-sprite mv-sprite-'+s+'" src="img/voyage/sprites/'+s+'.png" alt="" aria-hidden="true" draggable="false">').join('')}
function scene(c,title,subtitle){return '<div class="mv-scene" aria-label="'+esc(themes[theme()].label)+'">'+art()+'<div class="mv-scene-tag">'+esc(c.level)+' · '+esc(themes[theme()].label)+'</div><div class="mv-scene-caption"><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div></div>'}
let section='home';
function header(c,back=false){return '<div class="mv-top">'+(back?'<button type="button" class="mv-back" data-mv="home" aria-label="Retour à l’accueil">‹</button>':'')+'<div class="mv-brand"><img src="icon-180.png" alt=""><div><strong>Mission réussite</strong><small>'+esc(themes[theme()].label)+'</small></div></div><button type="button" class="mv-profile" data-mv="profile" aria-label="Mon profil et mon univers"><img src="'+esc(c.av)+'" alt=""><span>'+esc(c.name)+'</span></button></div>'}
function subjects(c){return '<div class="mv-grid">'+c.subjects.map(s=>'<button type="button" class="mv-card" data-sub="'+s.key+'" '+(s.open?'':'aria-disabled="true"')+'><img src="'+esc(s.img)+'" alt=""><span><strong>'+esc(s.label)+'</strong><small>'+(!s.open?'À venir dans cette classe':'À explorer')+'</small></span><b aria-hidden="true">›</b></button>').join('')+'</div>'}
function bind(){app.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-disabled')==='true')return;act(b.dataset.sub)});app.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>navigate(b.dataset.mv));}
function home(mode='home'){const c=ctx();if(!c)return false;apply();section=mode;let content=header(c,mode!=='home');
if(mode==='home'){content+=scene(c,'Bonjour '+c.name+' !','Prêt à continuer ton voyage ?')+'<button class="mv-primary" type="button" data-mv="resume">▶ Reprendre mon aventure</button><div class="mv-deck"><img src="img/nv/home/rico.jpg" alt=""><div><strong>Ton compagnon Rico</strong><p>Choisis ta prochaine destination.</p></div><button type="button" class="mv-outline" data-mv="adventure">Défi</button></div><h2>Mes matières</h2>'+subjects(c)}
else {content+=scene(c,mode==='journey'?'Mon voyage':'Mes matières',mode==='journey'?'Choisis une étape de ton apprentissage.':'Les destinations de '+c.level);if(mode==='journey'){content+='<div class="mv-deck"><div><strong>'+esc(c.level)+' · niveau actuel</strong><p>Retrouve tes acquis dans les parcours et les bilans.</p></div><button class="mv-outline" data-mv="classes">Classes</button></div>';if(c.level==='CE1')content+='<button class="mv-primary" data-mv="periods">Mon année de français · 5 périodes ›</button><button class="mv-primary" data-mv="math-periods">Mon année de maths · 5 périodes ›</button>';content+='<p class="mv-note">Les parcours par période disponibles sont ceux déjà programmés dans l’application.</p>'}content+=subjects(c)}
if(c.hasPass)content+='<button class="mv-outline mv-full" data-mv="pass">🌉 Passerelle · '+esc(c.passStatus==='lock'?'À débloquer':c.passProgress+' %')+'</button>';
content+='<button class="mv-outline mv-full" data-mv="surpasse">🏆 Surpasse-toi</button>';
app.innerHTML='<section class="mv-shell" data-mv-page="'+mode+'">'+content+'</section>';bind();scrollTo(0,0);return true}
function guard(){if(window.MRNAV?.beforeSwitch?.()===false)return false;return typeof cur==='undefined'||!cur||window.confirm('Quitter cette mission ? Les acquis déjà enregistrés sont conservés.');}
function navigate(k){if(k==='profile')return profile();if(k==='parent')return parent();if(!guard())return;
 window.MRANNUAL055H?.clearReturn?.();
 if(k==='home')return act('home');if(k==='journey'||k==='subjects'){act('home');if(app.querySelector('.mv-shell'))return home(k);return}
 if(k==='periods')return GO.p();if(k==='math-periods')return GO.m();
 if(k==='stories')return act('s');
 return act(k)}
function modal(title,build){const old=D.getElementById('mv-dialog');if(old)return;const origin=D.activeElement;const dialog=D.createElement('dialog');dialog.id='mv-dialog';dialog.className='mv-dialog';dialog.innerHTML='<div class="mv-modal-head"><h2>'+esc(title)+'</h2><button type="button" class="mv-back" aria-label="Fermer">×</button></div>';dialog.querySelector('button').onclick=()=>dialog.close();D.body.append(dialog);dialog.addEventListener('close',()=>{dialog.remove();if(origin?.isConnected)origin.focus({preventScroll:true})},{once:true});build(dialog);dialog.showModal();return dialog}
function profile(){const c=ctx();if(!c)return;modal('Mon profil',dialog=>{
 const box=D.createElement('div');box.className='mv-profile-content';box.innerHTML='<p><strong>'+esc(c.name)+'</strong> · '+esc(c.level)+'</p><h3>Choisis ton univers</h3><p>Tu conserves toutes tes missions et tes acquis.</p><div class="mv-theme-grid">'+Object.entries(themes).map(([k,t])=>'<button type="button" data-theme-choice="'+k+'" aria-pressed="'+(k===theme())+'"><img src="img/voyage/fonds/'+k+'.webp" alt=""><strong>'+esc(t.label)+'</strong></button>').join('')+'</div><p role="status" class="mv-status"></p><button type="button" class="mv-outline mv-full" data-mv="profiles">Changer de profil</button>';dialog.append(box);
 box.querySelectorAll('[data-theme-choice]').forEach(b=>b.onclick=()=>{if(!setTheme(b.dataset.themeChoice)){box.querySelector('[role=status]').textContent='Impossible d’enregistrer le choix.';return}box.querySelectorAll('[data-theme-choice]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));box.querySelector('[role=status]').textContent='Univers enregistré. Tes acquis sont conservés.';if(app.querySelector('.mv-shell'))home(section);decorate()});
 box.querySelector('[data-mv=profiles]').onclick=()=>{if(!guard())return;dialog.close();act('profiles')};
 })}
async function digest(pin,salt){const data=new TextEncoder().encode(salt+':'+pin);const buf=await crypto.subtle.digest('SHA-256',data);return Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,'0')).join('')}
function parent(){if(!guard())return;const existing=read(PIN,null);let attempts=Number(sessionStorage.getItem('mr-voyage-pin-attempts')||0);modal('Espace parent',dialog=>{
 const box=D.createElement('form');box.className='mv-parent-form';box.innerHTML='<p>'+ (existing?'Saisissez votre code parent.':'Première utilisation : un adulte choisit un code parent de 4 à 8 chiffres sur cet appareil. Conservez ce code, il n’est pas récupérable dans l’application.')+'</p><label for="mv-pin">'+(existing?'Code parent':'Choisir le code parent')+'</label><input id="mv-pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" autocomplete="off" maxlength="8" required>'+(existing?'':'<label for="mv-confirm">Confirmer le code</label><input id="mv-confirm" type="password" inputmode="numeric" pattern="[0-9]{4,8}" autocomplete="off" maxlength="8" required><label class="mv-adult"><input type="checkbox" required> Je suis le parent ou l’adulte responsable.</label>')+'<p class="mv-note">Verrou local à cet appareil, pas un compte connecté.</p><p role="status" class="mv-status"></p><button type="submit" class="mv-primary">Accéder à l’espace parent</button>';
 dialog.append(box);box.onsubmit=async e=>{e.preventDefault();const status=box.querySelector('[role=status]'),pin=box.querySelector('#mv-pin').value,b=box.querySelector('[type=submit]');if(attempts>=5){status.textContent='Trop de tentatives. Fermez puis rouvrez l’application.';return}b.disabled=true;try{if(existing){if(await digest(pin,existing.salt)!==existing.hash){attempts++;sessionStorage.setItem('mr-voyage-pin-attempts',String(attempts));status.textContent='Code incorrect.';return}}else{if(box.querySelector('#mv-confirm').value!==pin){status.textContent='Les deux codes ne correspondent pas.';return}const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');if(!write(PIN,{salt,hash:await digest(pin,salt)})){status.textContent='Impossible de conserver le code.';return}}
 sessionStorage.removeItem('mr-voyage-pin-attempts');dialog.close();act('parent');}catch(_){status.textContent='Le verrou local est indisponible sur ce navigateur.'}finally{b.disabled=false}};
 })}
function refreshBar(overlay,screen){apply();const legacy=D.getElementById('mrbar');if(legacy)legacy.style.display='none';let b=D.getElementById('mvbar');if(!b){b=D.createElement('nav');b.id='mvbar';b.setAttribute('aria-label','Navigation principale');D.body.append(b)}
 const old=D.getElementById('mrfab');if(old)old.style.display='none';const p=D.getElementById('mrpp');if(p)p.style.display='none';D.body.classList.remove('mrb');
 const show=overlay?['galaxie','par','set'].includes(screen):!!app.textContent.trim()&&!app.querySelector('#mr-library');b.className='mv-bar';b.style.display=show?'flex':'none';D.body.classList.toggle('mv-bar-visible',show&&!overlay);
 if(!show){window.MRNAV?.decorate?.();return;}
 const selected=overlay?(screen==='par'||screen==='set'?'parent':'journey'):app.querySelector('.mv-shell')?.dataset.mvPage|| (app.querySelector('#mr055h,#mr056e')?'journey':app.querySelector('#mr-library,.lc')?'stories':'subjects');
 if(b.dataset.selection!==selected||!b.firstElementChild){b.dataset.selection=selected;b.innerHTML=[['home','⌂','Accueil'],['journey','◇','Mon voyage'],['subjects','▦','Matières'],['stories','▤','Livres'],['parent','⚿','Parent']].map(([k,i,t])=>'<button type="button" data-mv-nav="'+k+'"'+(k===selected?' aria-current="page"':'')+'><span aria-hidden="true">'+i+'</span>'+t+'</button>').join('');b.querySelectorAll('button').forEach(x=>x.onclick=()=>navigate(x.dataset.mvNav))}
 window.MRNAV?.decorate?.();
}
function decorate(){apply();const map=app.querySelector('#mr055h .h-grid:has(> [data-period])');if(map&&!map.querySelector('.mv-map-art')){map.classList.add('mv-period-map');const artEl=D.createElement('div');artEl.className='mv-map-art';artEl.setAttribute('aria-hidden','true');artEl.innerHTML=art();map.prepend(artEl)}else if(map){const el=map.querySelector('.mv-map-art');if(el.dataset.theme!==theme()){el.innerHTML=art();el.dataset.theme=theme()}}
 app.querySelectorAll('.mr-nav-local,#app > .back,#app .top .back').forEach(b=>{b.classList.add('mv-return');if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim()||'Retour')});}
window.MRVOYAGE={home,profile,parent,refreshBar};
new MutationObserver(decorate).observe(app,{subtree:true,childList:true});decorate();
if(app.querySelector("[data-sub]")&&!app.querySelector(".mv-shell"))home();
})();

/* MR-UI-FR-001 — présentation et ordre du menu uniquement.
   Aucun contenu, score, identifiant, règle de progression ni donnée locale modifié. */
(function(){
'use strict';
// Des mini-scènes illustrées, fixes et indépendantes des fonds du voyage.
// La carte, son libellé et son gestionnaire de navigation restent ceux du moteur.
let illustrationId=0;
function sceneMarkup(key){
 const id='frart'+(++illustrationId),g=n=>'url(#'+id+n+')';
 const rect=(x,y,w,h,r,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>';
 const ellipse=(x,y,rx,ry,fill,opacity=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" opacity="'+opacity+'"/>';
 const text=(x,y,str,size,fill='#30415a',weight=800)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-family="Nunito,Arial,sans-serif" font-weight="'+weight+'" text-anchor="middle">'+str+'</text>';
 const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
 const grad=(n,a,b)=>'<linearGradient id="'+id+n+'" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const defs='<defs>'+grad('paper','#fffef4','#e7debc')+grad('teal','#a5f2d5','#32aaa6')+grad('blue','#a4d9ff','#4485de')+grad('purple','#e4c9ff','#9566cf')+grad('gold','#fff0a1','#efb749')+grad('pink','#ffd9dc','#eb7b9d')+grad('wood','#ffdfb1','#be8055')+grad('green','#b8ed8c','#65b765')+grad('ink','#5c76a4','#263b60')+'</defs>';
 const star=(x,y)=>'<path d="M'+x+' '+(y-5)+'l2 4 4 1-4 2-2 4-2-4-4-2 4-1z" fill="#fff3ac"/>';
 const tile=(x,y,w,label,colour,angle=0)=>group('translate('+x+' '+y+') rotate('+angle+')',rect(-w/2,-13,w,29,6,'#34425a', 'none')+rect(-w/2,-17,w,29,6,g(colour),'#fff9')+text(0,2,label,11,'#28354d'));
 const book=(x,y)=>group('translate('+x+' '+y+')','<path d="M-50 -14Q-18 -26 0 -12Q18 -26 50 -14L55 24Q22 15 0 29Q-22 15 -55 24Z" fill="'+g('purple')+'"/><path d="M-48 -20Q-21 -31 0 -15V25Q-24 10 -51 19Z" fill="'+g('paper')+'" stroke="#b3a78d"/><path d="M0 -15Q21 -31 48 -20L51 19Q24 10 0 25Z" fill="'+g('paper')+'" stroke="#b3a78d"/><path d="M0 -13V24" stroke="#95876d" stroke-width="1.4"/>');
 const lines=(x,y,w,colour='#9fabc3')=>'<path d="M'+x+' '+y+'h'+w+'m-'+w+' 5h'+(w-7)+'m-'+(w-7)+' 5h'+(w-3)+'" stroke="'+colour+'" stroke-width="1.6" stroke-linecap="round"/>';
 const pencil=(x,y,ang=-35)=>group('translate('+x+' '+y+') rotate('+ang+')','<path d="M-5 -26H5V20L0 30-5 20Z" fill="'+g('gold')+'" stroke="#a97a40"/><path d="M-5 20H5L0 30Z" fill="#ecbd83"/><path d="M-2 26H2L0 30Z" fill="#304762"/>'+rect(-5,-33,10,9,3,g('pink'))+'<path d="M-1 -24V18" stroke="#fffae1" stroke-width="2"/>');
 const smallFlag=(x,y,c)=>group('translate('+x+' '+y+')','<path d="M0 12V-8" stroke="#68583a" stroke-width="2.3" stroke-linecap="round"/><path d="M0 -9Q8 -13 14 -6L12 2Q5 -3 0 1Z" fill="'+g(c)+'" stroke="#fff9"/>');
 let art='';
 if(key==='g'||key==='sentence'){
  // Des blocs de mots deviennent une phrase ; le livre forme leur socle.
  art=book(92,63)+lines(53,53,24)+lines(110,53,26)+tile(46,27,42,'Le','blue',-9)+tile(92,28,48,'chat','gold',3)+tile(139,28,43,'joue.','pink',8)+star(23,11)+star(161,9);
 }else if(key==='c'){
  // Trois étapes du temps et un véritable sablier.
  art=ellipse(90,80,60,8,'#24365c',.16)+tile(43,27,45,'Hier','purple',-9)+tile(136,27,48,'Demain','teal',8)+tile(91,74,68,'Aujourd’hui','blue',0)+group('translate(91 33)',rect(-19,-20,38,7,3,g('wood'))+rect(-19,25,38,7,3,g('wood'))+'<path d="M-15 -13Q-16 0 0 6Q16 0 15 -13Z M0 6Q-16 14 -15 25H15Q16 14 0 6Z" fill="#d9f6fcbb" stroke="#91b5cc" stroke-width="2"/><path d="M-11 -7H11L0 5Z M-11 24L0 13 11 24Z" fill="#e9b65c"/>')+star(27,65)+star(153,64);
 }else if(key==='r'){
  // Le livre ouvert révèle une scène de conte, et non une icône de lecture.
  art=book(90,60)+'<path d="M49 61l18-20 12 13 15-24 26 31z" fill="'+g('green')+'" stroke="#599b66"/><circle cx="121" cy="33" r="13" fill="'+g('gold')+'"/><path d="M99 62V43h24v19m-29-19 17-17 17 17z" fill="'+g('wood')+'" stroke="#8f624e"/><path d="M108 62v-12h8v12" fill="#775f66"/>'+lines(47,73,27)+lines(108,73,27)+star(31,18)+star(151,21);
 }else if(key==='v'||key==='noun'){
  // Des cartes illustrées et une loupe pour découvrir les mots et leurs images.
  art=group('translate(41 48) rotate(-12)',rect(-20,-28,43,61,6,g('paper'),'#c8b699')+'<circle cx="1" cy="-6" r="11" fill="'+g('pink')+'"/><path d="M0 -17q7-9 13-5-3 8-11 10" fill="#51a274"/>'+text(1,21,'pomme',9))+group('translate(93 46) rotate(4)',rect(-21,-28,44,63,6,g('paper'),'#c8b699')+'<path d="M-13 8V-2l14-15 14 15v10z" fill="'+g('blue')+'"/><path d="M-16-2l17-17 17 17" stroke="#613e56" stroke-width="3" fill="none"/><rect x="-2" y="0" width="7" height="9" rx="1" fill="#f3cf83"/>'+text(1,22,'maison',9))+group('translate(135 45) rotate(-17)','<path d="M0 12v26" stroke="'+g('wood')+'" stroke-width="9" stroke-linecap="round"/><circle r="21" fill="#d1effa88" stroke="'+g('ink')+'" stroke-width="6"/><path d="M-13 -7q3-9 12-10" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>')+star(151,13);
 }else if(key==='e'||key==='orthography'){
  // Cahier réglé, stylo, mots réellement écrits.
  art=group('translate(83 48) rotate(-9)',rect(-42,-33,84,66,8,g('purple'))+rect(-36,-33,78,61,7,g('paper'),'#dac9ab')+'<path d="M-22 -28V25" stroke="#e6a1a1"/><path d="M-33 -14H35M-33 0H35M-33 14H35" stroke="#9bb6d7" stroke-width="1"/>'+text(3,-1,key==='orthography'?'é · è · ê':'Bonjour !',12,'#6179a9')+'<path d="M-40 -24h10m-10 15h10m-10 15h10m-10 15h10" stroke="#424c68" stroke-linecap="round" stroke-width="3"/>')+pencil(137,53,-30)+star(151,14)+star(37,13);
 }else if(key==='o'||key==='dictation'){
  // Deux personnages en conversation, et un casque pour écouter.
  art=group('translate(43 53)',ellipse(0,9,20,20,g('blue'))+ellipse(0,-11,15,16,'#f3bf89')+'<path d="M-14 -12Q-17 -33 0 -31Q18 -33 15 -12L7 -19Q0 -11 -14 -12" fill="#70513e"/><circle cx="-5" cy="-10" r="1.5" fill="#34415b"/><circle cx="5" cy="-10" r="1.5" fill="#34415b"/><path d="M-4 -4q4 5 8 0" fill="none" stroke="#ad7e65" stroke-width="1.7"/>')+group('translate(134 54)',ellipse(0,8,19,19,g('pink'))+ellipse(0,-11,14,15,'#ae7757')+'<path d="M-15 -14Q-21 -37 2 -32Q20 -29 14 -14Q8 -23 2 -22Q-3 -18 -15 -14" fill="#4a3848"/><circle cx="-5" cy="-9" r="1.5" fill="#28354d"/><circle cx="5" cy="-9" r="1.5" fill="#28354d"/><path d="M-4 -3q4 4 8 0" fill="none" stroke="#714b42" stroke-width="1.7"/>')+group('translate(90 56)','<path d="M-19 2V-6a19 19 0 0 1 38 0v8" fill="none" stroke="'+g('purple')+'" stroke-width="7"/>'+rect(-23,-2,11,23,5,g('ink'))+rect(12,-2,11,23,5,g('ink'))+'<path d="M19 18Q18 27 5 27" fill="none" stroke="#536181" stroke-width="2.3"/><circle cx="4" cy="27" r="3" fill="#536181"/>')+group('translate(90 14)',rect(-29,-9,58,21,10,g('paper'))+'<path d="M-14 10l-6 7 15-6" fill="#f2e8c9"/>'+text(0,5,key==='dictation'?'Écoute…':'Bonjour !',10,'#52668c'))+star(16,12)+star(162,14);
 }else if(key==='pronoun'){
  art=tile(44,34,42,'Je','blue',-6)+tile(92,24,44,'Tu','gold',5)+tile(139,35,43,'Il','pink',8)+book(90,64)+lines(50,53,25)+lines(109,53,25)+star(29,12)+star(154,12);
 }else if(key==='p'){
  // Cinq étapes d’une carte de voyage ; chaque année est un parcours.
  art=group('translate(90 46)','<path d="M-69 -20L-22 -30 20 -19 68 -30V24L20 34-22 23-69 33Z" fill="'+g('paper')+'" stroke="#bdad85" stroke-width="1.3"/><path d="M-22 -30v53M20 -19v53" stroke="#cdbd9a" stroke-width="1.2"/><path d="M-57 18Q-48 -10 -32 0T-5 1Q7 -18 21 5T54 -13" stroke="#42a7af" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="4 5"/>'+smallFlag(-57,14,'blue')+smallFlag(-31,-1,'gold')+smallFlag(-5,0,'pink')+smallFlag(22,4,'teal')+smallFlag(54,-13,'purple'))+star(14,12)+star(166,12);
 }
 return '<svg viewBox="0 0 180 94" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+defs+ellipse(90,84,68,7,'#102446',.17)+art+'</svg>';
}
function illustrated(key){
 const box=document.createElement('span');box.className='mr-fr-menu-art';box.setAttribute('aria-hidden','true');box.dataset.art=key;
 if(key==='o'){
  const img=document.createElement('img');img.className='mr-fr-oral-children';img.src='img/voyage/fr-oral-enfants.webp';img.alt='';img.draggable=false;box.append(img);
 }else box.innerHTML=sceneMarkup(key);
 return box;
}
function decoratePicker(){
 const m=document.getElementById('mrch');
 const dialog=m?.querySelector('[role=dialog][aria-label="Menu Français"]');
 if(!dialog||dialog.classList.contains('mr-fr-menu-panel'))return;
 m.classList.add('mr-fr-menu-overlay');dialog.classList.add('mr-fr-menu-panel');
 const head=dialog.firstElementChild,grid=head?.nextElementSibling;
 if(!head||!grid)return;
 head.classList.add('mr-fr-menu-head');grid.classList.add('mr-fr-menu-grid');
 const title=head.firstElementChild;
 if(title){title.classList.add('mr-fr-menu-title');const small=document.createElement('small');small.textContent='Choisis ton parcours';title.append(small)}
 grid.querySelectorAll('button[data-go]').forEach(b=>{
  const k=b.dataset.go;if(!['g','c','r','v','e','o','p'].includes(k))return;
  b.classList.add('mr-fr-menu-choice');
  const label=b.querySelector('span');if(label)label.classList.add('mr-fr-menu-label');
  const img=b.querySelector('img');if(img){
   img.replaceWith(illustrated(k));
  }
  if(k==='p')b.classList.add('mr-fr-menu-year');
 });
}
function orderOverview(){
 const annual=document.querySelector('#app #mrfr-annual');
 const phrase=document.querySelector('#app [data-frsection="-2"]');
 if(annual&&phrase&&annual.parentElement===phrase.parentElement&&phrase.compareDocumentPosition(annual)&Node.DOCUMENT_POSITION_FOLLOWING){
  phrase.before(annual);
 }
 const cards=new Map([['#mrfr-annual','p'],['[data-frsection="-2"]','g'],['#mrfr-oral','o'],['[data-frsection="0"]','sentence'],['[data-frsection="1"]','noun'],['[data-frsection="2"]','c'],['[data-frsection="3"]','pronoun'],['[data-frsection="4"]','orthography'],['[data-frsection="5"]','dictation']]);
 for(const [selector,key] of cards){
  const button=document.querySelector('#app '+selector);
  if(!button||button.classList.contains('mr-fr-overview-art'))continue;
  const first=button.firstElementChild;
  if(!first||first.tagName!=='SPAN')continue;
  button.classList.add('mr-fr-overview-art');first.replaceWith(illustrated(key));
 }
}
let timer=false;
function refresh(){timer=false;decoratePicker();orderOverview()}
new MutationObserver(()=>{if(!timer){timer=true;queueMicrotask(refresh)}}).observe(document.body,{childList:true,subtree:true});
refresh();
})();
