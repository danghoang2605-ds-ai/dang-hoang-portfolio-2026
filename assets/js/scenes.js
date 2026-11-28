/* Section scenes: each section is a place on the voyage.
   SVG landscapes are drawn once; small canvases (rain, stars) only run while visible. */
(function () {
  'use strict';
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1440, H = 900;

  const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  function wave(y, amp, len, phase, w) {
    let d = 'M0 ' + y;
    for (let x = 0; x <= (w || W * 2); x += len / 2) {
      const up = ((x / (len / 2)) % 2 === 0) ? -amp : amp;
      d += ' Q' + (x + len / 4) + ' ' + (y + up) + ' ' + (x + len / 2) + ' ' + y;
    }
    return d + ' V' + H + ' H0Z';
  }
  function ridge(seed, y, rough, step) {
    const r = rng(seed); let d = 'M0 ' + H + ' L0 ' + y;
    for (let x = 0; x <= W; x += step) d += ' L' + x + ' ' + (y + (r() - 0.5) * rough);
    return d + ' L' + W + ' ' + H + 'Z';
  }
  /* One coordinate space (1440x900) seen through two windows: the sky pinned to the top
     of the section, the ground pinned to the bottom, so tall sections never stretch a scene. */
  const svgTop = (inner) => '<svg class="scene-svg s-top" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + inner + '</svg>';
  const svgBot = (inner) => '<svg class="scene-svg s-bot" viewBox="0 380 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + inner + '</svg>';
  const svgFull = (inner) => '<svg class="scene-svg s-full" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">' + inner + '</svg>';

  const BUILD = {
    /* open water: gulls overhead, rolling swell and a far sail */
    water() {
      return svgTop('<g class="gulls"><path d="M300 150 q10 -10 20 0 q10 -10 20 0"/><path d="M360 190 q7 -7 14 0 q7 -7 14 0"/><path d="M1080 120 q9 -9 18 0 q9 -9 18 0"/></g>') +
        svgBot(
          '<g class="w-far"><path d="' + wave(690, 6, 120, 0) + '"/></g>' +
          '<g class="w-mid"><path d="' + wave(740, 10, 180, 0) + '"/></g>' +
          '<g class="w-near"><path d="' + wave(800, 14, 240, 0) + '"/></g>' +
          '<g class="sail"><path d="M0 0 L0 -46 L26 -6 Z"/><path d="M-3 -40 L-3 -4 L-20 -6 Z" opacity=".75"/><path d="M-26 2 H30 L22 10 H-18 Z"/></g>');
    },
    /* storm coast: Hurricane Helene */
    storm() {
      const r = rng(11);
      let trunks = '';
      for (let i = 0; i < 26; i++) {
        const x = 40 + r() * 1360, y = 790 + r() * 60, len = 50 + r() * 90, a = -20 + r() * 40;
        trunks += '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + len.toFixed(0) + '" height="' + (5 + r() * 5).toFixed(1) + '" rx="2" transform="rotate(' + a.toFixed(1) + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>';
      }
      let snags = '';
      for (let i = 0; i < 9; i++) {
        const x = 80 + r() * 1280, h = 60 + r() * 110, lean = (r() - 0.5) * 30;
        snags += '<path d="M' + x.toFixed(0) + ' 800 L' + (x + lean).toFixed(0) + ' ' + (800 - h).toFixed(0) + ' L' + (x + lean + 4).toFixed(0) + ' ' + (800 - h + 10).toFixed(0) + ' L' + (x + 8).toFixed(0) + ' 800Z"/>';
      }
      let clouds = '';
      const rc = rng(5);
      for (let i = 0; i < 18; i++) clouds += '<ellipse cx="' + (rc() * W).toFixed(0) + '" cy="' + (30 + rc() * 110).toFixed(0) + '" rx="' + (120 + rc() * 160).toFixed(0) + '" ry="' + (40 + rc() * 40).toFixed(0) + '"/>';
      return '<canvas class="rain" aria-hidden="true"></canvas><div class="flash" aria-hidden="true"></div>' +
        svgTop('<g class="clouds">' + clouds + '</g>') +
        svgBot('<path class="far-ridge" d="' + ridge(3, 760, 40, 60) + '"/><path class="near-ridge" d="' + ridge(9, 810, 20, 40) + '"/><g class="snags">' + snags + '</g><g class="trunks">' + trunks + '</g>');
    },
    /* dawn crossing: Hanoi to Athens, kept above and to the right of the heading */
    dawn() {
      return svgTop(
        '<circle class="sun-glow" cx="1300" cy="96" r="92"/><circle class="sun" cx="1300" cy="96" r="40"/>' +
        '<path class="route" d="M620 120 C 800 20, 1040 20, 1200 110"/>' +
        '<g class="route-end"><circle cx="620" cy="120" r="6"/><circle cx="1200" cy="110" r="6"/></g>' +
        '<text class="route-lbl" x="620" y="94" text-anchor="middle">Hà Nội</text>' +
        '<text class="route-lbl" x="1200" y="88" text-anchor="middle">Athens, GA</text>' +
        '<g class="ship"><path d="M-12 0 H12 L9 5 H-9Z"/><path d="M0 0 V-14 L8 -3Z"/>' + (REDUCE ? '' : '<animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path="M620 120 C 800 20, 1040 20, 1200 110"/>') + '</g>') +
        svgBot('<path class="sea" d="' + wave(790, 5, 200, 0) + '"/><g class="glints"><path d="M1120 820 h120"/><path d="M1090 845 h180"/><path d="M1140 870 h90"/></g>');
    },
    /* harbour at dusk */
    dusk() {
      const r = rng(21);
      let town = '';
      let x = 0;
      while (x < 980) {
        const w = 40 + r() * 70, h = 50 + r() * 130;
        town += '<rect class="bld" x="' + x.toFixed(0) + '" y="' + (790 - h).toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + (h + 20).toFixed(0) + '"/>';
        for (let wy = 790 - h + 14; wy < 770; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 16) if (r() > 0.55) town += '<rect class="win" x="' + wx.toFixed(0) + '" y="' + wy.toFixed(0) + '" width="7" height="9"/>';
        x += w + 2;
      }
      return svgTop('<g class="gulls"><path d="M200 90 q9 -9 18 0 q9 -9 18 0"/><path d="M1180 60 q7 -7 14 0 q7 -7 14 0"/></g>') + svgBot(
        '<path class="hill" d="' + ridge(4, 700, 70, 120) + '"/>' +
        '<g class="town">' + town + '</g>' +
        '<path class="quay" d="M0 790 H1440 V900 H0Z"/>' +
        '<g class="lh-sil"><path d="M1250 790 L1262 610 H1298 L1310 790Z"/><path d="M1256 610 H1304 V598 H1256Z"/><path d="M1266 598 H1294 V572 H1266Z"/><path d="M1262 572 L1280 552 L1298 572Z"/>' +
        '<g class="lh-beam"><path d="M1280 585 L1440 545 L1440 625Z"/><path d="M1280 585 L1120 545 L1120 625Z"/></g><circle class="lh-lamp" cx="1280" cy="585" r="7"/></g>' +
        '<g class="moored"><path d="M1040 800 h80 l-10 12 h-60z"/><path d="M1078 800 v-60 l26 54z"/></g>');
    },
    /* below the surface: strata, an aquifer and two wells (stretches with the section on purpose) */
    ground() {
      const bands = [['soil', 120, 26], ['sand', 270, 30], ['gravel', 420, 24], ['aquifer', 560, 22], ['clay', 740, 28]];
      let out = '<path class="grass" d="' + ridge(8, 104, 10, 30) + '"/>';
      bands.forEach(([cls, y, rough], i) => { out += '<path class="st ' + cls + '" d="' + ridge(30 + i, y, rough, 90) + '"/>'; });
      let wells = '';
      [70, 1370].forEach((wx) => {
        wells += '<rect class="well" x="' + (wx - 7) + '" y="60" width="14" height="620"/><path class="well-top" d="M' + (wx - 24) + ' 60 H' + (wx + 24) + ' M' + wx + ' 60 V30"/>';
      });
      let bubbles = '';
      const r = rng(77);
      for (let i = 0; i < 22; i++) bubbles += '<circle class="bub" cx="' + (r() * W).toFixed(0) + '" cy="' + (600 + r() * 120).toFixed(0) + '" r="' + (2 + r() * 4).toFixed(1) + '" style="animation-delay:' + (-r() * 8).toFixed(1) + 's"/>';
      return svgFull(out + '<g class="bubbles">' + bubbles + '</g>' + wells);
    },
    /* night beach: message in a bottle */
    night() {
      return '<canvas class="stars" aria-hidden="true"></canvas>' +
        svgTop('<path class="moon" d="M1150 84 a46 46 0 1 0 38 72 a40 40 0 1 1 -38 -72z"/>') +
        svgBot(
          '<path class="sea" d="' + wave(640, 6, 220, 0) + '"/>' +
          '<g class="moon-path"><path d="M1110 680 h80"/><path d="M1090 710 h120"/><path d="M1120 740 h60"/><path d="M1070 770 h160"/></g>' +
          '<path class="beach" d="M0 820 Q 400 770 760 800 T 1440 790 V900 H0Z"/>' +
          '<g class="bottle"><path d="M0 0 h56 a10 10 0 0 1 10 10 v4 h14 v-6 h8 v20 h-8 v-6 h-14 v4 a10 10 0 0 1 -10 10 h-56 a10 10 0 0 1 -10 -10 v-16 a10 10 0 0 1 10 -10z"/><rect class="note" x="8" y="7" width="36" height="16" rx="2"/></g>');
    }
  };

  /* ---------- canvases ---------- */
  function rain(cv, host) {
    const g = cv.getContext('2d'); let drops = [], w = 0, h = 0, raf = 0, on = false;
    function size() { w = cv.width = host.clientWidth; h = cv.height = host.clientHeight; drops = Array.from({ length: Math.round(w * h / 9000) }, () => ({ x: Math.random() * w, y: Math.random() * h, l: 10 + Math.random() * 18, v: 9 + Math.random() * 8 })); }
    function tick() {
      g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(214,226,236,.35)'; g.lineWidth = 1.1; g.beginPath();
      drops.forEach((d) => { g.moveTo(d.x, d.y); g.lineTo(d.x - d.l * 0.25, d.y + d.l); d.y += d.v; d.x -= d.v * 0.25; if (d.y > h) { d.y = -20; d.x = Math.random() * (w + 200); } });
      g.stroke(); if (on) raf = requestAnimationFrame(tick);
    }
    size(); addEventListener('resize', size);
    return { start() { if (on) return; on = true; tick(); }, stop() { on = false; cancelAnimationFrame(raf); }, still() { tick(); } };
  }
  function stars(cv, host) {
    const g = cv.getContext('2d'); let pts = [], w = 0, h = 0, raf = 0, on = false, t = 0, shoot = null;
    const R = rng(99);
    function size() { w = cv.width = host.clientWidth; h = cv.height = host.clientHeight; pts = Array.from({ length: Math.round(w * h / 2600) }, () => ({ x: R() * w, y: R() * h * 0.62, r: R() * 1.4 + 0.2, p: R() * 6 })); }
    function tick() {
      t += 0.02; g.clearRect(0, 0, w, h);
      pts.forEach((s) => { g.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(t + s.p)); g.fillStyle = '#f4f1de'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.25, k: 0 };
      if (shoot) {
        shoot.k += 0.035; const L = 120 * Math.sin(Math.min(1, shoot.k) * Math.PI);
        const grd = g.createLinearGradient(shoot.x, shoot.y, shoot.x + L, shoot.y + L * 0.4);
        grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(1, 'rgba(255,255,255,.9)');
        g.strokeStyle = grd; g.lineWidth = 1.5; g.beginPath(); g.moveTo(shoot.x + shoot.k * 200, shoot.y + shoot.k * 80); g.lineTo(shoot.x + shoot.k * 200 + L, shoot.y + shoot.k * 80 + L * 0.4); g.stroke();
        if (shoot.k > 1) shoot = null;
      }
      if (on) raf = requestAnimationFrame(tick);
    }
    size(); addEventListener('resize', size);
    return { start() { if (on) return; on = true; tick(); }, stop() { on = false; cancelAnimationFrame(raf); }, still() { tick(); } };
  }

  /* ---------- mount ---------- */
  const players = [];
  document.querySelectorAll('.scene[data-scene]').forEach((el) => {
    const kind = el.dataset.scene;
    if (!BUILD[kind]) return;
    el.innerHTML = BUILD[kind]();
    const section = el.parentElement;
    let anim = null;
    const rc = el.querySelector('canvas.rain'), sc = el.querySelector('canvas.stars');
    if (rc) anim = rain(rc, el);
    if (sc) anim = stars(sc, el);
    let flashT = 0;
    const flash = el.querySelector('.flash');
    const player = {
      section, anim,
      start() {
        section.classList.add('scene-on');
        if (REDUCE) { if (anim) anim.still(); return; }
        if (anim) anim.start();
        if (flash && !flashT) {
          const strike = () => { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); flashT = setTimeout(strike, 6000 + Math.random() * 9000); };
          flashT = setTimeout(strike, 2500);
        }
      },
      stop() { section.classList.remove('scene-on'); if (anim) anim.stop(); clearTimeout(flashT); flashT = 0; }
    };
    players.push(player);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { const p = players.find((x) => x.section === e.target); if (p) { if (e.isIntersecting) p.start(); else p.stop(); } }), { rootMargin: '80px 0px' });
    players.forEach((p) => io.observe(p.section));
  } else players.forEach((p) => p.start());

  /* parallax: scene layers drift slower than the page */
  if (!REDUCE) {
    let ticking = false;
    const layers = () => document.querySelectorAll('.scene-on .s-top, .scene-on .s-bot');
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        layers().forEach((s) => {
          const r = s.parentElement.getBoundingClientRect();
          const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
          s.style.transform = 'translate3d(0,' + (k * 40).toFixed(1) + 'px,0)';
        });
        ticking = false;
      });
    }, { passive: true });
  }
  window.Scenes = { count: players.length };
})();
