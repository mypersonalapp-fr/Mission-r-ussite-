/* Scope keyboard focus to replaced Spanish screens; no new storage and no touch focus stealing. */
(function(){'use strict';
const selector='.esp-home,#esp062b,#esp062c,#esp062d,#esp062e,#esp062f,#esp062g,#esp062h,#esp062i,#esp062j,#esp062k,#esp062l';
let previous=null,keyboardScreen=null;
document.addEventListener('click',event=>{const target=event.target.closest('button,summary,a');if(event.detail===0&&target&&target===document.activeElement){keyboardScreen=target.closest(selector)}else keyboardScreen=null},true);
function check(){const current=document.querySelector(selector);if(current===previous)return;
 if(current){const h=current.querySelector('h1');if(h){h.tabIndex=-1;if(keyboardScreen&&keyboardScreen===previous)h.focus({preventScroll:true})}}
 previous=current;keyboardScreen=null
}
new MutationObserver(check).observe(document.body,{childList:true,subtree:true});check();
})();
