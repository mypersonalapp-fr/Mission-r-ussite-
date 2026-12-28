import pathlib,threading,functools,re,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  def instrument(route):
   source=(root/'mr-niveaux.js').read_text(); marker='MRNIV.cpHome=function(kind)';assert marker in source
   hook="""window.__qa={lesson:(m,k)=>{mode=m;current=k;frSection=0;frCourse=Math.floor(k/5);delete save[vk(k,m)];delete save['mrfr_phrase_attempt_'+m+'_'+k];if(k>0)save[vk(k-1,m)]=1;lesson()},q:()=>evalQuestion(),st:()=>({phase,pos,len:evalOrder.length,valid:acquired(current),current,mode}),bilan:()=>{frSection=0;for(let i=0;i<35;i++)save[vk(i,'s')]=1;bilanStart('s')},raw:i=>mrPhraseQuestion(i)};"""
   route.fulfill(status=200,content_type='application/javascript',body=source.replace(marker,hook+marker,1))
  page.route(re.compile(r'/mr-niveaux\.js(?:\?.*)?$'),instrument)
  page.add_init_script("sessionStorage.setItem('mr-skip','app')")
  page.goto(url,wait_until='domcontentloaded',timeout=60000);page.wait_for_function('!!window.__qa');page.locator('#app').wait_for(state='visible');page.wait_for_timeout(500)
  print('Chargement OK',errors,flush=True)
  total=0
  for m in ['s','a']:
   for k in range(35):
    n=page.evaluate('''([m,k])=>{__qa.lesson(m,k);if(!document.querySelector('#mrfr-lesson'))throw Error('leçon absente');document.querySelector('#mrfr-start').click();document.querySelector('#mrfr-start').click();let seen=new Set(),n=0;function answer(bad){let x=__qa.q(),key=JSON.stringify([x.prompt,x.opts?[...x.opts].sort():x.target]);if(seen.has(key))throw Error('Doublon '+m+'/'+k+' '+key);seen.add(key);if(!document.body.innerText.replace(/\s+/g,' ').includes(x.prompt.replace(/\s+/g,' ')))throw Error('consigne absente '+m+' '+k+' '+JSON.stringify(x)+' '+document.body.innerText.slice(0,400));if(x.opts){const i=bad?(x.answer+1)%x.opts.length:x.answer;document.querySelector('[data-franswer="'+i+'"]').click()}else if(x.written){let el=document.querySelector('#mrfr-write');el.value=bad?'Réponse erronée.':x.target;el.dispatchEvent(new Event('input',{bubbles:true}))}else{let tokens=x.tokens.slice(),order=[],remaining=x.target;while(remaining){let ix=tokens.findIndex((t,j)=>!order.includes(j)&&(remaining===t||remaining.startsWith(t+' ')));if(ix<0)throw Error('tokens '+JSON.stringify(x));order.push(ix);remaining=remaining.slice(tokens[ix].length).trimStart()}if(bad)order.reverse();for(let j of order)document.querySelector('[data-token="'+j+'"]').click()}document.querySelector('#mrfr-next').click();if(!document.querySelector('#mrfr-feedback').textContent.trim())throw Error('feedback '+m+'/'+k);document.querySelector('#mrfr-next').click();n++}for(let j=0;j<10;j++)answer(false);if(__qa.st().phase!=='test')throw Error('évaluation absente');for(let j=0;j<10;j++)answer(j<2);if(!document.querySelector('#mrfr-retry'))throw Error('échec non détecté');document.querySelector('#mrfr-retry').click();if(__qa.st().phase!=='review'||__qa.st().len!==2)throw Error('remédiation');for(let j=0;j<2;j++)answer(false);if(__qa.st().phase!=='test')throw Error('nouvelle évaluation absente');for(let j=0;j<10;j++)answer(false);if(!__qa.st().valid)throw Error('validation absente');return n}''',[m,k]);total+=n
    if k%5==4: print(m,k,total,flush=True)
  for w in [320,375,390,428,768,1024]:
   page.set_viewport_size({'width':w,'height':844});page.evaluate("__qa.lesson('s',1);document.querySelector('#mrfr-start').click();document.querySelector('#mrfr-start').click()")
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),w
  page.set_viewport_size({'width':390,'height':844});assert not errors,errors
  print('PASS',total,'réponses via DOM, 70 niveaux, 6 largeurs, aucune erreur JS',flush=True)
  browser.close()
finally:server.shutdown()
