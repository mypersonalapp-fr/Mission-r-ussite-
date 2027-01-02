#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('geo-fixture')){localStorage.setItem('geo-fixture','1');const p=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A'),p('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-world-passport-v1':{schema:1,countries:{FR:{flag:true,english:{S:true}}}},'mr-geo-ce1-059a-v1':{schema:1,units:{A01:{S:{best:9}}},attempt:null},'mr-geo-ce1-059b-v1':{schema:1,visits:{FR:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059c-v1':{schema:1,visits:{C08:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059d-v1':{schema:1,visits:{D01:true},groups:{D03:{S:{best:9}}},evidence:{},attempt:null},'mr-geo-ce1-059e-v1':{schema:1,visits:{E01:true},groups:{E01:{S:{best:9}}},evidence:{},attempt:null},'mr-geo-ce1-059f-v1':{schema:1,visits:{},groups:{F02:{S:{best:9}}},evidence:{},attempt:null,routes:{}},'mr-geo-ce1-059g-v1':{schema:1,visits:{G01:true},groups:{},evidence:{},attempt:null},'mr-geo-ce1-059h-v1':{schema:1,visits:{H01:true},groups:{},evidence:{},attempt:null}}));}"""
out={'frames':0,'routes':0,'answers':0,'pageErrors':[],'failedAssets':[],'profiles':2}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRGEO059J")
  def hub():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Géographie').click();p.locator('[data-geo059]').click()
  def enter():hub();click('#geo-year-entry')
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mrgeo059 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  def sizes():
   for scheme in ['dark','light']:
    p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
    for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
   p.set_viewport_size({'width':390,'height':844})
  def snap():return p.evaluate("JSON.stringify(save)")
  load();before=snap();hub();sizes();p.screenshot(path='/tmp/geo059j-hub.png',full_page=True);click('#geo-year-entry');sizes();p.screenshot(path='/tmp/geo059j-year.png',full_page=True);assert '0 / 5' in p.locator('.geo-summary').inner_text();assert snap()==before
  for period in ['P5','P1','P2','P3','P4']:
   click('[data-geo-j-period="'+period+'"]');assert p.locator('[data-geo-j-step]').count()==6;fit()
   if period=='P3':sizes();p.screenshot(path='/tmp/geo059j-p3.png',full_page=True)
   ids=p.locator('[data-geo-j-step]').evaluate_all('e=>e.map(x=>x.dataset.geoJStep)')
   for step in ids:
    click('[data-geo-j-step="'+step+'"]');code=step[0]
    assert p.locator('#geo-j-back').count()==0;fit()
    if code=='A':
     assert p.locator('#mrgeo059 h1').inner_text()==p.evaluate('id=>MRGEO059A_DATA.units.find(x=>x.id===id).title',step)
     click('#geo-back');click('#geo-back')
    elif code=='B':
     assert ('Étape '+str(int(step[1:]))) in p.locator('#mrgeo059 h1').inner_text()
     for _ in range(3):click('#geo-b-back')
    else:
     assert p.locator('#mrgeo059 h1').inner_text()==p.evaluate('id=>window["MRGEO059"+id[0]+"_DATA"].groups.find(x=>x.id===id).title',step)
     for _ in range(2):click('#geo-'+code.lower()+'-back')
    assert p.locator('#geo-j-back').count()==1;assert 'Période '+period[1:] in p.locator('#mrgeo059 h1').inner_text();out['routes']+=1
   click('#geo-j-back')
  assert out['routes']==30 and snap()==before
  # Complete one genuine F01 objective, with other three core observations supplied by fixture.
  click('[data-geo-j-period="P1"]');click('[data-geo-j-step="F01"]');click('#geo-f-school')
  for i in range(10):
   idx=p.evaluate("""()=>{const a=save['mr-geo-ce1-059f-v1'].attempt,g=MRGEO059F_DATA.groups.find(x=>x.id===a.id),q=MRGEO059F.questions(g,a.track)[a.order[a.answers.length]];return MRGEO059F.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}""")
   click('[data-geo-f-answer="'+str(idx)+'"]');click('#geo-f-continue');out['answers']+=1
  assert p.locator('#mrgeo059 h2').inner_text()=='10 / 10';click('#geo-f-group');click('#geo-f-back');click('#geo-f-back');assert '4 / 4' in p.locator('.geo-summary').inner_text()
  assert not p.evaluate("MRGEO059J.progress(save,MRGEO059J_DATA.periods[0]).validated")
  def solve(period,miss=0,reload=False):
   for i in range(10):
    idx=p.evaluate("""()=>{const a=save['mr-geo-ce1-059j-v1'].attempt,p=MRGEO059J_DATA.periods.find(x=>x.id===a.id),q=p.questions[a.order[a.answers.length]];return MRGEO059J.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}""")
    click('[data-geo-j-answer="'+str((idx+1)%3 if i<miss else idx)+'"]');click('#geo-j-continue');out['answers']+=1
    if reload and i==3:load();enter();click('#geo-j-resume');assert '5 / 10' in p.locator('#mrgeo059 header').inner_text()
   assert p.locator('#mrgeo059 h2').inner_text()==f'{10-miss} / 10';click('#geo-j-period')
  click('#geo-j-start');solve('P1',2,True);assert not p.evaluate("MRGEO059J.progress(save,MRGEO059J_DATA.periods[0]).validated")
  click('#geo-j-start');solve('P1',1);assert p.evaluate("MRGEO059J.progress(save,MRGEO059J_DATA.periods[0]).validated")
  click('#geo-j-back');assert '1 / 5' in p.locator('.geo-summary').inner_text()
  for period in ['P2','P3','P4','P5']:
   click('[data-geo-j-period="'+period+'"]');click('#geo-j-start');solve(period);assert not p.evaluate("id=>MRGEO059J.progress(save,MRGEO059J_DATA.periods.find(x=>x.id===id)).validated",period);click('#geo-j-back')
  assert p.evaluate("Object.keys(save['mr-geo-ce1-059j-v1'].bilans).length===5&&save['mr-geo-ce1-059j-v1'].bilans.P1.best===9")
  assert p.evaluate("save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&save['mr-esp-ce1-062l-v1'].fixture===99&&save['mr-world-passport-v1'].countries.FR.english.S&&save['mr-geo-ce1-059a-v1'].units.A01.S.best===9&&save['mr-geo-ce1-059b-v1'].visits.FR&&save['mr-geo-ce1-059c-v1'].visits.C08&&save['mr-geo-ce1-059d-v1'].visits.D01&&save['mr-geo-ce1-059e-v1'].visits.E01&&save['mr-geo-ce1-059g-v1'].visits.G01&&save['mr-geo-ce1-059h-v1'].visits.H01")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");enter();assert '0 / 5' in p.locator('.geo-summary').inner_text();assert p.evaluate("!save['mr-geo-ce1-059j-v1']&&save.fixtureMath===9")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert '1 / 5' in p.locator('.geo-summary').inner_text()
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out,ensure_ascii=False));c.close();b.close()
finally:s.shutdown()
