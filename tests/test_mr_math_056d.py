import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette CE1 fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'lab-bil':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','correct':14,'total':14,'ended':123}]}}}}
# Scope: verify new assessments after the school fraction prerequisites were confirmed in a fictitious profile.
for prereq in ('fh-cpt','fr-4'):
 seed['mr_math_056b_v1']['courses'][prereq]={'certified':True,'certifiedAt':100,'history':[]}
harness=r"""window.DQA={
 click:s=>{const b=document.querySelector(s);if(!b||b.disabled)throw Error('Contrôle '+s+' '+document.querySelector('#app')?.innerText.slice(0,120));b.click()},
 type:(sel,v)=>{let e=document.querySelector(sel);if(!e||e.disabled)throw Error('Champ '+sel);e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},
 open:(id)=>{let c=MRMATH056E.entry(id);if(!c)throw Error('module absent '+id);GO.m();document.querySelector('#m6-catalog').click();if(c.track==='a')document.querySelector('[data-m6-track=a]').click();document.querySelector('[data-m6-domain='+c.domain+']').click();let b=document.querySelector('[data-m6-course='+id+']');if(!b)throw Error('cours invisible '+id);b.click();let launch=document.querySelector('#m6-start');if(!launch||launch.disabled)throw Error('cours verrouillé '+id);launch.click()},
 now:()=>M[cur.m].steps[cur.i],
 field:(q,wrong)=>{DQA.type('#m6-n',wrong?q.expected+1:q.expected);DQA.type('#m6-d',q.n);DQA.click('[data-m6-model="'+q.ans+'"]')},
 collect:(q,wrong=false)=>{if(wrong){let actual=q.observations[0];DQA.click('[data-m6-group="'+((actual+1)%q.categories.length)+'"]');if(st.m056d.obs!==0)throw Error('Mauvaise catégorie comptée')}
 for(const j of q.observations)DQA.click('[data-m6-group="'+j+'"]');
 q.counts.forEach((c,i)=>DQA.type('#m6-table-'+i,c));},
 solve:(q,wrong=false)=>{
  if(q.kind==='fraction'){
   if(q.mode==='manip'){let n=q.op==='comp'?q.n-q.a:q.b;[...document.querySelectorAll('[data-m6-part]:not(:disabled)')].slice(0,n).forEach(e=>DQA.click('[data-m6-part="'+e.dataset.m6Part+'"]'))}
   if(wrong){DQA.field(q,true);DQA.click('#m6-check');if(!document.querySelector('.fb.ko')||document.querySelector('#next'))throw Error('Mauvaise fraction acceptée')}
   DQA.field(q,false);DQA.click('#m6-check');
  }else{
   if(q.mode==='table'||q.integrated){DQA.collect(q,wrong);if(q.integrated){DQA.click('#m6-check');if(st.m056d.stage!=='chart')throw Error('Tableau non construit')}}
   if(q.mode==='bar'){q.counts.forEach((n,i)=>{for(let j=0;j<n;j++)DQA.click('[data-m6-plus="'+i+'"]')});if(wrong){DQA.click('[data-m6-plus="0"]');DQA.type('#m6-answer',q.answer);DQA.click('#m6-check');if(!document.querySelector('.fb.ko')||document.querySelector('#next'))throw Error('Barre incorrecte acceptée');DQA.click('[data-m6-minus="0"]')}}
   if(wrong){DQA.type('#m6-answer',q.answer+1);DQA.click('#m6-check');if(!document.querySelector('.fb.ko')||document.querySelector('#next'))throw Error('Mauvais résultat accepté')}
   DQA.type('#m6-answer',q.answer);DQA.click('#m6-check');
  }
  if(!document.querySelector('.fb.ok')||!document.querySelector('#next'))throw Error('Réponse correcte rejetée '+q.q);
  DQA.click('#next')
 },
 run:(id,wrongCount=0,badPractice=false,already=false)=>{if(!already)DQA.open(id);let count=0,practice=0,questions=[],integrated=0;
  for(let i=0;i<40&&!document.querySelector('#math-retry');i++){let q=DQA.now();if(q.t==='teach'){DQA.click('#next');continue}
    if(q.t!=='m056d')throw Error('Type inattendu '+q.t);
    if(q.phase==='practice'){DQA.solve(q,badPractice&&practice===0);practice++}
    else{questions.push(JSON.stringify([q.q,q.expr,q.observations,q.ask,q.counts]));DQA.solve(q,count<wrongCount);count++;if(q.integrated)integrated++}}
  if(!document.querySelector('#math-retry'))throw Error('Pas de résultat');
  return {count,practice,integrated,questions,res:MRMATH056B.peek(save,id).last,screen:document.querySelector('#app').innerText}
 },
 show:(id,which)=>{DQA.open(id);let m=M[cur.m],k=m.steps.findIndex(q=>q.t==='m056d'&&((which==='symbol'&&q.mode==='symbol')||(which==='parts'&&q.mode==='manip')||(which==='collect'&&(q.mode==='table'||q.integrated))||(which==='chart'&&q.mode==='bar'&&!q.integrated)));if(k<0)throw Error('Écran '+which);cur.i=k;st={};step();return DQA.now()},
 read:id=>MRMATH056B.peek(save,id)
}"""
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  page=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.route('**/mr-math-fractions-056h*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));page.route('**/mr-math-geometry-056j*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));page.route('https://fonts.googleapis.com/**',lambda r:r.abort());page.route('https://fonts.gstatic.com/**',lambda r:r.abort());page.route('**/mr-math-data-056k*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));page.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));page.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'))
  page.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seedD')){sessionStorage.setItem('seedD','1');localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");}")
  page.goto(url,wait_until='domcontentloaded');page.wait_for_function('!!window.MRMATH056D&&!!window.MRNIV');page.evaluate(harness)
  assert page.evaluate("()=>{GO.h();document.querySelector('[data-sub=m]').click();let b=document.querySelector('#mrch [data-go=m]');if(b)b.click();return document.querySelector('#app').innerText.includes('Maths')}")
  assert page.evaluate("MRMATH056D.ids.every(id=>M.some(m=>m.id===id))")
  # An actual failing complete course: two assisted corrections, eight first answers right.
  failed=page.evaluate("DQA.run('m056d-fr-add',2,true)")
  assert failed['count']==10 and failed['practice']==4 and failed['res']['correct']==8 and failed['res']['total']==10 and failed['res']['status']=='review',failed
  assert page.evaluate("!save['m056d-fr-add']&&!DQA.read('m056d-fr-add').certified")
  page.locator('#math-review').click();assert page.locator('#app .card').count()==2
  page.locator('#math-summary').click();page.locator('#math-retry').click()
  retry=page.evaluate("DQA.run('m056d-fr-add',0,false,true)")
  assert retry['res']['correct']==10 and retry['res']['status']=='passed' and retry['res']['contentVersion']!=failed['res']['contentVersion']
  assert not set(failed['questions'])&set(retry['questions'])
  assert page.evaluate("save['m056d-fr-add']===1&&DQA.read('m056d-fr-add').certified")
  print('PASS addition : 8/10 non validé, 2 reprises, nouvelle banque 10/10 ; pratique non notée',flush=True)
  totals={'assessment':20,'practice':8,'integrated':0}
  for id in ['m056d-fr-sub','m056d-fr-complement','m056d-data-table','m056d-data-bar']:
   result=page.evaluate("([id])=>DQA.run(id,0,true)",[id])
   assert result['practice']==4 and result['count']==10 and result['res']['correct']==10 and result['res']['status']=='passed',result
   totals['assessment']+=10;totals['practice']+=4;totals['integrated']+=result['integrated']
   print('PASS',id,result['res']['correct'],'sur',result['res']['total'],'intégré',result['integrated'],flush=True)
  # Wrong collection categorization and wrong interpreted number preserve first-error on a whole question.
  wrongdata=page.evaluate("DQA.run('m056d-data-table',2,false)")
  assert wrongdata['res']['correct']==8 and wrongdata['res']['status']=='review' and page.evaluate("DQA.read('m056d-data-table').certified")
  totals['assessment']+=10;totals['practice']+=4
  print('PASS collecte erronée : 8/10 non validé, précédent acquis conservé',flush=True)
  # Execute every remaining evaluation bank, including a wrong bar height (first-attempt deduction).
  # Each course now has three distinct scored forms in its recorded history.
  for id,reps in [('m056d-fr-add',1),('m056d-fr-sub',2),('m056d-fr-complement',2),('m056d-data-table',1),('m056d-data-bar',2)]:
   for j in range(reps):
    wrong=1 if id=='m056d-data-bar' and j==0 else 0
    r=page.evaluate("([id,w])=>DQA.run(id,w,false)",[id,wrong])
    assert r['res']['correct']==10-wrong and r['res']['total']==10 and r['res']['status']=='passed',r
    totals['assessment']+=10;totals['practice']+=4;totals['integrated']+=r['integrated']
  assert totals['assessment']==150 and totals['practice']==60 and totals['integrated']==10,totals
  assert page.evaluate("MRMATH056D.ids.every(id=>new Set(DQA.read(id).history.filter(x=>x.kind==='course').map(x=>x.contentVersion)).size===3)")
  print('PASS 150 évaluations (trois banques), 60 exercices guidés, 10 chaînes collecte→tableau→diagramme ; hauteur erronée déduite au premier essai',flush=True)
  # Reload retains old and newly earned acquisitions. An interrupted new attempt advances to a different bank.
  page.evaluate("DQA.open('m056d-fr-complement')")
  previous=page.evaluate("DQA.read('m056d-fr-complement').active.contentVersion")
  page.reload(wait_until='domcontentloaded');page.wait_for_function('!!window.MRMATH056D&&!!window.MRNIV');page.evaluate(harness)
  assert page.evaluate("save['lab-bil']===1&&save.mrfr_val_s_0===1&&DQA.read('lab-bil').certifiedAt===123&&MRMATH056D.ids.every(id=>DQA.read(id).certified)")
  page.evaluate("DQA.open('m056d-fr-complement')")
  assert page.evaluate("DQA.read('m056d-fr-complement').history.some(x=>x.status==='interrupted'&&x.contentVersion==="+json.dumps(previous)+")&&DQA.read('m056d-fr-complement').active.contentVersion!=="+json.dumps(previous))
  # Widths: all three fraction course manipulators, symbolic fraction, actual table production,
  # and chart (all actions carried out through the menu and real widget event handlers).
  samples=0
  for width in [320,375,390,428,768,1024]:
   page.set_viewport_size({'width':width,'height':844})
   for id,typ in [('m056d-fr-add','parts'),('m056d-fr-sub','parts'),('m056d-fr-complement','parts'),('m056d-fr-add','symbol'),('m056d-data-table','collect'),('m056d-data-bar','chart')]:
    q=page.evaluate("([id,t])=>DQA.show(id,t)",[id,typ])
    if typ=='collect':page.evaluate("()=>DQA.collect(DQA.now())")
    if typ=='chart':page.evaluate(r'''()=>DQA.now().counts.forEach((n,i)=>{for(let j=0;j<n;j++)DQA.click('[data-m6-plus="'+i+'"]')})''')
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(width,id,typ)
    samples+=1
  assert not errs,errs
  print('PASS',totals,';',samples,'écrans / 6 tailles ; cinq certifications, persistance, anciennes données intactes, zéro erreur JS',flush=True)
  br.close()
finally:server.shutdown()
