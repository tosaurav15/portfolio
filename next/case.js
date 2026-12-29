/* what only the written case study needs */
(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
/* numbers count up */
function count(e){var to=+e.dataset.to,t0=performance.now(),sf=e.dataset.sf||'';(function f(t){var p=Math.min(1,(t-t0)/1100);p=1-Math.pow(1-p,4);e.textContent=Math.round(to*p)+sf;if(p<1)requestAnimationFrame(f)})(t0)}
if('IntersectionObserver' in window&&!rm){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.6});$('.num[data-to]').forEach(function(e){io2.observe(e)})}
var secs=$('.sec'),cur=null;function onS(){var c=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.45)c=s});if(c!==cur){cur&&cur.classList.remove('now');cur=c;c&&c.classList.add('now')}}addEventListener('scroll',onS,{passive:true});onS();
/* gallery: drag with inertia */
$('.gal').forEach(function(g){var tr=g.querySelector('.tr'),x=0,v=0,down=false,px=0,moved=0,max=function(){return Math.max(0,tr.scrollWidth-innerWidth)};
 function set(){x=Math.min(0,Math.max(-max(),x));tr.style.transform='translate3d('+x+'px,0,0)'}
 g.addEventListener('pointerdown',function(e){down=true;px=e.clientX;v=0;moved=0;g.classList.add('drag');g.setPointerCapture(e.pointerId)});
 g.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-px;px=e.clientX;x+=dx;v=dx;moved+=Math.abs(dx);set()});
 function up(){if(!down)return;down=false;g.classList.remove('drag');(function f(){if(down||Math.abs(v)<.3)return;x+=v;v*=.94;set();requestAnimationFrame(f)})()}
 g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
 g.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x-=e.deltaX;set()}},{passive:false});
 g.tabIndex=0;g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){x-=innerWidth*.4;tr.style.transition='transform .7s cubic-bezier(.19,1,.22,1)';set()}if(e.key==='ArrowLeft'){x+=innerWidth*.4;tr.style.transition='transform .7s cubic-bezier(.19,1,.22,1)';set()}});
 g.addEventListener('pointerdown',function(){tr.style.transition='none'});
 if(!rm){var st=null;addEventListener('scroll',function(){if(down)return;var r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(st===null)st=scrollY;var k=Math.min(1,Math.max(0,(scrollY-st)/900));if(moved<4){x=-k*Math.min(max(),innerWidth*.28);tr.style.transform='translate3d('+x+'px,0,0)'}},{passive:true})}});
/* enlarge a picture */
var zb=d.getElementById('zb');if(zb&&zb.showModal){$('.pn button').forEach(function(b){b.addEventListener('click',function(){var i=b.querySelector('img');zb.querySelector('img').src=i.currentSrc||i.src;zb.querySelector('img').alt=i.alt;zb.showModal()})});zb.addEventListener('click',function(){zb.close()})}
})();
