#!/usr/bin/env python3
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('geo-fixture')){localStorage.setItem('geo-fixture','1');const p=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A'),p('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-world-passport-v1':{schema:1,countries:{FR:{flag:true}}}}));}"""
out={'frames':0,'answers':0,'mapAnswers':0,'pageErrors':[],'failedAssets':[],'positions':{'S':[0,0,0],'A':[0,0,0]},'legacy':{}}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRGEO059A")
  def enter():p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Géographie').click();p.locator('[data-geo059]').click();p.locator('[data-geo-module="A"]').click();p.locator('#mrgeo059').wait_for()
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('#mrgeo059 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  load();out['legacy']=p.evaluate("({countries:CT.length,regions:[...new Set(CT.map(c=>c.r))],worldFacts:MRWORLD_DATA.codes.length,oldLessons:M.filter(x=>['esp','env'].includes(x.qt)).map(x=>[x.id,x.t||x.n||x.name||''])})");enter();assert p.evaluate("!JSON.parse(localStorage.getItem('mgram'))['mr-geo-ce1-059a-v1']")
  for scheme in ['dark','light']:
   p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
   for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/geo059a-menu.png',full_page=True)
  for u in p.evaluate('MRGEO059A_DATA.units.map(u=>u.id)'):
   p.locator('[data-geo-unit="'+u+'"]').click();p.locator('.geo-panel').wait_for();fit()
   if u=='A01':
    z=p.locator('.geo-globe path').get_attribute('d');p.locator('#geo-turn').click();assert p.locator('.geo-globe path').get_attribute('d')!=z;p.screenshot(path='/tmp/geo059a-globe.png',full_page=True)
   if u=='A02':p.screenshot(path='/tmp/geo059a-map.png',full_page=True)
   for _ in range(2):p.locator('#geo-next').click();fit()
   assert p.locator('#geo-advanced').count()==0
   p.locator('#geo-start').click()
   for t in ['S','A']:
    if t=='A':
     p.locator('#geo-review').click();p.locator('#geo-next').click();p.locator('#geo-next').click();p.locator('#geo-advanced').click()
    for i in range(10):
     q=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].attempt,u=MRGEO059A_DATA.units.find(u=>u.id===a.id),q=u[a.track][a.order[a.answers.length]],sh=(v,seed)=>{v=v.slice();for(let i=v.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[v[i],v[j]]=[v[j],v[i]]}return v};return {map:!!q.map,index:MRGEO059A.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}}"""); idx=q['index'];out['positions'][t][idx]+=1
     if q['map']:
      assert p.locator('[data-geo-map-index]').count()==3
      if i%2==0:p.locator('[data-geo-map-index="'+str(idx)+'"]').click()
      else:p.locator('[data-geo-answer="'+str(idx)+'"]').click()
      out['mapAnswers']+=1
     else:p.locator('[data-geo-answer="'+str(idx)+'"]').click()
     out['answers']+=1;assert p.locator('#mrgeo059 h1').inner_text()=='Bravo !';p.locator('#geo-continue').click()
     if u=='A01' and t=='S' and i==3:
      load();enter();p.locator('#geo-resume').click();assert '5 / 10' in p.locator('#mrgeo059 header').inner_text()
    assert p.locator('#mrgeo059 h2').inner_text()=='10 / 10';assert p.evaluate("([u,t])=>MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].units[u][t].best===10",[u,t]);
   p.locator('#geo-finish').click()
  # Deliberately fail one item on a second real school attempt: no stale score or loss of mastery.
  p.locator('[data-geo-unit="A01"]').click();p.locator('#geo-next').click();p.locator('#geo-next').click();p.locator('#geo-start').click()
  for i in range(10):
   idx=p.evaluate("""()=>{const a=MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].attempt,q=MRGEO059A_DATA.units[0].S[a.order[a.answers.length]];return MRGEO059A.optionsFor(q,a.seed,a.answers.length).indexOf(q.a)}""");p.locator('[data-geo-answer="'+str((idx+1)%3 if i==0 else idx)+'"]').click();assert p.locator('#mrgeo059 h1').inner_text()==('On apprend ensemble' if i==0 else 'Bravo !');p.locator('#geo-continue').click()
  assert p.locator('#mrgeo059 h2').inner_text()=='9 / 10';assert p.evaluate("MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].units.A01.S.best===10&&MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].units.A01.S.last===9");p.locator('#geo-finish').click();out['retryAnswers']=10
  assert all(sorted(out['positions'][t])==[15,15,20] for t in ['S','A']),out['positions'];assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)&&JSON.parse(localStorage.getItem('mgram'))['mr-esp-ce1-062l-v1'].fixture===99&&JSON.parse(localStorage.getItem('mgram'))['mr-world-passport-v1'].countries.FR.flag")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'}catch{return false}}");enter();assert p.evaluate("!MRGEO_HOST.state()['mr-geo-ce1-059a-v1']&&MRGEO_HOST.state().fixtureMath===9")
  p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'}catch{return false}}");enter();assert p.evaluate("Object.keys(MRGEO_HOST.state()['mr-geo-ce1-059a-v1'].units).length===5")
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out,ensure_ascii=False));c.close();b.close()
finally:s.shutdown()
