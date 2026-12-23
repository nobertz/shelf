// The koi pond: a sunken bowl ringed with stones, koi that drift about in it, and lily pads. The water's surface is
// drawn by garden.js along with the puddles.
// Drop something in and the koi scatter, then come back and circle it. Tap the water and they come to be fed.
//
// How they swim: a koi only ever goes where its nose points, and it can only turn as fast as it's moving, so it can't
// spin on the spot or slide sideways. Each keeps to its own depth, two to a level, so they pass over and under one
// another; the two on a level steer round each other. Even the shallowest keeps its back under the water.
import * as THREE from 'three';
import { sculpt } from './sculpt.js';
import { mergeAll, placed, rng } from './foliage.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lin = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// the pond's outline: how far out the edge is in each direction (1 is the plain ellipse). The same sum in both languages.
export const POND_EDGE = 'float pondR(float a){return 1.+.075*sin(a*3.+.6)+.05*sin(a*5.+2.1);}';
const pondR = a => 1 + .075 * Math.sin(a * 3 + .6) + .05 * Math.sin(a * 5 + 2.1);
const DEEP = .3, SURF = -.025;

// one koi, nose toward +z, about 34 cm long
function koiGeom(paint) {
  const body = sculpt([['e', 0, 0, .115, .03, .031, .045], ['c', 0, .002, .09, 0, .003, -.02, .034, .037], ['c', 0, .003, -.02, 0, .002, -.15, .036, .011]], { k: .02, cell: .0062, paint });
  const P = [], C = [], fin = (pts, col, tip) => { for (let i = 1; i < pts.length - 1; i++) for (const k of [0, i, i + 1]) { P.push(...pts[k]); C.push(...(k ? tip : col)); } };
  const tail = lin('#f4ece0'), t2 = paint(0, .03, -.15);
  fin([[0, .003, -.145], [0, .012, -.16], [.012, .05, -.235], [.006, .022, -.215], [0, .004, -.2], [-.006, -.018, -.215], [-.012, -.045, -.23], [0, -.008, -.16]], t2, tail);
  for (const s of [-1, 1]) { fin([[s * .026, -.012, .07], [s * .05, -.014, .072], [s * .082, -.018, .05], [s * .078, -.02, .028], [s * .04, -.014, .04]], tail, tail); fin([[s * .018, -.022, -.035], [s * .042, -.026, -.045], [s * .036, -.026, -.068], [s * .014, -.02, -.05]], tail, tail); }
  fin([[0, .034, .03], [0, .06, .01], [0, .056, -.02], [0, .042, -.06], [0, .028, -.07]], t2, tail);
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); f.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); f.computeVertexNormals();
  const eyes = [-1, 1].map(s => { const e = new THREE.SphereGeometry(.0055, 6, 5); e.translate(s * .025, .008, .128); e.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(e.attributes.position.count * 3), 3)); return e; });
  return mergeAll([body, f, ...eyes]);
}
const spot = (x, z, r, rag, seed) => (X, Y, Z) => { const d = Math.hypot((X - x) * 1.3, Z - z) + rag * Math.sin(X * 120 + seed) * Math.sin(Z * 90 + seed * 2); return clamp((r - d) / .006, 0, 1) * clamp((Y + .012) / .01, 0, 1); };
const W = lin('#f6efe4'), RED = lin('#e0401c'), INK = lin('#17181c'), GOLD = lin('#f0a21e'), CREAM = lin('#f3ddb0');
const COATS = [
  (() => { const a = spot(0, .105, .034, .004, 1), b = spot(.008, .02, .036, .006, 2), c = spot(-.006, -.085, .03, .005, 3); return (x, y, z) => mix(W, RED, Math.max(a(x, y, z), b(x, y, z), c(x, y, z))); })(),          // white with red (kohaku)
  (x, y, z) => mix(GOLD, CREAM, clamp((-y - .004) / .02, 0, 1) * .8),                                                                                                                                              // all gold (ogon)
  (() => { const a = spot(-.01, .06, .04, .007, 4), b = spot(.01, -.05, .035, .006, 5), k = spot(.014, .1, .018, .004, 6), k2 = spot(-.012, .0, .02, .004, 7), k3 = spot(.004, -.1, .02, .004, 8); return (x, y, z) => mix(mix(W, RED, Math.max(a(x, y, z), b(x, y, z))), INK, Math.max(k(x, y, z), k2(x, y, z), k3(x, y, z))); })(), // three colours (sanke)
  (() => { const a = spot(0, .118, .024, .002, 9); return (x, y, z) => mix(W, RED, a(x, y, z)); })(),                                                                                                               // one red cap (tancho)
  (() => { const a = spot(0, .07, .05, .009, 10), b = spot(0, -.06, .05, .009, 11); return (x, y, z) => mix(lin('#e8652a'), INK, .8 * Math.max(0, 1 - a(x, y, z) - b(x, y, z))); })(),                              // orange and black
];

export function buildPond(grp, U, P, gy, stoneMat, rockGeom, C, ripple) {
  const at = (a, k, y = 0) => new THREE.Vector3(P.x + Math.cos(a) * P.rx * pondR(a) * k, gy + y, P.z + Math.sin(a) * P.rz * pondR(a) * k);
  /* --- the bowl --- */
  const n = 64, prof = [[1.04, .0], [1.0, -.05], [.95, -.17], [.84, -.26], [.55, -DEEP], [0, -DEEP - .02]], V = [], I = [], K = [], r = rng(8);
  prof.forEach(([k, y], j) => { for (let i = 0; i <= n; i++) { const p = at(i / n * PI * 2, k, y + (j > 1 ? Math.sin((i % n) * 1.7 + j) * .008 : 0)); V.push(p.x, p.y, p.z); const l = .72 - j * .05 + .08 * Math.sin(p.x * 9 + p.z * 7) + r() * .05; K.push(.13 * l, .17 * l, .12 * l); } });
  for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); bg.setIndex(I); bg.computeVertexNormals(); { const N = bg.attributes.normal; for (let q = (prof.length - 2) * (n + 1); q < N.count; q++) N.setXYZ(q, 0, -1, 0); }   // (seen from their back, so these point down)
  grp.add(new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));
  /* --- stones set round the edge, no two the same --- */
  const S = []; let a = .2, i = 0;
  while (a < PI * 2 + .1) {
    const front = Math.sin(a) > .35, s = (front ? .1 : .14) + r() * (front ? .05 : .12), p = at(a, 1.05); i++;
    S.push(placed(rockGeom(i + 50, .62, front ? .25 : .55, 10), p.x, gy - .035, p.z, r() * 6, new THREE.Vector3(s * (1 + r() * .3), s * (.8 + r() * .3), s)));
    C.push({ t: 'ell', x: p.x, y: gy - .035, z: p.z, rx: s * 1.05, ry: s * .5, rz: s });
    a += s * 1.75 / Math.hypot(P.rx * Math.sin(a), P.rz * Math.cos(a));
  }
  for (const [q, s] of [[3.4, .075], [4.1, .09], [5.3, .08], [6.0, .085]]) { const p = at(q, 1.24); S.push(placed(rockGeom(q * 9 | 0, .6, .5, 8), p.x, gy - .02, p.z, q, s)); }
  grp.add(new THREE.Mesh(mergeAll(S), stoneMat));
  /* --- lily pads and two lotus flowers --- */
  const pads = [], L = [], put = (g, c, vary = 0) => { const m = g.attributes.position.count, q = new Float32Array(m * 3), k = lin(c), v = 1 + (r() - .5) * vary; for (let j = 0; j < m; j++) q.set([k[0] * v, k[1] * v, k[2] * v], j * 3); g.setAttribute('color', new THREE.BufferAttribute(q, 3)); return g.index ? g.toNonIndexed() : g; };
  for (const [q, k, s] of [[-.35, .8, .13], [-.1, .7, .1], [-.62, .84, .11], [.18, .84, .12], [-.85, .72, .085], [3.75, .82, .12], [4.05, .74, .095], [3.5, .7, .08], [2.6, .84, .09]]) { const p = at(q, k, SURF + .006); pads.push(p); L.push(placed(put(new THREE.CircleGeometry(s, 22, .25, PI * 2 - .5).rotateX(-PI / 2), r() < .5 ? '#4f7d3a' : '#416e38', .3), p.x, p.y + r() * .004, p.z, r() * 6)); }
  for (const [q, k, c, s] of [[-.22, .86, '#f3a9c2', 1], [3.86, .9, '#f7f0ea', .85]]) {
    const p = at(q, k, SURF + .02);
    for (const [m, tilt, len, w] of [[9, .35, .06, .021], [8, .8, .054, .019], [6, 1.2, .045, .016]]) for (let j = 0; j < m; j++) { const g = new THREE.SphereGeometry(1, 8, 6); g.scale(w * s, .005, len * .5 * s); g.translate(0, 0, len * .5 * s); g.rotateX(-tilt); g.rotateY(j / m * PI * 2 + tilt); L.push(placed(put(g, c, .12), p.x, p.y, p.z)); }
    L.push(placed(put(new THREE.SphereGeometry(.011 * s, 8, 6), '#f2c640'), p.x, p.y + .012, p.z));
  }
  const lily = new THREE.Mesh(mergeAll(L), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, side: THREE.DoubleSide })); lily.renderOrder = 2; grp.add(lily);

  /* --- koi --- */
  const LEVEL = [-.082, -.15, -.212], ROOM = [.8, .74, .64];   // how deep each level is, and how near the edge it can go before the bowl gets too shallow
  const geos = COATS.map(koiGeom), koi = [0, 1, 2, 3, 4, 0].map((c, j) => {
    const u = { value: j * 1.3 }, am = { value: 1 }, bd = { value: 0 }, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: THREE.DoubleSide, color: new THREE.Color(1.5, 1.5, 1.5) });
    // the wave runs down the body to the tail, and the whole fish curves into a turn
    m.onBeforeCompile = sh => { sh.uniforms.PH = u; sh.uniforms.AM = am; sh.uniforms.BD = bd; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float PH,AM,BD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat kb=smoothstep(.12,-.22,position.z);transformed.x+=sin(PH+position.z*15.)*.026*kb*AM-BD*kb*kb*.075-BD*max(position.z-.03,0.)*-.18;transformed.y+=abs(position.x)>.04?sin(PH*.5)*.005:0.;'); };
    m.customProgramCacheKey = () => 'koi2';
    const lv = j % 3, s = [1.12, 1.2, 1, .92, 1.05, .8][j], q = j / 6 * PI * 2; const mesh = new THREE.Mesh(geos[c], m); mesh.scale.setScalar(s); grp.add(mesh);
    return { mesh, u, am, bd, s, lv, p: at(q, .5), yaw: PI - q, turn: 0, roll: 0, sp: .06, y: LEVEL[lv], pitch: 0, seed: j * 7.31, pace: .85 + (j * .37 % 1) * .4, panic: 0, away: 0, slot: j, late: 0 };
  });
  const inside = (x, z, k) => { const ex = (x - P.x) / P.rx, ez = (z - P.z) / P.rz; return Math.hypot(ex, ez) < pondR(Math.atan2(ez, ex)) * k; };
  const out = (x, z) => { const ex = (x - P.x) / P.rx, ez = (z - P.z) / P.rz; return Math.hypot(ex, ez) / pondR(Math.atan2(ez, ex)); };   // 0 in the middle, 1 at the edge
  const ang = (a, b) => { let d = (b - a) % (PI * 2); if (d > PI) d -= PI * 2; if (d < -PI) d += PI * 2; return d; };
  let food = [];
  const pellet = new THREE.InstancedMesh(new THREE.SphereGeometry(.007, 6, 5), new THREE.MeshStandardMaterial({ color: 0xa8743c, roughness: .8 }), 12); pellet.count = 0; pellet.frustumCulled = false; pellet.renderOrder = 2; grp.add(pellet); const Mx = new THREE.Matrix4();

  function scare(p) { for (const k of koi) { const d = Math.hypot(k.p.x - p.x, k.p.z - p.z); k.panic = 1.1 + Math.random() * .8 - Math.min(.5, d * .4); k.away = Math.atan2(k.p.x - p.x, k.p.z - p.z) + (Math.random() - .5) * .7; k.late = 1.5 + Math.random() * 4; } }
  function feed(p) { food = []; for (let i = 0; i < 9; i++) { const x = p.x + (Math.random() - .5) * .42, z = p.z + (Math.random() - .5) * .3; if (inside(x, z, .74)) food.push({ x, z, by: null, t: 0 }); } ripple(p.x, p.z, .3); return food.length; }
  // which way a koi would like to be going, and how fast
  function wish(k, t, book) {
    if (k.panic) return [k.away, .62];
    if (food.length) { // each picks a crumb nobody else has picked
      if (!food.includes(k.eat)) { let b = null, bd = 9; for (const f of food) if (!f.by) { const d = Math.hypot(f.x - k.p.x, f.z - k.p.z); if (d < bd) { bd = d; b = f; } } k.eat = b; if (b) b.by = k; }
      const f = k.eat; if (f) { const nx = k.p.x + Math.sin(k.yaw) * .13 * k.s, nz = k.p.z + Math.cos(k.yaw) * .13 * k.s, d = Math.hypot(f.x - nx, f.z - nz), a = Math.atan2(f.x - k.p.x, f.z - k.p.z);
        if (d < .05) { food.splice(food.indexOf(f), 1); k.eat = null; ripple(f.x, f.z, .13); }
        // too close and off to one side to turn onto it: swim on and come round again
        if (d < .22 && Math.abs(ang(k.yaw, a)) > 1.2) return [k.yaw, .16]; return [a, d < .3 ? .13 : .24]; }
    } else if (book && k.late <= 0) { // round it they go, all the same way, the two on a level on opposite sides
      const cx = P.x + (book.x - P.x) * .8, cz = P.z + (book.z - P.z) * .8, R = .34 + k.lv * .07, ex = (k.p.x - cx), ez = (k.p.z - cz) * 1.25, a = Math.atan2(ez, ex) + .55;
      return [Math.atan2(cx + Math.cos(a) * R - k.p.x, cz + Math.sin(a) * R / 1.25 - k.p.z), .085 * k.pace];
    }
    // nothing doing: wander. Two slow waves that never line up, so it never repeats
    return [k.yaw + 1.1 * (Math.sin(t * .17 * k.pace + k.seed) + .7 * Math.sin(t * .071 + k.seed * 2.3)) * .5, (.062 + .03 * Math.sin(t * .11 + k.seed * 1.7)) * k.pace];
  }
  function update(t, dt, book) {
    for (const f of food) { f.t += dt; if (f.t > 25) f.gone = true; } if (food.some(f => f.gone)) food = food.filter(f => !f.gone);
    for (const k of koi) {
      k.panic = Math.max(0, k.panic - dt); if (!k.panic) k.late -= dt; let [want, sp] = wish(k, t, book), w = 1, near = 0;
      // steer in from the edge well before getting there
      const look = .16 + k.sp * .7, ax = k.p.x + Math.sin(k.yaw) * look, az = k.p.z + Math.cos(k.yaw) * look, o = Math.max(out(ax, az), out(k.p.x, k.p.z)), room = ROOM[k.lv], e = clamp((o - room + .16) / .22, 0, 1);
      if (e > 0) { const home = Math.atan2((P.x - k.p.x) * .55 + (Math.sin(k.yaw) * P.rx) * .3, P.z - k.p.z), side = ang(k.yaw, home); want = k.yaw + ang(want, k.yaw) * -(1 - e) + side * e; w = 1 + e; if (k.panic) k.away += ang(k.away, home) * Math.min(1, dt * 5) * e; }
      // round the book, wherever it has got to on its way down
      if (book) { const dx = book.x - k.p.x, dz = book.z - k.p.z, d = Math.hypot(dx, dz), b = ang(k.yaw, Math.atan2(dx, dz)); if (d < .34 && Math.abs(b) < 1.7) { want = k.yaw - Math.sign(b || 1) * (1 - d / .34) * 3; w = Math.max(w, 1.9); } }
      // and round anyone else at the same depth who's in the way
      for (const n of koi) if (n !== k && n.lv === k.lv) { const dx = n.p.x - k.p.x, dz = n.p.z - k.p.z, d = Math.hypot(dx, dz); if (d < .55) { const b = ang(k.yaw, Math.atan2(dx, dz)), c = 1 - d / .55, ahead = Math.abs(b) < 1.9; if (ahead) { want -= Math.sign(b || k.slot - 2.5) * c * 2.4; w = Math.max(w, 1 + c * 1.4); } if (Math.abs(b) < 1) sp *= 1 - c * .6; else if (Math.abs(b) > 2) sp *= 1 + c * .7; near = Math.max(near, sm(.55, .25, d)); } }
      k.sp += (sp - k.sp) * (1 - Math.exp(-dt * (sp > k.sp ? (k.panic ? 7 : 1.1) : .9)));
      // the most it can turn at this speed; and it eases into and out of a turn
      const most = (.22 + k.sp * 5.2) * w, target = clamp(ang(k.yaw, want) * 1.6, -most, most); k.turn += (target - k.turn) * (1 - Math.exp(-dt * (k.panic ? 9 : 2.6)));
      k.yaw += k.turn * dt; k.p.x += Math.sin(k.yaw) * k.sp * dt; k.p.z += Math.cos(k.yaw) * k.sp * dt;
      const lim = out(k.p.x, k.p.z); if (lim > room + .08) { const f = 1 - (lim - room - .08) * Math.min(1, dt * 4); k.p.x = P.x + (k.p.x - P.x) * f; k.p.z = P.z + (k.p.z - P.z) * f; }
      // up for food, down when frightened, otherwise at home on its own level
      const eat = k.eat && food.includes(k.eat) ? clamp(1 - Math.hypot(k.eat.x - k.p.x, k.eat.z - k.p.z) / .5, 0, 1) : 0, y = LEVEL[k.lv] * (1 - eat) + LEVEL[0] * eat - (k.panic ? .03 : 0) + .006 * Math.sin(t * .4 + k.seed) - (k.slot > 2 ? near * .034 : 0), v = clamp((y - k.y) * 1.3, -.09, .09); k.y += v * dt;
      k.pitch += (clamp(-v / Math.max(.05, k.sp), -.4, .4) - k.pitch) * (1 - Math.exp(-dt * 3));
      k.u.value += dt * (2.2 + k.sp * 30); k.am.value += ((.35 + Math.min(1, k.sp * 3.2)) - k.am.value) * (1 - Math.exp(-dt * 3)); k.bd.value += (clamp(k.turn * .8, -1, 1) - k.bd.value) * (1 - Math.exp(-dt * 4));
      k.mesh.position.set(k.p.x, gy + SURF + k.y, k.p.z); k.roll += (clamp(-k.turn * .22, -.22, .22) - k.roll) * (1 - Math.exp(-dt * 4)); k.mesh.rotation.set(k.pitch, k.yaw, k.roll, 'YXZ');
    }
    pellet.count = food.length; food.forEach((f, i) => { Mx.makeTranslation(f.x, gy + SURF + .006, f.z); pellet.setMatrixAt(i, Mx); }); pellet.instanceMatrix.needsUpdate = true;
  }
  // where something heavy ends up: on the bottom, clear of the sloping sides
  function rest(p) { const o = out(p.x, p.z), f = o > .42 ? .42 / o : 1; return new THREE.Vector3(P.x + (p.x - P.x) * f, gy - DEEP, P.z + (p.z - P.z) * f); }
  return { update, scare, feed, inside, rest, koi, surf: gy + SURF };
}
