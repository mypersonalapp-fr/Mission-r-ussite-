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
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062j button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r
 enter();fit('home');click('#esp-open-j');fit('menu');click('[data-junit="ESP-J1-S-story"]');click('#esp-j-practice');click('#esp-j-listen');p.wait_for_function("window.__spoken.length===1");assert p.evaluate("window.__spoken[0]==='es-ES'")
 def solve(i):
  q=p.evaluate("(i)=>MRESP062J_DATA.units.find(x=>x.id==='ESP-J1-S-story').items[i]",i);click('[data-jchoice="%d"]'%q['choices'].index(q['answer']));click('#esp-j-next')
 solve(0)
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062j-v1'].experiences['ESP-J1-S-story'].pos===1")
 assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)")
 p.reload(wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'");enter();click('#esp-open-j');click('[data-junit="ESP-J1-S-story"]');click('#esp-j-practice');assert '2 / 3' in p.locator('#esp062j h1').inner_text()
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'story':fit('story')})
 p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-j-real-story.png',full_page=True)
 solve(1);solve(2)
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062j-v1'].experiences['ESP-J1-S-story'].done")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'&&MRNIV.lv()==='CE1'}catch{return false}}")
 enter();assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062j-v1']");assert p.evaluate("JSON.parse(localStorage.getItem('mgram')).fixtureMath===9")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062j-v1'].experiences['ESP-J1-S-story'].done")
 click('#esp-open-i');p.locator('#esp062i').wait_for();click('#esp-i-back');click('#esp-open-h');p.locator('#esp062h').wait_for();click('#esp-h-back');click('#esp-open-g');p.locator('#esp062g').wait_for();click('#esp-g-back');click('#esp-open-f');p.locator('#esp062f').wait_for();click('#esp-f-back');click('#esp-open-e');p.locator('#esp062e').wait_for();click('#esp-e-back');click('#esp-open-d');p.locator('#esp062d').wait_for();click('#esp-d-back');click('#esp-open-c');p.locator('#esp062c').wait_for();click('#esp-c-back');click('#esp-open-b');p.locator('#esp062b').wait_for();click('#esp-back');p.locator('#esp-open-j').wait_for()
 click('#esp-home-back');p.locator('[data-cg]').filter(has_text='Anglais').click();assert p.locator('[data-ang058l]').count()==1
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="C"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif C'&&MRNIV.lv()==='CP'}catch{return false}}");p.evaluate("culture()");assert p.locator('[data-cg]').filter(has_text='Espagnol').count()==0
 out['checks']=['actual CE1 route, J and B through I navigation','optional es-ES audio simulated','actual mgram story step saved and reloaded','profile isolation and unrelated fixture data','English route intact, CP excluded','six viewport widths']
 c.close();b.close()
assert not out['pageErrors'],out['pageErrors'];print(json.dumps(out,ensure_ascii=False))

