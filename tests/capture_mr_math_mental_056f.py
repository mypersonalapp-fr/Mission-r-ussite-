import json,pathlib,threading,functools,os,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
H=re.search("H=r'''(.*?)'''",(root/'tests/test_mr_math_mental_056f.py').read_text(),re.S).group(1)
prof={'cur':'p1','list':[{'id':'p1','name':'Profil fictif','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
out=root/'docs/recette/mr-math-mental-056f';out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");localStorage.setItem('mgram', '{}');")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMENTAL056F_DATA');p.evaluate(H)
 if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
 # Fictitious prerequisites solely for opening the screenshots.
 p.evaluate("()=>{let cs={};for(const l of MRMATHMENTAL056F_DATA.levels)cs[l.id]={certified:true,certifiedAt:1,history:[]};cs['m056m-14-s']={certified:true,certifiedAt:1,history:[]};cs['m056v-01-s']={certified:true,certifiedAt:1,history:[]};save.mr_math_056b_v1={courses:cs};persist()}")
 for id,name in [('m056f-03-s','01-complement-7-plus-3'),('m056f-20-s','02-passage-8-plus-5'),('m056f-09-s','03-presque-double-6-plus-7'),('m056f-13-s','04-compensation-36-plus-9'),('m056f-23-s','05-regrouper-7-8-3-2')]:
  p.evaluate('id=>QMed.open(id)',id);p.wait_for_timeout(150);assert p.locator('[data-mental-v]').count()==1;p.locator('[data-mental-v]').scroll_into_view_if_needed();p.screenshot(path=str(out/(name+'.jpg')),full_page=True,type='jpeg',quality=78)
 p.evaluate("QMed.show('m056f-35-s')");assert p.locator('.mf-pad button').count()==12;p.screenshot(path=str(out/'06-pave-numerique-et-defi.jpg'),full_page=True,type='jpeg',quality=78)
 p.locator('#mf-timer').click();assert p.locator('#mf-time').is_visible();p.screenshot(path=str(out/'07-defi-chronometre.jpg'),full_page=True,type='jpeg',quality=78)
 br.close()
server.shutdown()
print('PASS 7 captures mobiles 390px')
