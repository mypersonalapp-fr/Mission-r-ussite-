"""Recette en navigateur réel de 056K : interactions, banque, ateliers, progression, six largeurs."""
import os,json,pathlib,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette données fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'tab-1':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s']}}}
H=r'''window.QDK={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QDK.click('#m6-catalog');QDK.click('[data-m6-track='+c.track+']');QDK.click('[data-m6-domain=data]');QDK.click('[data-m6-course='+id+']')},
 open:id=>{QDK.detail(id);QDK.click('#m6-start')},
 respond:(q,wrong=false)=>{let C=QDK.click,F=QDK.fill;
 function fill(bad){let a=q.expected;switch(q.kind){
 case 'number':F('[data-dk-field="0"]',a+(bad?1:0));break;
 case 'multi':case 'tableBuild':case 'matrixBuild':a.forEach((v,i)=>F('[data-dk-field="'+i+'"]',v+(bad&&i===0?1:0)));break;
 case 'survey':case 'barsBuild':case 'pictBuild':case 'projectBuild':{
  if(q.kind==='projectBuild')a.forEach((v,i)=>F('[data-dk-field="'+i+'"]',v+(bad&&i===0?1:0)));
  let target=a.slice();if(bad){let idx=q.data.editable?.[0]??0;target[idx]++}
  for(let i=0;i<target.length;i++){if(q.data.editable&&!q.data.editable.includes(i))continue;let cur=Number(document.querySelectorAll('.dk-counter output')[i].textContent);while(cur!==target[i]){let delta=cur<target[i]?1:-1;C('[data-dk-delta="'+i+':'+delta+'"]');cur+=delta}}
  break}
 case 'choice':C('[data-dk-choice="'+(bad?(a+1)%q.data.options.length:a)+'"]');break;
 case 'compare':C('[data-dk-choice="'+(bad?(a===1?-1:1):a)+'"]');break;
 case 'axis':C('[data-dk-choice="'+(bad?(a==='x'?'y':'x'):a)+'"]');break;
 case 'cell':case 'matrixCell':{let n=q.data.cells?q.data.cells.flat().length:q.data.values.length;C('[data-dk-cell="'+(bad?(a+1)%n:a)+'"]');break}
 case 'select':case 'classify':case 'categories':{[...document.querySelectorAll('[data-dk-object][aria-pressed=true]')].map(e=>e.dataset.dkObject).forEach(i=>C('[data-dk-object="'+i+'"]'));let target=bad?a.slice(1):a;if(!target.length){C('[data-dk-object="'+a[0]+'"]');C('[data-dk-object="'+a[0]+'"]')}else target.forEach(i=>C('[data-dk-object="'+i+'"]'));break}
 case 'sortObjects':{for(let i=0;i<a.length;i++){C('[data-dk-object="'+i+'"]');C('[data-dk-assign="'+(bad&&i===0?(a[i]+1)%q.data.cats.length:a[i])+'"]')}break}
 case 'order':while(!document.querySelector('#dk-undo').disabled)C('#dk-undo');(bad?a.slice().reverse():a).forEach(i=>C('[data-dk-order="'+i+'"]'));break;
 default:throw Error(q.kind)
 }C('#dk-check')}
 if(wrong){fill(true);if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}
 fill(false);if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-400))},
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)QDK.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-data-v]');if(!v||!v.dataset.dataLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QDK.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QDK.click('[data-q="'+qq.a+'"]')}QDK.click('#next');continue;}if(q.t!=='m056cK')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=false;if(q.phase==='assessment'){questions.push(q.id);wrong=wrongTypes[count]||false;count++}QDK.respond(q,wrong);QDK.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:(id,phase='assessment')=>{QDK.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cK'&&q.phase===phase);cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seed056k')){sessionStorage.setItem('seed056k','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDATA056K&&!!window.MRNIV&&!!window.MRMATHFRACTIONS056H');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QDK.detail('m056k-01-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QDK.detail('m056k-03-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QDK.detail('m056k-01-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QDK.inventory()');assert len(inv)==850,len(inv);assert len([i for i in inv if i['id'].startswith('m056k-')])==119
  assert p.evaluate("save['tab-1']===1&&!MRMATH056B.peek(save,'m056k-14-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='tab-1'))");assert p.evaluate("MRMATH056E.route().id==='m056k-14-s'&&cur===null")
  print('PASS 850 cours actifs, 119 données, archives et prérequis',flush=True)
  r=p.evaluate("QDK.run('m056k-01-s',[true,true])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056k-01-s').certified")
  p.locator('#math-review').click();p.locator('#math-data-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056k-01-s'))")
  for q in p.evaluate("MRMATHDATA056K_DATA.getLevel('m056k-16-s').remedy.slice(0,2)"):
   p.evaluate("q=>{QDK.respond(q);QDK.click('#next')}",q)
  assert p.locator('#dk-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056k-01-s'))")==before
  p.locator('#dk-done').click();r2=p.evaluate("QDK.run('m056k-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHDATA056K_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHDATA056K_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QDK.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;print('PASS',id,'10/10',flush=True)
   if (j+1)%15==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDATA056K');p.evaluate(H)
  assert totals=={'assessment':1190,'guided':357,'practice':595,'examples':238},totals
  assert p.evaluate("MRMATHDATA056K_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['tab-1']===1&&save['mrfr_val_s_0']===1&&['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s'].every(k=>MRMATH056B.peek(save,k).certifiedAt===123)")
  # Reference methods and real clicks.
  p.evaluate("QDK.show('m056k-07-s','guided')");assert p.locator('.dk-objects .dk-object').count()==15
  for i,v in enumerate([5,3,5,2]):p.locator('[data-dk-field="'+str(i)+'"]').fill(str(v))
  p.locator('#dk-check').click();assert p.locator('#next').is_visible()
  p.evaluate("QDK.show('m056k-08-s','guided')");p.locator('[data-dk-delta="0:1"]').click();p.locator('[data-dk-delta="0:1"]').click();assert p.get_by_text('Nombre de participants : 2',exact=True).is_visible();p.locator('[data-dk-delta="0:-1"]').click();assert p.get_by_text('Nombre de participants : 1',exact=True).is_visible();p.locator('#dk-reset-count').click();assert p.get_by_text('Nombre de participants : 0',exact=True).is_visible()
  p.evaluate("QDK.show('m056k-18-s','guided')");p.get_by_role('button',name='Lina, Mercredi : 4').click();p.locator('#dk-check').click();assert p.locator('#next').is_visible()
  p.evaluate("QDK.show('m056k-26-s','guided')");p.locator('[data-dk-field="0"]').fill('8');p.locator('#dk-check').click();assert p.locator('#next').is_visible()
  p.evaluate("QDK.show('m056k-33-s','guided')");forbidden=p.locator('#dk-check');assert forbidden.is_disabled()
  for i,v in enumerate([5,3,7,4]):
   for _ in range(v):p.locator('[data-dk-delta="'+str(i)+':1"]').click()
  p.locator('#dk-check').click();assert p.locator('#next').is_visible()
  # Every one of the eight independent projects: personal counts only, exact construction, conclusion.
  p.evaluate("QDK.detail('m056k-58-s')");p.locator('#m6-back').click();p.locator('#m6-projects').click()
  for proj in p.evaluate("MRMATHDATA056K_DATA.projectSpecs"):
   p.locator('[data-dk-project="'+proj['id']+'"]').click();values=[1]*len(proj['cats'])
   if proj['id']=='meteo':values=[2,2,2,1]
   for i,v in enumerate(values):
    for _ in range(v):p.locator('[data-dk-pvalue="'+str(i)+':1"]').click()
   p.locator('#dk-project-next').click();assert p.get_by_text('Étape 2 / 4 · Construire le tableau',exact=True).is_visible()
   for i,v in enumerate(values):p.locator('[data-dk-ptable="'+str(i)+'"]').fill(str(v))
   p.locator('#dk-project-next').click();assert p.get_by_text('Étape 3 / 4 · Construire le diagramme',exact=True).is_visible()
   for i,v in enumerate(values):
    for _ in range(v):p.locator('[data-dk-pbar="'+str(i)+':1"]').click()
   p.locator('#dk-project-next').click();p.locator('[data-dk-conc="1"]').click();p.locator('#dk-project-next').click();assert p.get_by_text('✓ Projet terminé et sauvegardé.',exact=True).is_visible();p.locator('#dk-project-back').click()
  assert p.evaluate("Object.values(save.mr_math_056k_projects_v1).every(p=>p.done)&&Object.keys(save.mr_math_056k_projects_v1).length===8")
  p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDATA056K');p.evaluate(H);assert p.evaluate("Object.values(save.mr_math_056k_projects_v1).every(p=>p.done)")
  print('PASS huit projets réellement construits, conclusion et sauvegarde après rechargement',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056k-05-s','m056k-08-s','m056k-18-s','m056k-20-s','m056k-26-s','m056k-33-s','m056k-37-a','m056k-54-s','m056k-58-s']:
     p.evaluate('id=>QDK.show(id)',id);assert p.locator('.data056k').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm]
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.data056k button,.data056k input')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.data056k [data-dk-field]')].every(e=>e.inputMode==='numeric')");screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
