"""Actual locally served app and manuscripts, fictitious profile, no account writes."""
import os,json,threading,functools,re
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def click(p,s):p.locator(s).first.click()
def fit(p):
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && document.getElementById("mr-library").scrollWidth<=document.getElementById("mr-library").clientWidth+1')
def enter(p):
 for _ in range(15):
  found=None
  for label in ['Indice suivant ›','Continuer','Continuer ›','C’est parti !','Commencer']:
   c=p.get_by_role('button',name=label,exact=True)
   if c.count() and c.first.is_visible():found=c.first;break
  if found:found.click(timeout=30000)
  else:break
 p.wait_for_function("document.querySelector('[data-sub=s]')!==null",timeout=60000);click(p,'[data-sub=s]')
def find_book(p,id):
 if not p.locator('#lib-next').count() and not p.locator('[data-lib-book]').count():click(p,'#lib-available')
 while p.locator('#lib-prev').count() and p.locator('#lib-prev').is_enabled():click(p,'#lib-prev')
 while not p.locator('[data-lib-book="'+id+'"]').count():
  assert p.locator('#lib-next').is_enabled(),id;click(p,'#lib-next')
 click(p,'[data-lib-book="'+id+'"]')
def setup(p):
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return [{lang:'fr-FR'}]},speak(u){window.__spoken.push(u.text);queueMicrotask(()=>u.onend?.())}}});""")
with sync_playwright() as pw:
 for w in [390,320,428]:
  br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
  p=br.new_page(viewport={'width':w,'height':844 if w==390 else 926 if w==428 else 667},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));setup(p)
  p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000);enter(p);assert '20 livre(s)' in p.locator('#lib-available').inner_text();click(p,'#lib-available')
  seen=[]
  while True:
   fit(p);ids=p.locator('[data-lib-book]').evaluate_all('(xs)=>xs.map(x=>x.dataset.libBook)');seen+=ids
   p.locator('.lib-book-cover').evaluate_all('(xs)=>Promise.all(xs.map(x=>x.decode()))')
   if not p.locator('#lib-next').count() or not p.locator('#lib-next').is_enabled():break
   click(p,'#lib-next')
  assert len(seen)==20 and len(set(seen))==20
  for n,needle in [(10,'Il avait honte.'),(11,'les hautes herbes bougent'),(37,'moins de pommes pour mettre les deux plateaux au même niveau')]:
   id=f'MR-LIV-{n:03}';find_book(p,id);book=p.evaluate(f'MRBOOK060_DATA.books.find(b=>b.id==="{id}")');assert book['level']==2
   p.locator('.lib-book-detail img').evaluate('(e)=>e.decode()');click(p,'#lib-read-start');fit(p);click(p,'#lib-narrate')
   p.wait_for_function("document.getElementById('lib-reading-status').textContent.includes('Page écoutée')")
   seen_text=[];answered=set();steps=0
   while p.locator('#lib-page-next').count():
    fit(p);seen_text.extend(p.locator('[data-read-paragraph]').all_inner_texts())
    title=p.locator('.lib-reader-header h1').inner_text();idx=int(re.match(r'Chapitre (\d+)',title).group(1))-1
    if w==390 and n==11 and 'hautes herbes' in ' '.join(seen_text) and not Path('/tmp/MR-060C08-lion.png').exists():p.screenshot(path='/tmp/MR-060C08-lion.png')
    if p.locator('#lib-read-questions').count() and idx not in answered:
     if w==390:
      click(p,'#lib-read-questions');qs=[q for q in book['questions'] if q['chapterId']==book['chapters'][idx]['id']]
      for q in qs:
       assert q['question'] in p.locator('#mr-library').inner_text();click(p,'[data-lib-q="'+str(q['answer'])+'"]');assert 'Bravo' in p.locator('#lib-answer-feedback').inner_text();click(p,'#lib-question-next')
      assert str(len(qs))+'/'+str(len(qs))+' réponses correctes' in p.locator('#mr-library').inner_text()
      if n==10 and idx==1:click(p,'.lib-panel details summary');assert 'Comment Noah a-t-il pu se sentir' in p.locator('#mr-library').inner_text();p.screenshot(path='/tmp/MR-060C08-reflexion.png')
      click(p,'#lib-question-back')
     answered.add(idx)
    click(p,'#lib-page-next');steps+=1;assert steps<100
   assert 'Livre terminé' in p.locator('#mr-library').inner_text(),id
   assert needle in ' '.join(seen_text).replace('\n',' '),(id,seen_text)
   assert p.evaluate(f"save['mr-library-060-v1'].books['{id}'].completedChapters.length") == 2
   print('PASS',w,id,steps,'pages',flush=True)
   click(p,'#lib-finish-back')
  assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['hist-cle']===1")
  assert not errs,errs;print('PASS catalogue et 3 niveaux 2',w,flush=True);p.close();br.close()
