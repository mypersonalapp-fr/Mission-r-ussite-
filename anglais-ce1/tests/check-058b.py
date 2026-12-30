"""MR-ANG-058B browser smoke: fictitious profile, simulated audio and microphone, no network."""
import functools,json,os,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
profile={"cur":"p1","list":[{"id":"p1","name":"Recette anglais fictive","av":"rico","lvl":"CE1","early":False,"pres":"m","tests":{},"rat":[]}],"data":{}}
seed={"seen":[7],"mrfr_val_s_0":1,"mathScore":42,"ang-1":1}
try:
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote'])
        for w in map(int,os.environ.get("ANG_WIDTHS","320,390,428").split(",")):
            p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True)
            errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
            p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
            p.add_init_script("""window.__sp=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-GB',name:'test-only'}],cancel(){},speak(u){window.__sp.push({text:u.text,lang:u.lang,rate:u.rate});setTimeout(()=>u.onend?.(),0)}}});Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>({getTracks:()=>[{stop(){window.__stopped=true}}]})}});window.MediaRecorder=class{constructor(){this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['mock'],{type:'audio/webm'})});this.onstop?.()}};""")
            p.set_default_timeout(15000);p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=25000)
            for _ in range(5):
                if p.get_by_role("button",name="Continuer",exact=True).count(): p.get_by_role("button",name="Continuer",exact=True).first.click()
                else: break
            p.locator('[data-sub="k"]').first.click();p.locator('[data-cg]').filter(has_text='Anglais').first.click()
            assert p.locator('[data-cga]').count()==0
            p.locator('[data-ang058b]').click();assert p.locator('[data-course]').count()==28
            p.locator('[data-track="A"]').click();assert p.locator('[data-course]:disabled').count()==28
            p.locator('[data-track="S"]').click();p.locator('[data-course="058B-07-S"]').click()
            p.locator('[data-rate="0.75"]').click();p.locator('[data-model="0"]').click();p.wait_for_function('window.__sp.length>=1');assert p.evaluate('window.__sp[0].lang==="en-GB" && window.__sp[0].rate===.75')
            p.locator('#ang-start').click();assert p.locator('[data-answer]:disabled').count()==2
            # Complete first attempt 8/10 through actual UI, then a new bank 9/10.
            for bank,k in [(0,8),(1,9)]:
                questions=p.evaluate(f'MRANG058B_DATA.find(x=>x.id==="058B-07-S").banks[{bank}]')
                for i,q in enumerate(questions):
                    if bank==0 and i==0:
                        p.locator('#ang-play').click();p.locator('#ang-status').get_by_text('Écoute terminée.').wait_for()
                        p.locator('[data-option-audio="0"]').click();p.wait_for_timeout(300);p.locator('[data-option-audio="1"]').click();p.wait_for_timeout(300)
                    else:
                        p.locator('details summary').click();p.locator('#ang-adultread').click()
                    choice=q['correct'] if i<k else 1-q['correct']
                    p.locator(f'[data-answer="{choice}"]').click()
                assert p.locator('#ang058b h2').inner_text().startswith(f'{k} / 10')
                if bank==0:
                    p.locator('#ang-next').click();p.locator('#ang-start').click()
                    assert 'Je retravaille les sons' in p.locator('#ang058b h1').inner_text()
                    misses=p.evaluate("save[MRANG058B.key].courses['058B-07-S'].missed")
                    for j in range(5):
                        q=questions[misses[j%len(misses)]]
                        p.locator('details summary').click();p.locator('#ang-rem-adult').click()
                        p.locator(f'[data-rem-answer="{q["correct"]}"]').click()
                        p.locator('#ang-rem-continue').click()
                    assert not p.evaluate("save[MRANG058B.key].courses['058B-07-S'].pendingRemedy")
                    p.locator('#ang-start').click()
            p.locator('#ang-next').click();p.locator('#ang-back').click();p.locator('[data-track="A"]').click();assert p.locator('[data-course="058B-07-A"]').is_enabled()
            p.locator('[data-track="S"]').click();p.locator('[data-course="058B-28-S"]').click();p.locator('#ang-oral').click()
            p.locator('#ang-rec').click();p.locator('#ang-micstatus').get_by_text('Enregistrement en cours',exact=False).wait_for();p.locator('#ang-stop').click();p.locator('#ang-audio').wait_for(state='visible');assert p.locator('#ang-audio').get_attribute('src').startswith('blob:')
            p.locator('#ang-delete').click();assert p.locator('#ang-audio').is_hidden();assert p.evaluate('window.__stopped===true')
            assert p.locator('#ang-master').is_disabled();p.locator('#ang-spoken').click();p.locator('#ang-confirm').check();p.locator('#ang-master').click()
            assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1 && save[MRANG058B.key].courses['058B-28-S'].adultAttestation===true")
            assert p.evaluate("save[MRANG058B.key].courses['058B-07-S'].history.map(x=>x.correct).join(',')==='8,9'")
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
            if os.environ.get('ANG_ALL_LEVELS')=='1':
                p.locator('#ang-back').click()
                for c in p.evaluate('MRANG058B_DATA.filter(c=>c.track==="S")'):
                    p.locator(f'[data-course="{c["id"]}"]').click();assert p.locator('#ang058b h1').inner_text()==c['title'];assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.locator('#ang-back').click()
            p.close();print(f'PASS {w}px : navigation, 28 compétences, avancé verrouillé/débloqué, 8/10 refusé, 9/10 validé, banque différente, débit britannique simulé, micro mock effacé, acquis préservés.',flush=True)
        br.close()
finally: server.shutdown()
