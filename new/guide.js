/* The guide: a button on every page, a panel with questions and answers, and a tour. It works with no server and sends nothing anywhere. */
const T0 = (s, v) => window.SKP ? window.SKP.T(s, v) : s, EN = !window.SKP || window.SKP.lang === 'en'; const D = document, $ = (s, r = D) => r.querySelector(s), home = !!D.querySelector('#top .open'), BASE = new URL('.', import.meta.url), here = (location.pathname.match(/case-studies\/([a-z-]+)\.html/) || [])[1] || '', LAYER = window.name === 'sk-page';
const el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth >= 1000 && innerHeight >= 520, touch = matchMedia('(hover:none)').matches;
const MAIL = 'tosaurav15@gmail.com', KEY = 'sk-guide';
const FIRST = here ? ['What was the problem?', 'What happened in the end?', 'What would he do differently?', 'Next case study'] : ['Show me around', 'What is his best work?', 'Did his designs go live?', 'How does he work with AI?'];
const b = el('button', 'gb'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'guide'); b.setAttribute('aria-label', T0('Ask the guide')); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg><span>' + T0('Ask') + '</span>';
const p = el('section', 'gp'); p.id = 'guide'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-labelledby', 'gt');
p.innerHTML = '<header><h2 id="gt" tabindex="-1">' + T0('Ask the guide') + '</h2><button type="button" class="gc">' + T0('Clear') + '</button><button type="button" class="gx" aria-label="' + T0('Close the guide') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="gl" role="log" aria-live="polite" aria-label="' + T0('Questions and answers') + '" tabindex="0"></div><form><label class="gh" for="gq">' + T0('Your question') + '</label><input id="gq" maxlength="300" autocomplete="off" enterkeyhint="send" placeholder="' + T0('Type a question') + '"><button>' + (EN ? 'Ask' : T0('Send')) + '</button></form>';
D.body.append(b, p);
const log = $('.gl', p), inp = $('#gq'), clear = $('.gc', p); let M, H = [], busy = 0;
try { H = JSON.parse(sessionStorage.getItem(KEY) || '[]').slice(-12); } catch (e) {}
const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(H.slice(-12))); } catch (e) {} };
const lib = () => M ||= import('./ask.js').then(async m => { await m.load(); m.enter(here); return m; }).catch(e => { M = null; throw e; });
/* places */
const ask = m => LAYER && parent.postMessage({ from: 'sk-page', ...m }, '*');
const url = u => new URL(u, BASE).href;
function visit(u) { if (home) window.SK.visit(u); else if (LAYER) ask({ u }); else location.href = url(u); }
function part(id) { const e = D.getElementById(id); if (e) { e.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); } }
function goTo(g) {
  if (g.tour) return home ? tour() : LAYER ? ask({ u: 'open', tour: 1 }) : void (location.href = url('index.html#tour'));
  if (g.top) { scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return shut(1); }
  if (g.mv) return void $(g.mv > 0 ? '.mv a:last-child' : '.mv a:first-child')?.click();
  if (g.p) { if (here && g.p === `case-studies/${here}.html`) { wide() || shut(1); return g.h ? part(g.h) : scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); } shut(1); return visit(g.p + (g.h ? '#' + g.h : '')); }
  if (g.zoom) { shut(1); return home ? window.SK.zoom(g.zoom) : LAYER ? ask({ u: 'wall', zoom: g.zoom }) : void (location.href = url('index.html#wall')); }
  if (g.s) { if (home) { wide() || shut(1); return window.SK.go(g.s, g.u || 0); } shut(1); return LAYER ? ask({ u: g.s, o: g.u || 0 }) : void (location.href = url(`index.html#${g.s}~${g.u || 0}`)); }
}
function place(g) {
  const h = g.mail ? `mailto:${MAIL}` : g.cv ? url('Saurabh_Kumar_Resume.pdf') : g.li ? 'https://www.linkedin.com/in/saurabhkumar-1/' : g.tel ? `tel:${g.tel}` : g.url;
  const e = el(h ? 'a' : 'button', 'gg', g.l); if (h) { e.href = h; if (!g.mail && !g.tel) { e.target = '_blank'; e.rel = 'noopener'; } } else { e.type = 'button'; e.onclick = () => goTo(g); } return e;
}
const chips = (L, c) => { const d = el('div', 'gs'); if (c) d.append(el('p', '', T0(c))); L.forEach(t => { const e = el('button', '', T0(t)); e.type = 'button'; e.onclick = () => say(t); d.append(e); }); return d; };
/* what is on the screen */
const end = () => { log.scrollTop = log.scrollHeight; };
function row(h) {
  if (h.q) log.append(el('p', 'gu', h.q)); const d = el('div', 'ga'); d.append(el('p', '', h.a)); if (h.src) d.append(el('small', '', h.src));
  if (h.g?.length) { const w = el('div', 'gw'); h.g.forEach(g => w.append(place(g))); if (h.g.some(g => g.mail)) w.append(el('span', '', MAIL)); d.append(w); } log.append(d); return d;
}
function hello() {
  log.replaceChildren(); clear.hidden = !H.length;
  const d = el('div', 'ga'); d.append(el('p', '', T0('Hello. Ask me about Saurabh’s projects, how he works or his career, and I’ll take you there.'))); d.append(el('small', '', T0('I’m an automated guide, not a person. I answer from his résumé and case studies, and I can miss things. What you type stays in your browser.'))); if (!EN) d.append(el('p', '', T0('I understand and answer in English for now.'))); log.append(d);
  H.forEach(row); log.append(chips(FIRST)); H.length ? end() : (log.scrollTop = 0);
}
/* the first question of a topic can be a fragment, so a suggestion uses one that reads as a question */
const m0 = k => { const q = k.q.find(x => /^(what|how|who|why|did|does|is|can|has|are|where|tell|show)\b/.test(x) && x.split(' ').length < 9) || k.q[0]; return (q[0].toUpperCase() + q.slice(1)).replace(/\b(hpe|pwc|rcms|ai|indigo|viatris|incture|kellton)\b/gi, w => ({ hpe: 'HPE', pwc: 'PwC', rcms: 'RCMS', ai: 'AI', indigo: 'IndiGo', viatris: 'Viatris', incture: 'Incture', kellton: 'Kellton' })[w.toLowerCase()]) + (/^(tell|show)/i.test(q) || !/^(what|how|who|why|did|does|is|can|has|are|where)/i.test(q) ? '' : '?'); };
async function say(t) {
  t = t.trim(); if (!t || busy) return; busy = 1; $('.gs', log)?.remove(); inp.value = ''; const w = el('p', 'gu', t), l = el('p', 'gn', T0('Looking…')); let r;
  /* the question is checked before it is shown, so a phone number or a password is never put on the screen again */
  log.append(l); end();
  try { const m = await lib(); r = m.reply(t, here); } catch (e) { r = { a: 'I couldn’t load my answers. Please check your connection and ask again, or write to Saurabh.', g: [{ mail: 1, l: 'Write to him' }], shown: '', near: [] }; }
  l.remove(); const h = { q: r.shown, a: r.a, g: r.g, src: r.src }; row(h); if (r.id !== 'crisis' && r.id !== 'danger') { H.push(h); keep(); } clear.hidden = !H.length;
  const n = (r.near || []).map(k => m0(k)); if (n.length && !r.safe) log.append(chips(n, r.id ? 'You can also ask' : 'Did you mean')); else if (!r.id) log.append(chips(FIRST.slice(0, 3), 'I can answer these')); end(); busy = 0;
  if (r.go && r.g[0] && !r.g[0].mail && !r.g[0].li && !r.g[0].cv) setTimeout(() => goTo(r.g[0]), RM ? 0 : 900);
}
function open() { p.hidden = false; void p.offsetWidth; p.classList.add('v'); b.setAttribute('aria-expanded', 'true'); D.documentElement.classList.add('gopen'); hello(); (touch ? $('#gt') : inp).focus({ preventScroll: true }); fit(); lib().catch(() => {}); endTour(); }
function shut(quiet) { if (p.hidden) return; p.classList.remove('v'); b.setAttribute('aria-expanded', 'false'); D.documentElement.classList.remove('gopen'); setTimeout(() => { if (!p.classList.contains('v')) p.hidden = true; }, RM ? 0 : 220); if (!quiet) b.focus({ preventScroll: true }); }
/* the keyboard of a phone takes half the screen: the panel uses what is left */
const vv = window.visualViewport; function fit() { if (!vv || !touch) return; p.style.setProperty('--vh', vv.height + 'px'); p.style.setProperty('--vt', vv.offsetTop + 'px'); } vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);
b.onclick = () => p.hidden ? open() : shut(); $('.gx', p).onclick = () => shut(); clear.onclick = () => { H = []; try { sessionStorage.removeItem(KEY); } catch (e) {} hello(); inp.focus(); };
$('form', p).onsubmit = e => { e.preventDefault(); say(inp.value); };
addEventListener('keydown', e => { if (e.key === 'Escape') { if (T) endTour(); else if (!p.hidden) shut(); } });
/* the tour: five stops on the home page */
let T; function endTour() { if (!T) return; T.remove(); T = null; }
async function tour() {
  shut(1); let m; try { m = await lib(); } catch (e) { return; } endTour(); T = el('div', 'gr0'); T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', T0('Tour')); T.innerHTML = '<p aria-live="polite"></p><div><span></span><button type="button" class="g1">' + T0('Stop') + '</button><button type="button" class="g2">' + T0('Next') + '</button></div>'; D.body.append(T); let i = -1;
  const nx = () => { if (++i >= m.TOUR.length) return endTour(); const [s, o, t] = m.TOUR[i]; window.SK.go(s, o); $('p', T).textContent = T0(t); T.classList.toggle('tp', s === 'end'); $('span', T).textContent = T0('{a} of {b}', { a: i + 1, b: m.TOUR.length }); $('.g2', T).textContent = i === m.TOUR.length - 1 ? T0('Done') : T0('Next'); };
  $('.g1', T).onclick = endTour; $('.g2', T).onclick = nx; nx(); $('.g2', T).focus({ preventScroll: true });
}
window.SKG = { tour, open };
