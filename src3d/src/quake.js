// Hitting the bookcase (v48). Every knock rocks it on its feet, sets the books teetering and shuffles whatever is on top
// toward the edge. The hammer brings it down fairly soon. Knuckles do too, but only if you keep at it (user, v64): it gets
// a little looser with every tap (`tire`). Then it tips as one piece, the books pour out, and it comes apart on the way. The wreck stays, even after the app has been closed (`save`, `load`), until
// Cornelius puts it back up (`fix`, from dash.js).
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { snapped } from './room.js';

const OVER = .2;               // how far it can lean (radians) before it can't come back
const STIFF = 60, DRAG = 1.4;  // how fast it rocks, and how soon that dies away
const KICK = .15;              // what a single tap adds to the rocking
const SHAKE = .42;             // the most a thrown thing can set it rocking: far short of tipping it (user, Dec 24)
const LEAN = .12;              // as far as it can tip before it has worked loose
const TAPS = 45;               // how many taps it takes to bring it down, if you don't stop for long
const REST = 5, MEND = 25;     // seconds you can pause before it starts to settle again, and how long it takes to be steady
const LIPZ = .32;              // the front edge of a shelf, which a book tips over
const HEFT = 1.55;             // how much more a hammer does than a knuckle
const BREAK = 1.0;             // how far over it is when it comes apart
const FOOT = .162, WIDE = .226;   // how far the base sticks out in front of the shelves, and at each side
const TALL = 6;                // only the shelves in view fall, so a huge library is no harder on the phone
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, rnd = (a = -1, b = 1) => a + Math.random() * (b - a);
const smooth = t => t * t * (3 - 2 * t), back = t => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

export const M = new THREE.Matrix4(), MQ = new THREE.Quaternion();
const A = new THREE.Matrix4(), B = new THREE.Matrix4(), v3 = new THREE.Vector3(), q4 = new THREE.Quaternion(), eu = new THREE.Euler();
let H;   // what library3d.js lends us
export function init(R, helpers) { H = helpers; R.q = fresh(); }
const fresh = () => ({ th: 0, v: 0, ph: 0, pv: 0, jolt: 0, weak: 0, wind: null, calm: 9, live: false, wreck: null, cam: 0, shake: 0, shards: [], dust: null, told: '', heavy: -99, loose: 0, tapAt: -99, going: false });
const say = (R, kind, k = 1) => R.cb.onThump && R.cb.onThump(kind, k);
export const wrecked = R => !!R.q.wreck;
export function busy(R) {
  const q = R.q; if (q.live || q.wind || q.shards.length || q.dust || (q.cam > 0 && q.cam < 1)) return true;
  if (q.wreck && q.wreck.phase !== 'heap') return true;
  if (q.wreck && q.wreck.pieces.some(p => p.body.sleepState !== CANNON.Body.SLEEPING)) return true;
  return (R.tops || []).some(t => t.body && t.body.sleepState !== CANNON.Body.SLEEPING || t.back);
}
function pose(R) {
  const q = R.q, fy = R.floorY, fz = H.D / 2 + FOOT, w = q.wind ? Math.min(1, q.wind.t / 1.1) : 0, tr = w * w * .006;
  B.makeRotationX(q.th).setPosition(0, fy, fz); M.copy(B).multiply(A.makeTranslation(0, -fy, -fz));
  B.makeRotationZ(-q.ph + rnd() * tr).setPosition(rnd() * tr * 2, fy, -q.jolt * .035); M.premultiply(B.multiply(A.makeTranslation(0, -fy, 0)));
  // it stands on whichever corner is lowest, so no part of the base goes through the floor
  const e = M.elements, hw = R.caseW / 2 + WIDE; let low = 0; for (const x of [-hw, hw]) for (const z of [-H.D / 2 - .035, fz]) low = Math.min(low, e[1] * x + e[5] * fy + e[9] * z + e[13] - fy); e[13] -= low;
  MQ.setFromRotationMatrix(M);
}

/* ---------------- knocking ---------------- */
export function hit(R, x, y, p, heavy) {
  const q = R.q; if (q.wreck) return;
  if (!heavy) tire(R, p);
  const k = p * (1 + q.weak * .5 + q.loose * .3); if (heavy) { q.heavy = R.time; q.v += KICK * k * HEFT; } else { const most = (.03 + .085 * q.loose) * Math.sqrt(STIFF * (1 - q.weak)); q.v = Math.max(q.v, Math.min(q.v + KICK * k, most)); }   // (by hand it sways further the looser it gets)
  q.pv += clamp(-x, -1.6, 1.6) * .035 * k; q.jolt = Math.min(1.5, q.jolt + .5 * k); q.weak = heavy ? Math.min(.85, q.weak + .1 * p) : Math.max(q.weak, Math.min(.45, q.weak + .06 * p)); q.calm = 0; q.live = true;
  say(R, 'knock', p); if (heavy) say(R, 'whack', Math.min(1.5, p * .55)); say(R, 'rattle', Math.min(1.6, p * (.4 + q.weak)));
  const bottom = R.caseBottom, tall = clamp((y - bottom) / 5, .5, 1);
  for (const b of R.books.values()) {
    if (b.state !== 'shelf' || b.back) continue; const d = Math.hypot(b.target.x - x, (b.target.y - y) * .8), near = k * (.3 + .85 * Math.exp(-d * d / 5)) * tall;
    b.hv = (b.hv || 0) + Math.max(0, near - .8) * .3; b.tv = (b.tv || 0) + near * rnd(-.5, .5); b.zo = (b.zo || 0) + near * rnd(0, .011); nudge(R, b, near * rnd(.1, .7));
  }
  for (const t of R.tops) { if (t.body || t.back || t.held) continue; const near = k * rnd(.6, 1.2); t.hv += near * .3; t.rv += near * rnd(-1, 1) * 1.5; t.grip = t.grip || rnd(.55, 1.25); t.slide += near * rnd(.002, heavy ? .05 : .018) * t.grip; t.spin += near * 2; if (t.slide > EDGE) dropTop(R, t, near); }
  if (p > 1.4) puff(R, 26, R.caseW / 2, R.caseTop + .3, .3, .6);
  notify(R); H.wake(1200);
}
// something was thrown at it: it shakes a little and the nearest books shuffle, but it never goes over, however many you throw
export function shake(R, x, y, k) {
  const q = R.q; if (q.wreck) return; q.v = Math.max(q.v, Math.min(q.v + .3 * k, SHAKE)); q.pv = clamp(q.pv + clamp(-x, -1.6, 1.6) * .03 * k, -.12, .12); q.jolt = Math.min(1, q.jolt + .4 * k); q.live = true; if (q.calm > 1) q.calm = 1;
  say(R, 'knock', .5 * k); say(R, 'rattle', .4 * k); for (const b of R.books.values()) { if (b.state !== 'shelf' || b.back) continue; const d = Math.hypot(b.target.x - x, b.target.y - y), n = k * Math.exp(-d * d / 3); b.tv = (b.tv || 0) + n * rnd() * .6; nudge(R, b, n * .5); }
  for (const t of R.tops) if (!t.body && !t.back && !t.held) { t.hv += .4 * k; t.rv += rnd() * .8 * k; } H.wake(1200);
}
// every tap leaves it a little looser. Enough of them, one after another, and over it goes. Leave it alone and it settles
function tire(R, p) {
  const q = R.q, was = q.loose = Math.max(0, q.loose - Math.max(0, R.time - q.tapAt - REST) / MEND); q.tapAt = R.time; if (!was) q.tough = rnd(.9, 1.15); q.loose = Math.min(1, was + (1 + Math.max(0, p - 1) * .55) / TAPS / q.tough);
  for (const [at, k] of [[.35, .25], [.6, .45], [.82, .8]]) if (was < at && q.loose >= at) say(R, 'creak', k);
  if (q.loose > .8 && Math.random() < .4) puff(R, 14, R.caseW / 2, R.caseTop + .3, .3, .6);
  if (q.loose >= .999 && !q.going) { q.going = true; q.v = Math.max(q.v, .22); say(R, 'creak', 1); H.wake(6000); }
}

/* ---------------- a book tips off its shelf ---------------- */
// A book stands on its bottom edge, so a knock sets it teetering on the front of it. Mostly it rocks back. If it goes past
// its balance point it falls on its face over the edge of the shelf, and from there it's an ordinary falling thing.
// 1 in `f` is exactly enough to tip it from rest. (No hopping: the user said they looked as if they were jumping off.)
const G = 26, SPILL = .5;
const EDGE = .36;              // how far a thing on top can shuffle forward before it goes over the edge
function brink(b) { const h = b.h, t = b.t, a = b.lean || 0, c = Math.atan2(t, h); return Math.sqrt(Math.max(.02, 3 * G / (h * h + t * t) * (t * (Math.sin(c) - Math.sin(a)) + h * (Math.cos(c) - Math.cos(a))))); }
export function nudge(R, b, f) { if (b.ash || b.ate) f *= .3; b.tpv = Math.max(b.tpv || 0, 0) + f * brink(b); R.q.live = true; if (R.q.calm > 1) R.q.calm = 1; }
export function drop(R, b, k) { nudge(R, b, 1.05 + .3 * Math.min(2, k)); }   // (hit by the hammer)
function teeter(R, b, dt) {
  const h = b.h, t = b.t, n = Math.ceil(dt * 240), s = dt / n, te = t - 2 * Math.max(0, b.rest.z + b.zo + t / 2 - LIPZ);   // (the further it hangs over the edge, the less it takes)
  if (!b.tp && !b.tpv && te > .02) return false;
  for (let i = 0; i < n; i++) { const a = b.lean + b.tp + Math.max(0, R.q.th) * .6; b.tpv += (1.5 * G / (h * h + t * t) * (h * Math.sin(a) - te * Math.cos(a)) - .5 * b.tpv) * s; b.tp += b.tpv * s; if (b.tp <= 0) { b.tp = 0; if (b.tpv < -.7 && Math.random() < .5) say(R, 'tock', .12); b.tpv = b.tpv < -.35 ? -b.tpv * .26 : 0; } }
  R.moved = true; if (b.tp < SPILL) return false;
  // the rest of the way is up to the physics, carrying on at the speed it was going
  const w = b.tpv, y = Math.cos(b.tp) * h / 2, z = Math.sin(b.tp) * h / 2; b.fallen = true; b.hp = b.hv = b.tv = b.tw = b.zo = b.tp = b.tpv = 0;
  H.setLoose(b, new CANNON.Vec3(rnd() * .15, -w * z, w * y), new CANNON.Vec3(w, rnd() * .35, rnd() * .35)); return true;
}
export function pickTop(R, ray) {
  if (R.q.wreck) return null; const h = ray.intersectObjects(R.tops.filter(t => !t.gone).map(t => t.grp), true)[0]; if (!h) return null;
  return R.tops.find(t => { let o = h.object; while (o) { if (o === t.grp) return true; o = o.parent; } return false; });
}
export function pokeTop(R, t, x) {
  if (t.body) { t.body.wakeUp(); t.body.velocity.set(rnd() * 2 - (x - t.grp.position.x) * 8, 5, rnd() * 1.5); t.body.angularVelocity.set(rnd() * 6, rnd() * 6, rnd() * 6); }
  else { t.hv += 1.1; t.rv += (x < t.x ? -1 : 1) * 2.4; t.slide += .09; t.spin += 14; R.q.live = true; R.q.calm = 0; if (t.slide > EDGE) dropTop(R, t, 1); }
  say(R, t.snd === 'thump' ? 'knock' : t.snd, .5); notify(R); H.wake(1500);
}
function lift(R, t) { if (t.out) return; t.grp.updateWorldMatrix(true, false); t.grp.matrixWorld.decompose(v3, q4, new THREE.Vector3()); R.caseGroup.remove(t.grp); t.grp.position.copy(v3); t.grp.quaternion.copy(q4); R.scene.add(t.grp); t.out = true; }
function dropTop(R, t, k = 1, vel, ang) {
  lift(R, t); t.held = false;
  const body = new CANNON.Body({ mass: t.mass, material: R.physMat, linearDamping: .06, angularDamping: t.shape === 'ball' ? .35 : .15, allowSleep: true, sleepSpeedLimit: .25, sleepTimeLimit: .6 });
  if (t.shape === 'pot') { const h = t.half; body.addShape(new CANNON.Box(new CANNON.Vec3(h.x * .44, h.y * .34, h.x * .44)), new CANNON.Vec3(0, -h.y * .66, 0)); body.addShape(new CANNON.Box(new CANNON.Vec3(h.x * .5, h.y * .42, h.x * .45)), new CANNON.Vec3(0, h.y * .28, 0)); }   // the pot, and the leaves over it
  else body.addShape(t.shape === 'ball' ? new CANNON.Sphere(t.half.x) : new CANNON.Box(new CANNON.Vec3(t.half.x * .8, t.half.y, t.half.z * .8)));
  body.position.copy(t.grp.position); body.quaternion.copy(t.grp.quaternion);
  body.velocity.set(...(vel || [rnd() * .25, 0, .8 + Math.min(3, k) * .15])); body.angularVelocity.set(...(ang || [1.3 + Math.random() * .6, rnd() * .5, rnd() * .5]));   // (it topples off the edge)
  body.addEventListener('collide', e => { let v = 0; try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (_) { } if (v < 1.4) return;
    if (t.breaks && v > 4) t.smash = true; H.bump(t, e, t.snd === 'clang' ? 'clang' : 'thump'); });
  R.world.addBody(body); t.body = body;
}
// the globe and the clock in your hand
export function takeTop(R, t) { lift(R, t); if (t.body) { R.world.removeBody(t.body); t.body = null; } t.back = null; t.held = true; }
export const letTop = (R, t, vel, ang) => { dropTop(R, t, 1, vel, ang); t.body.collisionFilterMask = H.ALL; return t.body; };
// set down on top of the bookcase, wherever there's room. If the other one is there, they change places
export function setTop(R, t, x) {
  const was = t.x, lim = R.caseW / 2 - .3, wide = o => o.half.x + .02, row = R.tops.filter(o => o === t || !o.out && !o.gone), at = new Map(row.map(o => [o, o.x])); t.x = clamp(x, -lim, lim);
  let near = null; for (const o of row) if (o !== t && Math.abs(o.x - t.x) < .5 && (!near || Math.abs(o.x - t.x) < Math.abs(near.x - t.x))) near = o; if (near) near.x = was;
  // then everyone makes room
  row.sort((a, b) => a.x - b.x); for (let k = 0; k < 6; k++) for (let i = 0; i < row.length; i++) { const a = row[i], b = row[i + 1]; a.x = clamp(a.x, wide(a) - lim - .3, lim + .3 - wide(a)); if (!b) continue; const over = a.x + wide(a) + wide(b) - b.x; if (over > 0) { a.x -= over / 2; b.x += over / 2; } }
  for (const o of row) if (o !== t && Math.abs(o.x - at.get(o)) > .01) { o.hv = 1.2; o.grp.position.x = o.x; }
  R.scene.remove(t.grp); R.caseGroup.add(t.grp); t.out = t.held = false; t.body = null; t.back = { p: t.grp.position.clone(), t: .45 }; t.slide = 0; R.q.live = true;
}
// a broken board
// (`px` gives a board's place on the screen: they're thin, so a near miss counts too)
export function pickPiece(R, ray, here, px) {
  const W = R.q.wreck; if (!W || W.phase !== 'heap') return null; let best = null; const L = W.pieces.filter(p => !p.outside && !p.held && here(p.mesh)); for (const p of L) { const h = ray.intersectObject(p.mesh, true)[0]; if (h && (!best || h.distance < best.d)) best = { d: h.distance, p }; }
  if (!best && px) { let m = 44; for (const p of L) { const d = px(p.mesh); if (d < m) { m = d; best = { d: 1e3, p }; } } } return best;
}
export function takePiece(R, p) { R.world.removeBody(p.body); p.held = true; }
export function letPiece(R, p, vel, ang) { const b = p.body; p.thru = false; if (Math.abs(p.mesh.position.x) < 6.2) { p.mesh.position.x = clamp(p.mesh.position.x, -R.caseW / 2 - 1.1, R.caseW / 2 + 1.1); p.mesh.position.z = clamp(p.mesh.position.z, .3, 8.2); }   // (inside the walls, or it's stuck behind them)
  b.position.copy(p.mesh.position); b.quaternion.copy(p.mesh.quaternion); b.velocity.copy(vel); b.angularVelocity.copy(ang); b.linearDamping = .05; b.angularDamping = .1; b.collisionFilterMask = H.ALL; R.world.addBody(b); b.wakeUp(); p.held = false; if (R.q.wreck) { R.q.wreck.t = 0; R.q.wreck.lull = 0; } }
function smash(R, t) {   // the glass goes, the clock doesn't
  t.smash = false; if (t.breaks === 'pot') return potSmash(R, t, true); const gl = t.grp.children[0].userData.glass; if (!gl.visible) return; gl.visible = false; gl.getWorldPosition(v3); const at = v3.clone(), mat = gl.material.clone(); mat.opacity = .5; mat.side = THREE.DoubleSide;
  for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(.03 + Math.random() * .045, 3 + i % 2), mat); s.position.copy(at); s.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); R.scene.add(s); R.q.shards.push({ m: s, v: new THREE.Vector3(rnd() * 3, 2 + Math.random() * 3, rnd() * 3), w: new THREE.Vector3(rnd() * 12, rnd() * 12, rnd() * 12), rest: false, flat: true }); }
  say(R, 'smash', .8);
}
// a puff of dust
function puff(R, n, w, y, z, up) {
  const q = R.q; if (q.dust) { R.scene.remove(q.dust.pts); q.dust.pts.geometry.dispose(); q.dust.pts.material.dispose(); }
  const a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a[i * 3] = rnd() * w; a[i * 3 + 1] = y + Math.random() * .2; a[i * 3 + 2] = z + rnd() * (up > .7 ? 3 : .2); v.push([rnd() * (up > .7 ? 2.2 : .5), Math.random() * up, rnd() * (up > .7 ? 1.6 : .3) + .3]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const big = up > .7;
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: R.tex.dot, color: 0xd8ccb4, size: big ? 1.5 : .22, transparent: true, opacity: big ? .3 : .4, depthWrite: false })); pts.frustumCulled = false; R.scene.add(pts); q.dust = { pts, v, t: 0, life: big ? 2.6 : 1.4, o: big ? .3 : .4 };
}

// The plant's pot shatters (user, Dec 28): pieces of glazed pot and its gilt rim fly, the soil spills, and the plant is left
// lying in its root ball. `loud`: false when it's only being put back as it was (a reload)
function potSmash(R, t, loud) {
  const u = t.grp.children[0].userData; if (!u.pot || t.broken) return; t.broken = true; for (const m of u.pot) m.visible = false; u.clump.visible = true;
  if (!loud) return; u.clump.getWorldPosition(v3); const at = v3.clone(), K = t.k || 1.2, glaze = u.glaze.clone(); glaze.side = THREE.DoubleSide;
  for (let i = 0; i < 13; i++) { const a = Math.random() * 6.283, w = .5 + Math.random() * .9, g = new THREE.CylinderGeometry(.118, .11, .05 + Math.random() * .07, 5, 1, true, a, w); g.translate(0, 0, 0); const s = new THREE.Mesh(g, glaze); s.scale.setScalar(K); s.position.copy(at); s.position.y += rnd() * .1 * K; s.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); s.castShadow = true; R.scene.add(s); R.q.shards.push({ m: s, v: new THREE.Vector3(rnd() * 4, 2.5 + Math.random() * 3.5, rnd() * 4 + .8), w: new THREE.Vector3(rnd() * 14, rnd() * 14, rnd() * 14), rest: false, flat: true }); }
  for (let i = 0; i < 16; i++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.012 + Math.random() * .02, 0), u.soil); s.scale.setScalar(K); s.position.copy(at); R.scene.add(s); R.q.shards.push({ m: s, v: new THREE.Vector3(rnd() * 3, 1 + Math.random() * 2.5, rnd() * 3 + .5), w: new THREE.Vector3(rnd() * 8, rnd() * 8, rnd() * 8), rest: false, flat: true }); }
  say(R, 'smash', .9);
}

/* ---------------- going over ---------------- */
function topple(R, s) {
  const q = R.q, N = s ? s.n : Math.min(R.rows, TALL), W = q.wreck = { phase: 'tip', t: 0, pieces: [], hidden: [], rows: R.rows, scroll: R.scroll, boom: !!s, crash: 0, cut: [], moved: !s, still: 0 }; q.wind = null; H.drop();
  if (R.rows !== N) {   // swap the tall bookcase for the six shelves you can see
    const r0 = clamp(Math.floor(R.scroll / H.P), 0, Math.max(0, R.rows - N)), gone = r0 ? [] : R.tops.filter(t => t.out || t.gone).map(t => t.kind); clearTops(R); H.build(N);
    for (const t of R.tops) if (gone.includes(t.kind)) { t.gone = true; t.grp.visible = false; }
    for (const b of R.books.values()) { const n = b.slot - r0 * R.cols;
      if (b.state === 'shelf' && n >= 0 && n < N * R.cols) { b.grp.position.y += r0 * H.P; if (b.rest) b.rest.y += r0 * H.P; }
      else if (b.fallen && b.body && n >= 0 && n < N * R.cols) { b.body.position.set(rnd() * R.caseW * .45, R.floorY + .4 + Math.random(), 1.6 + Math.random() * 3); b.grp.position.copy(b.body.position); }   // (already knocked off: lying on the floor in front)
      else if (b.grp.visible) { b.grp.visible = b.plate.visible = false; W.hidden.push(b); } }
    R.scroll = clamp(R.scroll - r0 * H.P, 0, R.scrollMax);
  }
  for (const b of R.caseBodies) R.world.removeBody(b); R.caseBodies = [];
  const wall = (x, y, z, w, h, d) => { const b = new CANNON.Body({ mass: 0, material: R.physMat }); b.addShape(new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2))); b.position.set(x, y, z); R.world.addBody(b); R.caseBodies.push(b); };
  const fl = new CANNON.Body({ mass: 0, material: R.physMat }); fl.addShape(new CANNON.Plane()); fl.quaternion.setFromEuler(-Math.PI / 2, 0, 0); fl.position.set(0, R.floorY, 0); fl.collisionFilterGroup = 1 | 4; R.world.addBody(fl); R.caseBodies.push(fl);
  const X = R.caseW / 2 + 1.5; const wide = X * 2 + 2; wall(0, R.floorY + 10, -H.D / 2 - .56, wide, 30, 1); wall(-X - .5, R.floorY + 10, 5, 1, 30, 20); wall(X + .5, R.floorY + 10, 5, 1, 30, 20); wall(0, R.floorY + 10, 9.2, wide, 30, 1);
  // until it breaks the bookcase is one moving body, turning about its front feet
  const F = W.foot = new THREE.Vector3(0, R.floorY, H.D / 2 + FOOT), body = W.body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: R.physMat });
  for (const b of R.boards) if (b.kind !== 'back') body.addShape(new CANNON.Box(new CANNON.Vec3(b.half.x, b.half.y, b.half.z)), new CANNON.Vec3(b.at.x - F.x, b.at.y - F.y, b.at.z - F.z));
  body.addShape(new CANNON.Box(new CANNON.Vec3(R.caseW / 2, -R.caseBottom / 2, .1)), new CANNON.Vec3(0, R.caseBottom / 2 - F.y, -H.D / 2 - .1 - F.z));
  body.position.set(F.x, F.y, F.z); R.world.addBody(body);
  for (const b of R.books.values()) if (b.state === 'shelf' && b.grp.visible) { b.fallen = true; b.hp = b.hv = b.tv = b.zo = b.tw = b.tp = b.tpv = 0; b.back = null; H.setLoose(b, null, null); b.body.allowSleep = false; }
  for (const b of R.books.values()) if (b.state === 'loose' && b.body) b.body.wakeUp();
  if (s) return; say(R, 'creak', 1); notify(R); R.cb.onTopple && R.cb.onTopple(); R.cb.onWreck && R.cb.onWreck({ n: N }); H.wake(8000);
}
function comeApart(R, s) {
  const q = R.q, W = q.wreck; R.world.removeBody(W.body); W.phase = 'heap'; W.t = 0; R.caseGroup.updateMatrixWorld(true);
  const w = q.v, F = W.foot;
  // posts, back boards and some of the shelves snap
  const bits = []; for (const [k, b] of R.boards.entries()) {
    const old = s && s.c[k], n = old ? old.length - 1 : b.kind === 'post' ? 2 + (Math.random() < .5) : b.kind === 'back' ? 3 : b.kind === 'shelf' ? (Math.random() < .6 ? 2 : 1) : b.kind === 'crown' ? 2 : 1; if (n < 2) { bits.push(b); W.cut.push([0, 1]); continue; }
    const up = b.kind === 'post' || b.kind === 'back', L = up ? b.half.y * 2 : b.half.x * 2, cut = old || [0]; if (!old) { for (let i = 1; i < n; i++) cut.push(+clamp((i + rnd() * .3) / n, .15, .85).toFixed(3)); cut.push(1); } W.cut.push(cut);
    for (let i = 0; i < n; i++) { const l = L * (cut[i + 1] - cut[i]), c = L * ((cut[i] + cut[i + 1]) / 2 - .5), S = up ? [b.half.x * 2, l, b.half.z * 2] : [l, b.half.y * 2, b.half.z * 2], g = snapped(...S, up ? 'y' : 'x', i > 0, i < n - 1), m = new THREE.Mesh(g, b.mesh.material);
      m.castShadow = m.receiveShadow = true; m.position.copy(b.at); m.position[up ? 'y' : 'x'] += c; R.caseGroup.add(m); m.updateMatrixWorld(true); bits.push({ kind: b.kind, mesh: m, half: new THREE.Vector3(S[0] / 2, S[1] / 2, S[2] / 2), at: m.position.clone() }); }
    b.mesh.removeFromParent(); b.mesh.geometry.dispose();
  }
  for (const b of bits) {
    b.mesh.matrixWorld.decompose(v3, q4, new THREE.Vector3()); b.mesh.removeFromParent(); b.mesh.position.copy(v3); b.mesh.quaternion.copy(q4); R.scene.add(b.mesh);
    const ry = v3.y - F.y, rz = v3.z - F.z, j = b.kind === 'back' ? .5 : 1, body = new CANNON.Body({ mass: b.kind === 'sconce' ? .5 : b.kind === 'post' || b.kind === 'crown' ? 2.4 : b.kind === 'back' ? 1 : 1.6, material: R.physMat, linearDamping: .05, angularDamping: .1, allowSleep: true, sleepSpeedLimit: .4, sleepTimeLimit: .5 });
    body.addShape(new CANNON.Box(new CANNON.Vec3(b.half.x, Math.max(.035, b.half.y), Math.max(.035, b.half.z)))); body.position.copy(v3); body.quaternion.copy(q4);
    body.velocity.set(rnd() * 1.1 * j, -w * rz * .9 + rnd() * j, w * ry * .8 + rnd() * j); body.angularVelocity.set(w + rnd() * .8 * j, rnd() * .7 * j, rnd() * .9 * j);
    body.addEventListener('collide', e => { let v = 0; try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (_) { } if (v > 2.4) W.crash = Math.max(W.crash, v); });
    const piece = { ...b, body, cut: true, grp: b.mesh }; body.addEventListener('collide', e => { if ((e.body.userData || {}).man) H.bump(piece, e, 'crash'); }); R.world.addBody(body); W.pieces.push(piece);
  }
  for (const t of R.tops) if (!t.out && !t.gone) { const g = t.grp; g.updateWorldMatrix(true, false); const y = g.matrixWorld.elements[13] - F.y, z = g.matrixWorld.elements[14] - F.z; dropTop(R, t, 1, [rnd(), -w * z * .8, w * y * .9], [w + rnd() * 3, rnd() * 3, rnd() * 3]); }
  for (const b of R.books.values()) if (b.body && b.state === 'loose') b.body.allowSleep = true;
  if (!s) say(R, 'crack', 1);
}

/* ---------------- the wreck lasts ---------------- */
// Where every broken board, book and ornament is lying (heights are from the floor), so it's still there next time
const pose7 = (R, o) => [o.position.x, o.position.y - R.floorY, o.position.z, o.quaternion.x, o.quaternion.y, o.quaternion.z, o.quaternion.w].map(v => +v.toFixed(3));
export function save(R) {
  const W = R.q.wreck, o = { n: R.rows, s: +W.scroll.toFixed(2), c: W.cut, p: W.pieces.map(p => pose7(R, p.mesh)), b: {}, t: {} };
  for (const b of R.books.values()) if (b.fallen && b.body && b.grp.visible && Math.abs(b.grp.position.x) < R.caseW / 2 + 2) o.b[b.id] = pose7(R, b.grp); for (const t of R.tops) o.t[t.kind] = t.body && Math.abs(t.grp.position.x) < R.caseW / 2 + 2 ? pose7(R, t.grp) : 0; o.k = R.tops.filter(t => t.broken).map(t => t.kind); return o;
}
export function load(R, s) {
  const q = R.q; if (q.wreck || !s) return; if (!s.c) s = { n: s.n || Math.min(R.rows, TALL), c: null }; if (s.s) R.scroll = s.s;
  topple(R, s.c ? s : { n: s.n }); const W = q.wreck; q.th = BREAK; q.v = 1.5; q.live = false; pose(R); R.caseGroup.matrix.copy(M); R.caseGroup.updateMatrixWorld(true); for (const b of R.books.values()) if (b.body && b.state === 'loose') { b.grp.position.applyMatrix4(M); b.body.position.copy(b.grp.position); }
  comeApart(R, s.c ? s : { c: [] }); q.v = 0; q.cam = 1; const F = R.floorY, lay = (o, body, p) => { o.position.set(p[0], p[1] + F, p[2]); o.quaternion.set(p[3], p[4], p[5], p[6]); body.position.copy(o.position); body.quaternion.copy(o.quaternion); body.velocity.set(0, 0, 0); body.angularVelocity.set(0, 0, 0); body.sleep(); };
  if (s.c && s.p.length === W.pieces.length) {
    W.pieces.forEach((p, i) => lay(p.mesh, p.body, s.p[i])); for (const t of R.tops) if (s.t[t.kind] && t.body) { lay(t.grp, t.body, s.t[t.kind]); if (t.breaks === 'pot') { if ((s.k || []).includes(t.kind)) potSmash(R, t, false); } else if (t.breaks) { const g = t.grp.children[0].userData.glass; if (g) g.visible = false; } }
    for (const b of R.books.values()) if (b.body && b.state === 'loose' && b.fallen) { const p = s.b[b.id]; if (p) lay(b.grp, b.body, p); else { b.body.position.set(rnd() * R.caseW * .4, F + 1.6 + Math.random(), 3 + rnd()); b.body.wakeUp(); } }
  } else for (let i = 0; i < 260; i++) { R.world.step(1 / 60); if (i > 130) for (const p of W.pieces) p.body.linearDamping = p.body.angularDamping = .6; }   // (the app was closed while it was falling: let it finish now)
  W.t = 9; W.crash = 0; W.moved = !s.c; for (const p of W.pieces) { p.mesh.position.copy(p.body.position); p.mesh.quaternion.copy(p.body.quaternion); } notify(R); H.wake(1500);
}
// it lands: everything is thrown back up, the light things highest
function burst(R, W) {
  const kick = (b, up, out) => { b.wakeUp(); b.velocity.x += clamp(b.position.x * 1.1, -2.6, 2.6) * out + rnd() * 2 * out; b.velocity.z += rnd() * 2.6 * out; b.velocity.y = Math.max(b.velocity.y, 0) + up * (.5 + Math.random()); b.angularVelocity.set(rnd() * 5, rnd() * 4, rnd() * 5); };
  for (const p of W.pieces) kick(p.body, p.kind === 'sconce' ? 6 : p.kind === 'back' ? 4.6 : p.kind === 'shelf' ? 3 : 1.7, p.kind === 'back' ? 1.2 : .6);
  for (const b of R.books.values()) if (b.body && b.state === 'loose' && b.grp.visible) { kick(b.body, 9.5, 1); b.coverVel += .8; } for (const t of R.tops) if (t.body) kick(t.body, 7, 1);
}
// tap the heap and whatever you touched jumps
export function pokeHeap(R, ray, k = 1) {
  const W = R.q.wreck; if (!W || W.phase !== 'heap') return; const L = [];
  for (const p of W.pieces) L.push([p.mesh, p.body]); for (const t of R.tops) if (t.body) L.push([t.grp, t.body]); for (const b of R.books.values()) if (b.body && b.grp.visible) L.push([b.grp, b.body]);
  let best = null; for (const [o, body] of L) { const h = ray.intersectObject(o, true)[0]; if (h && (!best || h.distance < best.d)) best = { d: h.distance, body, at: h.point }; }
  if (!best) return; const b = best.body; b.linearDamping = .05; b.wakeUp(); b.velocity.x += clamp((b.position.x - best.at.x) * 6, -3, 3) * k + rnd() * 2.2 * k; b.velocity.y = (9 + Math.random() * 3) * (.6 + .4 * k); b.velocity.z += (rnd() * 2 + .4) * k;
  // (and what's lying round it jumps a little too)
  for (const [, o] of L) { if (o === b) continue; const d = o.position.distanceTo(b.position), n = k * (k > 1 ? 3.4 : 2.6) * Math.exp(-d * d / 2.5); if (n > .6) { o.linearDamping = .05; o.wakeUp(); o.velocity.y += n; o.velocity.x += (o.position.x - b.position.x) * n * .5 + rnd() * n * .4; o.velocity.z += rnd() * n * .4; o.angularVelocity.set(rnd() * n, rnd() * n, rnd() * n); } }
  b.angularVelocity.set(rnd() * 5, rnd() * 5, rnd() * 5); W.t = Math.min(W.t, 3); say(R, 'thump', .6); H.wake(2500);
}

/* ---------------- tidying up ---------------- */
function clearTops(R) { for (const t of R.tops || []) { if (t.body) R.world.removeBody(t.body); t.body = null; if (t.out) { R.scene.remove(t.grp); t.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } } for (const s of R.q.shards) { R.scene.remove(s.m); s.m.geometry.dispose(); } R.q.shards = [];
  for (const t of R.tops || []) if (!t.out) t.grp.removeFromParent(); R.tops = []; }
export function tidy(R) {
  const q = R.q; if (q.wreck) { H.tidyThings(); return; } q.loose = 0; q.going = false; q.v = q.th = q.pv = q.ph = 0; q.weak = 0; q.wind = null; putBack(R);
}
// up it goes again (only Cornelius does this)
export function fix(R, span = 1.3) {
  const q = R.q, W = q.wreck; q.v = q.th = q.pv = q.ph = 0; q.weak = q.loose = 0; q.going = false; q.wind = null;
  if (W) {
    if (W.phase !== 'heap') return false; H.drop(); W.phase = 'fix'; W.t = 0; const order = { plinth: 0, post: 1, back: 2, shelf: 3, crown: 4, sconce: 5 };
    W.pieces.sort((a, b) => order[a.kind] - order[b.kind] || a.at.y - b.at.y).forEach((p, i) => { R.world.removeBody(p.body); p.p0 = p.mesh.position.clone(); p.q0 = p.mesh.quaternion.clone(); p.wait = i * span / W.pieces.length; p.set = false; p.outside = false; p.mesh.visible = true; });
    for (const b of R.books.values()) if (b.body && b.state === 'loose') b.body.sleep(); say(R, 'whoosh', 1); H.wake(6000); return true;
  }
  return false;
}
function putBack(R) {
  H.tidyThings();
  R.q.calm = 0;
  let i = 0; const list = [...R.books.values()].filter(b => b.state === 'loose' && !b.outside).sort((a, b) => (a.slot < 0 ? 1e6 : a.slot) - (b.slot < 0 ? 1e6 : b.slot));
  for (const b of list) { const p = b.grp.position.clone(), qn = b.grp.quaternion.clone(), s = b.slot; b.fallen = false; b.slot = -1; H.shelve(b, s); b.back = { p, q: qn, t: -i++ * Math.min(.06, 1.8 / list.length), hush: i > 14 }; b.grp.visible = true; }
  const old = R.tops.filter(t => (t.out || t.gone) && !t.outside), from = new Map(old.map(t => [t.kind, t.gone ? null : t.grp.position.clone()]));
  if (old.length) { const keep = R.tops.filter(t => !old.includes(t)); clearTops(R); const made = H.toppers(); R.tops = keep; for (const t of keep) R.caseGroup.add(t.grp); for (const t of made) if (from.has(t.kind)) { R.caseGroup.add(t.grp); R.tops.push(t); const p = from.get(t.kind) || new THREE.Vector3(t.x, t.y + 1.6, 1.2); t.back = { p, t: -(i++) * .05 }; } }
  if (list.length) say(R, 'whoosh', .6); R.q.live = true; R.q.calm = 3; H.settled(); notify(R); H.wake(2500);
}
// straight back to normal, no show: the shelf is needed for something else
export function restore(R) {
  const q = R.q, W = q.wreck; q.loose = 0; q.going = false; if (W) { if (W.body) R.world.removeBody(W.body); for (const p of W.pieces) { R.world.removeBody(p.body); R.scene.remove(p.mesh); p.mesh.geometry.dispose(); } rebuild(R, W); R.cb.onWreck && R.cb.onWreck(null); }
  putBack(R); for (const b of R.books.values()) if (b.back && b.state === 'shelf') { b.back = null; b.rest = b.target.clone(); b.restQ = null; b.grp.position.copy(b.target); } for (const t of R.tops) t.back = null; q.cam = 0; q.shake = 0;
}
function rebuild(R, W) {
  clearTops(R); R.q.wreck = null; R.q.th = R.q.v = R.q.ph = R.q.pv = 0; pose(R);
  const down = R.books, dy = (R.rows !== W.rows) ? Math.floor(W.scroll / H.P) * H.P : 0; if (R.wantCols) { R.cols = R.wantCols; R.wantCols = 0; } H.build(W.rows); for (const t of R.tops) if (R.far.has('top:' + t.kind)) { t.gone = t.outside = true; t.grp.visible = false; } else t.back = { p: new THREE.Vector3(t.x, t.y + 1.8, 1.4), t: -.5 - Math.random() * .3 };
  for (const b of W.hidden) b.grp.visible = true; if (dy) for (const b of down.values()) if (!W.hidden.includes(b)) b.grp.position.y -= Math.min(dy, Math.max(0, W.rows - TALL) * H.P);
  R.scroll = W.scroll; H.fit(); R.keyY = null; if (W.top) R.scrollTo = 0;
}

/* ---------------- every frame ---------------- */
export function tick(R, dt) {
  const q = R.q, W = q.wreck;
  if (q.wind) { q.wind.t += dt; if (q.wind.t > .25 && !q.wind.said) { q.wind.said = true; say(R, 'creak', .35); } }
  if (W) tickWreck(R, W, dt);
  else if (q.live) {
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
    for (let i = 0; i < n; i++) { q.v += q.going ? (.4 + 3 * q.th) * h : (-STIFF * (1 - q.weak) * q.th * (1 - q.th / OVER) - DRAG * q.v) * h; q.th += q.v * h; if (q.th < -.006) { q.th = -.006; if (q.v < -.12) say(R, 'bump', Math.min(1, -q.v * 1.6)); q.v *= -.34; } q.pv += (-80 * q.ph - 3.4 * q.pv) * h; q.ph += q.pv * h; if (q.th > LEAN && !q.going && R.time - q.heavy > 3) { q.th = LEAN; q.v = -Math.abs(q.v) * .3; } if (q.th > OVER) break; }
    q.calm += dt; if (q.calm > .6) q.weak *= Math.exp(-dt / 3.2);
    if (q.th > OVER) topple(R);
    else if (q.calm > 5 && Math.abs(q.th) + Math.abs(q.v) < .0006 && Math.abs(q.ph) + Math.abs(q.pv) < .0006) { q.live = false; q.th = q.v = q.ph = q.pv = q.weak = 0; }
  }
  q.jolt *= Math.exp(-dt * 13); q.shake *= Math.exp(-dt * 6.5);
  if (q.live || q.wind || W || !q.still) { pose(R); if (!W || W.phase === 'tip') { R.caseGroup.matrix.copy(M); R.caseGroup.matrixWorldNeedsUpdate = true; } q.still = !(q.live || q.wind || W); }
  tickTops(R, dt); tickBits(R, dt); if (W || q.live) notify(R);
  const want = W && W.phase !== 'fix' || R.dash && R.dash.area === 'room' ? 1 : W && W.t < 1.2 ? 1 : 0; q.cam = want ? Math.min(1, q.cam + dt / 1.5) : Math.max(0, q.cam - dt / .9);   // (once it's there it stays put: this used to step back and forth every frame, and the whole view shook)
}
function tickWreck(R, W, dt) {
  const q = R.q; W.t += dt;
  if (W.phase === 'tip') {
    q.v += (5.4 * Math.sin(q.th) + .25) * dt; W.body.quaternion.setFromEuler(q.th, 0, 0); W.body.angularVelocity.set(q.v, 0, 0); W.body.position.copy(W.foot); q.th += q.v * dt; q.ph *= Math.exp(-dt * 4);
    if (q.th > BREAK) comeApart(R);
  } else if (W.phase === 'heap') {
    if (W.crash > 0) { const k = Math.min(1, W.crash / 12); if (!W.boom && W.crash > 4) { W.boom = true; burst(R, W); q.shake = .7; say(R, 'boom', 1); puff(R, 60, R.caseW / 2 + 1, R.floorY + .2, 4, 1.6); } else if (!W.quiet || W.quiet < R.time) { say(R, 'crash', k); W.quiet = R.time + .07; } W.crash = 0; }
    // (something dropped or thrown onto a pile that settled long ago gets time to land. It used to be put to sleep in mid-air)
    const quick = b => b.velocity.lengthSquared() > 7; for (const b of R.books.values()) if (b.state === 'held' || b.body && b.fallen && b.state === 'loose' && (b.fresh > 0 || b.body.sleepState !== CANNON.Body.SLEEPING && quick(b.body))) { W.t = Math.min(W.t, 3); W.lull = 0; b.fresh = b.state === 'held' ? .3 : Math.max(0, (b.fresh || 0) - dt); }
    // what's touching nothing is in the air: no brakes on it, and it's never put to sleep up there (user, Dec 28: tapped boards hardly moved, and a book was left hanging at the top of its hop)
    const touch = new Set(); for (const c of R.world.contacts) { touch.add(c.bi); touch.add(c.bj); } const air = o => o.sleepState !== CANNON.Body.SLEEPING && !touch.has(o);
    // help it come to rest
    if (W.t > 1.5) { const d = Math.min(.985, .25 + (W.t - 1.5) * .42); for (const p of W.pieces) p.body.linearDamping = p.body.angularDamping = air(p.body) ? .02 : d; for (const b of R.books.values()) if (b.body && b.fallen) b.body.linearDamping = b.body.angularDamping = air(b.body) || W.t >= 3 && quick(b.body) ? .04 : d; }
    for (const p of W.pieces) if (!p.held && !p.outside) { p.mesh.position.copy(p.body.position); p.mesh.quaternion.copy(p.body.quaternion); }
    // (a pile keeps nudging itself awake, so once nothing's really moving it all goes to sleep together)
    if (W.t > 2.2 && W.moved) { const L = [...W.pieces.map(p => p.held ? null : p.body), ...R.tops.map(t => t.body), ...[...R.books.values()].map(b => b.fallen && b.state === 'loose' ? b.body : null)].filter(Boolean); const calm = o => !air(o) && o.velocity.length() < .7 && o.angularVelocity.length() < 1.6; if (L.every(calm)) { if ((W.lull = (W.lull || 0) + dt) > .2) for (const o of L) o.sleep(); } else { W.lull = 0; if (W.t > 4.5) for (const o of L) if (calm(o) || W.t > 7 && !air(o)) o.sleep(); } }
    const up = o => o && o.sleepState !== CANNON.Body.SLEEPING; if (W.pieces.some(p => p.held || up(p.body)) || [...R.books.values()].some(b => b.state === 'held' || b.fallen && up(b.body)) || R.tops.some(t => t.held || up(t.body))) { W.moved = true; W.still = 0; } else if (W.moved && (W.still += dt) > .4) { W.moved = false; R.cb.onWreck && R.cb.onWreck(save(R)); }
  } else if (W.phase === 'fix') {
    let left = 0; for (const p of W.pieces) { const t = clamp((W.t - p.wait) / .32, 0, 1), k = back(t); if (t < 1) left++; else if (!p.set) { p.set = true; say(R, 'tock', p.kind === 'shelf' ? .6 : 1); } p.mesh.position.lerpVectors(p.p0, p.at, k); p.mesh.position.z += Math.sin(t * Math.PI) * 1.1; p.mesh.position.y += Math.sin(t * Math.PI) * .5; p.mesh.quaternion.slerpQuaternions(p.q0, q4.identity(), smooth(t)); }
    if (!left && W.t > .35) { for (const p of W.pieces) { R.scene.remove(p.mesh); p.mesh.geometry.dispose(); } rebuild(R, W); putBack(R); R.cb.onWreck && R.cb.onWreck(null); }
  }
}
function tickTops(R, dt) {
  for (const t of R.tops) {
    if (t.hp == null) Object.assign(t, { hp: 0, hv: t.hv || 0, rk: 0, rv: t.rv || 0, slide: t.slide || 0, spin: t.spin || 0 });
    if (t.smash) smash(R, t); if (t.gone || t.held || t.outside) continue;
    if (t.body) { t.grp.position.copy(t.body.position); t.grp.quaternion.copy(t.body.quaternion); continue; }
    if (t.back) { t.back.t += dt / .55; const k = clamp(t.back.t, 0, 1), e = smooth(k); t.grp.position.set(lerp(t.back.p.x, t.x, e), lerp(t.back.p.y, t.y, e) + Math.sin(k * Math.PI) * .5, lerp(t.back.p.z, t.z, e)); t.grp.rotation.set(0, 0, 0); if (k >= 1) { t.back = null; t.hv = .8; t.rv = rnd() * .8; say(R, t.kind === 'cup' ? 'clang' : 'tock', .3); } R.moved = true; continue; }
    if (!(R.q.live || t.spin > .01)) continue;
    t.hv -= 22 * dt; t.hp += t.hv * dt; if (t.hp < 0) { t.hp = 0; t.hv = t.hv < -.8 ? -t.hv * .3 : 0; } t.rv += (-150 * t.rk - 5 * t.rv) * dt; t.rk += t.rv * dt; if (R.q.calm > 3) t.slide *= Math.exp(-dt * 1.2);
    t.grp.position.set(t.x + t.rk * .1, t.y + t.hp + Math.abs(t.rk) * .1, t.z + t.slide); t.grp.rotation.set(0, 0, -t.rk); const lv = t.grp.children[0].userData.leaves; if (lv) lv.rotation.set(t.rk * .5, 0, -t.rk * 1.3);   // (the leaves nod a bit further than the pot)
    if (t.spin > .01) { const b = t.grp.children[0].userData.ball; if (b) { b.rotation.y += t.spin * dt; R.moved = true; } t.spin *= Math.exp(-dt * (b ? .9 : 9)); }
  }
}
function tickBits(R, dt) {
  const q = R.q; for (const s of q.shards) { if (s.rest) continue; s.v.y -= 22 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += s.w.x * dt; s.m.rotation.y += s.w.y * dt; if (s.m.position.y < R.floorY + .03) { s.m.position.y = R.floorY + .03; s.v.y *= -.28; s.v.x *= .6; s.v.z *= .6; s.w.multiplyScalar(.5); if (Math.abs(s.v.y) < .5) { s.rest = true; if (s.flat) s.m.rotation.set(-Math.PI / 2, 0, 0); } } R.moved = true; }
  if (q.dust) { const d = q.dust; d.t += dt; const a = d.pts.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const v = d.v[i]; a.setXYZ(i, a.getX(i) + v[0] * dt, a.getY(i) + v[1] * dt, a.getZ(i) + v[2] * dt); v[0] *= 1 - dt; v[1] -= dt * .5; v[2] *= 1 - dt; } a.needsUpdate = true; d.pts.material.opacity = d.o * Math.max(0, 1 - d.t / d.life); if (d.t > d.life) { R.scene.remove(d.pts); d.pts.geometry.dispose(); d.pts.material.dispose(); q.dust = null; } R.moved = true; }
}
// where a book on the shelf really is: jumped, twisted, nudged forward, and leaning with the bookcase
export function place(R, b, dt) {
  const g = b.grp, q = R.q;
  if (b.back) { b.back.t += dt / .6; const k = clamp(b.back.t, 0, 1), e = smooth(k); if (!b.back.o) b.back.o = b.rest.clone(); g.position.lerpVectors(b.back.p, b.target, e); g.position.z += Math.sin(k * Math.PI) * 1.3; g.position.y += Math.sin(k * Math.PI) * .4; g.quaternion.slerpQuaternions(b.back.q, b.restQ, e); if (k >= 1) { const hush = b.back.hush; b.back = null; b.rest.copy(b.target); b.hv = .5; if (!hush) say(R, 'tock', .22); } R.moved = true; return; }
  if (!q.live && !q.wind && !b.hp && !b.tw && !b.zo && !b.tp && !b.tpv && q.still) { g.position.copy(b.rest); g.quaternion.copy(b.restQ); return; }
  b.hv = (b.hv || 0) - 24 * dt; b.hp = (b.hp || 0) + b.hv * dt; if (b.hp <= 0) { b.hp = 0; b.hv = b.hv < -1 ? -b.hv * .25 : 0; }
  b.tw = (b.tw || 0) + (b.tv || 0) * dt; b.tv = (b.tv || 0) * Math.exp(-dt * 12); b.zo = b.zo || 0; b.tp = b.tp || 0; b.tpv = b.tpv || 0; if (q.calm > 6) { const e = Math.exp(-dt * 1.6); b.tw *= e; b.zo *= e; if (Math.abs(b.tw) + (b.zo || 0) < .002) b.tw = b.zo = 0; else R.moved = true; }
  const zo = b.zo, off = teeter(R, b, dt), tp = off ? SPILL : b.tp, pz = Math.min(b.t / 2, LIPZ - b.rest.z - zo), hh = b.h / 2, c = Math.cos(tp), s = Math.sin(tp);   // (turning about its front edge, or the shelf's if it's hanging over)
  v3.set(b.rest.x, b.rest.y + b.hp + hh * c + pz * s - hh, b.rest.z + zo + pz + hh * s - pz * c).applyMatrix4(M); g.position.copy(v3); g.quaternion.copy(MQ).multiply(q4.setFromEuler(eu.set(tp, b.tw, 0))).multiply(b.restQ);
  if (off && b.body) { b.body.position.copy(g.position); b.body.quaternion.copy(g.quaternion); }
}
// the view: pulls back and up to take in the mess, and jumps when it lands
export function camera(R, out) {
  const q = R.q; q.far = R.dash && R.dash.area === 'room' ? 1 : q.cam > 0 ? q.far : 0; if (q.far) {   // far enough back to see all of Cornelius
    out.p.lerp(v3.set(0, R.floorY + 6.6, 25), smooth(q.cam)); out.t.lerp(v3.set(0, R.floorY + 3.5, 1), smooth(q.cam));
  } else if (q.cam > 0) {
    const k = smooth(q.cam), need = R.caseW / 2 + 1.25, d = Math.max(9, need / (Math.tan(R.fov * Math.PI / 360) * R.camera.aspect));
    out.p.lerp(v3.set(0, R.floorY + .6 + d * .6, 3.6 + d * .8), k); out.t.lerp(v3.set(0, R.floorY + .1, 3.5), k);
  }
  if (q.shake > .01 && !R.calm) { out.p.x += rnd() * q.shake * .12; out.p.y += rnd() * q.shake * .16; out.t.y += rnd() * q.shake * .08; }
}
export function notify(R) {
  const q = R.q, W = q.wreck; let n = 0; for (const b of R.books.values()) if (b.fallen && b.state === 'loose' && !b.outside) n++; for (const t of R.tops) if ((t.out && !t.held || t.gone) && !t.outside) n++; n += H.away();
  // (only once things have gone quiet, or the button turns up under a finger that's still knocking)
  const s = W ? W.phase === 'heap' && W.t > 2 ? 'wreck' : '' : n && q.calm > 1.4 && !H.busy() ? 'mess' : ''; if (s !== q.told) { q.told = s; R.cb.onMess && R.cb.onMess(s); }
}
