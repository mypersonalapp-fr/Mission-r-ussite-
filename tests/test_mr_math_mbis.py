"""Contrôle des 10 domaines et du complément L/M via les écrans réels.
Aucune certification injectée. Profil isolé, données fictives."""
import ast, functools, json, os, pathlib, threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
# Réutiliser le solveur testé de la recette annuelle sans lancer sa simulation.
src=ast.parse((ROOT/'tests/test_mr_math_annual_full.py').read_text())
defs=[x for x in src.body if (isinstance(x,ast.FunctionDef) and x.name=='solver') or (isinstance(x,ast.Assign) and any(isinstance(t,ast.Name) and t.id in ('H','solvers') for t in x.targets))]
exec(compile(ast.Module(body=defs,type_ignores=[]),'<annual-solvers>','exec'))
IDS=['m056n-01-s','m056a-01-s','m056m-01-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s','m056j-001-s','m056k-01-s','m056i-01-s','m056lm-rang1-s']
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':428,'height':926},is_mobile=True,has_touch=True);errs=[]
  p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
  p.set_default_timeout(120000)
  profile={'cur':'p1','list':[{'id':'p1','name':'Audit M BIS fictif','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('mbisSeed')){sessionStorage.setItem('mbisSeed','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram','{}')}")
  def init():
   p.wait_for_function('!!window.MRMATHLM&&!!window.MRNIV&&!!window.MRMATHMEASURES056I')
   for name in solvers:p.evaluate(solver(name))
   p.evaluate(H)
  p.goto(url,wait_until='domcontentloaded',timeout=120000);init()
  assert p.evaluate("ANNUAL.count().s.certified===0&&ANNUAL.count().a.certified===0")
  # Toute paire sans acquis est verrouillée en avancé.
  assert p.evaluate("MRMATH056E.inventory().filter(x=>!x.archived&&x.track==='a').every(x=>!MRMATH056E.allowed(save,x.id))")
  for id in IDS:
   adv=id[:-2]+'-a'
   assert not p.evaluate("id=>MRMATH056E.allowed(save,id)",adv)
   assert p.evaluate("id=>MRMATH056E.allowed(save,id)",id)
   p.evaluate("id=>ANNUAL.run(id)",id)
   record=p.evaluate("id=>MRMATH056B.peek(save,id)",id)
   assert record['certified'] and record['last']['correct']==10
   assert p.evaluate("id=>MRMATH056E.allowed(save,id)",adv)
   assert not p.evaluate("id=>MRMATH056B.peek(save,id)?.certified",adv)
   p.evaluate("id=>ANNUAL.run(id)",adv)
   assert p.evaluate("id=>MRMATH056B.peek(save,id)?.certified",adv)
   assert p.evaluate("id=>MRMATH056B.peek(save,id)",id)==record
   print('PASS',id,adv,'verrou avant scolaire, acquis séparés',flush=True)
  metrics=p.evaluate("ANNUAL.count()")
  assert metrics['s']['certified']==11 and metrics['a']['certified']==11
  p.reload(wait_until='domcontentloaded');init()
  assert p.evaluate("ANNUAL.count()")==metrics
  assert not errs,errs
  print('PASS 11 paires, 22 niveaux, 220 réponses, persistance après réouverture ; 434 avancés verrouillés au départ.',flush=True)
  br.close()
finally:server.shutdown()
