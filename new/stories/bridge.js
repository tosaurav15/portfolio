if(window.__pf==null)window.__pf=1.35;document.documentElement.appendChild(Object.assign(document.createElement('style'),{textContent:'@media (max-width:820px){.f-month .sc{box-sizing:border-box}}'}));
/* A story inside a page. 'scene': the people act a chapter, without words, for as long as the page wants it.
   'play': the whole story, with its own words and controls. */
(function(){
var d=document,H=d.documentElement,inside=window.parent!==window,mode='play',want=null,asleep=false,last=-1;
function send(m){m.from='story';parent.postMessage(m,'*')}
var css=d.createElement('style');css.textContent='html.scene body>*:not(canvas){display:none!important}html.scene canvas{opacity:1!important}html.scene body>canvas~canvas{display:none!important}#xx{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px;padding:0 4px;color:inherit}';d.head.appendChild(css);
if(!inside)return;
H.classList.add('scene');mode='scene';
function pp(p){var b=d.getElementById('pp');if(!b)return;var playing=b.getAttribute('aria-label')==='Pause';if(playing===p)b.click()}
addEventListener('message',function(e){var m=e.data;if(!m||m.to!=='story')return;
 if(m.k==='scene'){mode='scene';H.classList.add('scene');want=m.c;asleep=false;if(window.__m){if(__m.ci!==want||m.again)__m.jump(want);pp(false)}}
 else if(m.k==='play'){mode='play';H.classList.remove('scene');want=null;asleep=false;if(window.__m){__m.jump(m.c||0);pp(false)}else want=m.c||0;d.body.tabIndex=-1;try{window.focus()}catch(x){}}
 else if(m.k==='sleep'){asleep=true;pp(true)}
 else if(m.k==='wake'){asleep=false;pp(false)}});
setInterval(function(){if(!window.__m)return;if(last<0){last=0;send({k:'ready'});if(asleep)pp(true)}
 if(mode==='scene'&&want!=null&&!asleep&&__m.ci!==want)__m.jump(want)},300);
/* its buttons belong to the page around it */
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;
 if(b.id==='rd'){e.stopImmediatePropagation();e.preventDefault();var l=(b.getAttribute('aria-label')||'').split(': ')[1]||'';send({k:'read',t:l.split(', ')[0]})}
 else if(b.dataset.site){e.stopImmediatePropagation();send({k:b.dataset.site,t:''})}},true);
var rd=d.getElementById('rd'),ch=d.getElementById('ch');function lab(){if(rd&&rd.textContent!=='Read this part')rd.textContent='Read this part'}lab();if(rd){new MutationObserver(lab).observe(rd,{childList:true,characterData:true,subtree:true});
 var x=d.createElement('button');x.id='xx';x.textContent='Close';x.dataset.site='close';rd.parentNode.appendChild(x)}
if(ch)new MutationObserver(function(){[].forEach.call(ch.querySelectorAll('button'),function(b){if(b.dataset.site||!/^(Read the full case study|Meet them)$/.test(b.textContent))return;b.textContent='Read the case study';b.dataset.site='read';var n=d.createElement('button');n.dataset.site='next';n.textContent='Go to the next story';b.parentNode.insertBefore(n,b)})}).observe(ch,{childList:true});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mode==='play'&&!d.querySelector('dialog[open]'))send({k:'close'})});
})();
