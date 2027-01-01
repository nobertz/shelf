// The people in the city: walkers on both sidewalks, and cyclists in the bike lane. Hit a walker and their hat comes off; now
// and then they throw your book back, or walk away reading it. Get a book in somebody's spokes and they go over the handlebars,
// into the garbage bags if there's any way to reach them. Everybody gets up again, shakes a fist at you and carries on.
// A person's own coordinates: they face +x, y is up from the ground, +z is their right.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { limb, rng } from './foliage.js';
import { CT } from './city.js';
import { blobShadow } from './park.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, sm = t => t * t * (3 - 2 * t), ss = (a, b, x) => sm(clamp((x - a) / (b - a), 0, 1));
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const HIP = .9, CHEST = 1.12, NECK = 1.47, SH = .19, L1 = .41, L2 = .41, A1 = .27, A2 = .26;

/* ---------------- a person ---------------- */
// one skin on eleven bones, coloured by the corner, so each of them is a single draw
export function figure(o) {
  const parts = [], J = [];
  const add = (g, hex, w) => {
    const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position, n = p.count, c = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), k = new THREE.Color(hex);
    for (const a of Object.keys(q.attributes)) if (!['position', 'normal'].includes(a)) q.deleteAttribute(a);
    for (let i = 0; i < n; i++) { c.set([k.r, k.g, k.b], i * 3); const r = typeof w === 'number' ? [w, w, 1] : w(p.getX(i), p.getY(i), p.getZ(i)); si.set([r[0], r[1], 0, 0], i * 4); sw.set([r[2], 1 - r[2], 0, 0], i * 4); }
    q.setAttribute('color', new THREE.BufferAttribute(c, 3)); q.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); q.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); parts.push(q);
  };
  const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 14) => { const g = new THREE.SphereGeometry(r, seg, Math.round(seg * .75)); g.scale(sx, sy, sz); return g.translate(x, y, z); };
  const lathe = (pts, sx, sz = 1) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 20); g.scale(sx, 1, sz); return g; };
  const spine = (x, y) => [0, 1, 1 - ss(1.0, 1.24, y)], b = o.build || 1;
  // legs, shoes
  for (const [s, T, S] of [[-1, 7, 8], [1, 9, 10]]) {
    const z = s * .088, bare = o.skirt && !o.tights, leg = bare ? o.skin : o.tights || o.pants;
    add(limb([V3(0, HIP + .02, z), V3(.012, .7, z), V3(.014, HIP - L1, z), V3(-.006, .28, z), V3(-.01, .07, z)], .088 * b, o.skirt ? .04 : .056, 14, 10), leg, (x, y) => [T, S, ss(.42, .56, y)]);
    add(ball(.06, .012, HIP - L1, z, 1, 1.05, 1), leg, (x, y) => [T, S, ss(.42, .56, y)]);
    add(ball(.062, .05, .05, z, 1.75, .78, .86), o.shoe, S); add(new THREE.BoxGeometry(.22, .022, .1).translate(.05, .012, z), 0x1a1719, S);
  }
  // hips and body, and a coat or a skirt over them
  add(lathe([[0, .8], [.1, .815], [.152, .87], [.155, .96], [.146, 1.03]], .76 * b), o.skirt ? o.top : o.pants, 0);
  add(lathe([[.15, .93], [.153, 1.0], [.143, 1.1], [.158, 1.22], [.178, 1.33], [.165, 1.405], [.1, 1.45], [.055, 1.475]], .74 * b), o.top, spine);
  if (o.coat) { add(lathe([[.178, 1.36], [.172, 1.2], [.163, 1.06], [.178, .9], [.2, .68], [.205, .56]], .82 * b), o.coat, (x, y) => y < .98 ? [0, 0, 1] : spine(x, y)); add(new THREE.BoxGeometry(.012, .78, .03).translate(.145 * b, .98, 0), 0x2a2226, (x, y) => spine(x, y)); }
  if (o.skirt) add(lathe([[.15, 1.0], [.17, .88], [.215, .62], [.225, .54]], .84), o.skirt, 0);
  if (o.scarf) { const g = new THREE.TorusGeometry(.078, .036, 8, 18); g.rotateX(PI / 2); add(g.translate(0, 1.465, 0), o.scarf, 1); add(new THREE.BoxGeometry(.03, .3, .075).translate(.135, 1.3, .05), o.scarf, 1); }
  // arms and hands
  for (const [s, U, E] of [[-1, 3, 4], [1, 5, 6]]) {
    const z = s * SH * b, z2 = s * (SH * b + .03), col = o.coat || o.top, el = 1.4 - A1, hy = el - A2;
    add(ball(.066, 0, 1.392, z, 1, 1, .95), col, U); add(limb([V3(0, 1.4, z), V3(-.004, 1.27, z + s * .012), V3(0, el, z2), V3(.004, el - .12, z2), V3(.004, hy + .02, z2)], .058, .037, 12, 9), col, (x, y) => [U, E, ss(el - .06, el + .06, y)]);
    add(ball(.046, 0, el, z2), col, (x, y) => [U, E, ss(el - .06, el + .06, y)]); add(ball(.042, .006, hy - .03, z2, .8, 1.25, .62), o.skin, E); add(ball(.016, .034, hy - .015, z2 - s * .008, 1, 1.5, 1, 8), o.skin, E);
  }
  // head: neck, a face, hair
  const hy = 1.6; add(limb([V3(-.006, 1.42, 0), V3(0, 1.47, 0), V3(.004, 1.54, 0)], .05, .045, 5, 10), o.skin, (x, y) => [2, 1, ss(1.43, 1.5, y)]);
  add(ball(.105, .006, hy, 0, 1, 1.2, .9, 20), o.skin, 2); add(ball(.075, .026, hy - .062, 0, 1, .8, .86), o.skin, 2); add(ball(.019, .118, hy - .012, 0, 1, .95, .85, 10), new THREE.Color(o.skin).offsetHSL(0, .04, -.05).getHex(), 2);
  for (const s of [-1, 1]) { add(ball(.0172, .094, hy + .021, s * .038, .62, 1.12, 1, 10), 0xf6f0e8, 2); add(ball(.0115, .1035, hy + .019, s * .0365, .45, 1.15, 1, 8), 0x191416, 2); const br = new THREE.BoxGeometry(.012, .008, .034); br.rotateX(s * -.18); add(br.translate(.104, hy + .052, s * .038), o.brow || o.hair, 2); add(ball(.024, -.004, hy - .005, s * .096, .7, 1.2, .45, 8), o.skin, 2); }
  add(new THREE.BoxGeometry(.01, .008, .036).translate(.104, hy - .062, 0), 0x7a3a34, 2);
  if (o.beard) add(ball(.08, .03, hy - .074, 0, 1.02, .78, .92), o.hair, 2); if (o.glasses) for (const s of [-1, 1]) { const g = new THREE.TorusGeometry(.024, .0035, 6, 14); g.rotateY(PI / 2); add(g.translate(.116, hy + .018, s * .037), 0x201a1c, 2); }
  if (o.helmet) { const g = new THREE.SphereGeometry(.128, 18, 10, 0, PI * 2, 0, PI * .5); g.scale(1.14, .98, .98); g.rotateZ(.06); add(g.translate(-.002, hy + .035, 0), o.helmet, 2); for (const z of [-.05, 0, .05]) { const v = new THREE.TorusGeometry(.132, .009, 5, 16, PI); v.scale(1.13, .97, 1); add(v.translate(-.002, hy + .038, z), 0x26242c, 2); } const st = new THREE.TorusGeometry(.104, .006, 5, 18); st.rotateY(PI / 2); st.scale(1, 1.16, .96); add(st.translate(.012, hy - .012, 0), 0x26242c, 2); }
  else if (o.cut !== 'bald') {
    const g = new THREE.SphereGeometry(.114, 18, 12, 0, PI * 2, 0, PI * .56); g.scale(1, 1.16, .96); g.rotateZ(.42); add(g.translate(-.004, hy + .008, 0), o.hair, 2);
    if (o.cut === 'bun') add(ball(.052, -.112, hy + .085, 0), o.hair, 2); if (o.cut === 'long') { add(ball(.1, -.052, hy - .09, 0, .72, 1.5, 1.05), o.hair, 2); } if (o.cut === 'afro') add(ball(.155, -.022, hy + .06, 0, 1, .95, 1, 18), o.hair, 2);
  }
  if (o.bag) { add(new THREE.BoxGeometry(.26, .24, .09).translate(-.02, .93, .245), o.bag, 0); add(limb([V3(-.06, 1.05, .24), V3(-.03, 1.3, .15), V3(.0, 1.44, .1)], .011, .011, 8, 5), o.bag, spine); }
  if (o.pack) { add(new THREE.BoxGeometry(.3, .42, .4).translate(-.285, 1.24, 0), o.pack, 1); add(new THREE.BoxGeometry(.305, .05, .405).translate(-.285, 1.34, 0), 0xf0ead8, 1); }
  const geo = mergeGeometries(parts); geo.scale(1, 1, 1); geo.computeBoundingSphere();
  // the bones
  const bone = (p, x, y, z) => { const q = new THREE.Bone(); q.position.set(x, y, z); if (p) p.add(q); J.push(q); return q; };
  const hips = bone(null, 0, HIP, 0), chest = bone(hips, 0, CHEST - HIP, 0); bone(chest, 0, NECK - CHEST, 0); for (const s of [-1, 1]) { const u = bone(chest, 0, 1.4 - CHEST, s * SH * b); bone(u, 0, -A1, s * .03); } for (const s of [-1, 1]) { const t = bone(hips, 0, 0, s * .088); bone(t, .014, -L1, 0); }
  const mesh = new THREE.SkinnedMesh(geo, o.mat), g = new THREE.Group(); mesh.add(hips); mesh.bind(new THREE.Skeleton(J)); mesh.frustumCulled = false; g.add(mesh); g.scale.setScalar(o.h || 1);
  return { g, mesh, J, head: J[2], handL: J[4], handR: J[6], o, cur: { ...STAND }, H: o.h || 1 };
}
// a pose: how far everything is turned. arms and legs: s swings forward, a lifts out to the side, e bends the elbow, k bends the knee
export const STAND = { y: 0, lean: 0, twist: 0, tilt: 0, hp: 0, hy: 0, hr: 0, ls: 0, la: .08, le: .14, rs: 0, ra: .08, re: .14, lt: 0, lk: 0, rt: 0, rk: 0, lo: 0, ro: 0 };
function pose(R, P) {
  const J = R.J; J[0].position.y = HIP + P.y; J[0].rotation.set(P.tilt, 0, 0); J[1].rotation.set(0, P.twist, -P.lean); J[2].rotation.set(P.hr, P.hy, -P.hp);
  J[3].rotation.set(P.la, 0, P.ls); J[4].rotation.set(0, 0, P.le); J[5].rotation.set(-P.ra, 0, P.rs); J[6].rotation.set(0, 0, P.re);
  J[7].rotation.set(P.lo, 0, P.lt); J[8].rotation.set(0, 0, -P.lk); J[9].rotation.set(-P.ro, 0, P.rt); J[10].rotation.set(0, 0, -P.rk);
}
export function toward(R, P, k) { const c = R.cur; for (const q in STAND) c[q] += ((P[q] == null ? STAND[q] : P[q]) - c[q]) * k; pose(R, c); }
// walking: w is how far through the step, k how big a step
export function walkPose(w, k, o = {}) {
  const s = Math.sin(w), c = Math.cos(w), bend = x => Math.pow(Math.max(0, Math.cos(x + .1)), 1.6) * .86 * k + .05;
  return { y: -.018 * k + .022 * k * Math.cos(2 * w), lean: .045 * k, twist: .1 * s * k, hp: 0, ls: -.46 * s * k, le: .32 * k + .14 * Math.max(0, -s), rs: .46 * s * k, re: .32 * k + .14 * Math.max(0, s), lt: .47 * s * k + .03, lk: bend(w), rt: -.47 * s * k + .03, rk: bend(w + PI), ...o, _c: c };
}
// two bones reaching for a spot, in the plane you see them from: [first angle, second bend]
function reach(dx, dy, a, b, back) { const d = clamp(Math.hypot(dx, dy), .12, a + b - .004), an = Math.atan2(dx, -dy), k = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), e = PI - Math.acos(clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1)); return back ? [an - k, e] : [an + k, e]; }

/* ---------------- a bicycle ---------------- */
const WR = .335, BB = [-.05, .28], SEAT = [-.25, .93], BAR = [.34, 1.02], AX = [-.52, .53];
function buildBike(mat, hex, basket) {
  const g = new THREE.Group(), fr = [], col = (q, h) => { const k = new THREE.Color(h), p = q.index ? q.toNonIndexed() : q; for (const a of Object.keys(p.attributes)) if (!['position', 'normal'].includes(a)) p.deleteAttribute(a); const n = p.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set([k.r, k.g, k.b], i * 3); p.setAttribute('color', new THREE.BufferAttribute(c, 3)); return p; };
  const tube = (a, b, r, h) => fr.push(col(limb([V3(...a), V3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), V3(...b)], r, r, 3, 8), h)), dark = 0x1d1b20, chrome = 0xc4beba;
  const st = [-.2, .76, 0], ht = [.33, .84, 0], hb = [.37, .68, 0]; tube([...BB, 0], st, .017, hex); tube(st, ht, .016, hex); tube([...BB, 0], hb, .019, hex); tube(hb, [.31, .93, 0], .02, hex); tube(st, [-.24, .9, 0], .012, chrome);
  for (const s of [-1, 1]) { tube([...BB, s * .03], [AX[0], WR, s * .05], .009, hex); tube([st[0], st[1], s * .02], [AX[0], WR, s * .05], .008, hex); tube([hb[0], hb[1], s * .03], [AX[1], WR, s * .05], .012, hex); }
  tube([.31, .93, 0], [.325, 1.0, 0], .012, chrome); tube([.325, 1.0, -.27], [.325, 1.0, .27], .011, dark); for (const s of [-1, 1]) { tube([.325, 1.0, s * .27], [.24, 1.01, s * .29], .016, dark); }
  const sd = new THREE.SphereGeometry(.1, 12, 8); sd.scale(1.35, .36, .72); fr.push(col(sd.translate(SEAT[0], .925, 0), dark)); for (const s of [0, 1]) { const q = new THREE.TorusGeometry(WR + .022, .012, 6, 18, 1.5); q.scale(1, 1, 3); q.rotateZ(s ? .9 : 1.0); fr.push(col(q.translate(AX[s], WR, 0), hex)); }
  fr.push(col(new THREE.SphereGeometry(.03, 10, 8).translate(.39, .93, 0), 0xfff2cc), col(new THREE.BoxGeometry(.02, .05, .05).translate(-.36, .74, 0), 0xe0301c));
  if (basket) { for (let k = 0; k < 4; k++) { const q = new THREE.BoxGeometry(.24, .012, .3); fr.push(col(q.translate(.53, .82 + k * .055, 0), 0xa9784a)); } fr.push(col(new THREE.BoxGeometry(.2, .1, .26).translate(.53, .86, 0), 0x8a5f38)); for (const [x, z, h] of [[.48, -.06, 0xd9485a], [.56, .05, 0xf0b03c], [.52, .0, 0xf4ece0]]) fr.push(col(new THREE.SphereGeometry(.05, 9, 7).translate(x, 1.06, z), h)); }
  const frame = new THREE.Mesh(mergeGeometries(fr), mat); g.add(frame);
  const wl = [], t = new THREE.TorusGeometry(WR - .016, .018, 8, 36); wl.push(col(t, dark)); wl.push(col(new THREE.TorusGeometry(WR - .04, .01, 6, 36), chrome)); for (let k = 0; k < 18; k++) { const q = new THREE.CylinderGeometry(.0022, .0022, WR - .05, 4); q.translate(0, (WR - .05) / 2, 0); q.rotateZ(k / 18 * PI * 2); wl.push(col(q.translate(0, 0, (k % 2 ? 1 : -1) * .008), 0xe2dcd6)); } const hub = new THREE.CylinderGeometry(.02, .02, .09, 10); hub.rotateX(PI / 2); wl.push(col(hub, chrome));
  const wg = mergeGeometries(wl), wheels = AX.map(x => { const m = new THREE.Mesh(wg, mat); m.position.set(x, WR, 0); g.add(m); return m; });
  const cr = [], ring = new THREE.TorusGeometry(.075, .01, 6, 22); cr.push(col(ring.translate(0, 0, .05), chrome)); for (const s of [-1, 1]) { cr.push(col(new THREE.BoxGeometry(.17, .022, .014).translate(s * .085, 0, s * .068), chrome), col(new THREE.BoxGeometry(.09, .02, .08).translate(s * .17, 0, s * .115), dark)); } const crank = new THREE.Mesh(mergeGeometries(cr), mat); crank.position.set(...BB, 0); g.add(crank);
  return { g, wheels, crank };
}
// how somebody sits on one. c: where the pedals are
function ridePose(c, o = {}) {
  const lean = o.lean == null ? .5 : o.lean, hx = SEAT[0] + .01, hy = .965, P = { lean, hp: -lean * .72, y: 0 };
  for (const [s, t, k] of [[-1, 'lt', 'lk'], [1, 'rt', 'rk']]) { const a = c + (s > 0 ? 0 : PI), px = BB[0] + .17 * Math.cos(a) - .03, py = BB[1] + .17 * Math.sin(a) + .085, r = reach(px - hx, py - hy, L1, L2); P[t] = r[0]; P[k] = r[1]; }
  const sx = hx + (1.4 - CHEST) * Math.sin(lean), sy = hy + (CHEST - HIP) + (1.4 - CHEST) * Math.cos(lean), r = reach(BAR[0] - .07 - sx, BAR[1] + .03 - sy, A1, A2, true); P.ls = P.rs = r[0] + lean; P.le = P.re = r[1]; P.la = P.ra = .12; return P;
}

/* ---------------- hats, cups and phones ---------------- */
export function hats(mat) {
  const col = (q, h) => { const k = new THREE.Color(h), p = q.index ? q.toNonIndexed() : q; for (const a of Object.keys(p.attributes)) if (!['position', 'normal'].includes(a)) p.deleteAttribute(a); const n = p.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set([k.r, k.g, k.b], i * 3); p.setAttribute('color', new THREE.BufferAttribute(c, 3)); return p; }, L = (pts, sx = 1) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 22); g.scale(1, 1, sx); return g; };
  return {
    fedora: (a, b) => new THREE.Mesh(mergeGeometries([col(L([[.205, .012], [.2, -.004], [.118, .004], [.116, .06], [.108, .115], [.07, .125], [.03, .108], [0, .104]], .9), a), col(L([[.1185, .006], [.1185, .036]], .9), b)]), mat),
    beanie: (a, b) => new THREE.Mesh(mergeGeometries([col(L([[.118, -.01], [.121, .04], [.108, .1], [.07, .138], [0, .15]], .94), a), col(L([[.122, -.015], [.128, .01], [.122, .034]], .94), b), col(new THREE.SphereGeometry(.03, 10, 8).translate(0, .165, 0), b)]), mat),
    cap: (a, b) => { const v = new THREE.CylinderGeometry(.1, .1, .01, 18, 1, false, 0, PI); v.scale(1, 1, 1.15); return new THREE.Mesh(mergeGeometries([col(L([[.118, -.005], [.12, .04], [.1, .095], [.05, .122], [0, .126]], .94), a), col(v.translate(.07, .004, 0), b)]), mat); },
    cup: () => new THREE.Mesh(mergeGeometries([col(new THREE.CylinderGeometry(.036, .028, .1, 12), 0xf4ede0), col(new THREE.CylinderGeometry(.037, .037, .014, 12).translate(0, .054, 0), 0x4a3328), col(new THREE.CylinderGeometry(.0365, .032, .04, 12).translate(0, -.004, 0), 0xa8322a)]), mat),
    phone: () => new THREE.Mesh(mergeGeometries([col(new THREE.BoxGeometry(.012, .13, .066), 0x1b1a20), col(new THREE.BoxGeometry(.004, .118, .058).translate(-.0075, 0, 0), 0xbfe0f4)]), mat),
  };
}

/* ---------------- who's out tonight ---------------- */
const SK = ['#e8b894', '#a87452', '#6f4630', '#d0a07c', '#8a5a3c', '#f0c8a8'];
const WALKERS = [
  { skin: SK[0], hair: '#5a3418', top: '#e8dcc4', pants: '#3a3d4a', shoe: '#4a2c1c', coat: '#a87840', scarf: '#8c2f2a', hat: ['fedora', '#4a3a34', '#8c2f2a'], item: 'phone', p: .92 },
  { skin: SK[2], hair: '#1c1618', top: '#d9a03c', pants: '#2f3a52', shoe: '#e8e2d6', cut: 'afro', item: 'cup', bag: '#6a3a2c', p: 1.16, h: .97 },
  { skin: SK[3], hair: '#8a8078', brow: '#9a9088', top: '#5d7350', pants: '#5a5048', shoe: '#3a2a22', beard: 1, glasses: 1, hat: ['cap', '#3c4a5e', '#2b3646'], p: .84, build: 1.14, slow: .82 },
  { skin: SK[5], hair: '#b5602c', top: '#7a4f8a', skirt: '#3c3a5a', tights: '#2b2830', shoe: '#7a3434', cut: 'bun', item: 'cup', p: 1.3, h: .95, build: .92 },
  { skin: SK[1], hair: '#241a1a', top: '#c9c4ba', pants: '#4a5a6e', shoe: '#d8d2c6', hat: ['beanie', '#b8452c', '#f0e6d0'], item: 'phone', p: 1.0 },
  { skin: SK[4], hair: '#1a1416', top: '#efe6d6', pants: '#33313a', shoe: '#201a1c', coat: '#2f5a5c', cut: 'long', bag: '#c08a3a', p: 1.24, h: .96, build: .94 },
  { skin: SK[0], hair: '#8a5a2c', top: '#9c3a2c', pants: '#3f4450', shoe: '#5a3a26', cut: 'short', glasses: 1, hat: ['fedora', '#6a6058', '#2b2830'], p: .96 },
  { skin: SK[1], hair: '#3a2418', top: '#3f6a7a', pants: '#6a5a48', shoe: '#2a2426', beard: 1, hat: ['beanie', '#3a4a3c', '#3a4a3c'], item: 'cup', p: .88, build: 1.08, h: 1.03 },
];
const RIDERS = [
  { skin: SK[3], hair: '#3a2418', top: '#d9642c', pants: '#2b2f3c', shoe: '#e6e0d4', helmet: '#f0ead8', bike: '#2f6a78', p: 1.05 },
  { skin: SK[2], hair: '#1c1618', top: '#e2c04a', pants: '#3a3d4a', shoe: '#c8402c', helmet: '#3c6ab0', bike: '#c8402c', pack: '#2f8a72', p: .94 },
  { skin: SK[5], hair: '#8a4a24', top: '#5a7a9a', pants: '#6a3444', scarf: '#f0dcb0', shoe: '#4a2c1c', helmet: '#d9c27a', bike: '#8fb0a0', basket: 1, lean: .26, p: 1.28, h: .97, build: .93 },
];
const VIEW = -PI / 2;   // which way is toward you
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3();
export function buildPeople(city, hooks) {
  const grp = new THREE.Group(); city.grp.add(grp); const mat = city.std({ vertexColors: true, roughness: .82, envMapIntensity: .28, side: THREE.DoubleSide }), bikeM = city.std({ vertexColors: true, roughness: .35, envMapIntensity: .8 }), H = hats(city.std({ vertexColors: true, roughness: .9, envMapIntensity: .2, side: THREE.DoubleSide }));
  const sfx = (n, a, b) => hooks.sfx && hooks.sfx(n, a, b), loose = []; let time = 0, reachX = 7;
  const C = h => new THREE.Color(h).getHex(), spec = o => { const r = { ...o, mat }; for (const k of ['skin', 'hair', 'brow', 'top', 'pants', 'shoe', 'coat', 'scarf', 'skirt', 'tights', 'helmet', 'bag', 'pack']) if (r[k]) r[k] = C(r[k]); return r; };
  // everybody is made once, the first time they're needed, and then comes by again later
  const cast = WALKERS.map(o => ({ o, busy: false })), crew = RIDERS.map(o => ({ o, busy: false }));
  function person(k) {
    if (k.R) return k; const R = k.R = figure(spec(k.o)); grp.add(R.g); R.g.visible = false; R.sh = blobShadow(.72, .55, .8); grp.add(R.sh); R.sh.visible = false;
    if (k.o.hat) { const [n, a, b] = k.o.hat; R.hat = H[n](a, b); R.hatHome = V3(0, .222 - (n === 'beanie' ? .012 : 0), 0); R.head.add(R.hat); R.hat.position.copy(R.hatHome); R.hat.rotation.z = .07; }
    if (k.o.item) { R.item = H[k.o.item](); R.itemHome = k.o.item === 'cup' ? [V3(.05, -A2 - .03, 0), [0, 0, -1.35]] : [V3(.045, -A2 - .06, 0), [0, 0, -1.75]]; R.handR.add(R.item); } rehang(R); return k;
  }
  function rehang(R) { if (R.hat) { R.head.add(R.hat); R.hat.position.copy(R.hatHome); R.hat.rotation.set(0, 0, .07); R.hatOff = false; } if (R.item) { R.handR.add(R.item); R.item.position.copy(R.itemHome[0]); R.item.rotation.set(...R.itemHome[1]); R.itemOff = false; } }
  // something knocked off somebody: it flies, lands, and lies there till they've gone
  function knockOff(R, m, v) { m.updateWorldMatrix(true, false); const p = m.getWorldPosition(new THREE.Vector3()), q = m.getWorldQuaternion(new THREE.Quaternion()); grp.add(m); m.position.copy(p); m.quaternion.copy(q); loose.push({ m, v, w: V3((Math.random() - .5) * 14, (Math.random() - .5) * 8, (Math.random() - .5) * 14), R }); }
  function stepLoose(dt) { for (const l of [...loose]) { if (l.m.parent !== grp) { loose.splice(loose.indexOf(l), 1); continue; } if (l.v) { l.v.y -= 9.8 * dt; l.m.position.addScaledVector(l.v, dt); const a = l.w.length(); if (a > .1) l.m.quaternion.premultiply(_q.setFromAxisAngle(_v.copy(l.w).normalize(), a * dt)); const g = (l.m.position.z < CT.curb ? CT.ry : CT.gy) + .03; if (l.m.position.y < g) { l.m.position.y = g; l.v.y = Math.abs(l.v.y) > .7 ? -l.v.y * .35 : 0; l.v.x *= .6; l.v.z *= .6; l.w.multiplyScalar(.5); if (!l.v.y && l.v.length() < .2) l.v = null; } } } }

  /* --- walking by --- */
  const walkers = [], PATHS = [{ z: -4.78, dir: 1, next: 3 }, { z: -3.95, dir: -1, next: 9 }, { z: -15.5, dir: 1, next: 1, far: 1 }, { z: -16.2, dir: -1, next: 6, far: 1 }];
  function addWalker(i, x) {
    const P = PATHS[i], free = cast.filter(k => !k.busy); if (!free.length) return null; const k = person(free[Math.random() * free.length | 0]), R = k.R; k.busy = true; rehang(R);
    const w = { k, R, path: P, dir: P.dir, far: !!P.far, x: x == null ? -P.dir * (P.far ? reachX * 1.9 : reachX) : x, z: P.z + (Math.random() - .5) * .24, yaw: P.dir > 0 ? 0 : PI, v0: (1.12 + Math.random() * .25) * (k.o.slow || 1), v: 0, ph: Math.random() * 6, mode: 'walk', t: 0, hitAt: -9, off: { x: 0, y: 0 }, gz: null }; w.v = w.v0; R.g.visible = R.sh.visible = true; walkers.push(w); R.cur = { ...STAND }; stepWalker(w, .001); return w;
  }
  function dropWalker(w) { walkers.splice(walkers.indexOf(w), 1); w.k.busy = false; w.R.g.visible = w.R.sh.visible = false; rehang(w.R); }
  const turnTo = (w, yaw, k) => { let d = (yaw - w.yaw + PI) % (2 * PI); if (d < 0) d += 2 * PI; w.yaw += (d - PI) * k; };
  const carrying = (w, P) => { const it = w.k.o.item; if (it && !w.R.itemOff) { if (it === 'cup') { P.rs = .62 + (P.rs || 0) * .12; P.re = 1.3; } else { P.rs = .5 + (P.rs || 0) * .06; P.re = 1.75; P.hp = .34; } } return P; };
  function stepWalker(w, dt) {
    const R = w.R; w.t += dt; let P, rate = 12;
    if (w.mode === 'walk' && w.gawk != null) { // something's happened: they stop short and have a look
      w.v *= Math.pow(.01, dt); w.x += w.dir * w.v * dt; w.ph += w.v * dt * 4.9; const d = w.gawk - w.x; turnTo(w, Math.atan2(CT.bags.z - w.z < 0 ? 1 : -1, d * 1.2), Math.min(1, dt * 5)); P = { ...walkPose(w.ph, clamp(w.v, 0, 1)), hp: -.08, hy: .1 * Math.sin(w.t * 1.3) }; if (w.v < .3) { P.rs = .9; P.re = 2.2; P.ra = .2; }
    } else if (w.mode === 'walk' || w.mode === 'read') {
      const v = w.mode === 'read' ? .8 : w.v0 * (w.huff ? 1.35 : 1); w.v += (v - w.v) * Math.min(1, dt * 4); w.ph += w.v * dt * 4.9 / R.H; w.x += w.dir * w.v * dt; w.z += ((w.gz == null ? w.path.z : w.gz) - w.z) * Math.min(1, dt * .7); turnTo(w, w.dir > 0 ? 0 : PI, Math.min(1, dt * 7));
      P = carrying(w, walkPose(w.ph, clamp(w.v / 1.25, .3, 1.15)));
      if (w.mode === 'read') { P.ls = P.rs = .55; P.le = P.re = 1.45; P.la = P.ra = -.06; P.hp = .48; P.lean = .08; }
    } else if (w.mode === 'bonk') { // knocked sideways a step, arms up
      const k = Math.exp(-w.t * 2.6); w.v *= Math.pow(.02, dt); w.x += (w.dir * w.v + w.push.x * k * 1.5) * dt; w.z += w.push.z * k * 1.2 * dt; w.ph += dt * 5 * k;
      P = { lean: -.34 * k, tilt: .2 * k * w.side, hp: -.75 * k, hr: .6 * k * w.side, ls: 1.1 * k, la: .7 * k + .1, le: 1.0 * k + .2, rs: 1.2 * k, ra: .7 * k + .1, re: 1.1 * k + .2, lt: .3 * Math.sin(w.ph) * k, rt: -.3 * Math.sin(w.ph) * k, lk: .25 * k, rk: .2 * k, y: -.05 * k }; rate = 24;
      if (w.t > .75) go(w, w.light ? 'huh' : w.far ? 'huff' : 'who');
    } else if (w.mode === 'huh') { turnTo(w, w.dir > 0 ? VIEW * .55 : PI - VIEW * .55, Math.min(1, dt * 6)); const s = Math.sin(w.t * 3.4); P = { hy: s * .8, hp: -.16, rs: 2.5, re: 2.1, ra: .32, le: .2 }; if (w.t > 1.6) go(w, 'walk'); }
    else if (w.mode === 'who') { turnTo(w, VIEW, Math.min(1, dt * 7)); P = { ls: .1, la: .55, le: 1.3, rs: .1, ra: .55, re: 1.3, hp: -.12, hy: Math.sin(w.t * 5) * .2 * Math.exp(-w.t) }; if (w.t > .55) go(w, 'fist'); }
    else if (w.mode === 'fist') { // who threw that
      turnTo(w, VIEW, Math.min(1, dt * 7)); const s = Math.sin(w.t * 15); P = { lean: .16, hp: -.06, hr: .07 * s, rs: 2.35 + .22 * s, re: .95 + .45 * s, ra: .25, ls: .1, la: .5, le: 1.55, lt: .1, rt: -.12, rk: .1, y: -.012 }; if (!w.yelled) { w.yelled = true; sfx('yell', 'hey', w.k.o.p); setTimeout(() => sfx('yell', 'mutter', w.k.o.p), 480); }
      if (w.t > 1.35) { const want = !w.light && hooks.bookFor && hooks.bookFor(w); if (want) { w.want = want; go(w, 'fetch'); } else go(w, 'huff'); }
    } else if (w.mode === 'huff') { w.huff = true; w.mode = 'walk'; w.t = 0; w.has = false; P = R.cur; }
    else if (w.mode === 'fetch') { // over to the book, and picks it up
      const at = hooks.bookAt(), b = w.has || w.t > .5 ? w.spot : at && (w.spot = { x: at.x, z: at.z }); if (!b) { go(w, 'huff'); P = R.cur; } else { const dx = b.x - w.x, dz = b.z - w.z, d = Math.hypot(dx, dz); if (d > .42) { const v = Math.min(1.5, d * 3); w.x += dx / d * v * dt; w.z += dz / d * v * dt; w.ph += v * dt * 4.9; turnTo(w, Math.atan2(-dz, dx), Math.min(1, dt * 9)); P = walkPose(w.ph, .95); w.t = 0; } else { const k = ss(0, .45, w.t) * (1 - ss(.6, 1.0, w.t)); P = { y: -.3 * k, lean: 1.05 * k, hp: -.1, lt: .95 * k, lk: 1.55 * k, rt: .6 * k, rk: 1.5 * k, rs: 1.25 * k + .7 * (w.t > .5 ? 1 - k : 0), re: .1 + .9 * (w.t > .5 ? 1 - k : 0), ls: .5 * k, le: .5 }; rate = 18; if (w.t > .5 && !w.has) { w.has = true; hooks.onTake(w); } if (w.t > 1.05) { w.gz = w.z; go(w, w.want === 'read' ? 'read' : 'wind'); if (w.want === 'read') hooks.onRead(w); } } }
    } else if (w.mode === 'wind') { // winds up and sends it back to you
      turnTo(w, VIEW, Math.min(1, dt * 9)); const a = ss(0, .5, w.t), b = ss(.56, .7, w.t); P = { lean: -.2 * a + .5 * b, twist: -.5 * a + .9 * b, rs: -1.1 * a + 3.4 * b, re: 1.7 * a - 1.5 * b, ra: .5, ls: .8 * a, le: .5, lt: .3 * a, rt: -.25 * a, rk: .2 }; rate = 22; if (w.t > .62 && w.has) { w.has = false; hooks.onReturn(w); sfx('swish'); } if (w.t > 1.25) { w.gz = null; go(w, 'huff'); }
    } else if (w.mode === 'jump') { const k = Math.exp(-w.t * 3); w.v = 0; turnTo(w, VIEW, Math.min(1, dt * 10)); P = { y: .1 * Math.sin(Math.min(1, w.t * 3.2) * PI), ls: 2.3 * k, la: .7 * k + .1, le: .7, rs: 1.2, re: .9, hp: -.35 * k, lt: .2 * k, rt: .2 * k, lk: .4 * k, rk: .4 * k }; rate = 26; if (w.t > .7) go(w, 'wind'); }
    toward(R, P, Math.min(1, dt * rate)); R.g.position.set(w.x, CT.gy, w.z); R.g.rotation.set(0, w.yaw, 0); R.sh.position.set(w.x, CT.gy + .013, w.z);
  }
  function go(w, mode) { w.mode = mode; w.t = 0; if (mode === 'walk') w.yelled = false; }
  // (dir: which way the thing was going when it hit them; light: only a ball of paper)
  function bonk(w, v, light) {
    w.hitAt = time; const R = w.R; if (['fist', 'who', 'fetch', 'wind', 'read', 'jump'].includes(w.mode) && light) { sfx('bonk', .3); return; }
    w.push = V3(clamp(v.x * .3, -.8, .8), 0, clamp(v.z * .3, -.9, .4)).multiplyScalar(light ? .25 : 1); w.side = Math.random() < .5 ? 1 : -1; w.light = light; w.yelled = false; go(w, 'bonk'); if (light) w.t = .3; sfx('bonk', light ? .25 : .7); if (!light) setTimeout(() => sfx('yell', 'oof', w.k.o.p), 60);
    if (R.hat && !R.hatOff && (!light || Math.random() < .35)) { R.hatOff = true; knockOff(R, R.hat, V3(v.x * .25 + (Math.random() - .5), 2.6 + Math.random(), -1.1 - Math.random())); hooks.act && hooks.act('hat'); }
    if (R.item && !R.itemOff && !light) { R.itemOff = true; const cup = w.k.o.item === 'cup', p = R.item.getWorldPosition(new THREE.Vector3()); knockOff(R, R.item, V3((Math.random() - .5) * 2, 2.2, -.6 - Math.random())); if (cup) { city.puff(p, 16, { up: 1.1, out: 2.2, size: .1, col: [.36, .2, .1], life: .6, a: .95, spread: .1 }); sfx('splash', .25); } }
  }

  /* --- cyclists --- */
  const bikes = []; let bikeNext = 7;
  function addBike(x, i) {
    const free = crew.filter(k => !k.busy); if (!free.length) return null; const k = i != null ? crew[i] : free[Math.random() * free.length | 0]; if (k.busy) return null; person(k); k.busy = true; if (!k.B) { k.B = buildBike(bikeM, k.o.bike, k.o.basket); k.B.sh = blobShadow(1.7, .5, .9); grp.add(k.B.g, k.B.sh); }
    const b = { k, R: k.R, B: k.B, x: x == null ? -reachX - 1.4 : x, z: CT.bike, v0: 3.5 + Math.random() * .9, v: 0, c: Math.random() * 6, mode: 'ride', t: 0, hitAt: -9, wob: 0, lean: k.o.lean }; b.v = b.v0; k.B.g.visible = k.B.sh.visible = k.R.g.visible = true; k.R.sh.visible = false; k.B.g.add(k.R.g); seat(b); bikes.push(b); stepBike(b, .001); return b;
  }
  function seat(b) { b.R.g.position.set(SEAT[0] + .01, .965 - HIP * b.R.H, 0); b.R.g.rotation.set(0, 0, 0); }
  function dropBike(b) { bikes.splice(bikes.indexOf(b), 1); b.k.busy = false; grp.add(b.R.g); b.B.g.visible = b.B.sh.visible = b.R.g.visible = b.R.sh.visible = false; }
  // the rider in the air or on the ground: where their hips are, and which way up they are
  const hipsAt = (b, p, q) => { b.R.g.quaternion.copy(q); b.R.g.position.copy(p).sub(_v.set(0, HIP * b.R.H, 0).applyQuaternion(q)); };
  function jam(b, wheel, withBook) {
    b.hitAt = time; b.mode = 'jam'; b.t = 0; b.wheel = wheel; b.stuck = withBook; b.x0 = b.x; b.vj = b.v; b.th = 0; b.yelled = false; sfx('spokes', 1); hooks.act && hooks.act('bike'); setTimeout(() => sfx('yell', 'whoa', b.k.o.p), 90);
  }
  function knock(b, v) { b.hitAt = time; b.mode = 'wobble'; b.t = 0; b.side = Math.sign(v.x) || 1; sfx('bonk', .6); setTimeout(() => { sfx('yell', 'hey', b.k.o.p); sfx('ting', 1); }, 200); }
  function stepBike(b, dt) {
    const { R, B } = b, g = B.g; b.t += dt; const ride = b.mode === 'ride' || b.mode === 'wobble' || b.mode === 'off';
    if (ride) {
      let vt = b.v0; if (hooks.stopBike && hooks.stopBike(b)) vt = 0; for (const o of bikes) if (o !== b && o.x > b.x && o.x - b.x < 2.6) vt = Math.min(vt, o.mode === 'ride' ? o.v : 0); if (b.mode === 'off') vt = Math.min(vt, b.t * 1.6);
      b.v += clamp(vt - b.v, -6 * dt, 2.2 * dt); b.x += b.v * dt; b.c -= b.v * dt * 1.9; for (const w of B.wheels) w.rotation.z -= b.v / WR * dt; B.crank.rotation.z = b.c; const k = b.mode === 'wobble' ? Math.exp(-b.t * 1.3) : 0, s = Math.sin(b.t * 9) * k; g.position.set(b.x, CT.ry, b.z + s * .16); g.rotation.set(s * .24 + Math.sin(b.c) * .022, -s * .2, 0);
      const P = ridePose(b.c, { lean: b.lean }); if (b.mode === 'wobble') { P.hr = s * 1.2; if (b.t > .6 && b.t < 2.2) { const q = Math.sin(b.t * 16); P.rs = 2.5 + .25 * q; P.re = .9 + .4 * q; P.hy = -1.1; } if (b.t > 2.6) b.mode = 'ride'; } toward(R, P, Math.min(1, dt * (b.mode === 'off' ? 9 : 26))); B.sh.position.set(b.x, CT.ry + .012, b.z); if (b.x > reachX + 2.2) dropBike(b); return;
    }
    if (b.mode === 'jam') { // the front stops and everything else doesn't
      b.v *= Math.pow(.0004, dt); b.x += b.v * dt; b.th += (5.2 - b.th * 1.4) * dt * (1 + b.t * 3); const th = b.th, px = b.x + AX[1]; g.rotation.set(0, 0, -th); g.position.set(px - Math.cos(th) * AX[1], CT.ry + Math.sin(th) * AX[1], b.z); B.wheels[b.wheel].rotation.z -= dt * Math.max(0, 5 - b.t * 40); B.wheels[1 - b.wheel].rotation.z -= dt * 12;
      toward(R, { ...ridePose(b.c, { lean: lerp(b.lean == null ? .5 : b.lean, .1, clamp(th, 0, 1)) }), hp: -.5 }, Math.min(1, dt * 14)); if (th > .72) launch(b); return;
    }
    // up in the air, both of them
    const a = b.air, T = a.T; if (b.mode === 'fly' || b.mode === 'down') {
      const t = b.t, k = clamp(t / T, 0, 1);
      if (b.mode === 'fly') { const p = a.p0.clone().addScaledVector(a.v, t); p.y -= 4.9 * t * t; _q.setFromEuler(_e.set(0, 0, lerp(a.r0, a.r1, k < 1 ? k : 1))); hipsAt(b, p, _q); const f = Math.sin(t * 19); toward(R, { ls: 2.5 + f * .5, rs: 2.5 - f * .5, la: .6, ra: .6, le: .3, re: .3, lt: .5 - f * .6, rt: .5 + f * .6, lk: .7, rk: .7, lo: .25, ro: .25, hp: -.3 }, Math.min(1, dt * 14)); if (t >= T) { b.mode = 'down'; b.land = b.t; b.hipP = a.p1.clone(); b.hipQ = _q.clone(); if (a.bags) { city.squashBags(1); sfx('bagland', 1); city.puff(a.p1, 14, { up: .7, out: 1.6, size: .3, col: [.8, .74, .7], life: .9 }); hooks.act && hooks.act('bags'); } else { sfx('bagland', .6); city.puff(a.p1, 8, { up: .4, size: .25, life: .7 }); } setTimeout(() => sfx('yell', 'oof', b.k.o.p), 120); } }
      else { const s = b.t - b.land, p = b.hipP.clone(); if (a.bags) { p.y += .05 * Math.exp(-s * 4) * Math.sin(s * 16); const f = Math.sin(s * 11) * Math.exp(-s * .5); toward(R, { lt: 1.35 + f * .28, rt: 1.5 - f * .28, lk: .25 + .2 * f, rk: .3 - .2 * f, lo: .22, ro: .22, ls: 1.1, rs: .9, la: .9, ra: .9, le: .2, re: .2, hp: .2 }, Math.min(1, dt * 14)); } else { const sl = .9 * (1 - Math.exp(-s * 3)); p.x += sl; toward(R, { ls: 2.9, rs: 2.9, le: .1, re: .1, lt: -.1, rt: -.1, lk: .5 + .4 * Math.sin(s * 8), rk: .5 - .4 * Math.sin(s * 8), hp: -.5 }, Math.min(1, dt * 14)); b.slid = p.x; } hipsAt(b, p, b.hipQ); if (s > 1.35) { b.mode = 'rise'; b.t2 = 0; b.fromP = R.g.position.clone(); b.fromQ = R.g.quaternion.clone(); b.stand = a.bags ? V3(CT.bags.x - .15, CT.gy, CT.bags.z + .82) : V3(b.slid, CT.ry, CT.bike + .1); } }
    }
    bikeFall(b, dt);
    if (b.mode === 'rise') { b.t2 += dt; const k = sm(clamp(b.t2 / .75, 0, 1)); _q.setFromEuler(_e.set(0, VIEW, 0)); R.g.quaternion.slerpQuaternions(b.fromQ, _q, k); R.g.position.lerpVectors(b.fromP, b.stand, k); R.g.position.y += .34 * Math.sin(k * PI); toward(R, { lt: .7 * (1 - k), rt: .5 * (1 - k), lk: 1.1 * (1 - k), rk: 1.1 * (1 - k), lean: .4 * (1 - k), ls: .5, rs: .5, le: .6, re: .6 }, Math.min(1, dt * 14)); if (k >= 1) { b.mode = 'angry'; b.t2 = 0; } }
    else if (b.mode === 'angry') { b.t2 += dt; const s = Math.sin(b.t2 * 15); toward(R, { lean: .17, hp: -.08, hr: .08 * s, rs: 2.4 + .24 * s, re: .9 + .45 * s, ra: .25, ls: .1, la: .5, le: 1.55, lt: .1, rt: -.12, rk: .1 }, Math.min(1, dt * 14)); if (!b.yelled) { b.yelled = true; sfx('yell', 'hey', b.k.o.p); setTimeout(() => sfx('yell', 'mutter', b.k.o.p), 520); } if (b.t2 > 1.6) { b.mode = 'back'; b.ph = 0; hooks.onShown && hooks.onShown(b); } }
    else if (b.mode === 'back') { // over to the bike, picks it up, and off again
      const to = V3(a.b1.x - .2, CT.ry, CT.bike + .42), p = R.g.position, dx = to.x - p.x, dz = to.z - p.z, d = Math.hypot(dx, dz); if (d > .12) { const v = Math.min(1.9, d * 4 + .3); p.x += dx / d * v * dt; p.z += dz / d * v * dt; p.y = lerp(p.y, p.z < CT.curb ? CT.ry : CT.gy, Math.min(1, dt * 12)); b.ph += v * dt * 4.9; _q.setFromEuler(_e.set(0, Math.atan2(-dz, dx), 0)); R.g.quaternion.slerp(_q, Math.min(1, dt * 9)); toward(R, walkPose(b.ph, 1.05), Math.min(1, dt * 12)); b.t2 = 0; }
      else { b.t2 += dt; const k = sm(clamp(b.t2 / .6, 0, 1)); _q.setFromEuler(_e.set(0, 0, 0)); R.g.quaternion.slerp(_q, Math.min(1, dt * 9)); g.quaternion.slerpQuaternions(b.lieQ, _q, k); g.position.lerpVectors(b.lieP, V3(a.b1.x, CT.ry, CT.bike), k); toward(R, { lean: .7 * (1 - k) + .1, rs: .9, ls: .9, re: .3, le: .3 }, Math.min(1, dt * 12)); if (b.t2 > .85) { b.x = a.b1.x; g.rotation.set(0, 0, 0); R.sh.visible = false; g.add(R.g); seat(b); b.v = 0; b.mode = 'off'; b.t = 0; b.hitAt = time; } }
    }
    const rp = R.g.position; if (b.mode !== 'off') { R.sh.visible = true; R.sh.position.set(rp.x, (rp.z < CT.curb ? CT.ry : CT.gy) + .013, rp.z); } B.sh.position.set(g.position.x, CT.ry + .012, CT.bike);
  }
  function launch(b) {
    const { R, B } = b, g = B.g; g.updateMatrixWorld(true); const q = R.g.getWorldQuaternion(new THREE.Quaternion()), p = R.g.getWorldPosition(new THREE.Vector3()).add(_v.set(0, HIP * R.H, 0).applyQuaternion(q)); grp.add(R.g); R.g.scale.setScalar(R.H); b.mode = 'fly'; b.t = 0;
    const dx = CT.bags.x - p.x, bags = dx > .5 && dx < 5.2, p1 = bags ? V3(CT.bags.x + .05, CT.gy + .66, CT.bags.z) : V3(p.x + 2.3, CT.ry + .15, CT.bike + .1), T = clamp(.72 + Math.abs(dx) * .06, .78, 1.05) * (bags ? 1 : .86);
    const r0 = -b.th, lie = V3(b.x + AX[1] + .75 + Math.random() * .5, CT.ry + .07, CT.bike - .05); b.air = { T, bags, p0: p, p1, v: V3((p1.x - p.x) / T, (p1.y - p.y) / T + 4.9 * T, (p1.z - p.z) / T), r0, r1: bags ? -PI * 1.5 : -PI / 2, b0: g.position.clone(), q0: g.quaternion.clone(), b1: lie, Tb: .8 }; b.bt = 0; b.lieQ = null; sfx('swish');
  }
  function bikeFall(b, dt) { // the bike goes over too, and ends up on its side
    const a = b.air, g = b.B.g; if (b.lieQ) return; b.bt += dt; const k = clamp(b.bt / a.Tb, 0, 1); _q.setFromEuler(_e.set(-PI / 2 * sm(k), 0, lerp(-b.th, -PI * 2, k), 'YXZ')); g.quaternion.copy(a.q0).slerp(_q, Math.min(1, k * 4)); g.position.lerpVectors(a.b0, a.b1, k); g.position.y += 3.0 * a.Tb * .42 * 4 * k * (1 - k) * .62; for (const w of b.B.wheels) w.rotation.z -= dt * 9;
    if (k >= 1) { b.lieQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0)); g.quaternion.copy(b.lieQ); g.position.copy(a.b1); b.lieP = a.b1.clone(); sfx('bikeland', 1); if (b.stuck) { b.stuck = false; hooks.onFree && hooks.onFree(b); } }
  }

  /* --- everyone, every frame --- */
  const calmGap = far => far ? 7 + Math.random() * 12 : 13 + Math.random() * 20, busyGap = far => far ? 5 + Math.random() * 7 : 3 + Math.random() * 4;
  function update(dt, t, o) {
    time = t; const half = Math.tan(o.cam.fov * PI / 360) * o.cam.aspect; reachX = clamp(half * 7.5 + 2.4, 4.6, 9);
    // (while somebody's being looked at, nobody new walks into the picture, and anyone about to stops to stare instead)
    const S = o.show, sx = S ? S.B ? CT.bags.x : S.x : 0; for (const w of walkers) { const d = (sx - w.x) * w.dir; if (S && S.B && !w.far) { if (w.gawk == null && d > 1.15 && d < 3.2 && w.mode === 'walk') w.gawk = sx; } else w.gawk = null; }
    for (const [i, P] of PATHS.entries()) { P.next -= dt; if (S && !P.far) P.next = Math.max(P.next, .8); if (o.lively && P.next > 7) P.next = 1 + Math.random() * 3; if (P.next <= 0) { P.next = o.lively ? busyGap(P.far) : calmGap(P.far); if (walkers.filter(w => w.path === P).length < (P.far ? 1 : 2)) addWalker(i); } }
    bikeNext -= dt; if (o.lively && bikeNext > 3.5) bikeNext = 1 + Math.random() * 2; if (bikeNext <= 0) { bikeNext = o.lively ? 2.6 + Math.random() * 3 : 16 + Math.random() * 22; if (!bikes.some(b => b.mode !== 'ride' || b.x < -reachX + 3) && !(hooks.stopBike && hooks.stopBike(null))) addBike(); }
    for (const w of [...walkers]) { stepWalker(w, dt); if (w.mode === 'read' && Math.abs(w.x) > 3.4 + 0 * reachX) { hooks.onBored && hooks.onBored(w); go(w, 'wind'); } if (w.mode === 'walk' && w.x * w.dir > (w.far ? reachX * 1.9 : reachX)) dropWalker(w); }
    for (const b of [...bikes]) { const was = b.x; stepBike(b, dt); if (o.book && (b.mode === 'ride' || b.mode === 'off') && Math.abs(o.book.p.z - b.z) < .22) for (const a of AX) if (was + a < o.book.p.x && b.x + a >= o.book.p.x) o.book.bike(b); }
    if (loose.length) stepLoose(dt);
  }
  // does a thrown thing hit anybody? {w | b, zone}
  function strike(p, r) {
    for (const b of bikes) { if (time - b.hitAt < .6 || (b.mode !== 'ride' && b.mode !== 'off' && b.mode !== 'wobble')) continue; const x = p.x - b.x, y = p.y - CT.ry; if (Math.abs(p.z - b.z) > .2 + r || x < -.95 - r || x > .92 + r || y > 1.75 + r || y < 0) continue; if (y < .84) return { b, zone: 'spokes', wheel: x > -.05 ? 1 : 0 }; if (Math.abs(x + .05) < .42 + r) return { b, zone: 'rider' }; }
    for (const w of walkers) { if (time - w.hitAt < .5) continue; const y = p.y - CT.gy; if (y < .1 || y > 1.72 * w.R.H + r) continue; if (Math.hypot(p.x - w.x, p.z - w.z) < .2 + r) return { w, zone: y > 1.38 ? 'head' : 'body', n: V3(p.x - w.x, 0, p.z - w.z).normalize() }; }
    return null;
  }
  const targets = ball => [...bikes.filter(b => b.mode === 'ride' && !ball).map(b => ({ kind: 'bike', o: b, p: V3(b.x + AX[1], CT.ry + WR, b.z), v: b.v, w: 1.15, far: 4.2 })), ...walkers.filter(w => w.mode === 'walk').map(w => ({ kind: 'person', o: w, p: V3(w.x, CT.gy + 1.56 * w.R.H, w.z), v: w.v * w.dir, w: w.far ? .7 : ball ? .75 : .62, far: w.far ? 4 : 5 }))];
  // where the book is, while it's stuck in somebody's spokes or in somebody's hand
  function wheelSpot(b, P, Q) { const w = b.B.wheels[b.wheel]; w.updateWorldMatrix(true, false); P.set(.1, WR * .55, 0); w.localToWorld(P); b.B.g.getWorldQuaternion(Q).multiply(_q.setFromEuler(_e.set(.95, .5, .5))); }
  function handSpot(w, P, Q) { const h = w.R.handR; h.updateWorldMatrix(true, false); P.set(.05, -A2 - .06, -.02); h.localToWorld(P); if (w.mode === 'read') { const l = w.R.handL.localToWorld(_v.set(.05, -A2 - .06, .02)); P.lerp(l, .5); Q.setFromEuler(_e.set(-.7, w.yaw - PI / 2, 0, 'YXZ')); } else h.getWorldQuaternion(Q).multiply(_q.setFromEuler(_e.set(0, PI / 2, 0))); }
  function shout(w) { if (w.mode === 'read') { go(w, 'jump'); sfx('yell', 'eek', w.k.o.p); } }
  function reset(busy) { for (const w of [...walkers]) dropWalker(w); for (const b of [...bikes]) dropBike(b); for (const l of loose) grp.remove(l.m); loose.length = 0; for (const k of [...cast, ...crew]) if (k.R) rehang(k.R); PATHS.forEach((P, i) => { P.next = 1 + Math.random() * (P.far ? 5 : 14); }); bikeNext = 5 + Math.random() * 12; if (busy) { addWalker(2, -2 + Math.random() * 5); } }
  // make the first few ahead of time, one by one, so nobody's arrival stutters
  function prepare() { const all = [...cast, ...crew]; let i = 0; const one = () => { if (i < all.length) { person(all[i++]); if (crew.includes(all[i - 1]) && !all[i - 1].B) { const k = all[i - 1]; k.B = buildBike(bikeM, k.o.bike, k.o.basket); k.B.sh = blobShadow(1.7, .5, .9); grp.add(k.B.g, k.B.sh); k.B.g.visible = k.B.sh.visible = false; } setTimeout(one, 60); } }; setTimeout(one, 200); }
  return { walkers, bikes, update, strike, targets, bonk, jam, knock, wheelSpot, handSpot, shout, reset, addWalker, addBike, prepare, go, riderAt: b => b.R.g.localToWorld(V3(0, 1.0, 0)), wrecked: () => bikes.some(b => !['ride', 'wobble', 'off'].includes(b.mode)) };
}
