"""Captures réelles de la recette sur profil fictif, format 428 × 926."""
from pathlib import Path
from PIL import Image
import os
source=Path('tests/test_mr_math_measures_056i.py').read_text();globals()['__file__']=str(Path('tests/test_mr_math_measures_056i.py').resolve());exec(source[:source.index('\ntry:\n')],globals())
out=ROOT/'tests/screenshots-math-measures-056i';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or None,channel='chrome' if os.environ.get('CI') else None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote'])
 p=br.new_page(viewport={'width':428,'height':926},is_mobile=True,has_touch=True);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('https://fonts.googleapis.com/**',lambda r:r.abort());p.route('https://fonts.gstatic.com/**',lambda r:r.abort())
 p.add_init_script("sessionStorage.setItem('mr-skip','app');window.confirm=()=>true;localStorage.setItem('mr-prof',"+json.dumps(json.dumps(profile))+ ");localStorage.setItem('mgram',"+json.dumps(json.dumps(seed))+");")
 p.goto(url,wait_until='domcontentloaded');p.wait_for_function('!!window.MRMATHMEASURES056I&&!!window.MRNIV');p.evaluate(H)
 if p.get_by_role('button',name='Continuer',exact=True).is_visible():p.get_by_role('button',name='Continuer',exact=True).click()
 p.evaluate("MRMATHMEASURES056I_DATA.levels.forEach(l=>{save.mr_math_056b_v1.courses[l.id]={certified:true,certifiedAt:123,history:[]}})")
 for name,id,kind in [('01-regle','m056i-03-s','number'),('02-tracer','m056i-04-s','ruler'),('03-balance','m056i-13-s','balance'),('04-paiement','m056i-20-s','money'),('05-monnaie','m056i-26-s','money'),('06-horloge','m056i-32-s','clock'),('07-duree','m056i-35-s','number'),('08-contenance-avance','m056i-40-a','capacity')]:
  q=p.evaluate('([id,kind])=>QMI.show(id,kind)',[id,kind]);p.wait_for_timeout(1000)
  if kind in ['balance','money','capacity']:
   p.locator('[data-mi-delta="0:1"]').click();p.locator('[data-mi-delta="1:1"]').click()
  if kind=='ruler':p.locator('[data-mi-choice="'+str(q['expected'])+'"]').click()
  if kind=='clock':p.locator('[data-mi-clock="60"]').click();p.locator('[data-mi-clock="15"]').click()
  p.evaluate('window.scrollTo(0,0)');p.wait_for_timeout(250);tmp=out/(name+'.png');p.screenshot(path=str(tmp),full_page=True);im=Image.open(tmp).convert('RGB');im.thumbnail((340,1200));im.save(out/(name+'.webp'),quality=84,method=6)
 assert not errs,errs;br.close()
server.shutdown()
