"""Navigation utilisateur : routes réelles, données fictives, aucune écriture de production."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
profile={"cur":"p1","list":[{"id":"p1","name":"Recette navigation","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42}
def click(p,s):p.locator(s).first.click()
def wait(p,s):p.locator(s).first.wait_for()
def menu(p,k='g'):

 if p.locator(f'[data-nav-menu="{k}"]').is_visible():click(p,f'[data-nav-menu="{k}"]')
 else:click(p,'#mvbar [data-mv-nav="subjects"]');click(p,f'[data-sub="{k}"]')
 wait(p,'#mrch')
 assert p.locator('#mrch').count()==1
 assert p.locator('#mrch [data-go]').count()==(7 if k=='g' else 3)
def fit(p):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 assert p.locator('#app .mr-context-back:visible').count()<=1
 for b in p.locator('#app .mr-nav button:visible').all():
  box=b.bounding_box();assert box and box['height']>=44 and box['x']>=-1 and box['x']+box['width']<=p.evaluate('innerWidth')+1,box
def swipe_right(p):
 # Genuine synthetic touch sequence on a neutral edge, with the same handler as a phone.
 p.evaluate("""()=>{const t=document.elementFromPoint(4,120)||document.body;function fire(type,x,end=false){const f={identifier:3,clientX:x,clientY:120};const e=new Event(type,{bubbles:true,cancelable:true});Object.defineProperties(e,{touches:{value:end?[]:[f]},changedTouches:{value:[f]}});t.dispatchEvent(e)}fire('touchstart',4);fire('touchmove',75);fire('touchend',145,true)}""")
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':844},has_touch=True,is_mobile=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.add_init_script(f"""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});""")
 p.goto(URL,wait_until='load');wait(p,'#app [data-sub="g"]')
 click(p,'[data-sub="g"]');click(p,'#mrch [data-go="p"]');wait(p,'#mr055h [data-period]');fit(p)
 # Screenshot reported by Ashley: direct subject menu, not Accueil.
 menu(p);click(p,'#mrchx');wait(p,'#mr055h [data-period]');menu(p);click(p,'#mrch [data-go="g"]');wait(p,'[data-frsection="-2"]')
 # French course hierarchy: every return remains within the same subject.
 click(p,'[data-frsection="-2"]');click(p,'[data-frsection="4"]');click(p,'[data-frcourse="31"]');click(p,'[data-frlesson="155"]');wait(p,'#mrfr-lesson');fit(p)
 click(p,'#mrfr-back');wait(p,'[data-frlesson="155"]');click(p,'#mrfr-sections');wait(p,'[data-frcourse="31"]');click(p,'#mrfr-domainback');wait(p,'[data-frsection="4"]')
 menu(p);click(p,'#mrch [data-go="p"]');click(p,'[data-period="3"]');click(p,'[data-domain="verbe"]');click(p,'[data-unit="c:110"]')
 swipe_right(p);wait(p,'[data-unit="c:110"]');click(p,'[data-unit="c:110"]');click(p,'#h-launch');wait(p,'#mrfr-lesson');wait(p,'#mr-annual-return')
 click(p,'#mr-annual-return');wait(p,'[data-unit="c:110"]')
 # Move between all French submenus without visiting the general home.
 for key,sel in [('r','#mr055d [data-mode]'),('e','#mr055e [data-mode]'),('v','#mr055f #f-skills'),('o','#mr055g #o-listen'),('c','h1'),('p','#mr055h [data-period]')]:
  menu(p);click(p,f'#mrch [data-go="{key}"]');wait(p,sel);fit(p)
  assert not p.locator('#mr-annual-return').count(),key
 # Oral and vocabulary top-level arrows must return to the exact skill collection.
 menu(p);click(p,'#mrch [data-go="o"]');click(p,'#o-listen');click(p,'#mr055g [data-skill="01"]');click(p,'#mr055g [data-home]');wait(p,'#mr055g [data-skill="01"]')
 menu(p);click(p,'#mrch [data-go="v"]');click(p,'#f-skills');click(p,'#mr055f [data-skill="01"]');click(p,'#mr055f [data-home]');wait(p,'#mr055f [data-skill="01"]')
 # Resume exactly the same writing question and draft after switching to reading.
 menu(p);click(p,'#mrch [data-go="e"]');click(p,'#mr055e [data-course="04"]');click(p,'#e-start');p.locator('#e-write').fill('Une fille arrose des fleurs.')
 menu(p);click(p,'#mrch [data-go="r"]');wait(p,'#mr055d [data-mode]');menu(p);click(p,'#mrch [data-go="e"]');click(p,'#e-resume');assert p.locator('#e-write').input_value()=='Une fille arrose des fleurs.'
 click(p,'#mvbar [data-mv-nav="home"]');wait(p,'[data-sub="m"]');click(p,'[data-sub="m"]');click(p,'#mrch [data-go="m"]')
 wait(p,'#mr056e [data-m6-period]');fit(p);menu(p,'m');click(p,'#mrch [data-go="f"]');wait(p,'#mr056e [data-m6-course]');menu(p,'m');click(p,'#mrch [data-go="l"]');wait(p,'[data-nav-menu="m"]');fit(p)
 click(p,'#mvbar [data-mv-nav="home"]');wait(p,'[data-sub="s"]')
 for key in ['s','k','j']:
  click(p,f'[data-sub="{key}"]');wait(p,'#mvbar [data-mv-nav="home"]');fit(p);click(p,'#mvbar [data-mv-nav="home"]');wait(p,'[data-sub="g"]')
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42"),'acquis modifiés'
 assert not errors,errors
 if w==390:
  click(p,'[data-sub="g"]');click(p,'#mrch [data-go="p"]');p.screenshot(path='/tmp/mr-navigation-390.png');menu(p);p.screenshot(path='/tmp/mr-navigation-menu-390.png')
 p.close();print(f'PASS {w}px : menu direct, retour au domaine exact, sept parcours, brouillon et acquis conservés, maths, logique, culture, histoires, jeux',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in [320,375,390,428,768,1024]:test(br,w)
  br.close()
finally:server.shutdown()
