import pathlib,threading,functools,os,json,collections
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette variantes','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
old={'lab-bil':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':100,'history':[{'correct':14,'total':14,'status':'passed','ended':100}], 'active':{'started':101,'status':'in-progress','expected':[1],'items':{'1':{'complete':True,'success':True}}}}}}}
# Isolated variant checks use fictitious already-confirmed prerequisites for the three advanced missions.
for prereq in ('ge-2','ge-1','m-mul','m056e-clock-bilan','m056e-time-units'):
 old['mr_math_056b_v1']['courses'][prereq]={'certified':True,'certifiedAt':50,'history':[]}
# The bank is observed after actual app boot, by opening each menu. No hidden simulated module list.
inventory="""()=>{GO.h();document.querySelector('[data-sub=m]').click();let c=document.querySelector('#mrch [data-go=m]');if(c)c.click();const ids=new Set();for(const t of ['s','a']){GO.m();document.querySelector('#m6-catalog').click();document.querySelector('[data-m6-track='+t+']').click();for(const domain of [...document.querySelectorAll('[data-m6-domain]')].map(x=>x.dataset.m6Domain)){document.querySelector('[data-m6-domain='+domain+']').click();document.querySelectorAll('[data-m6-course]').forEach(x=>ids.add(x.dataset.m6Course));document.querySelector('#m6-back').click()}}return M.filter(m=>ids.has(m.id)&&m.mth&&!m.cp&&!m.ce2&&!m.mathCoverage&&!m.mathSchool056E).map(m=>({id:m.id,steps:m.steps}))}"""
def unique(ms,omit=()):
 d=collections.Counter()
 for m in ms:
  for q in m['steps']:
   if q['t']=='teach':continue
   d[json.dumps({k:v for k,v in q.items() if k not in omit},sort_keys=True,ensure_ascii=False)]+=1
 return sum(n-1 for n in d.values()),sum(n>1 for n in d.values()),sum(d.values())
def editor(q):
 q=dict(q)
 for k in ['q','ok','ko','hint','say','html','pic','vis']:
  if isinstance(q.get(k),str):
   import re
   q[k]=re.sub(r'\b1 heures\b','1 heure',q[k]);q[k]=re.sub(r'((?:Léa|Zoé|Nina) part[^.]+\.) Combien de temps est-il parti',r'\1 Combien de temps est-elle partie',q[k]);q[k]=re.sub(r'((?:Léa|Zoé) a[^.]+\.) Il en donne la moitié à sa sœur\. Combien en donne-t-il',r'\1 Elle en donne la moitié à sa sœur. Combien en donne-t-elle',q[k]);q[k]=re.sub(r'\bun colle\b','une colle',q[k]);q[k]=re.sub(r'\bUn colle\b','Une colle',q[k]);q[k]=re.sub(r'\bde arêtes\b','d’arêtes',q[k]);q[k]=re.sub(r'\b1 carreaux\b','1 carreau',q[k]);q[k]=re.sub(r'\b0 face plate\b','aucune face plane',q[k])
 return q
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  def make(before):
   p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-mul-056d*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-div-056e*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-fractions-056h*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-geometry-056j*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-problems-056g*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-mental-056f*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-add-056c*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-num-056b*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated previous-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.route('**/mr-math-data-056k*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'))
   if before:p.route('**/mr-math-056c.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='window.MRMATH056C={apply:()=>({changed:0})};'))
   p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed')){sessionStorage.setItem('seed','1');localStorage.setItem('mgram',"+json.dumps(json.dumps(old))+");localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");}")
   p.goto(url,wait_until='load');p.wait_for_function('!!window.MRMATH056C&&!!window.MRNIV');return p,errors
  before,errs0=make(True);original=before.evaluate(inventory);before.close()
  page,errs=make(False);modified=page.evaluate(inventory)
  drop=('hint','ok','ko','nt','fok','fko','lead')
  print('APPLIED',page.evaluate('MRMATH056C_APPLIED'),flush=True)
  assert len(original)==len(modified)==199,(len(original),len(modified))
  assert unique(original)==(88,83,2589),unique(original)
  assert unique(modified)==(0,0,2589),unique(modified)
  assert unique(original,drop)[0]==106 and unique(modified,drop)[0]==0,(unique(original,drop),unique(modified,drop))
  changed=page.evaluate("MRMATH056C_APPLIED");assert changed['changed']==106 and not changed['skipped'],changed
  cases=page.evaluate("MRMATH056C.cases.map(c=>({id:c.id,i:c.i,step:c.step}))")
  targets={(c['id'],c['i']) for c in cases}
  orig={m['id']:m['steps'] for m in original};mod={m['id']:m['steps'] for m in modified}
  assert orig.keys()==mod.keys()
  edits=set()
  for id,a in orig.items():
   b=mod[id];assert len(a)==len(b),id
   for i,(oldq,newq) in enumerate(zip(a,b)):
    if (id,i) in targets:
     assert oldq['t']==newq['t'] and oldq.get('nt')==newq.get('nt'),(id,i)
     assert oldq!=newq,(id,i)
    else:
     assert editor(oldq)==newq,(id,i)
     if oldq!=newq:edits.add((id,i))
  print('PASS',len(original),'modules, 2589 exercices, 88 → 0 répétitions exactes, 106 → 0 hors feedback ;',len(edits),'corrections éditoriales hors variantes',flush=True)
  assert page.evaluate("MRMATH056C.apply(M).changed===0")
  assert page.evaluate("save['lab-bil']===1&&save.mrfr_val_s_0===1&&MRMATH056B.peek(save,'lab-bil').certified&&MRMATH056B.peek(save,'lab-bil').certifiedAt===100")
  # Browser exercises use the real rendered controls. The test selects an existing exercise,
  # not a synthetic solution state; jumping bypasses earlier steps solely for isolated widget QA.
  page.evaluate("""window.VQA={map:Object.fromEntries(MRMATH056C.cases.map(c=>[c.id+':'+c.i,c])),tab:id=>['lab-bil','pav-bil','g-seg','g-reg','g-per','g-air','g-fsa','g-ang'].includes(id)?'geo':['pt-bil','p-tmp','p-dbm'].includes(id)?'sg':id==='he-bil'?'heu':['n-s1','c-10','c-t','dv-3','dv-4'].includes(id)?'f':id==='as-56'?'ast':['fh-eg','fh-col'].includes(id)?'fra':'nb',click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error(s);b.click()},open:(id)=>{let c=MRMATH056E.entry(id);if(!c)throw Error('module absent '+id);GO.m();document.querySelector('#m6-catalog').click();if(c.track==='a')document.querySelector('[data-m6-track=a]').click();document.querySelector('[data-m6-domain='+c.domain+']').click();let b=document.querySelector('[data-m6-course='+id+']');if(!b)throw Error('cours invisible '+id);b.click();let launch=document.querySelector('#m6-start');if(!launch||launch.disabled)throw Error('cours verrouillé '+id);launch.click()},show:(id,i)=>{VQA.open(id);let c=VQA.map[id+':'+i],m=M[cur.m],k=m.steps.findIndex(x=>x.t===c.step.t&&x.q===c.step.q&&(x.pic??null)===(c.step.pic??null)&&(x.vis??null)===(c.step.vis??null));if(k<0)throw Error('support introuvable '+id+':'+i);cur.i=k;st={};step();if(!document.querySelector('#app').innerText.includes(c.step.q))throw Error('consigne non rendue '+id+':'+i);return k},answer:async(id,i)=>{let k=VQA.show(id,i),q=M[cur.m].steps[k];if(q.t==='choice')VQA.click('[data-k="'+q.ans+'"]');else if(q.t==='num'){for(let v of String(q.ans))VQA.click('[data-nk="'+v+'"]');VQA.click('[data-nk="✓"]')}else if(q.t==='fr'){for(let x=0;x<(q.k==='tap'?q.target:q.n);x++)VQA.click('#frc [data-i="'+x+'"]');if(q.k==='tap')VQA.click('#frv');else await new Promise(r=>setTimeout(r,650));VQA.click('#frx [data-k="'+q.fa+'"]')}else if(q.t==='match'){q.pairs.forEach((p,x)=>{VQA.click('[data-l="'+x+'"]');VQA.click('[data-r="'+x+'"]')})}else throw Error(q.t);if(!document.querySelector('#next')||!document.querySelector('.fb.ok'))throw Error('réponse rejetée '+id+':'+i);let a=MRMATH056B.peek(save,id).active;if(a.contentVersion!=='056c-1'||a.items[k]?.error||!a.items[k]?.success)throw Error('télémétrie incorrecte '+id+':'+i);return true}}""")
  page.evaluate("VQA.show('lab-bil',1)")
  assert page.evaluate("MRMATH056B.peek(save,'lab-bil').history.some(x=>x.status==='interrupted'&&x.started===101)&&MRMATH056B.peek(save,'lab-bil').certified&&MRMATH056B.peek(save,'lab-bil').certifiedAt===100&&MRMATH056B.peek(save,'lab-bil').active.contentVersion==='056c-1'")
  # 106 new correct-answer interactions, with actual controls.
  count=0
  for c in cases:
   assert page.evaluate("([id,i])=>VQA.answer(id,i)",[c['id'],c['i']]),c
   count+=1
  reps={}
  for c in cases:reps.setdefault(c['id'],c['i'])
  widths=[320,375,390,428,768,1024]
  samples=0
  for w in widths:
   page.set_viewport_size({'width':w,'height':844})
   for id,i in reps.items():
    page.evaluate("([id,i])=>VQA.show(id,i)",[id,i])
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(w,id)
    samples+=1
  assert not errs0 and not errs,(errs0,errs)
  print('PASS',count,'réponses nouvelles rendues ;',samples,'écrans sur six largeurs ; anciens acquis et essai interrompu conservés, nouvelle version enregistrée ; aucune erreur JS',flush=True)
  br.close()
finally:server.shutdown()
