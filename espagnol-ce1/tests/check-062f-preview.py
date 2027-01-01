#!/usr/bin/env python3
"""Real Chromium tests with fictitious profiles, simulated Spanish speech and adult actions."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8766/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push({text:u.text,lang:u.lang});setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'levels':0,'guidedPaths':0,'inversePaths':0,'spokenTurns':0,'simulatedAdultObservations':0,'widths':[],'checks':[],'physicalVoice':False}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 errors=[]
 def setup(w,h):
  c=b.new_context(viewport={'width':w,'height':h});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-f').wait_for();return c,p
 def click(p,s):p.evaluate("(s)=>{const a=document.querySelector(s);if(!a||a.disabled)throw Error('missing/disabled '+s);if(a.closest('details'))a.closest('details').open=true;a.click()}",s)
 def course(p,id,tr):return p.evaluate("([id,tr])=>MRESP_HOST.state()['mr-esp-ce1-062f-v1']?.courses?.[id+'-'+tr]||{}",[id,tr])
 def open_course(p,id,tr):assert p.evaluate("([id,tr])=>MRESP062F.openCourse(id,tr)",[id,tr])
 def fit(p,tag):
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062f button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],(tag,r);return r['height']
 def turn(p,line,child=False,audio=False):
  assert p.locator('#esp062f h2[lang=es]').inner_text()==line['es']
  assert ('À toi de parler' if child else 'Rico te parle')==p.locator('#esp062f h1').inner_text()
  assert p.locator('#esp-f-next').is_disabled()
  if audio:
   click(p,'#esp-f-play');p.wait_for_function("!document.getElementById('esp-f-next').disabled");assert p.evaluate('window.__spoken.at(-1)')=={'text':line['es'],'lang':'es-ES'}
  else:click(p,'#esp-f-adult-read')
  click(p,'#esp-f-next');out['spokenTurns']+=1
 def path(p,q,idx,branch):
  click(p,f'[data-fdialog="{idx}"]');turn(p,q['opening'],audio=True);click(p,f'[data-fbranch="{branch}"]')
  turn(p,q['branches'][branch]['say'],True);turn(p,q['branches'][branch]['reply']);turn(p,q['close'],True);click(p,'#esp-f-finish');out['guidedPaths']+=1
 def inverse(p,q,idx,branch):
  click(p,'#esp-f-invert');click(p,f'[data-finvert="{idx}"]');turn(p,q['opening'],True);turn(p,q['branches'][branch]['say']);turn(p,q['branches'][branch]['reply'],True);turn(p,q['close']);click(p,'#esp-f-finish');out['inversePaths']+=1
 def observe(p,t,tr,yes=True,variant=0,solo=False):
  q=t[tr]['observations'][variant];click(p,'#esp-f-challenge');assert q['scene'] in p.locator('#esp062f h2').inner_text();click(p,'#esp-f-solo' if solo else '#esp-f-observe')
  for l in q['prompts']:
   assert p.locator('#esp-f-next').is_disabled();click(p,'#esp-f-play');p.wait_for_function("!document.getElementById('esp-f-next').disabled");assert p.evaluate('window.__spoken.at(-1)')=={'text':l['es'],'lang':'es-ES'};click(p,'#esp-f-next')
  if not solo:
   for i in range(3):click(p,'#esp-f-yes' if yes or i!=1 else '#esp-f-help')
   assert p.locator('#esp-f-validate').is_disabled();click(p,'#esp-f-confirm');click(p,'#esp-f-validate');out['simulatedAdultObservations']+=1
   assert bool(course(p,t['id'],tr).get('observed'))==yes
  click(p,'#esp-f-result')
 c,p=setup(390,844);data=p.evaluate('MRESP062F_DATA.skills');click(p,'#esp-open-f')
 assert not p.evaluate("MRESP062F.openCourse('ESP-F-01','A')")
 for t in data:
  for tr in ['S','A']:
   open_course(p,t['id'],tr);assert p.locator('#esp-f-challenge').is_disabled()
   for idx,q in enumerate(t[tr]['guided']):
    path(p,q,idx,0);path(p,q,idx,1)
   assert len(course(p,t['id'],tr)['done'])==3 and not course(p,t['id'],tr).get('observed')
   inverse(p,t[tr]['guided'][0],0,0);observe(p,t,tr);out['levels']+=1
 p.reload();assert course(p,'ESP-F-15','A')['observed']
 p.select_option('#esp-preview-profile','B');assert not course(p,'ESP-F-15','A').get('observed');t=data[0];open_course(p,t['id'],'S')
 # Save/reload at the branch decision, then a later turn.
 q=t['S']['guided'][0];click(p,'[data-fdialog="0"]');turn(p,q['opening']);click(p,'[data-fhear="0"]');p.wait_for_function("window.__spoken.at(-1)?.text==='Buenos días.'");click(p,'[data-fbranch="0"]');click(p,'#esp-f-rechoose');click(p,'[data-fbranch="1"]');turn(p,q['branches'][1]['say'],True)
 assert course(p,t['id'],'S')['practiceDraft']['step']==3
 p.reload();p.select_option('#esp-preview-profile','B');open_course(p,t['id'],'S');click(p,'[data-fdialog="0"]');turn(p,q['branches'][1]['reply']);turn(p,q['close'],True);click(p,'#esp-f-finish')
 for i in [1,2]:path(p,t['S']['guided'][i],i,0)
 observe(p,t,'S',solo=True);assert course(p,t['id'],'S')['solo']==1 and not course(p,t['id'],'S').get('observed');assert not p.evaluate("MRESP062F.openCourse('ESP-F-01','A')")
 for v in range(3):
  observe(p,t,'S',False,v);assert course(p,t['id'],'S')['pending']
  click(p,'#esp-f-remedy');click(p,'[data-frem="0"]');turn(p,q['opening']);click(p,'[data-fbranch="0"]');turn(p,q['branches'][0]['say'],True);turn(p,q['branches'][0]['reply']);turn(p,q['close'],True);click(p,'#esp-f-finish');assert not course(p,t['id'],'S')['pending']
 click(p,'#esp-f-challenge');assert 'Situation déjà proposée' in p.locator('#esp062f .ef-sub').inner_text();click(p,'#esp-f-observe')
 click(p,'#esp-f-adult-read');click(p,'#esp-f-next');p.reload();p.select_option('#esp-preview-profile','B');open_course(p,t['id'],'S');click(p,'#esp-f-challenge');assert 'Tour 2' in p.locator('.ef-sub').first.inner_text()
 click(p,'#esp-f-adult-read');click(p,'#esp-f-next')
 click(p,'#esp-f-yes');click(p,'#esp-f-help');click(p,'#esp-f-back');assert '2 / 3' in p.locator('.ef-sub').first.inner_text();click(p,'#esp-f-yes');click(p,'#esp-f-yes')
 assert p.locator('#esp-f-validate').is_disabled();click(p,'#esp-f-confirm');p.evaluate('window.oldPersist=MRESP_HOST.persist;MRESP_HOST.persist=()=>false');click(p,'#esp-f-validate');assert 'impossible' in p.locator('#esp-f-error').inner_text();assert not course(p,t['id'],'S').get('observed');p.evaluate('MRESP_HOST.persist=window.oldPersist');click(p,'#esp-f-validate');assert course(p,t['id'],'S')['observed'] and course(p,t['id'],'S')['history'][-1]['reused'];out['simulatedAdultObservations']+=1
 out['checks']+=['two branches for every guided conversation and distinct NPC responses','listen to a choice and change it before speaking','role reversal changes all four speakers','solo attempt never unlocks advanced','three failed distinct adult observations and replay before reuse','save/reload at branch and free turn, edit adult criterion','explicit adult checkbox, save rollback and retry','fictitious profiles isolated and es-ES audio gated']
 c.close()
 for w,h in [(320,667),(390,844),(428,926),(768,1024),(1024,768)]:
  c,p=setup(w,h);r={'width':w,'home':fit(p,'home')};click(p,'#esp-open-f');r['menu']=fit(p,'menu')
  t=data[0];open_course(p,t['id'],'S');r['overview']=fit(p,'overview');click(p,'[data-fdialog="0"]');r['turn']=fit(p,'turn');
  if w==320:
   p.evaluate('window.oldVoices=speechSynthesis.getVoices;speechSynthesis.getVoices=()=>[]');click(p,'#esp-f-play');assert 'indisponible' in p.locator('#esp-f-status').inner_text();assert p.locator('#esp-f-next').is_disabled();p.evaluate('speechSynthesis.getVoices=window.oldVoices');out['checks'].append('missing Spanish voice leaves adult fallback available')
  turn(p,t['S']['guided'][0]['opening']);r['choice']=fit(p,'choice')
  if w==428:p.screenshot(path='/tmp/esp-f-choice.png')
  click(p,'[data-fbranch="0"]');q=t['S']['guided'][0];turn(p,q['branches'][0]['say'],True);turn(p,q['branches'][0]['reply']);turn(p,q['close'],True);click(p,'#esp-f-finish')
  for i in [1,2]:path(p,t['S']['guided'][i],i,0)
  click(p,'#esp-f-challenge');r['free']=fit(p,'free');click(p,'#esp-f-observe')
  for _ in range(2):click(p,'#esp-f-adult-read');click(p,'#esp-f-next')
  for _ in range(3):r['rubric']=max(r.get('rubric',0),fit(p,'rubric'));click(p,'#esp-f-yes')
  r['attest']=fit(p,'attest');out['widths'].append(r);c.close()
 assert not errors,errors
 b.close()
out['pageErrors']=errors
print(json.dumps(out,ensure_ascii=False,indent=2))
