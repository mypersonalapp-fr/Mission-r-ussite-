const assert=require('node:assert/strict'); global.window=global;
const paths={B:'phonetique/data.js',C:'vocabulaire/data-058c.js',D:'comprehension-orale/data-058d.js',E:'expression-orale/data-058e.js',F:'conversations/data-058f.js',G:'lecture/data-058g.js',H:'ecriture/data-058h.js',I:'grammaire/data-058i.js',J:'immersion/data-058j.js',K:'culture/data-058k.js'};
for(const [m,p] of Object.entries(paths)){const x=require('../'+p);global['MRANG058'+m+'_DATA']??=x}
const T=require('../immersion/tasks-058j.js'),D=require('../progression/data-058l.js'),A=require('../progression/assessments-058l.js'),V=require('../progression/advanced-058m.js'),W=require('../../monde/monde-anglophone.js');
const list=D.inventory(),report={school:0,advanced:0,pairedAdvanced:0,extensions:0,schoolLinks:0,periods:[],modules:{},totals:{lessonEntries:0,guided:0,autonomous:0,bankSituations:0,remedyStored:0},diagnostic:A.diagnosis.length,cumulative:0,cumulativeRemedies:0};
for(let p=1;p<=5;p++){report.periods.push({period:p,school:list.filter(c=>c.period===p&&c.track==='S').length,advanced:list.filter(c=>c.period===p&&c.track==='A').length});for(let b=0;b<3;b++){report.cumulative+=A.periodBank(p,b).length+V.bank(p,b).length;report.cumulativeRemedies+=A.remedy(p,b).length+V.remedy(p,b).length}}
const school=new Set(list.filter(c=>c.track==='S').map(c=>c.id)),advanced=list.filter(c=>c.track==='A');report.school=school.size;report.advanced=advanced.length;report.pairedAdvanced=advanced.filter(c=>!c.advancedOnly).length;report.extensions=advanced.filter(c=>c.advancedOnly).length;report.schoolLinks=new Set(advanced.flatMap(c=>c.pre)).size;assert.equal(report.schoolLinks,school.size);
for(const m of Object.keys(paths)){
 const raw=global['MRANG058'+m+'_DATA'],courses=Array.isArray(raw)?raw:raw.lessons||raw.courses;
 const r={school:0,advanced:0,lessonEntries:courses.length,guided:0,autonomous:0,bankSituations:0,remedyStored:0,observedLevels:0,exampleModels:0,audioTextFields:0};
 for(const c of courses){r[c.track==='S'?'school':'advanced']++;r.exampleModels+=(c.models||c.words||c.examples||[]).length+(c.example?1:0);
 if(m==='J'){r.autonomous+=raw.supportFor(c,'practice').length;r.remedyStored+=raw.supportFor(c,'remedy').length;for(let b=0;b<3;b++)r.bankSituations+=raw.supportFor(c,'test',b).length}
 else if(m==='K'){r.autonomous+=raw.getTasks(c,'practice',0).length;r.remedyStored+=raw.getTasks(c,'remedy',0).length;for(let b=0;b<3;b++)r.bankSituations+=raw.getTasks(c,'test',b).length}
 else{r.guided+=(c.guided||[]).length;r.autonomous+=(c.practice||c.autonomous||[]).length;r.bankSituations+=(c.banks||[]).flat().length;r.remedyStored+=(c.remedy||[]).length}
 if(m==='B'&&!c.banks||m==='E'||m==='F'||['H','I'].includes(m)&&c.objective===false)r.observedLevels++;
 }
 for(let k of Object.keys(report.totals))report.totals[k]+=r[k];
 report.modules[m]=r;
}
report.immersion={supports:MRANG058J_DATA.libraries.flat().length,stories:MRANG058J_DATA.libraries[2].length,adventures:MRANG058J_DATA.libraries[3].length,nursery:MRANG058J_DATA.libraries[0].length,songs:MRANG058J_DATA.libraries[1].length};report.culture={countries:W.codes.length,nations:W.nations.length};report.audio='Text-to-speech and existing original instrumentals; no claims about physical voice quality or number of stored audio recordings.';report.dynamicRemedy='B and C guided recovery reuses targeted existing items; not counted as new unique exercises.';
assert.equal(report.totals.lessonEntries,809);assert.equal(report.cumulative,300);console.log(JSON.stringify(report,null,2))
