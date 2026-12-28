"""Captures des références D via vrai menu et preuve de construction/double tap en profil fictif."""
import os,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
pfo={'cur':'a','list':[{'id':'a','name':'Explorateur','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
out=ROOT/'docs/recette/mr-math-mul-056d';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
 for id,tm,filename in [('m056m-01-s','terre-etoiles','01-sachets-pommes'),('m056m-10-s','avion','02-droite'),('m056m-11-s','galaxie','03-rangees'),('m056m-12-s','galaxie','04-inversion'),('m056m-24-s','iles','05-decomposer'),('m056m-17-s','terre-etoiles','06-table-3'),('m056m-27-a','galaxie','07-posee-avancee')]:
  p=br.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(pfo))+");")
  p.goto(f'http://127.0.0.1:{s.server_port}/');p.wait_for_function('!!window.MRMATHMUL056D&&!!window.MRNIV')
  # Fixture uniquement pour ouvrir les illustrations ; pas une certification réelle.
  p.evaluate("MRMATHMUL056D_DATA.levels.forEach(l=>{save.mr_math_056b_v1??={courses:{}};save.mr_math_056b_v1.courses[l.id]={certified:true,history:[]}})")
  p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
  p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();c=p.evaluate('id=>MRMATH056E.entry(id)',id)
  p.locator(f'[data-m6-period="{c["period"]}"]').click();p.locator(f'[data-m6-track="{c["track"]}"]').click();p.locator(f'[data-m6-domain="{c["domain"]}"]').click();p.locator(f'[data-m6-course="{id}"]').click();p.locator('#m6-start').click()
  p.locator('[data-mul-v][data-mul-loaded]').wait_for();q=p.evaluate('MRMATHMUL056D_DATA.tasks[M[cur.m].steps[cur.i].mulExample]')
  if id=='m056m-01-s':
   assert [q['data']['a'],q['data']['b']]==[5,6];assert p.locator('[data-mul-v] [data-group]').evaluate_all("els=>els.map(e=>e.querySelectorAll('[data-object=apple]').length)")==[6]*5
  if id=='m056m-10-s':assert p.locator('[data-mul-v] [data-jump]').count()==4
  if id=='m056m-11-s':assert p.locator('[data-mul-v] .mm-array .mm-row').count()==4 and p.locator('[data-mul-v] .mm-array [data-object]').count()==24
  if id=='m056m-12-s':assert p.locator('[data-mul-v] .mm-array').count()==2
  p.screenshot(path=str(out/(filename+'.jpg')),type='jpeg',quality=84,full_page=True)
  if id=='m056m-17-s':
   p.locator('#next').click();p.locator('[data-mul-v][data-mul-loaded]').wait_for();p.locator('#next').click();p.locator('#mul-kit').wait_for()
   assert p.locator('#mul-kit [data-action=full]').count()==0
   # Two real clicks in rapid succession on the same group control must not create two groups.
   g=p.locator('#mul-kit [data-action=group]');g.scroll_into_view_if_needed();box=g.bounding_box();p.mouse.dblclick(box['x']+box['width']/2,box['y']+box['height']/2,delay=15)
   assert p.locator('#mul-kit .mm-group[data-group]').count()==1
   assert p.locator('#mul-kit [data-action=full]').count()==0
   for j in range(3):p.locator('#mul-kit [data-action=add][data-i="0"]').click()
   assert p.locator('#mul-kit [data-action=full]').count()==1
   p.locator('#mul-kit [name=result]').fill('3');p.locator('#mul-kit button[type=submit]').click();assert p.locator('#next').count()==0
   p.locator('#mul-kit [data-action=table-next]').click();p.wait_for_timeout(200)
   g=p.locator('#mul-kit [data-action=full]');g.scroll_into_view_if_needed();box=g.bounding_box();p.mouse.dblclick(box['x']+box['width']/2,box['y']+box['height']/2,delay=15)
   assert p.locator('#mul-kit .mm-group[data-group]').count()==2
   p.wait_for_timeout(200)
   p.locator('#mul-kit [data-action=full]').click();assert p.locator('#mul-kit .mm-group[data-group]').count()==3
   p.locator('#mul-kit [name=result]').fill('6');p.locator('#mul-kit button[type=submit]').click()
   assert 'nombre de groupes' in p.locator('#mul-kit .mm-feedback').inner_text() and p.locator('#next').count()==0
   p.locator('#mul-kit [data-action=delete][data-i="2"]').click();p.locator('#mul-kit [name=result]').fill('6');p.locator('#mul-kit button[type=submit]').click()
   p.locator('#mul-kit [data-action=table-next]').click();p.wait_for_timeout(200);p.locator('#mul-kit [data-action=full]').click();p.locator('#mul-kit [name=result]').fill('9');p.locator('#mul-kit button[type=submit]').click()
   assert not p.locator('#mul-feedback').inner_text().strip()
   assert p.locator('#mul-kit .mm-table li').count()==3 and p.locator('#mul-kit .mm-group[data-group]').evaluate_all("els=>els.map(e=>e.querySelectorAll('[data-object]').length)")==[3,3,3] and p.locator('#next').count()==0
   p.evaluate('scrollTo(0,0)');p.screenshot(path=str(out/'08-table-3-construction.jpg'),type='jpeg',quality=84,full_page=True)
   print('PASS double tap création/groupe répété, contrôle quantité et nombre, trois lignes de table construites',flush=True)
  assert not errors,errors;print('CAPTURE',id,tm,q['data']['a'],q['data']['b'],flush=True);p.close()
 br.close()
s.shutdown()
