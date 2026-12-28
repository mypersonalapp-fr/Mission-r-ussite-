from pathlib import Path
from playwright.sync_api import sync_playwright
import os, json
ROOT=Path(__file__).resolve().parents[1]
JS=(ROOT/'mr-math-mul-visuels.js').read_text()+(ROOT/'mr-math-div-visuels.js').read_text()
CSS=(ROOT/'mr-math-div-visuels.css').read_text()
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
    p=br.new_page(viewport={'width':390,'height':844});p.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><style>'+CSS+'</style><div id="host"></div>');p.add_script_tag(content=JS)
    def mount(n,d,method,rest=False,theme='earth'):
        p.evaluate('([n,d,method,askRemainder,theme])=>{window.results=[];window.ctrl=MRMATHDIVVIS.mount(document.querySelector("#host"),{n,d,method,theme,askRemainder,onResult:r=>results.push(r)})}',[n,d,method,rest,theme])
    def c(sel):p.locator(sel).click();p.wait_for_timeout(185)
    def answer(q,r=None):
        p.locator('[data-dv-answer]').fill(str(q));
        if r is not None:p.locator('[data-dv-rest]').fill(str(r))
        p.locator('[data-dv-check]').click()
    mount(12,3,'share');c('[data-dv-give="0"]');answer(4);assert p.evaluate('results.at(-1).errorType')=='quantity'
    for i in [1,2,0,1,2,0,1,2,0,1,2]:c(f'[data-dv-give="{i}"]')
    answer(4);assert p.evaluate('results.at(-1).correct');assert p.evaluate('ctrl.state().remaining')==0;print('PASS partage réel 12 pommes entre 3 enfants, partage incorrect refusé')
    mount(15,5,'group');
    for i in range(3):
        c('[data-dv-add]')
        for _ in range(5):c(f'[data-dv-give="{i}"]')
    answer(3);assert p.evaluate('results.at(-1).correct');print('PASS groupement réel : 3 sachets de 5')
    mount(12,3,'line');
    for i in range(4):c('button[data-dv-jump]')
    answer(4);assert p.evaluate('results.at(-1).correct');assert p.evaluate('ctrl.state().positions')==[12,9,6,3,0];print('PASS droite quatre sauts -3')
    mount(14,3,'share',True)
    for _ in range(4):
        for i in range(3):c(f'[data-dv-give="{i}"]')
    answer(4,0);assert p.evaluate('results.at(-1).errorType')=='remainder';answer(4,2);assert p.evaluate('results.at(-1).correct');print('PASS reste réel, refus du reste erroné')
    mount(24,4,'triangle');answer(6);assert p.evaluate('results.at(-1).correct');assert p.evaluate('MRMATHDIVVIS.render(24,4,"triangle","earth",{solution:true}).includes("24 ÷ 6 = 4")');print('PASS triangle des quatre égalités')
    n=0
    for w in [320,375,390,428,768,1024]:
        p.set_viewport_size({'width':w,'height':844})
        for theme in ['earth','galaxy','islands','plane']:
            for method in ['share','group','line','triangle']:
                mount(24,4,method,True,theme);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(w,theme,method);assert p.evaluate('[...document.querySelectorAll("button,input")].every(e=>e.getBoundingClientRect().height>=44)'),(w,theme,method);n+=1
    print('PASS',n,'configurations responsive')
    br.close()
