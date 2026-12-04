/* Home page behavior. Content: data.js. Translations: i18n.js. Shared helpers: core.js. */
(function () {
  'use strict';
  const S = window.SITE, C = window.Core;
  if (!S || !C) return;
  const { $, $$, esc, t, REDUCE } = C;
  document.documentElement.classList.add('js');
  C.init();

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    award: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>'
  };
  const projById = Object.fromEntries(S.projects.map((p) => [p.id, p]));
  const expById = Object.fromEntries(S.experience.map((e) => [e.id, e]));
  const caseHref = (id) => 'case.html?p=' + encodeURIComponent(id);

  /* ---------- radio groups ---------- */
  function radioGroup(root, onChange) {
    const btns = $$('[role="radio"]', root);
    function select(b, focus) {
      btns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
      if (focus) b.focus();
      onChange(b);
    }
    btns.forEach((b) => {
      b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
      b.addEventListener('click', () => select(b));
      b.addEventListener('keydown', (e) => {
        const i = btns.indexOf(b);
        let j = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % btns.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + btns.length) % btns.length;
        if (j > -1) { e.preventDefault(); e.stopPropagation(); select(btns[j], true); }
      });
    });
  }

  /* ---------- nav ---------- */
  const nav = $('#nav'), menuBtn = $('#menuBtn'), menu = $('#mobileMenu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen'));
  }
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && !nav.contains(e.target)) setMenu(false); });
  C.onLang(() => setMenu(!menu.hidden));

  const spyLinks = $$('.nav-links a');
  const spyTargets = spyLinks.map((a) => $(a.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target, en.isIntersecting));
      let idx = -1;
      spyTargets.forEach((tg, i) => { if (idx === -1 && seen.get(tg)) idx = i; });
      spyLinks.forEach((a, i) => {
        a.classList.toggle('active', i === idx);
        if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    spyTargets.forEach((tg) => tg && io.observe(tg));
  }
  const onScroll = () => { nav.classList.toggle('scrolled', scrollY > 8); document.body.classList.toggle('past-hero', scrollY > innerHeight * 0.55); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- pause the sea (moving content needs a pause control) ---------- */
  (function () {
    const btn = $('#seaBtn');
    if (!btn) return;
    const label = () => {
      const on = !!(window.Ocean && window.Ocean.paused());
      btn.setAttribute('aria-pressed', String(on));
      const key = on ? 'sea.play' : 'sea.pause';
      btn.setAttribute('aria-label', t(key)); btn.setAttribute('title', t(key));
    };
    btn.addEventListener('click', () => {
      if (!window.Ocean) return;
      window.Ocean.setPaused(!window.Ocean.paused());
      label();
      C.toast(t(window.Ocean.paused() ? 'sea.pausedToast' : 'sea.playToast'));
    });
    addEventListener('ocean:ready', label);
    if (window.Ocean) label();
    C.onLang(label);
  })();

  /* ---------- lighthouse ---------- */
  (function () {
    const lh = $('#lighthouse');
    if (!lh || REDUCE) return;
    if (!matchMedia('(pointer: fine)').matches) { lh.classList.add('sweep'); return; }
    let idle;
    lh.classList.add('sweep');
    addEventListener('pointermove', (e) => {
      const r = lh.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      lh.classList.remove('sweep');
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.31;
      let deg = Math.atan2(e.clientY - cy, Math.abs(e.clientX - cx) + 1) * 180 / Math.PI;
      if (e.clientX < cx) deg = -deg;
      deg = Math.max(-16, Math.min(16, deg));
      lh.style.setProperty('--beam', deg.toFixed(1) + 'deg');
      clearTimeout(idle);
      idle = setTimeout(() => { lh.style.setProperty('--beam', '0deg'); setTimeout(() => lh.classList.add('sweep'), 900); }, 3000);
    }, { passive: true });
  })();

  /* ---------- state ---------- */
  let activeCat = 'all';
  let activeSkill = null;
  let expType = 'all';

  /* ---------- numbers ---------- */
  function renderNumbers() {
    $('#numList').innerHTML = S.numbers.map((x0, i) => {
      const x = C.num(x0, i);
      const target = x.ref.startsWith('exp:') ? C.exp(expById[x.ref.slice(4)]) : C.proj(projById[x.ref]);
      const name = target ? (target.short || target.title || target.org) : '';
      return '<li><button class="num-btn" type="button" data-i="' + i + '" aria-label="' + esc(x.n + ' ' + x.label + '. ' + t('num.open') + ': ' + name) + '">' +
        '<span class="n">' + esc(x.n) + '</span><span class="l">' + esc(x.label) + '</span>' +
        '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></li>';
    }).join('');
  }
  $('#numList').addEventListener('click', (e) => {
    const b = e.target.closest('.num-btn'); if (!b) return;
    goRef(S.numbers[+b.dataset.i].ref, b);
  });
  function goRef(ref, from) {
    if (ref.startsWith('exp:')) showRole(ref.slice(4));
    else openProject(ref, from);
  }

  /* ---------- projects ---------- */
  const grid = $('#projGrid'), filtersEl = $('#filters');
  const placeholder = (p) => '<span class="ph-no" aria-hidden="true">' + String(S.projects.findIndex((x) => x.id === p.id) + 1).padStart(2, '0') + '</span><span class="ph-t">' + esc(p.short || p.title) + '<small>' + esc(p.context) + '</small></span>';
  function projCard(p0) {
    const p = C.proj(p0);
    const kind = p.lead ? 'lead' : (p.featured ? 'featured' : 'minor');
    const media = p.img
      ? '<div class="proj-media"><img src="assets/img/' + esc(p.img) + '.webp" alt="" loading="lazy" decoding="async" width="1400" height="788">' + (p.credit ? '<span class="credit">' + esc(p.credit.text) + '</span>' : '') + '</div>'
      : (p.flow ? '<div class="proj-media is-flow">' + C.flow(p, true) + '</div>' : '<div class="proj-media ph" aria-hidden="true">' + placeholder(p) + '</div>');
    const badge = p.award ? '<span class="badge">' + ICON.award + esc(p.award) + '</span>' : '';
    const no = String(S.projects.indexOf(p0) + 1).padStart(2, '0');
    const nRes = kind === 'lead' ? 4 : (kind === 'featured' ? 3 : 2);
    const results = (p.results || []).slice(0, nRes);
    const facts = kind === 'minor' ? '' :
      '<dl class="proj-facts"><div><dt>' + esc(t('work.role')) + '</dt><dd>' + esc(p.role) + '</dd></div>' +
      (p.approach ? '<div><dt>' + esc(t('work.approach')) + '</dt><dd>' + esc(p.approach) + '</dd></div>' : '') + '</dl>';
    const ext = (p.links || []).filter((l) => /^https?:/.test(l[1]) || /\.pdf$/i.test(l[1]))
      .map((l) => '<a class="ext-link" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + '<span class="sr"> (' + esc(p.short || p.title) + ')</span></a>').join('');
    return '<article class="proj ' + kind + (p.featured ? ' featured' : '') + '" data-id="' + esc(p.id) + '">' +
      '<button class="proj-open" type="button" aria-haspopup="dialog">' + media +
      '<div class="proj-body">' +
      '<div class="proj-meta"><span class="inset-no">No. ' + no + '</span><span>' + esc(p.context) + '</span>' + (p.dates ? '<span>' + esc(p.dates) + '</span>' : '') + badge + '</div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p>' + esc(p.summary) + '</p>' + facts +
      (results.length ? '<ul class="proj-results">' + results.map((r) => '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>').join('') + '</ul>' : '') +
      '<div class="tags">' + p.skills.map((s) => '<span class="tag' + (s === activeSkill ? ' hit' : '') + '" data-skill="' + esc(s) + '">' + esc(s) + '</span>').join('') + '</div>' +
      '</div></button>' +
      '<div class="proj-actions"><span class="more" aria-hidden="true">' + esc(t('work.details')) + ' ' + ICON.arrow + '</span>' +
      '<span class="proj-links">' + ext + '<a class="case-link" href="' + caseHref(p.id) + '">' + esc(t('work.case')) + '<span class="sr"> (' + esc(p.short || p.title) + ')</span></a></span></div>' +
      '</article>';
  }
  function renderProjects() {
    const more = S.projects.filter((p) => !p.featured);
    grid.innerHTML = S.projects.filter((p) => p.featured).map(projCard).join('') +
      '<h3 class="work-sub" id="workMore">' + esc(t('work.more')) + '</h3>' + more.map(projCard).join('');
    $$('.proj-media img', grid).forEach((img) => img.addEventListener('error', () => {
      const p = C.proj(projById[img.closest('.proj').dataset.id]);
      const m = img.parentElement; m.classList.add('ph'); m.innerHTML = placeholder(p);
    }));
    const cats = ['all'].concat(Object.keys(S.categories));
    filtersEl.innerHTML = cats.map((c) => {
      const n = c === 'all' ? S.projects.length : S.projects.filter((p) => p.cats.includes(c)).length;
      return '<button class="chip" type="button" data-cat="' + c + '" aria-pressed="' + (c === activeCat) + '">' +
        esc(c === 'all' ? t('work.all') : C.cat(c)) + ' <span class="c">' + n + '</span></button>';
    }).join('');
    applyProjectFilter();
  }
  grid.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const card = e.target.closest('.proj'); if (card) openProject(card.dataset.id, card.querySelector('.proj-open'));
  });
  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    activeCat = b.dataset.cat;
    $$('.chip', filtersEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyProjectFilter();
  });
  const visibleProjects = () => S.projects.filter((p) => activeCat === 'all' || p.cats.includes(activeCat));
  function applyProjectFilter() {
    const vis = new Set(visibleProjects().map((p) => p.id));
    $$('.proj', grid).forEach((c) => { c.classList.toggle('dim', !vis.has(c.dataset.id)); c.classList.toggle('wide', false); c.classList.toggle('span-all', false); });
    /* keep rows even: the first "more" card runs wide when the rest pair up, and an odd last card fills its row */
    const shown = (sel) => $$(sel, grid).filter((c) => !c.classList.contains('dim'));
    const fe = shown('.proj.featured:not(.lead)'), mo = shown('.proj.minor');
    if (fe.length % 2) fe[fe.length - 1].classList.add('span-all');
    if (mo.length % 2) mo[0].classList.add('wide');
    $('#workMore').hidden = !mo.length || !shown('.proj.featured').length;
    $('#workCount').textContent = t('work.showing', { n: vis.size, t: S.projects.length }) + (activeCat === 'all' ? '' : ' · ' + C.cat(activeCat));
  }

  /* ---------- project dialog ---------- */
  const dlg = $('#projDialog'), pdBody = $('#pdBody');
  let current = null, returnFocus = null;
  const orderFor = (id) => (visibleProjects().some((x) => x.id === id) ? visibleProjects() : S.projects);

  function renderProject(p0) {
    const p = C.proj(p0);
    const order = orderFor(p.id);
    const i = order.findIndex((x) => x.id === p.id);
    $('#pdPos').textContent = t('pd.of', { i: i + 1, n: order.length });
    const links = p.links.map((l) => {
      const ext = /^https?:/.test(l[1]) || /\.pdf$/i.test(l[1]);
      return '<a class="btn sm" href="' + esc(l[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + '</a>';
    }).join('');
    const role = S.experience.find((e) => e.project === p.id);
    pdBody.innerHTML =
      (p.flow && !p.img ? '<figure class="pd-media is-flow">' + C.flow(p) + '</figure>' : '') +
      (p.img ? '<figure class="pd-media"><img src="assets/img/' + esc(p.img) + '.webp" alt="" width="1400" height="788">' + (p.credit ? '<a class="credit" href="' + esc(p.credit.url) + '" target="_blank" rel="noopener">' + esc(p.credit.text) + '</a>' : '') + '</figure>' : '') +
      '<div class="pd">' +
      '<div class="proj-meta"><span>' + esc(p.context) + '</span>' + (p.dates ? '<span>' + esc(p.dates) + '</span>' : '') +
      (p.award ? '<span class="badge">' + ICON.award + esc(p.award) + '</span>' : '') + '</div>' +
      '<h3 id="pdTitle">' + esc(p.title) + '</h3>' +
      '<p class="intro">' + esc(p.body) + '</p>' +
      '<dl class="proj-facts"><div><dt>' + esc(t('work.role')) + '</dt><dd>' + esc(p.role) + '</dd></div>' +
      (p.approach ? '<div><dt>' + esc(t('work.approach')) + '</dt><dd>' + esc(p.approach) + '</dd></div>' : '') + '</dl>' +
      '<ul>' + p.points.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<div class="tags" aria-label="' + esc(t('pd.tools')) + '">' + p.skills.map((s) => '<button type="button" class="tag" data-skill="' + esc(s) + '" title="' + esc(t('pd.see', { s })) + '">' + esc(s) + '</button>').join('') + '</div>' +
      '<div class="pd-links"><a class="btn sm primary" href="' + caseHref(p.id) + '">' + esc(t('pd.case')) + '</a>' + links +
      (role ? '<button class="btn sm" type="button" data-role="' + esc(role.id) + '">' + esc(t('pd.role')) + '</button>' : '') +
      (!links ? '<a class="btn sm" href="mailto:' + esc(S.person.email) + '?subject=' + encodeURIComponent('About ' + (p0.short || p0.title)) + '">' + esc(t('pd.ask')) + '</a>' : '') +
      '</div></div>';
    const im = $('.pd-media img', pdBody);
    if (im) im.addEventListener('error', () => im.parentElement.remove());
    $('.sheet-in', dlg).scrollTop = 0;
  }
  function openProject(id, from) {
    const p = projById[id]; if (!p) return;
    if (pal.open) pal.close();
    if (!dlg.open) returnFocus = from || document.activeElement;
    current = p;
    renderProject(p);
    if (!dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    }
    $('#pdClose').focus();
    const h = '#p/' + p.id;
    if (location.hash !== h) history.replaceState(null, '', location.pathname + location.search + h);
  }
  function step(d) {
    if (!current) return;
    const order = orderFor(current.id);
    const i = order.findIndex((x) => x.id === current.id);
    openProject(order[(i + d + order.length) % order.length].id);
  }
  const closeProject = () => { if (dlg.open) dlg.close(); };
  dlg.addEventListener('close', () => {
    document.body.style.overflow = '';
    current = null;
    if (location.hash.startsWith('#p/')) history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  });
  $('#pdClose').addEventListener('click', closeProject);
  $('#pdPrev').addEventListener('click', () => step(-1));
  $('#pdNext').addEventListener('click', () => step(1));
  $('#pdShare').addEventListener('click', () => current && C.copyText(location.origin + location.pathname + '#p/' + current.id, t('toast.link')));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) { closeProject(); return; }
    const tg = e.target.closest('[data-skill]');
    if (tg) { returnFocus = null; closeProject(); selectSkill(tg.dataset.skill, true); return; }
    const r = e.target.closest('[data-role]');
    if (r) { returnFocus = null; closeProject(); showRole(r.dataset.role); }
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  function routeHash() {
    const m = location.hash.match(/^#p\/([\w-]+)$/);
    if (m && projById[m[1]]) openProject(m[1]);
  }
  addEventListener('hashchange', routeHash);

  /* ---------- experience ---------- */
  const tlEl = $('#timeline');
  function renderExperience() {
    tlEl.innerHTML = S.experience.map((e0) => {
      const e = C.exp(e0);
      const org = e.url ? '<a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(e.org) + '</a>' : esc(e.org);
      return '<li class="tl' + (e.end ? '' : ' now') + '" id="role-' + esc(e.id) + '" data-type="' + esc(e.type) + '" tabindex="-1"' +
        (expType === 'all' || expType === e.type ? '' : ' hidden') + '>' +
        '<p class="tl-eye"><span class="type t-' + esc(e.type) + '">' + esc(t(e.type === 'industry' ? 'exp.industry' : 'exp.research')) + '</span>' +
        '<span class="tl-date">' + esc(e.dates) + ' · ' + esc(e.place) + '</span></p>' +
        '<div class="tl-top"><span class="tl-org">' + org + '</span><span class="tl-role">' + esc(e.role) + '</span></div>' +
        (e.context ? '<p class="tl-ctx">' + esc(e.context) + '</p>' : '') +
        '<ul>' + e.points.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
        '<div class="tl-foot">' +
        e.skills.map((s) => '<span class="tag' + (s === activeSkill ? ' hit' : '') + '" data-skill="' + esc(s) + '">' + esc(s) + '</span>').join('') +
        (e.project && projById[e.project] ? '<button class="btn sm" type="button" data-open="' + esc(e.project) + '">' + esc(t('exp.project')) + '</button>' : '') +
        '</div></li>';
    }).join('');
  }
  tlEl.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open, b); });

  /* track line: a vessel track through each position, drawn as the section scrolls */
  const trackSvg = $('#trackLine'), trackPath = $('#trackPath');
  function layoutTrack() {
    if (!trackSvg) return;
    const box = trackSvg.parentElement.getBoundingClientRect();
    const pts = $$('.tl:not([hidden])', tlEl).map((li) => { const r = li.getBoundingClientRect(); return [14, r.top - box.top + 14]; });
    trackSvg.setAttribute('viewBox', '0 0 40 ' + Math.max(1, Math.round(box.height)));
    if (pts.length < 2) { trackPath.setAttribute('d', ''); delete trackPath.dataset.len; return; }
    let d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const y0 = pts[i - 1][1], y1 = pts[i][1], my = (y0 + y1) / 2, bend = i % 2 ? 30 : 2;
      d += ' C' + bend + ' ' + my + ' ' + bend + ' ' + my + ' ' + pts[i][0] + ' ' + y1;
    }
    trackPath.setAttribute('d', d);
    const len = trackPath.getTotalLength();
    trackPath.style.strokeDasharray = len;
    trackPath.dataset.len = len;
    drawTrack();
  }
  function drawTrack() {
    if (!trackPath || !trackPath.dataset.len) return;
    const len = +trackPath.dataset.len;
    const r = tlEl.getBoundingClientRect();
    const k = REDUCE ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.75 - r.top) / Math.max(1, r.height)));
    trackPath.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
    $$('.tl:not([hidden])', tlEl).forEach((li) => li.classList.toggle('reached', REDUCE || li.getBoundingClientRect().top < innerHeight * 0.75));
  }
  addEventListener('scroll', drawTrack, { passive: true });
  addEventListener('resize', () => requestAnimationFrame(layoutTrack));
  radioGroup($('#expFilter'), (b) => {
    expType = b.dataset.type;
    $$('.tl', tlEl).forEach((li) => { li.hidden = !(expType === 'all' || li.dataset.type === expType); });
    layoutTrack();
  });
  function showRole(id) {
    const li = $('#role-' + id); if (!li) return;
    if (li.hidden) $('#expFilter [data-type="all"]').click();
    li.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' });
    li.focus({ preventScroll: true });
    if (!REDUCE && li.animate) li.animate([{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)' }, { background: 'transparent' }], { duration: 1600, easing: 'ease-out' });
  }

  /* ---------- skills ---------- */
  const usesOf = (skill) => ({ projects: S.projects.filter((p) => p.skills.includes(skill)), roles: S.experience.filter((e) => e.skills.includes(skill)) });
  const groupsEl = $('#skillGroups'), resultEl = $('#skillResult');
  function renderSkills() {
    const chip = (s, n) => '<button class="skill' + (n ? '' : ' zero') + '" type="button" aria-pressed="' + (s === activeSkill) + '" data-skill="' + esc(s) + '">' + esc(s) +
      (n ? ' <span class="c">' + n + '<span class="sr"> ' + esc(t('skills.uses')) + '</span></span>' : '') + '</button>';
    const count = (s) => { const u = usesOf(s); return u.projects.length + u.roles.length; };
    const rest = [];
    groupsEl.innerHTML = S.skills.map((g, gi) => {
      const used = g.items.filter((s) => count(s)).sort((x, y) => count(y) - count(x));
      g.items.filter((s) => !count(s)).forEach((s) => rest.push(s));
      return '<div class="skill-group"><h3>' + esc(C.group(g, gi)) + '</h3><div class="skill-list">' + used.map((s) => chip(s, count(s))).join('') + '</div></div>';
    }).join('') +
      (rest.length ? '<div class="skill-group also"><h3>' + esc(t('skills.also')) + '</h3><p class="also-note">' + esc(t('skills.alsoNote')) + '</p><div class="skill-list">' + rest.map((s) => chip(s, 0)).join('') + '</div></div>' : '');
    renderSkillResult();
  }
  function renderSkillResult() {
    const skill = activeSkill;
    if (!skill) { resultEl.innerHTML = '<h3>' + esc(t('skills.idleT')) + '</h3><p class="hint">' + esc(t('skills.idle')) + '</p>'; return; }
    const u = usesOf(skill), total = u.projects.length + u.roles.length;
    resultEl.innerHTML = '<h3>' + esc(skill) + '</h3>' +
      '<p class="hint">' + esc(total ? t('skills.used', { p: u.projects.length, r: u.roles.length }) : t('skills.none')) + '</p>' +
      (total ? '<div class="sr-list">' +
        u.projects.map((p0) => { const p = C.proj(p0); return '<button type="button" data-open="' + esc(p.id) + '"><span class="t">' + esc(p.short || p.title) + '</span><span class="s">' + esc(t('skills.project')) + ' · ' + esc(p.context) + '</span></button>'; }).join('') +
        u.roles.map((e0) => { const e = C.exp(e0); return '<button type="button" data-role="' + esc(e.id) + '"><span class="t">' + esc(e.role) + '</span><span class="s">' + esc(t('skills.role')) + ' · ' + esc(e.org) + '</span></button>'; }).join('') +
        '</div>' : '') +
      '<p class="sr-clear"><button class="btn sm" type="button" data-clear>' + esc(t('skills.clear')) + '</button></p>';
  }
  function selectSkill(skill, scroll) {
    if (activeSkill === skill && !scroll) skill = null;
    activeSkill = skill;
    $$('.skill', groupsEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.skill === skill)));
    $$('.tag[data-skill]').forEach((tg) => tg.classList.toggle('hit', !!skill && tg.dataset.skill === skill));
    renderSkillResult();
    if (scroll) $('#skills').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
  }
  groupsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.skill'); if (!b) return;
    selectSkill(b.dataset.skill);
    if (innerWidth <= 860 && activeSkill) resultEl.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
  });
  resultEl.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]'); if (o) { openProject(o.dataset.open, o); return; }
    const r = e.target.closest('[data-role]'); if (r) { showRole(r.dataset.role); return; }
    if (e.target.closest('[data-clear]')) { const prev = $('.skill[aria-pressed="true"]', groupsEl); selectSkill(null); if (prev) prev.focus(); }
  });

  /* ---------- awards + leadership ---------- */
  const AW_SHOW = 6;
  function renderAbout() {
    $('#awards').innerHTML = S.awards.map((a0, i) => {
      const a = C.award(a0, i);
      return '<tr' + (i >= AW_SHOW ? ' class="aw-more" hidden' : '') + '><td class="ll-no">' + (i + 1) + '</td><td class="ll-t">' + esc(a.t) +
        (a.ref ? ' <button type="button" data-open="' + esc(a.ref) + '">' + esc(t('about.seeProject')) + '</button>' : '') + '</td><td class="ll-s">' + esc(a.s) + '</td></tr>';
    }).join('');
    $('#leadership').innerHTML = S.leadership.map((l0, i) => {
      const l = C.lead(l0, i);
      return '<li><span class="r">' + esc(l.role) + '</span><span class="d">' + esc(l.dates) + '</span><span class="o">' + esc(l.org) + '</span><span class="n">' + esc(l.note) + '</span></li>';
    }).join('');
  }
  $('#awards').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open, b); });
  (function () {
    const b = $('#awMore'); if (!b) return;
    const label = (open) => { b.textContent = t(open ? 'about.fewer' : 'about.all', { n: S.awards.length }); b.setAttribute('aria-expanded', String(open)); };
    label(false);
    b.hidden = S.awards.length <= AW_SHOW;
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      $$('#awards .aw-more').forEach((r) => { r.hidden = !open; });
      label(open);
    });
  })();

  /* ---------- contact form ---------- */
  (function () {
    const f = $('#contactForm'); if (!f) return;
    // FormSubmit forwards messages to this inbox. The very first submission sends a
    // one-time activation email to the address; click it and later messages arrive directly.
    const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + S.person.email;
    const status = $('#formStatus'), btn = f.querySelector('button[type=submit]');
    const msg = $('#cf-msg'), count = $('#msgCount');
    radioGroup($('#topics'), (b) => { $('#cf-topic').value = b.dataset.topic; });
    msg.addEventListener('input', () => { count.textContent = msg.value.length + ' / ' + msg.maxLength; });
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function setErr(input, text) {
      const field = input.closest('.field');
      let el = $('.err', field);
      field.classList.toggle('invalid', !!text);
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (text) {
        if (!el) { el = document.createElement('span'); el.className = 'err'; el.id = input.id + '-err'; field.appendChild(el); }
        el.textContent = text; input.setAttribute('aria-describedby', el.id);
      } else if (el) { el.remove(); input.removeAttribute('aria-describedby'); }
    }
    function validate() {
      const name = $('#cf-name'), email = $('#cf-email');
      const errs = [
        [name, name.value.trim() ? '' : t('form.errName')],
        [email, !email.value.trim() ? t('form.errEmail') : EMAIL_RE.test(email.value.trim()) ? '' : t('form.errEmailBad')],
        [msg, msg.value.trim().length >= 10 ? '' : t('form.errMsg')]
      ];
      errs.forEach(([i, tx]) => setErr(i, tx));
      const first = errs.find((x) => x[1]);
      if (first) first[0].focus();
      return !first;
    }
    $$('input,textarea', f).forEach((i) => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') setErr(i, ''); }));
    C.onLang(() => { if ($('.field.invalid', f)) validate(); });
    const setStatus = (tx, kind) => { status.textContent = tx; status.className = 'form-status' + (kind ? ' ' + kind : ''); };
    let sending = false;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;
      if (f.querySelector('[name="_honey"]').value) return;
      if (!validate()) { setStatus('', ''); return; }
      const data = { name: $('#cf-name').value.trim(), email: $('#cf-email').value.trim(), topic: $('#cf-topic').value, message: msg.value.trim() };
      sending = true; btn.disabled = true; btn.textContent = t('form.sending'); setStatus('', '');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: data.name, email: data.email, topic: data.topic, message: data.message, _subject: 'Portfolio: ' + data.topic + ' from ' + data.name, _replyto: data.email, _template: 'table', _honey: '' })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || String(out.success) === 'false') {
          if (/activat/i.test(out.message || '')) { setStatus(t('form.activate'), 'ok'); f.reset(); document.dispatchEvent(new CustomEvent('portfolio:contact')); return; }
          throw new Error(out.message || 'status ' + res.status);
        }
        f.reset(); count.textContent = '0 / ' + msg.maxLength;
        $$('#topics [role="radio"]').forEach((b, i) => { b.setAttribute('aria-checked', String(i === 0)); b.tabIndex = i === 0 ? 0 : -1; });
        $('#cf-topic').value = 'Internship';
        setStatus(t('form.ok', { name: data.name }), 'ok');
        document.dispatchEvent(new CustomEvent('portfolio:contact'));
      } catch (err) {
        setStatus(t('form.fail', { email: S.person.email }), 'err');
      } finally {
        sending = false; btn.disabled = false; btn.textContent = t('form.send');
      }
    });
  })();

  /* ---------- presentation mode ---------- */
  const presentBar = $('#presentBar');
  const slides = () => $$('main .slide');
  let slideIdx = 0;
  function goSlide(i) {
    const list = slides();
    slideIdx = Math.max(0, Math.min(list.length - 1, i));
    list[slideIdx].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
    $('#prPos').textContent = t('present.aria', { i: slideIdx + 1, n: list.length });
  }
  function nearestSlide() {
    const list = slides(); let best = 0, bd = Infinity;
    list.forEach((s, i) => { const r = s.getBoundingClientRect(); const d = r.top <= innerHeight / 3 && r.bottom > innerHeight / 3 ? -1 : Math.abs(r.top); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function startPresent() {
    if (document.body.classList.contains('presenting')) return;
    if (dlg.open) dlg.close();
    if (pal.open) pal.close();
    setMenu(false);
    document.body.classList.add('presenting');
    presentBar.hidden = false;
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    goSlide(nearestSlide());
    $('#prNext').focus();
  }
  function stopPresent() {
    if (!document.body.classList.contains('presenting')) return;
    document.body.classList.remove('presenting');
    presentBar.hidden = true;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    $('#presentBtn').focus();
  }
  $('#presentBtn').addEventListener('click', startPresent);
  $('#prExit').addEventListener('click', stopPresent);
  $('#prPrev').addEventListener('click', () => goSlide(nearestSlide() - 1));
  $('#prNext').addEventListener('click', () => goSlide(nearestSlide() + 1));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) stopPresent(); });
  C.onLang(() => { if (!presentBar.hidden) $('#prPos').textContent = t('present.aria', { i: slideIdx + 1, n: slides().length }); });

  /* ---------- search palette ---------- */
  const pal = $('#palette'), palInput = $('#palInput'), palList = $('#palList');
  function buildIndex() {
    const G = (k) => t('pal.g.' + k);
    const actions = [
      { g: G('actions'), t: t('pal.a.email'), s: S.person.email, run: C.copyEmail },
      { g: G('actions'), t: t('pal.a.resume'), s: S.person.resume, run: () => window.open(S.person.resume, '_blank', 'noopener') },
      { g: G('actions'), t: t('pal.a.present'), s: t('pal.a.presentS'), run: startPresent },
      { g: G('actions'), t: t('pal.a.theme'), s: t('pal.a.themeS'), run: C.toggleTheme },
      { g: G('actions'), t: 'GitHub', s: 'github.com/danghoang2605-ds-ai', run: () => window.open(S.person.github, '_blank', 'noopener') },
      { g: G('actions'), t: 'LinkedIn', s: 'linkedin.com', run: () => window.open(S.person.linkedin, '_blank', 'noopener') },
      { g: G('sections'), t: t('nav.contact'), s: t('pal.s.contact'), run: () => location.assign('#contact') },
      { g: G('sections'), t: t('nav.about'), s: t('pal.s.about'), run: () => location.assign('#about') }
    ];
    return []
      .concat(S.projects.map((p0) => { const p = C.proj(p0); return { g: G('projects'), t: p.short || p.title, s: p.context + (p.award ? ' · ' + p.award : ''), featured: p.featured, hay: [p.title, p0.title, p.summary, p0.summary, p.context, p.skills.join(' '), p.cats.map(C.cat).join(' '), p.cats.map((c) => S.categories[c]).join(' '), p.award || ''].join(' '), run: () => openProject(p.id) }; }))
      .concat(S.experience.map((e0) => { const e = C.exp(e0); return { g: G('experience'), t: e.role, s: e.org + ' · ' + e.dates, hay: [e.role, e0.role, e.org, e.place, e.points.join(' '), e0.points.join(' '), e.skills.join(' '), e.type].join(' '), run: () => showRole(e.id) }; }))
      .concat([].concat(...S.skills.map((g) => g.items)).map((s) => { const u = usesOf(s); return { g: G('skills'), t: s, s: (u.projects.length + u.roles.length) + ' ' + t('skills.uses'), hay: s, run: () => selectSkill(s, true) }; }))
      .concat(actions.map((a) => Object.assign({ hay: a.t + ' ' + a.s }, a)));
  }
  let results = [], sel = 0;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  function mark(text, q) {
    const w = norm(q).split(/\s+/)[0];
    if (!w) return esc(text);
    const i = norm(text).indexOf(w);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + w.length)) + '</mark>' + esc(text.slice(i + w.length));
  }
  function search(q) {
    const index = buildIndex();
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((x) => x.g === t('pal.g.actions') || x.featured);
    return index.map((x) => {
      const tt = norm(x.t), h = norm(x.hay || '');
      if (!terms.every((w) => h.includes(w) || tt.includes(w))) return null;
      let score = 0;
      terms.forEach((w) => { score += tt.startsWith(w) ? 6 : tt.includes(w) ? 3 : 1; });
      if (x.g === t('pal.g.skills') && tt === terms.join(' ')) score += 10;
      return { x, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 14).map((r) => r.x);
  }
  function renderPal() {
    const q = palInput.value.trim();
    results = search(q);
    sel = Math.min(sel, Math.max(0, results.length - 1));
    if (!results.length) {
      palList.innerHTML = '<li class="pal-empty">' + esc(t('pal.empty', { q })) + '</li>';
      palInput.removeAttribute('aria-activedescendant');
      return;
    }
    let html = '', last = '';
    results.forEach((r, i) => {
      if (r.g !== last) { html += '<li class="pal-group" role="presentation">' + esc(r.g) + '</li>'; last = r.g; }
      html += '<li class="pal-item" role="option" id="pal-' + i + '" data-i="' + i + '" aria-selected="' + (i === sel) + '"><span class="tx"><span class="t">' + mark(r.t, q) + '</span><span class="s">' + esc(r.s || '') + '</span></span></li>';
    });
    palList.innerHTML = html;
    palInput.setAttribute('aria-activedescendant', 'pal-' + sel);
  }
  function moveSel(d) {
    if (!results.length) return;
    sel = (sel + d + results.length) % results.length;
    $$('.pal-item', palList).forEach((li) => li.setAttribute('aria-selected', String(+li.dataset.i === sel)));
    palInput.setAttribute('aria-activedescendant', 'pal-' + sel);
    const cur = $('#pal-' + sel); if (cur) cur.scrollIntoView({ block: 'nearest' });
  }
  function runSel(i) { const r = results[i]; if (!r) return; pal.close(); setTimeout(r.run, 0); }
  function openPalette() {
    if (pal.open) return;
    if (dlg.open) dlg.close();
    setMenu(false);
    palInput.value = ''; sel = 0; renderPal();
    if (typeof pal.showModal === 'function') pal.showModal(); else pal.setAttribute('open', '');
    palInput.focus();
  }
  $('#openPalette').addEventListener('click', openPalette);
  palInput.addEventListener('input', () => { sel = 0; renderPal(); });
  palInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); runSel(sel); }
  });
  palList.addEventListener('click', (e) => { const li = e.target.closest('.pal-item'); if (li) runSel(+li.dataset.i); });
  palList.addEventListener('mousemove', (e) => { const li = e.target.closest('.pal-item'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; moveSel(0); } });
  pal.addEventListener('click', (e) => { if (e.target === pal) pal.close(); });

  /* ---------- keyboard ---------- */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $('#openPalette').setAttribute('aria-keyshortcuts', isMac ? 'Meta+K /' : 'Control+K /');
  document.addEventListener('keydown', (e) => {
    const typing = e.target.closest && e.target.closest('input,textarea,[contenteditable="true"]');
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if (pal.open) pal.close(); else openPalette(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const presenting = document.body.classList.contains('presenting');
    if (presenting && !dlg.open && !pal.open) {
      if (e.key === ' ' && e.target.closest('button,a,summary')) return; // let Space activate the focused control
      if (e.target.closest('[role="radio"]')) return;
      const cur = slides()[nearestSlide()].getBoundingClientRect();
      if (e.key === 'ArrowRight') { e.preventDefault(); goSlide(nearestSlide() + 1); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goSlide(nearestSlide() - 1); return; }
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        // long section: scroll through it first, then move on
        if (cur.bottom > innerHeight + 40) scrollBy({ top: innerHeight * 0.8, behavior: REDUCE ? 'auto' : 'smooth' });
        else goSlide(nearestSlide() + 1);
        return;
      }
      if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        if (cur.top < -40) scrollBy({ top: -innerHeight * 0.8, behavior: REDUCE ? 'auto' : 'smooth' });
        else goSlide(nearestSlide() - 1);
        return;
      }
      if (e.key === 'Escape') { stopPresent(); return; }
    }
    if (dlg.open || pal.open || (pv && pv.open)) return;
    if (e.key === '/') { e.preventDefault(); openPalette(); }
    else if (e.key === 't' || e.key === 'T') { C.toggleTheme(); C.toast(t('toast.theme', { t: document.documentElement.dataset.theme })); }
    else if (e.key === 'p' || e.key === 'P') { if (presenting) stopPresent(); else startPresent(); }
  });

  /* ---------- photo logbook ---------- */
  const pv = $('#photoDialog'), pvImg = $('#pvImg');
  const G = S.gallery || [];
  let pvAt = -1, pvFrom = null;
  const galSrc = (g) => 'assets/img/gallery/' + g.src + '.webp';
  function renderGallery() {
    const ul = $('#gallery-list'); if (!ul) return;
    ul.innerHTML = G.map((g, i) => '<li class="gal-item rv"' + (g.fp ? ' style="--fp:' + esc(g.fp) + '"' : '') + '><button type="button" class="gal-btn" data-i="' + i + '" aria-label="' + esc(t('gal.open', { n: i + 1, total: G.length }) + ': ' + g.cap) + '">' +
      '<img src="' + galSrc(g) + '" alt="' + esc(g.alt) + '" width="' + g.w + '" height="' + g.h + '" loading="lazy" decoding="async"></button>' +
      '<p class="gal-cap"><span class="gal-no">' + String(i + 1).padStart(2, '0') + '</span><span>' + (g.tag ? '<span class="gal-tag">' + esc(g.tag) + '</span>' : '') + esc(g.cap) + '</span></p></li>').join('');
  }
  function showPhoto(i) {
    pvAt = (i + G.length) % G.length;
    const g = G[pvAt];
    pvImg.src = galSrc(g); pvImg.alt = g.alt; pvImg.width = g.w; pvImg.height = g.h;
    $('#pvCap').textContent = g.cap;
    $('#pvPos').textContent = t('gal.pos', { n: pvAt + 1, total: G.length });
    const nx = new Image(); nx.src = galSrc(G[(pvAt + 1) % G.length]);
  }
  function openPhoto(i, from) {
    if (!pv) return;
    pvFrom = from || document.activeElement;
    showPhoto(i);
    if (!pv.open) { if (typeof pv.showModal === 'function') pv.showModal(); else pv.setAttribute('open', ''); document.body.style.overflow = 'hidden'; }
    $('#pvClose').focus();
  }
  if (pv) {
    $('#gallery-list').addEventListener('click', (e) => { const b = e.target.closest('.gal-btn'); if (b) openPhoto(+b.dataset.i, b); });
    $('#pvPrev').addEventListener('click', () => showPhoto(pvAt - 1));
    $('#pvNext').addEventListener('click', () => showPhoto(pvAt + 1));
    $('#pvClose').addEventListener('click', () => pv.close());
    pv.addEventListener('click', (e) => { if (e.target === pv) pv.close(); });
    pv.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showPhoto(pvAt - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); showPhoto(pvAt + 1); }
    });
    let sx = null, sy = 0;
    pv.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    pv.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showPhoto(pvAt + (dx < 0 ? 1 : -1));
    });
    pv.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (pvFrom && document.contains(pvFrom)) pvFrom.focus();
    });
  }

  /* ---------- render + language ---------- */
  function renderAll() {
    renderNumbers(); renderProjects(); renderExperience(); renderSkills(); renderAbout(); renderGallery();
    if (current && dlg.open) renderProject(current);
  }
  renderAll();
  requestAnimationFrame(layoutTrack);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutTrack);
  C.onLang(() => { renderAll(); requestAnimationFrame(layoutTrack); if (pal.open) renderPal(); });
  routeHash();
})();
