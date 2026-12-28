import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
seed={'mrfr001_s_0_0':1,'mrfr_val_s_0':1,'mrfr_val_s_0_date':123,'mrfr_val_a_0':1,'mrfr_diag_s_0':100,'mrfr_diag_s_0_history':[{'score':100}],'mrfr_diag_s_0_round':1,'mrfr_errors_s_0':[{'prompt':'fictif'}],'mrfr_phrase_attempt_s_0':1,'mrfr_bilan1_s':{'passed':True},'mrfr_val_s_35':1,'mrfr_bilan2_s':{'passed':True},'mrfr_dict_attempt_a_190':2,'mrfr_val_a_190':1,'mr055d_v1':{'mode':'s','courses':{'s-01':{'mastered':True,'best':100,'history':[],'session':None}},'fluence':{}},'mr055e_v1':{'mode':'s','courses':{'s-01':{'mastered':True,'best':100,'history':[],'session':{'draft':'texte fictif'}}}},'fl_1':{'c':10},'mathScore':42,'name':'Profil test','legacy':{'x':1}}
other={'g':json.dumps({'mrfr_val_s_0':1,'mathScore':7}),'r':'{}'}
prof={'cur':'p1','list':[{'id':'p1','name':'Camille test','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]},{'id':'p2','name':'Autre profil','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{'p2':other}}
def data(p):return p.evaluate("JSON.parse(localStorage.getItem('mgram'))")
def launch(br,w):
 p=br.new_page(viewport={'width':w,'height':844},is_mobile=True,has_touch=True)
 p.add_init_script('sessionStorage.setItem("mr-skip","app");if(!sessionStorage.getItem("seeded")){sessionStorage.setItem("seeded","1");localStorage.setItem("mgram",'+json.dumps(json.dumps(seed,ensure_ascii=False))+');localStorage.setItem("mr-prof",'+json.dumps(json.dumps(prof,ensure_ascii=False))+');}')
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.wait_for_function("typeof MRNIV!=='undefined'&&typeof MRNIV.installFrenchReset==='function'");p.locator('#app').wait_for();p.wait_for_timeout(300);p.evaluate("MRNIV.cpHome('fr')");p.locator('[data-mr-reset]').wait_for();return p,errors

def modal(p,scope):
 p.locator('[data-mr-reset]').click();d=p.locator('#mr-reset-dialog');d.wait_for();assert p.locator('#mr-reset-confirm').is_disabled();d.locator('input[value="'+scope+'"]').check();assert p.locator('#mr-reset-confirm').is_enabled();return d

def confirm(p,accept=True):
 p.once('dialog',lambda d:d.accept() if accept else d.dismiss());p.locator('#mr-reset-confirm').click()

def check_other(p):
 assert p.evaluate("JSON.parse(localStorage.getItem('mr-prof')).data.p2")==other
 assert data(p)['mathScore']==42 and data(p)['fl_1']==seed['fl_1'] and data(p)['legacy']==seed['legacy']
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  for w in [320,375,390,428,768,1024]:
   p,errors=launch(br,w);before=data(p);d=modal(p,'all');assert d.evaluate('(e)=>e.scrollWidth<=e.clientWidth') and p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.locator('#mr-reset-cancel').click();assert data(p)==before
   modal(p,'all');
   if w==390:p.screenshot(path='/tmp/mr-reset-390.png');
   confirm(p,False);assert data(p)==before and p.locator('#mr-reset-dialog').is_visible();p.locator('#mr-reset-cancel').click()
   p.locator('[data-frsection="-2"]').click();p.locator('[data-frsection="0"]').click();modal(p,'domain:0');confirm(p);p.locator('text=Parcours réinitialisé. Tu peux recommencer.').wait_for();after=data(p);assert 'mrfr_val_s_0' not in after and 'mrfr_errors_s_0' not in after and 'mrfr_bilan1_s' not in after;assert after['mrfr_val_s_35']==1 and after['mr055d_v1']==seed['mr055d_v1'];check_other(p)
   p.locator('[data-frcourse="0"]').click();assert p.locator('[data-frlesson="0"]').is_enabled() and p.locator('[data-frlesson="1"]').is_disabled();p.locator('#mrfr-a').click();assert p.locator('[data-frlesson="0"]').is_disabled()
   modal(p,'all');confirm(p);after=data(p);assert not any(k.startswith(('mrfr001_','mrfr_','mr055d_','mr055e_')) for k in after),after;check_other(p);p.reload(wait_until='domcontentloaded');p.wait_for_function("typeof MRNIV!=='undefined'");assert not any(k.startswith(('mrfr001_','mrfr_','mr055d_','mr055e_')) for k in data(p));check_other(p);assert not errors,errors;p.close();print(f'{w}px : annulation, confirmation, domaine, totalité, verrouillage et profils protégés',flush=True)
  p,errors=launch(br,390);p.evaluate('GO.r()');p.locator('#mr055d [data-mr-reset]').wait_for();modal(p,'reading');confirm(p);assert 'mr055d_v1' not in data(p) and 'mr055e_v1' in data(p) and 'mrfr_val_s_0' in data(p);check_other(p)
  p.evaluate('GO.e()');p.locator('#mr055e [data-mr-reset]').wait_for();modal(p,'writing');confirm(p);assert 'mr055e_v1' not in data(p) and 'mrfr_val_s_0' in data(p);check_other(p);assert not errors,errors;p.close();print('Lecture, écriture et brouillons réinitialisés séparément',flush=True)
  p,errors=launch(br,390);before=data(p);modal(p,'all');p.evaluate("()=>{const real=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='mgram')throw new Error('test stockage indisponible');return real.call(this,k,v)}}");confirm(p);assert 'pas été enregistrée' in p.locator('#mr-reset-dialog [role=alert]').inner_text();assert data(p)==before;p.locator('#mr-reset-cancel').click();assert not errors,errors;p.close();print('Panne de stockage : aucune suppression effective',flush=True)
  br.close()
finally:server.shutdown()
