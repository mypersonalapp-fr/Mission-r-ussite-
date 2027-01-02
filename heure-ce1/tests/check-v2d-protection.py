"""Aucun autre fichier de production ne change ; seuls deux branchements ciblés."""
import subprocess,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];BASE='62a6c062ae36bab308c339715c84bb8e03e32e11'
def git(*a):return subprocess.check_output(['git',*a],cwd=ROOT)
def digest(b):return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
base={}
for line in git('ls-tree','-r','-z',BASE).split(b'\0'):
 if line:
  meta,p=line.split(b'\t',1);mode,kind,sha=meta.decode().split()
  if kind=='blob':base[p.decode()]=sha
allowed={'index.html','mr-math-056e.js'}
same=0
for p,sha in base.items():
 if p in allowed:continue
 assert (ROOT/p).is_file() and digest((ROOT/p).read_bytes())==sha,('protected changed',p);same+=1
current=set(git('ls-files','-z','--cached','--others','--exclude-standard').decode().split('\0'))-{''}
assert all(p.startswith('heure-ce1/') or p=='.github/workflows/mr-heure-056i-v2-recette.yml' for p in current-set(base)),current-set(base)
s=(ROOT/'index.html').read_text()
import re
s,n=re.subn(r'<link rel="stylesheet" href="heure-ce1/centre.css\?v=[^"]+">','',s);assert n==1
s,n=re.subn(r'<script src="heure-ce1/(cours|clock|centre|exercices|atelier).js\?v=[^"]+"></script>','',s);assert n==5
s,n=re.subn(r'(src="mr-math-056e\.js\?v=)[^"]+',r'\g<1>integrated-lmn-i-2',s);assert n==1
assert s.encode()==git('show',BASE+':index.html'),'index changes beyond scoped imports'
s=(ROOT/'mr-math-056e.js').read_text()
for frag in [" bind('m6-heure',()=>root.MRHEUREV2?.open(ctx,render));\n","(loc.domain==='temps'&&root.MRHEUREV2?button('m6-heure','🕒 Apprendre à lire l’heure',true):'')+"]:
 assert s.count(frag)==1
 s=s.replace(frag,'')
assert s.encode()==git('show',BASE+':mr-math-056e.js'),'annual module changes beyond scoped entry'
print(same,'fichiers protégés identiques, index et catalogue normalisés identiques')
