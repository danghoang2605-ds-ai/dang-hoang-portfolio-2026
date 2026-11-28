/* The lighthouse keeper: a docked guide that follows the visitor, plus the buoy hunt.
   Buoys 1-5 are hidden in sections; buoy 6 is lit by making contact (sending a message
   or copying the email). Progress is a per-browser convenience in localStorage. */
(function () {
  'use strict';
  const C = window.Core;
  if (!C) return;
  const { $, $$, t, store, REDUCE } = C;
  const TOTAL = 6;
  const btn = $('#keeperBtn'), panel = $('#keeperPanel'), say = $('#keeperSay');
  const row = $('#buoyRow'), countEl = $('#buoyCount'), badge = $('#keeperBadge'), actions = $('#keeperActions');
  if (!btn || !panel) return;

  let lit = new Set();
  try { (JSON.parse(store.get('buoys') || '[]') || []).forEach((n) => { if (n >= 1 && n <= TOTAL) lit.add(+n); }); } catch (e) { lit = new Set(); }
  const save = () => store.set('buoys', JSON.stringify([...lit]));

  /* ---------- speech ---------- */
  let lastKey = 'keeper.hello';
  function speak(key, vars, pulse) {
    lastKey = key;
    say.textContent = t(key, vars);
    if (pulse && panel.hidden) { btn.classList.remove('ping'); void btn.offsetWidth; btn.classList.add('ping'); }
  }

  /* ---------- buoys ---------- */
  function render() {
    const n = lit.size;
    countEl.textContent = n + '/' + TOTAL;
    badge.textContent = n + '/' + TOTAL;
    btn.classList.toggle('done', n === TOTAL);
    row.innerHTML = Array.from({ length: TOTAL }, (_, i) => {
      const on = lit.has(i + 1);
      return '<li class="' + (on ? 'on' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#sym-buoy"/></svg><span class="sr">' +
        t(on ? 'keeper.buoyOn' : 'keeper.buoyOff', { n: i + 1 }) + '</span></li>';
    }).join('');
    $$('.buoy[data-buoy]').forEach((b) => {
      const on = lit.has(+b.dataset.buoy);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', t(on ? 'buoy.lit' : 'buoy.aria'));
    });
    document.body.classList.toggle('all-lit', n === TOTAL);
    renderActions();
  }
  function earn(n) {
    if (lit.has(n)) return false;
    lit.add(n); save(); render();
    if (lit.size === TOTAL) { reward(); return true; }
    speak(n === 6 ? 'keeper.contactLit' : 'keeper.lit', { n: lit.size, t: TOTAL }, true);
    C.toast(t('keeper.toast', { n: lit.size, t: TOTAL }));
    return true;
  }
  function reward() {
    speak('keeper.reward', null, true);
    C.toast(t('keeper.rewardToast'));
    if (window.ChartHero) window.ChartHero.light();
    openPanel();
  }
  $$('.buoy[data-buoy]').forEach((b) => {
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#sym-buoy"/></svg>';
    b.addEventListener('click', () => {
      if (!earn(+b.dataset.buoy)) speak('keeper.already');
      b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
    });
  });

  /* contact lights buoy 6 */
  document.addEventListener('portfolio:contact', () => earn(6));
  $$('[data-copy-email]').forEach((b) => b.addEventListener('click', () => earn(6)));

  /* ---------- panel ---------- */
  function openPanel() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.remove('ping');
  }
  function closePanel(focus) {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus();
  }
  btn.addEventListener('click', () => { if (panel.hidden) { openPanel(); store.set('keeperSeen', '1'); } else closePanel(); });
  $('#keeperClose').addEventListener('click', () => closePanel(true));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden && (document.getElementById('keeper').contains(document.activeElement) || document.activeElement === document.body)) closePanel(true); });

  /* tour: section by section */
  const STOPS = ['top', 'numbers', 'work', 'experience', 'about', 'skills', 'contact'];
  let stop = -1;
  function tour() {
    stop = (stop + 1) % STOPS.length;
    const el = document.getElementById(STOPS[stop]);
    if (el) el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
    speak('keeper.s.' + STOPS[stop]);
    renderActions();
  }
  function hint() {
    const next = $$('.buoy[data-buoy]').find((b) => !lit.has(+b.dataset.buoy));
    if (!next) { speak(lit.has(6) ? 'keeper.reward' : 'keeper.hintContact'); if (!lit.has(6)) document.getElementById('contact').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' }); return; }
    next.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' });
    next.classList.remove('hint'); void next.offsetWidth; next.classList.add('hint');
    speak('keeper.hint');
  }
  function renderActions() {
    const done = lit.size === TOTAL;
    actions.innerHTML =
      '<button class="btn sm primary" type="button" data-k="tour">' + C.esc(t(stop < 0 ? 'keeper.tour' : 'keeper.next')) + '</button>' +
      '<button class="btn sm" type="button" data-k="hint">' + C.esc(t('keeper.hintBtn')) + '</button>' +
      '<button class="btn sm" type="button" data-k="search">' + C.esc(t('nav.search')) + '</button>' +
      (done ? '<a class="btn sm" href="mailto:' + C.esc(window.SITE.person.email) + '?subject=' + encodeURIComponent(t('keeper.mailSubject')) + '">' + C.esc(t('keeper.mailBtn')) + '</a>' : '');
  }
  actions.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    if (b.dataset.k === 'tour') tour();
    if (b.dataset.k === 'hint') hint();
    if (b.dataset.k === 'search') { closePanel(); document.getElementById('openPalette').click(); }
  });

  /* section-aware remarks while the panel is open */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      // passing remarks never overwrite news (a lit buoy, the reward)
      es.forEach((en) => { if (en.isIntersecting && !panel.hidden && stop < 0 && /^keeper\.(s\.|hello)/.test(lastKey)) speak('keeper.s.' + en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    STOPS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* first visit: a single nudge, never a pop-up */
  if (!store.get('keeperSeen') && !REDUCE) setTimeout(() => { if (panel.hidden) btn.classList.add('ping'); }, 2500);

  C.onLang(() => { say.textContent = t(lastKey, { n: lit.size, t: TOTAL }); render(); });
  speak(lit.size === TOTAL ? 'keeper.reward' : 'keeper.hello');
  render();
  if (lit.size === TOTAL && window.ChartHero) window.ChartHero.light();
  window.Keeper = { earn, reset() { lit.clear(); save(); render(); document.body.classList.remove('all-lit'); } };
})();
