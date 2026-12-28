import pathlib,threading,functools,os,json,re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(os.environ.get('MR_AUDIT_ROOT', '.')).resolve()
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.add_init_script("""sessionStorage.setItem('mr-skip','app');localStorage.setItem('mgram',JSON.stringify({}));localStorage.setItem('mr-prof',JSON.stringify({cur:'p1',list:[{id:'p1',name:'Audit maths',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));""")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRNIV');p.wait_for_timeout(300)
 print('grade',p.evaluate('MRNIV.lv()'))
 # Find actual accessible menus and visible module IDs, by clicking rendered controls.
 out=p.evaluate("""()=>{GO.h();let tile=document.querySelector('[data-sub="m"]');tile.click();let c=document.querySelector('#mrch [data-go="m"]');if(c)c.click();let tabs=[...document.querySelectorAll('[data-mt]')].map(x=>[x.dataset.mt,x.textContent]), groups={};for(let [k,t] of tabs){document.querySelector('[data-mt="'+k+'"]').click();groups[k]={title:t,ids:MRORD.map(i=>M[i].id),text:document.querySelector('#app').innerText}}GO.f();for(let b of [...document.querySelectorAll('[data-mt]')].map(x=>x.dataset.mt)){document.querySelector('[data-mt="'+b+'"]').click();groups['f-'+b]={title:b,ids:b==='ent'?[]:MRORD.map(i=>M[i].id),text:document.querySelector('#app').innerText}}mrFlagM();return {groups,modules:M.filter(x=>x.mth&&!x.cp&&!x.ce2),rem:window.MRREM?{mods:MRREM.mods,comps:MRREM.comps}:null}}""")
 pathlib.Path('/tmp/math-inventory.json').write_text(json.dumps(out,ensure_ascii=False))
 print('GROUPS',[(k,len(v['ids'])) for k,v in out['groups'].items()]);print('errors',errs,flush=True)
 # public menu navigation + sample first lesson each group, and check mobile overflow.
 results=[]
 for k,v in out['groups'].items():
  if not v['ids']:continue
  p.evaluate("([k,id])=>{k.startsWith('f-')?GO.f():GO.m();const t=k.startsWith('f-')?k.slice(2):k;document.querySelector('[data-mt=\"'+t+'\"]').click();document.querySelector('[data-cg]').click();const b=[...document.querySelectorAll('[data-m]')].find(x=>M[+x.dataset.m]?.id===id);if(!b)throw Error(id);b.click()}",[k,v['ids'][0]])
  results.append({'group':k,'module':v['ids'][0],'text':p.locator('#app').inner_text()[:260],'overflow':p.evaluate('document.documentElement.scrollWidth>innerWidth+1')})
 print('UI',json.dumps(results,ensure_ascii=False), 'errors',errs)
 proof=p.evaluate("""()=>{GO.m();document.querySelector('[data-mt=ast]').click();if(document.querySelector('[data-cg]'))document.querySelector('[data-cg]').click();[...document.querySelectorAll('[data-m]')].find(x=>M[+x.dataset.m].id==='as-m5').click();let n=0;while(cur&&cur.i<M[cur.m].steps.length&&n<15){let q=M[cur.m].steps[cur.i];if(q.t==='teach'){document.querySelector('#next').click();continue}if(q.t!=='num')throw Error(q.t);for(let j=0;j<2;j++){document.querySelector('[data-nk="0"]').click();document.querySelector('[data-nk="✓"]').click()}if(!document.querySelector('#next'))throw Error('missing next after two errors');document.querySelector('#next').click();n++}return {n,save:save['as-m5'],text:document.querySelector('#app').innerText,rem:window.mrRemCount('math')}}""")
 print("WRONG ALL",json.dumps(proof,ensure_ascii=False),"errors",errs)
 p.close();b.close()
server.shutdown()
