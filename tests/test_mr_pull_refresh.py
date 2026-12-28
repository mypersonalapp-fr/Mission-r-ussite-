"""Recette réelle de navigation et de protection des exercices (profil fictif)."""
import functools, json, os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
profile={"cur":"p1","list":[{"id":"p1","name":"Recette CE1","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
OLD={"seen":[7],"mrfr_val_s_155":1}
def swipe(p,c,selector='h1',dx=0,dy=135,scroll=True):
 if scroll:p.evaluate('window.scrollTo(0,0)')
 # Start from the heading, not a clickable card, input, or SVG drawing control.
 x,y=p.locator(selector).first.evaluate("""e=>{const r=e.getBoundingClientRect();return [Math.max(4,Math.min(innerWidth-4,r.x+r.width/2)),Math.max(8,Math.min(innerHeight-180,r.y+r.height/2))]}""")
 if c:
  def touch(kind,xx,yy):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if kind=='touchEnd' else [{'x':xx,'y':yy,'id':1}]})
  touch('touchStart',x,y)
  for n in range(1,8):touch('touchMove',x+dx*n/7,y+dy*n/7);p.wait_for_timeout(16)
  touch('touchEnd',x+dx,y+dy)
 else:
  p.evaluate("""([x,y,dx,dy])=>{const target=document.elementFromPoint(x,y)||document.body;function fire(type,tx,ty,end=false){const t={identifier:7,clientX:tx,clientY:ty};const e=new Event(type,{bubbles:true,cancelable:true});Object.defineProperties(e,{touches:{value:end?[]:[t]},changedTouches:{value:[t]}});target.dispatchEvent(e)}fire('touchstart',x,y);for(let n=1;n<=7;n++)fire('touchmove',x+dx*n/7,y+dy*n/7);fire('touchend',x+dx,y+dy,true)}""",[x,y,dx,dy])
 p.wait_for_timeout(120)
def wait(p,s):p.locator(s).first.wait_for(state='visible',timeout=12000)
def click(p,s):p.locator(s).first.click()
def read(p):return p.evaluate("localStorage.getItem('mgram')")
def reset_count(p):return p.evaluate("sessionStorage.getItem('mr-test-nav')")
def test(browser,engine,w):
 p=browser.new_page(viewport={'width':w,'height':844},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'))
 p.add_init_script(f"""if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(OLD))});if(!sessionStorage.getItem('mr-test-nav'))sessionStorage.setItem('mr-skip','app');sessionStorage.setItem('mr-test-nav',String(Number(sessionStorage.getItem('mr-test-nav')||0)+1))""")
 c=p.context.new_cdp_session(p) if engine=='chromium' else None
 if c:c.send('Emulation.setTouchEmulationEnabled',{'enabled':True,'maxTouchPoints':5})
 p.goto(URL,wait_until='load');wait(p,'#app [data-sub="g"]')
 before=reset_count(p);swipe(p,c,'.mv-scene');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'#app [data-sub="g"]')
 # French menu, actual document reload, exact submenu remains.
 click(p,'#app [data-sub="g"]');click(p,'#mrch [data-go="g"]');click(p,'[data-frsection="-2"]');click(p,'[data-frsection="4"]');click(p,'[data-frcourse="31"]')
 wait(p,'#mrfr-s');before=reset_count(p);saved=read(p)
 swipe(p,c,'#app h1');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'#mrfr-s');assert p.locator('#app h2').first.inner_text()=='L’orthographe';assert read(p)==saved
 # No reload from short, horizontal or upward gestures.
 before=reset_count(p)
 for dx,dy in [(0,25),(110,8),(0,-110)]:
  swipe(p,c,'#app h1',dx,dy);assert reset_count(p)==before
 # Protect an active orthography lesson and its in-memory activity.
 click(p,'[data-frlesson="155"]');wait(p,'#mrfr-lesson');before=reset_count(p);saved=read(p)
 swipe(p,c,'#mrfr-lesson h1');wait(p,'#mr-refresh-status');assert 'Termine' in p.locator('#mr-refresh-status').inner_text();assert reset_count(p)==before and read(p)==saved and p.locator('#mrfr-lesson').is_visible()
 # Writing session draft remains in the exact current question.
 click(p,'#mvbar [data-mv-nav="home"]');click(p,'#app [data-sub="g"]');click(p,'#mrch [data-go="e"]');wait(p,'#mr055e [data-mode]')
 before=reset_count(p);swipe(p,c,'#mr055e h1');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'#mr055e [data-mode]')
 click(p,'[data-course="04"]');click(p,'#e-start');p.locator('#e-write').fill('Une fille arrose des fleurs.');p.locator('#e-write').evaluate('(e)=>e.blur()')
 before=reset_count(p);saved=read(p);swipe(p,c,'#mr055e h1');wait(p,'#mr-refresh-status');assert 'Termine' in p.locator('#mr-refresh-status').inner_text()
 assert p.locator('#e-write').input_value()=='Une fille arrose des fleurs.' and reset_count(p)==before and read(p)==saved
 # The annual programme keeps the exact period and domain, not the general landing page.
 click(p,'#mvbar [data-mv-nav="home"]');click(p,'[data-sub="g"]');click(p,'#mrch [data-go="p"]');click(p,'[data-period="3"]');click(p,'[data-domain="verbe"]');wait(p,'[data-unit="c:110"]')
 before=reset_count(p);swipe(p,c,'#mr055h h1');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'[data-unit="c:110"]')
 assert p.locator('#mr055h h1').inner_text()=='Le verbe et sa conjugaison' or p.locator('[data-unit="c:110"]').is_visible()
 # Lexique and oral restore their submenus, not just their parent subject.
 click(p,'#mvbar [data-mv-nav="subjects"]');click(p,'[data-sub="g"]');click(p,'#mrch [data-go="v"]');click(p,'#f-skills');wait(p,'#mr055f [data-skill="01"]')
 before=reset_count(p);swipe(p,c,'#mr055f h1');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'#mr055f [data-skill="01"]')
 click(p,'#mvbar [data-mv-nav="subjects"]');click(p,'[data-sub="g"]');click(p,'#mrch [data-go="o"]');click(p,'#o-speak');wait(p,'#mr055g [data-skill="06"]')
 before=reset_count(p);swipe(p,c,'#mr055g h1');p.wait_for_function("(n)=>sessionStorage.getItem('mr-test-nav')!==n",arg=before,timeout=14000);wait(p,'#mr055g [data-skill="06"]')
 # Offline preflight: remain on menu and do not clear saved progress.
 click(p,'#mvbar [data-mv-nav="home"]');wait(p,'#app [data-sub="g"]');click(p,'#app [data-sub="g"]');click(p,'#mrch [data-go="r"]');wait(p,'#mr055d [data-mode]')
 p.route(URL,lambda r:r.abort() if r.request.method=='HEAD' else r.continue_())
 before=reset_count(p);saved=read(p);swipe(p,c,'#mr055d h1');p.locator('#mr-refresh-status').get_by_text('Impossible d’actualiser. Réessaie.',exact=True).wait_for(timeout=5000)
 assert reset_count(p)==before and read(p)==saved and p.locator('#mr055d [data-mode]').count()==2
 assert p.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth") and not errors,errors
 p.close();print(f'PASS {engine} {w}px : menu exact après rechargement, gestes parasites, leçon et brouillon intacts, panne réseau',flush=True)
try:
 with sync_playwright() as pw:
  for engine in os.environ.get('MR_ENGINES','chromium').split(','):
   br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage']) if engine=='chromium' else pw.webkit.launch()
   for w in ([320,375,390,428,768] if engine=='chromium' else [320,390,428]):test(br,engine,w)
   br.close()
finally:server.shutdown()
