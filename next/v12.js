(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&innerWidth>900;
d.documentElement.classList.add('js');
try{var c=d.createElement('canvas');c.width=c.height=220;var x=c.getContext('2d'),im=x.createImageData(220,220);for(var i=0;i<im.data.length;i+=4){var v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);d.getElementById('grain').style.backgroundImage='url('+c.toDataURL()+')'}catch(e){}
var secs=[].slice.call(d.querySelectorAll('[data-tone]')),mark=d.getElementById('mark'),hd=d.querySelector('.hd'),say=d.querySelector('.big');
var ws=[];if(say){say.innerHTML=say.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');ws=say.querySelectorAll('.w')}
function frame(){var m=innerHeight*.55,t='light';secs.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=m&&r.bottom>m)t=s.dataset.tone});d.body.dataset.tone=t;hd.classList.toggle('solid',scrollY>innerHeight*.5);
var h=d.documentElement.scrollHeight-innerHeight;mark.style.transform='translateY('+(h>0?scrollY/h:0)*(innerHeight-9)+'px)';
if(!say)return;var r=say.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.82-r.top)/(r.height+innerHeight*.25))),n=Math.round(p*ws.length);for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',i<n)}
var tk=0;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){frame();tk=0})}},{passive:true});addEventListener('resize',frame);frame();
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});d.querySelectorAll('[data-rv]').forEach(function(e){io.observe(e)})}else d.querySelectorAll('[data-rv]').forEach(function(e){e.classList.add('in')});
var ri=[].slice.call(d.querySelectorAll('.reel img')),cap=d.querySelector('.reel .cap'),k=0;function show(n){ri.forEach(function(e){e.classList.remove('was')});ri[k].classList.replace('on','was');k=n%ri.length;ri[k].classList.add('on');cap.textContent=ri[k].dataset.n}
if(ri.length){ri[0].classList.add('on');cap.textContent=ri[0].dataset.n;if(!rm)setInterval(function(){show(k+1)},2800)}
if(fine){var cur=d.getElementById('cur'),lab=cur.firstChild,pv=d.getElementById('pv'),mx=0,my=0,cx=0,cy=0,px=0,py=0;
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;cur.classList.add('on')});
(function loop(){cx+=(mx-cx)*.28;cy+=(my-cy)*.28;px+=(mx-px)*.12;py+=(my-py)*.12;cur.style.transform='translate('+cx+'px,'+cy+'px)';pv.style.transform='translate('+(px+70)+'px,'+(py-40)+'px) rotate('+Math.max(-6,Math.min(6,(mx-px)*.04)).toFixed(2)+'deg)';requestAnimationFrame(loop)})();
d.querySelectorAll('[data-cur]').forEach(function(e){e.addEventListener('mouseenter',function(){lab.textContent=e.dataset.cur;cur.classList.add('big')});e.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
d.querySelectorAll('.ix').forEach(function(e){e.addEventListener('mouseenter',function(){pv.src=e.dataset.img;pv.classList.add('on')});e.addEventListener('mouseleave',function(){pv.classList.remove('on')})})}
if(window.Lenis&&!rm){var l=window.__l=new Lenis({lerp:.1,smoothWheel:true});(function raf(t){l.raf(t);requestAnimationFrame(raf)})(0)}
var ck=d.getElementById('clock');function tm(){ck.textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST'}tm();setInterval(tm,30000)})();
(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,wide=innerWidth>900,fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&wide;
function each(s,f){[].forEach.call(d.querySelectorAll(s),f)}
function count(){each('[data-to]',function(e){var to=+e.dataset.to,sf=e.dataset.sf||'',t0=performance.now();if(rm){e.textContent=to.toLocaleString('en-US')+sf;return}(function s(t){var p=Math.min(1,(t-t0)/900);p=1-Math.pow(1-p,4);e.textContent=Math.round(to*p).toLocaleString('en-US')+sf;if(p<1)requestAnimationFrame(s)})(t0)})}
function ready(){d.body.classList.add('rdy');count()}
var ld=d.getElementById('ld');if(rm||!ld){if(ld)ld.remove();ready()}else{var lv=d.getElementById('ldv'),ls=d.getElementById('lds'),st=['Draft','Submitted','In review','Approved','?'],t0=performance.now();
(function step(t){var p=Math.min(1,(t-t0)/1500),i=Math.min(st.length-1,Math.floor(p*st.length));lv.textContent=Math.round(p*100);ls.lastChild.textContent=st[i];ls.classList.toggle('q',i===st.length-1);if(p<1)requestAnimationFrame(step);else{ld.classList.add('done');setTimeout(ready,380);setTimeout(function(){ld.remove()},1400)}})(t0)}
each('[data-sp]',function(e){var i=0;e.innerHTML=e.textContent.trim().split(/\s+/).map(function(w){return '<span class="wd"><span style="--i:'+(i++)+'">'+w+'</span></span>'}).join(' ')});
each('.wm',function(e){var i=0;e.innerHTML=e.textContent.split('').map(function(c){return c===' '?' ':'<span style="--i:'+(i++)+'">'+c+'</span>'}).join('')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.2});each('[data-sp],.wm',function(e){io.observe(e)})}else each('[data-sp],.wm',function(e){e.classList.add('in')});
var steps=[].slice.call(d.querySelectorAll('.pstep')),pw=d.querySelector('.pinw'),pn=d.getElementById('pn'),bars=d.querySelectorAll('.pbar i'),cur=-1;
function pin(){if(!pw)return;if(!wide){steps.forEach(function(s){s.classList.add('on')});return}var r=pw.getBoundingClientRect(),p=Math.max(0,Math.min(.9999,-r.top/(r.height-innerHeight))),f=p*steps.length,i=Math.floor(f);
for(var b=0;b<bars.length;b++)bars[b].style.setProperty('--p',b<i?1:b===i?f-i:0);if(i!==cur){cur=i;steps.forEach(function(s,k){s.classList.toggle('on',k===i)});pn.textContent='0'+(i+1);pn.classList.remove('roll');void pn.offsetWidth;pn.classList.add('roll')}}
var par=[].slice.call(d.querySelectorAll('.shots a:first-child'));function para(){if(!wide||rm)return;par.forEach(function(a){var r=a.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;a.firstChild.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)/innerHeight*-46).toFixed(1)+'px')})}
var mq=d.querySelector('.mqi'),mx=0,ly=scrollY,vel=0,dir=-1;
function loop(){var dy=scrollY-ly;ly=scrollY;vel+=(dy-vel)*.12;if(Math.abs(dy)>1)dir=dy>0?-1:1;if(mq&&!rm){var half=mq.scrollWidth/2;mx+=dir*(1.2+Math.abs(vel)*.55);if(mx<-half)mx+=half;if(mx>0)mx-=half;mq.style.transform='translate3d('+mx.toFixed(1)+'px,0,0) skewX('+Math.max(-8,Math.min(8,vel*-.25)).toFixed(2)+'deg)'}pin();para();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
if(fine&&!rm){var reel=d.querySelector('.reel'),hm=d.querySelector('.hero'),tx=0,ty=0,rx=0,ry=0;if(reel)hm.addEventListener('mousemove',function(e){tx=(e.clientX/innerWidth-.5)*7;ty=(e.clientY/innerHeight-.5)*-6});if(reel)hm.addEventListener('mouseleave',function(){tx=ty=0});
if(reel)(function tl(){rx+=(tx-rx)*.07;ry+=(ty-ry)*.07;reel.style.transform='rotateY('+rx.toFixed(2)+'deg) rotateX('+ry.toFixed(2)+'deg)';requestAnimationFrame(tl)})();
each('.btn,.talk',function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transition='transform .15s linear';b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.32).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.45).toFixed(1)+'px)'});b.addEventListener('mouseleave',function(){b.style.transition='transform .7s cubic-bezier(.19,1,.22,1)';b.style.transform=''})});
var CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ/+?';each('[data-sc]',function(e){var o=e.textContent,busy=0;e.addEventListener('mouseenter',function(){if(busy)return;busy=1;var f=0,n=14;(function s(){f++;var k=f/n*o.length;e.textContent=o.split('').map(function(c,i){return i<k||c===' '||c==='\u2197'?c:CH[Math.floor(Math.random()*CH.length)]}).join('');if(f<n)setTimeout(s,28);else{e.textContent=o;busy=0}})()})});
var wm=d.querySelector('.wm');if(wm){var ls2=wm.querySelectorAll('span');wm.addEventListener('mousemove',function(e){ls2.forEach(function(s){var r=s.getBoundingClientRect(),dd=Math.abs(e.clientX-(r.left+r.width/2));s.style.translate='0 '+(-Math.max(0,1-dd/(innerWidth*.16))*innerWidth*.022).toFixed(1)+'px'})});wm.addEventListener('mouseleave',function(){ls2.forEach(function(s){s.style.translate='0 0'})})}}
})();
(function(){var t=document.querySelector('.track');if(!t)return;var down=0,sx=0,sl=0,v=0,lx=0,raf=0;
[].forEach.call(t.children,function(c,i){c.style.setProperty('--r',((i%3)-1)*1.2+'deg')});
t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=1;sx=lx=e.clientX;sl=t.scrollLeft;v=0;t.classList.add('drag');cancelAnimationFrame(raf)});
addEventListener('pointermove',function(e){if(!down)return;t.scrollLeft=sl-(e.clientX-sx);v=lx-e.clientX;lx=e.clientX});
addEventListener('pointerup',function(){if(!down)return;down=0;t.classList.remove('drag');(function g(){t.scrollLeft+=v;v*=.94;if(Math.abs(v)>.4)raf=requestAnimationFrame(g)})()});
t.addEventListener('click',function(e){if(Math.abs(t.scrollLeft-sl)>6)e.preventDefault()},true)})();

(function(){var d=document,h=d.querySelector('.lg');if(!h||!h.shadowRoot)return;var r=h.shadowRoot,toc=d.querySelector('.toc'),links=[],secs=[].slice.call(r.querySelectorAll('section[id]')).filter(function(s){return s.querySelector('h2')});
secs.forEach(function(s){var li=d.createElement('li'),a=d.createElement('a');a.href='#'+s.id;a.textContent=s.querySelector('h2').textContent;a.onclick=function(e){e.preventDefault();var y=s.getBoundingClientRect().top+scrollY-90;if(window.__l)window.__l.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})};li.appendChild(a);toc.appendChild(li);links.push(a)});
function cur(){var m=innerHeight*.4,k=-1;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<=m)k=i});links.forEach(function(a,i){a.classList.toggle('cur',i===k)})}addEventListener('scroll',cur,{passive:true});cur();
var z=d.getElementById('zb');r.addEventListener('click',function(e){var t=e.target;if(t.tagName==='IMG'){z.firstChild.src=t.currentSrc||t.src;z.firstChild.alt=t.alt;z.showModal()}});z.addEventListener('click',function(){z.close()})})();
