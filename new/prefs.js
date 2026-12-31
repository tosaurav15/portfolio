/* The visitor's language and color. Loaded first on every page, so nothing flashes. The choice stays in the visitor's own browser. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, BASE = D.currentScript.src.replace(/prefs\.js.*$/, ''), Q = new URLSearchParams(location.search);
  var LG = [['en', 'English', 'EN'], ['hi', 'हिन्दी', 'हि'], ['kn', 'ಕನ್ನಡ', 'ಕ'], ['ta', 'தமிழ்', 'த'], ['te', 'తెలుగు', 'తె'], ['or', 'ଓଡ଼ିଆ', 'ଓ'], ['pa', 'ਪੰਜਾਬੀ', 'ਪੰ'], ['de', 'Deutsch', 'DE'], ['fr', 'Français', 'FR'], ['es', 'Español', 'ES']];
  /* hero, accent, strong, ink, pale */
  var PS = [['Mint', '#A6E3CB', '#FF6A55', '#0B7A5E', '#0D2620', '#E6F5EE'], ['Aqua', '#93DDE6', '#FF8B66', '#0A6C7B', '#08262C', '#E4F6F9'], ['Sky', '#AFD4FF', '#FFB067', '#1B5FB8', '#0D1F36', '#E9F3FF'], ['Lilac', '#CBB7FB', '#FF7A45', '#6A35E0', '#1C1030', '#F1ECFE'], ['Rose', '#FFB7C5', '#D7F26B', '#B3204D', '#2A0B18', '#FFEDF1'], ['Peach', '#FFC7A6', '#7FDCC0', '#A5441B', '#2B150B', '#FFF0E7'], ['Lime', '#D2EC83', '#FF8FB0', '#4A6A0B', '#1A2309', '#F3F9E0'], ['Silver', '#D3D8DE', '#FF6A55', '#44505E', '#141A20', '#F0F3F6']];
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function put(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }
  var okL = function (v) { return LG.some(function (l) { return l[0] === v; }) ? v : ''; }, okC = function (v) { v = String(v || ''); if (/^[0-9a-f]{6}$/i.test(v)) v = '#' + v; return PS.some(function (p) { return p[0] === v; }) || /^#[0-9a-f]{6}$/i.test(v) ? v : ''; };
  var lang = okL(Q.get('lang')) || okL(get('sk-lang')) || 'en', color = okC(Q.get('color')) || okC(get('sk-color')) || 'Mint';
  if (okL(Q.get('lang'))) put('sk-lang', lang === 'en' ? '' : lang); if (okC(Q.get('color'))) put('sk-color', color === 'Mint' ? '' : color);

  /* ---- color ---- */
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hex(a) { return '#' + a.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join('').toUpperCase(); }
  function mix(a, b, t) { a = rgb(a); b = rgb(b); return hex(a.map(function (v, i) { return v + (b[i] - v) * t; })); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function con(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function toLch(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }), l = Math.cbrt(.4122214708 * c[0] + .5363325363 * c[1] + .0514459929 * c[2]), m = Math.cbrt(.2119034982 * c[0] + .6806995451 * c[1] + .1073969566 * c[2]), s = Math.cbrt(.0883024619 * c[0] + .2817188376 * c[1] + .6299787005 * c[2]), a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, b = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(a, b), Math.atan2(b, a) * 180 / Math.PI]; }
  function lch(L, C, H) { for (var c = C; c > -.001; c -= .004) { var h = H * Math.PI / 180, a = Math.max(0, c) * Math.cos(h), b = Math.max(0, c) * Math.sin(h), l = Math.pow(L + .3963377774 * a + .2158037573 * b, 3), m = Math.pow(L - .1055613458 * a - .0638541728 * b, 3), s = Math.pow(L - .0894841775 * a - 1.291485548 * b, 3), o = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; if (o.every(function (v) { return v > -.0005 && v < 1.0005; }) || c <= .004) return hex(o.map(function (v) { v = Math.max(0, Math.min(1, v)); return 255 * (v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055); })); } }
  /* any color a visitor picks becomes five that work together, and the text on them stays readable */
  function own(h) { var c = toLch(h), g = c[1] < .025, C = g ? .006 : c[1], H = c[2], he = lch(Math.max(.8, Math.min(.9, c[0])), Math.min(C, .13), H), ink = lch(.24, g ? .012 : .035, H), pa = lch(.965, g ? .004 : .018, H), L = Math.min(.52, Math.max(.36, c[0])), b = lch(L, Math.min(C * 1.1, .2), H), far = g ? 32 : H - 138, ac = lch(.74, .17, far), k = 0; while (con(b, '#FFFFFF') < 5.2 && k++ < 40) { L -= .01; b = lch(L, Math.min(C * 1.1, .2), H); } k = 0; var A = .74; while (con(ac, ink) < 5.2 && k++ < 30) { A += .01; ac = lch(A, .17, far); } return ['', he, ac, b, ink, pa]; }
  var P = {};
  function paint(c, quiet) {
    var p = PS.filter(function (q) { return q[0] === c; })[0] || own(c), he = p[1], ye = p[2], b = p[3], ink = p[4], pa = p[5], W = '#FFFFFF', K = '#000000', bd = mix(b, K, .12), i = 0;
    P = { he: he, ye: ye, b: b, ink: ink, pa: pa, bd: bd, l80: mix(b, W, .8), l75: mix(b, W, .75), l72: mix(b, pa, .72), l66: mix(b, W, .66), l62: mix(b, W, .62), l60: mix(b, W, .6), l58: mix(b, W, .58), l54: mix(b, W, .54), l50: mix(b, W, .5), l46: mix(b, W, .46), i27: mix(ink, W, .27), i10: mix(ink, W, .1), i5: mix(ink, W, .05), i6: mix(ink, W, .06), k30: mix(ink, K, .3), k40: mix(ink, K, .4) };
    for (var k in P) R.style.setProperty('--' + k, P[k]); color = c; var m = D.querySelector('meta[name=theme-color]'); if (m) m.content = he;
    if (!quiet) dispatchEvent(new CustomEvent('sk-color', { detail: P }));
  }
  paint(color, 1);

  /* ---- language ---- */
  var L = null; window.SKL = function (d) { L = d; }; window.SKC = function (d) { for (var k in d) { ready = true; if (L[k] == null) L[k] = d[k]; } };
  var ready = false, CS = /\/case-studies\//.test(location.pathname);
  if (lang !== 'en') { R.lang = lang; if (!/^(de|fr|es)$/.test(lang)) R.classList.add('sk-in'); if (/^(kn|ta|te|or)$/.test(lang)) R.classList.add('sk-long'); D.write('<script src="' + BASE + 'l/' + lang + '.js"><\/script>' + (CS ? '<script src="' + BASE + 'l/' + lang + '-c.js"><\/script>' : '')); }
  var miss = [], norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  function T(s, v) { var k = norm(s), o = k; if (L) { if (L[k] != null) o = L[k]; else { var a = /^(\S+), (\d+) min$/.exec(k), q; if (a) o = a[1] + ', ' + a[2] + ' ' + L['#min']; else if ((q = /^(\d+) min, (\d+) short chapters, in 3D$/.exec(k))) o = L['#chapters'].replace('{m}', q[1]).replace('{n}', q[2]); else if ((q = /^Watch (\S+)\|?\s*tell it\.?$/.exec(k))) o = L['#watch'].replace('{p}', q[1]); else if ((q = /^(Next|Previous case study|Next case study): (.+)$/.exec(k))) o = L['#' + q[1]] + ': ' + q[2]; else if (/[A-Za-z]{2}/.test(k)) miss.push(k); } } if (v) for (var n in v) o = o.replace('{' + n + '}', v[n]); return o; }
  function spans(o) { return o.split(' ').map(function (w) { var e = D.createElement('span'); e.textContent = w; return e; }); }
  function fill(e, nodes) { e.textContent = ''; nodes.forEach(function (n, i) { if (i) e.append(' '); e.append(n); }); }
  function lines(e, o) { e.textContent = ''; o.split('|').forEach(function (s, i) { if (i) e.append(D.createElement('br'), ' '); e.append(s); }); }
  function mark(e) { e.lang = lang; }
  /* a label in a drawing stays inside its box: smaller first, then two lines */
  function label(t, b) {
    var room = +b.getAttribute('x') + +b.getAttribute('width') - +t.getAttribute('x') - 5, h = +b.getAttribute('height'), f = +t.getAttribute('font-size'), s = t.textContent, ty = +t.getAttribute('y') - b.getAttribute('y'), W = function () { return t.getComputedTextLength(); }; if (!f || room < 0 || ty < 0 || ty > h || !W() || W() <= room) return;
    var set = function (z) { t.setAttribute('font-size', z); }; if (W() * .85 <= room) return set(f * room / W());
    var a = s.split(' '), best = 0, bw = 1e9; if (h >= 34 && a.length > 1) { for (var i = 1; i < a.length; i++) { t.textContent = a.slice(0, i).join(' '); var w1 = W(); t.textContent = a.slice(i).join(' '); w1 = Math.max(w1, W()); if (w1 < bw) { bw = w1; best = i; } } t.textContent = ''; [a.slice(0, best), a.slice(best)].forEach(function (q, i) { var e = D.createElementNS('http://www.w3.org/2000/svg', 'tspan'); e.setAttribute('x', t.getAttribute('x')); if (i) e.setAttribute('dy', '1.3em'); e.textContent = q.join(' '); t.append(e); }); if (bw > room) set(Math.max(6.5, f * room / bw)); } else { t.textContent = s; set(Math.max(6.5, f * room / W())); }
  }
  function words(root) {
    [].forEach.call(root.querySelectorAll('h1,h2,h3,b,p'), function (e) { if (e.closest('[data-en]') || !e.querySelector('br')) return; if ([].some.call(e.children, function (c) { return c.tagName !== 'BR'; })) return; var k = norm(e.innerHTML.replace(/\s*<br\s*\/?>\s*/g, '|').replace(/&amp;/g, '&')), o = T(k); if (o !== k) { lines(e, o); mark(e); } });
    var w = D.createTreeWalker(root, 4, { acceptNode: function (n) { var p = n.parentElement; return !n.data.trim() || p.closest('script,style,[data-en],[data-no]') || (p.closest('svg') && !p.closest('.body')) || (p.lang === lang && p !== R) ? 2 : 1; } }), n, l = []; while ((n = w.nextNode())) l.push(n);
    l.forEach(function (n) { var o = T(n.data); if (L[norm(n.data)] != null || o !== norm(n.data)) { n.data = (/^\s/.test(n.data) ? ' ' : '') + o + (/\s$/.test(n.data) ? ' ' : ''); var p = n.parentElement, sv = p.tagName === 'text' && p.previousElementSibling; mark(p); if (sv && sv.tagName === 'rect') label(p, sv); } else if (/[A-Za-z]{2}/.test(o) && n.parentElement.closest('.body')) n.parentElement.lang = 'en'; });
    [].forEach.call(root.querySelectorAll('[alt],[aria-label],[placeholder],[title]'), function (e) { if (e.closest('[data-en]')) return; ['alt', 'aria-label', 'placeholder', 'title'].forEach(function (a) { var v = e.getAttribute(a); if (v && /[A-Za-z]{2}/.test(v)) { var o = T(v); if (o !== norm(v)) e.setAttribute(a, o); } }); });
  }
  function apply() {
    if (L) {
      /* three places where the words are set one by one */
      var h = D.querySelector('.o h1'); if (h) { var q = L['#h1']; h.setAttribute('aria-label', q.join(' ')); var bs = h.querySelectorAll('b'); q.forEach(function (s, i) { bs[i].textContent = s; }); mark(h); [].forEach.call(bs, mark); }
      var y = D.querySelector('.say h2'); if (y) { var o = L['#say'], a = o.indexOf('['), z = o.indexOf(']'), M = D.createElement('span'), S = function (s) { return s.trim() ? spans(s.trim()).map(function (e) { e.className = 'w'; return e; }) : []; }; M.className = 'w ms'; M.textContent = o.slice(a + 1, z); var tail = o.slice(z + 1), glue = /^[,.;]/.exec(tail); if (glue) { tail = tail.slice(1); M.textContent += glue[0]; } fill(y, S(o.slice(0, a)).concat(M, S(tail))); mark(y); [].forEach.call(y.children, mark); }
      var d = D.querySelector('.ld0'); if (d) { var s = norm(d.textContent), t = T(s); if (t !== s) { fill(d, spans(t)); mark(d); [].forEach.call(d.children, mark); } }
      /* a case study: the short read is translated in full. The longer paragraphs of the full story stay in English, and the page says so there */
      var B = D.querySelector('.body'); if (B) { var nt = note(B); nt.hidden = ready; (B.querySelector('.cx') || B).prepend(nt); }
      words(D.body); D.title = T(D.title);
    }
    bar();
  }
  /* Chrome and Edge on a computer can translate on the device itself: free, and nothing leaves the browser */
  function note(B) {
    var e = D.createElement('aside'); e.className = 'enn'; e.lang = lang; e.setAttribute('data-no', ''); e.innerHTML = '<p></p><p class="s"></p>'; var p = e.firstChild, s = e.lastChild; p.textContent = L['#note']; s.textContent = L['#hint'];
    if ('Translator' in self) Translator.availability({ sourceLanguage: 'en', targetLanguage: lang }).then(function (v) { if (v === 'unavailable') return; var b = D.createElement('button'); b.type = 'button'; b.textContent = L['#auto']; s.textContent = L['#autoHint']; e.append(b); b.onclick = function () { b.disabled = true; b.textContent = L['#busy']; auto(B, function (k, dl) { b.textContent = L['#busy'] + ' ' + Math.round(k * 100) + '%'; }).then(function () { b.remove(); s.textContent = L['#done']; }, function () { b.disabled = false; b.textContent = L['#auto']; s.textContent = L['#fail'] + ' ' + L['#hint']; }); }; }).catch(function () {});
    return e;
  }
  async function auto(B, tell) {
    var t = await Translator.create({ sourceLanguage: 'en', targetLanguage: lang, monitor: function (m) { m.addEventListener('downloadprogress', function (e) { tell(e.loaded * .3); }); } });
    var n, l = [], w = D.createTreeWalker(B, 4, { acceptNode: function (n) { return /[A-Za-z]{2}/.test(n.data) && n.parentElement.closest('[lang]').lang === 'en' && !n.parentElement.closest('script,style,.ix') ? 1 : 2; } }), seen = {}; while ((n = w.nextNode())) l.push(n);
    for (var i = 0; i < l.length; i++) { var k = norm(l[i].data); if (/^(HPE|PwC|RCMS|IndiGo|Viatris|SAP|Incture|Murphy Oil|Baker Hughes|Cherrywork ITM|Power BI|Figma|Excel|WhatsApp|The Hub)$/.test(k)) continue; seen[k] = seen[k] || await t.translate(k); l[i].data = (/^\s/.test(l[i].data) ? ' ' : '') + seen[k] + (/\s$/.test(l[i].data) ? ' ' : ''); l[i].parentElement.lang = lang; if (i % 12 === 0) tell(.3 + .7 * i / l.length); }
    dispatchEvent(new Event('resize'));
  }

  /* ---- the two controls ---- */
  var pop, own0;
  function shut(back) { if (!pop) return; var o = own0; pop.remove(); pop = own0 = null; o.setAttribute('aria-expanded', 'false'); if (back) o.focus({ preventScroll: true }); }
  function open(btn, kind) {
    var same = own0 === btn; shut(); if (same) return; own0 = btn; btn.setAttribute('aria-expanded', 'true'); pop = D.createElement('div'); pop.className = 'pf ' + kind; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', T(kind === 'l' ? 'Language' : 'Color')); pop.setAttribute('data-no', '');
    if (kind === 'l') LG.forEach(function (l) { var b = D.createElement('button'); b.type = 'button'; b.lang = l[0]; b.textContent = l[1]; b.setAttribute('aria-pressed', l[0] === lang); b.onclick = function () { setLang(l[0]); }; pop.append(b); });
    else {
      var g = D.createElement('div'), nm = D.createElement('p'), lab = D.createElement('label'), inp = D.createElement('input'), sp = D.createElement('span'), show = function () { [].forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', b.dataset.c === color); }); nm.textContent = T(PS.some(function (p) { return p[0] === color; }) ? color : 'Your color'); inp.value = (/^#/.test(color) ? color : P.he).toLowerCase(); lab.classList.toggle('on', /^#/.test(color)); }; g.className = 'sw0';
      PS.forEach(function (p) { var b = D.createElement('button'); b.type = 'button'; b.dataset.c = p[0]; b.setAttribute('aria-label', T(p[0])); b.style.cssText = '--p:' + p[1] + ';--q:' + p[3] + ';--r:' + p[2]; b.innerHTML = '<i></i><i></i>'; b.onclick = function () { setColor(p[0]); show(); }; g.append(b); });
      inp.type = 'color'; sp.textContent = T('Pick any color'); lab.append(inp, sp); inp.oninput = function () { setColor(inp.value.toUpperCase()); show(); }; pop.append(nm, g, lab); show();
    }
    D.body.append(pop); var r = btn.getBoundingClientRect(), w = pop.offsetWidth; pop.style.top = r.bottom + 10 + 'px'; pop.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.right - w)) + 'px'; (pop.querySelector('[aria-pressed=true]') || pop.querySelector('button')).focus({ preventScroll: true });
  }
  D.addEventListener('pointerdown', function (e) { if (pop && !pop.contains(e.target) && !own0.contains(e.target)) shut(); }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop) { e.stopPropagation(); shut(1); } }, true); addEventListener('resize', function () { if (pop && pop.classList.contains('l')) shut(); });
  function setColor(c) { paint(c); put('sk-color', c === 'Mint' ? '' : c); tellUp(); }
  function setLang(l) { if (l === lang) return shut(1); put('sk-lang', l === 'en' ? '' : l); var h = Math.max(1, R.scrollHeight - innerHeight), sec = null; [].forEach.call(D.querySelectorAll('.sec[data-s]'), function (e) { var r = e.getBoundingClientRect(); if (r.top <= 60 && r.bottom > 60) sec = [e.dataset.s, -r.top / r.height]; }); try { sessionStorage.setItem('sk-at', JSON.stringify([location.pathname, scrollY / h, sec])); } catch (e) {} tellUp(); var u = new URL(location.href); u.searchParams.delete('lang'); u.hash = ''; if (get('sk-lang') !== (l === 'en' ? '' : l)) u.searchParams.set('lang', l); if (u.href === location.href.split('#')[0]) location.reload(); else location.replace(u.href); }
  function tellUp() { if (window.name === 'sk-page') parent.postMessage({ from: 'sk-prefs', c: color }, '*'); }
  function bar() {
    [].forEach.call(D.querySelectorAll('.nav'), function (n) {
      var c = D.createElement('button'), l = D.createElement('button'), m = n.querySelector('.mn0'), f = LG.filter(function (x) { return x[0] === lang; })[0]; c.type = l.type = 'button'; c.className = 'q pc'; l.className = 'q pl0'; c.setAttribute('aria-label', T('Change the color')); l.setAttribute('aria-label', T('Language') + ': ' + f[1]); c.setAttribute('data-no', ''); l.setAttribute('data-no', ''); c.setAttribute('aria-expanded', 'false'); l.setAttribute('aria-expanded', 'false'); c.innerHTML = '<i></i>'; l.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M2 10h16M10 2c5 5 5 11 0 16M10 2c-5 5-5 11 0 16"/></svg><span></span>'; l.lastChild.textContent = f[2]; l.lastChild.lang = lang; c.onclick = function (e) { e.stopPropagation(); open(c, 'c'); }; l.onclick = function (e) { e.stopPropagation(); open(l, 'l'); };
      m ? m.before(c, l) : n.append(c, l);
    });
  }
  /* back to the same place after the language changes */
  function back() { var v; try { v = JSON.parse(sessionStorage.getItem('sk-at') || 'null'); sessionStorage.removeItem('sk-at'); } catch (e) {} if (!v || v[0] !== location.pathname) return; var go = function () { var e = v[2] && D.querySelector('.sec[data-s="' + v[2][0] + '"]'), y = e ? e.getBoundingClientRect().top + scrollY + v[2][1] * e.offsetHeight : v[1] * (R.scrollHeight - innerHeight); scrollTo({ top: y, behavior: 'instant' }); }; if (v[1] < .002) return; addEventListener('load', function () { setTimeout(go, 60); setTimeout(go, 420); }); }
  back();
  /* a page that comes back from history, or another tab, follows the last choice */
  function sync() { var c = okC(get('sk-color')) || 'Mint', l = okL(get('sk-lang')) || 'en'; if (c !== color) paint(c); if (l !== lang) location.reload(); }
  addEventListener('pageshow', function (e) { if (e.persisted) sync(); }); addEventListener('storage', function (e) { if (/^sk-(lang|color)$/.test(e.key || '')) sync(); });
  addEventListener('message', function (e) { if (e.data && e.data.from === 'sk-prefs') { var c = okC(e.data.c); if (c && c !== color) paint(c); } });
  window.SKP = { T: T, apply: apply, get pal() { return P; }, get lang() { return lang; }, get short() { return ready; }, miss: miss, own: own, PS: PS, con: con };
})();
