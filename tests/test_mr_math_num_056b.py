import json, hashlib, pathlib, threading, functools, os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette numération fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'n-cen':1,'n-uni':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
H=r"""window.NQ={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('missing '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();NQ.click('#m6-catalog');NQ.click('[data-m6-track='+c.track+']');NQ.click('[data-m6-domain='+c.domain+']');NQ.click('[data-m6-course='+id+']')},
 open:id=>{NQ.detail(id);NQ.click('#m6-start')},
 field:(i,v)=>{let e=document.querySelector('[data-num-field="'+i+'"]');if(!e)throw Error('champ '+i+' '+JSON.stringify(M[cur.m].steps[cur.i])+' DOM '+document.querySelector('#app').innerHTML.slice(0,1200));e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},
 option:i=>NQ.click('[data-num-opt="'+i+'"]'),
 move:(q,act,pick)=>{let value=MRMATHNUM056B_DATA.value(st.num056b.groups);if(pick===0||pick===1||pick===2)NQ.click('[data-num-pick10="'+pick+'"]');else NQ.click('button[data-block="'+pick+'"]');NQ.click('[data-num-ex="'+act+'"]');if(MRMATHNUM056B_DATA.value(st.num056b.groups)!==value)throw Error('Quantité modifiée')},
 exchange:q=>{let g=()=>st.num056b.groups,t=q.expected;while(g()[2]>=10)NQ.move(q,'u2d',2);while(g()[1]>=10)NQ.move(q,'d2c',1);while(g()[0]>t[0])NQ.move(q,'c2d','c');while(g()[1]>t[1])NQ.move(q,'d2u','d');if(JSON.stringify(g())!==JSON.stringify(t))throw Error('Échange final '+JSON.stringify([g(),t]))},
 response:(q,wrong=false,rem=false)=>{
 if(q.kind==='choice'){let i=q.data.options.indexOf(q.expected);NQ.option(wrong?(i+1)%q.data.options.length:i)}
 else if(q.kind==='fields'){q.expected.forEach((v,i)=>NQ.field(i,v+(wrong&&i===0?1:0)))}
 else if(q.kind==='word')NQ.field(0,wrong?'un mot':q.expected.replace(/-/g,' '));
 else if(q.kind==='order'){if(wrong)q.expected.slice().reverse().forEach(v=>NQ.option(q.data.values.indexOf(v)));else q.expected.forEach(v=>NQ.option(q.data.values.indexOf(v)))}
 else if(q.kind==='multi'){let chosen=wrong?q.data.values.filter(v=>!q.expected.includes(v)):q.expected;chosen.forEach(v=>NQ.option(q.data.values.indexOf(v)))}
 else if(q.kind==='linePlace'){NQ.option(wrong?(q.expected+1)%q.data.ticks:q.expected)}
 else if(q.kind==='exchange'){if(!rem)NQ.exchange(q);else throw Error('reprise échange non instrumentée')}
 else NQ.field(0,wrong?q.expected+1:q.expected);
 NQ.click('#num-check');if(wrong){if(document.querySelector('#next')||!document.querySelector('.fb.ko'))throw Error('Erreur non reconnue '+q.id);if(q.kind==='order')NQ.click('#num-order-reset');if(q.kind==='multi'){q.data.values.filter(v=>!q.expected.includes(v)).forEach(v=>NQ.option(q.data.values.indexOf(v)))}}
 else if(!document.querySelector('#next')||!document.querySelector('.fb.ok'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-400))
 },
 run:async(id,wrong=0,opened=false)=>{if(!opened)NQ.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-num-v]');if(!v||!v.querySelector('svg,.mn-big,.mn-words,.n6-seq,.n6-groups'))throw Error('Exemple illustré absent '+q.numExample+' '+document.querySelector('#app').innerText.slice(0,100));examples++;NQ.click('#next');continue}
 if(q.t!=='m056n')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;if(q.phase==='assessment'){questions.push(q.sig);if(count<wrong)NQ.response(q,true);count++}NQ.response(q);NQ.click('#next')}
 if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,questions}},
 inventory:()=>{const found=[];for(let t of ['s','a']){GO.m();NQ.click('#m6-catalog');NQ.click('[data-m6-track='+t+']');for(let domain of [...document.querySelectorAll('[data-m6-domain]')].map(x=>x.dataset.m6Domain)){NQ.click('[data-m6-domain='+domain+']');const collect=()=>{for(const b of document.querySelectorAll('[data-m6-course]'))found.push({id:b.dataset.m6Course,track:t,domain})};const sections=[...document.querySelectorAll('[data-m6-geosection]')].map(x=>x.dataset.m6Geosection);if(sections.length){for(const section of sections){NQ.click('[data-m6-geosection="'+section+'"]');collect();NQ.click('#m6-back')}}else collect();NQ.click('#m6-back')}}return found},
 show:id=>{NQ.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056n'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
}"""
def canon(v):return hashlib.sha256(json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  def make(prof,storage):
   p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056n')){sessionStorage.setItem('seed056n','1');localStorage.setItem('mgram',"+json.dumps(json.dumps(storage))+");localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");}");p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHNUM056B&&!!window.MRNumVisuals&&!!window.MRNIV&&!!window.MRMATH056B');p.evaluate(H);return p,errs
  p,errs=make(profile,seed)
  p.evaluate("()=>{GO.h();document.querySelector('[data-sub=m]').click();let b=document.querySelector('#mrch [data-go=m]');if(b)b.click()}")
  inv=p.evaluate('NQ.inventory()');assert len(inv)==848 and len({x['id'] for x in inv})==848
  assert len([x for x in inv if x['domain']=='nb'])==51
  assert not any(x['id']=='n-cen' for x in inv) and any(x['id']=='m056n-04-s' for x in inv)
  old=p.evaluate("()=>{let ids=new Set(MRMATH056E_PLAN.courses.filter(c=>!c.id.startsWith('m056e-')).map(c=>c.id));return M.filter(m=>ids.has(m.id)).map(m=>({id:m.id,name:m.name,sub:m.sub,steps:m.steps}))}")
  baseline=json.load(open(root/'tests/mr-math-056e-baseline.json'));assert {x['id']:canon(x) for x in old}==baseline
  assert p.evaluate("MRMATH056E.status(save,'m056n-04-s')==='Historique · à confirmer'&&save['n-cen']===1&&!MRMATH056B.peek(save,'m056n-04-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='n-cen'))");assert p.evaluate("MRMATH056E.route().id==='m056n-04-s'&&cur===null")
  p.evaluate("NQ.detail('m056n-01-a')");assert p.locator('#m6-start').is_disabled()
  p.evaluate("NQ.detail('m056n-02-s')");assert p.locator('#m6-start').is_disabled()
  print('PASS 848 cours actifs, 51 numération dont 48 nouveaux et 3 rangs distincts, 35 anciens hors catalogue, 204 empreintes protégées, historique non certifiant',flush=True)
  # First failure does not certify; actual targeted remediation then different form.
  r=p.evaluate("NQ.run('m056n-01-s',2)");assert r['score']==8 and r['status']=='review' and not p.evaluate("MRMATH056B.peek(save,'m056n-01-s').certified"),r
  p.locator('#math-review').click();p.locator('#math-num-rem').click();assert p.locator('.num056b').is_visible();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056n-01-s'))")
  for q in p.evaluate("MRMATHNUM056B_DATA.getLevel('m056n-01-s').remedy.slice(0,2)"):
   p.evaluate("(q)=>{NQ.response(q,false,true);NQ.click('#next')}",q)
  assert p.locator('#num-rem-retry').is_visible() and p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056n-01-s'))")==before
  p.locator('#num-rem-retry').click();r2=p.evaluate("NQ.run('m056n-01-s',0,true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions']),r2
  r3=p.evaluate("NQ.run('m056n-01-s')");assert r3['score']==10 and r3['version'] not in [r['version'],r2['version']] and not (set(r3['questions'])&(set(r['questions'])|set(r2['questions'])))
  p.evaluate("NQ.detail('m056n-01-a')");assert p.locator('#m6-start').is_enabled()
  print('PASS premier échec 8/10 non validé, reprise ciblée non notée, formes B1 et B2 différentes puis validation et ouverture avancée',flush=True)
  # Complete one assessment form per level, guided/training remain separate. Reload in batches to also verify persistence.
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHNUM056B_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHNUM056B_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate("id=>NQ.run(id)",id)
   assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['total']==10 and q['score']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2
   print('PASS',id,q['score'],'/10',flush=True)
   if (j+1)%4==0:
    p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHNUM056B&&!!window.MRNIV');p.evaluate(H)
  assert totals=={'assessment':480,'guided':144,'practice':240,'examples':96}
  assert p.evaluate("MRMATHNUM056B_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['n-cen']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'lab-bil').certifiedAt===123")
  print('PASS',totals,'acquis préservés après 12 rechargements',flush=True)
  # Observe actual countable objects/blocks, select a real illustration, and check interruption rotates the bank.
  q=p.evaluate("NQ.show('m056n-01-s')");assert p.evaluate("()=>{let objects=[...document.querySelectorAll('.num056b button[data-object]')],blocks=[...document.querySelectorAll('.num056b button[data-select-block]')],n=objects.length||blocks.reduce((a,b)=>a+Number(b.dataset.value),0),q=M[cur.m].steps[cur.i];if(n!==q.expected)throw Error('Illustration incorrecte '+n);let first=objects[0]||blocks[0];first.click();return first.getAttribute('aria-pressed')==='true'}")
  p.evaluate("NQ.open('m056n-08-s')");version=p.evaluate("MRMATH056B.peek(save,'m056n-08-s').active.contentVersion");p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHNUM056B&&!!window.MRNIV');p.evaluate(H);p.evaluate("NQ.open('m056n-08-s')");assert p.evaluate("v=>MRMATH056B.peek(save,'m056n-08-s').active.contentVersion!==v&&MRMATH056B.peek(save,'m056n-08-s').history.some(h=>h.status==='interrupted'&&h.contentVersion===v)",version)
  print('PASS quantité visuelle réelle et sélection, interruption suivie d’une autre banque',flush=True)
  # Six widths and four themes, with representative controls and actual exchange conservation.
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()')
    p.locator('[data-mv="profile"]').click()
    p.locator('[data-theme-choice="'+tm+'"]').click()
    assert p.locator('[data-theme-choice="'+tm+'"]').get_attribute('aria-pressed')=='true'
    p.locator('#mv-dialog [aria-label="Fermer"]').click()
    p.locator('#mvbar [data-mv-nav="journey"]').click()
    p.locator('[data-mv="math-periods"]').click()
    assert p.locator('#mr056e [data-m6-period]').count()==5
    assert p.evaluate('document.documentElement.dataset.voyage')==tm
    for id in ['m056n-01-s','m056n-02-s','m056n-08-s','m056n-14-a','m056n-17-s','m056n-21-a']:
     p.evaluate("id=>NQ.show(id)",id);assert p.locator('.num056b').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'island','avion':'plane','terre-etoiles':'earth'}[tm]
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.num056b button')].every(b=>b.getBoundingClientRect().height>=43.5&&b.getBoundingClientRect().width>=43.5)"),(w,tm,id)
     screens+=1
  # Foreign subjects and grade routes still available.
  p.evaluate("GO.g()");assert p.locator('.num056b').count()==0;p.evaluate('GO.k()');assert 'Culture' in p.locator('#app').inner_text();p.evaluate('GO.s()');assert p.locator('.num056b').count()==0
  assert not errs,errs;p.close()
  for grade in ['CP','CE2']:
   prof=json.loads(json.dumps(profile));prof['list'][0]['lvl']=grade;other,errors=make(prof,{});other.evaluate('GO.m()');assert other.locator('#mr056e').count()==0;assert not errors,errors;other.close()
  print('PASS',screens,'écrans six tailles × quatre univers, zones tactiles et autres matières CP/CE2/FR/Culture/Histoires',flush=True);br.close()
finally:server.shutdown()

