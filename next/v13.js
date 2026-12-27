(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
/* headline: word mask */
$('.hero h1').forEach(function(h){var w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());h.innerHTML=w.map(function(x,i){return '<span class="wd" aria-hidden="true" style="--i:'+i+'"><span>'+x+'</span></span>'}).join(' ')});
requestAnimationFrame(function(){d.body.classList.add('rdy')});
/* smooth scroll */
var lenis=null;if(window.Lenis&&!rm){lenis=new Lenis({lerp:.1});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=d.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-90}):t.scrollIntoView()})});
/* reveal, with a stagger inside each group */
$('[data-g]').forEach(function(g){$('[data-r]',g).forEach(function(e,i){e.style.setProperty('--i',i)})});
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$('[data-r]').forEach(function(e){io.observe(e)})}else $('[data-r]').forEach(function(e){e.classList.add('in')});
/* numbers count up */
function count(e){var to=+e.dataset.to,t0=performance.now(),sf=e.dataset.sf||'';(function f(t){var p=Math.min(1,(t-t0)/1100);p=1-Math.pow(1-p,4);e.textContent=Math.round(to*p)+sf;if(p<1)requestAnimationFrame(f)})(t0)}
if('IntersectionObserver' in window&&!rm){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.6});$('.num[data-to]').forEach(function(e){io2.observe(e)})}
/* header band, progress bar, position readout */
var hd=d.querySelector('.hd'),bar=d.querySelector('.bar'),pos=d.querySelector('.pos'),secs=$('.sec'),cur=null;
function onS(){var y=window.scrollY,H=d.documentElement.scrollHeight-innerHeight;hd&&hd.classList.toggle('on',y>innerHeight*.35);if(bar)bar.style.transform='scaleX('+(H>0?y/H:0)+')';
 var c=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.45)c=s});
 if(c!==cur){cur&&cur.classList.remove('now');cur=c;if(c){c.classList.add('now');if(pos){pos.querySelector('b').textContent=c.dataset.n;pos.querySelector('span').textContent=c.dataset.t}}pos&&pos.classList.toggle('on',!!c)}}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();setInterval(onS,700);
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
/* cursor label */
var c=d.querySelector('.cur');if(c&&matchMedia('(hover:hover)').matches){addEventListener('mousemove',function(e){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';var t=e.target.closest&&e.target.closest('[data-cur]');if(t){c.textContent=t.dataset.cur;c.classList.add('on')}else c.classList.remove('on')},{passive:true})}
/* enlarge a picture */
var zb=d.getElementById('zb');if(zb&&zb.showModal){$('.pn button').forEach(function(b){b.addEventListener('click',function(){var i=b.querySelector('img');zb.querySelector('img').src=i.currentSrc||i.src;zb.querySelector('img').alt=i.alt;zb.showModal()})});zb.addEventListener('click',function(){zb.close()})}
/* clock */
var ck=d.getElementById('clock');if(ck){(function t(){ck.textContent=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())+' IST';setTimeout(t,30000)})()}
})();
