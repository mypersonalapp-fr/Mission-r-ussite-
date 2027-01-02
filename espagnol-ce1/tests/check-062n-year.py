#!/usr/bin/env python3
"""Actual annual navigation on full checkout, no progress injection.
Models and adult reading are simulated; no claim about a child's language ability."""
import argparse,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',default='http://127.0.0.1:8774/');ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
init="""if(!localStorage.getItem('esp-fixture-initialized')){const p=(id,lvl)=>({id,name:'Fictif '+id,av:'rico',lvl,early:false,pres:'m',tests:{},rat:[]});localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[p('A','CE1'),p('B','CE1'),p('C','CP')],data:{B:{g:JSON.stringify({fixtureMath:9}),r:'{}'},C:{g:'{}',r:'{}'}}}));localStorage.setItem('mgram',JSON.stringify({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}));localStorage.setItem('esp-fixture-initialized','yes');sessionStorage.setItem('mr-skip','app')}window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'es-ES',name:'test voice'}],cancel:()=>{},speak:u=>{window.__spoken.push(u.lang);queueMicrotask(()=>u.onend&&u.onend())}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t}}});"""
out={'periods':[],'errors':[],'failedLocalAssets':[],'simulated':True}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.add_init_script(init);p.on('pageerror',lambda e:out['errors'].append(str(e)))
 p.on('response',lambda r:out['failedLocalAssets'].append(r.url) if r.url.startswith(args.url) and r.status>=400 else None)
 p.route('https://**',lambda r:r.abort())
 p.goto(args.url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'&&window.MRESP062_HOME")
 def enter():
  p.evaluate("MRNIV.voyageAction('k')");p.locator('[data-cg]').filter(has_text='Espagnol').click();p.locator('[data-esp062]').click();p.locator('#esp-open-l').click()
 enter()
 assert p.evaluate("!Object.keys(MRESP_HOST.state()).some(k=>k.startsWith('mr-esp-ce1-062'))")
 for period in range(1,6):
  result=p.evaluate("""period=>{const click=s=>{const e=document.querySelector(s);if(!e||e.disabled)throw Error('Missing/disabled '+s+' on '+document.querySelector('#app h1')?.innerText);if(e.closest('details'))e.closest('details').open=true;e.click()},assert=(a,msg)=>{if(!a)throw Error(msg)},state=()=>MRESP_HOST.state(),out={period,words:0,wordAnswers:0,listeningCards:0,listeningAnswers:0,spokenModels:0,soloAttempts:0,observations:0,mediation:0};click('[data-lperiod="'+period+'"]');
  for(const w of MRESP062L_DATA.weeks.filter(w=>w.period===period)){
    click('[data-ltheme="'+w.id+'"]');assert(document.querySelector('#esp-l-next').textContent.includes('groupe 1'),'fresh recommendation '+w.id);
    // Each group entered separately through the actual annual recommendation.
    const t=MRESP062C_DATA.find(t=>t.id===w.id);
    for(let i=0;i<3;i++){click('#esp-l-next');click('[data-cpack="'+i+'"]');for(const word of t.packs[i]){click('#esp-c-adult');click('#esp-c-next');out.words++}click('#esp-c-back')}
    assert(document.querySelector('#esp-l-next').textContent.includes('Écouter'),'listen next');click('#esp-l-next');
    for(let i=0;i<3;i++){click('#esp-d-adult');click('[data-dguide="'+((i+Number(w.id.slice(-2)))%2)+'"]');click('#esp-d-next');out.listeningCards++}
    assert(document.querySelector('#esp-l-next').textContent.includes('modèles'),'oral next');click('#esp-l-next');click('#esp-e-practice');
    for(let i=0;i<3;i++){click('#esp-e-adult-read');click('#esp-e-next');out.spokenModels++}
    click('#esp-e-challenge');click('#esp-e-solo');click('#esp-e-solo-return');out.soloAttempts++;
    assert(!state()['mr-esp-ce1-062e-v1'].courses[w.expression].observed,'solo must not certify oral');click('#esp-e-back');
    assert(document.querySelector('#esp-l-next').textContent.includes('Consolider'),'consolidate next');click('#esp-l-next');click('#esp-c-start');
    for(const q of t.banks.S[0]){if(q.audio.length||q.optionAudio.length)click('#esp-c-qadult');click('[data-canswer="'+q.correct+'"]');out.wordAnswers++}
    assert(document.querySelector('#esp062c h2').textContent==='10 / 10','real scoring');click('#esp-c-result');click('#esp-c-back');
    const e=MRESP062L.evidence(w);assert(e.mastered&&e.heard&&e.practiced&&!e.observed,'evidence separate');assert(document.querySelector('#esp-l-next').textContent.includes('discuter'),'dialogue recommended');
    // Simulated adult confirms an actual UI observation for one context per period.
    if(w.week%6===0){click('#esp-l-e');click('#esp-e-challenge');click('#esp-e-observe');for(let i=0;i<3;i++)click('#esp-e-yes');click('#esp-e-confirm');click('#esp-e-validate');click('#esp-e-result');click('#esp-e-back');assert(MRESP062L.evidence(w).observed,'adult observation stored');out.observations++}
  }
  click('#esp-l-bilan');click('#esp-d-start');const d=MRESP062D_DATA.periods[period-1];for(const q of d.banks.S[0]){click('#esp-d-adult');click('[data-danswer="'+q.answer+'"]');out.listeningAnswers++}
  assert(state()['mr-esp-ce1-062d-v1'].courses[period+'-S'].mastered,'period mastered');click('#esp-d-result');click('#esp-d-back');
  assert(MRESP062L_DATA.weeks.filter(x=>x.period===period).every(x=>MRESP062L.evidence(x).mastered),'all six mastered');click('#esp-l-mediation');assert(document.querySelector('#esp-l-med-done').disabled,'mediation listening first');click('#esp-l-med-adult');click('#esp-l-med-done');assert(state()['mr-esp-ce1-062l-v1'].mediation[period]===true,'mediation tried');out.mediation++;return out}""",period)
  out['periods'].append(result);print(json.dumps(result),flush=True)
  # Reopening must preserve the evidence in all previous periods.
  p.reload(wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&window.MRNIV.lv()==='CE1'");enter()
  assert p.evaluate("p=>MRESP062L_DATA.weeks.filter(w=>w.period<=p).every(w=>MRESP062L.evidence(w).mastered&&MRESP062L.evidence(w).heard&&MRESP062L.evidence(w).practiced)",period)
 assert p.evaluate("Object.entries({fixtureFrench:123,fixtureEnglish:456,fixtureBooks:789}).every(([k,v])=>JSON.parse(localStorage.getItem('mgram'))[k]===v)")
 # Actual profile switch, not deletion or restart of the populated A fixture.
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="B"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif B'&&MRNIV.lv()==='CE1'}catch{return false}}");enter();assert p.evaluate("!Object.keys(MRESP_HOST.state()).some(k=>k.startsWith('mr-esp-ce1-062'))&&MRESP_HOST.state().fixtureMath===9")
 p.evaluate("MRNIV.voyageAction('profiles')");p.locator('[data-pid="A"]').click();p.wait_for_function("()=>{try{return MRNIV.prof().name==='Fictif A'&&MRNIV.lv()==='CE1'}catch{return false}}");enter();assert p.evaluate("MRESP062L_DATA.weeks.every(w=>MRESP062L.evidence(w).mastered)")
 out['checks']=['five periods, annual screen → 30 real theme pathways','90 small groups, 300 lexical trials, 90 guided listening cards, 90 oral models, 30 solo attempts, 5 simulated observations, 5 listening assessments, 5 optional mediation attempts','reload after each period, profile switch and prior fixture values']
 out['failedLocalAssets']=sorted(set(out['failedLocalAssets']))
 assert not out['errors'],out['errors'];assert not out['failedLocalAssets'],out['failedLocalAssets'];print(json.dumps(out,ensure_ascii=False));c.close();b.close()
