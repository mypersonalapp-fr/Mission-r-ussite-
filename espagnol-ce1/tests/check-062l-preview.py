#!/usr/bin/env python3
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/espagnol-ce1/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
out={'widths':[],'checks':[],'pageErrors':[]}
init="""window.__heard=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES'}],cancel:()=>{},speak:u=>{window.__heard.push(u.lang);setTimeout(()=>u.onend&&u.onend(),1)}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if args.chromium=='/tmp/chromium' else []))
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['pageErrors'].append(str(e)));p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded');p.locator('#esp-open-l').wait_for()
 def click(s):
  p.evaluate("(s)=>{const a=document.querySelector(s);if(!a||a.disabled)throw Error('missing '+s);if(a.closest('details'))a.closest('details').open=true;a.click()}",s)
 def fit():
  r=p.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('#esp062l button,.esp-home button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)})")
  assert r['scroll']<=r['w']+1 and not r['overflow'],r;return r
 for w,h in [(320,667),(375,812),(390,844),(428,926),(768,1024),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});a=fit();click('#esp-open-l');d=fit();out['widths'].append({'width':w,'home':a,'annual':d});click('#esp-l-back')
 p.set_viewport_size({'width':390,'height':844});click('#esp-open-l');assert 'Saluer' in p.locator('#esp062l h2').inner_text();p.screenshot(path='/tmp/esp-l-preview.png',full_page=True)
 assert p.evaluate("!MRESP_HOST.state()[MRESP062L.key]");click('#esp-l-diagnostic');click('#esp-l-skip');assert p.evaluate("!MRESP_HOST.state()[MRESP062L.key]")
 click('#esp-l-diagnostic');click('#esp-l-start');assert p.locator('[data-lanswer="0"]').is_disabled();click('#esp-l-listen');p.wait_for_function("!document.querySelector('[data-lanswer=\"0\"]').disabled");click('[data-lanswer="0"]');click('#esp-l-unknown')
 p.reload(wait_until='domcontentloaded');click('#esp-open-l');click('#esp-l-diagnostic');assert '3 / 5' in p.locator('#esp062l h1').inner_text()
 for _ in range(3):click('#esp-l-unknown')
 assert 'Ton point de départ' in p.locator('#esp062l h1').inner_text();assert p.evaluate("MRESP_HOST.state()[MRESP062L.key].diagnostic.answers.length===5")
 click('#esp-l-first');click('#esp-l-next');click('[data-cpack="0"]')
 n=p.evaluate("MRESP062C_DATA[0].packs[0].length")
 for _ in range(n):click('#esp-c-adult');click('#esp-c-next')
 click('#esp-c-back');assert 'groupe 2' in p.locator('#esp-l-next').inner_text()
 click('[data-lperiod="5"]');assert 'Voyages' in p.locator('#esp062l h2').inner_text();click('[data-ltheme="ESP-T30"]');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 click('#esp-l-d');p.locator('#esp062d').wait_for();click('#esp-d-back');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 click('#esp-l-e');p.locator('#esp062e').wait_for();click('#esp-e-back');click('#esp-l-f');p.locator('#esp062f').wait_for();click('#esp-f-back');click('#esp-l-g');p.locator('#esp062g').wait_for();click('#esp-g-back');click('#esp-l-h');p.locator('#esp062h').wait_for();click('#esp-h-back')
 for letter in ['i','j','k']:
  click('#esp-l-'+letter);p.locator('#esp062'+letter).wait_for();click('#esp-'+letter+'-back')
 click('#esp-l-bilan');p.locator('#esp062d').wait_for();assert p.locator('#esp-d-start').is_disabled();click('#esp-d-back');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 p.reload(wait_until='domcontentloaded');click('#esp-open-l');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 p.locator('#esp-preview-profile').select_option('B');click('#esp-open-l');assert 'Saluer' in p.locator('#esp062l h2').inner_text();assert p.evaluate("!MRESP_HOST.state()[MRESP062L.key]")
 p.locator('#esp-preview-profile').select_option('A');click('#esp-open-l');assert 'Projet final' in p.locator('#esp062l h2').inner_text()
 assert not out['pageErrors'],out;out['checks']=['6 widths, compact home','optional diagnostic, audio, skip and resume','real C pack completion changes recommendation','all periods access, real D–K routes and return','period bilan respects prerequisites','profile isolation and saved choice'];print(json.dumps(out,ensure_ascii=False));b.close()
