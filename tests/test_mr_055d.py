"""Recette indépendante sans crochet de production : navigation et boutons réels."""
import pathlib, threading, functools, os, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
OLD={"seen":[7],"mrfr_val_s_155":1,"fl_1":{"c":12,"e":1,"x":2,"d":1}}
profile={"cur":"p1","list":[{"id":"p1","name":"Recette CE1","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE") or None,channel="chrome" if os.environ.get("CI") else None,args=["--no-sandbox","--disable-dev-shm-usage"])
  page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  page.on("response",lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 and r.url.startswith(url) and r.request.resource_type in ("script","document","stylesheet") else None)
  page.add_init_script(f"""if(!localStorage.getItem('mr-prof')) localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(OLD))});sessionStorage.setItem('mr-skip','app');""")
  def enter_reading():
   page.locator('#app [data-sub="g"]').click()
   page.locator('#mrch [data-go="r"]').click()
   page.locator('#mr055d').wait_for()
   assert page.locator('#mr055d h1').inner_text()=="📖 Lecture et compréhension"
  page.goto(url,wait_until="load")
  enter_reading()
  assert page.locator('#mr055d [data-course]').count()==14
  page.locator('[data-mode="a"]').click()
  assert page.locator('#mr055d [data-course]:disabled').count()==14
  page.locator('[data-mode="s"]').click()
  assert page.locator('#mr055d [data-course]:disabled').count()==0
  # check actual taps, leave a partially completed attempt, reload, resume.
  page.locator('[data-course="01"]').click()
  page.locator('#mr55-start').click()
  first=page.locator('#mr55-text').inner_text()
  key=page.evaluate("""text=>MR055D_DATA.find(c=>c.id==='01').s.find(q=>q.text===text).answer""",first)
  page.locator(f'[data-opt="{key}"]').click()
  assert page.locator('#mr55-feedback').is_visible()
  page.locator('#mr55-next').click()
  second=page.locator('#mr55-text').inner_text()
  page.locator('[data-home]').click()
  page.reload(wait_until="load")
  enter_reading()
  page.locator('#mr55-resume').click()
  assert page.locator('#mr55-text').inner_text()==second
  # Keep the first evidence while clearing only the synthetic test session to execute every question from the beginning.
  page.evaluate("""()=>{const v=JSON.parse(localStorage.getItem('mgram'));delete v.mr055d_v1;localStorage.setItem('mgram',JSON.stringify(v))}""")
  page.reload(wait_until="load");enter_reading()
  counts={"train":0,"test":0,"review":0,"retry":0}
  for mode in ("s","a"):
   page.locator(f"[data-mode='{mode}']").click()
   for i in range(1,15):
    ident=f"{i:02}"
    page.locator(f'[data-course="{ident}"]').click()
    assert page.locator('#mr55-start').is_visible()
    page.locator('#mr55-start').click()
    result=page.evaluate("""([m,id])=>{
      const course=MR055D_DATA.find(c=>c.id===id),bank=course[m].concat(course[m==='s'?'rS':'rA']);
      const counts={train:0,test:0,review:0,retry:0};
      const get=()=>JSON.parse(localStorage.getItem('mgram')).mr055d_v1.courses[m+'-'+id];
      const click=selector=>{const b=document.querySelector(selector);if(!b||b.disabled)throw Error(selector+' missing');b.click()};
      let safety=0;
      while(safety++<50){
        const e=get(),s=e.session;
        if(!s){if(!e.mastered)throw Error('not mastered');break}
        if(s.phase==='summary'){
          if(s.from==='train'&&s.correct!==8)throw Error('train score');
          if(s.from==='test'&&(s.correct!==8||e.mastered))throw Error('test fail gate');
          if(s.from==='retry'&&(s.correct!==5||!e.mastered))throw Error('retry gate');
          click('#mr55-continue');continue;
        }
        const question=bank.find(q=>q.text.trim()===document.querySelector('#mr55-text').textContent.trim());
        if(!question)throw Error('support unknown or empty');
        const phase=s.phase,wrong=(phase==='train'||phase==='test')&&s.p<2;
        if((phase==='test'||phase==='retry')&&document.querySelector('#mr55-audio'))throw Error('evaluation revealed reading audio');
        if(wrong){click('[data-opt="'+((question.answer+1)%3)+'"]');
          if(phase==='train'){if(!document.querySelector('#mr55-feedback')?.textContent.trim()||document.querySelector('#mr55-next'))throw Error('bad hint');click('[data-opt="'+question.answer+'"]')}}
        else click('[data-opt="'+question.answer+'"]');
        if(!document.querySelector('#mr55-feedback')?.textContent.trim())throw Error('feedback absent');
        click('#mr55-next');counts[phase]++;
      }
      const e=get();
      if(!e.mastered||e.best!==100||e.session||counts.train!==10||counts.test!==10||counts.review!==4||counts.retry!==5)throw Error(JSON.stringify({id,m,counts,e}));
      return counts;
    }""",[mode,ident])
    for k,v in result.items(): counts[k]+=v
   print("PASS parcours",mode,"14 compétences et reprises ciblées",flush=True)
  assert counts=={"train":280,"test":280,"review":112,"retry":140},counts
  print("PASS réponses réellement rendues :",counts,flush=True)
  # Legacy links and saved data preservation.
  page.locator('#mr55-legacy').click()
  assert page.locator('#lec-new').is_visible()
  page.locator('#lec-new').click()
  page.locator('#mr55-fluence').click()
  page.locator('#mr55-words').click()
  assert page.locator('[data-fl]').count()==20
  assert '12 entrées correctes' in page.locator('[data-fl="1"]').inner_text()
  page.locator('#fl-return-reading').click()
  page.locator('#mr55-fluence').click()
  assert page.locator('[data-passage]').count()==6
  # Explicitly simulate 60 s with Playwright's browser clock (not by inventing reading performance).
  page.clock.install()
  # Existing word lists: real timer controls, early stop, score bound, history.
  page.locator('#mr55-words').click()
  page.locator('[data-fl="20"]').click()
  for duration in (15,60):
   page.locator('#fl-go').click()
   page.locator('#fl-start').click()
   page.clock.fast_forward(15000 if duration==15 else 61000)
   if duration==15: page.locator('#fl-stop').click()
   page.locator('[data-d="c+"]').wait_for()
   page.evaluate("""()=>{for(let i=0;i<80;i++)document.querySelector('[data-d="c+"]').click();for(let i=0;i<3;i++)document.querySelector('[data-d="c-"]').click();for(let i=0;i<8;i++)document.querySelector('[data-d="e+"]').click()}""")
   assert page.locator('#v-c').inner_text()=='67'
   assert page.locator('#v-e').inner_text()=='3'
   page.locator('#fl-go').click()
   for _ in range(3):page.locator('[data-see]').first.click()
   for i in range(3):page.locator('[data-ok$="|1"]').nth(i).click()
   page.locator('#fl-go').click();page.locator('[data-use]').first.click();page.locator('#fl-go').click()
   record=page.evaluate("JSON.parse(localStorage.getItem('mgram')).fl_20")
   assert record['c']==67 and record['e']==3
   assert abs(record['seconds']-duration)<1,(record,duration)
   assert record['completedMinute']==(duration==60)
   if duration==15:page.locator('#fl-again').click()
  assert len(record['attempts'])==2
  page.locator('#fl-list').click();page.locator('#fl-return-reading').click();page.locator('#mr55-fluence').click()
  for i in range(1,7):
   page.locator(f'[data-passage="p{i}"]').click()
   page.locator('#mr55-fl-start').click()
   page.clock.fast_forward(61000)
   page.locator('#mr55-last').wait_for()
   page.locator('#mr55-last').select_option('40')
   page.locator('#mr55-errors').fill('41')
   page.locator('#mr55-fl-save').click()
   assert 'ne peuvent pas dépasser' in page.locator('#mr55-fl-error').inner_text()
   page.locator('#mr55-errors').fill('3')
   page.locator('#mr55-fl-save').click()
   page.locator('[data-fl-option="0"]').click()
   assert '37 MCLM' in page.locator('#mr055d .mr55-score').inner_text()
   page.locator('#mr55-fl-menu').click()
  data=page.evaluate("JSON.parse(localStorage.getItem('mgram'))")
  assert all(data[k]==v for k,v in OLD.items())
  assert len(data['mr055d_v1']['fluence'])==6
  assert all(r[-1]['correct']==37 and r[-1]['seconds']==60 and r[-1]['understood'] for r in data['mr055d_v1']['fluence'].values())
  page.locator('[data-home]').click()
  page.locator('#mr55-follow').click()
  assert page.locator('#mr055d [data-course]').count()==14
  # Responsive: render course list and reading card at listed mobile/tablet sizes.
  page.locator('[data-home]').click()
  for width in [320,375,390,428,768,1024]:
   page.set_viewport_size({"width":width,"height":844})
   assert page.locator('#mr055d').evaluate("(x)=>x.scrollWidth<=x.clientWidth+1"),width
   page.locator('[data-course="14"]').click()
   page.locator('#mr55-start').click()
   assert page.locator('#mr055d').evaluate("(x)=>x.scrollWidth<=x.clientWidth+1"),width
   page.locator('[data-home]').click()
   # resume same synthetic session next time, don't make a new one
   if width!=1024:
    page.evaluate("""()=>{const v=JSON.parse(localStorage.getItem('mgram'));v.mr055d_v1.courses['a-14'].session=null;localStorage.setItem('mgram',JSON.stringify(v));}""")
    page.reload(wait_until="load");enter_reading()
  assert not errors,errors
  print("PASS 6 lectures chronométrées, 2 séances de liste contrôlées, données préservées, 6 largeurs, aucune erreur script/réseau",flush=True)
  browser.close()
finally:
 server.shutdown()
