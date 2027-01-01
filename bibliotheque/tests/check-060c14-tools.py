import os,json,threading,functools,re,urllib.request,urllib.parse,mimetypes
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Mirror(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Mirror,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def click(p,s):p.locator(s).first.click(timeout=15000)
def fast(p,s):p.locator(s).first.evaluate('(e)=>e.click()')
def fit(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && document.getElementById("mr-library").scrollWidth<=document.getElementById("mr-library").clientWidth+1')
def enter(p):
 for _ in range(15):
  found=None
  for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
   c=p.get_by_role('button',name=label,exact=True)
   if c.count() and c.first.is_visible():found=c.first;break
  if found:found.click(timeout=30000)
  else:break
 p.wait_for_function("document.querySelector('[data-sub=s]')!==null",timeout=60000);click(p,'[data-sub=s]')
def find_book(p,id):
 if not p.locator('[data-lib-book]').count():click(p,'#lib-available')
 while p.locator('#lib-prev').count() and p.locator('#lib-prev').is_enabled():fast(p,'#lib-prev')
 while not p.locator('[data-lib-book="'+id+'"]').count():
  assert p.locator('#lib-next').is_enabled(),id;fast(p,'#lib-next')
 click(p,'[data-lib-book="'+id+'"]')
def setup(p):
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return [{lang:'fr-FR'}]},speak(u){window.__spoken.push(u.text);queueMicrotask(()=>u.onend?.())}}});""")

with sync_playwright() as pw:
 for w in [390,320,428]:
  br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
  p=br.new_page(viewport={'width':w,'height':844 if w==390 else 926 if w==428 else 667},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));setup(p)
  p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000);enter(p);click(p,'#lib-available');find_book(p,'MR-LIV-037');click(p,'#lib-read-start');fit(p)
  saved=p.evaluate("JSON.stringify(save['mr-library-060-v1'].books['MR-LIV-037'].bookmark)")
  click(p,'.lib-chapter-art summary');click(p,'[data-lib-art]');assert p.locator('.lib-art-viewer[open]').is_visible();p.locator('.lib-art-viewer img').evaluate('(e)=>e.decode()')
  if w==390:p.screenshot(path='/tmp/MR-060C15-illustration.png')
  click(p,'.lib-art-close');assert not p.locator('.lib-art-viewer').count();assert p.evaluate("JSON.stringify(save['mr-library-060-v1'].books['MR-LIV-037'].bookmark)")==saved
  for _ in range(10):
   if p.locator('[data-lib-inline-word]').count():break
   fast(p,'#lib-page-next')
  click(p,'[data-lib-inline-word]');definition=p.locator('#mr-library .lib-panel').last.locator('p').first.inner_text();assert definition[0].isupper();click(p,'#lib-book-save')
  if w==390:p.screenshot(path='/tmp/MR-060C15-mots.png')
  click(p,'#lib-book-back');click(p,'#lib-book-options');p.locator('#lib-size').evaluate("(e)=>{e.value=22;e.dispatchEvent(new Event('change',{bubbles:true}))}");assert '22' in p.locator('#lib-size-out').inner_text();click(p,'[data-book-display="nuit"]');click(p,'[data-book-mode="ensemble"]');click(p,'#lib-book-back');fit(p);assert 'Lecture accompagnée' in p.locator('#lib-reader-mode').inner_text();assert p.locator('.lib-real-reader').get_attribute('data-mode')=='nuit';assert '22px' in p.locator('.lib-real-reader').get_attribute('style');assert not errs,errs;print('PASS final',w,'illustration agrandie, glossaire, réglages, marque-page',flush=True);p.close();br.close()
