import {geoArea,geoEquirectangular,geoOrthographic,geoPath} from 'd3-geo';
import fs from 'node:fs';import crypto from 'node:crypto';
const raw=fs.readFileSync(process.argv[2]||'land.geojson'),land=JSON.parse(raw);if(geoArea(land)<3||geoArea(land)>4)throw Error('Land polygon orientation');
const map=geoEquirectangular().scale(360/Math.PI).translate([360,180]).precision(.5),globe=lon=>geoOrthographic().rotate([-lon,-12]).scale(142).translate([150,150]).clipAngle(90).precision(.5);
const paths={map:geoPath(map).digits(1)(land),east:geoPath(globe(20)).digits(1)(land),west:geoPath(globe(-95)).digits(1)(land),source:'https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_land.geojson',sha256:crypto.createHash('sha256').update(raw).digest('hex')};process.stdout.write('/* Natural Earth 1:110m, domaine public. Projection équirectangulaire et orthographique. */\nwindow.MRGEO059_MAP=Object.freeze('+JSON.stringify(paths)+');\n');
