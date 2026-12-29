"""Integrated trajectory: actual app controls, separate virgin fictitious profiles, no seeded certifications."""
import ast, collections, functools, json, os, pathlib, threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
# Reuse the versioned solvers, not their seeded test fixtures or navigation scripts.
solvers=['num_056b','add_056c','mul_056d','div_056e','mental_056f','problems_056g','fractions_056h','geometry_056j','data_056k','measures_056i','lmn']
def solver(name):
 src=(ROOT/'tests'/('test_mr_math_'+name+'.py')).read_text()
 h=next(ast.literal_eval(x.value) for x in ast.parse(src).body if isinstance(x,ast.Assign) and any(isinstance(t,ast.Name) and t.id=='H' for t in x.targets))
 if name=='lmn':
  old="run:(id,errors=0,isCheck=true)=>{if(isCheck)"
  assert old in h
  h=h.replace(old,"run:(id,errors=0,isCheck=true,opened=false)=>{if(!opened&&isCheck)").replace("else{GO.m();LQA.click('#m6-catalog');","else if(!opened){GO.m();LQA.click('#m6-catalog');",1)
 return h
H=r"""window.ANNUAL={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Missing/locked '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 open:id=>{let c=MRMATH056E.entry(id),click=ANNUAL.click;GO.m();click('#m6-catalog');click('[data-m6-track="'+c.track+'"]');click('[data-m6-domain="'+c.domain+'"]');if(c.domain==='geo'&&document.querySelector('[data-m6-geosection]'))click('[data-m6-geosection="'+(c.section??6)+'"]');click('[data-m6-course="'+id+'"]');click('#m6-start');if(M[cur.m].id!==id)throw Error('Wrong course '+id)},
 run:async id=>{ANNUAL.open(id);if(id.startsWith('m056n-'))return NQ.run(id,0,true);if(id.startsWith('m056a-'))return AQ.run(id,[],true);if(id.startsWith('m056m-'))return QMul.run(id,[],true);if(id.startsWith('m056v-'))return QDiv.run(id,[],true);if(id.startsWith('m056f-'))return QMed.run(id,[],true);if(id.startsWith('m056g-'))return QPG.run(id,[],true);if(id.startsWith('m056h-'))return QFH.run(id,[],true);if(id.startsWith('m056j-'))return QGJ.run(id,[],true);if(id.startsWith('m056k-'))return QDK.run(id,[],true);if(id.startsWith('m056i-'))return QMI.run(id,[],true);if(id.startsWith('m056lm-'))return LQA.run(id,0,false,true);throw Error('Unsupported active course '+id)},
 choose:track=>{let pending=MRMATH056E.inventory().filter(x=>!x.archived&&x.track===track&&!MRMATH056B.peek(save,x.id)?.certified).sort((a,b)=>a.period-b.period);if(!pending.length)return null;let first=pending[0].period;let ready=pending.find(x=>x.period===first&&MRMATH056E.allowed(save,x.id));if(!ready)throw Error('Blocked at period '+first+' '+JSON.stringify(pending.slice(0,10).map(x=>[x.id,MRMATH056E.blockers(save,x.id)])));return ready},
 count:()=>MRMATHLM.metrics(save).stats
}"""
def main():
 kind=os.environ.get('MR_PROFILE','advanced')
 tracks=['s','a'] if kind=='advanced' else ['s']
 profile={'cur':'p1','list':[{'id':'p1','name':'Recette annuelle fictive '+kind,'av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 results=[]
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('fullAnnualSeed')){sessionStorage.setItem('fullAnnualSeed','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram','{}')}")
  def init():
   p.wait_for_function('!!window.MRMATHLM&&!!window.MRNIV&&!!window.MRMATHMEASURES056I')
   for name in solvers:p.evaluate(solver(name))
   p.evaluate(H)
  p.goto(url,wait_until='domcontentloaded');init()
  assert p.evaluate("ANNUAL.count().s.certified===0&&ANNUAL.count().a.certified===0")
  # Different error patterns in the diagnostic and a new attempt; the diagnostic cannot grant individual course certifications.
  errors={'fragile':8,'intermediate':4,'advanced':0}[kind]
  if errors:
   first=p.evaluate("n=>LQA.run('m056l-diagnostic',n)",errors);second=p.evaluate("n=>LQA.run('m056l-diagnostic',n)",errors)
   assert first['correct']==13-errors and second['correct']==13-errors and not set(first['sig'])&set(second['sig'])
   print('DIAGNOSTIC',kind,first['correct'],'/13, replacement bank',flush=True)
  assert p.evaluate("ANNUAL.count().s.certified===0&&ANNUAL.count().a.certified===0")
  for track in tracks:
   totals={1:0,2:0,3:0,4:0,5:0}
   while True:
    c=p.evaluate("t=>ANNUAL.choose(t)",track)
    if c is None:break
    # Solvers return different summaries; the common evaluation record is authoritative.
    p.evaluate("id=>ANNUAL.run(id)",c['id'])
    result=p.evaluate("id=>MRMATH056B.peek(save,id).last",c['id'])
    assert result['status']=='passed' and result['complete'] and result['correct']==result['total'],(c,result)
    assert p.evaluate("id=>MRMATH056B.peek(save,id).certified===true",c['id'])
    totals[c['period']]+=1;results.append({'id':c['id'],'track':track,'period':c['period'],'score':result['correct'],'total':result['total']})
    print('PASS',kind,track,c['period'],c['id'],result['total'],flush=True)
    # Restore the same independently generated acquisition history periodically.
    if len(results)%50==0:
     before=p.evaluate("ANNUAL.count()");p.reload(wait_until='domcontentloaded');init();assert p.evaluate('ANNUAL.count()')==before
   print('PERIOD_TOTALS',kind,track,totals,flush=True)
  stats=p.evaluate('ANNUAL.count()');assert stats['s']['certified']==412 and stats['a']['certified']==(434 if 'a' in tracks else 0),stats
  assert len({x['id'] for x in results})==len(results)
  assert not errs,errs
  pathlib.Path('annual-'+kind+'.json').write_text(json.dumps({'profile':kind,'stats':stats,'results':results,'note':'Answers through existing rendered DOM controls; human-judgment geometry responses simulated by test adult confirmation.'},ensure_ascii=False,indent=2))
  print('ANNUAL_COMPLETE',kind,len(results),sum(x['total'] for x in results),stats,flush=True)
  br.close()
try:main()
finally:server.shutdown()
