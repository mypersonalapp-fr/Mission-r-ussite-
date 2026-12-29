"""Recette du parcours réel 056H : banque renouvelée, vérification adulte déclarative, objets, tailles et thèmes."""
import json,pathlib,threading,functools,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette fractions fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'fh-eg':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s']}}}
H=r'''window.QFH={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,300));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QFH.click('#m6-catalog');QFH.click('[data-m6-track='+c.track+']');QFH.click('[data-m6-domain=fra]');QFH.click('[data-m6-course='+id+']')},
 open:id=>{QFH.detail(id);QFH.click('#m6-start')},
 respond:(q,wrong=false)=>{let C=QFH.click,F=QFH.fill;function event(s,v,ev='input'){let x=document.querySelector(s);if(!x)throw Error('Absent '+s);x.value=String(v);x.dispatchEvent(new Event(ev,{bubbles:true}))}function fill(bad){switch(q.kind){case'color':event('#fh-slider',bad?q.expected-1:q.expected);break;case'construct':event('#fh-den-select',bad?q.data.denominators.find(x=>x!==q.expected[1]):q.expected[1],'change');event('#fh-slider',Math.min(q.expected[0],Number(document.querySelector('#fh-den-select').value)));break;case'collection':{let selected=[...document.querySelectorAll('[data-fh-group-pick][aria-pressed=true]')];selected.forEach(x=>C('[data-fh-group-pick="'+x.dataset.fhGroupPick+'"]'));let n=bad?q.data.n-1:q.data.n;for(let i=0;i<n;i++)C('[data-fh-group-pick="'+i+'"]');if(!n){C('[data-fh-group-pick="0"]');C('[data-fh-group-pick="0"]')}F('[data-fh-field="0"]',bad?q.expected+1:q.expected);break;}case'line':event('#fh-slider',bad?0:q.expected);break;case'fraction':F('[data-fh-field="0"]',bad?q.expected[0]+1:q.expected[0]);F('[data-fh-field="1"]',q.expected[1]);break;case'number':F('[data-fh-field="0"]',bad?q.expected+1:q.expected);break;case'read':F('#fh-write',bad?'autre réponse':q.expected[0]);break;case'equal':C('[data-fh-choice="'+(bad?(q.expected==='A'?'B':'A'):q.expected)+'"]');break;case'compare':C('[data-fh-choice="'+(bad?(q.expected===1?-1:1):q.expected)+'"]');break;case'picture':C('[data-fh-choice="'+(bad?(q.expected+1)%q.data.options.length:q.expected)+'"]');break;case'order':while(!document.querySelector('#fh-undo').disabled)C('#fh-undo');(bad?q.expected.slice().reverse():q.expected).forEach(x=>C('[data-fh-order="'+x+'"]'));break;default:throw Error(q.kind)}C('#fh-check')}if(wrong){fill(true);if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}fill(false);if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-450))},
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)QFH.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-fraction-v]');if(!v||!v.dataset.fractionLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QFH.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QFH.click('[data-q="'+qq.a+'"]')}QFH.click('#next');continue;}if(q.t!=='m056cH')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice'){practice++;}let wrong=false;if(q.phase==='assessment'){questions.push(q.id);wrong=wrongTypes[count]||false;count++}QFH.respond(q,wrong);QFH.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:id=>{QFH.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cH'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seed056h')){sessionStorage.setItem('seed056h','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHFRACTIONS056H&&!!window.MRNIV&&!!window.MRMATHMENTAL056F');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QFH.detail('m056h-01-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QFH.detail('m056h-03-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QFH.detail('m056h-01-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QFH.inventory()');assert len(inv)==850,len(inv);assert len([i for i in inv if i['id'].startswith('m056h-')])==68
  assert p.evaluate("save['fh-eg']===1&&!MRMATH056B.peek(save,'m056h-03-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='fh-eg'))");assert p.evaluate("MRMATH056E.route().id==='m056h-03-s'&&cur===null")
  print('PASS 850 cours actifs, 68 fractions, archives et prérequis',flush=True)
  r=p.evaluate("QFH.run('m056h-01-s',[true,true])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056h-01-s').certified")
  p.locator('#math-review').click();p.locator('#math-fractions-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056h-01-s'))")
  for q in p.evaluate("MRMATHFRACTIONS056H_DATA.getLevel('m056h-01-s').remedy.slice(0,2)"):
   p.evaluate("q=>{QFH.respond(q);QFH.click('#next')}",q)
  assert p.locator('#fh-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056h-01-s'))")==before
  p.locator('#fh-done').click();r2=p.evaluate("QFH.run('m056h-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0,'adult':0};ids=p.evaluate("MRMATHFRACTIONS056H_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHFRACTIONS056H_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QFH.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;totals['adult']+=sum(i.get('validation')=='adult' for i in q['items'].values());print('PASS',id,'10/10',flush=True)
   if (j+1)%5==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHFRACTIONS056H');p.evaluate(H)
  assert totals['assessment']==680 and totals['guided']==204 and totals['practice']==340 and totals['examples']==136 and totals['adult']==0
  assert p.evaluate("MRMATHFRACTIONS056H_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['fh-eg']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'m056m-14-s').certifiedAt===123&&MRMATH056B.peek(save,'m056v-01-s').certifiedAt===123&&MRMATH056B.peek(save,'m056f-01-s').certifiedAt===123&&MRMATH056B.peek(save,'m056g-01-s').certifiedAt===123")
  for id in ['m056h-03-s','m056h-11-s','m056h-14-a','m056h-24-a','m056h-28-a','m056h-31-a','m056h-35-a']:
   r=p.evaluate('id=>QFH.run(id,[true,true])',id);assert r['score']==8 and r['status']=='review' and p.evaluate('id=>MRMATH056B.peek(save,id).certified',id)
  print('PASS erreurs ciblées, acquis antérieurs, nouvelles banques et erreurs spécifiques',flush=True)
  p.evaluate("QFH.show('m056h-17-s')");assert p.locator('#fh-count').inner_text().startswith('0 parts');p.locator('[data-fh-tap="0"]').click();p.locator('[data-fh-tap="1"]').click();assert p.locator('#fh-count').inner_text().startswith('2 parts');p.locator('[data-fh-tap="0"]').click();assert p.locator('#fh-count').inner_text().startswith('1 part')
  p.evaluate("QFH.show('m056h-18-s')");p.locator('#fh-den-select').select_option('4');assert p.locator('[data-fh-sector],[data-fh-piece]').count()==4;p.locator('#fh-slider').fill('3');assert p.locator('#fh-count').inner_text()=='3 parts sélectionnées sur 4';assert p.locator('#fh-dynamic .fh-num').inner_text()=='3' and p.locator('#fh-dynamic .fh-den').inner_text()=='4'
  # Fixed guided reference: pizza cut into four equal parts, directly select three wedges.
  p.evaluate("()=>{QFH.open('m056h-18-s');cur.i=M[cur.m].steps.findIndex(q=>q.phase==='guided');st={};step()}")
  p.locator('#fh-den-select').select_option('4');assert p.locator('[data-fh-sector]').count()==4
  for i in range(3):p.locator('[data-fh-part="'+str(i)+'"]').click()
  assert p.locator('#fh-count').inner_text()=='3 parts sélectionnées sur 4' and p.locator('[data-fh-part][aria-pressed=true]').count()==3
  assert p.locator('#fh-dynamic .fh-num').inner_text()=='3' and p.locator('#fh-dynamic .fh-den').inner_text()=='4'
  p.locator('#fh-slider').fill('1');assert p.locator('[data-fh-part][aria-pressed=true]').count()==1
  p.evaluate("()=>{QFH.open('m056h-30-s');cur.i=M[cur.m].steps.findIndex(q=>q.phase==='guided');st={};step()}")
  assert p.locator('[data-fh-group-pick]').count()==4 and p.locator('[data-fh-object]').count()==12
  p.locator('[data-fh-group-pick="0"]').click();assert p.locator('[data-fh-group-pick][aria-pressed=true] [data-fh-object]').count()==3
  p.evaluate("QFH.show('m056h-28-a')");p.locator('[data-fh-tick="1"]').click();assert p.locator('#fh-dynamic .fh-num').inner_text()=='1'
  p.evaluate("QFH.show('m056h-11-s')");p.locator('[data-fh-key="7"]').click();assert p.locator('[data-fh-field="0"]').input_value()=='7';p.locator('[data-fh-key="⌫"]').click();assert p.locator('[data-fh-field="0"]').input_value()==''
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844});print('Contrôle largeur',w,flush=True)
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056h-03-s','m056h-11-s','m056h-17-s','m056h-18-s','m056h-24-s','m056h-28-a','m056h-30-s','m056h-32-a']:
     p.evaluate('id=>QFH.show(id)',id);
     if id=='m056h-18-s':p.locator('#fh-den-select').select_option('4')
     if id=='m056h-24-s':assert p.evaluate("()=>{let a=[...document.querySelectorAll('.fractions056h .fh-bar-row .fh-band')].map(e=>e.getBoundingClientRect().width);return a.length===4&&Math.max(...a)-Math.min(...a)<0.5}")
     assert p.locator('.fractions056h').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.fractions056h button,.fractions056h input,.fractions056h textarea')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.fractions056h [data-fh-field]')].every(e=>e.inputMode==='numeric')");screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
