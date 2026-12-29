const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
all('.rv').forEach(e=>io.observe(e));
function tick(){const h=document.documentElement;$('#bar').style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-innerHeight)||0})`;$('header').classList.toggle('on',scrollY>30);}
addEventListener('scroll',()=>requestAnimationFrame(tick),{passive:true});tick();
const nav=$('#nav'),menu=$('#menu');const set=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>set(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.tagName==='A')set(false)};
all('[data-need]').forEach(a=>a.addEventListener('click',()=>$('select[name=need]').value=a.dataset.need));
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),v=k=>d.get(k)||'';
location.href=`mailto:sales@ramayka.com?subject=${encodeURIComponent(v('need')+' from '+v('name'))}&body=${encodeURIComponent(v('msg')+'\n\n'+v('name')+(v('org')?'\n'+v('org'):''))}`};

const wide=matchMedia('(min-width:861px)');wide.addEventListener('change',()=>location.reload());
if(wide.matches){
const stage=document.createElement('div');stage.id='stage';document.body.prepend(stage);document.documentElement.classList.add('staged');
const pages=all('main>section, .under.city');
pages.forEach(s=>{const b=s.querySelector(':scope>.bg'),l=document.createElement('div');l.className='layer '+(s.classList.contains('flip')?'r':s.classList.contains('scene')?'l':'c')+(s.id==='ramclad'?' rcl':'');b.querySelector('img').loading='eager';l.append(b);stage.append(l);s.layer=l});
let cur;const pick=()=>{const mid=innerHeight*.5;let n=pages[0];for(const s of pages)if(s.getBoundingClientRect().top<=mid)n=s;if(n!==cur){if(cur){cur.classList.remove('live');cur.layer.classList.remove('on')}n.classList.add('live');n.layer.classList.add('on');cur=n}};
addEventListener('scroll',()=>requestAnimationFrame(pick),{passive:true});addEventListener('resize',pick);pick();
}
