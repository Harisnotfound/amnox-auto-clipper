(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
if(reduce)return;
const L=document.documentElement.classList.contains('lite');
/* ---- inject DOM before triggers are measured ---- */
const row=(t,n,c)=>`<div class="mq ${c}">${Array(n).fill(t).map(x=>`<span>${x}</span>`).join('')}</div>`;
const mq=document.createElement('section');mq.className='marquee';mq.setAttribute('aria-hidden','true');
mq.innerHTML=row('ONE VIDEO. ✦ ENDLESS MOMENTS. ✦',4,'one')+row('9:16 ✦ 1:1 ✦ 16:9 ✦ CLEAN ✦ HIGHLIGHTED ✦ MINIMAL ✦',4,'two');
$('#hero').after(mq);
const mf=document.createElement('section');mf.className='manifesto';mf.id='manifesto';
mf.innerHTML='<p>'+'Great moments happen inside long videos. Amnox helps you turn those moments into focused, shareable clips — from one desktop app.'.split(' ').map(w=>`<span class="mw">${w}</span>`).join(' ')+'</p>';
$('#story').after(mf);
if(!L){const big=document.createElement('div');big.className='bigtext';big.setAttribute('aria-hidden','true');big.textContent='MOMENTS MOMENTS MOMENTS';$('#story .pin').prepend(big)}
const rail=document.createElement('nav');rail.className='rail';rail.setAttribute('aria-label','Sections');
const ids=[['hero','Experience'],['story','Story'],['features','Features'],['product','Product'],['how','How it works'],['pricing','Pricing'],['download','Download']];
rail.innerHTML=ids.map(i=>`<a href="#${i[0]}" data-l="${i[1]}" aria-label="${i[1]}"></a>`).join('');if(!L)document.body.append(rail);
const sh=document.createElement('div');sh.className='shapes';sh.setAttribute('aria-hidden','true');if(!L)document.body.prepend(sh);
const kinds=['ci','sq','tr'];
for(let i=0;i<(L?0:9);i++){const e=document.createElement('i');e.className='shp '+kinds[i%3];const s=40+Math.random()*120;e.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*92}%;top:${i*7+Math.random()*6}%`;e.dataset.sp=(.3+Math.random()*1.2).toFixed(2);sh.append(e)}
function fit(){if(!L)sh.style.height=document.documentElement.scrollHeight+'px'}

addEventListener('load',()=>{
  if(!window.gsap||!window.ScrollTrigger)return;
  const g=gsap,ST=ScrollTrigger;g.registerPlugin(ST);fit();
  const sc=(t,o={})=>({trigger:t,start:'top 85%',toggleActions:'play none none reverse',...o});
  if(L){/* lite: only the cheap effects (word light-up, count-up prices) */
    g.to('.mw',{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top 80%',end:'bottom 60%',scrub:true}});
    $$('.price').forEach(p=>{const n=parseInt(p.firstChild.nodeValue.replace('$',''),10),o={v:0};
      g.to(o,{v:n,duration:1.1,ease:'power2.out',onUpdate:()=>p.firstChild.nodeValue='$'+Math.round(o.v),scrollTrigger:sc(p,{start:'top 92%',toggleActions:'play none none none'})})});
    setTimeout(()=>ST.refresh(),600);return}
  /* hero exit: the 3D interface zooms, rotates and leaves */
  g.to('#heroStage',{scale:1.35,y:-140,rotateZ:-4,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  g.to('.hero-copy',{y:-90,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 30%',scrub:true}});
  $$('.chip').forEach((c,i)=>g.to(c,{y:-120-i*60,x:i%2?60:-60,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}}));
  /* marquee rows driven by scroll */
  g.fromTo('.mq.one',{xPercent:0},{xPercent:-45,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:.5}});
  g.fromTo('.mq.two',{xPercent:-45},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:.5}});
  /* story backdrop text */
  g.to('.bigtext',{xPercent:-55,ease:'none',scrollTrigger:{trigger:'#story',start:'top top',end:'bottom bottom',scrub:true}});
  /* manifesto word-by-word light-up */
  g.to('.mw',{opacity:1,y:0,stagger:.12,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top 75%',end:'bottom 55%',scrub:true}});
  g.from('.mw',{y:18,stagger:.12,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top 75%',end:'bottom 55%',scrub:true}});
  /* features: text slides in from alternating sides, visuals rotate into place and drift */
  $$('.feat').forEach(f=>{const flip=f.classList.contains('flip'),v=$('.fvis',f);
    g.from($$('.ftext>*',f),{x:flip?60:-60,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:sc(f)});
    g.fromTo(v,{rotateY:flip?-16:16,scale:.88,transformPerspective:900},{rotateY:0,scale:1,ease:'none',scrollTrigger:{trigger:f,start:'top 90%',end:'center 55%',scrub:true}});
    g.to(v,{y:-50,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
  /* product: mask reveal + tabs stagger */
  g.fromTo('.sc-img',{clipPath:'inset(16% 14% 16% 14% round 24px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'#showcase',start:'top 90%',end:'top 35%',scrub:true}});
  g.fromTo('.sc-img img',{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:'#showcase',start:'top 90%',end:'top 35%',scrub:true}});
  g.from('.sc-tabs button',{y:40,opacity:0,stagger:.1,duration:.7,ease:'back.out(1.6)',scrollTrigger:sc('.sc-tabs',{start:'top 95%'})});
  /* how it works */
  g.from('.step span,.step h3,.step p,.step>div:last-child',{y:34,opacity:0,stagger:.07,duration:.8,ease:'power3.out',scrollTrigger:sc('.steps',{start:'top 75%'})});
  /* pricing: real prices count up */
  $$('.price').forEach(p=>{const n=parseInt(p.firstChild.nodeValue.replace('$',''),10),o={v:0};
    g.to(o,{v:n,duration:1.4,ease:'power2.out',onUpdate:()=>p.firstChild.nodeValue='$'+Math.round(o.v),scrollTrigger:sc(p,{start:'top 90%',toggleActions:'play none none none'})})});
  g.from('.pc h3,.pc p,.pc .btn',{y:26,opacity:0,stagger:.05,duration:.7,ease:'power3.out',scrollTrigger:sc('.prices',{start:'top 80%'})});
  /* download climax */
  g.fromTo('.download h2',{scale:.7,opacity:.2},{scale:1,opacity:1,ease:'none',scrollTrigger:{trigger:'.download',start:'top 90%',end:'top 35%',scrub:true}});
  g.to('.dl-orb',{rotate:180,scale:1.25,ease:'none',scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom top',scrub:true}});
  /* floating glass shapes: depth parallax */
  $$('.shp').forEach(s=>g.to(s,{y:()=>-innerHeight*1.3*s.dataset.sp,rotate:(Math.random()-.5)*300,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}}));
  /* scroll-velocity skew on headings */
  const hs=$$('.head h2,.download h2').map(h=>g.quickTo(h,'skewY',{duration:.5,ease:'power3.out'}));
  ST.create({onUpdate:s=>{const v=g.utils.clamp(-5,5,s.getVelocity()/-350);hs.forEach(q=>q(v))}});
  /* side rail active state */
  const rl=$$('.rail a');ids.forEach((i,k)=>{const el=$('#'+i[0]);el&&ST.create({trigger:el,start:'top 55%',end:'bottom 55%',onToggle:s=>s.isActive&&rl.forEach((a,j)=>a.classList.toggle('on',j===k))})});
  /* cursor follower */
  if(fine){const c=document.createElement('div'),d=document.createElement('div');c.className='cursor';d.className='cursor-dot';document.body.append(c,d);
    const cx=g.quickTo(c,'x',{duration:.45,ease:'power3'}),cy=g.quickTo(c,'y',{duration:.45,ease:'power3'}),dx=g.quickTo(d,'x',{duration:.08}),dy=g.quickTo(d,'y',{duration:.08});
    addEventListener('pointermove',e=>{cx(e.clientX);cy(e.clientY);dx(e.clientX);dy(e.clientY)},{passive:true});
    document.addEventListener('pointerover',e=>c.classList.toggle('big',!!e.target.closest('a,button,summary')))}
  /* button ripple + nav text scramble */
  $$('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';const z=Math.max(r.width,r.height);s.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;b.append(s);setTimeout(()=>s.remove(),750)}));
  const ch='ABCDEFGHJKLMNPQRSTUVWXYZ';$$('.nav nav a').forEach(a=>{const o=a.textContent;let busy=false;a.addEventListener('pointerenter',()=>{if(busy)return;busy=true;let f=0;const t=setInterval(()=>{a.textContent=[...o].map((c,i)=>c===' '||i<f/2?c:ch[Math.random()*ch.length|0]).join('');if(++f>o.length*2){clearInterval(t);a.textContent=o;busy=false}},28)})});
  addEventListener('resize',fit);setTimeout(()=>{fit();ST.refresh()},600);
});
})();
