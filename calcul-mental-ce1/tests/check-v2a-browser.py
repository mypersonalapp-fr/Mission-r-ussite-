#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mtv-fixture')){localStorage.setItem('mtv-fixture','1');const p=(id,lvl)=>({id,name:'Fictif '+id,av:'rico',lvl,early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A','CE1'),p('B','CE1'),p('C','CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},C:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-geo-ce1-059j-v1':{fixture:1},'c-10':1,'mr_math_056b_v1':{courses:{'m056f-01-s':{certified:true,certifiedAt:123,history:[{status:'passed',ended:123}]}}}}));}"""
out={'frames':0,'levels':0,'pageErrors':[],'failedAssets':[]}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRMENTALV2")
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mr-mental-v2 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  load();before=p.evaluate('JSON.stringify(save)');p.evaluate('GO.f()');assert p.locator('#mr-mental-v2 h1').inner_text()=='🧠 Calcul mental';assert '1 / 37' in p.locator('.mtv-hero').inner_text()
  for scheme in ['dark','light']:
   p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
   for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/mtv-centre.png',full_page=True)
  seen=set()
  for gid in p.locator('[data-mtv-group]').evaluate_all('e=>e.map(x=>x.dataset.mtvGroup)'):
   click('[data-mtv-group="'+gid+'"]')
   for t in ['s','a']:
    click('[data-mtv-track="'+t+'"]');fit()
    ids=p.locator('[data-mtv-level]').evaluate_all('e=>e.map(x=>x.dataset.mtvLevel)')
    for i in ids:
     click('[data-mtv-level="'+i+'"]');assert p.locator('#mr-mental-v2 h1').inner_text()==p.evaluate('id=>MRMATHMENTAL056F_DATA.getLevel(id).title',i);fit();seen.add(i);click('#mtv-back')
   click('#mtv-back')
  assert len(seen)==74;out['levels']=len(seen);assert p.evaluate('JSON.stringify(save)')==before
  click('#mtv-progress');fit();click('#mtv-back');click('#mtv-review');fit();click('#mtv-back');click('[data-mtv-group="bases"]');click('[data-mtv-level="m056f-01-s"]');click('#mtv-start');assert p.locator('[data-mental-v]').count()==1
  # The existing route, not a second fake certificate.
  assert p.evaluate("M[cur.m].id==='m056f-01-s'&&MRMATH056B.peek(save,'m056f-01-s').certifiedAt===123")
  p.evaluate('GO.f()');assert '1 / 37' in p.locator('.mtv-hero').inner_text()
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");p.evaluate('GO.f()');assert '0 / 37' in p.locator('.mtv-hero').inner_text();assert p.evaluate('save.fixtureMath===9')
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="C"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif C'}catch{return false}}");p.evaluate('GO.f()');assert p.locator('#mr-mental-v2').count()==0
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");p.evaluate('GO.f()');assert '1 / 37' in p.locator('.mtv-hero').inner_text();assert p.evaluate("save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&save['mr-esp-ce1-062l-v1'].fixture===99&&save['mr-geo-ce1-059j-v1'].fixture===1&&save['c-10']===1")
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out));c.close();b.close()
finally:s.shutdown()
