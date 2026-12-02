// Node Playwright stand-in for the skill's scripts/shoot.py (Python Playwright is not installed here).
// Usage: node shoot.js [suffix] [channel]
const { chromium } = require('playwright');
const out = __dirname + '/screens/';
const url = 'http://localhost:8743/index.html';
const suffix = process.argv[2] || '';
const channel = process.argv[3] || '';

const QA = () => {
  const vw = document.documentElement.clientWidth;
  const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > vw + 1 && getComputedStyle(e).position !== 'fixed'; })
    .slice(0, 6).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]);
  const h1 = document.querySelector('h1');
  return {
    scrollWidth: document.documentElement.scrollWidth, viewport: vw,
    horizontalOverflow: document.documentElement.scrollWidth > vw + 1, pastRightEdge: wide,
    pageHeight: document.documentElement.scrollHeight,
    videos: [...document.querySelectorAll('video')].map(v => ({ ready: v.readyState, paused: v.paused, error: v.error ? v.error.code : null, w: v.videoWidth, h: v.videoHeight, opacity: v.style.opacity, display: v.style.display })),
    fontsLoaded: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))],
    h1Font: getComputedStyle(h1).fontFamily.slice(0, 30), h1Size: getComputedStyle(h1).fontSize,
    smallTaps: [...document.querySelectorAll('a,button')].filter(a => { const r = a.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map(a => a.textContent.trim().slice(0, 24) + ' ' + Math.round(a.getBoundingClientRect().width) + 'x' + Math.round(a.getBoundingClientRect().height)),
  };
};

(async () => {
  const opts = { args: ['--no-sandbox'] };
  if (process.env.HTTPS_PROXY) opts.proxy = { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' };
  if (channel) opts.channel = channel;
  const browser = await chromium.launch(opts);
  const report = { browser: channel || 'bundled chromium ' + browser.version() };
  for (const [name, w, h, reduced] of [['desktop', 1360, 860], ['mobile', 390, 800], ['desktop-reduced', 1360, 860, true]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: name === 'mobile', hasTouch: name === 'mobile', reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    const errors = [], failed = [], ext = {};
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
    page.on('requestfailed', r => failed.push(r.url().slice(0, 110) + ' (' + (r.failure() || {}).errorText + ')'));
    page.on('response', r => { const u = r.url(); if (!u.startsWith('http://localhost')) ext[u.slice(0, 120)] = r.status(); if (r.status() >= 400) failed.push(u.slice(0, 110) + ' (HTTP ' + r.status() + ')'); });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (name === 'desktop') { await page.waitForTimeout(350); await page.screenshot({ path: out + 'desktop-early' + suffix + '.png' }); }
    try { await page.waitForLoadState('networkidle', { timeout: 15000 }); } catch (e) {}
    await page.waitForTimeout(3000);
    await page.screenshot({ path: out + name + '-top' + suffix + '.png' });
    const qa = await page.evaluate(QA);
    if (!reduced) {
      // walk the page so scroll-driven parts run, park mid-statement for one frame, then take the full page
      const H = qa.pageHeight;
      for (let y = 0; y <= H; y += h / 2) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
      await page.evaluate(() => { const r = document.querySelector('[data-fill]').getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight * .45); });
      await page.waitForTimeout(500);
      await page.screenshot({ path: out + name + '-statement' + suffix + '.png' });
      await page.evaluate(() => { const r = document.querySelector('[data-panel]').getBoundingClientRect(); scrollTo(0, scrollY + r.top - 60); });
      await page.waitForTimeout(1900);
      await page.screenshot({ path: out + name + '-panel' + suffix + '.png' });
      await page.screenshot({ path: out + name + '-full' + suffix + '.png', fullPage: true });
    } else {
      qa.reduced = await page.evaluate(() => ({
        runningAnimations: document.getAnimations().length,
        wordColour: getComputedStyle(document.querySelector('.statement .w')).color,
        dotsOpacity: getComputedStyle(document.querySelector('.dots i')).opacity,
        count: document.querySelector('.panel [data-count]').textContent,
        videoPaused: document.querySelector('video').paused,
      }));
      await page.screenshot({ path: out + name + '-full' + suffix + '.png', fullPage: true });
    }
    qa.consoleErrors = errors; qa.failedRequests = failed; qa.externalResponses = ext;
    report[name] = qa;
    await ctx.close();
  }
  await browser.close();
  console.log(JSON.stringify(report, null, 1));
})();
