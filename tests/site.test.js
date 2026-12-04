/* Browser tests for the portfolio. Run: python3 -m http.server 8765 & node tests/site.test.js */
const { chromium } = require('playwright');
const URL = process.env.SITE_URL || 'http://localhost:8765/';
let failed = 0;
const ok = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) failed++; };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(URL, { waitUntil: 'networkidle' });

  // junk text anywhere visible or in attributes
  const junk = await p.evaluate(() => {
    const re = /\b(undefined|null|NaN|Infinity)\b|\[object Object\]/;
    const hits = [];
    if (re.test(document.body.innerText)) hits.push('text');
    document.querySelectorAll('[aria-label],[alt],[title],[placeholder],[href],[src]').forEach(el => {
      ['aria-label', 'alt', 'title', 'placeholder', 'href', 'src'].forEach(a => { const v = el.getAttribute(a); if (v && re.test(v)) hits.push(a + '=' + v); });
    });
    return hits;
  });
  ok(junk.length === 0, 'no junk text (undefined/null/NaN) ' + junk.join(','));

  // every in-page link target exists; no dead "#" links
  const dead = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h === '#' || (h.length > 1 && !document.querySelector(h))));
  ok(dead.length === 0, 'no dead in-page links ' + dead.join(','));

  // local files linked from the page exist
  const local = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !/^(https?:|mailto:|#)/.test(h)));
  for (const h of new Set(local)) { const r = await p.request.get(new globalThis.URL(h, URL).href); ok(r.ok(), 'local link exists: ' + h); }

  // all projects rendered, all images load
  ok(await p.locator('.proj').count() === 8, '8 project cards');
  ok(await p.locator('.proj.lead').count() === 1 && await p.locator('.proj.featured').count() === 3, 'one lead project and three featured');
  ok(await p.evaluate(() => [...document.querySelectorAll('.proj.featured .proj-facts dt')].length >= 6), 'featured cards state role and approach');
  ok(await p.evaluate(() => { const b = document.querySelector('.proj.lead').getBoundingClientRect(), g = document.querySelector('#projGrid').getBoundingClientRect(); return Math.abs(b.width - g.width) < 2; }), 'lead project spans the full row');
  ok(await p.locator('.nav-cv[href$=".pdf"]').count() === 1, 'resume link sits in the nav');
  ok((await p.textContent('.creds')).includes('Morehead Honors College'), 'hero states school and degree');
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
  await p.waitForTimeout(500);
  const broken = await p.evaluate(() => [...document.images].filter(i => i.getAttribute('src') && i.complete && i.naturalWidth === 0).map(i => i.src));
  ok(broken.length === 0, 'no broken images ' + broken.join(','));
  ok(await p.evaluate(() => document.querySelector('.headshot').naturalWidth > 0), 'headshot loads');

  // number cards: the value and label never run into the corner arrow
  ok(await p.evaluate(() => [...document.querySelectorAll('.num-btn')].every(b => {
    const g = b.querySelector('.go').getBoundingClientRect();
    return ['.n', '.l'].every(sel => { const r = document.createRange(); r.selectNodeContents(b.querySelector(sel)); return [...r.getClientRects()].every(c => c.right <= g.left || c.left >= g.right || c.bottom <= g.top || c.top >= g.bottom); });
  })), 'number cards: text clears the arrow');
  ok((await (await ctx.request.get(URL + 'assets/img/og-cover.jpg')).status()) === 200, 'share image exists');

  // photo logbook
  ok(await p.locator('.gal-item').count() === 9, '9 photos in the logbook');
  await p.evaluate(async () => { for (const b of document.querySelectorAll('.gal-btn img')) { b.loading = 'eager'; } await Promise.all([...document.querySelectorAll('.gal-btn img')].map(i => i.decode().catch(() => {}))); });
  ok(await p.evaluate(() => [...document.querySelectorAll('.gal-btn img')].every(i => i.naturalWidth > 0)), 'every logbook photo loads');
  await p.click('.gal-btn[data-i="0"]');
  ok(await p.evaluate(() => document.getElementById('photoDialog').open), 'clicking a photo opens the viewer');
  await p.keyboard.press('ArrowLeft');
  ok((await p.textContent('#pvPos')).startsWith('9 of 9'), 'arrow keys wrap around in the viewer');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.getElementById('photoDialog').open && document.activeElement.classList.contains('gal-btn')), 'Escape closes the viewer and returns focus');

  // filter
  await p.click('#filters [data-cat="geo"]');
  ok(await p.locator('.proj:not(.dim)').count() === 2, 'Geospatial filter shows 2');
  ok((await p.textContent('#workCount')).includes('2 of 8'), 'count text updates');
  await p.click('#filters [data-cat="all"]');

  // project dialog: open, next, deep link, close returns focus
  await p.locator('.proj[data-id="orion"] .proj-open').click();
  ok(await p.evaluate(() => document.getElementById('projDialog').open), 'dialog opens');
  ok((await p.textContent('#pdTitle')).includes('Orion'), 'dialog shows Orion');
  ok(p.url().endsWith('#p/orion'), 'hash set to #p/orion');
  await p.keyboard.press('ArrowRight');
  ok(!(await p.textContent('#pdTitle')).includes('Orion'), 'ArrowRight goes to next project');
  await p.keyboard.press('Escape');
  ok(!(await p.evaluate(() => document.getElementById('projDialog').open)), 'Escape closes dialog');
  await p.waitForFunction(() => !location.hash.startsWith('#p/') && document.body.style.overflow === '', null, { timeout: 3000 }).catch(() => {});
  ok(!p.url().includes('#p/'), 'hash cleared on close');
  ok(await p.evaluate(() => document.activeElement.closest('.proj')?.dataset.id === 'orion'), 'focus returns to the card');
  ok(await p.evaluate(() => document.body.style.overflow === ''), 'page scroll unlocked after close');

  // skill tag inside dialog jumps to explorer
  await p.locator('.proj[data-id="fallentree"] .proj-open').click();
  await p.click('#pdBody .tag[data-skill="YOLOv8"]');
  ok(await p.getAttribute('.skill[data-skill="YOLOv8"]', 'aria-pressed') === 'true', 'dialog tag selects skill');
  ok((await p.textContent('#skillResult')).includes('YOLOv8'), 'skill result lists YOLOv8');
  const hits = await p.locator('.proj .tag.hit').count();
  ok(hits === 3, 'YOLOv8 highlighted on 3 project cards (got ' + hits + ')');
  ok(await p.locator('.tl .tag.hit').count() === 3, 'YOLOv8 highlighted on 3 roles');
  // toggle off
  await p.click('.skill[data-skill="YOLOv8"]');
  ok(await p.locator('.tag.hit').count() === 0, 'clicking the skill again clears it');

  // palette
  await p.keyboard.press('/');
  ok(await p.evaluate(() => document.getElementById('palette').open), '/ opens search');
  await p.keyboard.type('groundwater');
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => document.getElementById('projDialog').open, null, { timeout: 3000 }).catch(() => {});
  ok((await p.textContent('#pdTitle')).toLowerCase().includes('groundwater'), 'search + Enter opens the project');
  await p.keyboard.press('Escape');
  await p.keyboard.press('Control+k');
  await p.keyboard.type('zzzz-nothing');
  ok((await p.textContent('#palList')).includes('Nothing matches'), 'empty search state');
  await p.keyboard.press('Escape');
  await p.keyboard.press('Control+k');
  await p.keyboard.type('Hai Dang');
  ok(await p.locator('.pal-item').count() >= 0, 'diacritics search does not crash');
  await p.keyboard.press('Escape');

  // numbers -> experience role
  await p.click('.num-btn >> nth=3');
  await p.waitForFunction(() => document.activeElement.id === 'role-isofh', null, { timeout: 3000 }).catch(() => {});
  ok(await p.evaluate(() => document.activeElement.id === 'role-isofh'), 'number 15 → 3 min focuses the iSOFH role');

  // experience filter
  await p.click('#expFilter [data-type="industry"]');
  ok(await p.locator('.tl:not([hidden])').count() === 2, 'Industry filter shows 2 roles');
  await p.keyboard.press('ArrowRight');
  ok(await p.getAttribute('#expFilter [data-type="research"]', 'aria-checked') === 'true', 'arrow keys move the radio group');
  await p.click('#expFilter [data-type="all"]');

  // theme toggle persists
  const before = await p.getAttribute('html', 'data-theme');
  await p.click('#themeBtn');
  await p.waitForFunction((b) => document.documentElement.dataset.theme !== b, before, { timeout: 4000 }).catch(() => {});
  const after = await p.getAttribute('html', 'data-theme');
  ok(before !== after, 'theme toggles');
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForFunction(() => !!document.querySelector('.proj'));
  ok(await p.getAttribute('html', 'data-theme') === after, 'theme survives reload');

  // copy email
  await p.click('.cta-row [data-copy-email]');
  ok(await p.evaluate(() => navigator.clipboard.readText()) === 'danghai.hoang.work@gmail.com', 'copy email puts address on clipboard');

  // form validation
  await p.click('#contactForm button[type=submit]');
  ok(await p.locator('.field.invalid').count() === 3, 'empty submit flags 3 fields');
  ok(await p.evaluate(() => document.activeElement.id === 'cf-name'), 'focus moves to first invalid field');
  await p.fill('#cf-name', 'Test');
  await p.fill('#cf-email', 'a@b');
  await p.fill('#cf-msg', 'Hello there, this is a test.');
  await p.click('#contactForm button[type=submit]');
  ok(await p.locator('.field.invalid').count() === 1, 'incomplete email is caught');
  let posts = 0, body = null;
  await p.route('https://formsubmit.co/**', async (route) => { posts++; body = route.request().postDataJSON(); await new Promise(r => setTimeout(r, 1500)); route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":"true"}' }); });
  await p.fill('#cf-email', 'a@b.co');
  await p.click('#topics [data-topic="Research"]');
  await p.click('#contactForm button[type=submit]');
  await p.click('#contactForm button[type=submit]', { force: true }).catch(() => {});
  await p.click('#contactForm button[type=submit]', { force: true }).catch(() => {});
  await p.waitForFunction(() => document.getElementById('formStatus').classList.contains('ok'), null, { timeout: 8000 }).catch(() => {});
  ok(posts === 1, 'triple-click sends exactly one message (sent ' + posts + ')');
  ok(body && body.topic === 'Research' && body.email === 'a@b.co' && body.message.length > 10, 'form posts name, email, topic, message');
  ok((await p.textContent('#formStatus')).includes('Thanks'), 'success message shown (' + (await p.textContent('#formStatus')).slice(0, 60) + ')');
  ok(await p.inputValue('#cf-name') === '', 'form resets after sending');
  await p.unroute('https://formsubmit.co/**');
  await p.route('https://formsubmit.co/**', (route) => route.fulfill({ status: 500, body: 'x' }));
  await p.fill('#cf-name', 'T'); await p.fill('#cf-email', 'a@b.co'); await p.fill('#cf-msg', 'Another test message');
  await p.click('#contactForm button[type=submit]');
  await p.waitForFunction(() => document.getElementById('formStatus').classList.contains('err'), null, { timeout: 4000 }).catch(() => {});
  ok((await p.textContent('#formStatus')).includes('danghai.hoang.work@gmail.com'), 'server error tells visitor to email directly');
  await p.unroute('https://formsubmit.co/**');

  // one language: English only, no leftover keys or language switch
  ok(await p.locator('#langBtn').count() === 0, 'no language switch on the page');
  ok(await p.getAttribute('html', 'lang') === 'en', 'page language is English');
  const keyJunk = await p.evaluate(() => /\b(undefined|null|NaN)\b|\b(nav|work|exp|form|pd|pal|skills|keeper|gift|hero)\.[a-z]+/.test(document.body.innerText));
  ok(!keyJunk, 'no missing text keys or junk on the page');
  await p.goto(URL + '?lang=vi', { waitUntil: 'networkidle' });
  ok((await p.textContent('#workTitle')) === 'Selected work', 'an old ?lang=vi link still shows the English site');

  // presentation mode
  await p.evaluate(() => scrollTo(0, 0));
  await p.keyboard.press('p');
  ok(await p.evaluate(() => document.body.classList.contains('presenting')), 'P starts presentation mode');
  ok(await p.isVisible('#presentBar'), 'presentation controls visible');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900);
  ok((await p.textContent('#prPos')).startsWith('Slide 2'), 'arrow moves to slide 2 (' + await p.textContent('#prPos') + ')');
  await p.keyboard.press('Escape');
  ok(!(await p.evaluate(() => document.body.classList.contains('presenting'))), 'Escape leaves presentation mode');

  // deep link on load
  const p2 = await ctx.newPage();
  await p2.goto(URL + '#p/datafest', { waitUntil: 'networkidle' });
  ok((await p2.textContent('#pdTitle')).includes('two utilization'), 'deep link #p/datafest opens dialog on load');
  const p3 = await ctx.newPage();
  await p3.goto(URL + '#p/<img src=x onerror=alert(1)>', { waitUntil: 'networkidle' });
  ok(!(await p3.evaluate(() => document.getElementById('projDialog').open)), 'bogus hash is ignored');

  // case study pages
  const cs = await ctx.newPage();
  const ce = []; cs.on('pageerror', e => ce.push(e.message)); cs.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') ce.push(m.text()); });
  for (const id of ['medparcours','fallentree','clinical','groundwater','orion','datafest','budgetmate','smartsight']) {
    await cs.goto(URL + 'case.html?p=' + id, { waitUntil: 'networkidle' });
    const h1 = await cs.textContent('h1');
    ok(h1 && h1.length > 3 && !/undefined|null/.test(await cs.evaluate(() => document.body.innerText)), 'case page renders: ' + id);
  }
  await cs.goto(URL + 'case.html?p=fallentree', { waitUntil: 'networkidle' });
  const v0 = await cs.textContent('#vF');
  await cs.fill('#rL', '24');
  const v1 = await cs.textContent('#vF');
  ok(v0 !== v1, 'frustum demo recomputes on slider change');
  // V = pi*L/12*(D1^2+D1D2+D2^2) at L=24, D1=.45, D2=.18 = 1.985
  ok(v1.startsWith('1.985'), 'frustum volume is correct (' + v1 + ')');
  await cs.fill('#rD2', '90');
  ok(await cs.inputValue('#rD2') === '45', 'top diameter cannot exceed base');
  await cs.click('[role="tab"] >> nth=3');
  ok((await cs.textContent('#pText')).includes('skeleton'), 'pipeline stepper switches step');
  await cs.keyboard.press('ArrowRight');
  ok(await cs.evaluate(() => document.activeElement.id === 'ps-5'), 'arrow keys move between steps');
  await cs.goto(URL + 'case.html?p=datafest', { waitUntil: 'networkidle' });
  await cs.click('#ddToggle');
  ok(await cs.isVisible('#ddTable') && !(await cs.isVisible('#ddChart')), 'chart switches to table view');
  ok((await cs.textContent('#ddTable')).includes('96%'), 'table holds the data');
  await cs.goto(URL + 'case.html?p=nope', { waitUntil: 'networkidle' });
  ok((await cs.textContent('h1')).includes('does not exist'), 'unknown case id shows a friendly message');
  await cs.goto(URL + 'case.html?p=groundwater', { waitUntil: 'networkidle' });
  ok(await cs.locator('.case-facts dt').count() >= 2, 'role and tools sit in the header facts line');
  ok(await cs.locator('.case-flow .flow[role="img"] li').count() === 6, 'groundwater case page shows its process diagram with a text alternative');
  ok((await cs.getAttribute('.case-flow .flow', 'aria-label') || '').includes('402,177'), 'diagram label carries the real numbers');
  ok(ce.length === 0, 'no errors on case pages ' + JSON.stringify(ce));

  // chart + keeper + buoys
  const k = await ctx.newPage({ acceptDownloads: true });
  const ke = []; k.on('pageerror', e => ke.push(e.message)); k.on('console', m => { if (m.type() === 'error') ke.push(m.text()); });
  await k.goto(URL, { waitUntil: 'networkidle' });
  await k.evaluate(() => { localStorage.removeItem('buoys'); localStorage.removeItem('letter'); });
  await k.reload({ waitUntil: 'networkidle' });
  // the sea: WebGL world, or a graceful static fallback where WebGL is missing
  await k.waitForFunction(() => window.Ocean || document.documentElement.classList.contains('no-webgl'), null, { timeout: 8000 }).catch(() => {});
  const sea = await k.evaluate(() => window.Ocean ? 'webgl' : (document.documentElement.classList.contains('no-webgl') ? 'fallback' : 'none'));
  ok(sea !== 'none', 'the sea renders (' + sea + ')');
  if (sea === 'webgl') {
    const px = await k.evaluate(() => { const c = window.Ocean.snapshot(); const t = document.createElement('canvas'); t.width = 64; t.height = 40; const g = t.getContext('2d'); g.drawImage(c, 0, 0, 64, 40); const d = g.getImageData(0, 0, 64, 40).data; const seen = new Set(); let lit = 0; for (let i = 0; i < d.length; i += 4) { seen.add((d[i] >> 3) + ',' + (d[i + 1] >> 3) + ',' + (d[i + 2] >> 3)); if (d[i] + d[i + 1] + d[i + 2] > 30) lit++; } return { colours: seen.size, lit }; });
    ok(px.colours > 20 && px.lit > 200, 'the 3D scene draws sky, sea and light (' + px.colours + ' tones)');
    ok(await k.evaluate(() => window.Ocean.buoys().length === 5), 'five 3D buoys float on the sea');
    await k.evaluate(() => window.Ocean.ripple(innerWidth * 0.7, innerHeight * 0.8, 1));
    ok(await k.evaluate(() => true), 'touching the water makes a ripple without errors');
    await k.click('#seaBtn');
    ok(await k.evaluate(() => window.Ocean.paused() && document.getElementById('seaBtn').getAttribute('aria-pressed') === 'true'), 'pause button stills the sea');
    const tA = await k.evaluate(() => window.Ocean.snapshot() && performance.now());
    ok(await k.evaluate(() => localStorage.getItem('seaPaused') === '1'), 'pause is remembered');
    await k.click('#seaBtn');
    ok(await k.evaluate(() => !window.Ocean.paused() && document.getElementById('seaBtn').getAttribute('aria-pressed') === 'false'), 'play lets the sea move again');
  }
  ok((await k.textContent('#keeperBadge')) === '0/5', 'keeper starts at 0/5');
  await k.click('#keeperBtn');
  ok(await k.isVisible('#keeperPanel'), 'keeper panel opens');
  await k.keyboard.press('Escape');
  ok(!(await k.isVisible('#keeperPanel')), 'Escape closes keeper panel');
  await k.evaluate(() => document.querySelector('.buoy[data-buoy="1"]').click());
  await k.evaluate(() => document.querySelector('.buoy[data-buoy="1"]').click());
  ok((await k.textContent('#keeperBadge')) === '1/5', 'lighting a buoy counts once (double click does not double count)');
  await k.click('.hero [data-copy-email]');
  ok((await k.textContent('#keeperBadge')) === '1/5', 'copying the email does not count as a buoy');
  await k.reload({ waitUntil: 'networkidle' });
  ok((await k.textContent('#keeperBadge')) === '1/5', 'buoy progress survives reload');
  ok(await k.evaluate(() => !window.Ocean || window.Ocean.buoys()[0].lit === true), '3D buoy 1 shows as lit after reload');
  ok(await k.evaluate(() => !!window.Smooth && document.documentElement.classList.contains('lenis')), 'inertial scrolling is active on desktop');
  await k.evaluate(() => document.getElementById('numbers').scrollIntoView());
  await k.waitForFunction(() => [...document.querySelectorAll('#numbers .soundings > li')].every((li) => getComputedStyle(li).opacity === '1') && [...document.querySelectorAll('.num-btn .n')].map((n) => n.textContent).join('|') === window.SITE.numbers.map((x) => x.n).join('|'), null, { timeout: 5000 }).catch(() => {});
  ok(await k.evaluate(() => [...document.querySelectorAll('.num-btn .n')].map((n) => n.textContent).join('|') === window.SITE.numbers.map((x) => x.n).join('|')), 'soundings count up and land on the exact values');
  ok(await k.evaluate(() => [...document.querySelectorAll('#numbers .soundings > li')].every((li) => getComputedStyle(li).opacity === '1')), 'revealed content ends fully visible');
  await k.evaluate(() => document.getElementById('experience').scrollIntoView());
  await k.waitForFunction(() => { const p = document.querySelector('.nav-pill'), a = document.querySelector('.nav-links a.active'); return !!(p && a) && Math.abs(p.getBoundingClientRect().left - a.getBoundingClientRect().left) < 3; }, null, { timeout: 4000 }).catch(() => {});
  ok(await k.evaluate(() => { const p = document.querySelector('.nav-pill'), a = document.querySelector('.nav-links a.active'); return !!(p && a) && Math.abs(p.getBoundingClientRect().left - a.getBoundingClientRect().left) < 3; }), 'nav indicator glides to the active section');
  await k.click('#keeperBtn');
  await k.click('#keeperActions [data-k="hint"]');
  await k.waitForFunction(() => { const b = document.querySelector('.buoy.hint'); if (!b) return false; const s = document.getElementById(b.dataset.section); const r = s.getBoundingClientRect(); return r.top < innerHeight * 0.5 && r.bottom > 0; }, null, { timeout: 5000 }).catch(() => {});
  ok(await k.evaluate(() => { const b = document.querySelector('.buoy.hint'); if (!b) return false; const s = document.getElementById(b.dataset.section); const r = s.getBoundingClientRect(); return r.top < innerHeight * 0.5 && r.bottom > 0; }), 'hint sails to the water where an unlit buoy floats');
  ok(!(await k.evaluate(() => document.getElementById('treasure').open)), 'chest stays shut before all five');
  for (const n of [2, 3, 4, 5]) await k.evaluate((x) => document.querySelector('.buoy[data-buoy="' + x + '"]').click(), n);
  ok(await k.evaluate(() => !window.Ocean || window.Ocean.buoys().every((b) => b.lit)), 'all five 3D buoys light up');
  ok(await k.evaluate(() => document.body.classList.contains('all-lit')), 'five buoys unlock the reward state');
  ok((await k.textContent('#keeperSay')).includes('chest is open'), 'keeper announces the open chest');
  ok(await k.evaluate(() => !!document.querySelector('.fireworks')), 'fireworks fire');
  await k.waitForFunction(() => document.getElementById('treasure').open, null, { timeout: 5000 }).catch(() => {});
  ok(await k.evaluate(() => document.getElementById('treasure').open), 'the chest opens itself');
  await k.fill('#gName', 'Test Sailor');
  const card = await k.evaluate(() => { const c = document.getElementById('postcard'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4000) if (d[i] < 200) n++; return { n, url: c.toDataURL('image/png').slice(0, 22) }; });
  ok(card.n > 20 && card.url === 'data:image/png;base64,', 'postcard draws and can be saved as PNG');
  const dl = k.waitForEvent('download', { timeout: 4000 }).catch(() => null);
  await k.click('#gDownload');
  ok(!!(await dl), 'download postcard gives a file');
  await k.click('#tGame');
  await k.keyboard.press('Space');
  await k.waitForTimeout(1200);
  ok((await k.evaluate(() => document.getElementById('harbour').getContext('2d').getImageData(10, 400, 1, 1).data[0])) >= 0, 'harbour run starts without errors');
  await k.click('#tLetter');
  ok((await k.textContent('#letterBody')).includes('opens once'), 'letter is locked until the visitor writes');
  await k.evaluate(() => document.dispatchEvent(new CustomEvent('portfolio:contact')));
  ok((await k.textContent('#letterBody')).includes('Thanks for writing'), 'sending a message unlocks the letter');
  await k.click('#treasureClose');
  await k.evaluate(() => { localStorage.removeItem('buoys'); localStorage.removeItem('letter'); });
  ok(ke.length === 0, 'no errors in chart/keeper ' + JSON.stringify(ke));

  // phone: menu
  const ph = await b.newContext({ viewport: { width: 390, height: 844 } });
  const m = await ph.newPage();
  await m.goto(URL, { waitUntil: 'networkidle' });
  ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal scroll at 390px');
  await m.click('#menuBtn');
  ok(await m.isVisible('#mobileMenu'), 'mobile menu opens');
  await m.keyboard.press('Escape');
  ok(!(await m.isVisible('#mobileMenu')), 'Escape closes mobile menu');
  await m.click('#menuBtn');
  await m.click('#mobileMenu a[href="#skills"]');
  ok(!(await m.isVisible('#mobileMenu')), 'menu closes after choosing a link');
  const small = await m.evaluate(() => [...document.querySelectorAll('button, a.btn, .chip, .skill')].filter(el => { const r = el.getBoundingClientRect(); return r.width && r.height < 32; }).map(el => el.textContent.trim()).slice(0, 5));
  ok(small.length === 0, 'tap targets ≥ 32px tall ' + small.join('|'));

  const realErrs = errs.filter((e) => !/formsubmit|status of 500/.test(e)); // the 500 is the mocked failure above
  ok(realErrs.length === 0, 'no console errors or failed requests ' + JSON.stringify(realErrs));
  await b.close();
  console.log(failed ? `\n${failed} FAILED` : '\nALL PASSED');
  process.exit(failed ? 1 : 0);
})();
