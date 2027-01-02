#!/usr/bin/env python3
"""Compare test candidate with the exact current production base, not obsolete 057 references."""
import subprocess,re,os,json,argparse,threading,functools,hashlib
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
ap=argparse.ArgumentParser();ap.add_argument('--base',required=True);ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
base=Path(args.base)
def blob(path):return hashlib.sha256(path.read_bytes()).hexdigest()
files=subprocess.check_output(['git','-C',str(base),'ls-files','-z']).decode().split('\0')[:-1]
for f in files:
 if f!='index.html':assert (ROOT/f).is_file() and blob(ROOT/f)==blob(base/f),f
# Exact reverse of Spanish-only imports, profile bridge, entry and click binding.
before=(base/'index.html').read_bytes();after=(ROOT/'index.html').read_bytes()
clean=re.sub(rb'<(?:script|link)\b[^>]*(?:src|href)="espagnol-ce1/[^"]+"[^>]*>(?:</script>)?\n?',b'',after)
clean=re.sub(r'// MR-ESP-062 — isolated CE1 entry, existing profile snapshot preserved\.\nconst spanish=\(\)=>[^\n]+\n'.encode(),b'',clean)
fragment=""",...(window.MRNIV?.lv()==='CE1'&&window.MRESP062_HOME?[['🇪🇸 Espagnol',cgCase('data-esp062="1"','🇪🇸','Mon premier voyage en espagnol','CE1 · 5 périodes'), 'CE1']]:[])""".encode()
assert clean.count(fragment)==1;clean=clean.replace(fragment,b'');bind=b'  app.querySelectorAll(\'[data-esp062]\').forEach(b=>b.onclick=()=>spanish());\n';assert clean.count(bind)==1;clean=clean.replace(bind,b'')
assert clean==before,'Unexpected non-Spanish index difference'
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
def serve(path):
 s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(path)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
s0,s1=serve(base),serve(ROOT)
try:
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
  dumps=[]
  for sv in [s0,s1]:
   p=br.new_page(viewport={'width':390,'height':844});errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)));p.route('https://**',lambda r:r.abort())
   p.add_init_script("""Math.random=()=>0.31415926;sessionStorage.setItem('mr-skip','app');localStorage.setItem('mr-prof',JSON.stringify({cur:'A',list:[{id:'A',name:'Fictif',av:'rico',lvl:'CE1',early:false,pres:'m',tests:{},rat:[]}],data:{}}));localStorage.setItem('mgram',JSON.stringify({sentinel:42}));""")
   p.goto(f'http://127.0.0.1:{sv.server_port}/',wait_until='domcontentloaded');p.wait_for_function("window.MRNIV&&MRNIV.lv()==='CE1'&&window.MRANNUAL055H")
   v=p.evaluate("""()=>{mrFlagM();GO.p();return {missions:M.map(m=>({id:m.id,body:JSON.stringify(m)})),annual:MRANNUAL055H.inventory(),books:MRBOOK060_MANUSCRIPTS.map(b=>({id:b.id,body:JSON.stringify(b)})),save:JSON.parse(localStorage.getItem('mgram'))}}""")
   assert not errors,errors;dumps.append(v);p.close()
  br.close()
 assert dumps[0]==dumps[1],'Different actual protected data or inventories'
 assert len(dumps[0]['annual'])==276 and len(dumps[0]['books'])==20
 print(json.dumps({'baseFilesIdenticalExceptIndex':len(files)-1,'indexReversible':True,'actualMissionsIdentical':len(dumps[0]['missions']),'frenchAnnualUnitsIdentical':len(dumps[0]['annual']),'booksIdentical':len(dumps[0]['books']),'savedDataIdentical':True}))
finally:s0.shutdown();s1.shutdown()
