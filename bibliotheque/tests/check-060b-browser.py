"""Diagnostic UI with fictitious reader. Answers via real clicks, not score injection."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def fit(p):
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
 assert p.locator('#mr-library').evaluate("(e)=>e.scrollWidth<=e.clientWidth+1")
def click(p,s):p.locator(s).first.click()
def actual_home(p):
 for _ in range(15):
  chosen=None
  for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
   c=p.get_by_role('button',name=label,exact=True)
   if c.count() and c.first.is_visible():chosen=c.first;break
  if chosen:chosen.click(timeout=30000)
  else:break
 p.wait_for_function("document.querySelector('[data-sub=s],[data-tab=s],[data-mv-nav=stories]')!==null",timeout=60000)
 for s in ['[data-sub="s"]','[data-mv-nav="stories"]','[data-tab="s"]']:
  if p.locator(s).count() and p.locator(s).first.is_visible():click(p,s);return
 raise AssertionError('No entry')
def options(p):
 return p.evaluate("""()=>{let q=MRBOOK060B_DATA.domains.flatMap(d=>d.items).find(q=>q.prompt===document.querySelector('.lib-diag-options')?.parentElement.querySelector('h2')?.textContent);return q}""")
with sync_playwright() as pw:
 for w in [320,390,428]:
  br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
  p=br.new_page(viewport={'width':w,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
  p.goto(BASE+'/bibliotheque/preview-060a.html');click(p,'#lib-levels');fit(p);assert p.locator('.lib-level-card').count()==4
  if w==390:p.screenshot(path='/tmp/MR-LECTURE-060B-niveaux.png',full_page=False)
  click(p,'#lib-level-next');click(p,'#lib-level-next');assert p.locator('.lib-level-card').count()==2
  click(p,'#lib-diagnostic');fit(p)
  if w==390:p.screenshot(path='/tmp/MR-LECTURE-060B-diagnostic.png',full_page=False)
  for _ in range(10):q=options(p);click(p,'[data-lib-answer="'+str((q['answer']+1)%3)+'"]');fit(p)
  for _ in range(5):click(p,'#lib-skip');fit(p)
  assert 'Niveau conseillé 1' in p.locator('#mr-library h1').inner_text();click(p,'#lib-diag-return');click(p,'#lib-back');assert p.locator('[data-lib-col]').count()>0 and not errs
  print(f'PASS {w}px : 10 niveaux paginés, diagnostic facultatif et résultat, accès aux livres libre.',flush=True);p.close();br.close()
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000);actual_home(p);click(p,'#lib-levels');click(p,'#lib-diagnostic')
 q=options(p);click(p,'[data-lib-answer="'+str(q['answer'])+'"]')
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-library-reading-060b-v1'].attempt.answers['MR-LD-words-01']===1")
 p.reload(wait_until='domcontentloaded');actual_home(p);click(p,'#lib-levels');assert 'Reprendre' in p.locator('#lib-diagnostic').inner_text();click(p,'#lib-diagnostic')
 assert 'Activité 2/10' in p.locator('.lib-diag-head').inner_text()
 for _ in range(49):
  q=options(p);click(p,'[data-lib-answer="'+str(q['answer'])+'"]')
 for _ in range(5):click(p,'#lib-skip')
 assert 'Niveau conseillé 10'==p.locator('#mr-library h1').inner_text()
 assert p.evaluate("JSON.parse(localStorage.getItem('mgram'))['mr-library-reading-060b-v1'].recommendation.level===10 && save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['hist-cle']===1")
 p.screenshot(path='/tmp/MR-LECTURE-060B-resultat-complet.png',full_page=False)
 click(p,'#lib-diag-return');click(p,'#lib-reader-tools');click(p,'#lib-tool-settings');click(p,'.lib-reader-controls summary');click(p,'[data-lib-display=nuit]');click(p,'.lib-reader-controls summary');assert p.locator('#lib-reader-sample').get_attribute('data-mode')=='nuit';click(p,'#lib-inline-word');click(p,'#lib-inline-save');assert 'Ajouté' in p.locator('#lib-inline-save').inner_text();p.screenshot(path='/tmp/MR-LECTURE-060B-lecteur.png',full_page=False)
 click(p,'#lib-back');click(p,'#lib-tool-words');assert '1 mot(s)' in p.locator('#mr-library').inner_text();p.screenshot(path='/tmp/MR-LECTURE-060B-coffre.png',full_page=False)
 click(p,'#lib-back');click(p,'#lib-tool-daily');assert '5 min' in p.locator('#mr-library').inner_text();click(p,'[data-lib-minutes="15"]');assert '15 minutes' in p.locator('#mr-library').inner_text();p.screenshot(path='/tmp/MR-LECTURE-060B-rendezvous.png',full_page=False)
 click(p,'#lib-back');click(p,'#lib-tool-adapt');click(p,'[data-lib-adapt="8"]');assert 'Nathan' in p.locator('.lib-diag-passage').inner_text();click(p,'#lib-back');click(p,'#lib-tool-recommend');p.screenshot(path='/tmp/MR-LECTURE-060B-suggestions.png',full_page=False);click(p,'#lib-back')
 click(p,'#lib-back');
 click(p,'#lib-back');assert p.locator('[data-lib-col]').count()>0 and not errs,errs
 print('PASS application réelle : 50 réponses et 5 activités orales ignorées sans pénalité, niveau 10 indicatif, reprise après rechargement, sauvegardes scolaires inchangées.',flush=True)
 p.close();br.close()
