// Hitting the bookcase (v48). Every knock rocks it on its feet, makes the books jump and shuffles whatever is on top
// toward the edge. Knock it hard or often enough and it goes over: it tips as one piece, the books pour out, and it
// comes apart on the way down. Tidying up puts everything back where it was.
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { snapped, snuff } from './room.js';

const OVER = .2;               // how far it can lean (radians) before it can't come back
const STIFF = 60, DRAG = 1.4;  // how fast it rocks, and how soon that dies away
const KICK = .2;               // what a single tap adds to the rocking
const BREAK = 1.0;             // how far over it is when it comes apart
const TALL = 6;                // only the shelves in view fall, so a huge library is no harder on the phone
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, rnd = (a = -1, b = 1) => a + Math.random() * (b - a);
const smooth = t => t * t * (3 - 2 * t), back = t => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

export const M = new THREE.Matrix4(), MQ = new THREE.Quaternion();
const A = new THREE.Matrix4(), B = new THREE.Matrix4(), v3 = new THREE.Vector3(), q4 = new THREE.Quaternion(), eu = new THREE.Euler();
let H;   // what library3d.js lends us
export function init(R, helpers) { H = helpers; R.q = fresh(); }
const fresh = () => ({ th: 0, v: 0, ph: 0, pv: 0, jolt: 0, weak: 0, wind: null, calm: 9, live: false, wreck: null, cam: 0, shake: 0, shards: [], dust: null, told: '' });
const say = (R, kind, k = 1) => R.cb.onThump && R.cb.onThump(kind, k);
export const wrecked = R => !!R.q.wreck;
export function busy(R) {
  const q = R.q; if (q.live || q.wind || q.shards.length || q.dust || (q.cam > 0 && q.cam < 1)) return true;
  if (q.wreck && q.wreck.phase !== 'heap') return true;
  if (q.wreck && q.wreck.pieces.some(p => p.body.sleepState !== CANNON.Body.SLEEPING)) return true;
  return (R.tops || []).some(t => t.body && t.body.sleepState !== CANNON.Body.SLEEPING || t.back);
}
function pose(R) {
  const q = R.q, fy = R.floorY, fz = H.D / 2 + .1, w = q.wind ? Math.min(1, q.wind.t / 1.1) : 0, tr = w * w * .006;
  B.makeRotationX(q.th).setPosition(0, fy, fz); M.copy(B).multiply(A.makeTranslation(0, -fy, -fz));
  B.makeRotationZ(-q.ph + rnd() * tr).setPosition(rnd() * tr * 2, fy, -q.jolt * .05); M.premultiply(B.multiply(A.makeTranslation(0, -fy, 0)));
  MQ.setFromRotationMatrix(M);
}

/* ---------------- knocking ---------------- */
export function hit(R, x, y, p, quiet) {
  const q = R.q; if (q.wreck) return;
  const k = p * (1 + q.weak * .5); q.v += KICK * k; q.pv += clamp(-x, -1.6, 1.6) * .035 * k; q.jolt = Math.min(1.5, q.jolt + .5 * k); q.weak = Math.min(.85, q.weak + .1 * p); q.calm = 0; q.live = true;
  if (!quiet) say(R, 'knock', p); say(R, 'rattle', Math.min(1.6, p * (.4 + q.weak)));
  const bottom = R.caseBottom, tall = clamp((y - bottom) / 5, .5, 1);
  for (const b of R.books.values()) {
    if (b.state !== 'shelf' || b.back) continue; const d = Math.hypot(b.target.x - x, (b.target.y - y) * .8), near = k * (.3 + .85 * Math.exp(-d * d / 5)) * tall;
    b.hv = (b.hv || 0) + near * rnd(.9, 1.7); b.tv = (b.tv || 0) + near * rnd(-2.6, 2.6); b.zo = (b.zo || 0) + near * rnd(0, .05);
    if (Math.random() < clamp((near - 1) * .42, 0, .75) || b.zo > .2) drop(R, b, near);
  }
  for (const t of R.tops) { if (t.body || t.back) continue; const near = k * rnd(.6, 1.2); t.hv += near * .9; t.rv += near * rnd(-1, 1) * 1.8; t.slide += near * rnd(.01, .06); t.spin += near * 2; if (t.slide > .27 || (near > 2.1 && Math.random() < .45)) dropTop(R, t, near); }
  if (p > 1.4) puff(R, 26, R.caseW / 2, R.caseTop + .3, .3, .6);
  notify(R); H.wake(1200);
}
function drop(R, b, k) {
  b.fallen = true; b.hp = b.hv = b.tv = b.zo = 0; b.tw = 0;
  H.setLoose(b, new CANNON.Vec3(rnd() * 1.4, 1.2 + Math.random() * 1.6, 2.6 + Math.min(3, k) + Math.random() * 1.5), new CANNON.Vec3(2 + Math.random() * 4, rnd() * 3, rnd() * 3)); b.coverVel += .3;
}
export function pickTop(R, ray) {
  if (R.q.wreck) return null; const h = ray.intersectObjects(R.tops.filter(t => !t.gone).map(t => t.grp), true)[0]; if (!h) return null;
  return R.tops.find(t => { let o = h.object; while (o) { if (o === t.grp) return true; o = o.parent; } return false; });
}
export function pokeTop(R, t, x) {
  if (t.body) { t.body.wakeUp(); t.body.velocity.set(rnd() * 2 - (x - t.grp.position.x) * 8, 5, rnd() * 1.5); t.body.angularVelocity.set(rnd() * 6, rnd() * 6, rnd() * 6); }
  else { t.hv += 1.1; t.rv += (x < t.x ? -1 : 1) * 2.4; t.slide += .09; t.spin += 14; R.q.live = true; R.q.calm = 0; if (t.slide > .27) dropTop(R, t, 1); }
  say(R, t.snd === 'thump' ? 'knock' : t.snd, .5); notify(R); H.wake(1500);
}
function dropTop(R, t, k = 1, vel, ang) {
  t.grp.updateWorldMatrix(true, false); t.grp.matrixWorld.decompose(v3, q4, new THREE.Vector3()); R.caseGroup.remove(t.grp); t.grp.position.copy(v3); t.grp.quaternion.copy(q4); R.scene.add(t.grp); t.out = true;
  const body = new CANNON.Body({ mass: t.mass, material: R.physMat, linearDamping: .06, angularDamping: t.shape === 'ball' ? .35 : .15, allowSleep: true, sleepSpeedLimit: .25, sleepTimeLimit: .6 });
  body.addShape(t.shape === 'ball' ? new CANNON.Sphere(t.half.x) : new CANNON.Box(new CANNON.Vec3(t.half.x * .8, t.half.y, t.half.z * .8)));
  body.position.copy(t.grp.position); body.quaternion.copy(t.grp.quaternion);
  body.velocity.set(...(vel || [rnd() * 1.2, 1.2 + k * .5, 3 + k * .8])); body.angularVelocity.set(...(ang || [3 + Math.random() * 3, rnd() * 2, rnd() * 3]));
  body.addEventListener('collide', e => { let v = 0; try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (_) { } if (v < 1.4) return;
    if (t.breaks && v > 4) { t.smash = true; return; } say(R, t.snd === 'clang' ? 'clang' : 'thump', Math.min(1, v / 11)); });
  R.world.addBody(body); t.body = body; const f = t.grp.children[0].userData.flame; if (f) snuff(f);
  for (const u of R.tops) if (u.on === t.kind && !u.body && !u.out && !u.gone && !u.back) dropTop(R, u, k);   // whatever was standing on it comes too
}
function smash(R, t) {
  const p = t.grp.position, m = []; t.grp.traverse(o => { if (o.isMesh) m.push(o.material); }); const mat = t.grp.children[0].userData.glass.clone(); mat.opacity = .5; const wood = m[0];
  for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(.125, .128, .034, 32), q = new THREE.Mesh(g, wood); q.castShadow = true; q.position.copy(p).add(v3.set(0, s * .25, 0).applyQuaternion(t.grp.quaternion)); R.scene.add(q); R.q.shards.push({ m: q, v: new THREE.Vector3(rnd() * 2, 2.4, rnd() * 2), w: new THREE.Vector3(rnd() * 5, rnd() * 5, rnd() * 5), rest: false, flat: true }); }
  puff(R, 34, .25, p.y, p.z, .7);
  for (let i = 0; i < 15; i++) {
    const g = new THREE.SphereGeometry(.085, 4, 3, i * .42, .32 + Math.random() * .4, .5 + (i % 3) * .6, .35 + Math.random() * .3); g.computeBoundingSphere(); const c = g.boundingSphere.center.clone(); g.translate(-c.x, -c.y, -c.z);
    const s = new THREE.Mesh(g, mat); s.castShadow = true; s.position.copy(p).add(c); R.scene.add(s);
    R.q.shards.push({ m: s, v: new THREE.Vector3(c.x * 26 + rnd() * 1.5, 2 + Math.random() * 3.4, c.z * 26 + rnd() * 1.5), w: new THREE.Vector3(rnd() * 12, rnd() * 12, rnd() * 12), rest: false });
  }
  if (t.body) R.world.removeBody(t.body); t.body = null; t.gone = true; t.smash = false; t.grp.visible = false; say(R, 'smash', 1);
}
// a puff of dust
function puff(R, n, w, y, z, up) {
  const q = R.q; if (q.dust) { R.scene.remove(q.dust.pts); q.dust.pts.geometry.dispose(); q.dust.pts.material.dispose(); }
  const a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a[i * 3] = rnd() * w; a[i * 3 + 1] = y + Math.random() * .2; a[i * 3 + 2] = z + rnd() * (up > .7 ? 3 : .2); v.push([rnd() * (up > .7 ? 2.2 : .5), Math.random() * up, rnd() * (up > .7 ? 1.6 : .3) + .3]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const big = up > .7;
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: R.tex.dot, color: 0xd8ccb4, size: big ? 1.5 : .22, transparent: true, opacity: big ? .3 : .4, depthWrite: false })); pts.frustumCulled = false; R.scene.add(pts); q.dust = { pts, v, t: 0, life: big ? 2.6 : 1.4, o: big ? .3 : .4 };
}

/* ---------------- going over ---------------- */
function topple(R) {
  const q = R.q, W = q.wreck = { phase: 'tip', t: 0, pieces: [], hidden: [], rows: R.rows, scroll: R.scroll, boom: false, crash: 0 }; q.wind = null; H.drop();
  if (R.rows > TALL) {   // swap the tall bookcase for the six shelves you can see
    const r0 = clamp(Math.floor(R.scroll / H.P), 0, R.rows - TALL), gone = r0 ? [] : R.tops.filter(t => t.out || t.gone).map(t => t.kind); clearTops(R); H.build(TALL);
    for (const t of R.tops) if (gone.includes(t.kind)) { t.gone = true; t.grp.visible = false; }
    for (const b of R.books.values()) { const s = b.slot - r0 * R.cols;
      if (b.state === 'shelf' && s >= 0 && s < TALL * R.cols) { b.grp.position.y += r0 * H.P; if (b.rest) b.rest.y += r0 * H.P; }
      else if (b.fallen && b.body && s >= 0 && s < TALL * R.cols) { b.body.position.set(rnd() * R.caseW * .45, R.floorY + .4 + Math.random(), 1.6 + Math.random() * 3); b.grp.position.copy(b.body.position); }   // (already knocked off: lying on the floor in front)
      else if (b.grp.visible) { b.grp.visible = b.plate.visible = false; W.hidden.push(b); } }
    R.scroll = clamp(R.scroll - r0 * H.P, 0, R.scrollMax);
  }
  for (const b of R.caseBodies) R.world.removeBody(b); R.caseBodies = [];
  const wall = (x, y, z, w, h, d) => { const b = new CANNON.Body({ mass: 0, material: R.physMat }); b.addShape(new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2))); b.position.set(x, y, z); R.world.addBody(b); R.caseBodies.push(b); };
  const fl = new CANNON.Body({ mass: 0, material: R.physMat }); fl.addShape(new CANNON.Plane()); fl.quaternion.setFromEuler(-Math.PI / 2, 0, 0); fl.position.set(0, R.floorY, 0); R.world.addBody(fl); R.caseBodies.push(fl);
  const X = R.caseW / 2 + 1.5; wall(0, R.floorY + 10, -H.D / 2 - .56, 30, 30, 1); wall(-X - .5, R.floorY + 10, 5, 1, 30, 20); wall(X + .5, R.floorY + 10, 5, 1, 30, 20); wall(0, R.floorY + 10, 9.2, 30, 30, 1);
  // until it breaks the bookcase is one moving body, turning about its front feet
  const F = W.foot = new THREE.Vector3(0, R.floorY, H.D / 2 + .1), body = W.body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: R.physMat });
  for (const b of R.boards) if (b.kind !== 'back') body.addShape(new CANNON.Box(new CANNON.Vec3(b.half.x, b.half.y, b.half.z)), new CANNON.Vec3(b.at.x - F.x, b.at.y - F.y, b.at.z - F.z));
  body.addShape(new CANNON.Box(new CANNON.Vec3(R.caseW / 2, -R.caseBottom / 2, .1)), new CANNON.Vec3(0, R.caseBottom / 2 - F.y, -H.D / 2 - .1 - F.z));
  body.position.set(F.x, F.y, F.z); R.world.addBody(body);
  for (const b of R.books.values()) if (b.state === 'shelf' && b.grp.visible) { b.fallen = true; b.hp = b.hv = b.tv = b.zo = b.tw = 0; b.back = null; H.setLoose(b, null, null); b.body.allowSleep = false; }
  for (const b of R.books.values()) if (b.state === 'loose' && b.body) b.body.wakeUp();
  R.scene.fog.near = 40; R.scene.fog.far = 90; const c = R.key.shadow.camera; c.left = -6; c.right = 6; c.top = 7; c.bottom = -7; c.far = 26; c.updateProjectionMatrix();
  say(R, 'creak', 1); notify(R); R.cb.onTopple && R.cb.onTopple(); H.wake(8000);
}
function comeApart(R) {
  const q = R.q, W = q.wreck; R.world.removeBody(W.body); W.phase = 'heap'; W.t = 0; R.caseGroup.updateMatrixWorld(true);
  const w = q.v, F = W.foot;
  // posts, back boards and some of the shelves snap
  for (const f of R.flames) snuff(f);
  const bits = []; for (const b of R.boards) {
    const n = b.kind === 'post' ? 2 + (Math.random() < .5) : b.kind === 'back' ? 3 : b.kind === 'shelf' ? (Math.random() < .6 ? 2 : 1) : b.kind === 'crown' ? 2 : 1; if (n < 2) { bits.push(b); continue; }
    const up = b.kind === 'post' || b.kind === 'back', L = up ? b.half.y * 2 : b.half.x * 2, cut = [0]; for (let i = 1; i < n; i++) cut.push(clamp((i + rnd() * .3) / n, .15, .85)); cut.push(1);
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
    R.world.addBody(body); W.pieces.push({ ...b, body });
  }
  for (const t of R.tops) if (!t.out && !t.gone) { const g = t.grp; g.updateWorldMatrix(true, false); const y = g.matrixWorld.elements[13] - F.y, z = g.matrixWorld.elements[14] - F.z; dropTop(R, t, 1, [rnd(), -w * z * .8, w * y * .9], [w + rnd() * 3, rnd() * 3, rnd() * 3]); }
  for (const b of R.books.values()) if (b.body && b.state === 'loose') b.body.allowSleep = true;
  say(R, 'crack', 1);
}
// it lands: everything is thrown back up, the light things highest
function burst(R, W) {
  const kick = (b, up, out) => { b.wakeUp(); b.velocity.x += clamp(b.position.x * 1.1, -2.6, 2.6) * out + rnd() * 2 * out; b.velocity.z += rnd() * 2.6 * out; b.velocity.y = Math.max(b.velocity.y, 0) + up * (.5 + Math.random()); b.angularVelocity.set(rnd() * 5, rnd() * 4, rnd() * 5); };
  for (const p of W.pieces) kick(p.body, p.kind === 'sconce' ? 6 : p.kind === 'back' ? 4.6 : p.kind === 'shelf' ? 3 : 1.7, p.kind === 'back' ? 1.2 : .6);
  for (const b of R.books.values()) if (b.body && b.state === 'loose' && b.grp.visible) { kick(b.body, 9.5, 1); b.coverVel += .8; } for (const t of R.tops) if (t.body) kick(t.body, 7, 1);
}
// tap the heap and whatever you touched jumps
export function pokeHeap(R, ray) {
  const W = R.q.wreck; if (!W || W.phase !== 'heap') return; const L = [];
  for (const p of W.pieces) L.push([p.mesh, p.body]); for (const t of R.tops) if (t.body) L.push([t.grp, t.body]); for (const b of R.books.values()) if (b.body && b.grp.visible) L.push([b.grp, b.body]);
  let best = null; for (const [o, body] of L) { const h = ray.intersectObject(o, true)[0]; if (h && (!best || h.distance < best.d)) best = { d: h.distance, body, at: h.point }; }
  if (!best) return; const b = best.body; b.linearDamping = .05; b.wakeUp(); b.velocity.x += clamp((b.position.x - best.at.x) * 6, -3, 3) + rnd(); b.velocity.y = 7 + Math.random() * 2; b.velocity.z -= 1 + Math.random(); b.angularVelocity.set(rnd() * 5, rnd() * 5, rnd() * 5); W.t = Math.min(W.t, 3); say(R, 'thump', .6); H.wake(2500);
}

/* ---------------- tidying up ---------------- */
function clearTops(R) { for (const t of R.tops || []) { if (t.body) R.world.removeBody(t.body); t.body = null; if (t.out) { R.scene.remove(t.grp); t.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } } for (const s of R.q.shards) { R.scene.remove(s.m); s.m.geometry.dispose(); } R.q.shards = []; }
export function tidy(R) {
  const q = R.q, W = q.wreck; q.v = q.th = q.pv = q.ph = 0; q.weak = 0; q.wind = null;
  if (W) {
    if (W.phase !== 'heap') return; W.phase = 'fix'; W.t = 0; const order = { plinth: 0, post: 1, back: 2, shelf: 3, crown: 4, sconce: 5 };
    W.pieces.sort((a, b) => order[a.kind] - order[b.kind] || a.at.y - b.at.y).forEach((p, i) => { R.world.removeBody(p.body); p.p0 = p.mesh.position.clone(); p.q0 = p.mesh.quaternion.clone(); p.wait = i * Math.min(.075, 1.3 / W.pieces.length); p.set = false; });
    for (const b of R.books.values()) if (b.body && b.state === 'loose') b.body.sleep(); say(R, 'whoosh', 1); H.wake(6000); return;
  }
  putBack(R);
}
function putBack(R) {
  R.q.calm = 0;
  let i = 0; const list = [...R.books.values()].filter(b => b.state === 'loose').sort((a, b) => (a.slot < 0 ? 1e6 : a.slot) - (b.slot < 0 ? 1e6 : b.slot));
  for (const b of list) { const p = b.grp.position.clone(), qn = b.grp.quaternion.clone(), s = b.slot; b.fallen = false; b.slot = -1; H.shelve(b, s); b.back = { p, q: qn, t: -i++ * .06 }; b.grp.visible = true; }
  const old = R.tops.filter(t => t.out || t.gone), from = new Map(old.map(t => [t.kind, t.gone ? null : t.grp.position.clone()]));
  if (old.length) { const keep = R.tops.filter(t => !old.includes(t)); clearTops(R); const made = H.toppers(); R.tops = keep; for (const t of made) if (from.has(t.kind)) { R.caseGroup.add(t.grp); R.tops.push(t); const p = from.get(t.kind) || new THREE.Vector3(t.x, t.y + 1.6, 1.2); t.back = { p, t: -(i++) * .05 }; } }
  if (list.length) say(R, 'whoosh', .6); R.q.live = true; R.q.calm = 3; H.settled(); notify(R); H.wake(2500);
}
// straight back to normal, no show: the shelf is needed for something else
export function restore(R) {
  const q = R.q, W = q.wreck; if (W) { if (W.body) R.world.removeBody(W.body); for (const p of W.pieces) { R.world.removeBody(p.body); R.scene.remove(p.mesh); p.mesh.geometry.dispose(); } rebuild(R, W); }
  putBack(R); for (const b of R.books.values()) if (b.back) { b.back = null; b.rest = b.target.clone(); b.restQ = null; b.grp.position.copy(b.target); } for (const t of R.tops) t.back = null; q.cam = 0; q.shake = 0;
}
function rebuild(R, W) {
  clearTops(R); R.q.wreck = null; R.q.th = R.q.v = R.q.ph = R.q.pv = 0; pose(R);
  const down = R.books, dy = (R.rows !== W.rows) ? Math.floor(W.scroll / H.P) * H.P : 0; H.build(W.rows); for (const t of R.tops) t.back = { p: new THREE.Vector3(t.x, t.y + 1.8, 1.4), t: -.5 - Math.random() * .3 };
  for (const b of W.hidden) b.grp.visible = true; if (dy) for (const b of down.values()) if (!W.hidden.includes(b)) b.grp.position.y -= Math.min(dy, (W.rows - TALL) * H.P);
  R.scroll = W.scroll; H.fit(); R.keyY = null;
}

/* ---------------- every frame ---------------- */
export function tick(R, dt) {
  const q = R.q, W = q.wreck;
  if (q.wind) { q.wind.t += dt; if (q.wind.t > .25 && !q.wind.said) { q.wind.said = true; say(R, 'creak', .35); } }
  if (W) tickWreck(R, W, dt);
  else if (q.live) {
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
    for (let i = 0; i < n; i++) { q.v += (-STIFF * (1 - q.weak) * q.th * (1 - q.th / OVER) - DRAG * q.v) * h; q.th += q.v * h; if (q.th < -.006) { q.th = -.006; if (q.v < -.12) say(R, 'bump', Math.min(1, -q.v * 1.6)); q.v *= -.34; } q.pv += (-80 * q.ph - 3.4 * q.pv) * h; q.ph += q.pv * h; if (q.th > OVER) break; }
    q.calm += dt; if (q.calm > .6) q.weak *= Math.exp(-dt / 3.2);
    if (q.th > OVER) topple(R);
    else if (q.calm > 5 && Math.abs(q.th) + Math.abs(q.v) < .0006 && Math.abs(q.ph) + Math.abs(q.pv) < .0006) { q.live = false; q.th = q.v = q.ph = q.pv = q.weak = 0; }
  }
  q.jolt *= Math.exp(-dt * 13); q.shake *= Math.exp(-dt * 3.4);
  if (q.live || q.wind || W || !q.still) { pose(R); if (!W || W.phase === 'tip') { R.caseGroup.matrix.copy(M); R.caseGroup.matrixWorldNeedsUpdate = true; } q.still = !(q.live || q.wind || W); }
  tickTops(R, dt); tickBits(R, dt); if (W || q.live) notify(R);
  const want = W && W.phase !== 'fix' ? 1 : W && W.t < 1.2 ? 1 : 0; q.cam = want > q.cam ? Math.min(1, q.cam + dt / 1.5) : Math.max(0, q.cam - dt / 1.3);
}
function tickWreck(R, W, dt) {
  const q = R.q; W.t += dt;
  if (W.phase === 'tip') {
    q.v += (5.4 * Math.sin(q.th) + .25) * dt; W.body.quaternion.setFromEuler(q.th, 0, 0); W.body.angularVelocity.set(q.v, 0, 0); W.body.position.copy(W.foot); q.th += q.v * dt; q.ph *= Math.exp(-dt * 4);
    if (q.th > BREAK) comeApart(R);
  } else if (W.phase === 'heap') {
    if (W.crash > 0) { const k = Math.min(1, W.crash / 12); if (!W.boom && W.crash > 4) { W.boom = true; burst(R, W); q.shake = 1; say(R, 'boom', 1); puff(R, 60, R.caseW / 2 + 1, R.floorY + .2, 4, 1.6); } else if (!W.quiet || W.quiet < R.time) { say(R, 'crash', k); q.shake = Math.max(q.shake, k * .4); W.quiet = R.time + .07; } W.crash = 0; }
    // help it come to rest
    if (W.t > 2.4) { const d = Math.min(.85, (W.t - 2.4) * .3); for (const p of W.pieces) p.body.linearDamping = p.body.angularDamping = d; for (const b of R.books.values()) if (b.body && b.fallen) b.body.linearDamping = b.body.angularDamping = d; }
    for (const p of W.pieces) { p.mesh.position.copy(p.body.position); p.mesh.quaternion.copy(p.body.quaternion); }
  } else if (W.phase === 'fix') {
    let left = 0; for (const p of W.pieces) { const t = clamp((W.t - p.wait) / .5, 0, 1), k = back(t); if (t < 1) left++; else if (!p.set) { p.set = true; say(R, 'tock', p.kind === 'shelf' ? .6 : 1); } p.mesh.position.lerpVectors(p.p0, p.at, k); p.mesh.position.z += Math.sin(t * Math.PI) * 1.1; p.mesh.position.y += Math.sin(t * Math.PI) * .5; p.mesh.quaternion.slerpQuaternions(p.q0, q4.identity(), smooth(t)); }
    if (!left && W.t > .6) { for (const p of W.pieces) { R.scene.remove(p.mesh); p.mesh.geometry.dispose(); } rebuild(R, W); putBack(R); }
  }
}
function tickTops(R, dt) {
  for (const t of R.tops) {
    if (t.hp == null) Object.assign(t, { hp: 0, hv: t.hv || 0, rk: 0, rv: t.rv || 0, slide: t.slide || 0, spin: t.spin || 0 });
    if (t.smash) { smash(R, t); notify(R); continue; } if (t.gone) continue;
    if (t.body) { t.grp.position.copy(t.body.position); t.grp.quaternion.copy(t.body.quaternion); continue; }
    if (t.back) { t.back.t += dt / .55; const k = clamp(t.back.t, 0, 1), e = smooth(k); t.grp.position.set(lerp(t.back.p.x, t.x, e), lerp(t.back.p.y, t.y, e) + Math.sin(k * Math.PI) * .5, lerp(t.back.p.z, t.z, e)); t.grp.rotation.set(0, 0, 0); if (k >= 1) { t.back = null; t.hv = .8; t.rv = rnd() * .8; say(R, t.kind === 'cup' ? 'clang' : 'tock', .3); } R.moved = true; continue; }
    if (!(R.q.live || t.spin > .01)) continue;
    t.hv -= 22 * dt; t.hp += t.hv * dt; if (t.hp < 0) { t.hp = 0; t.hv = t.hv < -.8 ? -t.hv * .3 : 0; } t.rv += (-150 * t.rk - 5 * t.rv) * dt; t.rk += t.rv * dt; if (R.q.calm > 3) t.slide *= Math.exp(-dt * 1.2);
    t.grp.position.set(t.x + t.rk * .1, t.y + t.hp + Math.abs(t.rk) * .1, t.z + t.slide); t.grp.rotation.set(0, 0, -t.rk);
    if (t.spin > .01) { const b = t.grp.children[0].userData.ball; if (b) { b.rotation.y += t.spin * dt; R.moved = true; } t.spin *= Math.exp(-dt * (b ? .9 : 9)); }
  }
}
function tickBits(R, dt) {
  const q = R.q; for (const s of q.shards) { if (s.rest) continue; s.v.y -= 22 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += s.w.x * dt; s.m.rotation.y += s.w.y * dt; if (s.m.position.y < R.floorY + .03) { s.m.position.y = R.floorY + .03; s.v.y *= -.28; s.v.x *= .6; s.v.z *= .6; s.w.multiplyScalar(.5); if (Math.abs(s.v.y) < .5) { s.rest = true; if (s.flat) s.m.rotation.set(0, 0, 0); } } R.moved = true; }
  if (q.dust) { const d = q.dust; d.t += dt; const a = d.pts.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const v = d.v[i]; a.setXYZ(i, a.getX(i) + v[0] * dt, a.getY(i) + v[1] * dt, a.getZ(i) + v[2] * dt); v[0] *= 1 - dt; v[1] -= dt * .5; v[2] *= 1 - dt; } a.needsUpdate = true; d.pts.material.opacity = d.o * Math.max(0, 1 - d.t / d.life); if (d.t > d.life) { R.scene.remove(d.pts); d.pts.geometry.dispose(); d.pts.material.dispose(); q.dust = null; } R.moved = true; }
}
// where a book on the shelf really is: jumped, twisted, nudged forward, and leaning with the bookcase
export function place(R, b, dt) {
  const g = b.grp, q = R.q;
  if (b.back) { b.back.t += dt / .6; const k = clamp(b.back.t, 0, 1), e = smooth(k); if (!b.back.o) b.back.o = b.rest.clone(); g.position.lerpVectors(b.back.p, b.target, e); g.position.z += Math.sin(k * Math.PI) * 1.3; g.position.y += Math.sin(k * Math.PI) * .4; g.quaternion.slerpQuaternions(b.back.q, b.restQ, e); if (k >= 1) { b.back = null; b.rest.copy(b.target); b.hv = .5; say(R, 'tock', .22); } R.moved = true; return; }
  if (!q.live && !q.wind && !b.hp && !b.tw && !b.zo && q.still) { g.position.copy(b.rest); g.quaternion.copy(b.restQ); return; }
  b.hv = (b.hv || 0) - 24 * dt; b.hp = (b.hp || 0) + b.hv * dt; if (b.hp <= 0) { b.hp = 0; b.tv = (b.tv || 0) * .5; b.hv = b.hv < -1 ? -b.hv * .25 : 0; }
  b.tw = (b.tw || 0) + (b.tv || 0) * dt; b.tv = (b.tv || 0) * Math.exp(-dt * 5); if (q.calm > 2.5) { const e = Math.exp(-dt * 2.2); b.tw *= e; b.zo *= e; if (Math.abs(b.tw) + (b.zo || 0) < .002) b.tw = b.zo = 0; else R.moved = true; }
  v3.set(b.rest.x, b.rest.y + b.hp, b.rest.z + (b.zo || 0)).applyMatrix4(M); g.position.copy(v3); g.quaternion.copy(MQ).multiply(q4.setFromEuler(eu.set(0, b.tw, 0))).multiply(b.restQ);
}
// the view: pulls back and up to take in the mess, and jumps when it lands
export function camera(R, out) {
  const q = R.q; if (q.cam > 0) {
    const k = smooth(q.cam), need = R.caseW / 2 + 1.25, d = Math.max(9, need / (Math.tan(R.camera.fov * Math.PI / 360) * R.camera.aspect));
    out.p.lerp(v3.set(0, R.floorY + .6 + d * .6, 3.6 + d * .8), k); out.t.lerp(v3.set(0, R.floorY + .1, 3.5), k);
  }
  if (q.shake > .01 && !R.calm) { out.p.x += rnd() * q.shake * .12; out.p.y += rnd() * q.shake * .16; out.t.y += rnd() * q.shake * .08; }
}
export function notify(R) {
  const q = R.q, W = q.wreck; let n = 0; for (const b of R.books.values()) if (b.fallen && b.state === 'loose') n++; for (const t of R.tops) if (t.out || t.gone) n++;
  // (only once things have gone quiet, or the button turns up under a finger that's still knocking)
  const s = W ? W.phase === 'heap' && W.t > 2 ? 'wreck' : '' : n && q.calm > 1.4 ? 'mess' : ''; if (s !== q.told) { q.told = s; R.cb.onMess && R.cb.onMess(s); }
}
