#!/usr/bin/env python3
"""Compare the actual menus (English/Spanish) in dark/light; fictional profile only."""
import argparse,json,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start()
init="""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('esp-fixture')){localStorage.setItem('esp-fixture','1');localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[{id:'A',name:'Fictif',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));localStorage.setItem('mgram',JSON.stringify({fixtureSpanish:{value:12},fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}));}"""
def contrast(a,b):
 def lum(s):
  rgb=[int(x)/255 for x in s[s.index('(')+1:s.index(')')].split(',')[:3]];return sum(c*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for c,v in zip([.2126,.7152,.0722],rgb))
 x,y=sorted([lum(a),lum(b)]);return (y+.05)/(x+.05)
out={'frames':0,'routes':0,'minimumContrast':99,'errors':[]}
try:
 with sync_playwright() as pw:
  for scheme in ['dark','light']:
   browser=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
   c=browser.new_context(viewport={'width':390,'height':844},color_scheme=scheme);p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['errors'].append(str(e)));p.route('https://**',lambda r:r.abort());p.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRESP062_HOME")
   # Explicitly set the actual app theme, matching system light/dark.
   p.evaluate("s=>document.documentElement.dataset.theme=s",scheme)
   p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Anglais').click();en=p.locator('[data-ang058b]').evaluate("e=>{let s=getComputedStyle(e);return [s.backgroundColor,s.borderTopColor,s.color]}")
   p.locator('#cgback').click();p.locator('[data-cg]').filter(has_text='Espagnol').click();p.locator('[data-esp062]').click();p.locator('.esp-home').wait_for()
   assert p.locator('.el-home-grid button').count()==10
   for theme in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate("MRVOYAGE.profile()");p.locator('[data-theme-choice="'+theme+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    assert p.evaluate("document.documentElement.dataset.voyage")==theme
    for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
     p.set_viewport_size({'width':w,'height':h});data=p.evaluate("""()=>{let m=document.querySelector('.esp-home'),b=m.querySelector('.el-home-grid button'),g=getComputedStyle(b),t=getComputedStyle(m.querySelector('h1')),u=getComputedStyle(m.querySelector('.el-home-sub')),small=getComputedStyle(b.querySelector('small')),bg=getComputedStyle(document.body).backgroundColor;return {scroll:document.documentElement.scrollWidth,w:innerWidth,overflow:[...m.querySelectorAll('button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),card:[g.backgroundColor,g.borderTopColor,g.color],allCards:[...m.querySelectorAll('.el-home-grid button')].map(e=>{let s=getComputedStyle(e);return [s.backgroundColor,s.borderTopColor,s.color,getComputedStyle(e.querySelector('small')).color]}),title:t.color,sub:u.color,small:small.color,bg,cols:getComputedStyle(m.querySelector('.el-home-grid')).gridTemplateColumns,center:getComputedStyle(b).textAlign}}""");assert data['scroll']<=w+1 and not data['overflow'],data;assert data['card']==en,(scheme,theme,data['card'],en);assert all(x[:3]==en and contrast(x[3],x[0])>=4.5 for x in data['allCards']),data;assert len(data['cols'].split(' '))==2 and data['center']=='center'
     for a,b in [(data['title'],data['bg']),(data['sub'],data['bg']),(data['small'],data['card'][0]),(data['card'][2],data['card'][0])]:
      k=contrast(a,b);assert k>=4.5,(scheme,theme,k,a,b);out['minimumContrast']=min(out['minimumContrast'],k)
     out['frames']+=1
    p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-o-'+scheme+'-'+theme+'.png',full_page=True)
   for letter,back in [('l','esp-l-back'),('b','esp-back'),('c','esp-c-back'),('d','esp-d-back'),('e','esp-e-back'),('f','esp-f-back'),('g','esp-g-back'),('h','esp-h-back'),('i','esp-i-back'),('j','esp-j-back'),('k','esp-k-back')]:
    p.locator('#esp-open-'+letter).click();p.locator('#esp062'+letter).wait_for();p.locator('#'+back).click();p.locator('.esp-home').wait_for();out['routes']+=1
   assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)");assert p.evaluate("!Object.keys(JSON.parse(localStorage.getItem('mgram'))).some(k=>k.startsWith('mr-esp-ce1-062'))")
   c.close();browser.close()
 assert not out['errors'],out['errors'];print(json.dumps(out))
finally:s.shutdown()
