"""Parcours réel, fictif uniquement ; navigateur local ou Chrome CI."""
import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
profile={'cur':'p1','list':[{'id':'p1','name':'Fictif heure','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'me-1':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'m056i-28-s':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
try:
 with sync_playwright() as pw:
  exe=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE')
  br=pw.chromium.launch(executable_path=exe or None,channel='chrome' if os.environ.get('CI') and not exe else None,args=['--no-sandbox','--disable-dev-shm-usage']+(['--single-process'] if exe else []))
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];missing=[]
  p.on('pageerror',lambda e:errs.append(str(e)))
  p.on('response',lambda r:missing.append(r.url) if r.status==404 and r.url.startswith('http://127.0.0.1') else None)
  p.route('https://**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seedheure')){sessionStorage.setItem('seedheure','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded');p.wait_for_function('!!window.MRHEUREV2&&!!window.MRNIV&&typeof GO!="undefined"')
  p.evaluate("GO.m();document.querySelector('#m6-catalog').click();document.querySelector('[data-m6-domain=temps]').click()")
  assert p.locator('[data-m6-course]').count()==10
  before=p.evaluate("JSON.stringify(save)")
  p.locator('#m6-heure').click()
  assert p.locator('[data-hr-course]').count()==8
  if os.environ.get('MR_CAPTURE_DIR'):p.screenshot(path=os.environ['MR_CAPTURE_DIR']+'/heure-centre.png')
  n=0;checks=0
  for i in range(8):
   p.locator(f'[data-hr-course="{i}"]').click()
   count=p.evaluate(f'MRHEUREV2_DATA.courses[{i}].pages.length')
   for j in range(count):
    assert p.locator('#hr-dial svg').is_visible()
    assert p.locator('#hr-dial .hr-number').count()==12
    for w in [320,375,390,428,768,1024]:
     p.set_viewport_size({'width':w,'height':844})
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(i,j,w)
     checks+=1
    p.set_viewport_size({'width':390,'height':844})
    if i==0 and j==0 and os.environ.get('MR_CAPTURE_DIR'):p.screenshot(path=os.environ['MR_CAPTURE_DIR']+'/heure-lecon.png',full_page=True)
    if i==6 and j==3:
     assert p.locator('#hr-digital').inner_text()=='23 h 59'
     p.locator('[data-step="1"]').click()
     assert p.locator('#hr-digital').inner_text()=='0 h 00'
    if i==5 and j==2:
     assert p.locator('#hr-digital').inner_text()=='11 h 59'
     p.locator('[data-step="1"]').click()
     assert p.locator('#hr-digital').inner_text()=='12 h 00'
    if i==0 and j==0:
     # Drag minute hand around the dial via SVG screen coordinates.
     xy=p.locator('#hr-dial svg').bounding_box();cx=xy['x']+xy['width']/2;cy=xy['y']+xy['height']/2
     p.mouse.move(cx,cy-100*xy['width']/260);p.mouse.down()
     p.mouse.move(cx+100*xy['width']/260,cy,steps=12);p.mouse.up()
     assert p.locator('#hr-digital').inner_text()=='3 h 15',p.locator('#hr-digital').inner_text()
     p.locator('#hr-reset').click()
    p.locator('#hr-next').click();n+=1
  assert p.evaluate("JSON.stringify(save)")==before
  p.locator('#hr-cert').click();assert p.locator('[data-m6-course]').count()==10
  assert p.evaluate("MRMATH056B.peek(save,'m056i-28-s').certifiedAt===123")
  assert not errs,errs;assert not missing,missing
  print(f'PASS {n} pages, {checks} largeurs, glissement réel, transitions, acquis conservés, aucune erreur')
  br.close()
finally:server.shutdown()
