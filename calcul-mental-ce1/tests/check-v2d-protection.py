"""Exact approved production baseline; mental-owned changes only."""
import subprocess,hashlib,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];BASE='62a6c062ae36bab308c339715c84bb8e03e32e11'
def git(*a):return subprocess.check_output(['git',*a],cwd=ROOT)
def digest(b):return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
base={}
for line in git('ls-tree','-r','-z',BASE).split(b'\0'):
 if line:
  meta,p=line.split(b'\t',1);mode,kind,sha=meta.decode().split()
  if kind=='blob':base[p.decode()]=sha
allowed={'index.html','mr-math-mental-056f-data.js','mr-math-mental-056f.js','mr-math-mental-056f.css','mr-math-mental-visuels.js'}
same=0
for p,sha in base.items():
 if p in allowed:continue
 assert (ROOT/p).is_file() and digest((ROOT/p).read_bytes())==sha,('protected changed',p);same+=1
current=set(git('ls-files','-z','--cached','--others','--exclude-standard').decode().split('\0'))-{''}
assert all(p.startswith('calcul-mental-ce1/') or p=='.github/workflows/mr-mental-056f-v2-recette.yml' for p in current-set(base)),current-set(base)
s=(ROOT/'index.html').read_text()
s,n=re.subn(r'<link rel="stylesheet" href="calcul-mental-ce1/centre.css\?v=[^"]+">','',s);assert n==1
s,n=re.subn(r'<script src="calcul-mental-ce1/(centre|entrainement|entrainement-data).js\?v=[^"]+"></script>','',s);assert n==3
for fn,v in [('mr-math-mental-056f-data.js','3'),('mr-math-mental-056f.css','2'),('mr-math-mental-056f.js','2'),('mr-math-mental-visuels.js','2')]:
 s,n=re.subn(re.escape(fn)+r'\?v=[^"]+',fn+'?v='+v,s);assert n==1
s,n=re.subn(r'  // MR-MATH-056F-V2 : centre unique du calcul mental CE1, sans modifier les autres niveaux.\n  if\(mmode===\'f\'.*?MRMENTALV2.open\(.*?\n','',s);assert n==1
assert s.encode()==git('show',BASE+':index.html'),'index changes beyond scoped bridge/imports'
assert (ROOT/'calcul-mental-ce1/legacy/056f-data-v1.js').read_bytes()==git('show',BASE+':mr-math-mental-056f-data.js')
print(same,'fichiers protégés identiques, index normalisé et archive V1 exacte')
