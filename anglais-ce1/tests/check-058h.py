"""Browser acceptance for MR-ANG-058H; fictional profile, simulated speech."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette écriture fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058f-v1":{"courses":{"test":{"mastered":True}}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__voices=[];window.__sp=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__sp.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}})""")
 p.set_default_timeout(12000);p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 def go():
  for _ in range(5):
   if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
   else:break
  click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert all(p.locator(f'[data-ang058{x}]').count()==1 for x in ['b','c','d','e','f','h']);click('[data-ang058h]')
 def checkwidth():
  assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth]")
  assert p.locator('#ang058h button:visible').evaluate_all("bs=>bs.every(b=>b.getBoundingClientRect().height>=43)")
 def text(v):p.locator('#h-text').fill(v)
 def answer(v):
  text(v);click('#h-check');click('#h-next')
 def getlesson(id):return p.evaluate("id=>MRANG058H_DATA.lessons.find(x=>x.id===id)",id)
 def checks():
  for c in p.locator('[data-review]').all():c.check()
 def select_course(world,id):click(f'[data-world="{world}"]');click(f'[data-course="{id}"]')
 go();assert p.locator('[data-world]').count()==8;checkwidth()
 click('#h-advanced');click('[data-world="0"]');assert p.locator('[data-course]:disabled').count()==p.locator('[data-course]').count()
 click('#h-back');click('#h-school');select_course(0,'058H-01-S');l=getlesson('058H-01-S');click('#h-test')
 for i,q in enumerate(l['banks'][0]):answer('wrong' if i<2 else q['answer'])
 assert '80 %' in p.locator('#ang058h').inner_text();click('#h-return');assert p.locator('#h-test').is_disabled()
 click('#h-remedy')
 for q in l['remedy']:answer(q['answer'])
 click('#h-return');click('#h-test')
 assert l['banks'][1][0]['prompt'] in p.locator('#ang058h').inner_text()
 for i,q in enumerate(l['banks'][1]):answer('wrong' if i==0 else q['answer'])
 assert '90 %' in p.locator('#ang058h').inner_text()
 click('#h-return');click('#h-back');click('#h-back');click('#h-advanced');click('[data-world="0"]');assert p.locator('[data-course="058H-01-A"]').is_enabled() and p.locator('[data-course="058H-02-A"]').is_disabled()
 click('#h-back');click('#h-school');select_course(1,'058H-10-S');click('#h-guided');text('apple');assert p.locator('#h-check').is_disabled();click('#h-listen');assert 'Aucune voix anglaise' in p.locator('#h-audio-status').inner_text();assert p.locator('#h-check').is_disabled()
 p.evaluate("window.__voices=[{lang:'en-GB',name:'GB'}]");click('#h-slow');p.locator('#h-audio-status').get_by_text('Écoute terminée.').wait_for();assert p.evaluate("window.__sp.some(x=>x.rate===.75&&x.lang==='en-GB')");assert p.locator('#h-check').is_enabled()
 click('#h-back');click('#h-back');click('#h-back');select_course(3,'058H-23-S');click('#h-guided');text('i likes apels');click('#h-check');assert 'Majuscule' in p.locator('#h-feedback').inner_text() and 'Grammaire' in p.locator('#h-feedback').inner_text() and 'Orthographe' in p.locator('#h-feedback').inner_text();assert p.locator('#h-next').is_disabled();click('#h-edit')
 text('My name is River. I love pears.');click('#h-check');checks();click('#h-next');text('My name is Star.')
 p.reload(wait_until='domcontentloaded');go();select_course(3,'058H-23-S');click('#h-resume');assert p.locator('#h-text').input_value()=='My name is Star.'
 click('#h-back');click('#h-test');assert p.locator('#h-model').count()==0 and 'Un exemple' not in p.locator('#ang058h').inner_text()
 for i in range(4):
  text('I am a curious explorer.');click('#h-check');checks();assert p.locator('#h-next').is_disabled()
  for c in p.locator('[data-criterion]').all():c.select_option('yes')
  p.locator('#h-attest').check();click('#h-next')
 assert 'attestée' in p.locator('#ang058h').inner_text();assert '%' not in p.locator('#ang058h .h-card').inner_text()
 click('#h-to-journal');assert 'Version 1' in p.locator('#ang058h').text_content() and 'Version 2' in p.locator('#ang058h').text_content();checkwidth()
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058f-v1'].courses.test.mastered")
 assert p.evaluate("save['mr-ang-ce1-058h-v1'].courses['058H-01-S'].mastered && save['mr-ang-ce1-058h-v1'].courses['058H-23-S'].mastered")
 assert not errors,errors;p.close();print(f'PASS {w}px : menu, seuil 80/90, nouvelle banque, avancé verrouillé, dictée indisponible/ralentie, erreurs connues, brouillon repris, texte libre attestation, versions, acquis protégés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,428').split(',')):test(br,w)
  br.close()
finally:sv.shutdown()
