"""Browser recipe using a fictitious profile, real app navigation, simulated TTS."""
import json,os,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
PROFILE={'cur':'p1','list':[{'id':'p1','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
SEED={'seen':[7],'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'mr-ang-ce1-058b-v1':{'courses':{'test':{'mastered':True}}},'mr-ang-ce1-058i-v1':{'courses':{'test':{'mastered':True}}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(PROFILE))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(SEED))});")
 p.add_init_script("""window.__voices=[];window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__spoken.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});""")
 p.set_default_timeout(12000);p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=30000)
 def click(s):p.locator(s).first.click()
 def fit():
  assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth]")
  assert p.locator('#ang058j').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
 def adult():
  click('#ang058j .j-adult-read summary');click('#j-adultread')
 def cbutton(name):p.locator('#ang058j button').filter(has_text=name).first.click()
 def current_task(cid,phase,bank,index):
  return p.evaluate("""([id,phase,b,i])=>{let c=MRANG058J_DATA.courses.find(x=>x.id===id);let v=MRANG058J_DATA.supportFor(c,phase,b)[i];return MRANG058J_TASKS.taskFor(c,v)}""",[cid,phase,bank,index])
 def answer(q,wrong=False):
  adult();p.locator('#ang058j [data-j-answer]').filter(has_text=q['options'][1 if wrong else 0]).first.click();click('#j-continue')
 def menu():
  click('#j-back');click('#j-back');click('#j-back') # activity/summary -> lesson -> world -> menu
 for _ in range(5):
  c=p.get_by_role('button',name='Continuer',exact=True)
  if c.count():c.first.click()
  else:break
 click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click()
 assert p.locator('[data-ang-new-menu] > button').count()>=8
 for x in 'bcdefhij':assert p.locator('[data-ang058'+x+']').count()==1
 click('[data-ang058j]');assert p.locator('[data-j-world]').count()==8;fit()
 if w==390:p.screenshot(path='/tmp/MR-058J-univers.png',full_page=False)
 click('[data-track="A"]');click('[data-j-world="0"]');assert p.locator('[data-j-course]:disabled').count()==6;click('#j-back');click('[data-track="S"]');click('[data-j-world="0"]');click('[data-j-course="058J-01-S"]')
 click('#j-test');assert p.locator('[data-j-answer]:disabled').count()==3
 click('#j-listen');assert 'indisponible' in p.locator('#j-status').inner_text()
 for i in range(3):answer(current_task('058J-01-S','test',0,i),wrong=i==0)
 assert 'À consolider' in p.locator('h1').last.inner_text();click('#j-return');assert p.locator('#j-test').is_disabled();click('#j-remedy');answer(current_task('058J-01-S','remedy',0,0));click('#j-return');click('#j-test')
 for i in range(3):answer(current_task('058J-01-S','test',1,i))
 assert 'Mission validée' in p.locator('#ang058j h1').inner_text();click('#j-return');click('#j-back');click('#j-back');click('[data-track="A"]');click('[data-j-world="0"]');assert p.locator('[data-j-course="058J-01-A"]').is_enabled();assert p.locator('[data-j-course="058J-02-A"]').is_disabled();click('#j-back');click('[data-track="S"]')
 # Rhythm: accessible, no timer or score of vocal timing.
 click('[data-j-world="0"]');click('[data-j-course="058J-06-S"]');click('#j-practice');adult();q=current_task('058J-06-S','practice',0,0)
 for v in q['pattern']:click(f'[data-j-sequence="{v}"]')
 assert p.locator('#j-check').is_enabled();click('#j-check');assert 'Bien joué' in p.locator('.j-feedback').inner_text();menu()
 # Music: spoken voice normal/slow, instrument and segment buttons available.
 click('[data-j-world="1"]');click('[data-j-course="058J-09-S"]');click('#j-practice');assert p.locator('[data-j-seg]').count()==4 and p.locator('[data-j-music-seg]').count()==4
 p.evaluate("window.__voices=[{lang:'en-GB',name:'Test voice'}]");click('#j-slow');click('#j-listen');p.wait_for_function("document.querySelector('#j-status').textContent.includes('terminée')");assert p.evaluate("window.__spoken.at(-1).lang==='en-GB'&&window.__spoken.at(-1).rate===.75")
 if w==390:p.screenshot(path='/tmp/MR-058J-musique.png',full_page=False)
 click('#j-music');p.locator('#j-status').get_by_text('instrumental',exact=False).wait_for();click('#j-stop');assert 'arrêté' in p.locator('#j-status').inner_text();menu()
 # An adventure actually branches, keeps the chosen route across navigation, and resumes.
 click('[data-j-world="3"]');click('[data-j-course="058J-29-S"]');click('#j-practice');q=current_task('058J-29-S','practice',0,0);adult();p.locator('[data-j-answer]').filter(has_text=q['choices'][0]).first.click();click('[data-j-route="1"]');assert q['routes'][1]['name'] in p.locator('.j-path').inner_text()
 if w==390:p.screenshot(path='/tmp/MR-058J-aventure.png',full_page=False)
 click('#j-back');click('#j-resume');assert q['routes'][1]['name'] in p.locator('.j-path').inner_text();adult();p.locator('[data-j-answer]').filter(has_text=q['routes'][1]['choices'][0]).first.click();assert q['routes'][1]['ending'] in p.locator('.j-feedback').inner_text();menu()
 # Town: 15 real places in the library, paginated and clickable, no fake score.
 click('[data-j-world="4"]');click('#j-library');assert p.locator('[data-j-support]').count()==6;fit()
 if w==390:p.screenshot(path='/tmp/MR-058J-ville.png',full_page=False)
 click('#j-next-page');assert p.locator('[data-j-support]').count()==6;click('#j-next-page');assert p.locator('[data-j-support]').count()==3;click('[data-j-support="T15"]');adult();p.locator('[data-j-answer]').filter(has_text='Football').first.click();click('#j-continue');click('#j-return');click('#j-back')
 # Story sequence and clues
 click('[data-j-world="2"]');click('#j-next-page');click('[data-j-course="058J-22-S"]');click('#j-practice');adult();q=current_task('058J-22-S','practice',0,0)
 for v in q['events']:p.locator('[data-j-sequence]').filter(has_text=v).first.click()
 click('#j-check');assert 'Bien joué' in p.locator('.j-feedback').inner_text();menu()
 click('[data-j-world="6"]');click('[data-j-course="058J-32-S"]');click('#j-practice');q=current_task('058J-32-S','practice',0,0);answer(q);menu()
 # Creative activities allow actual text, no microphone, explicit adult evaluation.
 click('[data-j-world="7"]');click('[data-j-course="058J-39-S"]');click('#j-test');adult();p.locator('#j-create').fill('A fox found a red bag. It gave the bag back.');assert p.locator('#j-adult-yes').is_disabled();p.locator('#j-adult-confirm').check();assert p.locator('#j-adult-yes').is_enabled();click('#j-adult-yes');click('#j-continue');fit()
 # Existing progress values unchanged.
 assert p.evaluate("""()=>{let s=save;return s.mrfr_val_s_0===1&&s.mathScore===42&&s['ang-1']===1&&s['mr-ang-ce1-058b-v1'].courses.test.mastered&&s['mr-ang-ce1-058i-v1'].courses.test.mastered&&s['mr-ang-ce1-058j-v1'].courses['058J-01-S'].mastered}""")
 assert not errors,errors
 print(f'{w}px: entrée, huit univers, audio, échec/remédiation, banque renouvelée, avancé, branches/reprise, ville, séquence, création, non-régression',flush=True)
if __name__=='__main__':
 with sync_playwright() as pw:
  for w in [int(v) for v in os.environ.get('MR_WIDTHS','320,390,428').split(',')]:
   br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME') or ('/tmp/chromium' if Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
   try:test(br,w)
   finally:br.close()
