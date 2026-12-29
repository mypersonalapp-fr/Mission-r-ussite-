"""Recette calcul mental : vrais parcours, saisie numérique, choix, aide et rappel espacé."""
import json,pathlib,threading,functools,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette calcul mental fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'c-10':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s']}}}
H=r'''window.QMed={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QMed.click('#m6-catalog');QMed.click('[data-m6-track='+c.track+']');QMed.click('[data-m6-domain='+c.domain+']');QMed.click('[data-m6-course='+id+']')},
 open:id=>{QMed.detail(id);QMed.click('#m6-start')},
 respond:(q,wrong=false)=>{let C=QMed.click,F=QMed.fill;function fill(bad){if(q.kind==='choice'||q.kind==='strategy'){let opts=q.data.options,exp=q.kind==='strategy'?q.data.accepted[0]:q.expected,i=opts.indexOf(exp);C('[data-mf-choice="'+(bad?(i+1)%opts.length:i)+'"]');if(q.kind==='strategy')F('[data-mf-field="0"]',bad?q.expected+1:q.expected);}else if(q.kind==='fields')q.expected.forEach((v,i)=>F('[data-mf-field="'+i+'"]',bad&&!i?v+1:v));else F('[data-mf-field="0"]',bad?q.expected+1:q.expected)}if(wrong){fill(true);C('#mf-check');if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}fill(false);C('#mf-check');if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-450))},
 run:async(id,wrongTypes=[],opened=false,chrono=false)=>{if(!opened)QMed.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-mental-v]');if(!v||!v.dataset.mentalLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QMed.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QMed.click('[data-q="'+qq.a+'"]')}QMed.click('#next');continue;}if(q.t!=='m056cF')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice'){practice++;if(document.querySelector('#mf-help'))QMed.click('#mf-help')}let wrong=false;if(q.phase==='assessment'){if(!count&&chrono)QMed.click('#mf-timer');questions.push(q.id);wrong=wrongTypes[count]||false;count++}QMed.respond(q,wrong);QMed.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions,fluence:rr.fluency||null}},
 show:id=>{QMed.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cF'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056mental')){sessionStorage.setItem('seed056mental','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMENTAL056F&&!!window.MRNIV&&!!window.MRMATHDIV056E');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QMed.detail('m056f-01-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QMed.detail('m056f-03-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QMed.detail('m056f-01-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QMed.inventory()');assert len(inv)==850, len(inv);assert len([i for i in inv if i['id'].startswith('m056f-')])==74
  assert p.evaluate("save['c-10']===1&&!MRMATH056B.peek(save,'m056f-03-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='c-10'))");assert p.evaluate("MRMATH056E.route().id==='m056f-03-s'&&cur===null")
  print('PASS 850 cours actifs, 74 calcul mental, 10 anciens masqués, historique et prérequis',flush=True)
  r=p.evaluate("QMed.run('m056f-01-s',[true,true])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056f-01-s').certified")
  p.locator('#math-review').click();p.locator('#math-mental-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056f-01-s'))")
  for q in p.evaluate("MRMATHMENTAL056F_DATA.getLevel('m056f-01-s').remedy.slice(0,2)"):
   p.evaluate("q=>{QMed.respond(q);QMed.click('#next')}",q)
  assert p.locator('#mf-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056f-01-s'))")==before
  p.locator('#mf-done').click();r2=p.evaluate("QMed.run('m056f-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHMENTAL056F_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHMENTAL056F_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QMed.run(id,[],false,id===\'m056f-35-s\')',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   if id=='m056f-35-s':assert q['fluence'] and q['fluence']['optional'] and q['fluence']['answered']==10 and q['fluence']['correctFirstMinute']>0
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;print('PASS',id,'10/10',flush=True)
   if (j+1)%5==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMENTAL056F');p.evaluate(H)
  assert totals=={'assessment':740,'guided':222,'practice':370,'examples':148};assert p.evaluate("MRMATHMENTAL056F_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['c-10']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'m056m-14-s').certifiedAt===123&&MRMATH056B.peek(save,'m056v-01-s').certifiedAt===123")
  for id in ['m056f-03-s','m056f-13-s','m056f-24-a','m056f-32-a','m056f-34-a']:
   r=p.evaluate('id=>QMed.run(id,[true,true])',id);assert r['score']==8 and r['status']=='review' and p.evaluate('id=>MRMATH056B.peek(save,id).certified',id)
  print('PASS erreurs ciblées, acquis antérieurs, défi facultatif',flush=True)
  # Spaced review due after a failed assessment, real button and ungraded review.
  p.evaluate('cur=null; GO.m()');assert p.locator('#m6-spaced').is_visible();due=p.evaluate('MRMATHMENTAL056F.due(save).slice(0,5)');assert len(due)>0;qs=p.evaluate("ids=>ids.map(id=>{let l=MRMATHMENTAL056F_DATA.getLevel(id),r=save.mr_mental056f_v1.skills[id];return l.remedy[r.seen%l.remedy.length]})",due);before=p.evaluate('JSON.stringify(MRMATH056B.peek(save,\'m056f-03-s\'))');p.locator('#m6-spaced').click()
  for q in qs:p.evaluate("q=>{QMed.respond(q);QMed.click('#next')}",q)
  assert p.locator('#mf-done').is_visible();assert p.evaluate('JSON.stringify(MRMATH056B.peek(save,\'m056f-03-s\'))')==before;p.locator('#mf-done').click();assert p.evaluate('ids=>ids.every(id=>!MRMATHMENTAL056F.due(save).includes(id))',due)
  print('PASS révisions espacées : sélection échéances réelles, nouvelle échéance, note intacte',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056f-03-s','m056f-09-s','m056f-13-s','m056f-20-s','m056f-23-s','m056f-24-a','m056f-32-a','m056f-35-a']:
     p.evaluate('id=>QMed.show(id)',id);assert p.locator('.mental056f').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.mental056f button,.mental056f input')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id);screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
