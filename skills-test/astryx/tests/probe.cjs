const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 390, height: 800}});
  await p.goto('http://localhost:8745/', {waitUntil: 'networkidle'});
  console.log(await p.evaluate(() => [...document.querySelectorAll('thead th')].map(e => Math.round(e.getBoundingClientRect().width)).join(',')));
  console.log(await p.evaluate(() => [...document.querySelectorAll('h2')].map(h => `${h.textContent}|vis=${h.checkVisibility()}|in=${h.closest('[role=alertdialog],dialog,[hidden],[aria-hidden]')?.tagName}`).join('\n')));
  await p.locator('.astryx-table-scroll-wrapper').scrollIntoViewIfNeeded();
  await p.evaluate(() => document.querySelector('.astryx-table').scrollIntoView());
  await p.screenshot({path: 'screens/mobile-390x800-table.png'});
  // dark mode
  const d = await b.newPage({viewport: {width: 1360, height: 860}, colorScheme: 'dark'});
  await d.goto('http://localhost:8745/', {waitUntil: 'networkidle'});
  await d.screenshot({path: 'screens/desktop-1360x860-dark.png'});
  await b.close();
})();
