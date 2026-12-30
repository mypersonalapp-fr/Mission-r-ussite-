"""Replacement smoke test: new English only, synthetic local profile and archived scores."""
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
        br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
        for w in [390,428]:
            p=br.new_page(viewport={'width':w,'height':926},has_touch=True,is_mobile=True)
            errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.route('https://**/*',lambda r:r.fulfill(body='',content_type='text/css') if 'fonts.googleapis.com' in r.request.url else r.abort())
            p.add_init_script(f"sessionStorage.setItem('mr-skip','app');if(!localStorage.getItem('mr-prof'))localStorage.setItem('mr-prof',{json.dumps(json.dumps(profile))});if(!localStorage.getItem('mgram'))localStorage.setItem('mgram',{json.dumps(json.dumps(seed))});")
            p.set_default_timeout(10000);p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded',timeout=20000)
            for _ in range(5):
                if p.get_by_role("button",name="Continuer",exact=True).count(): p.get_by_role("button",name="Continuer",exact=True).first.click()
                else: break
            p.locator('[data-sub="k"]').first.click()
            p.locator('[data-cg]').filter(has_text='Anglais').first.click()
            assert p.locator('[data-ang-new-menu]').count()==1
            assert p.locator('[data-cga], [data-ens]').count()==0
            assert p.evaluate("M.every(m=>m.qt!=='ang' && !/^ang-/.test(m.id))")
            assert p.evaluate("typeof enOpen==='undefined' && typeof enVocOpen==='undefined' && typeof syOpen==='undefined'")
            for letter in ['b','c','d','e','f','h','i','j','k']:
                p.locator('[data-ang058'+letter+']').click()
                p.locator('#ang058'+letter).wait_for(state='visible')
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                p.evaluate('culture()')
            assert p.evaluate("save.mrfr_val_s_0===1 && save.mathScore===42 && save['ang-1']===1")
            assert not errors,errors
            p.close();print(f'PASS {w}px : 9 nouveaux ateliers accessibles, aucun ancien accès, aucun ancien module actif, acquis fictifs anglais/français/maths conservés.',flush=True)
        br.close()
finally: server.shutdown()
