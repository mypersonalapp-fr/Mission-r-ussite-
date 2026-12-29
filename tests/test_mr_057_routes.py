import pathlib,threading,functools,os,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE=pathlib.Path(os.environ.get('MR057_REFERENCE','/tmp/mr057-reference/Mission-Reussite-9e08120'))
def serve(root):
 s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
 threading.Thread(target=s.serve_forever,daemon=True).start();return s
MAIN=pathlib.Path(os.environ.get('MR056_MAIN_REFERENCE','/tmp/mr056-main-reference'))
s1=serve(ROOT);s0=serve(BASE);s2=serve(MAIN)
seed={'mrfr_val_s_0':1,'mrfr_val_a_0':1,'mr055d_v1':{'courses':{'s-01':{'mastered':True,'best':100}}},'mr055e_v1':{'courses':{}},'mr055f_v1':{'courses':{}},'mr055g_v1':{'courses':{}},'mathScore':42,'verbe':1,'l-lire':1,'cj-1':1,'last':'cj-1','fl_1':{'score':12},'p1_saved_custom':17}
def open_page(br,server,grade='CE1'):
 p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 prof={'cur':'p1','list':[{'id':'p1','name':'Profil fictif','av':'rico','lvl':grade,'early':False,'pres':'m','tests':{},'rat':[]},{'id':'p2','name':'Profil témoin','av':'rico','lvl':'CP','early':False,'pres':'m','tests':{},'rat':[]}],'data':{'p2':{'g':'{"cp-assemble":1,"mathScore":7}','r':'{}'}}}
 p.add_init_script('Math.random=()=>0.31415926;sessionStorage.setItem("mr-skip","app");if(!sessionStorage.getItem("seeded")){sessionStorage.setItem("seeded","1");localStorage.setItem("mgram",'+json.dumps(json.dumps(seed))+');localStorage.setItem("mr-prof",'+json.dumps(json.dumps(prof))+');localStorage.setItem("mr-rem",JSON.stringify({"Sujet":{"s":"ok"}}));}')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded');p.wait_for_function('!!window.MRNIV&&!!window.MRANNUAL055H');return p,errors
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
  a,ea=open_page(br,s0);b,eb=open_page(br,s1);c,ec=open_page(br,s2)
  dump="""()=>{mrFlagM();GO.p();return {modules:M.map(m=>({id:m.id,flags:['cp','ce2','pass','mth','voc','cj','lec','met','remp','log','qt','hist','train','ev','ori','tbl','lgu','phe','sy','ech'].filter(k=>!!m[k]),steps:m.steps?.length})),inventory:MRANNUAL055H.inventory(),wordSessions:FLD.length,networks:MRVOC055F.networks().map(n=>n.id),chrono:Object.fromEntries(Object.entries(BANK).map(([k,v])=>[k,v.length]))}}"""
  base=a.evaluate(dump);new=b.evaluate(dump);assert len(base['inventory'])==len(new['inventory'])==276;assert base['inventory']==new['inventory'];assert base['wordSessions']==new['wordSessions']==20;assert base['networks']==new['networks'];assert base['chrono']==new['chrono'],(base['chrono'],new['chrono'])
  removed={m['id'] for m in base['modules']} - {m['id'] for m in new['modules']};added={m['id'] for m in new['modules']} - {m['id'] for m in base['modules']}
  protected=['cp','ce2','pass','mth','voc','met','log','qt','hist','train','ev','ori','tbl','lgu','phe','sy','ech']
  oldP={m['id']:m for m in base['modules'] if any(f in m['flags'] for f in protected)};newP={m['id']:m for m in new['modules'] if any(f in m['flags'] for f in protected)}
  assert oldP=={k:v for k,v in newP.items() if k not in added},({k:v for k,v in oldP.items() if newP.get(k)!=v},{k:v for k,v in newP.items() if oldP.get(k)!=v})
  print('Inventaire:',len(base['modules']),'->',len(new['modules']),'retirés',len(removed),'ajoutés',len(added),'protégés',len(oldP),'niveaux',len(new['inventory'])*2,flush=True)
  expected=set(b.evaluate("()=>[...MRMATH056D.ids,...MRMATH056E_COURSES.courses.map(x=>x.id),...MRMATHNUM056B_DATA.levels.map(x=>x.id),...MRMATHADD056C_DATA.levels.map(x=>x.id),...MRMATHMUL056D_DATA.levels.map(x=>x.id),...MRMATHDIV056E_DATA.levels.map(x=>x.id),...MRMATHMENTAL056F_DATA.levels.map(x=>x.id),...MRMATHPROBLEMS056G_DATA.levels.map(x=>x.id),...MRMATHFRACTIONS056H_DATA.levels.map(x=>x.id),...MRMATHGEOMETRY056J_DATA.levels.map(x=>x.id),...MRMATHDATA056K_DATA.levels.map(x=>x.id),...MRMATHMEASURES056I_DATA.levels.map(x=>x.id),...MRMATHLM_DATA.levels.map(x=>x.id),...MRMATHLM_DATA.checks.map(x=>x.id)]"))
  assert added==expected,(added-expected,expected-added)
  assert len(base['modules'])==756 and len(new['modules'])==499+len(expected) and len(removed)==257 and 'det-cah' in removed;assert not (ROOT/'mr-imp.js').exists()
  # Exact content (including question banks, not only count) vs published post-cleanup main.
  canonical="""()=>{mrFlagM();GO.p();return {missions:M.map(m=>({id:m.id,object:JSON.stringify(m)})),annual:MRANNUAL055H.inventory(),retired:Object.keys(MRFR057_RETIRED).sort()}}"""
  reference=c.evaluate(canonical);candidate=b.evaluate(canonical)
  old={x['id']:x['object'] for x in reference['missions']};newM={x['id']:x['object'] for x in candidate['missions']}
  math=set(b.evaluate("MRMATH056E_PLAN.courses.map(x=>x.id)"))|expected
  assert set(old)==set(newM)-expected,(set(old)-(set(newM)-expected),(set(newM)-expected)-set(old))
  assert reference['annual']==candidate['annual']
  assert reference['retired']==candidate['retired'],(set(reference['retired'])-set(candidate['retired']),set(candidate['retired'])-set(reference['retired']))
  assert removed<=set(candidate['retired']),(removed-set(candidate['retired']))
  assert all(newM[k]==v for k,v in old.items() if k not in math),[k for k,v in old.items() if k not in math and newM[k]!=v]
  assert not ec,ec
  print('PASS 257 retraits exacts, 552 niveaux français inchangés, signatures des missions hors maths identiques au main publié; nouveaux IDs maths exactement contrôlés',len(expected),flush=True)
  for route,selector in [('g','#mrfr-annual'),('c','[data-frcourse]'),('r','#mr055d'),('v','#mr055f'),('o','#mr055g'),('e','#mr055e'),('p','#mr055h')]:
   b.evaluate(f'GO.{route}()');assert b.locator(selector).count(),(route,b.locator('#app').inner_text()[:100])
   assert b.locator('#mrfr-old,#mr55-legacy,#f-legacy,#o-legacy,#lec-new,#e-legacy').count()==0
  b.evaluate("mrFr057Redirect('cj-1')");assert 'Le verbe et la conjugaison' in b.locator('#app h1').inner_text()
  b.evaluate("mrRemGo(null,'lec')");assert b.locator('#mr055d').count()
  b.evaluate("mrRemGo(null,'ort')");assert 'L’orthographe' in b.locator('#app h1').inner_text()
  b.evaluate("mrFr057Redirect('dic-rev')");assert 'Les dictées' in b.locator('#app h1').inner_text()
  assert b.evaluate("mrFr057HistoricalGroup('vb-1')==='g' && mrFr057HistoricalGroup('cj-1')==='c' && mrFr057HistoricalGroup('l-lire')==='r'")
  b.evaluate("GO.p()");assert b.locator('#mr055h').count()
  data=b.evaluate("JSON.parse(localStorage.getItem('mgram'))")
  for k,v in seed.items():assert data[k]==v,(k,data.get(k),v)
  assert b.evaluate("JSON.parse(localStorage.getItem('mr-prof')).data.p2.g")== '{"cp-assemble":1,"mathScore":7}'
  assert b.evaluate("JSON.parse(localStorage.getItem('mr-rem')).Sujet.s")=='ok'
  b.reload(wait_until='domcontentloaded');b.wait_for_function('!!window.MRANNUAL055H');b.evaluate('GO.p()');assert b.evaluate("JSON.parse(localStorage.getItem('mgram')).mrfr_val_s_0===1")
  for grade in ['CP','CE2']:
   q,e=open_page(br,s1,grade);q.evaluate("GO.g()");assert q.locator('#app').inner_text().strip();assert q.locator('#mrfr-annual').count()==0;assert not e,e;q.close()
  for k in ['m','s','k','j','l','f']:
   b.evaluate(f'GO.{k}()');assert b.locator('#app').inner_text().strip(),k
  assert not ea,ea;assert not eb,eb
  if not added:(ROOT/'docs'/'recette'/'mr-fr-057-inventory.json').write_text(json.dumps({'baseline':len(base['modules']),'after':len(new['modules']),'retired':sorted(removed),'preserved':sorted(oldP),'annualUnits':new['inventory'],'wordSessions':new['wordSessions'],'networkIds':new['networks'],'chrono':new['chrono']},ensure_ascii=False,indent=2))
  print('PASS : inventaires identiques 552, données historiques/second profil/remédiations conservés, redirections, CP/CE2, autres matières.',flush=True)
  br.close()
finally:s1.shutdown();s0.shutdown();s2.shutdown()
