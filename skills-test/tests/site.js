const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2], b = await chromium.launch();
  const errs = [];
  const p = await b.newPage({ viewport: { width: 1360, height: 860 } });
  p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 160)));
  await p.goto('http://localhost:8731/index.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  const r = {};
  r.glass = await p.evaluate(() => window.__glass);
  r.hscroll = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await p.screenshot({ path: out + '/site_top.png' });
  // nav
  await p.click('#trigger'); await p.waitForTimeout(1200);
  r.open = await p.evaluate(() => ({ t: getComputedStyle(document.querySelector('.site')).transform, exp: trigger.getAttribute('aria-expanded'), label: trigger.textContent.trim(), siteInert: document.querySelector('.site').inert, menuInert: menu.inert, focus: document.activeElement.textContent.trim(), linkOpacity: getComputedStyle(menu.querySelector('a')).opacity }));
  await p.screenshot({ path: out + '/site_nav.png' });
  // tab cycles within menu + trigger only
  const seen = new Set(); for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); seen.add(await p.evaluate(() => document.activeElement.closest('#menu') ? 'menu' : document.activeElement.id || document.activeElement.tagName)); }
  r.tabStops = [...seen];
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  r.closed = await p.evaluate(() => ({ t: getComputedStyle(document.querySelector('.site')).transform, focus: document.activeElement.id, menuInert: menu.inert }));
  // table
  await p.locator('#trades').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  r.rowsAll = await p.locator('#out tbody tr').count();
  await p.click('#filter [data-f=todo]'); r.rowsTodo = await p.locator('#out tbody tr').count();
  await p.screenshot({ path: out + '/site_table_after.png' });
  await p.click('[data-more="1"]'); r.pop = await p.locator('.pop button').count(); await p.keyboard.press('Escape'); r.popAfterEsc = await p.locator('.pop').count();
  await p.fill('#q', 'long'); r.rowsSearch = await p.locator('#out tbody tr').count();
  await p.fill('#q', 'zzz'); r.empty = await p.locator('.empty').count(); await p.fill('#q', '');
  await p.click('#filter [data-f=all]'); await p.click('#mode [data-m=before]'); await p.waitForTimeout(200);
  r.beforeCols = await p.locator('#out thead th').count();
  await p.screenshot({ path: out + '/site_table_before.png' });
  // reduced motion
  const p2 = await b.newPage({ viewport: { width: 1360, height: 860 }, reducedMotion: 'reduce' });
  await p2.goto('http://localhost:8731/index.html', { waitUntil: 'networkidle' });
  r.reducedTransition = await p2.evaluate(() => getComputedStyle(document.querySelector('.site')).transitionProperty);
  // mobile
  const m = await b.newPage({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
  await m.goto('http://localhost:8731/index.html', { waitUntil: 'networkidle' }); await m.waitForTimeout(1500);
  r.mHscroll = await m.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  r.mCards = await m.locator('.card').count(); r.mTableVisible = await m.locator('#out .scroll').isVisible();
  await m.screenshot({ path: out + '/site_m_top.png' });
  await m.locator('#trades').scrollIntoViewIfNeeded(); await m.evaluate(() => scrollBy(0, 160)); await m.waitForTimeout(300);
  await m.screenshot({ path: out + '/site_m_cards.png' });
  await m.evaluate(() => scrollTo(0, 0)); await m.click('#trigger'); await m.waitForTimeout(1200);
  await m.screenshot({ path: out + '/site_m_nav.png' });
  console.log(JSON.stringify(r, null, 1)); console.log('ERRORS', JSON.stringify(errs));
  await b.close();
})();
