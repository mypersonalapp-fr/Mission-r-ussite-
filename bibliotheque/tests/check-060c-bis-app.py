"""Real 12-chapter manuscript in editorial preview; real app tested with temporary publication fixture only."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def launch(pw):return pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
def fit(p):
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert p.locator('#mr-library').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
def click(p,s):p.locator(s).first.click()
def init(p):
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script("""window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.__spoken.push(u.text);queueMicrotask(()=>u.onend?.())}}});""")
def start_preview(p):
 p.goto(BASE+'/bibliotheque/preview-060a.html?univers=avion',wait_until='domcontentloaded');click(p,'#lib-available');assert 'Manuscrit complet' in p.locator('#mr-library').inner_text();click(p,'[data-lib-book="MR-LIV-001"]');assert '12 chapitres' in p.locator('#mr-library').inner_text();p.locator('.lib-book-detail img').evaluate('(e)=>e.decode()');click(p,'#lib-read-start')
def advance_one(p):click(p,'#lib-page-next');fit(p)
with sync_playwright() as pw:
 # Published state and actual library entry, local-only test fixture.
 br=launch(pw);p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));init(p)
 book=json.loads((ROOT/'bibliotheque/aventures/manuscrits/AV-001/manuscrit.json').read_text());book['status']='published';book['review']['accessibility']=True;book['review']['reviewer']='Fixture technique locale uniquement'
 fixture='window.MRBOOK060_MANUSCRIPTS=['+json.dumps(book,ensure_ascii=False)+'];'
 p.route('**/bibliotheque/aventures/manuscrits/AV-001/manuscrit.js*',lambda r:r.fulfill(body=fixture,content_type='application/javascript'))
 lot=[]
 for group in ['aventures','mysteres','animaux','contes']:
  batch=json.loads((ROOT/'bibliotheque/lot-060c-bis'/group/'books.json').read_text())
  for b in batch:
   b['status']='published';b['review']['accessibility']=True;b['review']['reviewer']='Fixture technique locale uniquement'
  lot.extend(batch)
 bundle='window.MRBOOK060_MANUSCRIPTS=window.MRBOOK060_MANUSCRIPTS.concat('+json.dumps(lot,ensure_ascii=False)+');'
 p.route('**/bibliotheque/lot-060c-bis/manuscrits.js*',lambda r:r.fulfill(body=bundle,content_type='application/javascript'))
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 def enter():
  for _ in range(15):
   found=None
   for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
    c=p.get_by_role('button',name=label,exact=True)
    if c.count() and c.first.is_visible():found=c.first;break
   if found:found.click(timeout=30000)
   else:break
  p.wait_for_function("document.querySelector('[data-sub=s]')!==null",timeout=60000);click(p,'[data-sub=s]')
 p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000);enter();assert p.locator('[data-lib-col]').count()==4;p.locator('#lib-search').fill('Destination Mars');assert 'Aucun résultat' in p.locator('#mr-library').inner_text();p.locator('#lib-search').fill('');assert '20 livre(s)' in p.locator('#lib-available').inner_text();click(p,'#lib-available');assert 'Disponible' in p.locator('#mr-library').inner_text();p.screenshot(path='/tmp/MR-060C-BIS-app-20-livres.png',full_page=False)
 seen=[]
 while True:
  seen+=p.locator('[data-lib-book]').evaluate_all('(xs)=>xs.map(x=>x.dataset.libBook)')
  p.locator('.lib-book-cover').evaluate_all('(xs)=>Promise.all(xs.map(x=>x.decode()))')
  if not p.locator('#lib-next').count() or not p.locator('#lib-next').is_enabled():break
  click(p,'#lib-next')
 assert len(seen)==20 and len(set(seen))==20
 while p.locator('#lib-prev').count() and p.locator('#lib-prev').is_enabled():click(p,'#lib-prev')
 click(p,'[data-lib-book="MR-LIV-001"]');p.screenshot(path='/tmp/MR-060C-fiche.png',full_page=False);click(p,'#lib-read-start');advance_one(p);old=p.locator('.lib-reader-header').inner_text()
 p.reload(wait_until='domcontentloaded');enter();click(p,'#lib-resume');assert p.locator('.lib-reader-header').inner_text()==old
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['hist-cle']===1")
 assert p.evaluate("save['mr-library-060-v1'].books['MR-LIV-001'].bookmark.chapterId==='ch01'")
 assert not errs,errs;print('PASS application réelle locale, fixture publiée temporaire : 20 couvertures accessibles, 4 univers, catalogue incomplet masqué, reprise et sauvegardes scolaires préservées.',flush=True)
 p.close();br.close()
