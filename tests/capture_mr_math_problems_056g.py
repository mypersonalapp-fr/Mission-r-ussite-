"""Captures reproductibles, profil fictif et aucune donnée personnelle."""
import json,pathlib,threading,functools,os,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Explorateur fictif','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
H=re.search(r"H=r'''(.*?)'''",(root/'tests/test_mr_math_problems_056g.py').read_text(),re.S).group(1)
out=root/'tests/screenshots-math-problems-056g';out.mkdir(exist_ok=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=br.new_page(viewport={'width':428,'height':926},is_mobile=True,has_touch=True,device_scale_factor=1);p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram', '{}');")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHPROBLEMS056G&&!!window.MRNIV');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("()=>{let cs={};for(const l of MRMATHPROBLEMS056G_DATA.levels)cs[l.id]={certified:true,certifiedAt:1,history:[]};save.mr_math_056b_v1={courses:cs};persist()}")
  p.evaluate("QPG.detail('m056g-01-s')");p.screenshot(path=str(out/'01-cours.png'),full_page=True)
  for id,name in [('m056g-07-s','02-objets'),('m056g-08-a','03-dessin'),('m056g-09-s','04-schema-barres'),('m056g-10-s','05-operation'),('m056g-32-s','06-phrase-reponse'),('m056g-36-a','07-invention-illustree')]:
   q=p.evaluate('id=>QPG.show(id)',id)
   if 'objets' in name or 'dessin' in name:
    for i,n in enumerate(q['expected'][:2]):
     for _ in range(n):p.locator('[data-pg-add="'+str(i)+'"][data-delta="1"]').click()
   p.screenshot(path=str(out/(name+'.png')),full_page=True)
  br.close()
finally:server.shutdown()
