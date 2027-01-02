#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'widths':[],'checks':[],'pageErrors':[]}
init="""window.__heard=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES'}],cancel:()=>{},speak:u=>{window.__heard.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-i').wait_for()
 def click(s):p.locator(s).click(timeout=5000)
 def state():return p.evaluate("window.MRESP_HOST.state()['mr-esp-ce1-062i-v1']||{}")
 def fit(tag):
  q=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062i button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert q['scroll']<=q['w']+1 and not q['overflow'],(tag,q);return q
 def solve(q,right=True,guided=False):
  ans=q['choices'].index(q['answer']);click('[data-ichoice="%d"]'%(ans if right else (ans+1)%3))
  if guided:click('#esp-i-next')
 click('#esp-open-i')
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});out['widths'].append({'width':w,'menu':fit('menu')})
 p.set_viewport_size({'width':390,'height':844});click('[data-itrack="A"]');assert p.locator('[data-iunit="ESP-I11-A"]').is_disabled();click('[data-itrack="S"]')
 click('[data-iunit="ESP-I11-S"]');click('#esp-i-practice');click('#esp-i-listen');p.wait_for_function("window.__heard.length===1")
 q=p.evaluate("MRESP062I_DATA.units.find(x=>x.id==='ESP-I11-S').guide[0]");solve(q,guided=True);assert state()['guides']['ESP-I11-S']['pos']==1
 p.reload(wait_until='domcontentloaded');click('#esp-open-i');click('[data-iunit="ESP-I11-S"]');click('#esp-i-practice');assert '2 / 3' in p.locator('#esp062i h1').inner_text()
 for i in [1,2]:solve(p.evaluate("(i)=>MRESP062I_DATA.units.find(x=>x.id==='ESP-I11-S').guide[i]",i),guided=True)
 click('#esp-i-back');click('[data-iunit="ESP-I12-S"]');click('#esp-i-practice')
 for i in range(3):solve(p.evaluate("(i)=>MRESP062I_DATA.units.find(x=>x.id==='ESP-I12-S').guide[i]",i),guided=True)
 click('#esp-i-back');click('#esp-i-bilan');click('#esp-i-start')
 for i in range(10):solve(p.evaluate("(i)=>MRESP062I_DATA.periods[0].banks.S[0][i]",i),right=i>=2)
 assert state()['courses']['1-S']['best']==8 and not state()['courses']['1-S']['mastered'];click('#esp-i-result');click('#esp-i-start')
 click('#esp-i-remnext');click('#esp-i-remnext');click('#esp-i-start')
 solve(p.evaluate("MRESP062I_DATA.periods[0].banks.S[1][0]"));assert state()['courses']['1-S']['draft']['pos']==1
 p.reload(wait_until='domcontentloaded');click('#esp-open-i');click('#esp-i-bilan');click('#esp-i-start');assert '2 / 10' in p.locator('#esp062i h1').inner_text()
 for i in range(1,10):solve(p.evaluate("(i)=>MRESP062I_DATA.periods[0].banks.S[1][i]",i))
 assert state()['courses']['1-S']['mastered'] and state()['courses']['1-S']['best']==10;click('#esp-i-result');click('#esp-i-back');click('[data-itrack="A"]');assert p.locator('[data-iunit="ESP-I11-A"]').is_enabled()
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-i');assert not state();click('[data-itrack="S"]');click('[data-iperiod="1"]')
 for unit in ['ESP-I11-S','ESP-I12-S']:
  click('[data-iunit="'+unit+'"]');click('#esp-i-practice')
  for i in range(3):solve(p.evaluate("(x)=>MRESP062I_DATA.units.find(u=>u.id===x[0]).guide[x[1]]",[unit,i]),guided=True)
  click('#esp-i-back')
 click('#esp-i-bilan');click('#esp-i-start')
 for bank in [0,1]:
  for i in range(10):solve(p.evaluate("(x)=>MRESP062I_DATA.periods[0].banks.S[x[0]][x[1]]",[bank,i]),right=i>=2)
  assert state()['courses']['1-S']['bank']==bank and not state()['courses']['1-S']['mastered']
  click('#esp-i-result');click('#esp-i-start');click('#esp-i-remnext');click('#esp-i-remnext');click('#esp-i-start')
 assert state()['courses']['1-S']['draft']['bank']==2
 for i in range(10):solve(p.evaluate("(i)=>MRESP062I_DATA.periods[0].banks.S[2][i]",i))
 assert state()['courses']['1-S']['mastered'] and state()['courses']['1-S']['bank']==2
 assert not out['pageErrors'],out
 print(json.dumps({**out,'checks':['audio simulé es-ES','reprise guide','8/10 et remédiation','banque distincte et reprise','10/10 et avancé','profil séparé, deux échecs suivis d’une troisième banque distincte']}))
 b.close()
