"""Captures des manipulations réelles sur un profil fictif."""
import os,json,pathlib
from playwright.sync_api import sync_playwright
source=pathlib.Path(__file__).with_name('test_mr_math_data_056k.py').read_text()
exec(source[:source.index('\ntry:\n')],globals())
out=ROOT/'tests/screenshots-math-data-056k';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=br.new_page(viewport={'width':428,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHDATA056K&&!!window.MRNIV&&!!window.MRMATHFRACTIONS056H');p.evaluate(H)
 if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
 p.evaluate("MRMATHDATA056K_DATA.levels.forEach(l=>{save.mr_math_056b_v1.courses[l.id]={certified:true,certifiedAt:123,history:[]}})")
 for filename,id in [('01-fruits','m056k-07-s'),('02-sondage','m056k-08-s'),('03-double-entree','m056k-18-s'),('04-pictogramme','m056k-26-s'),('05-diagramme','m056k-33-s'),('06-tri','m056k-05-s'),('07-evolution','m056k-36-a'),('08-circulaire','m056k-37-a')]:
  p.evaluate("id=>QDK.show(id,'guided')",id)
  p.wait_for_timeout(2400)
  if id=='m056k-08-s':
   for i in [0,0,1,2]:p.locator('[data-dk-delta="'+str(i)+':1"]').click()
  if id=='m056k-33-s':
   for i,v in enumerate([5,3,7,4]):
    for _ in range(v):p.locator('[data-dk-delta="'+str(i)+':1"]').click()
  if id=='m056k-05-s':
   p.locator('[data-dk-assign="0"]').click()
  p.evaluate("window.scrollTo(0,0)");p.wait_for_timeout(200);p.screenshot(path=str(out/(filename+'.png')),full_page=True)
 p.evaluate("QDK.detail('m056k-58-s')");p.locator('#m6-back').click();p.locator('#m6-projects').click();p.screenshot(path=str(out/'09-projets.png'),full_page=True)
 p.locator('[data-dk-project="fruits"]').click()
 for i,v in enumerate([2,1,3,1]):
  for _ in range(v):p.locator('[data-dk-pvalue="'+str(i)+':1"]').click()
 p.locator('#dk-project-next').click();p.evaluate('window.scrollTo(0,0)');p.wait_for_timeout(200);p.screenshot(path=str(out/'10-projet-tableau.png'),full_page=True)
 assert not errs,errs;br.close()
server.shutdown()
