/* the whole journey: the line in the header, the living pictures, the story player, the handover from one place to the next */
(function(){
var d=document,$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))},one=function(s,c){return (c||d).querySelector(s)},still=matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window,hd=one('.hd'),body=d.body;
/* things appear as you reach them */
$('[data-g]').forEach(function(g){$('[data-r]',g).forEach(function(e,i){e.style.setProperty('--i',i)})});
var seen=$('[data-r],.gap,.bigp span');if(IO&&!still){var io=new IntersectionObserver(function(L){L.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});seen.forEach(function(e){io.observe(e)})}else seen.forEach(function(e){e.classList.add('in')});
/* a picture comes alive while it is on the screen, and only then */
var save=navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||''));
if(IO&&!still&&!save){var vio=new IntersectionObserver(function(L){L.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;var p=v.play();p&&p.then(function(){v.classList.add('on')}).catch(function(){})}else v.pause()})},{rootMargin:'15% 0px 15% 0px'});$('video[data-src]').forEach(function(v){v.muted=true;vio.observe(v)})}
/* where am I on the line */
var ln=$('.ln li'),stops=$('[data-stop]'),pg=+body.dataset.n||0,last='',lb=null;
function mark(n,p){ln.forEach(function(l,i){var k=i+1;l.classList.toggle('done',k<n);l.classList.toggle('now',k===n);l.style.setProperty('--p',k<n?1:k===n?p:0)})}
function on(){var y=scrollY,h=innerHeight,n=pg,p=0,H=d.documentElement.scrollHeight-h;
 if(stops.length){n=0;stops.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<h*.5){n=+s.dataset.stop;p=Math.min(1,Math.max(0,(h*.5-r.top)/r.height))}})}else p=H>0?Math.min(1,y/H):0;
 mark(n,p);
 var el=null;$('[data-hd]').forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=30&&r.bottom>30)el=s});var c=el?el.dataset.hd:'paper';if(c!==last){last=c;hd.classList.toggle('light',c==='light')}
 /* clear only while the picture stands still behind it; once words pass under it, it gets its own ground */
 var mv=c==='paper'||el.getBoundingClientRect().top<-14;hd.classList.toggle('paper',mv);
 if(mv){var b=el||body;if(b!==lb){lb=b;hd.style.setProperty('--bg',getComputedStyle(b).getPropertyValue('--bg'))}}}
addEventListener('scroll',on,{passive:true});addEventListener('resize',on);on();
/* the story player */
var pl=one('.pl'),fr=null,back=null;
function open(src,from){if(!pl)return;back=from||null;fr=d.createElement('iframe');fr.title='The story';fr.allow='autoplay; fullscreen';fr.src=src;pl.insertBefore(fr,pl.firstChild);pl.classList.add('on');body.classList.add('playing');$('video').forEach(function(v){v.pause()});fr.addEventListener('load',function(){fr&&fr.contentWindow.focus()})}
function close(){if(!fr)return;pl.classList.remove('on','rdy');body.classList.remove('playing');var f=fr;fr=null;setTimeout(function(){f.remove()},460);$('video.on').forEach(function(v){var r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(function(){})});back&&back.focus&&back.focus({preventScroll:true})}
$('[data-play]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open(a.getAttribute('href'),a)})});
pl&&one('button',pl).addEventListener('click',close);addEventListener('keydown',function(e){if(e.key==='Escape'&&fr)close()});
addEventListener('message',function(e){if(e.origin!==location.origin||!fr||e.source!==fr.contentWindow)return;var m=e.data||{};if(m.k==='read'){close();var t=m.t&&$('.sec').filter(function(s){return s.dataset.t===m.t})[0]||one('#main .strip')||one('[data-stop]');t&&t.scrollIntoView({behavior:still?'auto':'smooth'})}else if(m.k==='go'){location.href=m.u}else if(m.k==='ready')pl.classList.add('rdy');else if(m.k==='close')close()});
if(/[?&]play\b/.test(location.search)&&pl){var b=one('[data-play]');b&&open(b.getAttribute('href'),b);history.replaceState(null,'',location.pathname+location.hash)}
/* everyone on one page */
var all=one('#all');if(all&&all.showModal){$('[data-all]').forEach(function(b){b.addEventListener('click',function(){all.showModal()})});one('button',all).addEventListener('click',function(){all.close()});$('a',all).forEach(function(a){a.addEventListener('click',function(){all.close()})})}
/* one place turns into the next */
$('[data-place]').forEach(function(a){a.addEventListener('click',function(){$('.pic').forEach(function(p){p.style.viewTransitionName=''});var p=a.classList.contains('ho')?one('.pic',a):one('.pic',a.closest('.stop')||d);if(p&&p.getBoundingClientRect().bottom>60)p.style.viewTransitionName='place'})});
addEventListener('pageshow',function(e){if(e.persisted)$('.stop .pic,.ho .pic').forEach(function(p){p.style.viewTransitionName=''})});
/* on a phone, the row of people moves by itself to the open place, until you touch it */
var fw=one('.sc0 .fw');if(fw&&innerWidth<=900&&!still){var st=null,off=false;['pointerdown','touchstart','wheel'].forEach(function(k){fw.addEventListener(k,function(){off=true},{passive:true})});requestAnimationFrame(function f(t){if(off)return;st=st||t+1200;var q=Math.min(1,Math.max(0,(t-st)/15000));fw.scrollLeft=(fw.scrollWidth-fw.clientWidth)*(q*q*(3-2*q));if(q<1)requestAnimationFrame(f)})}
var ck=one('#clock');if(ck){(function t(){ck.textContent=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())+' in Bengaluru';setTimeout(t,30000)})()}
})();
