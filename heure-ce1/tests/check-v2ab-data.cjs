const A=require('node:assert/strict');
require('../clock.js');require('../cours.js');
const C=global.MRHEUREV2_CLOCK,D=global.MRHEUREV2_DATA;
A.equal(D.courses.length,8);
let n=0;
for(const c of D.courses){A(c.pages.length>=3);for(const [title,ex,tip,h,m,mode,target] of c.pages){A(title&&ex&&tip);A(h>=0&&h<24&&m>=0&&m<60);if(target!=null)A(target>=0&&target<1440);const s=C.svg(h*60+m,{mode});A.equal((s.match(/stroke-linecap="round"\/>/g)||[]).length,62);A(!C.svg(h*60+m,{hidden:true}).includes('Horloge analogique,'));n++}}
for(let t=0;t<1440;t++){let {h,m}=C.parts(t),a=C.angles(t);A.equal(h*60+m,t);A.equal(a.hour,h%12*30+m/2);A.equal(a.minute,m*6);A.equal(C.moveMinute(t,(m+1)%60),(t+1)%1440);A.equal(C.moveMinute(t,(m+59)%60),(t+1439)%1440)}
A.equal(C.format(0,true),'0 h 00');A.equal(C.format(0),'12 h 00');A.equal(C.format(720,true),'12 h 00');A.equal(C.format(1439,true),'23 h 59');A.equal(C.angles(11*60+45).hour,352.5);
console.log(n,'pages, 1440 heures/minutes exactes, 2880 franchissements, cadrans vérifiés');
