import os,json,threading,functools,re,urllib.request,urllib.parse,mimetypes
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Mirror(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Mirror,directory=str(ROOT)));threading.Thread(target=sv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{sv.server_port}'
def click(p,s):p.locator(s).first.click(timeout=15000)
def fast(p,s):p.locator(s).first.evaluate('(e)=>e.click()')
def fit(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && document.getElementById("mr-library").scrollWidth<=document.getElementById("mr-library").clientWidth+1')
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
 if not p.locator('[data-lib-book]').count():click(p,'#lib-available')
 while p.locator('#lib-prev').count() and p.locator('#lib-prev').is_enabled():fast(p,'#lib-prev')
 while not p.locator('[data-lib-book="'+id+'"]').count():
  assert p.locator('#lib-next').is_enabled(),id;fast(p,'#lib-next')
 click(p,'[data-lib-book="'+id+'"]')
def setup(p):
 p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
 profile={'cur':'qa','list':[{'id':'qa','name':'Recette fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 seed={'mrfr_val_s_0':1,'mathScore':42,'ang-1':1,'hist-cle':1}
 p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
 p.add_init_script("""window.__spoken=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return [{lang:'fr-FR'}]},speak(u){window.__spoken.push(u.text);queueMicrotask(()=>u.onend?.())}}});""")
ids=list(range(1,16))+list(range(36,41))
with sync_playwright() as pw:
 for w in [390,320,428]:
  br=pw.chromium.launch(executable_path=os.environ.get('MR_CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
  p=br.new_page(viewport={'width':w,'height':844 if w==390 else 926 if w==428 else 667},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));setup(p)
  p.goto(BASE+'/',wait_until='domcontentloaded',timeout=120000);enter(p);assert '20 livre(s)' in p.locator('#lib-available').inner_text();click(p,'#lib-available')
  for n in ids:
   id=f'MR-LIV-{n:03}';find_book(p,id);p.locator('.lib-book-detail img').evaluate('(e)=>e.decode()');click(p,'#lib-book-words');fit(p);assert p.locator('[data-book-word]').count()>=3;fast(p,'#lib-book-back');click(p,'#lib-read-start');fit(p);assert p.locator('[data-read-paragraph]').count()>0
   if n==37:
    # First visible occurrence of balance or plateau opens a real contextual glossary.
    for _ in range(12):
     if p.locator('[data-lib-inline-word]').count():break
     fast(p,'#lib-page-next')
    assert p.locator('[data-lib-inline-word]').count();click(p,'[data-lib-inline-word]');fit(p);assert p.locator('#lib-book-save').is_visible();click(p,'#lib-book-save');assert 'Dans mon coffre' in p.locator('#lib-book-save').inner_text()
    if w==390:p.screenshot(path='/tmp/MR-060C15-mots.png')
    click(p,'#lib-book-back');click(p,'#lib-book-options');fit(p);click(p,'[data-book-mode="oral"]')
    if w==390:p.screenshot(path='/tmp/MR-060C15-outils.png')
    click(p,'#lib-book-back');assert 'Lecture à voix haute' in p.locator('#lib-reader-mode').inner_text();click(p,'#lib-narrate')
    p.wait_for_function("document.getElementById('lib-reading-status').textContent.includes('Page écoutée')",timeout=10000)
    assert p.evaluate("window.__spoken.length>0")
   if n in ([1,6,14,37,39] if w==390 else [14,37]):
    seen=set();steps=0
    while p.locator('#lib-page-next').count():
     fit(p);title=p.locator('.lib-reader-header h1').inner_text();idx=int(re.match(r'Chapitre (\d+)',title).group(1))-1
     if p.locator('#lib-read-questions').count() and idx not in seen:
      fast(p,'#lib-read-questions');book=p.evaluate(f'MRBOOK060_DATA.books.find(b=>b.id==="{id}")');qs=[q for q in book['questions'] if q['chapterId']==book['chapters'][idx]['id']]
      for q in qs:
       fit(p);assert q['question'] in p.locator('#mr-library').inner_text();fast(p,'[data-lib-q="'+str(q['answer'])+'"]');assert 'Bravo' in p.locator('#lib-answer-feedback').inner_text();fast(p,'#lib-question-next')
      if n==37 and idx==0:
       click(p,'#lib-reflect-open');p.locator('#lib-reflect-response').fill('Je pense que rendre l’argent répare une partie de l’erreur.');click(p,'#lib-reflect-save');assert 'enregistrée' in p.locator('#lib-tool-status').inner_text()
       if w==390:p.screenshot(path='/tmp/MR-060C15-reflexion.png')
       click(p,'#lib-back')
      fast(p,'#lib-question-back');seen.add(idx)
     fast(p,'#lib-page-next');steps+=1;assert steps<350
    assert 'Livre terminé' in p.locator('#mr-library').inner_text(),id;fast(p,'#lib-finish-back');print('FULL',w,id,steps,flush=True)
   else:
    click(p,'#lib-back');click(p,'#lib-back')
   print('OPEN',w,id,flush=True)
  click(p,'[data-lib-tab="journal"]');fit(p);assert 'Mon carnet' in p.locator('#mr-library').inner_text();assert p.evaluate("Object.keys(save['mr-library-060-v1'].wordEntries).length>=1 && Object.keys(save['mr-library-060-v1'].books['MR-LIV-037'].reflections).length>=1");assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save['hist-cle']===1");assert not errs,errs
  print('PASS width',w,flush=True);p.close();br.close()
