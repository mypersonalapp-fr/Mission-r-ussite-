"""Palette follows the real MR-VOYAGE profile preference, no change to other modules."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
themes={'galaxie':('rgb(33, 23, 68)','rgb(50, 41, 87)'),'iles':('rgb(225, 247, 239)','rgb(255, 253, 245)'),'avion':('rgb(227, 242, 255)','rgb(255, 255, 255)'),'terre-etoiles':('rgb(32, 60, 76)','rgb(40, 77, 86)')}
def check(p,t):
 assert p.locator('#mr-library').evaluate('(e)=>getComputedStyle(e).backgroundColor')==themes[t][0]
 assert p.locator('.lib-tile').first.evaluate('(e)=>getComputedStyle(e).backgroundColor')==themes[t][1]
 assert p.locator('.lib-hero img').get_attribute('src').endswith(t+'.webp')
 p.locator('.lib-hero img').evaluate('(e)=>e.decode()')
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert p.locator('#mr-library').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
def launch(pw):return pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
with sync_playwright() as pw:
 for t in themes:
  br=launch(pw);p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
  p.goto(BASE+'/bibliotheque/preview-060a.html?univers='+t);check(p,t);p.screenshot(path='/tmp/MR-bibliotheque-'+t+'.png',full_page=False)
  for w in [320,428]:
   p.set_viewport_size({'width':w,'height':926});p.locator('[data-lib-tab=home]').click();check(p,t)
  p.locator('#lib-levels').click();assert p.locator('#mr-library').evaluate('(e)=>getComputedStyle(e).backgroundColor')==themes[t][0];p.locator('#lib-diagnostic').click();assert p.locator('.lib-diag-passage').evaluate('(e)=>getComputedStyle(e).backgroundColor')==themes[t][1]
  assert not errs,errs;print('PASS '+t+' : 320/390/428, bibliothèque et diagnostic',flush=True);p.close();br.close()
 br=launch(pw);p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});if(!localStorage.getItem('mr-voyage-universe-v1'))localStorage.setItem('mr-voyage-universe-v1','{{\"qa\":\"iles\"}}');")
 p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000)
 for _ in range(15):
  chosen=None
  for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
   c=p.get_by_role('button',name=label,exact=True)
   if c.count() and c.first.is_visible():chosen=c.first;break
  if chosen:chosen.click(timeout=30000)
  else:break
 p.wait_for_function("document.querySelector('[data-sub=s]')!==null",timeout=60000)
 p.locator('[data-sub=s]').first.click();check(p,'iles')
 p.locator('#lib-back').click()
 p.locator('[data-mv=profile]').first.click();p.locator('[data-theme-choice=avion]').click()
 # Close the profile dialog, then open the library again.
 if p.locator('dialog[open]').count():
  p.locator('dialog[open]').evaluate("(d)=>d.close()")
 p.locator('[data-sub=s]').first.click();check(p,'avion')
 assert p.evaluate("JSON.parse(localStorage.getItem('mr-voyage-universe-v1')).qa==='avion' && save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1")
 assert not errs,errs
 print('PASS application réelle : profil choisi Îles puis Avion via sélecteur, colorimétrie automatiquement reprise, acquis intacts.',flush=True)
 p.close();br.close()
