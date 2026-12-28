"""Recette locale MR-VOYAGE. Données de test isolées dans un contexte navigateur."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent/'mr-ui-integrated-evidence';OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
def click(p,s):p.locator(s).first.click()
def wait(p,s):p.locator(s).first.wait_for()
def nav(p,k):click(p,f'#mvbar [data-mv-nav="{k}"]')
def profile(id,name,lvl):return {"id":id,"name":name,"av":"rico","lvl":lvl,"early":False,"pres":"m","tests":{},"rat":[]}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42}
profiles={"cur":"p1","list":[profile("p1","Recette", "CE1"),profile("p2","Autre enfant","CE1"),profile("p3","CP test","CP"),profile("p4","CE2 test","CE2")],"data":{"p2":{"g":json.dumps({"mathScore":13}),"r":"{}"},"p3":{"g":"{}","r":"{}"},"p4":{"g":"{}","r":"{}"}}}
def fresh(br,w):
 p=br.new_page(viewport={'width':w,'height':844},has_touch=True,is_mobile=w<600)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.on('dialog',lambda d:d.accept())
 p.add_init_script(f"""if(!localStorage.getItem('mr-prof')){{sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',{json.dumps(json.dumps(profiles))});localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});}}""")
 p.goto(URL,wait_until='load');wait(p,'.mv-shell')
 return p,errors
def fit(p,s):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),s
 if p.locator('#mvbar:visible').count():
  bar=p.locator('#mvbar').bounding_box();buttons=p.locator('#mvbar button').all();assert len(buttons)==5
  boxes=[x.bounding_box() for x in buttons];assert all(abs(x['y']-boxes[0]['y'])<1 for x in boxes) and all(boxes[i]['x']<boxes[i+1]['x'] for i in range(4)),boxes
  assert bar['x']<=1 and bar['width']>=p.evaluate('innerWidth')-2 and abs(bar['y']+bar['height']-p.evaluate('innerHeight'))<2,bar
  assert p.locator('#app .mr-context-back:visible').count()<=1
  assert p.locator('#app .mr-nav-home:visible').count()==0
  assert p.locator('#mvbar button span').evaluate_all("els=>els.every(x=>Number(getComputedStyle(x).opacity)===1)")
 for b in p.locator('.mv-shell button:visible,#mvbar.mv-bar button:visible,.mv-dialog button:visible,#app .mr-nav button:visible').all():
  box=b.bounding_box();assert box and box['height']>=43.9 and box['x']>=-1 and box['x']+box['width']<=p.evaluate('innerWidth')+1,(s,b.text_content(),box)
def check_theme(p,t):
 assert p.evaluate("document.documentElement.dataset.voyage")==t
 assert t in p.locator('.mv-scene').evaluate("(el)=>getComputedStyle(el).backgroundImage")
 assert p.locator('.mv-sprite').count()>0
 assert p.locator('.mv-sprite').evaluate_all("els=>els.every(x=>x.complete&&x.naturalWidth>0&&getComputedStyle(x).animationName==='none')")
def select_theme(p,t):
 click(p,'[data-mv="profile"]');wait(p,'#mv-dialog');click(p,f'[data-theme-choice="{t}"]');assert p.locator(f'[data-theme-choice="{t}"]').get_attribute('aria-pressed')=='true';fit(p,'profil');click(p,'#mv-dialog [aria-label="Fermer"]');check_theme(p,t)
def course(p,mode):
 nav(p,'journey');wait(p,'[data-mv="periods"]');click(p,'[data-mv="periods"]');wait(p,'[data-period="1"]');assert p.locator('#mr055h [data-period]').count()==5;assert p.locator('.mv-period-map').count()==1;fit(p,'carte')
 click(p,'[data-period="3"]');wait(p,'[data-domain="verbe"]');click(p,'[data-domain="verbe"]');click(p,f'[data-mode="{mode}"]');wait(p,'[data-unit="c:110"]');click(p,'[data-unit="c:110"]');wait(p,'#h-launch');fit(p,'cours')
 if mode=='s':
  click(p,'#h-launch');wait(p,'#mrfr-lesson');fit(p,'mini-leçon');wait(p,'#mr-annual-return');assert p.locator('#mrfr-back').is_hidden();click(p,'#mr-annual-return');wait(p,'[data-unit="c:110"]')
 else:
  # The real engine requires the school level first: no forced unlock.
  assert p.locator('#h-launch').is_disabled()
  click(p,'#h-detailback');wait(p,'[data-unit="c:110"]')
 nav(p,'home');wait(p,'.mv-shell')
def full(br,w):
 p,errors=fresh(br,w)
 for t in ['galaxie','iles','avion','terre-etoiles']:
  select_theme(p,t);fit(p,t)
  if w==390:p.screenshot(path=str(OUT/f'{t}-390.png'),full_page=False)
  nav(p,'subjects');wait(p,'[data-mv-page="subjects"]');fit(p,'matieres')
  nav(p,'home');wait(p,'[data-mv-page="home"]')
 course(p,'s');course(p,'a')
 if w==390:
  nav(p,'journey');click(p,'[data-mv="periods"]');wait(p,'.mv-period-map');p.screenshot(path=str(OUT/'carte-390.png'),full_page=False);nav(p,'home')
 assert p.evaluate('save.mathScore===42&&save.mrfr_val_s_0===1')
 # Existing subject menu and protected parent entry.
 nav(p,'journey');click(p,'[data-mv="math-periods"]');wait(p,'#mr056e');assert p.locator('[data-m6-period]').count()==5;fit(p,'maths');nav(p,'home');click(p,'[data-sub="m"]');click(p,'#mrch [data-go="m"]');wait(p,'#mr056e');fit(p,'maths par matières')
 nav(p,'parent');wait(p,'#mv-dialog');assert not p.locator('#mrn #pl-set:visible').count()
 p.locator('#mv-pin').fill('4862');p.locator('#mv-confirm').fill('4863');p.locator('.mv-adult input').check();click(p,'#mv-dialog [type="submit"]');assert 'correspondent' in p.locator('.mv-status').inner_text()
 p.locator('#mv-confirm').fill('4862');click(p,'#mv-dialog [type="submit"]');wait(p,'#pl-set');assert p.evaluate("!localStorage.getItem('mr-voyage-parent-pin-v1').includes('4862')")
 nav(p,'home');wait(p,'.mv-shell');nav(p,'parent');p.locator('#mv-pin').fill('9999');click(p,'#mv-dialog [type="submit"]');p.get_by_text('Code incorrect.',exact=True).wait_for();assert not p.locator('#mrn #pl-set:visible').count()
 p.locator('#mv-pin').fill('4862');click(p,'#mv-dialog [type="submit"]');wait(p,'#pl-set');nav(p,'home');wait(p,'.mv-shell')
 assert not errors,errors
 p.close();print('PASS',w,'4 univers, 2 parcours (avancé verrou existant), carte, contrôles tactiles, maths, parent',flush=True)
def switch_profile(p,id):
 click(p,'[data-mv="profile"]');click(p,'#mv-dialog [data-mv="profiles"]');wait(p,f'[data-pid="{id}"]');click(p,f'[data-pid="{id}"]');wait(p,'.mv-shell')
def unlocked_advanced(br):
 p,errors=fresh(br,390)
 p.evaluate("save.mrfr_val_s_110=1;persist()") # Simulates an existing acquisition in this isolated test context only.
 nav(p,'journey');click(p,'[data-mv="periods"]');click(p,'[data-period="3"]');click(p,'[data-domain="verbe"]');click(p,'[data-mode="a"]');click(p,'[data-unit="c:110"]')
 assert p.locator('#h-launch').is_enabled()
 click(p,'#h-launch');wait(p,'#mrfr-lesson');fit(p,'avancé leçon');assert p.locator('#mrfr-back').is_hidden() and p.locator('#mr-annual-return').is_visible()
 p.screenshot(path=str(OUT/'avance-lecon-390.png'),full_page=False)
 p.locator('#mrfr-start').scroll_into_view_if_needed();assert p.locator('#mrfr-start').bounding_box()['y']+p.locator('#mrfr-start').bounding_box()['height']<=p.locator('#mvbar').bounding_box()['y']+1
 click(p,'#mrfr-start');wait(p,'#mrfr-start');fit(p,'avancé application');p.screenshot(path=str(OUT/'avance-application-390.png'),full_page=False);click(p,'#mrfr-start');wait(p,'#mrfr-next');fit(p,'avancé exercice')
 p.screenshot(path=str(OUT/'avance-exercice-390.png'),full_page=False)
 click(p,'#mrfr-back');wait(p,'#mrfr-lesson');nav(p,'home');wait(p,'.mv-shell')
 assert p.evaluate('save.mrfr_val_s_110===1&&save.mathScore===42')
 assert not errors,errors
 p.close();print('PASS niveau avancé existant ouvert, mini-leçon, exemple guidé, exercice, retour et acquis',flush=True)
def resume_historical(br):
 p,errors=fresh(br,390)
 p.evaluate("save.last='cj-1';save['cj-1']=1;persist()") # Historical result in the isolated fixture.
 click(p,'[data-mv="resume"]');p.get_by_text('Le verbe et la conjugaison',exact=True).first.wait_for()
 assert p.locator('#mrfr-old,#mr55-legacy,#f-legacy,#o-legacy,#lec-new,#e-legacy').count()==0
 assert p.evaluate("!M.some(x=>x.id==='cj-1')&&save['cj-1']===1&&save.mathScore===42")
 nav(p,'home');nav(p,'stories');wait(p,'.lc');assert p.locator('#mvbar [data-mv-nav="stories"]').get_attribute('aria-current')=='page'
 nav(p,'home');wait(p,'.mv-shell');assert not errors,errors
 p.close();print('PASS reprise historique 057 via accueil, ancien acquis intact et Histoires actif',flush=True)
def isolated(br):
 p,errors=fresh(br,390);select_theme(p,'iles');switch_profile(p,'p2');check_theme(p,'galaxie');assert p.evaluate('save.mathScore===13');select_theme(p,'avion')
 switch_profile(p,'p1');check_theme(p,'iles');assert p.evaluate('save.mathScore===42&&save.mrfr_val_s_0===1')
 p.evaluate("sessionStorage.setItem('mr-skip','app')");p.reload();wait(p,'.mv-shell');check_theme(p,'iles')
 switch_profile(p,'p3');check_theme(p,'galaxie');click(p,'[data-sub="g"]');click(p,'#mrch [data-go="g"]');wait(p,'[data-nav-menu="g"]');assert 'CP' in p.locator('#app h1').inner_text();nav(p,'home')
 switch_profile(p,'p4');click(p,'[data-sub="g"]');click(p,'#mrch [data-go="g"]');wait(p,'[data-nav-menu="g"]');assert 'CE2' in p.locator('#app h1').inner_text();nav(p,'home')
 switch_profile(p,'p2');check_theme(p,'avion');assert p.evaluate('save.mathScore===13');assert not errors,errors
 p.close();print('PASS profils indépendants et reload, CP et CE2, acquis conservés',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,filter(None,os.environ.get('VOYAGE_WIDTHS','320,375,390,428,768,1024').split(','))):full(br,w)

  if os.environ.get('VOYAGE_RESUME_ONLY')!='1':isolated(br);unlocked_advanced(br)
  resume_historical(br);br.close()
finally:server.shutdown()
