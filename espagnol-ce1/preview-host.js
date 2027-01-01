/* Sandbox preview adapter, never touches the production profile keys. */
(function(){'use strict';
const root=document.getElementById('esp-preview-app'),profileSelect=document.getElementById('esp-preview-profile'),theme=document.getElementById('esp-preview-theme');
let profile=profileSelect.value;
const key=()=> 'mr-esp-test-only-062:'+profile;
function read(){try{return JSON.parse(localStorage.getItem(key())||'{}')}catch{return {}}}
let state=read();
function showHome(){try{speechSynthesis.cancel()}catch{};root.innerHTML='<main class="preview-home"><h1>Mi viaje en español</h1><p>Mon voyage en espagnol · CE1</p><p class="preview-note">Version test · profil fictif. Seul l’atelier des sons est disponible à ce stade.</p><button id="esp-open-b" class="preview-card"><b>🔊 Les sons espagnols</b><small>28 compétences · scolaire et avancé</small></button></main>';document.getElementById('esp-open-b').onclick=()=>window.MRESP062B.open();}
window.MRESP_HOST={state:()=>state,persist:()=>localStorage.setItem(key(),JSON.stringify(state)),mount:html=>{root.innerHTML=html;scrollTo(0,0)},home:showHome,asset:p=>'../'+p};
profileSelect.onchange=()=>{profile=profileSelect.value;state=read();showHome()};theme.onchange=()=>document.body.dataset.theme=theme.value;showHome();
})();
