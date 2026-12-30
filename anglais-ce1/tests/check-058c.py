"""MR-ANG-058C browser recipe: fictitious local user, mocked speech only."""
import json,os,threading,functools
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from datetime import datetime
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=sv.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette vocabulaire fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1,"mr-ang-ce1-058b-v1":{"courses":{"test":{"mastered":True}}}}
def recipe(br,w):
 p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__sp=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-GB',name:'test-only'}],cancel(){},speak(u){window.__sp.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});""")
 p.set_default_timeout(15000);p.clock.set_fixed_time(datetime.fromisoformat('2026-12-29T09:00:00+00:00'));p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded',timeout=25000)
 def click(s):p.locator(s).first.click()
 for _ in range(5):
  if p.get_by_role('button',name='Continuer',exact=True).count():p.get_by_role('button',name='Continuer',exact=True).first.click()
  else:break
 click('[data-sub="k"]');p.locator('[data-cg]').filter(has_text='Anglais').first.click()
 assert p.locator('[data-ang058b]').count()==1 and p.locator('[data-cga]').count()==0
 click('[data-ang058c]');assert p.locator('[data-theme]').count()==8
 click('#vc-coffre');assert '0 mots rencontrés' in p.locator('.vc-count').inner_text();click('#vc-back')
 click('[data-track="A"]');click('[data-theme="1"]');assert p.locator('[data-session]').first.is_disabled();click('#vc-back')
 click('[data-track="S"]');click('[data-theme="1"]');click('[data-session="058C-01-S-1"]')
 click('[data-rate="0.75"]');click('#vc-word');p.wait_for_function("Object.keys(save[MRANG058C.key].words).length===1");assert p.evaluate('window.__sp[0].lang==="en-GB" && window.__sp[0].rate===.75')
 click('#vc-guided');assert '1/5' in p.locator('.vc-count').inner_text();click('#vc-back');click('#vc-autonomous');assert '1/10' in p.locator('.vc-count').inner_text();click('#vc-back')
 click('#vc-test')
 for bank,k in [(0,8),(1,9)]:
  qs=p.evaluate(f'MRANG058C_DATA.find(x=>x.id==="058C-01-S-1").banks[{bank}]')
  for i,q in enumerate(qs):
   click('details summary');click('#vc-adult-q');a=q['correct'] if i<k else (q['correct']+1)%3;click(f'[data-answer="{a}"]')
  assert p.locator('#ang058c h2').inner_text().startswith(f'{k} / 10')
  click('#vc-return')
  if bank==0:
   click('#vc-test')
   tasks=p.evaluate("()=>{let l=MRANG058C_DATA.find(x=>x.id==='058C-01-S-1'),p=save[MRANG058C.key].lessons[l.id],t=new Set(p.missedWords),a=l.guided.concat(l.autonomous);return [...a.filter(q=>t.has(q.word)),...a.filter(q=>!t.has(q.word))].slice(0,5)}")
   for q in tasks:
    click('details summary');click('#vc-adult-q');click(f'[data-answer="{q["correct"]}"]');click('#vc-continue')
   click('#vc-return');click('#vc-test')
 assert p.evaluate("save[MRANG058C.key].lessons['058C-01-S-1'].mastered===true && save[MRANG058C.key].lessons['058C-01-S-1'].history.map(x=>x.score).join(',')==='8,9'")
 click('#vc-games');click('#vc-build');click('#vc-gamesback');click('#vc-back');click('#vc-back');click('#vc-back');click('#vc-coffre')
 assert '5 mots rencontrés' in p.locator('.vc-count').inner_text();first=p.evaluate("Object.values(save[MRANG058C.key].words).find(x=>x.stage===1)");assert first and first['due']=='2026-12-30'
 for d,stage,nextdate in [('2026-12-30',2,'2027-01-01'),('2027-01-01',3,'2027-01-05'),('2027-01-05',4,'2027-01-12'),('2027-01-12',5,'2027-01-28'),('2027-01-28',6,'2027-02-27')]:
  p.clock.set_fixed_time(datetime.fromisoformat(d+'T09:00:00+00:00'));click('#vc-review-now')
  for _ in range(10):
   if not p.locator('[data-answer]').count():break
   click('details summary');audio=p.locator('#vc-adult-text').inner_text();click('#vc-adult-q')
   word=p.evaluate('(a)=>MRANG058C_DATA.flatMap(l=>l.words).find(w=>w.en===a)',audio);assert word,repr(audio)
   idx=p.locator('[data-answer]').all_text_contents().index(word['fr']);click(f'[data-answer="{idx}"]');click('#vc-continue')
  click('#vc-return');e=p.evaluate('(id)=>Object.values(save[MRANG058C.key].words).find(x=>x.id===id)',first['id']);assert e['stage']==stage and e['due']==nextdate,e
 assert p.evaluate("Object.values(save[MRANG058C.key].words).some(e=>e.status==='mastered') && save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['mr-ang-ce1-058b-v1'].courses.test.mastered===true")
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
 p.reload(wait_until='domcontentloaded');p.wait_for_function("typeof save!=='undefined' && !!save['mr-ang-ce1-058c-v1']")
 assert p.evaluate("save[MRANG058C.key].lessons['058C-01-S-1'].mastered && Object.values(save[MRANG058C.key].words).some(e=>e.status==='mastered')")
 p.close();print(f'PASS {w}px : accès Anglais, coffre après rencontre, 8/10 puis 9/10, nouvelle banque, révision J0/J1/J3/J7/J14/J30, sauvegarde, autres acquis préservés.',flush=True)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in map(int,os.environ.get('ANG_WIDTHS','320,390,428').split(',')):recipe(br,w)
  br.close()
finally:sv.shutdown()
