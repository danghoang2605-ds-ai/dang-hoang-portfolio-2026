/* Portfolio behavior. Content lives in data.js (window.SITE). */
(function () {
  'use strict';
  const S = window.SITE;
  if (!S) return;
  document.documentElement.classList.add('js');

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    award: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>'
  };
  const projById = Object.fromEntries(S.projects.map((p) => [p.id, p]));
  const expById = Object.fromEntries(S.experience.map((e) => [e.id, e]));

  /* ---------- toast ---------- */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch (e) {
      // Clipboard can be blocked (http, old browsers). Fall back to a hidden textarea.
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      toast(ok ? okMsg : 'Copy failed. ' + text);
    }
  }
  const copyEmail = () => copyText(S.person.email, 'Email copied: ' + S.person.email);
  $$('[data-copy-email]').forEach((b) => b.addEventListener('click', copyEmail));

  /* ---------- theme ---------- */
  const themeBtn = $('#themeBtn');
  function applyTheme(t, save) {
    document.documentElement.dataset.theme = t;
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#0b1020' : '#f5f3ee';
    if (save) store.set('theme', t);
  }
  const toggleTheme = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  applyTheme(document.documentElement.dataset.theme || 'dark', false);
  themeBtn.addEventListener('click', toggleTheme);

  /* ---------- radio groups (arrow keys + click) ---------- */
  function radioGroup(root, onChange) {
    const btns = $$('[role="radio"]', root);
    function select(b, focus) {
      btns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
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
        if (j > -1) { e.preventDefault(); select(btns[j], true); }
      });
    });
  }

  /* ---------- nav: scrolled state, scroll-spy, mobile menu ---------- */
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  const menu = $('#mobileMenu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !nav.contains(e.target)) setMenu(false);
  });

  const spyLinks = $$('.nav-links a');
  const spyTargets = spyLinks.map((a) => $(a.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target, en.isIntersecting));
      let idx = -1;
      spyTargets.forEach((t, i) => { if (seen.get(t)) idx = idx === -1 ? i : idx; });
      spyLinks.forEach((a, i) => {
        a.classList.toggle('active', i === idx);
        if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    spyTargets.forEach((t) => t && io.observe(t));
  }
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- lighthouse beam follows the pointer ---------- */
  (function () {
    const lh = $('#lighthouse');
    if (!lh || REDUCE) return;
    const fine = matchMedia('(pointer: fine)').matches;
    if (!fine) { lh.classList.add('sweep'); return; }
    let idle;
    const goIdle = () => { lh.classList.add('sweep'); };
    goIdle();
    addEventListener('pointermove', (e) => {
      const r = lh.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      lh.classList.remove('sweep');
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.31;
      // tilt the beam toward the pointer, clamped so it stays a beam
      let deg = Math.atan2(e.clientY - cy, Math.abs(e.clientX - cx) + 1) * 180 / Math.PI;
      if (e.clientX < cx) deg = -deg;
      deg = Math.max(-16, Math.min(16, deg));
      lh.style.setProperty('--beam', deg.toFixed(1) + 'deg');
      clearTimeout(idle);
      idle = setTimeout(() => { lh.style.setProperty('--beam', '0deg'); setTimeout(goIdle, 900); }, 3000);
    }, { passive: true });
  })();

  /* ---------- numbers ---------- */
  $('#numList').innerHTML = S.numbers.map((x, i) => {
    const target = x.ref.startsWith('exp:') ? expById[x.ref.slice(4)] : projById[x.ref];
    const name = target ? (target.short || target.title || target.org) : '';
    return '<li><button class="num-btn" type="button" data-i="' + i + '" aria-label="' + esc(x.n + ' ' + x.label + '. Open ' + name) + '">' +
      '<span class="n">' + esc(x.n) + '</span><span class="l">' + esc(x.label) + '</span>' +
      '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></li>';
  }).join('');
  $('#numList').addEventListener('click', (e) => {
    const b = e.target.closest('.num-btn'); if (!b) return;
    goRef(S.numbers[+b.dataset.i].ref, b);
  });
  function goRef(ref, from) {
    if (ref.startsWith('exp:')) showRole(ref.slice(4));
    else openProject(ref, from);
  }

  /* ---------- projects ---------- */
  const grid = $('#projGrid');
  const filtersEl = $('#filters');
  let activeCat = 'all';
  let activeSkill = null;

  function projCard(p) {
    const media = p.img
      ? '<div class="proj-media"><img src="assets/img/' + esc(p.img) + '.webp" alt="" loading="lazy" decoding="async" width="1400" height="788"></div>'
      : '<div class="proj-media ph" aria-hidden="true"><span>' + esc(p.short || p.title) + '<small>' + esc(p.context) + '</small></span></div>';
    const badge = p.award ? '<span class="badge">' + ICON.award + esc(p.award) + '</span>'
      : p.wip ? '<span class="badge wip">In progress</span>' : '';
    return '<article class="proj' + (p.featured ? ' featured' : '') + '" data-id="' + esc(p.id) + '">' +
      '<button class="proj-open" type="button" aria-haspopup="dialog">' + media +
      '<div class="proj-body">' +
      '<div class="proj-meta"><span>' + esc(p.context) + '</span>' + (p.dates ? '<span>' + esc(p.dates) + '</span>' : '') + badge + '</div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p>' + esc(p.summary) + '</p>' +
      '<div class="tags">' + p.skills.map((s) => '<span class="tag" data-skill="' + esc(s) + '">' + esc(s) + '</span>').join('') + '</div>' +
      '<span class="more">Details ' + ICON.arrow + '</span>' +
      '</div></button></article>';
  }
  grid.innerHTML = S.projects.map(projCard).join('');
  $$('.proj-media img', grid).forEach((img) => img.addEventListener('error', () => {
    const p = projById[img.closest('.proj').dataset.id];
    const m = img.parentElement; m.classList.add('ph');
    m.innerHTML = '<span>' + esc(p.short || p.title) + '<small>' + esc(p.context) + '</small></span>';
  }));
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.proj'); if (card) openProject(card.dataset.id, card.querySelector('.proj-open'));
  });

  const cats = ['all'].concat(Object.keys(S.categories));
  filtersEl.innerHTML = cats.map((c) => {
    const n = c === 'all' ? S.projects.length : S.projects.filter((p) => p.cats.includes(c)).length;
    return '<button class="chip" type="button" data-cat="' + c + '" aria-pressed="' + (c === 'all') + '">' +
      esc(c === 'all' ? 'All' : S.categories[c]) + ' <span class="c">' + n + '</span></button>';
  }).join('');
  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    activeCat = b.dataset.cat;
    $$('.chip', filtersEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyProjectFilter();
  });
  function visibleProjects() {
    return S.projects.filter((p) => activeCat === 'all' || p.cats.includes(activeCat));
  }
  function applyProjectFilter() {
    const vis = new Set(visibleProjects().map((p) => p.id));
    $$('.proj', grid).forEach((c) => c.classList.toggle('dim', !vis.has(c.dataset.id)));
    const label = activeCat === 'all' ? 'all areas' : S.categories[activeCat];
    $('#workCount').textContent = 'Showing ' + vis.size + ' of ' + S.projects.length + (activeCat === 'all' ? '' : ' · ' + label);
  }
  applyProjectFilter();

  /* ---------- project dialog ---------- */
  const dlg = $('#projDialog');
  const pdBody = $('#pdBody');
  let current = null;
  let returnFocus = null;

  function renderProject(p) {
    const order = visibleProjects().some((x) => x.id === p.id) ? visibleProjects() : S.projects;
    const i = order.findIndex((x) => x.id === p.id);
    $('#pdPos').textContent = (i + 1) + ' of ' + order.length;
    const links = p.links.map((l) => {
      const ext = /^https?:/.test(l[1]) || /\.pdf$/i.test(l[1]);
      return '<a class="btn sm" href="' + esc(l[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + '</a>';
    }).join('');
    const role = S.experience.find((e) => e.project === p.id);
    pdBody.innerHTML =
      (p.img ? '<div class="pd-media"><img src="assets/img/' + esc(p.img) + '.webp" alt="' + esc(p.title + ' screenshot') + '" width="1400" height="788"></div>' : '') +
      '<div class="pd">' +
      '<div class="proj-meta"><span>' + esc(p.context) + '</span>' + (p.dates ? '<span>' + esc(p.dates) + '</span>' : '') +
      (p.award ? '<span class="badge">' + ICON.award + esc(p.award) + '</span>' : '') + '</div>' +
      '<h3 id="pdTitle">' + esc(p.title) + '</h3>' +
      '<p class="intro">' + esc(p.body) + '</p>' +
      '<ul>' + p.points.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<div class="tags" aria-label="Tools used">' + p.skills.map((s) => '<button type="button" class="tag" data-skill="' + esc(s) + '" title="See everything that used ' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' +
      '<div class="pd-links">' + links +
      (role ? '<button class="btn sm" type="button" data-role="' + esc(role.id) + '">See the role</button>' : '') +
      (!links ? '<a class="btn sm" href="mailto:' + esc(S.person.email) + '?subject=' + encodeURIComponent('About ' + (p.short || p.title)) + '">Ask me about it</a>' : '') +
      '</div></div>';
    $('.pd-media img', pdBody)?.addEventListener('error', function () { this.parentElement.remove(); });
    dlg.scrollTop = 0; $('.sheet-in', dlg).scrollTop = 0;
  }
  function openProject(id, from) {
    const p = projById[id]; if (!p) return;
    if (!dlg.open) returnFocus = from || document.activeElement;
    current = p;
    renderProject(p);
    if (!dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    }
    $('#pdClose').focus();
    const h = '#p/' + p.id;
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function step(d) {
    if (!current) return;
    const order = visibleProjects().some((x) => x.id === current.id) ? visibleProjects() : S.projects;
    const i = order.findIndex((x) => x.id === current.id);
    openProject(order[(i + d + order.length) % order.length].id);
  }
  function closeProject() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', () => {
    document.body.style.overflow = '';
    current = null;
    if (location.hash.startsWith('#p/')) history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  });
  $('#pdClose').addEventListener('click', closeProject);
  $('#pdPrev').addEventListener('click', () => step(-1));
  $('#pdNext').addEventListener('click', () => step(1));
  $('#pdShare').addEventListener('click', () => current && copyText(location.origin + location.pathname + '#p/' + current.id, 'Link copied'));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) { closeProject(); return; } // backdrop
    const t = e.target.closest('[data-skill]');
    if (t) { returnFocus = null; closeProject(); selectSkill(t.dataset.skill, true); return; }
    const r = e.target.closest('[data-role]');
    if (r) { returnFocus = null; closeProject(); showRole(r.dataset.role); }
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.target.matches('input,textarea')) return;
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
  tlEl.innerHTML = S.experience.map((e) => {
    const org = e.url ? '<a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(e.org) + '</a>' : esc(e.org);
    return '<li class="tl' + (e.end ? '' : ' now') + '" id="role-' + esc(e.id) + '" data-type="' + esc(e.type) + '" tabindex="-1">' +
      '<div class="tl-top"><div><span class="tl-role">' + esc(e.role) + '</span> <span class="tl-org">· ' + org + '</span></div>' +
      '<span class="tl-date">' + esc(e.dates) + ' · ' + esc(e.place) + '</span></div>' +
      (e.context ? '<p class="tl-ctx">' + esc(e.context) + '</p>' : '') +
      '<ul>' + e.points.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<div class="tl-foot"><span class="type">' + (e.type === 'industry' ? 'Industry' : 'Research') + '</span>' +
      e.skills.map((s) => '<span class="tag" data-skill="' + esc(s) + '">' + esc(s) + '</span>').join('') +
      (e.project && projById[e.project] ? '<button class="btn sm" type="button" data-open="' + esc(e.project) + '">Project details</button>' : '') +
      '</div></li>';
  }).join('');
  tlEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open, b);
  });
  radioGroup($('#expFilter'), (b) => {
    const t = b.dataset.type;
    $$('.tl', tlEl).forEach((li) => { li.hidden = !(t === 'all' || li.dataset.type === t); });
  });
  function showRole(id) {
    const li = $('#role-' + id); if (!li) return;
    if (li.hidden) $('#expFilter [data-type="all"]').click();
    li.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' });
    li.focus({ preventScroll: true });
    if (!REDUCE && li.animate) li.animate([{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)' }, { background: 'transparent' }], { duration: 1600, easing: 'ease-out' });
  }

  /* ---------- skills explorer ---------- */
  function usesOf(skill) {
    return {
      projects: S.projects.filter((p) => p.skills.includes(skill)),
      roles: S.experience.filter((e) => e.skills.includes(skill))
    };
  }
  const groupsEl = $('#skillGroups');
  const resultEl = $('#skillResult');
  groupsEl.innerHTML = S.skills.map((g) =>
    '<div class="skill-group"><h3>' + esc(g.group) + '</h3><div class="skill-list">' +
    g.items.map((s) => {
      const u = usesOf(s), n = u.projects.length + u.roles.length;
      return '<button class="skill' + (n ? '' : ' zero') + '" type="button" aria-pressed="false" data-skill="' + esc(s) + '">' + esc(s) +
        (n ? ' <span class="c" aria-label="' + n + ' uses">' + n + '</span>' : '') + '</button>';
    }).join('') + '</div></div>').join('');

  function resultIdle() {
    resultEl.innerHTML = '<h3>Pick a tool</h3><p class="hint">The numbers show how many projects and roles use each one. Pick one to list them and highlight them on the page.</p>';
  }
  function selectSkill(skill, scroll) {
    if (activeSkill === skill && !scroll) skill = null; // toggle off
    activeSkill = skill;
    $$('.skill', groupsEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.skill === skill)));
    $$('.tag[data-skill]').forEach((t) => t.classList.toggle('hit', !!skill && t.dataset.skill === skill));
    if (!skill) { resultIdle(); return; }
    const u = usesOf(skill);
    const total = u.projects.length + u.roles.length;
    resultEl.innerHTML = '<h3>' + esc(skill) + '</h3>' +
      '<p class="hint">' + (total
        ? 'Used in ' + u.projects.length + ' project' + (u.projects.length === 1 ? '' : 's') + ' and ' + u.roles.length + ' role' + (u.roles.length === 1 ? '' : 's') + '.'
        : 'Nothing on this page is tagged with it yet.') + '</p>' +
      (total ? '<div class="sr-list">' +
        u.projects.map((p) => '<button type="button" data-open="' + esc(p.id) + '"><span class="t">' + esc(p.short || p.title) + '</span><span class="s">Project · ' + esc(p.context) + '</span></button>').join('') +
        u.roles.map((e) => '<button type="button" data-role="' + esc(e.id) + '"><span class="t">' + esc(e.role) + '</span><span class="s">Role · ' + esc(e.org) + '</span></button>').join('') +
        '</div>' : '') +
      '<p style="margin-top:14px"><button class="btn sm" type="button" data-clear>Clear</button></p>';
    if (scroll) $('#skills').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
  }
  groupsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.skill'); if (!b) return;
    selectSkill(b.dataset.skill);
    // on one-column layouts the result sits above the chips; bring it into view
    if (innerWidth <= 860 && activeSkill) resultEl.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
  });
  resultEl.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]'); if (o) { openProject(o.dataset.open, o); return; }
    const r = e.target.closest('[data-role]'); if (r) { showRole(r.dataset.role); return; }
    if (e.target.closest('[data-clear]')) { const prev = $('.skill[aria-pressed="true"]', groupsEl); selectSkill(null); prev && prev.focus(); }
  });
  resultIdle();

  /* ---------- awards + leadership ---------- */
  $('#awards').innerHTML = S.awards.map((a) =>
    '<li>' + ICON.award + '<div><div class="t">' + esc(a.t) + '</div><div class="s">' + esc(a.s) +
    (a.ref ? ' · <button type="button" data-open="' + esc(a.ref) + '">see project</button>' : '') + '</div></div></li>').join('');
  $('#awards').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open, b); });
  $('#leadership').innerHTML = S.leadership.map((l) =>
    '<li><span class="r">' + esc(l.role) + '</span><span class="d">' + esc(l.dates) + '</span><span class="o">' + esc(l.org) + '</span><span class="n">' + esc(l.note) + '</span></li>').join('');

  /* ---------- contact form ---------- */
  (function () {
    const f = $('#contactForm'); if (!f) return;
    // To receive messages directly, paste a Formspree/Web3Forms endpoint here.
    // While empty, the form opens the visitor's email app with the message filled in.
    const FORM_ENDPOINT = '';
    const status = $('#formStatus');
    const btn = f.querySelector('button[type=submit]');
    const msg = $('#cf-msg');
    const count = $('#msgCount');
    radioGroup($('#topics'), (b) => { $('#cf-topic').value = b.dataset.topic; });
    $$('#topics button').forEach((b) => b.classList.add('chip'));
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
        [name, name.value.trim() ? '' : 'Add your name so I know who to reply to.'],
        [email, !email.value.trim() ? 'Add an email address for the reply.' : EMAIL_RE.test(email.value.trim()) ? '' : 'That email address looks incomplete.'],
        [msg, msg.value.trim().length >= 10 ? '' : 'Write at least a sentence (10+ characters).']
      ];
      errs.forEach(([i, t]) => setErr(i, t));
      const first = errs.find((x) => x[1]);
      if (first) first[0].focus();
      return !first;
    }
    $$('input,textarea', f).forEach((i) => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') setErr(i, ''); }));
    function setStatus(t, kind) { status.textContent = t; status.className = 'form-status' + (kind ? ' ' + kind : ''); }
    let sending = false;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;
      if (f.querySelector('[name="_gotcha"]').value) return; // bot
      if (!validate()) { setStatus('', ''); return; }
      const data = { name: $('#cf-name').value.trim(), email: $('#cf-email').value.trim(), topic: $('#cf-topic').value, message: msg.value.trim() };
      if (!FORM_ENDPOINT) {
        const subject = encodeURIComponent(data.topic + ' – from ' + data.name);
        const body = encodeURIComponent(data.message + '\n\n' + data.name + ' (' + data.email + ')');
        location.href = 'mailto:' + S.person.email + '?subject=' + subject + '&body=' + body;
        setStatus('Your email app should open with the message ready to send. If nothing happens, email ' + S.person.email + '.', 'ok');
        return;
      }
      sending = true; btn.disabled = true; btn.textContent = 'Sending…'; setStatus('', '');
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('status ' + res.status);
        f.reset(); count.textContent = '0 / ' + msg.maxLength;
        setStatus('Thanks, ' + data.name + '. Message sent. I usually reply within two days.', 'ok');
      } catch (err) {
        setStatus('The message did not send. Please email ' + S.person.email + ' directly.', 'err');
      } finally {
        sending = false; btn.disabled = false; btn.textContent = 'Send message';
      }
    });
  })();

  /* ---------- search palette ---------- */
  const pal = $('#palette');
  const palInput = $('#palInput');
  const palList = $('#palList');
  const ACTIONS = [
    { g: 'Actions', t: 'Copy email address', s: S.person.email, run: copyEmail },
    { g: 'Actions', t: 'Open resume (PDF)', s: S.person.resume, run: () => window.open(S.person.resume, '_blank', 'noopener') },
    { g: 'Actions', t: 'Switch theme', s: 'Light or dark', run: toggleTheme },
    { g: 'Actions', t: 'GitHub profile', s: 'github.com/danghoang2605-ds-ai', run: () => window.open(S.person.github, '_blank', 'noopener') },
    { g: 'Actions', t: 'LinkedIn profile', s: 'linkedin.com', run: () => window.open(S.person.linkedin, '_blank', 'noopener') },
    { g: 'Sections', t: 'Contact', s: 'Send a message', run: () => location.assign('#contact') },
    { g: 'Sections', t: 'About', s: 'Education, awards, leadership', run: () => location.assign('#about') }
  ];
  const INDEX = []
    .concat(S.projects.map((p) => ({ g: 'Projects', t: p.short || p.title, s: p.context + (p.award ? ' · ' + p.award : ''), hay: [p.title, p.summary, p.context, p.skills.join(' '), p.cats.map((c) => S.categories[c]).join(' '), p.award || ''].join(' '), run: () => openProject(p.id) })))
    .concat(S.experience.map((e) => ({ g: 'Experience', t: e.role, s: e.org + ' · ' + e.dates, hay: [e.role, e.org, e.place, e.points.join(' '), e.skills.join(' '), e.type].join(' '), run: () => showRole(e.id) })))
    .concat([].concat(...S.skills.map((g) => g.items)).map((s) => ({ g: 'Skills', t: s, s: (() => { const u = usesOf(s); return u.projects.length + u.roles.length + ' uses'; })(), hay: s, run: () => selectSkill(s, true) })))
    .concat(ACTIONS.map((a) => Object.assign({ hay: a.t + ' ' + a.s }, a)));

  let results = [];
  let sel = 0;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function mark(text, q) {
    if (!q) return esc(text);
    const i = norm(text).indexOf(norm(q.split(/\s+/)[0]));
    if (i < 0) return esc(text);
    const len = q.split(/\s+/)[0].length;
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + len)) + '</mark>' + esc(text.slice(i + len));
  }
  function search(q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) {
      return INDEX.filter((x) => x.g === 'Actions' || (x.g === 'Projects' && S.projects.find((p) => (p.short || p.title) === x.t && p.featured)));
    }
    return INDEX.map((x) => {
      const t = norm(x.t), h = norm(x.hay || '');
      if (!terms.every((w) => h.includes(w) || t.includes(w))) return null;
      let score = 0;
      terms.forEach((w) => { if (t.startsWith(w)) score += 6; else if (t.includes(w)) score += 3; else score += 1; });
      if (x.g === 'Skills' && t === terms.join(' ')) score += 10;
      return { x, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 14).map((r) => r.x);
  }
  function renderPal() {
    const q = palInput.value.trim();
    results = search(q);
    sel = Math.min(sel, Math.max(0, results.length - 1));
    if (!results.length) {
      palList.innerHTML = '<li class="pal-empty">No matches for “' + esc(q) + '”. Try a tool like PyTorch, or a topic like healthcare.</li>';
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
    const cur = $('#pal-' + sel); cur && cur.scrollIntoView({ block: 'nearest' });
  }
  function runSel(i) {
    const r = results[i]; if (!r) return;
    pal.close();
    setTimeout(r.run, 0);
  }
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
  palList.addEventListener('mousemove', (e) => {
    const li = e.target.closest('.pal-item'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; moveSel(0); }
  });
  pal.addEventListener('click', (e) => { if (e.target === pal) pal.close(); });

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $('#openPalette').setAttribute('aria-keyshortcuts', isMac ? 'Meta+K /' : 'Control+K /');
  document.addEventListener('keydown', (e) => {
    const typing = e.target.closest && e.target.closest('input,textarea,[contenteditable="true"]');
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.open ? pal.close() : openPalette(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/' && !pal.open) { e.preventDefault(); openPalette(); }
    else if ((e.key === 't' || e.key === 'T') && !dlg.open) { toggleTheme(); toast('Theme: ' + document.documentElement.dataset.theme); }
  });

  /* deep link on first load */
  routeHash();
})();
