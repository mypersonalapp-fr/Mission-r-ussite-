#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8767/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""window.__heard=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__heard.push([u.lang,u.text]);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'checks':[],'widths':[],'errors':[]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['errors'].append(str(e)))
 p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-g').wait_for()
 def click(s):
  loc=p.locator(s);assert loc.count()==1,s
  if loc.evaluate("(e)=>!!e.closest('details')"):loc.evaluate("(e)=>{e.closest('details').open=true}")
  loc.click()
 def state():return p.evaluate("window.MRESP_HOST.state()['mr-esp-ce1-062g-v1']||{}")
 def fit(tag):
  q=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062g button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert q['scroll']<=q['w']+1 and not q['overflow'],(tag,q);return q
 click('#esp-open-g')
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'menu':fit('menu')})
 p.set_viewport_size({'width':390,'height':844})
 click('[data-gtrack="A"]');assert p.locator('[data-gtheme="ESP-T01"]').is_disabled()
 click('[data-gtrack="S"]');click('[data-gtheme="ESP-T01"]');assert p.locator('[data-gchoice="0"]').is_disabled();click('#esp-g-play');p.wait_for_function("!document.querySelector('[data-gchoice]').disabled");assert p.evaluate("window.__heard[0][0]==='es-ES'")
 click('[data-gchoice="0"]');click('#esp-g-next');assert state()['guides']['ESP-T01-S']['pos']==1
 p.reload(wait_until='domcontentloaded');click('#esp-open-g');click('[data-gtheme="ESP-T01"]');assert 'Mot 2' in p.locator('.eg-note').first.inner_text()
 for _ in range(2):
  click('#esp-g-adult');click('[data-gchoice="0"]');click('#esp-g-next')
 for t in range(2,7):
  click('[data-gtheme="ESP-T%02d"]'%t)
  for _ in range(3):click('#esp-g-adult');click('[data-gchoice="1"]');click('#esp-g-next')
 assert p.locator('#esp-g-bilan').is_enabled()
 click('#esp-g-bilan');click('#esp-g-supported');assert 'accompagnée' in p.locator('.eg-note').first.inner_text();click('#esp-g-play')
 def answer(bank,i,right):
  a=p.evaluate("(x)=>MRESP062G_DATA.periods[0].banks.S[x[0]][x[1]].answer",[bank,i])
  click('[data-ganswer="%d"]'%(a if right else (a+1)%3))
 for i in range(10):answer(0,i,True)
 assert state()['accompanied']['1-S']['last']==10 and not state()['courses'].get('1-S',{}).get('mastered')
 click('#esp-g-result');click('#esp-g-independent');assert p.locator('#esp-g-play').count()==0
 answer(0,0,False);p.reload(wait_until='domcontentloaded');click('#esp-open-g');click('#esp-g-bilan');click('#esp-g-independent');assert '2 / 10' in p.locator('h1').inner_text()
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'][[(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)].index((w,h))]['question']=fit('question')
 p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-g-question.png',full_page=True)
 for i in range(1,10):answer(0,i,i!=1)
 assert state()['courses']['1-S']['best']==8 and state()['courses']['1-S']['pending']
 click('#esp-g-result');click('#esp-g-independent')
 for _ in range(2):click('#esp-g-remnext')
 click('#esp-g-independent')
 for i in range(10):answer(1,i,True)
 assert state()['courses']['1-S']['mastered'] and state()['courses']['1-S']['best']==10
 click('#esp-g-result');click('#esp-g-back');click('[data-gtrack="A"]');assert p.locator('[data-gtheme="ESP-T01"]').is_enabled()
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-g');assert not state()
 p.locator('#esp-preview-profile').select_option('A');click('#esp-open-g');assert state()['courses']['1-S']['mastered']
 click('#esp-g-back');assert p.locator('#esp-open-f').is_visible()
 c.close();b.close()
out['checks']=['6 widths, menu and question','oral-first simulated es-ES and adult fallback','guided progress save and reload','6 themes completed','accompanied 10/10 does not grant autonomous mastery','autonomous without audio, 8/10 fail, two remediations, distinct bank 10/10','answer draft restored','advanced unlock only after mastery','fictional profile isolation and existing home entry']
assert not out['errors'],out['errors'];print(json.dumps(out,ensure_ascii=False))
