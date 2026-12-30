'use strict';
/* Adds the shared look and motion to an existing game without touching its logic.
   Each page sets window.LQ = {cards, watch, panel, correct} */
(()=>{
const c=window.LQ||{};
function dress(){
 if(c.cards)document.querySelectorAll(c.cards).forEach(e=>{if(!e.classList.contains('lq-card'))e.classList.add('lq-card')});
 document.querySelectorAll('button:not(.lq-rip)').forEach(e=>e.classList.add('lq-rip'));
}
let last='',celebrated=new WeakSet();
function check(){
 dress();
 const q=c.watch&&document.querySelector(c.watch),text=q?q.textContent+'|'+(document.querySelector(c.count||c.watch)?.textContent||''):'';
 if(text!==last){last=text;const p=c.panel&&document.querySelector(c.panel);if(p&&text)Liquid.enter(p)}
 const hit=c.correct&&document.querySelector(c.correct);
 if(!hit){if(c.correct)celebrated=new WeakSet();return}
 if(!celebrated.has(hit)){celebrated.add(hit);const r=hit.getBoundingClientRect();if(r.width)Liquid.burst(r.left+r.width/2,r.top+r.height/2)}
}
new MutationObserver(check).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden'],characterData:true});
check();
if(window.parent!==window)document.querySelectorAll('.back').forEach(e=>e.hidden=true);
})();
