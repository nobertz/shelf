// Cornelius's hammer. You pick it up, carry it and throw it like anything else (library3d.js), but while it's in your hand
// you can ram it into things: move it back and forth and it strikes at the end of each stroke, as hard as you were going
// (user, Dec 24: not by tapping). It brings the bookcase down far sooner than your knuckles do.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const HALF = [.064, .165, .02];
export const TOPH = .128, GRIP = .1;       // from its middle to the middle of the head, and to where you hold it, in metres

// in metres: the handle runs up y, the face of the head points along +x and the claw along -x
export function hammerModel() {
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: 0x8f969e, metalness: .82, roughness: .34, emissive: 0x16181b }), oak = new THREE.MeshStandardMaterial({ color: 0x9c6231, roughness: .55 }), wrap = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: .9 }), brass = new THREE.MeshStandardMaterial({ color: 0xd9a64a, metalness: .85, roughness: .3, emissive: 0x2a1604 });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const pr = [[0, -.165], [.0125, -.163], [.0155, -.155], [.015, -.12], [.0128, -.07], [.0112, 0], [.0108, .06], [.0115, .11], [.0115, .152], [0, .154]].map(p => new THREE.Vector2(...p)); add(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 20), oak).scale.z = .82;
  add(new THREE.CylinderGeometry(.0158, .0162, .085, 20), wrap, 0, -.112, 0).scale.z = .84; add(new THREE.CylinderGeometry(.0135, .0135, .007, 20), brass, 0, .1, 0);
  const x = (geo, m, px, py = TOPH) => { const o = add(geo, m, px, py, 0); o.rotation.z = -Math.PI / 2; return o; };
  add(new THREE.BoxGeometry(.034, .036, .032), steel, 0, TOPH, 0); x(new THREE.CylinderGeometry(.0125, .0145, .022, 20), steel, .026); x(new THREE.CylinderGeometry(.0195, .0175, .022, 28), steel, .047); x(new THREE.CylinderGeometry(.0178, .0195, .004, 28), steel, .06);
  g.userData.mats = [steel, oak, wrap, brass].map(m => [m, m.emissive.clone()]);
  // the claw: two curved prongs
  for (const s of [-1, 1]) { const c = new THREE.QuadraticBezierCurve3(V(-.012, .004, s * .006), V(-.045, .006, s * .008), V(-.066, -.026, s * .0125)), t = new THREE.TubeGeometry(c, 14, .0082, 8), p = t.attributes.position; for (let i = 0; i < p.count; i++) { const k = clamp((-p.getX(i) - .012) / .054, 0, 1), q = c.getPoint(k); p.setY(i, q.y + (p.getY(i) - q.y) * (1.25 - .8 * k)); p.setZ(i, q.z + (p.getZ(i) - q.z) * (1 - .25 * k)); } t.computeVertexNormals(); add(t, steel, 0, TOPH, 0); }
  return g;
}

// held up against the light at Home it would only be a black shape, so it glows a little (k: 0 to 1)
export function lift(g, k) { g.traverse(o => { const L = o.userData.mats; if (L && o.userData.lit !== k) { o.userData.lit = k; for (const [m, e] of L) m.emissive.copy(m.color).multiplyScalar(k * .42).add(e); } }); }

/* ---------------- in your grip ---------------- */
// Held by the end of the handle and turned at the wrist, like the user's own swing (video, Dec 28): the head leads the way
// you're swinging, round in an arc about your grip (`LEAD`, up to about 70 degrees side to side), so each stroke is a proper
// swing. Lifting it cocks it back toward you and bringing it down tips it forward into the room (`TIP`). It lags for an
// instant as you set off (the wind-up, `GIVE`), snaps through, bounces back off whatever it hits, and stands up again
// when you stop. z: side to side, x: toward you and away
const WRIST = 26, DAMP = .5, LEAD = 1.35, TIP = 1.15, FULL_V = 1100, REST = -.14, FAR = 1.5, GIVE = .3;
const Z = V(0, 0, 1), X = V(1, 0, 0), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), v1 = V(0, 0, 0);
export function swing(R, h, dt, K) {
  const cam = R.camera, W = R.canvas.clientHeight || 800, d = Math.max(1, v1.copy(h.goal).sub(cam.position).length()), arm = (GRIP + TOPH) * K / (2 * d * Math.tan(cam.fov * Math.PI / 360)) * W;   // (the length of it, in screen pixels)
  const s = h.sw = h.sw || { z: REST, x: .1, wz: 0, wx: 0, px: h.sx, py: h.sy, vx: 0, vy: 0 };
  if (dt > 0) {
    const k = 1 - Math.exp(-dt / .03), nx = (h.sx - s.px) / dt, ny = (h.sy - s.py) / dt, ax = (nx - s.vx) * k, ay = (ny - s.vy) * k; s.px = h.sx; s.py = h.sy; s.vx += ax; s.vy += ay;
    const still = !!R.pan, tz = still ? REST : REST - Math.tanh(s.vx / FULL_V) * LEAD, tx = still ? .1 : .1 - Math.tanh(s.vy / FULL_V) * TIP;
    if (!still) { s.wz += ax / arm * GIVE * Math.cos(s.z); s.wx += clamp(ay / arm * GIVE * .6, -9, 9); }   // (the instant's lag as you set off)
    if (h.bounce) { s.wz = -s.wz * .35 - h.bounce.x * 2.2; s.wx += 4 + h.bounce.p * 2.4; h.bounce = null; }   // (off what it hit)
    const n = Math.max(1, Math.ceil(dt / .004)), t = dt / n; for (let i = 0; i < n; i++) { s.wz += (WRIST * WRIST * (tz - s.z) - 2 * WRIST * DAMP * s.wz) * t; s.z += s.wz * t; s.wx += (WRIST * WRIST * .8 * (tx - s.x) - 2 * WRIST * DAMP * s.wx) * t; s.x += s.wx * t; if (Math.abs(s.z) > FAR) { s.z = Math.sign(s.z) * FAR; s.wz *= -.3; } s.x = clamp(s.x, -1.2, .9); }
    if (Math.abs(s.wz) + Math.abs(s.wx) > .02 || Math.abs(s.z - REST) > .01) R.moved = true;
  }
  h.q = (h.q || new THREE.Quaternion()).copy(cam.quaternion).multiply(qa.setFromAxisAngle(Z, s.z)).multiply(qb.setFromAxisAngle(X, s.x)).multiply(h.q0); h.goal.add(v1.set(0, GRIP * K, 0).applyQuaternion(h.q));   // (turning about where your finger is)
}

/* ---------------- ramming ---------------- */
const SLOW = 420, HARD = 2600;      // finger speeds (screen pixels a second): too slow to count, and as hard as it gets
export const force = v => clamp((v - SLOW) / (HARD - SLOW), 0, 1) * 2.4 + .6;
// Called every frame while it's in your hand. h: what's held (its finger is at h.sx, h.sy); head: where its head is on the
// screen. hit(x, y, p, dx, dy) lands a blow; brush(x, y, p, dx, dy) is for whatever it meets on the way
export function ram(h, dt, head, hit, brush) {
  const S = h.ram = h.ram || { x: h.sx, y: h.sy, vx: 0, vy: 0, ux: 0, uy: 0, peak: 0, far: 0, on: false, wait: 0, px: 0, py: 0, met: 0 }; if (dt <= 0) return;
  const k = 1 - Math.exp(-dt / .022), nx = (h.sx - S.x) / dt, ny = (h.sy - S.y) / dt; S.x = h.sx; S.y = h.sy; S.vx += (nx - S.vx) * k; S.vy += (ny - S.vy) * k; S.wait -= dt; S.met -= dt;
  const v = Math.hypot(S.vx, S.vy); if (S.on) {
    const a = S.vx * S.ux + S.vy * S.uy; if (a > S.peak) S.peak = a; if (a > 0) { S.far += a * dt; if (a > S.peak * .55) { S.px = head.x; S.py = head.y; S.ux += (S.vx / (v || 1) - S.ux) * .25; S.uy += (S.vy / (v || 1) - S.uy) * .25; const n = Math.hypot(S.ux, S.uy) || 1; S.ux /= n; S.uy /= n; } }
    if (a < S.peak * .4) { S.on = false; if (S.peak > SLOW * 1.35 && S.far > 26 && S.wait <= 0) { S.wait = .07; const p = force(S.peak); h.bounce = { x: S.ux, p }; hit(S.px, S.py, p, S.ux, S.uy); } }
    else if (v > SLOW * 1.8 && S.met <= 0 && brush(head.x, head.y, force(v), S.ux, S.uy)) S.met = .16;
  }
  if (!S.on && v > SLOW) { S.on = true; S.peak = v; S.far = 0; S.ux = S.vx / v; S.uy = S.vy / v; S.px = head.x; S.py = head.y; }
}
