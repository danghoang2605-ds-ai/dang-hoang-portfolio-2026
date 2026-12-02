/* Motion layer: inertial scroll, scroll reveals, counting soundings, a gliding nav
   indicator and a circular day/night transition. Everything degrades to the plain page,
   and nothing here runs under prefers-reduced-motion. */
(function () {
  'use strict';
  const C = window.Core;
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  if (REDUCE) { window.Smooth = null; return; }

  /* ---------- inertial scroll (desktop pointers only; touch keeps native momentum) ---------- */
  let lenis = null;
  if (window.Lenis && matchMedia('(pointer: fine)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, anchors: { offset: -64 }, autoRaf: true, prevent: (node) => !!node.closest('dialog, .keeper-panel, .pal-list') });
    // modal layers own the wheel while open
    const sync = () => { if (document.querySelector('dialog[open]')) lenis.stop(); else lenis.start(); };
    new MutationObserver(sync).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

    /* One scroll authority. Lenis keeps its own target while gliding, so a native jump made
       mid-glide (keeper tour, hints, search results, links) would be pulled back to that
       target. Route page-level scroll calls through Lenis; Lenis itself scrolls with
       behavior "instant", which passes straight through to the browser. */
    const nativeScrollTo = window.scrollTo.bind(window);
    const nativeIntoView = Element.prototype.scrollIntoView;
    const opts = (a, b) => (a && typeof a === 'object' ? a : { left: a, top: b });
    const go = (top, behavior) => lenis.scrollTo(Math.max(0, top), { immediate: behavior !== 'smooth', force: true });
    window.scrollTo = function (a, b) {
      const o = opts(a, b);
      // pass through with the caller's exact arity: scrollTo(obj, undefined) would mean scrollTo(x, y)
      if (o.behavior === 'instant' || o.top == null || isNaN(o.top)) return arguments.length > 1 ? nativeScrollTo(a, b) : nativeScrollTo(a);
      go(o.top, o.behavior);
    };
    window.scroll = window.scrollTo;
    window.scrollBy = function (a, b) {
      const o = opts(a, b);
      go((lenis.isScrolling ? lenis.targetScroll : scrollY) + (o.top || 0), o.behavior);
    };
    Element.prototype.scrollIntoView = function (arg) {
      // inner scrollers (search results, dialogs) keep native behaviour
      if (this.closest('dialog, .pal-list, .keeper-panel') || !document.documentElement.contains(this)) return nativeIntoView.call(this, arg);
      const o = typeof arg === 'object' && arg ? arg : { block: arg === false ? 'end' : 'start' };
      const r = this.getBoundingClientRect();
      const top = scrollY + r.top;
      const margin = parseFloat(getComputedStyle(this).scrollMarginTop) || 0;
      let target;
      switch (o.block || 'start') {
        case 'center': target = top - (innerHeight - r.height) / 2; break;
        case 'end': target = top - innerHeight + r.height; break;
        case 'nearest':
          if (r.top >= 0 && r.bottom <= innerHeight) return;
          target = r.top < 0 ? top - margin : top - innerHeight + r.height; break;
        default: target = top - margin;
      }
      go(target, o.behavior);
    };
  }
  window.Smooth = lenis;

  /* ---------- scroll reveals ---------- */
  const GROUPS = [
    ['.sec-head', 0], ['.soundings > li', 1], ['.filters', 0], ['.insets > .proj', 1], ['.timeline > .tl', 0],
    ['.panel', 0], ['.skill-group', 1], ['.light-list tbody tr', 1], ['.lead-list > li', 1],
    ['#contact .contact-grid > *', 1], ['.case-head > *', 1], ['.case-body > section, .case-body > .demo', 0], ['.case-side', 0], ['.results > div', 1]
  ];
  function arm(root) {
    GROUPS.forEach(([sel, stagger]) => {
      $$(sel, root).forEach((el, i) => {
        if (el.dataset.rv) return;
        el.dataset.rv = '1';
        el.classList.add('rv');
        if (stagger) el.style.setProperty('--d', String(i % 6));
        io.observe(el);
      });
    });
  }
  const done = (el) => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    io.unobserve(el);
    el.classList.add('in');
    // hand the element back to its own hover/press transitions once it has landed
    setTimeout(() => done(el), 1300 + (+getComputedStyle(el).getPropertyValue('--d') || 0) * 70);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  arm(document);
  // safety net: whatever is on screen after a scroll settles is shown, observer or not
  let sweepQ = false;
  const sweep = () => {
    if (sweepQ) return;
    sweepQ = true;
    requestAnimationFrame(() => {
      sweepQ = false;
      $$('.rv:not(.in)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) { io.unobserve(el); el.classList.add('in'); setTimeout(() => done(el), 1300); }
      });
    });
  };
  addEventListener('scroll', sweep, { passive: true });
  setTimeout(sweep, 1500);
  // content rendered later (language switch, filters, case page) gets the same treatment
  new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) arm(document); }).observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
  // anything still hidden when presenting or printing simply appears
  const revealAll = () => $$('.rv').forEach((el) => { el.classList.add('in'); done(el); });
  addEventListener('beforeprint', revealAll);
  document.getElementById('presentBtn') && document.getElementById('presentBtn').addEventListener('click', revealAll);

  /* ---------- soundings count up once ---------- */
  function countUp(el) {
    const text = el.textContent;
    if (/→/.test(text)) return;
    const m = text.match(/\d[\d.,]*/);
    if (!m) return;
    const raw = m[0];
    const group = ',', dec = '.';
    const decimals = raw.includes(dec) ? raw.split(dec)[1].length : 0;
    const value = parseFloat(raw.split(group).join('').replace(dec, '.'));
    if (!isFinite(value)) return;
    const fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const t0 = performance.now(), dur = 1400;
    (function tick(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = text.replace(raw, fmt.format(value * e));
      if (k < 1) requestAnimationFrame(tick); else el.textContent = text;
    })(t0);
  }
  const nio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { nio.unobserve(e.target); countUp(e.target); } }), { threshold: 0.6 });
  const armNums = () => $$('.num-btn .n').forEach((n) => { if (!n.dataset.counted) { n.dataset.counted = '1'; nio.observe(n); } });
  armNums();
  if (C) C.onLang(armNums);

  /* ---------- lamp light: a soft glow follows the pointer across cards ---------- */
  if (matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.proj, .num-btn, .tl, .panel, .form');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- nav indicator glides between links ---------- */
  const links = document.querySelector('.nav-links');
  if (links) {
    const pill = document.createElement('span');
    pill.className = 'nav-pill'; pill.setAttribute('aria-hidden', 'true');
    links.appendChild(pill);
    const place = () => {
      const a = links.querySelector('a.active');
      if (!a) { pill.style.opacity = '0'; return; }
      pill.style.opacity = '1';
      pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
      pill.style.width = a.offsetWidth + 'px';
    };
    new MutationObserver(place).observe(links, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', place);
    if (C) C.onLang(() => requestAnimationFrame(place));
  }

  /* ---------- day/night: the night spreads out from the button ---------- */
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn && document.startViewTransition && C) {
    themeBtn.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      const r = themeBtn.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => C.toggleTheme());
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + rad + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
    }, true);
  }
})();
