/* The opening: his face builds from dots in front of a curved wall of his own screens. The wall never stops. */

/* picture, project, case study */
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), easeOut = t => 1 - Math.pow(1 - clamp(t), 4);
const CH = 'Career & Hiring Intelligence', CHL = 'career-hiring-intelligence', HUB = 'The Hub for HPE';
const SCREENS = [['chi-arrive-search', CH, CHL], ['rcms-calendar-timesheet', 'RCMS for HPE', 'rcms'], ['indigo-phones', 'IndiGo', 'indigo'], ['hub-phones', HUB, 'hpe'], ['viatris-event-detail', 'Viatris', 'viatris'], ['chi-int-5', CH, CHL], ['rcms-timesheet-dark', 'RCMS for HPE', 'rcms'], ['pricing-pcr-life-cycle', 'Intelligent Pricing', 'pricing'], ['hub-stage', HUB, 'hpe'], ['baker-hughes-supervisor-dashboard', 'Baker Hughes', 'baker-hughes'], ['chi-one-record', CH, CHL], ['murphy-templates-dashboard', 'Murphy Oil', 'murphy'], ['product-recruiter-next-steps', CH, CHL], ['pwc2-ia-dashboard', 'PwC Design System', 'pwc'], ['hub-ev-vibe', HUB, 'hpe'], ['cherrywork-itm-table-view', 'Cherrywork ITM', 'cherrywork-itm'], ['chi-int-2', CH, CHL], ['elc-returns-request-list', 'Estée Lauder returns', 'elc-returns'], ['chi-job-voice', CH, CHL], ['hub-ev-sugg', HUB, 'hpe'], ['viatris-approver-remarks', 'Viatris', 'viatris'], ['chi-hire-3', CH, CHL], ['chi-hold', CH, CHL], ['rcms-calendar-timesheet', 'RCMS for HPE', 'rcms'], ['chi-arrive-search', CH, CHL]];

/* the wall: it turns by itself, follows the cursor and can be dragged */
function Wall(pin, o = {}) {
  const ring = pin.querySelector('.ring'), tag = pin.querySelector('.tag'), COLS = 20, STEP = 18; let T = [], W, H, w, R, P, rows, tall, y0;
  const S = { T, turn: 0, vel: 0, tx: 0, ty: 0, mx: 0, my: 0, live: false, over: null, drag: null, moved: 0, open: 0, free: 1, intro: o.intro ?? true, on: true };
  S.layout = () => {
    W = pin.clientWidth; H = pin.clientHeight; tall = H > W; rows = tall ? 5 : 3; w = tall ? W * .5 : Math.min(W * .225, H * .53); R = w * 1.045 / (2 * Math.tan(Math.PI / COLS)); P = Math.round(R * .86); y0 = tall ? H * (o.yTall ?? .1) : H * (o.y ?? .03);
    pin.style.setProperty('--w', w + 'px'); pin.style.setProperty('--p', P + 'px');
    if (T.length !== rows * COLS) { ring.textContent = ''; T = S.T = []; for (let c = 0; c < COLS; c++) for (let r = 0; r < rows; r++) { const k = (c * 3 + r * (rows === 5 ? 7 : 1)) % 23, s = SCREENS[k], b = document.createElement('a'); b.className = 't'; b.href = 'case-studies/' + s[2] + '.html'; b.draggable = false; b.tabIndex = -1; b.style.backgroundImage = `url(w/${s[0]}.webp)`; ring.append(b); T.push({ b, c, r, k, s, d: Math.random() * .5, l: 0, v: null }); } }
  };
  const zr = () => R * .62 + S.open * S.open * R * .36, row = q => (q.r - (rows - 1) / 2) * (w * .685);
  S.place = t => {
    const e = S.open * S.open, tr = (S.turn + S.tx * 13) * S.free, vis0 = S.on;
    ring.style.transform = `translateY(${y0}px) translateZ(${zr().toFixed(1)}px) rotateX(${(S.ty * -5 * S.free).toFixed(2)}deg) rotateY(${tr.toFixed(3)}deg)`;
    for (const q of T) {
      const a = ((-q.c * STEP + tr) % 360 + 540) % 360 - 180, v = vis0 && Math.abs(a) < 74; if (v !== q.v) { q.v = v; q.b.style.visibility = v ? '' : 'hidden'; } if (!v) continue;
      const k = RM || !S.intro ? 1 : easeOut((t - .1 - q.d - Math.abs(a) * .004) / 1.5); q.l += ((q === S.over ? 1 : 0) - q.l) * .16;
      q.b.style.transform = `rotateY(${-q.c * STEP}deg) translateZ(${(-R - (1 - k) * R * .9 + q.l * w * .2).toFixed(1)}px) translateY(${(row(q) + (1 - k) * H * .5 * (q.r % 2 ? 1 : -1) + e * (q.r - (rows - 1) / 2) * H * .55).toFixed(1)}px)`; q.b.style.opacity = k < 1 ? k : 1;
    }
  };
  S.step = (t, dt) => { if (!S.drag) { S.vel *= Math.pow(.94, dt * 60); S.turn += (S.vel + (S.over ? (o.hoverSpeed ?? 0) : (o.speed ?? -2.4)) * clamp(t - .6)) * dt * S.free; } S.tx += ((S.live ? S.mx : 0) - S.tx) * .07; S.ty += ((S.live ? S.my : 0) - S.ty) * .07; S.place(t); };
  const hover = q => { if (q === S.over) return; S.over?.b.classList.remove('h'); S.over = q; q?.b.classList.add('h'); tag.style.opacity = q ? 1 : 0; if (q) tag.textContent = SKP.T(q.s[1]); };
  pin.addEventListener('pointerdown', e => { if (e.target.closest('.nav') || S.free < .5) return; S.drag = { x: e.clientX, t: performance.now() }; S.moved = 0; S.vel = 0; });
  addEventListener('pointermove', e => {
    const r = pin.getBoundingClientRect(); if (e.pointerType === 'mouse') { S.mx = ((e.clientX - r.left) / r.width - .5) * 2; S.my = ((e.clientY - r.top) / r.height - .5) * 2; S.live = true; }
    if (S.drag) { const d = e.clientX - S.drag.x, n = performance.now(), g = -d * 57.3 / (R * 1.15); S.moved += Math.abs(d); S.turn += g; S.vel = S.vel * .6 + g / Math.max(.008, (n - S.drag.t) / 1000) * .4; S.drag = { x: e.clientX, t: n }; }
    const q = e.pointerType === 'mouse' && !(S.drag && S.moved > 4) && !o.block?.(e) ? T.find(q => q.b === e.target) || null : null; hover(q); if (q) tag.style.transform = `translate(${Math.min(W - tag.offsetWidth - 12, e.clientX - r.left + 16)}px,${e.clientY - r.top + 18}px)`;
  });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { S.drag = null; S.vel = clamp(S.vel, -140, 140); });
  pin.addEventListener('pointerleave', () => { S.live = false; hover(null); }); ring.addEventListener('click', e => { if (S.moved > 6) e.preventDefault(); });
  S.layout(); return S;
}

/* his face in thousands of dots. Every dot has a home and a spring. The loose ones wear the visitor's colors */
function Dots(pin, cv, o) {
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }), big = Math.min(innerWidth, innerHeight) > 480, [ROWS, COLS, N] = big ? [243, 195, 212] : [172, 138, 150];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), hue = () => { const p = SKP.pal, b = rgb(p.b), h = rgb(p.he); return [b, b, b.map((v, i) => v * .55 + h[i] * .45), rgb(p.ye), rgb('#F3B23C'), rgb(p.ink)]; }; let own = []; let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  let hx, hy, hz, size, rx, ry, rz, loose, delay, X, Y, VX, VY, pos, col, W = 0, H = 0, D = 1, S = 0, ox = 0, oy = 0, bufP, bufC, U = {}, burst = null, tiltX = 0, tiltY = 0, cX = 1, sX = 0, cY = 1, sY = 0, TX = 0, TY = 0;
  const A = { n: 0, ready: false, exit: 0, alpha: 1, calm: 1, quality: 1, ptr: { x: -9999, y: -9999, vx: 0, vy: 0, on: 0, live: false, mouse: false } }, ptr = A.ptr;
  function read(im) {
    const c = document.createElement('canvas'); c.width = COLS; c.height = ROWS * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const a = x.getImageData(0, 0, COLS, ROWS * 2).data, P = [];
    for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) { const i = (r * COLS + q) * 4, j = ((r + ROWS) * COLS + q) * 4; if (a[j] > 7) P.push([(q + (r % 2) * .5) / N, r * .87 / N, a[j] / 255 / N, a[j + 1] / 255, a[i] / 255, a[i + 1] / 255, a[i + 2] / 255]); }
    const n = A.n = P.length, F = k => new Float32Array(n * (k || 1)); [hx, hy, hz, size, rx, ry, rz, loose, delay, X, Y, VX, VY] = Array.from({ length: 13 }, () => F()); pos = F(3); col = F(3);
    const E = hue(); P.forEach((p, i) => {
      hx[i] = p[0]; hy[i] = p[1]; size[i] = p[2]; hz[i] = p[3]; const an = rnd() * 6.283, m = .35 + rnd() * .9; rx[i] = Math.cos(an) * m; ry[i] = Math.sin(an) * m; rz[i] = rnd(); const u = p[0] * N / COLS, right = clamp((u - .57) / .32); let k = [p[4], p[5], p[6]].map(v => v * .9 + .02);
      if (rnd() < right * (o.loose ?? .85)) { loose[i] = .15 + Math.pow(rnd(), 1.4) * (.35 + right); if (rnd() < .55) { own.push([i, rnd() * 6 | 0]); k = E[own.at(-1)[1]]; } size[i] *= .6 + rnd() * .9; } delay[i] = rnd() * .45 + (1 - p[1]) * .15 + Math.abs(u - .45) * .5; col.set(k, i * 3);
    });
  }
  function build() {
    const sh = (t, s) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); return q; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec3 a,c;uniform vec2 s;uniform float d;varying vec3 k;varying float r;void main(){gl_Position=vec4(a.x/s.x*2.-1.,1.-a.y/s.y*2.,0.,1.);r=a.z*d;gl_PointSize=r*2.+2.;k=c;}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec3 k;varying float r;uniform float al;void main(){float q=length(gl_PointCoord-.5)*(r*2.+2.);float m=clamp(r-q+.5,0.,1.)*al;gl_FragColor=vec4(k*m,m);}')); gl.linkProgram(p); gl.useProgram(p);
    for (const u of ['s', 'd', 'al']) U[u] = gl.getUniformLocation(p, u); const at = (nm, k, data, dyn) => { const b = gl.createBuffer(), l = gl.getAttribLocation(p, nm); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); return b; };
    bufC = at('c', 3, col); bufP = at('a', 3, pos, true); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  A.layout = () => { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, W > 700 ? 1.5 : 2.5) * A.quality; cv.width = Math.round(W * D); cv.height = Math.round(H * D); [S, ox, oy] = o.fit(W, H, H > W); A.S = S; A.box = [ox, oy, S]; };
  function want(i, t) {
    const cx = .416, z = (hz[i] - .35) * .17, x = hx[i] - cx, x1 = x * cX + z * sX, z1 = z * cX - x * sX, y = (hy[i] - .36) * cY - z1 * sY; TX = ox + (x1 + cx) * S; TY = oy + (y + .36) * S;
    if (loose[i]) { const f = loose[i] * (W > H ? W * .3 : W * .24) * (o.spread ?? 1); TX += f * (1 + .12 * Math.sin(t * .5 + rz[i] * 20)); TY += -f * (rz[i] * 1.25 - .28) + Math.sin(t * .7 + rz[i] * 40) * 7; }
    if (A.exit > 0) { const u = clamp(A.exit * 1.9 - rz[i] * .5), q = u * u, dx = TX - W / 2, dy = TY - H * .45, l = Math.hypot(dx, dy) + 30; TX += (dx / l + rx[i] * .5) * W * .8 * q; TY += (dy / l + ry[i] * .5) * H * .9 * q; }
  }
  A.start = () => { for (let i = 0; i < A.n; i++) { const a = rnd() * 6.283, r = Math.max(W, H) * (.25 + rnd() * .55); X[i] = ox + S * .42 + Math.cos(a) * r; Y[i] = H * .5 + Math.sin(a) * r * .7; VX[i] = -Math.sin(a) * 260; VY[i] = Math.cos(a) * 180; } };
  A.step = (t, dt) => {
    const a = ptr.live && ptr.mouse ? (ptr.x / W - .55) * .62 : Math.sin(t * .55) * .2, b = ptr.live && ptr.mouse ? (ptr.y / H - .5) * .26 : Math.sin(t * .4) * .05; tiltX += (a - tiltX) * .06; tiltY += (b - tiltY) * .06; cX = Math.cos(tiltX); sX = Math.sin(tiltX); cY = Math.cos(tiltY); sY = Math.sin(tiltY);
    const R = Math.min(W, H) * (W > H ? .15 : .17), R2 = R * R, f = dt * 60; ptr.vx *= .86; ptr.vy *= .86; ptr.on += ((ptr.live ? 1 : 0) - ptr.on) * .12 * f; if (burst && (burst.a += dt) > .5) burst = null; const B = burst && burst.a < .06; A.calm += ((burst || A.exit > .02 || t < 2.2 ? 0 : 1) - A.calm) * (burst || A.exit > .02 ? .3 : .03) * f; A.calm = clamp(A.calm);
    for (let i = 0; i < A.n; i++) {
      want(i, t); const g = clamp((t - delay[i] * 1.5) / 1.35), k = .004 + ease(g) * .062, fr = Math.pow(g < 1 ? .93 : .83, f); let ax = (TX - X[i]) * k, ay = (TY - Y[i]) * k; const dx = X[i] - ptr.x, dy = Y[i] - ptr.y, d2 = dx * dx + dy * dy;
      if (d2 < R2 && ptr.on > .01) { const d = Math.sqrt(d2) + .01, w = 1 - d / R, p = w * R * .26 * ptr.on * (.5 + rz[i]) * .075; ax += dx / d * p + ptr.vx * w * .075; ay += dy / d * p + ptr.vy * w * .075; }
      if (B) { const bx = X[i] - burst.x, by = Y[i] - burst.y, d = Math.hypot(bx, by) + 8, p = Math.exp(-d / (S * .34)) * 15 * (.35 + rz[i]); ax += bx / d * p; ay += by / d * p; }
      VX[i] = (VX[i] / 60 + ax * f) * fr * 60; VY[i] = (VY[i] / 60 + ay * f) * fr * 60; X[i] += VX[i] * dt; Y[i] += VY[i] * dt;
    }
  };
  A.draw = t => {
    const near = RM ? 1 : clamp(t / .5), al = near * A.alpha; if (al <= .003) { if (!A.blank) { gl.clear(gl.COLOR_BUFFER_BIT); A.blank = true; } return; } A.blank = false;
    for (let i = 0, j = 0; i < A.n; i++) { const sp = Math.min(1, Math.hypot(VX[i], VY[i]) / 900), s0 = size[i] * S * (1 + sp * .9 + A.exit * rz[i] * 2.2) * (.55 + .45 * near); pos[j++] = X[i]; pos[j++] = Y[i]; pos[j++] = s0; }
    gl.bindBuffer(gl.ARRAY_BUFFER, bufP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.s, W, H); gl.uniform1f(U.d, D); gl.uniform1f(U.al, al); gl.drawArrays(gl.POINTS, 0, A.n);
  };
  A.recolor = () => { if (!A.ready) return; const E = hue(); own.forEach(([i, k]) => col.set(E[k], i * 3)); gl.bindBuffer(gl.ARRAY_BUFFER, bufC); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col); };
  A.slower = () => { if (A.quality < .55) return false; A.quality *= .75; A.layout(); return true; };
  A.still = () => { for (let i = 0; i < A.n; i++) { want(i, 0); X[i] = TX; Y[i] = TY; } A.calm = 1; A.draw(9); };
  const at = (x, y, mouse) => { const r = cv.getBoundingClientRect(); x -= r.left; y -= r.top; if (ptr.live) { ptr.vx += (x - ptr.x) * .6; ptr.vy += (y - ptr.y) * .6; } ptr.x = x; ptr.y = y; ptr.live = true; ptr.mouse = mouse; };
  pin.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') at(e.clientX, e.clientY, true); }); pin.addEventListener('pointerleave', () => { ptr.live = false; }); pin.addEventListener('touchstart', e => { ptr.live = false; at(e.touches[0].clientX, e.touches[0].clientY, false); }, { passive: true }); pin.addEventListener('touchmove', e => at(e.touches[0].clientX, e.touches[0].clientY, false), { passive: true }); for (const k of ['touchend', 'touchcancel']) pin.addEventListener(k, () => { ptr.live = false; });
  A.burst = (x, y) => { const r = cv.getBoundingClientRect(); burst = { x: x - r.left, y: y - r.top, a: 0 }; };
  A.load = new Promise(ok => { const im = new Image(); im.onload = () => { read(im); build(); A.ready = true; A.layout(); ok(); }; im.src = big ? 'face.png' : 'face-s.png'; });
  return A;
}

function Photo(pin, cv, o) { const A = { ready: true, exit: 0, alpha: 1, calm: 1, load: Promise.resolve(), layout() { A.box = (b => [b[1], b[2], b[0]])(o.fit(pin.clientWidth, pin.clientHeight, pin.clientHeight > pin.clientWidth)); }, step() { A.calm = 1 - clamp(A.exit * 1.6); }, start() {}, draw() {}, burst() {}, still() {}, recolor() {}, slower: () => false }; A.layout(); return A; }

/* both together, on one scroll: the dots fly away, the wall stays and keeps running, and the line finishes in front of it */
export function Hero(O) {
  const $ = s => O.querySelector(s), paper = $('.paper'), h1 = $('h1'), h2 = $('.h2'), f2 = $('.f2'), d = $('.d'), wall = Wall(O, { speed: -5.5, hoverSpeed: -1.2, block: e => onFace(e) }); let t = 0, u = 0, on = false, n = 0, sum = 0, done = false; const plain = !document.createElement('canvas').getContext('webgl');
  /* no WebGL: the photo itself stands there */
  if (plain) Object.assign(paper.style, { background: 'url(me.webp) 0 0/100% 100%', mask: 'none', webkitMask: 'none', opacity: 1, transition: 'opacity .2s' });
  /* the place of the face is known before the dots arrive, so its outline can wait there */
  const fit = (W, H, tall) => { const S = tall ? Math.min(H * .56, W * 1.14) : Math.min(H * .9, W * .44), b = [S, W * .5 - .416 * S, H - S * (tall ? .97 : .95)]; Object.assign(paper.style, { left: b[1] + 'px', top: b[2] + 'px', height: S + 'px', width: S * .92 + 'px' }); return b; };
  const dots = (plain ? Photo : Dots)(O, $('.dots'), { loose: .5, spread: .55, fit });
  function onFace(e) { if (!dots.box) return false; const r = O.getBoundingClientRect(), [x, y, S] = dots.box, a = (e.clientX - r.left - x) / S, v = (e.clientY - r.top - y) / S; return dots.exit < .1 && v > 0 && Math.abs(a - .416) < (v > .6 ? .36 : .15); }
  /* a press beside an open color or language panel only closes the panel */
  let shut = false; addEventListener('pointerdown', () => { shut = !!document.querySelector('.pf'); }, true);
  O.addEventListener('click', e => { if (e.target.closest('.nav') || wall.moved > 6) return; if (shut) { e.preventDefault(); e.stopPropagation(); return; } if (onFace(e)) { e.preventDefault(); dots.burst(e.clientX, e.clientY); } }, true);
  addEventListener('sk-color', dots.recolor);
  const line = (e, v, y) => { e.style.opacity = v; e.style.visibility = v > .01 ? '' : 'hidden'; if (y != null) e.style.transform = `translateY(${y}px)`; };
  const H = { wall, dots, layout() { wall.layout(); fit(O.clientWidth, O.clientHeight, O.clientHeight > O.clientWidth); if (dots.ready) dots.layout(); if (RM) H.still(); }, still() { $('.view').style.opacity = 1; wall.place(9); if (dots.ready) { dots.still(); paper.style.opacity = 1; } },
    step(v, dt) {
      if (RM) { const k = v > .5 ? 1 : 0; line(h1, 1 - k); line(d, 1 - k); line(h2, k); f2.style.opacity = k; $('.dots').style.opacity = paper.style.opacity = 1 - k; return; } u = v; t += dt; const p = clamp(u / 1.1); wall.open = ease(clamp(p / .7)) * .22; wall.step(t, dt); $('.view').style.opacity = .45 + .55 * ease(clamp((t - .6) / 1.8));
      const k = clamp((p - .4) / .16); line(h1, 1 - clamp((p - .08) / .2)); line(d, 1 - clamp((p - .04) / .14)); line(h2, k, ((1 - k) * 24).toFixed(1)); f2.style.opacity = k;
      if (!on) { if (!plain) paper.style.opacity = .5; return; } dots.exit = clamp((p - .03) / .6); dots.alpha = 1 - clamp((p - .36) / .2); if (dots.alpha > 0) dots.step(t, dt); dots.draw(t); paper.style.opacity = Math.max(dots.calm * dots.alpha * (plain ? 1 : .97), plain ? 0 : .5 * (1 - clamp(t / 1.2))).toFixed(3);
      /* a device that can't keep up gets softer dots, not a slower page */
      if (!done && t > 3 && dt < .12) { sum += dt; if (++n === 45) { if (sum / n > .024) done = !dots.slower(); else done = true; n = sum = 0; } } } };
  dots.load.then(() => { if (RM) return H.still(); dots.start(); t = 0; on = true; }); line(h2, 0); return H;
}
