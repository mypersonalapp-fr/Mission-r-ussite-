#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('geo-fixture')){localStorage.setItem('geo-fixture','1');const p=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A'),p('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},fg_2:7,'mr-world-passport-v1':{schema:1,countries:{FR:{flag:true,english:{S:true},legacy:'intact'}}},'mr-geo-ce1-059a-v1':{schema:1,units:{A01:{S:{best:9}}},attempt:null},'mr-geo-ce1-059d-v1':{schema:1,visits:{D01:true}},'mr-geo-ce1-059e-v1':{schema:1,visits:{E01:true}},'mr-geo-ce1-059f-v1':{schema:1,routes:{R01:{best:4}}},'mr-geo-ce1-059h-v1':{schema:1,visits:{H01:true}}}));}"""
out={'frames':0,'countries':0,'answers':0,'pageErrors':[],'failedAssets':[],'profiles':2}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRGEO059I")
  def hub():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Géographie').click();p.locator('[data-geo059]').click()
  def enter():hub();click('[data-geo-module="I"]')
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);if(e.closest('details'))e.closest('details').open=true;e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mrgeo059 button,#mrgeo059 select,#mrgeo059 input')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.tagName==='BUTTON').map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  def sizes():
   for scheme in ['dark','light']:
    p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
    for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
   p.set_viewport_size({'width':390,'height':844})
  def stats():return p.locator('.geo-i-stats b').all_inner_texts()
  def search(name):p.locator('#world-search').fill(name)
  def snapshot():return p.evaluate("JSON.stringify(save)")
  load();before=snapshot();enter();assert stats()==['0','0','0'];sizes();assert snapshot()==before
  seen=set()
  for i in range(49):
   codes=p.locator('[data-geo-i-country]').evaluate_all('e=>e.map(x=>x.dataset.geoICountry)');assert not seen.intersection(codes);seen.update(codes);fit()
   if i<48:click('#world-next')
  assert len(seen)==195;out['countries']=len(seen);search('Congo');assert p.locator('[data-geo-i-country]').count()==2
  search('France');click('[data-geo-i-country="FR"]');sizes();assert snapshot()==before
  click('#geo-i-atlas');assert p.locator('#mrgeo059 h1').inner_text()=='France';click('#geo-b-back');assert p.locator('#mrgeo059 h1').inner_text()=='France' and p.locator('#geo-i-atlas').count()==1;assert snapshot()==before
  click('#geo-i-atlas');click('#geo-b-seen');click('#geo-b-back');click('#world-back');assert stats()==['1','0','0'];search('')
  p.locator('#world-geo-filter').select_option('discovered');assert p.locator('[data-geo-i-country]').count()==1;p.locator('#world-geo-filter').select_option('school');assert p.locator('[data-geo-i-country]').count()==0
  click('#world-back');click('[data-geo-module="C"]');click('[data-geo-c-group="C01"]');click('[data-geo-c-visit="C01"]');click('#geo-c-seen');click('#geo-c-back');click('#geo-c-back');click('#geo-c-back')
  click('[data-geo-module="G"]');click('[data-geo-g-group="G01"]');click('[data-geo-g-visit="G01"]');click('#geo-g-seen');click('#geo-g-back');click('#geo-g-back');click('#geo-g-back')
  click('[data-geo-module="B"]');click('#geo-b-trips');click('[data-geo-b-group="B01"]');click('#geo-b-school')
  def solve(wrong=False):
   for i in range(10):
    q=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059b-v1'].attempt,g=MRGEO059B_GROUPS.find(x=>x.id===a.id),q=MRGEO059B.build(g,a.track)[a.order[a.answers.length]];return {type:q.type,code:q.code,index:MRGEO059B.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}}""")
    miss=wrong and q['code']=='FR' and q['type']=='map'
    click('[data-geo-b-answer="'+str((q['index']+1)%3 if miss else q['index'])+'"]');click('#geo-b-continue');out['answers']+=1
   assert p.locator('#mrgeo059 h2').inner_text()==('9 / 10' if wrong else '10 / 10')
  solve(True);assert p.evaluate("!MRWORLD_PASSPORT.geography('FR').school&&MRWORLD_PASSPORT.geography('BE').school")
  click('#geo-b-revisit');click('#geo-b-advanced');solve();assert p.evaluate("!MRWORLD_PASSPORT.geography('FR').advanced&&MRWORLD_PASSPORT.geography('BE').advanced")
  click('#geo-b-revisit');click('#geo-b-school');solve();assert p.evaluate("MRWORLD_PASSPORT.geography('FR').advanced&&MRWORLD_PASSPORT.geography('FR').school")
  click('#geo-b-revisit');click('#geo-b-back');click('#geo-b-back');click('#geo-b-pass');assert stats()==['1','5','5'];search('France');click('[data-geo-i-country="FR"]')
  assert p.evaluate("MRWORLD_PASSPORT.geography('FR').cultures.length===1&&MRWORLD_PASSPORT.geography('FR').monuments.length===1")
  p.locator('summary').filter(has_text='Culture et patrimoine').click();assert 'La baguette' in p.locator('#mrgeo059').inner_text() and 'La tour Eiffel' in p.locator('#mrgeo059').inner_text()
  p.locator('summary').filter(has_text='Culture et patrimoine').click();p.screenshot(path='/tmp/geo059i-detail.png',full_page=True)
  click('#world-back');p.evaluate("document.documentElement.dataset.theme='dark'");p.screenshot(path='/tmp/geo059i-pass.png',full_page=True);click('#world-all');assert p.locator('#mr-world-passport').count()==1
  search('France');assert '✓ Drapeau' in p.locator('.k-country-pass').inner_text() and '✓ Anglais scolaire' not in p.locator('.k-country-pass').inner_text() # France not in the English course list
  assert p.evaluate("save['mr-world-passport-v1'].countries.FR.legacy==='intact'&&Object.keys(save['mr-world-passport-v1'].countries).length===1")
  click('#world-geo');assert stats()==['1','5','5'];load();enter();assert stats()==['1','5','5']
  assert p.evaluate("save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&save['mr-esp-ce1-062l-v1'].fixture===99&&save.fg_2===7&&save['mr-geo-ce1-059a-v1'].units.A01.S.best===9&&save['mr-geo-ce1-059d-v1'].visits.D01&&save['mr-geo-ce1-059e-v1'].visits.E01&&save['mr-geo-ce1-059f-v1'].routes.R01.best===4&&save['mr-geo-ce1-059h-v1'].visits.H01")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");enter();assert stats()==['0','0','0'];assert p.evaluate("!save['mr-world-passport-v1']&&!save['mr-geo-ce1-059b-v1']&&save.fixtureMath===9")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert stats()==['1','5','5']
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out,ensure_ascii=False));c.close();b.close()
finally:s.shutdown()
