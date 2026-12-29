"""Recette du parcours réel 056G : banque renouvelée, vérification adulte déclarative, objets, tailles et thèmes."""
import json,pathlib,threading,functools,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette problèmes fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'pb-et':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s','m056f-01-s']}}}
H=r'''window.QPG={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,300));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QPG.click('#m6-catalog');QPG.click('[data-m6-track='+c.track+']');QPG.click('[data-m6-domain=prob]');QPG.click('[data-m6-course='+id+']')},
 open:id=>{QPG.detail(id);QPG.click('#m6-start')},
 respond:(q,wrong=false)=>{let C=QPG.click,F=QPG.fill;function fill(bad){if(q.kind==='adult'||q.kind==='sentence'){F('#pg-write',bad?'Une réponse incomplète.':q.data.model);C('#pg-check');if(document.querySelector('#pg-adult-ok').disabled!==true)throw Error('Validation adulte prématurée');if(bad){C('#pg-adult-no');return;}q.data.rubric.forEach((v,i)=>C('[data-pg-rubric="'+i+'"]'));C('#pg-adult-ok');return;}if(q.kind==='select'){let opts=q.data.options,chosen=[...document.querySelectorAll('[data-pg-choice][aria-pressed=true]')];chosen.forEach(x=>C('[data-pg-choice="'+x.dataset.pgChoice+'"]'));let exp=bad?[opts.find(o=>!q.expected.includes(o))]:q.expected;exp.forEach(x=>C('[data-pg-choice="'+opts.indexOf(x)+'"]'));}else if(q.kind==='equation'||q.kind==='strategy'){if(q.kind==='strategy')C('[data-pg-strategy="0"]');let a=q.data.accepted[0];F('[data-pg-field="0"]',bad?a[0]+1:a[0]);F('[data-pg-field="1"]',a[1]);C('[data-pg-op="'+a[2]+'"]');F('[data-pg-field="2"]',a[3]);}else if(q.kind==='fields'||q.kind==='build')q.expected.forEach((v,i)=>F('[data-pg-field="'+i+'"]',bad&&!i?v+1:v));else F('[data-pg-field="0"]',bad?q.expected+1:q.expected);C('#pg-check')}if(wrong){fill(true);if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}fill(false);if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-450))},
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)QPG.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-problem-v]');if(!v||!v.dataset.problemLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QPG.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QPG.click('[data-q="'+qq.a+'"]')}QPG.click('#next');continue;}if(q.t!=='m056cG')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice'){practice++;if(document.querySelector('#pg-help'))QPG.click('#pg-help')}let wrong=false;if(q.phase==='assessment'){questions.push(q.id);wrong=wrongTypes[count]||false;count++}QPG.respond(q,wrong);QPG.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:id=>{QPG.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cG'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seed056g')){sessionStorage.setItem('seed056g','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHPROBLEMS056G&&!!window.MRNIV&&!!window.MRMATHMENTAL056F');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QPG.detail('m056g-01-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QPG.detail('m056g-03-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QPG.detail('m056g-01-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QPG.inventory()');assert len(inv)==850,len(inv);assert len([i for i in inv if i['id'].startswith('m056g-')])==75
  assert p.evaluate("save['pb-et']===1&&!MRMATH056B.peek(save,'m056g-27-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='pb-et'))");assert p.evaluate("MRMATH056E.route().id==='m056g-27-s'&&cur===null")
  print('PASS 850 cours actifs, 75 problèmes, archives et prérequis',flush=True)
  r=p.evaluate("QPG.run('m056g-01-s',[true,true])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056g-01-s').certified")
  p.locator('#math-review').click();p.locator('#math-problems-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056g-01-s'))")
  for q in p.evaluate("MRMATHPROBLEMS056G_DATA.getLevel('m056g-01-s').remedy.slice(0,2)"):
   p.evaluate("q=>{QPG.respond(q);QPG.click('#next')}",q)
  assert p.locator('#pg-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056g-01-s'))")==before
  p.locator('#pg-done').click();r2=p.evaluate("QPG.run('m056g-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0,'adult':0};ids=p.evaluate("MRMATHPROBLEMS056G_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHPROBLEMS056G_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QPG.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;totals['adult']+=sum(i.get('validation')=='adult' for i in q['items'].values());print('PASS',id,'10/10',flush=True)
   if (j+1)%5==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHPROBLEMS056G');p.evaluate(H)
  assert totals['assessment']==750 and totals['guided']==225 and totals['practice']==375 and totals['examples']==150 and totals['adult']>=100
  assert p.evaluate("MRMATHPROBLEMS056G_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['pb-et']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'m056m-14-s').certifiedAt===123&&MRMATH056B.peek(save,'m056v-01-s').certifiedAt===123&&MRMATH056B.peek(save,'m056f-01-s').certifiedAt===123")
  for id in ['m056g-02-s','m056g-07-s','m056g-10-a','m056g-22-a','m056g-27-s','m056g-32-a','m056g-35-a']:
   r=p.evaluate('id=>QPG.run(id,[true,true])',id);assert r['score']==8 and r['status']=='review' and p.evaluate('id=>MRMATH056B.peek(save,id).certified',id)
  print('PASS erreurs ciblées, preuves adultes distinctes, acquis antérieurs',flush=True)
  p.evaluate("QPG.show('m056g-07-s')");assert p.locator('[data-pg-object]').count()==0;p.locator('[data-pg-add="0"][data-delta="1"]').click();p.locator('[data-pg-add="1"][data-delta="1"]').click();assert p.locator('[data-pg-object]').count()==2;p.locator('[data-pg-add="0"][data-delta="-1"]').click();assert p.locator('[data-pg-object]').count()==1
  p.evaluate("QPG.show('m056g-01-s')");p.locator('[data-pg-key="7"]').click();assert p.locator('[data-pg-field="0"]').input_value()=='7';p.locator('[data-pg-key="⌫"]').click();assert p.locator('[data-pg-field="0"]').input_value()==''
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056g-04-s','m056g-07-s','m056g-09-s','m056g-10-s','m056g-22-a','m056g-28-a','m056g-32-a','m056g-36-a']:
     p.evaluate('id=>QPG.show(id)',id);assert p.locator('.problems056g').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.problems056g button,.problems056g input,.problems056g textarea')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.problems056g [data-pg-field]')].every(e=>e.inputMode==='numeric')");screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
