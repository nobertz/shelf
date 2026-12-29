// The two tall shelves of books behind Cornelius (user, Dec 28: you can knock them over, onto him). Hit one and it rocks and
// books jump out, and every knock leaves it a little looser until it comes over, hits the counter and breaks up like the big
// bookcase does. The mess stays (user, Dec 28) until you ask him to tidy up, or until he's had enough of it and sees to it by himself.
// In metres, inside the Desk's group. The rooms use this, so it can't import things.js: `hook` brings what it needs from there.
import * as THREE from 'three';
import { bookRows, wholeBook, snapped } from './room.js';
import { mergeAll } from './foliage.js';
import { make } from './props.js';
import { TOP, setMood, handTool } from './librarian.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (a = -1, b = 1) => a + Math.random() * (b - a), sm = t => t * t * (3 - 2 * t);
export const FRONT = -.65, X = .95, W = 1.36, TALL = 3.4, DEEP = .3, END = .6;      // where their front edge is, and how far over they are when they hit the counter
const LEAN = .05;                                                                   // what's left standing against the wall stands a little crooked
const ROWS = 7, PITCH = .457, HID = 1,  /* HID: only the bottom row stays on the stump, out of sight behind the counter (user, Dec 28: books you could see there but not pick up) */ INWARD = .27, FREE = 14;                              // INWARD: they come down a little toward the middle, where he stands. FREE: how many of each one's books you can pick up
// the pieces it breaks into: [w, h, d, x, y, z, along, where it's cut]
const BOARDS = [[.07, TALL, DEEP, -W / 2 + .035, TALL / 2, -DEEP / 2, 'y', [.29, .62]], [.07, TALL, DEEP, W / 2 - .035, TALL / 2, -DEEP / 2, 'y', [.37, .7]], [W, .08, DEEP + .02, 0, TALL - .03, -DEEP / 2 + .01, 'x', []],
  ...[[-1, .36, .68], [0, .27, .6], [1, .42, .74]].map(([q, ...c]) => [W / 3 - .01, TALL, .02, q * W / 3, TALL / 2, -DEEP + .01, 'y', c]), ...Array.from({ length: ROWS + 1 }, (_, r) => [W - .12, .04, DEEP - .02, 0, .1 + r * PITCH, -DEEP / 2 - .005, 'x', r === 2 ? [.55] : r === 3 ? [.42] : r === 5 ? [.6] : r === 6 ? [.35] : []])];

export function build(G, { mesh, caseM }) {
  return [-1, 1].map((s, i) => {
    const g = new THREE.Group(); g.position.set(s * X, 0, FRONT); G.add(g); const frame = mesh(mergeAll(BOARDS.map(([w, h, d, x, y, z]) => new THREE.BoxGeometry(w, h, d).translate(x, y, z))), caseM, 0, 0, 0, g);
    const books = bookRows(Array.from({ length: ROWS }, (_, r) => ({ x0: -W / 2 + .08, x1: W / 2 - .08, y: .12 + r * PITCH, z: -.03, h: .46 })), 23 + i * 8, 1.36); books.geometry = wholeBook(); books.frustumCulled = false; g.add(books);
    // the ones you can pick up once they've fallen out: whichever you can see best
    const can = books.userData.list.map((q, k) => [k, q]).filter(([, q]) => !q[6] && Math.abs(q[0] + s * X) < .78 && q[1] > .9 && q[1] < 2.7 && q[3] > .045), pick = []; for (let k = 0; k < FREE && can.length; k++) pick.push(can.splice((k * 37 + 11) % can.length, 1)[0]);
    return { s, i, g, frame, books, pick, free: [], planks: [], rest: null, axis: V(Math.cos(INWARD), 0, s * Math.sin(INWARD)), a: 0, v: 0, loose: 0, at: -99, ph: 'up', t: 0 };
  });
}
const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), C = new THREE.Color(), NIL = new THREE.Matrix4().makeScale(0, 0, 0);
export function props(R, D) {
  for (const k of D.racks) { const mine = new Set(k.pick.map(q => q[0])); k.slots = []; for (let n = 0; n < k.books.count; n++) if (!mine.has(n)) { const m = new THREE.Matrix4(); k.books.getMatrixAt(n, m); k.slots.push({ n, m }); }
    for (const [n, [x, y, z, w, h, d]] of k.pick) { const b = new THREE.InstancedMesh(wholeBook(), k.books.material, 1); k.books.getColorAt(n, C); b.setMatrixAt(0, M.identity()); b.setColorAt(0, C); b.position.set(x, y, z - d); b.scale.set(w, h, d); b.castShadow = b.receiveShadow = true; k.g.add(b); k.books.setMatrixAt(n, NIL); const t = make(R, k.g, [b], { kind: 'book', area: 'desk', mass: .7, shelf: k.i + 1 }); t.rack = k; k.free.push(t); } k.books.instanceMatrix.needsUpdate = true; }
  // (after all the books, so everything keeps the number it had)
  for (const k of D.racks) for (const [w, h, d, x, y, z, along, cuts] of BOARDS) { const L = along === 'y' ? h : w, c = [0, ...cuts, 1]; for (let n = 0; n < c.length - 1; n++) { const l = L * (c[n + 1] - c[n]), o = L * ((c[n] + c[n + 1]) / 2 - .5), m = new THREE.Mesh(along === 'y' ? snapped(w, l, d, 'y', n > 0, n < c.length - 2) : snapped(l, h, d, 'x', n > 0, n < c.length - 2), k.frame.material); m.position.set(x + (along === 'x' ? o : 0), y + (along === 'y' ? o : 0), z); m.castShadow = m.receiveShadow = true; k.g.add(m); const t = make(R, k.g, [m], { kind: 'plank', area: 'desk', mass: .6 + l * .9, snd: 'crash', shelf: k.i + 1, plank: true }); t.rack = k; t.stump = z < -DEEP / 2 - .1 || along === 'y' ? n === 0 : y < .12 + 1.5 * PITCH || y < .12 + 2 * PITCH && n === (k.i ? 0 : 1);   // (the inner half of the third shelf, where you can see it)
    t.grp.visible = false; k.planks.push(t); } }
}
export const falling = D => D.racks.some(k => k.ph === 'going');
export const broken = D => D.racks.some(k => k.ph === 'broken');
export const mending = D => !!D.job;

/* ---------------- knocks ---------------- */
const REST = 8, MEND = 40;      // left alone this long it starts to steady itself, and this long after that it's as good as new
// f: how hard (knock.js `force`). hold: it mustn't come down just now
// tap: knocked on with a finger (1), or harder after holding (up to 3.2). About TAPS of them bring it down, if you don't stop for long
const TAPS = 26;
export function hit(R, D, i, f, y, hook, hold, tap) {
  const k = D.racks[i]; if (k.ph !== 'up') return false; k.loose = Math.max(0, k.loose - Math.max(0, R.time - k.at - REST) / MEND); k.at = R.time; if (!k.loose) k.tough = rnd(.88, 1.15); k.loose = Math.min(hold ? .92 : 2, k.loose + (tap ? (1 + Math.max(0, tap - 1) * .55) / TAPS / (k.tough || 1) : Math.min(.34, .3 * f))); k.v += clamp(f * .55, .06, .6);
  hook.say('knock', clamp(f, .3, 1.4)); hook.say('rattle', clamp(f, .3, 1)); if (k.loose > .5) hook.say('creak', clamp(k.loose, .3, 1));
  // the books nearest the knock rock on their front edges: most settle back, and some go over (user, Dec 28: they used to fly off oddly)
  let n = tap ? +(Math.random() < (tap > 2 ? .4 : .08) + .24 * k.loose) : f > .3 ? 1 + Math.floor(Math.random() * 2.4 * f) : 0, m = tap ? 1 + Math.floor(Math.random() * (1.5 + tap)) : 2 + Math.floor(Math.random() * 3);
  for (const t of k.free.filter(t => t.state === 'home').sort((a, b) => Math.abs(a.at.y - y) + Math.random() * .4 - Math.abs(b.at.y - y) - Math.random() * .4)) { if (n > 0) { n--; rock(k, t, hook, rnd(1.04, tap ? 1.3 : 1.2 + .3 * Math.min(f, 1.5))); } else if (m-- > 0) rock(k, t, hook, rnd(.25, .7)); else break; }
  if (k.loose >= 1) { k.ph = 'going'; k.t = 0; k.v = .1; k.a = Math.min(k.a, .03); hook.creak(k); return false; } return true;
}
const v1 = V(0, 0, 0), v2 = V(0, 0, 0), q1 = new THREE.Quaternion(), UP = V(0, 1, 0);
// one book comes out of its shelf, as fast as the shelf is moving there and a bit more
function out(R, k, t, push, hook) {
  if (t.state !== 'home') return; t.tt = null; v1.copy(t.at).applyQuaternion(k.g.quaternion); v2.copy(k.axis).multiplyScalar(k.v).cross(v1); const far = Math.random() < .4, lv = V(v2.x - k.s * (.1 + Math.random() * .45), v2.y + (far ? .6 : .1), v2.z + push * (far ? 2 + Math.random() : .7)); hook.T.take(R, t); const b = hook.T.loosen(R, t, hook.dir(lv), V(rnd() * 5, rnd() * 3, rnd() * 5)); b.collisionFilterMask = hook.T.SPILT; hook.wake(2500);   // (no invisible edges for these: what doesn't fit on the counter slides off it)
}

// A book knocked on rocks forward on its front bottom edge, the way the big bookcase's do: it slides a little further out each time, and
// either falls back into place or tips over the edge of the shelf, and only then does the physics take over, at the speed it was going
const LIP = -.015, SPILL = .62, G = 26;     // LIP: the front of a shelf, in the shelf's own metres. G: the physics' gravity (in the room's units)
const size = (t, hook) => { const T = t.tt, hy = t.half.y / hook.K, hz = t.half.z / hook.K, pz = Math.min(LIP, t.at.z + hz + T.zo); return { hy, hz, h: 2 * hy, d: 2 * hz, pz, e: pz - t.at.z - T.zo, A: 1.5 * G / hook.K / (4 * hy * hy + 4 * hz * hz) }; };
// k: how hard, compared with just enough to tip it over from where it stands
function rock(k, t, hook, f) {
  if (t.state !== 'home') return; const T = t.tt = t.tt || { a: 0, w: 0, zo: 0 }, hz = t.half.z / hook.K; T.zo = Math.min(T.zo + rnd(.004, .014), Math.max(0, LIP - t.at.z - hz + .6 * hz));   // (it never hangs out so far that it can't stay up)
  const { h, e, A } = size(t, hook), need = Math.sqrt(2 * A * Math.max(0, Math.sqrt(h * h + 4 * e * e) - h)); T.w = Math.max(T.w, 0) + need * f; hook.wake(1500);
}
function teeter(R, k, t, dt, hook) {
  const T = t.tt; if (!T) return; if (t.state !== 'home') { t.tt = null; return; } const { hy, h, pz, e, A } = size(t, hook), lean = k.a * Math.cos(INWARD), n = Math.max(1, Math.ceil(dt * 240)), s = dt / n;
  if (T.a || T.w || lean > .05) for (let i = 0; i < n; i++) { const a = T.a + lean; T.w += (A * (h * Math.sin(a) - 2 * e * Math.cos(a)) - .5 * T.w) * s; T.a += T.w * s; if (T.a <= 0) { T.a = 0; if (T.w < -.7 && Math.random() < .5) hook.say('tock', .12); T.w = T.w < -.35 ? -T.w * .26 : 0; } }
  // turned about the shelf's front edge (or its own, if it hasn't slid that far yet)
  const c = Math.cos(T.a), sn = Math.sin(T.a), oz = t.at.z + T.zo - pz, ry = hy * c - oz * sn, rz = hy * sn + oz * c;
  t.grp.position.set(t.at.x, t.at.y - hy + ry, pz + rz); t.grp.quaternion.copy(t.turn).multiply(q1.setFromAxisAngle(v1.set(1, 0, 0), T.a)); if (T.a || T.w) hook.wake(300);
  if (T.a < SPILL) return;
  // over it goes
  const w = T.w; k.g.updateMatrixWorld(true); v1.copy(t.grp.position).applyQuaternion(k.g.quaternion); v2.copy(k.axis).multiplyScalar(k.v).cross(v1); const lv = V(0, -w * rz, w * ry).applyQuaternion(k.g.quaternion).add(v2), av = V(w, 0, 0).applyQuaternion(k.g.quaternion); t.tt = null;
  hook.T.take(R, t); const b = hook.T.loosen(R, t, hook.dir(lv), hook.dir(av).divideScalar(hook.K).add(V(rnd() * .4, rnd() * .4, rnd() * .4))); b.collisionFilterMask = hook.T.SPILT; hook.wake(2500);
}

/* ---------------- to pieces ---------------- */
const P0 = V(0, 0, 0), S0 = V(1, 1, 1), Q0 = new THREE.Quaternion(), E0 = new THREE.Euler(), QI = new THREE.Quaternion();
// What's left standing is a ruin too: boards hang off their nails, and the books on them have slumped over. The same every time for the same `seed`
const luck = (k, n) => { const q = Math.sin(n * 127.1 + (k.seed || 1) * 311.7) * 43758.5; return q - Math.floor(q); };
function crook(t, k, f) {
  const n = k.planks.indexOf(t) + 7, a = luck(k, n) - .5, flat = t.half.y < t.half.x; t.grp.position.copy(t.at); t.grp.quaternion.copy(t.turn); if (!f) return;
  if (flat) { const s = t.at.x < 0 ? 1 : -1; t.grp.quaternion.multiply(Q0.setFromEuler(E0.set(a * .3 * f, 0, -s * (.02 + luck(k, n + 1) * .06) * f))); t.grp.position.y -= .015 * f; } else { t.grp.quaternion.multiply(Q0.setFromEuler(E0.set((.02 + Math.abs(a) * .12) * f, 0, a * .16 * f))); t.grp.position.y -= .02 * f; }
}
// (a book that stayed on its shelf leans over, or lies on its side)
function slump(k, { n, m }) {
  const u = luck(k, n), s = luck(k, Math.round(m.elements[12] * 3) + 50) < .5 ? -1 : 1, h = m.elements[5], lie = u < .16; E0.set(lie ? 0 : (luck(k, n + 3) - .3) * .4, (luck(k, n + 5) - .5) * (lie ? 1.2 : .3), s * (lie ? 1.5 : .1 + .55 * luck(k, n + 9))); Q0.setFromEuler(E0);
  m.decompose(P0, QI, S0); P0.y += lie ? m.elements[0] / 2 : -.01; P0.z += (luck(k, n + 11) - .3) * .1; if (lie) P0.x += s * h * .5; return new THREE.Matrix4().compose(P0, Q0.multiply(QI), S0);
}
function burst(R, D, k, hook, seed) {
  k.seed = seed || Math.ceil(Math.random() * 999);
  const w = v2.copy(k.axis).multiplyScalar(k.v).clone(), at = (p, o) => o.copy(w).cross(P0.copy(p).applyQuaternion(k.g.quaternion)); k.g.updateMatrixWorld(true);
  for (const t of k.free) out(R, k, t, .3, hook);
  for (const t of k.planks) { if (t.state !== 'home') continue; if (t.stump) { t.grp.visible = true; crook(t, k, 1); continue; } const v = at(t.at, V(0, 0, 0)).multiplyScalar(.55), up = t.at.y / TALL; t.grp.visible = true; hook.T.take(R, t); const b = hook.T.loosen(R, t, hook.dir(V(v.x - k.s * rnd(0, .5), v.y * .4 + rnd(.2, 1.1) + up * .5, v.z * .5 + rnd(-.5, .7))), V(rnd() * 3, rnd() * 3, rnd() * 3)); b.collisionFilterMask = hook.T.SPILT; }
  for (const t of all(k)) if (t.shoved = 0, t.sink = null, t.body) { t.body.linearDamping = .32; t.body.angularDamping = .4; }   // (so a good heap of it stays on his counter)
  // the rest of its books tumble out too, all but some from the bottom three rows. There are too many to be solid: they bounce off the counter and end up on the floor
  D.G.attach(k.books); M2.copy(k.g.matrix); k.keep = k.slots.filter(q => q.m.elements[13] < .12 + HID * PITCH && luck(k, q.n + 21) < .7).map(q => ({ ...q, m: slump(k, q), home: q.m })); const kept = new Set(k.keep.map(q => q.n)); k.rest = k.slots.filter(q => !kept.has(q.n)).map(({ n, m }) => { M.multiplyMatrices(M2, m); const b = { n, m, p: V(0, 0, 0), q: new THREE.Quaternion(), s: V(1, 1, 1), t: 0 }; M.decompose(b.p, b.q, b.s); b.p.add(P0.set(0, b.s.y / 2, 0).applyQuaternion(b.q)); b.v = at(V(0, 0, 0).setFromMatrixPosition(m), V(0, 0, 0)).multiplyScalar(.5).add(V(rnd() * .6 - k.s * .2, rnd(.1, 1), rnd(-.3, .8))); b.w = V(rnd() * 5, rnd() * 4, rnd() * 5); b.flat = Q0.setFromEuler(E0.set(0, rnd() * 3, Math.PI / 2, 'YXZ')).clone(); b.y = b.s.x / 2 + .012 + Math.random() * .11; return b; });
  k.books.position.set(0, 0, 0); k.books.quaternion.identity(); k.books.scale.setScalar(1); k.frame.visible = false; k.ph = 'broken'; k.t = 0; k.since = Date.now(); k.told = false; k.v = -.6; k.was = -1; draw(k);
}
const put = (k, b) => { P0.set(0, -b.s.y / 2, 0).applyQuaternion(b.q).add(b.p); k.books.setMatrixAt(b.n, M.compose(P0, b.q, b.s)); };
const draw = k => { for (const b of k.rest) put(k, b); for (const { n, m } of k.keep) k.books.setMatrixAt(n, M.multiplyMatrices(k.g.matrix, m)); k.books.instanceMatrix.needsUpdate = true; };
function tumble(k, dt) {
  let on = false; for (const b of k.rest) {
    if (b.still) continue; on = true; b.v.y -= 7.6 * dt; b.p.addScaledVector(b.v, dt); const sp = b.w.length(); if (sp > .01) b.q.premultiply(Q0.setFromAxisAngle(P0.copy(b.w).divideScalar(sp), sp * dt)).normalize();
    if (b.v.y < 0 && b.p.y < TOP + b.s.x / 2 + .02 && b.p.y > TOP - .2 && b.p.z > .08 && b.p.z < .78) { b.p.y = TOP + b.s.x / 2 + .02; b.v.y *= -.32; b.v.z = (b.p.z > .3 ? 1 : -1) * (1 + Math.random() * .7); b.w.multiplyScalar(.7); }
    if (b.p.z < -.78) { b.p.z = -.78; b.v.z = Math.abs(b.v.z) * .3; } if (b.p.y < TOP - .1 && b.p.z > -.1 && b.p.z < .14) { b.p.z = Math.min(b.p.z, -.02); b.v.z = Math.min(0, b.v.z); } if (b.p.z > 1.5) b.v.z = Math.min(0, b.v.z);
    if (b.p.y < b.y + .12) { b.q.slerp(b.flat, 1 - Math.exp(-dt * 14)); b.v.x *= Math.exp(-dt * 6); b.v.z *= Math.exp(-dt * 6); } if (b.p.y < b.y) { b.p.y = b.y; b.v.y = 0; b.w.set(0, 0, 0); b.t += dt; if (b.t > .5) { b.q.copy(b.flat); b.still = true; } }
  } if (on) draw(k); return on;
}
// flat on the floor in front of the counter, below the picture. It stays exactly there until it's sent for
const AXES = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)], MB = new THREE.Matrix4();
function park(t, hook, p) {
  const b = t.body; if (p) lay(t, hook, p); b.velocity.setZero(); b.angularVelocity.setZero(); b.type = 4; b.collisionFilterGroup = b.collisionFilterMask = 0; b.updateAABB(); b.sleep(); t.parked = b;
}
function lay(t, hook, p) {
  const b = t.body, h = [t.half.x, t.half.y, t.half.z], o = [0, 1, 2].sort((i, j) => h[i] - h[j]), e = [0, 0, 0], long = hook.world(V(1, 0, 0)).sub(hook.world(V(0, 0, 0))).normalize(), side = V(0, 0, 0).crossVectors(long, UP); e[o[0]] = UP; e[o[2]] = long; e[o[1]] = side; if (V(0, 0, 0).crossVectors(e[0], e[1]).dot(e[2]) < 0) side.negate();
  b.quaternion.copy(Q0.setFromRotationMatrix(MB.makeBasis(e[0], e[1], e[2]))); const flat = h[o[0]] / hook.K; b.position.copy(hook.world(P0.set(p.x, flat + .012 + Math.random() * .1, .76 + h[o[1]] / hook.K + Math.random() * .1))); 
}
// Once he's on his feet he won't stand there with a board across his face: whatever comes up past his tie gets shoved over the front
const fresh = (R, t) => R.time - (t.thrown ?? -99) < 4;      // you've just thrown it, so leave it be
function shove(R, D, k, dt, hook) {
  // (and the heap doesn't go on trembling)
  if (k.t > 7) for (const t of all(k)) if (t.body && t.state === 'loose' && t.body !== t.calmed && !t.sink && !fresh(R, t)) { t.calmed = t.body; t.body.linearDamping = .8; t.body.angularDamping = .85; }
  if (k.t > 11) for (const t of hook.T.list(R)) if (t.area === 'desk' && t.body && t.state === 'loose' && t.body.sleepState !== 2 && (!t.rack || t.body === t.calmed) && R.time - (t.thrown ?? -99) > 6 && t.body.velocity.length() < .8 && t.body.angularVelocity.length() < 1.2) t.body.sleep();
  // whatever goes over the front of the counter is out of the picture: it lies down flat there, and that's the end of it
  for (const t of all(k)) { const b = t.body; if (t.state !== 'loose' || !b || t.sink || t.parked === b || t.outside) continue; const p = hook.local(P0.copy(b.position)); if (p.z > .8 && p.z < 1.6 && p.y < .85 && Math.abs(p.x) < 2) { t.sink = b; b.wakeUp(); b.collisionFilterMask = 0; b.velocity.y = Math.min(b.velocity.y, -1.5); } }
  for (const t of all(k)) { const b = t.sink; if (!b) continue; if (b !== t.body || t.state !== 'loose') { t.sink = null; continue; } const p = hook.local(P0.copy(b.position)); if (p.z > 1.02) b.velocity.x *= .8; if (p.y > .06) { hook.wake(200); continue; } t.sink = null; t.shoved = 0; park(t, hook, p); }
  if (D.rag || D.out || D.up && D.up.ph === 'hand' || (k.push = (k.push || 0) - dt) > 0) return; k.push = .3; let n = 0;
  for (const t of all(k)) { const b = t.body; if (t.state !== 'loose' || !b || t.sink || t.parked === b || t.outside || b.velocity.length() > 2.5 || R.time - (t.thrown ?? -99) < 1.5) continue; b.updateAABB(); const lo = b.aabb.lowerBound, up = b.aabb.upperBound, s = hook.K * 2, p = hook.local(P0.copy(b.position)), x = (up.z - lo.z) / s, y = (up.y - lo.y) / s, z = (up.x - lo.x) / s; if (Math.abs(p.x) > 1.6 || p.y + y < TOP + (t.plank ? .34 : .46) || p.z + z < .1 || p.z > 1 || Math.abs(p.x) - x > .3) continue;
    // (what's standing on the floor in front, or won't go, just drops down behind the edge of the counter)
    if (p.z > .6 || (t.shoved = (t.shoved || 0) + 1) > 2) { t.sink = b; b.wakeUp(); b.collisionFilterMask = 0; b.velocity.set(0, -4, 0); const v = hook.dir(v1.set(0, 0, 1.1)); b.velocity.x = v.x; b.velocity.z = v.z; n++; continue; }
    const v = hook.dir(v1.set((Math.abs(p.x) < .06 ? rnd() : Math.sign(p.x)) * (.5 + Math.random() * .5), t.plank ? .9 : .3, t.plank ? 1.9 : .7)); b.wakeUp(); b.velocity.set(v.x, v.y, v.z); b.angularVelocity.set(rnd() * 2, rnd() * 2, rnd() * 2); n++; }
  if (n && k.t > 14) n = 0; if (n) { hook.say('heave', .6); D.nk.jolt = Math.max(D.nk.jolt, .3); hook.wake(900); }
}
// where every piece lies, to be put back the same way next time (in metres, from the foot of his wall)
const all = k => [...k.free, ...k.planks];
export function save(R, D, hook) { return { at: Math.max(...D.racks.filter(k => k.ph === 'broken').map(k => k.since)), r: D.racks.map(k => k.ph !== 'broken' ? 0 : all(k).map(t => { if (t.outside || !t.body) return 0; const p = hook.local(P0.copy(t.body.position)), q = t.body.quaternion; return [p.x, p.y, p.z, q.x, q.y, q.z, q.w].map(v => +v.toFixed(3)); })), s: D.racks.map(k => k.seed || 0) }; }
export function load(R, D, d, hook) {
  D.racks.forEach((k, i) => { const was = d.r && d.r[i], L = Array.isArray(was) && was.length !== all(k).length ? 1 : was; if (!L || k.ph !== 'up') return; k.g.quaternion.setFromAxisAngle(k.axis, END); k.v = .9; burst(R, D, k, hook, d.s && d.s[i]); k.since = d.at || Date.now(); for (let n = 0; n < 260 && tumble(k, 1 / 40); n++); k.told = Array.isArray(L); k.a = LEAN; k.v = 0; k.g.quaternion.setFromAxisAngle(k.axis, LEAN); k.g.updateMatrixWorld(true); draw(k); k.was = -2; solid(k, hook, .5); const T = all(k); if (Array.isArray(L)) L.forEach((q, n) => { const t = T[n]; if (!q || !t || !t.body) return; const b = t.body; b.position.copy(hook.world(P0.set(q[0], q[1], q[2]))); b.quaternion.set(q[3], q[4], q[5], q[6]).normalize(); b.velocity.setZero(); b.angularVelocity.setZero(); b.updateAABB(); if (q[1] < .32 && q[2] > .74) park(t, hook); else if (!(q[1] > 1.1 && Math.abs(q[0]) < .8 && Math.abs(q[2] + .05) < .32)) b.sleep();   /* (what was leaning on him finds its own way down) */ t.grp.position.copy(b.position); t.grp.quaternion.copy(b.quaternion); }); });
}

/* ---------------- putting it back together ---------------- */
const done = k => { k.frame.visible = true; for (const t of k.planks) if (t.state === 'home') { t.grp.visible = false; if (t.stump) crook(t, k, 0); } };
function shelve(k) { for (const t of k.free) if (t.tt) { t.tt = null; if (t.state === 'home') { t.grp.position.copy(t.at); t.grp.quaternion.copy(t.turn); } } k.g.attach(k.books); k.books.position.set(0, 0, 0); k.books.quaternion.identity(); k.books.scale.setScalar(1); for (const { n, m } of k.slots) k.books.setMatrixAt(n, m); k.books.instanceMatrix.needsUpdate = true; k.rest = k.keep = null; Object.assign(k, { ph: 'up', a: 0, v: 0, loose: 0, met: false, was: -1, home: 0 }); }
// at once, as if he'd done it while you weren't looking
export function whole(R, D, hook) { if (D.job) { const f = D.job.end; stopWork(R, D, hook); f && f(false); } for (const k of D.racks) { if (k.ph === 'up' || k.ph === 'going') continue; for (const t of all(k)) if (!t.outside) hook.T.putHome(R, t); done(k); shelve(k); } }
const spot = k => k.s * .34;
export function work(R, D, end) {
  if (D.job) return; const L = D.racks.filter(k => k.ph === 'broken').sort((a, b) => a.since - b.since); handTool(D); D.out = { p: V(0, 0, 0), yaw: 0, k: 0, stride: 0, s: 1, beat: 0, reach: 0, low: 0, local: true }; D.nape.visible = true; D.job = { L, i: 0, ph: 'turn', t: 0, x: 0, z: 0, yaw: 0, beat: 0, end };
  D.K.y.v = D.K.y.t = D.K.y.d = 0; setMood(D, 'toil', 0, true); D.nk.ham = (R.things || []).find(t => t.kind === 'hammer' && t.state === 'home') || null; if (D.nk.ham) D.nk.ham.grp.visible = false;
}
function stopWork(R, D) { D.job = null; D.out = null; D.nape.visible = false; D.legs.visible = false; if (D.tool) D.tool.visible = false; D.man.position.set(0, 0, 0); D.man.rotation.set(0, 0, 0); if (D.nk.ham) D.nk.ham.grp.visible = true; D.nk.ham = null; }
function toil(R, D, dt, hook) {
  const J = D.job, o = D.out, to = (v, w, r) => v + (w - v) * (1 - Math.exp(-dt * r)); J.t += dt; hook.wake(300); const k = J.L[J.i], tx = k ? spot(k) : 0, face = k ? Math.PI + k.s * .42 : 0;
  J.x += clamp(tx - J.x, -dt * 1.6, dt * 1.6); J.z = to(J.z, k ? -.1 : 0, 9); J.yaw = to(J.yaw, face, 11); const walk = Math.abs(tx - J.x) > .05; if (walk) o.stride += dt * 17;
  if (J.ph === 'turn' && J.t > .4 && !walk) { J.ph = 'work'; J.t = J.beat = 0; k.ph = 'mending'; J.todo = k.planks.filter(t => !t.outside && t.state !== 'home').sort((a, b) => a.at.y - b.at.y); J.per = Math.max(1, Math.ceil(J.todo.length / 13)); }
  if (J.ph === 'work') {   // up slowly, down hard, and every blow puts another board or two where it belongs
    const y = J.todo.length ? J.todo[0].at.y : 2; o.reach = to(o.reach, clamp((y - 1.3) / 1.1, -.35, 1), 7); o.low = 0; const f = J.beat += dt * 4.7, c = f % 1, b = c < .55 ? 1 - sm(c / .55) : c < .7 ? Math.pow((c - .55) / .15, 2) : 1;
    if (o.beat < .8 && b >= .8 && c > .5) { hook.say(Math.random() < .16 ? 'saw' : 'tap'); D.nk.jolt = Math.max(D.nk.jolt, .16); for (const t of J.todo.splice(0, J.per)) hook.T.sendHome(R, t, Math.random() * .08, true); } o.beat = b;
    if (!J.todo.length && !k.a && k.planks.every(t => t.outside || t.state === 'home')) { done(k); J.ph = 'books'; J.t = 0; k.home = 0; for (const { n, m, home } of k.keep) { const b = { n, m: home, p: V(0, 0, 0), q: new THREE.Quaternion(), s: V(1, 1, 1) }; M.multiplyMatrices(k.g.matrix, m).decompose(b.p, b.q, b.s); b.p.add(P0.set(0, b.s.y / 2, 0).applyQuaternion(b.q)); k.rest.push(b); } k.keep = []; k.from = k.rest.map(b => ({ b, p: b.p.clone(), q: b.q.clone(), w: Math.random() * .55 + b.m.elements[13] / TALL * .35 })); let n = 0; for (const t of k.free) if (t.state === 'loose') hook.T.sendHome(R, t, n++ * .05, true); hook.say('thud', .7); }
  } else o.beat = to(o.beat, 0, 8);
  if (J.ph === 'books') { o.reach = to(o.reach, .5, 6); for (const { b, p, q, w } of k.from) { const f = clamp((J.t - w) / .5, 0, 1); if (f >= 1 && b.in) continue; const e = sm(f); M.multiplyMatrices(k.g.matrix, b.m).decompose(b.p, Q0, S0); b.p.add(P0.set(0, b.s.y / 2, 0).applyQuaternion(Q0)).lerp(p, 1 - e); b.p.y += Math.sin(f * Math.PI) * .5; b.q.copy(q).slerp(Q0, e); put(k, b); if (f >= 1) { b.in = true; if (Math.random() < .12) hook.say('tock', .16); } } k.books.instanceMatrix.needsUpdate = true;
    if (J.t > 1.5 && k.free.every(t => t.state !== 'back')) { shelve(k); hook.whole(k); J.i++; J.ph = J.L[J.i] ? 'turn' : 'back'; J.t = 0; if (J.ph === 'back') hook.T.tidy(R); } }
  if (J.ph === 'back' && J.t > .5 && !(R.things || []).some(t => t.state === 'back')) { const f = J.end; stopWork(R, D); f && f(true); return; }
  o.k = walk ? .5 : 0; o.yaw = J.yaw; o.p.set(J.x, 0, J.z);
}

/* ---------------- every frame ---------------- */
const solid = (k, hook, on) => hook.moved(k, v1.set(0, TALL / 2, -DEEP / 2 - .1).applyQuaternion(k.g.quaternion).add(k.g.position), k.g.quaternion, on);
export function tick(R, D, dt, hook) {
  for (const k of D.racks) {
    k.t += dt; if (k.ph === 'up') { for (const t of k.planks) if (t.state === 'home' && t.grp.visible) t.grp.visible = false;
      for (const t of k.free) if (t.tt) teeter(R, k, t, dt, hook);
      if (k.a || k.v) { const st = 70 * (1 - .6 * Math.min(1, k.loose)); k.v += (-st * k.a - 3.2 * k.v) * dt; k.a += k.v * dt; if (k.a < 0) { k.a = 0; if (k.v < -.12) hook.say('knock', Math.min(1, -k.v)); k.v = k.v < -.12 ? -k.v * .28 : 0; } if (k.a < .0008 && Math.abs(k.v) < .02) k.a = k.v = 0; hook.wake(200); }
    } else if (k.ph === 'going') {
      hook.wake(800); const n = Math.max(1, Math.ceil(dt / .008)); for (let j = 0; j < n; j++) { k.v += 4.6 * Math.sin(k.a + .03) * dt / n; k.a += k.v * dt / n; }
      for (const t of k.free) { if (t.state === 'home' && k.a > .08 && !(t.tt && t.tt.w > 0) && Math.random() < dt * (3 + 26 * k.a)) rock(k, t, hook, rnd(.5, 1.2)); if (t.tt) teeter(R, k, t, dt, hook); }
      if (k.a > .285 && !k.met) { k.met = true; hook.meet(k); }
      if (k.a >= END) { k.a = END; k.g.quaternion.setFromAxisAngle(k.axis, k.a); hook.boom(k); dust(k, D); burst(R, D, k, hook); hook.broke(); }
    } else if (k.ph === 'mending') { if (k.a) { k.a = Math.max(0, k.a - dt * .12); for (const t of k.planks) if (t.stump) crook(t, k, sm(k.a / LEAN)); k.g.quaternion.setFromAxisAngle(k.axis, k.a); k.g.updateMatrixWorld(true); draw(k); } }
    else if (k.ph === 'broken') {   // (what's left of it falls back against the wall)
      if (k.a !== LEAN) { k.v -= 5 * dt; k.a += k.v * dt; if (k.a <= LEAN) { if (k.v < -.5) { hook.say('thud', .6); k.a = LEAN + .001; k.v *= -.22; } else { k.a = LEAN; k.v = 0; } } k.g.quaternion.setFromAxisAngle(k.axis, k.a); k.g.updateMatrixWorld(true); draw(k); hook.wake(300); }
      if (k.t < 3) for (const t of all(k)) { const b = t.body; if (!b || t.state !== 'loose' || t.sink || fresh(R, t)) continue; const p = hook.local(P0.copy(b.position)); if (Math.abs(p.x) < .55 && p.z > .05 && p.z < .74 && p.y > TOP - .05 && p.y < TOP + .3) { const f = Math.exp(-dt * 7); b.velocity.x *= f; b.velocity.z *= f; b.angularVelocity.scale(f, b.angularVelocity); } if (t.kind === 'book' && p.y > TOP && p.y < TOP + .7 && Math.abs(p.x) < .8) { const f = hook.dir(v1.set(Math.abs(p.x) > .3 ? -Math.sign(p.x) * 9 * dt : 0, 0, (p.z > .56 ? -16 : p.z < .24 ? 16 : 0) * dt)); b.velocity.x += f.x; b.velocity.z += f.z; } if (Math.abs(p.x) > .32 && p.y > TOP - .1) { const f = hook.dir(v1.set(-Math.sign(p.x) * 6.5 * dt, 0, 0)); b.velocity.x += f.x; b.velocity.z += f.z; } }   // (it comes down inward, over his counter, where you can see it)
      shove(R, D, k, dt, hook); if (tumble(k, Math.min(dt, .034))) hook.wake(300); if (!k.told && k.t > 1 && all(k).every(t => t.state !== 'loose' || !t.body || t.body.sleepState === 2)) { k.told = true; hook.broke(); } else if (k.told && all(k).some(t => t.state === 'held' || t.body && t.body.sleepState === 0)) k.told = false; }
    const sig = k.ph === 'broken' ? (k.a < .2 ? -2 : -3) : k.ph === 'mending' ? -2 : k.a; if (sig !== k.was) { k.was = sig; k.g.quaternion.setFromAxisAngle(k.axis, k.a); k.g.updateMatrixWorld(true); solid(k, hook, sig === -3 ? 0 : sig === -2 ? .5 : 1); }
    if (k.dust) { const u = k.dust; u.t += dt; const a = u.p.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const w = u.v[j]; a.setXYZ(j, a.getX(j) + w.x * dt, a.getY(j) + w.y * dt, a.getZ(j) + w.z * dt); w.multiplyScalar(Math.exp(-dt * 1.6)); } a.needsUpdate = true; u.p.material.opacity = .34 * Math.min(1, u.t * 8) * Math.max(0, 1 - u.t / 2.4); hook.wake(200); if (u.t > 2.4) { D.G.remove(u.p); u.p.geometry.dispose(); u.p.material.dispose(); k.dust = null; } }
  }
  if (D.job) toil(R, D, dt, hook);
}
function dust(k, D) {
  const n = 26, a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a.set([k.s * .3 + rnd() * .5, 1.1 + Math.random() * .35, rnd(-.1, .7)], i * 3); v.push(V(rnd() * .5, rnd(.1, .6), rnd(-.1, .6))); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: D.dotTex, color: 0xd8ccb4, size: .34 * D.scale, transparent: true, opacity: 0, depthWrite: false })); p.frustumCulled = false; D.G.add(p); k.dust = { p, v, t: 0 };
}
// a shelf that's coming down is solid to him: `p` is somewhere on his body
export function press(D, p, hit) {
  for (const k of D.racks) { if (k.ph !== 'going' || k.a < .06) continue; v1.copy(p).sub(k.g.position).applyQuaternion(q1.copy(k.g.quaternion).invert()); if (v1.z > 0 || v1.z < -.5 || Math.abs(v1.x) > W / 2 || v1.y < .2 || v1.y > TALL) continue; v2.set(0, 0, 1).applyQuaternion(k.g.quaternion); hit(v2.x, v2.y, v2.z, -v1.z, .05, .3); }
}
