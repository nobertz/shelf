// The old library's own materials and joinery, shared by the bookcase, Home and Hoops: polished mahogany, parquet, brass,
// carved mouldings, candles and leather books. Everything is lit by candles, so it's all about how surfaces catch light.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeAll, rng } from './foliage.js';

export const MAHOGANY = 0x8a5a3c, DARK = 0x623c26, PANEL = 0x4e3021, BRASS = 0xd9a24a;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------------- textures ---------------- */
function tex(d, w, h, srgb = true) {
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
// smooth noise that repeats every (px, py) cells
function lattice(px, py, seed) {
  const r = rng(seed), g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r();
  return (x, y) => { const x0 = Math.floor(x), y0 = Math.floor(y); let a = x - x0, b = y - y0; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const X = (x0 % px + px) % px, Y = (y0 % py + py) % py, X1 = (X + 1) % px, Y1 = (Y + 1) % py;
    return (g[Y * px + X] * (1 - a) + g[Y * px + X1] * a) * (1 - b) + (g[Y1 * px + X] * (1 - a) + g[Y1 * px + X1] * a) * b; };
}
// mahogany: ribbons of light and dark along x, with fine dark pores
function grainAt(seed) {
  const warp = lattice(3, 5, seed), broad = lattice(2, 14, seed + 1), fine = lattice(6, 128, seed + 2), pore = lattice(24, 256, seed + 3), cloud = lattice(4, 6, seed + 4);
  return (u, v) => {
    const y = v * 11 + (warp(u * 3, v * 5) - .5) * 3, ring = .5 + .5 * Math.sin(y * 6.283), p = pore(u * 24, v * 256);
    return clamp(1.04 - .3 * ring * broad(u * 2, v * 14) - .13 * fine(u * 6, v * 128) - .34 * Math.pow(p, 5) - .2 * cloud(u * 4, v * 6), 0, 1);
  };
}
let _grain, _bump, _parq, _parqB;
const put = (d, i, k, tone) => { d[i] = 255 * clamp(k * tone, 0, 1); d[i + 1] = 255 * clamp(Math.pow(k, 1.35) * tone, 0, 1); d[i + 2] = 255 * clamp(Math.pow(k, 1.65) * tone, 0, 1); d[i + 3] = 255; };
function makeGrain() {
  const N = 512, d = new Uint8Array(N * N * 4), b = new Uint8Array(N * N * 4), f = grainAt(11);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, k = f(x / N, y / N); put(d, i, k, 1); b[i] = b[i + 1] = b[i + 2] = 255 * k; b[i + 3] = 255; }
  _grain = tex(d, N, N); _bump = tex(b, N, N, false);
}
// parquet laid in a herringbone; every block is cut from a different bit of the same wood
function makeParquet() {
  const N = 512, d = new Uint8Array(N * N * 4), b = new Uint8Array(N * N * 4), f = grainAt(23), r = rng(8), tone = Array.from({ length: 64 }, () => .74 + r() * .3), off = Array.from({ length: 64 }, () => r()), U = 8, L = 4, c = N / U / 2;   // blocks 1 wide and 4 long, 16 cells across
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const X = x / c, Y = y / c, ix = Math.floor(X), iy = Math.floor(Y), m = ((ix - iy) % (L * 2) + L * 2) % (L * 2), hor = m < L; let u, v, id;
    if (hor) { u = m + (X - ix); v = Y - iy; id = ((ix - m + 160) * 7 + iy * 13) % 64; } else { const k = ((iy - ix) % (L * 2) + L * 2) % (L * 2) - 1, q = clamp(k, 0, L - 1); u = q + (Y - iy); v = X - ix; id = ((iy - q + 160) * 11 + ix * 5) % 64; }
    let k = f(u / L * .5 + off[id], v * .16 + off[id] * .7) * tone[id]; const e = Math.min(v, 1 - v, u, L - u) * c, gap = e < 1 ? .4 : e < 2 ? .8 : 1; k *= gap;
    const i = (y * N + x) * 4; put(d, i, k, 1); b[i] = b[i + 1] = b[i + 2] = 255 * k; b[i + 3] = 255;
  }
  _parq = tex(d, N, N); _parqB = tex(b, N, N, false);
}
// what polished things reflect: a dark room with candles about
let _env = null;
export function reflections(renderer) {
  if (_env) return _env; const s = new THREE.Scene(), g = new THREE.BoxGeometry(1, 1, 1), add = (c, k, x, y, z, w, h, d) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide })); if (w < 9) m.material.side = THREE.DoubleSide; m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  add(0x4a2814, .55, 0, 0, 0, 12, 8, 12); add(0x2a140a, .7, 0, -3.9, 0, 11, .1, 11); add(0xffb45e, 13, -4, 2.2, 3.6, .9, 1.3, .2); add(0xffb45e, 11, 4.2, 1.2, 3, .7, 1.3, .2); add(0xffe0a8, 5, -1, 3.8, 1, 3, .1, 1.2); add(0xffa050, 6, 0, 1, 5.8, .8, 2.2, .1); add(0x7a4a26, 1.1, 0, .6, -5.8, 6, .3, .1);
  const p = new THREE.PMREMGenerator(renderer); _env = p.fromScene(s, .03).texture; p.dispose(); return _env;
}

/* ---------------- materials ---------------- */
export function woodMat(color = MAHOGANY, rough = .42, env = .55) { if (!_grain) makeGrain(); return new THREE.MeshStandardMaterial({ map: _grain, bumpMap: _bump, bumpScale: .9, color, roughness: rough, ...(env ? { envMap: _env, envMapIntensity: env } : {}) }); }   // (env 0: no reflections, for big plain areas, which is much cheaper)
export function parquetMat(sx, sy, color = 0xa8683c, rough = .32) { if (!_parq) makeParquet(); const a = _parq.clone(), b = _parqB.clone(); a.repeat.set(sx, sy); b.repeat.set(sx, sy); a.needsUpdate = b.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: a, bumpMap: b, bumpScale: 1.2, color, roughness: rough, envMap: _env, envMapIntensity: .5 }); }
export const brassMat = (color = BRASS, rough = .27) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMap: _env, envMapIntensity: 1.25 });
export const cloth = (c, r = .95) => new THREE.MeshStandardMaterial({ color: c, roughness: r });

/* ---------------- joinery ---------------- */
// UVs for a piece of wood: the grain runs along `a` (0 x, 1 y, 2 z) and stays the same size on every piece
let nth = 0;
function grainUV(g, a, dens = .5) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2), o = (nth++ * .37) % 1;
  for (let i = 0; i < p.count; i++) { const P = [p.getX(i), p.getY(i), p.getZ(i)], N = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], c = [0, 1, 2].filter(k => k !== a).sort((s, t) => N[s] - N[t])[0]; uv[i * 2] = P[a] * dens * .5 + o; uv[i * 2 + 1] = P[c] * dens + o * 1.7; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
export function plank(w, h, d, along = 'x', x = 0, y = 0, z = 0, r = .012, seg = 2) {
  const g = grainUV(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), 'xyz'.indexOf(along)); g.translate(x, y, z); return g;
}
// a piece snapped off a longer board: `lo` and `hi` say which of its ends are splintered
export function snapped(w, h, d, along, lo, hi) {
  const a = 'xyz'.indexOf(along), S = [w, h, d], seg = [0, 1, 2].map(k => k === a ? 3 : S[k] > .25 ? 6 : 2), g = new THREE.BoxGeometry(w, h, d, ...seg), p = g.attributes.position, sd = Math.random() * 9;
  for (let i = 0; i < p.count; i++) { const P = [p.getX(i), p.getY(i), p.getZ(i)], end = P[a] / S[a] * 2; if ((end > .99 && hi) || (end < -.99 && lo)) { const q = Math.sin(P[(a + 1) % 3] * 41 + P[(a + 2) % 3] * 67 + sd) * 43.7; P[a] -= Math.sign(end) * (q - Math.floor(q)) * .2; p.setXYZ(i, ...P); } }
  g.computeVertexNormals(); return grainUV(g, a);
}
export const merge = mergeAll;
// Mouldings. A profile is a list of [out, up] points, running from the bottom to the top; a third value marks a sharp corner.
const arc = (cx, cy, r, a0, a1, n = 5) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
export const PROFILE = {
  // a grand cornice: bead, big cove, fillet, half-round on top
  cornice: k => [[0, 0, 1], [.03, 0, 1], ...arc(.03, .022, .02, -90, 90), [.03, .042, 1], ...arc(.165, .05, .125, 180, 90, 8), [.165, .19, 1], [.185, .19, 1], ...arc(.185, .215, .025, -90, 90), [.12, .24, 1], [-.1, .24]].map(([a, b, c]) => [a * k, b * k, c]),
  base: k => [[.07, 0, 1], [.07, .13, 1], ...arc(.05, .15, .02, 0, 90, 4), ...arc(.05, .21, .035, 270, 180, 4), [.015, .24, 1], [0, .24]].map(([a, b, c]) => [a * k, b * k, c]),
};
function strip(rows, along) {   // rows of points → a surface, smooth along the profile except at its sharp corners
  const pos = [], idx = []; let base = 0;
  for (let i = 0; i < rows.length - 1; i++) { const a = rows[i], b = rows[i + 1], w = a.p.length, fresh = i === 0 || a.sharp; if (fresh) { a.p.forEach(q => pos.push(...q)); base = pos.length / 3; } b.p.forEach(q => pos.push(...q)); for (let j = 0; j < w - 1; j++) { const A = base - w + j, B = A + 1, C = base + j, D = C + 1; idx.push(A, B, C, B, D, C); } base = pos.length / 3; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return grainUV(g, along);
}
// a moulding running round the front and both sides of something w wide and d deep
export function around(profile, w, d, y0 = 0, z0 = 0) {
  const side = f => strip(profile.map(([o, y, s]) => ({ sharp: s, p: f(o, y0 + y) })), f.along), W = w / 2, F = z0 + d / 2, B = z0 - d / 2;
  const front = (o, y) => [[-W - o, y, F + o], [W + o, y, F + o]], left = (o, y) => [[-W - o, y, B], [-W - o, y, F + o]], right = (o, y) => [[W + o, y, F + o], [W + o, y, B]]; front.along = 0; left.along = right.along = 2;
  return mergeAll([side(front), side(left), side(right)]);
}
export function straight(profile, x0, x1, y0, z) { return strip(profile.map(([o, y, s]) => ({ sharp: s, p: [[x0, y0 + y, z + o], [x1, y0 + y, z + o]] })), 0); }
// a moulding following a line in the xy plane. `path` is [x, y, nx, ny]; the profile is [outward, forward]
export function follow(profile, path, z = 0) { return strip(profile.map(([o, f, s]) => ({ sharp: s, p: path.map(([x, y, nx, ny]) => [x + nx * o, y + ny * o, z + f]) })), 1); }
export function archPath(w, h, y0 = 0, n = 40) { const r = w / 2, p = [[r, y0, 1, 0], [r, y0 + h - r, 1, 0]]; for (let i = 1; i < n; i++) { const a = i / n * Math.PI; p.push([Math.cos(a) * r, y0 + h - r + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); } p.push([-r, y0 + h - r, -1, 0], [-r, y0, -1, 0]); return p; }
// a raised panel: a sloped border rising to a flat middle, inside a rounded frame. Its back is at z
export function raised(cx, cy, w, h, z, k = 1) {
  const f = .03 * k, s = .06 * k, u = .022 * k, L = []; for (const q of [-1, 1]) { L.push(plank(f, h, f * .9, 'y', cx + q * (w - f) / 2, cy, z + f * .3, f * .4, 1), plank(w, f, f * .9, 'x', cx, cy + q * (h - f) / 2, z + f * .3, f * .4, 1)); }
  const W = w / 2 - f * 1.1, H = h / 2 - f * 1.1, P = [[W, H, z + .001], [W - s, H - s, z + u], [W - s * 1.25, H - s * 1.25, z + u]], pos = [], idx = [];
  const quad = (a, b, c, d) => { const o = pos.length / 3; for (const v of [a, b, c, d]) pos.push(cx + v[0], cy + v[1], v[2]); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }, C = ([a, b, d]) => [[-a, -b, d], [a, -b, d], [a, b, d], [-a, b, d]];
  for (let i = 0; i < 1; i++) { const A = C(P[i]), B = C(P[i + 1]); for (let j = 0; j < 4; j++) { const n = (j + 1) % 4; quad(A[j], A[n], B[n], B[j]); } } const M = C(P[1]); quad(M[0], M[1], M[2], M[3]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); L.push(grainUV(g, 1)); return mergeAll(L);
}
// a wall of panelling between x0 and x1: `tiers` are [bottom, top] pairs, n panels across
export function panelling(x0, x1, y0, y1, z, n, tiers, k = 1) {
  const L = [], w = x1 - x0, cw = w / n, bg = grainUV(new THREE.PlaneGeometry(w, y1 - y0), 1); bg.translate((x0 + x1) / 2, (y0 + y1) / 2, z); L.push(bg);
  for (const [a, b] of tiers) for (let i = 0; i < n; i++) L.push(raised(x0 + (i + .5) * cw, (a + b) / 2, cw - .13 * k, b - a, z, k));
  return mergeAll(L);
}
export const lathe = (pts, n = 40) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n); return grainUV(g, 1); };

/* ---------------- candles ---------------- */
let _flame; function flameTex() {
  if (_flame) return _flame; const w = 48, h = 96, d = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = y / (h - 1), u = (x + .5) / w * 2 - 1, half = .62 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0, 1), .62)), .9) * (1 - v * .35), e = clamp((half - Math.abs(u)) / .22, 0, 1), core = clamp((half * .62 - Math.abs(u)) / .3 + .25, 0, 1) * clamp(1.5 - v * 1.3, 0, 1), base = clamp(1 - v / .2, 0, 1), a = e * e * (3 - 2 * e), i = (y * w + x) * 4;
    d[i] = 255 * (1 - base * .6); d[i + 1] = 255 * clamp(.5 + .45 * core - .1 * v, 0, 1) * (1 - base * .3); d[i + 2] = 255 * clamp(.12 + .62 * core * core + base * .35, 0, 1); d[i + 3] = 255 * a * (1 - base * .45);
  }
  _flame = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); _flame.colorSpace = THREE.SRGBColorSpace; _flame.magFilter = _flame.minFilter = THREE.LinearFilter; _flame.needsUpdate = true; return _flame;
}
let _wax;
// a lit candle standing at the origin. Its flame goes in `list` for flicker()
export function candle(list, glow, h = .22, r = .03, halo = 1) {
  const G = new THREE.Group(), n = 16; _wax = _wax || new THREE.MeshStandardMaterial({ color: 0xf0dcb4, roughness: .5, vertexColors: true, emissive: 0x6a3208, emissiveIntensity: .9 });
  const g = new THREE.CylinderGeometry(r, r * 1.05, h, n, 10), p = g.attributes.position, c = new Float32Array(p.count * 3), ph = Math.random() * 9;
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), v = p.getY(i) / h + .5, drip = Math.max(0, Math.sin(a * 3 + ph) * .6 + Math.sin(a * 5 + ph * 2) * .4), run = drip > .35 && v > .95 - drip * .75 ? .16 : 0; const s = Math.hypot(p.getX(i), p.getZ(i)) > r * .5 ? 1 + run : 1; p.setXYZ(i, p.getX(i) * s, p.getY(i) + (v > .99 && drip < .2 ? -r * .3 : 0), p.getZ(i) * s); const k = .5 + .75 * Math.pow(v, 3); c.set([k, k * (.7 + .3 * v), k * (.5 + .4 * v)], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); const wax = new THREE.Mesh(g, _wax); wax.position.y = h / 2; wax.castShadow = true; G.add(wax);
  const sp = (map, col, s, y, o = 1) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: col, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); q.scale.set(...s, 1); q.position.y = y; G.add(q); return q; };
  const H = sp(glow, 0xff9a3c, [.95 * halo, .95 * halo], h + r * 1.6, .5), F = sp(flameTex(), 0xffffff, [r * 1.9, r * 4.6], h + r * 2.1); F.material.toneMapped = false; F.center.set(.5, .42);
  list.push({ F, H, s: r, halo, ph: Math.random() * 20, on: true, G }); return G;
}
export function flicker(list, t, lean = 0) { for (const f of list) { if (!f.on) continue; const a = Math.sin(t * 7.3 + f.ph) * .5 + Math.sin(t * 12.7 + f.ph * 2) * .3 + Math.sin(t * 2.3 + f.ph) * .4; f.F.scale.set(f.s * (1.9 - a * .1), f.s * (4.6 + a * .45), 1); f.F.material.rotation = clamp(lean * 1.4 + a * .035, -.8, .8); f.H.material.opacity = .46 + a * .05; } }
export function snuff(f) { f.on = false; f.F.visible = f.H.visible = false; }
// a brass wall sconce with a candle in it; its back plate is at the origin, facing +z
export function sconce(list, glow, k = 1) {
  const L = [], bx = g => { L.push(g); return g; }; const plate = new THREE.SphereGeometry(1, 20, 12); plate.scale(.05, .13, .016); bx(plate); const boss = new THREE.SphereGeometry(.02, 14, 10); boss.translate(0, -.045, .02); bx(boss);
  const curve = new THREE.CatmullRomCurve3([[0, -.045, .02], [0, -.1, .06], [0, -.1, .11], [0, -.045, .125], [0, -.02, .125]].map(p => new THREE.Vector3(...p))); bx(new THREE.TubeGeometry(curve, 20, .0085, 8, false));
  const pan = new THREE.LatheGeometry([[0, 0], [.022, .002], [.05, .012], [.054, .02], [.046, .016], [.024, .01], [.022, .045], [.026, .05], [.02, .05], [.018, .02], [0, .02]].map(([a, b]) => new THREE.Vector2(a, b)), 28); pan.translate(0, -.022, .125); bx(pan);
  for (const g of L) if (!g.attributes.uv) grainUV(g, 1); const m = new THREE.Mesh(mergeAll(L), brassMat()); m.castShadow = true; const c = candle(list, glow, .15, .019, .9); c.position.set(0, .015, .125); m.add(c); m.scale.setScalar(k); return m;
}

/* ---------------- old books ---------------- */
let _bk, _bkM; const LEATHER = [0x6e2418, 0x3a4a2c, 0x7a4a1e, 0x26354c, 0x8a3a22, 0x4a2a16, 0x5a4626, 0x2c4038, 0x74502a, 0x40263f, 0x4c5a34, 0x8c6a34];
function bookGeo() {   // 1 × 1 × 1, spine facing +z, standing on its bottom edge; g: 0 leather, 1 gold, 2 paper, .5 label
  if (_bk) return _bk; const ys = [[0, 0], [.1, 0], [.1, 1], [.118, 1], [.118, 0], [.64, 0], [.64, 1], [.652, 1], [.652, .5], [.79, .5], [.79, 1], [.802, 1], [.802, 0], [.915, 0], [.915, 1], [.93, 1], [.93, 0], [1, 0]], xs = [[-.5, 0], [-.5, .9], [-.24, .985], [.24, .985], [.5, .9], [.5, 0]], pos = [], att = [], idx = [], w = xs.length;
  for (const [y, g] of ys) for (const [x, z] of xs) { pos.push(x * (g === 1 ? 1.03 : 1), y, z * (g === 1 ? 1.012 : 1)); att.push(z < .9 ? 0 : g); }
  for (let i = 0; i < ys.length - 1; i++) { if (ys[i][0] === ys[i + 1][0]) continue; for (let j = 0; j < w - 1; j++) { const a = i * w + j; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } }
  const o = pos.length / 3; for (const [x, z] of [[-.4, 0], [.4, 0], [.4, .9], [-.4, .9]]) { pos.push(x, .985, z); att.push(2); } idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
  _bk = new THREE.BufferGeometry(); _bk.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); _bk.setAttribute('g', new THREE.Float32BufferAttribute(att, 1)); _bk.setIndex(idx); _bk.computeVertexNormals(); return _bk;
}
export function leatherMat() {
  if (_bkM) return _bkM; _bkM = new THREE.MeshStandardMaterial({ roughness: .55, envMap: _env, envMapIntensity: .5 });
  _bkM.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float g; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = g;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG;').replace('#include <color_fragment>', '#include <color_fragment>\nif (vG > 1.5) diffuseColor.rgb = vec3(.62,.5,.32); else if (vG > .75) diffuseColor.rgb = vec3(.86,.56,.2); else if (vG > .25) diffuseColor.rgb = diffuseColor.rgb * .45 + vec3(.05,.012,.006);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (vG > .75 && vG < 1.5) roughnessFactor = .28;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif (vG > .75 && vG < 1.5) metalnessFactor = .85;'); };
  return _bkM;
}
// fill shelves with books: each is {x0, x1, y, z, h (the gap above it), ry?}. One draw call for the lot
export function bookRows(rows, seed = 3, size = 1) {
  const r = rng(seed), list = [];
  for (const q of rows) { let x = q.x0 + .01; while (x < q.x1 - .02) {
    if (r() < .05) { x += .05 + r() * .12; continue; }
    if (r() < .06 && x < q.x1 - .32 * size) { let y = q.y; for (let k = 0; k < 2 + r() * 3; k++) { const t = (.03 + r() * .025) * size, l = (.2 + r() * .06) * size; list.push([x + l / 2 + .01, y, q.z, t, l, .16 * size, 1, r()]); y += t; } x += .28 * size; continue; }   // a little pile
    const c = r(), n = r() < .4 ? 3 + r() * 4 : 1, h0 = q.h * (.6 + r() * .28), w0 = (.026 + r() * .03) * size; for (let k = 0; k < n && x < q.x1 - w0; k++) { const w = w0 * (n > 1 ? 1 : .8 + r() * .4); list.push([x + w / 2, q.y, q.z - r() * .012 * size, w, h0 * (n > 1 ? 1 : .94 + r() * .1), .16 * size, r() < .05 && n < 2 ? 2 : 0, c]); x += w + .001; }
  } }
  const m = new THREE.InstancedMesh(bookGeo(), leatherMat(), list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
  list.forEach(([x, y, z, w, h, d, kind, c], i) => { if (kind === 1) { E.set(0, 0, Math.PI / 2); P.set(x + h / 2, y + w / 2, z - d); } else { E.set(0, 0, kind === 2 ? -.09 : 0); P.set(x, y, z - d); } S.set(w, h, d); m.setMatrixAt(i, M.compose(P, Q.setFromEuler(E), S)); m.setColorAt(i, C.setHex(LEATHER[Math.floor(c * LEATHER.length)]).multiplyScalar(.75 + ((c * 97) % 1) * .5)); });
  m.receiveShadow = true; return m;
}
// one big old book lying down with its spine toward you, w long, t thick
export function tome(color, w, t, d) { const g = bookGeo().clone(); g.rotateZ(Math.PI / 2); g.translate(.5, 0, -.5); g.scale(w, t, d); const c = new Float32Array(g.attributes.position.count * 3), k = new THREE.Color(color); for (let i = 0; i < c.length; i += 3) c.set([k.r, k.g, k.b], i); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); const m = leatherMat().clone(); m.onBeforeCompile = leatherMat().onBeforeCompile; m.vertexColors = true; const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; return q; }

/* ---------------- light ---------------- */
// a soft pool of light
export function washMat(color, k = .5) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float k; void main(){ float a = smoothstep(1., 0., length(u * 2. - 1.)); gl_FragColor = vec4(c * a * a * k, 1.); }' });
}
// a beam of light through dusty air
export function beamMat(color, k = .12) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float k; void main(){ float x = u.x * 2. - 1.; float a = pow(max(0., 1. - x * x), 2.) * smoothstep(0., .5, u.y) * smoothstep(1., .9, u.y); gl_FragColor = vec4(c * a * k, 1.); }' });
}
// a round Persian rug
let _rug; export function rugTex() {
  if (_rug) return _rug; const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), R = N / 2; g.translate(R, R);
  const disc = (r, f) => { g.beginPath(); g.arc(0, 0, r * R, 0, 7); g.fillStyle = f; g.fill(); }, ringOf = (n, r, f) => { for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * Math.PI * 2); g.translate(0, -r * R); f(i); g.restore(); } };
  const petal = (w, h, f, s) => { g.beginPath(); g.moveTo(0, h); g.bezierCurveTo(w, h * .4, w * .8, -h * .6, 0, -h); g.bezierCurveTo(-w * .8, -h * .6, -w, h * .4, 0, h); g.fillStyle = f; g.fill(); if (s) { g.strokeStyle = s; g.lineWidth = 3; g.stroke(); } };
  const red = '#7d1f1b', deep = '#4c1212', green = '#24483a', navy = '#1e2c46', gold = '#cf9a43', cream = '#e2cfa2';
  disc(1, gold); disc(.985, deep); ringOf(72, .955, () => petal(10, 15, gold)); disc(.92, gold); disc(.908, green); ringOf(28, .845, i => { petal(26, 30, i % 2 ? red : navy, gold); petal(10, 13, cream); }); ringOf(28, .845, () => { g.rotate(0); }); disc(.782, gold); disc(.77, navy); ringOf(60, .752, () => { g.beginPath(); g.arc(0, 0, 4.5, 0, 7); g.fillStyle = cream; g.fill(); }); disc(.733, gold); disc(.722, red);
  ringOf(16, .585, i => { petal(44, 62, i % 2 ? green : deep, gold); petal(20, 34, i % 2 ? gold : navy); petal(8, 16, cream); }); ringOf(16, .64, () => { g.rotate(Math.PI / 16); }); for (let i = 0; i < 16; i++) { g.save(); g.rotate((i + .5) / 16 * Math.PI * 2); g.translate(0, -.655 * R); petal(13, 24, gold); g.translate(0, 74); petal(9, 16, cream); g.restore(); }
  disc(.425, gold); disc(.413, green); ringOf(24, .365, () => petal(13, 22, gold)); disc(.3, gold); disc(.29, deep); ringOf(12, .19, i => { petal(24, 46, i % 2 ? gold : navy, gold); petal(9, 24, cream); }); disc(.085, gold); disc(.07, red); disc(.03, cream);
  // wear, then the weave
  g.globalCompositeOperation = 'multiply'; disc(1, '#c9ad8c'); g.globalCompositeOperation = 'source-over'; let sd = 3; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 130; i++) { const a = rn() * 7, q = Math.sqrt(rn()) * R; g.fillStyle = `rgba(${rn() < .6 ? '34,16,8' : '196,158,104'},${.03 + rn() * .06})`; g.beginPath(); g.ellipse(Math.cos(a) * q, Math.sin(a) * q, 20 + rn() * 90, 14 + rn() * 50, rn() * 3, 0, 7); g.fill(); }
  g.setTransform(1, 0, 0, 1, 0, 0); for (let y = 0; y < N; y += 4) { g.fillStyle = `rgba(0,0,0,${.05 + (y * 7919 % 13) / 160})`; g.fillRect(0, y, N, 2); } for (let x = 0; x < N; x += 4) { g.fillStyle = `rgba(255,225,170,${(x * 7907 % 11) / 260})`; g.fillRect(x, 0, 2, N); }
  _rug = new THREE.CanvasTexture(c); _rug.colorSpace = THREE.SRGBColorSpace; _rug.anisotropy = 8; return _rug;
}
