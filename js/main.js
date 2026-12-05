(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const isLite=()=>root.classList.contains('lite');
$('#year').textContent=new Date().getFullYear();

/* intro (short + skippable) */
const intro=$('#intro');let introDone=false;
function endIntro(){if(introDone)return;introDone=true;intro.classList.add('out');setTimeout(()=>intro.remove(),900);revealInit()}
$('#introSkip').addEventListener('click',endIntro);addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter')endIntro()});
let seen=false;try{seen=sessionStorage.getItem('amnoxIntro')==='1';sessionStorage.setItem('amnoxIntro','1')}catch(e){}
setTimeout(endIntro,reduce||seen?50:(isLite()?1100:2300));

/* split headings into masked words */
function splitNode(n,ctr){[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}
    const w=document.createElement('span');w.className='w';const i=document.createElement('i');i.textContent=t;i.style.transitionDelay=(ctr.n++*60)+'ms';w.append(i);f.append(w)});c.replaceWith(f)}
  else if(c.nodeType===1&&c.tagName!=='BR')splitNode(c,ctr)})}
$$('.split').forEach(el=>splitNode(el,{n:0}));
$$('.feat,.step,.pc,.showcase,.head p,.download .lead,.download .btn,.download .fine').forEach(el=>el.classList.add('rv'));
function revealInit(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $$('.rv,.split,.steps').forEach(el=>io.observe(el))}

/* nav */
const nav=$('#navlinks'),menu=$('#menu');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
$$('a',nav).forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}));
const ind=$('#navInd'),links=$$('a[href^="#"]',nav);
function setInd(a){links.forEach(l=>l.classList.toggle('on',l===a));if(a){ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px'}else ind.style.width='0'}
const secMap=[['#hero',0],['#story',0],['#features',1],['#product',2],['#how',3],['#pricing',4]];
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const m=secMap.find(s=>'#'+e.target.id===s[0]);setInd(links[m[1]])}}),{rootMargin:'-45% 0px -50% 0px'});
secMap.forEach(s=>{const el=$(s[0]);el&&navIO.observe(el)});
addEventListener('resize',()=>setInd($('a.on',nav)));
const prog=$('#progress'),back=$('#backTop');
let tick=false;function upd(){tick=false;const m=root.scrollHeight-innerHeight;prog.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';back.classList.toggle('show',scrollY>800)}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
back.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

/* hero tilt, magnetic buttons, cursor light */
const stage=$('#heroStage'),card=$('#appCard');
if(fine&&!reduce){
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.animation='none';card.style.transform=`rotateY(${-14+x*18}deg) rotateX(${7-y*14}deg) translateY(-6px)`});
  stage.addEventListener('pointerleave',()=>{card.style.transform='';card.style.animation=''});
  $$('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
  $$('.fvis,.pc').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--px',x*100+'%');el.style.setProperty('--py',y*100+'%');
    if(el.classList.contains('pc'))el.style.transform=`rotateX(${(.5-y)*8}deg) rotateY(${(x-.5)*8}deg) translateY(-8px)`}));
  $$('.pc').forEach(el=>el.addEventListener('pointerleave',()=>el.style.transform=''));
  const sc=$('#scTilt');$('#showcase').addEventListener('pointermove',e=>{const r=sc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;sc.style.transform=`rotateY(${x*8}deg) rotateX(${-y*6}deg)`});
  $('#showcase').addEventListener('pointerleave',()=>sc.style.transform='');
}

/* feature controls */
const fr=$('#fr'),frL=$('#frLabel'),fmt={'9/16':'9:16','1/1':'1:1','16/9':'16:9'};let fv='9/16',ft='cover';
const frImg=$('#frImg'),frSrc={'9/16':'assets/frame-916.webp','1/1':'assets/frame-11.webp','16/9':'assets/frame-169.webp'};['1/1','16/9'].forEach(k=>{const i=new Image();i.src=frSrc[k]});
function updFrame(){fr.style.aspectRatio=fv;fr.style.width='min('+(fv==='16/9'?380:fv==='1/1'?290:210)+'px,100%)';
  /* Fill = the clip rendered in this format; Whole video = the full 16:9 source fitted inside the frame */
  const want=ft==='cover'?frSrc[fv]:frSrc['16/9'];if(!frImg.src.endsWith(want)){frImg.style.opacity=.15;setTimeout(()=>{frImg.src=want;frImg.style.opacity=1},140)}
  frImg.style.objectFit=ft==='cover'?'cover':'contain';frL.textContent=fmt[fv]+' · '+(ft==='cover'?'Fill':'Whole video')}
const capline=$('#capline'),words='Find the moments worth sharing'.split(' ');let capMode='clean',ci=0;
capline.innerHTML=words.map(w=>`<span class="wd">${w}</span>`).join(' ');
function setCap(){capline.className='capline '+capMode}setCap();
$$('.seg-ctl').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.classList.toggle('on',x===b));
  const v=b.dataset.v,k=g.dataset.group;if(k==='format')fv=v;if(k==='fit')ft=v;if(k==='cap')capMode=v;updFrame();setCap()}));
updFrame();

/* loops that only run on-screen */
function onScreen(el,fn,ms){let t;new IntersectionObserver(es=>{es.forEach(e=>{clearInterval(t);if(e.isIntersecting&&!reduce){fn();t=setInterval(fn,ms)}})}).observe(el)}
const wds=$$('.wd',capline);onScreen($('.phone'),()=>{wds.forEach((w,i)=>w.classList.toggle('cur',i===ci));ci=(ci+1)%wds.length},520);
const stg=$$('li',$('#stages')),mp=$('.mon-prog i');let si=0;
onScreen($('.monitor'),()=>{stg.forEach((l,i)=>{l.classList.toggle('on',i===si);l.classList.toggle('done',i<si)});mp.style.transition='width .9s';mp.style.width=((si+1)/4*100)+'%';si=(si+1)%5;if(si===0){mp.style.transition='none';mp.style.width='0'}},1100);

/* product showcase */
const scImg=$('#scImg'),scBox=$('.sc-img'),scL=$('#scLabel');
const pick=s=>innerWidth<700?s.replace('.webp','-640.webp'):s;let warmed=false;
function warm(){if(warmed)return;warmed=true;$$('.sc-tabs button').forEach(b=>{const i=new Image();i.decoding='async';i.src=pick(b.dataset.src)})}
if('IntersectionObserver'in window){const wio=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){warm();wio.disconnect()}},{rootMargin:'600px 0px'});wio.observe($('#showcase'))}else warm();
$$('.sc-tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.sc-tabs button').forEach(x=>x.classList.toggle('on',x===b));scBox.classList.add('swap');
  setTimeout(()=>{scImg.removeAttribute('srcset');scImg.src=pick(b.dataset.src);scImg.alt='Amnox '+b.dataset.l.toLowerCase();scL.textContent=b.dataset.l;scBox.classList.remove('swap')},260)}));

/* scroll story (GSAP) */
const titles=[[0,'A long video.','Scroll to follow the moments.'],[.25,'Find the moments.','The timeline highlights the moments worth keeping.'],[.5,'Frame each one.','Shape each moment into a short clip.'],[.75,'Style the captions.','Clean, highlighted or minimal.']];
function initStory(){
  if(!window.gsap||!window.ScrollTrigger){document.documentElement.classList.add('nogsap');$('#stTitle').textContent='From one video to many clips.';return}
  gsap.registerPlugin(ScrollTrigger);const T=$('#stTitle'),S=$('#stSub');let cur=-1;
  gsap.set('.clip',{scale:.6,y:50});
  const tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'#story',start:'top top',end:'bottom bottom',scrub:.6,
    onUpdate:s=>{let k=0;titles.forEach((t,i)=>{if(s.progress>=t[0])k=i});if(k!==cur){cur=k;T.textContent=titles[k][1];S.textContent=titles[k][2]}}}});
  tl.to('.st-video',{scale:.62,y:-95,duration:1})
    .to('.st-tl',{opacity:1,duration:.4},.7)
    .to('.seg',{opacity:1,stagger:.2,duration:.4},1)
    .to('.st-video',{opacity:0,scale:.4,duration:.8},2).to('.st-tl',{opacity:0,y:30,duration:.8},2)
    .to('.clip',{opacity:1,scale:1,y:0,stagger:.25,duration:.9},2.1)
    .to('.cap',{opacity:1,stagger:.25,duration:.6},3.2).to({},{duration:.6});
}

/* WebGL scene: particles, rings, core. Falls back silently. */
let stopGL=()=>{};
function loadGL(){if(isLite()||reduce||window.THREE)return window.THREE&&!isLite()&&initGL();
  const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';sc.async=true;sc.onload=()=>{if(!isLite())initGL()};sc.onerror=()=>$('#gl')&&$('#gl').remove();document.head.append(sc)}
function initGL(){
  const cv=$('#gl');if(!window.THREE||!cv){return}
  let r;try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'low-power'})}catch(e){cv.remove();return}
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.1,60);cam.position.z=7;
  const g=new THREE.Group();sc.add(g);
  const N=1100,pos=new Float32Array(N*3),col=new Float32Array(N*3),c1=new THREE.Color('#B46CFF'),c2=new THREE.Color('#4C75FF');
  for(let i=0;i<N;i++){const rad=2+Math.random()*9,th=Math.random()*6.283,ph=Math.acos(2*Math.random()-1);pos.set([rad*Math.sin(ph)*Math.cos(th),rad*Math.sin(ph)*Math.sin(th),rad*Math.cos(ph)],i*3);const c=c1.clone().lerp(c2,Math.random());col.set([c.r,c.g,c.b],i*3)}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.04,vertexColors:true,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(pts);
  const rings=[[2.2,'#8B35FF'],[2.9,'#4C75FF'],[3.6,'#B46CFF']].map((d,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(d[0],.012,8,160),new THREE.MeshBasicMaterial({color:d[1],transparent:true,opacity:.55}));m.rotation.set(1.2+i*.4,i*.7,0);g.add(m);return m});
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.9,1),new THREE.MeshBasicMaterial({color:'#B46CFF',wireframe:true,transparent:true,opacity:.35}));g.add(core);
  function size(){const w=innerWidth,h=innerHeight;r.setPixelRatio(1);r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();g.position.x=w>960?2.2:0}
  size();addEventListener('resize',size);
  let mx=0,my=0,sp=0,run=true,vel=0,pl=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;sp=m>0?scrollY/m:0;vel=Math.min(Math.abs(scrollY-pl),90);pl=scrollY},{passive:true});
  document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)loop()});
  let t=0,last=0;stopGL=()=>{run=false;cv.remove();try{r.dispose()}catch(e){}};
  function frame(){t+=.004;pts.rotation.y=t*.6+sp*3;pts.rotation.x=sp*1.2;rings.forEach((m,i)=>{m.rotation.z+=.003*(i%2?-1:1);m.rotation.x+=.0015});vel*=.92;pts.rotation.z+=vel*.0008;const sk=1+vel*.004;rings.forEach(m=>m.scale.setScalar(sk));core.rotation.y=t*2+vel*.05;core.rotation.x=t;
    g.position.x+=((innerWidth>960?2.2-sp*5:0)-g.position.x)*.05;cam.position.z=7-sp*3;cam.position.x+=(mx*1.2-cam.position.x)*.04;cam.position.y+=(-my*.8-cam.position.y)*.04;cam.lookAt(0,0,0);r.render(sc,cam)}
  function loop(now){if(!run)return;requestAnimationFrame(loop);if(now-last<30)return;last=now;frame()}
  reduce?frame():loop();
}
addEventListener('visibilitychange',()=>{const v=$('.bg-video');if(v&&v.dataset.on){document.hidden?v.pause():v.play().catch(()=>{})}});

/* background video: only on capable devices, loaded after everything else */
function loadVideo(){const v=$('.bg-video');if(!v)return;const sd=(navigator.connection||{}).saveData;if(reduce||sd){v.remove();return}
  v.muted=true;v.setAttribute('muted','');v.src=v.dataset.src;v.dataset.on='1';v.load();const go=()=>v.play().catch(()=>{});go();
  ['touchstart','click','scroll'].forEach(ev=>addEventListener(ev,()=>{if(v.paused&&!document.hidden)go()},{once:true,passive:true}))}

/* pause CSS animations of sections that are off-screen */
if('IntersectionObserver'in window){const aio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'120px 0px'});
  const watch=()=>$$('main>section,.footer,.marquee').forEach(el=>aio.observe(el));watch();addEventListener('load',()=>setTimeout(watch,800))}

/* FPS watchdog: if the device struggles, quietly switch to lite mode */
function watchdog(){if(isLite()||reduce)return;let bad=0,frames=0,t0=0,tries=0;
  function f(now){if(document.hidden||introLive()){t0=0;frames=0;return requestAnimationFrame(f)}
    if(!t0){t0=now;frames=0}frames++;
    if(now-t0>=2000){const fps=frames/((now-t0)/1000);t0=0;tries++;bad=fps<32?bad+1:Math.max(0,bad-1);
      if(bad>=2){root.classList.add('lite');stopGL();return}
      if(tries>=6)return}
    requestAnimationFrame(f)}
  requestAnimationFrame(f)}
function introLive(){return !!document.getElementById('intro')}

addEventListener('load',()=>{initStory();setInd(links[0]);
  const idle=window.requestIdleCallback||(f=>setTimeout(f,400));
  idle(()=>{loadVideo();loadGL();watchdog()},{timeout:2500})});
})();
