/* a story as a part of the site: it knows the page it belongs to and who comes next */
(function(){
var S=window.SITE||{},inside=window.parent!==window,d=document;
function send(m,u){if(inside)parent.postMessage(m,location.origin);else location.href=u}
function read(t){send({k:'read',t:t},S.read+(t?'':''))}
function go(){send({k:'go',u:new URL(S.next,location.href).href},S.next)}
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;
 if(b.id==='rd'){e.stopImmediatePropagation();e.preventDefault();var l=(b.getAttribute('aria-label')||'').split(': ')[1]||'';pause();read(S.home?'':l.split(', ')[0])}
 else if(b.dataset.site==='read'){e.stopImmediatePropagation();read('')}
 else if(b.dataset.site==='next'){e.stopImmediatePropagation();go()}},true);
function pause(){var p=d.getElementById('pp');if(p&&p.getAttribute('aria-label')==='Pause')p.click()}
var ch=d.getElementById('ch'),rd=d.getElementById('rd');function lab(){var t=S.home?'The stories':'Read this part';if(rd&&rd.textContent!==t)rd.textContent=t}lab();if(rd)new MutationObserver(lab).observe(rd,{childList:true,characterData:true,subtree:true});
if(inside&&rd){var x=d.createElement('button');x.id='xx';x.textContent='Close';x.style.cssText='text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px;padding:0 4px';x.addEventListener('click',function(){send({k:'close'})});rd.parentNode.appendChild(x);send({k:'ready'})}
if(ch)new MutationObserver(function(){[].forEach.call(ch.querySelectorAll('button'),function(b){if(b.dataset.site)return;
 if(/^(Read the full case study|Meet them)$/.test(b.textContent)){b.dataset.site='read';b.textContent=S.home?'Meet the first one':'Read the case study';if(S.home)b.dataset.site='next';
  if(!S.home){var n=d.createElement('button');n.dataset.site='next';n.textContent=S.nextLabel;b.parentNode.insertBefore(n,b)}}})}).observe(ch,{childList:true});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&inside&&!d.querySelector('dialog[open]'))parent.postMessage({k:'close'},location.origin)});
})();
