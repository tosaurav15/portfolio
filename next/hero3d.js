/* hero3d.js (27 Dec 2026): the opening scene of the home page.
   A request rolls from state to state. One state was never drawn, so it gets stuck there
   until somebody adds it. Each round is a real flow from one of the case studies.
   Uses three.js r160 (MIT), served from this folder. */
import * as THREE from './three.module.min.js';
import { RoundedBoxGeometry } from './three.rbox.js';
import { RoomEnvironment } from './three.room.js';

const root = document.querySelector('.s3');
if (root) { try { init(); } catch (e) { root.classList.remove('on'); console.warn('hero3d', e); } }

function init() {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flows = JSON.parse(root.dataset.flows);
  const canvas = root.querySelector('canvas');
  const hero = root.closest('.hero'), h1 = hero.querySelector('h1'), main = root.parentElement;
  const labels = [...root.querySelectorAll('.s3-l')], addBtn = root.querySelector('.s3-add');
  const waitEl = root.querySelector('.s3-w'), waitB = waitEl.querySelector('b');
  const cap = main.querySelector('.s3-cap'), capN = cap.querySelector('.n'), capT = cap.querySelector('.t'), capA = cap.querySelector('a'), capR = cap.querySelector('.r'), capK = cap.querySelector('.kn');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.classList.add('on');

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(renderer), 0.04).texture; pm.dispose();
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 200);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xc9cac5, 0.55); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.3); sun.position.set(-7, 12, 8); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  const sc = sun.shadow.camera; sc.left = -11; sc.right = 11; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 40; scene.add(sun);
  const rim = new THREE.DirectionalLight(0x8f86ff, 0.9); rim.position.set(8, 4, -8); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.ShadowMaterial({ opacity: 0.2, fog: false }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // the floor: a faint drawing grid that fades into the page
  const bgc = new THREE.Color(getComputedStyle(document.body).backgroundColor || '#d6d7d3');
  scene.fog = new THREE.Fog(bgc, 26, 62);
  const gp = []; for (let i = -40; i <= 40; i += 2) { gp.push(-80, 0.002, i, 80, 0.002, i, i * 2, 0.002, -40, i * 2, 0.002, 40); }
  const grid = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)), new THREE.LineBasicMaterial({ color: 0x0b0c0d, transparent: true, opacity: 0.085 })); scene.add(grid);

  // a pool of light on the floor, like a studio table
  const pc = document.createElement('canvas'); pc.width = pc.height = 256; const px2 = pc.getContext('2d'), gr = px2.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(0.5, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); px2.fillStyle = gr; px2.fillRect(0, 0, 256, 256);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc), transparent: true, depthWrite: false, opacity: 0.9, fog: false })); pool.rotation.x = -Math.PI / 2; pool.position.y = 0.001; pool.renderOrder = -1; scene.add(pool);
  const glow = new THREE.PointLight(0x4b3bff, 0, 9, 1.6); scene.add(glow);

  // the line of states
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const N = 4, MI = 2, W = 2.6, GAP = 4.2, RAD = 0.5, ACC = 0x4b3bff;
  const xs = [...Array(N)].map((_, i) => (i - (N - 1) / 2) * GAP), hs = [...Array(N)].map((_, i) => 0.7 + i * 0.3);
  const g = new THREE.Group(); scene.add(g);
  const clay = new THREE.MeshStandardMaterial({ color: 0xf3f3ee, roughness: 0.84, metalness: 0, fog: false });
  const dark = new THREE.MeshStandardMaterial({ color: 0x131417, roughness: 0.38, metalness: 0.15, fog: false });
  const plinths = [], rings = [];
  for (let i = 0; i < N; i++) {
    const isM = i === MI;
    const mat = isM ? new THREE.MeshStandardMaterial({ color: ACC, roughness: 0.46, metalness: 0.05, emissive: 0x1a12a8, emissiveIntensity: 0.25, fog: false }) : clay;
    const m = new THREE.Mesh(new RoundedBoxGeometry(W, hs[i], W, 8, 0.26), mat);
    m.position.set(xs[i], hs[i] / 2, 0); m.castShadow = true; m.receiveShadow = true; g.add(m); plinths.push(m);
    const r = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.8, 72), new THREE.MeshBasicMaterial({ color: 0xc4c5c0, transparent: true }));
    r.rotation.x = -Math.PI / 2; r.position.set(xs[i], hs[i] + 0.004, 0); g.add(r); rings.push(r);
  }
  // the state nobody drew: a dashed outline where the block should be
  const ghost = new THREE.Group(); ghost.position.set(xs[MI], hs[MI] / 2, 0); g.add(ghost);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, hs[MI], W)), new THREE.LineDashedMaterial({ color: ACC, dashSize: 0.2, gapSize: 0.14, transparent: true }));
  edges.computeLineDistances(); ghost.add(edges);
  const veil = new THREE.Mesh(new THREE.BoxGeometry(W, hs[MI], W), new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0.07, depthWrite: false })); ghost.add(veil);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(W * 1.2, hs[MI] + 2.2, W * 1.2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(xs[MI], hs[MI] / 2 + 0.6, 0); g.add(hit);
  const shock = new THREE.Mesh(new THREE.RingGeometry(1.7, 1.86, 96), new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0, depthWrite: false })); shock.rotation.x = -Math.PI / 2; shock.position.set(xs[MI], 0.01, 0); g.add(shock);
  // bridges between the states
  const E = (i, s) => new THREE.Vector3(xs[i] + s * (W / 2 - 0.12), hs[i], 0), C = i => new THREE.Vector3(xs[i], hs[i], 0);
  const bridges = [];
  for (let i = 0; i < N - 1; i++) {
    const a = E(i, 1), b = E(i + 1, -1), len = a.distanceTo(b) + 0.4, b0 = new THREE.Mesh(new RoundedBoxGeometry(len, 0.14, 0.78, 3, 0.06), dark);
    b0.position.copy(a).add(b).multiplyScalar(0.5); b0.position.y -= 0.072; b0.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); b0.castShadow = true; b0.receiveShadow = true; g.add(b0); bridges.push(b0);
  }
  // the route the requests take, as one line
  const RT = [C(0)]; for (let i = 0; i < N - 1; i++) RT.push(E(i, 1), E(i + 1, -1), C(i + 1));
  const cum = [0]; for (let i = 1; i < RT.length; i++) cum.push(cum[i - 1] + RT[i].distanceTo(RT[i - 1]));
  const sC = i => cum[i * 3], sEnd = cum[cum.length - 1], sGate = cum[(MI - 1) * 3 + 1] - 0.3;
  const at = s => { s = Math.max(0, Math.min(sEnd, s)); let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; return RT[i - 1].clone().lerp(RT[i], (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1)); };
  // the requests
  const ballGeo = new THREE.SphereGeometry(RAD, 64, 48), ballMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0c0f, roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.7, fog: false });
  const MAXB = 4, balls = [...Array(MAXB)].map(() => { const m = new THREE.Mesh(ballGeo, ballMat); m.castShadow = true; m.visible = false; g.add(m); return { m, on: false, s: 0, v: 0, t: 0, st: 'off', si: 0, w: 0, roll: 0 }; });
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.84, 0.93, 72), new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.set(xs[N - 1], hs[N - 1] + 0.006, 0); g.add(halo);

  // helpers
  const lerp = (a, b, t) => a + (b - a) * t;
  const out = t => 1 - Math.pow(1 - t, 3);
  const bounce = t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; };
  const back = t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const cDark = new THREE.Color(0x111214), cIdle = new THREE.Color(0xc4c5c0), cAcc = new THREE.Color(ACC);

  // state
  let fi = 0, phase = 'rise', pt = 0, fill = 0, fillOn = false, wasStuck = false, waited = 0, hot = false, clock = 0, sinceSpawn = 9, spawned = 0, shockT = 9, haloT = 9, gone = 0;
  const seen = [0, 0, 0, 0];
  function setFlow(i) {
    const f = flows[i];
    labels.forEach((l, k) => { l.querySelector('span').textContent = k === MI ? 'Missing state' : f.st[k]; l.classList.remove('got'); });
    capK.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(flows.length).padStart(2, '0');
    capN.textContent = f.name; capT.textContent = f.line; capA.href = 'case-studies/' + f.slug + '.html'; capR.textContent = '';
    root.classList.remove('filled');
  }
  function doFill() {
    if (fillOn || phase === 'out' || phase === 'swap') return; fillOn = true; root.classList.add('filled'); shockT = -0.62;
    const l = labels[MI]; l.querySelector('span').textContent = flows[fi].st[MI]; l.classList.add('got');
    const n = Math.max(1, Math.round(waited)), q = balls.filter(b => b.on && b.st === 'roll').length;
    capR.textContent = wasStuck ? (q > 1 ? q + ' requests waited ' : 'It waited ') + n + (n === 1 ? ' second' : ' seconds') + ' for a state nobody had drawn.' : 'Found before anything got stuck.';
    if (rm) { fill = 1; draw(0); }
  }
  addBtn.addEventListener('click', doFill);
  setFlow(0);

  // pointer
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let px = 0, py = 0, tx = 0, ty = 0;
  function pick(e) { const b = canvas.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(ndc, cam); return ray.intersectObject(hit).length > 0; }
  canvas.addEventListener('pointermove', e => { hot = !fillOn && pick(e); canvas.style.cursor = hot ? 'pointer' : ''; root.classList.toggle('hot', hot); });
  canvas.addEventListener('pointerleave', () => { hot = false; root.classList.remove('hot'); });
  let drag = false, dragX = 0, turn = 0, turnV = 0, moved = 0;
  canvas.addEventListener('pointerdown', e => { if (e.button) return; drag = true; dragX = e.clientX; moved = 0; root.classList.add('grab'); });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - dragX; dragX = e.clientX; moved += Math.abs(dx); turnV = -dx * 0.0052; turn = clamp(turn + turnV, -1.25, 1.25); });
  addEventListener('pointerup', () => { drag = false; root.classList.remove('grab'); }); addEventListener('pointercancel', () => { drag = false; root.classList.remove('grab'); });
  canvas.addEventListener('click', e => { if (moved < 6 && pick(e)) doFill(); });
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !rm) hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; });

  // size and camera: the scene is fitted to the space between the menu and the headline
  let Wd = 1, Ht = 1, dist = 30, AZ = -0.2, EL = 0.3; const tgt = new THREE.Vector3(0, 0.9, 0), v = new THREE.Vector3();
  function setCam(az, el, d) { cam.position.set(tgt.x + d * Math.sin(az) * Math.cos(el), tgt.y + d * Math.sin(el), tgt.z + d * Math.cos(az) * Math.cos(el)); cam.lookAt(tgt); cam.updateMatrixWorld(); }
  function size() {
    const b = root.getBoundingClientRect(); Wd = Math.max(2, b.width); Ht = Math.max(2, b.height); renderer.setSize(Wd, Ht, false); cam.aspect = Wd / Ht; cam.clearViewOffset(); cam.updateProjectionMatrix();
    const wide = innerWidth > 900, nv = document.querySelector('.hd nav');
    g.rotation.y = wide ? 0.74 : 1.08; AZ = wide ? -0.12 : -0.08; EL = wide ? 0.25 : 0.36; g.updateMatrixWorld(true);
    const top = wide ? Math.max(64, (nv ? nv.getBoundingClientRect().bottom : 90) - b.top + 8) : Ht * 0.16, bot = wide ? h1.getBoundingClientRect().top - b.top - 6 : Ht * 0.97, band = Math.max(120, bot - top);
    const pts = []; for (const x of [xs[0] - W / 2, xs[N - 1] + W / 2]) for (const z of [-W / 2, W / 2]) for (const y of [0, hs[N - 1] + 1.75]) pts.push([x, y, z]);
    let x0, x1, y0, y1; const meas = () => { x0 = y0 = 1e9; x1 = y1 = -1e9; for (const p of pts) { v.set(p[0], p[1], p[2]); g.localToWorld(v); v.project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } };
    for (let k = 0; k < 6; k++) { setCam(AZ, EL, dist); meas(); const sx = (x1 - x0) / 2 / (wide ? 0.86 : 0.94), sy = (y1 - y0) / 2 / (band / Ht); dist *= Math.max(sx, sy); }
    setCam(AZ, EL, dist); meas(); const cyPx = (1 - ((y0 + y1) / 2 * 0.5 + 0.5)) * Ht, cxPx = ((x0 + x1) / 2 * 0.5 + 0.5) * Wd; cam.setViewOffset(Wd, Ht, cxPx - Wd * (wide ? 0.545 : 0.5), cyPx - (top + band / 2), Wd, Ht); cam.updateProjectionMatrix();
  }
  size(); addEventListener('resize', size); if (document.fonts && document.fonts.ready) document.fonts.ready.then(size); if ('ResizeObserver' in window) new ResizeObserver(size).observe(h1);
  function place(el, x, y, z) { v.set(x, y, z); g.localToWorld(v); v.project(cam); el.style.transform = 'translate(' + ((v.x * 0.5 + 0.5) * Wd).toFixed(1) + 'px,' + ((-v.y * 0.5 + 0.5) * Ht).toFixed(1) + 'px)'; }

  function spawn() { const b = balls.find(b => !b.on); if (!b) return; b.on = true; b.s = 0; b.v = 0; b.t = 0; b.st = 'drop'; b.si = 0; b.w = 0; b.roll = 0; spawned++; sinceSpawn = 0; }
  function draw(dt) {
    clock += dt;
    // camera
    const sp = clamp(scrollY / (hero.offsetHeight || 1), 0, 1); px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    if (!drag) { turn += turnV; turnV *= 0.9; turn *= 1 - Math.min(1, dt * 0.9); turn = clamp(turn, -1.25, 1.25); }
    setCam(AZ + turn + px * 0.3 + sp * 0.75 + Math.sin(clock * 0.21) * 0.025, EL + py * 0.1 + sp * 0.2, dist * (1 + sp * 0.25));
    grid.material.opacity = 0.085 * clamp(1 - sp * 2.4, 0, 1); pool.material.opacity = 0.9 * clamp(1 - sp * 2, 0, 1); pool.rotation.z = g.rotation.y; floor.material.opacity = 0.2 * clamp(1 - sp * 1.6, 0, 1);

    // the missing block
    if (!rm) fill = clamp(fill + (fillOn ? dt / 0.8 : -dt / 0.5), 0, 1);
    const fk = fillOn ? bounce(fill) : out(fill), m = plinths[MI], stuckNow = balls.some(b => b.on && b.st === 'roll' && b.s >= sGate - 0.02 && !fillOn);
    m.visible = fill > 0.001; m.position.y = hs[MI] / 2 + (1 - fk) * 4.2; m.scale.setScalar(0.55 + 0.45 * Math.min(1, fill * 1.7));
    const urge = stuckNow ? 0.5 + 0.5 * Math.sin(clock * 6) : 0;
    edges.material.opacity = 1 - fill; veil.material.opacity = (0.07 + urge * 0.09 + (hot ? 0.12 : 0)) * (1 - fill); ghost.visible = fill < 0.999;
    ghost.position.y = hs[MI] / 2 + (rm ? 0 : Math.sin(clock * 1.5) * 0.04); ghost.scale.setScalar(1 + (hot ? 0.04 : 0) + urge * 0.015);
    const bk = out(clamp((fill - 0.6) / 0.4, 0, 1)); bridges[MI - 1].scale.set(Math.max(0.001, bk), 1, 1); bridges[MI].scale.set(Math.max(0.001, bk), 1, 1); bridges[MI - 1].visible = bridges[MI].visible = bk > 0.001; rings[MI].visible = fill > 0.98;
    glow.intensity = fill * 26 * (fillOn ? 1 : 0.4); v.set(xs[MI], hs[MI] + 1.5, 0.4); g.localToWorld(v); glow.position.copy(v);
    shockT += dt; const sk = clamp(shockT / 0.9, 0, 1); shock.scale.setScalar(0.4 + sk * 2.6); shock.material.opacity = shockT > 0 && shockT < 0.9 ? (1 - sk) * 0.75 : 0;

    // the requests
    pt += dt; sinceSpawn += dt;
    if (rm) { balls.forEach(b => b.m.visible = false); const b = balls[0]; b.m.visible = true; b.m.scale.setScalar(1); const p = at(fillOn ? sEnd : sGate); b.m.position.set(p.x, p.y + RAD, p.z); seen[0] = seen[1] = 1; if (fillOn) seen[2] = seen[3] = 1; }
    else {
      if (phase === 'rise') { if (pt > 1.0) { phase = 'run'; pt = 0; spawn(); } }
      else if (phase === 'run') {
        const first = balls.filter(b => b.on).sort((a, b) => b.s - a.s)[0];
        if (!fillOn && spawned < MAXB && sinceSpawn > 2.3 && !balls.some(b => b.on && (b.st === 'drop' || b.s < 2 * RAD + 0.5))) spawn();
        if (first && first.st === 'roll' && first.s >= sGate - 0.02 && !fillOn) { waited += dt; wasStuck = wasStuck || waited > 0.4; if (waited > 8) doFill(); }
        if (fillOn && spawned > 0 && gone >= spawned) { phase = 'done'; pt = 0; }
      }
      else if (phase === 'done') { if (pt > 2.0) { phase = 'out'; pt = 0; fillOn = false; root.classList.add('swap'); } }
      else if (phase === 'out') { if (pt > 0.7 && fill <= 0.001) { wasStuck = false; waited = 0; seen.fill(0); spawned = 0; gone = 0; fi = (fi + 1) % flows.length; setFlow(fi); root.classList.remove('swap'); phase = 'rise'; pt = 0.45; } }
      const order = balls.filter(b => b.on).sort((a, b) => b.s - a.s); let ahead = null;
      for (const b of order) {
        b.t += dt; let p, sc = 1, yo = 0;
        if (b.st === 'drop') { const k = clamp(b.t / 0.85, 0, 1); yo = (1 - bounce(k)) * 5; sc = clamp(b.t / 0.2, 0, 1); if (k >= 1 && b.t > 1.05) { b.st = 'roll'; seen[0] = 1; } }
        else if (b.st === 'roll') {
          let lim = sEnd; if (!(fill >= 1)) lim = Math.min(lim, sGate); if (ahead && ahead.st !== 'sink') lim = Math.min(lim, ahead.s - 2 * RAD - 0.07);
          const stops = [sC(1), sC(2)]; if (b.si < stops.length && stops[b.si] <= lim) { lim = Math.min(lim, stops[b.si]); if (b.s >= stops[b.si] - 0.01) { b.w += dt; if (b.w > 0.32) { b.si++; b.w = 0; } } }
          const d = Math.max(0, lim - b.s), vt = Math.min(3.6, Math.sqrt(2 * 5.5 * d)); b.v += clamp(vt - b.v, -30 * dt, 5.5 * dt); const ds = Math.min(d, Math.max(0, b.v) * dt); b.s += ds; b.roll -= ds / RAD; if (d < 0.0005) b.v = 0;
          for (let i = 1; i < N; i++) if (b.s >= sC(i) - 0.05) seen[i] = 1;
          if (b.s >= sEnd - 0.002) { b.st = 'sink'; b.t = 0; haloT = 0; }
        }
        else if (b.st === 'sink') { const k = clamp(b.t / 0.5, 0, 1); sc = 1 - out(k); yo = -k * RAD * 0.9; if (k >= 1) { b.on = false; b.st = 'off'; gone++; } }
        p = at(b.s); b.m.visible = b.on && sc > 0.002; b.m.position.set(p.x, p.y + RAD + yo, p.z); b.m.rotation.z = b.roll; b.m.scale.setScalar(Math.max(0.0001, sc)); ahead = b;
      }
      balls.forEach(b => { if (!b.on) b.m.visible = false; });
    }
    for (let i = 0; i < N; i++) rings[i].material.color.lerp(seen[i] ? (i === N - 1 ? cAcc : cDark) : cIdle, 0.12);
    haloT += dt; const hk = clamp(haloT / 1.0, 0, 1); halo.scale.setScalar(1 + hk * 1.4); halo.material.opacity = haloT < 1 ? (1 - hk) * 0.9 : 0;

    // labels
    for (let i = 0; i < N; i++) { place(labels[i], xs[i], hs[i] + (i === MI && fill < 0.5 ? 1.0 : 1.5), 0); labels[i].classList.toggle('seen', !!seen[i]); }
    const st = (stuckNow && waited > 0.25) || (rm && !fillOn);
    waitEl.classList.toggle('show', !!st); if (rm) waitB.textContent = ''; if (st && !rm) waitB.textContent = '0:' + String(Math.floor(waited)).padStart(2, '0');
    place(waitEl, xs[MI - 1], hs[MI - 1] * 0.42, W / 2 + 0.02);
    renderer.render(scene, cam);
  }

  // the blocks rise once at the start
  let born = 0, started = false, vis = true, last = performance.now();
  function start() { started = true; }
  if (document.body.classList.contains('rdy') || rm) start(); else { const mo = new MutationObserver(() => { if (document.body.classList.contains('rdy')) { mo.disconnect(); setTimeout(start, 150); } }); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); setTimeout(start, 4000); }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(root);
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!vis || document.hidden) return;
    if (!started) { plinths.forEach((m, i) => { if (i !== MI) m.position.y = -hs[i]; rings[i].visible = false; }); bridges[0].visible = false; phase = 'rise'; pt = 0; draw(0); return; }
    if (born < 1) { born = Math.min(1, born + dt / 1.4); plinths.forEach((m, i) => { if (i === MI) return; const k = clamp(born * 1.5 - i * 0.14, 0, 1); m.position.y = lerp(-hs[i], hs[i] / 2, back(k)); rings[i].visible = k > 0.95; }); bridges[0].visible = born > 0.7; bridges[0].scale.x = Math.max(0.001, out(clamp((born - 0.7) / 0.3, 0, 1))); }
    draw(dt);
  }
  if (rm) { started = true; born = 1; draw(0); addEventListener('scroll', () => draw(0), { passive: true }); addEventListener('resize', () => draw(0)); }
  else requestAnimationFrame(frame);
  window.__hero3d = { doFill, get phase() { return phase; }, get fill() { return fill; }, get waited() { return waited; } };
}
