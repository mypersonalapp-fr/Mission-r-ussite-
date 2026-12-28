import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
def open_page(br,w,grade='CE1'):
 p=br.new_page(viewport={'width':w,'height':844},is_mobile=True,has_touch=True)
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 seed={'mrfr_val_s_0':1,'mr055d_v1':{'courses':{}},'mathScore':42};profiles={'cur':'p1','list':[{'id':'p1','name':'Test fictif','av':'rico','lvl':grade,'early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 p.add_init_script('sessionStorage.setItem("mr-skip","app");if(!sessionStorage.getItem("seeded")){sessionStorage.setItem("seeded","1");localStorage.setItem("mgram",'+json.dumps(json.dumps(seed))+');localStorage.setItem("mr-prof",'+json.dumps(json.dumps(profiles))+');localStorage.setItem("mr-voc-done",JSON.stringify({conS:1}));}')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRVOC055F&&!!window.MRNIV');p.locator('#app').wait_for();p.wait_for_timeout(300);p.evaluate('GO.v()');return p,errors
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p,errors=open_page(br,390);p.locator('#f-skills').click();p.locator('[data-mode="a"]').click();assert p.locator('[data-skill="01"]').is_disabled();p.locator('[data-mode="s"]').click()
  total=0
  for m in ['s','a']:
   p.locator('[data-mode="'+m+'"]').click()
   for i in range(1,13):
    n=p.evaluate('''([m,id])=>{document.querySelector('[data-skill="'+id+'"]').click();if(!document.querySelector('#f-start'))throw Error('lesson '+id);document.querySelector('#f-start').click();let seen=new Set(),n=0;function entry(){return save.mr055f_v1.courses[m+'-'+id]}function answer(bad,repeat=false){const s=entry().session,r=s.refs[s.p],q=MR055F_DATA.find(c=>c.id===id).banks[m][r.bank][r.i];if(!repeat&&seen.has(q.id))throw Error('duplicate '+q.id);seen.add(q.id);if(!document.querySelector('#mr055f').innerText.replace(/\\s+/g,' ').includes(q.prompt.replace(/\\s+/g,' ')))throw Error('prompt '+q.id);if(q.kind==='choice'){let i=bad?q.options.findIndex(x=>x!==q.answer):q.options.indexOf(q.answer);document.querySelector('[data-opt="'+i+'"]').click()}else if(q.kind==='write'){const el=document.querySelector('#f-write');el.value=bad?'zzzz':q.answer;el.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#f-submit').click()}else{let order=q.answer.split(' · ').map(x=>q.words.indexOf(x));if(bad)order.reverse();for(let i of order)document.querySelector('[data-word="'+i+'"]').click();document.querySelector('#f-submit').click()}if(!document.querySelector('#f-feedback'))throw Error('no feedback '+q.id);if(!document.querySelector('#f-next'))throw Error('missing next '+q.id);document.querySelector('#f-next').click();n++}for(let j=0;j<5;j++)answer(false);if(entry().session.action!=='test')throw Error('train');document.querySelector('#f-continue').click();for(let j=0;j<5;j++)answer(j===0);if(entry().session.action!=='review')throw Error('failed evaluation not detected');document.querySelector('#f-continue').click();answer(false,true);if(entry().session.action!=='retry')throw Error('retry');document.querySelector('#f-continue').click();for(let j=0;j<3;j++)answer(false);if(!entry().mastered||entry().session.action!=='done')throw Error('not mastered');document.querySelector('#f-continue').click();return n}''',[m,f'{i:02}']);total+=n
   print(m,total,'réponses via DOM',flush=True)
  assert total==336,total;assert not errors,errors;p.locator('[data-home]').click();p.locator('#f-networks').click();groups=p.locator('[data-ngroup]').count();assert groups==6
  studied=0
  for g in range(groups):
   p.locator('[data-ngroup="'+str(g)+'"]').click();ids=p.locator('[data-network]').evaluate_all('(xs)=>xs.map(x=>x.dataset.network)')
   for id in ids:
    p.locator('[data-network="'+id+'"]').click();p.locator('#f-nextword').click();p.locator('#f-prevword').click();p.locator('#f-network-quiz').click()
    count=p.evaluate('''id=>{const s=()=>save.mr055f_v1.networks[id].session;let n=0;while(s()){const q=s().questions[s().pos];if(!q.options.includes(q.answer))throw Error('invalid network answer '+id);document.querySelector('[data-nopt="'+q.options.indexOf(q.answer)+'"]').click();document.querySelector('#f-nnext').click();n++}return n}''',id);assert count>=5 and p.evaluate('id=>save.mr055f_v1.networks[id].passed',id);studied+=1;p.locator('#f-ndone').click();p.locator('#f-network-back').click()
   p.locator('#f-netgroups').click()
  assert studied==25;print('25 réseaux, révision contrôlée',flush=True)
  p.locator('[data-ngroup="5"]').click();p.locator('[data-network="food"]').click();p.locator('#f-reuse').click();p.locator('#f-reuse-text').fill('Je mange un fruit au goûter.');p.locator('#f-reuse-check').check();p.locator('#f-reuse-save').click();p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRVOC055F');p.evaluate('GO.v()');assert p.evaluate('save.mr055f_v1.reuses.food.adult');assert p.evaluate('save.mr055f_v1.reuses.food.text')=='Je mange un fruit au goûter.';assert p.evaluate('JSON.parse(localStorage.getItem("mr-voc-done")).conS')==1
  # Reset only the new module. The other CE1 results and historical vocabulary are retained.
  p.locator('[data-mr-reset]').click();p.locator('input[value="vocabulary"]').check();p.once('dialog',lambda d:d.accept());p.locator('#mr-reset-confirm').click();p.locator('text=Parcours réinitialisé. Tu peux recommencer.').wait_for();saved=p.evaluate('JSON.parse(localStorage.getItem("mgram"))');assert 'mr055f_v1' not in saved and saved['mrfr_val_s_0']==1 and saved['mathScore']==42;assert not errors,errors;p.close()
  for w in [320,375,390,428,768,1024]:
   p,err=open_page(br,w);assert p.locator('#mr055f').is_visible();p.locator('#f-skills').click();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.locator('[data-skill="01"]').click();p.locator('#f-start').click();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not err,err
   if w==390:p.screenshot(path='/tmp/mr-frf-mobile.png')
   p.close();print(f'{w}px : navigation et affichage',flush=True)
  p,err=open_page(br,390,'CP');assert not p.locator('#mr055f').count();assert p.locator('[data-v]').count()>0;assert not err,err;p.close();print('CP : ancien vocabulaire accessible',flush=True)
  br.close()
finally:server.shutdown()
