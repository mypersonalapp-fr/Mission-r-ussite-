"""Recette interface seule ; contenus et données fictives conservés."""
from pathlib import Path
import functools,threading,json,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent/'mr-fr-oral-art-evidence';OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'mrfr_val_s_0':1,'mathScore':42}
routes={'g':'#mrfr-annual','c':'[data-frcourse]','r':'#mr055d','v':'#mr055f','o':'#mr055g','e':'#mr055e','p':'#mr055h'}
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w,h in [(320,568),(375,667),(390,844),(428,926),(768,1024),(1024,926)]:
  if os.environ.get('MR_UI_WIDTH') and int(os.environ['MR_UI_WIDTH'])!=w:continue
  for theme in ['galaxie','iles','avion','terre-etoiles']:
   p=br.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=w<600,locale='fr-FR')
   errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
   p.add_init_script('sessionStorage.setItem("mr-skip","app");localStorage.setItem("mr-prof",'+json.dumps(json.dumps(profile))+');localStorage.setItem("mgram",'+json.dumps(json.dumps(seed))+');localStorage.setItem("mr-voyage-universe-v1",'+json.dumps(json.dumps({'p1':theme}))+');')
   p.goto(URL,wait_until='load');p.locator('.mv-shell').wait_for();p.set_default_timeout(10000)
   def menu():p.locator('[data-sub="g"]').first.click();p.locator('.mr-fr-menu-panel').wait_for()
   def fit():
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    for b in p.locator('#mrch button:visible').all():r=b.bounding_box();assert r['height']>=44 and r['x']>=0 and r['x']+r['width']<=w+1,(w,theme,r)
   menu();assert p.locator('#mrch button[data-go]').count()==7;assert p.locator('#mrch button[data-go] img').count()==1;assert p.locator('#mrch .mr-fr-menu-art svg').count()==6;assert len(set(p.locator('#mrch .mr-fr-menu-art').evaluate_all('(xs)=>xs.map(x=>x.dataset.art)')))==7
   p.wait_for_function("document.querySelector('#mrch [data-art=o] img')?.complete && document.querySelector('#mrch [data-art=o] img').naturalWidth>0")
   assert theme in p.locator('.mr-fr-menu-head').evaluate('(e)=>getComputedStyle(e).backgroundImage');fit()
   if w==428:p.screenshot(path=str(OUT/f'{theme}-menu.png'))
   p.locator('#mrch [data-go="g"]').click();p.locator('#mrfr-annual').wait_for();p.wait_for_function('document.querySelector("#mrfr-annual").nextElementSibling?.dataset.frsection==="-2"')
   a=p.locator('#mrfr-annual').bounding_box();b=p.locator('[data-frsection="-2"]').bounding_box();assert a['x']<b['x'] and abs(a['y']-b['y'])<2,(w,theme,a,b)
   assert p.locator('.mr-fr-overview-art .mr-fr-menu-art svg').count()==2;assert p.locator('#mrfr-oral [data-art=o] img').count()==1
   p.wait_for_function("document.querySelector('#mrfr-oral img')?.complete && document.querySelector('#mrfr-oral img').naturalWidth>0")
   if w==428:p.screenshot(path=str(OUT/f'{theme}-francais.png'))
   if w==428 and theme=='iles':
    p.screenshot(path=str(OUT/'francais-ordre.png'));p.locator('[data-frsection="-2"]').click();p.locator('[data-frsection="5"]').wait_for();assert p.locator('.mr-fr-overview-art .mr-fr-menu-art svg').count()==6;p.screenshot(path=str(OUT/'iles-domaines.png'));p.locator('#mrfr-root').click();p.locator('#mrfr-annual').wait_for()
   assert p.evaluate('save.mrfr_val_s_0===1 && save.mathScore===42')
   # All routes via real popup, not a bypass; only one theme/width for route matrix.
   if w==428 and theme=='iles':
    for k,target in routes.items():
     p.locator('#mvbar [data-mv-nav="home"]').click();p.locator('.mv-shell').wait_for();menu();p.locator(f'#mrch [data-go="{k}"]').click();p.locator(target).first.wait_for()
   assert not errs,errs;print('PASS',w,h,theme,flush=True);p.close()
 br.close()
server.shutdown()
