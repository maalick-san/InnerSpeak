// Checks every navigation pattern against the shared contract.
// Usage: node nav-all.js <base url, e.g. http://localhost:8751/nav/> <screenshot dir> [file ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [base, out, ...only] = process.argv.slice(2);
  const dir = path.join(__dirname, '..', 'nav');
  const files = only.length ? only : fs.readdirSync(dir).filter(f => /^nav-\d\d\.html$/.test(f)).sort();
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), results = {};
  const state = p => p.evaluate(() => {
    const t = document.getElementById('trigger'), m = document.getElementById('menu'), s = document.getElementById('site'), r = t.getBoundingClientRect();
    const links = [...m.querySelectorAll('a')].map(a => { const q = a.getBoundingClientRect(), cs = getComputedStyle(a);
      let op = 1; for (let e = a; e && e !== document.body; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
      return { op: +op.toFixed(2), inView: q.width > 0 && q.top >= -1 && q.left >= -1 && q.bottom <= innerHeight + 1 && q.right <= innerWidth + 1, vis: cs.visibility !== 'hidden' && cs.display !== 'none', rect: [q.left, q.top, q.right, q.bottom].map(Math.round) }; });
    return { open: document.documentElement.classList.contains('open'), expanded: t.getAttribute('aria-expanded'), label: (t.querySelector('[data-label]') || t).textContent.trim(),
      menuInert: m.inert, siteInert: s.inert, trig: [r.left, r.top, r.right, r.bottom].map(Math.round), trigVisible: r.width > 0 && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth + 1,
      focusIn: m.contains(document.activeElement) ? 'menu' : document.activeElement.id || document.activeElement.tagName, links,
      hscroll: document.documentElement.scrollWidth - innerWidth, scrollLocked: getComputedStyle(document.documentElement).overflowY === 'hidden' || getComputedStyle(document.body).overflowY === 'hidden' };
  });
  const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  for (const f of files) {
    const id = f.replace('.html', ''), fails = [], notes = [], errs = [];
    const fail = (c, m) => { if (!c) fails.push(m); };
    const p = await b.newPage({ viewport: { width: 1360, height: 860 } });
    p.on('pageerror', e => errs.push(e.message.slice(0, 140))); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 140)));
    await p.goto(base + f, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
    const c0 = await state(p);
    fail(!c0.open && c0.expanded === 'false' && c0.menuInert === true, 'closed state wrong (class, aria-expanded or inert)');
    fail(c0.hscroll <= 0, 'desktop page scrolls sideways when closed');
    fail(c0.trigVisible, 'trigger not visible');
    await p.screenshot({ path: `${out}/${id}_d_closed.png` });
    await p.click('#trigger'); await p.waitForTimeout(1600);
    const o = await state(p);
    fail(o.open && o.expanded === 'true', 'did not open');
    fail(/close/i.test(o.label), `trigger label is "${o.label}" when open`);
    fail(o.siteInert === true && o.menuInert === false, 'inert flags wrong when open');
    fail(o.scrollLocked, 'page scroll not locked when open');
    fail(o.links.length >= 4, `only ${o.links.length} links`);
    fail(o.links.every(l => l.vis && l.op >= 0.95), 'some links not fully visible after opening: ' + JSON.stringify(o.links.filter(l => !(l.vis && l.op >= 0.95)).length));
    fail(o.links.every(l => l.inView), 'some links outside the viewport on desktop');
    fail(o.focusIn === 'menu', 'focus did not move into the menu (is on ' + o.focusIn + ')');
    fail(o.trigVisible, 'trigger hidden while open');
    const moved = Math.hypot(o.trig[0] - c0.trig[0], o.trig[1] - c0.trig[1]);
    if (moved > 8) notes.push(`trigger moved ${Math.round(moved)}px between closed and open`);
    fail(o.hscroll <= 0, 'desktop page scrolls sideways when open');
    await p.screenshot({ path: `${out}/${id}_d_open.png` });
    await p.hover('#menu a >> nth=1'); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${id}_d_hover.png` });
    await p.keyboard.press('Escape'); await p.waitForTimeout(1300);
    const e = await state(p);
    fail(!e.open && e.menuInert && !e.siteInert, 'Escape did not close cleanly');
    fail(e.focusIn === 'trigger', 'focus did not return to the trigger after Escape (is on ' + e.focusIn + ')');
    await p.click('#trigger'); await p.waitForTimeout(1500);
    const far = await p.evaluate(() => { const m = document.getElementById('menu').getBoundingClientRect(); const pts = [[20, innerHeight - 20], [innerWidth - 20, innerHeight - 20], [20, innerHeight / 2], [innerWidth / 2, innerHeight - 8]];
      const t = document.getElementById('trigger'); return pts.find(([x, y]) => { const el = document.elementFromPoint(x, y); return el && !el.closest('#menu') && !el.closest('#trigger'); }) || null; });
    if (far) { await p.mouse.click(far[0], far[1]); await p.waitForTimeout(1200); fail(!(await state(p)).open, 'click on the page did not close the menu'); }
    else notes.push('menu covers the whole viewport, so there is no page area to click');
    if ((await state(p)).open) { await p.keyboard.press('Escape'); await p.waitForTimeout(1200); }
    await p.click('#trigger'); await p.waitForTimeout(1500); await p.click('#menu a[href^="#"] >> nth=0'); await p.waitForTimeout(1200);
    fail(!(await state(p)).open, 'clicking a link did not close the menu');
    const land = await p.evaluate(() => { const a = document.querySelector('#menu a[href^="#"]'), t = document.getElementById(a.getAttribute('href').slice(1)); return { top: Math.round(t.getBoundingClientRect().top), atEnd: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 }; });
    fail(Math.abs(land.top) <= 8 || land.atEnd, `link landed ${land.top}px from the top of its section`);
    fail(errs.length === 0, 'console errors: ' + errs.join(' | '));
    await p.close();
    // reduced motion: must be settled quickly
    const r = await b.newPage({ viewport: { width: 1360, height: 860 }, reducedMotion: 'reduce' });
    await r.goto(base + f, { waitUntil: 'networkidle' }); await r.click('#trigger'); await r.waitForTimeout(450);
    const r1 = await state(r); await r.waitForTimeout(1300); const r2 = await state(r);
    fail(r1.links.every(l => l.op >= 0.95), 'reduced motion: links not visible within 450ms');
    fail(JSON.stringify(r1.links.map(l => l.rect)) === JSON.stringify(r2.links.map(l => l.rect)), 'reduced motion: still moving after 450ms');
    await r.close();
    // phone
    const m = await b.newPage({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
    await m.goto(base + f, { waitUntil: 'networkidle' }); await m.waitForTimeout(400);
    const m0 = await state(m); fail(m0.hscroll <= 0, 'phone page scrolls sideways when closed'); fail(m0.trigVisible, 'phone: trigger not visible');
    await m.click('#trigger'); await m.waitForTimeout(1600);
    const mo = await state(m);
    fail(mo.open, 'phone: did not open'); fail(mo.hscroll <= 0, 'phone page scrolls sideways when open');
    fail(mo.links.every(l => l.vis && l.op >= 0.95 && l.inView), 'phone: some links hidden or outside the viewport');
    fail(!mo.links.some(l => overlap(l.rect, mo.trig)), 'phone: trigger overlaps a link');
    fail(mo.trigVisible, 'phone: trigger hidden while open');
    await m.screenshot({ path: `${out}/${id}_m_open.png` });
    await m.keyboard.press('Escape'); await m.waitForTimeout(1200); fail(!(await state(m)).open, 'phone: Escape did not close');
    await m.close();
    results[id] = { pass: fails.length === 0, fails, notes };
  }
  console.log(JSON.stringify(results, null, 1));
  await b.close();
  process.exit(Object.values(results).every(x => x.pass) ? 0 : 1);
})();
