/* Browser-only test driver. Reads fixture content to select UI answers. Never writes save/localStorage or calls validation functions. */
(()=>{
const D=window.MRANG058L_DATA,inv=D.inventory(),$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pause=()=>new Promise(r=>setTimeout(r,0));
let actions=0,questions=0;
function click(s,optional=false){let e=typeof s==='string'?$(s):s;if(!e&&optional)return false;if(!e||e.disabled||e.hidden)throw Error('Unavailable control '+s+' '+document.querySelector('main h1')?.textContent);e.click();actions++;return true}
const sel=(a,v)=>'['+a+'="'+CSS.escape(String(v))+'"]';
function value(s,v){let e=typeof s==='string'?$(s):s;if(!e||e.disabled)throw Error('Unavailable input '+s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));actions++}
function check(s){let e=typeof s==='string'?$(s):s;if(!e.checked)click(e)}
function adult(s){let e=$(s);if(e){let d=e.closest('details');if(d&&!d.open)click(d.querySelector('summary'));click(e)}}
function options(attr,ans){click(sel(attr,ans))}
function wrongOption(q,correct=q.correct){return (correct+1)%q.options.length}
function data(c){let a=window['MRANG058'+c.module+'_DATA'];return (Array.isArray(a)?a:a.lessons||a.courses).find(x=>x.id===c.id)}
let lastGroup=null;
function open(c){const group=c.period+':'+c.module+':'+c.track;if(group===lastGroup){if(!D.eligible(save,c,inv)||!window['MRANG058'+c.module].openCourse(c.id,()=>MRANG058L.open()))throw Error('Course non accessible '+c.id);return}lastGroup=group;
 // Actual annual screen navigation; every course must be reachable by its rendered button.
 window.MRANG058L.open();click('#l-periods');if(c.track==='A')click('#l-advanced');click('#l-p'+c.period);click('#l-dom'+c.module);
 let s=sel('data-course',c.id),n=0;while(!$(s)&&n++<100)click('#l-next');click(s);
}
function attestation(prefix,wrong=false){for(const e of all('[data-dim]'))value(e,wrong&&e.dataset.dim==='2'?'review':'observed');check('#'+prefix+'-confirm');value('#'+prefix+'-outcome',wrong?'review':'achieved');click(prefix==='e'?'#e-next':'#f-observe-next')}
async function audioD(){click('#d-play');for(let i=0;i<100;i++){if($('#d-status')?.textContent.includes('Écoute terminée.'))return;await pause()}throw Error('Audio D non terminé: '+$('#d-status')?.textContent)}
async function solve(c,q,wrong=false,phase='test'){questions++;
 let m=c.module;
 if(m==='B'){adult(phase==='remedy'?'#ang-rem-adult':'#ang-adultread');options(phase==='remedy'?'data-rem-answer':'data-answer',wrong?wrongOption(q):q.correct);if(phase==='remedy')click('#ang-rem-continue');return}
 if(m==='C'){adult('#vc-adult-q');options('data-answer',wrong?wrongOption(q):q.correct);if(phase!=='test')click('#vc-continue');return}
 if(m==='D'){await audioD();let t=q.task,a=t.answer;
  if(t.kind==='count'){value('#d-number',wrong?Number(a)+1:a);click('#d-ok')}
  else if(t.kind==='place'){let v=wrong?(a===0?1:0):a;options('data-cell',v);click('#d-ok')}
  else if(t.kind==='move'){for(let v of a)options('data-move',v);click('#d-ok')}
  else if(t.kind==='draw'){let u=t.opts.findIndex(x=>x.en===a.shape),v=t.colors.findIndex(x=>x.en===a.colour);options('data-shape',wrong?(u+1)%t.opts.length:u);options('data-colour',v);click('#d-ok')}
  else if(Array.isArray(a)){let seq=wrong&&a.length>1?[...a].reverse():a;for(let v of seq)options('data-answer',v);click('#d-ok')}
  else options('data-answer',wrong?(a+1)%t.opts.length:a);
  if(phase!=='test')click('#d-next');return;
 }
 if(m==='E'){adult('#e-adultread');click('#e-spoken');if(phase==='test')attestation('e',wrong);else click('#e-next');return}
 if(m==='F'){let count=0;while($('#f-spoken')&&count++<15){adult('#f-adultread');click('#f-spoken');options('data-intent',0)}adult('#f-adultread');click('#f-complete');if(phase==='test')attestation('f',wrong);return}
 if(m==='G'){options('data-answer',wrong?(q.options.indexOf(q.answer)+1)%q.options.length:q.options.indexOf(q.answer));click('#g-check');click('#g-next');return}
 if(m==='H'){if($('#h-hide'))click('#h-hide');adult('#h-adult-listen');value('#h-text',q.mode==='free'?(q.model||'I am a curious explorer.'):wrong?'wrong':q.answer);click('#h-check');
  for(let e of all('[data-review]'))check(e);if(q.mode==='free'&&phase==='test'){for(let e of all('[data-criterion]'))value(e,wrong?'review':'yes');check('#h-attest')}click('#h-next');return}
 if(m==='I'){if(['choice','move'].includes(q.mode)){let i=q.choices.indexOf(q.answer);options('data-choice',wrong?(i+1)%q.choices.length:i)}
  else if(q.mode==='order'){let used=new Set;let tokens=q.answer.match(/[^\s]+/g)||[];let inds=[];for(let t of tokens){let i=q.choices.findIndex((v,i)=>!used.has(i)&&v===t);if(i<0){inds=[];break}inds.push(i);used.add(i)}
    if(inds.length!==q.choices.length){used.clear();inds=[];let remaining=q.answer;while(remaining.length){let i=q.choices.findIndex((v,i)=>!used.has(i)&&remaining.startsWith(v)&&(!remaining[v.length]||/[\s.!?,;:]/.test(remaining[v.length])));if(i<0)break;inds.push(i);used.add(i);remaining=remaining.slice(q.choices[i].length).trimStart()}if(inds.length!==q.choices.length)throw Error('Could not reconstruct '+q.answer+' '+JSON.stringify(q.choices))}
    for(let i of wrong?inds.reverse():inds)options('data-tok',i)
  }else value('#i-answer',q.mode==='free'?(q.model||'I have a new idea.'):wrong?'wrong':q.answer);
  click('#i-check');if(q.mode==='free'&&phase==='test'){for(let e of all('[data-i-criterion]'))value(e,wrong?'review':'yes');check('#i-attest')}click('#i-next');return}
 if(m==='J'){adult('#j-adultread');
  if(q.type==='branch'){options('data-j-answer',q.choices[0]);options('data-j-route',0);adult('#j-adultread');options('data-j-answer',q.routes[0].choices[0]);if(c.track==='A'){adult('#j-adultread');options('data-j-answer',q.choices[0]+' → '+q.routes[0].choices[0])}}
  else if(q.type==='beat'||q.type==='order'){for(let v of q.type==='beat'?q.pattern:q.events)options('data-j-sequence',v);click('#j-check')}
  else if(['observe','creative','dialogue'].includes(q.type)){if(q.type==='dialogue'){for(let i=0;i<2;i++){if(i)adult('#j-adultread');click('#j-spoken')}}
    if($('#j-create'))value('#j-create',q.model||'A fox found a red bag.');if($('#j-adult-confirm')){check('#j-adult-confirm');click(wrong?'#j-adult-no':'#j-adult-yes')}else click('#j-tried')}
  else options('data-j-answer',q.options[wrong?1:0]);click('#j-continue');return}
 if(m==='K'){adult('#k-adult-read');if(q.type==='observe'){if($('#k-writing'))value('#k-writing','I can explore the world.');if($('#k-confirm')){check('#k-confirm');click(wrong?'#k-no':'#k-yes')}else click('#k-tried')}
  else if(q.type==='text'){value('#k-answer-text',wrong?'wrong':q.accepted[0]);click('#k-text-check')}
  else options('data-k-answer',wrong?q.options.find(v=>v!==q.answer):q.answer);click('#k-continue');return}
 throw Error('unknown '+m)
}
function listFor(c,r,phase,bank){if(c.module==='K')return MRANG058K_DATA.getTasks(r,phase,bank);if(c.module==='J')return MRANG058J_DATA.supportFor(r,phase,bank).map(v=>MRANG058J_TASKS.taskFor(r,v));if(phase==='test')return r.banks[bank];return r[phase]}
const startSel={B:'#ang-start',C:'#vc-test',D:'#d-test',E:'#e-test',F:'#f-test',G:'#g-test',H:'#h-test',I:'#i-test',J:'#j-test',K:'#k-test'};
const ret={B:'#ang-next',C:'#vc-return',D:'#d-return',E:'#e-return',F:'#f-return',G:'#g-return',H:'#h-return',I:'#i-return',J:'#j-return',K:'#k-return'};
async function testLevel(c,profile,fail=false){let r=data(c),old=D.progress(save,c),count=actions,qs=questions;
 if(old.mastered)return {skip:true};
 open(c);
 if(c.module==='B'&&!r.banks){click('#ang-oral');click('#ang-spoken');check('#ang-confirm');click('#ang-master')}
 else{
  if(c.module==='K'&&r.kind==='country'){click('#k-discover');for(let i=0;i<6;i++)click('#k-disc-next');click('#k-practice');for(const q of listFor(c,r,'practice',0))await solve(c,q,false,'practice');click('#k-return')}
  click(startSel[c.module]);let bank=0,items=listFor(c,r,'test',bank);
  for(let i=0;i<items.length;i++)await solve(c,items[i],fail&&(i<Math.ceil(items.length*.3)),'test');
  if(!D.progress(save,c).mastered && fail){click(ret[c.module]);
   if(c.module==='B'){click('#ang-start');let e=D.progress(save,c),mist=e.missed.map(i=>r.banks[bank][i]);for(let i=0;i<5;i++)await solve(c,mist[i%mist.length],false,'remedy')}
   else if(c.module==='C'){click('#vc-test');let p=D.progress(save,c),targets=new Set(p.missedWords||[]),pool=r.guided.concat(r.autonomous),items=[...pool.filter(q=>targets.has(q.word)),...pool.filter(q=>!targets.has(q.word))].slice(0,5);for(let q of items)await solve(c,q,false,'remedy');click('#vc-return')}else {let s='#'+c.module.toLowerCase()+'-remedy';click(s);for(let q of listFor(c,r,'remedy',bank))await solve(c,q,false,'remedy');click(ret[c.module])}
   click(startSel[c.module]);bank=1;for(let q of listFor(c,r,'test',bank))await solve(c,q,false,'test');
  }
 }
 if(!D.progress(save,c).mastered)throw Error('Non maîtrisé '+c.id+' '+JSON.stringify(D.progress(save,c)).slice(0,500));
 return {id:c.id,actions:actions-count,questions:questions-qs,history:(D.progress(save,c).history||[]).length,mastered:true}
}
async function assessment(kind,period,track,fail){window.MRANG058L.open();if(kind==='diag'){click('#l-diag');click('#l-diagnose')}else{click('#l-checks');if(track==='A')click('#l-advanced');click('#l-check'+period);click('#l-test')}
 for(let safety=0;safety<150;safety++){let a=save[MRANG058L.key].assessment;if(!a)break;let q=(a.kind==='diag'?MRANG058L_ASSESS.diagnosis:a.track==='A'?(a.kind==='remedy'?MRANG058M_ADV.remedy(a.period,a.bank):MRANG058M_ADV.bank(a.period,a.bank)):(a.kind==='remedy'?MRANG058L_ASSESS.remedy(a.period,a.bank):MRANG058L_ASSESS.periodBank(a.period,a.bank)))[a.index];adult('#l-adultread');let wrong=a.kind==='diag'?typeof fail==='string'&&(a.index%(fail==='A'?2:fail==='B'?5:13)===0):!!fail&&a.kind!=='remedy'&&a.index<3;if(q.type==='observe'){check('#l-observed');click(wrong?'#l-no':'#l-yes')}else if(q.type==='order'){let v=[...q.words.keys()];for(let x of wrong?v.reverse():v)options('data-word',x);click('#l-ordercheck')}else options('data-answer',wrong?(q.options.indexOf(q.answer)+1)%q.options.length:q.options.indexOf(q.answer));questions++}
 return kind==='diag'?save[MRANG058L.key].diagnostic:(track==='A'?save[MRANG058L.key].advancedChecks:save[MRANG058L.key].checks)[period]
}
window.MR058N_UI={testLevel,assessment,open,solve,click,listFor,data,inventory:inv,counts:()=>({actions,questions})};
})();
