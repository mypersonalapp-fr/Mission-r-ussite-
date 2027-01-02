#!/usr/bin/env python3
"""Four theme selectors, keyboard activation, all Spanish menus; fictitious profile only."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'frames':0,'themes':{},'issues':[],'errors':[]}
def contrast(h):
 rgb=[int(h[i:i+2],16)/255 for i in (0,2,4)]
 l=sum(a*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for a,v in zip([.2126,.7152,.0722],rgb));return 1.05/(l+.05)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');p=c.new_page();p.on('pageerror',lambda e:out['errors'].append(str(e)));p.goto(args.url,wait_until='domcontentloaded')
 def click(s):
  p.evaluate("(s)=>{const a=document.querySelector(s);if(!a||a.disabled)throw Error('missing '+s);if(a.closest('details'))a.closest('details').open=true;a.click()}",s)
 def fit(sel,theme,tag,w):
  r=p.evaluate("""sel=>{let main=document.querySelector(sel);return {scroll:document.documentElement.scrollWidth,buttons:[...main.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>0&&(e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().height<40)).map(e=>[e.textContent,e.clientWidth,e.scrollWidth,e.getBoundingClientRect().height]),height:main.getBoundingClientRect().height}}""",sel)
  if r['scroll']>w+1 or r['buttons']:out['issues'].append({'theme':theme,'screen':tag,'width':w,'data':r})
  out['frames']+=1
 for theme in ['galaxie','iles','avion','terre']:
  p.locator('#esp-preview-theme').select_option(theme)
  color=p.evaluate("getComputedStyle(document.body).getPropertyValue('--esp-accent').trim()")
  assert contrast(color.lstrip('#'))>=4.5,color
  out['themes'][theme]={'accent':color,'contrastWhite':round(contrast(color.lstrip('#')),2)}
  for letter,back in [('home',None),('l','esp-l-back'),('b','esp-back'),('c','esp-c-back'),('d','esp-d-back'),('e','esp-e-back'),('f','esp-f-back'),('g','esp-g-back'),('h','esp-h-back'),('i','esp-i-back'),('j','esp-j-back'),('k','esp-k-back')]:
   if back:click('#esp-open-'+letter)
   sel='.esp-home' if not back else '#esp062'+letter
   for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
    p.set_viewport_size({'width':w,'height':h});fit(sel,theme,letter,w)
    if letter=='home':assert p.evaluate("()=>{const h=document.querySelector('.esp-home'),a=h.querySelector('.el-home-main'),g=h.querySelector('.el-home-grid'),c=getComputedStyle(h);let inner=h.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);return a.clientWidth>=inner-4&&g.clientWidth>=inner-4&&g.querySelector('button').clientWidth>=inner*.44}")
   if back:click('#'+back)
  p.set_viewport_size({'width':390,'height':844});p.screenshot(path='/tmp/esp-m-'+theme+'.png',full_page=True)
 # keyboard activation must focus the new heading and preserve keyboard access on return.
 p.locator('#esp-open-l').focus();p.keyboard.press('Enter');p.wait_for_function("document.activeElement===document.querySelector('#esp062l h1')")
 p.locator('#esp-l-back').focus();p.keyboard.press('Enter');p.wait_for_function("document.activeElement===document.querySelector('.esp-home h1')")
 assert p.evaluate("!MRESP_HOST.state()['mr-esp-ce1-062l-v1']");assert p.locator('.esp-home img').evaluate("e=>e.complete&&e.naturalWidth>0")
 assert len(set(x['accent'] for x in out['themes'].values()))==4
 print(json.dumps(out,ensure_ascii=False));assert not out['issues'] and not out['errors'],out
 b.close()
