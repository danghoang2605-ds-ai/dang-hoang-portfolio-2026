/* Shared by index.html and case.html: language, theme, toast, clipboard, helpers. */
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

  /* ---------- language ---------- */
  const param = new URLSearchParams(location.search).get('lang');
  let lang = (param === 'vi' || param === 'en') ? param
    : store.get('lang') || ((navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en');
  if (lang !== 'vi' && lang !== 'en') lang = 'en';

  function t(key, vars) {
    let s = (I.ui[lang] && I.ui[lang][key]) || I.ui.en[key];
    if (s == null) { console.warn('missing i18n key', key); s = key; }
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  }
  const ov = () => (lang === 'vi' ? I.vi : null);

  /* content in the current language, falling back to English field by field */
  function proj(p) {
    const o = ov() && I.vi.projects[p.id];
    if (!o) return p;
    const out = Object.assign({}, p, o);
    if (p.results) out.results = p.results.map((r, i) => { const v = o.results && o.results[i]; return Array.isArray(v) ? v : [r[0], v || r[1]]; });
    return out;
  }
  function exp(e) {
    const o = ov() && I.vi.experience[e.id];
    return o ? Object.assign({}, e, o) : e;
  }
  const cat = (c) => (ov() && I.vi.categories[c]) || S.categories[c];
  const num = (x, i) => Object.assign({}, x, ov() ? { label: I.vi.numbers[i] || x.label, n: (I.vi.numbersN && I.vi.numbersN[i]) || x.n } : {});
  const award = (a, i) => (ov() && I.vi.awards[i]) ? Object.assign({}, a, { t: I.vi.awards[i][0], s: I.vi.awards[i][1] }) : a;
  const lead = (l, i) => { const v = ov() && I.vi.leadership[i]; return v ? { role: v[0], org: v[1], dates: v[2], note: v[3] } : l; };
  const group = (g, i) => (ov() && I.vi.skillGroups[i]) || g.group;

  function applyStatic(root) {
    document.documentElement.lang = lang;
    const lb = document.getElementById('langBtn'); if (lb) lb.lang = lang === 'en' ? 'vi' : 'en';
    $$('[data-i18n]', root).forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]', root).forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
  }

  const langListeners = [];
  function setLang(l) {
    lang = l;
    store.set('lang', l);
    if (new URLSearchParams(location.search).has('lang')) {
      const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u);
    }
    applyStatic();
    langListeners.forEach((fn) => fn(l));
  }
  const toggleLang = () => setLang(lang === 'en' ? 'vi' : 'en');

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

  /* ---------- theme ---------- */
  function applyTheme(th, save) {
    document.documentElement.dataset.theme = th;
    const b = $('#themeBtn');
    if (b) b.setAttribute('aria-label', t(th === 'dark' ? 'nav.toLight' : 'nav.toDark'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = th === 'dark' ? '#0b100f' : '#f2f6f2';
    if (save) store.set('theme', th);
  }
  const toggleTheme = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);

  function init() {
    applyStatic();
    applyTheme(document.documentElement.dataset.theme || 'dark', false);
    $('#themeBtn') && $('#themeBtn').addEventListener('click', toggleTheme);
    $('#langBtn') && $('#langBtn').addEventListener('click', toggleLang);
    $$('[data-copy-email]').forEach((b) => b.addEventListener('click', copyEmail));
    onLang(() => applyTheme(document.documentElement.dataset.theme, false));
  }
  function onLang(fn) { langListeners.push(fn); }

  window.Core = {
    $, $$, esc, store, REDUCE, t, proj, exp, cat, num, award, lead, group,
    get lang() { return lang; }, setLang, toggleLang, onLang, applyStatic,
    toast, copyText, copyEmail, toggleTheme, init
  };
})();
