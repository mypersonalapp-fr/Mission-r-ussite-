"""Captures réelles de 056H, profil fictif, 428×926."""
import json,pathlib,threading,functools,os,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Explorateur fictif','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
H=re.search(r"H=r'''(.*?)'''",(root/'tests/test_mr_math_fractions_056h.py').read_text(),re.S).group(1)
out=root/'tests/screenshots-math-fractions-056h';out.mkdir(exist_ok=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=br.new_page(viewport={'width':428,'height':926},is_mobile=True,has_touch=True,device_scale_factor=1);p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram', '{}');")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHFRACTIONS056H&&!!window.MRNIV');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("()=>{let cs={};for(const l of MRMATHFRACTIONS056H_DATA.levels)cs[l.id]={certified:true,certifiedAt:1,history:[]};save.mr_math_056b_v1={courses:cs};persist()}")
  for id,name in [('m056h-03-s','01-parts-egales'),('m056h-11-s','03-numerateur-denominateur'),('m056h-24-s','04-bandes-comparables')]:
   p.evaluate('id=>QFH.open(id)',id);p.wait_for_selector('[data-fraction-loaded]');p.screenshot(path=str(out/(name+'.png')),full_page=True)
  def guided(id):p.evaluate("id=>{QFH.open(id);cur.i=M[cur.m].steps.findIndex(q=>q.phase==='guided');st={};step()}",id)
  guided('m056h-18-s');p.locator('#fh-den-select').select_option('4');p.locator('#fh-slider').fill('3');assert p.locator('#fh-count').inner_text()=='3 parts sélectionnées sur 4';p.screenshot(path=str(out/'02-pizza-interactive-3-4.png'),full_page=True)
  guided('m056h-17-s');assert p.locator('[data-fh-piece]').count()==8;p.screenshot(path=str(out/'05-tablette-3-8.png'),full_page=True)
  guided('m056h-30-s');p.locator('[data-fh-group-pick="0"]').click();assert p.locator('[data-fh-object]').count()==12;p.screenshot(path=str(out/'06-pommes-12-4.png'),full_page=True)
  p.evaluate("QFH.show('m056h-28-a')");p.locator('#fh-slider').fill('3');p.screenshot(path=str(out/'07-droite-graduee.png'),full_page=True)
  p.evaluate("QFH.show('m056h-32-s')");p.screenshot(path=str(out/'08-addition-fractions.png'),full_page=True)
  br.close()
finally:server.shutdown()
