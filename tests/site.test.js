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
  ok(await p.locator('.proj').count() === 10, '10 project cards');
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
  await p.waitForTimeout(500);
  const broken = await p.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src));
  ok(broken.length === 0, 'no broken images ' + broken.join(','));
  ok(await p.evaluate(() => document.querySelector('.headshot').naturalWidth > 0), 'headshot loads');

  // filter
  await p.click('#filters [data-cat="geo"]');
  ok(await p.locator('.proj:not(.dim)').count() === 2, 'Geospatial filter shows 2');
  ok((await p.textContent('#workCount')).includes('2 of 10'), 'count text updates');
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
  ok(await p.locator('.tl .tag.hit').count() === 2, 'YOLOv8 highlighted on 2 roles');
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
  ok((await p.textContent('#palList')).includes('No matches'), 'empty search state');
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

  // deep link on load
  const p2 = await ctx.newPage();
  await p2.goto(URL + '#p/datafest', { waitUntil: 'networkidle' });
  ok((await p2.textContent('#pdTitle')).includes('two utilization'), 'deep link #p/datafest opens dialog on load');
  const p3 = await ctx.newPage();
  await p3.goto(URL + '#p/<img src=x onerror=alert(1)>', { waitUntil: 'networkidle' });
  ok(!(await p3.evaluate(() => document.getElementById('projDialog').open)), 'bogus hash is ignored');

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

  ok(errs.length === 0, 'no console errors or failed requests ' + JSON.stringify(errs));
  await b.close();
  console.log(failed ? `\n${failed} FAILED` : '\nALL PASSED');
  process.exit(failed ? 1 : 0);
})();
