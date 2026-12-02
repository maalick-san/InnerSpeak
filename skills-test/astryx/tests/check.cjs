// Browser check for the Kestrel page: screenshots, console errors, overflow, keyboard access.
const {chromium} = require('playwright');
const URL = process.env.URL || 'http://localhost:8745/';
(async () => {
  const browser = await chromium.launch();
  const out = {};
  for (const [name, w, h] of [['desktop', 1360, 860], ['mobile', 390, 800]]) {
    const page = await browser.newPage({viewport: {width: w, height: h}});
    const errors = [];
    page.on('console', m => { if (['error', 'warning'].includes(m.type())) errors.push(`${m.type()}: ${m.text()}`); });
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('requestfailed', r => errors.push('requestfailed: ' + r.url()));
    await page.goto(URL, {waitUntil: 'networkidle'});
    await page.screenshot({path: `screens/${name}-${w}x${h}.png`});
    await page.screenshot({path: `screens/${name}-${w}x${h}-full.png`, fullPage: true});
    const m = await page.evaluate(() => {
      const de = document.documentElement;
      const wide = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 8).map(e => `${e.tagName}.${String(e.className).slice(0, 50)} right=${Math.round(e.getBoundingClientRect().right)}`);
      const scrollers = [...document.querySelectorAll('body *')].filter(e => e.scrollWidth > e.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(e).overflowX))
        .map(e => `${e.tagName}.${String(e.className).slice(0, 60)} sw=${e.scrollWidth} cw=${e.clientWidth}`);
      return {docScrollW: de.scrollWidth, innerW: innerWidth, bodyScrollW: document.body.scrollWidth, wide, scrollers,
        bodyBg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily,
        h1: document.querySelector('h1')?.textContent, h1Color: getComputedStyle(document.querySelector('h1')).color,
        rows: document.querySelectorAll('tbody tr').length, mains: document.querySelectorAll('main,[role=main]').length, headers: [...document.querySelectorAll('h1,h2,h3')].map(h => h.tagName + ':' + h.textContent),
        tokens: [...document.querySelectorAll('.astryx-token')].map(e => `${e.tagName}:${e.textContent}:${e.getAttribute('role')}:tab=${e.tabIndex}`),
        primaryBtnBg: getComputedStyle([...document.querySelectorAll('button')].find(b => b.textContent.includes('Log trade'))).backgroundColor,
        progress: (() => { const p = document.querySelector('[role=progressbar]'); return p && {now: p.getAttribute('aria-valuenow'), max: p.getAttribute('aria-valuemax'), label: p.getAttribute('aria-label') || p.getAttribute('aria-labelledby'), text: p.getAttribute('aria-valuetext')}; })(),
      };
    });
    out[name] = {metrics: m, errors};
    if (name === 'desktop') {
      // Keyboard: tab until the first row menu trigger has focus, open with Enter, arrow, Escape.
      const kb = {};
      let found = false, order = [];
      for (let i = 0; i < 40; i++) {
        await page.keyboard.press('Tab');
        const d = await page.evaluate(() => { const a = document.activeElement; return `${a.tagName}|${a.getAttribute('aria-label') || a.textContent.trim().slice(0, 40)}`; });
        order.push(d);
        if (d.includes('Actions for the 29 Sep')) { found = true; break; }
      }
      kb.tabOrder = order; kb.reachedRowMenu = found;
      kb.focusRing = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor} / ${s.boxShadow.slice(0, 80)}`; });
      await page.keyboard.press('Enter');
      await page.waitForTimeout(400);
      kb.menuOpen = await page.evaluate(() => ({menu: !!document.querySelector('[role=menu]'), items: [...document.querySelectorAll('[role=menuitem]')].map(e => e.textContent.trim()), expanded: document.querySelector('button[aria-label^="Actions for the 29 Sep"]')?.getAttribute('aria-expanded'), active: document.activeElement.textContent.trim().slice(0, 40) + '|' + document.activeElement.getAttribute('role')}));
      await page.screenshot({path: 'screens/desktop-1360x860-row-menu-keyboard.png'});
      await page.keyboard.press('ArrowDown');
      kb.afterArrowDown = await page.evaluate(() => document.activeElement.textContent.trim().slice(0, 40) + '|' + document.activeElement.getAttribute('role'));
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      kb.afterEscape = await page.evaluate(() => ({expanded: document.querySelector('button[aria-label^="Actions for the 29 Sep"]').getAttribute('aria-expanded'), focusBack: document.activeElement.getAttribute('aria-label')}));
      // Delete flow by keyboard: open, End (last item), Enter -> dialog.
      await page.keyboard.press('Enter'); await page.waitForTimeout(300);
      await page.keyboard.press('End'); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
      kb.dialog = await page.evaluate(() => { const d = document.querySelector('[role=alertdialog],[role=dialog],dialog'); return d && {role: d.getAttribute('role') || d.tagName, text: d.textContent.slice(0, 120), focus: document.activeElement.textContent.trim()}; });
      await page.screenshot({path: 'screens/desktop-1360x860-delete-dialog.png'});
      await page.keyboard.press('Escape'); await page.waitForTimeout(400);
      // Tab on from the first row menu: the next stop should be the first chip.
      await page.locator('button[aria-label^="Actions for the 29 Sep"]').focus();
      await page.keyboard.press('Tab');
      kb.nextTabStop = await page.evaluate(() => document.activeElement.tagName + '|' + document.activeElement.textContent.trim());
      await page.keyboard.press('Enter'); await page.waitForTimeout(500);
      kb.afterChipEnter = await page.evaluate(() => ({tokens: [...document.querySelectorAll('.astryx-token')].map(e => e.textContent), toast: document.querySelector('.astryx-toast')?.textContent, focus: document.activeElement.tagName + '|' + (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim().slice(0, 30))}));
      await page.screenshot({path: 'screens/desktop-1360x860-chip-done-toast.png'});
      // Chip: click "Review loss" on 5 Oct.
      await page.getByText('Review loss').first().click(); await page.waitForTimeout(500);
      kb.afterChipClick = await page.evaluate(() => ({tokens: [...document.querySelectorAll('.astryx-token')].map(e => e.textContent), toast: [...document.querySelectorAll('.astryx-toast')].map(e => e.textContent).join(' / '), count: [...document.querySelectorAll('span')].find(s => /to do$/.test(s.textContent))?.textContent}));
      // Sort by result.
      await page.getByRole('button', {name: /Result/}).click(); await page.waitForTimeout(300);
      kb.sortedByResult = await page.evaluate(() => [...document.querySelectorAll('tbody tr')].map(r => r.children[4].textContent));
      out.keyboard = kb;
    } else {
      await page.locator('button[aria-label^="Actions for the 29 Sep"]').scrollIntoViewIfNeeded();
      await page.locator('button[aria-label^="Actions for the 29 Sep"]').click(); await page.waitForTimeout(500);
      await page.screenshot({path: 'screens/mobile-390x800-row-menu.png'});
    }
    await page.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch(e => { console.error('FAILED', e); process.exit(1); });
