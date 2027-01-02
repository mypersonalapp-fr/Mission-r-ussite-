#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8767/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'checks':[],'widths':[],'errors':[]}
init="""window.__heard=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES'}],cancel:()=>{},speak:u=>{window.__heard.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['errors'].append(str(e)));p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-h').wait_for()
 def click(s):p.locator(s).click()
 def state():return p.evaluate("window.MRESP_HOST.state()['mr-esp-ce1-062h-v1']||{}")
 def fit(tag):
  q=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062h button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert q['scroll']<=q['w']+1 and not q['overflow'],(tag,q);return q
 def solve(q,right=True,guided=False):
  if q['kind']=='build':
   wanted=q['answer'].split(q['join']) if q['join'] else list(q['answer'])
   if not right:wanted=list(reversed(wanted))
   free=list(enumerate(q['tiles']))
   for w in wanted:
    a=next(x for x in free if x[1]==w);click('[data-htile="%d"]'%a[0]);free.remove(a)
  else:p.locator('#esp-h-answer').fill(q['answer'] if right else 'respuesta mala')
  click('#esp-h-check')
  if guided:click('#esp-h-next')
 click('#esp-open-h')
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'menu':fit('menu')})
 p.set_viewport_size({'width':390,'height':844})
 click('[data-htrack="A"]');assert p.locator('[data-htheme="ESP-T01"]').is_disabled();click('[data-htrack="S"]')
 click('[data-htheme="ESP-T01"]');click('#esp-h-practice');click('#esp-h-listen');p.wait_for_function("window.__heard.length===1")
 p.locator('#esp-h-answer').fill('Ho');assert state()['guides']['ESP-T01-S']['text']=='Ho'
 p.reload(wait_until='domcontentloaded');click('#esp-open-h');click('[data-htheme="ESP-T01"]');click('#esp-h-practice');assert p.locator('#esp-h-answer').input_value()=='Ho'
 for i in range(3):solve(p.evaluate("(i)=>MRESP062H_DATA.themes[0].guide.S[i]",i),guided=True)
 click('#esp-h-journal');p.locator('#esp-h-free').fill('Hola amigo');click('#esp-h-journal-save');assert state()['journal']['ESP-T01-S']=='Hola amigo' and not state()['courses'].get('1-S',{}).get('mastered')
 click('#esp-h-back')
 for t in range(1,6):
  click('[data-htheme="ESP-T%02d"]'%(t+1));click('#esp-h-practice')
  for i in range(3):solve(p.evaluate("(x)=>MRESP062H_DATA.themes[x[0]].guide.S[x[1]]",[t,i]),guided=True)
  click('#esp-h-back')
 click('#esp-h-bilan');click('#esp-h-start')
 for i in range(10):solve(p.evaluate("(i)=>MRESP062H_DATA.periods[0].banks.S[0][i]",i),right=i>=2)
 assert state()['courses']['1-S']['best']==8 and state()['courses']['1-S']['pending']
 click('#esp-h-result');click('#esp-h-start');click('#esp-h-remnext');click('#esp-h-remnext');click('#esp-h-start')
 for i in range(10):
  q=p.evaluate("(i)=>MRESP062H_DATA.periods[0].banks.S[1][i]",i)
  if i==0:
   for j,(w,h) in enumerate([(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]):
    p.set_viewport_size({'width':w,'height':h});out['widths'][j]['exercise']=fit('exercise')
   p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-h-exercise.png',full_page=True)
  solve(q)
 assert state()['courses']['1-S']['mastered'];click('#esp-h-result');click('#esp-h-back');click('[data-htrack="A"]');assert p.locator('[data-htheme="ESP-T01"]').is_enabled()
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-h');assert not state()
 p.locator('#esp-preview-profile').select_option('A');click('#esp-open-h');assert state()['courses']['1-S']['mastered']
 click('#esp-h-back');assert p.locator('#esp-open-g').is_visible()
 c.close();b.close()
out['checks']=['6 widths, no overflow','optional Spanish voice simulated','copy draft persists after reload','guide copy and letter/word reassembly','journal saved without automatic grade','8/10 fail, remediations, different bank 10/10','advanced optional unlock after school mastery','fictional profile isolation']
assert not out['errors'],out['errors'];print(json.dumps(out,ensure_ascii=False))
