import pathlib, threading, functools, re, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  # Sur GitHub, on utilise le Chrome déjà installé sur la machine.
  browser=p.chromium.launch(executable_path=os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE") or None,channel="chrome" if os.environ.get("CI") else None,args=["--no-sandbox","--disable-dev-shm-usage"])
  page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  page.on("response",lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 and r.url.startswith(f"http://127.0.0.1:{server.server_port}") and r.request.resource_type in ("script","document","stylesheet") else None)
  url=f"http://127.0.0.1:{server.server_port}/"
  # Instrument only the test response, not the production source.
  def instrument(route):
   source=(root/"mr-niveaux.js").read_text()
   marker="MRNIV.cpHome=function(kind)"
   assert marker in source
   hook="""window.__mrQA={start:function(m,k){mode=m;current=k;frSection=5;frCourse=Math.floor(k/5);begin('train')},target:function(){return evalQuestion().target},question:function(){return evalQuestion()},state:function(){return {phase:phase,pos:pos,validated:acquired(current),next:unlocked(current+1),current:current,mode:mode}},seed:function(k,m){save[vk(k,m||'s')]=1},lesson:function(m,k){mode=m;current=k;frSection=5;frCourse=Math.floor(k/5);lesson()},clear:function(m,k){delete save[vk(k,m)];delete save['mrfr_dict_attempt_'+m+'_'+k]}};"""
   route.fulfill(status=200,content_type="application/javascript",body=source.replace(marker,hook+marker,1))
  page.route(re.compile(r"/mr-niveaux\.js(?:\?.*)?$"),instrument)
  # Utiliser le parcours existant vers l’accueil au lieu de masquer le splash,
  # dont le minuteur pourrait rouvrir l’interface de sélection pendant la recette.
  page.add_init_script("sessionStorage.setItem('mr-skip','app')")
  page.goto(url,wait_until="load")
  page.wait_for_function("!!window.__mrQA")
  page.locator("#app").wait_for(state="visible")
  assert not errors,errors
  page.evaluate("()=>{__mrQA.seed(189);__mrQA.start('s',190)}")
  assert not page.evaluate("__mrQA.state().next")
  page.locator("#mrfr-audio").click()
  page.locator("#mrfr-write").fill("zzzz")
  page.locator("#mrfr-next").click()
  assert page.locator("#mrfr-feedback").inner_text().strip()
  def answer():
   page.locator("#mrfr-write").fill(page.evaluate("__mrQA.target()"))
   page.locator("#mrfr-next").click()
   page.locator("#mrfr-next").click()
  for _ in range(10): answer()
  assert page.evaluate("__mrQA.state().phase")=="test"
  for _ in range(10): answer()
  assert page.evaluate("__mrQA.state().validated")
  assert page.evaluate("__mrQA.state().next")
  assert not errors,errors
  print("PASS: chargement, audio, correction, évaluation, déblocage",flush=True)
  # Open every level through its actual mini-lesson and use rendered controls for all 20 questions.
  results=[]
  for mode in ("s","a"):
   for level in range(155,220):
    result=page.evaluate("""([m,k])=>{
      __mrQA.clear(m,k); if(k>0)__mrQA.seed(k-1,m);
      __mrQA.lesson(m,k);
      if(!document.querySelector('#mrfr-lesson'))throw Error('mini-leçon absente');
      const start=()=>{let b=document.querySelector('#mrfr-start');if(!b)throw Error('bouton démarrer absent');b.click()};
      start();start();
      let count=0, phases={};
      while(count<20){
       const st=__mrQA.state(),q=__mrQA.question();phases[st.phase]=(phases[st.phase]||0)+1;
       if(q.written){const input=document.querySelector('#mrfr-write');if(!input)throw Error('champ absent');input.value=q.target;input.dispatchEvent(new Event('input',{bubbles:true}));}
       else {const b=document.querySelector('[data-franswer="'+q.answer+'"]');if(!b)throw Error('choix absent');b.click();}
       let next=document.querySelector('#mrfr-next');if(!next)throw Error('validation absente');next.click();
       if(!document.querySelector('#mrfr-feedback').textContent.trim())throw Error('correction absente');
       document.querySelector('#mrfr-next').click();count++;
      }
      const st=__mrQA.state();if(!st.validated||phases.train!==10||phases.test!==10)throw Error(JSON.stringify({m,k,st,phases}));
      return {m,k,count,phases};
    }""",[mode,level])
    results.append(result)
   print(f"PASS: parcours {mode}, 65 niveaux et 1300 interactions de réponse",flush=True)
  assert len(results)==130
  assert sum(x["count"] for x in results)==2600
  assert not errors,errors
  print("PASS: 130 niveaux, 2600 réponses via DOM, aucune erreur réseau/script",flush=True)
  browser.close()
finally:
 server.shutdown()
