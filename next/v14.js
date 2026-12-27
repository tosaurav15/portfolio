/* v14: the hero stack and the staged screens on the home page (27 Dec 2026). No library. */
(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&innerWidth>900;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
var R=d.querySelector('.stk-r'),hero=d.querySelector('.hero');
if(R&&hero){var cap=d.querySelector('.stk-cap'),cn=cap&&cap.querySelector('.n'),ct=cap&&cap.querySelector('.t'),n0=cn?cn.textContent:'',t0=ct?ct.textContent:'';
var on=false,sp=0,rx=0,rz=0,trx=0,trz=0;
function base(){return innerWidth>900?clamp(Math.min(innerWidth/1440,innerHeight/860)*54,30,90):Math.max(22,innerWidth*.072)}
function fit(){R.style.setProperty('--dy','0px');R.style.setProperty('--fs','1');if(innerWidth<=900)return;
var o=[R.style.getPropertyValue('--sp'),R.style.getPropertyValue('--rx'),R.style.getPropertyValue('--rz')];R.style.setProperty('--sp',base()+'px');R.style.setProperty('--rx','0deg');R.style.setProperty('--rz','0deg');
var t=1e9,b=-1e9;[].forEach.call(R.querySelectorAll('.ly'),function(l){var r=l.getBoundingClientRect();t=Math.min(t,r.top);b=Math.max(b,r.bottom)});
var nv=d.querySelector('.hd nav'),h1=hero.querySelector('h1'),top=(nv?nv.getBoundingClientRect().bottom:60)+16+scrollY,bot=h1.getBoundingClientRect().top-8+scrollY;t+=scrollY;b+=scrollY;
var H=b-t,A=Math.max(120,bot-top),f=Math.min(1,A/H),c=(t+b)/2,want=top+A/2;R.style.setProperty('--fs',f.toFixed(3));R.style.setProperty('--dy',(want-c).toFixed(1)+'px');
R.style.setProperty('--sp',o[0]||'0px');R.style.setProperty('--rx',o[1]||'0deg');R.style.setProperty('--rz',o[2]||'0deg')}
fit();addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);
function start(){on=true}
if(d.body.classList.contains('rdy')||rm)start();else{var mo=new MutationObserver(function(){if(d.body.classList.contains('rdy')){mo.disconnect();setTimeout(start,200)}});mo.observe(d.body,{attributes:true,attributeFilter:['class']});setTimeout(start,4000)}
if(fine&&!rm){hero.addEventListener('mousemove',function(e){trz=(e.clientX/innerWidth-.5)*18;trx=(e.clientY/innerHeight-.5)*-9});hero.addEventListener('mouseleave',function(){trx=trz=0})}
[].forEach.call(R.querySelectorAll('.ly'),function(l){function i(){if(cn){cn.textContent=l.dataset.n;ct.textContent=l.dataset.c}}function o(){if(cn){cn.textContent=n0;ct.textContent=t0}}l.addEventListener('mouseenter',i);l.addEventListener('focus',i);l.addEventListener('mouseleave',o);l.addEventListener('blur',o)});
(function loop(){var h=hero.offsetHeight||1,p=clamp(scrollY/h,0,1),t=on?base()*(1+p*1.6):0;
if(rm){sp=t;rx=0;rz=0}else{sp+=(t-sp)*.055;rx+=(trx-p*8-rx)*.07;rz+=(trz+p*24-rz)*.07}
if(scrollY<h*1.3){R.style.setProperty('--sp',sp.toFixed(2)+'px');R.style.setProperty('--rx',rx.toFixed(2)+'deg');R.style.setProperty('--rz',rz.toFixed(2)+'deg')}
requestAnimationFrame(loop)})()}
var st=[].slice.call(d.querySelectorAll('.stg'));
if(st.length){var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18}):null;
st.forEach(function(s){if(io)io.observe(s);else s.classList.add('in');
var r=s.querySelector('.stg-r'),cap=s.nextElementSibling,ck=cap&&cap.querySelector('.k'),ct=cap&&cap.querySelector('.t'),ws=[].slice.call(s.querySelectorAll('.win'));s._r=r;s._x=s._y=s._tx=s._ty=0;
ws.forEach(function(w,i){function f(){if(ct){ck.textContent='0'+(i+1)+' / 0'+ws.length;ct.textContent=w.dataset.c}}w.addEventListener('mouseenter',f);w.addEventListener('focus',f)});
if(fine&&!rm){s.addEventListener('mousemove',function(e){var b=s.getBoundingClientRect();s._tx=((e.clientX-b.left)/b.width-.5)*9;s._ty=((e.clientY-b.top)/b.height-.5)*-6});s.addEventListener('mouseleave',function(){s._tx=s._ty=0})}});
if(!rm)(function loop(){st.forEach(function(s){var b=s.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)return;var p=clamp((b.top+b.height/2-innerHeight/2)/innerHeight,-1,1);
s._x+=(s._tx-s._x)*.08;s._y+=(s._ty-s._y)*.08;s._r.style.setProperty('--p',p.toFixed(3));if(innerWidth>900){s._r.style.setProperty('--ry',(s._x+p*5).toFixed(2)+'deg');s._r.style.setProperty('--rx',(s._y+p*-3).toFixed(2)+'deg')}});requestAnimationFrame(loop)})()}
})();
