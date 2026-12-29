"""Recette navigateur MR-MATH-056E, profils fictifs et vrais contrôles DOM."""
import json,pathlib,threading,functools,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette division fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'c-div':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'m056m-14-s':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
H=r'''window.QDiv={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QDiv.click('#m6-catalog');QDiv.click('[data-m6-track='+c.track+']');QDiv.click('[data-m6-domain='+c.domain+']');QDiv.click('[data-m6-course='+id+']')},
 open:id=>{QDiv.detail(id);QDiv.click('#m6-start')},
 kit:async(q,wrong=null)=>{const d=q.data,host=document.querySelector('#div-kit'),C=QDiv.click,F=QDiv.fill;let prev='';async function move(sel){if(prev===sel)await new Promise(r=>setTimeout(r,185));C(sel);prev=sel;}function submit(v,r=d.r){F('#div-kit [data-dv-answer]',v);if(d.askRemainder)F('#div-kit [data-dv-rest]',r);C('#div-kit [data-dv-check]');}
 if(wrong==='quantity'){submit(d.q);if(document.querySelector('#next'))throw Error('Partage incomplet accepté');}
 if(q.method==='share')for(let j=0;j<d.q;j++)for(let i=0;i<d.d;i++)await move('#div-kit [data-dv-give="'+i+'"]');
 else if(q.method==='group'){if(d.q){await move('#div-kit [data-dv-add]');for(let j=0;j<d.d;j++)await move('#div-kit [data-dv-give="0"]');for(let i=1;i<d.q;i++)await move('#div-kit [data-dv-repeat]');}}
 else if(q.method==='line')for(let i=0;i<d.q;i++)await move('#div-kit button[data-dv-jump]');
 else if(q.method!=='triangle')throw Error('Méthode '+q.method);
 if(wrong==='remainder'){submit(d.q,d.r+1);if(document.querySelector('#next'))throw Error('Reste incorrect accepté');}else if(wrong==='quotient'){submit(d.q+1);if(document.querySelector('#next'))throw Error('Quotient incorrect accepté');}
 submit(q.expected);if(!document.querySelector('#next'))throw Error('Résultat refusé '+q.id+' '+host.innerText.slice(-450));},
 respond:async(q,wrong=null)=>{if(document.querySelector('#div-kit'))return QDiv.kit(q,wrong);let C=QDiv.click,F=QDiv.fill;function fill(bad){if(q.kind==='choice'){let i=q.data.options.indexOf(q.expected);C('[data-div-choice="'+(bad?(i+1)%q.data.options.length:i)+'"]')}else if(q.kind==='fields')q.expected.forEach((v,i)=>F('[data-div-field="'+i+'"]',bad&&!i?v+1:v));else F('[data-div-field="0"]',bad?q.expected+1:q.expected)}if(wrong){fill(true);C('#div-check');if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}fill(false);C('#div-check');if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id)},
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)QDiv.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<25&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-div-v]');if(!v||!v.dataset.divLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QDiv.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QDiv.click('[data-q="'+qq.a+'"]')}QDiv.click('#next');continue;}if(q.t!=='m056v')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=null;if(q.phase==='assessment'){questions.push(q.id);wrong=wrongTypes[count]||null;count++}await QDiv.respond(q,wrong);QDiv.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:id=>{QDiv.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056v'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056div')){sessionStorage.setItem('seed056div','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDIV056E&&!!window.MRNIV&&!!window.MRMATHMUL056D');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QDiv.detail('m056v-01-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QDiv.detail('m056v-03-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QDiv.detail('m056v-01-a')");assert p.locator('#m6-start').is_disabled()
  print('PASS navigation, prérequis, profil vierge',flush=True)
  inv=p.evaluate('QDiv.inventory()');assert len(inv)==848, len(inv);assert len([i for i in inv if i['id'].startswith('m056v-')])==55
  assert p.evaluate("save['c-div']===1&&!MRMATH056B.peek(save,'m056v-01-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='c-div'))");assert p.evaluate("MRMATH056E.route().id==='m056v-01-s'&&cur===null")
  print('PASS 848 cours actifs, c-div archivé et historique conservé',flush=True)
  r=p.evaluate("QDiv.run('m056v-01-s',['quantity','quantity'])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056v-01-s').certified")
  p.locator('#math-review').click();p.locator('#math-div-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056v-01-s'))")
  for q in p.evaluate("MRMATHDIV056E_DATA.getLevel('m056v-03-s').remedy.slice(0,2)"):
   p.evaluate("async q=>{await QDiv.respond(q);QDiv.click('#next')}",q)
  assert p.locator('#div-retry').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056v-01-s'))")==before
  p.locator('#div-retry').click();r2=p.evaluate("QDiv.run('m056v-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise personnalisée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHDIV056E_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHDIV056E_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QDiv.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;print('PASS',id,'10/10',flush=True)
   if (j+1)%5==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDIV056E');p.evaluate(H)
  assert totals=={'assessment':550,'guided':165,'practice':275,'examples':110};assert p.evaluate("MRMATHDIV056E_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['c-div']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'m056m-14-s').certifiedAt===123")
  for id,errors in [('m056v-23-s',['remainder','remainder']),('m056v-07-s',['comprehension','comprehension']),('m056v-20-a',['factor','factor'])]:
   r=p.evaluate('([id,e])=>QDiv.run(id,e)',[id,errors]);assert r['score']==8 and r['status']=='review' and p.evaluate('id=>MRMATH056B.peek(save,id).certified',id)
  print('PASS erreurs ciblées reste, sens, facteur et acquis antérieurs',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056v-01-s','m056v-04-s','m056v-07-s','m056v-10-s','m056v-13-a','m056v-23-s','m056v-25-a','m056v-28-a']:
     p.evaluate('id=>QDiv.show(id)',id);assert p.locator('.div056e').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.div056e button,.div056e input')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id);screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
