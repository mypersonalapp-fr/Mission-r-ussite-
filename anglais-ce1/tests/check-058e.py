"""MR-ANG-058E real browser with fictitious profile, mocked speech/micro."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette parole fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058b-v1":{"courses":{"test":{"mastered":True}}},"mr-ang-ce1-058c-v1":{"lessons":{"test":{"mastered":True}},"words":{}},"mr-ang-ce1-058d-v1":{"courses":{"test":{"mastered":True}}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__voices=[];window.__sp=[];window.__tracks=0;window.__mic=false;window.__revoked=0;window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__sp.push({lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{if(!window.__mic)throw Error('denied');return {getTracks:()=>[{stop(){window.__tracks++}}]}}}});window.MediaRecorder=class{constructor(){this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['mock'],{type:'audio/webm'})});this.onstop?.()}};let revoke=URL.revokeObjectURL;URL.revokeObjectURL=function(v){window.__revoked++;return revoke.call(URL,v)};""")
 p.set_default_timeout(15000);p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 for _ in range(5):
  if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
  else:break
 click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert all(p.locator(f'[data-ang058{x}]').count()==1 for x in ['b','c','d']);assert p.locator('[data-cga]').count()==5
 click('[data-ang058e]');assert p.locator('[data-world]').count()==8
 click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course]:disabled').count()==p.locator('[data-course]').count();click('#e-back');click('[data-track="S"]');click('[data-world="0"]');click('[data-course="058E-02-S"]');click('#e-guided')
 assert p.locator('#e-spoken').is_disabled();click('#e-listen');assert 'indisponible' in p.locator('#e-status').inner_text();assert p.locator('#e-spoken').is_disabled()
 p.evaluate("window.__voices=[{lang:'en-GB',name:'test'}]");click('[data-rate="0.75"]');click('#e-listen');p.locator('#e-status').get_by_text('Écoute terminée.').wait_for();assert p.evaluate("window.__sp[0].lang==='en-GB'&&window.__sp[0].rate===.75")
 click('#e-rec');p.locator('#e-micstatus').get_by_text('refusé',exact=False).wait_for();click('#e-nomic');click('#e-spoken');assert p.locator('#e-next').is_enabled();click('#e-next');assert 'Repeat' in p.locator('.e-count').inner_text()
 click('#e-back');click('#e-test')
 def adultread():
  p.locator('details summary').last.click();click('#e-adultread')
 def observe(out):
  assert p.locator('#e-next').is_disabled();adultread();click('#e-spoken');assert p.locator('[data-dim]').count()==6 and p.locator('#e-next').is_disabled()
  for x in p.locator('[data-dim]').all():x.select_option('observed')
  if out=='review':p.locator('[data-dim="2"]').select_option('review')
  p.locator('#e-confirm').check();p.locator('#e-outcome').select_option(out)
  if out=='achieved':
   p.locator('[data-dim="0"]').select_option('na');assert p.locator('#e-next').is_disabled();p.locator('[data-dim="0"]').select_option('observed')
  assert p.locator('#e-next').is_enabled();click('#e-next')
 for i in range(5):observe('review' if i==0 else 'achieved')
 assert 'À consolider' in p.locator('#ang058e h1').inner_text();assert not p.evaluate("save[MRANG058E.key].courses['058E-02-S'].mastered");click('#e-return');assert p.locator('#e-test').is_disabled();click('#e-remedy');assert 'Reviens au mot et à son sens' in p.locator('#ang058e').inner_text()
 for i in range(5):adultread();click('#e-spoken');click('#e-next')
 click('#e-return');assert p.locator('#e-test').is_enabled();click('#e-test')
 for i in range(5):observe('achieved')
 assert 'Objectif attesté' in p.locator('#ang058e h1').inner_text() and '%' not in p.locator('#ang058e').inner_text()
 assert p.evaluate("save[MRANG058E.key].courses['058E-02-S'].mastered && save[MRANG058E.key].courses['058E-02-S'].history.map(x=>x.bank).join(',')==='0,1'")
 click('#e-return');click('#e-back');click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course="058E-02-A"]').is_enabled();assert p.locator('[data-course="058E-01-A"]').is_disabled();click('#e-back');click('[data-track="S"]');click('[data-world="7"]');click('[data-course="058E-43-S"]');click('#e-guided')
 p.evaluate('window.__mic=true');click('#e-rec');p.locator('#e-micstatus').get_by_text('Enregistrement local',exact=False).wait_for();click('#e-stop');p.locator('#e-audio').wait_for(state='visible');assert p.locator('#e-audio').get_attribute('src').startswith('blob:');click('#e-delete');assert p.locator('#e-audio').is_hidden() and p.evaluate('window.__revoked>0 && window.__tracks>0')
 click('#e-rec');p.locator('#e-micstatus').get_by_text('Enregistrement local',exact=False).wait_for();before=p.evaluate('window.__tracks');click('#e-back');assert p.evaluate('window.__tracks')>before
 click('#e-back');click('[data-course="058E-42-S"]');click('#e-test');assert p.locator('.e-scene').count()==0 and p.locator('details summary').count()==1
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058b-v1'].courses.test.mastered && save['mr-ang-ce1-058c-v1'].lessons.test.mastered && save['mr-ang-ce1-058d-v1'].courses.test.mastered")
 assert not p.evaluate("JSON.stringify(save[MRANG058E.key]).includes('blob:')");assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
 p.reload(wait_until='domcontentloaded');p.wait_for_function("typeof save!=='undefined' && !!save['mr-ang-ce1-058e-v1']");assert p.evaluate("save[MRANG058E.key].courses['058E-02-S'].mastered")
 p.close();print(f'PASS {w}px : 8 univers, accès historiques, avancé verrouillé/débloqué, audio indisponible, débit GB simulé, micro refusé/optionnel, six dimensions, refus sans attestation, échec/remédiation/banque nouvelle, aucune note de parole, réécoute Blob et effacement, arrêt pistes à navigation, absence image 42, reprise et acquis protégés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,428').split(',')):test(br,w)
  br.close()
finally:sv.shutdown()
