// The koi pond: a sunken bowl ringed with stones, koi that wander about in it, lily pads, and a bamboo spout
// (shishi-odoshi) that fills, tips and knocks. The water's surface is drawn by garden.js along with the puddles.
// Drop something in and the koi scatter, then come back to see what it was. Tap the water and they come to be fed.
import * as THREE from 'three';
import { sculpt } from './sculpt.js';
import { limb, mergeAll, placed, rng } from './foliage.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lin = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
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

  /* --- the bamboo spout --- */
  const cane = new THREE.MeshStandardMaterial({ color: 0x9aa05e, roughness: .45 }), sx = P.x - 1.62, sz = P.z + .34, sy = gy + .27, still = [];
  for (const s of [-1, 1]) still.push(placed(new THREE.CylinderGeometry(.014, .016, .4, 8), sx, gy + .2, sz + s * .055)); still.push(placed(new THREE.CylinderGeometry(.007, .007, .15, 6).rotateX(PI / 2), sx, sy, sz));
  still.push(placed(new THREE.CylinderGeometry(.021, .023, .62, 9), sx - .3, gy + .31, sz + .02), limb([new THREE.Vector3(sx - .33, gy + .55, sz + .02), new THREE.Vector3(sx + .06, gy + .5, sz)], .015, .014, 2, 8)); grp.add(new THREE.Mesh(mergeAll(still), cane));
  const arm = new THREE.Group(); arm.position.set(sx, sy, sz); grp.add(arm);
  const tube = new THREE.CylinderGeometry(.026, .024, .52, 10).rotateZ(PI / 2); tube.translate(.05, 0, 0); arm.add(new THREE.Mesh(mergeAll([tube, ...[-.12, .1].map(x => { const g = new THREE.TorusGeometry(.026, .003, 5, 12).rotateY(PI / 2); g.translate(x, 0, 0); return g; })]), cane));
  const wet = new THREE.MeshBasicMaterial({ color: 0xc8d8e0, transparent: true, opacity: .4, depthWrite: false }), trickle = new THREE.Mesh(new THREE.CylinderGeometry(.003, .004, .2, 5), wet); trickle.position.set(sx + .075, sy + .12, sz); grp.add(trickle);
  const pour = new THREE.Mesh(new THREE.CylinderGeometry(.006, .012, .24, 6), wet); pour.position.set(sx + .3, gy + .05, sz); pour.visible = false; grp.add(pour);
  let tip = 3;

  /* --- koi --- */
  const geos = COATS.map(koiGeom), koi = [0, 1, 2, 3, 4, 0].map((c, j) => {
    const u = { value: j * 1.3 }, am = { value: 1 }, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .35, side: THREE.DoubleSide, color: new THREE.Color(1.5, 1.5, 1.5) });
    m.onBeforeCompile = sh => { sh.uniforms.PH = u; sh.uniforms.AM = am; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float PH,AM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat kb=smoothstep(.12,-.22,position.z);transformed.x+=sin(PH+position.z*17.)*.034*kb*AM+sin(PH*.5)*.01*kb;transformed.y+=abs(position.x)>.04?sin(PH*.7)*.006:0.;'); };
    m.customProgramCacheKey = () => 'koi';
    const mesh = new THREE.Mesh(geos[c], m), s = [1.12, 1.2, 1, .92, 1.05, .8][j], q = j / 6 * PI * 2; mesh.scale.setScalar(s); grp.add(mesh);
    return { mesh, u, am, p: at(q, .5), yaw: q, sp: .1, y: -.1 - (j % 3) * .035, goal: at(q + 1, .6), t: j, panic: 0, slot: j };
  });
  const inside = (x, z, k) => { const ex = (x - P.x) / P.rx, ez = (z - P.z) / P.rz; return Math.hypot(ex, ez) < pondR(Math.atan2(ez, ex)) * k; };
  let lure = null, food = [];
  const pellet = new THREE.InstancedMesh(new THREE.SphereGeometry(.007, 6, 5), new THREE.MeshStandardMaterial({ color: 0xa8743c, roughness: .8 }), 12); pellet.count = 0; pellet.frustumCulled = false; pellet.renderOrder = 2; grp.add(pellet); const Mx = new THREE.Matrix4();

  function scare(p) { for (const k of koi) { const d = Math.hypot(k.p.x - p.x, k.p.z - p.z); k.panic = 1.6 + Math.random(); const a = Math.atan2((k.p.z - p.z) / P.rz, (k.p.x - p.x) / P.rx) + (Math.random() - .5); k.goal = at(a, .82); k.t = 2 + d; } }
  function feed(p) { food = []; for (let i = 0; i < 9; i++) { const x = p.x + (Math.random() - .5) * .3, z = p.z + (Math.random() - .5) * .2; if (inside(x, z, .88)) food.push({ x, z }); } ripple(p.x, p.z, .3); return food.length; }
  function update(t, dt, book) {
    lure = book || (food.length ? food[0] : null);
    for (const k of koi) {
      k.t -= dt; k.panic = Math.max(0, k.panic - dt);
      if (!k.panic && food.length) { // off after the nearest crumb
        let best = null, bd = 9; for (const f of food) { const d = Math.hypot(f.x - k.p.x, f.z - k.p.z); if (d < bd) { bd = d; best = f; } } k.goal.set(best.x, 0, best.z);
        const nx = k.p.x + Math.sin(k.yaw) * .13, nz = k.p.z + Math.cos(k.yaw) * .13; if (Math.hypot(best.x - nx, best.z - nz) < .07) { food.splice(food.indexOf(best), 1); ripple(best.x, best.z, .16); }
      } else if (!k.panic && book) { const q = k.slot / 6 * PI * 2 + Math.sin(t * .3 + k.slot) * .3; k.goal.set(book.x + Math.cos(q) * .4, 0, book.z + Math.sin(q) * .35); }
      else if (k.t < 0 || Math.hypot(k.goal.x - k.p.x, k.goal.z - k.p.z) < .16) { k.goal = at(Math.random() * PI * 2, .25 + Math.random() * .5); k.t = 4 + Math.random() * 6; }
      const dx = k.goal.x - k.p.x, dz = k.goal.z - k.p.z, d = Math.hypot(dx, dz), near = book && !k.panic && d < .1;
      let want = Math.atan2(near ? book.x - k.p.x : dx, near ? book.z - k.p.z : dz), da = (want - k.yaw) % (PI * 2); if (da > PI) da -= PI * 2; if (da < -PI) da += PI * 2;
      const top = k.panic ? 1.0 : food.length ? .42 : near ? .015 : .11 + .05 * Math.sin(k.slot * 2.1 + t * .2); k.sp += (top * (Math.abs(da) > 1.4 ? .5 : 1) - k.sp) * (1 - Math.exp(-dt * 3));
      k.yaw += clamp(da, -1, 1) * Math.min(1, dt * (k.panic ? 6 : 1.7)); k.p.x += Math.sin(k.yaw) * k.sp * dt; k.p.z += Math.cos(k.yaw) * k.sp * dt;
      for (const o of koi) if (o !== k) { const ox = k.p.x - o.p.x, oz = k.p.z - o.p.z, q = Math.hypot(ox, oz); if (q < .22 && q > .001) { k.p.x += ox / q * (.22 - q) * dt * 2.2; k.p.z += oz / q * (.22 - q) * dt * 2.2; } }
      if (!inside(k.p.x, k.p.z, .84)) { const q = Math.atan2((k.p.z - P.z) / P.rz, (k.p.x - P.x) / P.rx), e = at(q, .84); k.p.x += (e.x - k.p.x) * Math.min(1, dt * 8); k.p.z += (e.z - k.p.z) * Math.min(1, dt * 8); if (k.t > 1 && !food.length && !book && !k.panic) { k.goal = at(q + 2 + Math.random(), .4); } }
      const rise = (food.length || book) && !k.panic ? -.062 : k.panic ? -.17 : -.095 - (k.slot % 3) * .035; k.y += (rise - k.y) * Math.min(1, dt * 1.6);
      k.u.value += dt * (3 + k.sp * 26); k.am.value = .5 + Math.min(1, k.sp * 2.6); k.mesh.position.set(k.p.x, gy + SURF + k.y + .02, k.p.z); k.mesh.rotation.set((food.length || near) && !k.panic ? -.22 : 0, k.yaw, clamp(-da, -.4, .4) * .5);
    }
    pellet.count = food.length; food.forEach((f, i) => { Mx.makeTranslation(f.x, gy + SURF + .006, f.z); pellet.setMatrixAt(i, Mx); }); pellet.instanceMatrix.needsUpdate = true;
    // fills for ten seconds, tips, pours, swings back and knocks on its stone
    tip += dt; const c = tip % 12, was = (tip - dt) % 12, ang = c < 10 ? .3 : c < 10.5 ? .3 - .85 * ((c - 10) / .5) ** 2 : c < 11.5 ? -.55 : c < 11.75 ? -.55 + .85 * ((c - 11.5) / .25) ** 2 : .3 + .05 * Math.sin((c - 11.75) * 50) * Math.exp(-(c - 11.75) * 14);
    arm.rotation.z = ang; pour.visible = c > 10.45 && c < 11.4; if (was < 10.6 && c >= 10.6) { ripple(sx + .42, sz, .4); api.onPour && api.onPour(); } if (was < 11.75 && c >= 11.75 && api.onKnock) api.onKnock();
  }
  const api = { update, scare, feed, inside, koi, surf: gy + SURF, onKnock: null, onPour: null };
  return api;
}
