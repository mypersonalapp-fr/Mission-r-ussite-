"""Captures des six références via le vrai menu, dans un profil de recette fictif."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
pfo={'cur':'a','list':[{'id':'a','name':'Explorateur','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
out=ROOT/'docs/recette/mr-math-add-056c';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
 for id,tm,filename in [('m056a-01-s','galaxie','01-pommes'),('m056a-06-s','iles','02-droite'),('m056a-08-s','avion','03-decomposer'),('m056a-14-s','terre-etoiles','04-retenue'),('m056a-21-s','galaxie','05-zero-700'),('m056a-21-a','iles','06-zero-904')]:
  p=br.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(pfo))+");")
  p.goto(f'http://127.0.0.1:{s.server_port}/');p.wait_for_function('!!window.MRMATHADD056C&&!!window.MRNIV')
  # Fixture only for navigation to the illustrated level; no real user, no claim of acquisition from this script.
  p.evaluate("MRMATHADD056C_DATA.levels.forEach(l=>{save.mr_math_056b_v1??={courses:{}};save.mr_math_056b_v1.courses[l.id]={certified:true,history:[]}})")
  p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
  p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();c=p.evaluate('id=>MRMATH056E.entry(id)',id)
  p.locator(f'[data-m6-period="{c["period"]}"]').click();p.locator(f'[data-m6-track="{c["track"]}"]').click();p.locator(f'[data-m6-domain="{c["domain"]}"]').click();p.locator(f'[data-m6-course="{id}"]').click();p.locator('#m6-start').click()
  p.locator('[data-add-v][data-add-loaded]').wait_for()
  q=p.evaluate('MRMATHADD056C_DATA.tasks[M[cur.m].steps[cur.i].addExample]')
  if id=='m056a-01-s':
   assert q['data']['terms']==[5,3];assert p.locator('[data-add-v] .mn-collection').evaluate_all("els=>els.map(e=>Number(e.dataset.count))")==[5,3,8]
  p.screenshot(path=str(out/(filename+'.jpg')),type='jpeg',quality=84,full_page=True)
  assert not errors,errors;print('CAPTURE',id,tm,q['data']['terms'],q['data']['op'],flush=True);p.close()
 br.close()
s.shutdown()
