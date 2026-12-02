const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1360, height: 860}});
  await p.goto('http://localhost:8745/', {waitUntil: 'networkidle'});
  console.log(await p.evaluate(() => document.querySelector('.astryx-token').outerHTML.replace(/class="[^"]*"/g, '')));
  console.log(await p.evaluate(() => { let e = document.querySelector('.astryx-layout') || document.querySelector('#root').firstElementChild; const out = []; let n = document.querySelector('h1'); while (n) { const s = getComputedStyle(n); out.push(`${n.tagName}.${String(n.className).split(' ')[0]} h=${Math.round(n.getBoundingClientRect().height)} bg=${s.backgroundColor}`); n = n.parentElement; } return out.join('\n'); }));
  await p.getByText('Review loss').first().click(); await p.waitForTimeout(600);
  console.log(await p.evaluate(() => [...document.querySelectorAll('[role=status],[role=alert],[aria-live]')].map(e => e.outerHTML.replace(/class="[^"]*"/g, '').slice(0, 300)).join('\n')));
  await b.close();
})();
