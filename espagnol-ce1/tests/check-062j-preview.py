#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'widths':[],'checks':[],'pageErrors':[]}
init="""window.__heard=[];window.__osc=0;window.__closed=0;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES'}],cancel:()=>{},speak:u=>{window.__heard.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});const AC=window.AudioContext;window.AudioContext=class extends AC{createOscillator(){window.__osc++;return super.createOscillator()}close(){window.__closed++;return super.close()}};"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-j').wait_for()
 def click(s):p.locator(s).click(timeout=5000)
 def state():return p.evaluate("window.MRESP_HOST.state()['mr-esp-ce1-062j-v1']||{}")
 def fit(tag):
  q=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062j button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert q['scroll']<=q['w']+1 and not q['overflow'],(tag,q);return q
 def solve(id,i,right=True):
  q=p.evaluate("(x)=>MRESP062J_DATA.units.find(u=>u.id===x[0]).items[x[1]]",[id,i]);a=q['choices'].index(q['answer']);click('[data-jchoice="%d"]'%(a if right else (a+1)%3))
  if right:click('#esp-j-next')
 click('#esp-open-j')
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'menu':fit('menu')})
 p.set_viewport_size({'width':390,'height':844});click('[data-jtrack="A"]');assert p.locator('[data-junit="ESP-J1-A-story"]').is_disabled();click('[data-jtrack="S"]')
 click('[data-junit="ESP-J1-S-story"]');click('#esp-j-practice');assert p.locator('#esp-j-model').is_hidden();click('#esp-j-listen');p.wait_for_function("window.__heard.length===1")
 solve('ESP-J1-S-story',0,False);assert p.locator('#esp-j-next').is_disabled();click('#esp-j-show');assert p.locator('#esp-j-model').is_visible();solve('ESP-J1-S-story',0);assert state()['experiences']['ESP-J1-S-story']['pos']==1
 p.reload(wait_until='domcontentloaded');click('#esp-open-j');click('[data-junit="ESP-J1-S-story"]');click('#esp-j-practice');assert '2 / 3' in p.locator('#esp062j h1').inner_text()
 for i in [1,2]:solve('ESP-J1-S-story',i)
 assert state()['experiences']['ESP-J1-S-story']['done'];click('#esp-j-finish');click('[data-jtrack="A"]');assert p.locator('[data-junit="ESP-J1-A-story"]').is_enabled() and p.locator('[data-junit="ESP-J1-A-role"]').is_disabled();click('[data-jtrack="S"]')
 click('[data-junit="ESP-J1-S-role"]');click('#esp-j-practice');click('#esp-j-options');p.wait_for_function("window.__heard.length===1")
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});fit('role')
 p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-j-role.png',full_page=True)
 for i in range(3):solve('ESP-J1-S-role',i)
 assert state()['experiences']['ESP-J1-S-role']['done'];click('#esp-j-finish');click('[data-junit="ESP-J1-S-rhythm"]');click('#esp-j-practice');click('#esp-j-music');p.wait_for_function("window.__osc===8")
 click('#esp-j-stop');p.wait_for_function("window.__closed>=1");click('#esp-j-music');p.wait_for_function("window.__osc===16");click('#esp-j-next');p.wait_for_function("window.__closed>=2")
 click('#esp-j-next');click('#esp-j-next');assert state()['experiences']['ESP-J1-S-rhythm']['done'];assert 'score' not in state()['experiences']['ESP-J1-S-rhythm'];click('#esp-j-finish')
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-j');assert not state();assert not out['pageErrors'],out
 print(json.dumps({**out,'checks':['audio simulé es-ES','écoute ou texte facultatif','erreur et reprise guide','validation découverte avant avancé','jeu de rôle et options audio','motif natif 8 oscillateurs et arrêt à la navigation','comptine sans score','profil séparé']}))
 b.close()
