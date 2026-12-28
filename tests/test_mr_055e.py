"""Recette Playwright de l'écriture : saisies fictives et décisions adultes simulées.
La simulation ne constitue pas un jugement pédagogique sur les productions."""
import pathlib, threading, functools, os, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
OLD={"seen":[7],"mrfr_val_s_155":1,"mr055d_v1":{"mode":"s","courses":{"s-01":{"mastered":True,"best":100,"history":[],"session":None}},"fluence":{}}}
profile={"cur":"p1","list":[{"id":"p1","name":"Recette CE1","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE") or None,channel="chrome" if os.environ.get("CI") else None,args=["--no-sandbox","--disable-dev-shm-usage"])
  page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  page.on("response",lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 and r.url.startswith(url) and r.request.resource_type in ("script","document","stylesheet","image") else None)
  page.add_init_script(f"""if(!localStorage.getItem('mr-prof')) localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(OLD))});sessionStorage.setItem('mr-skip','app');""")
  def enter():
   page.locator('#app [data-sub="g"]').click()
   assert set(page.locator('#mrch [data-go]').evaluate_all('(xs)=>xs.map(x=>x.dataset.go)'))=={'g','c','r','e','o','p','v'}
   page.locator('#mrch [data-go="e"]').click()
   page.locator('#mr055e').wait_for()
   assert page.locator('#mr055e h1').inner_text()=="✍️ Production écrite"
  page.goto(url,wait_until="load")
  enter()
  assert page.locator('#mr055e [data-course]').count()==16
  page.locator('[data-mode="a"]').click();assert page.locator('#mr055e [data-course]:disabled').count()==16
  page.locator('[data-mode="s"]').click()
  page.locator('[data-course="04"]').click();page.locator('#e-start').click()
  assert page.locator('.e-picture').count()==1
  assert page.locator('#e-submit').is_disabled()
  page.locator('#e-write').fill("Une fille arrose des fleurs.")
  page.locator('[data-home]').click();page.reload(wait_until='load');enter()
  page.locator('#e-resume').click()
  assert page.locator('#e-write').input_value()=="Une fille arrose des fleurs."
  page.locator('[data-home]').click()
  # reset only fictional progress of this module
  page.evaluate("""()=>{let v=JSON.parse(localStorage.getItem('mgram'));delete v.mr055e_v1;localStorage.setItem('mgram',JSON.stringify(v))}""")
  page.reload(wait_until='load');enter()
  total={"train":0,"test":0,"retry":0,"revisions":0,"adult":0}
  for mode in ('s','a'):
   page.locator(f'[data-mode="{mode}"]').click()
   for i in range(1,17):
    ident=f"{i:02}"
    page.locator(f'[data-course="{ident}"]').click()
    page.locator('#e-start').click()
    stats=page.evaluate("""([mode,id])=>{
      const c=MR055E_DATA.find(c=>c.id===id),get=()=>JSON.parse(localStorage.getItem('mgram')).mr055e_v1.courses[mode+'-'+id];
      const click=sel=>{let b=document.querySelector(sel);if(!b||b.disabled)throw Error('Missing '+sel+' '+id);b.click()};
      const type=(el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))};
      const count={train:0,test:0,retry:0,revisions:0,adult:0};
      let steps=0;
      while(steps++<45){
       const e=get(),s=e.session;if(!s){if(!e.mastered)throw Error('Not mastered');break}
       if(s.screen==='question'){
        const q=c[mode][s.refs[s.pos]],bad=s.phase==='test'&&s.pos===0;
        if(!document.querySelector('#e-write'))throw Error('No writing field');
        if(document.querySelector('[data-opt]'))throw Error('QCM');
        if(document.querySelector('.e-rubric')||document.querySelector('.e-written'))throw Error('Premature review');
        if(q.images&&document.querySelectorAll('.e-picture').length!==q.images.length)throw Error('Image support missing');
        // Real UI typing, synthetic content if no closed model. Adult checks are simulated.
        const ans=bad?'mot':q.answers?(q.kind==='flex'?q.answers.at(-1):q.answers[0]):q.model||'Je commence une histoire. Puis je continue mon récit. Enfin, je vérifie mon texte. Je relis les phrases. Je termine mon travail.';
        type(document.querySelector('#e-write'),ans);click('#e-submit');count[s.phase]++;continue;
       }
       if(s.screen==='summary'){
        if(s.answers.some(a=>a.status==='review')&&!document.querySelector('#e-finish').disabled)throw Error('Open answer bypass');
        for(let j=0;j<s.answers.length;j++){
         const a=get().session.answers[j];if(a.status!=='review')continue;
         const bad=s.phase==='test'&&j===0;
         for(let k=0;k<3;k++)document.querySelector('[data-mark="'+j+'-'+k+'"]').checked=!(bad&&k===1);
         click('[data-grade="'+j+'"]');count.adult++;
        }
        click('#e-finish');continue;
       }
       if(s.screen==='remediation'){
        if(e.mastered)throw Error('Failed exam validated');
        if(!document.querySelector('#e-retry').disabled)throw Error('Revision bypass');
        for(const field of document.querySelectorAll('[data-revise]')){const ref=+field.dataset.revise,q=c[mode][ref],ans=q.answers?(q.kind==='flex'?q.answers.at(-1):q.answers[0]):q.model||'Je commence une histoire. Puis je continue mon récit. Enfin, je vérifie mon texte. Je relis les phrases. Je termine mon travail.';type(field,ans);const adult=document.querySelector('[data-rev-adult="'+ref+'"]');if(adult&&!adult.closest('label').hidden)adult.click();count.revisions++}if(document.querySelector('#e-retry').disabled)throw Error('Correction valide refusée')
        click('#e-retry');continue;
       }
       throw Error('Unknown screen');
      }
      const e=get();if(!e.mastered||e.best!==100||e.session||count.train!==5||count.test!==5||count.retry!==3||count.revisions!==1)throw Error(JSON.stringify({id,mode,count,e}));
      click('#e-home');return count;
    }""",[mode,ident])
    for k,v in stats.items():total[k]+=v
   print("PASS",mode,"16 compétences, rédaction et reprise",flush=True)
  assert total["train"]==160 and total["test"]==160 and total["retry"]==96 and total["revisions"]==32,total
  print("PASS réponses et relectures :",total,flush=True)
  saved=page.evaluate("JSON.parse(localStorage.getItem('mgram'))")
  assert saved['mrfr_val_s_155']==1 and saved['mr055d_v1']['courses']['s-01']['mastered']
  page.locator('#e-parent').click()
  assert page.locator('#mr055e details').count()==48
  page.locator('[data-home]').click()
  page.locator('[data-course="11"]').click()
  page.locator('#e-start').click()
  for width in (320,375,390,428,768,1024):
   page.set_viewport_size({"width":width,"height":844})
   assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),width
   assert page.locator('#e-write').bounding_box()['width']<=width
   assert page.locator('.e-picture').count()==3
  page.set_viewport_size({"width":390,"height":844})
  page.screenshot(path='/tmp/mr055e-exercice.png',full_page=True)
  page.locator('[data-home]').click();page.screenshot(path='/tmp/mr055e-menu.png',full_page=True)
  # menu and legacy path remain usable and independent of existing content.
  page.locator('#e-foundations').click()
  assert page.locator('#mr055e').count()==0
  assert not errors,errors
  print("PASS 6 largeurs, portfolio, historique, brouillon, liens, console/réseau",flush=True)
  browser.close()
finally:server.shutdown()
