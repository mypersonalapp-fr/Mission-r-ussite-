"""Numeric keyboard contract: native inputmode and explicit digit pad, not a physical iPhone test."""
import pathlib,threading,functools,os,json,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
# Static audit of all source inputs: numeric type requires a numeric/decimal input mode or global handling.
numeric=[];textual=[]
for f in [root/'index.html',*root.glob('*.js')]:
 for x in re.findall(r'<input\b[^>\n]{0,800}>',f.read_text(),re.I):
  if re.search(r'inputmode=[\"\'](?:numeric|decimal)|type=[\"\']number',x):numeric.append((f.name,x))
  if re.search(r'id=[\"\'](?:f-write|dicin|pname|fname|j-title|j-author|hin)[\"\']',x):textual.append((f.name,x));assert not re.search(r'inputmode=[\"\'](?:numeric|decimal)',x),x
assert len(numeric)>=25 and len(textual)>=5
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette clavier fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram', '{}');")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRNumericInput&&!!window.MRMATHMENTAL056F');
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  # Dynamic insertion, decimal preservation, PIN and written words.
  p.evaluate("()=>{let e=document.createElement('div');e.id='qa-key';e.innerHTML='<input id=qa-int type=number min=0 step=1><input id=qa-dec type=number step=0.01><input id=qa-word type=text><input id=qa-pin type=password inputmode=numeric maxlength=8><input id=qa-exp data-numeric=integer type=text>';document.body.append(e)}")
  p.wait_for_function("document.querySelector('#qa-int').dataset.mrNumeric==='numeric'")
  assert p.evaluate("['qa-int','qa-exp','qa-pin'].every(id=>document.getElementById(id).inputMode==='numeric')&&document.querySelector('#qa-dec').inputMode==='decimal'&&!document.querySelector('#qa-word').hasAttribute('inputmode')&&document.querySelector('#qa-pin').type==='password'")
  p.evaluate("document.querySelector('#qa-key').remove()")
  p.evaluate("()=>{let cs={};for(const l of [...MRMATHNUM056B_DATA.levels,...MRMATHADD056C_DATA.levels,...MRMATHMUL056D_DATA.levels,...MRMATHDIV056E_DATA.levels,...MRMATHMENTAL056F_DATA.levels])cs[l.id]={certified:true,certifiedAt:1,history:[]};save.mr_math_056b_v1={courses:cs};persist()}")
  for id in ['m056n-01-s','m056a-01-s','m056m-01-s','m056v-01-s','m056f-03-s']:
   p.evaluate("id=>{let c=MRMATH056E.entry(id);GO.m();document.querySelector('#m6-catalog').click();document.querySelector('[data-m6-track='+c.track+']').click();document.querySelector('[data-m6-domain='+c.domain+']').click();document.querySelector('[data-m6-course='+id+']').click();document.querySelector('#m6-start').click();let m=M[cur.m];cur.i=m.steps.findIndex(s=>s.phase==='assessment');st={};step()}",id)
   p.wait_for_timeout(50);assert p.evaluate("[...document.querySelectorAll('input[inputmode=numeric],input[type=number]')].every(e=>e.inputMode==='numeric'||e.inputMode==='decimal')"),id
   assert p.locator('input[inputmode=numeric],input[inputmode=decimal],button[data-nk],button[data-mf-key]').count()>0,id
   print('PASS keyboard',id,flush=True)
  p.locator('[data-mf-key="7"]').click();p.locator('[data-mf-field="0"]').evaluate("e=>e.value==='7'")
  assert p.locator('[data-mf-field="0"]').input_value()=='7';p.locator('[data-mf-key="⌫"]').click();assert p.locator('[data-mf-field="0"]').input_value()==''
  assert p.evaluate("[...document.querySelectorAll('.mf-pad button')].every(e=>e.getBoundingClientRect().height>=44)")
  assert not errs,errs;print('PASS',len(numeric),'déclarations numériques,',len(textual),'champs texte protégés, insertion dynamique, décimales, PIN et pavé réel',flush=True);br.close()
finally:server.shutdown()
