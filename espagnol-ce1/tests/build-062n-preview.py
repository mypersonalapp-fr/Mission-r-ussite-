#!/usr/bin/env python3
"""Build a self-contained TEST preview, with dedicated fictional profile storage."""
from pathlib import Path
import base64,re,sys
ROOT=Path(__file__).resolve().parents[2];dir=ROOT/'espagnol-ce1'
s=(dir/'index.html').read_text()
s=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>\n'+(dir/m.group(1)).read_text()+'\n</style>',s)
rico='data:image/jpeg;base64,'+base64.b64encode((ROOT/'img/nv/rico.jpg').read_bytes()).decode()
def script(m):
 path=m.group(1);body=(dir/path).read_text()
 if path=='preview-host.js':
  body=body.replace("asset:p=>'../'+p","asset:p=>p==='img/nv/rico.jpg'?'"+rico+"':''")
  # Dedicated namespace even if the file is opened on the same origin as another test.
  body=body.replace("mr-esp-test-only-062:","mr-esp-062n-preview-only:")
 return '<script>\n'+re.sub(r'</script',r'<\\/script',body,flags=re.I)+'\n</script>'
s=re.sub(r'<script src="([^"]+)"></script>',script,s)
s=s.replace('TEST · MR-ESP-062','APERÇU TEST · MR-ESP-062N').replace('Mission Réussite – Espagnol CE1 (test)','Mission Réussite – Espagnol CE1 · Aperçu TEST')
assert not re.search(r'<script src=|<link rel="stylesheet"',s)
Path(sys.argv[1]).write_text(s)
