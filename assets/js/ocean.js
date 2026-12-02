/* The sea: one WebGL world behind the whole page.
   Dusk (light theme) or night (dark theme) over a shader ocean, a lighthouse on a
   headland with a sweeping beam, and five buoys you can light. Scrolling flies the
   camera along a path; everything eases, nothing jumps. */
import * as THREE from '../vendor/three.module.min.js?v=20261202a';

const canvas = document.getElementById('ocean');
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL = matchMedia('(max-width: 760px)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
if (!canvas || !webglOK()) {
  document.documentElement.classList.add('no-webgl');
  window.Ocean = null;
} else {
  start();
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !SMALL, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, SMALL ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1200);

  /* palettes: dusk and night, blended by uNight */
  const PAL = {
    dusk: { zenith: '#1d2a4a', mid: '#6b5a7e', horizon: '#f0a47a', fog: '#c98f86', deep: '#0e2a3a', shallow: '#3f7f8f', sun: '#ffd9a0' },
    night: { zenith: '#02040a', mid: '#0a1428', horizon: '#1e3450', fog: '#0d1a2c', deep: '#020a12', shallow: '#0f2c3a', sun: '#dfe8ff' }
  };
  const col = (h) => new THREE.Color(h);
  const U = {
    uTime: { value: 0 },
    uNight: { value: document.documentElement.dataset.theme === 'dark' ? 1 : 0 },
    uSunDir: { value: new THREE.Vector3(0.55, 0.12, -0.83).normalize() },
    uBeamDir: { value: new THREE.Vector3(1, 0, 0) },
    uLight: { value: new THREE.Vector3(-34, 15.5, -150) },
    uLit: { value: 0 },
    uCam: { value: new THREE.Vector3() },
    uRip: { value: [new THREE.Vector4(0, 0, -99, 0), new THREE.Vector4(0, 0, -99, 0), new THREE.Vector4(0, 0, -99, 0), new THREE.Vector4(0, 0, -99, 0)] }
  };
  for (const k of ['zenith', 'mid', 'horizon', 'fog', 'deep', 'shallow', 'sun']) {
    U['uD_' + k] = { value: col(PAL.dusk[k]) };
    U['uN_' + k] = { value: col(PAL.night[k]) };
  }
  const PAL_GLSL = `
    uniform float uNight;
    ${['zenith', 'mid', 'horizon', 'fog', 'deep', 'shallow', 'sun'].map((k) => `uniform vec3 uD_${k}; uniform vec3 uN_${k};`).join('\n')}
    vec3 P(vec3 d, vec3 n){ return mix(d, n, uNight); }
  `;

  /* ---------- waves: shared by the shader and the buoys ---------- */
  const WAVES = [
    // dirX, dirZ, amplitude, wavelength, speed
    [1.0, 0.25, 0.55, 26, 1.0],
    [-0.6, 1.0, 0.32, 15, 1.25],
    [0.3, -1.0, 0.20, 9, 1.6],
    [-1.0, -0.4, 0.12, 5.5, 2.1]
  ].map(([x, z, a, l, s]) => { const d = new THREE.Vector2(x, z).normalize(); return { d, a, k: (2 * Math.PI) / l, w: s * Math.sqrt(9.8 * (2 * Math.PI) / l) * 0.35 }; });
  function waveAt(x, z, t) {
    let h = 0, dx = 0, dz = 0;
    for (const v of WAVES) {
      const ph = (v.d.x * x + v.d.y * z) * v.k + t * v.w;
      h += v.a * Math.sin(ph);
      const c = v.a * v.k * Math.cos(ph);
      dx += c * v.d.x; dz += c * v.d.y;
    }
    return { h, nx: -dx, nz: -dz };
  }
  const WAVE_GLSL = `
    uniform float uTime;
    const int NW = ${WAVES.length};
    vec4 W[NW];
    void initW(){
      ${WAVES.map((v, i) => `W[${i}] = vec4(${v.d.x.toFixed(4)}, ${v.d.y.toFixed(4)}, ${v.a.toFixed(4)}, ${v.k.toFixed(5)});`).join('\n      ')}
    }
    float SPD[NW];
    void initS(){ ${WAVES.map((v, i) => `SPD[${i}] = ${v.w.toFixed(5)};`).join(' ')} }
  `;

  /* ---------- sky ---------- */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(900, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: U,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        ${PAL_GLSL}
        uniform vec3 uSunDir; uniform float uTime;
        varying vec3 vDir;
        float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){
          vec3 d = normalize(vDir);
          float y = clamp(d.y, -0.2, 1.0);
          vec3 c = mix(P(uD_horizon,uN_horizon), P(uD_mid,uN_mid), smoothstep(0.0, 0.25, y));
          c = mix(c, P(uD_zenith,uN_zenith), smoothstep(0.2, 0.85, y));
          // the sun (dusk) or moon (night) and its halo
          float s = max(dot(d, normalize(uSunDir)), 0.0);
          c += P(uD_sun,uN_sun) * (pow(s, 900.0) * 3.0 + pow(s, 24.0) * mix(0.55, 0.12, uNight));
          // stars, stronger at night, gone near the horizon
          vec3 g = floor(d * 520.0);
          float st = step(0.9984, hash(g)) * smoothstep(0.05, 0.4, y);
          float tw = 0.6 + 0.4 * sin(uTime * 2.0 + hash(g + 3.0) * 40.0);
          c += vec3(1.0, 0.97, 0.9) * st * tw * mix(0.25, 1.1, uNight);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })
  );
  scene.add(sky);

  /* ---------- ocean ---------- */
  const SEG = SMALL ? 110 : 200;
  const oceanGeo = new THREE.PlaneGeometry(900, 900, SEG, SEG);
  oceanGeo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(oceanGeo, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `
      ${WAVE_GLSL}
      uniform vec4 uRip[4];
      varying vec3 vWorld; varying vec3 vNormal;
      void main(){
        initW(); initS();
        vec3 p = (modelMatrix * vec4(position,1.0)).xyz;
        float h = 0.0; float dx = 0.0; float dz = 0.0;
        for(int i=0;i<NW;i++){
          float ph = dot(W[i].xy, p.xz) * W[i].w + uTime * SPD[i];
          h += W[i].z * sin(ph);
          float c = W[i].z * W[i].w * cos(ph);
          dx += c * W[i].x; dz += c * W[i].y;
        }
        // calm far water so the horizon reads as a line, not noise
        // rings where the visitor touched the water: x, z, start time, strength
        for(int j=0;j<4;j++){
          float age = uTime - uRip[j].z;
          if(age > 0.0 && age < 7.0){
            vec2 dv = p.xz - uRip[j].xy; float d = length(dv) + 1e-3;
            float front = d - age * 7.0;
            float env = exp(-front * front * 0.06) * exp(-age * 0.55) * uRip[j].w;
            h += 0.55 * env * sin(front * 1.3);
            float slope = 0.55 * env * 1.3 * cos(front * 1.3);
            dx += slope * dv.x / d; dz += slope * dv.y / d;
          }
        }
        float fade = 1.0 - smoothstep(180.0, 420.0, length(p.xz));
        p.y += h * fade;
        vNormal = normalize(vec3(-dx * fade, 1.0, -dz * fade));
        vWorld = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.0);
      }`,
    fragmentShader: `
      ${PAL_GLSL}
      uniform vec3 uSunDir; uniform vec3 uCam; uniform vec3 uLight; uniform vec3 uBeamDir; uniform float uLit;
      varying vec3 vWorld; varying vec3 vNormal;
      void main(){
        vec3 n = normalize(vNormal);
        vec3 v = normalize(uCam - vWorld);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
        vec3 r = reflect(-v, n);
        float ry = clamp(r.y, 0.0, 1.0);
        vec3 skyc = mix(P(uD_horizon,uN_horizon), P(uD_zenith,uN_zenith), smoothstep(0.0, 0.6, ry));
        vec3 water = mix(P(uD_deep,uN_deep), P(uD_shallow,uN_shallow), clamp(n.y * 0.5 + (1.0 - n.y) * 2.5, 0.0, 1.0) * 0.35);
        vec3 c = mix(water, skyc, 0.15 + 0.75 * fres);
        // sun / moon glitter path
        float sp = pow(max(dot(r, normalize(uSunDir)), 0.0), 220.0);
        c += P(uD_sun,uN_sun) * sp * mix(2.2, 1.2, uNight);
        // lighthouse beam sweeping across the swell
        vec3 toL = vWorld - uLight; vec2 dirL = normalize(toL.xz);
        float bd = max(dot(dirL, normalize(uBeamDir.xz)), 0.0);
        float beam = pow(bd, 140.0) * smoothstep(320.0, 20.0, length(toL.xz));
        c += vec3(1.0, 0.82, 0.5) * beam * (0.35 + 0.65 * fres) * mix(0.5, 1.4, uNight) * (1.0 + uLit);
        // fog into the horizon
        float dist = length(vWorld - uCam);
        c = mix(c, P(uD_fog,uN_fog), smoothstep(90.0, 460.0, dist));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  scene.add(ocean);

  /* ---------- lights for solid objects ---------- */
  const hemi = new THREE.HemisphereLight(0xffd9b8, 0x0b1a26, 0.9);
  const sun = new THREE.DirectionalLight(0xffc89a, 1.6);
  sun.position.copy(U.uSunDir.value).multiplyScalar(200);
  scene.add(hemi, sun);

  /* ---------- the lighthouse on its headland ---------- */
  const LH = new THREE.Group();
  LH.position.set(-34, 0, -150);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x3a3a3f, roughness: 1, flatShading: true });
  const rng = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < 16; i++) {
    const r = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + rng() * 6, 0), rockMat);
    const a = rng() * Math.PI * 2, d = rng() * 12;
    r.position.set(Math.cos(a) * d, -1 + rng() * 2.5, Math.sin(a) * d);
    r.scale.y = 0.55 + rng() * 0.5;
    r.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    LH.add(r);
  }
  const white = new THREE.MeshStandardMaterial({ color: 0xf2ede4, roughness: 0.7 });
  const red = new THREE.MeshStandardMaterial({ color: 0xb3282f, roughness: 0.65 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.5, metalness: 0.3 });
  const bands = 5, H = 14, base = 2.6, top = 1.7;
  for (let i = 0; i < bands; i++) {
    const r0 = base - (base - top) * (i / bands), r1 = base - (base - top) * ((i + 1) / bands);
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, H / bands, 28), i % 2 ? red : white);
    seg.position.y = 2 + (H / bands) * (i + 0.5);
    LH.add(seg);
  }
  const gallery = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.35, 28), dark); gallery.position.y = 2 + H + 0.2; LH.add(gallery);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 1.8, 20), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
  lamp.position.y = 2 + H + 1.25; LH.add(lamp);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.6, 20), dark); roof.position.y = 2 + H + 2.9; LH.add(roof);
  const lampLight = new THREE.PointLight(0xffc46b, 30, 60, 1.6); lampLight.position.y = 2 + H + 1.25; LH.add(lampLight);
  scene.add(LH);

  /* glow sprite */
  function glowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'); const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,240,200,1)'); grd.addColorStop(0.2, 'rgba(255,200,110,.55)'); grd.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const GLOW = glowTexture();
  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  lampGlow.scale.setScalar(16); lampGlow.position.y = 2 + H + 1.25; LH.add(lampGlow);

  /* the beam: two long cones, additive, fading along their length */
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uNight: U.uNight, uLit: U.uLit },
    vertexShader: `varying float vL; varying vec3 vN; varying vec3 vV; void main(){ vL = uv.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uNight; uniform float uLit; varying float vL; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); float a = edge * pow(vL, 1.6) * mix(0.16, 0.42, uNight) * (1.0 + uLit * 0.8); gl_FragColor = vec4(vec3(1.0, 0.86, 0.58) * a, a); }`
  });
  const beamGroup = new THREE.Group(); beamGroup.position.y = 2 + H + 1.25; LH.add(beamGroup);
  for (const s of [1, -1]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(14, 170, 32, 1, true), beamMat);
    cone.rotation.z = s * Math.PI / 2;
    cone.position.x = s * 85;
    beamGroup.add(cone);
  }

  /* ---------- buoys ---------- */
  const buoyMatOff = new THREE.MeshStandardMaterial({ color: 0xc8343b, roughness: 0.55 });
  const lampOff = new THREE.MeshStandardMaterial({ color: 0x3a3226, roughness: 0.4 });
  const lampOn = new THREE.MeshBasicMaterial({ color: 0xffd36e });
  const buoys = [];
  for (let i = 1; i <= 5; i++) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 1.8, 18), buoyMatOff); body.position.y = 0.6;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.3, 18), white); band.position.y = 0.9;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 6), dark); mast.position.y = 2.2;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), lampOff); bulb.position.y = 3;
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    glow.scale.setScalar(7); glow.position.y = 3;
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.6, 1.75, 40), new THREE.MeshBasicMaterial({ color: 0xffd36e, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05;
    g.add(body, band, mast, bulb, glow, ring);
    g.userData = { n: i, bulb, glow, ring, lit: false, lightK: 0, base: new THREE.Vector3() };
    body.userData.buoy = g; bulb.userData.buoy = g; band.userData.buoy = g; mast.userData.buoy = g;
    scene.add(g);
    buoys.push(g);
  }

  /* ---------- camera path, driven by scroll ---------- */
  const PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(14, 11, 46), new THREE.Vector3(18, 6.5, 8), new THREE.Vector3(2, 4.2, -30),
    new THREE.Vector3(-14, 5, -62), new THREE.Vector3(6, 7.5, -90), new THREE.Vector3(-6, 12, -108), new THREE.Vector3(10, 20, -84)
  ], false, 'catmullrom', 0.4);
  const LOOK = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-78, -6, -150), new THREE.Vector3(-20, 1, -110), new THREE.Vector3(-30, 6, -140),
    new THREE.Vector3(-34, 9, -150), new THREE.Vector3(-34, 13, -150), new THREE.Vector3(-34, 15, -150), new THREE.Vector3(-34, 12, -150)
  ], false, 'catmullrom', 0.4);

  /* buoys sit ahead of the camera at the point where their section is on screen */
  function sectionProgress(id) {
    const el = document.getElementById(id); if (!el) return 0;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    return Math.min(0.98, Math.max(0, (el.offsetTop + el.offsetHeight * 0.35) / max));
  }
  function placeBuoys() {
    buoys.forEach((b) => {
      const btn = document.querySelector('.buoy[data-buoy="' + b.userData.n + '"]');
      const p = sectionProgress(btn ? btn.dataset.section : 'top');
      const pos = PATH.getPointAt(p), look = LOOK.getPointAt(p);
      const fwd = look.clone().sub(pos).setY(0).normalize();
      const side = new THREE.Vector3(-fwd.z, 0, fwd.x);
      const off = [7, -9, 6, -6, 8][b.userData.n - 1];
      b.userData.base.copy(pos).addScaledVector(fwd, 30).addScaledVector(side, off).setY(0);
    });
  }

  /* ---------- state ---------- */
  let targetP = 0, curP = 0;
  const camPos = PATH.getPointAt(0), camLook = LOOK.getPointAt(0);
  const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
  const readP = () => { const max = Math.max(1, document.documentElement.scrollHeight - innerHeight); targetP = Math.min(1, Math.max(0, scrollY / max)); };
  addEventListener('scroll', readP, { passive: true });
  addEventListener('pointermove', (e) => { mouse.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5); }, { passive: true });

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 68 : 55;
    camera.updateProjectionMatrix();
    placeBuoys(); readP();
  }
  addEventListener('resize', resize);
  new ResizeObserver(() => placeBuoys()).observe(document.body);

  /* theme: dusk <-> night, eased */
  let nightTarget = U.uNight.value;
  new MutationObserver(() => { nightTarget = document.documentElement.dataset.theme === 'dark' ? 1 : 0; if (REDUCE) U.uNight.value = nightTarget; kick(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- DOM proxies: the real, focusable buttons follow the 3D buoys ---------- */
  const v3 = new THREE.Vector3();
  function syncProxies() {
    buoys.forEach((b) => {
      const btn = document.querySelector('.buoy[data-buoy="' + b.userData.n + '"]');
      if (!btn) return;
      v3.copy(b.position); v3.y += 1.6;
      const dist = v3.distanceTo(camera.position);
      v3.project(camera);
      const vis = v3.z < 1 && Math.abs(v3.x) < 0.98 && Math.abs(v3.y) < 0.98 && dist < 75;
      const x = (v3.x * 0.5 + 0.5) * innerWidth, y = (-v3.y * 0.5 + 0.5) * innerHeight;
      // a buoy floating behind a card or text stays hidden, like the 3D buoy does
      let clear = vis;
      if (vis) {
        const under = document.elementsFromPoint(x, y).find((el) => el !== btn && !el.classList.contains('buoy-layer'));
        clear = !under || !!under.matches('html, body, main, section, .wrap, .hero-in, canvas, .sea-veil, .track-wrap, .timeline, .soundings, .insets, .contact-grid');
      }
      btn.classList.toggle('in-view', clear);
      const s = Math.max(0.6, Math.min(1.6, 40 / dist));
      btn.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + s.toFixed(2) + ')';
    });
  }

  /* lighting a buoy from outside (keeper.js) */
  function setLit(n, on) {
    const b = buoys[n - 1]; if (!b) return;
    b.userData.lit = on;
    b.userData.bulb.material = on ? lampOn : lampOff;
    kick();
  }
  function setAllLit(on) { U.uLit.value = on ? 1 : 0; kick(); }

  /* the open water answers: buoys light on click, the sea ripples where you touch it */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitPt = new THREE.Vector3();
  const onWater = (t) => (t === document.body || !!t.closest('main, .hero')) && !t.closest('a,button,input,textarea,label,dialog,.panel,.proj,.form,.card,.tl,.num-btn,.sec,.sec-head,.hero-in > *,.skill-result,.contact-grid > div');
  function pick(x, y) {
    ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(buoys, true)[0];
  }
  let ripI = 0;
  function ripple(x, y, strength) {
    if (still()) return;
    ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(waterPlane, hitPt)) return;
    U.uRip.value[ripI].set(hitPt.x, hitPt.z, U.uTime.value, strength);
    ripI = (ripI + 1) % 4;
    kick();
  }
  addEventListener('click', (e) => {
    if (!onWater(e.target)) return;
    const hit = pick(e.clientX, e.clientY);
    if (hit) { const b = hit.object.userData.buoy; const btn = b && document.querySelector('.buoy[data-buoy="' + b.userData.n + '"]'); if (btn) btn.click(); }
    ripple(e.clientX, e.clientY, hit ? 0.6 : 1);
  });
  let hoverT = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || ++hoverT % 3) return;
    const over = onWater(e.target) && !!pick(e.clientX, e.clientY);
    document.body.classList.toggle('over-buoy', over);
  }, { passive: true });

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let running = true, idleFrames = 0, first = true;
  // the sea keeps its own clock so pausing freezes it in place instead of rewinding
  let seaT = 0;
  let paused = false;
  try { paused = localStorage.getItem('seaPaused') === '1'; } catch (e) { paused = false; }
  const still = () => REDUCE || paused;
  function setPaused(on) {
    paused = !!on;
    try { localStorage.setItem('seaPaused', paused ? '1' : '0'); } catch (e) { /* private mode */ }
    document.documentElement.classList.toggle('sea-paused', paused);
    kick();
  }
  document.documentElement.classList.toggle('sea-paused', paused);
  function kick() { idleFrames = 0; if (!running) { running = true; clock.getDelta(); requestAnimationFrame(frame); } }
  addEventListener('scroll', kick, { passive: true });
  addEventListener('pointermove', kick, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

  /* adaptive quality: watch real frame cost and step resolution, then frame rate, down
     until the page stays smooth. Weak GPUs get a softer sea instead of a stuttering one. */
  const BASE_DPR = renderer.getPixelRatio();
  const LEVELS = [1, 0.8, 0.62, 0.5];
  let level = 0, minGap = 0, lastDraw = 0, costAvg = 0, samples = 0;
  function adapt(cost) {
    costAvg = costAvg ? costAvg * 0.9 + cost * 0.1 : cost;
    if (++samples < 40) return;
    samples = 0;
    if (costAvg > 20 && level < LEVELS.length - 1) { level++; renderer.setPixelRatio(BASE_DPR * LEVELS[level]); renderer.setSize(innerWidth, innerHeight, false); }
    else if (costAvg > 20 && minGap === 0) minGap = 1000 / 30;
    else if (costAvg < 7 && minGap) minGap = 0;
    else if (costAvg < 7 && level > 0) { level--; renderer.setPixelRatio(BASE_DPR * LEVELS[level]); renderer.setSize(innerWidth, innerHeight, false); }
  }
  const covered = () => !!document.querySelector('dialog[open]');

  function frame(now) {
    if (document.hidden) { running = false; return; }
    if ((minGap && now - lastDraw < minGap) || covered()) { requestAnimationFrame(frame); return; }
    lastDraw = now || performance.now();
    const t0 = performance.now();
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;
    if (!still()) seaT += dt;
    U.uTime.value = seaT;

    // ease scroll progress and pointer: the camera glides, never jumps
    const ease = REDUCE ? 1 : 1 - Math.exp(-dt * 3.2);
    const ts = seaT;
    curP += (targetP - curP) * ease;
    mouseS.lerp(mouse, REDUCE ? 1 : 1 - Math.exp(-dt * 2.5));
    U.uNight.value += (nightTarget - U.uNight.value) * (REDUCE ? 1 : 1 - Math.exp(-dt * 2));

    camPos.copy(PATH.getPointAt(curP));
    camLook.copy(LOOK.getPointAt(curP));
    camera.position.set(camPos.x + mouseS.x * 2.2, camPos.y - mouseS.y * 1.2, camPos.z);
    // tall phone screens: tilt down at the start so the horizon and lighthouse sit above the text
    if (camera.aspect < 0.8) camLook.y -= 3 * Math.max(0, 1 - curP * 4);
    camera.lookAt(camLook);
    U.uCam.value.copy(camera.position);

    // beam sweeps (one turn every 12 s)
    const a = 0.6 + ts * (Math.PI * 2 / 12);
    beamGroup.rotation.y = a;
    U.uBeamDir.value.set(Math.cos(a), 0, -Math.sin(a));
    lampGlow.material.opacity = 0.75 + 0.25 * Math.sin(ts * 3);

    // buoys ride the swell
    buoys.forEach((b, i) => {
      const bp = b.userData.base;
      const w = waveAt(bp.x, bp.z, ts);
      b.position.set(bp.x, w.h - 0.35, bp.z);
      b.rotation.set(w.nz * 0.6, 0, -w.nx * 0.6);
      const k = b.userData.lightK += ((b.userData.lit ? 1 : 0) - b.userData.lightK) * (1 - Math.exp(-dt * 4));
      b.userData.glow.material.opacity = k * (0.8 + 0.2 * Math.sin(ts * 4 + i));
      b.userData.ring.material.opacity = (1 - k) * (0.25 + 0.25 * Math.sin(ts * 2 + i));
    });

    renderer.render(scene, camera);
    if (first) { first = false; canvas.classList.add('ready'); }
    syncProxies();
    adapt(performance.now() - t0);

    // stop drawing when nothing moves (reduced motion), otherwise keep the sea alive
    if (still()) { idleFrames++; if (idleFrames > 40 && Math.abs(targetP - curP) < 1e-4 && Math.abs(nightTarget - U.uNight.value) < 1e-3) { running = false; return; } }
    requestAnimationFrame(frame);
  }

  resize();
  requestAnimationFrame(frame);
  document.documentElement.classList.add('has-ocean');
  window.Ocean = { setLit, setAllLit, placeBuoys, setPaused, paused: () => paused, ripple, quality: () => ({ level, fps30: !!minGap }), snapshot() { renderer.render(scene, camera); return canvas; }, buoys: () => buoys.map((b) => ({ n: b.userData.n, lit: b.userData.lit })) };
  window.dispatchEvent(new Event('ocean:ready'));
}
