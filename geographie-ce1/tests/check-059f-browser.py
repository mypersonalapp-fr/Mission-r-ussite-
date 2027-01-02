#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('geo-fixture')){localStorage.setItem('geo-fixture','1');const p=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A'),p('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-world-passport-v1':{schema:1,countries:{FR:{flag:true,english:{S:true}}}},'mr-geo-ce1-059a-v1':{schema:1,units:{A01:{S:{best:9}}},attempt:null},'mr-geo-ce1-059b-v1':{schema:1,visits:{FR:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059c-v1':{schema:1,visits:{C08:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059d-v1':{schema:1,visits:{D01:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059e-v1':{schema:1,visits:{E01:true},groups:{},evidence:{},attempt:null}}));}"""
out={'frames':0,'visitsOpened':0,'answers':0,'pageErrors':[],'failedAssets':[],'profiles':2,'routesSolved':0,'visualAnswers':0}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRGEO059F")
  def enter():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Géographie').click();p.locator('[data-geo059]').click();p.locator('[data-geo-module="F"]').click();p.locator('[data-geo-f-group]').first.wait_for()
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mrgeo059 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  load();enter();assert p.evaluate("!MRGEO_HOST.state()['mr-geo-ce1-059f-v1']")
  for scheme in ['dark','light']:
   p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
   for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/geo059f-menu.png',full_page=True)
  seen=set()
  for gid in ['F01','F02','F03','F04']:
   click('[data-geo-f-group="'+gid+'"]');assert p.locator('#geo-f-advanced').count()==0;fit()
   ids=p.locator('[data-geo-f-visit]').evaluate_all('e=>e.map(x=>x.dataset.geoFVisit)')
   for vid in ids:
    click('[data-geo-f-visit="'+vid+'"]')
    v=p.evaluate('id=>MRGEO059F_DATA.visits.find(v=>v.id===id)',vid)
    assert p.locator('#mrgeo059 h1').inner_text()==v['title'] and p.locator('.geo-f-visual svg').count()==1
    assert p.locator('.geo-f-visual').get_attribute('aria-label')==v['description']
    assert p.locator('a').filter(has_text='Source pédagogique officielle').get_attribute('href')==v['source'];fit();seen.add(vid)
    if vid=='F15':
     p.evaluate("document.documentElement.dataset.theme='dark'");p.screenshot(path='/tmp/geo059f-orientation.png',full_page=True)
     for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
     p.set_viewport_size({'width':390,'height':844})
    click('#geo-f-seen');click('#geo-f-back')
   click('#geo-f-school')
   for t in ['S','A']:
    if t=='A':click('#geo-f-group');click('#geo-f-advanced')
    for i in range(10):
     idx=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].attempt,g=MRGEO059F_DATA.groups.find(x=>x.id===a.id),q=MRGEO059F.questions(g,a.track)[a.order[a.answers.length]];return MRGEO059F.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}""")
     visual=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].attempt,g=MRGEO059F_DATA.groups.find(x=>x.id===a.id);return MRGEO059F.questions(g,a.track)[a.order[a.answers.length]].observe}""")
     assert p.locator('.geo-f-visual svg').count()==int(visual)
     if visual:out['visualAnswers']+=1;fit()
     wrong=i==0 and gid=='F04';click('[data-geo-f-answer="'+str((idx+1)%3 if wrong else idx)+'"]');assert p.locator('#mrgeo059 h1').inner_text()==('On apprend ensemble' if wrong else 'Bravo !');click('#geo-f-continue');out['answers']+=1
     if gid=='F01' and t=='S' and i==3:load();enter();click('#geo-f-resume');assert '5 / 10' in p.locator('#mrgeo059 header').inner_text()
    assert p.locator('#mrgeo059 h2').inner_text()==('9 / 10' if gid=='F04' else '10 / 10')
   click('#geo-f-group');click('#geo-f-back')
  click('#geo-f-workshop')
  for rid,code in [('R01','EENN'),('R02','NEEES'),('R03','NNNNEEEE')]:
   click('[data-geo-f-route="'+rid+'"]');fit()
   # rejected moves do not modify the saved state or the position
   before=p.evaluate("JSON.stringify(MRGEO_HOST.state()['mr-geo-ce1-059f-v1'])")
   invalid='O' if rid!='R02' else 'E'
   click('[data-geo-f-way="'+invalid+'"]');assert 'fermé' in p.locator('#geo-f-route-alert').inner_text()
   assert p.evaluate("JSON.stringify(MRGEO_HOST.state()['mr-geo-ce1-059f-v1'])")==before
   click('[data-geo-f-way="'+code[0]+'"]');assert '1 déplacement' in p.locator('.geo-f-status').inner_text()
   click('#geo-f-undo');assert '0 déplacement' in p.locator('.geo-f-status').inner_text()
   for i,way in enumerate(code):
    click('[data-geo-f-way="'+way+'"]')
    if rid=='R02' and i==1:
     load();enter();click('#geo-f-workshop');click('[data-geo-f-route="R02"]');assert '2 déplacements' in p.locator('.geo-f-status').inner_text()
     p.screenshot(path='/tmp/geo059f-route.png',full_page=True)
     for theme in ['light','dark']:
      p.evaluate('s=>document.documentElement.dataset.theme=s',theme)
      for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
     p.set_viewport_size({'width':390,'height':844})
   assert 'Bravo' in p.locator('.geo-f-status').inner_text()
   assert p.evaluate("id=>MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].routes[id].best",rid)==len(code)
   out['routesSolved']+=1
   if rid=='R01':
    click('#geo-f-reset');assert '0 déplacement' in p.locator('.geo-f-status').inner_text()
    assert p.evaluate("MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].routes.R01.best")==4
    click('#geo-f-back')
   else:click('#geo-f-finish')
  click('#geo-f-back')
  out['visitsOpened']=len(seen);assert len(seen)==20
  assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>MRGEO_HOST.state()[k]===v)&&MRGEO_HOST.state()['mr-esp-ce1-062l-v1'].fixture===99&&MRGEO_HOST.state()['mr-world-passport-v1'].countries.FR.english.S&&MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].units.A01.S.best===9&&MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].visits.FR&&MRGEO_HOST.state()['mr-geo-ce1-059c-v1'].visits.C08&&MRGEO_HOST.state()['mr-geo-ce1-059d-v1'].visits.D01&&MRGEO_HOST.state()['mr-geo-ce1-059e-v1'].visits.E01")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");enter();assert p.evaluate("!MRGEO_HOST.state()['mr-geo-ce1-059f-v1']&&MRGEO_HOST.state().fixtureMath===9")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert p.evaluate("Object.keys(MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].groups).length===4&&Object.keys(MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].visits).length===20&&MRGEO_HOST.state()['mr-geo-ce1-059f-v1'].routes.R03.best===8")
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out,ensure_ascii=False));c.close();b.close()
finally:s.shutdown()
