"""Recette navigateur MR-MATH-056D pédagogique, profils fictifs et validations par les commandes DOM."""
import json, hashlib, pathlib, threading, functools, os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette multiplication fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'m-mul':1,'m-add':1,'n-cen':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
H=r"""window.QMul={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}));b.dispatchEvent(new Event('change',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QMul.click('#m6-catalog');QMul.click('[data-m6-track='+c.track+']');QMul.click('[data-m6-domain='+c.domain+']');QMul.click('[data-m6-course='+id+']')},
 open:id=>{QMul.detail(id);QMul.click('#m6-start')},
 kit:(q,wrong=null)=>{const K=MRMathMulVisuals,d=q.data,host=document.querySelector('#mul-kit');if(!host)throw Error('Kit absent');
 let method=q.kind==='kit'?q.method:st.mul056d.method;
 const count=()=>host.querySelectorAll('.mm-group[data-group]').length,qty=i=>host.querySelectorAll('.mm-group[data-group="'+i+'"] [data-object]').length;
 const submit=v=>{QMul.fill('#mul-kit [name=result]',v);QMul.click('#mul-kit .mm-answer button[type=submit]')};
 function build(a,b){while(count()<a){if(host.querySelector('[data-action=full]')){let before=count();QMul.click('#mul-kit [data-action=full]');if(count()!==before+1||qty(before)!==b)throw Error('Groupe répété incorrect')}else{QMul.click('#mul-kit [data-action=group]');let i=count()-1;while(qty(i)<b)QMul.click('#mul-kit [data-action=add][data-i="'+i+'"]')}}for(let i=0;i<a;i++){while(qty(i)<b)QMul.click('#mul-kit [data-action=add][data-i="'+i+'"]');while(qty(i)>b)QMul.click('#mul-kit [data-action=remove][data-i="'+i+'"]')}if(count()!==a||Array.from({length:a},(_,i)=>qty(i)).some(n=>n!==b))throw Error('Collection incorrecte '+q.id)}
 if(method==='table'){for(let a=1;a<=10;a++){build(a,d.b);submit(a*d.b);if(a<10){if(document.querySelector('#next'))throw Error('Table validée trop tôt');QMul.click('#mul-kit [data-action=table-next]')}}}
 else if(['groups','addition','zeroone'].includes(method)){if(q.phase==='assessment'&&count()===0&&host.querySelector('[data-action=full]'))throw Error('Groupe automatique avant construction individuelle');if(wrong==='groups'&&d.a>0){submit(d.a*d.b);if(document.querySelector('#next'))throw Error('Groupe incomplet accepté')}if(wrong==='quantity'&&d.a>0&&d.b>0){while(count()<d.a)QMul.click('#mul-kit [data-action=group]');submit(d.a*d.b);if(document.querySelector('#next'))throw Error('Quantité incomplète acceptée')}build(d.a,d.b);if(wrong==='product'){submit(d.a*d.b+1);if(document.querySelector('#next'))throw Error('Erreur validée')}submit(d.a*d.b)}
 else if(method==='array'){for(let i=0;i<d.a;i++)QMul.click('#mul-kit [data-action=row]');if(host.querySelectorAll('.mm-row').length!==d.a||host.querySelectorAll('.mm-array [data-object]').length!==d.a*d.b)throw Error('Rangées fausses');submit(d.a*d.b)}
 else if(method==='line'){for(let i=0;i<d.a;i++){if(wrong==='quantity'&&i===0&&host.querySelector('button[data-delta]')){let bad=[...host.querySelectorAll('button[data-delta]')].find(x=>+x.dataset.delta!==d.b);if(bad)bad.click();if(host.querySelectorAll('svg [data-jump]').length!==0)throw Error('Saut faux accepté')}QMul.click(host.querySelector('button[data-delta]')?'#mul-kit button[data-delta="'+d.b+'"]':'#mul-kit [data-action=jump]')}if(host.querySelectorAll('svg [data-jump]').length!==d.a)throw Error('Sauts non rendus');submit(d.a*d.b)}
 else if(method==='decompose'){QMul.click('#mul-kit [data-action=split]');let tens=d.a*(d.b-d.b%10),u=d.a*(d.b%10);QMul.fill('#mul-kit [data-part-t]',tens);QMul.fill('#mul-kit [data-part-u]',u);if(wrong==='partial'){QMul.fill('#mul-kit [data-part-t]',tens+1);submit(d.a*d.b);if(document.querySelector('#next'))throw Error('Produit partiel faux accepté');QMul.fill('#mul-kit [data-part-t]',tens);QMul.fill('#mul-kit [data-part-u]',u)}submit(d.a*d.b)}
 else if(method==='missing'){if(wrong==='factor'){submit(q.expected+1);if(document.querySelector('#next'))throw Error('Facteur faux accepté')}submit(q.expected)}
 else if(method==='compare'){if(wrong==='comparison'){submit(q.expected==='<'?'>':'<');if(document.querySelector('#next'))throw Error('Comparaison fausse acceptée')}submit(q.expected)}
 else throw Error('Méthode non instrumentée '+method);
 if(!document.querySelector('#next'))throw Error('Résultat refusé '+q.id+' '+host.innerText.slice(-450))
 },
 respond:(q,wrong=null)=>{
  if(document.querySelector('#mul-kit'))return QMul.kit(q,wrong);
  if(q.kind==='written'){if(document.querySelector('[data-mul-align]')){if(wrong==='alignment'){QMul.click('[data-mul-align="1"]');if(!document.querySelector('[data-mul-align]'))throw Error('Alignement faux accepté')}QMul.click('[data-mul-align="0"]')}
   let tr=MRMATHMUL056D_DATA.writtenTrace(q.data.a,q.data.b),rows=tr.rows.concat(tr.finalCarry?[{write:tr.finalCarry,carryOut:0}]:[]);for(let i=0;i<rows.length;i++){let r=rows[i];QMul.fill('#mul-digit',r.write);QMul.fill('#mul-carry',r.carryOut);if(i===0&&wrong==='carry'){QMul.fill('#mul-carry',r.carryOut+1);QMul.click('#mul-column');QMul.fill('#mul-digit',r.write);QMul.fill('#mul-carry',r.carryOut)}QMul.click('#mul-column')}QMul.fill('[data-mul-field="0"]',q.expected);QMul.click('#mul-check');if(!document.querySelector('#next'))throw Error('Multiplication posée refusée');return}
  function fill(bad){if(q.kind==='choice'||q.kind==='story'){let opts=q.data.options,exp=q.kind==='choice'?q.expected:q.expected[0],ix=opts.indexOf(exp);QMul.click('[data-mul-choice="'+(bad?(ix+1)%opts.length:ix)+'"]');if(q.kind==='story')QMul.fill('[data-mul-field="0"]',q.expected[1]);}
  else if(q.kind==='fields'){q.expected.forEach((v,i)=>QMul.fill('[data-mul-field="'+i+'"]',bad&&i===0?v+1:v))}
  else if(q.kind==='repeated'){while(!document.querySelector('#mul-undo').disabled)QMul.click('#mul-undo');q.expected.forEach((v,i)=>QMul.click('[data-mul-add="'+(bad&&!i?(q.data.options.indexOf(v)+1)%q.data.options.length:q.data.options.indexOf(v))+'"]'))}
  else QMul.fill('[data-mul-field="0"]',bad?q.expected+1:q.expected)}
  if(wrong){fill(wrong);QMul.click('#mul-check');if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}
  fill(null);QMul.click('#mul-check');if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-450));
 },
 run:async(id,wrongTypes=[],opened=false,chrono=false)=>{if(!opened)QMul.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-mul-v]');if(!v||!v.dataset.mulLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+q.mulExample);examples++;QMul.click('#next');continue}
  if(q.t!=='m056m')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=null;if(q.phase==='assessment'){if(!count&&chrono)QMul.click('#mul-timer');questions.push(q.sig);wrong=wrongTypes[count]||null;count++}
  QMul.respond(q,wrong);QMul.click('#next')}
  if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions,fluence:rr.fluency||null}},
 show:id=>{QMul.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056m'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>{const found=[];for(let track of ['s','a']){GO.m();QMul.click('#m6-catalog');QMul.click('[data-m6-track='+track+']');for(let domain of [...document.querySelectorAll('[data-m6-domain]')].map(x=>x.dataset.m6Domain)){QMul.click('[data-m6-domain='+domain+']');const collect=()=>{for(const b of document.querySelectorAll('[data-m6-course]'))found.push({id:b.dataset.m6Course,track:track,domain})};const sections=[...document.querySelectorAll('[data-m6-geosection]')].map(x=>x.dataset.m6Geosection);if(sections.length){for(const section of sections){QMul.click('[data-m6-geosection="'+section+'"]');collect();QMul.click('#m6-back')}}else collect();QMul.click('#m6-back')}}return found}
}"""
def canon(v):return hashlib.sha256(json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  def make(prof,storage):
   p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
   p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056mul')){sessionStorage.setItem('seed056mul','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(storage))+");}")
   p.on('dialog',lambda d:d.accept());p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMUL056D&&!!window.MRNIV&&!!window.MRMATHADD056C');p.evaluate(H);return p,errs
  p,errs=make(profile,seed)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();assert p.locator('#mr056e [data-m6-period]').count()==5
  p.locator('[data-m6-period="1"]').click();p.locator('[data-m6-domain="calc"]').click();p.locator('[data-m6-course="m056m-01-s"]').click();assert p.locator('#m6-start').is_enabled()
  inv=p.evaluate('QMul.inventory()');assert len(inv)==850 and len({x['id'] for x in inv})==850
  assert len([x for x in inv if x['domain']=='nb'])==51 and len([x for x in inv if x['id'].startswith('m056a-')])==60 and len([x for x in inv if x['id'].startswith('m056m-')])==61
  assert not any(x['id']=='m056m-27-s' for x in inv) and any(x['id']=='m056m-27-a' for x in inv)
  assert p.evaluate("MRMATHMUL056D_DATA.levels.every(l=>M.some(m=>m.id===l.id))&&MRMATH056E.inventory().filter(x=>MRMATHMUL056D.target(x.id)).every(x=>x.archived)")
  old=p.evaluate("()=>{let ids=new Set(MRMATH056E_PLAN.courses.filter(c=>!c.id.startsWith('m056e-')).map(c=>c.id));return M.filter(m=>ids.has(m.id)).map(m=>({id:m.id,name:m.name,sub:m.sub,steps:m.steps}))}")
  baseline=json.load(open(root/'tests/mr-math-056e-baseline.json'));assert {x['id']:canon(x) for x in old}==baseline
  assert p.evaluate("MRMATH056E.status(save,'m056m-01-s')==='Historique · à confirmer'&&save['m-mul']===1&&!MRMATH056B.peek(save,'m056m-01-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='m-mul'))");assert p.evaluate("MRMATH056E.route().id==='m056m-01-s'&&cur===null")
  p.evaluate("QMul.detail('m056m-01-a')");assert p.locator('#m6-start').is_disabled()
  p.evaluate("QMul.detail('m056m-03-s')");assert p.locator('#m6-start').is_disabled()
  print('PASS 850 cours actifs, 61 multiplication (posée avancée seulement), 60 addition, 51 numération, 12 anciennes entrées masquées, 204 empreintes intactes et prérequis',flush=True)
  r=p.evaluate("QMul.run('m056m-01-s',['groups','quantity'])");assert r['score']==8 and r['status']=='review' and not p.evaluate("MRMATH056B.peek(save,'m056m-01-s').certified"),r
  actual={z for i in r['items'].values() for z in i.get('errorTypes',[])};assert {'groups','quantity'}<=actual,actual
  p.locator('#math-review').click();p.locator('#math-mul-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056m-01-s'))")
  for q in p.evaluate("MRMATHMUL056D_DATA.getLevel('m056m-03-s').remedy.slice(0,2).concat(MRMATHMUL056D_DATA.getLevel('m056m-04-s').remedy.slice(0,2))"):
   p.evaluate("(q)=>{QMul.respond(q);QMul.click('#next')}",q)
  assert p.locator('#mul-rem-retry').is_visible() and p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056m-01-s'))")==before
  p.locator('#mul-rem-retry').click();r2=p.evaluate("QMul.run('m056m-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  r3=p.evaluate("QMul.run('m056m-01-s')");assert r3['score']==10 and r3['version'] not in [r['version'],r2['version']] and not set(r3['questions'])&(set(r['questions'])|set(r2['questions']))
  print('PASS 8/10 refusé, reprise ciblée groupes/quantité non notée, B0/B1/B2 nouvelles questions, certification',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHMUL056D_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHMUL056D_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate("id=>QMul.run(id,[],false,id==='m056m-30-s')",id)
   assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['total']==10 and q['score']==10 and q['complete'] and q['status']=='passed',(id,q)
   if id=='m056m-30-s':assert q['fluence'] and q['fluence']['optional'] and q['fluence']['answered']==10 and q['fluence']['correctFirstMinute']>0
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2
   print('PASS',id,q['score'],'/10',flush=True)
   if (j+1)%5==0:
    p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMUL056D&&!!window.MRNIV');p.evaluate(H)
  assert totals=={'assessment':610,'guided':183,'practice':305,'examples':122}
  assert p.evaluate("MRMATHMUL056D_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['m-mul']===1&&save['m-add']===1&&save['n-cen']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'lab-bil').certifiedAt===123")
  print('PASS',totals,'acquis préservés après 12 rechargements ; chronomètre facultatif enregistré',flush=True)
  for id,errors,expected in [('m056m-24-s',['partial','partial'],{'partial'}),('m056m-25-s',['factor','factor'],{'factor'}),('m056m-27-a',['alignment','carry'],{'alignment','carry'}),('m056m-10-a',['quantity','quantity'],{'quantity'})]:
   r=p.evaluate("([id,e])=>QMul.run(id,e)",[id,errors]);actual={z for i in r['items'].values() for z in i.get('errorTypes',[])}
   assert r['score']==8 and r['status']=='review' and expected<=actual and p.evaluate("id=>MRMATH056B.peek(save,id).certified",id),(id,r)
   print('PASS erreurs ciblées',id,sorted(actual),r['score'],'/10, acquis antérieur intact',flush=True)
  p.evaluate("QMul.open('m056m-15-s')");version=p.evaluate("MRMATH056B.peek(save,'m056m-15-s').active.contentVersion");p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMUL056D&&!!window.MRNIV');p.evaluate(H);p.evaluate("QMul.open('m056m-15-s')");assert p.evaluate("v=>MRMATH056B.peek(save,'m056m-15-s').active.contentVersion!==v&&MRMATH056B.peek(save,'m056m-15-s').history.some(x=>x.status==='interrupted')",version)
  print('PASS interruption et nouveau support après reprise',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();assert p.locator('#mr056e [data-m6-period]').count()==5
    for id in ['m056m-01-s','m056m-04-s','m056m-08-s','m056m-10-a','m056m-11-s','m056m-24-s','m056m-26-a','m056m-27-a']:
     p.evaluate("id=>QMul.show(id)",id);assert p.locator('.mul056d').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm]
     if p.locator('[data-mul-align]').count():p.locator('[data-mul-align="0"]').click()
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.mul056d button')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.5&&b.getBoundingClientRect().width>=43.5&&b.getBoundingClientRect().x>=-1&&b.getBoundingClientRect().right<=innerWidth+1)"),(w,tm,id)
     screens+=1
  p.evaluate("GO.g()");assert p.locator('.mul056d').count()==0;p.evaluate('GO.k()');assert 'Culture' in p.locator('#app').inner_text();p.evaluate('GO.s()');assert p.locator('.mul056d').count()==0
  assert not errs,errs;p.close()
  for grade in ['CP','CE2']:
   prof=json.loads(json.dumps(profile));prof['list'][0]['lvl']=grade;other,errors=make(prof,{});other.evaluate('GO.m()');assert other.locator('#mr056e').count()==0;assert not errors,errors;other.close()
  print('PASS',screens,'écrans six tailles × quatre univers, zones tactiles et autres matières CP/CE2/FR/Culture/Histoires',flush=True);br.close()
finally:server.shutdown()
