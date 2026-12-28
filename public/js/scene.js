/* The 3D scene: the ArtiLink robot, the bracelet, and the particles that
   become the IRIS eye, the Earth and the N logo.
   main.js decides *what* to show (the pose); this file draws it. */
(function () {
  'use strict';
  const T = window.THREE;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  // A seeded random, so the parts float in the same places every visit
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const COL = {
    white: 0xe4e8e8, sky: 0x1b8fd0, royal: 0x174fae, navy: 0x0b1030,
    black: 0x05080c, red: 0xc4161d, yellow: 0xe3a917, wheel: 0x14a5b2, grey: 0x5c6b73
  };

  function createScene(canvas, opts) {
    const small = Math.min(innerWidth, innerHeight) < 600;
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.toneMapping = T.NeutralToneMapping;
    renderer.toneMappingExposure = 0.9;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = false;
    let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 2);
    renderer.setPixelRatio(dpr);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 80);

    /* ---------- Light: a dark studio with cyan strips ---------- */
    {
      const studio = new T.Scene();
      const strip = (color, power, x, y, z, w, h) => {
        const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power), side: T.DoubleSide }));
        m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
      };
      studio.background = new T.Color(0x031016);
      strip(0xffffff, 9, 0, 8, 3, 7, 3);
      strip(0x9feeff, 6, -7, 2, 4, 2, 7);
      strip(0x8fefff, 8, 8, 1, -3, 1.4, 9);
      strip(0x1663dc, 6, -8, 0, -4, 2, 8);
      strip(0xffffff, 1.6, 0, 0, 10, 8, 5);
      const pm = new T.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(studio, 0.03).texture; scene.environmentIntensity = 0.55;
      const key = new T.DirectionalLight(0xfff6ea, 2.6); key.position.set(-5, 9, 7); key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 7; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
      Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 26 });
      scene.add(key);
      const rim = new T.DirectionalLight(0x7fe9f2, 1.7); rim.position.set(5, 3, -6); scene.add(rim);
    }

    /* ---------- Materials, all able to dissolve into particles ---------- */
    const dissolve = { value: 0 }, mirrorOn = { value: 0 };
    const mats = {};
    const mat = (name, extra) => {
      const id = name + (extra ? JSON.stringify(extra) : '');
      if (mats[id]) return mats[id];
      const m = new T.MeshStandardMaterial(Object.assign({ color: COL[name], roughness: 0.46, metalness: 0.02 }, extra));
      m.onBeforeCompile = s => {
        s.uniforms.uDis = dissolve; s.uniforms.uMir = mirrorOn;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDis;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDis=(modelMatrix*vec4(position,1.)).xyz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          varying vec3 vDis; uniform float uDis,uMir;
          float h3(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.54);}
          float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
            return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
          .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          float dn=n3(vDis*3.2)*.7+n3(vDis*11.)*.3; if(dn<uDis*1.02-.01) discard;`)
          .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          if(uDis>.001) gl_FragColor.rgb+=vec3(.1,.9,1.)*smoothstep(.09,0.,dn-uDis)*1.2;
          if(uMir>.5) gl_FragColor*=.3*smoothstep(-5.4,-3.,vDis.y);`);
      };
      return (mats[id] = m);
    };

    /* ---------- The robot, measured from the ArtiLink team photo ---------- */
    const robot = new T.Group(); scene.add(robot);
    const body = new T.Group(); body.position.y = -3; robot.add(body);
    const parts = [];

    // A part flies from `from` to its place while build goes from t0 to t1
    function part(parent, x, y, z, t0, t1, from, spin) {
      const g = new T.Group();
      parent.add(g);
      const home = new T.Vector3(x, y, z);
      g.position.copy(home);
      parts.push({
        g, home, t0, t1,
        from: new T.Vector3(...from),
        spin: new T.Euler(...(spin || [rnd() * 2 - 1, rnd() * 3 - 1.5, rnd() * 2 - 1])),
        phase: rnd() * 6.28
      });
      return g;
    }
    const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
    const box = (w, h, d, r = 0.06) => new T.RoundedBoxGeometry(w, h, d, 3, r);
    // An armour plate cut from an outline, like the printed skin on the real robot
    function plate(g, pts, color, z, depth = 0.05, extra) {
      const s = new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])));
      const geo = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 2 });
      return add(g, geo, mat(color, extra), 0, 0, z);
    }
    const mirror = pts => pts.map(p => [-p[0], p[1]]).reverse();
    const cross = (g, r, x, y, z) => {
      const d = add(g, new T.CylinderGeometry(r, r, 0.07, 48), mat('red'), x, y, z); d.rotation.x = Math.PI / 2;
      add(g, box(r * 1.25, r * 0.42, 0.05, 0.01), mat('white'), x, y, z + 0.035);
      add(g, box(r * 0.42, r * 1.25, 0.05, 0.01), mat('white'), x, y, z + 0.035);
    };

    // Step 1: base, wheels, legs
    const base = part(body, 0, 0.55, 0, 0.02, 0.14, [0, -3.2, 1], [0.5, 0.6, 0.2]);
    add(base, box(2.75, 0.2, 1.6), mat('yellow'));
    for (let i = 0; i < 11; i++) for (const z of [0.81]) {
      const h = add(base, new T.CylinderGeometry(0.035, 0.035, 0.03, 12), mat('black'), -1.2 + i * 0.24, 0, z); h.rotation.x = Math.PI / 2;
    }
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz], i) => {
      const w = part(body, sx * 1.52, 0.36, sz * 0.52, 0.1 + i * 0.015, 0.2 + i * 0.015, [sx * 3.6, -1.6 + i * 0.5, sz * 2], [2, 1, 0]);
      const tyre = add(w, new T.CylinderGeometry(0.33, 0.33, 0.2, 36), mat('wheel')); tyre.rotation.z = Math.PI / 2;
      const hub = add(w, new T.CylinderGeometry(0.15, 0.15, 0.24, 24), mat('black')); hub.rotation.z = Math.PI / 2;
      add(w, box(0.3, 0.14, 0.14, 0.03), mat('grey'), -sx * 0.2, 0.05, 0);
    });
    [-1, 1].forEach((s, i) => {
      const f = s < 0 ? p => p : mirror;
      const leg = part(body, s * 0.62, 1.5, 0, 0.17 + i * 0.04, 0.3 + i * 0.03, [s * 3.2, -0.6, -1.6 + i]);
      add(leg, box(0.74, 1.72, 0.66), mat('navy'));
      const skin = part(body, s * 0.62, 1.5, 0.33, 0.25 + i * 0.03, 0.36, [s * 4.4, 0.8 - i * 2.4, 2.4]);
      plate(skin, f([[-0.32, 0.8], [0.3, 0.8], [0.3, 0.3], [0.12, 0.06], [-0.2, 0.06], [-0.34, 0.24]]), 'sky', 0);
      plate(skin, [[-0.2, 0], [0.2, 0], [0.24, -0.16], [0.18, -0.32], [-0.18, -0.32], [-0.24, -0.16]], 'royal', 0.02, 0.09);
      plate(skin, f([[-0.28, -0.3], [-0.2, -0.38], [0.2, -0.38], [0.32, -0.3], [0.28, -0.82], [-0.24, -0.82]]), 'sky', 0);
      if (s < 0) cross(skin, 0.13, -0.08, 0.56, 0.09);
    });

    // Step 2: torso and arms
    const torso = part(body, 0, 3.32, 0, 0.36, 0.49, [-0.6, 1.4, -4], [0.4, -1.4, 0.3]);
    add(torso, box(1.98, 2.12, 0.95, 0.07), mat('white'));
    add(torso, box(1.3, 0.2, 0.5, 0.04), mat('grey'), 0, -1.12, 0);
    const under = part(body, 0, 3.32, 0.47, 0.42, 0.53, [2.6, 2.6, 3]);
    plate(under, [[-0.86, 0.94], [0.86, 0.94], [0.92, 0.4], [0.66, -0.2], [0.82, -0.98], [-0.82, -0.98], [-0.66, -0.2], [-0.92, 0.4]], 'navy', 0, 0.04);
    const chest = part(body, 0, 3.32, 0.53, 0.46, 0.57, [-2.7, 1.7, 3.6]);
    plate(chest, [[-0.8, 0.92], [-0.46, 0.92], [-0.32, 0.78], [0.32, 0.78], [0.46, 0.92], [0.8, 0.92], [0.86, 0.36], [0.5, -0.04], [-0.5, -0.04], [-0.86, 0.36]], 'sky', 0, 0.09);
    plate(chest, [[-0.74, 0.6], [-0.52, 0.42], [-0.5, 0.2], [-0.56, 0.18], [-0.6, 0.38], [-0.78, 0.52]], 'royal', 0.08, 0.02);
    plate(chest, mirror([[-0.74, 0.6], [-0.52, 0.42], [-0.5, 0.2], [-0.56, 0.18], [-0.6, 0.38], [-0.78, 0.52]]), 'royal', 0.08, 0.02);
    [-0.25, -0.55, -0.85].forEach((y, i) => {
      const ab = part(body, 0, 3.32 + y, 0.53, 0.5 + i * 0.02, 0.6 + i * 0.015, [1.2 - i * 1.6, -2.2 + i * 0.4, 4 + i * 0.4]);
      const w = 0.48 - i * 0.03;
      plate(ab, [[-w, 0.11], [w, 0.11], [w - 0.04, -0.11], [-w + 0.04, -0.11]], 'royal', 0, 0.07);
    });
    const badge = part(body, 0, 3.74, 0.67, 0.58, 0.66, [0.3, 0.4, 6.2], [0, 3.1, 0]);
    cross(badge, 0.33, 0, 0, 0);
    const hands = [];
    [-1, 1].forEach((s, i) => {
      const f = s < 0 ? p => p : mirror;
      const arm = part(body, s * 1.56, 3.4, 0, 0.56 + i * 0.03, 0.68 + i * 0.02, [s * 4, 0.6 - i * 0.8, -1.4]);
      add(arm, box(0.94, 2.14, 0.85, 0.07), mat('white'));
      const skin = part(body, s * 1.56, 3.4, 0.42, 0.62 + i * 0.03, 0.73 + i * 0.01, [s * 3.4, 2.4 - i * 1.2, 2.8]);
      plate(skin, f([[-0.4, 0.88], [0.34, 0.84], [0.36, 0.56], [0.06, 0.4], [-0.1, 0.48], [-0.4, 0.34]]), 'sky', 0.02, 0.08);
      plate(skin, f([[-0.32, 0.5], [0.34, 0.6], [0.28, -0.06], [0.1, -0.16], [-0.22, -0.1]]), 'navy', 0, 0.04);
      plate(skin, f([[-0.28, -0.12], [0.02, -0.2], [0.32, -0.12], [0.3, -0.72], [0.1, -0.94], [-0.18, -0.92]]), 'navy', 0, 0.05);
      plate(skin, f([[-0.34, -0.12], [-0.2, -0.16], [-0.1, -0.68], [0.14, -0.72], [0.14, -0.96], [-0.24, -0.96]]), 'sky', 0.03, 0.06);
      const hand = part(body, s * 1.3, 2.06, 0.28, 0.68, 0.77 + i * 0.01, [s * 2.6, -2.4, 3.4]);
      add(hand, box(0.56, 0.3, 0.5, 0.05), mat('white'));
      add(hand, box(0.36, 0.1, 0.06, 0.03), mat('black'), 0, 0, 0.25);
      add(hand, box(0.08, 0.16, 0.36, 0.03), mat('grey'), -0.16, -0.04, 0.4);
      add(hand, box(0.08, 0.16, 0.36, 0.03), mat('grey'), 0.16, -0.04, 0.4);
      hands.push(hand);
    });

    // Step 3: neck and head
    const neck = part(body, 0, 4.5, 0, 0.76, 0.84, [0.4, 3.2, 1.6], [2, 0, 1]);
    add(neck, new T.CylinderGeometry(0.44, 0.5, 0.3, 40), mat('royal'));
    add(neck, new T.TorusGeometry(0.46, 0.04, 12, 48), mat('sky')).rotation.x = Math.PI / 2;
    const headPivot = new T.Group(); headPivot.position.set(0, 4.66, 0); body.add(headPivot);
    const head = part(headPivot, 0, 0.66, 0, 0.8, 0.9, [-1.6, 2, 2.4], [0.6, 1.8, -0.5]);
    add(head, box(1.78, 1.28, 1.05, 0.08), mat('white'));
    const face = part(headPivot, 0, 0.66, 0.52, 0.86, 0.95, [1.6, 0.8, 5], [0.2, -1, 0.4]);
    const oct = (w, h, c) => [[-w + c, h], [w - c, h], [w, h - c], [w, -h + c], [w - c, -h], [-w + c, -h], [-w, -h + c], [-w, h - c]];
    plate(face, oct(0.82, 0.56, 0.24), 'navy', 0, 0.03);
    plate(face, oct(0.78, 0.52, 0.23), 'white', 0.02, 0.05);
    plate(face, [[-0.72, -0.2], [-0.62, -0.3], [0.62, -0.3], [0.72, -0.2], [0.6, -0.44], [0.5, -0.49], [-0.5, -0.49], [-0.6, -0.44]], 'sky', 0.06, 0.03);
    const visor = add(face, box(1.32, 0.62, 0.14, 0.07), mat('black', { roughness: 0.12, metalness: 0.4 }), 0, 0.03, 0.08);
    visor.geometry.computeBoundingBox();
    // Eyes: dashed square with a bright pupil, like the photo
    const eyeTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.strokeStyle = '#bff8ff'; x.lineWidth = 6; x.setLineDash([14, 9]); x.strokeRect(16, 26, 96, 76);
      x.fillStyle = '#19e3f2'; x.shadowColor = '#19e3f2'; x.shadowBlur = 18; x.fillRect(42, 52, 44, 24); x.fillRect(42, 52, 44, 24);
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
    })();
    const eyes = [-0.34, 0.34].map(x => {
      const e = new T.Mesh(new T.PlaneGeometry(0.32, 0.32), new T.MeshBasicMaterial({ map: eyeTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
      e.position.set(x, 0.04, 0.156); e.userData.x = x; e.userData.skip = true; face.add(e); return e;
    });

    /* ---------- The bracelet ---------- */
    const watch = new T.Group(); watch.position.set(3.1, 0.25, 1.1); robot.add(watch);
    const ecg = document.createElement('canvas'); ecg.width = 256; ecg.height = 200;
    const ecgTex = new T.CanvasTexture(ecg); ecgTex.colorSpace = T.SRGBColorSpace;
    {
      const pts = []; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; pts.push(new T.Vector3(0, Math.sin(a) * 0.62, Math.cos(a) * 0.5 - 0.5)); }
      const curve = new T.CatmullRomCurve3(pts, true);
      const s = new T.Shape(); s.moveTo(-0.2, -0.035); s.lineTo(0.2, -0.035); s.lineTo(0.2, 0.035); s.lineTo(-0.2, 0.035);
      add(watch, new T.ExtrudeGeometry(s, { steps: 90, extrudePath: curve, bevelEnabled: false }), mat('black', { roughness: 0.6 }));
      add(watch, box(0.66, 0.6, 0.18, 0.08), mat('grey', { metalness: 0.9, roughness: 0.25 }), 0, 0, 0.04);
      const scr = new T.Mesh(new T.PlaneGeometry(0.54, 0.44), new T.MeshBasicMaterial({ map: ecgTex, toneMapped: false }));
      scr.position.z = 0.135; watch.add(scr);
    }
    function drawEcg(t) {
      const x = ecg.getContext('2d'); x.fillStyle = '#02090c'; x.fillRect(0, 0, 256, 200);
      x.strokeStyle = '#0b3640'; x.lineWidth = 1; x.beginPath();
      for (let i = 0; i < 256; i += 32) { x.moveTo(i, 0); x.lineTo(i, 200); } for (let i = 4; i < 200; i += 32) { x.moveTo(0, i); x.lineTo(256, i); } x.stroke();
      x.strokeStyle = '#19e3f2'; x.lineWidth = 6; x.lineJoin = 'round'; x.beginPath();
      for (let i = 0; i <= 256; i += 4) {
        const p = ((i / 256 * 1.8 + t * 0.7) % 1);
        const y = 100 - 62 * Math.exp(-Math.pow((p - 0.5) / 0.022, 2)) + 26 * Math.exp(-Math.pow((p - 0.56) / 0.022, 2)) - 12 * Math.exp(-Math.pow((p - 0.75) / 0.05, 2));
        i ? x.lineTo(i, y) : x.moveTo(i, y);
      }
      x.stroke(); ecgTex.needsUpdate = true;
    }

    /* ---------- Glow sprites: one spark per part as it locks in ---------- */
    const glowTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(150,245,255,.85)'); g.addColorStop(0.4, 'rgba(25,227,242,.2)'); g.addColorStop(1, 'rgba(25,227,242,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
    })();
    const sprite = (parent, op) => { const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, opacity: op })); parent.add(s); return s; };
    parts.forEach(p => { p.spark = sprite(p.g.parent, 0); p.spark.position.copy(p.home); p.spark.position.z += 0.5; });
    const eyeGlow = sprite(face, 0); eyeGlow.position.set(0, 0.04, 0.2); eyeGlow.scale.set(2.6, 1.3, 1);

    /* ---------- Studio floor: a soft pool of light that catches the shadow ---------- */
    const pool = new T.Mesh(new T.PlaneGeometry(26, 26), new T.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uO: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 v;uniform float uO;void main(){float r=length(v);float a=pow(max(0.,1.-r),2.4)*.5*uO;gl_FragColor=vec4(vec3(.10,.26,.30),a);}'
    }));
    const shade = new T.Mesh(new T.PlaneGeometry(26, 26), new T.ShadowMaterial({ opacity: 0.75, depthWrite: false }));
    shade.receiveShadow = true;
    [pool, shade].forEach((m, i) => { m.rotation.x = -Math.PI / 2; m.position.y = -3 + i * 0.002; m.renderOrder = -2 + i; scene.add(m); });
    body.traverse(m => { if (m.isMesh && !m.userData.skip) { m.castShadow = true; m.receiveShadow = true; } });
    watch.traverse(m => { if (m.isMesh) m.castShadow = true; });

    /* ---------- Loose bolts that drift around before the build ---------- */
    const BOLTS = small ? 24 : 46;
    const bolts = new T.InstancedMesh(new T.CylinderGeometry(0.045, 0.045, 0.03, 6), mat('grey', { metalness: 1, roughness: 0.25 }), BOLTS);
    bolts.frustumCulled = false; scene.add(bolts);
    const boltData = Array.from({ length: BOLTS }, () => ({ p: new T.Vector3((rnd() - 0.5) * 13, (rnd() - 0.5) * 8, (rnd() - 0.5) * 9), s: 0.5 + rnd() * 1.6, a: rnd() * 6 }));

    /* ---------- Particles ---------- */
    const N = small ? 7000 : 15000;
    const buf = () => new Float32Array(N * 4);
    const aRobot = buf(), aIris = buf(), aEarth = buf(), aLogo = buf(), aR = new Float32Array(N * 3);

    // 1. on the surface of the assembled robot
    {
      scene.updateMatrixWorld(true);
      const meshes = []; let total = 0;
      body.traverse(o => {
        if (!o.isMesh || o.userData.skip) return;
        o.geometry.computeBoundingBox(); const s = new T.Vector3(); o.geometry.boundingBox.getSize(s);
        const area = s.x * s.y + s.y * s.z * 0.6 + s.x * s.z * 0.4; total += area; meshes.push([o, area]);
      });
      let i = 0; const v = new T.Vector3();
      meshes.forEach(([o, area], k) => {
        const sampler = new T.MeshSurfaceSampler(o).setRandomGenerator(rnd).build();
        const n = k === meshes.length - 1 ? N - i : Math.min(N - i, Math.round(area / total * N));
        const lum = o.material.color.r * 0.3 + o.material.color.g * 0.6 + 0.1;
        for (let j = 0; j < n; j++, i++) { sampler.sample(v); v.applyMatrix4(o.matrixWorld); aRobot.set([v.x, v.y, v.z, lum], i * 4); }
      });
    }
    // 2. the IRIS eye: fibres, pupil ring, eyelids and scanner rings
    for (let i = 0; i < N; i++) {
      const k = i / N; let x, y, z = 0, s; const a = rnd() * Math.PI * 2;
      if (k < 0.52) {
        const fib = Math.round(a / (Math.PI * 2) * 130) / 130 * Math.PI * 2; const r = 0.5 + Math.pow(rnd(), 0.8) * 0.78;
        const aa = fib + Math.sin(r * 9 + fib * 7) * 0.035 + (rnd() - 0.5) * 0.012;
        x = Math.cos(aa) * r; y = Math.sin(aa) * r; z = -0.35 * (1.28 - r); s = 0.5 + 0.6 * rnd() * (1.5 - r);
      } else if (k < 0.62) { const r = 0.47 + (rnd() - 0.5) * 0.05; x = Math.cos(a) * r; y = Math.sin(a) * r; z = -0.3; s = 1; }
      else if (k < 0.7) { const r = 1.3 + (rnd() - 0.5) * 0.03; x = Math.cos(a) * r; y = Math.sin(a) * r; s = 0.95; }
      else if (k < 0.86) {
        const up = rnd() < 0.55 ? 1 : -1, u = rnd() * 2 - 1, lay = rnd() < 0.7 ? 0 : 0.13;
        x = u * (2.75 + lay); y = up * (Math.pow(Math.cos(u * Math.PI / 2), 0.85) * (up > 0 ? 1.42 : 1.2) + lay) - u * u * 0.12; z = 0.12 + (rnd() - 0.5) * 0.06; s = lay ? 0.45 : 1;
      } else {
        const ring = Math.floor(rnd() * 3), r = 1.95 + ring * 0.24; const seg = Math.floor(a / (Math.PI * 2) * (14 + ring * 9));
        const ok = (seg * 7 + ring * 3) % 5 < 3; x = Math.cos(a) * r; y = Math.sin(a) * r; z = -0.3 - ring * 0.12; s = ok ? 0.55 : 0.06;
      }
      aIris.set([x * 1.05, y * 1.05, z, s], i * 4);
    }
    // 3. the Earth, from a real land map
    const dec = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
    {
      const land = dec(SHAPES.land);
      const isLand = (lat, lon) => { const X = Math.min(359, Math.floor(lon + 180)), Y = Math.min(179, Math.floor(90 - lat)); const b = Y * 360 + X; return land[b >> 3] >> (7 - (b & 7)) & 1; };
      let i = 0, guard = 0;
      while (i < N && guard++ < N * 30) {
        const y = rnd() * 2 - 1, lon = rnd() * 360 - 180, lat = Math.asin(y) * 180 / Math.PI, L = isLand(lat, lon);
        if (!L && rnd() > 0.09) continue;
        const r = 2.15 + (L ? 0.03 : 0), c = Math.sqrt(1 - y * y), a = lon * Math.PI / 180;
        aEarth.set([Math.sin(a) * c * r, y * r, Math.cos(a) * c * r, L ? 0.7 + rnd() * 0.3 : 0.12], i * 4); i++;
      }
    }
    // 4. the N logo
    {
      const l = dec(SHAPES.logo), n = l.length / 3;
      for (let i = 0; i < N; i++) { const j = (i % n) * 3, q = i < n ? 0 : 0.05; aLogo.set([(l[j] / 255 - 0.492) * 4.7 + (rnd() - 0.5) * q, (0.514 - l[j + 1] / 255) * 4.7 + (rnd() - 0.5) * q, (rnd() - 0.5) * 0.3, l[j + 2] / 255], i * 4); }
    }
    for (let i = 0; i < N * 3; i++) aR[i] = rnd() * 2 - 1;
    const pg = new T.BufferGeometry();
    pg.setAttribute('position', new T.BufferAttribute(aR, 3));
    pg.setAttribute('aRobot', new T.BufferAttribute(aRobot, 4)); pg.setAttribute('aIris', new T.BufferAttribute(aIris, 4));
    pg.setAttribute('aEarth', new T.BufferAttribute(aEarth, 4)); pg.setAttribute('aLogo', new T.BufferAttribute(aLogo, 4));
    const pu = { uW: { value: new T.Vector4(1, 0, 0, 0) }, uT: { value: 0 }, uA: { value: 0 }, uS: { value: 1 }, uSpin: { value: 0 }, uTilt: { value: 0 }, uLook: { value: new T.Vector2() }, uDil: { value: 0 } };
    const dust = new T.Points(pg, new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: pu,
      vertexShader: `attribute vec4 aRobot,aIris,aEarth,aLogo;uniform vec4 uW;uniform float uT,uA,uS,uSpin,uTilt,uDil;uniform vec2 uLook;varying vec4 vC;
        mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
        void main(){vec3 R=position;
          vec3 iris=aIris.xyz;float ir=length(iris.xy);
          if(ir<1.4&&abs(iris.z)<.36&&iris.z<=0.){iris.xy*=1.+uDil*(1.4-ir)*.45;iris.xy+=uLook*vec2(.38,-.24);}
          else if(ir>1.9&&iris.z<-.25){iris.xy=rot(uT*.12*sign(fract(ir*2.)-.5))*iris.xy;}
          vec3 e=aEarth.xyz;e.xz=rot(uSpin)*e.xz;e.yz=rot(uTilt)*e.yz;e.xy=rot(.2)*e.xy;
          vec3 lo=aLogo.xyz;lo.xz=rot(uLook.x*.5)*lo.xz;lo.yz=rot(uLook.y*.35)*lo.yz;
          vec3 p=aRobot.xyz*uW.x+iris*uW.y+e*uW.z+lo*uW.w;
          float m=max(max(uW.x,uW.y),max(uW.z,uW.w));float k=smoothstep(1.,.5,m);
          vec3 q=p*.6+R*.6;vec3 fl=vec3(sin(q.y*2.3+uT*.6+R.x*3.),sin(q.z*2.1+uT*.5+R.y*3.),sin(q.x*2.5-uT*.55+R.z*3.));
          p+=fl*k*(.9+.8*R.z)+R*k*.7;p+=fl*.012;
          vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
          float back=smoothstep(-.7,.9,e.z);
          float s=aRobot.w*uW.x*.7+aIris.w*uW.y+aEarth.w*uW.z*mix(.1,1.,back)+aLogo.w*uW.w*.8;
          float tw=.8+.2*sin(uT*2.+R.x*40.);
          vec3 c=vec3(.08,.78,.95)*uW.x+mix(vec3(.0,.2,1.),vec3(.12,.68,1.),aIris.w)*uW.y+mix(vec3(.05,.45,.9),vec3(.12,1.,.72),step(.5,aEarth.w))*uW.z+mix(vec3(0.,.55,.7),vec3(.35,1.,1.),aLogo.w)*uW.w;
          vC=vec4(c,clamp(s,0.,1.)*uA*tw*mix(1.,.75,k));
          gl_PointSize=uS*(.6+.55*abs(R.y)+.3*s)/-mv.z;}`,
      fragmentShader: 'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d);if(a*vC.a<.004)discard;gl_FragColor=vec4(vC.rgb*(1.+smoothstep(.2,0.,d)*.7),a*vC.a);}'
    }));
    dust.frustumCulled = false; scene.add(dust);

    /* ---------- Frame ---------- */
    const p = Object.assign({}, opts.pose);            // the pose shown now, chasing the target
    const target = Object.assign({}, opts.pose);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const spin = { yaw: 0, v: 0, held: false };
    let build = 0, W = 1, H = 1, time = 0, blink = 3, earthSpin = 0, still = opts.still, slow = 0, lite = small, shadowReady = false;
    const o = new T.Object3D(), q0 = new T.Quaternion(), q1 = new T.Quaternion(), look = new T.Vector3();

    function resize() {
      W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
      renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
      camera.aspect = W / H; camera.updateProjectionMatrix();
      pu.uS.value = H * dpr * 0.046 * (small ? 1.25 : 1);
    }

    function frame(dt) {
      if (!still) time += dt;
      const k = still ? 1 : 1 - Math.exp(-dt * 5.5);
      for (const key in target) p[key] += (target[key] - p[key]) * k;
      build += (api.build - build) * (still ? 1 : 1 - Math.exp(-dt * 8));
      mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 6)); mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 6));
      if (!spin.held) { spin.yaw += spin.v * dt; spin.v *= Math.exp(-dt * 2.5); if (target.drag < 0.5) spin.yaw *= Math.exp(-dt * 3); }

      // camera
      const narrow = W / H < 0.85, dist = p.dist * (narrow ? 1.28 * p.md : W / H < 1.35 ? 1.12 : 1);
      const az = p.az + mouse.x * 0.1, el = p.el + mouse.y * 0.05;
      look.set(p.tx, p.ty, p.tz);
      camera.position.set(look.x + Math.sin(az) * Math.cos(el) * dist, look.y + Math.sin(el) * dist, look.z + Math.cos(az) * Math.cos(el) * dist);
      camera.lookAt(look);
      const sx = narrow ? 0 : p.sx, sy = narrow ? p.my : p.sy;
      camera.setViewOffset(W, H, -sx * W, sy * H, W, H);

      // robot
      const dis = clamp(1 - p.robot); dissolve.value = dis;
      robot.visible = dis < 0.995; bolts.visible = robot.visible && build < 0.97;
      const wake = smooth(0.93, 1, build) * (1 - dis);
      if (robot.visible) {
        robot.rotation.y = spin.yaw;
        for (const a of parts) {
          const raw = clamp((build - a.t0) / (a.t1 - a.t0)), t = easeOut(raw), loose = (1 - t) * (1 + 0.55 * (1 - smooth(0, 0.12, build)));
          const fl = loose * 0.16;
          a.g.position.set(a.home.x + a.from.x * loose + Math.sin(time * 0.5 + a.phase) * fl,
            a.home.y + (a.from.y - (a.home.y - 3) * 0.25) * loose + Math.sin(time * 0.7 + a.phase * 2) * fl, a.home.z + a.from.z * 0.7 * loose);
          q1.setFromEuler(a.spin); a.g.quaternion.copy(q0).slerp(q1, Math.min(1, loose));
          if (loose > 0.001) a.g.rotateY(Math.sin(time * 0.3 + a.phase) * 0.3 * loose);
          const hit = clamp(1 - Math.abs(build - a.t1) / 0.035) * (1 - dis);
          a.spark.visible = hit > 0.01; a.spark.material.opacity = hit * hit * 0.22; a.spark.scale.setScalar(0.6 + 1.6 * hit);
        }
        const nod = still ? 0 : Math.sin(time * 1.4) * 0.015;
        headPivot.rotation.set(mouse.y * -0.22 * wake * p.gaze + nod * wake, (mouse.x * 0.55 * p.gaze + Math.sin(time * 0.5) * 0.05) * wake, mouse.x * -0.05 * wake);
        hands.forEach((h, i) => { h.position.y += Math.sin(time * 1.4 + i) * 0.02 * wake; });
        blink -= dt; if (blink < -0.14) blink = 2 + Math.random() * 3.5;
        const shut = blink < 0 && !still ? 0.08 : 1;
        eyes.forEach(e => { e.scale.y += (shut * (0.05 + 0.95 * wake) - e.scale.y) * 0.5; e.material.opacity = wake; e.position.x = e.userData.x + mouse.x * 0.05 * wake; e.position.y = 0.04 + mouse.y * -0.03; });
        eyeGlow.material.opacity = wake * 0.14;
        
        const ws = smooth(0, 1, p.watch) * (1 - dis); watch.visible = ws > 0.01; watch.scale.setScalar(Math.max(0.001, ws * 1.35));
        if (watch.visible) { watch.rotation.set(0.1, -0.35 + p.wy + Math.sin(time * 0.6) * 0.22, 0.06); watch.position.y = 0.25 + Math.sin(time * 0.9) * 0.07; drawEcg(time); }
        if (bolts.visible) {
          const s = 1 - smooth(0, 0.95, build);
          boltData.forEach((b, i) => { o.position.copy(b.p).multiplyScalar(0.35 + 0.65 * s); o.position.y += Math.sin(time * 0.4 + b.a) * 0.2; o.rotation.set(time * 0.3 + b.a, b.a * 2 + time * 0.2, 0); o.scale.setScalar(b.s * s + 0.0001); o.updateMatrix(); bolts.setMatrixAt(i, o.matrix); });
          bolts.instanceMatrix.needsUpdate = true;
        }
      }

      // particles
      const a = clamp((dis - 0.04) * 1.6) * p.dust; dust.visible = a > 0.01;
      if (dust.visible) {
        const w = [Math.max(0, p.wr), Math.max(0, p.wi), Math.max(0, p.we), Math.max(0, p.wl)], sum = w[0] + w[1] + w[2] + w[3] || 1;
        pu.uW.value.set(w[0] / sum, w[1] / sum, w[2] / sum, w[3] / sum);
        pu.uT.value = time; pu.uA.value = a; pu.uLook.value.set(mouse.x, mouse.y);
        if (!still) earthSpin -= dt * 0.12; pu.uSpin.value = earthSpin - 0.75 - spin.yaw; pu.uTilt.value = -0.25 - mouse.y * 0.15;
        pu.uDil.value = still ? 0 : Math.sin(time * 0.8) * 0.12 - Math.hypot(mouse.x, mouse.y) * 0.12;
      }
      const ground = smooth(0, 0.25, build) * (1 - smooth(0, 0.4, dis)) * p.floor;
      pool.visible = shade.visible = ground > 0.01; pool.material.uniforms.uO.value = ground; shade.material.opacity = 0.75 * ground;
      renderer.clear();
      if (ground > 0.5 && !lite && shadowReady) {      // the reflection: the robot drawn once more, upside down and fading
        const seen = [pool, shade, dust, bolts].map(m => [m, m.visible]);
        seen.forEach(([m]) => { m.visible = false; });
        robot.scale.y = -1; robot.position.y = -6; mirrorOn.value = 1;
        const glows = parts.map(a => a.spark.visible); parts.forEach(a => { a.spark.visible = false; }); eyeGlow.visible = false; const w = watch.visible; watch.visible = false;
        renderer.render(scene, camera);
        robot.scale.y = 1; robot.position.y = 0; mirrorOn.value = 0; eyeGlow.visible = true; watch.visible = w;
        parts.forEach((a, i) => { a.spark.visible = glows[i]; }); seen.forEach(([m, v]) => { m.visible = v; });
        renderer.clearDepth();
      }
      renderer.shadowMap.needsUpdate = robot.visible;
      renderer.render(scene, camera); shadowReady = shadowReady || robot.visible;

      // step the resolution down once or twice if this device is struggling
      if (dt > 0.034 && dt < 0.2) slow++; else slow = Math.max(0, slow - 1);
      if (slow > 45 && !lite) { lite = true; slow = 0; }
      if (slow > 45 && dpr > 1) { dpr = Math.max(1, dpr * 0.75); slow = 0; resize(); }
    }

    const api = {
      build: 0, target, mouse, spin, resize, frame,
      snap() { Object.assign(p, target); build = api.build; }
    };
    resize();
    return api;
  }
  window.createScene = createScene;
})();
