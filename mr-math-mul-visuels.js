(function(root){
'use strict';
const themes={earth:{title:'Terre & étoiles',noun:'pommes',icon:'✦',object:'apple',container:'sac'},galaxy:{title:'Galaxie',noun:'étoiles',icon:'✧',object:'star',container:'capsule'},islands:{title:'Îles',noun:'coquillages',icon:'⛵',object:'shell',container:'panier'},plane:{title:'Avion',noun:'colis',icon:'✈',object:'box',container:'soute'}};
const methods={groups:'Construire les groupes',addition:'Addition répétée',array:'Rangées de cubes',line:'Droite graduée',decompose:'Décomposer',zeroone:'Multiplier par 0 ou 1',missing:'Facteur manquant',compare:'Comparer les produits',table:'Construire une table',written:'Multiplication posée (facultatif)'};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const number=(n,max=100)=>Number.isInteger(n)&&n>=0&&n<=max;
function trace(a,b){if(!number(a,10)||!number(b,100))throw RangeError('Nombre de groupes entre 0 et 10 ; quantité par groupe entre 0 et 100.');return {a,b,result:a*b,addition:Array(a).fill(b),positions:Array.from({length:a+1},(_,i)=>i*b),tens:b-b%10,units:b%10};}
const tableOrder=Object.freeze([2,5,10,3,4,6,7,8,9]);
function piece(type='apple',extra=''){
 const art={apple:'<path d="M17 11C5 5 1 17 6 27c4 8 9 10 14 6 5 4 11 2 15-6 5-10 1-22-12-16z" fill="#e45b63"/><path d="M20 12Q18 4 24 2" fill="none" stroke="#714b3e" stroke-width="2.7"/><path d="M20 9q8-11 13-5-3 7-13 5" fill="#64a66d"/><path d="M11 16q-5 5-2 10" fill="none" stroke="#ffd0ce" stroke-width="3" stroke-linecap="round"/>',star:'<path d="M20 2l6 12 13 2-9 10 2 13-12-6-12 6 2-13-9-10 13-2z" fill="#ffc85b" stroke="#da9840" stroke-width="1"/><path d="M19 8l-5 11-7 1 7 6" fill="none" stroke="#fff1ba" stroke-width="2.5" stroke-linecap="round"/>',shell:'<path d="M5 26C-3 9 13 3 20 9 28 3 42 11 35 26L25 35H15z" fill="#f3a5a2" stroke="#d77d87" stroke-width="1"/><path d="M12 14l5 16m3-19v19m8-16-5 16" stroke="#fff0df" stroke-width="2" fill="none" stroke-linecap="round"/>',box:'<path d="M20 3 36 11 20 20 4 11z" fill="#f8ce90"/><path d="M4 11 20 20v17L4 28z" fill="#ca8b69"/><path d="M20 20 36 11v17l-16 9z" fill="#e8aa73"/><path d="M12 7l16 9v8" stroke="#fff0cc" stroke-width="4" fill="none"/>',cube:'<path d="M20 3 36 11 20 20 4 11z" fill="#b8d5fa"/><path d="M4 11 20 20v17L4 28z" fill="#719bd2"/><path d="M20 20 36 11v17l-16 9z" fill="#8bb4e9"/>'};
 return '<svg class="mm-piece" data-object="'+type+'" '+extra+' viewBox="0 0 40 40" aria-hidden="true">'+art[type]+'</svg>';
}
function array(n,q){return '<div class="mm-array" role="img" aria-label="'+n+' rangées de '+q+' cubes">'+Array.from({length:n},(_,i)=>'<div class="mm-row" data-row="'+i+'">'+Array.from({length:q},(_,j)=>piece('cube','data-column="'+j+'"')).join('')+'</div>').join('')+'</div>';}
function line(t,n){const limit=Math.max(3,t.result+t.b),w=Math.max(340,limit*24),x=v=>24+(w-48)*v/limit;let ticks='',arcs='';for(let i=0;i<=limit;i++){let major=(limit<=24||i%Math.max(1,t.b)===0);ticks+='<line x1="'+x(i)+'" y1="66" x2="'+x(i)+'" y2="'+(major?78:72)+'"/>'+(major?'<text x="'+x(i)+'" y="95">'+i+'</text>':'');}for(let j=0;j<n;j++){let v=j*t.b,u=v+t.b;arcs+='<path data-jump="'+(j+1)+'" data-delta="'+t.b+'" d="M'+x(v)+' 64 Q'+((x(v)+x(u))/2)+' 10 '+x(u)+' 64" class="mm-arc"/><text x="'+((x(v)+x(u))/2)+'" y="39">+'+t.b+'</text>';}
return '<div class="mm-line-wrap"><svg class="mm-line" style="min-width:'+(limit<=20?0:Math.min(w,800))+'px" viewBox="0 0 '+w+' 104" role="img" aria-label="'+n+' sauts de '+t.b+' effectués"><path d="M10 72H'+(w-10)+'"/>'+ticks+arcs+'<circle cx="'+x(n*t.b)+'" cy="72" r="5" class="mm-dot"/></svg></div>';}
function render(a,b,method='groups',theme='earth',opts={}){
 const t=trace(a,b),key=theme==='island'?'islands':themes[theme]?theme:'earth',T=themes[key];let visual='';
 if(method==='array')visual=array(a,b);
 else if(method==='line'&&b>0&&t.result<=100)visual=line(t,opts.solution?a:0);
 else if(method==='decompose'||method==='written')visual='<p>'+b+' = '+t.tens+' + '+t.units+'</p><p>'+a+' × '+t.tens+' + '+a+' × '+t.units+'</p>';
 else visual='<div class="mm-groups">'+Array.from({length:a},(_,i)=>'<section class="mm-group" data-container="'+T.container+'" data-group="'+i+'"><strong>'+T.container+' '+(i+1)+'</strong><div class="mm-pieces">'+Array.from({length:b},()=>piece(T.object)).join('')+(b===0?'<span class="mm-empty">Vide</span>':'')+'</div></section>').join('')+'</div>';
 if(opts.solution)visual+='<p class="mm-equation">'+(a?t.addition.join(' + ')+' = ':'')+a+' × '+b+' = '+t.result+'</p>';
 return '<div class="mrmul" data-theme="'+key+'" lang="fr">'+visual+'</div>';
}
function mount(host,opt={}){
 const method=methods[opt.method]?opt.method:'groups',theme=opt.theme==='island'?'islands':themes[opt.theme]?opt.theme:'earth',T=themes[theme],mode=opt.mode==='assessment'?'assessment':'guided';
 let t=trace(opt.a??5,opt.b??6),comparison=trace(opt.c??4,opt.d??7),g=[],n=0,inverted=false,split=false,done=false,answer='',feedback='',rows=[],partialT='',partialU='',current=1,lastGroupAction=0,target=opt.missing==='quantity'?'quantity':'groups';
 if(method==='table'){if(!tableOrder.includes(t.b))throw RangeError('Table non prévue');t=trace(1,t.b);}
 if(['groups','addition','array','zeroone','missing','compare','table'].includes(method)&&t.b>20)throw RangeError('Pour manipuler, 20 objets maximum par groupe.');
 if(method==='line'&&(t.b===0||t.result>100))throw RangeError('Droite : saut positif et produit au maximum 100.');
 if(method==='missing'&&(t.a===0||t.b===0))throw RangeError('Facteurs positifs nécessaires pour déterminer le facteur manquant.');
 if(method==='compare'&&comparison.b>20)throw RangeError('20 objets maximum par groupe comparé.');
 if(method==='array'&&(t.a===0||t.b===0))throw RangeError('Rangées : dimensions positives.');
 host.classList.add('mrmul');host.dataset.theme=theme;
 const status=(errorType=null,complete=false,stage='final')=>opt.onResult?.({answer:method==='compare'?(answer||null):/^\d+$/.test(answer)?Number(answer):null,correct:!errorType,completed:complete,method,errorType,stage});
 const button=(act,txt,disabled=false,extra='')=>'<button type="button" data-action="'+act+'" '+(disabled?'disabled':'')+' '+extra+'>'+txt+'</button>';
 function groupsView(items,type=T.object,container=T.container,controls=true){return '<div class="mm-groups">'+items.map((q,i)=>'<section class="mm-group" data-container="'+esc(container)+'" data-group="'+i+'"><strong>'+esc(container.charAt(0).toUpperCase()+container.slice(1))+' '+(i+1)+'</strong><div class="mm-pieces">'+Array.from({length:q},()=>['ten','unit'].includes(type)?(root.MRNumVisuals?.block(type==='ten'?'d':'u')||piece('cube')):piece(type)).join('')+(q===0?'<span class="mm-empty">Vide</span>':'')+'</div>'+(controls&&!done?'<div class="mm-group-controls">'+button('add','+1',done||q>=Math.min(t.b+3,23),'data-i="'+i+'" aria-label="Ajouter un objet au groupe '+(i+1)+'"')+button('remove','−1',done||q===0,'data-i="'+i+'" aria-label="Retirer un objet du groupe '+(i+1)+'"')+button('delete','×',done,'data-i="'+i+'" aria-label="Supprimer le groupe '+(i+1)+'"')+'</div>':'')+'</section>').join('')+'</div>';}
 function required(){if(method==='table')return current;return t.a;}
 function built(){if(['groups','addition','zeroone','table'].includes(method))return g.length===required()&&g.every(v=>v===t.b);if(method==='array'||method==='line')return n===t.a;if(method==='decompose'||method==='written')return split;return true;}
 function equation(show=false){return (method==='array'&&inverted?t.b+' × '+t.a:t.a+' × '+t.b)+' = '+(show?t.result:'?');}
 function groupDiagnostic(){if(g.length!==required())return 'groups';if(g.some(q=>q!==t.b))return 'quantity';return null;}
 const messages={groups:'Vérifie le nombre de groupes. Chaque contenant représente un groupe.',quantity:'Vérifie la quantité dans chaque groupe. Ils doivent tous contenir autant d’objets.',product:'Recompte tous les objets ou additionne les quantités de chaque groupe.',steps:'Termine d’abord la manipulation.',factor:'Vérifie le facteur manquant : nombre de groupes ou quantité dans un groupe ?',partial:'Vérifie séparément le produit des dizaines et celui des unités.',comparison:'Compare le total des deux collections, pas seulement leurs facteurs.'};
 function render(focus){
 let visual='',action='',prompt='',heading=equation(done&&method!=='table'),solution='',form=true;
 if(['groups','addition','zeroone','table'].includes(method)){
 const count=required();heading=count+' × '+t.b+' = '+(done?count*t.b:'?');
 prompt='Construis '+count+' groupe'+(count!==1?'s':'')+' de '+t.b+' '+T.noun+' chacun.';
 if(method==='zeroone')prompt=count===0?'Ne construis aucun groupe. Combien d’objets y a-t-il ?':t.b===0?'Construis les groupes, mais laisse-les vides.':prompt;
 if(theme==='earth'&&count===5&&t.b===6&&method==='groups')prompt='Paul a 5 sacs. Place 6 pommes dans chaque sac.';
 visual=groupsView(g);action=button('group','Créer un groupe vide',done||g.length>=Math.min(count+3,13));
 if(mode==='guided'||opt.repeatGroupAfterFirst&&g.length>0&&g.every(v=>v===t.b))action+=button('full',mode==='guided'?'Créer un groupe de '+t.b:'Créer un autre groupe identique',done||g.length>=Math.min(count+3,13));
 if(method==='addition'||method==='groups'||method==='table')visual+='<p class="mm-equation">'+(g.length?g.join(' + '):'Aucun groupe')+(done?' = '+count*t.b:'')+'</p>';
 if(method==='table'){visual='<ol class="mm-table">'+(done?[...rows,current]:rows).map(r=>'<li>'+r+' × '+t.b+' = '+r*t.b+'</li>').join('')+'</ol>'+visual;prompt='Table de '+t.b+' : '+prompt;if(done&&current<10){action=button('table-next','Construire la ligne suivante');form=false;}else if(done)form=false;}
 }else if(method==='array'){
 prompt=inverted?t.b+' rangées de '+t.a+' cubes : la quantité totale ne change pas.':'Construis '+t.a+' rangées de '+t.b+' cubes.';
 visual=array(inverted?t.b:n,inverted?t.a:t.b);
 action=button('row','Ajouter une rangée de '+t.b,done||n>=t.a);
 if(n===t.a&&(mode==='guided'||done))action+=button('invert',inverted?'Revenir aux rangées initiales':'Inverser rangées et colonnes');
 if(inverted)solution='<p>Le nombre de rangées et le nombre de cubes par rangée ont changé, mais pas la collection. '+t.a+' × '+t.b+' = '+t.b+' × '+t.a+(done?' = '+t.result:'')+'.</p>';
 }else if(method==='line'){
 prompt='Fais '+t.a+' sauts de +'+t.b+' à partir de 0.';visual=line(t,n);action=mode==='assessment'?Array.from(new Set([Math.max(1,t.b-1),t.b,t.b+1])).map(d=>button('jump','Saut de +'+d,done||n>=t.a,'data-delta="'+d+'"')).join(''):button('jump','Faire un saut de +'+t.b,done||n>=t.a);
 }else if(method==='decompose'||method==='written'){
 prompt='Sépare '+t.b+' en dizaines et unités ; multiplie chaque partie par '+t.a+'.';
 if(method==='written')prompt='Facultatif : écris les produits partiels, puis additionne-les en colonnes.';
 action=button('split','Séparer les dizaines et les unités',split||done);
 visual=split?'<div class="mm-parts"><section><strong>'+t.a+' × '+t.tens+'</strong>'+groupsView(Array(t.a).fill(t.tens/10),'ten','dizaines',false)+'<p>'+(root.MRNumVisuals?'Chaque barre jaune représente une dizaine.':'Chaque cube représente une dizaine.')+'</p></section><section><strong>'+t.a+' × '+t.units+'</strong>'+groupsView(Array(t.a).fill(t.units),'unit','unités',false)+'</section></div><p class="mm-equation">'+t.a+' × ('+t.tens+' + '+t.units+') = ('+t.a+' × '+t.tens+') + ('+t.a+' × '+t.units+')</p>':'<p class="mm-equation">'+t.b+' : dizaines + unités</p>';
 if(split){action+='<div class="mm-part-inputs"><label>'+t.a+' × '+t.tens+' <input data-part-t inputmode="numeric" value="'+esc(partialT)+'" '+(done?'disabled':'')+'></label><label>'+t.a+' × '+t.units+' <input data-part-u inputmode="numeric" value="'+esc(partialU)+'" '+(done?'disabled':'')+'></label></div>';}
 if(method==='written'&&split)visual+='<table class="mm-written" aria-label="Produits partiels en colonnes"><tbody><tr><td></td><td>'+t.b+'</td></tr><tr><td>×</td><td>'+t.a+'</td></tr><tr><td></td><td>'+(done?t.a*t.units:'?')+'</td></tr><tr><td>+</td><td>'+(done?t.a*t.tens:'?')+'</td></tr><tr><td>=</td><td>'+(done?t.result:'?')+'</td></tr></tbody></table>';
 if(done)solution='<p>'+t.a+' × '+t.tens+' + '+t.a+' × '+t.units+' = '+t.a*t.tens+' + '+t.a*t.units+' = '+t.result+'</p>';
 }else if(method==='missing'){
 heading=(target==='quantity'?t.a+' × ?':'? × '+t.b)+' = '+t.result;prompt=target==='quantity'?'Combien d’objets dans chaque groupe ?':'Combien de groupes ?';visual=groupsView(Array(t.a).fill(t.b),T.object,T.container,false);
 }else if(method==='compare'){
 heading=t.a+' × '+t.b+'  ?  '+comparison.a+' × '+comparison.b;prompt='Compare les deux collections, puis choisis <, = ou >.';visual='<div class="mm-parts"><section><b>Collection A</b>'+groupsView(Array(t.a).fill(t.b),T.object,T.container,false)+'</section><section><b>Collection B</b>'+groupsView(Array(comparison.a).fill(comparison.b),T.object,T.container,false)+'</section></div>';
 }
 if(done&&method!=='table'&&method!=='decompose'&&method!=='written')solution+='<p class="mm-equation">'+(method==='compare'?t.result+' '+answer+' '+comparison.result:method==='missing'?t.a+' × '+t.b+' = '+t.result:equation(true))+'</p>';
 host.innerHTML='<header class="mm-hero"><span>'+T.icon+' '+T.title+' · '+(mode==='guided'?'Atelier guidé':'Défi individuel')+'</span><h2>'+esc(heading)+'</h2><p>'+methods[method]+'</p></header><p class="mm-prompt">'+esc(prompt)+'</p><div class="mm-visual">'+visual+'</div><div class="mm-actions">'+action+'</div>'+solution+(form?'<form class="mm-answer"><label>'+(method==='missing'?'Ton facteur':method==='compare'?'Ton signe':'Ton résultat')+' '+(method==='compare'?'<select name="result" '+(done?'disabled':'')+'><option value="">Choisir</option>'+['<','=','>'].map(v=>'<option '+(answer===v?'selected ':'')+'value="'+esc(v)+'">'+esc(v)+'</option>').join('')+'</select>':'<input name="result" inputmode="numeric" autocomplete="off" value="'+esc(answer)+'" '+(done?'disabled':'')+'>')+'</label><button '+(done?'disabled':'')+' type="submit">Vérifier</button></form>':'')+'<p class="mm-feedback" role="status">'+esc(feedback)+'</p>'+button('reset','Recommencer');
 if(focus){let el=host.querySelector(focus);if(el?.disabled)el=host.querySelector('[name=result]:not(:disabled),[data-action=table-next], [data-action=reset]');el?.focus();}
 }
 host.onclick=e=>{const el=e.target.closest('button[data-action]');if(!el||el.disabled)return;if(['group','full'].includes(el.dataset.action)&&e.isTrusted){let now=Date.now();if(e.detail>1||now-lastGroupAction<180)return;lastGroupAction=now;}const field=host.querySelector('[name=result]');if(field)answer=field.value;const pt=host.querySelector('[data-part-t]'),pu=host.querySelector('[data-part-u]');if(pt)partialT=pt.value;if(pu)partialU=pu.value;const a=el.dataset.action,i=+el.dataset.i;if(a==='reset'){g=[];n=0;inverted=false;split=false;done=false;answer='';feedback='';rows=[];partialT='';partialU='';current=1;}else if(a==='group')g.push(0);else if(a==='full')g.push(t.b);else if(a==='add')g[i]++;else if(a==='remove')g[i]--;else if(a==='delete')g.splice(i,1);else if(a==='jump'&&mode==='assessment'&&+el.dataset.delta!==t.b){feedback='Vérifie la longueur du saut : chaque groupe représente le même nombre.';status('quantity',false,'step');render('[data-action=jump][data-delta="'+el.dataset.delta+'"]');return;}else if(a==='row'||a==='jump')n++;else if(a==='invert')inverted=!inverted;else if(a==='split')split=true;else if(a==='table-next'){rows.push(current++);g=g.slice();done=false;answer='';feedback='';}if(a!=='invert')feedback='';render('[data-action="'+a+'"]'+(Number.isFinite(i)?'[data-i="'+i+'"]':''));
 };
 host.onsubmit=e=>{e.preventDefault();if(done)return;answer=host.querySelector('[name=result]').value.trim();let errorType=null;const pt=host.querySelector('[data-part-t]'),pu=host.querySelector('[data-part-u]');if(pt)partialT=pt.value.trim();if(pu)partialU=pu.value.trim();const expected=method==='table'?current*t.b:method==='missing'?(target==='quantity'?t.b:t.a):t.result;
 if(!built())errorType=['groups','addition','zeroone','table'].includes(method)?groupDiagnostic():'steps';
 else if((method==='decompose'||method==='written')&&(!/^\d+$/.test(partialT)||+partialT!==t.a*t.tens||!/^\d+$/.test(partialU)||+partialU!==t.a*t.units))errorType='partial';
 else if(method==='compare'){let expected=t.result===comparison.result?'=':t.result<comparison.result?'<':'>';if(answer!==expected)errorType='comparison';}
 else if(!/^\d+$/.test(answer)||+answer!==expected)errorType=method==='missing'?'factor':'product';
 if(errorType){feedback=messages[errorType];status(errorType,false,errorType==='groups'||errorType==='quantity'||errorType==='steps'?'step':'final');}
 else{done=true;feedback='Bravo ! Ton résultat est correct.';status(null,method!=='table'||current===10,method==='table'&&current<10?'step':'final');}render('[name=result]');
 };render();return {destroy(){host.onclick=null;host.onsubmit=null;host.innerHTML='';},trace:t,getState(){return {groups:g.slice(),n,inverted,split,done,current,rows:rows.slice()};}};
}
root.MRMathMulVisuals=Object.freeze({trace,tableOrder,themes,methods,piece,array,line,render,mount});
})(typeof window!=='undefined'?window:globalThis);
