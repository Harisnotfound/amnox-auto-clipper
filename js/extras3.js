(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const hero=$('#hero');
/* hero effect layers */
const fx=document.createElement('div');fx.className='hero-fx';fx.setAttribute('aria-hidden','true');
fx.innerHTML='<div class="fx-in" id="fxIn"><i class="blob bl1"></i><i class="blob bl2"></i><i class="blob bl3"></i></div><i class="hero-grid"></i><i class="hero-spot" id="heroSpot"></i>'+
 [8,22,38,52,66].map((t,i)=>`<i class="streak" style="--t:${t}%;--d:${i*1.1}s"></i>`).join('');
hero.prepend(fx);
/* cycling workflow line */
const words=['Find the moments','Shape the frame','Style the captions'];
const cy=document.createElement('p');cy.className='cycle';cy.innerHTML='<span class="cwin"><span class="ccol">'+words.map(w=>`<i>${w}</i>`).join('')+'<i>'+words[0]+'</i></span></span>';
$('.hero-copy .lead').after(cy);
{const col=$('.ccol',cy);let n=0;setInterval(()=>{if(document.hidden)return;n++;col.style.transform=`translateY(-${n*1.6}em)`;if(n===words.length){setTimeout(()=>{col.style.transition='none';col.style.transform='translateY(0)';n=0;void col.offsetHeight;col.style.transition=''},720)}},2200)}
/* rotating badge */
const bd=document.createElement('div');bd.className='badge';bd.innerHTML='<svg viewBox="0 0 150 150" aria-hidden="true"><defs><path id="bc" d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs><text><textPath href="#bc">WINDOWS DESKTOP APP ✦ 3 FREE CLIPS TO TRY ✦</textPath></text></svg><img src="assets/amnox-mark.png" alt="">';
$('#heroStage').append(bd);
const cue=$('.scroll-cue');if(cue)cue.insertAdjacentHTML('afterbegin','<span class="mouse"></span>');
if(reduce)return;
const L=document.documentElement.classList.contains('lite');
/* mouse: spotlight + parallax of aurora layer */
if(fine&&!L){const fi=$('#fxIn'),sp=$('#heroSpot');hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;sp.style.setProperty('--hx',x*100+'%');sp.style.setProperty('--hy',y*100+'%');fi.style.transform=`translate(${(.5-x)*50}px,${(.5-y)*40}px)`})}
/* entrance choreography after the intro leaves */
function enter(){const g=gsap;if(!g)return;
  if(L){const tl=g.timeline({defaults:{ease:'power3.out'}});
    tl.from('.nav',{opacity:0,duration:.6}).from('.hero .lead,.hero .cycle,.hero .fine',{y:20,opacity:0,stagger:.08,duration:.6},.2)
      .from('.hero .actions .btn',{y:20,opacity:0,stagger:.1,duration:.6,clearProps:'transform,opacity'},.3)
      .from('#appCard',{y:30,opacity:0,duration:.8,clearProps:'transform,opacity'},.2).from('.chip',{opacity:0,stagger:.1,duration:.5},.6);return}
  const tl=g.timeline({defaults:{ease:'power4.out'}});
  tl.from('.nav',{top:-90,opacity:0,duration:.9})
    .from('.hero .lead,.hero .cycle,.hero .fine',{y:30,opacity:0,stagger:.12,duration:.8},.5)
    .from('.hero .actions .btn',{y:40,opacity:0,scale:.8,stagger:.15,duration:.8,ease:'back.out(1.8)',clearProps:'transform,opacity'},.7)
    .fromTo('#appCard',{rotateY:-70,rotateX:35,z:-700,scale:.6,opacity:0},{rotateY:-14,rotateX:7,z:0,scale:1,opacity:1,duration:1.6,ease:'expo.out',clearProps:'transform,opacity'},.2)
    .from('.ring',{scale:.2,opacity:0,stagger:.2,duration:1.4},.4)
    .from('.chip',{scale:0,opacity:0,stagger:.14,duration:.7,ease:'back.out(2.2)'},1)
    .from('.badge',{scale:0,rotate:-180,opacity:0,duration:1.1,ease:'back.out(1.6)'},1.3)
    .from('.rail a',{scale:0,stagger:.06,duration:.4},1.4);
}
let tries=0;const w=setInterval(()=>{tries++;if(!$('#intro')||tries>80){clearInterval(w);if(window.gsap)enter();else addEventListener('load',enter)}},100);
/* hero scroll extras: grid + aurora drift with scroll */
addEventListener('load',()=>{if(L||!window.gsap||!window.ScrollTrigger)return;
  gsap.to('.hero-grid',{y:160,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.bl1',{y:200,x:-80,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.badge',{y:-160,rotate:120,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero h1',{letterSpacing:'.04em',ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 40%',scrub:true}});
});
})();
