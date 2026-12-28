/* The particles: thousands of points that form the IRIS eye, NeuroSched's
   brain, the Earth and the N logo. main.js decides which shape to show. */
(function () {
  'use strict';
  const T = window.THREE;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  window.createScene = function (canvas, opts) {
    const small = Math.min(innerWidth, innerHeight) < 600;
    const renderer = new T.WebGLRenderer({ canvas, alpha: true, powerPreference: 'high-performance' });
    let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 2);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 0.1, 80);
    const N = small ? 7000 : 15000;
    const buf = () => new Float32Array(N * 4);
    const aBrain = buf(), aIris = buf(), aEarth = buf(), aLogo = buf(), aR = new Float32Array(N * 3);

    // 1. the brain: two folded halves, a cerebellum and a stem
    for (let i = 0; i < N;) {
      const k = rnd(); let x, y, z, s;
      const u = rnd() * 2 - 1, a = rnd() * 6.2832, c = Math.sqrt(1 - u * u); let dx = Math.cos(a) * c, dy = u, dz = Math.sin(a) * c;
      if (k < 0.86) {
        const fold = Math.sin(dz * 9 + 2.6 * Math.sin(dy * 5 + dx * 2)) * Math.cos(dy * 8 + 2.2 * Math.sin(dz * 6));
        if (Math.abs(fold) < 0.2 && rnd() > 0.06) continue;            // the grooves stay dark
        const side = dx < 0 ? -1 : 1, r = 1 + 0.05 * Math.abs(fold), low = dy < -0.35 ? 0.8 : 1;
        x = side * (0.1 + Math.abs(dx) * 1.22 * r); y = 0.25 + dy * 1.32 * r * low; z = dz * 1.85 * r * (dy < 0 ? 0.92 : 1); s = 0.3 + 0.7 * Math.abs(fold);
      } else if (k < 0.96) {
        if (Math.sin(dy * 26) < -0.2) continue;
        x = dx * 0.85; y = -0.95 + dy * 0.42; z = -1.15 + dz * 0.55; s = 0.6;
      } else { const t = rnd(); x = dx * 0.2; z = -0.45 - t * 0.3 + dz * 0.2; y = -0.95 - t * 1.0; s = 0.45; }
      aBrain.set([z * 1.12, y * 1.12, -x * 1.12, s], i * 4); i++;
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
    Object.entries({ aBrain, aIris, aEarth, aLogo }).forEach(([n, v]) => pg.setAttribute(n, new T.BufferAttribute(v, 4)));
    const pu = { uW: { value: new T.Vector4(0, 0, 0, 1) }, uT: { value: 0 }, uA: { value: 0 }, uS: { value: 1 }, uSpin: { value: 0 }, uTurn: { value: 0 }, uTilt: { value: 0 }, uLook: { value: new T.Vector2() }, uDil: { value: 0 } };
    const dust = new T.Points(pg, new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: pu,
      vertexShader: `attribute vec4 aBrain,aIris,aEarth,aLogo;uniform vec4 uW;uniform float uT,uA,uS,uSpin,uTurn,uTilt,uDil;uniform vec2 uLook;varying vec4 vC;
        mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
        void main(){vec3 R=position;
          vec3 iris=aIris.xyz;float ir=length(iris.xy);
          if(ir<1.4&&abs(iris.z)<.36&&iris.z<=0.){iris.xy*=1.+uDil*(1.4-ir)*.45;iris.xy+=uLook*vec2(.38,-.24);}
          else if(ir>1.9&&iris.z<-.25){iris.xy=rot(uT*.12*sign(fract(ir*2.)-.5))*iris.xy;}
          vec3 e=aEarth.xyz;e.xz=rot(uSpin)*e.xz;e.yz=rot(uTilt)*e.yz;e.xy=rot(.2)*e.xy;
          vec3 lo=aLogo.xyz;lo.xz=rot(uLook.x*.5)*lo.xz;lo.yz=rot(uLook.y*.35)*lo.yz;
          vec3 br=aBrain.xyz;br.xz=rot(uTurn)*br.xz;br.yz=rot(-.12)*br.yz;
          vec3 p=br*uW.x+iris*uW.y+e*uW.z+lo*uW.w;
          float m=max(max(uW.x,uW.y),max(uW.z,uW.w));float k=smoothstep(1.,.5,m);
          vec3 q=p*.6+R*.6;vec3 fl=vec3(sin(q.y*2.3+uT*.6+R.x*3.),sin(q.z*2.1+uT*.5+R.y*3.),sin(q.x*2.5-uT*.55+R.z*3.));
          p+=fl*k*(.9+.8*R.z)+R*k*.7;p+=fl*.012;
          vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
          float back=smoothstep(-.7,.9,e.z);
          float s=aBrain.w*uW.x*mix(.22,1.,smoothstep(-.9,.9,br.z))+aIris.w*uW.y+aEarth.w*uW.z*mix(.1,1.,back)+aLogo.w*uW.w*.8;
          float tw=.8+.2*sin(uT*2.+R.x*40.);
          vec3 c=mix(vec3(.05,.3,.95),vec3(.45,1.,1.),aBrain.w)*uW.x+mix(vec3(.0,.2,1.),vec3(.12,.68,1.),aIris.w)*uW.y+mix(vec3(.05,.45,.9),vec3(.12,1.,.72),step(.5,aEarth.w))*uW.z+mix(vec3(0.,.55,.7),vec3(.35,1.,1.),aLogo.w)*uW.w;
          vC=vec4(c,clamp(s,0.,1.)*uA*tw*mix(1.,.75,k));
          gl_PointSize=uS*(.6+.55*abs(R.y)+.3*s)/-mv.z;}`,
      fragmentShader: 'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d);if(a*vC.a<.004)discard;gl_FragColor=vec4(vC.rgb*(1.+smoothstep(.2,0.,d)*.7),a*vC.a);}'
    }));
    dust.frustumCulled = false; scene.add(dust);

    const p = Object.assign({}, opts.pose), target = Object.assign({}, opts.pose);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }, spin = { yaw: 0, v: 0, held: false }, still = opts.still;
    let W = 1, H = 1, time = 0, turn = 0, slow = 0;
    function resize() {
      W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
      renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
      camera.aspect = W / H; camera.updateProjectionMatrix(); pu.uS.value = H * dpr * 0.046 * (small ? 1.25 : 1);
    }
    function frame(dt) {
      if (!still) { time += dt; turn += dt; }
      const k = still ? 1 : 1 - Math.exp(-dt * 5.5), m = 1 - Math.exp(-dt * 6);
      for (const key in target) p[key] += (target[key] - p[key]) * k;
      mouse.x += (mouse.tx - mouse.x) * m; mouse.y += (mouse.ty - mouse.y) * m;
      if (!spin.held) { spin.yaw += spin.v * dt; spin.v *= Math.exp(-dt * 2.5); }
      const narrow = W / H < 0.85, dist = p.dist * (narrow ? 1.28 : W / H < 1.35 ? 1.12 : 1);
      camera.position.set(Math.sin(mouse.x * 0.08) * dist, -mouse.y * 0.05 * dist, Math.cos(mouse.x * 0.08) * dist); camera.lookAt(0, 0, 0);
      camera.setViewOffset(W, H, -(narrow ? 0 : p.sx) * W, (narrow ? p.my : 0) * H, W, H);
      const w = [p.wb, p.wi, p.we, p.wl].map(v => Math.max(0, v)), sum = w[0] + w[1] + w[2] + w[3] || 1;
      pu.uW.value.set(w[0] / sum, w[1] / sum, w[2] / sum, w[3] / sum);
      pu.uT.value = time; pu.uA.value = clamp(p.dust); pu.uLook.value.set(mouse.x, mouse.y);
      pu.uSpin.value = -turn * 0.12 - 0.75 - spin.yaw; pu.uTurn.value = Math.sin(turn * 0.25) * 0.55 - 0.35 - spin.yaw; pu.uTilt.value = -0.25 - mouse.y * 0.15;
      pu.uDil.value = still ? 0 : Math.sin(time * 0.8) * 0.12 - Math.hypot(mouse.x, mouse.y) * 0.12;
      dust.visible = p.dust > 0.01; renderer.render(scene, camera);
      if (dt > 0.034 && dt < 0.2) slow++; else slow = Math.max(0, slow - 1);
      if (slow > 45 && dpr > 1) { dpr = Math.max(1, dpr * 0.75); slow = 0; resize(); }
    }
    resize();
    return { target, mouse, spin, resize, frame, snap() { Object.assign(p, target); } };
  };
})();
