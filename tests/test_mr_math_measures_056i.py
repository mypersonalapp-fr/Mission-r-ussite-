"""Recette des grandeurs et mesures dans l'entrée réelle de Mission Réussite."""
import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette fictive mesures','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'me-1':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s','m056j-001-s','m056k-01-s']}}}
H=r'''window.QMI={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,300));b.click()},
 fill:(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event('input',{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QMI.click('#m6-catalog');QMI.click('[data-m6-track='+c.track+']');QMI.click('[data-m6-domain='+c.domain+']');QMI.click('[data-m6-course='+id+']')},
 open:id=>{QMI.detail(id);QMI.click('#m6-start')},
 solve:(d)=>{let mem=new Set();function dp(i,t){if(i<0)return t===0?[]:null;if(mem.has(i+':'+t))return null;for(let k=Math.min(Math.floor(t/d.values[i]),d.limits[i]);k>=0;k--){let a=dp(i-1,t-k*d.values[i]);if(a)return [...a,k]}mem.add(i+':'+t);return null}return dp(d.values.length-1,d.goal)},
 respond:(q,bad=false)=>{let C=QMI.click,F=QMI.fill;function fill(wrong){let a=q.expected,d=q.data;switch(q.kind){
 case'number':F('[data-mi-field="0"]',a+(wrong?1:0));break;
 case'multi':a.forEach((v,i)=>F('[data-mi-field="'+i+'"]',v+(wrong&&i===0?1:0)));break;
 case'choice':C('[data-mi-choice="'+(wrong?(a+1)%d.options.length:a)+'"]');break;
 case'compare':C('[data-mi-choice="'+(wrong?(a===1?-1:1):a)+'"]');break;
 case'ruler':C('[data-mi-choice="'+(wrong?d.start:a)+'"]');break;
 case'order':while(!document.querySelector('#mi-undo').disabled)C('#mi-undo');(wrong?a.slice().reverse():a).forEach(i=>C('[data-mi-order="'+i+'"]'));break;
 case'balance':case'money':case'capacity':{let target=QMI.solve(d);if(wrong){let i=target.findIndex((n,i)=>n<d.limits[i]);target[i]++}for(let i=0;i<target.length;i++){let n=+document.querySelectorAll('.mi-counter output')[i].textContent;while(n!==target[i]){let delta=n<target[i]?1:-1;C('[data-mi-delta="'+i+':'+delta+'"]');n+=delta}}break}
 case'clock':{let target=wrong?(a+60)%1440:a;let read=()=>+document.querySelectorAll('.mi-counter output')[0].textContent*60 + +document.querySelectorAll('.mi-counter output')[1].textContent;let t=read();if(t===target){C('[data-mi-clock="60"]');C('[data-mi-clock="-60"]')}else{while(Math.floor(t/60)!==Math.floor(target/60)){C('[data-mi-clock="60"]');t=read()}while(t!==target){let delta=t%60<target%60?d.step:-d.step;C('[data-mi-clock="'+delta+'"]');t=read()}}break}
 default:throw Error(q.kind)}C('#mi-check')}
 if(bad){fill(true);if(document.querySelector('#next'))throw Error('Erreur validée '+q.id)}fill(false);if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+document.querySelector('#app').innerText.slice(-400))},
 run:async(id,bad=[],opened=false)=>{if(!opened)QMI.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-measure-v]');if(!v||!v.dataset.measureLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QMI.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QMI.click('[data-q="'+qq.a+'"]')}QMI.click('#next');continue;}if(q.t!=='m056cI')throw Error(q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=false;if(q.phase==='assessment'){questions.push(q.id);wrong=bad[count]||false;count++}QMI.respond(q,wrong);QMI.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let r=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:r.correct,total:r.total,status:r.status,version:r.contentVersion,questions}},
 show:(id,kind)=>{QMI.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cI'&&(!kind||q.kind===kind));if(i<0)throw Error(id+' '+kind);cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seed056i')){sessionStorage.setItem('seed056i','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMEASURES056I&&!!window.MRNIV');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QMI.detail('m056i-01-s')");assert p.locator('#m6-start').is_enabled()
  p.evaluate("QMI.detail('m056i-03-s')");assert p.locator('#m6-start').is_disabled()
  p.evaluate("QMI.detail('m056i-01-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QMI.inventory()');assert len(inv)==848,len(inv);assert len([i for i in inv if i['id'].startswith('m056i-')])==80
  assert p.evaluate("save['me-1']===1&&!MRMATH056B.peek(save,'m056i-05-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='me-1'))");assert p.evaluate("MRMATH056E.route().id==='m056i-05-s'&&cur===null")
  print('PASS 848 actifs, 80 grandeurs et mesures, archives/prérequis',flush=True)
  r=p.evaluate("QMI.run('m056i-01-s',[true,true])");assert r['score']==8 and r['status']=='review',r
  p.locator('#math-review').click();p.locator('#math-measures-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056i-01-s'))")
  for q in p.evaluate("MRMATHMEASURES056I_DATA.getLevel('m056i-01-s').remedy.slice(0,2)"):p.evaluate("q=>{QMI.respond(q);QMI.click('#next')}",q)
  assert p.locator('#mi-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056i-01-s'))")==before
  p.locator('#mi-done').click();r2=p.evaluate("QMI.run('m056i-01-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée et nouvelle banque',flush=True)
  # La décomposition euros/centimes 24 précède 23 dans les prérequis.
  ids=p.evaluate("(()=>{const all=MRMATHMEASURES056I_DATA.meta,done=new Set(),out=[];while(out.length<all.length){let found=all.find(c=>!done.has(c.id)&&c.required.every(id=>done.has(id)));if(!found)throw Error('Cycle');done.add(found.id);out.push(found.id)}return out})()")
  total=0
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QMI.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['status']=='passed',(id,q)
   total+=q['count'];print('PASS',id,'10/10',flush=True)
   if (j+1)%12==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMEASURES056I');p.evaluate(H)
  assert total==800
  assert p.evaluate("MRMATHMEASURES056I_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['me-1']===1&&save['mrfr_val_s_0']===1&&['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s','m056j-001-s','m056k-01-s'].every(k=>MRMATH056B.peek(save,k).certifiedAt===123)")
  actual=[('m056i-03-s','number'),('m056i-04-s','ruler'),('m056i-13-s','balance'),('m056i-19-s','number'),('m056i-20-s','money'),('m056i-26-s','money'),('m056i-32-s','clock'),('m056i-37-s','multi'),('m056i-40-a','capacity')]
  for id,kind in actual:
   q=p.evaluate('([id,kind])=>QMI.show(id,kind)',[id,kind]);p.evaluate('q=>QMI.respond(q)',q);assert p.locator('#next').is_visible()
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844})
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id,kind in actual:
     p.evaluate('([id,kind])=>QMI.show(id,kind)',[id,kind])
     assert p.locator('.measure056i').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm]
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.measure056i button,.measure056i input')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id)
     assert p.evaluate("[...document.querySelectorAll('.measure056i [data-mi-field]')].every(e=>e.inputMode==='numeric')");screens+=1
  assert not errs,errs;print('PASS',screens,'écrans, 800 évaluations, 240 guidages, 400 entraînements, 160 exemples',flush=True);br.close()
finally:server.shutdown()
