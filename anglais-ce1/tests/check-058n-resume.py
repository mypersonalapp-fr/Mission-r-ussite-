"""Full-year UI simulation with fictional profiles, no progress injection.
Uses actual annual menu buttons and actual exercise input/click/change events.
Speech delivery and adult observations are simulated, not language proficiency.
"""
import json,os,threading,functools,datetime
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
profile=os.environ.get('MR_PROFILE','A')
dates=['2026-09-10','2026-11-18','2027-01-21','2027-03-19','2027-06-15']
driver=(Path(__file__).parent/'annual-058n-ui.js').read_text()
report={'profile':profile,'levels':[],'errors':[],'periods':[],'diagnostic':None,'layout':[],'speech':'fixture','adult':'simulated'}
out=Path(os.environ.get('MR_REPORT',f'/tmp/mr058n-{profile}.json'))
def flush():out.write_text(json.dumps(report,ensure_ascii=False,indent=2))
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 p=br.new_page(viewport={'width':390,'height':926},has_touch=True,is_mobile=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 pf={'cur':'qa','list':[{'id':'qa','name':'Recette '+profile,'av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 # Only a synthetic account shell, no validation or progress keys.
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(pf))});")
 p.add_init_script("""window.__date='2026-09-10T12:00:00';const RealDate=Date;window.Date=class extends RealDate{constructor(...a){super(...(a.length?a:[window.__date]))}static now(){return new RealDate(window.__date).valueOf()}};window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-GB',name:'GB 1'},{lang:'en-GB',name:'GB 2'},{lang:'en-US',name:'US'}],cancel(){},speak(u){window.__spoken.push({text:u.text,lang:u.lang});queueMicrotask(()=>u.onend?.())}}});const realTimeout=window.setTimeout.bind(window);window.setTimeout=(f,delay,...args)=>realTimeout(f,[220,250].includes(delay)?0:delay,...args);""")
 p.on('dialog',lambda d:d.accept())
 def enter(first=False):
  p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=120000)
  for _ in range(5):
   b=p.get_by_role('button',name='Continuer',exact=True)
   if b.count():b.first.click(timeout=30000)
   else:break
  p.locator('[data-sub="k"]').first.click(timeout=30000)
  p.locator('[data-cg]').filter(has_text='Anglais').first.click()
  p.locator('[data-ang058l]').click()
  p.evaluate(driver)
 def save_status():return p.evaluate("()=>MR058N_UI.inventory.filter(c=>MRANG058L_DATA.progress(save,c).mastered).map(c=>c.id)")
 enter()

 # A fictional learner tries a real phonetics level. No score or state is inserted.
 def b_progress():
  return p.evaluate("()=>MRANG058L_DATA.progress(save,MR058N_UI.inventory.find(c=>c.id==='058B-07-S'))")
 c=p.evaluate("MR058N_UI.inventory.find(c=>c.id==='058B-07-S')")
 p.evaluate("c=>{MR058N_UI.open(c);MR058N_UI.click('#ang-start')}",c)
 p.evaluate("async c=>{let q=MR058N_UI.data(c).banks[0];for(let i=0;i<3;i++)await MR058N_UI.solve(c,q[i],true)}",c)
 before=b_progress();assert before['draft']['p']==3 and before['draft']['answers']==[False]*3 and not before.get('mastered')
 enter()
 p.evaluate("c=>{MR058N_UI.open(c);MR058N_UI.click('#ang-start')}",c)
 assert '4 / 10' in p.locator('#ang058b .ang-sub').first.inner_text()
 p.evaluate("""async c=>{let d=MR058N_UI.data(c),u=MR058N_UI;for(let i=3;i<10;i++)await u.solve(c,d.banks[0][i],i<5);u.click('#ang-next');}""",c)
 assert b_progress()['history'][-1]['correct']==5 and not b_progress().get('mastered')
 for bank in (0,1,2):
  p.evaluate("""async ([c,b])=>{let u=MR058N_UI,d=u.data(c),p=MRANG058L_DATA.progress(save,c),miss=p.missed.map(i=>d.banks[b][i]);u.click('#ang-start');for(let i=0;i<5;i++)await u.solve(c,miss[i%miss.length],false,'remedy');if(b<2){u.click('#ang-start');for(let i=0;i<10;i++)await u.solve(c,d.banks[b+1][i],i<2);u.click('#ang-next')}}""",[c,bank])
  assert not b_progress().get('mastered')
 assert [h['correct'] for h in b_progress()['history']]==[5,8,8]
 p.evaluate("()=>{MR058N_UI.click('#ang-start');MR058N_UI.click('#ang-repeat')}")
 p.evaluate("async c=>{let u=MR058N_UI,d=u.data(c);for(let i=0;i<10;i++)await u.solve(c,d.banks[0][i],i===0)}",c)
 assert b_progress()['mastered'] and b_progress()['history'][-1]['correct']==9 and b_progress()['history'][-1]['recovery']
 print('PASS: reprise après 3 réponses, 5/10, deux 8/10, remédiations, reprise accompagnée 9/10, maîtrise enregistrée.',flush=True)
 # C: after an unsuccessful actual evaluation, five targeted activities before next bank.
 c=p.evaluate("MR058N_UI.inventory.find(c=>c.id==='058C-01-S-1')")
 r=p.evaluate("c=>MR058N_UI.testLevel(c,'A',true)",c);assert r['mastered'] and r['history']==2
 print('PASS: vocabulaire, remédiation ciblée et deuxième banque.',flush=True)
 # Layout of the actual annual interface at each requested width.
 for w in [320,375,390,428,768,1024,1280,1920]:
  p.set_viewport_size({'width':w,'height':926});p.evaluate('MRANG058L.open()')
  for route in ['home','periods','domain','levels']:
   if route=='periods':p.locator('#l-periods').click()
   if route=='domain':p.locator('#l-p3').click()
   if route=='levels':p.locator('#l-domB').click()
   fit=p.evaluate("()=>({doc:document.documentElement.scrollWidth<=innerWidth+1,part:document.querySelector('#ang058l').scrollWidth<=document.querySelector('#ang058l').clientWidth+1})")
   report['layout'].append({'width':w,'route':route,'fit':fit})
  if w==390:p.screenshot(path='/tmp/mr058n-layout.png')
 report['phonetics']=b_progress();report['vocabulary']=r;report['pageerrors']=errors;flush()
 print('LAYOUT',sum(all(x['fit'].values()) for x in report['layout']),'/',len(report['layout']),flush=True)
 br.close()
