/* Scroll, text and controls. Each element with data-pose="name" is a stop on
   the camera's journey; POSES says what the 3D scene looks like there. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* az/el/dist: camera angle and distance. tx/ty/tz: the point it looks at.
     sx/sy: shift on wide screens. my: shift up on phones.
     robot: 1 solid, 0 dissolved. wr/wi/we/wl: robot, iris, earth, logo particles. */
  const BASE = { az: 0, el: 0.05, dist: 15, tx: 0, ty: 0, tz: 0, sx: 0, sy: 0, my: 0, md: 1, robot: 1, wr: 1, wi: 0, we: 0, wl: 0, dust: 1, watch: 0, wy: 0, gaze: 1, drag: 0, floor: 1 };
  const P = o => Object.assign({}, BASE, o);
  const POSES = {
    // home
    hero: P({ az: -0.25, el: 0.06, dist: 18.5 }),
    learn: P({ az: -0.75, el: 0.18, dist: 15, ty: -0.9, sx: 0.12, my: 0.08 }),
    build: P({ az: 0.5, el: 0.1, dist: 15, ty: -0.2, sx: 0.12, my: 0.08 }),
    improve: P({ az: -0.3, el: 0.02, dist: 13, ty: 0.6, sx: 0.14, my: 0.08 }),
    awake: P({ az: -0.3, el: 0.04, dist: 14.8, ty: 0, sx: 0.2, my: 0.16, md: 1.1 }),
    // about
    portrait: P({ az: -0.42, el: 0.03, dist: 10.5, ty: 1.35, sx: 0.22, my: 0.2, md: 1.15 }),
    profile: P({ az: -1.0, el: 0.05, dist: 12.5, ty: 0.7, sx: 0.24, my: 0.22, md: 1.2 }),
    // projects
    index: P({ az: 0.35, el: 0.08, dist: 17, sx: 0.22, my: 0.18, md: 1.1 }),
    artilink: P({ az: 0.32, el: 0.08, dist: 17, tx: 0.6, sx: 0.2, my: 0.2, md: 1.18, watch: 1, drag: 1 }),
    iris: P({ dist: 15.8, el: 0, sx: 0.23, my: 0.17, robot: 0, wr: 0, wi: 1, drag: 1 }),
    planet: P({ dist: 12.5, el: 0, sx: 0.22, my: 0.17, robot: 0, wr: 0, we: 1, drag: 1 }),
    // learn, contact, achievements
    parts: P({ az: 0.55, el: 0.12, dist: 18.5, ty: -0.3, sx: 0.22, my: 0.18, md: 1.05, drag: 1 }),
    logo: P({ dist: 13, el: 0, sx: 0.24, my: 0.22, robot: 0, wr: 0, wl: 1 }),
    faint: P({ dist: 11, el: 0, sx: 0.34, my: 0, robot: 0, wr: 0, wl: 1, dust: 0.1 }),
    none: P({ dist: 14, el: 0, sx: 0.3, robot: 0, wr: 0, wl: 1, dust: 0 }),
    // project pages
    pRobot: P({ az: -0.3, el: 0.05, dist: 16.5 }),
    pRobotSide: P({ az: -0.5, el: 0.06, dist: 15.5, sx: 0.22, my: 0.2 }),
    pIris: P({ dist: 11.5, el: 0, robot: 0, wr: 0, wi: 1 }),
    pIrisSide: P({ dist: 15.5, el: 0, robot: 0, wr: 0, wi: 1, sx: 0.23, my: 0.2 }),
    pPlanet: P({ dist: 11, el: 0, robot: 0, wr: 0, we: 1, drag: 1 }),
    pPlanetSide: P({ dist: 14, el: 0, robot: 0, wr: 0, we: 1, sx: 0.23, my: 0.2, drag: 1 })
  };
  // Close-ups for the "look around the robot" buttons
  const VIEWS = {
    all: {},
    bracelet: { az: 1.25, el: 0.06, dist: 5.6, tx: 3.1, ty: 0.25, tz: 1.0, wy: 1.35, md: 1.4 },
    robot: { az: -0.75, el: 0.12, dist: 11, tx: 0, ty: -1.4, tz: 0 },
    ai: { az: 0.35, el: 0.02, dist: 7, tx: 0, ty: 2.2, tz: 0.3 },
    medicine: { az: 0.5, el: 0.2, dist: 7.2, tx: 0, ty: -0.7, tz: 0.6 }
  };
  let view = 'all';

  /* ---------- 3D ---------- */
  const canvas = $('#stage'); let stage = null;
  try { if (canvas) stage = window.createScene(canvas, { pose: BASE, still }); }
  catch (e) { root.classList.add('no3d'); console.warn('3D is off:', e.message); }

  /* ---------- Scroll stops ---------- */
  let stops = [], maxY = 1, vh = innerHeight;
  const buildEl = $('#build');
  const top = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
  function measure() {
    vh = innerHeight; maxY = Math.max(1, root.scrollHeight - vh);
    stops = $$('[data-pose]').map(el => ({ y: clamp(top(el) + el.offsetHeight / 2 - vh / 2, 0, maxY), pose: POSES[el.dataset.pose], name: el.dataset.pose })).sort((a, b) => a.y - b.y);
    if (stage) stage.resize();
  }
  function poseAt(y) {
    if (!stops.length) return BASE;
    let i = stops.findIndex(s => s.y > y);
    if (i === 0) return fix(stops[0]); if (i < 0) return fix(stops[stops.length - 1]);
    const a = stops[i - 1], b = stops[i], t = smooth(0.18, 0.82, (y - a.y) / Math.max(1, b.y - a.y)), A = fix(a), B = fix(b), out = {};
    for (const k in A) out[k] = A[k] + (B[k] - A[k]) * t;
    return out;
  }
  const fix = s => s.name === 'artilink' && view !== 'all' ? Object.assign({}, s.pose, VIEWS[view]) : s.pose;

  /* ---------- Text that reacts to scroll ---------- */
  // Words that light up as you read
  $$('[data-read]').forEach(p => { p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); });
  const reads = $$('[data-read]').map(el => ({ el, words: $$('span', el), n: -1 }));
  const lines = $$('.fields li');
  const steps = $$('[data-step]'), nameLines = $$('.hero .name span');
  const drift = $$('[data-drift]');
  let lastStep = -1;

  function onScroll(y) {
    let build = document.body.dataset.build ? introBuild * +document.body.dataset.build : 1;
    if (buildEl) {
      const h = buildEl.offsetHeight - vh, q = (y - top(buildEl)) / h;
      build = clamp(q / 0.84 + 0.02);
      const step = q < -0.12 ? -1 : q < 0.31 ? 0 : q < 0.64 ? 1 : q < 0.86 ? 2 : 3;
      if (step !== lastStep) { lastStep = step; steps.forEach(s => s.classList.toggle('on', +s.dataset.step === step)); }
    }
    if (nameLines.length && !still) {   // the two halves of the name part as you leave
      const t = clamp(y / (vh * 0.9));
      nameLines[0].style.transform = `translate3d(${-t * 60}vw,0,0)`; nameLines[1].style.transform = `translate3d(${t * 60}vw,0,0)`;
    }
    reads.forEach(r => {
      const b = r.el.getBoundingClientRect(), n = still ? r.words.length : Math.round(clamp((vh * 0.88 - b.top) / (vh * 0.42 + b.height * 0.5)) * r.words.length);
      if (n !== r.n) { r.n = n; r.words.forEach((w, i) => w.classList.toggle('lit', i < n)); }
    });
    lines.forEach(li => {               // the line nearest the middle stretches wide
      const b = li.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh * 0.5) / (vh * 0.34);
      li.style.setProperty('--w', still ? 0.6 : (1 - smooth(0.05, 1, d)).toFixed(3));
    });
    if (!still) drift.forEach(el => { const b = el.parentNode.getBoundingClientRect(); el.style.transform = `translate3d(0,${((b.top + b.height / 2 - vh / 2) / vh * -9).toFixed(2)}%,0) scale(1.2)`; });
    return build;
  }

  /* ---------- Loop ---------- */
  let last = 0, introBuild = 0, introT = 0, ready = false, prevY = -1;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    const y = scrollY;
    if (document.body.dataset.build && ready && introBuild < 1) { introT += dt; introBuild = still ? 1 : clamp(introT / 2.6); prevY = -1; }
    const b = y !== prevY ? onScroll(y) : null; prevY = y;
    if (stage) {
      if (b !== null) stage.build = b;
      Object.assign(stage.target, poseAt(y));
      if (!document.hidden) stage.frame(dt);
    }
  }

  /* ---------- Pointer: gaze and drag ---------- */
  if (stage) {
    addEventListener('pointermove', e => {
      stage.mouse.tx = e.clientX / innerWidth * 2 - 1; stage.mouse.ty = e.clientY / innerHeight * 2 - 1;
      if (stage.spin.held) { const dx = e.clientX - stage.spin.x; stage.spin.x = e.clientX; stage.spin.yaw += dx * 0.008; stage.spin.v = dx * 0.3; }
    }, { passive: true });
    $$('[data-drag]').forEach(el => el.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button')) return;
      stage.spin.held = true; stage.spin.x = e.clientX; stage.spin.v = 0; el.classList.add('held');
    }));
    const drop = () => { stage.spin.held = false; $$('.held').forEach(e => e.classList.remove('held')); };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  }
  const views = $$('[data-view]');
  views.forEach(b => b.addEventListener('click', () => {
    view = b.dataset.view; if (stage) stage.spin.yaw = 0;
    views.forEach(v => v.setAttribute('aria-pressed', v === b));
    $('#view-text').textContent = b.dataset.text;
  }));

  /* ---------- Reveal, menu, copy ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.18 });
  $$('.reveal').forEach(el => io.observe(el));
  const menu = $('#menu'), menuBtn = $('#menu-btn');
  const setMenu = open => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
  }
  const copy = $('#copy');
  if (copy) copy.addEventListener('click', () => {
    const done = t => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy email'; }, 2000); };
    (navigator.clipboard ? navigator.clipboard.writeText(copy.dataset.email) : Promise.reject()).then(() => done('Copied'), () => done('Select the address above to copy it'));
  });

  /* ---------- Start ---------- */
  addEventListener('resize', () => { measure(); prevY = -1; });
  function start() {
    if (ready) return;
    measure(); prevY = -1; ready = true;
    if (stage) { stage.build = onScroll(scrollY); Object.assign(stage.target, poseAt(scrollY)); stage.snap(); stage.frame(0.016); }
    root.classList.add('ready');
    try { sessionStorage.setItem('seen', '1'); } catch (e) { /* private mode */ }
    requestAnimationFrame(tick);
    setTimeout(() => { measure(); prevY = -1; }, 1200);
  }
  addEventListener('load', () => { measure(); prevY = -1; });
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([fonts, new Promise(r => setTimeout(r, still || root.classList.contains('seen') ? 0 : 900))]), new Promise(r => setTimeout(r, 3000))]).then(start);
  window.__site = { stage: () => stage };
})();
