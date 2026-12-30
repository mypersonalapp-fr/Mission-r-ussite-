"""Actual integrated app entry and standalone editorial preview; fictitious profile only."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
class Server(ThreadingHTTPServer):request_queue_size=128
sv=Server(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def fit(p):
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth]")
 assert p.locator('#mr-library').evaluate("(e)=>e.scrollWidth<=e.clientWidth+1")
def click(p,s):p.locator(s).first.click()
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.goto(BASE+'/bibliotheque/preview-060a.html',wait_until='domcontentloaded',timeout=60000)
 for w in ([] if os.environ.get('MR_APP_ONLY') else [320,375,390,428,768,1024,1280,1920]):
  p.set_viewport_size({'width':w,'height':926})
  fit(p);size=2 if w<350 else 4 if w<768 else 6
  # Return to first page for each viewport and traverse every real universe.
  p.locator('[data-lib-tab=home]').click();assert p.locator('[data-lib-col]').count()==size
  assert p.locator('#lib-prev').is_disabled()
  seen=[]
  while True:
   fit(p);seen+=p.locator('[data-lib-col]').evaluate_all('(es)=>es.map(e=>e.dataset.libCol)')
   if p.locator('#lib-next').is_disabled():break
   click(p,'#lib-next')
  assert len(seen)==18 and len(set(seen))==18
  p.locator('[data-lib-tab=home]').click()
  while p.locator('[data-lib-col="sports"]').count()==0:click(p,'#lib-next')
  click(p,'[data-lib-col="sports"]');fit(p);assert p.locator('[data-lib-book]').count()==min(size,5)
  click(p,'#lib-published');fit(p);assert p.locator('[data-lib-book]').count()==0
  click(p,'#lib-all');p.locator('[data-lib-book]').filter(has_text='Le Panier de la victoire').click();fit(p);assert p.locator('.lib-chapters li').count()==8;assert not p.locator('.lib-chapters li').first.is_visible();click(p,'.lib-chapter-panel summary');assert p.locator('.lib-chapters li').first.is_visible();click(p,'.lib-chapter-panel summary')
  if w==390:p.screenshot(path='/tmp/MR-LECTURE-060A-livre-court.png',full_page=False)
  click(p,'#lib-back');click(p,'#lib-back');p.locator('#lib-search').fill('tresor');assert p.locator('[data-lib-book]').count()==1
  click(p,'[data-lib-book]');assert 'En préparation' in p.locator('#mr-library').inner_text();click(p,'#lib-back');assert p.locator('#lib-search').input_value()=='tresor'
  p.locator('#lib-search').fill('zzz-inconnu');assert 'Aucun résultat' in p.locator('#mr-library').inner_text()
  p.locator('#lib-search').fill('');p.locator('#lib-search').evaluate('e=>e.blur()');fit(p)
  click(p,'.lib-search-filters summary');p.locator('[data-lib-filter=level]').select_option('4');assert p.locator('[data-lib-book]').count()==min(size,4);fit(p)
  p.locator('[data-lib-filter=collectionId]').select_option('sports');assert p.locator('[data-lib-book]').count()==1;fit(p)
  click(p,'#lib-clear-filters');assert p.locator('[data-lib-col]').count()==size;fit(p)
  if w==390:p.screenshot(path='/tmp/MR-LECTURE-060A-accueil-court.png',full_page=False)
  for tab in ['favorites','challenges','journal']:
   click(p,f'[data-lib-tab="{tab}"]');fit(p);assert 'À venir' in p.locator('#mr-library').inner_text()
   click(p,'#lib-home')
  assert not errors,errors
  print(f'PASS {w}px preview : catalogue, 18 univers, recherche, fiche projet, filtres et états vides',flush=True)
 p.close();br.close()
 # Actual existing application, rather than only the isolated mockup.
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});if(!localStorage.getItem('done'))localStorage.setItem('done','{{\"course-parc\":true}}');")
 p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000)
 for _ in range(15):
  chosen=None
  for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
   c=p.get_by_role('button',name=label,exact=True)
   if c.count() and c.first.is_visible():chosen=c.first;break
  if chosen:chosen.click(timeout=30000)
  else:break
 p.wait_for_function("document.querySelector('[data-sub=s],[data-tab=s],[data-mv-nav=stories]')!==null",timeout=60000)
 print('APP ENTRY SELECTORS',p.evaluate("()=>[...document.querySelectorAll('[data-sub],[data-tab],[data-mv-nav]')].map(e=>[e.dataset.sub,e.dataset.tab,e.dataset.mvNav,e.textContent.trim()]).slice(0,20)"),'page errors',errors,flush=True)
 options=['[data-sub="s"]','[data-mv-nav="stories"]','[data-tab="s"]']
 chosen=next((x for x in options if p.locator(x).count() and p.locator(x).first.is_visible()),None)
 assert chosen,'Bibliothèque non accessible'
 click(p,chosen);assert p.locator('#mr-library').count()==1 and p.locator('.lc').count()==0
 p.wait_for_function("!document.querySelector('#mvbar') || getComputedStyle(document.querySelector('#mvbar')).display==='none'")
 fit(p)
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['hist-cle']===1 && JSON.parse(localStorage.getItem('done'))['course-parc']===true")
 p.screenshot(path='/tmp/MR-LECTURE-060A-app.png',full_page=True)
 click(p,'#lib-back');assert p.locator('.mv-shell').count()==1;assert p.locator('#mvbar').is_visible()
 # Verify the protected French lecture and English menu remain reachable via the real interface.
 p.evaluate("GO.r()");assert 'Lecture' in p.locator('#app').inner_text()
 p.evaluate("GO.k()");p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert p.locator('[data-ang-new-menu]').count()==1
 p.evaluate("GO.s()");assert p.locator('#mr-library').count()==1
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1")
 assert not errors,errors
 print('PASS application réelle : ancienne destination remplacée, retour, lecture scolaire/anglais et anciens acquis intacts.',flush=True)
 p.close();br.close()
