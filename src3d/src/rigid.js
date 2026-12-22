// A thrown book as a real solid slab: it has corners, weight and spin, so it tumbles about its middle, catches a
// corner when it lands, topples over and slides to a stop. The room says where its surfaces are.
import * as THREE from 'three';

const _x = new THREE.Vector3(), _r = new THREE.Vector3(), _n = new THREE.Vector3(), _t = new THREE.Vector3(), _a = new THREE.Vector3(), _u = new THREE.Vector3(), _j = new THREE.Vector3(), _qi = new THREE.Quaternion(), _dq = new THREE.Quaternion();

// p: centre, q: which way it's turned, half: half its size on each side
export function slab(p, q, half, v, w) {
  const h = half.clone(); h.z = Math.max(h.z, .012);
  const pts = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 1]) pts.push(new THREE.Vector3(x * half.x, y * half.y, z * half.z));
  return { p: p.clone(), q: q.clone(), v: v.clone(), w: w.clone(), half, pts, rad: half.length(), ii: new THREE.Vector3(3 / (h.y * h.y + h.z * h.z), 3 / (h.x * h.x + h.z * h.z), 3 / (h.x * h.x + h.y * h.y)), still: 0, contact: false, hard: 0 };
}
function invI(B, v) { return v.applyQuaternion(_qi.copy(B.q).conjugate()).multiply(B.ii).applyQuaternion(B.q); }
// surfaces(point, hit): call hit(nx, ny, nz, depth, bounce, friction) for everything that point is inside
export function stepSlab(B, dt, surfaces) {
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; B.contact = false; B.hard = 0;
  const hit = (nx, ny, nz, pen, bounce, mu) => {
    _n.set(nx, ny, nz); B.contact = true;
    B.p.addScaledVector(_n, Math.min(pen, .05) * .7);
    _u.copy(B.w).cross(_r).add(B.v); const vn = _u.dot(_n); if (vn >= 0) return;
    B.hard = Math.max(B.hard, -vn);
    // push back along the surface's normal...
    let k = 1 + _a.copy(_r).cross(_n).dot(invI(B, _t.copy(_r).cross(_n)));
    const jn = -(1 + (vn < -.5 ? bounce : 0)) * vn / k; _j.copy(_n).multiplyScalar(jn);
    // ...and drag against the slide, no harder than the friction allows
    _t.copy(_u).addScaledVector(_n, -vn); const vt = _t.length();
    if (vt > 1e-4) { _t.divideScalar(vt); _x.copy(_r).cross(_t); k = 1 + _x.dot(invI(B, _a.copy(_x))); _j.addScaledVector(_t, -Math.min(vt / k, mu * jn)); }
    B.v.add(_j); B.w.add(invI(B, _a.copy(_r).cross(_j)));
  };
  for (let i = 0; i < n; i++) {
    B.v.y -= 9.8 * h; B.p.addScaledVector(B.v, h);
    let s = B.w.length(); if (s > 22) { B.w.multiplyScalar(22 / s); s = 22; }
    if (s > 1e-4) B.q.premultiply(_dq.setFromAxisAngle(_a.copy(B.w).divideScalar(s), s * h)).normalize();
    B.w.multiplyScalar(1 - (B.contact ? 4.5 : .25) * h);
    for (const l of B.pts) { _r.copy(l).applyQuaternion(B.q); _u.copy(B.p).add(_r); surfaces(_u.clone(), hit); }
  }
  B.still = B.contact && B.v.length() < .2 && B.w.length() < 1.2 ? B.still + dt : 0;
  return B;
}
