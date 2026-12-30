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
 def task(cid,phase,bank,i):return p.evaluate("""([id,phase,b,i])=>MRANG058K_DATA.getTasks(MRANG058K_DATA.courses.find(x=>x.id===id),phase,b)[i]""",[cid,phase,bank,i])
 def answer(q,wrong=False):
  if q.get('audio'):
   click('#ang058k .k-audio details summary');click('#k-adult-read')
  if q['type']=='text':p.locator('#k-answer-text').fill(q['accepted'][-1]);click('#k-text-check')
  else:
   v=next(x for x in q['options'] if x!=q['answer']) if wrong else q['answer']
   p.locator('[data-k-answer]').evaluate_all("(els,v)=>{let b=els.find(x=>x.dataset.kAnswer===v);if(!b||b.disabled)throw Error('button unavailable');b.click()}",v)
  click('#k-continue')
 def enter():
  click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert p.locator('[data-ang-new-menu] > button').count()>= 9;click('[data-ang058k]')
 for _ in range(5):
  c=p.get_by_role('button',name='Continuer',exact=True)
  if c.count():c.first.click()
  else:break
 enter();fit();assert p.evaluate("Object.keys(MRWORLD_DATA.facts).length===13")
 if w==390:p.screenshot(path='/tmp/MR-058K-menu.png',full_page=False)
 click('#k-passport');fit('#mr-world-passport');assert p.locator('.k-country-pass').count()==6;assert p.evaluate("Object.keys(save['mr-world-passport-v1'].countries).length===0 && save.fg_2===7");click('#world-back')
 click('[data-k-track="A"]');click('#k-countries');assert p.locator('[data-k-country]:disabled').count()==6;click('#k-back');click('[data-k-track="S"]');click('#k-countries')
 if w==390:p.screenshot(path='/tmp/MR-058K-destinations.png',full_page=False)
 click('[data-k-country="GB"]');assert p.locator('#k-test').is_disabled() and p.locator('#k-practice').is_disabled();click('#k-discover');fit()
 if w==390:p.screenshot(path='/tmp/MR-058K-fiche.png',full_page=False)
 click('#k-map-toggle');assert p.locator('#k-map-toggle').inner_text()=='Carte du monde';click('#k-map-toggle')
 p.evaluate("window.__voices=[{lang:'en-GB',name:'Test voice'},{lang:'en-US',name:'US voice'}]");click('#k-slow');p.wait_for_function("document.querySelector('#k-status').textContent.includes('terminée')");assert p.evaluate("window.__spoken.at(-1).lang==='en-GB'&&window.__spoken.at(-1).rate===.75")
 if w!=390:
  click('#k-back');click('#k-back');click('#k-back');click('#k-nations');fit();assert p.locator('[data-k-nation]').count()==4;assert not errors,errors;print(f'{w}px : menu, passeport, carte, fiche, audio, nations ; aucun débordement',flush=True);return
 for i in range(6):click('#k-disc-next')
 assert p.locator('#k-practice').is_enabled() and p.locator('#k-test').is_disabled()
 cid='058K-06-S';click('#k-practice')
 for i in range(4):answer(task(cid,'practice',0,i))
 click('#k-return');assert p.locator('#k-test').is_enabled();click('#k-test')
 for i in range(10):answer(task(cid,'test',0,i),wrong=i<2)
 assert 'À consolider' in p.locator('#ang058k h1').inner_text();assert not p.evaluate("MRWORLD_PASSPORT.get('GB').english?.S===true")
 click('#k-return');assert p.locator('#k-test').is_disabled();click('#k-remedy')
 for i in range(3):answer(task(cid,'remedy',0,i))
 click('#k-return');click('#k-test')
 for i in range(10):answer(task(cid,'test',1,i),wrong=i==0)
 assert 'Mission validée' in p.locator('#ang058k h1').inner_text() and '90 %' in p.locator('#ang058k').inner_text()
 assert p.evaluate("MRWORLD_PASSPORT.get('GB').english.S===true && !MRWORLD_PASSPORT.get('GB').flag && !MRWORLD_PASSPORT.get('GB').english.A")
 click('#k-show-pass');fit('#mr-world-passport');p.locator('#world-search').fill('Royaume');assert p.locator('.k-country-pass').count()==1;assert '✓ Anglais scolaire' in p.locator('.k-country-pass').inner_text()
 p.screenshot(path='/tmp/MR-058K-passeport.png',full_page=False);click('#world-back');click('#k-back');click('#k-back')
 # School variant test unlocks advanced; both accepted forms are checked.
 click('#k-variants');click('#k-test')
 for i in range(3):answer(task('058K-36-S','test',0,i))
 click('#k-return');click('#k-back');click('#k-back');click('#k-back');click('[data-k-track="A"]');click('#k-variants');click('#k-test')
 for i in range(3):answer(task('058K-36-A','test',0,i))
 assert 'Mission validée' in p.locator('#ang058k h1').inner_text()
 # Actual flag-game validation: the old record is preserved, English not awarded automatically.
 p.evaluate("CG.k=null;culture()");p.locator('[data-cg]').filter(has_text='Les pays').first.click();click('#k-fg');click('[data-fm="2"]')
 code=p.evaluate("fg.c");name=p.evaluate("fg.o.n");p.locator('[data-o]').evaluate_all("(els,v)=>els.find(x=>x.dataset.o===v).click()",name)
 for v in p.evaluate("fg.letters"):click('[data-k="'+v+'"]')
 assert p.evaluate("(c)=>MRWORLD_PASSPORT.get(c).flag===true",code)
 assert p.evaluate("save.fg_2===7 && save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058j-v1'].courses.test.mastered")
 assert not errors,errors
 print(f'{w}px : découverte 6 pages, missions, échec/remédiation, banque renouvelée 90 %, passeport partagé, variantes acceptées, ancien jeu et acquis préservés',flush=True)
if __name__=='__main__':
 with sync_playwright() as pw:
  for w in [int(v) for v in os.environ.get('MR_WIDTHS','320,390,428').split(',')]:
   br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME') or ('/tmp/chromium' if Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
   try:test(br,w)
   finally:br.close()
