#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'widths':[],'checks':[],'pageErrors':[]}
init="""window.__heard=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES'},{lang:'fr-FR'}],cancel:()=>{},speak:u=>{window.__heard.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-k').wait_for()
 def click(s):p.locator(s).click(timeout=5000)
 def state():return p.evaluate("window.MRESP_HOST.state()['mr-esp-ce1-062k-v1']||{}")
 def fit(tag):
  q=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062k button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert q['scroll']<=q['w']+1 and not q['overflow'],(tag,q);return q
 def solve(id,i,right=True):
  q=p.evaluate("(x)=>MRESP062K_DATA.units.find(u=>u.id===x[0]).items[x[1]]",[id,i]);a=q['choices'].index(q['answer']);click('[data-kchoice="%d"]'%(a if right else (a+1)%3))
  if right:click('#esp-k-next')
 click('#esp-open-k')
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'menu':fit('menu')})
 p.set_viewport_size({'width':390,'height':844});click('[data-ktrack="A"]');assert p.locator('[data-kunit="ESP-K11-A"]').is_disabled();click('[data-ktrack="S"]')
 click('[data-kunit="ESP-K11-S"]');click('#esp-k-practice');click('#esp-k-listen-fr');p.wait_for_function("window.__heard.length===1");click('#esp-k-listen');p.wait_for_function("window.__heard.length===2");assert p.evaluate("window.__heard.join(',')==='fr-FR,es-ES'")
 click('.ek-sources summary');assert p.locator('.ek-sources a').first.get_attribute('href').startswith('https://unstats.un.org');click('.ek-sources summary')
 solve('ESP-K11-S',0,False);assert p.locator('#esp-k-next').is_disabled();solve('ESP-K11-S',0);assert state()['visits']['ESP-K11-S']['pos']==1
 p.reload(wait_until='domcontentloaded');click('#esp-open-k');click('[data-kunit="ESP-K11-S"]');click('#esp-k-practice');assert '2 / 3' in p.locator('#esp062k h1').inner_text()
 for i in [1,2]:solve('ESP-K11-S',i)
 assert state()['visits']['ESP-K11-S']['done'];click('#esp-k-finish');click('#esp-k-passport');assert p.locator('[data-kstamp="ESP-K11-S"]').get_by_text('✓ Tampon obtenu').is_visible();click('#esp-k-back');click('[data-ktrack="A"]');assert p.locator('[data-kunit="ESP-K11-A"]').is_enabled() and p.locator('[data-kunit="ESP-K12-A"]').is_disabled()
 click('[data-kunit="ESP-K11-A"]');click('#esp-k-practice');fit('advanced');p.screenshot(path='/tmp/esp-k-advanced.png',full_page=True);click('#esp-k-back');click('#esp-k-back')
 click('[data-ktrack="S"]');click('[data-kperiod="5"]');click('[data-kunit="ESP-K51-S"]');click('#esp-k-practice');assert 'Guinée équatoriale' in p.locator('.ek-fact').inner_text()
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-k');assert not state();assert not out['pageErrors'],out
 print(json.dumps({**out,'checks':['audio simulé français et espagnol','source officielle accessible sans chargement automatique','réponse et reprise','tampon culturel','option avancée après découverte','Guinée équatoriale incluse','profil séparé']}))
 b.close()
