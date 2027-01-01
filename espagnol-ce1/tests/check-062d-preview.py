#!/usr/bin/env python3
"""Real Chromium, fictitious profiles, simulated Spanish speech callbacks."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8766/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push({text:u.text,lang:u.lang});setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'levels':0,'answers':0,'guideCards':0,'failedAnswers':0,'recoveryAnswers':0,'widths':[],'checks':[],'physicalVoice':False}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 errors=[]
 def setup(w,h):
  c=b.new_context(viewport={'width':w,'height':h});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-d').wait_for();return c,p
 def click(p,s):p.evaluate("(s)=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('missing/disabled '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",s)
 def course(p,period,tr):return p.evaluate("([p,tr])=>MRESP_HOST.state()['mr-esp-ce1-062d-v1']?.courses?.[p+'-'+tr]||{}",[period,tr])
 def guide(p,t,tr):
  assert p.evaluate("([id,tr])=>MRESP062D.openTheme(id,tr)",[t['id'],tr])
  for i,q in enumerate(t['guide'][tr]):
   assert p.locator('[data-dguide]').first.is_disabled()
   click(p,'#esp-d-adult');pos=(i+int(t['id'][-2:]))%2;click(p,f'[data-dguide="{pos}"]');assert p.locator('#esp-d-feedback').inner_text()=='Bravo !';click(p,'#esp-d-next');out['guideCards']+=1
 def fit(p,tag):
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062d button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r
 def answer(p,q,choice,audio=False):
  assert p.locator('[data-danswer]').first.is_disabled()
  if audio:
   click(p,'#esp-d-play');p.wait_for_function("!document.querySelector('[data-danswer]').disabled")
   spoken=p.evaluate('window.__spoken.at(-1)');assert spoken=={'text':q['audio'],'lang':'es-ES'}
  else:click(p,'#esp-d-adult')
  click(p,f'[data-danswer="{choice}"]')
 def quiz(p,bank,wrong=0,start=0):
  for i,q in enumerate(bank[start:],start):answer(p,q,1-q['answer'] if i<wrong else q['answer'],audio=i==start)
  assert p.locator('#esp062d h2').inner_text()==str(10-wrong)+' / 10'
 c,p=setup(390,844);data=p.evaluate('MRESP062D_DATA');click(p,'#esp-open-d')
 assert not p.evaluate("MRESP062D.openTheme('ESP-T01','A')")
 assert not p.evaluate("MRESP062D.openCourse(1,'S')")
 for per in data['periods']:
  for tr in ['S','A']:
   for t in data['themes']:
    if t['period']==per['period']:guide(p,t,tr)
   assert p.evaluate("([p,tr])=>MRESP062D.openCourse(p,tr)",[per['period'],tr])
   click(p,'#esp-d-start');quiz(p,per['banks'][tr][0]);assert course(p,per['period'],tr)['mastered'];out['levels']+=1;out['answers']+=10
 p.reload();assert course(p,5,'A')['mastered']
 p.select_option('#esp-preview-profile','B');assert not course(p,5,'A').get('mastered')
 per=data['periods'][0]
 for t in data['themes'][:6]:guide(p,t,'S')
 assert p.evaluate("MRESP062D.openCourse(1,'S')");click(p,'#esp-d-start')
 for q in per['banks']['S'][0][:3]:answer(p,q,1-q['answer'])
 assert course(p,1,'S')['draft']['pos']==3
 p.reload();p.select_option('#esp-preview-profile','B');assert p.evaluate("MRESP062D.openCourse(1,'S')");click(p,'#esp-d-start');assert '4 / 10' in p.locator('.ed-sub').first.inner_text()
 for bank,wrong in [(0,3),(1,2),(2,2)]:
  if bank:click(p,'#esp-d-start')
  quiz(p,per['banks']['S'][bank],wrong,start=3 if not bank else 0);out['failedAnswers']+=10
  assert not course(p,1,'S').get('mastered')
  click(p,'#esp-d-result');click(p,'#esp-d-start')
  for _ in range(wrong):
   assert p.locator('#esp-d-remnext').is_disabled();click(p,'#esp-d-adult');click(p,'#esp-d-remnext')
  assert not course(p,1,'S')['pending']
 click(p,'#esp-d-start');quiz(p,per['banks']['S'][0]);assert course(p,1,'S')['mastered'];out['recoveryAnswers']=10
 out['checks']+=['three failed banks, targeted listening remediation, explicit recovery','resume after reload, profile isolation, advanced prerequisite','simulated es-ES speech gating']
 p.select_option('#esp-preview-profile','C');assert p.evaluate("MRESP062D.openTheme('ESP-T01','S')")
 click(p,'#esp-d-adult');click(p,'[data-dguide="1"]')
 p.evaluate("window.__oldPersist=MRESP_HOST.persist;MRESP_HOST.persist=()=>false");click(p,'#esp-d-next');assert 'impossible' in p.locator('#esp-d-error').inner_text();assert not p.evaluate("MRESP_HOST.state()['mr-esp-ce1-062d-v1']");p.evaluate("MRESP_HOST.persist=window.__oldPersist");click(p,'#esp-d-next');assert '2 / 3' in p.locator('.ed-sub').first.inner_text();out['checks'].append('failed save rolls back, retry works')
 c.close()
 for w,h in [(320,667),(390,844),(428,926),(768,1024),(1024,768)]:
  c,p=setup(w,h);click(p,'#esp-open-d');r={'width':w,'menu':fit(p,'menu')['height']}
  p.evaluate("MRESP062D.openTheme('ESP-T01','S')");r['guide']=fit(p,'guide')['height'];click(p,'#esp-d-adult');click(p,'[data-dguide="1"]');r['feedback']=fit(p,'feedback')['height']
  for t in data['themes'][:6]:guide(p,t,'S')
  p.evaluate("MRESP062D.openCourse(1,'S')");click(p,'#esp-d-start');r['quiz']=fit(p,'quiz')['height']
  if w==428:p.screenshot(path='/tmp/mr-esp062-d-quiz.png')
  out['widths'].append(r);c.close()
 assert not errors,errors
 b.close()
out['pageErrors']=errors
print(json.dumps(out,ensure_ascii=False,indent=2))
