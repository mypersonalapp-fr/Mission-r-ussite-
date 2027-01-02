#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('geo-fixture')){localStorage.setItem('geo-fixture','1');const p=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A'),p('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-world-passport-v1':{schema:1,countries:{FR:{flag:true,english:{S:true}}}},'mr-geo-ce1-059a-v1':{schema:1,units:{A01:{S:{best:9}}},attempt:null}}));}"""
out={'frames':0,'countriesOpened':0,'answers':0,'pageErrors':[],'failedAssets':[],'profiles':2}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRGEO059B")
  def enter():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Géographie').click();p.locator('[data-geo059]').click();p.locator('[data-geo-module="B"]').click();p.locator('#geo-b-atlas').wait_for()
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mrgeo059 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  load();assert p.evaluate("CT.length===195&&CT.some(c=>c.c==='CZ')&&MRWORLD_DATA.codes.length===13");p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Les pays').click();click('#k-list');assert p.locator('#mrgeo059 h1').inner_text()=='Mon atlas';click('#geo-b-back');enter();assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-geo-ce1-059b-v1']")
  for scheme in ['dark','light']:
   p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
   for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/geo059b-menu.png',full_page=True);p.locator('#geo-b-atlas').click();assert '195 pays' in p.locator('#mrgeo059').inner_text();p.locator('#geo-b-search').fill('Congo');assert p.locator('[data-geo-b-country]').count()==2
  p.locator('#geo-b-search').fill('Prague');assert p.locator('[data-geo-b-country]').count()==1;p.locator('[data-geo-b-country="CZ"]').click();assert p.locator('#mrgeo059 h1').inner_text()=='Tchéquie' and p.locator('#mrgeo059 h2').inner_text()=='Prague';p.locator('#geo-b-zoom').click();p.screenshot(path='/tmp/geo059b-prague.png',full_page=True);p.locator('#geo-b-seen').click();assert p.evaluate("MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].visits.CZ")
  p.locator('#geo-b-back').click();p.locator('#geo-b-search').fill('');assert p.locator('[data-geo-b-country]').count()==6
  # Open every atlas card through the real paginated UI, no writes on opening.
  seen=set()
  for page in range(33):
   codes=p.locator('[data-geo-b-country]').evaluate_all('e=>e.map(x=>x.dataset.geoBCountry)')
   for code in codes:
    click('[data-geo-b-country="'+code+'"]');assert p.locator('#mrgeo059 h2').inner_text()==p.evaluate('c=>MRGEO_WORLD.get(c).capital',code);p.wait_for_function("()=>{let e=document.querySelector('.geo-b-flag');return e&&e.complete&&e.naturalWidth>0}",timeout=5000);assert p.locator('.geo-b-map').count()==1;assert p.locator('a').filter(has_text='ONU, édition 2026').get_attribute('href').endswith('#page='+str(p.evaluate('c=>MRGEO_WORLD.get(c).page',code)));seen.add(code);click('#geo-b-back')
   if page<32:click('#geo-b-next')
  out['countriesOpened']=len(seen);assert len(seen)==195;assert p.evaluate("Object.keys(MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].visits).join(',')==='CZ'");click('#geo-b-back');click('#geo-b-trips')
  for gid in ['B01','B03','B10','B39']:
   while not p.locator('[data-geo-b-group="'+gid+'"]').count():click('#geo-b-next')
   click('[data-geo-b-group="'+gid+'"]');assert p.locator('#geo-b-advanced').count()==0;click('#geo-b-school')
   for t in ['S','A']:
    if t=='A':click('#geo-b-revisit');click('#geo-b-advanced')
    for i in range(10):
     q=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].attempt,g=MRGEO059B_GROUPS.find(x=>x.id===a.id),q=MRGEO059B.build(g,a.track)[a.order[a.answers.length]];return {type:q.type,index:MRGEO059B.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}}""");idx=q['index'];
     if q['type']=='map' and i%2==0:click('#geo-b-qzoom');assert p.locator('[data-geo-b-answer]').count()==3
     # one wrong per track after all earlier routes verify 9/10 threshold
     wrong=i==0 and gid=='B39';click('[data-geo-b-answer="'+str((idx+1)%3 if wrong else idx)+'"]');assert p.locator('#mrgeo059 h1').inner_text()==('On apprend ensemble' if wrong else 'Bravo !');click('#geo-b-continue');out['answers']+=1
     if gid=='B01' and t=='S' and i==3:load();enter();click('#geo-b-resume');assert '5 / 10' in p.locator('#mrgeo059 header').inner_text()
    assert p.locator('#mrgeo059 h2').inner_text()==('9 / 10' if gid=='B39' else '10 / 10')
   click('#geo-b-revisit');click('#geo-b-back')
  assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)&&JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062l-v1'].fixture===99&&JSON.parse(localStorage.getItem('mgram'))['mr-world-passport-v1'].countries.FR.english.S&&JSON.parse(localStorage.getItem('mgram'))['mr-geo-ce1-059a-v1'].units.A01.S.best===9")
  # Existing passport now uses the same canonical ISO, without fabricating a geography stamp.
  click('#geo-b-back');click('#geo-b-pass');p.locator('#world-search').fill('Tchéquie');assert p.locator('.k-country-pass').count()==1
  assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-world-passport-v1'].countries.CZ")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");enter();assert p.evaluate("!MRGEO_HOST.state()['mr-geo-ce1-059b-v1']&&MRGEO_HOST.state().fixtureMath===9")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert p.evaluate("Object.keys(MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].groups).length===4")
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out,ensure_ascii=False));c.close();b.close()
finally:s.shutdown()
