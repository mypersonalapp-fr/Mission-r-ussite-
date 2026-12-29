"""Recette du parcours réel 056J, 195 cours, manipulations et tailles."""
import json,pathlib,threading,functools,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
profile={'cur':'p1','list':[{'id':'p1','name':'Recette géométrie fictive','av':'rico','lvl':'CE1','early':False,'pres':'m','tests':{},'rat':[]}],'data':{}}
seed={'g-fig':1,'mrfr_val_s_0':1,'mr_math_056b_v1':{'courses':{k:{'certified':True,'certifiedAt':123,'history':[{'status':'passed','ended':123}]} for k in ['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s']}}}
H=r'''window.QGJ={
 click:s=>{let b=document.querySelector(s);if(!b||b.disabled)throw Error('Absent '+s+' '+document.querySelector('#app').innerText.slice(0,300));if(b.click)b.click();else b.dispatchEvent(new MouseEvent('click',{bubbles:true}))},
 fill:(s,v,ev='input')=>{let b=document.querySelector(s);if(!b)throw Error('Champ absent '+s);b.value=String(v);b.dispatchEvent(new Event(ev,{bubbles:true}))},
 detail:id=>{let c=MRMATH056E.entry(id);GO.m();QGJ.click('#m6-catalog');QGJ.click('[data-m6-track='+c.track+']');QGJ.click('[data-m6-domain=geo]');QGJ.click('[data-m6-geosection="'+c.section+'"]');QGJ.click('[data-m6-course='+id+']')},
 open:id=>{QGJ.detail(id);QGJ.click('#m6-start')},
 respond:(q,wrong=false)=>{let C=QGJ.click,F=QGJ.fill;let attr=(key,val)=>'[data-gj-'+key+'="'+CSS.escape(String(val))+'"]';function point(p){C('#gj-visual '+attr('xy',p.join(',')))}function fill(bad){switch(q.kind){
 case'choice':C('button'+attr('choice',bad?q.data.options.find(x=>x!==q.expected):q.expected));break;
 case'multi':document.querySelectorAll('button[data-gj-choice][aria-pressed=true]').forEach(x=>C('button'+attr('choice',x.dataset.gjChoice)));(bad?q.expected.slice(1):q.expected).forEach(x=>C('button'+attr('choice',x)));if(!q.expected.length)C('button'+attr('choice',q.data.options[0]));break;
 case'number':F('#gj-number',bad?q.expected+1:q.expected);break;
 case'text':F('#gj-text',bad?'autre réponse':q.expected[0]);break;
 case'adult':F('#gj-text',q.expected[0]);C('#gj-check');if(bad){C('#gj-adult-no');return;}for(let i=0;i<3;i++)C(attr('rubric',i));C('#gj-adult-ok');return;
 case'grid':point(bad?[(q.expected[0]+1)%q.visual.size,q.expected[1]]:q.expected);break;
 case'route':C('#gj-clear');(bad?q.expected.slice(0,1):q.expected).forEach(d=>C(attr('dir',d)));break;
 case'destination':{C('#gj-clear');let [x,y]=q.visual.start,[a,b]=q.expected;[...Array(Math.abs(a-x)).fill(a>x?'R':'L'),...Array(Math.abs(b-y)).fill(b>y?'D':'U')].forEach(d=>C(attr('dir',d)));break;}
 case'trace':C('#gj-clear');(bad?q.expected.slice(0,2):q.expected).forEach(point);break;
 case'select':case'solidselect':C('#gj-zero');(bad?q.expected.slice(1):q.expected).forEach(i=>C('button'+attr('feature',i)));break;
 case'cubeassembly':C('#gj-clear');(bad?q.expected.slice(1):q.expected).forEach(a=>point(a.slice(0,2)));break;
 case'symmetry':case'assembly':C('#gj-clear');(bad?q.expected.slice(1):q.expected).forEach(point);break;
 case'angle':F('#gj-angle',bad?(q.expected+45)%360:q.expected,'change');if(q.skill===51)C('#gj-draw');break;
 case'compass':F('#gj-radius',bad?(q.expected%3)+1:q.expected,'change');C('#gj-draw');break;
 case'net':C('button'+attr('net',bad?3:q.expected));C('#gj-fold-net');break;
 case'tangram':C('#gj-clear');q.expected.forEach((i,j)=>{C('button'+attr('piece',i));let angle=st.geometry056j.pieceAngles[q.data.order.indexOf(i)];for(let t=0;t<(360-angle)%360/45;t++)C('#gj-turn-piece');C('button'+attr('tangram',bad?(j+1)%7:j));});break;
 default:throw Error(q.kind)} C('#gj-check');}
 if(wrong){fill(true);if(document.querySelector('#next'))throw Error('Erreur validée '+q.id);}fill(false);if(!document.querySelector('#next'))throw Error('Réponse refusée '+q.id+' '+q.skill+' '+q.kind+' '+document.querySelector('#app').innerText.slice(-600));},
 run:async(id,wrongTypes=[],opened=false)=>{if(!opened)QGJ.open(id);let count=0,guided=0,practice=0,examples=0,questions=[],m=null;for(let i=0;i<30&&!document.querySelector('#math-retry');i++){m=M[cur.m];let q=m.steps[cur.i];if(q.t==='teach'){await Promise.resolve();let v=document.querySelector('[data-geometry-v]');if(!v||!v.dataset.geometryLoaded||!v.innerHTML.trim())throw Error('Leçon non illustrée '+id);examples++;if(document.querySelector('#toq'))QGJ.click('#toq');if(document.querySelector('[data-q]')){let m=M[cur.m],s=m.steps[cur.i],mt=/^(.*) · (\d+)\/(\d+)$/.exec(s.title),qq=s.chk||MRQ[m.id]?.[mt?mt[1]:s.title];QGJ.click('[data-q="'+qq.a+'"]')}QGJ.click('#next');continue;}if(q.t!=='m056cJ')throw Error('Type '+q.t);if(q.phase==='guided')guided++;if(q.phase==='practice')practice++;let wrong=false;if(q.phase==='assessment'){questions.push(q.id);wrong=wrongTypes[count]||false;count++;}QGJ.respond(q,wrong);QGJ.click('#next')}if(!document.querySelector('#math-retry'))throw Error('Pas de résultat '+id);let rr=MRMATH056B.peek(save,id).last;return {count,guided,practice,examples,score:rr.correct,total:rr.total,status:rr.status,complete:rr.complete,version:rr.contentVersion,items:rr.items,questions}},
 show:id=>{QGJ.open(id);let m=M[cur.m],i=m.steps.findIndex(q=>q.t==='m056cJ'&&q.phase==='assessment');cur.i=i;st={};step();return m.steps[i]},
 inventory:()=>MRMATH056E.inventory().filter(x=>!x.archived)
}'''
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
  p=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('**/mr-math-lm*.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='/* isolated prior-stage regression */'));p.route('https://fonts.gstatic.com/**',lambda r:r.abort());p.set_default_timeout(120000)
  p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;if(!sessionStorage.getItem('seed056j')){sessionStorage.setItem('seed056j','1');localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");}")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHGEOMETRY056J&&!!window.MRNIV&&!!window.MRMATHFRACTIONS056H');p.evaluate(H)
  if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
  p.evaluate("QGJ.detail('m056j-001-s')");assert p.locator('#m6-start').is_enabled();p.evaluate("QGJ.detail('m056j-003-s')");assert p.locator('#m6-start').is_disabled();p.evaluate("QGJ.detail('m056j-001-a')");assert p.locator('#m6-start').is_disabled()
  inv=p.evaluate('QGJ.inventory()');assert len(inv)==850,len(inv);assert len([i for i in inv if i['id'].startswith('m056j-')])==195
  assert p.evaluate("save['g-fig']===1&&!MRMATH056B.peek(save,'m056j-019-s')")
  p.evaluate("start(M.findIndex(m=>m.id==='g-fig'))");assert p.evaluate("MRMATH056E.route().id==='m056j-019-s'&&cur===null")
  print('PASS 850 cours actifs, 195 géométrie, archives et prérequis',flush=True)
  r=p.evaluate("QGJ.run('m056j-001-s',[true,true])");assert r['score']==8 and r['status']=='review',r;assert not p.evaluate("MRMATH056B.peek(save,'m056j-001-s').certified")
  p.locator('#math-review').click();p.locator('#math-geometry-rem').click();before=p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056j-001-s'))")
  for q in p.evaluate("MRMATHGEOMETRY056J_DATA.getLevel('m056j-002-s').remedy.slice(0,2)"):
   p.evaluate("q=>{QGJ.respond(q);QGJ.click('#next')}",q)
  assert p.locator('#gj-done').is_visible();assert p.evaluate("JSON.stringify(MRMATH056B.peek(save,'m056j-001-s'))")==before
  p.locator('#gj-done').click();r2=p.evaluate("QGJ.run('m056j-001-s',[],true)");assert r2['score']==10 and r2['version']!=r['version'] and not set(r2['questions'])&set(r['questions'])
  print('PASS 8/10 refusé, reprise ciblée non notée, nouvelle banque',flush=True)
  totals={'assessment':0,'guided':0,'practice':0,'examples':0,'adult':0};ids=p.evaluate("MRMATHGEOMETRY056J_DATA.levels.filter(l=>l.mode==='s').sort((a,b)=>a.k-b.k).concat(MRMATHGEOMETRY056J_DATA.levels.filter(l=>l.mode==='a').sort((a,b)=>a.k-b.k)).map(l=>l.id)")
  for j,id in enumerate(ids):
   q=p.evaluate('id=>QGJ.run(id)',id);assert q['examples']==2 and q['guided']==3 and q['practice']==5 and q['count']==10 and q['score']==10 and q['total']==10 and q['complete'] and q['status']=='passed',(id,q)
   totals['assessment']+=10;totals['guided']+=3;totals['practice']+=5;totals['examples']+=2;totals['adult']+=sum(i.get('validation')=='adult' for i in q['items'].values());print('PASS',id,'10/10',flush=True)
   if (j+1)%12==0:p.reload(wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHGEOMETRY056J');p.evaluate(H)
  assert totals['assessment']==1950 and totals['guided']==585 and totals['practice']==975 and totals['examples']==390 and totals['adult']>=10
  assert p.evaluate("MRMATHGEOMETRY056J_DATA.levels.every(l=>MRMATH056B.peek(save,l.id).certified)&&save['g-fig']===1&&save['mrfr_val_s_0']===1&&['m056m-14-s','m056v-01-s','m056f-01-s','m056g-01-s','m056h-01-s'].every(x=>MRMATH056B.peek(save,x).certifiedAt===123)")
  print('PASS acquis antérieurs, validation adulte distincte',flush=True)
  q=p.evaluate("QGJ.show('m056j-008-s')");p.locator('[data-gj-dir="'+q['expected'][0]+'"]').click();assert p.evaluate('st.geometry056j.route.length')==1
  q=p.evaluate("QGJ.show('m056j-012-s')");p.locator('#gj-visual [data-gj-xy="'+','.join(map(str,q['expected']))+'"]').click();assert p.evaluate('st.geometry056j.xy')==q['expected'];p.locator('#gj-check').click();assert p.locator('#next').is_visible()
  q=p.evaluate("QGJ.show('m056j-043-s')");p.locator('#gj-ruler-angle').fill('45');assert p.evaluate('st.geometry056j.rulerAngle')==45
  for xy in q['expected']:p.locator('#gj-visual [data-gj-xy="'+','.join(map(str,xy))+'"]').click()
  p.locator('#gj-check').click();assert p.locator('#next').is_visible()
  q=p.evaluate("QGJ.show('m056j-051-s')");p.locator('#gj-angle').fill(str(q['expected']));p.locator('#gj-draw').click();p.locator('#gj-check').click();assert p.locator('#next').is_visible()
  q=p.evaluate("QGJ.show('m056j-066-s')");forbidden=q['visual']['source'];p.locator('#gj-visual [data-gj-xy="'+','.join(map(str,q['expected'][0]))+'"]').click();assert p.evaluate('st.geometry056j.selected.length')==1
  q=p.evaluate("QGJ.show('m056j-080-s')");before=p.locator('#gj-visual svg').inner_html();p.locator('#gj-ry').fill('75');assert p.locator('#gj-visual svg').inner_html()!=before or q['visual']['solid']=='sphere'
  if q['expected']:p.locator('button[data-gj-feature="0"]').click();assert p.evaluate('st.geometry056j.selected.length')==1
  q=p.evaluate("QGJ.show('m056j-089-a')");p.locator('button[data-gj-net="'+str(q['expected'])+'"]').click();p.locator('#gj-fold-net').click();before=p.locator('#gj-visual').inner_html();p.locator('#gj-fold-angle').fill('45');assert p.locator('#gj-visual').inner_html()!=before
  q=p.evaluate("()=>{QGJ.open('m056j-090-s');let m=M[cur.m],i=m.steps.findIndex(q=>q.kind==='cubeassembly');if(i<0){let l=MRMATHGEOMETRY056J_DATA.getLevel(m.id);m.steps.push(l.banks.flat().find(q=>q.kind==='cubeassembly'));i=m.steps.length-1;}cur.i=i;st={};step();return m.steps[i]}");p.locator('#gj-visual [data-gj-xy=\"0,0\"]').click();assert p.evaluate('st.geometry056j.selected.length')==1
  q=p.evaluate("QGJ.show('m056j-093-s')");i=q['data']['order'][0];p.locator('button[data-gj-piece="'+str(i)+'"]').click();p.locator('#gj-turn-piece').click();p.locator('button[data-gj-tangram="'+str(i)+'"]').click();assert p.evaluate('Object.keys(st.geometry056j.placements).length')==1
  q=p.evaluate("QGJ.show('m056j-029-s')");p.locator('[data-gj-key="7"]').click();assert p.locator('#gj-number').input_value()=='7';p.locator('[data-gj-key="⌫"]').click();assert p.locator('#gj-number').input_value()==''
  print('PASS manipulations tactiles : trajet, cases, règle, équerre, symétrie, 3D, pliage, tangram, pavé',flush=True)
  screens=0
  for w in [320,375,390,428,768,1024]:
   p.set_viewport_size({'width':w,'height':844});print('Contrôle largeur',w,flush=True)
   for tm in ['galaxie','iles','avion','terre-etoiles']:
    p.evaluate('cur=null; GO.h()');p.locator('[data-mv="profile"]').click();p.locator('[data-theme-choice="'+tm+'"]').click();p.locator('#mv-dialog [aria-label="Fermer"]').click()
    for id in ['m056j-008-s','m056j-027-s','m056j-043-s','m056j-051-s','m056j-066-s','m056j-080-s','m056j-089-a','m056j-093-s']:
     p.evaluate('id=>QGJ.show(id)',id);
     assert p.locator('.geometry056j').get_attribute('data-theme')=={'galaxie':'galaxy','iles':'islands','avion':'plane','terre-etoiles':'earth'}[tm];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.geometry056j button,.geometry056j input,.geometry056j textarea,.geometry056j select')].filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=43.5)"),(w,tm,id);assert p.evaluate("[...document.querySelectorAll('.geometry056j input[inputmode]')].every(e=>e.inputMode==='numeric')");screens+=1
  assert not errs,errs;print('PASS',screens,'écrans et',totals,'console sans erreur',flush=True);br.close()
finally:server.shutdown()
