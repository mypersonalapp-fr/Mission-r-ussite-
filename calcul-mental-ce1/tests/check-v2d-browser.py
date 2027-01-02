"""Vérification réelle des quatre univers, de l'inventaire et des écrans."""
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script("""sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('mtvd')){sessionStorage.setItem('mtvd','1');localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[{id:'A',name:'Fictif A',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr_math_056b_v1':{courses:{'m056f-01-s':{certified:true,certifiedAt:123,history:[{status:'passed',ended:123,contentVersion:'mental-056f-1-b0'}]}}}}));}""")
  errs=[];missing=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:missing.append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function('window.MRNIV&&window.MRMENTALV2_PRACTICE')
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived).length")==846
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived&&x.id.startsWith('m056f-')).length")==74
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived&&x.domain==='temps'&&x.id.startsWith('m056i-')).length")==22
  frames=0
  def click(sel):p.evaluate("s=>{let e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);e.click()}",sel)
  def sizes():
   global frames
   for scheme in ['dark','light']:
    p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
    for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
     p.set_viewport_size({'width':w,'height':h});assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll("#mr-mental-v2 button,#mr-mental-v2 input")].filter(e=>e.getClientRects().length).every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height>=43.5)'),(scheme,w);frames+=1
   p.set_viewport_size({'width':390,'height':844})
  for theme in ['galaxie','iles','avion','terre-etoiles']:
   p.evaluate('GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+theme+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
   p.evaluate('GO.f()');sizes();click('[data-mtv-group="tables"]');click('[data-mtv-level="m056f-27-s"]');click('#mtv-method');sizes();p.evaluate('GO.f()');click('#mtv-practice');click('#mtv-p-tables');click('[data-mtv-table="6"]');sizes()
  assert p.evaluate("save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&MRMATH056B.peek(save,'m056f-01-s').certifiedAt===123")
  assert not errs,errs;assert not missing,missing
  print(f'PASS {frames} contrôles d’écran, quatre univers, 846 niveaux actifs, 74 calcul mental et 22 temps conservés')
  c.close();b.close()
finally:s.shutdown()
