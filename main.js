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
{
const stage=document.createElement('div');stage.id='stage';document.body.prepend(stage);document.documentElement.classList.add('staged');
const pages=all('main>section, .under.city');
pages.forEach(s=>{const b=s.querySelector(':scope>.bg'),l=document.createElement('div');l.className='layer '+(s.classList.contains('flip')?'r':s.classList.contains('scene')?'l':'c')+(s.id==='ramclad'?' rcl':'');l.dataset.id=s.id||(s.classList.contains('city')?'city':'hero');b.querySelector('img').loading='eager';l.append(b);stage.append(l);s.layer=l});
let cur;const pick=()=>{const mid=innerHeight*.5;let n=pages[0];for(const s of pages)if(s.getBoundingClientRect().top<=mid)n=s;if(n!==cur){if(cur){cur.classList.remove('live');cur.layer.classList.remove('on')}n.classList.add('live');n.layer.classList.add('on');cur=n}};
addEventListener('scroll',()=>requestAnimationFrame(pick),{passive:true});addEventListener('resize',pick);pick();
}

// Phone layout: RamClad side switch and a bottom action bar.
if(!wide.matches){
const roles=$('.roles'),sides=all('.roles .role'),tabs=document.createElement('div');tabs.className='tabs';
const show=i=>{sides.forEach((s,j)=>s.classList.toggle('on',i===j));[...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};
['Contractors','Public works'].forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>show(i);tabs.append(b)});
roles.before(tabs);roles.classList.add('tabbed');show(0);
const bar=document.createElement('div');bar.className='mbar';
bar.innerHTML='<a class="btn" href="#contact">Send us a requirement</a><a class="btn ghost" href="mailto:sales@ramayka.com">Email</a>';
document.body.append(bar);
const mid=()=>{const r=$('#ramclad .pro').getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.5};
const place=()=>bar.classList.toggle('show',!mid()&&scrollY>innerHeight*.7&&$('#contact').getBoundingClientRect().top>innerHeight*.6&&!nav.classList.contains('open'));
addEventListener('scroll',()=>requestAnimationFrame(place),{passive:true});menu.addEventListener('click',place);place();
}
