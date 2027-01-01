/* Sandbox preview adapter, never touches the production profile keys. */
(function(){'use strict';
const root=document.getElementById('esp-preview-app'),profileSelect=document.getElementById('esp-preview-profile'),theme=document.getElementById('esp-preview-theme');
let profile=profileSelect.value;
const key=()=> 'mr-esp-test-only-062:'+profile;
function read(){try{return JSON.parse(localStorage.getItem(key())||'{}')}catch{return {}}}
let state=read();
function showHome(){window.MRESP062_HOME.open()}
window.MRESP_HOST={state:()=>state,persist:()=>{const old=localStorage.getItem(key()),value=JSON.stringify(state);try{localStorage.setItem(key(),value);if(localStorage.getItem(key())!==value)throw Error('save');return true}catch(e){try{if(old===null)localStorage.removeItem(key());else localStorage.setItem(key(),old)}catch{}return false}},mount:html=>{root.innerHTML=html;scrollTo(0,0)},home:showHome,asset:p=>'../'+p};
profileSelect.onchange=()=>{profile=profileSelect.value;state=read();showHome()};theme.onchange=()=>document.body.dataset.theme=theme.value;showHome();
})();
