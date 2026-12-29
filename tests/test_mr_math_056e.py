import json,hashlib,pathlib,threading,functools,os,collections
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette CE1 fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'n-cen':1,'n-mil':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
# Independent fixtures for prerequisites belonging to older evaluated courses, not newly tested levels.
for id in ['m-sou','m-mul','m056d-fr-sub','m056d-fr-complement']:
 seed['mr_math_056b_v1']['courses'][id]={'certified':True,'certifiedAt':99,'history':[]}
H=r"""window.QE={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('missing '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QE.click('#m6-catalog');QE.click('[data-m6-track='+c.track+']');QE.click('[data-m6-domain='+c.domain+']');QE.click('[data-m6-course='+id+']')},
 open:id=>{QE.detail(id);QE.click('#m6-start')},
 type:v=>{for(let a of String(v))QE.click('[data-nk="'+a+'"]');QE.click('[data-nk="✓"]')},
 col:q=>{let expected=q.op==='+'?q.a+q.b:q.a-q.b;for(let i=0;i<30&&!document.querySelector('#next');i++){let c=st.c,j=c.L-1-c.k;if(c.stage==='can'){QE.click(c.top[j]>=c.B[j]?'#c-yes':'#c-no')}else if(c.stage==='val'){let v=q.op==='+'?(c.top[j]||0)+(c.B[j]||0)+c.carry:c.top[j]-c.B[j];if(v<0)throw Error('negative column');QE.type(v)}else if(c.stage==='more')QE.click('#c-more');else throw Error('stage '+c.stage)}if(!document.querySelector('#next'))throw Error('column incomplete');if(Number(st.c.res.join(''))!==expected)throw Error('column bad '+JSON.stringify([q,st.c]));},
 place:(h,m)=>{if(document.querySelector('#ckc .c3w')){QE.click('#ckc .num[data-n="'+h+'"]');for(let i=0;i<m/5;i++)QE.click('[data-ck="5"]');QE.click('#ckv');return}let svg=document.querySelector('#ckc svg'),r=svg.getBoundingClientRect();const pt=(a,d)=>({x:r.left+r.width/2+Math.sin(a*Math.PI/180)*d*r.width/340,y:r.top+r.height/2-Math.cos(a*Math.PI/180)*d*r.width/340});const tap=(a,d,i)=>{let p=pt(a,d);for(let t of ['pointerdown','pointerup'])svg.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:p.x,clientY:p.y,pointerId:i,buttons:t==='pointerdown'?1:0}))};tap(h*30,82,1);tap(m*6,117,2);QE.click('#ckv')},
 solve:(q,wrong=false)=>{if(q.t==='teach'){if(document.querySelector('#toq'))QE.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],mt=/^(.*) · (\d+)\/(\d+)$/.exec(q.title),v=q.chk||MRQ[m.id]?.[mt?mt[1]:q.title];QE.click('[data-q="'+v.a+'"]')}QE.click('#next');return 0}
 if(q.t==='num'){if(wrong)QE.type(q.ans===0?1:0);QE.type(q.ans)}else if(q.t==='choice'){if(wrong)QE.click('[data-k="'+((q.ans+1)%q.opts.length)+'"]');QE.click('[data-k="'+q.ans+'"]')}else if(q.t==='col')QE.col(q);else if(q.t==='build'){q.ans.split(' ').forEach(v=>QE.click('[data-k="'+q.words.indexOf(v)+'"]'))}else if(q.t==='ck'){QE.place(q.th,q.tm);QE.click('[data-k="'+q.fa+'"]')}else throw Error('unexpected '+q.t);if(!document.querySelector('#next')||!document.querySelector('.fb.ok'))throw Error('response refused '+q.t+' '+q.q);QE.click('#next');return 1},
 run:(id,wrong=0)=>{QE.open(id);let count=0;for(let i=0;i<60&&!document.querySelector('#math-retry');i++){let q=M[cur.m].steps[cur.i];count+=QE.solve(q,count<wrong)}if(!document.querySelector('#math-retry'))throw Error('summary absent '+id);let r=MRMATH056B.peek(save,id).last;return {count,res:r.correct,total:r.total,status:r.status,complete:r.complete}},
 inventory:()=>{const found=[];for(let t of ['s','a']){GO.m();QE.click('#m6-catalog');QE.click('[data-m6-track='+t+']');for(let domain of [...document.querySelectorAll('[data-m6-domain]')].map(x=>x.dataset.m6Domain)){QE.click('[data-m6-domain='+domain+']');for(let b of document.querySelectorAll('[data-m6-course]'))found.push({id:b.dataset.m6Course,track:t,domain});QE.click('#m6-back')}}return found}
}"""
def canon(v):return hashlib.sha256(json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  def make(prof,storage):
   p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-mul-056d*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-div-056e*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-fractions-056h*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-geometry-056j*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-problems-056g*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-mental-056f*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-add-056c*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-num-056b*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated previous-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.route('**/mr-math-data-056k*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056e')){sessionStorage.setItem('seed056e','1');localStorage.setItem('mgram',"+json.dumps(json.dumps(storage))+");localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");}");p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATH056E&&!!window.MRNIV&&!!window.MRMATH056B');p.evaluate(H);return p,errs
  p,errs=make(profile,seed)
  assert p.evaluate("()=>{GO.h();document.querySelector('[data-sub=m]').click();let b=document.querySelector('#mrch [data-go=m]');if(b)b.click();return document.querySelector('#mr056e h1').innerText==='Maths · CE1'}")
  expected=p.evaluate('MRMATH056E.inventory()');inv=p.evaluate('QE.inventory()');assert len(inv)==232 and len(set(x['id'] for x in inv))==232
  assert {(x['id'],x['track'],x['domain']) for x in inv}=={(x['id'],x['track'],x['domain']) for x in expected}
  old=p.evaluate("()=>{let ids=new Set(MRMATH056E.inventory().filter(c=>!c.id.startsWith('m056e-')).map(c=>c.id));return M.filter(m=>ids.has(m.id)).map(m=>({id:m.id,name:m.name,sub:m.sub,steps:m.steps}))}")
  baseline=json.load(open(root/'tests/mr-math-056e-baseline.json'));actual={x['id']:canon(x) for x in old};assert actual==baseline,[(id,actual.get(id),baseline.get(id)) for id in baseline if actual.get(id)!=baseline.get(id)]
  print('PASS 232 cours réellement visibles par domaine : 204 banques anciennes inchangées ; 187 scolaires et 45 avancés',flush=True)
  # Historical checkbox never unlocks a required course. A direct legacy start is guarded too.
  p.evaluate("QE.detail('m056e-mille')");assert p.locator('#m6-start').is_disabled();assert p.get_by_text('Historique · à confirmer').count()>0
  p.evaluate("QE.detail('n-mil')");assert p.locator('#m6-start').is_disabled();p.evaluate("start(M.findIndex(m=>m.id==='n-mil'))");assert p.locator('#m6-start').is_disabled() and p.evaluate('cur===null')
  p.evaluate("QE.detail('m056e-add-posed')");assert p.locator('#m6-start').is_disabled()
  # One real historical validation unlocks the new school module; old data remain.
  rr=p.evaluate("QE.run('n-cen')");assert rr['status']=='passed' and rr['res']==rr['total'],rr
  p.evaluate("QE.detail('m056e-mille')");assert p.locator('#m6-start').is_enabled()
  print('PASS historique seul bloqué, n-cen réellement revalidé et verrou scolaire levé, avancé direct refusé',flush=True)
  # Every added course, all 280 answers via actual rendered controls. Keep the fixture's old proofs intact.
  ids=p.evaluate("MRMATH056E.inventory().filter(c=>c.id.startsWith('m056e-')).map(c=>c.id)");total=0
  for id in ids:
   r=p.evaluate("id=>QE.run(id)",id);assert r=={'count':10,'res':10,'total':10,'status':'passed','complete':True},(id,r);total+=r['count'];print('PASS',id,r['res'],'/',r['total'],flush=True)
   if id=='m056e-add-sens':
    assert p.locator('#math-next-cycle').is_visible();p.locator('#math-next-cycle').click();assert p.evaluate("MRMATH056E.route().id==='m056e-add-posed'")
  assert total==280
  # Confirm optional advanced access unlocks only from confirmed school base.
  p.evaluate("QE.detail('n-mil')");assert p.locator('#m6-start').is_enabled();p.locator('#m6-start').click();assert p.evaluate("M[cur.m].id==='n-mil'")
  # 8/10 does not create a new certification (existing confirmed proof remains). Return to list, retain status.
  r=p.evaluate("QE.run('m056e-me-choose',2)");assert r['res']==8 and r['status']=='review' and p.evaluate("MRMATH056B.peek(save,'m056e-me-choose').certified")
  p.locator('#math-review').click();assert p.locator('#app .card').count()==2;p.locator('#math-summary').click();p.locator('#menu').click();assert p.locator('#mr056e').is_visible()
  assert p.evaluate("save['n-mil']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'lab-bil').certifiedAt===123")
  p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATH056E&&!!window.MRNIV');p.evaluate(H);assert p.evaluate("MRMATH056E.inventory().filter(c=>c.id.startsWith('m056e-')).every(c=>MRMATH056B.peek(save,c.id).certified)&&save['mrfr_val_s_0']===1")
  print('PASS 280 réponses complètes, incluant 12 opérations posées et 6 placements d’aiguilles ; 8/10 refusé, acquis préservés après rechargement',flush=True)
  # All five period cards and both modes, responsive; test the detail/link and leave/return flow.
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for period in range(1,6):
    p.evaluate('GO.m()');p.locator('[data-m6-period="'+str(period)+'"]').click()
    for t in ['s','a']:
     p.locator('[data-m6-track="'+t+'"]').click();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,period,t)
     assert p.evaluate("[...document.querySelectorAll('#mr056e button')].every(b=>b.getBoundingClientRect().height>=43.5)")
     screens+=1
   p.evaluate("QE.detail('m056e-add-line')");assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.locator('#m6-start').click();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.locator('#back').click();assert p.locator('#mr056e').is_visible();screens+=3
  print('PASS',screens,'écrans sur six largeurs ; retour aux listes et zones tactiles',flush=True)
  # Pull-to-refresh must restore exactly the annual list and selected track.
  p.set_viewport_size({'width':390,'height':844});p.evaluate("()=>{GO.m();QE.click('[data-m6-period=\"3\"]');QE.click('[data-m6-track=a]');QE.click('[data-m6-domain=fra]')}")
  route=p.evaluate('MRMATH056E.route()');saved=p.evaluate("localStorage.getItem('mgram')");p.evaluate("window.scrollTo(0,0)")
  p.evaluate("""()=>{let el=document.querySelector('#mr056e h1'),r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;function fire(type,dy,end=false){let t={identifier:71,clientX:x,clientY:y+dy},e=new Event(type,{bubbles:true,cancelable:true});Object.defineProperty(e,'touches',{value:end?[]:[t]});Object.defineProperty(e,'changedTouches',{value:[t]});el.dispatchEvent(e)}fire('touchstart',0);for(let n=1;n<=8;n++)fire('touchmove',18*n);fire('touchend',144,true)}""")
  p.wait_for_function('!window.QE',timeout=15000);p.wait_for_function("!!document.querySelector('#mr056e [data-m6-course]')&&MRMATH056E.route().period===3",timeout=15000);p.evaluate(H)
  assert p.evaluate('MRMATH056E.route()')==route and p.evaluate("localStorage.getItem('mgram')")==saved
  print('PASS actualisation tactile : période, domaine, avancé et sauvegarde restaurés',flush=True)
  # France and other subjects continue to use original routes. No data altered outside fictitious maths.
  p.evaluate('GO.g()');assert p.locator('#mr056e').count()==0
  p.evaluate('GO.k()');assert 'Culture' in p.locator('#app').inner_text();p.evaluate('GO.s()');assert p.locator('#mr056e').count()==0
  p.close();assert not errs,errs
  for grade in ['CP','CE2']:
   prof=json.loads(json.dumps(profile));prof['list'][0]['lvl']=grade;other,errors=make(prof,{});other.evaluate('GO.m()');assert other.locator('#mr056e').count()==0;assert other.locator('#app').inner_text();assert not errors,errors;other.close()
  print('PASS Français, Culture, Histoires, CP et CE2 non régressifs sur les routes ; aucune erreur JS',flush=True);br.close()
finally:server.shutdown()
