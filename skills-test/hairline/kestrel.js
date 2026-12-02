/**
 * Kestrel: a falcon hanging on the wind over four candlesticks on a plinth.
 * The pointer is put on the level plane the bird hovers in, which never moves;
 * the bird slides toward it, banks the wing on that side, pitches its head at
 * it and sinks, all on springs, the less the farther the pointer is. The
 * candle under the pointer takes the bright stroke from the bird and goes to
 * the read-out. The slider is the reach, in world units.
 *
 * The pattern: a continuous answer. Springs, a falloff by distance, a hit test
 * on a fixed plane and on the candles' rest centres, and a composed rest.
 */
const {
  Cam, circ, clamp, facing, fillet, fit, hull, open, poly, prism, proj, rad, rings, rrect, seg, unproj,
  spring, stepS, disposer, mk, place, pointer, put, register, solid,
} = HL;

// candles: [low, open, close, high] along x; each a rod with a block on it
const BARS = [[2, 6, 20, 26], [5, 10, 32, 39], [9, 18, 30, 36], [12, 20, 44, 51]];
const STEP = 22, BW = 12, ROD = 2.6, ROW = 2;
// the bird: where it hangs, how far it comes, how far it sinks, and its tilts in degrees
const BX = 39, BY = 8, BZ = 77, COME = 20, SINK = 13, NOSE = 9, PITCH = 20, ROLL = 24, DIH = Math.tan(rad(15));

/** The share of the full answer at u reaches from the bird: 1 → .3 at one reach → .1 beyond two. */
const falloff = (u) => (u <= 0.35 ? 1 : u <= 1 ? 1 - ((u - 0.35) / 0.65) * 0.7 : u <= 2 ? 0.3 - (u - 1) * 0.2 : 0.1);

/** The right wing's outline in (forward, side): shoulder, wrist, a pointed tip, the trailing edge. The left is its mirror. */
const WING = fillet([[9, 4], [14, 19], [3, 45], [-4, 23], [-8, 4]], [1, 4, 1.1, 6, 1], 5);
const FEATHER = [[[1.5, 36], [7, 31]], [[-1.5, 29], [5.5, 24]], [[-3.5, 21], [4, 16]]];
/** The tail, fanned as a hovering falcon holds it, and the band near its end. */
const TAIL = fillet([[-11, -3.4], [-11, 3.4], [-29, 11], [-33, 5], [-34, 0], [-33, -5], [-29, -11]], [1, 1, 2.2, 3, 3, 3, 2.2], 4);
const BAND = [[-26.5, -8.4], [-29, -4], [-30, 0], [-29, 4], [-26.5, 8.4]];
const BEAK = fillet([[18.6, 5.2], [23.4, 4.3], [22.8, 1.6], [19, 2.3]], [0.5, 1.1, 0.5, 0.5], 3);
const BODY = rrect(-14, -5, 13, 5, 5, 6), BODY_IN = rrect(-12.4, -3.4, 11.4, 3.4, 3.4, 6);
const HEAD = circ(4.7, 14);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let R = value, over = null, pick = -1;

  const C = Cam(45, 0.5, 1.98);
  fit(C, [[-14, -12, -5], [90, 28, -5], [90, -12, -5], [-14, 28, -5],
    [BX - COME - 34, BY, BZ], [BX + COME + 24, BY, BZ - SINK], [BX, BY - COME - 45, BZ + 14], [BX, BY + COME + 45, BZ + 14]], 200, 166);
  const P = proj(C), front = facing(C);

  // the plinth, then the candles from the far end of the row to the near one
  const g = mk("g", {}, svg);
  const [pr, pi] = rings(-14, -12, 90, 28, 9, 2.2);
  put(solid(g), prism(P, front, pr, pi, -5, 0));
  const bars = BARS.map(([lo, op, cl, hi], i) => {
    const x = i * STEP + BW / 2, y = ROW + BW / 2, h = ROD / 2;
    const [rod] = rings(x - h, y - h, x + h, y + h, h, 0.6);
    const [ring, inner] = rings(x - BW / 2, ROW, x + BW / 2, ROW + BW, 2.6, 1.3);
    const below = mk("path", { class: "sil", d: prism(P, front, rod, rod, 0, op).sil }, g);
    const body = solid(g);
    put(body, prism(P, front, ring, inner, op, cl));
    const above = mk("path", { class: "sil", d: prism(P, front, rod, rod, cl, hi).sil }, g);
    return { cx: P(x, y, (op + cl) / 2)[0], els: [below, body.sil, above] };
  });

  // the bird, back to front: far wing, tail, body, head, beak, near wing
  const bird = mk("g", {}, g);
  const wing = () => ({ back: mk("path", { class: "lo" }, bird), face: mk("path", { class: "sil" }, bird), marks: mk("path", { class: "nf lo" }, bird) });
  const farW = wing();
  const tail = { back: mk("path", { class: "lo" }, bird), face: mk("path", { class: "sil" }, bird), band: mk("path", { class: "nf lo" }, bird) };
  const body = solid(bird), head = solid(bird);
  const beak = mk("path", { class: "sil" }, bird), eye = mk("circle", { r: 0.95, class: "dot m" }, bird);
  const nearW = wing();
  const bright = [farW.face, tail.face, body.sil, head.sil, beak, nearW.face];

  const sp = { x: spring(0), y: spring(0), z: spring(0), th: spring(NOSE), ro: spring(0) };
  let drawn = "";

  /** Draws the bird where its springs are: rolled about its length, pitched about its span, then set in the air. */
  function draw() {
    const key = [sp.x.x, sp.y.x, sp.z.x, sp.th.x, sp.ro.x].map((v) => v.toFixed(3)).join();
    if (key === drawn) return;
    drawn = key;
    const ct = Math.cos(rad(sp.th.x)), st = Math.sin(rad(sp.th.x)), cr = Math.cos(rad(sp.ro.x)), sr = Math.sin(rad(sp.ro.x));
    const w = (f, s, u) => {
      const s1 = s * cr + u * sr, u1 = u * cr - s * sr;
      return P(BX + sp.x.x + f * ct + u1 * st, BY + sp.y.x + s1, BZ + sp.z.x + u1 * ct - f * st);
    };
    const lift = (s) => 3.6 + (Math.abs(s) - 4) * DIH;
    for (const [el, k] of [[farW, -1], [nearW, 1]]) {
      el.back.setAttribute("d", poly(WING.map(([f, s]) => w(f, k * s, lift(s) - 1.5))));
      el.face.setAttribute("d", poly(WING.map(([f, s]) => w(f, k * s, lift(s)))));
      el.marks.setAttribute("d", FEATHER.map(([a, b]) => seg(w(a[0], k * a[1], lift(a[1])), w(b[0], k * b[1], lift(b[1])))).join(""));
    }
    const drop = (f) => 3 + (f + 11) * 0.2;
    tail.back.setAttribute("d", poly(TAIL.map(([f, s]) => w(f, s, drop(f) - 1.3))));
    tail.face.setAttribute("d", poly(TAIL.map(([f, s]) => w(f, s, drop(f)))));
    tail.band.setAttribute("d", open(BAND.map(([f, s]) => w(f, s, drop(f)))));
    const at = (ring, f0, u) => ring.map((q) => w(q.u + f0, q.v, u));
    put(body, { sil: poly(hull(at(BODY, 0, 0).concat(at(BODY, 0, 5.4)))), crease: poly(at(BODY_IN, 0, 5.4)) });
    put(head, { sil: poly(hull(at(HEAD, 15.5, 1.4).concat(at(HEAD, 15.5, 7)))), crease: "" });
    beak.setAttribute("d", poly(BEAK.map(([f, u]) => w(f, 0, u))));
    place(eye, w(17, 2.9, 7));
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const k in sp) if (stepS(sp[k], dt)) m = true;
    draw();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    let tx = 0, ty = 0, tz = 0, th = NOSE, ro = 0;
    if (over) {
      const dx = over[0] - BX, dy = over[1] - BY, d = Math.hypot(dx, dy) || 1e-6;
      const a = falloff(d / R), near = clamp(d / 22, 0, 1), go = (a * Math.min(d, COME)) / d;
      tx = dx * go; ty = dy * go; tz = -SINK * a * near;
      th = NOSE + clamp((dx / d) * a * near * PITCH, -PITCH, PITCH);
      ro = clamp((dy / d) * a * near * ROLL, -ROLL, ROLL);
    }
    sp.x.t = tx; sp.y.t = ty; sp.z.t = tz; sp.th.t = th; sp.ro.t = ro;
    bars.forEach((b, i) => b.els.forEach((el) => el.classList.toggle("hi", i === pick)));
    bright.forEach((el) => el.classList.toggle("hi", pick < 0));
    read.textContent = pick < 0 ? "rest" : "bar " + (pick + 1);
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => {
      // the bird answers on the plane it hangs in; the candle is the one whose rest centre is nearest on screen
      over = unproj(C, p[0], p[1], BZ);
      pick = bars.reduce((best, b, i) => (Math.abs(b.cx - p[0]) < Math.abs(bars[best].cx - p[0]) ? i : best), 0);
      retarget();
    },
    leave: () => { over = null; pick = -1; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  retarget();

  return {
    set: (v) => { R = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "kestrel",
  means: "A kestrel hangs over four candlesticks: it banks, pitches and sinks toward the pointer, less the farther off it is.",
  rules: [1, 3, 5, 8],
  range: [28, 52, 90],
  tour: [[150, 120], [262, 110], [214, 190], null],
  mount,
});
