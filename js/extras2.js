(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
/* ===== Quotation modal ===== */
const P={weekly:['Weekly','$3 / week'],monthly:['Monthly','$10 / month'],lifetime:['Lifetime','$25 one-time']};
const modal=$('#quote'),qB=$('#qBody'),qN=$('#qName'),qE=$('#qEmail'),qM=$('#qMail'),qC=$('#qCopy');let plan='monthly',dirty=false,lastFocus=null;
const tpl=p=>`Hello Amnox team,\n\nI'd like a quotation for the ${P[p][0]} plan (${P[p][1]}).\n\nPlease let me know:\n- Current availability\n- License scope and terms\n- Payment instructions\n\nThank you!`;
const full=()=>qB.value+(qN.value||qE.value?`\n\n${qN.value?'Name: '+qN.value+'\n':''}${qE.value?'Email: '+qE.value:''}`:'');
function sync(){qM.href=`mailto:amnoxinfo@gmail.com?subject=${encodeURIComponent('Amnox '+P[plan][0]+' Plan Quotation')}&body=${encodeURIComponent(full())}`}
function setPlan(p){plan=p;$$('#qPlans button').forEach(b=>b.classList.toggle('on',b.dataset.plan===p));if(!dirty)qB.value=tpl(p);sync()}
function open(p){lastFocus=document.activeElement;setPlan(p);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>qN.focus(),350)}
function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus&&lastFocus.focus()}
$$('.pc').forEach(c=>{c.addEventListener('click',e=>{if(e.target.closest('a')&&!e.target.closest('[data-plan]'))return;e.preventDefault();open(c.dataset.plan)});c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(c.dataset.plan)}})});
$$('.pc a[data-plan]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(a.dataset.plan)}));
$$('#qPlans button').forEach(b=>b.addEventListener('click',()=>setPlan(b.dataset.plan)));
modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()});
addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=$$('button,a[href],input,textarea',$('.m-card')).filter(x=>!x.disabled);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
qB.addEventListener('input',()=>{dirty=true;sync()});[qN,qE].forEach(i=>i.addEventListener('input',sync));
qC.addEventListener('click',async()=>{const t=full();try{await navigator.clipboard.writeText(t)}catch(e){qB.select();document.execCommand('copy')}$('b',qC).textContent='Copied ✓';setTimeout(()=>$('b',qC).textContent='Copy message',1800)});
qM.addEventListener('click',()=>{sync()});

/* ===== Interactive clip builder (demo) ===== */
const rC=$('#rC'),rL=$('#rL'),fr=$('#bFrames'),sum=$('#bSum');let bf='9/16',bc='clean';
const wmap={'9/16':64,'1/1':92,'16/9':130};
function build(){const n=+rC.value,l=+rL.value;$('#bC').textContent=n;$('#bL').textContent=l+' sec';
  const names={clean:'Clean',hl:'Highlighted',min:'Minimal'},fm={'9/16':'9:16','1/1':'1:1','16/9':'16:9'};
  sum.textContent=`${n} clip${n>1?'s':''} · ${l} sec · ${fm[bf]} · ${names[bc]} captions`;
  const cap=bc==='hl'?'<mark>moment</mark>':bc==='min'?'<span>moment</span>':'moment';
  fr.innerHTML=Array.from({length:n},(_,i)=>`<div class="bf ${bc}" style="--w:${wmap[bf]}px;--r:${bf};--i:${i}">${cap}</div>`).join('')}
[rC,rL].forEach(r=>r.addEventListener('input',build));
$$('.seg-ctl[data-group=bf],.seg-ctl[data-group=bc]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.classList.toggle('on',x===b));if(g.dataset.group==='bf')bf=b.dataset.v;else bc=b.dataset.v;build()}));
build();
/* make new sections reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('#toolkit .split,#builder .split,#builder .head p,#toolkit .head p,.bld').forEach(el=>{if(!el.classList.contains('split')&&!el.classList.contains('rv'))el.classList.add('rv');io.observe(el)});

if(reduce)return;
const L=document.documentElement.classList.contains('lite');
/* ===== cursor sparkle trail ===== */
if(fine&&!L){let last=0;addEventListener('pointermove',e=>{const n=performance.now();if(n-last<90)return;last=n;const s=document.createElement('i');s.className='spark';s.style.left=e.clientX-3+(Math.random()*10-5)+'px';s.style.top=e.clientY-3+'px';document.body.append(s);setTimeout(()=>s.remove(),800)},{passive:true})}
/* ===== download confetti burst ===== */
function burst(x,y){const c=document.createElement('canvas');c.className='burst';c.width=innerWidth;c.height=innerHeight;document.body.append(c);const k=c.getContext('2d'),cols=['#8B35FF','#B46CFF','#4C75FF','#DCCBFF','#fff'];
  const ps=Array.from({length:90},()=>({x,y,vx:(Math.random()-.5)*14,vy:-Math.random()*14-3,r:Math.random()*4+2,c:cols[Math.random()*5|0],l:1}));
  (function f(){k.clearRect(0,0,c.width,c.height);let alive=false;ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.l-=.014;if(p.l>0){alive=true;k.globalAlpha=p.l;k.fillStyle=p.c;k.fillRect(p.x,p.y,p.r,p.r*1.6)}});alive?requestAnimationFrame(f):c.remove()})()}
if(!L)$$('a[href*="AmnoxAutoClipper-Setup"]').forEach(a=>a.addEventListener('click',e=>burst(e.clientX,e.clientY)));
/* footer wordmark */
const wm=document.createElement('div');wm.className='wordmark';wm.setAttribute('aria-hidden','true');wm.textContent='AMNOX';$('.footer').prepend(wm);

addEventListener('load',()=>{
  if(L||!window.gsap||!window.ScrollTrigger)return;const g=gsap,ST=ScrollTrigger;g.registerPlugin(ST);
  /* horizontal pinned toolkit */
  const tr=$('#hzTrack'),tk=$('#toolkit');document.documentElement.classList.add('hz-on');
  const dist=()=>Math.max(0,tr.scrollWidth-innerWidth+40);
  const h=g.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:tk,pin:true,scrub:.7,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true,anticipatePin:1}});
  g.to('#hzBar',{scaleX:1,ease:'none',scrollTrigger:{trigger:tk,start:'top top',end:()=>'+='+dist(),scrub:true}});
  $$('.hz-card').forEach(c=>{g.fromTo(c,{rotateY:22,scale:.9,transformPerspective:900},{rotateY:-8,scale:1,ease:'none',scrollTrigger:{trigger:c,containerAnimation:h,start:'left 95%',end:'left 35%',scrub:true}});
    g.fromTo($('.hz-num',c),{xPercent:40},{xPercent:0,ease:'none',scrollTrigger:{trigger:c,containerAnimation:h,start:'left 95%',end:'left 40%',scrub:true}})});
  /* builder, headings blur-in, background hue drift, FAQ slide, footer wordmark reveal */
  g.fromTo('.bld',{rotateX:18,y:60,transformPerspective:1000},{rotateX:0,y:0,ease:'none',scrollTrigger:{trigger:'#builder',start:'top 85%',end:'top 35%',scrub:true}});
  g.fromTo('.faq-list details',{x:-80,opacity:0},{x:0,opacity:1,stagger:.08,duration:.7,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.faq-list',start:'top 90%',toggleActions:'play none none none'}});
  g.fromTo('.wordmark',{clipPath:'inset(100% 0 0 0)',y:60},{clipPath:'inset(0% 0 0 0)',y:0,ease:'none',scrollTrigger:{trigger:'.footer',start:'top 90%',end:'top 30%',scrub:true}});
  g.from('.f-links a',{y:24,opacity:0,stagger:.08,duration:.6,scrollTrigger:{trigger:'.f-main',start:'top 95%'}});
  setTimeout(()=>ST.refresh(),700);
});
})();
