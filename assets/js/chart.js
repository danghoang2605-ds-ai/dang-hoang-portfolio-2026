/* Hero chart: a generated coastal chart around Athens, GA's coordinates.
   Depth contours come from a seeded noise field (d3-contour); everything else is SVG ink. */
(function () {
  'use strict';
  const C = window.Core;
  const host = document.getElementById('chart');
  const canvas = document.getElementById('chartCanvas');
  const ink = document.getElementById('chartInk');
  const readout = document.getElementById('readout');
  if (!host || !canvas) return;
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- seeded value noise ---------- */
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(2605);
  const P = new Float32Array(512); for (let i = 0; i < 512; i++) P[i] = R();
  const hash = (x, y) => P[((x * 73856093) ^ (y * 19349663)) & 511];
  const smooth = (t) => t * t * (3 - 2 * t);
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    const u = smooth(xf), v = smooth(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const fbm = (x, y) => { let s = 0, amp = 0.5, f = 1; for (let o = 0; o < 5; o++) { s += amp * noise(x * f, y * f); f *= 2.03; amp *= 0.5; } return s; };

  /* height above sea level in [-0.4, 0.3]; land on the left, a headland for the light */
  const LIGHT = { x: 0.43, y: 0.30 };
  function height(x, y, aspect) {
    const coast = 0.36 + 0.05 * Math.sin(y * 4.2 + 0.6) + 0.12 * Math.exp(-((y - LIGHT.y) ** 2) / 0.006);
    const islet = 0.09 * Math.exp(-(((x - 0.74) * aspect) ** 2 + (y - 0.22) ** 2) / 0.0025);
    return (coast - x) * 0.9 + (fbm(x * 4 * aspect, y * 4) - 0.5) * 0.16 + islet;
  }

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  let W = 0, H = 0, Hs = 0, lightAt = { x: 0, y: 0 };

  function draw() {
    const r = host.getBoundingClientRect();
    W = Math.max(320, Math.round(r.width)); H = Math.max(420, Math.round(r.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const col = {
      deep: css('--sea-0'), b3: css('--sea-1'), b2: css('--sea-2'), b1: css('--sea-3'),
      tidal: css('--tidal'), land: css('--land'), ink: css('--ink'), soft: css('--ink-soft'), line: css('--contour')
    };
    // narrow screens: land along the top instead of the left
    const portrait = W < 760;
    const cart = host.querySelector('.cartouche');
    Hs = portrait && cart ? Math.max(260, cart.offsetTop + 40) : H;
    const aspect = W / Hs;
    const N = portrait ? 90 : 150, M = Math.round(N * H / W) || 80;
    const vals = new Float64Array(N * M);
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
      let x = i / (N - 1), y = j / (M - 1);
      if (portrait) { const yy = (j / (M - 1)) * H / Hs; const t = x; x = yy * 0.62; y = t; }
      vals[j * N + i] = height(x, y, portrait ? 1 / aspect : aspect);
    }
    // place the light on the headland tip found in the field
    if (portrait) {
      const i = Math.round(0.3 * (N - 1)); let j = 0;
      for (let jj = 0; jj < M; jj++) if (vals[jj * N + i] >= 0.004) j = jj;
      lightAt = { x: i * (W / (N - 1)), y: Math.min(Hs - 70, Math.max(40, j * (H / (M - 1)) - 8)) };
    } else {
      const j = Math.round(LIGHT.y * (M - 1)); let i = 0;
      for (let ii = 0; ii < N; ii++) if (vals[j * N + ii] >= 0.004) i = ii;
      lightAt = { x: i * (W / (N - 1)) - 8, y: j * (H / (M - 1)) };
    }
    g.fillStyle = col.deep; g.fillRect(0, 0, W, H);
    const bands = [[-0.26, col.b3], [-0.15, col.b2], [-0.07, col.b1], [-0.02, col.tidal], [0, col.land]];
    const sx = W / (N - 1), sy = H / (M - 1);
    const path = (geom) => {
      g.beginPath();
      geom.coordinates.forEach((poly) => poly.forEach((ring) => ring.forEach(([x, y], k) => {
        const px = x * sx - sx / 2, py = y * sy - sy / 2;
        if (k) g.lineTo(px, py); else g.moveTo(px, py);
      })));
    };
    if (window.d3 && d3.contours) {
      const gen = d3.contours().size([N, M]).smooth(true).thresholds(bands.map((b) => b[0]));
      const geoms = gen(vals);
      geoms.forEach((geom, k) => {
        path(geom); g.fillStyle = bands[k][1]; g.fill('evenodd');
        g.lineWidth = k === bands.length - 1 ? 1.6 : 0.7;
        g.strokeStyle = k === bands.length - 1 ? col.ink : col.line;
        if (k !== bands.length - 1) g.setLineDash([]);
        g.stroke();
      });
    } else {
      // no contour library: plain land/sea split still reads as a chart
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
        const v = vals[j * N + i];
        g.fillStyle = v >= 0 ? col.land : v > -0.07 ? col.b1 : v > -0.15 ? col.b2 : col.deep;
        g.fillRect(i * sx, j * sy, sx + 1, sy + 1);
      }
    }

    // soundings: italic depths in metres, sampled from the field
    g.fillStyle = col.soft;
    g.font = 'italic 13px "Noto Serif Display", Georgia, serif';
    g.textAlign = 'center';
    const S = rng(7);
    const cell = portrait ? 56 : 64;
    for (let y = cell / 2; y < H; y += cell) for (let x = cell / 2; x < W; x += cell) {
      const px = x + (S() - 0.5) * cell * 0.7, py = y + (S() - 0.5) * cell * 0.7;
      const i = Math.min(N - 1, Math.max(0, Math.round(px / sx))), j = Math.min(M - 1, Math.max(0, Math.round(py / sy)));
      const v = vals[j * N + i];
      if (v < -0.03 && S() > 0.35) {
        const m = Math.round(-v * 90);
        g.fillText(String(m), px, py);
      }
    }

    // graticule
    g.strokeStyle = col.line; g.lineWidth = 0.6; g.setLineDash([2, 5]);
    const step = portrait ? 120 : 160;
    for (let x = step; x < W; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = step; y < H; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.setLineDash([]);

    drawInk(portrait);
  }

  /* ---------- SVG ink: light, compass, notes ---------- */
  const lightPos = () => lightAt;
  function drawInk(portrait) {
    ink.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const L = lightPos();
    const cr = portrait ? 46 : 70;
    const cx = portrait ? W - cr - 14 : W - cr - 120, cy = portrait ? Math.min(Hs - cr - 44, Hs * 0.72) : H - cr - 120;
    const ticks = [];
    for (let a = 0; a < 360; a += 10) {
      const long = a % 30 === 0, rad = (a - 90) * Math.PI / 180;
      const r1 = cr, r2 = cr - (long ? 9 : 5);
      ticks.push('M' + (cx + r1 * Math.cos(rad)).toFixed(1) + ' ' + (cy + r1 * Math.sin(rad)).toFixed(1) + 'L' + (cx + r2 * Math.cos(rad)).toFixed(1) + ' ' + (cy + r2 * Math.sin(rad)).toFixed(1));
    }
    const star = [0, 90, 180, 270].map((a) => {
      const rad = (a - 90) * Math.PI / 180, rl = cr - 14, rs = 7;
      const tip = [cx + rl * Math.cos(rad), cy + rl * Math.sin(rad)];
      const l = [cx + rs * Math.cos(rad - Math.PI / 2), cy + rs * Math.sin(rad - Math.PI / 2)];
      const rr = [cx + rs * Math.cos(rad + Math.PI / 2), cy + rs * Math.sin(rad + Math.PI / 2)];
      return '<path class="rose-pt" d="M' + cx + ' ' + cy + 'L' + l.join(' ') + 'L' + tip.join(' ') + 'Z"/><path class="rose-pt dark" d="M' + cx + ' ' + cy + 'L' + rr.join(' ') + 'L' + tip.join(' ') + 'Z"/>';
    }).join('');
    ink.innerHTML =
      '<defs><radialGradient id="beamG" cx="0" cy="0.5" r="1"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="beam-g" style="transform-origin:' + L.x + 'px ' + L.y + 'px"><path class="beam" d="M' + L.x + ' ' + L.y + 'L' + (L.x + W * 0.9) + ' ' + (L.y - H * 0.16) + 'L' + (L.x + W * 0.9) + ' ' + (L.y + H * 0.16) + 'Z"/></g>' +
      '<g class="light-sym" transform="translate(' + (L.x - 16) + ' ' + (L.y - 24) + ') scale(1.2)"><use href="#sym-light" width="32" height="32"/></g>' +
      '<text class="light-lbl" x="' + (L.x + 18) + '" y="' + (L.y - 14) + '">Fl W 4s 12m 9M</text>' +
      '<text class="light-name" x="' + (L.x + 18) + '" y="' + (L.y + 2) + '">Hải Đăng Lt</text>' +
      '<g class="rose"><circle cx="' + cx + '" cy="' + cy + '" r="' + cr + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (cr - 14) + '"/><path d="' + ticks.join('') + '"/>' + star +
      '<text x="' + cx + '" y="' + (cy - cr - 8) + '">N</text></g>';
  }

  /* ---------- coordinate readout (Athens, GA as chart centre) ---------- */
  const fmt = (deg, pos, neg) => { const a = Math.abs(deg), d = Math.floor(a), m = (a - d) * 60; return d + '°' + m.toFixed(1).padStart(4, '0') + '′' + (deg >= 0 ? pos : neg); };
  function coords(px, py) { return { lat: 33.9519 + (0.5 - py / H) * 0.12, lon: -83.3576 + (px / W - 0.5) * 0.12 * (W / H) }; }
  function setReadout(px, py) { const c = coords(px, py); readout.textContent = fmt(c.lat, 'N', 'S') + '   ' + fmt(c.lon, 'E', 'W'); }
  host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); setReadout(e.clientX - r.left, e.clientY - r.top); });
  host.addEventListener('pointerleave', () => setReadout(W / 2, H / 2));

  /* ---------- beam follows the pointer (fine pointers), sweeps otherwise ---------- */
  if (!REDUCE) {
    host.classList.add('sweep');
    if (matchMedia('(pointer: fine)').matches) {
      let idle;
      host.addEventListener('pointermove', (e) => {
        const r = host.getBoundingClientRect(), L = lightPos();
        const deg = Math.atan2(e.clientY - r.top - L.y, e.clientX - r.left - L.x) * 180 / Math.PI;
        host.classList.remove('sweep');
        host.style.setProperty('--beam', deg.toFixed(1) + 'deg');
        clearTimeout(idle);
        idle = setTimeout(() => host.classList.add('sweep'), 2500);
      });
    }
  }

  let t;
  const redraw = () => { clearTimeout(t); t = setTimeout(() => { draw(); setReadout(W / 2, H / 2); }, 120); };
  addEventListener('resize', redraw);
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  draw(); setReadout(W / 2, H / 2);
  window.ChartHero = { redraw, light: () => host.classList.add('lit') };
  if (C) C.onLang(() => {});
})();
