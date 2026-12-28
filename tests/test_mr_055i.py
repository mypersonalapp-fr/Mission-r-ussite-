import pathlib,threading,functools,re,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  def instrument(route):
   source=(root/'mr-niveaux.js').read_text();marker='MRNIV.cpHome=function(kind)'
   hook="""window.__qaI={lesson:(m,k)=>{mode=m;current=k;frSection=k<35?0:k<75?1:k<125?2:k<155?3:k<190?4:5;frCourse=Math.floor(k/5);delete save[vk(k,m)];delete save['mrfr_i_attempt_'+m+'_'+k];lesson()},q:()=>evalQuestion(),st:()=>({phase,pos,len:evalOrder.length,valid:acquired(current),current,mode,round:mrIRound}),gate:(m,k)=>{let old=mode;mode=m;let v=unlocked(k);mode=old;return v},seed:(m,k)=>{save[vk(k,m)]=1;persist()},clear:(m,k)=>{delete save[vk(k,m)];persist()},answer:(v,x)=>writtenAccept(v,x)};"""
   route.fulfill(status=200,content_type='application/javascript',body=source.replace(marker,hook+marker,1))
  p.route(re.compile(r'/mr-niveaux\.js(?:\?.*)?$'),instrument)
  p.add_init_script("""sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed-i')){sessionStorage.setItem('seed-i','1');localStorage.setItem('mr-prof',JSON.stringify({cur:'p1',list:[{id:'p1',name:'Test',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));localStorage.setItem('mgram',JSON.stringify({mathScore:42,mrfr_val_s_0:1,mr055g_v1:{courses:{'s-01':{mastered:true}}}}))}""")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.__qaI');p.locator('#app').wait_for()
  # Verify lock branches without dependence on advanced; correct historical mapping for futur/imparfait.
  assert p.evaluate("""()=>{__qaI.clear('s',35);__qaI.clear('s',36);__qaI.clear('a',35);if(!__qaI.gate('s',35)||__qaI.gate('s',36)||__qaI.gate('a',35))return false;__qaI.seed('s',35);if(!__qaI.gate('s',36)||!__qaI.gate('a',35)||__qaI.gate('a',36))return false;__qaI.clear('s',110);__qaI.clear('s',115);__qaI.seed('s',110);return __qaI.gate('a',115)&&!__qaI.gate('a',110)}""")
  total=0
  for m in ['s','a']:
   for k in range(35,190):
    n=p.evaluate("""([m,k])=>{__qaI.lesson(m,k);const click=s=>{const b=document.querySelector(s);if(!b||b.disabled)throw Error('button '+s);b.click()},seen=new Set();let n=0;click('#mrfr-start');click('#mrfr-start');function answer(bad,unique){let x=__qaI.q(),sig=JSON.stringify([x.prompt,x.opts?[...x.opts].sort():x.target]);if(unique&&seen.has(sig))throw Error('duplicate '+k+' '+m+' '+sig);if(unique)seen.add(sig);if(x.opts){click('[data-franswer="'+(bad?(x.answer+1)%x.opts.length:x.answer)+'"]')}else if(x.written){let e=document.querySelector('#mrfr-write');e.value=bad?'Réponse erronée.':x.target;e.dispatchEvent(new Event('input',{bubbles:true}))}else{let remaining=x.target,used=[];while(remaining){let ix=x.tokens.findIndex((t,j)=>!used.includes(j)&&(remaining===t||remaining.startsWith(t+' ')));if(ix<0)throw Error('tokens');used.push(ix);remaining=remaining.slice(x.tokens[ix].length).trimStart()}if(bad)used.reverse();for(let j of used)click('[data-token="'+j+'"]')}click('#mrfr-next');if(!document.querySelector('#mrfr-feedback').textContent.trim())throw Error('no feedback');click('#mrfr-next');n++}
    for(let j=0;j<10;j++)answer(false,k<155);if(__qaI.st().phase!=='test')throw Error('no test '+k);for(let j=0;j<10;j++)answer(j<2,true);if(!document.querySelector('#mrfr-retry'))throw Error('failure not detected');click('#mrfr-retry');if(__qaI.st().phase!=='review'||__qaI.st().len!==2)throw Error('review');for(let j=0;j<2;j++)answer(false,false);if(__qaI.st().phase!=='test'||__qaI.st().round!==1)throw Error('renewal');for(let j=0;j<10;j++)answer(false,true);if(!__qaI.st().valid)throw Error('not validated '+k);if(m==='s'&&!document.querySelector('#mrfr-nextpaths'))throw Error('branch choices missing');if(m==='s'&&k===35){click('#mrfr-next-school');if(__qaI.st().current!==36||__qaI.st().mode!=='s')throw Error('school branch')}if(m==='s'&&k===36){click('#mrfr-next-advanced');if(__qaI.st().current!==36||__qaI.st().mode!=='a')throw Error('advanced branch')}return n}""",[m,k]);total+=n
    if k%10==4: print(m,k,total,flush=True)
  assert total==9920,total
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844});p.evaluate("__qaI.lesson('s',110)");assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.locator('#mrfr-start').click();p.locator('#mrfr-start').click();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  # Fictitious existing progress remained intact and survived reload.
  saved=p.evaluate("JSON.parse(localStorage.getItem('mgram'))");assert saved['mathScore']==42 and saved['mrfr_val_s_0']==1 and saved['mr055g_v1']['courses']['s-01']['mastered'];p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.__qaI');assert p.evaluate("JSON.parse(localStorage.getItem('mgram')).mrfr_val_s_154===1");assert not errors,errors
  print('PASS',total,'réponses via DOM ; 310 niveaux ; six largeurs ; deux branches indépendantes ; restauration des acquis.',flush=True);br.close()
finally:server.shutdown()
