"""Browser acceptance for MR-ANG-058I with a fictional profile and simulated speech."""
import functools,json,os,threading,re
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette grammaire fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058h-v1":{"courses":{"test":{"mastered":True}},"journal":{}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__voices=[{lang:'en-GB',name:'GB'}];window.__sp=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__sp.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}})""")
 p.set_default_timeout(12000);p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 def go():
  for _ in range(5):
   if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
   else:break
  click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert all(p.locator(f'[data-ang058{x}]').count()==1 for x in ['b','c','d','e','f','h','i']);click('[data-ang058i]')
 def course(world,id):click(f'[data-world="{world}"]');click(f'[data-course="{id}"]')
 def data(id):return p.evaluate("id=>MRANG058I_DATA.lessons.find(x=>x.id===id)",id)
 def backmenu():click('#i-back');click('#i-back');click('#i-back')
 def answer(q,wrong=False):
  if q['mode'] in ['choice','move']:
   a=next(i for i,v in enumerate(q['choices']) if (v!=q['answer'] if wrong else v==q['answer']));click(f'[data-choice="{a}"]')
  elif q['mode']=='order':
   target=re.findall(r"[\wÀ-ÿ’'-]+|[.?!]",q['answer']);unused=list(range(len(q['choices'])))
   for token in target:
    i=next(i for i in unused if q['choices'][i]==token);unused.remove(i);click(f'[data-tok="{i}"]')
  elif q['mode']=='text':p.locator('#i-answer').fill('wrong' if wrong else q['answer'])
  else:raise AssertionError(q)
  click('#i-check');assert p.locator('#i-next').is_enabled();click('#i-next')
 def checkwidth():
  assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
  assert p.locator('#ang058i button:visible').evaluate_all("bs=>bs.every(b=>b.getBoundingClientRect().height>=43)")
 go();assert p.locator('[data-world]').count()==10;checkwidth()
 click('#i-a');click('[data-world="2"]');assert p.locator('[data-course="058I-10-A"]').is_disabled();click('#i-back');click('#i-s');course(2,'058I-10-S')
 l=data('058I-10-S');click('[data-audio="0"]');p.locator('#i-speech').get_by_text('Écoute terminée.').wait_for();assert p.evaluate("window.__sp.length===1 && window.__sp[0].lang==='en-GB'")
 click('#i-test')
 for i,q in enumerate(l['banks'][0]):answer(q,wrong=i<2)
 assert '80 %' in p.locator('#ang058i').inner_text();click('#i-return');assert p.locator('#i-test').is_disabled();click('#i-remedy')
 for q in l['remedy']:answer(q)
 click('#i-return');click('#i-test')
 assert l['banks'][1][0]['prompt'] in p.locator('#ang058i').inner_text()
 for i,q in enumerate(l['banks'][1]):answer(q,wrong=i==0)
 assert '90 %' in p.locator('#ang058i').inner_text();click('#i-return');click('#i-back');click('#i-back');click('#i-a');click('[data-world="2"]');assert p.locator('[data-course="058I-10-A"]').is_enabled() and p.locator('[data-course="058I-11-A"]').is_disabled();click('#i-back');click('#i-s')
 course(0,'058I-02-S');assert p.locator('.i-part').count()==3;click('#i-guided');q=data('058I-02-S')['guided'][0];click('[data-tok="0"]');assert p.locator('[data-untok]').count()==1;click('[data-untok="0"]');assert p.locator('[data-tok="0"]').is_enabled();answer(q);checkwidth();backmenu()
 course(6,'058I-31-S');l=data('058I-31-S');click('#i-test')
 for q in l['banks'][0]:answer(q)
 click('#i-return');click('#i-back');click('#i-back');click('#i-a');course(6,'058I-31-A');click('#i-guided');q=data('058I-31-A')['guided'][0];assert q['mode']=='move';i=q['choices'].index(q['answer']);click(f'[data-choice="{i}"]');assert 'i-pos-'+q['answer'].replace(' ','-') in p.locator('.i-scene').get_attribute('class');click('#i-check');click('#i-next');backmenu();click('#i-s')
 course(9,'058I-46-S');q=data('058I-46-S')['guided'][0];click('#i-guided');p.locator('#i-answer').fill(q['alternatives'][0]);click('#i-check');assert 'Bravo' in p.locator('#i-feedback').inner_text();click('#i-next');backmenu()
 course(9,'058I-50-S');click('#i-test')
 for i in range(4):
  p.locator('#i-answer').fill('I have a new idea.');click('#i-check');assert p.locator('#i-next').is_disabled()
  for c in p.locator('[data-i-criterion]').all():c.select_option('yes')
  p.locator('#i-attest').check();click('#i-next')
 assert 'attestée' in p.locator('#ang058i').inner_text();assert '%' not in p.locator('#ang058i .i-card').inner_text();checkwidth()
 assert p.evaluate("save['mr-ang-ce1-058i-v1'].courses['058I-10-S'].mastered && save['mr-ang-ce1-058i-v1'].courses['058I-50-S'].mastered && save.mrfr_val_s_0===1 && save.mathScore===42 && save['mr-ang-ce1-058h-v1'].courses.test.mastered")
 assert not errors,errors;p.close();print(f'PASS {w}px : 10 univers, audio simulé, seuil 80/90, nouvelle banque, blocs, prépositions manipulables, formes alternatives, attestation adulte, acquis conservés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,428').split(',')):test(br,w)
  br.close()
finally:sv.shutdown()
