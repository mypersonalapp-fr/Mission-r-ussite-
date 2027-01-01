#!/usr/bin/env python3
"""Check real main-app route with isolated fixture storage, not real learner data."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8767/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""if(!localStorage.getItem('esp-fixture-initialized')){const p=(id,lvl)=>({id,name:'Fictif '+id,av:'rico',lvl,early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A','CE1'),p('B','CE1'),p('C','CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},C:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}));localStorage.setItem('esp-fixture-initialized','yes');sessionStorage.setItem('mr-skip','app')}window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'},{lang:'fr-FR',name:'test voice FR'}],cancel:()=>{},speak:u=>{window.__spoken.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'checks':[],'widths':[],'pageErrors':[],'themes':{},'frames':0}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 c=b.new_context(viewport={'width':428,'height':926});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort())
 p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'&&window.MRESP062_HOME")
 def click(s):p.evaluate("(s)=>{const a=document.querySelector(s);if(!a||a.disabled)throw Error('missing '+s);if(a.closest('details'))a.closest('details').open=true;a.click()}",s)
 def culture():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').first.wait_for()
 def enter():
  culture();assert p.locator('[data-cg]').filter(has_text='Espagnol').count()==1
  p.locator('[data-cg]').filter(has_text='Espagnol').click();p.locator('[data-esp062]').click();p.locator('#esp-open-c').wait_for()
 def fit(tag):
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('[id^=esp062] button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r


 enter()
 for theme in ['galaxie','iles','avion','terre-etoiles']:
  p.evaluate("MRVOYAGE.profile()");p.locator('[data-theme-choice="'+theme+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
  assert p.evaluate("document.documentElement.dataset.voyage") == theme
  out['themes'][theme]=p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--esp-accent').trim()")
  for letter,back in [('home',None),('l','esp-l-back'),('b','esp-back'),('c','esp-c-back'),('d','esp-d-back'),('e','esp-e-back'),('f','esp-f-back'),('g','esp-g-back'),('h','esp-h-back'),('i','esp-i-back'),('j','esp-j-back'),('k','esp-k-back')]:
   if back:click('#esp-open-'+letter)
   for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
    p.set_viewport_size({'width':w,'height':h});fit(theme+' '+letter);out['frames']+=1
    if letter=='home':assert p.evaluate("()=>{const h=document.querySelector('.esp-home'),a=h.querySelector('.el-home-main'),g=h.querySelector('.el-home-grid'),c=getComputedStyle(h);let inner=h.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);return a.clientWidth>=inner-4&&g.clientWidth>=inner-4&&g.querySelector('button').clientWidth>=inner*.44}")
   if back:click('#'+back)
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-m-real-'+theme+'.png',full_page=True)
 assert len(set(out['themes'].values()))==4
 p.locator('#esp-open-l').focus();p.keyboard.press('Enter');p.wait_for_function("document.activeElement===document.querySelector('#esp062l h1')")
 p.locator('#esp-l-back').focus();p.keyboard.press('Enter');p.wait_for_function("document.activeElement===document.querySelector('.esp-home h1')")
 assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)")
 assert p.evaluate("!Object.keys(JSON.parse(localStorage.getItem('mgram'))).some(k=>k.startsWith('mr-esp-ce1-062'))")
 click('#esp-home-back');p.locator('[data-cg]').filter(has_text='Anglais').click();assert p.locator('[data-ang058l]').count()==1
 out['checks']=['actual theme modal persisted 4 themes','all 12 Spanish menus x 4 themes x 6 viewports','keyboard focus on new headings','no Spanish progress created merely by opening','unrelated fixture values and English route preserved']
 c.close();b.close()
assert not out['pageErrors'],out['pageErrors'];print(json.dumps(out,ensure_ascii=False))
