/* Shared by index.html and case.html: interface text, theme, toast, clipboard, helpers. */
(function () {
  'use strict';
  const S = window.SITE, I = window.I18N;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- interface text (i18n.js) ---------- */
  function t(key, vars) {
    let s = I.ui[key];
    if (s == null) { console.warn('missing text key', key); s = key; }
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  }
  function applyStatic(root) {
    $$('[data-i18n]', root).forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]', root).forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
  }

  /* ---------- toast + clipboard ---------- */
  let toastT;
  function toast(msg) {
    const el = $('#toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }
  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      toast(ok ? okMsg : t('toast.fail', { text }));
    }
  }
  const copyEmail = () => copyText(S.person.email, t('toast.email', { email: S.person.email }));

  /* ---------- theme: night (dark) or dusk (light) ---------- */
  function applyTheme(th, save) {
    document.documentElement.dataset.theme = th;
    const b = $('#themeBtn');
    if (b) { const k = th === 'dark' ? 'nav.toLight' : 'nav.toDark'; b.setAttribute('aria-label', t(k)); b.setAttribute('title', t(k)); }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = th === 'dark' ? '#070b12' : '#1d2a4a';
    if (save) store.set('theme', th);
  }
  const toggleTheme = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);

  function init() {
    applyStatic();
    applyTheme(document.documentElement.dataset.theme || 'dark', false);
    if ($('#themeBtn')) $('#themeBtn').addEventListener('click', toggleTheme);
    $$('[data-copy-email]').forEach((b) => b.addEventListener('click', copyEmail));
  }

  /* The site used to switch languages; modules still register re-render hooks here.
     With one language nothing triggers them, so this only keeps their call sites valid. */
  const onLang = () => {};
  const same = (x) => x;

  /* A small process diagram drawn from a project's `flow` field (data.js).
     Used where no honest screenshot exists, e.g. client work under NDA. */
  function flow(p, decorative) {
    if (!p.flow) return '';
    const label = p.flow.map((r) => r.label + ': ' + r.nodes.map((n) => n[0] + ' (' + n[1] + ')').join(', then ')).join('. ');
    return '<div class="flow"' + (decorative ? ' aria-hidden="true"' : ' role="img" aria-label="' + esc(label) + '"') + '>' +
      p.flow.map((r) => '<div class="flow-row"><span class="flow-k">' + esc(r.label) + '</span><ol>' +
        r.nodes.map((n) => '<li><b>' + esc(n[0]) + '</b><small>' + esc(n[1]) + '</small></li>').join('') + '</ol></div>').join('') +
      '</div>';
  }

  window.Core = {
    $, $$, esc, store, REDUCE, t, applyStatic, onLang, lang: 'en',
    proj: same, exp: same, num: same, award: same, lead: same,
    cat: (c) => S.categories[c], group: (g) => g.group,
    toast, copyText, copyEmail, toggleTheme, init, flow
  };
})();
