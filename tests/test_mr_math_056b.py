import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
seed={'as-m5':1,'mrfr_val_s_0':1,'mathScore':42}
profiles={'cur':'p1','list':[{'id':'p1','name':'Recette maths','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
setup=r"""window.a056b={click:(s)=>{let x=document.querySelector(s);if(!x||x.disabled)throw Error('missing/disabled '+s+' '+document.querySelector('#app').innerText.slice(0,120));if(typeof x.click==='function')x.click();else x.dispatchEvent(new MouseEvent('click',{bubbles:true}))},open:(id)=>{let c=MRMATH056E.entry(id);if(!c)throw Error('module absent '+id);GO.m();document.querySelector('#m6-catalog').click();if(c.track==='a')document.querySelector('[data-m6-track=a]').click();document.querySelector('[data-m6-domain='+c.domain+']').click();let b=document.querySelector('[data-m6-course='+id+']');if(!b)throw Error('cours invisible '+id);b.click();let launch=document.querySelector('#m6-start');if(!launch||launch.disabled)throw Error('cours verrouillé '+id);launch.click()},read:id=>MRMATH056B.peek(save,id),num:(v)=>{for(let a of String(v))a056b.click('[data-nk="'+a+'"]');a056b.click('[data-nk="✓"]')},teach:()=>{if(document.querySelector('#toq'))a056b.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),q=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];a056b.click('[data-q="'+q.a+'"]')}a056b.click('#next')},play:(id,tab,nwrong)=>{a056b.open(id,tab);let n=0,w=0;for(let j=0;j<100&&!document.querySelector('#math-retry');j++){let q=M[cur.m].steps[cur.i];if(q.t==='teach'){a056b.teach();continue}if(q.t==='num'){if(w<nwrong){let bad=q.ans===0?1:0;a056b.num(bad);a056b.num(bad);w++}else a056b.num(q.ans)}else if(q.t==='choice'){if(w<nwrong){a056b.click('[data-k="'+((q.ans+1)%q.opts.length)+'"]');w++}a056b.click('[data-k="'+q.ans+'"]')}else throw Error('unhandled '+q.t);a056b.click('#next');n++}if(!document.querySelector('#math-retry'))throw Error('no summary');return {n,w,res:a056b.read(id).last,status:document.querySelector('#app').innerText}}}"""
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('**/mr-math-add-056c*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-mul-056d*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-div-056e*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-fractions-056h*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-geometry-056j*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-problems-056g*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-mental-056f*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.route('**/mr-math-data-056k*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'))
  p.add_init_script("sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed-math')){sessionStorage.setItem('seed-math','1');localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profiles))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATH056B&&!!window.MRNIV');p.evaluate(setup)
  # Enter the user-facing destination. The old check is retained, but not a certification.
  assert p.evaluate("()=>{GO.h();document.querySelector('[data-sub=m]').click();let b=document.querySelector('#mrch [data-go=m]');if(b)b.click();return document.querySelector('#app').innerText.includes('Maths')}")
  p.evaluate("a056b.open('as-m5','ast')")
  assert p.evaluate("save['as-m5']===1&&!a056b.read('as-m5').certified")
  a=p.evaluate("a056b.play('as-m5','ast',5)");assert a['res']['correct']==0 and a['res']['total']==5 and a['res']['status']=='review',a
  assert 'Mission terminée' in a['status'] and 'Mission validée' not in a['status']
  assert p.evaluate("save['as-m5']===1&&!a056b.read('as-m5').certified")
  p.locator('#math-review').click();assert p.locator('#app .card').count()==5
  assert 'Je retravaille' in p.locator('#app').inner_text()
  p.locator('#math-summary').click()
  print('PASS 0/5 deux erreurs, aucun nouvel acquis, historique préservé et cinq reprises',flush=True)
  mixed=p.evaluate("a056b.play('as-m5','ast',1)");assert mixed['res']['correct']==4 and mixed['res']['status']=='review'
  good=p.evaluate("a056b.play('as-m5','ast',0)");assert good['res']['correct']==5 and good['res']['status']=='passed'
  assert p.evaluate("a056b.read('as-m5').certified")
  print('PASS 4/5 refusé, 5/5 validé après reprise',flush=True)
  threshold=p.evaluate("a056b.play('cm-bil','f',2)");assert threshold['res']['correct']==18 and threshold['res']['total']==20 and threshold['res']['status']=='passed',threshold
  below=p.evaluate("a056b.play('cm-bil','f',3)");assert below['res']['correct']==17 and below['res']['status']=='review',below
  assert p.evaluate("a056b.read('cm-bil').certified&&save['cm-bil']===1")
  print('PASS QCM bilan : 18/20 validé, 17/20 non validé, acquisition précédente conservée',flush=True)
  p.evaluate("a056b.open('as-7','ast')");p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATH056B');p.evaluate(setup)
  assert p.evaluate("a056b.read('as-m5').certified&&a056b.read('as-m5').last.correct===5&&save['mrfr_val_s_0']===1&&save.mathScore===42")
  p.evaluate("a056b.open('as-7','ast')");assert p.evaluate("a056b.read('as-7').history.some(x=>x.status==='interrupted')&&!a056b.read('as-7').certified")
  print('PASS reload, historique de tentative interrompue, autres données intactes',flush=True)
  p.evaluate("a056b.play('as-m5','ast',5)");p.locator('#math-review').click()
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844});assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
  p.locator('#math-summary').click()
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844});assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
  p.locator('#menu').click();assert p.locator('#math-pending').is_visible();p.locator('#math-pending').click();assert 'Enlever 5' in p.locator('#math-reviewlist').inner_text()
  print('PASS 6 largeurs, reprise persistée depuis Maths',flush=True)
  # A deliberate direct finish without answers (isolated coverage probe; no progress injection) fails closed.
  p.evaluate("a056b.open('as-56','ast');finish()");assert p.evaluate("a056b.read('as-56').last.status==='review'&&!a056b.read('as-56').certified&&!save['as-56']")
  # Isolated widgets use a copy of a real existing question in a fictitious one-step mission.
  # No progress is injected. The real event handlers and the complete scoring chain are used.
  widget=p.evaluate(r'''()=>{const click=a056b.click,results=[];
   function probe(id,type,pred,act){const src=M.find(m=>m.id===id).steps.find(q=>q.t===type&&(!pred||pred(q)));if(!src)throw Error('no real source '+id+' '+type);const name='qa-math-'+results.length;M.push({id:name,name:'Recette seule '+type,cls:'gn',badge:'✓',mth:true,steps:[JSON.parse(JSON.stringify(src))]});start(M.length-1);let q=M[cur.m].steps[cur.i];act(q);const item=MRMATH056B.peek(save,name).active?.items[0]||MRMATH056B.peek(save,name).last?.items[0];if(!item?.error)throw Error('missing first-error '+type+' '+String(q.js));if(document.querySelector('#next')&&document.querySelector('#next').offsetParent!==null)click('#next');const r=MRMATH056B.peek(save,name);if(r.certified)throw Error('false mark '+type);results.push({id,type,widget:q.js||null,score:r.last?.correct??null,complete:r.last?.complete??null,wrong:item.error})}
   probe('dv-3','match',null,q=>{click('[data-l="0"]');click('[data-r="1"]');click('[data-r="0"]');click('[data-l="1"]');click('[data-r="1"]')});
   probe('dv-3','sort',null,q=>{click('[data-c="'+q.cats.find(c=>c.k!==q.items[0].cat).k+'"]');q.items.forEach(x=>click('[data-c="'+x.cat+'"]'))});
   probe('me-1','build',null,q=>{let order=q.ans.split(' ').map(w=>q.words.indexOf(w));order.slice().reverse().forEach(i=>click('[data-k="'+i+'"]'));click('#reset');order.forEach(i=>click('[data-k="'+i+'"]'))});
   probe('m-addl','tapmany',null,q=>{click('[data-k="'+q.tokens.findIndex((_,i)=>!q.ans.includes(i))+'"]');click('#check');let bad=q.tokens.findIndex((_,i)=>!q.ans.includes(i));click('[data-k="'+bad+'"]');q.ans.forEach(i=>click('[data-k="'+i+'"]'));click('#check')});
   probe('m-addp','col',q=>q.a===124&&q.b===235,q=>{a056b.num(0);a056b.num(9);click('#c-more');a056b.num(5);click('#c-more');a056b.num(3);click('#c-more')});
   probe('fh-nd','fr',q=>q.k==='nd',q=>{click('[data-w="'+(q.pick==='n'?'d':'n')+'"]');click('[data-w="'+q.pick+'"]');click('[data-k="'+q.fa+'"]')});
   probe('fh-h0','ck',q=>q.k==='set',q=>{click('#ckv')});
   probe('fh-fiche','fic',q=>q.k==='write',q=>{click('#ficv');q.ans.forEach((a,i)=>a.forEach((v,k)=>document.querySelector('[data-w="'+i+k+'"]').value=v));click('#ficv')});
   probe('fh-fiche2','fic2',q=>q.k==='cmp',q=>{click('#ficv');q.pairs.forEach((a,i)=>{click('[data-s="'+i+'"]');if(a[0][0]*a[1][1]>a[1][0]*a[0][1])click('[data-s="'+i+'"]')});click('#ficv')});
   probe('tn-1','tabnb',null,q=>{click('#chk')});
   probe('me-2','teach',q=>q.js==='w-pick',q=>{click('[data-wp="'+((q.ans+1)%q.opts.length)+'"]');click('[data-wp="'+((q.ans+1)%q.opts.length)+'"]')});
   probe('ge-1','teach',q=>q.js==='w-grid',q=>{let a=q.pts[0];let px=a[0]===0?1:0;click('[data-g="'+px+','+a[1]+'"]');q.pts.forEach(v=>click('[data-g="'+v.join(',')+'"]'))});
   probe('fr-4','teach',q=>q.js==='w-cut'&&!q.paint,q=>{let bad=[1,2,3,4,5,6,7].filter(v=>!q.need.includes(v));for(let i=0;i<q.need.length;i++)click('[data-c="'+(bad[i]||q.need[0])+'"]')});
   probe('c100-1','teach',q=>q.js==='w-tube',q=>{document.querySelectorAll('[data-tb]').forEach(x=>x.click());let sum=q.balls.reduce((a,b)=>a+b,0),ans=(q.total||100)-sum;click('[data-to="'+q.opts.find(x=>x!==ans)+'"]');click('[data-to="'+ans+'"]')});
   return results}''')
  print('WIDGETS',json.dumps(widget,ensure_ascii=False),flush=True)
  # Unit-level threshold and invalid totals, including independent external modules.
  assert p.evaluate("!MRMATH056B.passed(0,0,true)&&!MRMATH056B.passed(11,10,true)&&!MRMATH056B.passed(9,10,false)&&MRMATH056B.passed(9,10,true)&&!MRMATH056B.passed(8,10,true)")
  # No historic completion: the original 0/5 repro must not create any new save flag.
  fresh=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  fresh.route('**/mr-math-add-056c*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));fresh.route('**/mr-math-mul-056d*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));fresh.route('**/mr-math-div-056e*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));fresh.route('**/mr-math-mental-056f*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));fresh.route('https://fonts.googleapis.com/**',lambda r:r.abort());fresh.route('https://fonts.gstatic.com/**',lambda r:r.abort());fresh.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));fresh.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'))
  fresh.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mgram',JSON.stringify({}));localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profiles))+");")
  fresh.goto(url,wait_until='domcontentloaded');fresh.wait_for_function('!!window.MRMATH056B&&!!window.MRNIV');fresh.evaluate(setup)
  result=fresh.evaluate("a056b.play('as-m5','ast',5)");assert result['res']['correct']==0 and fresh.evaluate("!save['as-m5']&&!a056b.read('as-m5').certified")
  fresh.close()
  for grade in ('CP','CE2'):
   other=br.new_page(viewport={'width':390,'height':844},is_mobile=True)
   other.route('**/mr-math-add-056c*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));other.route('**/mr-math-mul-056d*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));other.route('**/mr-math-div-056e*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));other.route('**/mr-math-mental-056f*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));other.route('https://fonts.googleapis.com/**',lambda r:r.abort());other.route('https://fonts.gstatic.com/**',lambda r:r.abort());other.route('**/mr-math-measures-056i*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));other.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'))
   prof=json.loads(json.dumps(profiles));prof['list'][0]['lvl']=grade
   other.add_init_script("sessionStorage.setItem('mr-skip','app');localStorage.setItem('mgram',JSON.stringify({}));localStorage.setItem('mr-prof',"+json.dumps(json.dumps(prof))+");")
   other.goto(url,wait_until='domcontentloaded');other.wait_for_function('!!window.MRMATH056B&&!!window.MRNIV')
   assert other.evaluate("MRNIV.lv()") == grade
   assert other.evaluate("!MRMATH056B.scope()&&!MRMATH056B.eligible(M.find(m=>m.mth))")
   other.evaluate("GO.m()");assert not other.locator('#math-pending').count()
   other.close()
  assert not errs,errs
  print('PASS garde-fou étapes omises, profil vierge 0/5 non coché, CP/CE2 non impactés, console sans erreur',flush=True)
  br.close()
finally:server.shutdown()
