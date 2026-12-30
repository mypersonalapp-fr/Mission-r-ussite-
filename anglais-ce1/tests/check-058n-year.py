"""Full-year UI simulation with fictional profiles, no progress injection.
Uses actual annual menu buttons and actual exercise input/click/change events.
Speech delivery and adult observations are simulated, not language proficiency.
"""
import json,os,threading,functools,datetime
from urllib.parse import urlparse
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass

profile=os.environ.get('MR_PROFILE','A')
dates=['2026-09-10','2026-11-18','2027-01-21','2027-03-19','2027-06-15']
driver=(Path(__file__).parent/'annual-058n-ui.js').read_text()
report={'profile':profile,'levels':[],'errors':[],'periods':[],'diagnostic':None,'layout':[],'speech':'fixture','adult':'simulated'}
out=Path(os.environ.get('MR_REPORT',f'/tmp/mr058n-{profile}.json'))
resume=bool(os.environ.get('MR_RESUME') and out.exists() and out.with_suffix('.storage.json').exists())
storage=out.with_suffix('.storage.json') if resume else None
port=0
if resume:
 report=json.loads(out.read_text());prior=json.loads(storage.read_text())
 origin=next((x['origin'] for x in prior.get('origins',[]) if x['origin'].startswith('http://127.0.0.1:')),None)
 assert origin,'Missing local browser origin in actual saved checkpoint'
 port=urlparse(origin).port
class Server(ThreadingHTTPServer):
 allow_reuse_address=True
 request_queue_size=128
server=Server(('127.0.0.1',port),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
def flush():
 tmp=out.with_suffix('.tmp');tmp.write_text(json.dumps(report,ensure_ascii=False,indent=2));tmp.replace(out)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
 context=br.new_context(viewport={'width':390,'height':926},has_touch=True,is_mobile=True,storage_state=str(storage) if resume else None)
 p=context.new_page()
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
 inventory=p.evaluate('MR058N_UI.inventory')
 assert len(inventory)==809
 if not resume:
  assert not save_status()
  report['diagnostic']=p.evaluate("([pr])=>MR058N_UI.assessment('diag',0,'S',pr)",[profile])
 else:
  completed=set(save_status())
  report['levels']=[x for x in report['levels'] if x.get('id') in completed]
  assert report['diagnostic'] is not None
 print('START',profile,'restored',len(save_status()),flush=True)
 flush()
 for period,date in enumerate(dates,1):
  required_tracks=['S','A'] if profile=='C' else ['S']
  existing_daily=any(x.get('period')==period and x.get('completed') for x in report.get('daily',[]))
  existing_review=period==1 or any(x.get('period')==period and x.get('answers',0)>0 for x in report.get('reviews',[]))
  existing_bilans=all(any(x['period']==period and x['track']==t and x['result'].get('passed') for x in report['periods']) for t in required_tracks)
  if resume and existing_daily and existing_review and existing_bilans and all(c['id'] in completed for c in inventory if c['period']==period and c['track'] in required_tracks):
   print(profile,'period',period,'checkpoint complete; preserved',flush=True);continue
  p.evaluate("(d)=>window.__date=d+'T12:00:00'",date)
  if not os.environ.get('MR_SMOKE') and not os.environ.get('MR_MAX'):
   try:
    p.evaluate("()=>{MRANG058L.open();MR058N_UI.click('#l-day')}")
    if period>1 and not resume:assert 'Reprise douce' in p.locator('#ang058l').inner_text()
    p.evaluate("()=>{if(document.querySelector('#l-start'))MR058N_UI.click('#l-start');for(let i=0;i<5&&document.querySelector('#l-step');i++)MR058N_UI.click('#l-step')}")
    report.setdefault('daily',[]).append({'period':period,'completed':True})
    if period>1 and not (resume and existing_review):
     p.evaluate("()=>{MRANG058L.open();MR058N_UI.click('#l-review');MR058N_UI.click('#l-words')}")
     due=p.locator('.vc-count').inner_text()
     p.evaluate("()=>MR058N_UI.click('#vc-review-now')")
     count=p.evaluate("""()=>{let u=MR058N_UI,n=0;while(document.querySelector('[data-answer]')&&n<10){let audio=document.querySelector('#vc-adult-text').textContent,w=MRANG058C_DATA.flatMap(l=>l.words).find(x=>x.en===audio);if(!w)throw Error('Mot de révision absent '+audio);u.click('details summary');u.click('#vc-adult-q');let e=[...document.querySelectorAll('[data-answer]')].find(x=>x.textContent===w.fr);if(!e)throw Error('Réponse de révision absente');u.click(e);u.click('#vc-continue');n++;}return n}""")
     report.setdefault('reviews',[]).append({'period':period,'before':due,'answers':count})
   except Exception as e:report['errors'].append({'period':period,'scenario':'daily/reviews','error':str(e)[:800]})
  batch=[c for c in inventory if c['period']==period and (c['track']=='S' or profile=='C')]
  batch.sort(key=lambda c:(c['track']=='A',c['module'],c['number'],c['id']))
  if os.environ.get('MR_SMOKE'):batch=[next(c for c in batch if c['module']==m and c['track']=='S') for m in 'BCDEFGHIJK']
  for i,c in enumerate(batch):
   if resume and c['id'] in completed:continue
   if os.environ.get('MR_MAX') and len(report['levels'])>=int(os.environ['MR_MAX']):break
   fail=(c['module'] in 'BCGHI' and (i%9==0 if profile=='A' else i%37==0))
   try:
    result=p.evaluate("([c,pr,f])=>MR058N_UI.testLevel(c,pr,f)",[c,profile,fail])
    report['levels'].append(result)
   except Exception as e:
    report['errors'].append({'id':c['id'],'error':str(e)[:800],'screen':p.locator('main').last.inner_text()[:350]})
   if os.environ.get('MR_SMOKE') or (i+1)%10==0:print(profile,period,i+1,'/',len(batch),'validated',len(report['levels']),'errors',len(report['errors']),flush=True);report['mastered']=save_status();flush();p.context.storage_state(path=str(out.with_suffix('.storage.json')))
  if os.environ.get('MR_SMOKE') or os.environ.get('MR_MAX'):break
  for track in (['S','A'] if profile=='C' else ['S']):
   try:
    if resume and any(x['period']==period and x['track']==track and x['result'].get('passed') for x in report['periods']):continue
    fail=profile=='A' or (profile=='B' and period==2) or (profile=='C' and track=='A' and period==3)
    r=p.evaluate("([p,t,f])=>MR058N_UI.assessment('check',p,t,f)",[period,track,fail])
    if fail:
     assert not r['passed'] and r['pending']
     r=p.evaluate("([p,t])=>MR058N_UI.assessment('check',p,t,false)",[period,track])
     assert not r['pending']
     r=p.evaluate("([p,t])=>MR058N_UI.assessment('check',p,t,false)",[period,track])
    assert r['passed']
    report['periods'].append({'period':period,'track':track,'testedFailure':fail,'result':r})
   except Exception as e:report['errors'].append({'period':period,'track':track,'error':str(e)[:800]})
  actual=save_status();report['mastered']=actual;flush();p.context.storage_state(path=str(out.with_suffix('.storage.json')))
  p.evaluate("MRANG058L.open()")
  p.locator('#l-parent').click()
  p.screenshot(path=f'/tmp/mr058n-{profile}-p{period}.png')
  # A real page reload, then verify every recorded mastery remained intact.
  enter();assert set(actual)==set(save_status()),'reloaded saves differ'
 report['mastered']=save_status();report['pageerrors']=errors;report['counts']={'levelActions':sum(x.get('actions',0) for x in report['levels']),'levelQuestions':sum(x.get('questions',0) for x in report['levels'])};flush()
 print(profile,'FINAL',len(report['mastered']),len(report['errors']),report['periods'],flush=True)
 br.close()
