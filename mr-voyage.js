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
 const show=overlay?['galaxie','par','set'].includes(screen):!!app.textContent.trim();b.className='mv-bar';b.style.display=show?'flex':'none';D.body.classList.toggle('mv-bar-visible',show&&!overlay);
 if(!show){window.MRNAV?.decorate?.();return;}
 const selected=overlay?(screen==='par'||screen==='set'?'parent':'journey'):app.querySelector('.mv-shell')?.dataset.mvPage|| (app.querySelector('#mr055h,#mr056e')?'journey':app.querySelector('.lc')?'stories':'subjects');
 if(b.dataset.selection!==selected||!b.firstElementChild){b.dataset.selection=selected;b.innerHTML=[['home','⌂','Accueil'],['journey','◇','Mon voyage'],['subjects','▦','Matières'],['stories','▤','Histoires'],['parent','⚿','Parent']].map(([k,i,t])=>'<button type="button" data-mv-nav="'+k+'"'+(k===selected?' aria-current="page"':'')+'><span aria-hidden="true">'+i+'</span>'+t+'</button>').join('');b.querySelectorAll('button').forEach(x=>x.onclick=()=>navigate(x.dataset.mvNav))}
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
const icon={
 g:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1v15"/><path d="M6 8h3m-3 4h3m6-4h3m-3 4h3"/>',
 c:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2M4 4l2 2M20 4l-2 2"/>',
 r:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z"/><path d="M4 16h15M8 8h7M8 11h5"/>',
 v:'<path d="M4 4h16v13H11l-5 4v-4H4z"/><path d="M7 8h10M7 12h6"/>',
 e:'<path d="m15 4 5 5M4 20l5-1L21 7l-4-4L5 15zM4 20l5-1-4-4"/><path d="M13 21h7"/>',
 o:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 10v2a6 6 0 0 0 12 0v-2m-6 8v3m-4 0h8"/>',
 p:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2m4 0h2"/>'
};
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
  const k=b.dataset.go;if(!icon[k])return;
  b.classList.add('mr-fr-menu-choice');
  const label=b.querySelector('span');if(label)label.classList.add('mr-fr-menu-label');
  const img=b.querySelector('img');if(img){
   const badge=document.createElement('span');badge.className='mr-fr-menu-icon';badge.setAttribute('aria-hidden','true');
   badge.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+icon[k]+'</svg>';
   img.replaceWith(badge);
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
}
let timer=false;
function refresh(){timer=false;decoratePicker();orderOverview()}
new MutationObserver(()=>{if(!timer){timer=true;queueMicrotask(refresh)}}).observe(document.body,{childList:true,subtree:true});
refresh();
})();
