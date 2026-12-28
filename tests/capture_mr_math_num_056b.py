import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
pfo={'cur':'a','list':[{'id':'a','name':'Explorateur','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
out=ROOT/'docs/recette/mr-math-num-056b';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for t in ['galaxie','iles','avion','terre-etoiles']:
  p=br.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(pfo))+");")
  p.goto(f'http://127.0.0.1:{s.server_port}/');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+t+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click();p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click()
  if t=='galaxie':p.screenshot(path=str(out/'01-annee-maths.jpg'),type='jpeg',quality=84,full_page=True)
  p.locator('[data-m6-period="1"]').click();p.locator('[data-m6-domain="nb"]').click();p.locator('[data-m6-course="m056n-01-s"]').click();p.locator('#m6-start').click()
  p.locator('.num-example .mrnum').first.wait_for()
  p.screenshot(path=str(out/f'02-lecon-{t}.jpg'),type='jpeg',quality=84,full_page=True)
  print('CAPTURE',t,p.locator('.num-example .mrnum').first.get_attribute('data-theme'),flush=True);p.close()
 br.close()
s.shutdown()
