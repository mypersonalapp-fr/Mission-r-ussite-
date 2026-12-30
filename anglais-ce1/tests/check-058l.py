"""Browser recipe: real app screens and shared passport, entirely fictional local profile."""
import json,os,functools,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
PROFILE={'cur':'p1','list':[{'id':'p1','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
SEED={'seen':[7],'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'fg_2':7,'mr-ang-ce1-058j-v1':{'courses':{'test':{'mastered':True}}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(PROFILE))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(SEED))});")
 p.add_init_script("""window.__voices=[];window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__spoken.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});""")
 p.set_default_timeout(12000);p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=30000)
 def click(s):p.locator(s).first.click()
 def fit(selector='#ang058k'):
  assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth]")
  assert p.locator(selector).evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
 def enter():
  click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert p.locator('[data-ang-new-menu] > button').count()==11;click('[data-ang058l]')
 for _ in range(5):
  c=p.get_by_role('button',name='Continuer',exact=True)
  if c.count():c.first.click()
  else:break
 enter();fit('#ang058l');assert 'My English Journey' in p.locator('#ang058l h1').inner_text();assert not errors,errors
 if w==390:p.screenshot(path='/tmp/MR-058L-accueil.png',full_page=False)
 click('#l-periods');fit('#ang058l')
 if w==390:p.screenshot(path='/tmp/MR-058L-periodes.png',full_page=False)
 click('#l-p3');fit('#ang058l')
 if w==390:p.screenshot(path='/tmp/MR-058L-domaines.png',full_page=False)
 click('#l-domB');fit('#ang058l');click('[data-course]');assert p.locator('#ang058b').count()==1;click('#ang-back');assert p.locator('#ang058l').count()==1;click('#l-back');click('#l-advanced');click('#l-domB');assert p.locator('[data-course]:disabled').count()>0
 click('#l-back');click('#l-back');click('#l-back');click('#l-school');click('#l-week');click('#l-min20');assert '120 min' in p.locator('#ang058l').inner_text();click('#l-back')
 click('#l-day');click('#l-start');click('#l-step');assert '2/5' in p.locator('#ang058l').inner_text();click('#l-back');click('#l-day');assert '2/5' in p.locator('#ang058l').inner_text()
 click('#l-back');click('#l-diag');click('#l-diagnose');assert p.locator('[data-answer]').first.is_disabled();click('#l-listen');assert p.locator('[data-answer]').first.is_disabled();click('#l-skip');assert '2/45' in p.locator('#ang058l').inner_text();click('#l-back');click('#l-diagnose');assert '2/45' in p.locator('#ang058l').inner_text();click('#l-back');click('#l-back')
 click('#l-parent');fit('#ang058l');assert 'Lecture complémentaire' in p.locator('#ang058l').inner_text()
 if w==390:p.screenshot(path='/tmp/MR-058L-parent.png',full_page=False)
 click('#l-back')
 if w!=390:
  assert not errors,errors;print(w,'px navigation and layouts OK',flush=True);return
 click('#l-checks');click('#l-check1');p.on('dialog',lambda d:d.accept());click('#l-test')
 def ans(wrong=False):
  q=p.evaluate("""()=>{let a=save['mr-ang-ce1-058l-v1'].assessment;return (a.track==='A'?(a.kind==='remedy'?MRANG058M_ADV.remedy(a.period,a.bank):MRANG058M_ADV.bank(a.period,a.bank)):(a.kind==='remedy'?MRANG058L_ASSESS.remedy(a.period,a.bank):MRANG058L_ASSESS.periodBank(a.period,a.bank)))[a.index]}""")
  if q.get('audio'):click('#ang058l details summary');click('#l-adultread')
  if q['type']=='order':
   for i in (list(reversed(range(len(q['words'])))) if wrong else range(len(q['words']))):click('[data-word="'+str(i)+'"]')
   click('#l-ordercheck')
  else:
   n=q['options'].index(q['answer']);click('[data-answer="'+str((n+1)%len(q['options']) if wrong else n)+'"]')
 for i in range(10):ans(i<2)
 assert 'Encore un entraînement' in p.locator('#ang058l h1').inner_text();click('#l-return');click('#l-test')
 for i in range(3):ans()
 click('#l-return');click('#l-test')
 assert p.evaluate("save['mr-ang-ce1-058l-v1'].assessment.bank===1")
 for i in range(10):ans()
 assert 'Bravo' in p.locator('#ang058l h1').inner_text()
 assert p.evaluate("save['mr-ang-ce1-058l-v1'].checks[1].passed && save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058j-v1'].courses.test.mastered")
 click('#l-return');click('#l-back');click('#l-advanced');click('#l-check1');click('#l-test');assert p.evaluate("save['mr-ang-ce1-058l-v1'].assessment.track==='A'")
 for i in range(10):ans(i<2)
 assert p.evaluate("save['mr-ang-ce1-058l-v1'].checks[1].passed && save['mr-ang-ce1-058l-v1'].advancedChecks[1].pending")
 click('#l-return');click('#l-test')
 for i in range(3):ans()
 click('#l-return');click('#l-test')
 for i in range(10):ans()
 assert p.evaluate("save['mr-ang-ce1-058l-v1'].checks[1].passed && save['mr-ang-ce1-058l-v1'].advancedChecks[1].passed")
 p.screenshot(path='/tmp/MR-058M-bilan-avance.png',full_page=False)
 assert not errors,errors;print(w,'px complete browser route, diagnosis resume, cumulative failure/remediation/second bank, protected profile',flush=True)
if __name__=='__main__':
 with sync_playwright() as pw:
  for w in [int(v) for v in os.environ.get('MR_WIDTHS','320,390,428').split(',')]:
   br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME') or ('/tmp/chromium' if Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
   try:test(br,w)
   finally:br.close()
