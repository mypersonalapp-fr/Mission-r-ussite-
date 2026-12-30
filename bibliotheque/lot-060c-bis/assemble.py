"""Generate browser bundle from full, individually reviewed manuscripts."""
import json
from pathlib import Path
p=Path(__file__).resolve().parent
books=[]
for name,ids in [('aventures',range(2,6)),('mysteres',range(6,11)),('animaux',range(11,16)),('contes',range(36,41))]:
    src=p/name/'books.json'
    group=json.loads(src.read_text())
    assert sorted(b['id'] for b in group)==[f'MR-LIV-{i:03d}' for i in ids],src
    for b in group:
        assert b['cover'] and b['illustrations'] and b['chapters'],b['id']
        for pic in [b['cover'],*b['illustrations']]:
            assert (p.parents[1]/pic['src']).is_file(),pic
        b['audioStatus']='browser-tts'
        b['audioNotes']='Narration des chapitres par les voix françaises de l’appareil ; pas de piste préenregistrée.'
    src.write_text(json.dumps(group,ensure_ascii=False,indent=2)+'\n')
    books.extend(group)
(p/'manuscrits.js').write_text('/* Manuscrits originaux 060C-BIS, statuts éditoriaux explicites. */\nwindow.MRBOOK060_MANUSCRIPTS=(window.MRBOOK060_MANUSCRIPTS||[]).concat('+json.dumps(books,ensure_ascii=False,separators=(',',':'))+');\n')
print(f'{len(books)} manuscrits regroupés (plus AV-001 séparé).')
