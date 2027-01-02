"""Entraînements réels et conservation des brouillons, profil fictif."""
import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
profile={'cur':'p1','list':[{'id':'p1','name':'Fictif heure','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'me-1':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'m056i-28-s':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
openroute="""GO.m();document.querySelector('#m6-catalog').click();document.querySelector('[data-m6-domain=temps]').click();document.querySelector('#m6-heure').click();document.querySelector('#hr-practice').click()"""
H=r"""window.HRQA={a:()=>MRHEUREV2_EX.state(save).active,answer:(bad=false)=>{let a=HRQA.a(),q=a.questions[a.i],C=MRHEUREV2_CLOCK;function input(sel,v){let x=document.querySelector(sel);x.value=String(v);x.dispatchEvent(new Event('input',{bubbles:true}))}
if(q.kind==='read'){let h=Math.floor(q.expected/60),m=q.expected%60;input('#hr-a-h',q.full?h:h||12);input('#hr-a-m',bad?(m+1)%60:m)}
else if(q.kind==='number')input('#hr-a-number',q.expected+(bad?1:0))
else if(q.kind==='choice')document.querySelector('[data-hr-option="'+(bad?(q.expected+1)%q.options.length:q.expected)+'"]').click()
else {let t=a.draft??q.initial,target=q.full?q.expected:q.expected%720;if(bad)target=(target+1)%(q.full?1440:720);
function step(n){document.querySelector('[data-hr-step="'+n+'"]').click();t=C.norm(t+n)}
let h=()=>q.full?Math.floor(t/60):Math.floor(t/60)%12,th=Math.floor(target/60);
while(h()!==th){step(60)}
while(t%60!==target%60){let diff=target%60-t%60;step(Math.abs(diff)>=5?(diff>0?5:-5):(diff>0?1:-1))}
}
document.querySelector('#hr-a-check').click();}}"""
try:
 with sync_playwright() as pw:
  exe=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE');br=pw.chromium.launch(executable_path=exe or None,channel='chrome' if os.environ.get('CI') and not exe else None,args=['--no-sandbox','--disable-dev-shm-usage']+(['--single-process'] if exe else []))
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seedheure')){sessionStorage.setItem('seedheure','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  url=f'http://127.0.0.1:{server.server_port}/';p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRHEUREV2_EX&&!!window.MRNIV&&typeof GO!="undefined"');p.evaluate(openroute);p.evaluate(H)
  assert p.evaluate("!Object.hasOwn(save,MRHEUREV2_EX.KEY)")
  count=0;checks=0
  for topic in ['aiguilles','entieres','cinq','demie','quarts','exactes','journee','durees','bilan']:
   p.locator('[data-hr-topic="'+topic+'"]').click()
   for i in range(10):
    q=p.evaluate('HRQA.a().questions[HRQA.a().i]')
    assert p.locator('#hr-a-clock svg').get_attribute('aria-label')=='Cadran à deux aiguilles'
    for w in [320,390,428,768]:
     p.set_viewport_size({'width':w,'height':844});assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(topic,i,w);checks+=1
    p.set_viewport_size({'width':390,'height':844})
    if topic=='entieres' and i==0:
     if q['kind']=='read':p.locator('#hr-a-h').fill('7')
     else:p.locator('[data-hr-step="60"]').click()
     prior=p.evaluate('JSON.stringify(HRQA.a())')
     p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRHEUREV2_EX&&!!window.MRNIV&&typeof GO!="undefined"');p.evaluate(openroute);p.evaluate(H);p.locator('#hr-a-resume').click()
     assert p.evaluate('JSON.stringify(HRQA.a())')==prior
     if os.environ.get('MR_CAPTURE_DIR'):p.screenshot(path=os.environ['MR_CAPTURE_DIR']+'/heure-exercice.png',full_page=True)
    if topic=='quarts' and i==1:p.locator('.hr-help summary').click()
    bad=topic=='quarts' and i==0
    p.evaluate('b=>HRQA.answer(b)',bad)
    assert p.locator('#hr-a-next').is_visible(),(topic,i,q,p.locator('#mrheure').inner_text())
    r=p.evaluate('HRQA.a().results[HRQA.a().i]');assert r['correct']==(not bad),(topic,i,q,r);assert r['firstCorrect']==(not bad and not(topic=='quarts' and i==1)),r
    p.locator('#hr-a-next').click();count+=1
   assert p.locator('#hr-a-again').is_visible()
   assert p.evaluate('HRQA.a().done')
   p.locator('#hr-a-back').click();p.locator('#hr-practice').click()
  assert p.evaluate('MRHEUREV2_EX.state(save).history.length')==9
  assert p.evaluate("MRMATH056B.peek(save,'m056i-28-s').certifiedAt===123&&save['me-1']===1&&save['mrfr_val_s_0']===1")
  assert not errs,errs;print(f'PASS {count} réponses, {checks} largeurs, reprise, aide et erreur, 9 bilans distincts; acquis conservés')
  br.close()
finally:server.shutdown()
