/* 059I — Une vue du passeport existant. Les acquis géographiques sont dérivés,
   sans copie, migration ou écriture dans mr-world-passport-v1. */
(function(root){'use strict';
const BK='mr-geo-ce1-059b-v1',CK='mr-geo-ce1-059c-v1',GK='mr-geo-ce1-059g-v1',PK='mr-world-passport-v1';
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const own=(o,k)=>Object.prototype.hasOwnProperty.call(obj(o),k)?o[k]:undefined;
const at=(o,...ks)=>ks.reduce((p,k)=>own(p,k),o);
const yes=(o,...ks)=>at(o,...ks)===true;
const mastered=(b,id,track)=>{const n=at(b,'groups',id,track,'best');return Number.isInteger(n)&&n>=9&&n<=10};
function related(state,key,module,code){const s=obj(state[key]);return (module?.visits||[]).filter(v=>v.codes.includes(code)&&yes(s,'visits',v.id)).map(v=>({id:v.id,title:v.title}))}
function country(state,code){
 const group=(root.MRGEO059B_GROUPS||[]).find(g=>g.codes.includes(code));
 if(!group)return null;
 const b=obj(state?.[BK]),legacy=obj(at(state,PK,'countries',code)),e=obj(at(b,'evidence',code));
 const map=e.map===true,region=e.region===true,capital=e.capital===true,reverse=e.reverse===true;
 const schoolGroup=mastered(b,group.id,'S'),advancedGroup=mastered(b,group.id,'A'),school=schoolGroup&&map&&region,advanced=school&&advancedGroup&&capital&&reverse;
 return {code,discovered:yes(b,'visits',code),school,advanced,map,region,capital,reverse,schoolGroup,advancedGroup,groupId:group.id,
  flag:legacy.flag===true,english:{S:legacy.english?.S===true,A:legacy.english?.A===true},
  cultures:related(state||{},CK,root.MRGEO059C_DATA,code),monuments:related(state||{},GK,root.MRGEO059G_DATA,code)};
}
function stats(state){const codes=(root.MRGEO059B_GROUPS||[]).flatMap(g=>g.codes),rows=Array.from(new Set(codes),c=>country(state,c));return {total:rows.length,discovered:rows.filter(r=>r.discovered).length,school:rows.filter(r=>r.school).length,advanced:rows.filter(r=>r.advanced).length}}
root.MRGEO059I_EVIDENCE=Object.freeze({country,stats});
})(typeof window==='undefined'?globalThis:window);
