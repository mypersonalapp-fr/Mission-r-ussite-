"""MR-ANG-058D navigateur : profil fictif et voix simulées (pas de mesure acoustique)."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette écoute fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058b-v1":{"courses":{"test":{"mastered":True}}},"mr-ang-ce1-058c-v1":{"lessons":{"test":{"mastered":True}},"words":{}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True)
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__voices=[];window.__sp=[];window.__delay=0;window.__cancel=0;window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){window.__cancel++},speak(u){window.__sp.push({text:u.text,lang:u.lang,voice:u.voice?.name,rate:u.rate});setTimeout(()=>u.onend?.(),window.__delay)}}});""")
 p.set_default_timeout(15000);p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 def wait_status(t):p.locator('#d-status').get_by_text(t,exact=False).wait_for()
 def play():click('#d-play');wait_status('Écoute terminée.')
 def level(i,world):
  click(f'[data-world="{world}"]');click(f'[data-course="058D-{i:02}-S"]')
 def to_menu():
  click('#d-back');click('#d-back');click('#d-back')
 for _ in range(5):
  if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
  else:break
 click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert p.locator('[data-ang058b]').count()==1 and p.locator('[data-ang058c]').count()==1 and p.locator('[data-cga]').count()==0
 click('[data-ang058d]');assert p.locator('[data-world]').count()==6
 click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course]').count()==7 and p.locator('[data-course]:disabled').count()==7
 click('#d-back');click('[data-track="S"]');level(1,0);click('#d-test')
 assert p.locator('#ang058d details').count()==0 and p.locator('[data-answer]:disabled').count()==3
 click('#d-play');wait_status('Aucune voix anglaise');assert p.locator('[data-answer]:disabled').count()==3 and not p.evaluate("!!save[MRANG058D.key].courses['058D-01-S']?.history?.length")
 p.evaluate("window.__voices=[{lang:'en-GB',name:'test GB 1'},{lang:'en-GB',name:'test GB 2'}];window.__delay=900")
 click('#d-play');click('#d-stop');p.wait_for_timeout(1200);assert p.locator('[data-answer]:disabled').count()==3 and not p.evaluate("!!save[MRANG058D.key].courses['058D-01-S']?.history?.length")
 p.evaluate('window.__delay=0');click('[data-rate="0.75"]')
 for bank,k in [(0,8),(1,9)]:
  items=p.evaluate(f'MRANG058D_DATA.lessons.find(x=>x.id==="058D-01-S").banks[{bank}]')
  for i,q in enumerate(items):
   assert p.locator('#ang058d details').count()==0;play();a=q['task']['answer'];click(f'[data-answer="{a if i<k else (a+1)%3}"]')
  assert p.locator('#ang058d h2').inner_text().startswith(f'{k} / 10')
  if bank==0:
   click('#d-return');assert p.locator('#d-test').is_disabled();click('#d-remedy')
   remedy=p.evaluate('MRANG058D_DATA.lessons.find(x=>x.id==="058D-01-S").remedy')
   for q in remedy:
    play();click(f'[data-answer="{q["task"]["answer"]}"]');click('#d-next')
   assert p.locator('#ang058d h2').inner_text().startswith('5 / 5');click('#d-return');assert p.locator('#d-test').is_enabled();click('#d-test')
 assert p.evaluate("save[MRANG058D.key].courses['058D-01-S'].mastered && save[MRANG058D.key].courses['058D-01-S'].history.map(x=>x.correct).join(',')==='8,9'")
 assert p.evaluate("window.__sp.some(x=>x.lang==='en-GB'&&x.rate===.75)")
 click('#d-return');click('#d-back');click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course="058D-01-A"]').is_enabled();assert p.locator('[data-course="058D-02-A"]').is_disabled()
 click('#d-back');click('[data-track="S"]');level(10,0);click('#d-guided');play();task=p.evaluate('MRANG058D_DATA.lessons.find(x=>x.id==="058D-10-S").guided[0].task')
 for x in task['answer']:click(f'[data-answer="{x}"]')
 click('#d-ok');assert 'Bravo' in p.locator('#d-feedback').inner_text();click('#d-back');click('#d-back');click('#d-back')
 level(12,0);click('#d-guided');play();task=p.evaluate('MRANG058D_DATA.lessons.find(x=>x.id==="058D-12-S").guided[0].task')
 assert task['kind']=='draw';si=next(i for i,x in enumerate(task['opts']) if x['en']==task['answer']['shape']);ci=next(i for i,x in enumerate(task['colors']) if x['en']==task['answer']['colour']);click(f'[data-shape="{si}"]');click(f'[data-colour="{ci}"]');click('#d-ok');assert 'Bravo' in p.locator('#d-feedback').inner_text();to_menu()
 level(18,3);click('#d-guided');play();task=p.evaluate('MRANG058D_DATA.lessons.find(x=>x.id==="058D-18-S").guided[0].task')
 for x in task['answer']:click(f'[data-move="{x}"]')
 click('#d-ok');assert 'Bravo' in p.locator('#d-feedback').inner_text();to_menu()
 level(36,5);click('#d-test');click('#d-play');wait_status('Deux accents nécessaires');assert p.locator('[data-answer]:disabled').count()==3
 p.evaluate("window.__voices.push({lang:'en-US',name:'test US'})");play();assert p.evaluate("window.__sp.some(x=>x.lang==='en-US')");assert p.locator('[data-answer]:enabled').count()==3;click('#d-back');assert not p.evaluate("!!save[MRANG058D.key].courses['058D-36-S']?.history?.length")
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058b-v1'].courses.test.mastered && save['mr-ang-ce1-058c-v1'].lessons.test.mastered")
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errs,errs
 p.reload(wait_until='domcontentloaded');p.wait_for_function("typeof save!=='undefined' && !!save['mr-ang-ce1-058d-v1']");assert p.evaluate("save[MRANG058D.key].courses['058D-01-S'].mastered")
 p.close();print(f'PASS {w}px : accès historique, 6 univers, audio absent et arrêt sans note, 8/10 puis 9/10, banque, avancé, dessin/ordre/déplacement, deux accents simulés, sauvegarde, autres acquis préservés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,428').split(',')):test(br,w)
  br.close()
finally:sv.shutdown()
