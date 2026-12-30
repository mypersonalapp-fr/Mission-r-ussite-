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
  click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();click('[data-ang058g]')
 for _ in range(5):
  c=p.get_by_role('button',name='Continuer',exact=True)
  if c.count():c.first.click()
  else:break
 enter();fit('#ang058g');click('#g-advanced');click('[data-world="0"]');assert p.locator('[data-course]:disabled').count()==2
 click('#g-back');click('#g-school');click('[data-world="0"]');click('[data-course="058G-01-S"]');fit('#ang058g')
 if w==390:p.screenshot(path='/tmp/MR-058M-lecture.png',full_page=False)
 click('#g-guided');click('#g-audio');assert 'Audio indisponible' in p.locator('#g-status').inner_text();click('#g-back');assert p.locator('#g-resume').count()==1;click('#g-resume');assert '1/3' in p.locator('#ang058g').inner_text();click('#g-back')
 if w!=390:
  assert not errors,errors;print(w,'px layout, course gate, resume OK',flush=True);return
 def answer(phase,bank,i,wrong=False,track='S'):
  q=p.evaluate("""([ph,b,i,t])=>{let c=MRANG058G_DATA.lessons.find(x=>x.id==='058G-01-'+t);return (ph==='test'?c.banks[b]:c[ph])[i]}""",[phase,bank,i,track])
  pos=q['options'].index(q['answer']);click('[data-answer="'+str((pos+1)%3 if wrong else pos)+'"]');click('#g-check');assert p.locator('.g-result').count()==1;click('#g-next')
 click('#g-test')
 for i in range(10):answer('test',0,i,i<2)
 assert 'À consolider' in p.locator('#ang058g h1').inner_text();click('#g-return');assert p.locator('#g-test').is_disabled();click('#g-remedy')
 for i in range(5):answer('remedy',0,i)
 click('#g-return');click('#g-test')
 for i in range(10):answer('test',1,i)
 assert p.evaluate("save['mr-ang-ce1-058g-v1'].courses['058G-01-S'].mastered");click('#g-return');click('#g-back');click('#g-back');click('#g-advanced');click('[data-world="0"]');assert p.locator('[data-course="058G-01-A"]').is_enabled();click('[data-course="058G-01-A"]');fit('#ang058g')
 p.screenshot(path='/tmp/MR-058M-lecture-avance.png',full_page=False)
 click('#g-test')
 for i in range(10):answer('test',0,i,i<2,'A')
 assert p.evaluate("save['mr-ang-ce1-058g-v1'].courses['058G-01-S'].mastered && !save['mr-ang-ce1-058g-v1'].courses['058G-01-A'].mastered && save.mrfr_val_s_0===1 && save.mathScore===42")
 assert not errors,errors;print(w,'px actual reading: 80%, remediation, new bank, school mastery, advanced failure keeps school mastery',flush=True)
if __name__=='__main__':
 with sync_playwright() as pw:
  for w in [int(v) for v in os.environ.get('MR_WIDTHS','320,390,428').split(',')]:
   br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME') or ('/tmp/chromium' if Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
   try:test(br,w)
   finally:br.close()
