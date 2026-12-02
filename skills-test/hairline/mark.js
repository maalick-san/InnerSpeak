/**
 * Mark: the Kestrel mark built as an object, a chevron of two wings standing
 * on its keel on a small plinth, and a round head above the notch. It stands
 * facing the camera, so its proportions are the drawing's. The pointer's
 * place across the mark bends the wings: the one it is over curls up at the
 * tip, the other droops, each on its own spring. The slider is the bend, in
 * the mark's own units at the tip.
 *
 * The pattern: a continuous answer on two springs, a falloff by distance, a
 * hit test on the pointer's place across the rest pose, and a rest that leans.
 */
const {
  Cam, circ, clamp, fillet, fit, hull, open, poly, prism, proj, rings, seg,
  spring, stepS, disposer, mk, pointer, put, register, solid,
} = HL;

// the drawing's own numbers, in its units: a is across from the keel, h is up from the chevron's foot
const SPAN = 26, RISE = 18, THICK = 11, HEAD_H = 36, HEAD_R = 6.5;
// one unit of the drawing in world units, its depth, and the stretch that undoes the camera's squash of height
const U = 2.1, DEEP = 6, TALL = 1 / Math.sqrt(0.75), N = 10, REST = [2.4, -1.6], Q = Math.SQRT1_2;

/** A wing's outline bent by b at the tip, counter-clockwise: foot edge out to the tip, then the top edge back to the keel. */
function wing(side, b) {
  const pts = [], rs = [];
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([side * SPAN * u, RISE * u + b * u * u]); rs.push(i === N ? 1.3 : 0); }
  for (let i = N; i >= 0; i--) { const u = i / N; pts.push([side * SPAN * u, RISE * u + b * u * u + THICK]); rs.push(i === N ? 1.3 : 0); }
  if (side < 0) { pts.reverse(); rs.reverse(); }
  return fillet(pts, rs, 3).filter((p, i, all) => { const q = all[(i + 1) % all.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; });
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let bend = value, over = null;

  const C = Cam(45, 0.5, 2.05);
  /** A point of the mark, a across, h up, t toward the viewer, in the world. */
  const world = (a, h, t) => [(a * U + t) * Q, (t - a * U) * Q, h * U * TALL];
  fit(C, [world(-SPAN, 0, 0), world(SPAN, 0, 0), world(0, -3, 12), world(0, HEAD_H + HEAD_R + 4, -DEEP / 2)], 200, 166);
  const P = proj(C), W = (a, h, t) => P(...world(a, h, t));

  // the plinth under the keel, then the head, then the wings
  const g = mk("g", {}, svg);
  const [pr, pi] = rings(-15, -15, 15, 15, 7, 1.8);
  put(solid(g), prism(P, () => true, pr, pi, -5, 0));
  const head = solid(g), ring = circ(HEAD_R, 28);
  const disc = (t) => ring.map((q) => W(q.u, HEAD_H + q.v, t));
  put(head, { sil: poly(hull(disc(-DEEP / 2).concat(disc(DEEP / 2)))), crease: open(disc(DEEP / 2).filter((_, i) => ring[i].v >= -0.01)) });

  const wings = [-1, 1].map((side, k) => ({
    side, sp: spring(REST[k]), drawn: NaN,
    plate: mk("path", { class: "fo" }, g), crease: mk("path", { class: "nf lo" }, g), sil: mk("path", { class: "nf sil" }, g),
  }));

  /** One wing, bent: the swept plate as fill, its front top edges as the crease, and the outline that is left as the silhouette. */
  function draw(w) {
    const b = w.sp.x;
    if (b === w.drawn) return;
    w.drawn = b;
    const pts = wing(w.side, b), n = pts.length;
    const F = pts.map(([a, h]) => W(a, h, DEEP / 2)), K = pts.map(([a, h]) => W(a, h, -DEEP / 2));
    let body = poly(K) + poly(F), crease = "", sil = "", last = null;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, keel = Math.abs(pts[i][0]) < 1e-6 && Math.abs(pts[j][0]) < 1e-6;
      body += poly([F[i], F[j], K[j], K[i]]);
      if (keel) { last = null; continue; }
      // counter-clockwise, an edge running back toward smaller a has the plate under it: it is a top edge
      const top = (pts[j][0] - pts[i][0]) * w.side < 0 === w.side > 0;
      if (top) { crease += seg(F[i], F[j]); sil += seg(K[i], K[j]); } else sil += seg(F[i], F[j]);
      if (last !== null && last !== top) sil += seg(F[i], K[i]);
      last = top;
    }
    w.plate.setAttribute("d", body); w.crease.setAttribute("d", crease); w.sil.setAttribute("d", sil);
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const w of wings) { if (stepS(w.sp, dt)) m = true; draw(w); }
    return m;
  });
  bag.add(B.unregister);

  // the pointer's place across the mark, read on the rest pose: a screen x is an a, whatever the wings are doing
  const x0 = W(0, 0, 0)[0], per = W(1, 0, 0)[0] - x0;
  function retarget() {
    const pick = over === null ? 0 : over < 0 ? -1 : 1;
    wings.forEach((w, k) => {
      const near = over === null ? 0 : Math.exp(-(((over - w.side * 15) / 17) ** 2));
      w.sp.t = over === null ? REST[k] : clamp(bend * (1.6 * near - 0.45), -bend, bend * 1.2);
      w.sil.classList.toggle("hi", w.side === pick);
    });
    head.sil.classList.toggle("hi", pick === 0);
    read.textContent = pick === 0 ? "rest" : pick < 0 ? "left" : "right";
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = clamp((p[0] - x0) / per, -SPAN * 1.6, SPAN * 1.6); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  retarget();

  return {
    set: (v) => { bend = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "mark",
  means: "The Kestrel mark standing on its keel: the wing under the pointer curls up and the other droops.",
  rules: [1, 3, 5, 9],
  range: [3, 7, 12],
  tour: [[120, 150], [200, 170], [280, 150], null],
  mount,
});
