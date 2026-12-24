// Book basketball: a hoop in another corner of the library.
// Physics here runs in its own world, in meters (1 unit = 1 m).
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import * as BM from './bookmodel.js';
import { GREEN, WALNUT, CREAM, woodMat, floorMat, paint, plank, merge, wainscot, washMat } from './room.js';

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
function backboardTex() {
  return canvasTex(732, 428, (g, w, h) => {
    g.fillStyle = '#f3ebda'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2f4a3d'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    g.lineWidth = 11; g.strokeRect(w / 2 - 122, h - 212, 244, 180);
    g.fillStyle = '#2f4a3d'; g.font = 'italic 600 42px Georgia, serif'; g.textAlign = 'center'; g.fillText('Ex Libris', w / 2, 104);
  });
}
// the court's paint: a green key, and lines
function courtTex() {
  return canvasTex(1536, 1536, (g, w, h) => {
    g.clearRect(0, 0, w, h); const px = w / 16; // 16 m square, rim at (8, 1.6) m from top-left
    const X = m => w / 2 + m * px, Z = m => 1.6 * px + m * px;
    g.fillStyle = '#48695a'; g.fillRect(X(-2.45), Z(-1.6), 4.9 * px, 5.8 * px);
    g.strokeStyle = '#f7efdf'; g.lineWidth = 5.5;
    g.beginPath(); g.moveTo(X(-6.7), Z(-1.6)); g.lineTo(X(-6.7), Z(0)); g.arc(X(0), Z(0), 6.7 * px, Math.PI, 0, true); g.lineTo(X(6.7), Z(-1.6)); g.stroke();   // three-point line
    g.strokeRect(X(-2.45), Z(-1.6), 4.9 * px, 5.8 * px);                                          // key
    g.beginPath(); g.arc(X(0), Z(4.2), 1.8 * px, 0, Math.PI * 2); g.stroke();                    // free-throw circle
    g.beginPath(); g.arc(X(0), Z(0), 1.25 * px, 0, Math.PI); g.stroke();
    g.beginPath(); g.moveTo(X(-8), Z(12.4)); g.lineTo(X(8), Z(12.4)); g.stroke();                 // half court
    g.beginPath(); g.arc(X(0), Z(12.4), 1.8 * px, 0, Math.PI * 2); g.stroke();
  });
}
// a tidy wall of books, seen from across the room
function spinesTex() {
  return canvasTex(512, 1024, (g, w, h) => {
    g.fillStyle = '#26332c'; g.fillRect(0, 0, w, h); let sd = 9; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const rows = 7, rh = h / rows, cols = ['#a4553a', '#d8c7a0', '#56766a', '#c99a4e', '#41596a', '#e6dcc6', '#7b3f36', '#8a9a7c', '#33463d'];
    for (let r = 0; r < rows; r++) {
      const by = (r + 1) * rh - 13; let x = 10;
      while (x < w - 34) {
        const c = cols[rnd() * cols.length | 0], n = 1 + (rnd() * 4 | 0), bw = 13 + rnd() * 17, bh = rh * (.58 + rnd() * .22);
        for (let k = 0; k < n && x < w - 34; k++) { g.fillStyle = c; g.fillRect(x, by - bh, bw - 1.5, bh); g.fillStyle = 'rgba(255,245,220,.28)'; g.fillRect(x + 3, by - bh + 12, bw - 8, 3); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + bw - 5, by - bh, 3.5, bh); x += bw; }
        if (rnd() < .16) x += 26 + rnd() * 40;
      }
      g.fillStyle = '#8b6243'; g.fillRect(0, by, w, 13); g.fillStyle = 'rgba(255,235,200,.2)'; g.fillRect(0, by, w, 2);
      const gr = g.createLinearGradient(0, by - rh + 13, 0, by); gr.addColorStop(0, 'rgba(8,14,11,.5)'); gr.addColorStop(.35, 'rgba(8,14,11,0)'); g.fillStyle = gr; g.fillRect(0, by - rh + 13, w, rh - 13);
    }
  });
}

export function createHoop(R, helpers) {
  const { dotTex } = helpers;
  const H = new THREE.Group(); H.position.set(HX, 0, 0); R.scene.add(H);
  // floor and its paint
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 20), floorMat(4, 5, 0xd2a873, .34));
  floor.rotation.x = -Math.PI / 2; floor.position.z = 8.4; floor.receiveShadow = true; H.add(floor);
  const lines = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshStandardMaterial({ map: courtTex(), transparent: true, roughness: .4 }));
  lines.rotation.x = -Math.PI / 2; lines.position.set(0, .004, 6.4); lines.receiveShadow = true; H.add(lines);
  // painted walls with panelling
  const pt = paint(GREEN), trim = paint(0x46604f, .7), put = (g, m, x = 0, y = 0, z = 0, ry = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.rotation.y = ry; q.receiveShadow = true; H.add(q); return q; };
  put(new THREE.PlaneGeometry(14, 9), pt, 0, 4.5, -1.6); put(wainscot(-7, 7, 0, 1.25, -1.6, 12), trim);
  for (const sx of [-1, 1]) { put(new THREE.PlaneGeometry(20, 9), pt, sx * 7, 4.5, 8.4, -sx * Math.PI / 2); put(wainscot(-10, 10, 0, 1.25, 0, 16), trim, sx * 7, 0, 8.4, -sx * Math.PI / 2); }
  // evening light through a tall window behind you, lying across the wall, and a lamp over the hoop
  const beam = put(new THREE.PlaneGeometry(5.6, 6), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 u; void main(){ vec2 p = u; p.x -= (p.y - .5) * .42; vec2 q = (p - vec2(.27, .12)) / vec2(.46, .76); float s = .012 + .02 * (1. - u.y); vec2 e = smoothstep(vec2(-s), vec2(s), q) * smoothstep(vec2(1. + s), vec2(1. - s), q); vec2 g = abs(fract(q * vec2(3., 4.)) - .5); float bar = smoothstep(.5, .5 - s * 2.4, g.x) * smoothstep(.5, .5 - s * 3., g.y); gl_FragColor = vec4(vec3(1., .74, .46) * e.x * e.y * bar * .16 * (.65 + .35 * u.y), 1.); }` }), .5, 3.5, -1.592); beam.receiveShadow = false;
  // bookcases let into the wall on either side
  const caseM = woodMat(WALNUT, .5), bm = new THREE.MeshStandardMaterial({ map: spinesTex(), roughness: .8 });
  for (const sx of [-1, 1]) {
    const x = sx * 4.1, w = 2.7, h = 4.9; put(new THREE.PlaneGeometry(w, h), bm, x, h / 2 + .1, -1.42);
    const f = put(merge([plank(.12, h + .1, .34, 'y', -w / 2, h / 2 + .05, 0), plank(.12, h + .1, .34, 'y', w / 2, h / 2 + .05, 0), plank(w + .3, .16, .42, 'x', 0, h + .16, 0), plank(w + .16, .2, .38, 'x', 0, .1, 0)]), caseM, x, 0, -1.42); f.castShadow = true;
  }
  // pole, arm, backboard, rim
  const metal = new THREE.MeshStandardMaterial({ color: 0x34453c, metalness: .2, roughness: .5 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xe0642c, metalness: .1, roughness: .4, emissive: 0x3a1604 });
  // it hangs off the wall on two arms
  const arm = new THREE.Mesh(merge([...[-.5, .5].flatMap(x => [plank(.07, .07, 1.2, 'z', x, 3.62, -1), plank(.07, .07, 1.2, 'z', x, 3.16, -1), plank(.16, .8, .05, 'y', x, 3.4, -1.575)])]), metal); arm.castShadow = true; H.add(arm);
  const bb = new THREE.Mesh(new THREE.BoxGeometry(1.83, 1.07, .05), [metal, metal, metal, metal, new THREE.MeshStandardMaterial({ map: backboardTex(), roughness: .5 }), metal]);
  bb.position.set(0, 2.9 + .535, -.405); bb.castShadow = true; bb.receiveShadow = true; H.add(bb);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, .011, 10, 40), brass); rim.rotation.x = Math.PI / 2; rim.position.set(0, RIM_Y, 0); H.add(rim);
  const brk = new THREE.Mesh(new THREE.BoxGeometry(.1, .05, .16), brass); brk.position.set(0, RIM_Y - .02, -.3); H.add(brk);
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
  const net = new THREE.LineSegments(netGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .92 }));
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
    R, H, world, mat: m, acc: 0, net, rim, shots: [], ready: null, readyIdx: 0, spot: 1, score: 0, streak: 0, best: 0, made: 0, att: 0,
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
  if (S.flash > 0) { S.flash = Math.max(0, S.flash - dt * 1.5); S.rim.material.emissive.setRGB(.04 + S.flash * .9, .008 + S.flash * .5, .001 + S.flash * .1); }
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
