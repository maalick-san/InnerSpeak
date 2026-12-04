import pathlib
p=pathlib.Path('index.html'); t=p.read_text()
def rep(a,b,n=1):
    global t
    assert t.count(a)>=1, a[:60]; t=t.replace(a,b) if n==0 else t.replace(a,b,n)

# ---------- photos: client work only ----------
rep('''<figure class="print print--a" data-sc-parallax="-0.5"><div><img src="assets/meeting.jpg" alt=""></div></figure>
        <figure class="print print--b" data-sc-parallax="-1.1"><div><img src="assets/prozone-1.jpg" alt=""></div></figure>
        <figure class="print print--c" data-sc-parallax="0.6"><div><img src="assets/housekeepers.jpg" alt=""></div></figure>''',
'''<figure class="print print--a" data-sc-parallax="-0.5"><span class="bob"><div><img src="assets/dr-bashar.jpg" alt=""></div></span></figure>
        <figure class="print print--b" data-sc-parallax="-1.1"><span class="bob"><div><img src="assets/prozone-1.jpg" alt=""></div></span></figure>
        <figure class="print print--c" data-sc-parallax="0.6"><span class="bob"><div><img src="assets/housekeepers.jpg" alt=""></div></span></figure>''')
rep(".print--a > div { transform: rotate(-3deg); aspect-ratio: 1008 / 1368; }",".print--a div { --r: -3deg; aspect-ratio: 5 / 7; }")
rep(".print--b > div { transform: rotate(4deg); aspect-ratio: 1; }",".print--b div { --r: 4deg; aspect-ratio: 1; }")
rep(".print--c > div { transform: rotate(-1.5deg); aspect-ratio: 1; }",".print--c div { --r: -1.5deg; aspect-ratio: 1; }")
rep(".print > div { border:",".print div { transform: rotate(var(--r)); border:")
rep('''<div data-sc-reveal="up" data-sc-reveal-at="0.08 0.4"><img src="assets/presenter.jpg" width="800" height="805" alt="A presenter in a suit seated at a desk, filmed for a client reel."></div>''',
'''<div class="pair" data-m>
          <img class="rv" src="assets/prozone-3.jpg" width="300" height="298" alt="Offer post designed for ProZone Medical Center, in Arabic.">
          <img class="rv" src="assets/prozone-4.jpg" width="300" height="298" alt="Teeth whitening offer post designed for ProZone Medical Center, in Arabic.">
        </div>''')
rep(".services figure img { display: block; width: 100%; height: auto; border: 4px solid #fff; border-radius: 4px; box-shadow: var(--sc-e3); }",
    ".pair { position: relative; aspect-ratio: 1 / 1.12; }\n  .pair img { position: absolute; width: 72%; height: auto; border: 4px solid #fff; border-radius: 4px; box-shadow: var(--sc-e3); }\n  .pair img:first-child { left: 0; top: 0; rotate: -3deg; }\n  .pair img:last-child { right: 0; bottom: 0; rotate: 3deg; --d: 160ms; }")

# ---------- markup hooks ----------
rep('<h1 class="serif h-xl" data-sc-kinetic="lines">','<h1 class="serif h-xl" data-rise data-rise-now>')
rep('<p class="body">Strategy, content, production and talent','<p class="body enter" style="--d:520ms">Strategy, content, production and talent')
rep('<div class="title__acts">','<div class="title__acts enter" style="--d:680ms">')
for h in ['<h2 class="serif h-xl">We buy back','<h2 class="serif h-xl" data-sc-in>Eleven services','<h2 class="serif h-xl">How a project','<h2 class="serif h-xl" data-sc-in>Seven sectors','<h3 class="serif h-lg">Doctor-led','<h2 class="serif h-xl">Let\'s make people']:
    rep(h,h.replace('class="serif','data-rise class="serif'))
rep('<a class="btn" href="#contact">Book a call</a>','<a class="btn" href="#contact" data-sc-magnet="0.22">Book a call<span class="arr" aria-hidden="true"></span></a>',0)
rep('<a class="btn" href="https://wa.me/962793312210" target="_blank" rel="noopener">Book a call</a>','<a class="btn" href="https://wa.me/962793312210" target="_blank" rel="noopener" data-sc-magnet="0.22">Book a call<span class="arr" aria-hidden="true"></span></a>')
rep('<table class="sectors" data-sc-in>','<table class="sectors" data-m>')
rep('<div class="case__media" data-sc-in data-sc-stagger="80">','<div class="case__media" data-m>')
rep('<figure><img src="assets/dr-bashar.jpg"','<figure><img class="rv" src="assets/dr-bashar.jpg"')
for i,n in enumerate([2,3,1,4]):
    rep('<img src="assets/prozone-%d.jpg" width="300" height="298"'%n,'<img class="rv" style="--d:%dms" src="assets/prozone-%d.jpg" width="300" height="298"'%(120+i*90,n))
rep('<canvas id="ribbon" aria-hidden="true"></canvas>','<span data-sc-progress></span>\n<div id="glow" aria-hidden="true"></div>\n<canvas id="ribbon" aria-hidden="true"></canvas>')
rep('<p class="proof__big" data-sc-cue="0 1 0 0"><span data-sc-count="0 574" data-sc-count-at="0.04 0.5">0</span>K</p>','<p class="proof__big" data-sc-cue="0 1 0 0"><span class="grow"><span data-sc-count="0 574" data-sc-count-at="0.04 0.5">0</span>K</span></p>')
# logo wall becomes a moving strip, full width
a=t.index('      <div class="wall" data-sc-in>'); b=t.index('</div>',t.index('<ul id="wall"',a))+6
t=t[:a]+'    </div>\n    <div class="wall z" id="wall" data-sc-in>\n      <p class="caps wrap">Selected clients</p>\n      <div class="strip" data-dir="1"><ul></ul></div>\n      <div class="strip" data-dir="-1"><ul></ul></div>\n    </div>\n    <div>'+t[b:]
# wall script
a=t.index('/* client logo wall */'); b=t.index('})();',a)+5
t=t[:a]+'''/* client logo strips */
var LOGO = function (i) { return 'assets/client-' + (i < 9 ? '0' : '') + (i + 1) + '.jpg'; };
(function () {
  var names = ['ProZone Medical Center','Saudi Hospital','Dr. Bashar Jarrar','fischer','IDEX','10X AI Academy','Billi','Cuba Travel','Bushra Hajj and Umrah','JO Mobile and Games','Mobile Lab','Blue Moon','Bridal House','Hadeels Beauty Lounge','My Recipe','Grill Shack','Rawaq','Quill Pen','The Housekeepers','Clean Forces','Jabal','Plus','Malkawi','Client logo'];
  [].forEach.call(document.querySelectorAll('.strip'), function (s, row) {
    var h = '';
    for (var rep = 0; rep < 2; rep++) for (var k = 0; k < 12; k++) { var i = row * 12 + k;
      h += '<li' + (rep ? ' aria-hidden="true"' : '') + '><img width="200" height="200" src="' + LOGO(i) + '" alt="' + (rep ? '' : names[i]) + '"></li>'; }
    s.firstElementChild.innerHTML = h;
  });
})();'''+t[b:]

# ---------- motion styles ----------
rep("  @media (prefers-reduced-motion: reduce) { .folio, .btn { transition: none; } }", r'''
  /* ===== motion layer ===== */
  [data-sc-progress] { z-index: 60; background: var(--copper-l); height: 2px; }
  #glow { position: fixed; left: 0; top: 0; width: 46rem; height: 46rem; margin: -23rem 0 0 -23rem; border-radius: 50%; z-index: 1; pointer-events: none; opacity: 0;
    background: radial-gradient(closest-side, rgba(230,172,134,0.13), rgba(230,172,134,0) 70%); transition: opacity 400ms var(--sc-ease-out); will-change: transform; }
  .folio { transition: color 200ms var(--sc-ease-out), transform 360ms var(--sc-ease-out); }
  :root.is-down .folio { transform: translateY(-110%); }

  /* headings rise word by word from behind a mask */
  [data-rise] .w { display: inline-block; overflow: hidden; vertical-align: bottom; padding: 0.08em 0.06em 0.2em; margin: -0.08em -0.06em -0.2em; }
  [data-rise] .wi { display: inline-block; transform: translateY(115%) rotate(4deg); transform-origin: left bottom; transition: transform 950ms var(--sc-ease-out); transition-delay: calc(var(--i) * 55ms + 80ms); }
  [data-rise].is-in .wi { transform: none; }

  /* hero entrance */
  .enter { opacity: 0; transform: translateY(18px); animation: enter 800ms var(--sc-ease-out) var(--d, 0ms) forwards; }
  @keyframes enter { to { opacity: 1; transform: none; } }
  .print div { animation: deal 1100ms var(--sc-ease-out) backwards; }
  .print--a div { animation-delay: 250ms; } .print--b div { animation-delay: 420ms; } .print--c div { animation-delay: 590ms; }
  @keyframes deal { from { opacity: 0; transform: translateY(90px) rotate(calc(var(--r) * 5)) scale(0.86); } }
  .bob { display: block; height: 100%; animation: bob 7s ease-in-out infinite alternate; }
  .print--b .bob { animation-duration: 8.5s; animation-delay: -3s; } .print--c .bob { animation-duration: 6.2s; animation-delay: -1.5s; }
  @keyframes bob { from { transform: translateY(-7px); } to { transform: translateY(7px); } }
  .print div { transition: scale 320ms var(--sc-ease-out); }

  /* images wipe open */
  .rv { clip-path: inset(100% 0 0 0); transform: scale(1.06); transition: clip-path 1100ms var(--sc-ease-out) var(--d, 0ms), transform 1400ms var(--sc-ease-out) var(--d, 0ms), translate 240ms var(--sc-ease-out), box-shadow 240ms var(--sc-ease-out); }
  .is-in .rv { clip-path: inset(0); transform: none; }

  /* buttons and links */
  .btn { gap: 0.6rem; position: relative; overflow: hidden; isolation: isolate; }
  .btn::before { content: ""; position: absolute; inset: 0; z-index: -1; background: color-mix(in oklab, var(--sc-accent) 70%, white); transform: translateY(101%); transition: transform 320ms var(--sc-ease-out); border-radius: inherit; }
  .arr { width: 1.05em; height: 0.7em; background: currentColor; -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 21 14'%3E%3Cpath d='M0 7h19M13 1l6 6-6 6' fill='none' stroke='%23000' stroke-width='1.8'/%3E%3C/svg%3E") center / contain no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 21 14'%3E%3Cpath d='M0 7h19M13 1l6 6-6 6' fill='none' stroke='%23000' stroke-width='1.8'/%3E%3C/svg%3E") center / contain no-repeat; transition: transform 240ms var(--sc-ease-out); }
  .link, .folio__call, .contacts a { text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat; padding-bottom: 0.18em; transition: background-size 320ms var(--sc-ease-out); }
  .link, .folio__call { min-height: 0; padding-block: 0.7rem 0.3rem; }

  /* rows respond */
  .rows > div, .contacts > div { position: relative; }
  .rows > div::after, .contacts > div::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--sc-accent); transform: scaleX(0); transform-origin: left; transition: transform 520ms var(--sc-ease-out); }
  .rows dt, .contacts dt, .sectors td:first-child { transition: transform 280ms var(--sc-ease-out), color 280ms var(--sc-ease-out); }
  .rows dd { transition: color 280ms var(--sc-ease-out); }
  .sectors td { opacity: 0; transform: translateY(14px); transition: opacity 600ms var(--sc-ease-out), transform 700ms var(--sc-ease-out), color 240ms var(--sc-ease-out); }
  .sectors.is-in td { opacity: 1; transform: none; }
  .sectors tr:nth-child(1) td { transition-delay: 40ms; } .sectors tr:nth-child(2) td { transition-delay: 100ms; } .sectors tr:nth-child(3) td { transition-delay: 160ms; } .sectors tr:nth-child(4) td { transition-delay: 220ms; } .sectors tr:nth-child(5) td { transition-delay: 280ms; } .sectors tr:nth-child(6) td { transition-delay: 340ms; } .sectors tr:nth-child(7) td { transition-delay: 400ms; }

  @media (hover: hover) and (pointer: fine) {
    .btn:hover { background: var(--sc-accent); } .btn:hover::before { transform: none; } .btn:hover .arr { transform: translateX(4px); }
    .link:hover, .folio__call:hover, .contacts a:hover { background-size: 0 1px; background-position: 100% 100%; }
    .rows > div:hover::after, .contacts > div:hover::after { transform: scaleX(1); }
    .rows > div:hover dt, .contacts > div:hover dt { transform: translateX(10px); color: var(--sc-accent); }
    .rows > div:hover dd { color: var(--sc-ink); }
    .sectors.is-in tr:hover td { transition-delay: 0ms; } .sectors tr:hover td:first-child { transform: translateX(10px); color: var(--sc-accent); } .sectors tr:hover td:last-child { color: var(--sc-ink); }
    .print:hover div { scale: 1.04; }
    .case .is-in .rv:hover, .pair.is-in .rv:hover { translate: 0 -6px; box-shadow: var(--sc-e3); }
    .strip li:hover img { transform: scale(1.08); border-color: var(--sc-accent); }
    #glow.on { opacity: 1; }
  }

  /* proof: the figure grows as it counts */
  .grow { display: inline-block; transform-origin: left bottom; transform: scale(calc(0.84 + min(var(--sc-p, 0), 0.5) * 0.32)); }

  /* process: steps light up as they arrive */
  .step { opacity: 0.32; transition: opacity 500ms var(--sc-ease-out); }
  .step h3 { transform: translateY(10px); transition: transform 600ms var(--sc-ease-out); }
  .step::after { transform: scale(0.5); transition: transform 500ms var(--sc-ease-out), box-shadow 700ms var(--sc-ease-out); box-shadow: 0 0 0 0 rgba(230,172,134,0); }
  .step::before { transform: scaleX(0); transform-origin: left; transition: transform 900ms var(--sc-ease-out); }
  .step.on { opacity: 1; } .step.on h3 { transform: none; } .step.on::before { transform: scaleX(1); }
  .step.on::after { transform: scale(1); box-shadow: 0 0 0 9px rgba(230,172,134,0.16); }

  /* client logos: two strips travelling in opposite directions */
  .wall { margin-top: clamp(3.5rem, 10vh, 7rem); }
  .wall .caps { margin-bottom: 1.4rem; }
  .strip { overflow: hidden; -webkit-mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
  .strip + .strip { margin-top: clamp(0.5rem, 1.2vw, 1rem); }
  .strip ul { list-style: none; margin: 0; padding: 0; display: flex; gap: clamp(0.5rem, 1.2vw, 1rem); width: max-content; will-change: transform; }
  .strip li { flex: none; width: clamp(5.2rem, 9vw, 8.5rem); }
  .strip img { display: block; width: 100%; height: auto; aspect-ratio: 1; border-radius: 4px; border: 1px solid var(--sc-hairline); transition: transform 240ms var(--sc-ease-out), border-color 240ms var(--sc-ease-out); }

  @media (prefers-reduced-motion: reduce) {
    .folio, .btn, .rv, .sectors td, .step, .step h3, .step::after, .step::before, [data-rise] .wi { transition: none; }
    [data-rise] .wi, .rv, .sectors td, .step h3, .step::before, .step::after, .grow { transform: none; clip-path: none; opacity: 1; }
    .step { opacity: 1; } .enter, .print div, .bob { animation: none; opacity: 1; transform: none; } .print div { transform: rotate(var(--r)); }
    :root.is-down .folio { transform: none; } #glow { display: none; }
    .strip { -webkit-mask: none; mask: none; } .strip ul { flex-wrap: wrap; width: auto; padding-inline: var(--sc-gutter); } .strip li[aria-hidden] { display: none; }
  }''')
# old wall css no longer needed for ul grid: neutralise
rep(".wall ul { list-style: none; margin: 1.4rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: clamp(0.4rem, 1vw, 0.9rem); }","")
rep(".wall img { display: block; width: 100%; height: auto; aspect-ratio: 1; border-radius: 3px; border: 1px solid var(--sc-hairline); }","")
rep(" .wall ul { grid-template-columns: repeat(4, minmax(0, 1fr)); }","")
rep(".wall { margin-top: clamp(3.5rem, 10vh, 7rem); }\n","",1)

# ---------- motion script ----------
rep("</script>\n</body>", r'''
/* ===== motion layer ===== */
(function () {
  var root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* split headings into masked words */
  [].forEach.call(document.querySelectorAll('[data-rise]'), function (h) {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    var i = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'), wi = document.createElement('span');
            w.className = 'w'; wi.className = 'wi'; w.setAttribute('aria-hidden', 'true'); wi.style.setProperty('--i', i++); wi.textContent = part; w.appendChild(wi); f.appendChild(w);
          });
          node.replaceChild(f, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(h);
  });

  /* one observer for everything that enters once */
  var seen = [].slice.call(document.querySelectorAll('[data-rise], [data-m]'));
  if (!('IntersectionObserver' in window) || reduce) seen.forEach(function (e) { e.classList.add('is-in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    seen.forEach(function (e) { if (e.hasAttribute('data-rise-now')) requestAnimationFrame(function () { e.classList.add('is-in'); }); else io.observe(e); });
  }

  /* folio hides on the way down, returns on the way up; process steps; scroll speed */
  var steps = [].slice.call(document.querySelectorAll('.step')), lastY = scrollY, vel = 0;
  function onScroll() {
    var y = scrollY, d = y - lastY; lastY = y; vel = Math.max(-80, Math.min(80, d));
    if (!reduce) { if (d > 6 && y > 300) root.classList.add('is-down'); else if (d < -6 || y < 300) root.classList.remove('is-down'); }
    for (var i = 0; i < steps.length; i++) { var r = steps[i].getBoundingClientRect(); steps[i].classList.toggle('on', reduce || (r.left < innerWidth * 0.68 && r.top < innerHeight && r.bottom > 0)); }
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  /* logo strips: drift on their own, faster with the scroll */
  var strips = [].slice.call(document.querySelectorAll('.strip')).map(function (s) { return { el: s.firstElementChild, dir: +s.getAttribute('data-dir'), x: 0, half: 0 }; });
  var wall = document.getElementById('wall'), wallOn = false, boost = 0;
  if (!reduce && strips.length) {
    new IntersectionObserver(function (es) { wallOn = es[0].isIntersecting; }).observe(wall);
    (function frame() {
      requestAnimationFrame(frame);
      boost += (Math.abs(vel) - boost) * 0.08; vel *= 0.9;
      if (!wallOn) return;
      strips.forEach(function (s) {
        if (!s.half) s.half = s.el.scrollWidth / 2 + parseFloat(getComputedStyle(s.el).columnGap || 0) / 2;
        s.x += (0.45 + boost * 0.22) * s.dir;
        if (s.x <= -s.half) s.x += s.half; if (s.x > 0) s.x -= s.half;
        s.el.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px,0,0)';
      });
    })();
    addEventListener('resize', function () { strips.forEach(function (s) { s.half = 0; }); });
  }

  /* a soft light that follows the pointer */
  var glow = document.getElementById('glow');
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; glow.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });
    (function f() { requestAnimationFrame(f); gx += (tx - gx) * 0.09; gy += (ty - gy) * 0.09; glow.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0)'; })();
  }
})();
</script>
</body>''')
assert 'meeting.jpg' not in t and 'presenter.jpg' not in t
p.write_text(t); print('patched')
