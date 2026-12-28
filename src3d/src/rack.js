// The two tall shelves of books behind Cornelius (user, Dec 28: you can knock them over, onto him). Each stands on its front
// bottom edge: hit it and it rocks, books jump out, and every knock leaves it a little looser until it comes over. It lies
// against the counter until he has got out from under it and heaved it up again (knock.js acts that out).
// In metres, inside the Desk's group. The rooms use this, so it can't import things.js: `hook` brings what it needs from there.
import * as THREE from 'three';
import { bookRows, wholeBook } from './room.js';
import { mergeAll } from './foliage.js';
import { make } from './props.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (a = -1, b = 1) => a + Math.random() * (b - a);
export const FRONT = -.65, X = .95, W = 1.36, TALL = 3.4, DEEP = .3, END = .6;      // where their front edge is, and how far over they can lean before the counter stops them
const ROWS = 7, PITCH = .457, INWARD = .27, FREE = 14;                              // INWARD: they come down a little toward the middle, where he stands. FREE: how many books can fall out of each

export function build(G, { mesh, caseM }) {
  return [-1, 1].map((s, i) => {
    const g = new THREE.Group(); g.position.set(s * X, 0, FRONT); G.add(g); const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z), L = [box(.07, TALL, DEEP, -W / 2 + .035, TALL / 2, -DEEP / 2), box(.07, TALL, DEEP, W / 2 - .035, TALL / 2, -DEEP / 2), box(W, TALL, .02, 0, TALL / 2, -DEEP + .01), box(W, .08, DEEP + .02, 0, TALL - .03, -DEEP / 2 + .01)];
    for (let r = 0; r <= ROWS; r++) L.push(box(W - .12, .04, DEEP - .02, 0, .1 + r * PITCH, -DEEP / 2 - .005)); mesh(mergeAll(L), caseM, 0, 0, 0, g);
    const books = bookRows(Array.from({ length: ROWS }, (_, r) => ({ x0: -W / 2 + .08, x1: W / 2 - .08, y: .12 + r * PITCH, z: -.03, h: .46 })), 23 + i * 8, 1.36); books.frustumCulled = false; g.add(books);
    // the ones that can fall out: whichever you can see best
    const can = books.userData.list.map((q, k) => [k, q]).filter(([, q]) => !q[6] && Math.abs(q[0] + s * X) < .78 && q[1] > .9 && q[1] < 2.7 && q[3] > .045), pick = []; for (let k = 0; k < FREE && can.length; k++) pick.push(can.splice((k * 37 + 11) % can.length, 1)[0]);
    return { s, i, g, books, pick, free: [], axis: V(Math.cos(INWARD), 0, s * Math.sin(INWARD)), a: 0, v: 0, loose: 0, at: -99, ph: 'up', t: 0 };
  });
}
const M = new THREE.Matrix4(), C = new THREE.Color(), NIL = new THREE.Matrix4().makeScale(0, 0, 0);
export function props(R, D) {
  for (const k of D.racks) { for (const [n, [x, y, z, w, h, d]] of k.pick) { const b = new THREE.InstancedMesh(wholeBook(), k.books.material, 1); k.books.getColorAt(n, C); b.setMatrixAt(0, M.identity()); b.setColorAt(0, C); b.position.set(x, y, z - d); b.scale.set(w, h, d); b.castShadow = b.receiveShadow = true; k.g.add(b); k.books.setMatrixAt(n, NIL); k.free.push(make(R, k.g, [b], { kind: 'book', area: 'desk', mass: .7, shelf: k.i + 1 })); } k.books.instanceMatrix.needsUpdate = true; }
}
export const down = D => D.racks.some(k => k.ph !== 'up');
export const falling = D => D.racks.some(k => k.ph === 'going');

/* ---------------- knocks ---------------- */
const REST = 8, MEND = 40;      // left alone this long it starts to steady itself, and this long after that it's as good as new
// f: how hard (knock.js `force`). hold: it mustn't come down just now
export function hit(R, D, i, f, y, hook, hold) {
  const k = D.racks[i]; if (k.ph !== 'up') return false; k.loose = Math.max(0, k.loose - Math.max(0, R.time - k.at - REST) / MEND); k.at = R.time; k.loose = Math.min(hold ? .92 : 2, k.loose + .5 * f); k.v += clamp(f * .55, .06, .6);
  hook.say('knock', clamp(f, .3, 1.4)); hook.say('rattle', clamp(f, .3, 1)); if (k.loose > .5) hook.say('creak', clamp(k.loose, .3, 1));
  let n = f > .3 ? 1 + Math.floor(Math.random() * 2.4 * f) : 0; for (const t of k.free.filter(t => t.state === 'home').sort((a, b) => Math.abs(a.at.y - y) + Math.random() * .4 - Math.abs(b.at.y - y) - Math.random() * .4)) { if (n-- <= 0) break; out(R, k, t, .5 + f * .4, hook); }
  if (k.loose >= 1) { k.ph = 'going'; k.t = 0; k.v = .1; k.a = Math.min(k.a, .03); hook.creak(k); return false; } return true;
}
const v1 = V(0, 0, 0), v2 = V(0, 0, 0), q1 = new THREE.Quaternion(), UP = V(0, 1, 0);
// one book comes out of its shelf, as fast as the shelf is moving there and a bit more
function out(R, k, t, push, hook) {
  if (t.state !== 'home') return; v1.copy(t.at).applyQuaternion(k.g.quaternion); v2.copy(k.axis).multiplyScalar(k.v).cross(v1); const far = Math.random() < .4, lv = V(v2.x - k.s * (.1 + Math.random() * .45), v2.y + (far ? .6 : .1), v2.z + push * (far ? 2 + Math.random() : .7)); hook.T.take(R, t); const b = hook.T.loosen(R, t, hook.dir(lv), V(rnd() * 5, rnd() * 3, rnd() * 5)); b.collisionFilterMask = hook.T.SPILT;   // (no invisible edges for these: what doesn't fit on the counter slides off it) hook.wake(2500);
}

/* ---------------- every frame ---------------- */
export function tick(R, D, dt, hook) {
  for (const k of D.racks) {
    k.t += dt; if (k.ph === 'up') {
      if (k.a || k.v) { const st = 70 * (1 - .6 * Math.min(1, k.loose)); k.v += (-st * k.a - 3.2 * k.v) * dt; k.a += k.v * dt; if (k.a < 0) { k.a = 0; if (k.v < -.12) hook.say('knock', Math.min(1, -k.v)); k.v = k.v < -.12 ? -k.v * .28 : 0; } if (k.a < .0008 && Math.abs(k.v) < .02) k.a = k.v = 0; hook.wake(200); }
    } else if (k.ph === 'going') {
      hook.wake(800); const n = Math.max(1, Math.ceil(dt / .008)); for (let j = 0; j < n; j++) { k.v += 4.6 * Math.sin(k.a + .03) * dt / n; k.a += k.v * dt / n; }
      for (const t of k.free) if (t.state === 'home' && k.a > .1 && Math.random() < dt * (3 + 26 * k.a)) out(R, k, t, .25, hook);
      if (k.a > .285 && !k.met) { k.met = true; hook.meet(k); }
      if (k.a >= END) { k.a = END; if (k.v > .45) { if (!k.boom) { k.boom = true; for (const t of k.free) out(R, k, t, .3, hook); hook.boom(k); dust(k, D); } k.v *= -.2; } else { k.v = 0; k.ph = 'down'; k.t = 0; } }
    }
    const sig = k.a; if (sig !== k.was) { k.was = sig; k.g.quaternion.setFromAxisAngle(k.axis, k.a); k.g.updateMatrixWorld(true); hook.moved(k, v1.set(0, TALL / 2, -DEEP / 2 - .1).applyQuaternion(k.g.quaternion).add(k.g.position), k.g.quaternion); }
    if (k.dust) { const u = k.dust; u.t += dt; const a = u.p.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const w = u.v[j]; a.setXYZ(j, a.getX(j) + w.x * dt, a.getY(j) + w.y * dt, a.getZ(j) + w.z * dt); w.multiplyScalar(Math.exp(-dt * 1.6)); } a.needsUpdate = true; u.p.material.opacity = .34 * Math.min(1, u.t * 8) * Math.max(0, 1 - u.t / 2.4); hook.wake(200); if (u.t > 2.4) { D.G.remove(u.p); u.p.geometry.dispose(); u.p.material.dispose(); k.dust = null; } }
  }
}
function dust(k, D) {
  const n = 26, a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a.set([k.s * .3 + rnd() * .5, 1.1 + Math.random() * .35, rnd(-.1, .7)], i * 3); v.push(V(rnd() * .5, rnd(.1, .6), rnd(-.1, .6))); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: D.dotTex, color: 0xd8ccb4, size: .34 * D.scale, transparent: true, opacity: 0, depthWrite: false })); p.frustumCulled = false; D.G.add(p); k.dust = { p, v, t: 0 };
}
// he's got his hands under it: `f` goes from 0 to 1 as it goes back up
export function raise(D, f) { for (const k of D.racks) if (k.ph === 'down') { k.a0 = k.a0 ?? k.a; k.a = k.a0 * (1 - f); } }
export function stand(R, D, hook) { let n = 0; for (const k of D.racks) { if (k.ph !== 'down') continue; k.ph = 'up'; k.a = 0; k.v = .16; k.loose = 0; k.a0 = undefined; k.met = k.boom = false; } for (const k of D.racks) for (const t of k.free) if (t.state === 'loose') hook.T.sendHome(R, t, .15 + n++ * .07); }
export const lean = D => Math.max(0, ...D.racks.filter(k => k.ph !== 'up').map(k => k.a));
// a shelf that's coming down is solid to him: `p` is somewhere on his body
export function press(D, p, hit) {
  for (const k of D.racks) { if (k.a < .06) continue; v1.copy(p).sub(k.g.position).applyQuaternion(q1.copy(k.g.quaternion).invert()); if (v1.z > 0 || v1.z < -.5 || Math.abs(v1.x) > W / 2 || v1.y < .2 || v1.y > TALL) continue; v2.set(0, 0, 1).applyQuaternion(k.g.quaternion); hit(v2.x, v2.y, v2.z, -v1.z, .05, .3); }
}
