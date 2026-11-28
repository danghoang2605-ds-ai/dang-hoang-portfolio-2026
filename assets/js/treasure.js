/* The reward chest: fireworks, a postcard to download, a small boat game,
   and a letter that unlocks once the visitor sends a message. */
(function () {
  'use strict';
  const C = window.Core;
  if (!C) return;
  const { $, $$, t, esc, store, REDUCE } = C;
  const dlg = $('#treasure');
  if (!dlg) return;

  /* ---------- fireworks over the whole viewport ---------- */
  function fireworks(ms) {
    if (REDUCE) return;
    const cv = document.createElement('canvas');
    cv.className = 'fireworks'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const g = cv.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const COLS = ['#ffd84d', '#ff8fc8', '#9fe6ff', '#ffffff', '#ffb36b'];
    const parts = []; const rockets = [];
    const end = performance.now() + (ms || 6500);
    let last = 0;
    function launch() {
      rockets.push({ x: innerWidth * (0.15 + Math.random() * 0.7), y: innerHeight, vy: -(9 + Math.random() * 4), tY: innerHeight * (0.15 + Math.random() * 0.3), c: COLS[(Math.random() * COLS.length) | 0] });
    }
    function burst(x, y, c) {
      const n = 70 + (Math.random() * 40 | 0);
      for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, s = 2 + Math.random() * 3.5; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c }); }
    }
    function tick(now) {
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, innerWidth, innerHeight);
      g.globalCompositeOperation = 'lighter';
      if (now < end && now - last > 380) { launch(); last = now; }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]; r.y += r.vy; r.vy *= 0.985;
        g.fillStyle = r.c; g.fillRect(r.x - 1, r.y, 2, 8);
        if (r.y <= r.tY) { burst(r.x, r.y, r.c); rockets.splice(i, 1); }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        g.globalAlpha = p.life; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 1.8, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
      if (now < end || parts.length || rockets.length) requestAnimationFrame(tick);
      else cv.remove();
    }
    requestAnimationFrame(tick);
    addEventListener('resize', size, { once: true });
  }

  /* ---------- postcard ---------- */
  function drawPostcard(cv, name) {
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height;
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    g.fillStyle = '#f5ecd6'; g.fillRect(0, 0, Wc, Hc);
    g.fillStyle = '#0b1424'; g.fillRect(40, 40, Wc * 0.58, Hc - 80);
    const chart = window.Ocean ? window.Ocean.snapshot() : null;
    const ix = 40, iy = 40, iw = Wc * 0.58, ih = Hc - 80;
    if (chart && chart.width) {
      const sw = chart.width, sh = chart.height, k = Math.max(iw / sw, ih / sh);
      g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
      g.drawImage(chart, ix + (iw - sw * k) / 2, iy + (ih - sh * k) / 2, sw * k, sh * k);
      g.restore();
    }
    g.strokeStyle = '#17202b'; g.lineWidth = 2; g.strokeRect(ix, iy, iw, ih); g.strokeRect(ix - 8, iy - 8, iw + 16, ih + 16);
    // stamp
    const sx = Wc - 190, sy = 50;
    g.fillStyle = '#ffffff'; g.fillRect(sx, sy, 140, 170);
    g.strokeStyle = '#a8115f'; g.setLineDash([4, 4]); g.strokeRect(sx + 6, sy + 6, 128, 158); g.setLineDash([]);
    g.fillStyle = '#a8115f'; g.beginPath(); g.moveTo(sx + 70, sy + 100); g.bezierCurveTo(sx + 52, sy + 76, sx + 48, sy + 52, sx + 70, sy + 40); g.bezierCurveTo(sx + 92, sy + 52, sx + 88, sy + 76, sx + 70, sy + 100); g.fill();
    g.fillStyle = '#17202b'; g.fillRect(sx + 50, sy + 132, 40, 3); g.fillRect(sx + 60, sy + 108, 20, 24);
    g.font = '600 13px "Be Vietnam Pro", sans-serif'; g.textAlign = 'center'; g.fillText('HẢI ĐĂNG', sx + 70, sy + 156);
    // postmark
    g.strokeStyle = 'rgba(23,32,43,.55)'; g.lineWidth = 2; g.beginPath(); g.arc(sx - 30, sy + 120, 48, 0, 7); g.stroke();
    g.font = 'italic 14px "Bodoni Moda", serif'; g.fillStyle = 'rgba(23,32,43,.7)'; g.fillText('ATHENS GA', sx - 30, sy + 116); g.fillText(new Date().getFullYear(), sx - 30, sy + 134);
    // text
    const tx = ix + iw + 40, tw = Wc - tx - 40;
    g.textAlign = 'left'; g.fillStyle = '#17202b';
    g.font = '600 44px "Bodoni Moda", serif';
    wrap(g, t('gift.cardTitle'), tx, 300, tw, 50);
    g.font = '400 22px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#384350';
    const y2 = wrap(g, t('gift.cardBody', { name: name || t('gift.cardAnon') }), tx, 430, tw, 32);
    g.font = 'italic 24px "Bodoni Moda", serif'; g.fillStyle = '#a8115f';
    g.fillText('— Dang Hoang', tx, y2 + 40);
    g.font = '500 15px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#556170';
    g.fillText('danghoang2605-ds-ai.github.io/dang-hoang-portfolio-2026', tx, Hc - 50);
  }
  function wrap(g, text, x, y, maxW, lh) {
    const words = String(text).split(' '); let line = '';
    words.forEach((w) => { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y); line = w; y += lh; } else line = test; });
    if (line) g.fillText(line, x, y);
    return y;
  }

  /* ---------- Harbour run: steer the boat through the rocks ---------- */
  function game(cv, onWin) {
    const g = cv.getContext('2d');
    const Wg = cv.width, Hg = cv.height;
    let boat, rocks, lights, dist, lives, state, raf, keys = {}, last = 0, best = +store.get('harbourBest') || 0;
    const GOAL = 1600;
    function reset() { boat = { x: Wg / 2, y: Hg - 70, v: 0 }; rocks = []; lights = 0; dist = 0; lives = 3; state = 'ready'; draw(); }
    function spawn() {
      if (Math.random() < 0.06 + dist / GOAL * 0.05) rocks.push({ x: 30 + Math.random() * (Wg - 60), y: -30, r: 14 + Math.random() * 18, kind: 'rock' });
      if (Math.random() < 0.015) rocks.push({ x: 30 + Math.random() * (Wg - 60), y: -30, r: 10, kind: 'buoy' });
    }
    function step(now) {
      const dt = Math.min(32, now - (last || now)); last = now;
      if (state === 'run') {
        const speed = 2.4 + dist / GOAL * 2.2;
        if (keys.ArrowLeft || keys.a) boat.v -= 0.9;
        if (keys.ArrowRight || keys.d) boat.v += 0.9;
        boat.v *= 0.82; boat.x = Math.max(20, Math.min(Wg - 20, boat.x + boat.v * dt / 16));
        spawn();
        for (let i = rocks.length - 1; i >= 0; i--) {
          const r = rocks[i]; r.y += speed * dt / 16;
          if (Math.hypot(r.x - boat.x, r.y - boat.y) < r.r + 14) {
            rocks.splice(i, 1);
            if (r.kind === 'buoy') lights++; else { lives--; if (lives <= 0) state = 'lost'; }
            continue;
          }
          if (r.y > Hg + 40) rocks.splice(i, 1);
        }
        dist += speed * dt / 16;
        if (dist >= GOAL) { state = 'won'; best = Math.max(best, lights); store.set('harbourBest', String(best)); if (onWin) onWin(); }
      }
      draw();
      if (state === 'run') raf = requestAnimationFrame(step);
    }
    function draw() {
      g.fillStyle = '#163036'; g.fillRect(0, 0, Wg, Hg);
      g.strokeStyle = 'rgba(160,210,220,.18)'; g.lineWidth = 1;
      for (let y = (dist * 1.5) % 40; y < Hg; y += 40) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= Wg; x += 40) g.quadraticCurveTo(x + 10, y - 4, x + 20, y); g.stroke(); }
      const k = Math.min(1, dist / GOAL);
      if (k > 0.85) { g.fillStyle = '#29251a'; g.fillRect(0, 0, Wg, (k - 0.85) / 0.15 * 90); g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(Wg / 2, (k - 0.85) / 0.15 * 90 - 30, 8, 0, 7); g.fill(); }
      rocks.forEach((r) => {
        if (r.kind === 'rock') { g.fillStyle = '#5a5446'; g.beginPath(); g.arc(r.x, r.y, r.r, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(r.x, r.y, r.r + 5, Math.PI * 0.1, Math.PI * 0.9); g.stroke(); }
        else { g.fillStyle = '#ef6a70'; g.beginPath(); g.moveTo(r.x - 8, r.y + 8); g.lineTo(r.x + 8, r.y + 8); g.lineTo(r.x + 5, r.y - 8); g.lineTo(r.x - 5, r.y - 8); g.fill(); g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(r.x, r.y - 12, 3, 0, 7); g.fill(); }
      });
      g.fillStyle = '#f2f6f2'; g.beginPath(); g.moveTo(boat.x, boat.y - 22); g.lineTo(boat.x + 12, boat.y + 14); g.lineTo(boat.x - 12, boat.y + 14); g.closePath(); g.fill();
      g.fillStyle = '#ec6bb0'; g.fillRect(boat.x - 1.5, boat.y - 30, 3, 18);
      g.fillStyle = '#d3dccd'; g.font = '600 14px "Be Vietnam Pro", sans-serif'; g.textAlign = 'left';
      g.fillText(t('game.hud', { p: Math.round(k * 100), l: lights, h: lives }), 14, Hg - 14);
      g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(0, Hg - 4, Wg, 4); g.fillStyle = '#ffd84d'; g.fillRect(0, Hg - 4, Wg * k, 4);
      if (state !== 'run') {
        g.fillStyle = 'rgba(11,16,15,.72)'; g.fillRect(0, 0, Wg, Hg);
        g.fillStyle = '#f2f6f2'; g.textAlign = 'center'; g.font = '600 26px "Bodoni Moda", serif';
        g.fillText(t(state === 'won' ? 'game.won' : state === 'lost' ? 'game.lost' : 'game.ready'), Wg / 2, Hg / 2 - 10);
        g.font = '15px "Be Vietnam Pro", sans-serif';
        g.fillText(state === 'won' ? t('game.score', { l: lights, b: best }) : t('game.how'), Wg / 2, Hg / 2 + 22);
      }
    }
    function startRun() { if (state === 'run') return; if (state !== 'ready') reset(); state = 'run'; last = 0; raf = requestAnimationFrame(step); }
    const kd = (e) => { if (!dlg.open || !cv.isConnected || cv.offsetParent === null) return; if (['ArrowLeft', 'ArrowRight', 'a', 'd', ' '].includes(e.key)) { if (e.key === ' ') { e.preventDefault(); startRun(); } keys[e.key] = true; if (e.key.startsWith('Arrow')) e.preventDefault(); } };
    const ku = (e) => { keys[e.key] = false; };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    cv.addEventListener('pointerdown', (e) => { startRun(); move(e); });
    cv.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType !== 'mouse') move(e); });
    function move(e) { const r = cv.getBoundingClientRect(); boat.x = Math.max(20, Math.min(Wg - 20, (e.clientX - r.left) * Wg / r.width)); }
    reset();
    return { start: startRun, stop() { cancelAnimationFrame(raf); if (state === 'run') state = 'ready'; draw(); }, reset };
  }

  /* ---------- chest dialog ---------- */
  const tabs = $$('[role="tab"]', dlg);
  const panels = $$('[role="tabpanel"]', dlg);
  let g1 = null;
  function show(id, focus) {
    tabs.forEach((tb) => { const on = tb.getAttribute('aria-controls') === id; tb.setAttribute('aria-selected', String(on)); tb.tabIndex = on ? 0 : -1; if (on && focus) tb.focus(); });
    panels.forEach((p) => { p.hidden = p.id !== id; });
    if (id === 'gPost') drawPostcard($('#postcard'), $('#gName').value.trim());
    if (id === 'gGame') { if (!g1) g1 = game($('#harbour'), () => C.toast(t('game.won'))); }
    else if (g1) g1.stop();
    if (id === 'gLetter') renderLetter();
  }
  tabs.forEach((tb, i) => {
    tb.addEventListener('click', () => show(tb.getAttribute('aria-controls')));
    tb.addEventListener('keydown', (e) => {
      const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : -1;
      if (j > -1) { e.preventDefault(); show(tabs[j].getAttribute('aria-controls'), true); }
    });
  });
  $('#gName').addEventListener('input', () => drawPostcard($('#postcard'), $('#gName').value.trim()));
  $('#gDownload').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = 'hai-dang-postcard.png';
    try { a.href = $('#postcard').toDataURL('image/png'); a.click(); } catch (e) { C.toast(t('gift.dlFail')); }
  });
  $('#gReplay').addEventListener('click', () => { dlg.close(); fireworks(5000); });
  $('#treasureClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (g1) g1.stop(); document.body.style.overflow = ''; });

  const letterOpen = () => store.get('letter') === '1';
  function renderLetter() {
    const box = $('#letterBody');
    if (!letterOpen()) { box.innerHTML = '<p class="locked">' + esc(t('gift.letterLocked')) + '</p><a class="btn sm" href="#contact" data-close>' + esc(t('gift.letterGo')) + '</a>'; return; }
    box.innerHTML = t('gift.letter').split('\n\n').map((p) => '<p>' + esc(p) + '</p>').join('') + '<p class="sig">Đăng</p>';
  }
  $('#letterBody').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) dlg.close(); });

  function open(tab) {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    show(tab || 'gPost');
  }
  document.addEventListener('portfolio:contact', () => { store.set('letter', '1'); if (dlg.open) renderLetter(); });
  C.onLang(() => { if (dlg.open) show(tabs.find((x) => x.getAttribute('aria-selected') === 'true').getAttribute('aria-controls')); });

  window.Treasure = { open, fireworks, letterOpen };
})();
