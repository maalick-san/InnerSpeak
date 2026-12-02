/* Shared behaviour for the navigation pattern gallery.
   Contract every pattern file follows:
     <button id="trigger" aria-expanded="false" aria-controls="menu"> ... <span data-label>Menu</span></button>
     <nav id="menu" aria-label="Main" inert> ... links ... </nav>
     <div class="site" id="site"></div>
   Nav.init(options) wires open/close. The root element gets class "open" while the menu is open. */
const Nav = (() => {
  const LINKS = [['Journal', '#journal'], ['Evaluation', '#evaluation'], ['Playbook', '#playbook'], ['Pricing', '#pricing'], ['Contact', '#contact']];
  const root = document.documentElement;
  let opts, trig, menu, site, isOpen = false;

  function page(name) {
    return `<div class="wrap">
      <header class="bar"><a class="logo" href="#top"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 9l12 9 12-9v6l-12 9-12-9z" fill="#D2603F"/><circle cx="15" cy="6" r="3.2" fill="#1C1512"/></svg>Kestrel</a>
        <span class="tag">${name}</span></header>
      <div class="hero"><h1 class="cond">Every trade,<br><em>reviewed.</em></h1><p>A journal for futures traders on evaluation accounts. It shows what each trade asks of you next.</p></div>
      ${[['journal', 'Eleven trades. <em>Eight</em> need you.'], ['evaluation', 'Good afternoon. <em>$2,777</em> to go.'], ['playbook', 'One setup. <em>Written down.</em>'], ['pricing', 'Free while you are <em>on evaluation.</em>'], ['contact', 'Questions, <em>answered.</em>']]
        .map(([id, h]) => `<section class="sec" id="${id}"><h2 class="cond">${h}</h2><div class="cols">
          <div><h3>What it shows</h3><p>The trades that need a decision, and what that decision is.</p></div>
          <div><h3>What it hides</h3><p>Everything that is already fine, so the list stays short.</p></div>
          <div><h3>What it asks</h3><p>One action per trade, in plain words, before the next session.</p></div></div></section>`).join('')}
      <footer class="foot"><span>Kestrel is a made-up brand used to test navigation patterns.</span><a href="index.html">All patterns</a></footer>
    </div>`;
  }

  function setOpen(open) {
    if (open === isOpen) return;
    isOpen = open;
    root.classList.toggle('open', open);
    trig.setAttribute('aria-expanded', String(open));
    const label = trig.querySelector('[data-label]');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    menu.inert = !open;
    site.inert = open;
    root.style.setProperty('--menu-h', menu.offsetHeight + 'px');
    if (open) {
      opts.onOpen && opts.onOpen();
      setTimeout(() => { if (isOpen) { const a = menu.querySelector('a,button'); a && a.focus({ preventScroll: true }); } }, opts.focusDelay ?? 450);
    } else {
      opts.onClose && opts.onClose();
      trig.focus({ preventScroll: true });
    }
  }

  function init(options = {}) {
    opts = options;
    trig = document.getElementById('trigger'); menu = document.getElementById('menu'); site = document.getElementById('site');
    site.innerHTML = page(options.name || document.title);
    trig.addEventListener('click', () => setOpen(!isOpen));
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) setOpen(false); });
    // A transformed page makes the browser's own anchor jump land in the wrong place, so scroll to the layout position instead.
    menu.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (!e.defaultPrevented && target) {
        e.preventDefault();
        let y = 0; for (let n = target; n && n !== document.body; n = n.offsetParent) y += n.offsetTop;
        setOpen(false);
        scrollTo(0, y); history.replaceState(null, '', a.getAttribute('href'));
      } else setOpen(false);
    });
    // a click on the page behind the menu closes it (the page is inert, so listen on the document)
    document.addEventListener('pointerdown', e => { if (isOpen && !e.target.closest('#menu') && !e.target.closest('#trigger')) setOpen(false); });
    let last = 0;
    addEventListener('scroll', () => { const y = scrollY; root.classList.toggle('away', y > last && y > 160); last = y; }, { passive: true });
    return api;
  }

  const api = { init, open: () => setOpen(true), close: () => setOpen(false), get isOpen() { return isOpen; }, LINKS };
  return api;
})();
