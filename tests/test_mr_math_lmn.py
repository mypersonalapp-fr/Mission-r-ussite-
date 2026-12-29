"""Real browser controls, no seeded certifications: isolated fictitious CE1 profiles."""
import os,json,pathlib,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
H=r"""window.LQA={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Missing '+s+' '+app.innerText.slice(0,300));b.click()},
 respond:(q,bad=false)=>{let C=LQA.click,a=q.expected;if(q.kind==='choice'){C('[data-lm-option="'+q.data.options.indexOf(bad?q.data.options.find(x=>x!==a):a)+'"]')}else{(Array.isArray(a)?a:[a]).forEach((v,i)=>{let f=document.querySelector('[data-lm-field="'+i+'"]');f.value=String(v+(bad&&i===0?1:0));f.dispatchEvent(new Event('input',{bubbles:true}))})}C('#lm-check')},
 openCheck:id=>{GO.m();LQA.click('#m6-bilans');LQA.click('[data-m6-check="'+id+'"]')},
 run:(id,errors=0,isCheck=true)=>{if(isCheck)LQA.openCheck(id);else{GO.m();LQA.click('#m6-catalog');let c=MRMATH056E.entry(id);LQA.click('[data-m6-track='+c.track+']');LQA.click('[data-m6-domain='+c.domain+']');LQA.click('[data-m6-course="'+id+'"]');LQA.click('#m6-start')}let sig=[],count=0;for(let i=0;i<45&&!document.querySelector('#math-retry');i++){let q=M[cur.m].steps[cur.i];if(q.t==='teach'){if(document.querySelector('#toq'))LQA.click('#toq');LQA.click('#next');continue}if(q.phase==='assessment'){sig.push(q.sig);if(count++<errors){LQA.respond(q,true);if(document.querySelector('#next'))throw Error('wrong accepted');LQA.respond(q,true);LQA.click('#lm-reveal')}else LQA.respond(q)}else LQA.respond(q);LQA.click('#next')}let r=MRMATH056B.peek(save,id).last;return{correct:r.correct,total:r.total,status:r.status,complete:r.complete,sig}}
}"""
def make(br,name):
 p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);err=[];p.on('pageerror',lambda e:err.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 profile={'cur':'p1','list':[{'id':'p1','name':name,'av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('lmseed')){sessionStorage.setItem('lmseed','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram','{}')}")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHLM&&!!window.MRNIV&&!!window.MRMATHMEASURES056I');p.evaluate(H);return p,err
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  for name,errors in [('Fragile fictif',8),('Intermédiaire fictif',4),('Avancé fictif',0)]:
   p,err=make(br,name);p.evaluate('GO.m()');assert p.evaluate("MRMATHLM.metrics(save).stats.s.certified===0&&MRMATHLM.metrics(save).stats.s.total===410&&MRMATHLM.metrics(save).stats.a.total===434")
   checks=p.evaluate("MRMATHLM_DATA.checks.map(c=>c.id)")
   for id in checks:
    r=p.evaluate("([id,n])=>LQA.run(id,n)",[id,errors]);assert (r['correct'],r['total'],r['complete'])==(13-errors,13,True),(id,r)
    print('PASS',name,id,r['correct'],'/13',flush=True)
    if id==checks[0]:
     r2=p.evaluate("([id,n])=>LQA.run(id,n)",[id,errors]);assert not set(r['sig'])&set(r2['sig'])
   assert p.evaluate("MRMATHLM.metrics(save).stats.s.certified===0")
   for id in ['rang1','rang2','rang100','doublemoitie']:
    for track in ['s','a']:
     r=p.evaluate("id=>LQA.run(id,0,false)",f'm056lm-{id}-{track}');assert r['correct']==r['total']==10 and r['status']=='passed',r
   assert p.evaluate("MRMATHLM.metrics(save).stats.s.certified===4&&MRMATHLM.metrics(save).stats.a.certified===4")
   print('PASS',name,'8 niveaux effectivement acquis',flush=True)
   if errors==0:
    for w in [320,375,390,428,768,1280]:
     p.set_viewport_size({'width':w,'height':844})
     for selector in ['#m6-calendar','#m6-bilans','#m6-due','#m6-report']:
      p.evaluate('GO.m()');p.locator(selector).click();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,selector)
     p.evaluate('GO.m()');p.locator('#m6-calendar').click()
     for n in [15,20,30]:
      p.locator('[data-m6-duration="'+str(n)+'"]').click();assert p.evaluate("MRMATHLM.dayPlan(save(),undefined,new Date(),"+str(n)+").items.reduce((s,x)=>s+x.minutes,0)<="+str(n))
    print('PASS 24 écrans et 18 durées',flush=True)
   p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHLM');assert p.evaluate("MRMATHLM.metrics(save).stats.s.certified===4")
   assert not err,err;p.close()
  br.close()
finally:server.shutdown()
