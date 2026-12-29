"""Recette navigateur MR-MATH-056C pédagogique. Profils fictifs, contrôles DOM réels."""
import json, hashlib, pathlib, threading, functools, os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette opérations fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'m-add':1,'n-cen':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{'lab-bil':{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]}}}}
H=r"""window.AQ={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,200));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();AQ.click('#m6-catalog');AQ.click('[data-m6-track='+c.track+']');AQ.click('[data-m6-domain='+c.domain+']');AQ.click('[data-m6-course='+id+']')},
 open:id=>{AQ.detail(id);AQ.click('#m6-start')},
 kit:(q,wrong=null)=>{const K=MRMathOpVisuals,tr=K.trace(q.data.terms,q.data.op);let root=document.querySelector('#add-kit');if(!root)throw Error('Kit absent');let i=0;
 if(root.querySelector('[data-step]')){
   while(root.querySelector('[data-step]')){let s=tr.steps[i];if(!s)throw Error('Colonnes trop nombreuses');AQ.fill('#add-kit [data-step]',s.digit);if(root.querySelector('[data-carry]'))AQ.fill('#add-kit [data-carry]',s.carry);if(root.querySelector('[data-exchanges]'))AQ.fill('#add-kit [data-exchanges]',s.exchanges.length);
    if(wrong==='carry'&&i===0&&root.querySelector('[data-carry]')){AQ.fill('#add-kit [data-carry]',s.carry+1);AQ.click('#add-kit [data-action=step]');AQ.fill('#add-kit [data-step]',s.digit);AQ.fill('#add-kit [data-carry]',s.carry)}
    if(wrong==='exchange'&&i===0&&root.querySelector('[data-exchanges]')){AQ.fill('#add-kit [data-exchanges]',s.exchanges.length+1);AQ.click('#add-kit [data-action=step]');AQ.fill('#add-kit [data-step]',s.digit);AQ.fill('#add-kit [data-exchanges]',s.exchanges.length)}
    AQ.click('#add-kit [data-action=step]');i++;if(i>4)throw Error('Blocage colonnes');
   }
   if(i!==tr.width)throw Error('Colonnes sautées '+i+' '+tr.width)
 }else if(root.querySelector('[data-line-delta]')){for(let v of K.jumpsFor(tr)){if(wrong==='direction'&&i===0){AQ.click('#add-kit [data-line-delta="'+(-v)+'"]');if(root.querySelectorAll('svg [data-jump]').length!==0)throw Error('Saut erroné accepté')}AQ.click('#add-kit [data-line-delta="'+v+'"]');i++;}if(root.querySelectorAll('svg [data-jump]').length!==i)throw Error('Sauts non rendus')}
 else if(root.querySelector('button[data-object]')){for(let j=0;j<q.data.terms[1];j++)AQ.click('#add-kit button[data-object="'+j+'"]');if(root.querySelectorAll('[data-object][aria-pressed=true]').length!==q.data.terms[1])throw Error('Objets non retirés')}
 else if(root.querySelector('[data-action=next]')){let k=0;while(root.querySelector('[data-action=next]')){AQ.click('#add-kit [data-action=next]');if(++k>100)throw Error('Sauts illimités')}}
 const ans=tr.result;
 if(wrong==='calculation'){AQ.fill('#add-kit [name=result]',ans+1);AQ.click('#add-kit .op-answer button[type=submit]');if(document.querySelector('#next'))throw Error('Erreur validée')}
 AQ.fill('#add-kit [name=result]',ans);AQ.click('#add-kit .op-answer button[type=submit]');if(!document.querySelector('#next'))throw Error('Kit résultat refusé '+q.id+' '+root.innerText.slice(-400))
 },
 respond:(q,wrong=null)=>{
  if(document.querySelector('[data-add-align]')){let n=0;while(document.querySelector('[data-add-align]')){if(!n&&wrong==='alignment'){AQ.click('[data-add-align="1"]');if(!document.querySelector('[data-add-align]'))throw Error('Alignement faux accepté')}AQ.click('[data-add-align="0"]');if(++n>3)throw Error('Alignement bloqué')}}
  if(document.querySelector('#add-kit'))return AQ.kit(q,wrong);
  const fill=(bad)=>{if(q.kind==='choice'||q.kind==='story'){let opts=q.data.options,exp=q.kind==='choice'?q.expected:q.expected[0],ix=opts.indexOf(exp);AQ.click('[data-add-choice="'+(bad==='comprehension'||bad==='calculation'?(ix+1)%opts.length:ix)+'"]');if(q.kind==='story')AQ.fill('[data-add-field="0"]',q.expected[1]);}
  else if(q.kind==='fields'){q.expected.forEach((v,i)=>AQ.fill('[data-add-field="'+i+'"]',bad&&i===(bad==='carry'?1:0)?v+1:v))}
  else AQ.fill('[data-add-field="0"]',bad?q.expected+1:q.expected)};
  if(wrong){fill(wrong);AQ.click('#add-check');if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}
  fill(null);AQ.click('#add-check');if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-450));
 },
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)AQ.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-add-v]');if(!v||!v.dataset.addLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+q.addExample);examples++;AQ.click('#next');continue}
  if(q.t!=='m056a')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=null;if(q.phase==='assessment'){questions.push(q.sig);wrong=wrongTypes[count]||null;count++}
  AQ.respond(q,wrong);AQ.click('#next')}
  if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:id=>{AQ.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056a'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>{const found=[];for(let track of ['s','a']){GO.m();AQ.click('#m6-catalog');AQ.click('[data-m6-track='+track+']');for(let domain of [...document.querySelectorAll('[data-m6-domain]')].map(x=>x.dataset.m6Domain)){AQ.click('[data-m6-domain='+domain+']');const collect=()=>{for(const b of document.querySelectorAll('[data-m6-course]'))found.push({id:b.dataset.m6Course,track:track,domain})};const sections=[...document.querySelectorAll('[data-m6-geosection]')].map(x=>x.dataset.m6Geosection);if(sections.length){for(const section of sections){AQ.click('[data-m6-geosection="'+section+'"]');collect();AQ.click('#m6-back')}}else collect();AQ.click('#m6-back')}}return found}
}"""
def canon(v):return hashlib.sha256(json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  def make(prof,storage):
   p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
   p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed056add')){sessionStorage.setItem('seed056add','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");localStorage.setItem('mgram',"+json.dumps(json.dumps(storage))+");}")
   p.on('dialog',lambda d:d.accept());p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHADD056C&&!!window.MRNIV&&!!window.MRMATHNUM056B');p.evaluate(H);return p,errs
  p,errs=make(profile,seed)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();assert p.locator('#mr056e [data-m6-period]').count()==5
  p.locator('[data-m6-period="1"]').click();p.locator('[data-m6-domain="calc"]').click();p.locator('[data-m6-course="m056a-01-s"]').click();assert p.locator('#m6-start').is_enabled()
  inv=p.evaluate('AQ.inventory()');assert len(inv)==850 and len({x['id'] for x in inv})==850
  assert len([x for x in inv if x['domain']=='nb'])==51 and len([x for x in inv if x['id'].startswith('m056a-')])==60
  assert p.evaluate("MRMATH056E.metric(save)[0]===MRMATH056E.inventory().filter(x=>!x.archived&&x.track==='s'&&MRMATH056B.peek(save,x.id)?.certified).length&&MRMATH056E.metric(save)[1]===MRMATH056E.inventory().filter(x=>!x.archived&&x.track==='s').length")
  assert p.evaluate("MRMATHADD056C_DATA.levels.every(l=>M.some(m=>m.id===l.id))&&MRMATH056E.inventory().filter(x=>MRMATHADD056C.target(x.id)).every(x=>x.archived)")
  old=p.evaluate("()=>{let ids=new Set(MRMATH056E_PLAN.courses.filter(c=>!c.id.startsWith('m056e-')).map(c=>c.id));return M.filter(m=>ids.has(m.id)).map(m=>({id:m.id,name:m.name,sub:m.sub,steps:m.steps}))}")
  baseline=json.load(open(root/'tests/mr-math-056e-baseline.json'));assert {x['id']:canon(x) for x in old}==baseline
  assert p.evaluate("MRMATH056E.status(save,'m056a-01-s')==='Historique · à confirmer'&&save['m-add']===1&&!MRMATH056B.peek(save,'m056a-01-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='m-add'))");assert p.evaluate("MRMATH056E.route().id==='m056a-01-s'&&cur===null")
  p.evaluate("AQ.detail('m056a-01-a')");assert p.locator('#m6-start').is_disabled()
  p.evaluate("AQ.detail('m056a-03-s')");assert p.locator('#m6-start').is_disabled()
  print('PASS 850 cours actifs, 60 addition/soustraction, 51 numération, 28 anciennes entrées masquées, 204 empreintes intactes et prérequis',flush=True)
  r=p.evaluate("AQ.run('m056a-01-s',['comprehension','comprehension'])");assert r['score']==8 and r['status']=='review' and not p.evaluate("MRMATH056B.peek(save,'m056a-01-s').certified"),r
  assert any('comprehension' in i.get('errorTypes',[]) for i in r['items'].values())
  p.locator('#math-review').click();p.locator('#math-add-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056a-01-s'))")
  for q in p.evaluate("MRMATHADD056C_DATA.getLevel('m056a-27-s').remedy.slice(0,2)"):
   p.evaluate("(q)=>{AQ.respond(q);AQ.click('#next')}",q)
  assert p.locator('#add-rem-retry').is_visible() and p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056a-01-s'))")==before
  p.locator('#add-rem-retry').click();r2=p.evaluate("AQ.run('m056a-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  r3=p.evaluate("AQ.run('m056a-01-s')");assert r3['score']==10 and r3['version'] not in [r['version'],r2['version']] and not set(r3['questions'])&(set(r['questions'])|set(r2['questions']))
  print('PASS 8/10 refusé, reprise ciblée compréhension non notée, B0/B1/B2 nouvelles questions, certification',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0};ids=p.evaluate("MRMATHADD056C_DATA.levels.filter(l=>l.mode==='s').concat(MRMATHADD056C_DATA.levels.filter(l=>l.mode==='a')).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate("id=>AQ.run(id)",id)
   assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['total']==10 and q['score']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2
   print('PASS',id,q['score'],'/10',flush=True)
   if (j+1)%5==0:
    p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHADD056C&&!!window.MRNIV');p.evaluate(H)
  assert totals=={'assessment':600,'guided':180,'practice':300,'examples':120}
  assert p.evaluate("MRMATHADD056C_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['m-add']===1&&save['n-cen']===1&&save['mrfr_val_s_0']===1&&MRMATH056B.peek(save,'lab-bil').certifiedAt===123")
  print('PASS',totals,'acquis préservés après 12 rechargements',flush=True)
  for id,errors,expected in [('m056a-14-s',['alignment','carry'],{'alignment','carry'}),('m056a-21-s',['exchange','exchange'],{'exchange'}),('m056a-06-a',['direction','direction'],{'direction'})]:
   r=p.evaluate("([id,e])=>AQ.run(id,e)",[id,errors]);actual={z for i in r['items'].values() for z in i.get('errorTypes',[])}
   assert r['score']==8 and r['status']=='review' and expected<=actual and p.evaluate("id=>MRMATH056B.peek(save,id).certified",id),(id,r)
   print('PASS erreurs ciblées',id,sorted(actual),r['score'],'/10, acquis antérieur intact',flush=True)
  p.evaluate("AQ.open('m056a-15-s')");version=p.evaluate("MRMATH056B.peek(save,'m056a-15-s').active.contentVersion");p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHADD056C&&!!window.MRNIV');p.evaluate(H);p.evaluate("AQ.open('m056a-15-s')");assert p.evaluate("v=>MRMATH056B.peek(save,'m056a-15-s').active.contentVersion!==v&&MRMATH056B.peek(save,'m056a-15-s').history.some(x=>x.status==='interrupted')",version)
  print('PASS interruption et nouveau support après reprise',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    p.locator('#mvbar [data-mv-nav="journey"]').click();p.locator('[data-mv="math-periods"]').click();assert p.locator('#mr056e [data-m6-period]').count()==5
    for id in ['m056a-01-s','m056a-04-s','m056a-05-s','m056a-06-a','m056a-12-s','m056a-14-s','m056a-21-a','m056a-29-a']:
     p.evaluate("id=>AQ.show(id)",id);assert p.locator('.add056c').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'island','avion':'plane','terre-etoiles':'earth'}[tm]
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.add056c button')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.5&&b.getBoundingClientRect().width>=43.5)"),(w,tm,id)
     if p.locator('[data-add-align]').count():
      p.evaluate("()=>{while(document.querySelector('[data-add-align]'))AQ.click('[data-add-align=\"0\"]')}")
      assert p.locator('#add-kit').count()
      assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id,'colonnes')
      assert p.evaluate("[...document.querySelectorAll('.add056c button')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.5&&b.getBoundingClientRect().width>=43.5)"),(w,tm,id,'colonnes')
     screens+=1
  p.evaluate("GO.g()");assert p.locator('.add056c').count()==0;p.evaluate('GO.k()');assert 'Culture' in p.locator('#app').inner_text();p.evaluate('GO.s()');assert p.locator('.add056c').count()==0
  assert not errs,errs;p.close()
  for grade in ['CP','CE2']:
   prof=json.loads(json.dumps(profile));prof['list'][0]['lvl']=grade;other,errors=make(prof,{});other.evaluate('GO.m()');assert other.locator('#mr056e').count()==0;assert not errors,errors;other.close()
  print('PASS',screens,'écrans six tailles × quatre univers, zones tactiles et autres matières CP/CE2/FR/Culture/Histoires',flush=True);br.close()
finally:server.shutdown()
