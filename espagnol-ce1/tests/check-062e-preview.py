#!/usr/bin/env python3
"""Real Chromium, fictitious voices and adult clicks; no human voice recognition."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8766/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push({text:u.text,lang:u.lang});setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'levels':0,'practiceCards':0,'simulatedAdultObservations':0,'observedCriteria':0,'widths':[],'checks':[],'physicalVoice':False}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 errors=[]
 def setup(w,h):
  c=b.new_context(viewport={'width':w,'height':h});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:errors.append(str(e)));p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-e').wait_for();return c,p
 def click(p,s):p.evaluate("(s)=>{const a=document.querySelector(s);if(!a||a.disabled)throw Error('missing/disabled '+s);if(a.closest('details'))a.closest('details').open=true;a.click()}",s)
 def course(p,id,tr):return p.evaluate("([id,tr])=>MRESP_HOST.state()['mr-esp-ce1-062e-v1']?.courses?.[id+'-E-'+tr]||{}",[id,tr])
 def open_course(p,id,tr):assert p.evaluate("([id,tr])=>MRESP062E.openCourse(id,tr)",[id,tr])
 def fit(p,tag):
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062e button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r['height']
 def practice(p,t,tr):
  open_course(p,t['id'],tr);click(p,'#esp-e-practice')
  for i,q in enumerate(t[tr]['practice']):
   assert p.locator('#esp-e-next').is_disabled()
   if i==0:
    click(p,'[data-eplay="0"]');p.wait_for_function("!document.getElementById('esp-e-next').disabled");assert p.evaluate('window.__spoken.at(-1)')=={'text':q['models'][0],'lang':'es-ES'}
   else:click(p,'#esp-e-adult-read')
   click(p,'#esp-e-next');out['practiceCards']+=1
  assert course(p,t['id'],tr)['practiced'];assert not course(p,t['id'],tr).get('observed')
 def observe(p,t,tr,yes=True,variant=0):
  click(p,'#esp-e-challenge');assert t[tr]['observations'][variant]['prompt'] in p.locator('#esp062e h2').inner_text();click(p,'#esp-e-observe')
  for i in range(3):click(p,'#esp-e-yes' if yes or i!=1 else '#esp-e-help');out['observedCriteria']+=1
  assert p.locator('#esp-e-validate').is_disabled();click(p,'#esp-e-confirm');click(p,'#esp-e-validate');out['simulatedAdultObservations']+=1
  assert bool(course(p,t['id'],tr).get('observed'))==yes
 c,p=setup(390,844);data=p.evaluate('MRESP062E_DATA.themes');click(p,'#esp-open-e')
 assert not p.evaluate("MRESP062E.openCourse('ESP-T01','A')")
 for t in data:
  for tr in ['S','A']:
   practice(p,t,tr);observe(p,t,tr);out['levels']+=1
 p.reload();assert course(p,'ESP-T30','A')['observed']
 p.select_option('#esp-preview-profile','B');assert not course(p,'ESP-T30','A').get('observed');t=data[0];practice(p,t,'S')
 click(p,'#esp-e-challenge');click(p,'#esp-e-solo');assert course(p,t['id'],'S')['solo']==1 and not course(p,t['id'],'S').get('observed');click(p,'#esp-e-solo-return')
 assert not p.evaluate("MRESP062E.openCourse('ESP-T01','A')")
 # Fail under a real adult workflow, then repeat guided models and new situation.
 for v in range(3):
  observe(p,t,'S',False,v);assert course(p,t['id'],'S')['pending'];click(p,'#esp-e-result');click(p,'#esp-e-remedy');click(p,'#esp-e-remstart')
  for _ in range(3):assert p.locator('#esp-e-remnext').is_disabled();click(p,'#esp-e-adult-read');click(p,'#esp-e-remnext')
  assert not course(p,t['id'],'S')['pending']
 click(p,'#esp-e-challenge');assert 'Situation déjà proposée' in p.locator('#esp062e .ee-sub').inner_text();click(p,'#esp-e-observe');click(p,'#esp-e-yes')
 p.reload();p.select_option('#esp-preview-profile','B');open_course(p,t['id'],'S');click(p,'#esp-e-challenge');click(p,'#esp-e-observe')
 assert '2 / 3' in p.locator('.ee-sub').first.inner_text();click(p,'#esp-e-help');click(p,'#esp-e-back');assert '2 / 3' in p.locator('.ee-sub').first.inner_text()
 click(p,'#esp-e-yes');click(p,'#esp-e-yes');assert p.locator('#esp-e-validate').is_disabled()
 click(p,'#esp-e-confirm');p.evaluate('window.oldPersist=MRESP_HOST.persist;MRESP_HOST.persist=()=>false');click(p,'#esp-e-validate');assert 'impossible' in p.locator('#esp-e-error').inner_text();assert not course(p,t['id'],'S').get('observed');p.evaluate('MRESP_HOST.persist=window.oldPersist');click(p,'#esp-e-validate');assert course(p,t['id'],'S')['observed'];assert course(p,t['id'],'S')['history'][-1]['reused'];out['simulatedAdultObservations']+=1;out['observedCriteria']+=3
 out['checks']+=['solo attempt never unlocks advanced','three distinct failed observations and remediations, reused variant labeled','resume adult observation, edit previous criterion','explicit adult checkbox, save rollback and retry','real profile isolation and reload','es-ES voice callback gating']
 c.close()
 for w,h in [(320,667),(390,844),(428,926),(768,1024),(1024,768)]:
  c,p=setup(w,h);home=fit(p,'home');click(p,'#esp-open-e');r={'width':w,'home':home,'menu':fit(p,'menu')}
  open_course(p,'ESP-T03','S');r['overview']=fit(p,'overview');click(p,'#esp-e-practice')
  for i in range(3):
   if i==2:r['twoModels']=fit(p,'two models')
   click(p,'#esp-e-adult-read');click(p,'#esp-e-next')
  click(p,'#esp-e-challenge');r['challenge']=fit(p,'challenge');click(p,'#esp-e-observe')
  for _ in range(3):r['rubric']=max(r.get('rubric',0),fit(p,'rubric'));click(p,'#esp-e-yes')
  r['attest']=fit(p,'attest');out['widths'].append(r)
  if w==428:p.screenshot(path='/tmp/esp-e-attest.png')
  c.close()
 assert not errors,errors
 b.close()
out['pageErrors']=errors
print(json.dumps(out,ensure_ascii=False,indent=2))
