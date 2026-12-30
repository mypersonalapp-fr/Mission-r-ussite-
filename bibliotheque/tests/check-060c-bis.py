"""Navigate every real manuscript in the mobile reader, without publishing any."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
ids=['MR-LIV-%03d'%i for i in [*range(1,16),*range(36,41)]]
def click(p,s):p.locator(s).first.click()
def fit(p):
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && document.getElementById("mr-library").scrollWidth<=document.getElementById("mr-library").clientWidth+1')
def find_book(p,id):
 while not p.locator('[data-lib-book="'+id+'"]').count():
  assert p.locator('#lib-next').is_enabled(),id
  click(p,'#lib-next')
 click(p,'[data-lib-book="'+id+'"]')
def setup(p):
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script("""window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return [{lang:'fr-FR'}]},speak(u){window.__spoken.push(u.text);queueMicrotask(()=>u.onend?.())}}});""")
def state(p):return p.evaluate("JSON.parse(localStorage.getItem('mr-library-060c-preview-sandbox-v1'))['mr-library-editorial-preview-v1']")
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));setup(p)
 p.goto(BASE+'/bibliotheque/preview-060a.html?univers=galaxie',wait_until='domcontentloaded')
 assert '20 manuscrit(s)' in p.locator('#lib-available').inner_text();click(p,'#lib-available')
 p.screenshot(path='/tmp/MR-060C-BIS-20-livres.png',full_page=False)
 for idx,id in enumerate(ids):
  find_book(p,id);fit(p);p.locator('.lib-book-detail img').evaluate('(e)=>e.decode()')
  book=p.evaluate(f'MRBOOK060_DATA.books.find(b=>b.id==="{id}")')
  assert book['chapters'];click(p,'#lib-read-start');fit(p);click(p,'#lib-narrate')
  p.wait_for_function("document.getElementById('lib-reading-status').textContent.includes('Page écoutée')")
  steps=0
  while p.locator('#lib-page-next').count():
   if p.locator('.lib-chapter-art img').count():
    click(p,'.lib-chapter-art summary');p.locator('.lib-chapter-art img').evaluate('(e)=>e.decode()');click(p,'.lib-chapter-art summary')
   click(p,'#lib-page-next');fit(p);steps+=1;assert steps<200
  assert 'Livre terminé' in p.locator('#mr-library').inner_text(),id
  data=state(p)['books'][id];assert len(data['completedChapters'])==len(book['chapters']),id
  assert len(data['audioPages'])==1,id
  print(f'PASS {id}, {len(book["chapters"])} chapitres, {steps} pages, illustration et narration simulée.',flush=True)
  click(p,'#lib-finish-back')
 assert len(state(p)['books'])==20
 assert not errs,errs
 print('PASS 20 livres complets via interactions réelles, sans publication, aucune erreur JS.',flush=True)
 p.close();br.close()
