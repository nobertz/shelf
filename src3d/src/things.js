// Picking up anything (v58). Books have their own code in library3d.js; this looks after everything else that can be held
// and thrown: the pillows and the open book at Home, what stands on Cornelius's counter, and (through quake.js) the globe,
// the clock and the broken boards. It also holds the solid shapes of Home and the Desk, so thrown things land properly.
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import * as Hall from './hall.js';
import * as Quake from './quake.js';
import { LX, LZ } from './nook.js';

const K = Hall.K, G = 26, SOLID = 4, PANE = 8;
export const RACK = 16, SIDES = PANE, BACKSTOP = 32;   // (the shelves behind Cornelius; the two sides; and the one that keeps things from rolling off the front)   // collision groups: things in the room, and the invisible sides that keep it all in view
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a = -1, b = 1) => a + Math.random() * (b - a), V = (x, y, z) => new THREE.Vector3(x, y, z);
const v3 = V(0, 0, 0), q4 = new THREE.Quaternion(), s3 = V(1, 1, 1);
const say = (R, kind, k = 1) => R.cb.onThump && R.cb.onThump(kind, k);
export const ALL = 1 | 2 | SOLID | PANE | RACK | BACKSTOP, KERB = 64, SPILT = 1 | 2 | SOLID | KERB | RACK;

/* ---------------- what there is ---------------- */
export const list = R => R.things || [];
export const awake = R => list(R).some(t => t.state === 'back' || t.body && t.body.sleepState !== CANNON.Body.SLEEPING);
// which part of the room something is in
export const areaOf = p => p.x < -6.2 ? 'nook' : p.x > 6.2 ? 'desk' : 'room';

/* ---------------- letting go ---------------- */
// (one plain box round a lamp would leave its foot in the air when it lies down.) parts: half sizes, and where from its middle
const solidParts = (t, b) => { for (const [x, y, z, ox, oy, oz] of t.parts) b.addShape(new CANNON.Box(new CANNON.Vec3(x * K, y * K, z * K)), new CANNON.Vec3(ox * K, oy * K, oz * K)); };
export function loosen(R, t, vel, ang) {   // it's in the scene by now (see `take`)
  if (t.body) R.world.removeBody(t.body); const h = t.half, body = new CANNON.Body({ mass: t.mass, material: R.physMat, linearDamping: t.soft ? .2 : .06, angularDamping: t.soft ? .45 : .2, allowSleep: true, sleepSpeedLimit: .3, sleepTimeLimit: .5, collisionFilterMask: ALL });
  if (t.parts) solidParts(t, body); else if (t.shapes) for (const [x, y, z, at] of t.shapes) body.addShape(new CANNON.Box(new CANNON.Vec3(x * K, y * K, z * K)), new CANNON.Vec3(0, (at - t.at.y) * K, 0)); else body.addShape(new CANNON.Box(new CANNON.Vec3(h.x, h.y, h.z))); body.position.copy(t.grp.position); body.quaternion.copy(t.grp.quaternion); if (vel) body.velocity.copy(vel); if (ang) body.angularVelocity.copy(ang);
  body.addEventListener('collide', e => bump(R, t, e, t.snd, t.soft ? .35 : 1)); R.world.addBody(body); t.body = body; t.state = 'loose'; return body;
}
export function take(R, t) { t.nudged = 0; if (t.body) { R.world.removeBody(t.body); t.body = null; } if (t.grp.parent !== R.scene) R.scene.attach(t.grp); t.state = 'held'; t.back = null; }
// something you threw has hit something
export function bump(R, t, e, snd, k = 1) {
  let v = 0; try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (_) { } const u = e.body.userData || {}, now = R.time, p = e.target.position;   // (not the group's: at home that's a place inside its own room)
  if (v < 1.6) return;
  if (t.heavy && Math.abs(p.x) < R.caseW / 2 + .3 && areaOf(p) === 'room' && !Quake.wrecked(R) && v > 4 && p.z < 1.6 && p.y > R.floorY + .5 && now - (t.struck || -9) > .5) { t.struck = now; R.knock.push({ x: clamp(p.x, -R.caseW / 2, R.caseW / 2), y: p.y, p: clamp(v / 5.4, 1.8, 3.5), heavy: true }); return; }
  if (u.lamp && !R.tipped) { const q = e.target.velocity; R.tipped = { v, vel: V(q.x, q.y, q.z) }; }
  if (u.man && !u.down && v > 3 && now - (R.ouch || -9) > (R.ouchSoft && !t.soft ? 0 : .3)) { R.ouch = now; R.ouchSoft = !!t.soft; R.struck && R.struck(t, e, v, u.man); }
  if (u.rack != null && v > 3 && (!t.shelf || now - (t.thrown ?? -99) < 3) && now - (R.racked || -9) > .3) { R.racked = now; R.hitRack && R.hitRack(t, e, v, u.rack); return; }
  if (u.wood && v > 5 && !t.heavy) R.knock.push({ x: e.target.position.x, y: e.target.position.y, soft: clamp((v - 4) / 10, .2, 1) * k });
  if (u.glass && now - (R.rang || -9) > .07) { R.rang = now; const w = heard(R, p); if (w) say(R, 'glass', Math.min(1, v / 26) * w); if (R.nook) R.nook.hit = 1; return; }
  if (now - (t.said || -9) < .07 || t.shelf && now - (R.clatter || -9) < .05) return; t.said = now; if (t.shelf) R.clatter = now; const w = heard(R, p); if (w) say(R, snd, Math.min(1, v / 14) * k * w);
}
// (Dec 30, user: with his shelf down, the clatter of the pile went on while looking at another section. Things only make a
// sound as loud as their part of the room is in view, and none from a part you've turned away from)
export function heard(R, p) { const w = R.w ? R.w[areaOf(p)] : 1; return w == null ? 1 : w < .04 ? 0 : Math.min(1, w * 1.4); }
/* ---------------- nothing hangs in the air ---------------- */
// A thing that has come to rest goes to sleep, and the physics never looks at it again. So whenever something is taken away or
// moves off, whatever was lying on it or against it is woken, and falls
const RM = new CANNON.AABB(), AX = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
export function rouse(R, b, grow = .12) {
  if (!b.shapes.length) return; b.updateAABB(); RM.copy(b.aabb); for (const a of ['x', 'y', 'z']) { RM.lowerBound[a] -= grow; RM.upperBound[a] += grow; }
  for (const o of R.world.bodies) if (o !== b && o.type === CANNON.Body.DYNAMIC && o.sleepState === CANNON.Body.SLEEPING) { if (o.aabbNeedsUpdate) o.updateAABB(); if (RM.overlaps(o.aabb)) { o.wakeUp(); R.stir = true; } }
}
export function watch(R) { const w = R.world, rm = w.removeBody.bind(w); w.removeBody = b => { if (b.world === w && b.collisionFilterGroup) rouse(R, b); rm(b); }; }
// what's standing on his counter is solid too: hit it, or pull away what it's standing on, and off it goes
function guard(R, t) {
  t.parent.updateWorldMatrix(true, false); const h = t.half, b = new CANNON.Body({ mass: t.mass, material: R.physMat, linearDamping: .06, angularDamping: .2, allowSleep: true, sleepSpeedLimit: .3, sleepTimeLimit: .5, collisionFilterMask: ALL & ~PANE }); if (t.parts) solidParts(t, b); else b.addShape(new CANNON.Box(new CANNON.Vec3(h.x * .97, h.y, h.z * .97)));
  v3.copy(t.at).applyMatrix4(t.parent.matrixWorld); b.position.copy(v3); t.parent.getWorldQuaternion(q4).multiply(t.turn); b.quaternion.copy(q4); b.addEventListener('collide', e => bump(R, t, e, t.snd, 1)); R.world.addBody(b); b.updateAABB(); b.sleep(); t.body = b; t.spot = v3.clone(); t.spin = q4.clone();
}
// (knocked, but it hardly moved: that still counts as being in its place)
const settled = (R, t) => { t.parent.updateWorldMatrix(true, false); v3.copy(t.at).applyMatrix4(t.parent.matrixWorld); return v3.distanceTo(t.grp.position) < .05 * K && t.parent.getWorldQuaternion(q4).multiply(t.turn).angleTo(t.grp.quaternion) < .22; };
// Some of what's on his counter, and most of what's on his shelves, is partly past the sides of the picture, so the sides let it
// be until it's all the way in (`R.wide` is how much you can see of it, half of the width for each metre from your eye)
export function fence(R, b, dt) {
  if (b.collisionFilterMask < 0 || b.collisionFilterMask === SPILT || b.collisionFilterMask & PANE || b.sleepState === CANNON.Body.SLEEPING) return; const l = local(R, 'desk', l3.copy(b.position)), w = R.wide * (Hall.eye - l.z); b.updateAABB(); const c = R.place.desk.z;
  if (Math.max(Math.abs(b.aabb.lowerBound.z - c), Math.abs(b.aabb.upperBound.z - c)) / K < w - .01) b.collisionFilterMask |= PANE; else if (Math.abs(l.x) > w * .85 && l.y > .9) b.velocity.z -= Math.sign(b.position.z - c) * 22 * dt;
}
// Things that come to rest where nothing could: balanced on Cornelius, propped against the edge of the picture, or up on top of
// his shelves. They get a nudge, and end up on the counter
export function unstick(R, b, o, dt) {
  // (a big pile can go on trembling for ever: once it's hardly moved for two seconds, that's where it lies)
  o.slow = o.slowB === b && b.sleepState !== CANNON.Body.SLEEPING && b.velocity.length() < .4 && b.angularVelocity.length() < .7 ? (o.slow || 0) + dt : 0; o.slowB = b; if (o.slow > 2) { o.slow = 0; b.sleep(); return; }
  if (b.sleepState === CANNON.Body.SLEEPING || b.velocity.length() > .7) { o.calm = 0; return; } o.calm = (o.calm || 0) + dt; if (o.calm < .28) return; o.calm = 0; const l = local(R, 'desk', l3.copy(b.position)); let to = null;
  const flat = Math.max(...AX.map(a => Math.abs(lv.copy(a).applyQuaternion(b.quaternion).y))), n = o.nudged || 0;
  if (l.y > TOP + .9 && l.z < -.25 && !o.shelf) to = [rnd() * .2, .7, 1.5]; else for (const c of R.world.contacts) { if (c.bi !== b && c.bj !== b) continue; const u = c.bi === b ? c.bj : c.bi; if ((u.userData || {}).man && !u.userData.down) { to = [(Math.abs(l.x) < .04 ? rnd() : Math.sign(l.x)) * .55, .8, 1.15]; break; } }
  // balanced on a corner, or wedged against the edge of the picture: a shake, until it's lying on one of its sides
  if (!to && !o.plank && flat < .965 && l.y > TOP && n < 4) to = [-l.x * .9 + rnd() * .3, .3 + .04 * n, (.42 - l.z) * .9 + rnd() * .25];
  if (!to) return; const k = 1 + Math.min(3, o.nudged = n + 1) * .12, f = Hall.world(R, 'desk', l3.set(to[0] * k, to[1], to[2] * k)).sub(Hall.world(R, 'desk', V(0, 0, 0))); b.velocity.set(f.x, f.y, f.z); b.angularVelocity.set(rnd() * 4, rnd() * 2, rnd() * 4); b.wakeUp();
}
export function poke(R, t) {   // just a tap: it hops
  if (t.ring) { say(R, 'ding', 1); R.cb.onDesk && R.cb.onDesk('bell'); }
  if (t.state === 'home') { t.hop = { v: 3.6, y: 0, r: rnd() * 2.2 }; if (!t.ring) say(R, t.snd === 'clang' ? 'tock' : t.snd, .3); return; }
  if (t.body) { t.body.wakeUp(); t.body.velocity.set(rnd(), 6, rnd()); t.body.angularVelocity.set(rnd() * 5, rnd() * 5, rnd() * 5); }
}

/* ---------------- the lamp at Home ---------------- */
// It stands there until something hits it. A light knock makes it wobble; anything harder and over it goes
const lampSolid = R => { const t = list(R).find(t => t.kind === 'floorlamp'); for (const b of R.lampBodies || []) b.collisionResponse = !t || t.state === 'home'; };
export function tip(R, t, vel) {
  const sp = Math.hypot(vel.x, vel.z) || 1, dx = vel.x / sp, dz = vel.z / sp, k = Math.min(1, sp / 14); if (t.state === 'loose') { t.body.wakeUp(); t.body.velocity.set(dx * 5 * k, 3 * k, dz * 5 * k); t.body.angularVelocity.set(dz * 3 * k + rnd(), rnd() * 2, -dx * 3 * k + rnd()); return; }
  // (whichever way it was hit it comes down out in the room, clear of the shelves and the stairs)
  if (t.state !== 'home') return; take(R, t); t.sway = null; const f = V(.68 + rnd(-.05, .05), 0, .73).normalize().applyAxisAngle(s3.set(0, 1, 0), Math.PI / 2), g = 1 + 1.6 * k; loosen(R, t, V(f.x * g, .2, f.z * g), V(f.z * g * .8, rnd() * .3, -f.x * g * .8)); t.fall = { x: f.z, z: -f.x, t: 0 }; lampSolid(R); say(R, 'clang', .7); say(R, 'creak', .3); R.cb.onLamp && R.cb.onLamp();
}
function lampTick(R, t, dt) {
  const h = R.tipped; if (h) { R.tipped = null; if (t.state === 'home') { if (h.v > 4.2) tip(R, t, h.vel); else if (h.v > 1.2) { const l = h.vel.clone().applyAxisAngle(s3.set(0, 1, 0), -Math.PI / 2); t.sway = { a: 0, v: clamp(-l.x * .12, -1.1, 1.1) || .5 }; say(R, 'clang', .25); } } }
  // (once it's going, it goes: it never rocks back onto its foot)
  const d = t.fall; if (d && t.state === 'loose') { d.t += dt; if (d.t > 2.5 || l3.set(0, 1, 0).applyQuaternion(t.grp.quaternion).y < .7) t.fall = null; else { t.body.wakeUp(); t.body.angularVelocity.x += d.x * 7 * dt; t.body.angularVelocity.z += d.z * 7 * dt; } }
  const w = t.sway; if (!w || t.state !== 'home') return; w.v += (-34 * w.a - 1.5 * w.v) * dt; w.a += w.v * dt; if (Math.abs(w.a) + Math.abs(w.v) < .004) { t.sway = null; w.a = 0; } R.moved = true; t.grp.quaternion.copy(t.turn).multiply(q4.setFromAxisAngle(s3.set(0, 0, 1), w.a)); t.grp.position.copy(t.at); t.grp.position.x -= Math.sin(w.a) * t.at.y; t.grp.position.y += (Math.cos(w.a) - 1) * t.at.y;
}

/* ---------------- back where it belongs ---------------- */
// what's been thrown out of the window: `R.far` lists it ('book:id', 'top:globe', 'thing:nook/0'), and it stays out there until
// everything is mended (user, Dec 24)
export const keyOf = o => o.info ? 'book:' + o.id : o.key ? 'thing:' + o.key : 'top:' + o.kind;
export function goOut(R, o, quiet) {
  if (o.body) { R.world.removeBody(o.body); if (o.info || o.key || o.kind) o.body = o.cut ? o.body : null; } const g = o.grp || o.mesh; g.visible = false; o.outside = true; o.thru = false; o.fly = null; if (o.cut) { o.body.sleep(); return; }
  if (!o.info && !o.key) { o.gone = true; o.out = false; g.removeFromParent(); } else { o.state = 'loose'; if (o.plate) o.plate.visible = false; } R.far.add(keyOf(o)); if (!quiet) R.cb.onFar && R.cb.onFar([...R.far]);
}
export const putHome = (R, t) => { if (t.state !== 'home') rest(R, t); };
function rest(R, t) { t.outside = t.thru = false; t.grp.visible = true; if (t.body) { R.world.removeBody(t.body); t.body = null; } t.parent.add(t.grp); t.grp.position.copy(t.at); t.grp.quaternion.copy(t.turn); t.grp.scale.setScalar(1); t.state = 'home'; t.back = t.hop = null; if (t.fixed) lampSolid(R); }
const stray = (R, t) => { if (t.rack.ph === 'going') return false; if (!t.body || t.body.position.y < R.floorY - 3) { if (t.grp.parent !== R.scene) R.scene.attach(t.grp); t.grp.position.copy(Hall.world(R, 'desk', V(rnd() * .4, 1.8, .3))); loosen(R, t).collisionFilterMask = SPILT; } return true; };
// (what belongs to a shelf that's in pieces has no home to go to, until he's putting it back together: `mend`)
export function sendHome(R, t, wait = 0, mend) { if (t.state === 'home' || t.state === 'back' || t.outside || !mend && t.rack && t.rack.ph !== 'up' && stray(R, t)) return; t.outside = t.thru = false; t.grp.visible = true; if (t.grp.parent !== R.scene) R.scene.attach(t.grp); if (t.body) { R.world.removeBody(t.body); t.body = null; } t.state = 'back'; t.back = { p: t.grp.position.clone(), q: t.grp.quaternion.clone(), t: -wait }; }
export function tidy(R, which = () => true) { let i = 0; for (const t of list(R)) if (t.state === 'loose' && which(t)) sendHome(R, t, i++ * .06); return i; }
export const out = R => list(R).filter(t => t.state === 'loose' && !t.outside).length;
export function tick(R, dt) {
  // (something at home on his counter that's been woken by what's next to it, but hasn't budged, stays put)
  for (const t of list(R)) {
    if (t.fixed) lampTick(R, t, dt);
    if (t.outside) continue;
    if (t.state === 'loose') { t.grp.position.copy(t.body.position); t.grp.quaternion.copy(t.body.quaternion); if (t.body.position.y < R.floorY - 3 && !t.outside) sendHome(R, t); else if (t.body.sleepState !== CANNON.Body.SLEEPING) R.moved = true; else if (t.area === 'desk' && !t.shelf && !t.tried) { t.tried = true; if (settled(R, t)) rest(R, t); } if (t.body && t.body.sleepState !== CANNON.Body.SLEEPING) t.tried = false; }
    else if (t.state === 'home' && t.area === 'desk' && !t.shelf) { if (!t.body) guard(R, t); else if (t.body.sleepState !== CANNON.Body.SLEEPING) { R.moved = true; if (v3.copy(t.body.position).distanceTo(t.spot) > .018 * K || Math.abs(q4.copy(t.body.quaternion).dot(t.spin)) < .9992) { t.hop = null; R.scene.attach(t.grp); t.state = 'loose'; if (R.time - (R.tossed ?? -9) < 4) R.cb.onDesk && R.cb.onDesk('spilt'); } } hop(R, t, dt); }
    else if (t.state === 'back') { R.moved = true; t.back.t += dt / .6; const k = clamp(t.back.t, 0, 1), e = k * k * (3 - 2 * k); t.parent.updateWorldMatrix(true, false); v3.copy(t.at).applyMatrix4(t.parent.matrixWorld); t.parent.getWorldQuaternion(q4).multiply(t.turn); t.grp.position.lerpVectors(t.back.p, v3, e); t.grp.position.y += Math.sin(k * Math.PI) * 1.6; t.grp.quaternion.slerpQuaternions(t.back.q, q4, e); if (k >= 1) { rest(R, t); say(R, t.soft ? 'thump' : 'tock', .22); } }
    else hop(R, t, dt);
  }
}
function hop(R, t, dt) { const h = t.hop; if (!h) return; R.moved = true; h.v -= G * dt; h.y += h.v * dt; if (h.y <= 0) { if (h.v < -1.4) { h.y = 0; h.v *= -.35; } else { t.hop = null; t.grp.position.copy(t.at); t.grp.quaternion.copy(t.turn); return; } } t.grp.position.copy(t.at); t.grp.position.y += h.y / K; t.grp.quaternion.copy(t.turn).multiply(q4.setFromAxisAngle(s3.set(0, 0, 1), Math.sin(h.y * 2) * h.r * .12)); }
// anything that drops behind his counter gets tossed back over it
export function tossBack(R, body, o, dt) {
  const l = local(R, 'desk', v3.copy(body.position)); if (l.y > TOP - .12 || l.z > .2) { o.lost = 0; return false; } o.lost = (o.lost || 0) + dt; if (o.lost < 1) return false; o.lost = 0;
  body.position.copy(Hall.world(R, 'desk', v3.set(rnd(-.2, .2), .92, .0))); const f = Hall.world(R, 'desk', v3.set(rnd(-.12, .12), 2.55, .62)).sub(Hall.world(R, 'desk', V(0, 0, 0))); body.velocity.set(f.x, 11.2, f.z); body.angularVelocity.set(rnd() * 4, rnd() * 4, rnd() * 4); body.collisionFilterMask = PANE | BACKSTOP; o.pass = .5; body.wakeUp(); say(R, 'whoosh', 1); return true;
}
const TOP = 1.06;
export const local = (R, v, p) => p.sub(R.place[v]).applyAxisAngle(s3.set(0, 1, 0), v === 'nook' ? -Math.PI / 2 : Math.PI / 2).divideScalar(K);

/* ---------------- the solid parts of Home and the Desk ---------------- */
export function solids(R) {
  const asp = R.camera.aspect || .46, id = [R.floorY, R.caseW, asp.toFixed(3)].join(); if (R.solidId === id) return; R.solidId = id; for (const b of R.solidBodies || []) R.world.removeBody(b); for (const t of list(R)) if (t.state === 'home' && t.body) { R.world.removeBody(t.body); t.body = null; } const L = R.solidBodies = [];
  const add = (shape, p, q, group, data) => { const b = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC, material: group === PANE || group === BACKSTOP || group === KERB ? R.paneMat : R.physMat, collisionFilterGroup: group }); b.addShape(shape); b.position.copy(p); if (q) b.quaternion.copy(q); b.userData = data || {}; R.world.addBody(b); L.push(b); return b; };
  const box = (v, x, y, z, w, h, d, data, group = SOLID) => add(new CANNON.Box(new CANNON.Vec3(w / 2 * K, h / 2 * K, d / 2 * K)), Hall.world(R, v, V(x, y, z)), q4.setFromAxisAngle(s3.set(0, 1, 0), Hall.TURN[v]), group, data);
  const post = (v, x, y0, y1, z, r) => box(v, x, (y0 + y1) / 2, z, r * 1.7, y1 - y0, r * 1.7);
  // Home: the wall, the window in it, the seat and sill, the shelves, the lamp and the staircase
  box('nook', 0, 3.1, -.87, 12, 8, .5); box('nook', 0, .96 + 1.375, -.7, 1.62, 2.75, .4, { glass: true }); box('nook', 0, .34, -.25, 2.6, .68, .78); box('nook', 0, .92, -.42, 2.3, .09, .44);
  box('nook', -1.86, 2.4, -.4, 1.56, 4.8, .5); box('nook', 1.86, 2.4, -.4, 1.56, 4.8, .5); R.lampBodies = [box('nook', LX, .9, LZ, .12, 1.75, .12, { lamp: true }), box('nook', LX, 1.95, LZ, .44, .36, .44, { lamp: true })]; lampSolid(R); post('nook', 1.2, 0, 5, .85, .12);
  for (let i = 0; i < 9; i++) { const a = 3.3 + i * .6; box('nook', 1.2 + Math.cos(a) * .33, (i * 2 + 1) * .185, .85 - Math.sin(a) * .33, .4, .06, .4); }
  // (the railing round the outside of the stairs, and the post it starts from)
  for (let t = -.75; t < 13; t += .5) { const a = 3.3 + t * .3, y = Math.max(0, (t + 1) * .185 - .2); box('nook', 1.2 + Math.cos(a) * .575, y + .6, .85 - Math.sin(a) * .575, .17, 1.2, .17); }
  // the Desk: the wall, his shelves, the counter, and him
  box('desk', 0, 3.1, -1.2, 12, 8, .5); R.rackBodies = [-.95, .95].map((x, i) => box('desk', x, 1.7, -.9, 1.36, 3.4, .5, { rack: i }, RACK)); if (R.desk) for (const k of R.desk.racks) k.was = -1; box('desk', 0, TOP / 2, .44, 3.4, TOP, .6);
  R.manBodies = [[.185, V(0, 1.62, .0), 'head'], [.29, V(0, 1.16, -.12), 'body']].map(([r, p, man]) => { const b = add(new CANNON.Sphere(r * K), Hall.world(R, 'desk', p.clone()), null, SOLID, { man }); b.userData.at = p; return b; });   // (these go where he goes: `follow` below)
  // the edges of what you can see, so nothing rolls out of sight
  for (const [v, fov, lim, near, len] of [['nook', 50, 15, 13.6, 40], ['desk', 34, 17, 5, 18]]) {
    const a = Math.min(lim * Math.PI / 180, Math.atan(Math.tan(fov * Math.PI / 360) * asp) * .97), c = R.place[v], out = v === 'nook' ? -1 : 1, wd = v === 'desk' && (R.wide = Math.tan(a)), Y = R.floorY + 14;
    for (const s of [-1, 1]) { const dx = Math.cos(a) * out, dz = Math.sin(a) * s, m = near * .6 + len / 2; add(new CANNON.Box(new CANNON.Vec3(len / 2, 16, .5)), V(dx * m - 0, Y, c.z + dz * m + s * .5), q4.setFromAxisAngle(s3.set(0, 1, 0), Math.atan2(-dz, dx)), PANE); }
    const x = v === 'nook' ? -near : Hall.world(R, 'desk', V(0, 0, .76)).x; add(new CANNON.Box(new CANNON.Vec3(.5, 16, 7)), V(x - out * .5, Y, c.z), null, BACKSTOP); if (v === 'desk') add(new CANNON.Box(new CANNON.Vec3(.5, 16, 11)), V(Hall.world(R, 'desk', V(0, 0, 1.2)).x - .5, Y, c.z), null, KERB);   // (and books that slide off his counter stop just in front of it, out of sight)
  }
}

// he can duck, and he can be knocked down: then there's nothing there to hit
// (`lying`: where his head and his middle are while he's down. Things land on him then, and stay there until he gets up)
export function follow(R, man, up, lying) {
  (R.manBodies || []).forEach((b, i) => { const on = up || !!lying; if (!on && b.collisionFilterGroup || !!b.userData.down !== !!lying) rouse(R, b); b.collisionFilterGroup = on ? SOLID : 0; b.userData.down = !!lying; if (!on) return;
    if (lying) v3.copy(lying[i]); else v3.copy(b.userData.at).add(man); Hall.world(R, 'desk', v3); if (b.position.distanceTo(v3) > .06) { rouse(R, b); b.position.copy(v3); b.aabbNeedsUpdate = true; } });
}

/* ---------------- out of the window ---------------- */
// Anything thrown at the window hard enough goes through it, and lies out in the snow until it's sent for. This looks a
// moment ahead, so it never bounces off glass that's about to break. (Pillows don't break anything.)
const PLANE = -.6, l3 = V(0, 0, 0), lv = V(0, 0, 0);
export function windowPane(R, list, dt) {
  const N = R.nook; if (!N) return;
  for (const o of list) {
    const b = o.body; if (!b || o.held || o.fixed || o.outside || o.state === 'held' || b.sleepState === CANNON.Body.SLEEPING || areaOf(b.position) !== 'nook') continue; const l = local(R, 'nook', l3.copy(b.position));
    if (o.thru) { o.thru += dt; if (l.z < -1.25 || o.thru > 1.6) { goOut(R, o); say(R, 'snow', 1); } continue; }
    lv.copy(b.velocity).applyAxisAngle(s3.set(0, 1, 0), -Math.PI / 2).divideScalar(K); if (lv.z > -.4) continue; const h = o.half || { x: (o.w || .6) / 2, y: (o.h || 1) / 2, z: (o.t || .2) / 2 }, d = [h.x, h.y, h.z].sort((a, b) => a - b), r = d[1] / K, t = (l.z - d[0] / K - PLANE) / -lv.z; if (l.z < PLANE - .1 || t > dt * 1.6 + .03) continue;
    const x = l.x + lv.x * Math.max(0, t), y = l.y + lv.y * Math.max(0, t); if (!N.win.inside(x, y, r * .6)) continue; const open = N.win.open(x, y, r); if (!open && (o.soft || -lv.z < 2.4)) continue;
    if (!open) shatter(R, x, y, r * 1.15, r * 1.3); o.thru = .001; b.collisionFilterMask = 0; b.velocity.scale(.8, b.velocity);
  }
}
export function shatter(R, x, y, r, through, quiet) {
  const n = R.nook.win.hit(x, y, r, through); R.panes = R.nook.win.state(); if (quiet && !n) return 0; R.nook.hit = 1; say(R, n || through ? 'smash' : 'glass', Math.min(1, .5 + n * .1)); R.moved = true; if (n || through) R.cb.onPanes && R.cb.onPanes(R.nook.win.state(), n); return n;
}

/* ---------------- throwing into the room ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hitR = new CANNON.RaycastResult(), A = new CANNON.Vec3(), B = new CANNON.Vec3();
// It goes where your finger was heading: the flick's direction picks a spot, and its speed decides how fast it gets there
export function aim(R, from, x, y, v, mask = SOLID | RACK) {
  const r = R.canvas.getBoundingClientRect(), sp = Math.hypot(v.vx, v.vy), X = clamp(x + v.vx * .13, r.left + 14, r.right - 14), Y = clamp(y + v.vy * .13, r.top + 20, r.bottom);
  ndc.set((X - r.left) / r.width * 2 - 1, -(Y - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, R.camera); const o = ray.ray.origin, d = ray.ray.direction; A.copy(o); B.set(o.x + d.x * 60, o.y + d.y * 60, o.z + d.z * 60);
  hitR.reset(); const hit = R.world.raycastClosest(A, B, { collisionFilterMask: mask, skipBackfaces: true }, hitR) && hitR.hasHit, to = hit ? v3.copy(hitR.hitPointWorld) : v3.copy(o).addScaledVector(d, 30);
  // (most bodies have no userData: the broken bookcase's boards and books don't. Reading it off one stopped the throw dead and
  // left the book hanging where you let go, v75 and before)
  const u = hit && hitR.body.userData || {}; R.aimed = u.rack != null; const D = from.distanceTo(to), T = clamp(D / (14 + sp * .012), u.man || u.rack != null ? .03 : .17, 1.05); return new CANNON.Vec3((to.x - from.x) / T, (to.y - from.y) / T + .5 * G * T, (to.z - from.z) / T);
}
export const spin = (R, s = 1) => { const c = R.camera, a = v3.set(-1, 0, 0).applyQuaternion(c.quaternion).multiplyScalar(2 + s * 5); return new CANNON.Vec3(a.x + rnd() * 2, rnd() * 2.5, a.z + rnd() * 2); };
