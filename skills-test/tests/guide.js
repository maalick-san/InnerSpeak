const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2], b = await chromium.launch(); const errs = [];
  const run = async (w, h, tag) => { const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0,150)));
    await p.goto('http://localhost:8731/guidelines.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
    const r = await p.evaluate(() => { const res = { hscroll: document.documentElement.scrollWidth > innerWidth, formats: [] };
      for (const f of document.querySelectorAll('.fmt')) { const R = f.getBoundingClientRect(), M = Math.min(R.width, R.height) / +f.dataset.div;
        const q = s => f.querySelector(s), box = s => q(s).getBoundingClientRect(), fs = s => parseFloat(getComputedStyle(q(s)).fontSize);
        const hl = box('.hl'), lg = box('.lg'), bd = box('.bd');
        res.formats.push({ fmt: f.className.split(' ')[1], M: +M.toFixed(2),
          headlineTopVsMargin: +(hl.top - R.top - M).toFixed(2), logoWidthOverM: +(lg.width / M).toFixed(3),
          logoRightGap: +((R.right - lg.right) / M).toFixed(3), logoBottomGap: +((R.bottom - lg.bottom) / M).toFixed(3),
          bodyOverSub: +(fs('.bd') / fs('.sh')).toFixed(3), subOverM: +(fs('.sh') / M).toFixed(3),
          bodyBottomGapToLogoTop: +((lg.top - bd.bottom) / M).toFixed(2), headlineOverflowsRight: hl.right > R.right - M + 1 }); }
      const ok = new Set(['28, 21, 18', '251, 246, 242', '94, 36, 23', '154, 61, 42', '184, 74, 51', '210, 96, 63', '248, 228, 220', '63, 88, 115', '217, 164, 65', '255, 255, 255', '231, 220, 212', '122, 106, 97', '0, 0, 0']);
      const bad = new Set(); for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); for (const v of [cs.color, cs.backgroundColor]) { const m = v.match(/rgba?\((\d+, \d+, \d+)(?:, ([\d.]+))?\)/); if (m && m[2] !== '0' && !ok.has(m[1])) bad.add(m[1]); } }
      res.offPalette = [...bad]; res.textBoxTrim = CSS.supports('text-box', 'trim-both cap alphabetic'); return res; });
    await p.screenshot({ path: `${out}/guide_${tag}.png`, fullPage: true });
    await p.locator('.formats').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${out}/guide_${tag}_formats.png` }); return r; };
  console.log(JSON.stringify({ desktop: await run(1360, 900, 'd'), mobile: await run(390, 800, 'm') }, null, 1)); console.log('ERRORS', JSON.stringify(errs)); await b.close();
})();
