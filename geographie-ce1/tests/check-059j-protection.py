#!/usr/bin/env python3
"""Compare all existing files against the exact approved Spanish 062O main baseline.
Only the explicitly allowlisted geographic integration may differ."""
import hashlib,re,subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
BASE='7ad304655687b10b16f8cb28c0543c8aaa625fec'
def git(*args):return subprocess.check_output(['git',*args],cwd=ROOT)
def digest(b):return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
raw=git('ls-tree','-r','-z',BASE);base={}
for line in raw.split(b'\0'):
 if not line:continue
 meta,path=line.split(b'\t',1);mode,kind,sha=meta.decode().split()
 if kind=='blob':base[path.decode()]=sha
allowed={'index.html','monde/README.md','monde/passeport-mondial.js'}
same=0
for path,sha in base.items():
 if path in allowed:continue
 f=ROOT/path; assert f.is_file(),path
 assert digest(f.read_bytes())==sha,('protected changed',path);same+=1
# The candidate may only add geography-owned files and its dedicated workflow.
current=set(git('ls-files','-z','--cached','--others','--exclude-standard').decode().split('\0'))-{''}
added=current-set(base)
assert all(path.startswith('geographie-ce1/') or path in {'monde/geographie-pays.js','.github/workflows/mr-geo-059-recette.yml'} for path in added),sorted(added)
# Exact reverse of the geography-only index bridge, entry and imports.
s=(ROOT/'index.html').read_text(encoding='utf-8')
def once(a,b=''):
 global s
 assert s.count(a)==1,('expected exactly once',a[:100])
 s=s.replace(a,b)
s,n1=re.subn(r'<link rel="stylesheet" href="geographie-ce1/[^"]+">','',s)
s,n2=re.subn(r'<script src="geographie-ce1/[^"]+"></script>','',s)
assert n1==10 and n2>=25,(n1,n2)
once('<script src="monde/geographie-pays.js?v=059b-1"></script>')
once('monde/passeport-mondial.js?v=059i-1','monde/passeport-mondial.js?v=058k-1')
s,n=re.subn(r'// MR-GEO-059A — parcours CE1 distinct, données du profil conservées.\nconst geography=.*?;\n','',s,count=1)
assert n==1
once("// MR-GEO-059B : compléter l'identifiant CZ manquant, sans réécrire les 194 pays existants.\nif(window.MRGEO_WORLD)MRGEO_WORLD.complete(CT,FLG,WMAP);\n")
once("...(window.MRNIV?.lv()==='CE1'&&window.MRGEO059A?[['🌍 Géographie',cgCase('data-geo059=\"1\"','🌎','Géographie CE1','Terre et pays du monde'), 'CE1']]:[]),")
once("if(kl)kl.onclick=()=>window.MRNIV?.lv()==='CE1'&&window.MRGEO059B?geography('atlas'):cList();","if(kl)kl.onclick=()=>cList();")
once("  app.querySelectorAll('[data-geo059]').forEach(b=>b.onclick=()=>geography());\n")
assert s.encode()==git('show',BASE+':index.html'),'unexpected index changes outside geography bridge'
print({'protectedBlobs':same,'geographyIndexImports':n1+n2,'indexOtherwiseIdentical':True,'baseline':BASE})
