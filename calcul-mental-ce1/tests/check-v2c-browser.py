"""V2-C : vrai centre, méthodes libres, séances, tables et défis."""
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!localStorage.getItem('mtvc-fixture')){localStorage.setItem('mtvc-fixture','1');const prof=id=>({id,name:'Fictif '+id,av:'rico',lvl:id==='CP'?'CP':'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[prof('A'),prof('B'),prof('CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},CP:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-geo-ce1-059j-v1':{fixture:1},'mr_math_056b_v1':{courses:{'m056f-01-s':{certified:true,certifiedAt:123,history:[{status:'passed',ended:123,contentVersion:'mental-056f-1-b0'}]}}},'mr_mental056f_v1':{skills:{},best:{'m056f-35-s':4}}}));}"""
H="""window.QA={a:()=>MRMENTALV2_PRACTICE_DATA.state(save).active,solve:(bad=false)=>{let a=QA.a(),q=a.questions[a.i],C=s=>document.querySelector(s).click();if(q.kind==='choice'||q.kind==='strategy'){let o=q.kind==='strategy'?q.data.accepted[0]:q.expected;let i=q.data.options.indexOf(o);C('[data-mtv-option="'+(bad?(i+1)%q.data.options.length:i)+'"]')}if(q.kind!=='choice'){let e=document.querySelector('#mtv-p-input');e.value=String(q.expected+(bad?1:0));e.dispatchEvent(new Event('input',{bubbles:true}))}C('#mtv-p-check')}}"""
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);errs=[];missing=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:missing.append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():
   p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRMENTALV2_PRACTICE");p.evaluate(H)
  def click(sel):p.evaluate("s=>{let e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);e.click()}",sel)
  def center():p.evaluate('GO.f()')
  count=0;frames=0
  def fit():
   global frames
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mr-mental-v2 button,#mr-mental-v2 input')].filter(e=>e.getClientRects().length&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;frames+=1
  def widths():
   for scheme in ['dark','light']:
    p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
    for w in [320,375,390,428,768,1024]:p.set_viewport_size({'width':w,'height':844});fit()
   p.set_viewport_size({'width':390,'height':844})
  def series(wrong=-1,aid=-1):
   global count
   for i in range(10):
    fit()
    if i==aid:click('#mtv-p-help summary')
    p.evaluate('bad=>QA.solve(bad)',i==wrong)
    p.wait_for_selector('#mtv-p-next');r=p.evaluate('QA.a().results[QA.a().i]');assert r['correct']==(i!=wrong) and r['firstCorrect']==(i not in [wrong,aid]),r
    click('#mtv-p-next');count+=1
   assert p.locator('.mtv-result').count()==1
  load();center();assert p.evaluate('!Object.hasOwn(save,MRMENTALV2_PRACTICE_DATA.KEY)');widths()
  p.screenshot(path='/tmp/mtvc-center.png')
  # All 74 free method routes, including locked certifications.
  for g in p.evaluate('MRMENTALV2.groups'):
   center();click('[data-mtv-group="'+g['id']+'"]')
   for t in ['s','a']:
    click('[data-mtv-track="'+t+'"]')
    for k in g['skills']:
     click('[data-mtv-level="m056f-'+f'{k:02}-'+t+'"]');click('#mtv-method');fit();click('#mtv-method-next');fit()
     if k==27 and t=='s':widths();p.screenshot(path='/tmp/mtvc-method.png',full_page=True)
     click('#mtv-back');click('#mtv-back')
  assert p.evaluate('!Object.hasOwn(save,MRMENTALV2_PRACTICE_DATA.KEY)')
  center();click('#mtv-day');click('[data-mtv-key="7"]');assert p.locator('#mtv-p-input').input_value()=='7';click('[data-mtv-key="8"]');click('[data-mtv-key="⌫"]');assert p.locator('#mtv-p-input').input_value()=='7';prior=p.evaluate('JSON.stringify(QA.a())')
  load();center();click('#mtv-practice');click('#mtv-p-resume');assert p.evaluate('JSON.stringify(QA.a())')==prior;assert p.locator('#mtv-p-input').input_value()=='7';series(0,1)
  assert p.evaluate('QA.a().result.score')==8
  center();click('#mtv-practice');click('#mtv-p-tables')
  for n in range(11):
   click('[data-mtv-table="'+str(n)+'"]')
   if n==6:widths();p.screenshot(path='/tmp/mtvc-table.png',full_page=True)
   series();click('#mtv-back');click('#mtv-p-tables')
  # Optional elapsed time, stop without record, and expiry after re-opening.
  center();click('#mtv-practice');click('#mtv-p-challenges');click('[data-mtv-challenge="addition"]');p.evaluate('QA.solve()');assert p.locator('#mtv-p-help').count()==0;assert p.evaluate('QA.a().i')==1;click('#mtv-p-stop');assert p.evaluate("!MRMENTALV2_PRACTICE_DATA.state(save).best.addition")
  center();click('#mtv-practice');click('#mtv-p-challenges');click('[data-mtv-challenge="multiplication"]');p.evaluate('QA.solve()');p.evaluate("(()=>{let s=MRMENTALV2_PRACTICE_DATA.state(save);MRMENTALV2_PRACTICE_DATA.put(save,{...s,active:{...s.active,deadline:Date.now()-1}})})()")
  load();center();click('#mtv-practice');click('#mtv-p-resume');assert p.locator('.mtv-result').count()==1 and p.evaluate("MRMENTALV2_PRACTICE_DATA.state(save).best.multiplication.score") == 1
  center();click('#mtv-practice');click('#mtv-p-challenges');click('[data-mtv-challenge="procedures"]');assert p.evaluate('QA.a().deadline-QA.a().started')==180000;p.evaluate('QA.solve()');click('#mtv-p-stop')
  center();click('[data-mtv-group="strategie"]');click('[data-mtv-level="m056f-24-s"]');click('#mtv-learn-free');series()
  assert p.evaluate("save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&save['mr-esp-ce1-062l-v1'].fixture===99&&save['mr-geo-ce1-059j-v1'].fixture===1&&MRMATH056B.peek(save,'m056f-01-s').certifiedAt===123&&save['mr_mental056f_v1'].best['m056f-35-s']===4")
  center();click('#mtv-day');p.locator('#mtv-p-input').fill('2');prior=p.evaluate('JSON.stringify(QA.a())')
  def switch(id):
   p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="'+id+'"]').click();p.wait_for_function("id=>{try{return MRNIV.prof().name==='Fictif '+id}catch{return false}}",arg=id);p.evaluate(H)
  switch('B');center();click('#mtv-practice');assert p.locator('#mtv-p-resume').count()==0 and p.evaluate("!Object.hasOwn(save,MRMENTALV2_PRACTICE_DATA.KEY)&&save.fixtureMath===9")
  switch('CP');center();assert p.locator('#mr-mental-v2').count()==0
  switch('A');center();click('#mtv-practice');click('#mtv-p-resume');assert p.evaluate('JSON.stringify(QA.a())')==prior
  assert not errs,errs;assert not missing,missing
  print(f'PASS 74 méthodes × 2 exemples, {count} réponses, {frames} contrôles d’écran, 3 défis, reprise et 3 profils')
  c.close();b.close()
finally:s.shutdown()
