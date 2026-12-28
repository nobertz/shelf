// One room: you stand in the middle of it and turn (v56). The bookcase is to the north, Home (the window) to the west and
// the Desk to the east. The bookcase keeps its own units (one unit = one book's height); Home and the Desk are built in
// metres, scaled up to match and turned to face you, standing on the same floor. `R.w` says how much of each view you're
// looking at: normally all of one, and a mixture of two neighbours while you're turning. The camera, lights, fog and
// shadows all follow from it.
import * as THREE from 'three';
import * as BM from './bookmodel.js';
import * as Nook from './nook.js';
import * as Desk from './librarian.js';
import * as Quake from './quake.js';
import { WALL_Z } from './bookcase.js';
import { DARK, woodMat, floorMat, plank, merge, panelling, straight, around, PROFILE, bookRows, sconce } from './room.js';

export const K = 1 / BM.REAL_H;           // units in a metre
export const LINE = ['nook', 'room', 'desk'];   // west, north, east
export const TURN = { nook: Math.PI / 2, desk: -Math.PI / 2, room: 0, hoops: 0 }, UP = new THREE.Vector3(0, 1, 0);
const TALL = 6.2, ROOM_FOV = 44, FAR = 0x0d0704;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = () => new THREE.Vector3();
const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------------- where everything stands ---------------- */
export const wallHeight = R => Math.max(R.caseTop + 5.4, R.floorY + TALL * K);
// Home and the Desk are placed so that you see all three from the same spot (x 0, z PIVOT), so going from one to the next is
// only a turn. Home is seen from further back, so the room is longer that way. Called whenever the bookcase is (re)built:
// more shelves means it stands taller, so the floor is further down
const PIVOT = WALL_Z + Nook.EAST * K, WEST = -(Nook.FROM - Nook.WALL) * K, EAST = (Desk.FROM - Desk.WALL) * K;
export function place(R) {
  const bay = R.caseW / 2 + 4, y = R.floorY, H = TALL * K;
  R.place = { room: V(), nook: V().set(-Nook.FROM * K, y, PIVOT), desk: V().set(Desk.FROM * K, y, PIVOT) };
  R.box = { nook: new THREE.Box3(V().set(WEST, y, WALL_Z), V().set(WEST + 4.2 * K, y + H, PIVOT + 8.6 * K)), room: new THREE.Box3(V().set(-bay, y, WALL_Z), V().set(bay, wallHeight(R), 6)), desk: new THREE.Box3(V().set(EAST - 1.9 * K, y, WALL_Z), V().set(EAST, y + H, PIVOT + 8 * K)) };
  R.box.bank = new THREE.Box3(V().set(WEST, y, WALL_Z), V().set(-bay, y + 5 * K, WALL_Z + .65 * K));
  stand(R, 'nook'); stand(R, 'desk'); shell(R, bay);
}
export function stand(R, v) { const G = R[v] && R[v].G; if (!G) return; G.position.copy(R.place[v]); G.rotation.y = TURN[v]; G.scale.setScalar(K); G.updateMatrixWorld(true); }
// (a bump map is as deep as the thing is big)
// (and what polished things reflect has to turn with them, or they'd catch the light differently)
export function fit(R, v) {
  const done = new Map(), plain = THREE.Material.prototype.onBeforeCompile;
  R[v].G.traverse(o => { let m = o.material; if (!m || Array.isArray(m)) return; if (done.has(m)) { o.material = done.get(m); return; } const was = m;
    if (m.envMap && m.onBeforeCompile !== plain) { m = o.material = m.clone(); m.onBeforeCompile = was.onBeforeCompile; }   // (shared with Hoops)
    if (m.bumpMap) m.bumpScale *= K; if (m.envMap) m.envMapRotation.y = TURN[v]; done.set(was, m); done.set(m, m); });
  stand(R, v);
}
// the floor they share, the rest of the north wall with its long run of old books, and a pilaster either side of the bookcase
let floorM, postM, wallM;
function shell(R, bay) {
  const H = wallHeight(R) - R.floorY, id = bay + '/' + H.toFixed(2);
  if (!R.shell || R.shell.userData.id !== id) {
    if (R.shell) { R.scene.remove(R.shell); R.shell.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    const G = R.shell = new THREE.Group(), x0 = WEST - .1, x1 = EAST + .1, w = x1 - x0, d = PIVOT + 9 * K, z = WALL_Z; G.userData.id = id; R.hallLights = [];
    if (!floorM) { floorM = floorMat(1, 1, 0x453024, .55); postM = woodMat(0x74482f, .5, .4); wallM = woodMat(0x36221a, .62, 0); }
    const add = (g, m, order = 3) => { const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.renderOrder = order; G.add(q); return q; };
    for (const t of [floorM.map, floorM.bumpMap]) t.repeat.set(w / (2 * K), d / (1.4 * K));
    const f = add(new THREE.PlaneGeometry(w, d), floorM); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, 0, z + d / 2);
    const tiers = [[.42, 1.75]]; for (let y = 2.12; y < H - 1.5; y += 2.72) tiers.push([y, Math.min(H - 1, y + 2.5)]);
    const len = -bay - WEST, n = Math.floor((len - 3.4) / (1.56 * K)), W = [panelling(WEST, -bay, 0, H, z, 1, []), panelling(bay, EAST, 0, H, z, Math.max(2, Math.round((EAST - bay) / 1.4)), tiers, 2), straight(PROFILE.base(1.7), bay, EAST, 0, z)];
    if (H > TALL * K + .1) for (const s of [-1, 1]) { const g = panelling(-2 * K, 9 * K, TALL * K - .5, H, 0, 1, []); g.rotateY(s * -Math.PI / 2); g.translate(s < 0 ? WEST - .05 : EAST + .05, 0, PIVOT); W.push(g); }   // (a very tall bookcase needs taller walls all round)
    add(merge(W), wallM);
    const L = []; for (const s of [-1, 1]) { const x = s * bay, a = [plank(1.05, H, .7, 'y', 0, H / 2, 0, .03), plank(1.35, 1.1, .95, 'y', 0, .55, 0, .03), plank(1.45, .16, 1.05, 'x', 0, 1.16, 0, .06), plank(.62, 4.6, .12, 'y', 0, 4.1, .34, .05), plank(1.22, .14, .86, 'x', 0, 7.1, 0, .05), plank(.62, 9, .12, 'y', 0, 12.1, .34, .05), plank(1.3, .2, .95, 'x', 0, 17.2, 0, .07), plank(1.42, .12, 1.05, 'x', 0, 17.4, 0, .05)]; for (const g of a) L.push(g.translate(x, 0, z + .2)); }
    add(merge(L), postM);
    // the old books, in the same shelves as the ones round the window (these are in metres)
    const fr = [], rows = [], B = new THREE.Group(); B.scale.setScalar(K); B.position.set((WEST + 1.6 - bay) / 2 - n * .78 * K, 0, z + .62 * K); G.add(B);
    for (let k = 0; k < n; k++) { const a = k * 1.56 + .04, b = a + 1.48, m = (a + b) / 2; fr.push(plank(1.52, 4.7, .05, 'y', m, 2.35, -.6), plank(.07, 4.6, .44, 'y', a, 2.3, -.36, .01), plank(.07, 4.6, .44, 'y', b, 2.3, -.36, .01), plank(1.56, .3, .45, 'x', m, .15, -.36));
      for (let i = 0; i <= 9; i++) { const y = .3 + i * .475; fr.push(plank(1.46, .035, .42, 'x', m, y, -.37, .008)); if (i < 9) rows.push({ x0: a + .04, x1: b - .04, y: y + .018, z: -.2, h: .44 }); } }
    const cx = n * .78, cw = n * 1.56; for (const g of [around(PROFILE.cornice(.7), cw, .46, 4.5, -.36), around(PROFILE.base(.9), cw, .46, 0, -.36)]) fr.push(g.translate(cx, 0, 0));
    const fm = woodMat(DARK, .45, .5); fm.bumpScale *= K; const q = new THREE.Mesh(merge(fr), fm); q.receiveShadow = true; B.add(q, bookRows(rows, 31)); R.bank = B;
    const c = sconce(R.hallLights, R.tex.glow, 1.45 * K * .24); c.position.set((bay + EAST) / 2, 6.6, z + .03); G.add(c);
    R.scene.add(G);
  }
  R.shell.position.y = R.floorY; R.shell.updateMatrixWorld(true);
}

/* ---------------- moving between them ---------------- */
export const eye = Desk.FROM;      // how far his wall's side of the room is from where you stand
export const only = v => ({ nook: 0, room: 0, desk: 0, hoops: 0, [v]: 1 });
export function jump(R, v) { R.view = v; R.w = only(v); R.pan = null; R.vs = 0; }
const at = w => w.room + 2 * w.desk, split = s => { const w = only('room'); w.nook = clamp(1 - s, 0, 1); w.desk = clamp(s - 1, 0, 1); w.room = 1 - w.nook - w.desk; return w; };
// (if you change your mind halfway, it swings round without a jerk: `v` is how fast it was already turning)
export function start(R, to, ms) { const s0 = at(R.w), s1 = LINE.indexOf(to), far = Math.abs(s1 - s0) > 1.2; ms = ms || (far ? 1230 : 850); R.pan = { s0, s1, t: 0, k: 0, ms, v: (R.vs || 0) * ms, far, off: null }; R.view = to; }
export function step(R, gap) {
  const p = R.pan; if (!p) { R.vs = 0; return; } const dt = Math.min(gap, 100), was = at(R.w); p.t += dt / p.ms; const t = clamp(p.t, 0, 1); p.k = inOut(t);
  const s = clamp(p.s0 + (p.s1 - p.s0) * p.k + p.v * t * Math.pow(1 - t, 3), 0, 2); R.w = split(s); if (dt > 0) R.vs = (s - was) / dt; if (p.t >= 1) { R.w = only(R.view); R.pan = null; R.vs = 0; }
}

/* ---------------- how each part looks: camera, light, fog, shadows ---------------- */
const KEY = { room: [0xffd8a4, 2.5], nook: [0xffdca0, 1.15], hoops: [0xffd8a4, 2.4], desk: [0xffd59a, 2] };
const HEMI = { room: [0x3a1c0c, .72], nook: [0x3a1c0c, .55], hoops: [0x4a2612, .7], desk: [0x2a1408, .62] };
const LAMP = { room: [3.2, 3.2], nook: [7, 1.8], hoops: [3.4, 3.4], desk: [.6, 1.1] };
const FOV = { room: ROOM_FOV, nook: 50, hoops: 58, desk: 34 };
const mk = () => ({ p: V(), t: V(), kp: V(), kt: V(), l: V(), r: V(), sh: [0, 0, 0, 0, 0], fog: [0, 0], box: V(), s: 1, wide: 0 });
const L = { room: mk(), nook: mk(), hoops: mk(), desk: mk() }, tmp = V(), dir = V(), look = V(), colr = new THREE.Color(), frus = new THREE.Frustum(), mat = new THREE.Matrix4();
// a place inside Home or the Desk, in the shared room
export const world = (R, v, p) => p.multiplyScalar(K).applyAxisAngle(UP, TURN[v]).add(R.place[v]);
function lookAtRoom(R, o) {
  const cy = o.p.y - .12, wreck = Quake.wrecked(R) || !!(R.dash && R.dash.area === 'room'); o.s = 1; o.wide = wreck;
  // the light always comes from the same direction, so it (and the shadows) only need moving along now and then
  if (R.keyY == null || Math.abs(cy - R.keyY) > .55) { R.keyY = cy; R.renderer.shadowMap.needsUpdate = true; }
  o.kp.set(-3.2, R.keyY + 4.5, 4.5); o.kt.set(.3, R.keyY - .6, 0); o.l.set(-R.caseW / 2 - .42, cy + 1.2, .75); o.r.set(R.caseW / 2 + .42, cy - .9, .75); o.box.set(6, 7, 4);
  const h = R.visH / 2 + .8; o.sh = [h, -h, -2.8, 2.8, 20]; const e = Math.max(0, o.p.z - R.dist - 1); o.fog = [R.dist + 1.5 + e, R.dist + 14 + e];   // (it doesn't go dark when the view is further back)
  if (wreck) { const f = R.floorY; R.keyY = null; o.kp.set(-4.5, f + 11, 9); o.kt.set(.4, f + 1.5, 3); o.l.set(-2.4, f + 3, 3); o.r.set(2.4, f + 2.6, 5); o.sh = [7, -7, -6, 6, 26]; o.fog = [40, 90]; }
}
const metres = (R, v, o) => { for (const q of [o.kp, o.kt, o.l, o.r]) world(R, v, q); o.sh = o.sh.map(q => q * K); o.fog = o.fog.map(q => q * K); o.s = K; };
// fills in one view. `poses` gives the camera for the ones that aren't worked out here
export function describe(R, v, poses) {
  const o = L[v]; poses[v](o);
  if (v === 'room') lookAtRoom(R, o);
  else if (v === 'nook') { o.kp.set(-1.6, 6.5, -4.5); o.kt.set(.6, 0, 2.2); o.l.copy(R.nook.lampPos); o.r.copy(R.nook.lamp2); if (R.dash && R.dash.area === 'nook') o.r.set(R.dash.x + .2, 1.9, (R.dash.z || 1) + 1.25);   // (a little light on Cornelius)
    o.sh = [5, -3, -4, 4, 22]; o.fog = [7, 24]; o.box.set(5, 5, 6); metres(R, v, o); }
  else if (v === 'desk') { o.kp.set(-1.5, 3.9, 3.4); o.kt.set(0, 1.3, .1); o.l.set(.62, 1.62, .62); o.r.set(-.7, 1.75, -.35); o.sh = [1.3, -1.1, -1.3, 1.3, 12]; o.fog = [7, 24]; o.box.set(3, 3, 2.5); metres(R, v, o); }
  else { const x = R.hoopX; o.kp.set(x - 4, 9, 7); o.kt.set(x, 1.5, 1.5); o.l.set(x - 1.25, 2.75, -1); o.r.set(x + 1.25, 2.75, -1); o.sh = [6, -6, -7, 7, 30]; o.fog = [16, 40]; o.box.set(9, 6, 9); }
  return o;
}
// the view you're (mostly) in, and how settled it is: 1 when you're there, 0 halfway to the next
export function main(R) { let v = R.view, m = -1; for (const k in R.w) if (R.w[k] > m + 1e-6) { m = R.w[k]; v = k; } return { v, c: clamp((m - .5) * 2, 0, 1) }; }
export function apply(R, poses) {
  const cam = R.camera, m = main(R), P = tmp.set(0, 0, 0), pan = R.pan; let fov = 0, near = 0, far = 0, key = 0, hemi = 0, yaw = 0, tip = 0; dir.set(0, 0, 0); R.key.color.setRGB(0, 0, 0); R.hemi.groundColor.setRGB(0, 0, 0);
  // gentle handheld sway for a cinematic feel
  const sx = Math.sin(R.time * .23) * .012, sy = Math.sin(R.time * .31) * .008;
  const face = o => { look.copy(o.t).sub(o.p); o.yaw = Math.atan2(-look.x, -look.z); o.tip = Math.atan2(look.y, Math.hypot(look.x, look.z)); };
  for (const v in R.w) if (R.w[v] || (pan && pan.far && v !== 'hoops')) { const o = describe(R, v, poses); o.p.x += sx; o.p.y += sy; face(o); }
  for (const v in R.w) {
    const a = R.w[v]; if (!a) continue; const o = L[v], over = pan && pan.far && v === 'room';   // (turning right round, you don't look up or down at the shelf on the way past)
    look.copy(o.p); if (over) look.y = (L.nook.p.y + L.desk.p.y) / 2; P.addScaledVector(look, a); yaw += o.yaw * a; tip += (over ? (L.nook.tip + L.desk.tip) / 2 : o.tip) * a;
    fov += FOV[v] * a; near += o.fog[0] * a; far += o.fog[1] * a; key += KEY[v][1] * a; hemi += HEMI[v][1] * a;
    dir.addScaledVector(o.dir = (o.dir || V()).copy(o.kp).sub(o.kt).normalize(), a); const k = KEY[v][0], g = HEMI[v][0]; R.key.color.add(colr.set(k).multiplyScalar(a)); R.hemi.groundColor.add(colr.set(g).multiplyScalar(a));
  }
  // setting off from halfway through another turn: start from what you were looking at
  if (pan) { if (!pan.off) pan.off = R.last3 ? [R.last3[0] - P.y, R.last3[1] - tip] : [0, 0]; P.y += pan.off[0] * (1 - pan.k); tip += pan.off[1] * (1 - pan.k); }
  R.last3 = [P.y, tip];
  // (halfway between two views neither one's lamps are lit, so the light comes more from behind you and fills in)
  const mid = 1 - m.c; dir.x += Math.sin(yaw) * mid * .9; dir.z += Math.cos(yaw) * mid * .9; hemi *= 1 + mid * .55; key *= 1 + mid * .3;
  cam.position.copy(P); cam.rotation.set(tip, yaw, 0, 'YXZ'); if (Math.abs(cam.fov - fov) > 1e-4) { cam.fov = fov; cam.updateProjectionMatrix(); }
  R.scene.fog.near = near; R.scene.fog.far = far; R.hemi.intensity = hemi; R.key.intensity = key;
  // the light swings round as you go. Its shadows and the two lamps belong to one view at a time, so they fade out and in
  const o = L[m.v], q = o.kp.distanceTo(o.kt); R.key.target.position.copy(o.kt); R.key.position.copy(o.kt).addScaledVector(dir.normalize(), q); R.key.target.updateMatrixWorld();
  R.shade.matrixWorld.setPosition(o.kp); R.shade.target.matrixWorld.setPosition(o.kt); R.key.shadow.intensity = m.c;
  R.lampL.position.copy(o.l); R.lampR.position.copy(o.r); R.lampL.distance = 5.5 * o.s; R.lampR.distance = 5 * o.s;
  const id = m.v + o.sh.map(v => v.toFixed(2)).join(); if (R.lit !== id) { R.lit = id; const c = R.key.shadow.camera; [c.top, c.bottom, c.left, c.right, c.far] = o.sh; c.near = o.s; c.updateProjectionMatrix(); R.key.shadow.normalBias = .02 * o.s; R.renderer.shadowMap.needsUpdate = true; }
  const f = .9 + Math.sin(R.time * 7.3) * .04 + Math.sin(R.time * 13.1) * .03 + Math.sin(R.time * 2.1) * .03, k = Math.pow(o.s, 1.6) * m.c, dk = m.v === 'desk';
  R.lampL.intensity = LAMP[m.v][0] * k * (dk ? .91 + .1 * f : f * 1.1); R.lampR.intensity = LAMP[m.v][1] * k * (dk ? 1 : 2.08 - f * 1.1); R.lampR.color.set(dk ? 0xff8a30 : 0xff9a40);
  R.at = m; R.mid = o; R.dustY = TURN[m.v];
}
// only what the camera can see is drawn
export function cull(R) {
  const hall = R.view !== 'hoops'; if (hall) frus.setFromProjectionMatrix(mat.multiplyMatrices(R.camera.projectionMatrix, R.camera.matrixWorldInverse));
  const see = v => hall && frus.intersectsBox(R.box[v]); R.seen = { nook: !!R.nook && see('nook'), room: see('room'), desk: !!R.desk && see('desk') };
  if (R.nook) R.nook.G.visible = R.seen.nook; if (R.desk) R.desk.G.visible = R.seen.desk; R.caseGroup.visible = R.roomGroup.visible = R.seen.room; R.shell.visible = hall; R.bank.visible = see('bank');
}
export function setup(R) {
  R.scene.background.set(FAR); R.scene.fog.color.set(FAR); R.hemi.color.set(0xffe2b8); R.lampL.color.set(0xff9a40);
  const o = () => ({ matrixWorld: new THREE.Matrix4() }); R.shade = { ...o(), target: o() }; const s = R.key.shadow, um = s.updateMatrices; s.updateMatrices = function () { um.call(this, R.shade); };
}
