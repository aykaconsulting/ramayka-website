const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
all('.rv').forEach(e=>io.observe(e));
function tick(){const h=document.documentElement;$('#bar').style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-innerHeight)||0})`;$('header').classList.toggle('on',scrollY>30);
if(!still)all('.bg img').forEach(i=>{const r=i.closest('section').getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)i.style.transform=`translateY(${Math.max(-1,Math.min(1,r.top/innerHeight))*-4}%) scale(1.04)`})}
addEventListener('scroll',()=>requestAnimationFrame(tick),{passive:true});tick();
const nav=$('#nav'),menu=$('#menu');const set=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>set(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.tagName==='A')set(false)};
all('[data-need]').forEach(a=>a.addEventListener('click',()=>$('select[name=need]').value=a.dataset.need));
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),v=k=>d.get(k)||'';
location.href=`mailto:sales@ramayka.com?subject=${encodeURIComponent(v('need')+' from '+v('name'))}&body=${encodeURIComponent(v('msg')+'\n\n'+v('name')+(v('org')?'\n'+v('org'):''))}`};
