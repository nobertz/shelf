// Cornelius's hammer (v60). Take it from his counter and it stays in your hand, wherever you turn, until you throw it or
// put it back: tap to swing it at something, hold to swing harder, flick to throw it. It's the only thing that can bring
// the bookcase down (user, Dec 24). `R.tool` is what you're holding: {t (see props.js), ...}.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = t => t * t * (3 - 2 * t);
export const HALF = [.064, .165, .02];
const TOPH = .128;       // from its middle to the middle of the head, in metres
const FULL = 1.1;        // seconds to wind up all the way
let H;
export function init(h) { H = h; }

// in metres: the handle runs up y, the face of the head points along +x and the claw along -x
export function hammerModel() {
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: 0x8f969e, metalness: .82, roughness: .34, emissive: 0x16181b }), oak = new THREE.MeshStandardMaterial({ color: 0x9c6231, roughness: .55 }), wrap = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: .9 }), brass = new THREE.MeshStandardMaterial({ color: 0xd9a64a, metalness: .85, roughness: .3, emissive: 0x2a1604 });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const pr = [[0, -.165], [.0125, -.163], [.0155, -.155], [.015, -.12], [.0128, -.07], [.0112, 0], [.0108, .06], [.0115, .11], [.0115, .152], [0, .154]].map(p => new THREE.Vector2(...p)); add(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 20), oak).scale.z = .82;
  add(new THREE.CylinderGeometry(.0158, .0162, .085, 20), wrap, 0, -.112, 0).scale.z = .84; add(new THREE.CylinderGeometry(.0135, .0135, .007, 20), brass, 0, .1, 0);
  const x = (geo, m, px, py = TOPH) => { const o = add(geo, m, px, py, 0); o.rotation.z = -Math.PI / 2; return o; };
  add(new THREE.BoxGeometry(.034, .036, .032), steel, 0, TOPH, 0); x(new THREE.CylinderGeometry(.0125, .0145, .022, 20), steel, .026); x(new THREE.CylinderGeometry(.0195, .0175, .022, 28), steel, .047); x(new THREE.CylinderGeometry(.0178, .0195, .004, 28), steel, .06);
  // the claw: two curved prongs
  for (const s of [-1, 1]) { const c = new THREE.QuadraticBezierCurve3(V(-.012, .004, s * .006), V(-.045, .006, s * .008), V(-.066, -.026, s * .0125)), t = new THREE.TubeGeometry(c, 14, .0082, 8), p = t.attributes.position; for (let i = 0; i < p.count; i++) { const k = clamp((-p.getX(i) - .012) / .054, 0, 1), q = c.getPoint(k); p.setY(i, q.y + (p.getY(i) - q.y) * (1.25 - .8 * k)); p.setZ(i, q.z + (p.getZ(i) - q.z) * (1 - .25 * k)); } t.computeVertexNormals(); add(t, steel, 0, TOPH, 0); }
  return g;
}

/* ---------------- in your hand ---------------- */
export function equip(R, t) {
  if (R.tool && R.tool.t === t) return; H.take(t); R.tool = { t, k: 0, sw: null, wind: null, from: { p: t.grp.position.clone(), q: t.grp.quaternion.clone() } }; navigator.vibrate && navigator.vibrate(8); R.cb.onTool && R.cb.onTool(true); H.wake(1200);
}
export function putBack(R) { const T = R.tool; if (!T) return; R.tool = null; T.t.grp.visible = true; H.home(T.t); R.cb.onTool && R.cb.onTool(false); H.wake(1500); }
export function drop(R) { const T = R.tool; if (T) { R.tool = null; T.t.grp.visible = true; R.cb.onTool && R.cb.onTool(false); } return T && T.t; }
export const busy = R => !!R.tool && !!(R.tool.sw || R.tool.wind || R.tool.k < 1);
export const windUp = (R, x, y) => { const T = R.tool; if (T && !T.sw) T.wind = { t: 0, x, y }; };
export const relax = R => { if (R.tool) R.tool.wind = null; };
// how hard: 1 for a tap, 3 for a full wind-up
export function swing(R, x, y) { const T = R.tool; if (!T || T.sw) return; const p = T.wind ? 1.2 + 1.8 * clamp(T.wind.t / FULL, 0, 1) : 1; T.sw = { t: T.wind ? .13 : 0, x, y, p, hit: false }; T.wind = null; H.wake(1200); }

const C = new THREE.Quaternion(), Q = new THREE.Quaternion(), E = new THREE.Euler(), q2 = new THREE.Quaternion(), hp = V(0, 0, 0), a3 = V(0, 0, 0), b3 = V(0, 0, 0), up = V(0, 0, 0);
const face = (out, tip, yaw, roll) => out.setFromEuler(E.set(tip, 0, roll)).multiply(q2.setFromEuler(E.set(0, yaw, 0)));
export function tick(R, dt) {
  const T = R.tool; if (!T) return; const g = T.t.grp, sc = R.scene; g.visible = R.view !== 'hoops'; if (!g.visible) return; if (g.parent !== sc) sc.attach(g);
  C.copy(R.camera.quaternion); const W = R.canvas.clientWidth, [dx, dy] = H.dock(), len = TOPH * H.K; let tip = .12, yaw = .75, roll = -.3; H.at(dx, dy, a3); face(Q, tip, yaw, roll); Q.premultiply(C); up.set(0, 1, 0).applyQuaternion(Q); a3.addScaledVector(up, -0); const dockHead = hp.copy(a3).addScaledVector(up, len);
  if (T.wind) T.wind.t += dt;
  const s = T.sw; if (s || T.wind) {
    // drawn back over your shoulder, then the head goes to where your finger was
    const o = s || T.wind, w = T.wind ? clamp(T.wind.t / FULL, 0, 1) : clamp((s.p - 1) / 2, 0, 1), up0 = { tip: .75 + .6 * w, yaw: 1.45, roll: -.18 }, dn = { tip: -1.0, yaw: 1.57, roll: -.05 }; let k = T.wind ? sm(clamp(T.wind.t / .2, 0, 1)) : 0, z = 0; H.at(o.x + (dx - o.x) * .45, o.y - 40 - 70 * w, b3);
    if (s) { s.t += dt; const A = .13, B = A + .085; if (s.t < A) k = sm(s.t / A); else if (s.t < B) { k = 1; z = Math.pow((s.t - A) / (B - A), 2); } else { k = 1; z = 1; if (!s.hit) { s.hit = true; H.hit(s.x, s.y, s.p); } const e = sm(clamp((s.t - B - .05) / .3, 0, 1)); k = z = 1 - e; if (e >= 1) { T.sw = null; k = z = 0; } } }
    if (z > 0 && (!s || !s.hit || s.t < .6)) { const h = s && s.hit; H.at(o.x, o.y, a3); if (h) dockHead.lerp(a3, z); else dockHead.lerp(b3, k).lerp(a3, z); const from = h ? { tip, yaw, roll } : up0; tip = from.tip + (dn.tip - from.tip) * z; yaw = from.yaw + (dn.yaw - from.yaw) * z; roll = from.roll + (dn.roll - from.roll) * z; }
    else { dockHead.lerp(b3, k); tip += (up0.tip - tip) * k; yaw += (up0.yaw - yaw) * k; roll += (up0.roll - roll) * k; }
    if (T.wind) { const tr = w * w * .02; tip += (Math.random() - .5) * tr * 3; roll += (Math.random() - .5) * tr * 3; }
    face(Q, tip, yaw, roll); Q.premultiply(C);
  } else { const n = Math.sin(R.time * 1.3) * .02; face(Q, tip + n, yaw, roll + n); Q.premultiply(C); }
  up.set(0, 1, 0).applyQuaternion(Q); a3.copy(dockHead).addScaledVector(up, -len);
  if (T.k < 1) { T.k = Math.min(1, T.k + dt / .35); const e = sm(T.k); g.position.lerpVectors(T.from.p, a3, e); g.quaternion.slerpQuaternions(T.from.q, Q, e); } else { g.position.copy(a3); g.quaternion.copy(Q); } if (busy(R)) R.moved = true;
}
