"""Generate offline pedagogical region SVG paths from official 2026 contours.
Data: https://www.data.gouv.fr/datasets/contours-administratifs
IGN Admin Express / contributeurs OpenStreetMap ; source and derived map data ODbL 1.0.
"""
import json,math
from pathlib import Path
p=Path(__file__).parent
d=json.loads((p/'source/regions-2026.geojson').read_text())
features={f['properties']['code']:f['geometry'] for f in d['features'] if len(f['properties']['code'])==2}
assert len(features)==18
def polygons(g):
 return [g['coordinates']] if g['type']=='Polygon' else g['coordinates']
def points(g):
 return [pt for poly in polygons(g) for ring in poly for pt in ring]
def project(lon,lat,coslat):return lon*coslat,-lat
def fitted(gs,box):
 pts=[pt for g in gs for pt in points(g)]
 c=math.cos(math.radians(sum(pt[1] for pt in pts)/len(pts)))
 pp=[project(*t,c) for t in pts];xs,ys=zip(*pp);mnx,mxx,mny,mxy=min(xs),max(xs),min(ys),max(ys)
 x,y,w,h=box;scale=min(w/(mxx-mnx),h/(mxy-mny))
 return lambda lon,lat:(x+(w-(mxx-mnx)*scale)/2+(lon*c-mnx)*scale,y+(h-(mxy-mny)*scale)/2+(-lat-mny)*scale)
def path(g,pj):
 def ring(r):
  clean=[]
  for lon,lat in r:
   x,y=pj(lon,lat);pt=(round(x,1),round(y,1))
   if not clean or clean[-1]!=pt:clean.append(pt)
  if len(set(clean))<3:return ''
  return 'M'+'L'.join(f'{x:g},{y:g}' for x,y in clean)+'Z'
 return ''.join(ring(r) for poly in polygons(g) for r in poly)
metro=[k for k in features if int(k)>=11]
proj=fitted([features[k] for k in metro],(12,10,336,300))
paths={k:path(features[k],proj) for k in metro}
# Overseas shapes individually scaled in their own panels (never same scale).
over={}
for k in ['01','02','03','04','06']:
 over[k]=path(features[k],fitted([features[k]],(12,12,116,100)))
# Approximate capital-city centres for the official COG chef-lieu commune, WGS84.
capcoords={'11':[2.3522,48.8566],'24':[1.909,47.9029],'27':[5.0415,47.322],'28':[1.0993,49.4432],'32':[3.0573,50.6292],'44':[7.7521,48.5734],'52':[-1.5536,47.2184],'53':[-1.6778,48.1173],'75':[-0.5792,44.8378],'76':[1.4442,43.6047],'84':[4.8357,45.7640],'93':[5.3698,43.2965],'94':[8.7386,41.9192]}
cap={k:[round(v,1) for v in proj(*xy)] for k,xy in capcoords.items()}
data={'metro':paths,'overseas':over,'capitals':cap}
(p/'map-data.js').write_text('/* Données dérivées : IGN Admin Express / OpenStreetMap, contours administratifs 2026, ODbL 1.0. */\n(function(root){root.MRGEO059D_MAP='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+'; })(typeof window==="undefined"?globalThis:window);\n')
