const { chromium } = require('/opt/node-tools/node_modules/playwright');
const crypto = require('crypto');
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const [name, pts] of [['kestrel-figure', [[0.42,0.3],[0.62,0.32],[0.5,0.6],[0.3,0.55]]], ['mark-figure', [[0.3,0.45],[0.5,0.5],[0.72,0.45],[0.85,0.3]]]]) {
    const p = await b.newPage({ viewport: { width: 1000, height: 800 } });
    const errs = [], reqs = [];
    p.on('console', m => { if (['error','warning'].includes(m.type())) errs.push(m.text()); });
    p.on('pageerror', e => errs.push('pageerror ' + e.message));
    p.on('request', r => reqs.push(r.url()));
    await p.goto('http://localhost:8744/' + name + '.html');
    await p.waitForTimeout(1500);
    const svg = p.locator('svg').first();
    const box = await svg.boundingBox();
    const snap = async () => { const d = await p.evaluate(() => [...document.querySelectorAll('svg path, svg circle')].map(e => (e.getAttribute('d') || '') + (e.getAttribute('cx')||'') + '|' + e.getAttribute('class')).join('\n')); return crypto.createHash('sha1').update(d).digest('hex').slice(0, 10); };
    const read = () => p.evaluate(() => [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /^(rest|bar \d|left|right)$/.test(e.textContent.trim())).map(e => e.textContent.trim())[0]);
    const r = { box, states: [] };
    await p.screenshot({ path: `screens/${name}-0-rest.png` });
    r.states.push(['rest', await snap(), await read()]);
    let i = 1;
    for (const [fx, fy] of pts) {
      const x = box.x + box.width * fx, y = box.y + box.height * fy;
      await p.mouse.move(x, y, { steps: 5 });
      await p.waitForTimeout(1600);
      await p.screenshot({ path: `screens/${name}-${i}-pointer.png` });
      r.states.push([`${Math.round(x)},${Math.round(y)}`, await snap(), await read()]);
      i++;
    }
    await p.mouse.move(2, 2); await p.waitForTimeout(1600);
    r.states.push(['left stage', await snap(), await read()]);
    r.errors = errs; r.requests = reqs;
    out[name] = r; await p.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
