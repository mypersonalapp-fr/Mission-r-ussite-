#!/usr/bin/env python3
"""Actual CE1 centre and rewritten mental courses, with fictitious prerequisite certificates."""
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mtvb-fixture')){localStorage.setItem('mtvb-fixture','1');const prof=id=>({id,name:'Fictif '+id,av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[prof('A'),prof('B')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'}}}));const courses={};for(let k=1;k<=37;k++)courses['m056f-'+String(k).padStart(2,'0')+'-s']={certified:true,certifiedAt:123,history:[{status:'passed',contentVersion:'mental-056f-1-b0',ended:123}]};courses['m056m-14-s']={certified:true,certifiedAt:123,history:[]};courses['m056v-01-s']={certified:true,certifiedAt:123,history:[]};localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789,'mr-esp-ce1-062l-v1':{fixture:99},'mr-geo-ce1-059j-v1':{fixture:1},'mr_math_056b_v1':{courses},'c-10':1,'mr_mental056f_v1':{skills:{},best:{'m056f-35-s':4}}}));}"""
out={'frames':0,'courses':0,'assessment':0,'guided':0,'practice':0,'examples':0,'pageErrors':[],'failedAssets':[]}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []));c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.on('response',lambda r:out['failedAssets'].append(r.url) if r.url.startswith(f'http://127.0.0.1:{s.server_port}/') and r.status>=400 else None)
  def load():p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRMENTALV2&&MRMATHMENTAL056F_DATA.VERSION==='mental-056f-2'")
  def click(sel):p.evaluate("s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing '+s);e.click()}",sel)
  def fit():
   info=p.evaluate("""()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('.mental056f button,.mental056f input,.mental-v2-example')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth>0).map(e=>e.textContent)})""");assert info['scroll']<=info['w']+1 and not info['overflow'],info;out['frames']+=1
  def sizes():
   for scheme in ['dark','light']:
    p.evaluate('s=>document.documentElement.dataset.theme=s',scheme)
    for width,height in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:p.set_viewport_size({'width':width,'height':height});fit()
   p.set_viewport_size({'width':390,'height':844})
  def respond(q):
   p.evaluate("""q=>{const C=s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Missing '+s);b.click()},F=(i,v)=>{let b=document.querySelector('[data-mf-field="'+i+'"]');b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))};if(q.kind==='choice'||q.kind==='strategy'){let v=q.kind==='strategy'?q.data.accepted[0]:q.expected;C('[data-mf-choice="'+q.data.options.indexOf(v)+'"]');if(q.kind==='strategy')F(0,q.expected)}else if(q.kind==='fields')q.expected.forEach((v,i)=>F(i,v));else F(0,q.expected);C('#mf-check');if(!document.querySelector('#next'))throw Error('Unaccepted '+q.id)}""",q)
  load()
  for k,g in [(3,'bases'),(8,'doubles'),(11,'addition'),(21,'soustraction'),(27,'tables'),(28,'tables'),(30,'tables'),(35,'strategie')]:
   i=f'm056f-{k:02}-s';p.evaluate('GO.f()');click('[data-mtv-group="'+g+'"]');click('[data-mtv-level="'+i+'"]');click('#mtv-start')
   assert p.evaluate("M[cur.m].id")==i
   counts={'examples':0,'guided':0,'practice':0,'assessment':0}
   while not p.locator('#math-retry').count():
    q=p.evaluate('M[cur.m].steps[cur.i]')
    if q['t']=='teach':
     p.wait_for_function("document.querySelector('[data-mental-v]')?.dataset.mentalLoaded==='1'")
     assert p.locator('.mental-v2-example').count()==1
     if counts['examples']==0:
      assert p.locator('.mf-method').count()==1;fit()
      if k in [3,8,27,30]:
       sizes();p.screenshot(path=f'/tmp/mtvb-method-{k}.png',full_page=True)
     counts['examples']+=1
     if p.locator('#toq').count():click('#toq')
     if p.locator('[data-q]').count():
      idx=p.evaluate(r"""()=>{let m=M[cur.m],s=m.steps[cur.i],r=/^(.*) · (\d+)\/(\d+)$/.exec(s.title);return (s.chk||MRQ[m.id]?.[r?r[1]:s.title]).a}""");click('[data-q="'+str(idx)+'"]')
     click('#next')
    else:
     counts[q['phase']]+=1;fit()
     if q['phase']=='assessment':
      assert p.locator('#mf-timer').count()==0 and p.locator('#mf-help').count()==0 and p.locator('.mf-visual').count()==0
     if k==30 and q['phase']=='guided' and counts['guided']==1:sizes();p.screenshot(path='/tmp/mtvb-guided-30.png',full_page=True)
     respond(q);click('#next')
   assert counts=={'examples':2,'guided':3,'practice':5,'assessment':10},counts
   for name,v in counts.items():out[name]+=v
   out['courses']+=1
   assert p.evaluate("id=>MRMATH056B.peek(save,id).last.correct===10&&MRMATH056B.peek(save,id).last.contentVersion.startsWith('mental-056f-2-')&&MRMATH056B.peek(save,id).history.some(x=>x.contentVersion==='mental-056f-1-b0')",i)
  assert p.evaluate("save['mr_mental056f_v1'].best['m056f-35-s']===4&&save.fixtureFrench===123&&save.fixtureEnglish===456&&save.fixtureBooks===789&&save['mr-esp-ce1-062l-v1'].fixture===99&&save['mr-geo-ce1-059j-v1'].fixture===1&&save['c-10']===1")
  assert not out['pageErrors'] and not out['failedAssets'],out;print(json.dumps(out));c.close();b.close()
finally:s.shutdown()
