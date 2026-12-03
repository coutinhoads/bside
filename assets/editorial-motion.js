/* Bside: sem bibliotecas. Reutilize data-editorial-carousel e data-editorial-reveal. */
(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-editorial-carousel]').forEach(root=>{
  const rail=root.querySelector('.editorial-rail'),cards=Array.from(rail.children),prev=root.querySelector('[data-editorial-prev]'),next=root.querySelector('[data-editorial-next]'),count=root.querySelector('[data-editorial-count]'),controls=root.querySelector('.editorial-controls');
  if(!cards.length)return;let active=0,frame=0;
  const offset=i=>cards[i].offsetLeft-cards[0].offsetLeft;
  function sync(){frame=0;const max=Math.max(0,rail.scrollWidth-rail.clientWidth),x=rail.scrollLeft;active=cards.reduce((best,_,i)=>Math.abs(Math.min(max,offset(i))-x)<Math.abs(Math.min(max,offset(best))-x)?i:best,0);if(x<=2)active=0;else if(x>=max-3)active=cards.length-1;count.textContent=String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');prev.disabled=x<=2;next.disabled=x>=max-3;controls.dataset.noOverflow=String(max<=3);rail.tabIndex=max>3?0:-1}
  function queue(){if(!frame)frame=requestAnimationFrame(sync)}
  function go(dir){const max=Math.max(0,rail.scrollWidth-rail.clientWidth),x=rail.scrollLeft;let i;if(dir>0){i=cards.findIndex((_,j)=>offset(j)>x+3);if(i<0)i=cards.length-1}else{i=0;for(let j=0;j<cards.length;j++){if(offset(j)<x-3)i=j;else break}}rail.scrollTo({left:Math.min(max,Math.max(0,offset(i))),behavior:reduce.matches?'instant':'smooth'})}
  prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));rail.addEventListener('scroll',queue,{passive:true});rail.addEventListener('keydown',e=>{if(e.target===rail&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});addEventListener('resize',queue,{passive:true});if('ResizeObserver'in window)new ResizeObserver(queue).observe(rail);sync()
 });
 if(!reduce.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver((entries,o)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('editorial-enter');o.unobserve(e.target)}}),{threshold:.18});document.querySelectorAll('[data-editorial-reveal]').forEach(el=>observer.observe(el))}
})();
