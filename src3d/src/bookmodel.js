// What a book looks like and how it flops about, shared by the reading rooms, the 3D shelf and Hoops,
// so a copy (and whatever has happened to it) looks the same wherever you see it.
// Sizes here are in metres, for a real book: a page is BOOK_PW wide and the covers stand about .24 tall.
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const PI = Math.PI;
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

export const COVER_T = .003;       // one cover board
export const REAL_H = .2394;       // height of a typical book, covers included
// how thick the pages are, from how many there are
export const pagesThick = n => clamp(n * .00012, .008, .033);
// and how much of that is left of a copy that's been run over (flat: 0 to 1)
export const flatK = f => 1 - .8 * Math.pow(clamp(f, 0, 1), .8);

/* ---------------- textures ---------------- */
// leather grain, nearly white, so each book's own colour can tint it
export function leatherTex() {
  const c = cv(256, 256), g = c.getContext('2d');
  g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 256, 256);
  const im = g.getImageData(0, 0, 256, 256), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 44; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
  return tex(c, true);
}
export function edgeTex() {
  const c = cv(64, 256), g = c.getContext('2d');
  g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, 64, 256);
  for (let x = 0; x < 64; x++) { g.fillStyle = `rgba(120,95,60,${Math.random() * .35})`; g.fillRect(x, 0, 1, 256); }
  return tex(c);
}
// the edge of a page block that got soaked and dried: pages stuck together in wavy clumps with dark gaps between them,
// and brown tide lines where the water stopped
export function wetEdgeTex(seed) {
  const W = 256, H = 512, c = cv(W, H), g = c.getContext('2d'), r = rng(seed * 3 + 1);
  g.fillStyle = '#e4d9c2'; g.fillRect(0, 0, W, H);
  // the pages swell and stick together in clumps; each clump wanders a little, and there's a dark gap between clumps
  const clumps = []; for (let u = 0; u < W;) { const w = 12 + r() * 26; clumps.push({ u, w, ph: r() * 6, sh: (r() - .5) * .16 }); u += w; }
  const off = (cl, y) => Math.sin(y * .011 + cl.ph) * 2.2 + Math.sin(y * .037 + cl.ph * 2) * .8;
  for (const cl of clumps) {
    g.fillStyle = cl.sh > 0 ? `rgba(255,250,236,${cl.sh})` : `rgba(70,52,30,${-cl.sh})`; g.beginPath();
    for (let y = 0; y <= H; y += 8) { const x = cl.u + off(cl, y); y ? g.lineTo(x, y) : g.moveTo(x, y); }
    for (let y = H; y >= 0; y -= 8) g.lineTo(cl.u + cl.w + off(cl, y), y); g.fill();
    // fine page lines inside the clump
    for (let x = 1.5; x < cl.w - 1; x += 1.6 + r() * 1.2) {
      g.strokeStyle = `rgba(105,82,52,${.06 + r() * .16})`; g.lineWidth = .8; g.beginPath();
      for (let y = 0; y <= H; y += 8) { const xx = cl.u + x + off(cl, y) + Math.sin(y * .05 + x) * .3; y ? g.lineTo(xx, y) : g.moveTo(xx, y); } g.stroke();
    }
    // the gap where this clump has pulled away from the next
    const gw = .8 + r() * 1.8; g.strokeStyle = `rgba(45,32,18,${.35 + r() * .3})`; g.lineWidth = gw; g.beginPath();
    for (let y = 0; y <= H; y += 6) { const x = cl.u + cl.w + off(cl, y) * .5; y ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  }
  // brown tide lines where the water stopped
  for (let k = 0; k < 3; k++) { const y0 = H * (.15 + r() * .7); g.strokeStyle = `rgba(140,98,48,${.16 + r() * .14})`; g.lineWidth = 2 + r() * 4; g.beginPath(); for (let x = 0; x <= W; x += 4) { const y = y0 + Math.sin(x * .05 + k) * 9 + Math.sin(x * .17) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  return tex(c);
}
// Spine and back colour: mostly the cover's spine-side edge, blended with its overall colour.
export function avgColor(img) {
  try {
    const N = 24, c = cv(N, N), g = c.getContext('2d');
    g.drawImage(img, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    const acc = (x0, x1) => { let r = 0, gg = 0, b = 0, n = 0; for (let y = 0; y < N; y++) for (let x = x0; x < x1; x++) { const i = (y * N + x) * 4; r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } return [r / n, gg / n, b / n]; };
    const e = acc(0, 3), a = acc(0, N), m = [0, 1, 2].map(k => (e[k] * .7 + a[k] * .3) / 255);
    return new THREE.Color().setRGB(m[0], m[1], m[2], THREE.SRGBColorSpace);
  } catch (e) { return new THREE.Color(.3, .15, .08); }
}
// what's left of a badly burnt book, in the same ragged outline as its cover
export function charBody(src, out) {
  const w = src.width, h = src.height, c = out && out.width === w && out.height === h ? out : cv(w, h);
  const d = src.getContext('2d').getImageData(0, 0, w, h), o = d.data;
  for (let i = 0; i < o.length; i += 4) { const n = ((i * 2654435761) >>> 24) / 255; o[i] = 18 + n * 22; o[i + 1] = 13 + n * 14; o[i + 2] = 10 + n * 10; }
  c.getContext('2d').putImageData(d, 0, 0); return c;
}

/* ---------------- shape ---------------- */
// a page block; on the top and bottom ends the texture is turned so the page lines run from the spine to the edge
export function blockGeom(plain, fine) {
  const g = plain ? new THREE.BoxGeometry(1, 1, 1) : new THREE.BoxGeometry(1, 1, 1, fine ? 32 : 14, fine ? 28 : 10, 4), n = g.attributes.normal, uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < n.count; i++) if (Math.abs(n.getY(i)) > .5) uv.setXY(i, p.getZ(i) + .5, p.getX(i) + .5);
  return g;
}
// a soaked page block swells: the binding holds it tight at the spine, so it fans open toward the outer edge,
// lumpy and uneven up the height of the page. 1 = dry; s is 0 at the spine and 1 at the outer edge
export function swellAt(s, y, C) {
  if (!C) return 1; s = clamp(s, 0, 1);
  return 1 + C * (.15 + 1.45 * Math.pow(s, 1.3)) + C * .4 * s * s * (Math.sin(y * 31 + 1.7) * .6 + Math.sin(y * 67 + s * 5) * .4);
}
// bend a unit box into that shape. sOf(x) and yOf(y) turn its corners into "how far from the spine" and metres up the page
export function bendBlock(g, C, side, sOf, yOf) {
  const pos = g.attributes.position, base = g.userData.base || (g.userData.base = Float32Array.from(pos.array));
  for (let i = 0; i < pos.count; i++) {
    let x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const py = yOf(y), zf = z + .5;
    z = -.5 + zf * swellAt(sOf(x), py, C);
    if (C) { const fore = Math.pow(clamp(x * side + .5, 0, 1), 6); x += side * C * fore * .035 * Math.sin(PI * zf) * (.65 + .35 * Math.sin(py * 53 + 2)); }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
}
// a second set of coordinates laid flat across the book (spine to outer edge, bottom to top), so one mask of
// where the dog has bitten chunks out cuts the covers, the page edges and the spine all in the same place
export function flatUV(geom, f) { const p = geom.attributes.position, a = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { a[i * 2] = f(p.getX(i)); a[i * 2 + 1] = p.getY(i) + .5; } geom.setAttribute('uv1', new THREE.BufferAttribute(a, 2)); }

// A closed book at rest, baked from all its parts into one mesh with one piece per material: a shelf full of books
// then costs a few draws each instead of twenty. `skip` leaves out materials you can't see while it's shut
export function bakeBook(root, skip) {
  const by = new Map(), M = new THREE.Matrix4(), N = new THREE.Matrix3(), v = new THREE.Vector3();
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert();
  root.traverse(o => {
    if (!o.isMesh || !o.visible) return;
    const g = o.geometry, a = g.attributes, ix = g.index, mats = Array.isArray(o.material) ? o.material : null;
    M.multiplyMatrices(inv, o.matrixWorld); N.getNormalMatrix(M);
    for (const r of mats ? g.groups : [{ start: 0, count: ix.count, materialIndex: 0 }]) {
      const m = mats ? mats[r.materialIndex] : o.material; if (skip.includes(m)) continue;
      let b = by.get(m); if (!b) by.set(m, b = { p: [], n: [], u: [], u1: [], i: [] });
      const seen = new Map();
      for (let k = r.start; k < r.start + r.count; k++) {
        const j = ix.getX(k); let t = seen.get(j);
        if (t == null) {
          t = b.p.length / 3; seen.set(j, t);
          v.fromBufferAttribute(a.position, j).applyMatrix4(M); b.p.push(v.x, v.y, v.z);
          v.fromBufferAttribute(a.normal, j).applyMatrix3(N).normalize(); b.n.push(v.x, v.y, v.z);
          b.u.push(a.uv.getX(j), a.uv.getY(j)); b.u1.push(a.uv1.getX(j), a.uv1.getY(j));
        }
        b.i.push(t);
      }
    }
  });
  const g = new THREE.BufferGeometry(), p = [], n = [], u = [], u1 = [], idx = [], mats = [];
  for (const [m, b] of by) { const off = p.length / 3; g.addGroup(idx.length, b.i.length, mats.length); mats.push(m); for (const k of b.i) idx.push(k + off); p.push(...b.p); n.push(...b.n); u.push(...b.u); u1.push(...b.u1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('uv1', new THREE.Float32BufferAttribute(u1, 2)); g.setIndex(idx);
  return new THREE.Mesh(g, mats);
}

/* ---------------- damage ---------------- */
// d: {burn, wet, crinkle, slob, flat}. Paper chars, or yellows and greys with water; the leather darkens; wet things shine
export function damageLook(d, edge, leather, leatherBase) {
  const L = d.burn || 0, W = d.wet || 0, C = d.crinkle || 0, k = clamp(L / .7, 0, 1);
  edge.color.setRGB(1, 1, 1).lerp(new THREE.Color(.26, .17, .11), Math.pow(k, .8));
  if (L > .7) edge.color.lerp(new THREE.Color(.08, .06, .05), clamp((L - .7) / .2, 0, 1));
  leather.color.copy(leatherBase).multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.3, .22, .17), k));
  if (W || C) { edge.color.multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.9, .82, .64), C * .6).lerp(new THREE.Color(.62, .62, .58), W * .8)); leather.color.multiplyScalar(1 - .45 * W); }
  // run over: road grime ground into the edges and the leather, nearly black by the end
  const fl = d.flat || 0; if (fl) { edge.color.multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.2, .19, .19), Math.pow(fl, .7))); leather.color.lerp(new THREE.Color(.02, .019, .02), fl * .88); }
  // pumpkin: orange soaked into the page edges, brown and dull by the end
  const go = d.goo || 0; if (go) { edge.color.multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.86, .5, .2), Math.pow(go, .6)).lerp(new THREE.Color(.42, .34, .2), Math.max(0, go - .5) * 1.2)); leather.color.lerp(new THREE.Color(.22, .11, .03), go * .6); }
  leather.roughness = lerp(.7, .3, Math.max(d.slob || 0, W * .8));
}
export const coverRough = d => lerp(.55, .2, Math.max(d.slob || 0, (d.wet || 0) * .8));
// past 40% burnt, the outline burns away and the square parts underneath pull in behind the ragged cover
export const burnShrink = L => 1 - .3 * clamp((L - .4) / .6, 0, 1);

/* ---------------- loose covers ---------------- */
// Both covers are loose springs: they flap open and wobble while the book flies, then fall shut.
// b.coverVel is how hard they're being shaken; coverAng (0 to -2.9) and backAng (0 to 2.9) come out
export const newFlaps = () => ({ coverVel: 0, coverAng: 0, frontV: 0, backAng: 0, backV: 0, ph: Math.random() * 10 });
export function shakeFlaps(b, spin, speed, dt) { b.coverVel += clamp(spin * .05 + speed * .08, 0, .6) * dt * 10; }
export function stepFlaps(b, dt, time) {
  const fly = clamp(b.coverVel, 0, 1.3);
  b.coverVel *= Math.pow(.08, dt);
  const tF = -fly * (.75 + .25 * Math.sin(time * 7.1 + b.ph));
  const tB = fly * (.6 + .4 * Math.sin(time * 5.7 + b.ph * 1.7));
  b.frontV += ((tF - b.coverAng) * 70 - b.frontV * 9) * dt; b.coverAng = clamp(b.coverAng + b.frontV * dt, -2.9, 0);
  b.backV += ((tB - b.backAng) * 55 - b.backV * 8) * dt; b.backAng = clamp(b.backAng + b.backV * dt, 0, 2.9);
  if (b.coverAng === 0 || b.coverAng === -2.9) b.frontV *= -.3;
  if (b.backAng === 0 || b.backAng === 2.9) b.backV *= -.3;
}
