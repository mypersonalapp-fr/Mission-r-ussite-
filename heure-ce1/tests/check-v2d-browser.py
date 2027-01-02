"""Thèmes, profils et manipulation tactile réelle sur l'application intégrée."""
import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
def prof(i,lvl='CE1'):return {'id':i,'name':'Fictif '+i,'av':'rico','lvl':lvl,'early':False,'pres':'m','tests':{},'rat':[]}
profile={'cur':'A','list':[prof('A'),prof('B'),prof('CP','CP')],'data':{'B':{'g':json.dumps({'other':22}),'r':'{}'},'CP':{'g':'{}','r':'{}'}}}
seed={'fr':123,'anglais':45,'espagnol':67,'geo':89,'livres':10,'mr_math_056b_v1':{'courses':{'m056i-28-s':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
route="""GO.m();document.querySelector('#m6-catalog').click();document.querySelector('[data-m6-domain=temps]').click();document.querySelector('#m6-heure').click()"""
try:
 with sync_playwright() as pw:
  exe=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE');br=pw.chromium.launch(executable_path=exe or None,channel='chrome' if os.environ.get('CI') and not exe else None,args=['--no-sandbox','--disable-dev-shm-usage']+(['--single-process'] if exe else []))
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];missing=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('response',lambda r:missing.append(r.url) if r.url.startswith('http://127.0.0.1') and r.status>=400 else None);p.route('https://**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seedheure')){sessionStorage.setItem('seedheure','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded');p.wait_for_function('!!window.MRHEUREV2_EX&&!!window.MRNIV&&typeof GO!="undefined"')
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived).length")==846
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived&&x.domain==='temps'&&x.id.startsWith('m056i-')).length")==22
  p.evaluate(route);p.locator('[data-hr-course="0"]').click()
  # Touch the hour hand and drag it from 3 to 6.
  box=p.locator('#hr-dial svg').bounding_box();cx=box['x']+box['width']/2;cy=box['y']+box['height']/2;r=57*box['width']/260
  cdp=p.context.new_cdp_session(p)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':cx+r,'y':cy}]})
  cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':cx,'y':cy+r}]})
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  assert p.locator('#hr-digital').inner_text()=='6 h 00',p.locator('#hr-digital').inner_text()
  p.locator('#hr-back').click();p.locator('#hr-practice').click();p.locator('[data-hr-topic="entieres"]').click()
  q=p.evaluate('MRHEUREV2_EX.state(save).active.questions[0]')
  if q['kind']=='read':p.locator('#hr-a-h').fill('7')
  else:p.locator('[data-hr-step="5"]').click()
  before=p.evaluate('JSON.stringify(MRHEUREV2_EX.state(save).active)')
  def switch(id):
   p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="'+id+'"]').click();p.wait_for_function("id=>{try{return MRNIV.prof().name==='Fictif '+id}catch{return false}}",arg=id)
  switch('B');p.evaluate(route);p.locator('#hr-practice').click()
  assert not p.locator('#hr-a-resume').count()
  assert p.evaluate("!Object.hasOwn(save,MRHEUREV2_EX.KEY)&&save.other===22")
  switch('A');p.evaluate(route);p.locator('#hr-practice').click();p.locator('#hr-a-resume').click()
  assert p.evaluate('JSON.stringify(MRHEUREV2_EX.state(save).active)')==before
  assert p.evaluate("save.fr===123&&save.anglais===45&&save.espagnol===67&&save.geo===89&&save.livres===10&&MRMATH056B.peek(save,'m056i-28-s').certifiedAt===123")
  switch('CP');p.evaluate('GO.m()');assert p.locator('#m6-heure').count()==0 and p.locator('#mrheure').count()==0
  switch('A')
  checks=0
  for theme in ['galaxie','iles','avion','terre-etoiles']:
   p.evaluate('GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+theme+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
   p.evaluate(route)
   def check_all():
    global checks
    for scheme in ['light','dark']:
     p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
     for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
      p.set_viewport_size({'width':width,'height':height})
      assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll("#mrheure button")].filter(e=>e.getClientRects().length).every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height>=43.5)'),(theme,scheme,width)
      checks+=1
    p.set_viewport_size({'width':390,'height':844})
   check_all();p.locator('[data-hr-course="4"]').click();check_all();p.locator('#hr-back').click();p.locator('#hr-practice').click();p.locator('#hr-a-resume').click();check_all()
  assert not errs,errs;assert not missing,missing
  print(f'PASS {checks} contrôles d’écran, 4 univers, 2 modes, 3 profils, glissement tactile, 846 niveaux intactes')
  br.close()
finally:server.shutdown()
