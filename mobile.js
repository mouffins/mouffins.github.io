/* mobile.js — load AFTER site.js. Shrinks the text in the home-page cards just enough that each card's full content fits. */
(()=>{
const wins=document.getElementById('wins');if(!wins)return;
const bodies=[...wins.querySelectorAll('.wbody')];
const mq=matchMedia('(max-width:800px),(max-height:520px)');
let lastW=0,lastC=null,t;
function fit(){
  bodies.forEach(b=>b.style.removeProperty('--k'));
  if(!mq.matches)return;
  let k=1;
  bodies.forEach(b=>{
    const ok=v=>{b.style.setProperty('--k',v);return b.scrollHeight<=b.clientHeight+1};
    if(ok(1))return;
    let lo=.62,hi=1;                         /* .62 = smallest the text will shrink to; below that the card scrolls */
    for(let i=0;i<7;i++){const m=(lo+hi)/2;ok(m)?lo=m:hi=m}
    k=Math.min(k,lo);                        /* one size for all cards, so they look consistent */
  });
  bodies.forEach(b=>b.style.setProperty('--k',k.toFixed(3)));
}
const run=()=>{lastW=innerWidth;lastC=mq.matches;fit()};
addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(innerWidth!==lastW||mq.matches!==lastC)run()},150)});
addEventListener('load',run);
if(mq.addEventListener)mq.addEventListener('change',run);
if(document.fonts)document.fonts.ready.then(run);
run();
})();
