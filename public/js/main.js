/* Scroll, slideshow, gallery, counters and controls. Each element with
   data-pose="name" is a stop: POSES says which particle shape shows there. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* dist: camera distance. sx: shift sideways on wide screens. my: shift up on phones.
     wb/wi/we/wl: brain, iris, earth, logo. dust: brightness. */
  const BASE = { dist: 14, sx: 0, my: 0, wb: 0, wi: 0, we: 0, wl: 0, dust: 1 };
  const P = o => Object.assign({}, BASE, o);
  const POSES = {
    none: P({ wl: 1, dust: 0, sx: 0.24 }),
    faint: P({ wl: 1, dust: 0.1, sx: 0.34, dist: 11 }),
    logo: P({ wl: 1, sx: 0.24, dist: 13, my: 0.22 }),
    iris: P({ wi: 1, sx: 0.23, dist: 15.8, my: 0.17 }),
    brain: P({ wb: 1, sx: 0.23, dist: 13.5, my: 0.19 }),
    planet: P({ we: 1, sx: 0.22, dist: 12.5, my: 0.17 }),
    irisBig: P({ wi: 1, dist: 11.5 }), brainBig: P({ wb: 1, dist: 10.5 }), planetBig: P({ we: 1, dist: 11 })
  };

  const canvas = $('#stage'); let stage = null;
  try { if (canvas) stage = window.createScene(canvas, { pose: POSES.none, still }); }
  catch (e) { root.classList.add('no3d'); console.warn('3D is off:', e.message); }

  let stops = [], maxY = 1, vh = innerHeight;
  const top = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
  function measure() {
    vh = innerHeight; maxY = Math.max(1, root.scrollHeight - vh);
    stops = $$('[data-pose]').map(el => ({ y: clamp(top(el) + el.offsetHeight / 2 - vh / 2, 0, maxY), pose: POSES[el.dataset.pose] })).sort((a, b) => a.y - b.y);
    if (stage) stage.resize();
  }
  function poseAt(y) {
    if (!stops.length) return POSES.none;
    const i = stops.findIndex(s => s.y > y);
    if (i === 0) return stops[0].pose; if (i < 0) return stops[stops.length - 1].pose;
    const a = stops[i - 1], b = stops[i], t = smooth(0.2, 0.8, (y - a.y) / Math.max(1, b.y - a.y)), out = {};
    for (const k in a.pose) out[k] = a.pose[k] + (b.pose[k] - a.pose[k]) * t;
    // while fading in from nothing, start as the shape we are going to
    if (!a.pose.dust) ['wb', 'wi', 'we', 'wl'].forEach(k => { out[k] = b.pose[k]; });
    if (!b.pose.dust) ['wb', 'wi', 'we', 'wl'].forEach(k => { out[k] = a.pose[k]; });
    return out;
  }

  /* ---------- Text that reacts to scroll ---------- */
  $$('[data-read]').forEach(p => { p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); });
  const reads = $$('[data-read]').map(el => ({ el, words: $$('span', el), n: -1 }));
  const lines = $$('.fields li'), drift = $$('[data-drift]'), story = $('.story');
  function onScroll() {
    reads.forEach(r => {
      const b = r.el.getBoundingClientRect(), n = still ? r.words.length : Math.round(clamp((vh * 0.88 - b.top) / (vh * 0.42 + b.height * 0.5)) * r.words.length);
      if (n !== r.n) { r.n = n; r.words.forEach((w, i) => w.classList.toggle('lit', i < n)); }
    });
    lines.forEach(li => {
      const b = li.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh * 0.5) / (vh * 0.34);
      li.style.setProperty('--w', still ? 0.6 : (1 - smooth(0.05, 1, d)).toFixed(3));
    });
    if (!still) drift.forEach(el => { const b = el.parentNode.getBoundingClientRect(); el.style.transform = `translate3d(0,${((b.top + b.height / 2 - vh / 2) / vh * -9).toFixed(2)}%,0) scale(1.2)`; });
    if (story) { const b = story.getBoundingClientRect(); story.style.setProperty('--p', still ? 1 : clamp((vh * 0.6 - b.top) / b.height).toFixed(3)); }
  }
  let last = 0, prevY = -1;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    if (scrollY !== prevY) { prevY = scrollY; onScroll(); }
    if (stage && !document.hidden) { Object.assign(stage.target, poseAt(scrollY)); stage.frame(dt); }
  }

  /* ---------- Pointer ---------- */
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

  /* ---------- Portrait slideshow ---------- */
  const faces = $$('.faces img');
  if (faces.length > 1 && !still) { let i = 0; setInterval(() => { if (document.hidden) return; faces[i].classList.remove('on'); i = (i + 1) % faces.length; faces[i].classList.add('on'); }, 5000); }

  /* ---------- Work slideshow ---------- */
  const reel = $('.reel');
  if (reel) {
    const slides = $$('li', reel), count = $('#reel-count'); let cur = 0;
    const go = i => slides[clamp(i, 0, slides.length - 1)].scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
    const show = () => { cur = slides.reduce((b, s, i) => Math.abs(s.offsetLeft - reel.scrollLeft - reel.offsetLeft) < Math.abs(slides[b].offsetLeft - reel.scrollLeft - reel.offsetLeft) ? i : b, 0);
      if (reel.scrollLeft + reel.clientWidth > reel.scrollWidth - 8) cur = slides.length - 1; count.textContent = `${cur + 1} of ${slides.length}`; $('#prev').disabled = cur === 0; $('#next').disabled = cur === slides.length - 1; };
    $('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1);
    reel.addEventListener('scroll', show, { passive: true }); reel.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(cur + d); } });
    show();
  }

  /* ---------- Gallery: filters and full-size view ---------- */
  const gal = $('.gallery');
  if (gal) {
    const items = $$('li', gal), box = $('#box'), filters = $$('[data-filter]');
    filters.forEach(f => f.onclick = () => {
      filters.forEach(x => x.setAttribute('aria-pressed', x === f));
      const swap = () => items.forEach(i => { i.hidden = f.dataset.filter !== 'all' && !i.dataset.tags.split(' ').includes(f.dataset.filter); });
      if (document.startViewTransition && !still) document.startViewTransition(swap); else swap();
    });
    items.forEach(i => $('button', i).onclick = () => { const im = $('img', i); $('img', box).src = im.src; $('img', box).alt = im.alt; $('p', box).textContent = $('span', i).textContent; box.showModal(); });
    box.onclick = () => box.close();
  }

  /* ---------- Counters, reveals ---------- */
  const count = el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    if (still) return;
    (function step(t) { const k = clamp((t - t0) / 1400), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e) + (k === 1 ? suf : ''); if (k < 1) requestAnimationFrame(step); })(t0);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); if (e.target.dataset.count) count(e.target); io.unobserve(e.target); }), { threshold: 0.18 });
  $$('.reveal,[data-count]').forEach(el => io.observe(el));

  /* ---------- Menu, copy ---------- */
  const menu = $('#menu'), menuBtn = $('#menu-btn');
  const setMenu = open => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
  const copy = $('#copy');
  if (copy) copy.addEventListener('click', () => {
    const done = t => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy email'; }, 2000); };
    (navigator.clipboard ? navigator.clipboard.writeText(copy.dataset.email) : Promise.reject()).then(() => done('Copied'), () => done('Select the address above to copy it'));
  });

  /* ---------- Start ---------- */
  let ready = false;
  addEventListener('resize', () => { measure(); prevY = -1; });
  addEventListener('load', () => { measure(); prevY = -1; });
  function start() {
    if (ready) return; ready = true; measure();
    if (stage) { Object.assign(stage.target, poseAt(scrollY)); stage.snap(); }
    root.classList.add('ready');
    try { sessionStorage.setItem('seen', '1'); } catch (e) { /* private mode */ }
    requestAnimationFrame(tick);
  }
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([fonts, new Promise(r => setTimeout(r, still || root.classList.contains('seen') ? 0 : 900))]), new Promise(r => setTimeout(r, 3000))]).then(start);
})();
