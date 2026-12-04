/* Case study page: case.html?p=<project id> */
(function () {
  'use strict';
  const S = window.SITE, C = window.Core;
  const { $, $$, esc, t } = C;
  document.documentElement.classList.add('js');
  C.init();

  const main = $('#main');
  const id = new URLSearchParams(location.search).get('p');
  const idx = S.projects.findIndex((p) => p.id === id);
  const fmt = (n, d) => new Intl.NumberFormat('en-US', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: d == null ? 0 : d }).format(n);

  /* ---------- demos ---------- */
  const demos = {
    pipeline() {
      const steps = [1, 2, 3, 4, 5];
      return {
        html: '<section class="demo" aria-labelledby="dp-t"><h2 class="demo-t" id="dp-t">' + esc(t('demo.pipe.title')) + '</h2>' +
          '<p class="demo-lead">' + esc(t('demo.pipe.lead')) + '</p>' +
          '<div class="stepper" role="tablist" aria-label="' + esc(t('demo.pipe.title')) + '">' +
          steps.map((s) => '<button type="button" role="tab" id="ps-' + s + '" aria-controls="pp" aria-selected="' + (s === 1) + '" tabindex="' + (s === 1 ? 0 : -1) + '"><span class="sn">' + s + '</span>' + esc(t('demo.pipe.s' + s)) + '</button>').join('') +
          '</div><div class="step-panel" id="pp" role="tabpanel" aria-labelledby="ps-1"><div class="step-art" id="pArt"></div><p id="pText">' + esc(t('demo.pipe.d1')) + '</p></div></section>',
        mount(root) {
          const tabs = $$('[role="tab"]', root), art = $('#pArt', root), text = $('#pText', root), panel = $('#pp', root);
          const ART = {
            1: '<svg viewBox="0 0 320 120"><path class="ln" d="M20 100h280"/><g class="fl">' + [0, 1, 2, 3].map((i) => '<rect x="' + (40 + i * 62) + '" y="58" width="56" height="36" rx="2"/>').join('') + '</g><path class="ac" d="M150 20h20M160 20v10M145 30h30l-5 6h-20z"/><path class="ln dash" d="M160 36 68 58M160 36 252 58"/></svg>',
            2: '<svg viewBox="0 0 320 120"><rect class="fl" x="40" y="14" width="240" height="92" rx="2"/><path class="mask" d="M70 80 150 40l8 6-80 40zM170 90l80-55 6 7-80 55zM120 96l40-20 4 5-40 20z"/></svg>',
            3: '<svg viewBox="0 0 320 120"><rect class="fl" x="24" y="20" width="120" height="80" rx="2"/><rect class="fl" x="176" y="20" width="120" height="80" rx="2"/><path class="mask" d="M110 50 140 64l-3 6-30-14zM180 58l30 14-3 6-30-14z"/><path class="ac dash" d="M140 66 176 66"/><circle class="dot" cx="158" cy="66" r="4"/></svg>',
            4: '<svg viewBox="0 0 320 120"><path class="mask" d="M40 74 270 40l4 18L44 92z"/><path class="ac" d="M42 83 272 49"/><path class="ln" d="M80 66v22M150 56v24M220 46v22"/></svg>',
            5: '<svg viewBox="0 0 320 120">' + [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [0, 1, 2].map((r) => { const v = [.15, .3, .55, .8, .4, .2, .65, .35, .1, .5, .9, .45, .25, .7, .3, .6, .2, .85, .5, .15, .4, .75, .3, .55][c * 3 + r]; return '<rect class="heat" x="' + (34 + c * 32) + '" y="' + (14 + r * 32) + '" width="30" height="30" rx="2" style="opacity:' + (0.12 + v * 0.88).toFixed(2) + '"/>'; }).join('')).join('') + '</svg>'
          };
          function show(tab, focus) {
            tabs.forEach((x) => { const on = x === tab; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
            const n = tab.id.split('-')[1];
            art.innerHTML = ART[n];
            text.textContent = t('demo.pipe.d' + n);
            panel.setAttribute('aria-labelledby', tab.id);
            if (focus) tab.focus();
          }
          tabs.forEach((tab, i) => {
            tab.addEventListener('click', () => show(tab));
            tab.addEventListener('keydown', (e) => {
              let j = -1;
              if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
              if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
              if (e.key === 'Home') j = 0;
              if (e.key === 'End') j = tabs.length - 1;
              if (j > -1) { e.preventDefault(); show(tabs[j], true); }
            });
          });
          show(tabs[0]);
        }
      };
    },

    frustum() {
      return {
        html: '<section class="demo" aria-labelledby="df-t"><h2 class="demo-t" id="df-t">' + esc(t('demo.frustum.title')) + '</h2>' +
          '<p class="demo-lead">' + esc(t('demo.frustum.lead')) + '</p>' +
          '<div class="fr-grid"><div class="fr-controls">' +
          '<label class="rng"><span>' + esc(t('demo.frustum.len')) + ' <output id="oL"></output></span><input id="rL" type="range" min="2" max="30" step="0.5" value="12"></label>' +
          '<label class="rng"><span>' + esc(t('demo.frustum.d1')) + ' <output id="oD1"></output></span><input id="rD1" type="range" min="10" max="90" step="1" value="45"></label>' +
          '<label class="rng"><span>' + esc(t('demo.frustum.d2')) + ' <output id="oD2"></output></span><input id="rD2" type="range" min="5" max="90" step="1" value="18"></label>' +
          '<p class="formula">' + esc(t('demo.frustum.formula')) + '</p></div>' +
          '<div class="fr-out"><svg id="frSvg" viewBox="0 0 320 130" role="img" aria-label=""></svg>' +
          '<div class="fr-num"><span class="k">' + esc(t('demo.frustum.vol')) + '</span><span class="v" id="vF" aria-live="polite"></span></div>' +
          '<div class="fr-num sub"><span class="k">' + esc(t('demo.frustum.cyl')) + '</span><span class="v" id="vC"></span></div>' +
          '</div></div></section>',
        mount(root) {
          const L = $('#rL', root), D1 = $('#rD1', root), D2 = $('#rD2', root), svg = $('#frSvg', root);
          function update() {
            if (+D2.value > +D1.value) D2.value = D1.value; // top can't be wider than the base
            const l = +L.value, d1 = +D1.value / 100, d2 = +D2.value / 100;
            const v = Math.PI * l / 12 * (d1 * d1 + d1 * d2 + d2 * d2);
            const vc = Math.PI * l * d1 * d1 / 4;
            $('#oL', root).textContent = fmt(l, 1) + ' m';
            $('#oD1', root).textContent = fmt(+D1.value, 0) + ' cm';
            $('#oD2', root).textContent = fmt(+D2.value, 0) + ' cm';
            $('#vF', root).textContent = fmt(v, 3) + ' m³';
            $('#vC', root).textContent = fmt(vc, 3) + ' m³ (+' + fmt((vc / v - 1) * 100, 0) + '% ' + t('demo.frustum.over') + ')';
            // side view, scaled to fit
            const W = 280 * (l / 30) + 20, sx = 20, cy = 65, k = 100 / 90;
            const h1 = +D1.value * k / 2, h2 = +D2.value * k / 2;
            svg.innerHTML = '<path class="cyl" d="M' + sx + ' ' + (cy - h1) + 'H' + (sx + W) + 'V' + (cy + h1) + 'H' + sx + 'Z"/>' +
              '<path class="fru" d="M' + sx + ' ' + (cy - h1) + 'L' + (sx + W) + ' ' + (cy - h2) + 'V' + (cy + h2) + 'L' + sx + ' ' + (cy + h1) + 'Z"/>' +
              '<path class="axis" d="M' + sx + ' ' + cy + 'H' + (sx + W) + '"/>';
            svg.setAttribute('aria-label', t('demo.frustum.vol') + ': ' + fmt(v, 3) + ' m³');
          }
          [L, D1, D2].forEach((r) => r.addEventListener('input', update));
          update();
        }
      };
    },

    datafest() {
      const rows = [
        { k: 'demo.df.top', v: 96, cls: 'a' },
        { k: 'demo.df.rest', v: 25, cls: 'b' }
      ];
      return {
        html: '<section class="demo" aria-labelledby="dd-t"><div class="demo-head"><h2 class="demo-t" id="dd-t">' + esc(t('demo.df.title')) + '</h2>' +
          '<button class="btn sm" type="button" id="ddToggle" aria-pressed="false">' + esc(t('demo.df.table')) + '</button></div>' +
          '<p class="demo-lead">' + esc(t('demo.df.lead')) + '</p>' +
          '<div class="bars-chart" id="ddChart">' +
          rows.map((r) => '<div class="bc-row"><span class="bc-l">' + esc(t(r.k)) + '</span>' +
            '<span class="bc-track"><span class="bc-bar ' + r.cls + '" style="--w:' + r.v + '%"></span></span><span class="bc-v">' + r.v + '%</span></div>').join('') +
          '<div class="bc-axis" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>' +
          '</div>' +
          '<table class="bc-table" id="ddTable" hidden><thead><tr><th scope="col">' + esc(t('demo.df.group')) + '</th><th scope="col">' + esc(t('demo.df.share')) + '</th></tr></thead><tbody>' +
          rows.map((r) => '<tr><td>' + esc(t(r.k)) + '</td><td>' + r.v + '%</td></tr>').join('') + '</tbody></table>' +
          '<p class="demo-note">' + esc(t('demo.df.note')) + '</p></section>',
        mount(root) {
          const chart = $('#ddChart', root), table = $('#ddTable', root), btn = $('#ddToggle', root);
          btn.addEventListener('click', () => {
            const showTable = table.hidden;
            table.hidden = !showTable; chart.hidden = showTable;
            btn.setAttribute('aria-pressed', String(showTable));
            btn.textContent = t(showTable ? 'demo.df.chart' : 'demo.df.table');
          });
          // grow bars once visible
          const grow = () => chart.classList.add('in');
          if ('IntersectionObserver' in window && !C.REDUCE) {
            const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { grow(); io.disconnect(); } }, { threshold: 0.4 });
            io.observe(chart);
          } else grow();
        }
      };
    }
  };
  const demosFor = (p) => (p.demo === 'frustum' ? ['pipeline', 'frustum'] : p.demo ? [p.demo] : []);

  /* ---------- page ---------- */
  function render() {
    if (idx < 0) {
      document.title = t('case.notFound') + ' | Dang Hoang';
      main.innerHTML = '<div class="wrap case-missing"><h1 class="sec">' + esc(t('case.notFound')) + '</h1><p><a class="btn primary" href="index.html#work">' + esc(t('case.back')) + '</a></p></div>';
      return;
    }
    const p = C.proj(S.projects[idx]);
    const next = C.proj(S.projects[(idx + 1) % S.projects.length]);
    document.title = (p.short || p.title) + ' | Dang Hoang';
    const md = $('meta[name="description"]'); if (md) md.content = p.summary;
    const links = p.links.map((l) => '<li><a href="' + esc(l[1]) + '"' + (/^https?:|\.pdf$/i.test(l[1]) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + '</a></li>').join('');
    const ds = demosFor(p).map((k) => demos[k]());
    main.innerHTML =
      '<article>' +
      '<header class="case-head wrap">' +
      '<div class="proj-meta"><span>' + esc(p.context) + '</span>' + (p.dates ? '<span>' + esc(p.dates) + '</span>' : '') +
      (p.award ? '<span class="badge"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>' + esc(p.award) + '</span>' : '') + '</div>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="lead">' + esc(p.summary) + '</p>' +
      '<dl class="case-facts">' +
      (p.role ? '<div><dt>' + esc(t('case.role')) + '</dt><dd>' + esc(p.role) + '</dd></div>' : '') +
      (p.approach ? '<div class="wide"><dt>' + esc(t('work.approach')) + '</dt><dd>' + esc(p.approach) + '</dd></div>' : '') +
      '<div><dt>' + esc(t('case.tools')) + '</dt><dd>' + p.skills.map(esc).join(', ') + '</dd></div>' +
      (links ? '<div><dt>' + esc(t('case.links')) + '</dt><dd><ul class="case-links">' + links + '</ul></dd></div>' : '') +
      '</dl>' +
      (p.results ? '<dl class="results">' + p.results.map((r) => '<div><dt>' + esc(r[1]) + '</dt><dd>' + esc(r[0]) + '</dd></div>').join('') + '</dl>' : '') +
      '</header>' +
      (p.flow && !p.img ? '<figure class="case-img case-flow wrap">' + window.Core.flow(p) + '</figure>' : '') +
      (p.img ? '<figure class="case-img wrap"><img src="assets/img/' + esc(p.img) + '.webp" alt="" width="1400" height="788">' + (p.credit ? '<figcaption><a href="' + esc(p.credit.url) + '" target="_blank" rel="noopener">' + esc(p.credit.text) + '</a></figcaption>' : '') + '</figure>' : '') +
      '<div class="wrap case-grid">' +
      '<div class="case-body">' +
      '<section><h2>' + esc(t('case.problem')) + '</h2><p>' + esc(p.body) + '</p></section>' +
      '<section><h2>' + esc(t('case.built')) + '</h2><ul class="case-list">' + p.points.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></section>' +
      ds.map((d) => d.html).join('') +
      '</div>' +
      '</div>' +
      '<nav class="wrap case-next" aria-label="' + esc(t('case.next')) + '"><a href="case.html?p=' + encodeURIComponent(next.id) + '"><span class="k">' + esc(t('case.next')) + '</span><span class="v">' + esc(next.short || next.title) + ' →</span></a></nav>' +
      '</article>';
    const im = $('.case-img img', main); if (im) im.addEventListener('error', () => im.parentElement.remove());
    ds.forEach((d) => d.mount(main));
  }
  render();
  C.onLang(render);
})();
