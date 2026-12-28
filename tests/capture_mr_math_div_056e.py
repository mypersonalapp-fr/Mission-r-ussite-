import json,pathlib,threading,functools,os,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
H=re.search("H=r'''(.*?)'''",(root/'tests/test_mr_math_div_056e.py').read_text(),re.S).group(1)
prof={'cur':'p1','list':[{'id':'p1','name':'Profil fictif','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
out=root/'docs/recette/mr-math-div-056e';out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");localStorage.setItem('mgram', '{}');")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDIV056E_DATA');p.evaluate(H)
 if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
 # Fictitious prerequisites solely for opening the screenshots; no real records touched.
 p.evaluate("()=>{let cs={};for(const l of MRMATHDIV056E_DATA.levels)cs[l.id]={certified:true,certifiedAt:1,history:[]};cs['m056m-14-s']={certified:true,certifiedAt:1,history:[]};save.mr_math_056b_v1={courses:cs};persist()}")
 for id,name in [('m056v-01-s','01-partage-12-pommes'),('m056v-04-s','02-groupement-15-pommes'),('m056v-10-s','03-droite-reculer'),('m056v-13-a','04-triangle'),('m056v-23-s','05-partage-avec-reste')]:
  p.evaluate('id=>QDiv.open(id)',id);p.wait_for_timeout(200);assert p.locator('[data-div-v]').count()==1;p.locator('[data-div-v]').scroll_into_view_if_needed();p.screenshot(path=str(out/(name+'.jpg')),full_page=True,type='jpeg',quality=78)
 # Capture in-progress manipulation from actual guided exercise (no prefilled response).
 p.evaluate("()=>{QDiv.open('m056v-01-s');let m=M[cur.m];cur.i=m.steps.findIndex(s=>s.t==='m056v');st={};step()}");
 for i in range(min(3,p.locator('[data-dv-give]').count())):p.locator('[data-dv-give="'+str(i)+'"]').click()
 p.screenshot(path=str(out/'06-distribution-en-cours.jpg'),full_page=True,type='jpeg',quality=78);assert p.locator('#div-kit [data-dv-group]').count()>0
 br.close()
server.shutdown()
print('PASS 6 captures mobiles 390px')
