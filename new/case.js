(function(){
"use strict";
var D=document,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,off=[],BASE=D.currentScript.src.replace(/case\.js.*$/,''),PATH=/(^|\.)github\.io$|^localhost$/.test(location.hostname);
function $(s,c){return(c||D).querySelector(s)}function $$(s,c){return[].slice.call((c||D).querySelectorAll(s))}
function on(t,e,f,o){t.addEventListener(e,f,o);off.push(function(){t.removeEventListener(e,f,o)})}
function cl(v,a,b){return v<a?a:v>b?b:v}function ez(t){t=cl(t,0,1);return t*t*(3-2*t)}function rg(p,a,b){return cl((p-a)/(b-a),0,1)}function big(){return innerWidth>=900}
var jobs=[];function tick(){for(var i=0;i<jobs.length;i++)jobs[i]()}var q=false;function ask(){if(!q){q=true;requestAnimationFrame(function(){q=false;tick()})}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
/* something that runs only while it is on the screen */
function near(el,f,m){if(!('IntersectionObserver' in window)){f(true);return}var io=new IntersectionObserver(function(e){f(e[e.length-1].isIntersecting)},{rootMargin:m||'0px'});io.observe(el);off.push(function(){io.disconnect()})}

/* loops from the stories: a picture first, the film only while you can see it. Wide or upright, whichever fits its place */
function films(){$$('.fl').forEach(function(f){var kind='',v=null,seen=false,near_=false,src='';
 function fit(){var w=f.clientWidth,h=f.clientHeight;if(!w||!h)return;var k=w/h>1.12?'w':'p';if(k!==kind){kind=k;src=BASE+'film/'+f.dataset[k];if(v){v.remove();v=null}if(near_)pic()}var A=k==='w'?1440/650:390/430,x=+(k==='w'?f.dataset.x:f.dataset.px),iw=Math.max(w,h*A),o=iw-w<2?50:cl((x*iw-w/2)/(iw-w),0,1)*100;f.style.setProperty('--px',o.toFixed(1)+'%')}
 function pic(){f.style.backgroundImage='url("'+src+'.webp")'}
 f.fit=fit;f.play=function(){seen=true;if(RM||(navigator.connection&&navigator.connection.saveData))return;if(!v){v=D.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.addEventListener('playing',function(){v&&v.classList.add('on')});v.src=src+'.mp4';f.appendChild(v)}var p=v.play();p&&p.catch(function(){})};f.stop=function(){seen=false;v&&v.pause()};f.near=function(){if(!near_){near_=true;fit();src&&pic()}};
 fit();if(f.hasAttribute('data-now'))f.near();near(f,function(x){if(x)f.near()},'70% 0px');if(!f.closest('.view'))near(f,function(x){x?f.play():f.stop()},'-8% 0px');
 var W=innerWidth;on(window,'resize',function(){fit();if(seen&&!v)f.play()})})}

function compare(c){var i=$('input',c);function s(){c.style.setProperty('--x',i.value+'%')}on(i,'input',s);s()}
/* 6. a case study. The story runs through it as pictures; the 3D itself loads only when somebody asks for it */
function study(){var b=$('.body');if(!b)return;var M=$('main'),sl=$('.ix select'),L=$$('.ix li a'),SEC=L.map(function(a){return D.getElementById(a.getAttribute('href').slice(1))}),cur=-2,box=null,py=0,back=null;
 function open(c,from){back=from;py=scrollY;var id=M.dataset.story;box=D.createElement('div');box.className='stage';box.setAttribute('role','dialog');box.setAttribute('aria-label',M.dataset.who+' tells the story');var im=$('img',from)||null,bg=im?im.currentSrc:(($('.fl',from)||from).style.backgroundImage||'').slice(5,-2);
  box.innerHTML='<div class="bg"></div><p class="wait"><i></i>'+SKP.T('Setting the scene for {p}',{p:M.dataset.who})+'</p><iframe allow="autoplay" title="'+M.dataset.who+' tells the story"></iframe><button type="button" class="x">'+SKP.T('Close')+'</button>';$('.bg',box).style.backgroundImage='url("'+bg+'")';D.body.appendChild(box);D.documentElement.style.overflow='hidden';
  var f=$('iframe',box),t0=Date.now();box.m=function(e){if(e.source!==f.contentWindow||!e.data||e.data.from!=='story')return;var k=e.data.k;if(k==='ready'){f.contentWindow.postMessage({to:'story',k:'play',c:c},'*');box.classList.add('on');f.focus()}else if(k==='close')end();else if(k==='read'){end();var i=L.findIndex(function(a){return D.getElementById(a.getAttribute('href').slice(1)).dataset.t===e.data.t}),t=i>=0?SEC[i]:b;t.scrollIntoView()}else if(k==='next'){end();var n=$('.nx');n&&n.click()}};
  addEventListener('message',box.m);box.w=setTimeout(function(){if(box&&!box.classList.contains('on'))$('.wait',box).lastChild.textContent=SKP.T('Still loading. The connection is slow, or this device can’t show 3D. The case study below has everything.')},20000);$('.x',box).onclick=end;f.src=BASE+'stories/'+id+'.html';$('.x',box).focus();$$('.fl').forEach(function(e){e.stop()})}
 function end(){if(!box)return;removeEventListener('message',box.m);clearTimeout(box.w);box.remove();box=null;D.documentElement.style.overflow='';scrollTo({top:py,behavior:'instant'});back&&back.focus({preventScroll:true});var t=$('.top .fl');if(t&&scrollY<innerHeight*.7)t.play()}
 on(D,'keydown',function(e){if(e.key==='Escape')end()});$$('.pl,.part').forEach(function(x){on(x,'click',function(){open(+x.dataset.c,x)})});off.push(end);
 jobs.push(function(){var k=-1;SEC.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.45)k=i});if(k!==cur){cur=k;sl.selectedIndex=k+1;L.forEach(function(a,i){i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});var a=L[k];if(a&&a.parentNode.parentNode.scrollHeight>a.parentNode.parentNode.clientHeight)a.parentNode.parentNode.scrollTop=a.offsetTop-80}});
 on(sl,'change',function(){var e=D.getElementById(sl.value);e?e.scrollIntoView():scrollTo(0,0)});
 /* on a phone the short read comes first; the full story is one tap away */
 function much(m){b.classList.toggle('short',m==='short');$$('.sw button').forEach(function(e){e.setAttribute('aria-pressed',e.dataset.m===m)})}var m0;try{m0=sessionStorage.getItem('sk-much')}catch(e){}much(!SKP.short&&innerWidth>=900&&m0==='full'?'full':'short');
 $$('.sw button').forEach(function(x){on(x,'click',function(){var c=cur>=0?SEC[cur]:null;much(x.dataset.m);try{sessionStorage.setItem('sk-much',x.dataset.m)}catch(e){}var nt=$('.enn');if(nt){nt.hidden=SKP.short&&x.dataset.m==='short';if(!nt.hidden){(c||$('.cx').firstChild).before(nt);nt.scrollIntoView();ask();return}}if(c)c.scrollIntoView();ask()})});
 $$('.gal').forEach(function(g){var d=false,x=0,v=0;on(g,'pointerdown',function(e){if(e.pointerType!=='mouse')return;d=true;x=e.clientX;v=0;g.classList.add('drag');g.setPointerCapture(e.pointerId)});on(g,'pointermove',function(e){if(!d)return;v=e.clientX-x;x=e.clientX;g.scrollLeft-=v});function u(){if(!d)return;d=false;g.classList.remove('drag');(function f(){if(d||Math.abs(v)<.5)return;g.scrollLeft-=v;v*=.93;requestAnimationFrame(f)})()}on(g,'pointerup',u);on(g,'pointercancel',u)});
 var z=$('dialog');if(z&&z.showModal){$$('.pn button').forEach(function(p){on(p,'click',function(){var i=$('img',p),o=$('img',z);o.src=i.currentSrc||i.src;o.alt=i.alt;z.showModal()})});on(z,'click',function(){z.close()})}
 off.push(function(){D.documentElement.style.overflow=''})}

/* the header, the menu and the way out: inside another page, the links ask it to change the page */
var LAYER=window.name==='sk-page';
function go(u){var p=new URL(u,location.href),h=p.hash.slice(1),f=p.href.split('#')[0].slice(BASE.length);parent.postMessage({from:'sk-page',u:/^(work|case-studies\/)/.test(f)?f:(h||'open')},'*')}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||a.target||/^(#|mailto:)/.test(a.getAttribute('href')))return;if(LAYER){e.preventDefault();go(a.href)}});
var mn=$('.menu');$('[data-menu]').onclick=function(){mn.hidden=false;$('.mx').focus()};$('.mx').onclick=function(){mn.hidden=true};mn.addEventListener('click',function(e){if(e.target.closest('a'))mn.hidden=true});
var T0=$('.top0'),ly=0,HDARK=$$('.ch,.nx');jobs.push(function(){var y=scrollY;if(y>ly+3&&y>innerHeight*.4)T0.classList.add('u');else if(y<ly-3)T0.classList.remove('u');ly=y;var d=HDARK.some(function(e){var r=e.getBoundingClientRect();return r.top<42&&r.bottom>42});T0.classList.toggle('w',d);T0.classList.toggle('b',!d)});
/* the product turns to face you, and fills the screen */
(function(){var c=$('.ch');if(!c)return;var s=$('.slab',c),t=$('.ct',c),m=c.dataset.m,pt=s.classList.contains('pt0'),sm=0,mx=0,my=0,tx=0,ty=0,on_=true;addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}},{passive:true});near(c,function(v){on_=v;v&&requestAnimationFrame(f)});
 function f(){if(!on_)return;requestAnimationFrame(f);var W=innerWidth,H=innerHeight,ph=W<H,p=cl(scrollY/(c.offsetHeight-H),0,1);sm+=(p-sm)*(RM?1:.12);mx+=(tx-mx)*.07;my+=(ty-my)*.07;var a=ez(cl(sm/.72,0,1)),i=1-a,X=(ph?0:pt?.24:.3)*W*i,Y=(ph?.04:m==='f'?.1:pt?.05:0)*H*i,k=(ph?(pt?.82:1):pt?.8:.72)+(1-(ph?(pt?.82:1):pt?.8:.72))*a,R='';
  if(ph)Y-=H*.2*a;if(m==='r')R='rotateY('+(-40*i+mx*5*i)+'deg) rotateX('+(8*i-my*4*i)+'deg)';else if(m==='l')R='rotateY('+(34*i+mx*6*i)+'deg) rotateX('+(10*i-my*4*i)+'deg) rotateZ('+(-4*i)+'deg)';else if(m==='f')R='rotateX('+(52*i-my*5*i)+'deg) rotateZ('+(-24*i+mx*4*i)+'deg)';else R='rotateY('+(-34*i+360*(1-Math.pow(1-cl(performance.now()-T1,0,1300)/1300,3))-360+mx*8)+'deg) rotateZ('+(7*i)+'deg)';
  s.style.transform='translate3d('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px,0) scale('+k.toFixed(4)+') '+R;t.style.opacity=1-cl((sm-.12)/.3,0,1);t.style.transform='translateY('+(-cl(sm/.5,0,1)*(ph?6:12))+'vh)'}
 var T1=performance.now();f()})();
/* the lead lights up as you read */
(function(){var h=$('.ld0');if(!h)return;var s=$$('span',h);jobs.push(function(){var r=h.getBoundingClientRect(),n=Math.ceil(rg(innerHeight*.88-r.top,0,r.height+innerHeight*.28)*(s.length+1));s.forEach(function(e,i){e.classList.toggle('l',i<n)})})})();
/* the play button comes to your pointer */
(function(){var b=$('.th .sc');if(!b)return;var p=$('.pb',b),x=0,y=0,tx=0,ty=0,r=0;function f(){x+=(tx-x)*.14;y+=(ty-y)*.14;p.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';if(Math.abs(tx-x)+Math.abs(ty-y)>.3)requestAnimationFrame(f);else r=0}function st(){if(!r){r=1;requestAnimationFrame(f)}}b.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||RM)return;var q=b.getBoundingClientRect();tx=e.clientX-q.left-q.width*.68;ty=e.clientY-q.top-q.height*.5;st()});b.addEventListener('pointerleave',function(){tx=ty=0;st()})})();
/* every picture arrives as a drawing in the project's colour, and stands up */
if(!RM)$$('.pn button').forEach(function(b){var i=$('img',b);if(!i||b.querySelector('.cmp'))return;var g=D.createElement('span');g.className='gx';i.before(g);g.append(i);jobs.push(function(){var r=b.getBoundingClientRect(),H=innerHeight;if(r.top>H*1.2||r.bottom<-100)return;var t=1-ez(rg(H-r.top,0,Math.min(r.height,H)*.62));g.style.transform=t>.001?'rotateX('+(-24*t).toFixed(2)+'deg) translateY('+(t*30).toFixed(1)+'px)':'none';g.style.setProperty('--q',(t*.9).toFixed(3))})});
(function(){var n=$('.nx');n&&jobs.push(function(){var r=n.getBoundingClientRect();n.style.setProperty('--w',ez(rg(innerHeight-r.top,0,r.height*1.1)).toFixed(3))})})();
/* back to the top, with how far you have read under it */
(function(){var b=$('[data-top]');if(!b)return;b.onclick=function(){scrollTo({top:0,behavior:RM||scrollY>innerHeight*12?'auto':'smooth'});b.blur()};jobs.push(function(){b.style.setProperty('--p',rg(scrollY,0,D.documentElement.scrollHeight-innerHeight*1.6).toFixed(3))})})();
films();study();$$('.cmp').forEach(compare);tick();addEventListener('load',ask);
})();
