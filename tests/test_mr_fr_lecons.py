"""Recette des deux pages de mini-leçon et des 44 cours CE1, sans modifier les acquis."""
import functools,json,os,re,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{server.server_port}/'
profile={"cur":"p1","list":[{"id":"p1","name":"Recette leçons","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42}
def entry(br,w):
 p=br.new_page(viewport={'width':w,'height':844},has_touch=True,is_mobile=True)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 def instrument(route):
  s=(ROOT/'mr-niveaux.js').read_text();marker='MRNIV.cpHome=function(kind)'
  hook="""window.__qaLessons={lesson:(m,k)=>{mode=m;current=k;frSection=k<35?0:k<75?1:k<125?2:k<155?3:k<190?4:5;frCourse=Math.floor(k/5);lesson()},course:(m,c)=>{mode=m;frCourse=c;frSection=c<7?0:c<15?1:c<25?2:c<31?3:c<38?4:5;menu()},data:(k,m)=>mrFrTeachingExamples(k,m)};"""
  route.fulfill(status=200,content_type='application/javascript',body=s.replace(marker,hook+marker,1))
 p.route(re.compile(r'/mr-niveaux\.js(?:\?.*)?$'),instrument)
 p.add_init_script(f"""sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});""")
 p.goto(URL,wait_until='load');p.wait_for_function('!!window.__qaLessons');p.locator('[data-sub="g"]').wait_for()
 return p,errors
def click(p,s):p.locator(s).first.click()
def fit(p):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 if p.locator('#mrfr-lesson').count():
  assert p.locator('#app .mr-context-back:visible').count()==1
  assert p.locator('#app .mr-nav-home:visible,#app .mr-nav-menu:visible').count()==0
  # Real viewport: the primary action and previous stage must not be behind the navigation bar.
  bar=p.locator('#mvbar').bounding_box()
  for sel in ['#mrfr-start','#mrfr-prevstage']:
   if p.locator(sel).count():
    b=p.locator(sel).bounding_box()
    assert b and b['height']>=44 and b['y']+b['height']<=bar['y']+1,(sel,b,bar)
    assert p.locator(sel).evaluate('(e)=>{let r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'),sel
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage'])
  p,errors=entry(br,390)
  # All content is rendered by the production renderer on a fictional profile. Hook opens
  # previews of locked lessons only for QA; no score or unlock is injected.
  r=p.evaluate("""()=>{let lessons=0,examples=0,empty=0,courses=0,issues=[];for(const m of ['s','a']){
   for(let c=0;c<44;c++){__qaLessons.course(m,c);document.querySelector('#mrfr-course-open').click();if(document.querySelectorAll('#mrfr-course-lesson article').length!==5)throw Error('course '+m+c);document.querySelector('#mrfr-courseback').click();if(!document.querySelector('#mrfr-course-open'))throw Error('return '+m+c);courses++}
   for(let k=0;k<220;k++){__qaLessons.lesson(m,k);let a=[...document.querySelectorAll('.fr-example-text')].map(e=>e.textContent);if(!a.length)throw Error('no examples '+m+k);if(!document.querySelector('#mrfr-start'))throw Error('missing start');document.querySelector('#mrfr-start').click();let b=[...document.querySelectorAll('.fr-example-text')].map(e=>e.textContent);if(!b.length)empty++;if(b.some(x=>a.includes(x)))throw Error('duplicate stage '+m+k);if(!document.querySelector('#mrfr-prevstage'))throw Error('back');for(const t of a.concat(b))if(!/^\p{Lu}/u.test(t)||!/[.!?]$/.test(t))issues.push([m,k,t]);examples+=a.length+b.length;lessons++}
   }return{lessons,courses,examples,empty,issues}}""")
  print('RENDER',r,flush=True);assert r['lessons']==440 and r['courses']==88 and not r['issues'] and not r['empty'],r
  assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42"),'acquis modifiés'
  assert not errors,errors;p.close()
  for w in [320,375,390,428,768,1024]:
   p,errors=entry(br,w)
   click(p,'[data-sub="g"]');click(p,'#mrch [data-go="g"]');click(p,'[data-frsection="-2"]');click(p,'[data-frsection="1"]');click(p,'[data-frcourse="7"]')
   click(p,'#mrfr-course-open');fit(p);assert p.locator('#mrfr-course-lesson article').count()==5
   if w==390:p.screenshot(path='/tmp/mr-lecon-course.png',full_page=True)
   click(p,'#mrfr-coursecontinue');click(p,'[data-frlesson="35"]');fit(p)
   a=p.locator('.fr-example-text').all_inner_texts();assert 'Le passager attend le bus.' in a and 'La lectrice ouvre son roman.' in a
   if w==390:p.screenshot(path='/tmp/mr-lecon-discover.png')
   click(p,'#mrfr-start');fit(p);b=p.locator('.fr-example-text').all_inner_texts();assert a and b and not set(a)&set(b)
   if w==390:p.screenshot(path='/tmp/mr-lecon-apply.png')
   click(p,'#mrfr-prevstage');assert p.locator('.fr-example-text').all_inner_texts()==a;click(p,'#mrfr-start');click(p,'#mrfr-start')
   assert 'Quel nom' in p.locator('#app').inner_text() or 'Quel mot' in p.locator('#app').inner_text();assert not errors,errors
   p.close();print(f'PASS {w}px : cours, exemples différents, retour et exercice',flush=True)
  br.close()
finally:server.shutdown()
