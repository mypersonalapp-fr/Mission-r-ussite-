#!/usr/bin/env python3
"""Real Chromium interactions against the test-only Spanish host. No real learner data."""
import argparse,json,os,sys
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8765/espagnol-ce1/');p.add_argument('--chromium',default=os.getenv('CHROMIUM','/tmp/chromium'));a=p.parse_args()
init="""
window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push({text:u.text,lang:u.lang});setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});
"""
# Use DOM clicks and actual rendered activity state, not injecting mastery.
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 errors=[]; evidence={'inventory':{},'widths':[],'levels':0,'answers':0,'oralAttestations':0,'guided':0,'failureAnswers':0,'recoveryAnswers':0,'checks':[],'audioSimulation':True,'physicalVoice':False}
 def setup(w,h):
  c=b.new_context(viewport={'width':w,'height':h});page=c.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.add_init_script(init);page.goto(a.url,wait_until='domcontentloaded');page.locator('#esp-open-b').wait_for();return c,page
 def fit(page,tag):
  result=page.evaluate("({viewport:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062b button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert result['scroll']<=result['viewport']+1,(tag,result)
  assert not result['overflow'],(tag,result)
  return result
 def click(page,id): page.locator('#'+id).click()
 def get_record(page,cid): return page.evaluate("(id)=>MRESP_HOST.state()['mr-esp-ce1-062b-v1']?.courses?.[id]||{}",cid)
 def open_course(page,cid):
  assert page.evaluate("(id)=>MRESP062B.openCourse(id,()=>MRESP062B.open())",cid),cid
  page.locator('#esp062b h1').wait_for();fit(page,cid)
 def quiz(page,course,bank,wrong=0,start=0):
  for i,q in enumerate(course['banks'][bank][start:],start):
   assert page.locator('[data-answer]').first.is_disabled()
   page.evaluate("()=>{(()=>{let b=document.querySelector('#esp-adultread');let d=b.closest('details');if(d&&!d.open)d.querySelector('summary').click();b.click()})()}")
   page.evaluate("(answer)=>{const a=document.querySelector('[data-answer=\"'+answer+'\"]');if(!a||a.disabled)throw Error('answer disabled');a.click()}",(1-q['correct']) if i<wrong else q['correct'])
  assert page.locator('#esp062b h2').inner_text().startswith(str(10-wrong)+' / 10')
 def remediate(page,course,bank,wrong):
  click(page,'esp-next');click(page,'esp-start');
  errors=[course['banks'][bank][i] for i in range(wrong)]
  for i in range(5):
   q=errors[i%len(errors)]
   page.evaluate("()=>(()=>{let b=document.querySelector('#esp-rem-adult');let d=b.closest('details');if(d&&!d.open)d.querySelector('summary').click();b.click()})()")
   page.evaluate("(answer)=>document.querySelector('[data-rem-answer=\"'+answer+'\"]').click()",q['correct'])
   page.evaluate("()=>document.querySelector('#esp-rem-continue').click()")
  assert not get_record(page,course['id']).get('pendingRemedy')
 def oral(page,cid):
  click(page,'esp-oral');assert page.locator('#esp-master').count()==0;click(page,'esp-oral-practice');assert page.locator('#esp-master').count()==0;click(page,'esp-spoken');assert page.locator('#esp-master').is_disabled()
  page.locator('#esp-confirm').check();click(page,'esp-master');assert get_record(page,cid)['adultAttestation']
 c,page=setup(390,844);click(page,'esp-open-b');evidence['widths'].append({'width':390,'menu':fit(page,'menu')})
 data=page.evaluate('MRESP062B_DATA');evidence['inventory']={'levels':len(data)}
 # Verify advanced initially locked, menu paging, theme and actual entry.
 page.locator('[data-track=A]').click();assert page.locator('[data-course]').first.is_disabled();assert page.locator('[data-course]').count()==6
 click(page,'esp-next-page');assert page.locator('[data-course]').count()==6;click(page,'esp-prev');page.locator('[data-track=S]').click()
 page.locator('[data-course="ESP-B-01-S"]').click();fit(page,'first lesson')
 first=next(x for x in data if x['id']=='ESP-B-01-S');click(page,'esp-guided')
 for q in first['guided']:
  page.evaluate("()=>(()=>{let b=document.querySelector('#esp-g-adult');let d=b.closest('details');if(d&&!d.open)d.querySelector('summary').click();b.click()})()");page.evaluate("(a)=>document.querySelector('[data-g-answer=\"'+a+'\"]').click()",q['correct']);click(page,'esp-g-continue');evidence['guided']+=1
 assert get_record(page,first['id'])['worked']
 # Complete every B level on first bank or accompanied oral, school first.
 for course in sorted(data,key=lambda d:(d['track']!='S',d['number'])):
  cid=course['id'];open_course(page,cid)
  if course.get('banks'):
   click(page,'esp-start');quiz(page,course,0);evidence['answers']+=10
  else:oral(page,cid);evidence['oralAttestations']+=1
  assert get_record(page,cid)['mastered'];evidence['levels']+=1
 assert sum(1 for x in page.evaluate("Object.values(MRESP_HOST.state()['mr-esp-ce1-062b-v1'].courses)") if x.get('mastered'))==56
 page.reload();assert get_record(page,'ESP-B-28-A')['mastered'];page.select_option('#esp-preview-profile','B');assert not get_record(page,'ESP-B-28-A').get('mastered')
 # Replay all three different banks with failures, save partial progress, then recovery.
 open_course(page,first['id']);click(page,'esp-start')
 for i,q in enumerate(first['banks'][0][:3]):
  page.evaluate("()=>(()=>{let b=document.querySelector('#esp-adultread');let d=b.closest('details');if(d&&!d.open)d.querySelector('summary').click();b.click()})()");page.evaluate("(a)=>document.querySelector('[data-answer=\"'+a+'\"]').click()",1-q['correct'])
 assert get_record(page,first['id'])['draft']['p']==3
 assert get_record(page,first['id'])['draft']['bankVersion']==2
 positions_before=page.evaluate("MRESP062B_DATA.filter(c=>c.banks).map(c=>c.banks.map(b=>b.map(q=>q.correct)))")
 page.reload();page.select_option('#esp-preview-profile','B');open_course(page,first['id']);click(page,'esp-start')
 assert '4 / 10' in page.locator('.esp-sub').first.inner_text()
 assert page.evaluate("MRESP062B_DATA.filter(c=>c.banks).map(c=>c.banks.map(b=>b.map(q=>q.correct)))")==positions_before
 quiz(page,first,0,wrong=3,start=3);assert not get_record(page,first['id']).get('mastered');evidence['failureAnswers']+=10
 remediate(page,first,0,3)
 for bi in [1,2]:
  click(page,'esp-start');quiz(page,first,bi,wrong=2);assert not get_record(page,first['id']).get('mastered');evidence['failureAnswers']+=10
  remediate(page,first,bi,2)
 click(page,'esp-start');click(page,'esp-repeat');quiz(page,first,0);evidence['recoveryAnswers']+=10
 r=get_record(page,first['id']);assert r['mastered'] and r['history'][-1]['recovery'] and r['history'][-1]['reused']
 evidence['checks']+=['56 actual flows on fictitious profile A','all 3 banks and 3 remediations plus explicit recovery','draft resume after reload','separate profile B','advanced unlock only after school']
 # Verify position-only guesses through the actual UI on an unused profile.
 page.select_option('#esp-preview-profile','C')
 for cid,pattern in [('ESP-B-01-S',[0]*10),('ESP-B-02-S',[i%2 for i in range(10)])]:
  course=next(x for x in data if x['id']==cid)
  open_course(page,cid);click(page,'esp-start')
  for guess in pattern:
   page.evaluate("()=>{let b=document.querySelector('#esp-adultread');let d=b.closest('details');if(d&&!d.open)d.querySelector('summary').click();b.click()}")
   page.locator('[data-answer="'+str(guess)+'"]').click()
  actual=get_record(page,cid)
  assert not actual.get('mastered') and actual['best']<=7
 evidence['checks']+=['stable bank order on resume','fixed and alternating guesses rejected in actual UI']
 c.close()
 for w,h in [(320,667),(428,926),(768,1024),(1024,768)]:
  c,page=setup(w,h);click(page,'esp-open-b');m=fit(page,'menu');page.locator('[data-course="ESP-B-01-S"]').click();l=fit(page,'lesson');click(page,'esp-start');q=fit(page,'question');click(page,'esp-play')
  page.wait_for_function('window.__spoken.length>=1');assert page.evaluate("window.__spoken[0].lang==='es-ES'")
  page.wait_for_function("document.querySelector('#esp-status').textContent==='Écoute terminée.'");assert page.locator('[data-answer]').first.is_disabled()
  for i in [0,1]:
   page.locator('[data-option-audio="'+str(i)+'"]').click();page.wait_for_function("document.querySelector('#esp-status').textContent==='Écoute terminée.'")
  assert page.locator('[data-answer]').first.is_enabled()
  click(page,'esp-back');open_course(page,'ESP-B-17-S');click(page,'esp-oral');o=fit(page,'oral models');click(page,'esp-oral-practice');o2=fit(page,'oral practice');click(page,'esp-spoken');o3=fit(page,'adult attestation');assert page.locator('#esp-master').is_disabled()
  evidence['widths'].append({'width':w,'menu':m,'lesson':l,'question':q,'oralModels':o,'oralPractice':o2,'oralValidation':o3});c.close()
 b.close()
 assert not errors,errors
 evidence['pageErrors']=errors;print(json.dumps(evidence,ensure_ascii=False))
