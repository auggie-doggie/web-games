'use strict';
/* Shared motion for the web games: background, ripple, sheen, count-up, burst, swap */
window.Liquid=(()=>{
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const bg=document.createElement('div');bg.className='lq-bg';bg.setAttribute('aria-hidden','true');bg.innerHTML='<i></i><i></i><i></i><i></i>';document.body.prepend(bg);
addEventListener('pointerdown',e=>{
 const b=e.target.closest?.('.lq-btn,.lq-rip');if(!b||calm())return;
 const r=b.getBoundingClientRect(),s=document.createElement('span'),d=r.width*2.2;
 s.className='lq-ripple';s.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;width:${d}px;height:${d}px`;
 b.append(s);setTimeout(()=>s.remove(),700);
});
addEventListener('pointermove',e=>{
 const c=e.target.closest?.('.lq-card');if(!c)return;
 const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');
},{passive:true});
function countUp(el,to,suffix='',ms=800){
 if(calm()){el.textContent=to+suffix;return}
 const t0=performance.now();
 const step=t=>{const p=Math.min(1,Math.max(0,(t-t0)/ms));el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suffix;if(p<1&&el.isConnected)requestAnimationFrame(step)};
 requestAnimationFrame(step);
 setTimeout(()=>{el.textContent=to+suffix},ms+60); // final value even if frames are throttled
}
function burst(x,y,n=12){
 if(calm())return;
 const colors=['#8fd9c4','#8fb8e0','#9d9ccf','#c9a3c4','#e8b57a'];
 for(let i=0;i<n;i++){
  const d=document.createElement('span');d.className='lq-drop';d.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%5]}`;document.body.append(d);
  const a=Math.random()*Math.PI*2,v=40+Math.random()*70,dx=Math.cos(a)*v,dy=Math.sin(a)*v;
  d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.9)`,opacity:1,offset:.6},{transform:`translate(${dx*1.15}px,${dy+30}px) scale(0)`,opacity:0}],{duration:800+Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>d.remove();
 }
}
function enter(el){
 if(calm()||!el.animate)return;
 el.animate([{opacity:0,transform:'translateX(14px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
}
return{countUp,burst,enter,calm};
})();
