"""Regression: skipped activities must not create unjustified recommendations."""
import os,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
with sync_playwright() as pw:
 for mode in ['skip-all','sparse']:
  br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
  p.goto(BASE+'/bibliotheque/preview-060a.html');p.locator('#lib-levels').click();p.locator('#lib-diagnostic').click()
  for d in p.evaluate('MRBOOK060B_DATA.domains'):
   for q in d['items']:
    if mode=='sparse' and d['id'] in ['words','phrases','vocab'] and q['level']==10:
     p.locator('[data-lib-answer="'+str(q['answer'])+'"]').click()
    else:p.locator('#lib-skip').click()
  assert 'Pas encore assez d’observations' in p.locator('#mr-library').inner_text()
  assert 'Niveau conseillé 10' not in p.locator('#mr-library').inner_text()
  p.locator('#lib-diag-return').click();assert 'Pas encore assez d’observations' in p.locator('#mr-library').inner_text()
  p.locator('#lib-back').click();assert p.locator('[data-lib-col]').count()>0 and not errs,errs
  print(f'PASS {mode}: 55 activités via UI, aucun niveau arbitraire, retour et accès aux univers libres.',flush=True)
  p.close();br.close()
