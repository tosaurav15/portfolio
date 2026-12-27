/* v14: the staged screens in the featured case studies on the home page (27 Dec 2026). The opening scene is hero3d.js. */
(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&innerWidth>900;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
var st=[].slice.call(d.querySelectorAll('.stg'));
if(st.length){var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18}):null;
st.forEach(function(s){if(io)io.observe(s);else s.classList.add('in');
var r=s.querySelector('.stg-r'),cap=s.nextElementSibling,ck=cap&&cap.querySelector('.k'),ct=cap&&cap.querySelector('.t'),ws=[].slice.call(s.querySelectorAll('.win'));s._r=r;s._x=s._y=s._tx=s._ty=0;
ws.forEach(function(w,i){function f(){if(ct){ck.textContent='0'+(i+1)+' / 0'+ws.length;ct.textContent=w.dataset.c}}w.addEventListener('mouseenter',f);w.addEventListener('focus',f)});
if(fine&&!rm){s.addEventListener('mousemove',function(e){var b=s.getBoundingClientRect();s._tx=((e.clientX-b.left)/b.width-.5)*9;s._ty=((e.clientY-b.top)/b.height-.5)*-6});s.addEventListener('mouseleave',function(){s._tx=s._ty=0})}});
if(!rm)(function loop(){st.forEach(function(s){var b=s.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)return;var p=clamp((b.top+b.height/2-innerHeight/2)/innerHeight,-1,1);
s._x+=(s._tx-s._x)*.08;s._y+=(s._ty-s._y)*.08;s._r.style.setProperty('--p',p.toFixed(3));if(innerWidth>900){s._r.style.setProperty('--ry',(s._x+p*5).toFixed(2)+'deg');s._r.style.setProperty('--rx',(s._y+p*-3).toFixed(2)+'deg')}});requestAnimationFrame(loop)})()}
})();
