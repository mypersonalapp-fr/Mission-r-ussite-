"""MR-ANG-058F real browser, fictional profile; simulated voice & microphone."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette dialogue fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058b-v1":{"courses":{"test":{"mastered":True}}},"mr-ang-ce1-058c-v1":{"lessons":{"test":{"mastered":True}},"words":{}},"mr-ang-ce1-058d-v1":{"courses":{"test":{"mastered":True}}},"mr-ang-ce1-058e-v1":{"courses":{"test":{"mastered":True}}}}
def test(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__voices=[];window.__sp=[];window.__mic=false;window.__stop=0;window.__revoked=0;window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.__voices,cancel(){},speak(u){window.__sp.push({text:u.text,lang:u.lang,voice:u.voice?.name,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{if(!window.__mic)throw Error('denied');return {getTracks:()=>[{stop(){window.__stop++}}]}}}});window.MediaRecorder=class{constructor(){this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['mock'],{type:'audio/webm'})});this.onstop?.()}};let revoke=URL.revokeObjectURL;URL.revokeObjectURL=function(v){window.__revoked++;return revoke.call(URL,v)};""")
 p.set_default_timeout(15000);p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 def adult():
  p.locator('details summary').first.click();text=p.locator('details p').first.inner_text();click('#f-adultread');return text
 def reply(i):
  adult();click('#f-spoken');click(f'[data-intent="{i}"]')
 def finish():
  adult();click('#f-complete')
 def observe(out):
  assert p.locator('#f-observe-next').is_disabled()
  for s in p.locator('[data-dim]').all():s.select_option('observed')
  if out=='review':p.locator('[data-dim="2"]').select_option('review')
  p.locator('#f-confirm').check();p.locator('#f-outcome').select_option(out)
  if out=='achieved':
   p.locator('[data-dim="1"]').select_option('na');assert p.locator('#f-observe-next').is_disabled();p.locator('[data-dim="1"]').select_option('observed')
  click('#f-observe-next')
 for _ in range(5):
  if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
  else:break
 click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click();assert all(p.locator(f'[data-ang058{x}]').count()==1 for x in ['b','c','d','e']);assert p.locator('[data-cga]').count()==5
 click('[data-ang058f]');assert p.locator('[data-world]').count()==12
 click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course]:disabled').count()==p.locator('[data-course]').count();click('#f-back');click('[data-track="S"]');click('[data-world="0"]');click('[data-course="058F-01-S"]');assert p.locator('[data-mode]').count()==6
 click('#f-practice');assert p.locator('[data-intent]:disabled').count()==3;click('#f-listen');assert 'indisponible' in p.locator('#f-status').inner_text()
 p.evaluate("window.__voices=[{lang:'en-GB',name:'GB 1'},{lang:'en-GB',name:'GB 2'}]");click('[data-rate="0.75"]');click('#f-listen');p.locator('#f-status').get_by_text('Écoute terminée.').wait_for();click('[data-model="0"]');p.locator('#f-status').get_by_text('Écoute terminée.').wait_for();assert p.evaluate("window.__sp.some(x=>x.voice==='GB 1'&&x.rate===.75)&&window.__sp.some(x=>x.voice==='GB 2')")
 click('#f-rec');p.locator('#f-micstatus').get_by_text('refusé',exact=False).wait_for();click('#f-nomic');click('#f-spoken');click('[data-intent="1"]');assert p.locator('[data-intent]').all_text_contents()==['Proposer une activité','Demander de l’aide','Reporter poliment'];first=adult();assert 'What would you like to do now?' in first
 p.evaluate('window.__mic=true');click('#f-rec');p.locator('#f-micstatus').get_by_text('Enregistrement local',exact=False).wait_for();click('#f-stop');p.locator('#f-audio').wait_for(state='visible');assert p.locator('#f-audio').get_attribute('src').startswith('blob:');click('#f-delete');assert p.locator('#f-audio').is_hidden() and p.evaluate('window.__revoked>0')
 click('#f-rec');p.locator('#f-micstatus').get_by_text('Enregistrement local',exact=False).wait_for();n=p.evaluate('window.__stop');click('#f-spoken');click('[data-intent="1"]');assert p.evaluate('window.__stop')>n
 click('#f-back');click('#f-practice');reply(2);assert p.locator('[data-intent]').all_text_contents()==['Dire que cela me plaît','Exprimer un doute','Exprimer un avis différent'];second=adult();assert second!=first and 'How do you feel about that?' in second
 click('#f-back');click('[data-mode="invert"]');click('#f-practice');assert p.locator('#f-intro-next').is_visible();click('#f-spoken');click('#f-intro-next');assert p.locator('#f-listen').is_visible();click('#f-back')
 click('[data-mode="free"]');click('#f-test');assert p.locator('[data-model]').count()==0
 for i in range(3):reply(i%3);reply(i%3);finish();observe('review' if i==0 else 'achieved')
 assert 'À consolider' in p.locator('#ang058f h1').inner_text();click('#f-return');assert p.locator('#f-test').is_disabled();click('#f-remedy');assert 'Écoute le tour' in p.locator('#ang058f').inner_text()
 for i in range(2):reply(0);reply(1);finish()
 click('#f-return');click('#f-test')
 for i in range(3):reply(i%3);reply((i+1)%3);finish();observe('achieved')
 assert p.evaluate("save[MRANG058F.key].courses['058F-01-S'].mastered && save[MRANG058F.key].courses['058F-01-S'].history.map(x=>x.bank).join(',')==='0,1'")
 click('#f-return');click('#f-back');click('[data-track="A"]');click('[data-world="0"]');assert p.locator('[data-course="058F-01-A"]').is_enabled() and p.locator('[data-course="058F-02-A"]').is_disabled();click('[data-course="058F-01-A"]');click('[data-mode="challenge"]');click('#f-practice')
 reply(1);reply(1);third=adult();assert 'missing' in third;click('#f-spoken');click('[data-intent="0"]');reply(0);assert 'Tour 9' in p.locator('.f-count').inner_text()
 assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058b-v1'].courses.test.mastered && save['mr-ang-ce1-058c-v1'].lessons.test.mastered && save['mr-ang-ce1-058d-v1'].courses.test.mastered && save['mr-ang-ce1-058e-v1'].courses.test.mastered")
 assert not p.evaluate("JSON.stringify(save[MRANG058F.key]).includes('blob:')");assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errs,errs
 p.reload(wait_until='domcontentloaded');p.wait_for_function("typeof save!=='undefined' && !!save['mr-ang-ce1-058f-v1']");assert p.evaluate("save[MRANG058F.key].courses['058F-01-S'].mastered")
 p.close();print(f'PASS {w}px : 12 univers, anciens accès, six modes, embranchements et réponses distinctes, libre sans modèle, inversion, 9 tours avancés, audio GB 2 voix simulées, micro refusé/relecture/effacement/pistes, observation adulte, échec-remédiation-banque neuve, sauvegarde et acquis protégés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,428').split(',')):test(br,w)
  br.close()
finally:sv.shutdown()
