// The traffic: cars, a taxi, a delivery van and a city bus, all built here, and how they drive. Hit one on the windshield
// and the driver swerves and leans on the horn; now and then he takes out the hydrant. Leave a book in the road and they
// drive over it. Nobody is ever hurt.
// A vehicle's own coordinates: x is forward, y is up from the road, z is to its right.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { glowMap, limb, rng, cv } from './foliage.js';
import { CT } from './city.js';
import { blobShadow } from './park.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, sm = t => t * t * (3 - 2 * t);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function plain(g) { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'color'].includes(k)) q.deleteAttribute(k); return q; }
function tint(g, hex) { const k = new THREE.Color(hex), q = plain(g), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } q.setAttribute('color', new THREE.BufferAttribute(a, 3)); return q; }
const box = (w, h, d, x, y, z, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); return g.translate(x, y, z); };

/* ---------------- building them ---------------- */
// a side view pushed out to the width of the car, with rounded edges
function slabOf(pts, width, bevel, arches = []) {
  const s = new THREE.Shape(); let first = true;
  const go = (x, y) => { first ? s.moveTo(x, y) : s.lineTo(x, y); first = false; };
  const [bot, ...top] = [pts.bottom, ...pts.top];
  go(pts.x0, bot); for (const a of arches) { s.lineTo(a.x - a.r, bot); s.absarc(a.x, a.y, a.r, PI, 0, true); } s.lineTo(pts.x1, bot);
  if (pts.smooth) s.splineThru(top.map(p => new THREE.Vector2(...p))); else for (const p of top) s.lineTo(...p); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -(width - bevel * 2) / 2); return g;
}
const crease = (g, a = .7) => toCreasedNormals(plain(g), a);
function wheelPair(r, w, track, hub) {
  const o = []; for (const s of [-1, 1]) {
    const t = new THREE.CylinderGeometry(r, r, w, 26); t.rotateX(PI / 2); o.push(tint(t.translate(0, 0, s * track), 0x17161a));
    const z = s * (track + w / 2); const rim = new THREE.CylinderGeometry(r * .66, r * .66, .02, 22); rim.rotateX(PI / 2); o.push(tint(rim.translate(0, 0, z), 0x3a3a42));
    for (let k = 0; k < 5; k++) { const g = box(r * .6, r * .17, .03, r * .31, 0, 0); g.rotateZ(k / 5 * PI * 2); o.push(tint(g.translate(0, 0, z + s * .006), hub)); } const c = new THREE.CylinderGeometry(r * .17, r * .17, .05, 12); c.rotateX(PI / 2); o.push(tint(c.translate(0, 0, z), hub));
    const ring = new THREE.TorusGeometry(r * .66, .018, 6, 24); o.push(tint(ring.translate(0, 0, z), hub));
  } return mergeGeometries(o);
}
// somebody at the wheel (who ducks when a book arrives)
function driver(x, y, z, skin, coat, hair) {
  const o = []; const b = new THREE.CapsuleGeometry(.17, .2, 4, 12); o.push(tint(b.translate(x, y + .02, z), coat)); const h = new THREE.SphereGeometry(.105, 14, 12); o.push(tint(h.translate(x + .03, y + .36, z), skin)); const q = new THREE.SphereGeometry(.112, 14, 10, 0, PI * 2, 0, 1.7); q.rotateZ(.5); o.push(tint(q.translate(x + .01, y + .375, z), hair));
  o.push(tint(limb([V3(x + .05, y + .1, z - .14), V3(x + .22, y, z - .16), V3(x + .4, y + .06, z - .06)], .045, .035, 6, 7), coat)); const sw = new THREE.TorusGeometry(.16, .014, 6, 20); sw.rotateY(PI / 2); sw.rotateZ(-.4); o.push(tint(sw.translate(x + .44, y + .06, z), 0x1b1a1e)); return o;
}
const SPEC = {
  sedan: { L: 4.4, W: 1.76, wb: 2.64, r: .33, top: [[-2.2, .4], [-2.19, .74], [-2.08, .92], [-1.56, .985], [-.3, .96], [1.02, .94], [1.72, .83], [2.1, .7], [2.2, .54], [2.18, .32]], cab: [[1.06, .9], [.3, 1.4], [-.86, 1.41], [-1.68, .95]], b: [-.28], H: 1.44 },
  hatch: { L: 3.85, W: 1.7, wb: 2.42, r: .32, top: [[-1.9, .38], [-1.92, .8], [-1.84, 1.0], [-.3, .99], [1.0, .97], [1.58, .86], [1.86, .7], [1.93, .5], [1.9, .32]], cab: [[1.06, .93], [.42, 1.47], [-1.3, 1.49], [-1.8, .97]], b: [-.3, -1.16], H: 1.52 },
  suv: { L: 4.55, W: 1.86, wb: 2.72, r: .38, top: [[-2.27, .45], [-2.28, .92], [-2.2, 1.12], [-.3, 1.1], [1.1, 1.08], [1.9, .99], [2.2, .84], [2.28, .6], [2.25, .4]], cab: [[1.16, 1.04], [.56, 1.68], [-1.72, 1.7], [-2.18, 1.08]], b: [-.28, -1.34], H: 1.74 },
};
// how high the top of it is, at a place along its length
function heightAt(S, x) { const P = S.line; if (x < P[0][0] || x > P[P.length - 1][0]) return 0; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i]; return lerp(a[1], b[1], (x - a[0]) / Math.max(1e-4, b[0] - a[0])); } return 0; }
function buildCar(kind, seed = 1, taxi = false, empty = false) {
  const S = SPEC[kind], R = S.r, ax = S.wb / 2, r = rng(seed * 31 + 7), paint = [], trim = [], glass = [], lights = [], z1 = S.W / 2;
  const arch = [-ax, ax].map(x => ({ x, y: R, r: R + .065 })), bot = R * .72;
  paint.push(crease(slabOf({ bottom: bot, x0: -S.L / 2 + .06, x1: S.L / 2 - .06, top: [...S.top].reverse() }, S.W, .075, arch)));
  // the cabin: dark glass all round, narrowing toward the roof, with painted pillars and roof over it
  const [a0, a1, a2, a3] = S.cab, belt = Math.min(a0[1], a3[1]), yT = a1[1], tuck = (y) => 1 - .2 * clamp((y - belt) / (yT - belt), 0, 1), zc = S.W / 2 - .07;
  const cs = new THREE.Shape(); cs.moveTo(...a3); cs.lineTo(...a0); cs.lineTo(a1[0], a1[1] - .02); cs.lineTo(a2[0], a2[1] - .02); cs.closePath();
  const cg = new THREE.ExtrudeGeometry(cs, { depth: zc * 2, bevelEnabled: false }); cg.translate(0, 0, -zc); { const p = cg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * tuck(p.getY(i))); cg.computeVertexNormals(); } glass.push(plain(cg));
  const zt = zc * tuck(yT), roof = slabOf({ bottom: yT - .035, x0: a2[0] - .05, x1: a1[0] + .05, top: [[a1[0] + .03, yT], [a1[0] - .3, yT + .035], [a2[0] + .3, yT + .04], [a2[0] - .03, yT]] }, zt * 2 + .05, .02); paint.push(crease(roof));
  const bar = (x0, y0, x1, y1, w) => { for (const s of [-1, 1]) { const A = V3(x0, y0, s * (zc * tuck(y0) + .004)), B = V3(x1, y1, s * (zc * tuck(y1) + .004)), d = B.clone().sub(A), g = new THREE.BoxGeometry(w, d.length() + .005, .035); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize())); const m = A.clone().add(B).multiplyScalar(.5); paint.push(plain(g.translate(m.x, m.y, m.z))); } };
  bar(a0[0], a0[1], a1[0], a1[1], .07); { const w = kind === 'sedan' ? .17 : .12; bar(a3[0] + w * .62, a3[1] + .01, a2[0] + w * .5, a2[1] - .035, w); } for (const x of S.b) bar(x, belt + .02, x, yT, .08);
  // doors, handles, mirrors, bumpers, a grille, plates
  const yb = belt + .005; for (const s of [-1, 1]) { const z = s * (z1 + .002); for (const x of [a0[0] - .12, S.b[0], a3[0] + .62]) { const lo = Math.abs(Math.abs(x) - ax) < R + .12 ? R * 2 + .1 : bot + .07; trim.push(tint(box(.012, yb - .03 - lo, .006, x, (yb - .03 + lo) / 2, z), 0x18161a)); } trim.push(tint(box(a0[0] - a3[0] - .1, .018, .01, (a0[0] + a3[0]) / 2, yb + .005, s * (zc + .035)), 0x2a272d), tint(box(S.wb - R * 2 - .2, .07, .02, 0, bot + .05, z), 0x232127)); for (const x of [a0[0] - .95, S.b[0] - .72]) trim.push(tint(box(.16, .028, .03, x, yb - .13, s * (z1 + .01)), 0xb7b2ae)); const mr = new THREE.SphereGeometry(.1, 12, 8); mr.scale(.75, .7, 1.1); paint.push(plain(mr.translate(a0[0] - .06, belt + .1, s * (z1 + .06)))); }
  trim.push(tint(box(S.L * .9, .52, S.W - .56, 0, bot + .3, 0), 0x0e0d10));
  for (const e of [-1, 1]) trim.push(tint(box(.1, .16, S.W - .16, e * (S.L / 2 - .02), bot + .12, 0), 0x2a272d), tint(box(.02, .11, .42, e * (S.L / 2 + .035), bot + .16, 0), 0xe6e0d2)); trim.push(tint(box(.05, .13, S.W * .5, S.L / 2 - .01, R + .24, 0), 0x17161a));
  trim.push(tint(box(a0[0] - a3[0] - .2, .03, zc * 1.9, (a0[0] + a3[0]) / 2, belt + .012, 0), 0x1f1c22)); for (const [x, z] of [[.12, -.38], [.12, .38], [-.82, -.36], [-.82, .36]]) trim.push(tint(box(.14, .5, .42, x - .28, belt + .08, z, .14), 0x3a3238));
  const yl = R + .36; for (const s of [-1, 1]) { const z = s * (z1 - .2); lights.push(tint(box(.1, .11, .3, S.L / 2 - .075, yl, z), 0xfff1cf), tint(box(.08, .12, .3, -S.L / 2 + .045, yl + .1, z), 0xff3a22), tint(box(.16, .05, .012, S.L / 2 - .2, yl - .01, s * (z1 - .012)), 0xffa63a), tint(box(.14, .09, .012, -S.L / 2 + .12, yl + .1, s * (z1 - .008)), 0xe0301c)); }
  if (taxi) { const g = slabOf({ bottom: yT + .04, x0: -.52, x1: .12, top: [[.1, yT + .13], [.02, yT + .23], [-.42, yT + .23], [-.5, yT + .13]] }, .2, .02); lights.push(tint(g, 0xfff0c0)); for (const s of [-1, 1]) for (let k = 0; k < 22; k++) trim.push(tint(box(.1, .05, .008, -1.14 + k * .1, yb - .03 - (k % 2) * .05, s * (z1 + .004)), 0x1b1a1e)); }
  const SK = [0xe0ab85, 0xa87452, 0x6f4630, 0xd0a07c], skin = SK[r() * 4 | 0]; if (!empty) trim.push(...driver(.02, belt - .08, -.38, skin, [0x3c4a5e, 0x7a3434, 0x57614a, 0x8a7a5a][r() * 4 | 0], [0x2c1a14, 0x5a3418, 0x8a8078][r() * 3 | 0]));
  S.line = [[-S.L / 2, .8], [a3[0], a3[1]], [a2[0], yT + .04], [a1[0], yT + .04], [a0[0], a0[1]], [S.L / 2, .7]]; S.ws = { a: a0, b: a1, w: zc * 1.75 };
  return { S, paint: mergeGeometries(paint.map(plain)), trim: mergeGeometries(trim), glass: mergeGeometries(glass), lights: mergeGeometries(lights), wheel: wheelPair(R, .2, z1 - .13, 0xbab6b4) };
}
// one with nobody in it, parked at the curb (for the yard). Forward is its own +x
export function parkedCar(kind, hex, env) {
  const K = buildCar(kind, 3, false, true), g = new THREE.Group(), std = o => new THREE.MeshStandardMaterial({ envMap: env, ...o });
  g.add(new THREE.Mesh(K.paint, std({ color: hex, roughness: .3, envMapIntensity: .8 })), new THREE.Mesh(mergeGeometries([K.trim, tint(K.lights, 0xd8cdb8), K.wheel.clone().translate(-K.S.wb / 2, K.S.r, 0), K.wheel.clone().translate(K.S.wb / 2, K.S.r, 0)].map(plain)), std({ vertexColors: true, roughness: .6, envMapIntensity: .4 })), new THREE.Mesh(K.glass, std({ color: 0x1c2428, roughness: .08, envMapIntensity: 1.1 })));
  return g;
}
function signTex(w, h, draw) { const c = cv(w, h); draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function buildVan() {
  const S = { L: 5.5, W: 2.0, wb: 3.3, r: .38, H: 2.62 }, R = S.r, ax = S.wb / 2, paint = [], trim = [], glass = [], lights = [];
  paint.push(crease(slabOf({ bottom: .34, x0: -2.7, x1: 2.68, top: [[2.74, .5], [2.72, .98], [2.5, 1.14], [2.28, 1.2], [1.86, 2.2], [1.7, 2.56], [1.5, 2.62], [-2.66, 2.62], [-2.74, 2.52]] }, S.W, .07, [-ax, ax].map(x => ({ x, y: R, r: R + .07 })))));
  const ws = new THREE.PlaneGeometry(1.74, 1.02), d = V3(1.86 - 2.28, 1.0, 0).normalize(), n = V3(d.y, -d.x, 0), m = new THREE.Matrix4().makeBasis(V3(0, 0, -1), d, n); ws.applyMatrix4(m); glass.push(plain(ws.translate(2.09 + n.x * .02, 1.69 + n.y * .02, 0)));
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(.95, 1.3); sh.lineTo(2.05, 1.3); sh.lineTo(1.72, 2.12); sh.lineTo(.95, 2.12); const g = new THREE.ShapeGeometry(sh); if (s < 0) g.rotateY(PI).scale(-1, 1, 1); const q = plain(g); if (s < 0) { const nn = q.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 0, -1); } glass.push(q.translate(0, 0, s * 1.008)); trim.push(tint(box(.02, 1.9, .01, .84, 1.35, s * 1.004), 0x3a3238), tint(box(3.2, .09, .012, -1.0, .62, s * 1.006), 0x9c3a2c), tint(box(.1, .3, .16, 2.02, 1.55, s * 1.12), 0x1b1a1e)); lights.push(tint(box(.08, .16, .2, 2.71, .82, s * .76), 0xfff1cf), tint(box(.05, .22, .14, -2.73, .9, s * .86), 0xff3a22), tint(box(.1, .06, .05, 1.3, 2.62, s * .8), 0xffa63a)); }
  trim.push(tint(box(.1, .18, 1.9, 2.72, .44, 0), 0x2a272d), tint(box(.1, .18, 1.9, -2.74, .44, 0), 0x2a272d), tint(box(.03, .2, .9, 2.74, .78, 0), 0x1b1a1e));
  trim.push(tint(box(5.1, .6, 1.4, 0, .66, 0), 0x0e0d10)); S.line = [[-2.75, 2.62], [1.6, 2.62], [1.86, 2.2], [2.28, 1.2], [2.75, .95]]; S.ws = { a: [2.28, 1.2], b: [1.86, 2.2], w: 1.6 };
  const art = signTex(512, 200, (g, w, h) => { g.fillStyle = '#9c3a2c'; g.font = 'italic 700 74px Georgia,serif'; g.textAlign = 'center'; g.fillText('Fresh Bread', w / 2, 84); g.fillStyle = '#6a5040'; g.font = '600 32px Georgia,serif'; g.fillText('baked before you wake', w / 2, 134); g.strokeStyle = '#d9a03c'; g.lineWidth = 5; g.beginPath(); g.moveTo(110, 158); g.quadraticCurveTo(w / 2, 184, w - 110, 158); g.stroke(); });
  const side = []; for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(2.9, 1.13); if (s < 0) g.rotateY(PI); side.push(g.translate(-.95, 1.62, s * 1.012)); }
  return { S, paint: mergeGeometries(paint.map(plain)), trim: mergeGeometries(trim), glass: mergeGeometries(glass), lights: mergeGeometries(lights), wheel: wheelPair(R, .24, .82, 0x8a868a), side: mergeGeometries(side), art };
}
function buildBus() {
  const S = { L: 9.6, W: 2.45, wb: 5.2, r: .46, H: 2.95 }, R = S.r, paint = [], trim = [], glass = [], lights = [];
  paint.push(crease(slabOf({ bottom: .34, x0: -4.74, x1: 4.74, top: [[4.8, .5], [4.78, 2.7], [4.62, 2.92], [4.4, 2.96], [-4.5, 2.96], [-4.72, 2.86], [-4.8, 2.6]] }, S.W, .09, [-2.9, 2.3].map(x => ({ x, y: R, r: R + .08 })))));
  const ws = new THREE.PlaneGeometry(2.14, 1.5); ws.rotateY(PI / 2); glass.push(plain(ws.translate(4.812, 1.95, 0)));
  for (const s of [-1, 1]) { trim.push(tint(box(9.4, .16, .012, 0, 1.0, s * 1.23), 0x2f6a78), tint(box(9.4, .05, .012, 0, 1.13, s * 1.231), 0xe2b04a)); lights.push(tint(box(.06, .18, .34, 4.8, .78, s * .86), 0xfff1cf), tint(box(.05, .2, .2, -4.8, 1.2, s * .95), 0xff3a22), tint(box(.1, .06, .05, 3.9, 2.9, s * 1.15), 0xffa63a)); trim.push(tint(box(.08, .5, .22, 4.72, 1.9, s * 1.42), 0x1b1a1e)); }
  trim.push(tint(box(.12, .2, 2.36, 4.8, .48, 0), 0x2a272d), tint(box(1.4, .22, 1.5, -3.4, 3.03, 0), 0xb9b2ac)); trim.push(tint(box(9.2, .7, 1.7, 0, .7, 0), 0x0e0d10)); S.line = [[-4.8, 2.96], [4.5, 2.96], [4.8, 2.6]]; S.ws = { a: [4.83, 1.25], b: [4.82, 2.6], w: 2 };
  // the lit windows, with people sitting in them, and the destination over the front door
  const art = signTex(2048, 256, (g, w, h) => {
    const r = rng(17); g.fillStyle = '#1b1a20'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 8; k++) { const x = 14 + k * 254, ww = 240; const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#fff0c4'); q.addColorStop(.5, '#f2cf92'); q.addColorStop(1, '#8a6a4c'); g.fillStyle = q; g.fillRect(x, 16, ww, h - 30); g.fillStyle = '#5a4a44'; g.fillRect(x + ww * .48, 16, 4, h); g.fillRect(x, 58, ww, 4);
      for (const o of [.25, .74]) { const px = x + ww * o; g.fillStyle = '#3e5f72'; g.fillRect(px - 42, h - 92, 84, 92); if (r() < .72) { g.fillStyle = ['#6b3a34', '#3c4a5e', '#57614a', '#8a5a3a', '#4a3a52'][r() * 5 | 0]; g.beginPath(); g.ellipse(px, h - 24, 46, 62, 0, 0, 7); g.fill(); g.fillStyle = ['#a87452', '#d0a07c', '#6f4630'][r() * 3 | 0]; g.beginPath(); g.ellipse(px, h - 104, 24, 29, 0, 0, 7); g.fill(); g.fillStyle = ['#2c1a14', '#5a3418', '#8a8078', '#1c1a22'][r() * 4 | 0]; g.beginPath(); g.ellipse(px, h - 114, 26, 25, 0, PI * .95, PI * 2.05); g.fill(); if (r() < .4) { g.fillStyle = '#f0e6d0'; g.fillRect(px + 16, h - 74, 34, 26); g.fillStyle = '#8c2f2a'; g.fillRect(px + 16, h - 74, 34, 4); } } } }
  });
  const side = []; for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(8.9, 1.1); if (s < 0) g.rotateY(PI); side.push(g.translate(-.1, 1.95, s * 1.228)); }
  const q = { S, paint: mergeGeometries(paint.map(plain)), trim: mergeGeometries(trim), glass: mergeGeometries(glass), lights: mergeGeometries(lights), wheel: wheelPair(R, .28, 1.02, 0x8a868a), side: mergeGeometries(side), art, lit: true }; q.axles = [-2.9, 2.3]; return q;
}

/* ---------------- driving ---------------- */
const PAINT = [0x9c2f2a, 0x2f4a6a, 0xd8d2c6, 0x3a3d42, 0x5d7350, 0x7a8a96, 0xc08a3a, 0x6a3a52];
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
export function buildTraffic(city, hooks) {
  const grp = new THREE.Group(); city.grp.add(grp); const kinds = {}, paints = new Map(), cars = [], pool = [], sfx = (n, a, b) => hooks.sfx && hooks.sfx(n, a, b);
  const glassM = city.std({ color: 0x1c2230, roughness: .06, envMapIntensity: 1.3, transparent: true, opacity: .5, depthWrite: false }), trimM = city.std({ vertexColors: true, roughness: .6, envMapIntensity: .4 }), lightM = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), wheelM = city.std({ vertexColors: true, roughness: .5, envMapIntensity: .7 });
  const haloT = glowMap([[0, 255, 255, 255, .9], [.2, 255, 255, 255, .32], [1, 255, 255, 255, 0]]), glowM = new THREE.PointsMaterial({ map: haloT, size: .95, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .75 }), beamM = new THREE.MeshBasicMaterial({ map: haloT, color: 0x6b5330, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const kindOf = k => kinds[k] || (kinds[k] = k === 'van' ? buildVan() : k === 'bus' ? buildBus() : buildCar(k === 'taxi' ? 'sedan' : k, k.length, k === 'taxi'));
  const paintM = hex => { if (!paints.has(hex)) paints.set(hex, city.std({ color: hex, roughness: .28, envMapIntensity: .95 })); return paints.get(hex); };
  // the wipers belong to whichever car needs them
  const wip = new THREE.Group(), arms = [-1, 1].map(s => { const a = new THREE.Group(), g = mergeGeometries([plain(box(.022, .62, .014, 0, .31, 0)), plain(box(.014, .5, .03, .012, .36, 0))]), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x141316, roughness: .6 })); a.add(m); a.userData.s = s; wip.add(a); return a; }); wip.visible = false;
  function make(kind) {
    const K = kindOf(kind), g = new THREE.Group(), body = new THREE.Group(); g.add(body); const S = K.S, hex = kind === 'taxi' ? 0xe9a81e : kind === 'van' ? 0xe9e2d2 : kind === 'bus' ? 0xe4ded2 : PAINT[Math.random() * PAINT.length | 0], pm = new THREE.Mesh(K.paint, paintM(hex));
    const gl = new THREE.Mesh(K.glass, glassM); gl.renderOrder = 1; body.add(pm, new THREE.Mesh(K.trim, trimM), gl, new THREE.Mesh(K.lights, lightM)); if (K.side) body.add(new THREE.Mesh(K.side, K.sm || (K.sm = K.lit ? new THREE.MeshBasicMaterial({ map: K.art, color: 0xd8d0c8 }) : new THREE.MeshStandardMaterial({ map: K.art, transparent: true, roughness: .6 }))));
    const wheels = (K.axles || [-S.wb / 2, S.wb / 2]).map(x => { const w = new THREE.Mesh(K.wheel, wheelM); w.position.set(x, S.r, 0); g.add(w); return w; });
    const pg = new THREE.BufferGeometry(), y = kind === 'bus' || kind === 'van' ? .82 : S.r + .36; pg.setAttribute('position', new THREE.Float32BufferAttribute([S.L / 2, y, -.6, S.L / 2, y, .6, -S.L / 2, y + .1, -.6, -S.L / 2, y + .1, .6], 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute([.9, .72, .42, .9, .72, .42, .75, .08, .04, .75, .08, .04], 3)); const pts = new THREE.Points(pg, glowM); pts.renderOrder = 3; body.add(pts);
    const bg = new THREE.PlaneGeometry(4.6, 2.4); bg.rotateX(-PI / 2); const beam = new THREE.Mesh(bg, beamM); beam.position.set(S.L / 2 + 1.9, .014, 0); beam.renderOrder = 1; g.add(beam);
    const sh = blobShadow(S.L * 1.22, S.W * 1.5, 1); sh.position.y = .01; g.add(sh); grp.add(g);
    return { kind, K, S, g, body, pm, wheels, axles: K.axles || [-S.wb / 2, S.wb / 2], x: 0, z: 0, v: 0, yaw: 0, ry: 0, bump: 0, bv: 0, roll: 0, rv: 0, mode: 'drive', t: 0, hitAt: -9 };
  }
  const DECK = ['sedan', 'taxi', 'hatch', 'suv', 'sedan', 'van', 'taxi', 'hatch', 'bus', 'suv']; let deck = [];
  const draw = () => { if (!deck.length) { deck = [...DECK]; for (let i = deck.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; } } return deck.pop(); };
  const lanes = [{ dir: 1, z: CT.lanes[0], next: 1 }, { dir: -1, z: CT.lanes[1], next: 3 }]; let reach = 11, time = 0, oops = .55;
  function spawn(li, kind, x) {
    const L = lanes[li]; kind = kind || draw(); let c = null; const i = pool.findIndex(q => q.kind === kind); if (i >= 0) c = pool.splice(i, 1)[0]; else c = make(kind);
    if (!['taxi', 'van', 'bus'].includes(kind)) c.pm.material = paintM(PAINT[Math.random() * PAINT.length | 0]);
    c.lane = li; c.dir = L.dir; c.z = L.z + (Math.random() - .5) * .16; c.x = x == null ? -L.dir * (reach + c.S.L / 2) : x; c.v0 = (kind === 'bus' ? 4.3 : 4.9) + Math.random() * 1.3; c.v = c.v0; c.yaw = 0; c.ry = 0; c.mode = 'drive'; c.t = 0; c.hitAt = -9; c.swish = false; c.g.visible = true; cars.push(c); place(c, 0); return c;
  }
  function retire(c) { cars.splice(cars.indexOf(c), 1); c.g.visible = false; pool.push(c); if (wip.parent === c.body) { wip.visible = false; } }
  function place(c, dt) {
    c.bv += (-c.bump * 260 - c.bv * 13) * dt; c.bump += c.bv * dt; c.rv += (-c.roll * 150 - c.rv * 9) * dt; c.roll += c.rv * dt;
    c.g.position.set(c.x, CT.ry, c.z); c.g.rotation.y = (c.dir > 0 ? 0 : PI) + c.yaw; c.body.position.y = c.bump + (c.v > .4 ? Math.sin(time * 17 + c.x * 3) * .003 : 0); c.body.rotation.set(c.roll, 0, clamp((c.acc || 0) * .006, -.03, .03));
  }
  // the windshield as a place: its middle, and which way it faces
  function screen(c, out) { const w = c.S.ws, d = V3(w.b[0] - w.a[0], w.b[1] - w.a[1], 0), len = d.length(); d.normalize(); const n = V3(d.y, -d.x, 0); out.len = len; out.p = V3((w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2, 0).addScaledVector(n, .03); out.q = new THREE.Quaternion().setFromRotationMatrix(_m.makeBasis(V3().crossVectors(d, n), d, n)); return out; }
  const ahead = c => { let best = null, g = 99; for (const o of cars) if (o !== c && o.lane === c.lane) { const d = (o.x - c.x) * c.dir - (o.S.L + c.S.L) / 2; if (d > -2 && d < g) { g = d; best = o; } } return [best, g]; };
  function update(dt, t, o) {
    time = t; const half = Math.tan(o.cam.fov * PI / 360) * o.cam.aspect; reach = clamp(half * 15 + 4.5, 10, 17);
    for (const [i, L] of lanes.entries()) {
      L.next -= dt; if (o.lively && L.next > 3.2) L.next = 1 + Math.random() * 2; if (o.hold && o.hold(i)) { L.next = Math.max(L.next, .8); continue; }
      if (L.next <= 0) { const last = cars.filter(c => c.lane === i).reduce((m, c) => Math.min(m, (c.x - c.S.L / 2 * c.dir) * L.dir), 99); if (last > -reach + 2.5) { spawn(i); L.next = o.lively ? 1.5 + Math.random() * 2.2 : 6 + Math.random() * 10; } else L.next = .5; }
    }
    for (const c of [...cars]) {
      const v1 = c.v; c.t += dt;
      if (c.mode === 'drive' || c.mode === 'splat') {
        let vt = c.v0 * (o.lively ? 1.08 : .9); const [lead, gap] = ahead(c); if (lead) vt = Math.min(vt, Math.max(0, (gap - 1.3) * 1.5 + lead.v * .4)); if (o.block) { const b = o.block(c); if (b != null) vt = Math.min(vt, Math.max(0, (b - .9) * 1.6)); }
        if (c.mode === 'splat') { vt = Math.min(vt, c.t < 1.9 ? 1.7 : vt); splat(c, dt); }
        else c.yaw *= Math.pow(.02, dt);
        c.v += clamp(vt - c.v, -9 * dt, 2.6 * dt); if (c.mode === 'drive') c.z += (lanes[c.lane].z - c.z) * Math.min(1, dt * 1.2); c.x += c.v * c.dir * dt;
      } else if (c.mode === 'crash') crash(c, dt);
      c.acc = lerp(c.acc || 0, (c.v - v1) / Math.max(dt, .001), .2);
      for (const w of c.wheels) w.rotation.z -= c.v / c.S.r * dt * (c.back ? -1 : 1);
      place(c, dt); if (!c.swish && Math.abs(c.x) < 2.2) { c.swish = true; sfx('carPass', (o.lively ? .8 : .45) * (c.lane ? .6 : 1) * (c.kind === 'bus' ? 1.5 : c.kind === 'van' ? 1.2 : 1), c.dir); }
      if (o.book && c.mode !== 'crash') over(c, o.book);
      if (c.x * c.dir > reach + c.S.L / 2 + .5 && c.mode === 'drive') retire(c);
    }
  }
  // over whatever is lying in the road: each axle that goes across it
  function over(c, b) {
    if (Math.abs(b.p.z - c.z) > c.S.W / 2 + .12 || b.p.y > CT.ry + .35) return;
    c.axles.forEach((a, i) => { const x = c.x + a * c.dir, was = x - c.v * c.dir * (c.lastDt || .016); const k = (b.p.x - x) * c.dir; const key = 'w' + i; if (c[key] != null && c[key] > 0 && k <= 0 && c.v > .2) { const side = Math.sign(b.p.z - c.z) || 1, tr = c.S.W / 2 - .14, off = Math.abs(Math.abs(b.p.z - c.z) - tr); c.bv += .55; c.rv += side * c.dir * .5; b.hit(c, clamp(1.15 - off * 1.1, .3, 1), side, i); } c[key] = k; });
  }
  // a thrown thing meets a car: {car, zone: 'wind' | 'side' | 'top', n}, or null
  function strike(p, r) {
    for (const c of cars) {
      if (time - c.hitAt < .35 || c.mode === 'crash') continue; if (Math.abs(p.x - c.x) > c.S.L / 2 + r + .3 || Math.abs(p.z - c.z) > c.S.W / 2 + r + .6) continue;
      _v.copy(p).sub(c.g.position).applyQuaternion(_q.copy(c.g.quaternion).invert()); const y = _v.y, h = heightAt(c.S, _v.x); if (!h || Math.abs(_v.z) > c.S.W / 2 + r || y > h + r || y < .12) continue;
      const w = c.S.ws, fwd = Math.max(w.a[0], w.b[0]), belt = Math.min(w.a[1], w.b[1]), side = c.S.W / 2 + r - Math.abs(_v.z), top = h + r - y;
      if (c.kind === 'bus' ? _v.x > fwd - .5 && y > 1.1 : _v.x > w.b[0] - .5 && y > belt - .16 && (_v.x < fwd + .85)) return { car: c, zone: 'wind', n: V3(0, 1, 0) };
      return top < side ? { car: c, zone: 'top', n: V3(0, 1, 0) } : { car: c, zone: 'side', n: V3(0, 0, Math.sign(p.z - c.z) || 1) };
    }
    return null;
  }
  const honk = (c, k = 1) => { if (c.kind === 'bus' || c.kind === 'van') sfx('honk', k, .72); else sfx('honk', k, 1 + (c.S.L - 4.2) * -.2); };
  function thump(c, zone) { c.hitAt = time; c.bv += .25; c.rv += c.dir * .7; if (c.mode === 'drive') { c.v *= .55; setTimeout(() => honk(c, .7), 220); } sfx('carHit', zone === 'top' ? .6 : 1); }
  // on the windshield: he can't see a thing. In the near lane, with the hydrant ahead of him, it sometimes ends at the hydrant
  function land(c) {
    c.hitAt = time; c.mode = 'splat'; c.t = 0; c.side = Math.random() < .5 ? 1 : -1; c.rv += 1.4 * c.side; sfx('splat', 1); sfx('skid', .8); setTimeout(() => honk(c, 1), 260); setTimeout(() => c.mode === 'splat' && honk(c, .8), 1050);
    const s = screen(c, {}); c.body.add(wip); wip.position.copy(s.p); wip.quaternion.copy(s.q); wip.visible = true; c.wl = s.len; arms.forEach(a => a.position.set(a.userData.s * .3 - .1, -s.len / 2 + .05, .035));
    const go = CT.hydrant.x - .92 * c.S.L / 2 - .1; c.doom = c.lane === 0 && !city.spouting() && c.kind !== 'bus' && c.x < go - 1.2 && c.x > go - 5.2 && (!hooks.clear || hooks.clear()) && Math.random() < oops;
    return s;
  }
  function splat(c, dt) {
    const t = c.t; c.yaw = Math.sin(t * 7) * .1 * Math.exp(-t * .9) * c.side; c.z = lanes[c.lane].z + Math.sin(t * 7 + .5) * .24 * Math.exp(-t * .9) * c.side; if (Math.abs(c.z - CT.mid) < .95) c.z = CT.mid + Math.sign(c.z - CT.mid) * .95;
    const k = t < .45 ? 0 : (t - .45) * 5.4, sw = Math.sin(k - PI / 2) * .5 + .5; arms.forEach(a => { a.rotation.z = -1.35 + sw * 2.1; }); c.wipe = t < .45 ? 0 : (sw - .2) * 1; if (c.wsnd == null || (k / PI | 0) !== c.wsnd) { c.wsnd = k / PI | 0; if (k > 0) sfx('wiper', .6); }
    if (c.doom && t > .7) { c.mode = 'crash'; c.t = 0; c.from = { x: c.x, z: c.z, yaw: c.yaw }; c.hit = false; c.back = false; sfx('skid', 1); return; }
    if (t > 1.95) { c.mode = 'drive'; c.t = 0; wip.visible = false; hooks.onFling && hooks.onFling(c, V3(c.dir * (c.v + 3.1), 3.0, (Math.random() - .5) * 1.1)); }
  }
  function crash(c, dt) {
    const yaw = -.44, reachX = c.S.L / 2 - .12, to = { x: CT.hydrant.x - Math.cos(yaw) * reachX - .16, z: CT.hydrant.z - .1 + Math.sin(yaw) * reachX, yaw }, F0 = c.from, T1 = .95, t = c.t, x0 = c.x;
    if (t < T1) { const k = t / T1; c.x = lerp(F0.x, to.x, k); c.z = lerp(F0.z, to.z, sm(k)); c.yaw = lerp(F0.yaw, 0, k) - 1.05 * Math.sin(k * PI * .5) * sm(k) * .0 + lerp(0, yaw, sm(Math.min(1, k * 1.25))); c.v = Math.abs(c.x - x0) / Math.max(dt, .001); }
    else {
      if (!c.hit) { c.hit = true; c.v = 0; c.bv += 2.2; c.rv += 1.6; wip.visible = false; c.x = to.x; c.z = to.z; c.yaw = yaw; sfx('crunch', 1); city.breakHydrant(1); hooks.onCrash && hooks.onCrash(c); hooks.onFling && hooks.onFling(c, V3(1.6 + Math.random(), 3.4, -1.9 - Math.random() * .8)); setTimeout(() => honk(c, .6), 900); }
      if (t > 4.6) { // backs off, straightens up and carries on, a bit dented
        c.back = t < 6.4; const k = clamp((t - 4.6) / 1.8, 0, 1), e = sm(k); c.x = lerp(to.x, to.x - 1.9, e); c.z = lerp(to.z, lanes[0].z, e); c.yaw = lerp(yaw, 0, e); c.v = Math.abs(c.x - x0) / Math.max(dt, .001); if (k >= 1) { c.mode = 'drive'; c.t = 0; c.back = false; c.v = 0; }
      } else c.v = 0;
    }
  }
  function reset(busy) { for (const c of [...cars]) retire(c); lanes[0].next = .5 + Math.random() * 3; lanes[1].next = 2 + Math.random() * 5; wip.visible = false; if (busy) { spawn(0, null, -1 - Math.random() * 3); } }
  // where to aim: the middle of every windshield, and how it's moving
  const targets = () => cars.filter(c => c.mode === 'drive' && Math.abs(c.x) < reach).map(c => { const s = screen(c, {}), p = s.p.applyQuaternion(c.g.quaternion).add(c.g.position); return { kind: 'car', o: c, p, v: c.v * c.dir, w: 1.5 }; });
  return { crashy: v => { oops = v; }, cars, update, strike, land, thump, screen, reset, targets, spawn, honk, lanes, wipeOf: c => c.wipe || 0 };
}
