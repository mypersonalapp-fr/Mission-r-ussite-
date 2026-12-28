import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
mock="""window.__spoken=[];window.__failSpeech=false;window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return [{lang:'fr-FR'}]},speak(u){window.__spoken.push({text:u.text,lang:u.lang,rate:u.rate});if(window.__failSpeech)u.onerror?.({error:'test'});else u.onend?.()}}});"""
def open_page(br,w,grade='CE1'):
 p=br.new_page(viewport={'width':w,'height':844},is_mobile=True,has_touch=True)
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 seed={'mrfr_val_s_0':1,'mr055f_v1':{'courses':{}},'mathScore':42};profiles={'cur':'p1','list':[{'id':'p1','name':'Test oral','av':'rico','lvl':grade,'early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
 p.add_init_script(mock+'sessionStorage.setItem("mr-skip","app");if(!sessionStorage.getItem("seeded")){sessionStorage.setItem("seeded","1");localStorage.setItem("mgram",'+json.dumps(json.dumps(seed))+');localStorage.setItem("mr-prof",'+json.dumps(json.dumps(profiles))+');}')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRORAL055G&&!!window.MRNIV');p.locator('#app').wait_for();p.wait_for_timeout(300);p.evaluate("MRNIV.cpHome('fr')");return p,errors
# Recette annuelle réellement réalisée dans un profil fictif, sans injection d'acquis.
import re,time
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
  def instrument(route):
   source=(root/'mr-niveaux.js').read_text();marker='MRNIV.cpHome=function(kind)'
   # The hook only exposes the currently rendered question's reference answer; no write to progress.
   hook="""window.__qaJ={q:()=>evalQuestion(),status:()=>({phase,pos,len:evalOrder.length,current,mode,valid:acquired(current)})};"""
   route.fulfill(status=200,content_type='application/javascript',body=source.replace(marker,hook+marker,1))
  p.route(re.compile(r'/mr-niveaux\.js(?:\?.*)?$'),instrument)
  p.add_init_script(mock+"""sessionStorage.setItem('mr-skip','app');if(!sessionStorage.getItem('seed-j')){sessionStorage.setItem('seed-j','1');localStorage.setItem('mgram',JSON.stringify({mathScore:42}));localStorage.setItem('mr-prof',JSON.stringify({cur:'p1',list:[{id:'p1',name:'Recette annuelle',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));}""")
  t0=time.perf_counter();p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.__qaJ&&!!window.MRANNUAL055H');p.evaluate("MRNIV.cpHome('fr')");p.locator('#mrfr-annual').click();p.locator('[data-period]').first.wait_for()
  print('Chargement initial et accès annuel :',round(time.perf_counter()-t0,2),'s',flush=True)
  p.evaluate("""()=>{const inv=MRANNUAL055H.inventory().map(u=>({...u})),counts={s:{c:0,r:0,e:0,v:0,o:0},a:{c:0,r:0,e:0,v:0,o:0}},validated={s:[],a:[]};let m='s';const click=s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Button unavailable: '+s+' '+document.querySelector('#app h1')?.innerText);b.click()},type=(s,v)=>{let b=document.querySelector(s);if(!b)throw Error('input '+s);b.value=v;b.dispatchEvent(new Event('input',{bubbles:true}))},period=n=>{GO.p();click('[data-period="'+n+'"]')},open=(u,n)=>{period(n);click('[data-domain="'+u.domain+'"]');click('[data-mode="'+m+'"]');click('[data-unit="'+u.id+'"]');click('#h-launch')},get=(k,id)=>save['mr055'+({r:'d',e:'e',v:'f',o:'g'}[k])+'_v1'].courses[m+'-'+id];
  function core(u){click('#mrfr-start');click('#mrfr-start');for(let j=0;j<20;j++){const x=__qaJ.q();if(x.opts)click('[data-franswer="'+x.answer+'"]');else if(x.written)type('#mrfr-write',x.target);else{let remaining=x.target,used=[];while(remaining){let ix=x.tokens.findIndex((t,k)=>!used.includes(k)&&(remaining===t||remaining.startsWith(t+' ')));if(ix<0)throw Error('bad tokens '+u.id);used.push(ix);remaining=remaining.slice(x.tokens[ix].length).trimStart()}used.forEach(ix=>click('[data-token="'+ix+'"]'))}click('#mrfr-next');click('#mrfr-next');counts[m].c++}if(!save['mrfr_val_'+m+'_'+(m==='s'?u.index:u.advancedIndex)])throw Error('core not acquired '+u.id);}
  function reading(u){const c=MR055D_DATA.find(x=>x.id===u.sourceId),bank=c[m].concat(m==='s'?c.rS:c.rA);click('#mr55-start');let max=0;while(get('r',u.sourceId).session&&max++<40){const s=get('r',u.sourceId).session;if(s.phase==='summary'){click('#mr55-continue');continue}const q=bank.find(x=>x.text.trim()===document.querySelector('#mr55-text').textContent.trim());if(!q)throw Error('reading support');click('[data-opt="'+q.answer+'"]');click('#mr55-next');counts[m].r++}if(!get('r',u.sourceId).mastered)throw Error('reading '+u.id)}
  function writing(u){const c=MR055E_DATA.find(x=>x.id===u.sourceId);click('#e-start');let max=0;while(get('e',u.sourceId).session&&max++<30){const s=get('e',u.sourceId).session;if(s.screen==='question'){const q=c[m][s.refs[s.pos]],answer=q.answers?(q.kind==='flex'?q.answers.at(-1):q.answers[0]):q.model||'Je commence une histoire. Puis je continue mon récit. Enfin, je vérifie mon texte. Je relis les phrases. Je termine mon travail.';type('#e-write',answer);click('#e-submit');counts[m].e++;continue}if(s.screen==='summary'){for(let i=0;i<s.answers.length;i++){if(get('e',u.sourceId).session.answers[i].status==='review'){for(let j=0;j<3;j++)document.querySelector('[data-mark="'+i+'-'+j+'"]').checked=true;click('[data-grade="'+i+'"]')}}click('#e-finish');continue}throw Error('writing unexpected '+s.screen)}if(!get('e',u.sourceId).mastered)throw Error('writing '+u.id)}
  function vocab(u){const c=MR055F_DATA.find(x=>x.id===u.sourceId);click('#f-start');let max=0;while(get('v',u.sourceId).session&&max++<25){const s=get('v',u.sourceId).session;if(s.phase==='summary'){click('#f-continue');continue}const r=s.refs[s.p],q=c.banks[m][r.bank][r.i];if(q.kind==='choice')click('[data-opt="'+q.options.indexOf(q.answer)+'"]');else if(q.kind==='write'){type('#f-write',q.answer);click('#f-submit')}else{q.answer.split(' · ').map(x=>q.words.indexOf(x)).forEach(i=>click('[data-word="'+i+'"]'));click('#f-submit')}click('#f-next');counts[m].v++}if(!get('v',u.sourceId).mastered)throw Error('vocab '+u.id)}
  function oral(u){const c=MR055G_DATA.find(x=>x.id===u.sourceId);click('#o-start');let max=0;while(get('o',u.sourceId).session&&max++<25){const s=get('o',u.sourceId).session;if(s.phase==='summary'){click('#o-continue');continue}const r=s.refs[s.p],q=c.banks[m][r.bank][r.i];click('#o-play');if(q.kind==='choice')click('[data-opt="'+q.options.indexOf(q.answer)+'"]');else if(q.kind==='sequence'){q.answer.map(a=>q.options.indexOf(a)).forEach(i=>click('[data-word="'+i+'"]'));click('#o-seqsubmit')}else{click('#o-spoken');if(q.turns){click('#o-play');click('#o-spoken')}q.criteria.forEach((_,k)=>click('[data-rate="'+k+'"][value="yes"]'));click('#o-adult-confirm');click('#o-grade')}click('#o-next');counts[m].o++}if(!get('o',u.sourceId).mastered)throw Error('oral '+u.id)}
  const methods={c:core,r:reading,e:writing,v:vocab,o:oral};
  window.__qa057={run:(path,id)=>{m=path;const u=inv.find(z=>z.id===id);open(u,u.period);methods[u.key](u);if(!MR055H_PLAN.done(save,u,m))throw Error('annual not updated '+u.id+' '+m);validated[m].push(u.id);return validated[m].length},units:()=>inv.map(({id,period})=>({id,period})),report:()=>{GO.p();click('#h-report');if(inv.some(x=>!MR055H_PLAN.done(save,x,'s')||!MR055H_PLAN.done(save,x,'a')))throw Error('annual totals');return {counts,validated,total:inv.length}}};}""")
  units=p.evaluate('__qa057.units()')
  for m in ['s','a']:
   for n in range(1,6):
    for u in [x for x in units if x['period']==n]:
     count=p.evaluate('([m,id])=>__qa057.run(m,id)',[m,u['id']])
     if count%25==0:print('Validés',m,count,flush=True)
    print('Période',m,n,count,flush=True)
  result=p.evaluate('__qa057.report()')
  assert result['total']==276
  assert len(set(result['validated']['s']))==len(set(result['validated']['a']))==276
  assert result['counts']['s']['c']==result['counts']['a']['c']==4400
  print(json.dumps(result,ensure_ascii=False),flush=True)
  p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRANNUAL055H');p.evaluate('GO.p()')
  assert '276 / 276' in p.locator('#mr055h').inner_text()
  assert 'Avancé : 276 / 276' in p.locator('#mr055h').inner_text()
  assert p.evaluate('save.mathScore===42');assert not errs,errs
  print('PASS MR-FR-057 : 552 niveaux validés réellement via navigateur, scolaires et avancés, acquis persistants après réouverture.',round(time.perf_counter()-t0,2),'s',flush=True)
  br.close()
finally:server.shutdown()
