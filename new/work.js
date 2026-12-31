(function(){'use strict';
var D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion:reduce)').matches,LAYER=window.name==='sk-page',BASE=D.currentScript.src.replace(/work\.js.*$/,'');
function go(u){var p=new URL(u,location.href),h=p.hash.slice(1),f=p.href.split('#')[0].slice(BASE.length);parent.postMessage({from:'sk-page',u:/^(work|case-studies\/)/.test(f)?f:(h||'open')},'*')}
var mn=$('.menu');$('[data-menu]').onclick=function(){mn.hidden=false;$('.mx').focus()};$('.mx').onclick=function(){mn.hidden=true};mn.addEventListener('click',function(e){if(e.target.closest('a'))mn.hidden=true});
var S=$('.wk'),P=$('.wp'),C=$$('.wc'),I=$$('.wi'),G=$('.wgo'),N=$('.wn b'),T0=$('.top0'),n=C.length,v=0,cur=0,mx=0,my=0,tx=0,ty=0,ly=0,drag=null,moved=0,rgb,tone=function(){rgb=C.map(function(c,k){var h=k?c.dataset.c:SKP.pal.bd;return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})})};tone();addEventListener('sk-color',tone);
function cl(v,a,b){return Math.max(a,Math.min(b,v))}function span(){return S.offsetHeight-innerHeight}function at(i){return S.offsetTop+span()*(i+.0)/(n-1)}
function to(i){scrollTo({top:at(cl(i,0,n-1)),behavior:RM?'auto':'smooth'})}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}},{passive:true});
function f(){requestAnimationFrame(f);var y=scrollY,W=innerWidth,H=innerHeight,ph=W<H,on=y<S.offsetHeight;if(y>ly+3&&y>S.offsetHeight-H*.6)T0.classList.add('u');else if(y<ly-3||y<S.offsetHeight-H)T0.classList.remove('u');ly=y;T0.classList.toggle('w',y<S.offsetHeight-42);if(!on)return;
 var t=cl(y/span(),0,1)*(n-1);v+=(t-v)*(RM?1:.11);mx+=(tx-mx)*.07;my+=(ty-my)*.07;var i0=Math.floor(v),q=v-i0,a=rgb[i0],b=rgb[Math.min(n-1,i0+1)],e=q*q*(3-2*q);P.style.background='rgb('+a.map(function(x,k){return Math.round(x+(b[k]-x)*e)})+')';
 C.forEach(function(c,i){var d=i-v,z=Math.abs(d);c.style.visibility=z>2.6?'hidden':'';if(z>2.6)return;var s=Math.sign(d),k=Math.min(1,z);c.style.transform='translate3d('+((ph?.62:.47)*W*s*k+Math.max(0,z-1)*s*W*.16).toFixed(1)+'px,'+(k*H*.02).toFixed(1)+'px,'+(-k*340-Math.max(0,z-1)*220).toFixed(1)+'px) rotateY('+(-s*k*46+mx*7*(1-k)-(1-k)*4).toFixed(2)+'deg) rotateX('+((1-k)*(-my*5+3)).toFixed(2)+'deg)';c.style.zIndex=20-Math.round(z*4);c.tabIndex=z<.5?0:-1});
 var k=Math.round(v);if(k!==cur){cur=k;I.forEach(function(x,i){x.classList.toggle('on',i===k)});G.href=C[k].href;N.textContent=k+1}}
f();
var R=$('.wr');R.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'){drag={x:e.clientX,y:e.clientY,s:cur,t:1};return}drag={x:e.clientX,s:scrollY};moved=0});
addEventListener('pointermove',function(e){if(!drag||drag.t)return;var d=e.clientX-drag.x;if(Math.abs(d)>5){moved=1;R.style.cursor='grabbing';scrollTo({top:cl(drag.s-d/innerWidth*span()/(n-1)*1.9,0,span()),behavior:'instant'})}});
addEventListener('pointerup',function(e){if(!drag)return;if(drag.t){var d=e.clientX-drag.x;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-drag.y)*1.4){moved=1;to(drag.s-Math.sign(d))}}else if(moved)to(Math.round(scrollY/span()*(n-1)));drag=null;R.style.cursor='';setTimeout(function(){moved=0},60)});
R.addEventListener('dragstart',function(e){e.preventDefault()});R.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();to(cur+(e.key==='ArrowRight'?1:-1))}});
D.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||a.target||/^(#|mailto:)/.test(a.getAttribute('href')))return;var i=C.indexOf(a);if(i>=0&&moved){e.preventDefault();return}if(LAYER){e.preventDefault();go(a.href)}});
})();
