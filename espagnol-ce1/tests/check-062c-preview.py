#!/usr/bin/env python3
"""Actual Chromium UI checks; fictitious browser profiles and simulated speech."""
import argparse,json,os
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8766/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push({text:u.text,lang:u.lang});setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'levels':0,'answers':0,'discoveryCards':0,'failures':0,'recoveryAnswers':0,'checks':[],'widths':[],'audioSimulation':True,'physicalVoice':False}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 errors=[]
 def setup(w,h):
  c=b.new_context(viewport={'width':w,'height':h});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-c').wait_for();return c,p
 def click(p,s):p.evaluate("(s)=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('missing/disabled '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",s)
 def record(p,t,tr):return p.evaluate("([t,tr])=>MRESP_HOST.state()['mr-esp-ce1-062c-v1']?.courses?.[t+'-'+tr]||{}",[t,tr])
 def open_course(p,t,tr):assert p.evaluate("([t,tr])=>MRESP062C.openCourse(t,tr)",[t,tr])
 def fit(p,tag):
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062c button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r
 def learn(p,t,tr,save=False):
  open_course(p,t,tr)
  for i,n in enumerate([4,3,3]):
   click(p,'[data-cpack="'+str(i)+'"]')
   for j in range(n):
    assert p.locator('#esp-c-next').is_disabled()
    if save and i==0 and j==0:click(p,'#esp-c-saveword')
    click(p,'#esp-c-adult');click(p,'#esp-c-next');out['discoveryCards']+=1
  assert len(record(p,t,tr)['packs'])==3
 def answer(p,q,choice):
  if q['audio'] or q['optionAudio']:
   assert p.locator('[data-canswer]').first.is_disabled()
   click(p,'#esp-c-qadult')
  click(p,'[data-canswer="'+str(choice)+'"]')
 def quiz(p,t,tr,bank,wrong=0,start=0):
  for i,q in enumerate(t['banks'][tr][bank][start:],start):answer(p,q,1-q['correct'] if i<wrong else q['correct'])
  assert p.locator('#esp062c h2').inner_text()==str(10-wrong)+' / 10'
 c,p=setup(390,844);p.locator('#esp-open-c').click();fit(p,'menu')
 data=p.evaluate('MRESP062C_DATA');assert not p.evaluate("MRESP062C.openCourse('ESP-T01','A')")
 for t in data:
  for tr in ['S','A']:
   learn(p,t['id'],tr,save=t['id']=='ESP-T01' and tr=='S')
   click(p,'#esp-c-start');quiz(p,t,tr,0);assert record(p,t['id'],tr)['mastered'];out['levels']+=1;out['answers']+=10
 assert p.evaluate("Object.values(MRESP_HOST.state()['mr-esp-ce1-062c-v1'].courses).filter(x=>x.mastered).length")==60
 p.reload();assert record(p,'ESP-T30','A')['mastered']
 # Real SRS action, no direct learner-state injection; advance the test clock.
 p.evaluate("""()=>{const Native=Date;const shift=86400000;window.Date=class extends Native{constructor(...a){super(...(a.length?a:[Native.now()+shift]))}static now(){return Native.now()+shift}}}""")
 click(p,'#esp-open-c');click(p,'#esp-c-box');click(p,'#esp-c-review')
 click(p,'#esp-c-radult');click(p,'[data-review="1"]');click(p,'#esp-c-rnext')
 r=p.evaluate("Object.values(MRESP_HOST.state()['mr-esp-ce1-062c-v1'].box)[0]");assert r['reviews']==1 and r['stage']==1,r
 out['checks'].append('coffre and date-based J+1 then +3 review')
 p.select_option('#esp-preview-profile','B');assert not record(p,'ESP-T30','A').get('mastered')
 first=data[0];learn(p,first['id'],'S');click(p,'#esp-c-start')
 for q in first['banks']['S'][0][:3]:answer(p,q,1-q['correct'])
 assert record(p,first['id'],'S')['draft']['pos']==3
 p.reload();p.select_option('#esp-preview-profile','B');open_course(p,first['id'],'S');click(p,'#esp-c-start')
 assert '4 / 10' in p.locator('.ec-sub').first.inner_text()
 for bank,wrong in [(0,3),(1,2),(2,2)]:
  if bank:click(p,'#esp-c-start')
  quiz(p,first,'S',bank,wrong,start=3 if not bank else 0)
  assert not record(p,first['id'],'S').get('mastered');out['failures']+=10;click(p,'#esp-c-result');click(p,'#esp-c-remedy')
  for _ in range(wrong):click(p,'#esp-c-adult');click(p,'#esp-c-next')
  assert not record(p,first['id'],'S').get('pending')
 click(p,'#esp-c-start');quiz(p,first,'S',0);assert record(p,first['id'],'S')['history'][-1]['recovery'];out['recoveryAnswers']+=10
 out['checks']+=['60 actual levels and 600 answers','advanced locked until school validated','all 3 banks and targeted remediation, recovery','draft resumed and separate profiles']
 # Save failure cannot advance a card.
 p.select_option('#esp-preview-profile','C');open_course(p,'ESP-T01','S');click(p,'[data-cpack="0"]');click(p,'#esp-c-adult')
 p.evaluate("window.__persist=MRESP_HOST.persist;MRESP_HOST.persist=()=>false")
 click(p,'#esp-c-next');assert 'impossible' in p.locator('#esp-c-save-error').inner_text();assert not record(p,'ESP-T01','S').get('packDraft')
 p.evaluate("MRESP_HOST.persist=window.__persist");click(p,'#esp-c-next');assert record(p,'ESP-T01','S')['packDraft']['pos']==1
 out['checks'].append('failed save rolls back and retry works')
 # Add six entries through the real cards; every saved word must remain accessible.
 for topic in data[:6]:
  open_course(p,topic['id'],'S');click(p,'[data-cpack="0"]');click(p,'#esp-c-saveword')
 p.evaluate('MRESP062C.open()');click(p,'#esp-c-box');assert p.locator('[data-boxword]').count()==5;click(p,'#esp-c-boxnext');assert p.locator('[data-boxword]').count()==1
 out['checks'].append('coffre pagination includes all saved words')
 c.close()
 for w,h in [(320,667),(390,844),(428,926),(768,1024),(1024,768)]:
  c,p=setup(w,h);click(p,'#esp-open-c');m=fit(p,'menu');click(p,'[data-ctheme="ESP-T01"]');l=fit(p,'lesson');click(p,'[data-cpack="0"]');s=fit(p,'card')
  click(p,'#esp-c-listen');p.wait_for_function("window.__spoken.length>0&& !document.getElementById('esp-c-next').disabled");assert p.evaluate("window.__spoken[0].lang==='es-ES'")
  click(p,'#esp-c-back');learn(p,'ESP-T01','S');click(p,'#esp-c-start');q=fit(p,'quiz');click(p,'#esp-c-qplay');p.wait_for_function("!document.querySelector('[data-canswer]').disabled")
  out['widths'].append({'width':w,'menu':m,'lesson':l,'card':s,'quiz':q})
  if w==390:p.screenshot(path='/tmp/esp-c-390.png',full_page=True)
  c.close()
 b.close()
assert not errors,errors;out['pageErrors']=errors;print(json.dumps(out,ensure_ascii=False))
