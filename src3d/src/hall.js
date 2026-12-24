// One room (v55): Home, the bookcase and the Desk stand side by side along one wall, at one scale, and the camera moves
// between them. The bookcase keeps its own units (one unit = one book's height); Home and the Desk are built in metres and
// scaled up to match, standing on the same floor. `R.w` says how much of each view you're looking from: normally all of
// one, and a mixture of two while the camera is on its way. Everything here (camera, lights, fog, shadows) follows from it.
import * as THREE from 'three';
import * as BM from './bookmodel.js';
import * as Nook from './nook.js';
import * as Desk from './librarian.js';
import * as Quake from './quake.js';
import { WALL_Z } from './bookcase.js';
import { woodMat, floorMat, plank, merge, panelling } from './room.js';

export const K = 1 / BM.REAL_H;           // units in a metre
export const LINE = ['nook', 'room', 'desk'];   // in the order they stand, left to right
const TALL = 6.2, ROOM_FOV = 44, FAR = 0x0d0704;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = () => new THREE.Vector3();
const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out3 = t => 1 - Math.pow(1 - t, 3);

/* ---------------- where everything stands ---------------- */
export const wallHeight = R => Math.max(R.caseTop + 5.4, R.floorY + TALL * K);
// called whenever the bookcase is (re)built: more shelves means it stands taller, so the floor is further down
export function place(R) {
  const bay = R.caseW / 2 + 4, y = R.floorY;
  R.place = { room: V(), nook: V().set(-(bay + Nook.EAST * K), y, WALL_Z - Nook.WALL * K), desk: V().set(bay + Desk.WEST * K, y, WALL_Z - Desk.WALL * K) };
  R.box = { nook: new THREE.Box3(V().set(R.place.nook.x - 8 * K, y, WALL_Z), V().set(-bay, y + TALL * K, WALL_Z + 4.2 * K)), room: new THREE.Box3(V().set(-bay, y, WALL_Z), V().set(bay, wallHeight(R), 6)), desk: new THREE.Box3(V().set(bay, y, WALL_Z), V().set(R.place.desk.x + 8 * K, y + TALL * K, WALL_Z + 1.9 * K)) };
  stand(R, 'nook'); stand(R, 'desk'); shell(R, bay);
}
export function stand(R, v) { const G = R[v] && R[v].G; if (!G) return; G.position.copy(R.place[v]); G.scale.setScalar(K); G.updateMatrixWorld(true); }
// (a bump map is as deep as the thing is big)
export function fit(R, v) { const done = new Set(); R[v].G.traverse(o => { const m = o.material; if (m && m.bumpMap && !done.has(m)) { done.add(m); m.bumpScale *= K; } }); stand(R, v); }
// the floor they share, and a pilaster where one part of the wall meets the next
let floorM, postM, wallM;
function shell(R, bay) {
  if (R.shell) { R.scene.remove(R.shell); R.shell.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const G = R.shell = new THREE.Group(), x0 = R.place.nook.x - 8.6 * K, x1 = R.place.desk.x + 8.6 * K, w = x1 - x0, d = 11 * K, H = wallHeight(R) - R.floorY;
  if (!floorM) { floorM = floorMat(1, 1, 0x453024, .55); postM = woodMat(0x74482f, .5, .4); wallM = woodMat(0x36221a, .62, 0); }
  for (const t of [floorM.map, floorM.bumpMap]) t.repeat.set(w / (2 * K), d / (1.4 * K));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorM); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, R.floorY, WALL_Z + d / 2); f.receiveShadow = true; f.renderOrder = 3; G.add(f);
  // a very tall bookcase needs a taller wall than Home and the Desk have
  if (H > TALL * K + .1) { const q = new THREE.Mesh(panelling(x0, x1, R.floorY + TALL * K - .5, R.floorY + H, WALL_Z - .05, 1, []), wallM); q.renderOrder = 4; G.add(q); }
  const L = []; for (const s of [-1, 1]) { const x = s * bay, z = WALL_Z + .2, a = [plank(1.05, H, .7, 'y', 0, H / 2, 0, .03), plank(1.35, 1.1, .95, 'y', 0, .55, 0, .03), plank(1.45, .16, 1.05, 'x', 0, 1.16, 0, .06), plank(.62, 4.6, .12, 'y', 0, 4.1, .34, .05), plank(1.22, .14, .86, 'x', 0, 7.1, 0, .05), plank(.62, 9, .12, 'y', 0, 12.1, .34, .05), plank(1.3, .2, .95, 'x', 0, 17.2, 0, .07), plank(1.42, .12, 1.05, 'x', 0, 17.4, 0, .05)]; for (const g of a) L.push(g.translate(x, R.floorY, z)); }
  const p = new THREE.Mesh(merge(L), postM); p.receiveShadow = true; p.renderOrder = 3; G.add(p); R.scene.add(G);
}

/* ---------------- moving between them ---------------- */
export const only = v => ({ nook: 0, room: 0, desk: 0, hoops: 0, [v]: 1 });
export function jump(R, v) { R.view = v; R.w = only(v); R.pan = R.slide = null; R.nudge = 0; }
export function start(R, to, ms = 800, out) { R.pan = { from: R.w, to, t: 0, ms, e: out ? out3 : inOut }; R.view = to; R.slide = null; }
export function step(R, gap) {
  const p = R.pan; if (p) { p.t += Math.min(gap, 100) / p.ms; const k = p.e(clamp(p.t, 0, 1)); R.w = only(p.to); for (const v in R.w) R.w[v] = p.from[v] + (R.w[v] - p.from[v]) * k; if (p.t >= 1) { R.w = only(p.to); R.pan = null; } }
  if (!R.slide && R.nudge) { R.nudge *= Math.exp(-gap / 90); if (Math.abs(R.nudge) < .002) R.nudge = 0; }
}
// your finger is moving the camera: k of the way to the next one along (-1 to 1)
export function drag(R, k, ready) {
  if (R.pan || !LINE.includes(R.view)) return; const to = LINE[LINE.indexOf(R.view) + Math.sign(k)]; R.slide = { k };
  if (!to || !ready(to)) { R.w = only(R.view); R.nudge = Math.sign(k) * .16 * (1 - Math.exp(-Math.abs(k) * 2.2)); return; }
  R.nudge = 0; const a = clamp(Math.abs(k), 0, .96); R.w = only(R.view); R.w[R.view] = 1 - a; R.w[to] = a;
}

/* ---------------- how each part looks: camera, light, fog, shadows ---------------- */
const KEY = { room: [0xffd8a4, 2.5], nook: [0xffdca0, 1.15], hoops: [0xffd8a4, 2.4], desk: [0xffd59a, 2] };
const HEMI = { room: [0x3a1c0c, .72], nook: [0x3a1c0c, .55], hoops: [0x4a2612, .7], desk: [0x2a1408, .62] };
const LAMP = { room: [3.2, 3.2], nook: [7, 1.8], hoops: [3.4, 3.4], desk: [.6, 1.1] };
const FOV = { room: ROOM_FOV, nook: 50, hoops: 58, desk: 34 };
const mk = () => ({ p: V(), t: V(), kp: V(), kt: V(), l: V(), r: V(), sh: [0, 0, 0, 0, 0], fog: [0, 0], box: V(), s: 1, wide: 0 });
const L = { room: mk(), nook: mk(), hoops: mk(), desk: mk() }, tmp = V(), dir = V(), look = V(), colr = new THREE.Color(), frus = new THREE.Frustum(), mat = new THREE.Matrix4();
// a place inside Home or the Desk, in the shared room
export const world = (R, v, p) => p.multiplyScalar(K).add(R.place[v]);
function lookAtRoom(R, o) {
  const cy = o.p.y - .12, wreck = Quake.wrecked(R); o.s = 1; o.wide = wreck;
  // the light always comes from the same direction, so it (and the shadows) only need moving along now and then
  if (R.keyY == null || Math.abs(cy - R.keyY) > .55) { R.keyY = cy; R.renderer.shadowMap.needsUpdate = true; }
  o.kp.set(-3.2, R.keyY + 4.5, 4.5); o.kt.set(.3, R.keyY - .6, 0); o.l.set(-R.caseW / 2 - .42, cy + 1.2, .75); o.r.set(R.caseW / 2 + .42, cy - .9, .75); o.box.set(6, 7, 4);
  const h = R.visH / 2 + .8; o.sh = [h, -h, -2.8, 2.8, 20]; o.fog = [R.dist + 1.5, R.dist + 14];
  if (wreck) { const f = R.floorY; R.keyY = null; o.kp.set(-4.5, f + 11, 9); o.kt.set(.4, f + 1.5, 3); o.l.set(-2.4, f + 3, 3); o.r.set(2.4, f + 2.6, 5); o.sh = [7, -7, -6, 6, 26]; o.fog = [40, 90]; }
}
const metres = (R, v, o) => { for (const q of [o.kp, o.kt, o.l, o.r]) world(R, v, q); o.sh = o.sh.map(q => q * K); o.fog = o.fog.map(q => q * K); o.s = K; };
// fills in one view. `poses` gives the camera for the ones that aren't worked out here
export function describe(R, v, poses) {
  const o = L[v]; poses[v](o);
  if (v === 'room') lookAtRoom(R, o);
  else if (v === 'nook') { o.kp.set(-1.6, 6.5, -4.5); o.kt.set(.6, 0, 2.2); o.l.copy(R.nook.lampPos); o.r.copy(R.nook.lamp2); o.sh = [5, -3, -4, 4, 22]; o.fog = [7, 24]; o.box.set(5, 5, 6); metres(R, v, o); }
  else if (v === 'desk') { o.kp.set(-1.5, 3.9, 3.4); o.kt.set(0, 1.3, .1); o.l.set(.62, 1.62, .62); o.r.set(-.7, 1.75, -.35); o.sh = [1.3, -1.1, -1.3, 1.3, 12]; o.fog = [7, 24]; o.box.set(3, 3, 2.5); metres(R, v, o); }
  else { const x = R.hoopX; o.kp.set(x - 4, 9, 7); o.kt.set(x, 1.5, 1.5); o.l.set(x - 1.25, 2.75, -1); o.r.set(x + 1.25, 2.75, -1); o.sh = [6, -6, -7, 7, 30]; o.fog = [16, 40]; o.box.set(9, 6, 9); }
  return o;
}
// the view you're (mostly) in, and how settled it is: 1 when you're there, 0 halfway to the next
export function main(R) { let v = R.view, m = -1; for (const k in R.w) if (R.w[k] > m + 1e-6) { m = R.w[k]; v = k; } return { v, c: clamp((m - .5) * 2, 0, 1) }; }
export function apply(R, poses) {
  const cam = R.camera, m = main(R), P = tmp.set(0, 0, 0), T = look.set(0, 0, 0); let fov = 0, near = 0, far = 0, key = 0, hemi = 0; dir.set(0, 0, 0); R.key.color.setRGB(0, 0, 0); R.hemi.groundColor.setRGB(0, 0, 0);
  for (const v in R.w) {
    const a = R.w[v]; if (!a) continue; const o = describe(R, v, poses);
    P.addScaledVector(o.p, a); T.addScaledVector(o.t, a); fov += FOV[v] * a; near += o.fog[0] * a; far += o.fog[1] * a; key += KEY[v][1] * a; hemi += HEMI[v][1] * a;
    dir.addScaledVector(o.dir = (o.dir || V()).copy(o.kp).sub(o.kt).normalize(), a); const k = KEY[v][0], g = HEMI[v][0]; R.key.color.add(colr.set(k).multiplyScalar(a)); R.hemi.groundColor.add(colr.set(g).multiplyScalar(a));
  }
  // (halfway between two views neither one's lamps are lit, so the light comes more from the front and fills in)
  const mid = 1 - m.c; dir.z += mid * .9; hemi *= 1 + mid * .55; key *= 1 + mid * .3;
  if (R.nudge) { const d = R.nudge * 2 * P.distanceTo(T) * Math.tan(fov * Math.PI / 360) * cam.aspect; P.x += d; T.x += d; }
  cam.position.copy(P); if (Math.abs(cam.fov - fov) > 1e-4) { cam.fov = fov; cam.updateProjectionMatrix(); }
  R.scene.fog.near = near; R.scene.fog.far = far; R.hemi.intensity = hemi; R.key.intensity = key;
  // the light swings round as you go. Its shadows and the two lamps belong to one view at a time, so they fade out and in
  const o = L[m.v], q = o.kp.distanceTo(o.kt); R.key.target.position.copy(o.kt); R.key.position.copy(o.kt).addScaledVector(dir.normalize(), q); R.key.target.updateMatrixWorld();
  R.shade.matrixWorld.setPosition(o.kp); R.shade.target.matrixWorld.setPosition(o.kt); R.key.shadow.intensity = m.c;
  R.lampL.position.copy(o.l); R.lampR.position.copy(o.r); R.lampL.distance = 5.5 * o.s; R.lampR.distance = 5 * o.s;
  const id = m.v + o.sh.map(v => v.toFixed(2)).join(); if (R.lit !== id) { R.lit = id; const c = R.key.shadow.camera; [c.top, c.bottom, c.left, c.right, c.far] = o.sh; c.near = o.s; c.updateProjectionMatrix(); R.key.shadow.normalBias = .02 * o.s; R.renderer.shadowMap.needsUpdate = true; }
  const f = .9 + Math.sin(R.time * 7.3) * .04 + Math.sin(R.time * 13.1) * .03 + Math.sin(R.time * 2.1) * .03, k = Math.pow(o.s, 1.6) * m.c, dk = m.v === 'desk';
  R.lampL.intensity = LAMP[m.v][0] * k * (dk ? .91 + .1 * f : f * 1.1); R.lampR.intensity = LAMP[m.v][1] * k * (dk ? 1 : 2.08 - f * 1.1); R.lampR.color.set(dk ? 0xff8a30 : 0xff9a40);
  R.at = m; R.mid = o; return T;
}
// only what the camera can see is drawn
export function cull(R) {
  const hall = R.view !== 'hoops'; if (hall) frus.setFromProjectionMatrix(mat.multiplyMatrices(R.camera.projectionMatrix, R.camera.matrixWorldInverse));
  const see = v => hall && frus.intersectsBox(R.box[v]); R.seen = { nook: !!R.nook && see('nook'), room: see('room'), desk: !!R.desk && see('desk') };
  if (R.nook) R.nook.G.visible = R.seen.nook; if (R.desk) R.desk.G.visible = R.seen.desk; R.caseGroup.visible = R.roomGroup.visible = R.seen.room; R.shell.visible = hall;
}
export function setup(R) {
  R.scene.background.set(FAR); R.scene.fog.color.set(FAR); R.hemi.color.set(0xffe2b8); R.lampL.color.set(0xff9a40);
  const o = () => ({ matrixWorld: new THREE.Matrix4() }); R.shade = { ...o(), target: o() }; const s = R.key.shadow, um = s.updateMatrices; s.updateMatrices = function () { um.call(this, R.shade); };
}
