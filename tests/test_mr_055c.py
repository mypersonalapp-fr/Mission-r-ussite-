import pathlib, threading, functools, re, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  # Sur GitHub, on utilise le Chrome déjà installé sur la machine.
  browser=p.chromium.launch(channel="chrome" if os.environ.get("CI") else None)
  page=browser.new_page()
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  page.on("response",lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 and r.url.startswith(f"http://127.0.0.1:{server.server_port}") and r.request.resource_type in ("script","document","stylesheet") else None)
  url=f"http://127.0.0.1:{server.server_port}/"
  # Instrument only the test response, not the production source.
  def instrument(route):
   source=(root/"mr-niveaux.js").read_text()
   marker="MRNIV.cpHome=function(kind)"
   assert marker in source
   hook="""window.__mrQA={start:function(m,k){mode=m;current=k;frSection=5;frCourse=Math.floor(k/5);begin('train')},target:function(){return evalQuestion().target},state:function(){return {phase:phase,pos:pos,validated:acquired(current),next:unlocked(current+1)}},seed:function(k){save[vk(k,'s')]=1}};"""
   route.fulfill(status=200,content_type="application/javascript",body=source.replace(marker,hook+marker,1))
  page.route(re.compile(r"/mr-niveaux\.js(?:\?.*)?$"),instrument)
  page.goto(url,wait_until="load")
  page.wait_for_function("!!window.__mrQA")
  # Passer l'écran d'accueil (il recouvre les boutons des exercices).
  page.wait_for_selector("#mrn",state="visible")
  page.evaluate("()=>{document.getElementById('mrn').style.display='none'}")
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
  print("PASS: chargement, audio, correction, évaluation, déblocage")
  browser.close()
finally:
 server.shutdown()
