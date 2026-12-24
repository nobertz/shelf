// Book basketball: a hoop in another corner of the library.
// Physics here runs in its own world, in meters (1 unit = 1 m).
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import * as BM from './bookmodel.js';
import { MAHOGANY, DARK, PANEL, woodMat, parquetMat, brassMat, plank, merge, around, straight, panelling, PROFILE, bookRows, sconce, flicker, beamMat } from './room.js';

export const HX = 40;              // hoop area offset in the shared scene
const RIM_Y = 3.05, RIM_R = .2286;
const BOOK_SCALE = .24;
const SPOTS = [
  { name: 'Layup', d: 1.6, a: -.5, pts: 1 },
  { name: 'Free throw', d: 4.6, a: 0, pts: 2 },
  { name: 'Left elbow', d: 4.9, a: -.42, pts: 2 },
  { name: 'Right elbow', d: 4.9, a: .42, pts: 2 },
  { name: 'Left wing three', d: 6.9, a: -.75, pts: 3 },
  { name: 'Top of the key three', d: 7.1, a: 0, pts: 3 },
  { name: 'Right corner three', d: 6.8, a: 1.3, pts: 3 },
  { name: 'Half court', d: 14, a: .05, pts: 5 },
];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// the gilding on the backboard: borders, corner scrolls, the shooter's square and the bookplate's motto
function giltTex() {
  return canvasTex(1464, 856, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round';
    g.lineWidth = 20; g.strokeRect(34, 34, w - 68, h - 68); g.lineWidth = 5; g.strokeRect(66, 66, w - 132, h - 132); g.lineWidth = 17; g.strokeRect(w / 2 - 244, h - 424, 488, 344);
    g.lineWidth = 5; g.strokeRect(w / 2 - 222, h - 402, 444, 300);
    for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.save(); g.translate(w / 2, h / 2); g.scale(sx, sy); g.translate(-w / 2 + 92, -h / 2 + 92); g.lineWidth = 6;   // scrolls in the corners
      for (const f of [0, 1]) { g.save(); if (f) g.transform(0, 1, 1, 0, 0, 0); g.beginPath(); g.moveTo(8, 8); g.bezierCurveTo(60, 4, 120, 10, 150, 40); g.bezierCurveTo(166, 62, 140, 84, 120, 70); g.bezierCurveTo(108, 58, 120, 44, 132, 52); g.stroke(); g.beginPath(); g.moveTo(52, 9); g.bezierCurveTo(70, 34, 60, 52, 44, 50); g.stroke(); g.beginPath(); g.ellipse(176, 20, 24, 8, .25, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(30, 30, 11, 0, 7); g.fill(); g.restore(); }
    g.font = 'italic 700 84px "New York", Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.fillText('Ex Libris', w / 2, 226);
    for (const s of [-1, 1]) { g.save(); g.translate(w / 2 + s * 236, 200); g.scale(s, 1); g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(40, -26, 70, 22, 112, 0); g.stroke(); g.beginPath(); g.ellipse(134, 0, 14, 7, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-8, 0, 6, 0, 7); g.fill(); g.restore(); }
  }, false);
}
// the court's lines, inlaid in brass
function courtTex() {
  return canvasTex(1536, 1536, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const px = w / 16; // 16 m square, rim at (8, 1.6) m from top-left
    const X = m => w / 2 + m * px, Z = m => 1.6 * px + m * px; g.strokeStyle = '#fff';
    const all = o => { g.beginPath(); g.moveTo(X(-6.7 - o), Z(-1.6)); g.lineTo(X(-6.7 - o), Z(0)); g.arc(X(0), Z(0), (6.7 + o) * px, Math.PI, 0, true); g.lineTo(X(6.7 + o), Z(-1.6)); g.stroke(); g.strokeRect(X(-2.45 - o), Z(-1.6), (4.9 + o * 2) * px, (5.8 + o) * px); g.beginPath(); g.arc(X(0), Z(4.2), (1.8 - o) * px, 0, 7); g.stroke(); };
    g.lineWidth = 6.5; all(0); g.lineWidth = 2; all(.1); g.lineWidth = 6.5;
    g.beginPath(); g.arc(X(0), Z(0), 1.25 * px, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(X(-8), Z(12.4)); g.lineTo(X(8), Z(12.4)); g.stroke(); g.beginPath(); g.arc(X(0), Z(12.4), 1.8 * px, 0, 7); g.stroke();
  }, false);
}

export function createHoop(R, helpers) {
  const { dotTex, glowTex } = helpers;
  const H = new THREE.Group(); H.position.set(HX, 0, 0); R.scene.add(H);
  const wood = woodMat(MAHOGANY, .38, .65), dark = woodMat(DARK, .42, .55), wallM = woodMat(0x583624, .44, 0), gold = brassMat(0xe0a548, .3), brass = brassMat(0xe2a03c, .24), iron = new THREE.MeshStandardMaterial({ color: 0x2a211b, metalness: .85, roughness: .42, envMap: gold.envMap, envMapIntensity: .9 }), lights = [];
  brass.emissive.setRGB(.1, .035, .004);
  const put = (g, m, x = 0, y = 0, z = 0, ry = 0, cast = false) => { const q = g.isObject3D ? g : new THREE.Mesh(g, m); q.position.set(x, y, z); q.rotation.y = ry; q.castShadow = cast; q.receiveShadow = true; H.add(q); return q; };
  // herringbone floor, with the court inlaid
  put(new THREE.PlaneGeometry(16, 20), parquetMat(6, 7.5, 0xb87444, .26), 0, 0, 8.4).rotation.x = -Math.PI / 2;
  const inlay = map => { const m = brassMat(0xe0a548, .34); m.metalness = .55; m.alphaMap = map; m.transparent = true; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -2; return m; };
  put(new THREE.PlaneGeometry(16, 16), inlay(courtTex()), 0, .004, 6.4).rotation.x = -Math.PI / 2;
  // panelled walls: a dado, tall panels, a cornice
  const dado = [[0, 0, 1], [.03, .006], [.045, .025], [.03, .045, 1], [.065, .05], [.07, .07], [.06, .085, 1], [0, .085]], wall = w => merge([panelling(-w / 2, w / 2, 0, 9.5, 0, Math.round(w / 1.2), [[.24, .98], [1.28, 4.5], [4.7, 7.2]], 1.25), straight(PROFILE.base(.9), -w / 2, w / 2, 0, 0), straight(dado, -w / 2, w / 2, 1.08, 0)]);
  put(wall(4.4), wallM, 0, 0, -1.6); for (const sx of [-1, 1]) { put(new THREE.PlaneGeometry(4.9, 9.5), wallM, sx * 4.6, 4.75, -1.6); put(wall(20), wallM, sx * 7, 0, 8.4, -sx * Math.PI / 2); }
  for (const [x, a, k] of [[-1.5, .42, .09], [-.3, .4, .07], [1.1, .36, .06]]) { const b = put(new THREE.PlaneGeometry(1.1, 7.5), beamMat(0xffc27a, k), x, 3.6, -.9 + x * .1); b.rotation.z = -a; b.receiveShadow = false; }
  // tall shelves of old books on either side, and candles between them and the hoop
  const fr = [], rows = [];
  for (const sx of [-1, 1]) for (const k of [0, 1]) {
    const x = sx * (3.35 + k * 2.35), w = 2.2; fr.push(plank(w, 4.7, .05, 'y', x, 2.35, -1.55)); for (const e of [-1, 1]) fr.push(plank(.1, 4.6, .5, 'y', x + e * w / 2, 2.3, -1.3, .012)); for (let i = 0; i <= 9; i++) { const y = .3 + i * .475; fr.push(plank(w - .06, .04, .46, 'x', x, y, -1.31, .008)); if (i < 9) rows.push({ x0: x - w / 2 + .06, x1: x + w / 2 - .06, y: y + .02, z: -1.11, h: .44 }); }
    const c = around(PROFILE.cornice(.9), w + .12, .52, 4.5, -1.3), b = around(PROFILE.base(1), w + .12, .52, 0, -1.3); c.translate(x, 0, 0); b.translate(x, 0, 0); fr.push(c, b, plank(w + .1, .3, .5, 'x', x, .15, -1.3));
  }
  put(merge(fr), dark, 0, 0, 0, 0, true); H.add(bookRows(rows, 7, 1.15));
  for (const sx of [-1, 1]) { put(sconce(lights, glowTex, 1.9), null, sx * 1.22, 2.42, -1.55, 0, true); put(sconce(lights, glowTex, 1.7), null, sx * 4.52, 3, -1.02); }

  // the backboard: a carved walnut frame round a gilded panel, held off the wall by brass scrolls
  const BY = 2.9 + .535, F = [], bw = 1.83, bh = 1.07; F.push(plank(bw, bh, .036, 'x', 0, 0, -.008, .004)); for (const e of [-1, 1]) { F.push(plank(.05, bh, .05, 'y', e * (bw / 2 - .012), 0, 0, .016), plank(bw, .05, .05, 'x', 0, e * (bh / 2 - .012), 0, .016)); for (const f of [-1, 1]) { const s = new THREE.SphereGeometry(1, 14, 10); s.scale(.036, .036, .02); s.translate(e * (bw / 2 - .012), f * (bh / 2 - .012), .018); F.push(s); } }
  const bb = put(merge(F), woodMat(0x7c4527, .36, .6), 0, BY, -.405, 0, true); const gilt = put(new THREE.PlaneGeometry(bw - .05, bh - .05), inlay(giltTex()), 0, BY, -.405 + .0125); gilt.renderOrder = 1;
  const arms = []; for (const x of [-.5, .5]) { for (const [y0, y1] of [[3.72, 3.76], [3.2, 3.42]]) arms.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x, y0, -.43], [x, y0 + .03, -.8], [x, y1 - .06, -1.15], [x, y1, -1.58]].map(p => new THREE.Vector3(...p))), 24, .022, 10)); arms.push(plank(.13, .5, .035, 'y', x, 3.6, -1.57, .012)); const sp = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * Math.PI * 3.4, q = .16 * (1 - t * .8); sp.push(new THREE.Vector3(x, 3.5 + Math.sin(a) * q, -1.14 + Math.cos(a) * q)); } arms.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 60, .012, 8)); }
  put(merge(arms), iron, 0, 0, 0, 0, true);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, .0125, 14, 72), brass); rim.rotation.x = Math.PI / 2; rim.position.set(0, RIM_Y, 0); H.add(rim);
  const brk = new THREE.Mesh(merge([plank(.13, .1, .02, 'x', 0, 0, -.065, .008), plank(.09, .02, .15, 'x', 0, .012, 0, .006), plank(.02, .06, .11, 'y', 0, -.02, -.01, .006)]), brass); brk.position.set(0, RIM_Y - .02, -.3); H.add(brk);
  // net
  const strands = 14, netTop = RIM_R, netBot = .12, netH = .42;
  const pts = [];
  for (let i = 0; i < strands; i++) {
    const a0 = i / strands * Math.PI * 2, a1 = (i + .5) / strands * Math.PI * 2, a2 = (i + 1) / strands * Math.PI * 2;
    for (let k = 0; k < 3; k++) {
      const y0 = -k * netH / 3, y1 = -(k + 1) * netH / 3, r0 = netTop + (netBot - netTop) * k / 3, r1 = netTop + (netBot - netTop) * (k + 1) / 3;
      const aa = k % 2 ? a1 : a0, ab = k % 2 ? a0 + (a2 - a0) : a1;
      pts.push(Math.cos(aa) * r0, y0, Math.sin(aa) * r0, Math.cos(ab) * r1, y1, Math.sin(ab) * r1);
      pts.push(Math.cos(ab) * r0, y0, Math.sin(ab) * r0, Math.cos(aa) * r1, y1, Math.sin(aa) * r1);
    }
  }
  const netGeo = new THREE.BufferGeometry(); netGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  // knotted cord
  const net = new THREE.InstancedMesh(new THREE.CylinderGeometry(.0034, .0034, 1, 5), new THREE.MeshStandardMaterial({ color: 0xf3e2bd, roughness: .9, emissive: 0x3a2a14 }), pts.length / 6), nm = new THREE.Matrix4(), va = new THREE.Vector3(), vb = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), nq = new THREE.Quaternion();
  for (let i = 0; i < pts.length / 6; i++) { va.fromArray(pts, i * 6); vb.fromArray(pts, i * 6 + 3); const l = va.distanceTo(vb); nq.setFromUnitVectors(up, vb.clone().sub(va).normalize()); net.setMatrixAt(i, nm.compose(va.clone().add(vb).multiplyScalar(.5), nq, new THREE.Vector3(1, l, 1))); }
  netGeo.dispose();
  net.position.set(0, RIM_Y, 0); H.add(net);

  // physics (local coordinates)
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.8, 0) });
  world.allowSleep = true; world.broadphase = new CANNON.SAPBroadphase(world);
  // surfaces: books barely bounce off wood, a bit more off the metal rim
  const m = new CANNON.Material('book'), mFloor = new CANNON.Material('floor'), mRim = new CANNON.Material('rim'), mBoard = new CANNON.Material('board');
  world.addContactMaterial(new CANNON.ContactMaterial(m, mFloor, { friction: .55, restitution: .08 }));
  world.addContactMaterial(new CANNON.ContactMaterial(m, mRim, { friction: .3, restitution: .2 }));
  world.addContactMaterial(new CANNON.ContactMaterial(m, mBoard, { friction: .3, restitution: .3 }));
  world.addContactMaterial(new CANNON.ContactMaterial(m, m, { friction: .5, restitution: .05 }));
  const add = (shape, x, y, z, mat, q) => { const b = new CANNON.Body({ mass: 0, material: mat || mFloor }); b.addShape(shape); b.position.set(x, y, z); if (q) b.quaternion.copy(q); world.addBody(b); return b; };
  const fl = new CANNON.Body({ mass: 0, material: mFloor }); fl.addShape(new CANNON.Plane()); fl.quaternion.setFromEuler(-Math.PI / 2, 0, 0); world.addBody(fl);
  add(new CANNON.Box(new CANNON.Vec3(.915, .535, .15)), 0, 2.9 + .535, -.38 - .15, mBoard);   // thick backboard, front face at z=-.38
  add(new CANNON.Box(new CANNON.Vec3(8, 5, .5)), 0, 5, -1.6);
  add(new CANNON.Box(new CANNON.Vec3(.5, 5, 12)), -7.4, 5, 8); add(new CANNON.Box(new CANNON.Vec3(.5, 5, 12)), 7.4, 5, 8);
  add(new CANNON.Box(new CANNON.Vec3(8, 5, .5)), 0, 5, 18.9);
  add(new CANNON.Box(new CANNON.Vec3(.05, .025, .08)), 0, RIM_Y - .02, -.3, mRim);
  // solid rim: ring of short boxes, each tangent to the circle (no gaps)
  const segs = 24, segLen = 2 * Math.PI * RIM_R / segs * 1.08;
  for (let i = 0; i < segs; i++) {
    const a = (i + .5) / segs * Math.PI * 2, q = new CANNON.Quaternion(); q.setFromEuler(0, -a, 0);
    add(new CANNON.Box(new CANNON.Vec3(.011, .011, segLen / 2)), Math.cos(a) * RIM_R, RIM_Y, Math.sin(a) * RIM_R, mRim, q);
  }

  const S = {
    R, H, lights, world, mat: m, acc: 0, net, rim, shots: [], ready: null, readyIdx: 0, spot: 1, score: 0, streak: 0, best: 0, made: 0, att: 0,
    cam: { p: new THREE.Vector3(), t: new THREE.Vector3() }, camFrom: null, camT: 1, aim: null, swish: 0, flash: 0, sparks: null, dotTex,
  };
  spotPose(S, S.spot, S.cam);
  return S;
}

export function spotPose(S, i, out) {
  const sp = SPOTS[i];
  out.p.set(HX + Math.sin(sp.a) * sp.d, 1.62, Math.cos(sp.a) * sp.d);
  const look = sp.d > 10 ? 2.4 : 2.55;
  out.t.set(HX, look + (sp.d < 3 ? .25 : 0), 0);
  return out;
}
export function spotInfo(S) { const sp = SPOTS[S.spot]; return { name: sp.name, pts: sp.pts, index: S.spot, count: SPOTS.length }; }
export function setSpot(S, i) {
  S.camFrom = { p: S.cam.p.clone(), t: S.cam.t.clone() }; S.camT = 0; S.spot = (i + SPOTS.length) % SPOTS.length;
}
// the same book as on your shelf, water damage, bites and all (just not the ones that are only ash or scraps now)
function bookFor(S) {
  const list = [...S.R.books.values()].filter(b => !b.ash && !b.ate);
  const src = list.length ? list[S.readyIdx++ % list.length] : null;
  const v = S.R.bookVisual(src ? src.info : { id: '', pages: 200 }, src), w = src ? (src.wv || src.w) : v.w;
  v.inner.scale.x = w / v.w; v.grp.scale.setScalar(BOOK_SCALE);
  v.grp.userData.half = new CANNON.Vec3(w / 2 * BOOK_SCALE, v.h / 2 * BOOK_SCALE, v.t / 2 * BOOK_SCALE);
  v.grp.userData.book = Object.assign(v, BM.newFlaps());
  v.grp.position.set(HX, -50, 0); v.grp.visible = S.on !== false; S.R.scene.add(v.grp); return v.grp;   // (out of sight until it's in your hand)
}
function dropBook(S, g) { S.R.scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
export function dropReady(S) { if (S.ready) { dropBook(S, S.ready); S.ready = null; ensureReady(S); } }
export function ensureReady(S) { if (!S.ready) { S.ready = bookFor(S); S.fresh = true; S.settle = 1; } }
export function show(S, on) { S.on = on; S.H.visible = on; if (S.ready) S.ready.visible = on; for (const s of S.shots) s.g.visible = on; }
export function busy(S) { return !!(S.aim || S.camT < 1 || S.settle > 0 || S.swish > 0 || S.flash > 0 || S.sparks || S.shots.some(s => s.body.sleepState !== CANNON.Body.SLEEPING)); }

// (the times are the touches' own: if the phone is busy they can arrive in a bunch, which used to look like a much harder flick)
export function hoopDown(S, x, y, t) { ensureReady(S); S.aim = { x0: x, y0: y, x, y, hist: [{ x, y, t: t || performance.now() }] }; }
export function hoopMove(S, x, y, t) { const a = S.aim; if (!a) return; a.x = x; a.y = y; a.hist.push({ x, y, t: t || performance.now() }); while (a.hist.length > 24) a.hist.shift(); }
export function hoopUp(S, x, y, cb, t) {
  const a = S.aim; S.aim = null; if (!a || !S.ready) return;
  // release speed: average over the last ~110 ms of the swipe (smooths out jittery touch samples)
  const now = t || performance.now(), h = a.hist.filter(p => now - p.t < 110);
  if (h.length < 2) return;
  const l = h[h.length - 1], f = h[0], dt = Math.max(30, l.t - f.t) / 1000;
  const vx = (l.x - f.x) / dt, vy = (l.y - f.y) / dt;
  if (-vy < 350 || l.y - a.y0 > -25) return; // not an upward flick
  shoot(S, vx, vy, cb);
}
export function shoot(S, vx, vy, cb) {
  const R = S.R, g = S.ready; S.ready = null;
  const sp = SPOTS[S.spot];
  const pos = g.position.clone(); pos.x -= HX;
  const toRim = new THREE.Vector3(-pos.x, 0, -pos.z).normalize();
  // shot assist: sideways aim is softened, and power close to the ideal shot is pulled toward it
  const yaw = clamp(vx / Math.max(600, -vy), -1, 1) * .28 * .5;
  toRim.applyAxisAngle(new THREE.Vector3(0, 1, 0), -yaw);
  const d = Math.hypot(pos.x, pos.z);
  const el = (d < 1.3 ? 81 : 61 + clamp((4 - d) * 5, 0, 12)) * Math.PI / 180;   // high arc so books drop steeply into the hoop
  const hgt = RIM_Y + .03 - pos.y, ct = Math.cos(el), den = 2 * ct * ct * (d * Math.tan(el) - hgt);
  // Each spot has a comfortable flick that sends the book just right, a bit harder from further back. Anything
  // reasonably close to that goes in if it's straight; well under falls short and well over sails long
  let ideal = den > 0 ? Math.sqrt(9.8 * d * d / den) : 6; ideal *= 1 + .0165 * d / (ideal * ct);   // (a little extra for the air it loses speed to)
  const just = 2050 + 125 * d, q = Math.log(clamp(-vy, 300, 9000) / just), a = Math.abs(q), free = .24;   // (v39: narrower and a bit less forgiving; tuned with simulated flicks)
  const speed = ideal * Math.exp(Math.sign(q) * (Math.min(a, free) * .035 + Math.max(0, a - free) * .42));
  const vel = toRim.multiplyScalar(speed * Math.cos(el)); vel.y = speed * Math.sin(el);
  const body = new CANNON.Body({ mass: .45, material: S.mat, linearDamping: .03, angularDamping: .08, allowSleep: true, sleepSpeedLimit: .15, sleepTimeLimit: .4 });
  body.addShape(new CANNON.Box(g.userData.half));
  body.position.set(pos.x, pos.y, pos.z); body.quaternion.copy(g.quaternion);
  body.velocity.set(vel.x, vel.y, vel.z);
  const right = new THREE.Vector3(toRim.z, 0, -toRim.x).normalize();
  body.angularVelocity.set(right.x * -4 + (Math.random() - .5) * 1.5, (Math.random() - .5) * 1.5, right.z * -4 + (Math.random() - .5) * 1.5);
  S.world.addBody(body);
  S.att++;
  g.userData.book.coverVel = .35;
  S.shots.push({ g, body, t: 0, prevY: pos.y, scored: false, done: false, cover: 0 });
  while (S.shots.length > 7) { const o = S.shots.shift(); S.world.removeBody(o.body); dropBook(S, o.g); if (!o.done) finishShot(S, o, cb); }
  setTimeout(() => ensureReady(S), 450);
  cb && cb({ type: 'shot' });
}
function finishShot(S, s, cb) {
  if (s.done) return; s.done = true;
  if (!s.scored) { S.streak = 0; cb && cb({ type: 'miss' }); }
}
export function hoopTick(S, dt, cam, cb) {
  // camera move between spots
  const target = spotPose(S, S.spot, { p: new THREE.Vector3(), t: new THREE.Vector3() });
  if (S.camT < 1 && S.camFrom) {
    S.camT = Math.min(1, S.camT + dt / .9); const k = S.camT < .5 ? 4 * S.camT ** 3 : 1 - Math.pow(-2 * S.camT + 2, 3) / 2;
    S.cam.p.lerpVectors(S.camFrom.p, target.p, k); S.cam.t.lerpVectors(S.camFrom.t, target.t, k);
  } else { S.cam.p.copy(target.p); S.cam.t.copy(target.t); }
  // ready book in hand
  if (S.ready) {
    const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    let ox = 0, oy = 0; if (S.aim) { ox = clamp((S.aim.x - S.aim.x0) / 400, -.25, .25); oy = clamp((S.aim.y - S.aim.y0) / 400, -.3, .3); }
    const p = cam.position.clone().addScaledVector(fwd, .85).addScaledVector(up, -.34 - oy * .5).addScaledVector(right, ox * .5);
    S.ready.position.lerp(p, S.fresh ? 1 : .45); S.fresh = false; S.settle = Math.max(0, S.settle - dt);
    const q = cam.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.35 + oy, ox * 1.2, ox * -.6)));
    S.ready.quaternion.slerp(q, .4);
  }
  // physics + scoring
  if (S.shots.length) {
    // small fixed steps so fast books can't skip through the rim or backboard
    S.acc = Math.min((S.acc || 0) + dt, .1);
    while (S.acc >= 1 / 240) {
      S.world.step(1 / 240); S.acc -= 1 / 240;
      for (const s of S.shots) {
        const b = s.body, p = b.position, r = Math.hypot(p.x, p.z);
        // the net catches books falling through the hoop and slows them down
        if (p.y < RIM_Y && p.y > RIM_Y - .45 && r < RIM_R * 1.05) {
          b.velocity.x *= .985; b.velocity.z *= .985; if (b.velocity.y < -2.5) b.velocity.y *= .992;
          b.velocity.x -= p.x * .35; b.velocity.z -= p.z * .35;
        }
        if (p.y < .25) { b.angularVelocity.scale(.995, b.angularVelocity); }
      }
    }
  }
  for (const s of S.shots) {
    const b = s.body, p = b.position; s.t += dt;
    s.g.position.set(p.x + HX, p.y, p.z); s.g.quaternion.copy(b.quaternion);
    const k = s.g.userData.book; if (b.sleepState !== CANNON.Body.SLEEPING) BM.shakeFlaps(k, b.angularVelocity.length(), p.y > .3 ? b.velocity.length() : 0, dt); BM.stepFlaps(k, dt, S.R.time); S.R.poseCovers(k);
    if (!s.scored && s.prevY > RIM_Y && p.y <= RIM_Y && Math.hypot(p.x, p.z) < RIM_R - .02 && b.velocity.y < 0) {
      s.scored = true; s.done = true;
      const pts = SPOTS[S.spot].pts * (S.streak >= 2 ? 2 : 1);
      S.score += pts; S.streak++; S.made++; S.best = Math.max(S.best, S.score); S.swish = 1; S.flash = 1;
      burst(S);
      cb && cb({ type: 'make', pts, onFire: S.streak >= 3 });
      setTimeout(() => setSpot(S, S.spot + 1), 650);
    }
    s.prevY = p.y;
    if (!s.done && (s.t > 4.5 || (p.y < .5 && s.t > 1.2) || b.sleepState === CANNON.Body.SLEEPING)) finishShot(S, s, cb);
  }
  // net swish
  if (S.swish > 0) { S.swish = Math.max(0, S.swish - dt * 1.6); const k = S.swish; S.net.scale.set(1 - k * .25, 1 + Math.sin(k * 18) * .12 * k, 1 - k * .25); S.net.rotation.y += dt * k * 6; }
  if (S.flash > 0) { S.flash = Math.max(0, S.flash - dt * 1.5); S.rim.material.emissive.setRGB(.1 + S.flash * .9, .035 + S.flash * .55, .004 + S.flash * .1); }
  if (S.sparks) {
    const sp = S.sparks; sp.t += dt; const a = sp.pts.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) { a.setXYZ(i, a.getX(i) + sp.v[i].x * dt, a.getY(i) + sp.v[i].y * dt, a.getZ(i) + sp.v[i].z * dt); sp.v[i].y -= 3 * dt; }
    a.needsUpdate = true; sp.pts.material.opacity = Math.max(0, 1 - sp.t / 1.2);
    if (sp.t > 1.3) { S.R.scene.remove(sp.pts); sp.pts.geometry.dispose(); S.sparks = null; }
  }
}
function burst(S) {
  if (S.sparks) { S.R.scene.remove(S.sparks.pts); }
  const n = 60, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) { pos[i * 3] = HX; pos[i * 3 + 1] = RIM_Y; pos[i * 3 + 2] = 0; const a = Math.random() * Math.PI * 2, sp = .6 + Math.random() * 1.6; v.push(new THREE.Vector3(Math.cos(a) * sp, .5 + Math.random() * 2, Math.sin(a) * sp)); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: S.dotTex, color: 0xffd890, size: .09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; S.R.scene.add(pts); S.sparks = { pts, v, t: 0 };
}
export function hoopStats(S) { return { score: S.score, streak: S.streak, best: S.best, made: S.made, att: S.att, ...spotInfo(S) }; }
export function resetGame(S) { S.score = 0; S.streak = 0; S.made = 0; S.att = 0; setSpot(S, 1); }
