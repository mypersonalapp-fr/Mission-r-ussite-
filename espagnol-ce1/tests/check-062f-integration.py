#!/usr/bin/env python3
"""Check real main-app route with isolated fixture storage, not real learner data."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8767/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""if(!localStorage.getItem('esp-fixture-initialized')){const p=(id,lvl)=>({id,name:'Fictif '+id,av:'rico',lvl,early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A','CE1'),p('B','CE1'),p('C','CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},C:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}));localStorage.setItem('esp-fixture-initialized','yes');sessionStorage.setItem('mr-skip','app')}window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'checks':[],'widths':[],'pageErrors':[]}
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
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062f button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r
 enter();fit('home');click('#esp-open-f');fit('menu');click('[data-fskill="ESP-F-01"]');click('[data-fdialog="0"]');click('#esp-f-play');p.wait_for_function("!document.getElementById('esp-f-next').disabled");assert p.evaluate("window.__spoken[0]==='es-ES'");click('#esp-f-next');click('[data-fbranch="1"]')
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062f-v1'].courses['ESP-F-01-S'].practiceDraft.branch===1")
 assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)")
 p.reload(wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'");enter();click('#esp-open-f');click('[data-fskill="ESP-F-01"]');click('[data-fdialog="0"]');assert p.locator('#esp062f h2[lang=es]').inner_text()=='¡Hola!'
 for w,h in [(320,667),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'reply':fit('reply')})
 p.set_viewport_size({'width':428,'height':926});p.screenshot(path='/tmp/esp-f-real-branch.png',full_page=True)
 click('#esp-f-adult-read');click('#esp-f-next');assert p.locator('#esp062f h2[lang=es]').inner_text()=='Me alegro de verte.'
 for _ in range(2):click('#esp-f-adult-read');click('#esp-f-next')
 click('#esp-f-finish')
 for i in [1,2]:
  click(f'[data-fdialog="{i}"]');click('#esp-f-adult-read');click('#esp-f-next');click('[data-fbranch="0"]')
  for _ in range(3):click('#esp-f-adult-read');click('#esp-f-next')
  click('#esp-f-finish')
 click('#esp-f-challenge');click('#esp-f-solo')
 for _ in range(2):click('#esp-f-adult-read');click('#esp-f-next')
 assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062f-v1'].courses['ESP-F-01-S'].observed")
 click('#esp-f-result');click('#esp-f-challenge');click('#esp-f-observe')
 for _ in range(2):click('#esp-f-adult-read');click('#esp-f-next')
 for _ in range(3):click('#esp-f-yes')
 assert p.locator('#esp-f-validate').is_disabled();click('#esp-f-confirm');click('#esp-f-validate')
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062f-v1'].courses['ESP-F-01-S'].observed")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'&&MRNIV.lv()==='CE1'}catch{return false}}")
 enter();assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062f-v1']");assert p.evaluate("JSON.parse(localStorage.getItem('mgram')).fixtureMath===9")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062f-v1'].courses['ESP-F-01-S'].observed")
 click('#esp-open-e');p.locator('#esp062e').wait_for();click('#esp-e-back');click('#esp-open-d');p.locator('#esp062d').wait_for();click('#esp-d-back');click('#esp-open-c');p.locator('#esp062c').wait_for();click('#esp-c-back');click('#esp-open-b');p.locator('#esp062b').wait_for();click('#esp-back');p.locator('#esp-open-f').wait_for()
 click('#esp-home-back');p.locator('[data-cg]').filter(has_text='Anglais').click();assert p.locator('[data-ang058l]').count()==1
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="C"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif C'&&MRNIV.lv()==='CP'}catch{return false}}");p.evaluate("culture()");assert p.locator('[data-cg]').filter(has_text='Espagnol').count()==0
 out['checks']=['actual CE1 route, F and existing B/C/D/E navigation','es-ES simulated, branch 1 saved and actual reply confirmed','solo attempt does not create observed mastery; simulated adult observation','actual mgram save and reload','profile isolation and unrelated fixture data','English route intact, CP excluded','five viewport widths']
 c.close();b.close()
assert not out['pageErrors'],out['pageErrors'];print(json.dumps(out,ensure_ascii=False))
