// Modelling clay: describe a shape as a few soft blobs, and get back one smooth skin over all of them, with colours
// painted on. (The surface is where the blended distance to the blobs is zero, meshed with "surface nets".)
// A blob is ['e', x, y, z, rx, ry, rz] (an egg) or ['c', x1, y1, z1, x2, y2, z2, r1, r2] (a limb that can taper).
// A trailing { k } sets how softly it melts into the rest; { cut: 1 } carves it away instead.
import * as THREE from 'three';

const eggs = (p, x, y, z) => { const a = (x - p[1]) / p[4], b = (y - p[2]) / p[5], c = (z - p[3]) / p[6], k0 = Math.sqrt(a * a + b * b + c * c); if (k0 < 1e-5) return -Math.min(p[4], p[5], p[6]); const d = a / p[4], e = b / p[5], f = c / p[6]; return k0 * (k0 - 1) / Math.sqrt(d * d + e * e + f * f); };
const limbs = (p, x, y, z) => { const bx = p[4] - p[1], by = p[5] - p[2], bz = p[6] - p[3], ax = x - p[1], ay = y - p[2], az = z - p[3]; const t = Math.max(0, Math.min(1, (ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz))); return Math.hypot(ax - bx * t, ay - by * t, az - bz * t) - (p[7] + (p[8] - p[7]) * t); };

// how far a point is from the surface (negative inside)
export function solid(blobs, { k = .02, rough = 0, shag = 0 } = {}) {
  const L = blobs.map(b => { const o = typeof b[b.length - 1] === 'object' ? b[b.length - 1] : {}; return { b, f: b[0] === 'e' ? eggs : limbs, k: o.k || k, cut: o.cut }; });
  return (x, y, z) => {
    let d = 9;
    for (const q of L) { const e = q.f(q.b, x, y, z); if (q.cut) { const h = Math.max(q.k - Math.abs(d + e), 0) / q.k; d = Math.max(d, -e) + h * h * q.k / 4; } else { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k / 4; } }
    // long hair hangs in clumps: ridges running down the coat, deeper the lower they hang
    if (shag) { const a = Math.atan2(x, z * .55), c = Math.sin(a * 17 + z * 55) * .6 + Math.sin(a * 31 - z * 90 + y * 25) * .4; d += shag * (c + .35 * Math.sin(y * 95 + a * 9)) * (.5 + Math.max(0, -y) * 9); }
    return rough ? d + rough * (Math.sin(x * 210 + y * 60) * Math.sin(z * 170 - y * 90) + .6 * Math.sin(x * 390 - z * 330)) : d;
  };
}
export function sculpt(blobs, { k = .02, cell = .006, paint, rough = 0, shag = 0 } = {}) {
  const L = blobs.map(b => ({ b, cut: typeof b[b.length - 1] === 'object' && b[b.length - 1].cut })), field = solid(blobs, { k, rough, shag });
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const { b, cut } of L) { if (cut) continue; for (let a = 0; a < 3; a++) { if (b[0] === 'e') { lo[a] = Math.min(lo[a], b[1 + a] - b[4 + a]); hi[a] = Math.max(hi[a], b[1 + a] + b[4 + a]); } else { const r = Math.max(b[7], b[8]); lo[a] = Math.min(lo[a], b[1 + a] - r, b[4 + a] - r); hi[a] = Math.max(hi[a], b[1 + a] + r, b[4 + a] + r); } } }
  for (let a = 0; a < 3; a++) { lo[a] -= cell * 2 + k * .3; hi[a] += cell * 2 + k * .3; }
  const n = [0, 1, 2].map(a => Math.ceil((hi[a] - lo[a]) / cell) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), at = (i, j, l) => i + nx * (j + ny * l);
  for (let l = 0; l < nz; l++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[at(i, j, l)] = field(lo[0] + i * cell, lo[1] + j * cell, lo[2] + l * cell);
  const pos = [], idx = [], id = new Int32Array(nx * ny * nz).fill(-1);
  const E = [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]];
  for (let l = 0; l < nz - 1; l++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let c = 0, X = 0, Y = 0, Z = 0;
    for (const e of E) { const a = V[at(i + e[0], j + e[1], l + e[2])], b = V[at(i + e[3], j + e[4], l + e[5])]; if ((a < 0) === (b < 0)) continue; const t = a / (a - b); c++; X += e[0] + (e[3] - e[0]) * t; Y += e[1] + (e[4] - e[1]) * t; Z += e[2] + (e[5] - e[2]) * t; }
    if (c) { id[at(i, j, l)] = pos.length / 3; pos.push(lo[0] + (i + X / c) * cell, lo[1] + (j + Y / c) * cell, lo[2] + (l + Z / c) * cell); }
  }
  const quad = (a, b, c, d, flip) => { if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let l = 1; l < nz - 1; l++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = V[at(i, j, l)] < 0;
    if (s !== V[at(i + 1, j, l)] < 0) quad(id[at(i, j - 1, l - 1)], id[at(i, j, l - 1)], id[at(i, j, l)], id[at(i, j - 1, l)], !s);
    if (s !== V[at(i, j + 1, l)] < 0) quad(id[at(i - 1, j, l - 1)], id[at(i - 1, j, l)], id[at(i, j, l)], id[at(i, j, l - 1)], !s);
    if (s !== V[at(i, j, l + 1)] < 0) quad(id[at(i - 1, j - 1, l)], id[at(i, j - 1, l)], id[at(i, j, l)], id[at(i - 1, j, l)], !s);
  }
  const m = pos.length / 3, N = new Float32Array(m * 3), C = new Float32Array(m * 3), U = new Float32Array(m * 2), e = cell * .6;
  for (let v = 0; v < m; v++) {
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
    let a = field(x + e, y, z) - field(x - e, y, z), b = field(x, y + e, z) - field(x, y - e, z), c = field(x, y, z + e) - field(x, y, z - e); const q = Math.hypot(a, b, c) || 1; a /= q; b /= q; c /= q;
    N.set([a, b, c], v * 3); U.set([z * 7 + y * 2, Math.atan2(x, y) * 1.1], v * 2);
    const w = paint ? paint(x, y, z, a, b, c) : [1, 1, 1]; C.set(w, v * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(idx);
  return g;
}
