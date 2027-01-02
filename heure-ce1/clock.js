/* Horloge analogique : temps entier en minutes, angles exacts. */
(function(root){'use strict';
const norm=t=>((Math.round(t)%1440)+1440)%1440;
const parts=t=>{t=norm(t);return {h:Math.floor(t/60),m:t%60}};
const angles=t=>{const {h,m}=parts(t);return {hour:(h%12)*30+m/2,minute:m*6}};
const at=(r,deg)=>[130+r*Math.sin(deg*Math.PI/180),130-r*Math.cos(deg*Math.PI/180)].map(v=>Math.round(v*1000)/1000);
const format=(t,full=false)=>{const {h,m}=parts(t);return (full?h:h%12||12)+' h '+String(m).padStart(2,'0')};
const moveMinute=(t,m)=>norm(t+((m-parts(t).m+90)%60)-30);
function svg(t,opts={}){const a=angles(t),mode=opts.mode||'hands',ticks=Array.from({length:60},(_,i)=>{const p=at(i%5===0?102:109,6*i),q=at(115,6*i);return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+(i%5===0?'#344b72':'#9eacc2')+'" stroke-width="'+(i%5===0?3:1.3)+'" stroke-linecap="round"/>'}).join('');
const nums=Array.from({length:12},(_,i)=>{const [x,y]=at(86,(i+1)*30);return '<text class="hr-number" x="'+x+'" y="'+y+'">'+(i+1)+'</text>'}).join('');
const five=mode==='five'?Array.from({length:12},(_,i)=>{const [x,y]=at(63,i*30);return '<text class="hr-minute-number" x="'+x+'" y="'+y+'">'+i*5+'</text>'}).join(''):'';
return '<svg class="hr-clock" viewBox="0 0 260 260" role="img" aria-label="'+(opts.hidden?'Cadran à deux aiguilles':'Horloge analogique, '+format(t,mode==='24'))+'"><circle cx="130" cy="130" r="127" fill="#e1e9fa" stroke="#7994ca" stroke-width="2"/><circle cx="130" cy="130" r="120" fill="#fff"/>'+ticks+nums+five+'<g data-hand="hour" transform="rotate('+a.hour+' 130 130)"><line x1="130" y1="130" x2="130" y2="73" stroke="#1b62bd" stroke-width="9" stroke-linecap="round"/><circle cx="130" cy="73" r="13" fill="transparent"/></g><g data-hand="minute" transform="rotate('+a.minute+' 130 130)"><line x1="130" y1="141" x2="130" y2="30" stroke="#ba3965" stroke-width="5.5" stroke-linecap="round"/><path d="M124 38L130 25L136 38Z" fill="#ba3965"/><circle cx="130" cy="30" r="15" fill="transparent"/></g><circle cx="130" cy="130" r="6" fill="#20375d"/></svg>'}
function bind(el,t,opts={},onChange=()=>{}){let current=norm(t),drag=null;
const render=()=>{el.innerHTML=svg(current,opts);};
const set=v=>{current=norm(v);render();onChange(current)};
const angle=e=>{const s=el.querySelector('svg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(s.getScreenCTM().inverse());return (Math.atan2(q.x-130,130-q.y)*180/Math.PI+360)%360};
el.onpointerdown=e=>{const hand=e.target.closest('[data-hand]');if(!opts.interactive||!hand)return;e.preventDefault();drag=hand.dataset.hand;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!drag)return;const d=angle(e);if(drag==='minute')set(moveMinute(current,Math.round(d/6)%60));else{const h=parts(current).h%12,target=((Math.round((d-parts(current).m/2)/30)%12)+12)%12;set(current+(((target-h+18)%12)-6)*60)}};
el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>{drag=null};render();
return {get:()=>current,set,step:n=>set(current+n)}}
root.MRHEUREV2_CLOCK={norm,parts,angles,format,moveMinute,svg,bind};
})(typeof window==='undefined'?globalThis:window);
