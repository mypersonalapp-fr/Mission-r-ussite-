"""Validate the inactive 058A specification. No network, runtime imports or user data."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
ref=json.loads((root/'referentiel/competences.json').read_text())
competences={v['id']:v for v in ref['competences']}
assert len(competences)==len(ref['competences'])==18
assert ref['schoolYear']=='2026-2027'
core={i for i,v in competences.items() if v['scope']=='school-core'}
themes=json.loads((root/'vocabulaire/themes.json').read_text())['themes']
assert [t['id'] for t in themes]==[f'ANG-{n:02}' for n in range(1,31)]
assert len({t['titleEn'] for t in themes})==30
assert len({t['modelOral'] for t in themes})==30
schools={t['school']['id']:t for t in themes}
advanced={t['advanced']['id']:t for t in themes}
assert not schools.keys()&advanced.keys()
covered=set(); core_coverage=set()
for t in themes:
    assert t['priority'] in ('core','support') and 1<=t['period']<=5
    s,a=t['school'],t['advanced']
    assert s['id']==t['id']+'-S' and a['id']==t['id']+'-A'
    assert a['prerequisites']==[s['id']] and a['optional'] is True
    assert set(s['prerequisites'])<=schools.keys()
    assert s['id'] not in s['prerequisites']
    assert all(schools[x]['period']<=t['period'] for x in s['prerequisites'])
    if t['priority']=='core':
        assert all(schools[x]['priority']=='core' for x in s['prerequisites'])
        core_coverage.update(t['competences'])
    assert set(t['competences'])<=core and t['modelOral'] and a['objective']!=s['objective']
    assert 'oral-task' in s['assessment'] and s['optionalWrittenSupport']=='R01'
    assert set(a['writtenExtension'])=={'R01','W01'}
    covered.update(t['competences'])
assert covered==core and core_coverage==core, (core-covered,core-core_coverage)
periods=json.loads((root/'progression/periodes.json').read_text())['periods']
assert [p['number'] for p in periods]==list(range(1,6))
done=set()
for p in periods:
    for i in p['schoolOrder']:
        assert i in schools and i not in done and schools[i]['period']==p['number']
        assert set(schools[i]['school']['prerequisites'])<=done
        done.add(i)
assert done==schools.keys()
assert {p.name for p in root.iterdir() if p.is_dir()}==set('referentiel vocabulaire phonetique comprehension-orale expression-orale conversations lecture ecriture grammaire culture mini-lecons exercices evaluations remediation progression illustrations audio tests'.split())
print(f'PASS {len(competences)} repères, dont {len(core)} cœur oral/linguistique/culturel ; 30 thèmes et 30 paires, 5 périodes ; graphe sans cycle ni verrou avancé/extension, couverture des objectifs internes ; 17 dossiers.')
