/* MR-UI-NAV-002 — navigation explicite, sans historique de DOM ni modification des scores. */
(function(){
  'use strict';
  const d=document;
  const buttonSelector='#mr-annual-return,#h-detailback,#h-periodback,#h-backperiod,#j-back,#j-menu,[data-year],#mrfr-courseback,#mrfr-back,#mrfr-sections,#mrfr-domainback,#mrfr-root,#f-skills-back,#f-network-back,#mr55-fl-back,[data-home],.top button.back,.top button[onclick*="LC.go"],#app > .back';
  const activeSelector='#mrfr-lesson,#mrfr-submit,#mrfr-back:not(#mrfr-lesson #mrfr-back),#h-bilan-response,#e-write,#o-feedback,#mr55-feedback,#f-feedback,#mr055e textarea,#app canvas,#app input:not([type=hidden]),#app textarea';
  const style=d.createElement('style');style.textContent=`
    #app .mr-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 12px}
    #app .mr-nav .tab,#app .mr-nav-local{min-height:44px!important;max-width:100%;width:auto;flex:0 1 auto;padding:9px 13px!important;border:2px solid var(--line)!important;border-radius:13px!important;background:var(--card)!important;color:var(--ink)!important;font:800 14px/1.3 var(--body,system-ui,sans-serif)!important;white-space:normal;overflow-wrap:anywhere;box-shadow:none!important;text-align:left;cursor:pointer}
    #app .mr-nav-menu{order:-1}
    #app .mr-nav-local{margin-top:0!important;margin-bottom:8px!important}
    #app #mr-annual-return{color:var(--gn)!important;display:block;margin:8px auto!important}
    body:has(#mrfr-lesson) #mrfab,body:has(#mrfr-course-lesson) #mrfab,body:has(#mrfr-lesson) #mrbar,body:has(#mrfr-course-lesson) #mrbar{display:none!important}
    #mrch [data-go]{min-height:44px;min-width:0}#mrch #mrchx{min-width:44px;min-height:44px}
  `;d.head.append(style);
  const app=d.getElementById('app');
  if(!app)return;
  const visible=b=>b&&!b.disabled&&b.getClientRects().length&&getComputedStyle(b).visibility!=='hidden';
  function decorate(){
    app.querySelectorAll(buttonSelector).forEach(b=>{if(/^\s*[‹←]|^Retour/.test(b.textContent.trim()))b.classList.add('mr-nav-local')});
  }
  new MutationObserver(decorate).observe(app,{childList:true,subtree:true});decorate();
  function menu(k){if(window.MRNIV?.openSubjectMenu(k))return; if(typeof GO!=='undefined'&&GO[k])GO[k]();}
  d.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-nav-menu]');if(b){e.preventDefault();menu(b.dataset.navMenu);return;}
    // Existing screens normally bind Accueil. Some older maths activities have a local
    // renderer that binds only its own controls; use the same GO.h as the other screens.
    const h=e.target.closest?.('.mr-nav [data-tab="h"]');if(h&&!h.onclick&&typeof GO!=='undefined'){e.preventDefault();GO.h();}
  });
  // Legacy grammar exercises have no durable draft. Let the child cancel a
  // deliberate switch; all validated acquisitions and newer persisted sessions remain.
  window.MRNAV={beforeSwitch(){
    const unsaved=app.querySelector('#mrfr-back:not(#mrfr-lesson #mrfr-back),#db-write,#mrfr-answer');
    return !unsaved||window.confirm('Quitter cet exercice ? Les acquis validés sont conservés, mais la question en cours devra être reprise.');
  }};
  let modalOrigin=null;
  new MutationObserver(()=>{
    const dialog=d.getElementById('mrch');
    if(dialog&&!dialog.dataset.navFocus){dialog.dataset.navFocus='1';modalOrigin=d.activeElement;dialog.querySelector('#mrchx')?.focus({preventScroll:true});}
    if(!dialog&&modalOrigin){if(modalOrigin.isConnected)modalOrigin.focus({preventScroll:true});modalOrigin=null;}
  }).observe(d.body,{childList:true});
  d.addEventListener('keydown',e=>{const dialog=d.getElementById('mrch');if(!dialog)return;
    if(e.key==='Escape'){e.preventDefault();dialog.querySelector('#mrchx')?.click();return;}
    if(e.key==='Tab'){const items=[...dialog.querySelectorAll('button:not([disabled])')];if(!items.length)return;if(e.shiftKey&&d.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}else if(!e.shiftKey&&d.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}}
  });
  // Edge swipe only, never on a field, game, or during an activity. Same destination
  // as the visible Back button. No generic browser history or reconstructed DOM.
  let gesture=null;
  const blocked='button,a,input,textarea,select,canvas,svg,[contenteditable=true],[role=dialog],.drag';
  function back(){
    const modal=d.getElementById('mrch');if(modal){modal.querySelector('#mrchx')?.click();return;}
    if(app.querySelector(activeSelector)||(typeof cur!=='undefined'&&cur))return;
    const candidates=[...app.querySelectorAll(buttonSelector)].filter(visible);
    // Prioritise the local parent, then the subject menu, then Accueil.
    const b=candidates[0]||app.querySelector('[data-nav-menu]')||app.querySelector('.mr-nav [data-tab="h"]');
    if(visible(b))b.click();
  }
  d.addEventListener('touchstart',e=>{gesture=null;if(e.touches.length!==1||e.defaultPrevented||e.target.closest?.(blocked)||window.visualViewport?.scale>1.15)return;const t=e.touches[0];if(t.clientX<=24)gesture={x:t.clientX,y:t.clientY,id:t.identifier,start:performance.now()};},{passive:true});
  d.addEventListener('touchmove',e=>{if(!gesture)return;const t=e.touches[0];if(e.touches.length!==1||!t||t.identifier!==gesture.id||Math.abs(t.clientY-gesture.y)>40)gesture=null;},{passive:true});
  d.addEventListener('touchend',e=>{const g=gesture;gesture=null;if(!g||e.touches.length)return;const t=[...e.changedTouches].find(x=>x.identifier===g.id);if(t&&t.clientX-g.x>=95&&Math.abs(t.clientY-g.y)<40&&performance.now()-g.start<1200){back();}},{passive:true});
  d.addEventListener('touchcancel',()=>gesture=null,{passive:true});
})();
