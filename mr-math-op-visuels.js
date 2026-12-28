(function(root){
'use strict';
const N=root.MRNumVisuals, places=['Unités','Dizaines','Centaines','Milliers'], colors=['u','d','c','m'];
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function trace(terms,operator='+'){
 if(!Array.isArray(terms)||terms.length<2||terms.length>3||!terms.every(n=>Number.isInteger(n)&&n>=0&&n<=1000)||!['+','-'].includes(operator)||operator==='-'&&terms.length!==2)throw RangeError('Deux ou trois termes entiers de 0 à 1 000 ; deux termes pour soustraire.');
 const result=operator==='+'?terms.reduce((s,v)=>s+v,0):terms[0]-terms[1];if(result<0||result>1000)throw RangeError('Résultat de 0 à 1 000 requis.');
 const width=Math.max(...terms.map(n=>String(n).length),String(result).length);
 const rows=terms.map(n=>Array.from({length:width},(_,i)=>Math.floor(n/10**i)%10));
 let carry=0,work=rows[0].slice(),steps=[],digits=[];
 for(let i=0;i<width;i++){
  const before=work.slice(),incoming=carry,exchanges=[];
  let total, digit;
  if(operator==='+'){total=rows.reduce((s,r)=>s+r[i],carry);digit=total%10;carry=Math.floor(total/10);}
  else{if(work[i]<rows[1][i]){let j=i+1;while(j<width&&work[j]===0)j++;if(j===width)throw Error('Échange impossible');while(j>i){work[j]--;work[j-1]+=10;exchanges.push({from:j,to:j-1,after:work.slice()});j--;}}total=work[i]-rows[1][i];digit=total;work[i]=digit;carry=0;}
  digits.push(digit);steps.push({index:i,before,after:work.slice(),incoming,carry,total,digit,exchanges,completed:digits.slice()});
 }
 return {terms:terms.slice(),operator,result,width,rows,steps};
}
const symbol=o=>o==='-'?'−':'+';
function methods(t){return ['columns','decompose',...(t.terms.length===2&&t.terms.every(n=>n<=60)&&Math.max(...t.terms,t.result)<=60?['objects']:[]),...(t.terms.length===2&&t.terms[1]<=100?['line']:[])];}
function jumpsFor(t){const b=t.terms[1],sign=t.operator==='+'?1:-1;return b<=20?Array(b).fill(sign):[...Array(Math.floor(b/10)).fill(sign*10),...Array(b%10).fill(sign)];}
function line(t,k){const a=t.terms[0],path=jumpsFor(t),lo=Math.min(a,t.result),hi=Math.max(a,t.result),min=Math.max(0,Math.floor(lo/10)*10-(t.terms[1]>20||lo===hi?10:0)),max=Math.min(1000,Math.ceil(hi/10)*10+(t.terms[1]>20||lo===hi?10:0)),span=max-min;const x=v=>18+324*(v-min)/span;let marks='',jumps='',current=a,labelStep=span>60?20:span>25?10:span>12?2:1;
 for(let v=min;v<=max;v++)marks+='<line x1="'+x(v)+'" y1="66" x2="'+x(v)+'" y2="'+(span>20&&v%10?72:77)+'" stroke="#526581"/>'+((v%labelStep===0||v===min||v===max)?'<text x="'+x(v)+'" y="93" font-size="'+(span>25?12:11)+'" text-anchor="middle">'+v+'</text>':'');
 for(let j=0;j<k;j++){let delta=path[j],f=x(current),to=x(current+delta),sign=Math.sign(delta);current+=delta;jumps+='<path data-jump="'+(j+1)+'" data-delta="'+delta+'" d="M'+f+' 65 Q'+((f+to)/2)+' 13 '+to+' 65" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="M'+(to-sign*3)+' 58 L'+to+' 65 L'+(to+sign*1)+' 58" fill="none" stroke="var(--accent)" stroke-width="1.5"/>'+((Math.abs(delta)===10||t.terms[1]<=20)?'<text x="'+((f+to)/2)+'" y="36" text-anchor="middle" font-size="9">'+(delta>0?'+':'−')+Math.abs(delta)+'</text>':'');}
 return '<svg class="op-line" viewBox="0 0 360 119" role="img" aria-label="Droite graduée, '+k+' déplacement(s), position '+current+'"><path d="M9 71 H351" stroke="#526581" stroke-width="2"/>'+marks+jumps+'<circle cx="'+x(current)+'" cy="71" r="5" fill="var(--accent)"/><text x="'+x(current)+'" y="111" text-anchor="middle" font-size="14" font-weight="bold">'+current+'</text></svg>';
}
function columns(t,k){let last=t.steps[k-1],r=t.rows;const row=(items,cls='',op='')=>'<tr class="'+cls+'"><th scope="row">'+op+'</th>'+Array.from({length:t.width},(_,j)=>{let i=t.width-1-j;return '<td class="op-'+colors[i]+'">'+(items[i]??'')+'</td>';}).join('')+'</tr>';
 let carry=Array(t.width).fill('');if(t.operator==='+')for(const s of t.steps.slice(0,k)){if(s.carry&&s.index+1<t.width)carry[s.index+1]=s.carry;}
 let old=r[0].slice();if(t.operator==='-'&&last){for(const step of t.steps.slice(0,k))if(step.exchanges.length){const changed=step.exchanges.at(-1).after;for(let i=step.index;i<t.width;i++)old[i]=changed[i];}}
 return '<table class="op-columns"><thead><tr><th></th>'+Array.from({length:t.width},(_,j)=>'<th class="op-'+colors[t.width-1-j]+'">'+['U','D','C','M'][t.width-1-j]+'</th>').join('')+'</tr></thead><tbody>'+row(carry,'op-carry','')+row(old,'','')+r.slice(1).map((a,i)=>row(a,'',i===0||t.operator==='+'?symbol(t.operator):'')).join('')+row(last?last.completed:[],'op-result','=')+'</tbody></table>';
}
function blocksRaw(arr){return '<div class="mn-bt">'+arr.map((d,i)=>d?'<div class="mn-block-group mn-group-'+colors[i]+'"><span class="mn-group-label">'+places[i]+'</span><div class="mn-pieces">'+Array.from({length:d},()=>N.block(colors[i])).join('')+'</div></div>':'').reverse().join('')+'</div>';}
function decompose(t,k){const initial=t.terms.map(n=>'<div class="op-tray"><b>'+n+'</b><p>'+N.decompose(n)+'</p>'+N.baseTen(n)+'</div>').join('');let steps=t.steps.slice(0,k).map(s=>'<div class="op-step"><b>'+places[s.index]+'</b><p>'+esc(explanation(t,s))+'</p>'+(s.exchanges.length?blocksRaw(s.exchanges.at(-1).after):'')+'</div>').join('');return '<div class="op-parts">'+initial+'</div>'+steps;}
function explanation(t,s){if(t.operator==='+')return t.rows.map(r=>r[s.index]).join(' + ')+(s.incoming?' + '+s.incoming+' (retenue)':'')+' = '+s.total+'. '+s.digit+' à écrire'+(s.carry?' ; '+s.carry+' à reporter dans la colonne suivante.':'.');
 return (s.exchanges.length?s.exchanges.map(e=>'1 '+places[e.from].slice(0,-1).toLowerCase()+' = 10 '+places[e.to].toLowerCase()).join(' ; ')+'. ':'')+(s.exchanges.length?s.exchanges.at(-1).after[s.index]:s.before[s.index])+' − '+t.rows[1][s.index]+' = '+s.digit+'.';
}
function mount(host,opt={}){
 const t=trace(opt.terms||[47,28],opt.operator||'+'),theme=N.themes[opt.theme]?opt.theme:'earth',available=methods(t);let method=available.includes(opt.method)?opt.method:available[0],k=0,removed=[],done=false,feedback='',answer='',mode=opt.mode==='assessment'?'assessment':'guided';const names={columns:'Opération posée',decompose:'Décomposer en blocs',objects:'Réunir / retirer',line:'Droite graduée'};
 host.classList.add('mrnum','mrop');host.dataset.theme=theme;
 function render(focus){let visual='',prompt='',action='';
  if(method==='objects'){
   if(t.operator==='+'){visual='<div class="op-parts"><div class="op-tray"><b>Premier panier</b>'+N.collection(t.terms[0],theme)+'</div><div class="op-tray"><b>Second panier</b>'+N.collection(t.terms[1],theme)+'</div></div>';if(k)visual='<div class="op-tray"><b>Panier réuni</b>'+N.collection(t.result,theme)+'</div>';else action='<button data-action="next">Réunir les deux paniers</button>';}
   else{visual='<div class="op-tray"><b>Retire '+t.terms[1]+' '+N.themes[theme].noun+'</b>'+N.collection(t.terms[0],theme,{selectable:true})+'<p>'+removed.length+' objet(s) retiré(s)</p></div>';prompt=removed.length===t.terms[1]?'Compte les objets qui restent.':'Touche les objets à retirer.';}
  }else if(method==='line'){visual=line(t,k);const path=jumpsFor(t);if(k<path.length)action=mode==='assessment'&&opt.requireSteps?[-10,-1,1,10].map(d=>'<button data-line-delta="'+d+'">Saut '+(d>0?'+':'−')+Math.abs(d)+'</button>').join(''):'<button data-action="next">Faire un saut '+(path[k]>0?'+':'−')+Math.abs(path[k])+'</button>';prompt=k+' saut(s) effectué(s).';}
  else{visual=method==='columns'?columns(t,k):decompose(t,k);if(k<t.width){const s=t.steps[k];prompt='Travaille les '+places[k].toLowerCase()+'.';if(mode==='guided')action='<button data-action="next">Voir cette étape</button>';else action='<label>Chiffre à écrire <input data-step inputmode="numeric" maxlength="1"></label>'+(opt.requireSteps?(t.operator==='+'?'<label>Retenue (0 si aucune)<input data-carry inputmode="numeric" maxlength="1"></label>':'<label>Échanges (0 si aucun)<input data-exchanges inputmode="numeric" maxlength="1"></label>'):'')+'<button data-action="step">Vérifier cette colonne</button>';}if(k&&method==='columns')visual+='<div class="op-step"><b>'+places[k-1]+'</b><p>'+esc(explanation(t,t.steps[k-1]))+'</p></div>';}
  if(mode==='assessment'&&method==='objects'&&t.operator==='+'&&!opt.requireSteps)action=''; // counting collections remains possible
  host.innerHTML='<header class="op-hero"><small>'+N.themes[theme].icon+' Mission calcul</small><h2>'+t.terms.join(' '+symbol(t.operator)+' ')+' = ?</h2><p>Choisis une méthode pour comprendre.</p></header><div class="op-methods" role="group" aria-label="Méthodes">'+(opt.lockMethod?[method]:available).map(m=>'<button data-method="'+m+'" aria-pressed="'+(m===method)+'">'+names[m]+'</button>').join('')+'</div><div class="op-visual">'+visual+'</div><p class="op-prompt">'+esc(prompt)+'</p><div class="op-actions">'+action+'</div><form class="op-answer"><label>Ton résultat <input name="result" inputmode="numeric" autocomplete="off" value="'+esc(answer)+'" '+(done?'disabled':'')+'></label><button type="submit" '+(done?'disabled':'')+'>Vérifier</button></form><p role="status" class="op-feedback">'+esc(feedback)+'</p><button data-action="reset" class="op-reset">Recommencer</button>';
  if(method==='objects'&&t.operator==='-')host.querySelectorAll('[data-object]').forEach(el=>{if(removed.includes(+el.dataset.object)){el.classList.add('op-removed');el.setAttribute('aria-pressed','true');}});
  if(focus){let el=host.querySelector(focus);if(el)el.focus();}
 }
 host.onclick=e=>{const el=e.target.closest('button');if(!el)return;const current=host.querySelector('[name=result]');if(current)answer=current.value;if(el.dataset.method){method=el.dataset.method;k=0;removed=[];feedback='';render('[data-method="'+method+'"]');return;}
 if(el.hasAttribute('data-object')&&method==='objects'&&t.operator==='-'){let i=+el.dataset.object;if(removed.includes(i))removed=removed.filter(v=>v!==i);else if(removed.length<t.terms[1])removed.push(i);else{feedback='Tu as déjà retiré le nombre demandé.';}render('[data-object="'+i+'"]');return;}
 if(el.hasAttribute('data-line-delta')&&method==='line'){const d=+el.dataset.lineDelta,expected=jumpsFor(t)[k];if(d===expected){k++;feedback='Saut correct.';}else{const errorType=Math.sign(d)!==Math.sign(expected)?'direction':'calculation';feedback=errorType==='direction'?'Vérifie le sens du déplacement.':'Vérifie la longueur du saut.';opt.onResult?.({answer:null,correct:false,completed:false,method,errorType,stage:'step'});}render('[data-line-delta="'+d+'"]');return;}
 if(el.dataset.action==='next'){k++;feedback='';render('[data-action=next]');}
 if(el.dataset.action==='step'){let v=host.querySelector('[data-step]').value,s=t.steps[k],errorType=null,c=host.querySelector('[data-carry]'),x=host.querySelector('[data-exchanges]');
 if(!/^\d$/.test(v)||+v!==s.digit)errorType='calculation';
 else if(c&&(!/^\d$/.test(c.value)||+c.value!==s.carry))errorType='carry';
 else if(x&&(!/^\d$/.test(x.value)||+x.value!==s.exchanges.length))errorType='exchange';
 if(!errorType){k++;feedback='Colonne correcte.';}else{feedback=errorType==='carry'?'Vérifie la retenue à reporter.':errorType==='exchange'?'Vérifie combien d’échanges sont nécessaires.':'Recompte dans cette colonne et vérifie les retenues ou les échanges.';opt.onResult?.({answer:null,correct:false,completed:false,method,errorType,stage:'step'});}render('[data-step]');}
 if(el.dataset.action==='reset'){k=0;removed=[];done=false;answer='';feedback='';render('[data-method="'+method+'"]');}};
 host.onsubmit=e=>{e.preventDefault();if(done)return;answer=host.querySelector('[name=result]').value.trim();
 const complete=method==='columns'||method==='decompose'?k===t.width:method==='line'?k===jumpsFor(t).length:t.operator==='+'?k===1:removed.length===t.terms[1];
 if(opt.requireSteps&&!complete){feedback='Termine toutes les étapes de cette méthode avant de vérifier ton résultat.';render('[name=result]');return;}
 if(/^\d+$/.test(answer)&&+answer===t.result){done=true;feedback='Bravo ! Ton résultat est correct.';opt.onResult?.({answer:+answer,correct:true,result:t.result,method,completed:true,errorType:null,stage:'final'});}else{feedback=method==='columns'?'Vérifie l’alignement et les retenues, en commençant par les unités.':method==='line'?'Vérifie le sens du déplacement et le nombre de sauts.':method==='objects'?'Recompte les objets restants ou réunis.':'Reprends les dizaines et les unités, puis réunis-les.';opt.onResult?.({answer:/^\d+$/.test(answer)?+answer:null,correct:false,method,completed:false,errorType:method==='columns'?'calculation':method,stage:'final'});}render('[name=result]');};
 render();return {destroy(){host.onclick=null;host.onsubmit=null;host.innerHTML='';},trace:t};
}
function render(terms,operator,method,theme='earth',opts={}){
 const t=trace(terms,operator),k=opts.solution?t.width:0;
 if(!methods(t).includes(method))return '';
 let html=method==='columns'?columns(t,k):method==='decompose'?decompose(t,k):method==='line'?line(t,opts.solution?jumpsFor(t).length:0):'<div class="op-parts">'+t.terms.map((n,i)=>'<div class="op-tray"><b>'+ (i===0?'Départ':operator==='+'?'À ajouter':'À retirer')+'</b>'+N.collection(n,theme)+'</div>').join('')+'</div>';
 if(opts.solution&&method==='columns')html+=t.steps.map(s=>'<p>'+esc(explanation(t,s))+'</p>').join('');
 if(opts.solution)html+='<p class="op-feedback">'+terms.join(' '+symbol(operator)+' ')+' = '+t.result+'</p>';
 return '<div class="mrnum mrop" data-theme="'+esc(theme)+'">'+html+'</div>';
}
root.MRMathOpVisuals=Object.freeze({trace,methods,mount,line,columns,decompose,render,jumpsFor});
})(typeof window!=='undefined'?window:globalThis);
