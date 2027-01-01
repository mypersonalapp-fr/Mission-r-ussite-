#!/usr/bin/env python3
"""Check real main-app route with isolated fixture storage, not real learner data."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8767/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""if(!localStorage.getItem('esp-fixture-initialized')){const p=(id,lvl)=>({id,name:'Fictif '+id,av:'rico',lvl,early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A','CE1'),p('B','CE1'),p('C','CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},C:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}));localStorage.setItem('esp-fixture-initialized','yes');sessionStorage.setItem('mr-skip','app')}window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'},{lang:'fr-FR',name:'test voice FR'}],cancel:()=>{},speak:u=>{window.__spoken.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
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
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062l button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r

 enter();fit('home');click('#esp-open-l');assert 'Saluer' in p.locator('#esp062l h2').inner_text()
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'annual':fit('annual')})
 p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-l-real.png',full_page=True)
 click('#esp-l-diagnostic');click('#esp-l-start');click('#esp-l-listen');p.wait_for_function("window.__spoken.length===1 && !document.querySelector('[data-lanswer]').disabled");click('[data-lanswer="0"]')
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062l-v1'].diagnostic.answers[0]===0")
 p.reload(wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'");enter();click('#esp-open-l');click('#esp-l-diagnostic');assert '2 / 5' in p.locator('#esp062l h1').inner_text()
 click('#esp-l-back');click('#esp-l-next');click('[data-cpack="0"]')
 for _ in range(p.evaluate("MRESP062C_DATA[0].packs[0].length")):
  click('#esp-c-adult');click('#esp-c-next')
 click('#esp-c-back');assert 'groupe 2' in p.locator('#esp-l-next').inner_text()
 click('[data-lperiod="5"]');click('[data-ltheme="ESP-T30"]');click('#esp-l-d');p.locator('#esp062d').wait_for();click('#esp-d-back');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'&&MRNIV.lv()==='CE1'}catch{return false}}")
 enter();click('#esp-open-l');assert 'Saluer' in p.locator('#esp062l h2').inner_text();assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062l-v1']");assert p.evaluate("JSON.parse(localStorage.getItem('mgram')).fixtureMath===9")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();click('#esp-open-l');assert 'Projet final' in p.locator('#esp062l h2').inner_text();click('#esp-l-back')
 for letter,back in [('b','esp-back'),('c','esp-c-back'),('d','esp-d-back'),('e','esp-e-back'),('f','esp-f-back'),('g','esp-g-back'),('h','esp-h-back'),('i','esp-i-back'),('j','esp-j-back'),('k','esp-k-back')]:
  click('#esp-open-'+letter);p.locator('#esp062'+letter).wait_for();click('#'+back);p.locator('#esp-open-l').wait_for()
 click('#esp-home-back');p.locator('[data-cg]').filter(has_text='Anglais').click();assert p.locator('[data-ang058l]').count()==1
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="C"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif C'&&MRNIV.lv()==='CP'}catch{return false}}");p.evaluate("culture()");assert p.locator('[data-cg]').filter(has_text='Espagnol').count()==0
 out['checks']=['actual CE1 route, 6 viewport widths','diagnostic resumed on reload, actual mgram','real C pack changes recommendation','period 5 route and return','profile isolation and unrelated fixture data','all B–K entries, English route intact, CP excluded']
 c.close();b.close()
assert not out['pageErrors'],out['pageErrors'];print(json.dumps(out,ensure_ascii=False))
