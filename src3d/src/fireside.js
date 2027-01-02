// Fireside reading room: a stone fireplace with a real fire, and an open 3D book in your lap.
// Pages are the PDF's own pages (rendered by the app and handed in as canvases).
import * as THREE from 'three';
import { glowMap } from './foliage.js';
import { buildGarden, GD, inPuddle, sashikoTex, collide, ceilY, nearCols } from './garden.js';
import { buildHome, flameMat } from './home.js';
import { buildPark, PK, ginghamTex, blobShadow } from './park.js';
import { buildDog, BREEDS } from './dog.js';
import { buildCity, CT, groundY, inRoad, throwTex } from './city.js';
import { buildTraffic } from './traffic.js';
import { buildPeople } from './people.js';
import { buildYard, YD, yardY, roofY, curbX, knitTex } from './yard.js';
import { buildCat } from './cat.js';
import { buildNeighbor } from './neighbor.js';
import * as BM from './bookmodel.js';
import { slab, stepSlab } from './rigid.js';
import { governor, strain, pacer } from './perf.js';
import { drawSoft, dots, mark, forget, markLive, drawLive } from './soft.js';
import { buildSpace, buildShards, sparkFrom, buildWords } from './space.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const PI = Math.PI;

let F = null;

/* ---------------- procedural textures ---------------- */
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

function plaidTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d');
  g.fillStyle = '#2a2e38'; g.fillRect(0, 0, N, N);
  const bands = [[0, 60, 'rgba(70,78,96,.7)'], [90, 14, 'rgba(150,130,110,.45)'], [140, 40, 'rgba(25,28,36,.7)'], [210, 8, 'rgba(160,60,40,.35)'], [260, 60, 'rgba(70,78,96,.7)'], [350, 14, 'rgba(150,130,110,.45)'], [400, 40, 'rgba(25,28,36,.7)'], [470, 8, 'rgba(160,60,40,.35)']];
  for (const [p, w, c2] of bands) { g.fillStyle = c2; g.fillRect(p, 0, w, N); g.fillRect(0, p, N, w); }
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, tw = ((x + y) % 4 < 2) ? 10 : -10, n = (Math.random() - .5) * 26 + tw; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  return tex(c, true, 1);
}
function wetEdgeTex() {
  const seed = (F.coverInfo && F.coverInfo.seed) || 7; if (F.wetEdge && F.wetEdge.seed === seed) return F.wetEdge.t;
  if (F.wetEdge) F.wetEdge.t.dispose();
  const t = BM.wetEdgeTex(seed); F.wetEdge = { seed, t }; return t;
}
const glowTex = () => glowMap([[0, 255, 255, 255, 1], [.3, 255, 255, 255, .35], [1, 255, 255, 255, 0]]);
function blankPage(label) {
  const c = cv(256, 380), g = c.getContext('2d');
  g.fillStyle = '#f4ecdc'; g.fillRect(0, 0, 256, 380);
  if (label) { g.fillStyle = 'rgba(120,90,50,.45)'; g.font = 'italic 22px Georgia,serif'; g.textAlign = 'center'; g.fillText(label, 128, 196); }
  return tex(c);
}

/* ---------------- room ---------------- */
// fireplace opening, in metres; the viewer sits at the origin looking toward -z
const FP = { z: -3.0, w: 1.6, h: 1.1, y0: .32, depth: .75 };
/* ---------------- blanket + book ---------------- */
function buildLap(scene) {
  const g = new THREE.PlaneGeometry(1.6, 1.1, 40, 30), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const knees = Math.exp(-Math.pow((x - .17) / .17, 2)) * .07 + Math.exp(-Math.pow((x + .17) / .17, 2)) * .07;
    const fold = Math.sin(x * 9 + y * 4) * .012 + Math.sin(x * 23 - y * 7) * .005;
    const drop = -Math.pow(Math.max(0, Math.abs(x) - .32), 2) * 1.6;
    pos.setZ(i, knees * (1 - Math.max(0, y - .2)) + fold + drop);
  }
  g.computeVertexNormals();
  const t = plaidTex(); t.repeat.set(2.4, 1.7);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 1, color: 0xc0b8b0 }));
  m.rotation.x = -PI / 2; m.position.set(0, .44, -.26); scene.add(m);
  return m;
}
const BOOK = { pw: .16, ph: .235 };
const OVER = .0022; // how far the covers reach past the pages
const PAGE_EMI = new THREE.Color(0xffe2c4);
function pageGeom(side) { const g = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 32, 28); g.translate(side * BOOK.pw / 2, 0, 0); return g; }
// a waterlogged page dries wavy: ripples that grow away from the spine
// cockling: ridges running up the page, parallel to the spine, that grow toward the outer edge
function wave(s, y) {
  const A = .005 * ((F && F.crinkle) || 0); if (!A) return 0;
  return A * Math.min(1, s * 3) * (Math.sin(s * 34 + 1.3 + Math.sin(y * 13 + s * 2) * 1.1) * .6 + Math.sin(y * 29 - s * 7) * .25 + .85);   // (always up, never down into the pages underneath)
}
const swell = (s, y = 0) => BM.swellAt(s, y, (F && F.crinkle) || 0);
// how a page lies: down into the gutter, up over a gentle arch, and with whatever the water has done to it
const arch = (s, lift) => .006 * Math.sin(PI * Math.min(1, s * 1.1)) * (1 - s * .4) - Math.min(lift + .001, .007) * Math.exp(-s * 12);
const pageZ = (s, y, lift) => lift + arch(s, lift) + wave(s, y) + (lift - .0004) * (swell(s, y) - 1);
function curvePage(geom, side, lift) {
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) { const s = Math.abs(pos.getX(i)) / BOOK.pw, y = pos.getY(i); pos.setZ(i, pageZ(s, y, lift)); }
  pos.needsUpdate = true; geom.computeVertexNormals();
}
// shape a page block: its top follows the swelling, and a soaked outer edge bulges out past the covers
function shapeBlock(bl, side) {
  const C = (F && F.crinkle) || 0, open = !!F && F.cover.ang > PI - .01;
  const key = [bl.position.x, bl.scale.x, bl.scale.y, open ? bl.scale.z : 0, C].map(v => v.toFixed(5)).join();
  if (bl.userData.key === key) return; bl.userData.key = key;
  BM.bendBlock(bl.geometry, C, side, x => Math.abs(bl.position.x + x * bl.scale.x) / BOOK.pw, y => y * bl.scale.y);
  if (open) { // lying open, the pages underneath always stay a hair below the one on top, bump for bump
    const p = bl.geometry.attributes.position, B = bl.geometry.userData.base, T = bl.scale.z;
    for (let i = 0; i < p.count; i++) { const zf = B[i * 3 + 2] + .5, s = Math.min(1, Math.abs(bl.position.x + B[i * 3] * bl.scale.x) / BOOK.pw), top = Math.max(.0003, pageZ(s, B[i * 3 + 1] * bl.scale.y, T + .0004) - .0007 - .001 * C); p.setZ(i, Math.min((p.getZ(i) + .5) * T, top * zf) / T - .5); }
    p.needsUpdate = true; bl.geometry.computeVertexNormals();
  }
}
function pageMat(side = THREE.FrontSide) { const L = (F && F.look) || LOOK.fire; return lineMat(new THREE.MeshStandardMaterial({ roughness: .92, color: L.paper, emissive: L.emi, emissiveIntensity: L.ei, side, alphaTest: .5 })); }
// the focus line (v111, Lock In): every page knows which strip of it is lit, and the rest of the paper sinks back. BEAM = middle (0 top to 1), half its height, how much
const BEAM = { value: new THREE.Vector3(.2, .05, 0) };
function lineMat(m) {
  m.onBeforeCompile = sh => { sh.uniforms.BEAM = BEAM; sh.fragmentShader = 'uniform vec3 BEAM;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', '#ifdef USE_MAP\n{ float q = abs(1. - vMapUv.y - BEAM.x); outgoingLight *= 1. - BEAM.z * .8 * smoothstep(BEAM.y * .92, BEAM.y * 1.3 + .004, q); }\n#endif\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'page'; return m;
}
// how paper looks in each room: warm firelight, or the cool grey light of a rainy afternoon
const LOOK = {
  fire: { paper: new THREE.Color(0xa39f97), emi: PAGE_EMI, ei: .07, cover: new THREE.Color(0xffd8b0), coverEi: .22, lamp: [0xffb878, .8], glow: [0xff8a40, 1.4] },
  rain: { paper: new THREE.Color(0xc6cdd6), emi: new THREE.Color(0x98a4b2), ei: .05, cover: new THREE.Color(0x9fb0c2), coverEi: .06, lamp: [0xb8c6d6, .35], glow: [0x8ea4ba, .45] },
  // bright summer daylight: the sun is bright enough to bleach the ink, so the paper is toned down and gets no glow
  park: { paper: new THREE.Color(0xb1aca0), emi: new THREE.Color(0xfff6e6), ei: .03, cover: new THREE.Color(0xfff4e4), coverEi: .06, lamp: [0xfff4e0, .12], glow: [0xffe8c8, .1] },
  // dusk on the front steps: a warm hall light over your shoulder, and the pink of the sky
  // an autumn afternoon: soft golden light from the window, kept low enough that the print stays dark
  yard: { paper: new THREE.Color(0xc2bfba), emi: new THREE.Color(0xfff4e6), ei: .07, cover: new THREE.Color(0xffe8c8), coverEi: .08, lamp: [0xffe2b4, .2], glow: [0xffc890, .16] },
  // Lock In: the page is its own dim, warm lamp. White paper on black would glare
  space: { paper: new THREE.Color(0x8a7f70), emi: new THREE.Color(0xffe8ca), ei: .37, cover: new THREE.Color(0xffe6c8), coverEi: .22, lamp: [0xffdcb0, .16], glow: [0xffcf98, .12] },
  city: { paper: new THREE.Color(0xc3c1bd), emi: new THREE.Color(0xf4ecdf), ei: .09, cover: new THREE.Color(0xffe2c4), coverEi: .1, lamp: [0xffd9a8, .3], glow: [0xffb890, .25] },
};
const LEATHER = new THREE.Color(0x4a2414);
function buildBook(scene) {
  const grp = new THREE.Group(); scene.add(grp);
  const leather = new THREE.MeshStandardMaterial({ map: BM.leatherTex(), color: LEATHER, roughness: .7, side: THREE.DoubleSide });
  const edge = new THREE.MeshStandardMaterial({ map: BM.edgeTex(), roughness: .95 });
  const coverMat = new THREE.MeshStandardMaterial({ roughness: .55, color: 0xffffff, emissive: 0xffd8b0, emissiveIntensity: .22 });
  const insideMat = new THREE.MeshStandardMaterial({ map: F.endpaper, roughness: .95 });
  const boards = leather.clone();   // the edges of the front cover, which gets its own bites
  // back cover sits under the right-hand pages; the front cover is hinged at the spine
  const back = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .003), leather); back.position.z = -.0025; grp.add(back);
  const hinge = new THREE.Group(); grp.add(hinge);
  const front = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .003), [boards, boards, boards, boards, coverMat, insideMat]); hinge.add(front);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, 1, 12, 1, false, 0, PI), leather); spine.rotation.y = PI / 2; spine.position.z = -.004; grp.add(spine);
  // when the book is shut, a rounded spine wraps the whole thickness, from the back cover to the front
  const spineC = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true, 0, PI), leather); spineC.rotation.y = PI; spineC.visible = false; grp.add(spineC);
  const blocks = [-1, 1].map(s => { const b = new THREE.Mesh(BM.blockGeom(false, true), edge); grp.add(b); return b; });
  const mk = side => { const mesh = new THREE.Mesh(pageGeom(side), pageMat()); grp.add(mesh); return mesh; };
  const left = mk(-1), right = mk(1);
  const stubs = new THREE.Group(); grp.add(stubs);
  const tg = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 32, 28), tb = tg.clone(); const uv = tb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  const turnF = new THREE.Mesh(tg, pageMat(THREE.FrontSide)), turnB = new THREE.Mesh(tb, pageMat(THREE.BackSide)); turnF.visible = turnB.visible = false; grp.add(turnF, turnB);
  // light on the page in your lap. These stay put over your lap (they're not part of the book), and only reach
  // a short way, so a thrown book flies out of them instead of carrying a glow across the room.
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(BOOK_TILT, 0, 0)), at = v => v.applyQuaternion(q).add(BOOK_POS);
  const lamp = new THREE.PointLight(0xffb878, .8, 1.3, 1.2); lamp.position.copy(at(new THREE.Vector3(-.2, .28, .38))); scene.add(lamp);
  const glow = new THREE.PointLight(0xff8a40, 1.4, 1.4, 1.4); glow.position.copy(at(new THREE.Vector3(.35, .05, .5))); scene.add(glow);
  const body = new THREE.MeshStandardMaterial({ roughness: 1, alphaTest: .5, color: 0xffffff });
  // a second set of coordinates laid flat across the book (spine to fore-edge, bottom to top), so one mask
  // of where the dog has bitten chunks out cuts the covers, the page edges and the spine all in the same place
  const uv1 = (m, f) => BM.flatUV(m.geometry, f);
  const fly = new THREE.MeshStandardMaterial({ color: 0xf4ecdc, roughness: .95 }); // the first page, seen when the cover flaps open in the air
  uv1(back, x => x + .5); uv1(front, x => x + .5); uv1(blocks[0], x => .5 - x); uv1(blocks[1], x => x + .5); uv1(spine, () => .01); uv1(spineC, () => .01);
  return { grp, stubs, left, right, blocks, turnF, turnB, lamp, glow, back, hinge, front, spine, spineC, coverMat, edge, dryEdge: edge.map, leather, boards, leatherBase: LEATHER.clone(), body, fly, inside: insideMat, shrink: 1 };
}
function sizeBook() {
  const b = F.book, { pw, ph } = BOOK, W = pw + OVER, H = ph + OVER * 2;
  b.back.scale.set(W, H, 1); b.back.position.x = W / 2;
  b.front.scale.set(W, H, 1); b.front.position.x = W / 2;
  b.spine.scale.y = H; b.spineC.scale.y = H;
  b.blocks.forEach((bl, i) => { const s = i ? 1 : -1; bl.scale.x = pw - .022; bl.scale.y = ph - .003; bl.position.x = s * (pw / 2 + .0095); });
}

/* ---------------- page textures ---------------- */
const showing = p => F.mats.some(m => m.userData.p === p), nap = ms => new Promise(r => setTimeout(r, ms));
async function runPages() {
  if (F.pqBusy) return; F.pqBusy = true;
  try {
    while (F && F.pq.length) {
      const e = F.pq.shift(), p = e.p, live = () => F && F.cache.get(p) === e; if (!live()) continue;
      while (live() && F.active && F.turn && !showing(p)) await nap(40);
      if (!live()) continue;
      let c = null; try { c = await (F.hooks.pageCanvas && F.hooks.pageCanvas(p, 1100, { side: sideFor(p) })); } catch (er) { }
      if (!live() || !c) { e.loading = false; if (c) c.width = c.height = 0; continue; }
      while (live() && F.active && F.turn && !showing(p)) await nap(40);   // don't make a page turn stutter for a page you can't see yet
      if (!live()) { c.width = c.height = 0; continue; }
      e.loading = false; const t = tex(c); t.anisotropy = Math.min(8, F.renderer.capabilities.getMaxAnisotropy()); F.renderer.initTexture(t);
      t.image = { width: c.width, height: c.height }; c.width = c.height = 0; e.tex = t;
      if (e.old) { const o = e.old; e.old = null; setTimeout(() => o.dispose(), 0); }
      for (const m of F.mats) if (m.userData.p === p) setMat(m, p);
      F.hooks.onDrawn && F.hooks.onDrawn(p);
      await nap(16);
    }
  } finally { if (F) F.pqBusy = false; }
}
function pageTex(p, later) {
  const C = F.cache;
  if (p < F.first || p >= F.num) return p < F.first ? (F.endChew || F.endBurnt || F.endpaper) : F.blank;
  let e = C.get(p);
  if (!e) {
    // a page being redrawn keeps showing its old picture until the new one is ready
    const old = F.stale.get(p); F.stale.delete(p);
    e = { tex: null, loading: true, used: 0, old, p }; C.set(p, e);
    if (later) F.pq.push(e); else F.pq.unshift(e); runPages();
  } else if (!later && e.loading && F.pq.includes(e)) { F.pq.splice(F.pq.indexOf(e), 1); F.pq.unshift(e); }
  e.used = performance.now();
  if (C.size > 12) {
    const old = [...C.entries()].filter(([k]) => !F.mats.some(m => m.userData.p === k)).sort((a, b) => a[1].used - b[1].used);
    while (C.size > 12 && old.length) { const [k, v] = old.shift(); if (v.tex) v.tex.dispose(); if (v.old) v.old.dispose(); C.delete(k); }
  }
  return e.tex || e.old || F.loadingTex;
}
function setMat(m, p) { m.userData.p = p; const t = pageTex(p), fresh = !m.map; m.map = t; m.emissiveMap = t; if (fresh) m.needsUpdate = true; }
// Pages leave the book a whole leaf at a time (a page and its back), so the book is the list of leaves still in it.
// vp(i) is the i-th page still in the book: -1 is the endpaper, and anything past the end is blank.
const leafOf = p => (p - F.first) >> 1;
function rebuildSeq() {
  const torn = tornMap(), seq = []; F.gone = new Set();
  const out = q => { const t = torn[q]; return (t && !t.taped) || (F.tornNow && F.tornNow.has(q)); };
  for (let p = F.first; p < F.num; p += 2) { if (out(p) || (p + 1 < F.num && out(p + 1))) F.gone.add(leafOf(p)); else seq.push(p, p + 1); }
  F.seq = seq; F.real = seq.filter(p => p < F.num).length;
}
const vp = i => i < 0 ? F.first - 1 : i < F.seq.length ? F.seq[i] : F.num;
const Lp = k => vp(2 * k - 1), Rp = k => vp(2 * k), hasRight = k => Rp(k) < F.num;
const realPages = () => F.seq ? F.real : F.num - F.first;
// where page p sits in the book now; a page that's been torn out points at the next one still there
function vIndex(p) { if (p < F.first) return -1; let i = F.seq.indexOf(p); if (i >= 0) return i; i = F.seq.findIndex(q => q > p); return i < 0 ? Math.max(0, F.real - 1) : i; }
function prefetch() { const k = F.spread; for (const p of [vp(2 * k + 1), vp(2 * k + 2), vp(2 * k - 2), vp(2 * k - 3), vp(2 * k + 3), vp(2 * k + 4)]) if (p >= F.first && p < F.num) pageTex(p, true); }

/* ---------------- stubs of torn-out leaves ---------------- */
// Where leaves were torn out, their ragged stubs stay in the binding, standing up in the gutter between the pages.
function stubTex(p) {
  const S = F.stubTex; if (S.has(p)) return S.get(p);
  const e = { t: null }; S.set(p, e);
  Promise.resolve(F.hooks.pageCanvas && F.hooks.pageCanvas(p, 360, { raw: true })).then(c => {
    if (!F || F.stubTex !== S || !c) return; e.t = tex(c);
    for (const m of F.stubs.children) if (m.userData.p === p) { m.material.map = m.material.emissiveMap = e.t; m.material.color.copy(F.look.paper); m.material.needsUpdate = true; }
  }).catch(() => { });
  return e;
}
function clearStubs() { for (const m of [...F.stubs.children]) { F.stubs.remove(m); m.geometry.dispose(); m.material.dispose(); } }
function layoutStubs(k) {
  clearStubs(); if (!F.gone || !F.gone.size) return;
  const L = Lp(k), Rr = Rp(k), jl = L >= F.first ? leafOf(L) : -1, jr = Rr < F.num ? leafOf(Rr) : 1e9;
  let js = [...F.gone].filter(j => j > jl && j < jr).sort((a, b) => a - b); if (!js.length) return;
  if (js.length > 14) js = js.filter((_, i) => i % Math.ceil(js.length / 14) === 0);
  const { pw, ph } = BOOK, gz = l => l + .0004 - Math.min(l + .0014, .007), z0 = Math.max(-.0006, Math.min(gz(F.lift.l), gz(F.lift.r))) + .0005, n = js.length;
  js.forEach((j, i) => {
    const p = F.first + 2 * j, seed = j * 7.31 + 3, wide = 1.5 + .9 * (Math.sin(seed * 5.3) * .5 + .5), g = new THREE.PlaneGeometry(1, 1, 1, RSY), pos = g.attributes.position, uv = g.attributes.uv;
    for (let r = 0; r <= RSY; r++) for (let c = 0; c <= 1; c++) {
      const b = 1 - r / RSY, a = c ? raggedA(b, seed) * wide + Math.sin(b * 23 + seed) * .012 : 0, idx = r * 2 + c;
      pos.setXYZ(idx, pw * a, (b - .5) * ph, 0); uv.setXY(idx, a, b);
    }
    pos.needsUpdate = uv.needsUpdate = true; g.computeVertexNormals();
    const e = stubTex(p), m = pageMat(THREE.DoubleSide); m.alphaTest = 0;
    if (e.t) { m.map = m.emissiveMap = e.t; } else m.color.copy(F.look.paper).multiplyScalar(.95);
    const mesh = new THREE.Mesh(g, m); mesh.userData.p = p;
    // fanned out a little, like pages stuck up in the binding
    const f = n > 1 ? i / (n - 1) : .5, ang = PI * (.36 + .28 * f) + Math.sin(seed * 3.7) * .06;
    mesh.position.set((f - .5) * .0012, 0, z0); mesh.rotation.y = -ang; F.stubs.add(mesh);
  });
}

/* ---------------- spreads + turning ---------------- */
// spread k shows page 2k-1 on the left and 2k on the right (page 0 sits alone on the right, like a real book)
const spreadOf = p => Math.floor((Math.max(vIndex(p), 0) + 1) / 2);
const maxSpread = () => Math.floor(F.real / 2);

// ---- dog-ears (Dec 30, user: a bookmark folds the page's top outer corner; it should look like the real page folding over,
// and like tearing, you should see the page behind it). Each page in view has a corner flap: its front is the corner of
// the page itself, its back the same corner of the other side of the leaf (mirrored, as the turning page does), and
// where the corner was, the page underneath shows through (the next leaf down). It turns over about the fold line.
// v93: the corner is measured each frame, because the page's height follows each book's shape (BOOK.ph).
// The app says which pages are folded (hooks.isEar); a change on the page in view animates, a new page just shows it.
const EAR = .16, EAR_T = .55;
function buildEars(book) {
  return [-1, 1].map(side => {
    const page = side < 0 ? book.left : book.right;
    const tri = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(9), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(6), 2)); g.setIndex(side > 0 ? [0, 1, 2] : [0, 2, 1]); return g; };
    const flap = tri(), flapB = tri(), under = tri();
    under.setAttribute('color', new THREE.Float32BufferAttribute([.68, .66, .62, .68, .66, .62, 1, 1, 1], 3));   // (in the flap's shade at the crease)
    flapB.setAttribute('color', new THREE.Float32BufferAttribute([.88, .87, .85, .88, .87, .85, 1.04, 1.03, 1.01], 3));   // (the paper rounds over at the crease)
    const sh = new THREE.BufferGeometry(); sh.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3)); sh.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); sh.setIndex([0, 1, 2, 0, 2, 3]);
    const shm = new THREE.MeshBasicMaterial({ map: earShadow(), color: 0x1a120a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), shade = new THREE.Mesh(sh, shm);
    const fm = pageMat(THREE.FrontSide), bm = pageMat(THREE.BackSide), um = pageMat(THREE.FrontSide); fm.alphaTest = bm.alphaTest = um.alphaTest = 0; um.vertexColors = bm.vertexColors = true;
    for (const m of [fm, bm, um]) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; m.userData.p = null; }
    const front = new THREE.Mesh(flap, fm), back = new THREE.Mesh(flapB, bm), low = new THREE.Mesh(under, um);
    for (const m of [front, back, low, shade]) { m.visible = false; m.renderOrder = 1; page.add(m); }
    fm.transparent = bm.transparent = true; front.renderOrder = back.renderOrder = 3; shade.renderOrder = 2;   // (drawn after its shadow, so the shadow only shows past its edges)
    return { side, page, front, back, low, shade, sh, flap, flapB, under, th: 0, p: null, ph: 0 };
  });
}
let earSh = null;
function earShadow() {
  if (earSh) return earSh; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.shadowColor = '#fff'; g.shadowBlur = 11; g.shadowOffsetX = 1000; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(25.6 - 1000, 102.4); g.lineTo(102.4 - 1000, 102.4); g.lineTo(25.6 - 1000, 25.6); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.format = THREE.RGBAFormat; return earSh = t;
}
// the spread a page in view belongs to, and from it the other side of its leaf and the page under its corner
function earPages(E, p) {
  for (let k = F.spread - 2; k <= F.spread + 2; k++) {
    if (E.side > 0 && Rp(k) === p) return { back: Lp(k + 1), under: Rp(k + 1) };
    if (E.side < 0 && Lp(k) === p) return { back: Rp(k - 1), under: Lp(k - 1) };
  }
  return null;
}
function earMat(m, p) { if (m.userData.p === p) { const t = pageTex(p, true); if (m.map !== t) { m.map = m.emissiveMap = t; m.needsUpdate = true; } return; } setMat(m, p); if (!F.mats.includes(m)) F.mats.push(m); }
function stepEars(dt) {
  if (!F.ears) return false; let moving = false;
  for (const E of F.ears) {
    // (v94, user: a page folded on one side is folded on the other too: seen from the back, the corner is just missing,
    // the flap gone round behind it, and the page underneath shows through)
    const pm = E.page.material, p = pm.userData.p, ear = q => !!(F.hooks.isEar && q != null && q >= F.first && q < F.num && F.hooks.isEar(q)), pp0 = p != null ? earPages(E, p) : null;
    const own = ear(p), mate = !own && pp0 && ear(pp0.back), on = own || mate ? 1 : 0;
    if (E.mate !== mate) { E.mate = mate; E.p = null; }
    if (E.p !== p) { E.p = p; E.th = on; } else if (E.th !== on) { E.th = on > E.th ? Math.min(1, E.th + dt / EAR_T) : Math.max(0, E.th - dt / (EAR_T * .8)); moving = true; }
    const vis = E.th > .001; E.front.visible = E.back.visible = E.low.visible = E.shade.visible = vis && !E.mate; if (!vis) continue;
    const pp = pp0; E.low.visible = true; if (!pp) { E.front.visible = E.back.visible = E.low.visible = E.shade.visible = false; continue; }
    // the folded corner shows its own page, the back of its leaf and the page underneath, in the page's own light
    if (E.front.material.map !== pm.map) { E.front.material.map = pm.map; E.front.material.emissiveMap = pm.emissiveMap; E.front.material.needsUpdate = true; }
    earMat(E.back.material, pp.back); earMat(E.low.material, pp.under);
    for (const m of [E.front.material, E.back.material, E.low.material]) { m.color.copy(pm.color); m.emissive.copy(pm.emissive); m.emissiveIntensity = pm.emissiveIntensity * (m === E.low.material ? .8 : 1); }
    const { pw, ph } = BOOK, e = Math.min(pw, ph) * EAR, x0 = E.side * pw, xi = E.side * (pw - e), yt = ph / 2;
    if (E.ph !== ph) {   // corner UVs: the page's own (u from its left edge), and mirrored for the other side of the leaf
      E.ph = ph; const uv = (x, y) => [E.side > 0 ? x / pw : (x + pw) / pw, (y + yt) / ph], pts = [[xi, yt], [x0, yt - e], [x0, yt]];
      const f = pts.flatMap(q => uv(...q)), m = pts.flatMap(q => { const [u, v] = uv(...q); return [1 - u, v]; });
      E.flap.attributes.uv.array.set(f); E.under.attributes.uv.array.set(f); E.flapB.attributes.uv.array.set(m);
      for (const g of [E.flap, E.under, E.flapB]) g.attributes.uv.needsUpdate = true;
    }
    const lift = (E.side < 0 ? F.lift.l : F.lift.r) + .0004, z = q => pageZ(Math.abs(q[0]) / pw, q[1], lift);
    const a = new THREE.Vector3(xi, yt, z([xi, yt])), b = new THREE.Vector3(x0, yt - e, z([x0, yt - e])), c = new THREE.Vector3(x0, yt, z([x0, yt]));
    // over it goes: quick to lift, settling as it lands, and it never quite lies flat (paper springs back a little)
    const k = E.th, ease = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, ang = ease * (PI - .07);
    const ax = b.clone().sub(a).normalize(), cc = c.clone().sub(a).applyAxisAngle(ax, ang * E.side).add(a);
    cc.z += .00035 * Math.sin(ease * PI * .5);
    for (const g of [E.flap, E.flapB]) { const P = g.attributes.position; P.setXYZ(0, a.x, a.y, a.z); P.setXYZ(1, b.x, b.y, b.z); P.setXYZ(2, cc.x, cc.y, cc.z); P.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
    // the flap's shadow on the page: further out while it's up in the air, tucked in close once it lies down
    const up = Math.sin(ang), off = .0022 + .004 * up, S = E.sh.attributes.position, h = .0001; E.shade.material.opacity = .5 * Math.min(1, k * 3) * (1 - .35 * up);
    if (E.mate) { const U = E.under.attributes.position, d = .00015; U.setXYZ(0, a.x, a.y, a.z + d); U.setXYZ(1, b.x, b.y, b.z + d); U.setXYZ(2, c.x, c.y, c.z + d); U.needsUpdate = true; E.under.computeVertexNormals(); E.under.computeBoundingSphere(); E.low.material.emissiveIntensity = pm.emissiveIntensity * .9; continue; }
    // (a soft blurred triangle: the texture's inner triangle .2–.8 is the flap, the rest is its blur)
    const p0 = a.clone().add(new THREE.Vector3(-E.side * off * .3, -off * .3, 0)), e1 = b.clone().sub(a), e2 = cc.clone().sub(a).add(new THREE.Vector3(-E.side * off * .7, -off * .7, 0)); e2.z = 0;
    const M = (u, v) => p0.clone().addScaledVector(e1, (u - .2) / .6).addScaledVector(e2, (v - .2) / .6);
    [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([u, v], i) => { const q = M(u, v); S.setXYZ(i, q.x, q.y, z([q.x, q.y]) + h); }); S.needsUpdate = true; E.sh.computeBoundingSphere();
    const U = E.under.attributes.position, d = .00015; U.setXYZ(0, a.x, a.y, a.z + d); U.setXYZ(1, b.x, b.y, b.z + d); U.setXYZ(2, c.x, c.y, c.z + d); U.needsUpdate = true; E.under.computeVertexNormals(); E.under.computeBoundingSphere();
  }
  return moving;
}
// ---- sticky notes (v97, user: notes are small squares you tap to open, and they must not cover the words). On each page in
// view, the app's notes (hooks.pins(p) → [{id, y (0 top to 1, of the paper), color}]) are little sticky squares stuck to
// the page's outer edge, hanging out past it by 40%, so they sit over the margin, not the text. Tapping one: hooks.onPin(id).
const PIN_N = 10;
let pinTex = null;
function stickyTex() {
  if (pinTex) return pinTex; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 64, 64); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#e6e6e6'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, 64, 9);   // (the gummed strip along the top)
  g.beginPath(); g.moveTo(64, 46); g.lineTo(46, 64); g.lineTo(64, 64); g.closePath(); g.fillStyle = 'rgba(0,0,0,.28)'; g.fill();   // (a curled corner)
  g.beginPath(); g.moveTo(64, 46); g.lineTo(46, 64); g.lineTo(48, 48); g.closePath(); g.fillStyle = '#d8d8d8'; g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return pinTex = t;
}
function buildPins(book) {
  return [-1, 1].map(side => {
    const page = side < 0 ? book.left : book.right, list = [];
    for (let i = 0; i < PIN_N; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: stickyTex(), roughness: .85, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
      m.visible = false; m.renderOrder = 2; page.add(m); list.push(m);
    }
    return { side, page, list };
  });
}
function stepPins() {
  if (!F.pins || !F.hooks.pins) return;
  for (const S of F.pins) {
    const p = S.page.material.userData.p, pins = p != null && p >= F.first && p < F.num && S.page.visible ? F.hooks.pins(p) || [] : [];
    const { pw, ph } = BOOK, sz = pw * .1, lift = (S.side < 0 ? F.lift.l : F.lift.r) + .0009;
    S.list.forEach((m, i) => {
      const q = pins[i]; m.visible = !!q; if (!q) return;
      const x = S.side * (pw - sz * .1), y = (.5 - q.y) * ph, z = pageZ(Math.min(1, Math.abs(x) / pw), y, lift) + .0006 + i * .00004;
      m.position.set(x, y, z); m.scale.set(sz, sz, 1); m.rotation.set(0, 0, S.side * .03 * Math.sin(i * 2.3 + q.y * 9));
      m.material.color.set(q.color); m.userData.pin = q.id;
      m.material.emissive.set(q.color); m.material.emissiveIntensity = .32;   // (its own color glows a little, so the room's light doesn't wash it out to paper)
    });
  }
}
function tapPin(x, y) {
  if (!F.pins || !F.hooks.onPin) return false; setRay(x, y);
  const ms = F.pins.flatMap(S => S.list.filter(m => m.visible)); if (!ms.length) return false;
  const h = ray.intersectObjects(ms, false)[0]; if (!h) return false;
  F.hooks.onPin(h.object.userData.pin, x, y); return true;
}
function showSpread(k) {
  F.spread = k = clamp(k, 0, maxSpread());
  setMat(F.book.left.material, Lp(k)); setMat(F.book.right.material, Rp(k));
  const frac = F.real > 0 ? clamp((2 * k) / F.real, 0, 1) : 0, T = BM.pagesThick(F.first + realPages()) * BM.flatK(F.flatL || 0); F.lift.T = T;
  const tl = Math.max(.0012, T * frac), tr = Math.max(.0012, T * (1 - frac));
  F.lift.l = tl; F.lift.r = tr;
  const [bl, br] = F.book.blocks; bl.scale.z = tl; bl.position.z = tl / 2; br.scale.z = tr; br.position.z = tr / 2; shapeBlock(bl, -1); shapeBlock(br, 1);
  curvePage(F.book.left.geometry, -1, tl + .0004); curvePage(F.book.right.geometry, 1, tr + .0004);
  layoutStubs(k); prefetch();
}
function shapeTurn(theta) {
  const { pw } = BOOK, gs = [F.book.turnF.geometry, F.book.turnB.geometry];
  const zb = lerp(F.lift.r, F.lift.l, theta / PI) + .0012, cols = 33, ds = pw / (cols - 1), bend = Math.sin(theta) * .9;
  const xs = [], zs = []; let x = 0, z = zb;
  for (let i = 0; i < cols; i++) { const s = i / (cols - 1); xs.push(x); zs.push(z); const a = theta + bend * s * s * (F.turn && F.turn.dir < 0 ? -1 : 1); x += Math.cos(a) * ds; z += Math.sin(a) * ds; }
  const sT = lerp(F.lift.r, F.lift.l, theta / PI), lies = Math.pow(Math.cos(theta), 2);   // (starts and ends lying just like the page it leaves or lands on)
  for (const g of gs) { const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const col = i % cols, s = col / (cols - 1), y = pos.getY(i); pos.setX(i, xs[col]); pos.setZ(i, zs[col] + arch(s, sT) * lies + wave(s, y) + sT * (swell(s, y) - 1)); } pos.needsUpdate = true; g.computeVertexNormals(); }
}
// dir +1: right page flips over to the left (forward). dir -1: left page flips back to the right.
function beginTurn(dir) {
  const k = F.spread; if (dir > 0 && k >= maxSpread()) return null; if (dir < 0 && k <= 0) return null;
  const b = F.book;
  if (dir > 0) { setMat(b.turnF.material, Rp(k)); setMat(b.turnB.material, Lp(k + 1)); setMat(b.right.material, Rp(k + 1)); }
  else { setMat(b.turnF.material, Rp(k - 1)); setMat(b.turnB.material, Lp(k)); setMat(b.left.material, Lp(k - 1)); }
  b.turnF.visible = b.turnB.visible = true;
  // up close, the camera glides across with the page
  F.turn = { dir, theta: dir > 0 ? 0 : PI, target: null, from: k, follow: F.view.side === (dir > 0 ? 1 : -1) ? F.view.side : 0 };
  shapeTurn(F.turn.theta);
  return F.turn;
}
function endTurn(done) {
  const t = F.turn; if (!t) return; F.turn = null; const b = F.book; b.turnF.visible = b.turnB.visible = false;
  showSpread(done ? t.from + t.dir : t.from);
  if (t.follow) { if (done) F.view.side = -t.follow; aimCamera(true); }
  if (done) { F.hooks.onTurn && F.hooks.onTurn(t.dir); reportPage(); }
}
function animateTurn(dt) {
  const t = F.turn; if (!t || t.target == null) return;
  const d = t.target - t.theta; t.theta += Math.sign(d) * Math.min(Math.abs(d), 5.5 * dt * (.35 + Math.abs(d)));
  shapeTurn(t.theta);
  if (Math.abs(t.target - t.theta) < .002) endTurn(t.target === (t.dir > 0 ? PI : 0));
}
function turnPage(dir) { stir(); if (F.turn || F.rip || F.soaking || F.closed || F.fly || F.burning || F.toss || F.grounded || F.fetch || F.out || F.eaten || F.boom || F.transit) return false; const t = beginTurn(dir); if (!t) return false; t.target = dir > 0 ? PI : 0; return true; }
function reportPage() {
  const k = F.spread, side = F.view.side;
  let p = side < 0 ? Lp(k) : Rp(k); if (p >= F.num) p = Lp(k); if (p < F.first) p = F.first;
  F.page = clamp(p, 0, F.num - 1); F.hooks.onPage && F.hooks.onPage(F.page);
}

/* ---------------- the front cover: closing and opening ---------------- */
function closeCover() {
  if (F.boom || F.transit || F.turn || F.rip || F.fly || F.burning || F.soaking || F.ashes || F.fetch || F.out || F.eaten) return;
  F.viewBefore = F.view.side; F.cover.target = 0; F.closing = true; setSide(0); F.hooks.sfx && F.hooks.sfx('swish');
}
function openCover() { F.cover.target = PI; F.closed = false; if (F.viewBefore) setSide(F.viewBefore); F.hooks.sfx && F.hooks.sfx('swish'); }
function closedShift() { return -(BOOK.pw + OVER) / 2 * (1 - F.cover.ang / PI); }
function lapPose() { const q = bookFrame().q; return { p: BOOK_POS.clone().add(new THREE.Vector3(closedShift(), 0, 0).applyQuaternion(q)), q }; }
function stepCover(dt) {
  const c = F.cover, b = F.book;
  if (c.ang !== c.target) { const d = c.target - c.ang; c.ang += Math.sign(d) * Math.min(Math.abs(d), dt * 4.2 * (.3 + Math.abs(d) / PI)); if (Math.abs(c.target - c.ang) < .003) c.ang = c.target; }
  if (c.ang === 0 && F.closing) { F.closing = false; F.closed = true; }
  const open = c.ang / PI;
  // while closed, the right-hand block stands in for the whole book
  const thick = lerp(F.lift.T, F.lift.r, open), br = b.blocks[1]; br.scale.z = thick; br.position.z = thick / 2;
  const shut = c.ang <= PI * .5, { pw } = BOOK, x1 = pw / 2 + .0095 + (pw - .022) * b.shrink / 2, x0 = shut ? .003 : pw / 2 + .0095 - (pw - .022) * b.shrink / 2;
  br.scale.x = x1 - x0; br.position.x = (x0 + x1) / 2; shapeBlock(br, 1);
  // a swollen book won't close flat: the cover rests on the fat outer edge of the pages
  const sp = thick * swell(0), gape = Math.atan2(thick * (swell(1) - swell(0)), pw) * (1 - open);
  const L0 = F.flap; if (L0.coverVel > .002 || L0.coverAng || L0.backAng || L0.frontV || L0.backV) { BM.stepFlaps(L0, dt, F.time); if (L0.coverVel < .01 && L0.coverAng > -.002 && L0.backAng < .002) Object.assign(L0, { coverVel: 0, coverAng: 0, backAng: 0, frontV: 0, backV: 0 }); }
  const bw = (BOOK.pw + OVER) / 2; b.back.rotation.y = L0.backAng; b.back.position.x = bw * Math.cos(L0.backAng); b.back.position.z = -.0025 - bw * Math.sin(L0.backAng);
  b.hinge.rotation.y = -(c.ang + gape) + (shut ? L0.coverAng : 0); b.hinge.position.z = lerp(sp + .0017, -.0025, open);
  const flat = c.ang > PI - .01;
  b.left.visible = flat; b.blocks[0].visible = flat; b.right.visible = !shut; b.stubs.visible = flat;
  const spineOk = F.burnL < .6; b.spine.visible = spineOk && !shut; b.spineC.visible = spineOk && shut;
  if (shut) { const z0 = -.004, z1 = sp + .0034, hs = (z1 - z0) / 2; b.spineC.position.set(.0015, 0, z0 + hs); b.spineC.scale.x = .0035 + hs * .55; b.spineC.scale.z = hs; }
  if (!F.fly && !F.burning && !F.soaking && !F.lifting && !F.toss && !F.grounded && !F.fetch && !F.out && !F.boom) { const L = lapPose(); b.grp.position.copy(L.p); b.grp.quaternion.copy(L.q); }
}

/* ---------------- burning + throwing the closed book ---------------- */
function loadCover() {
  const info = F.hooks.coverInfo ? F.hooks.coverInfo() : null; if (!info) return;
  F.coverInfo = info; F.burnL = info.burn || 0; F.wetL = info.wet || 0; F.crinkle = info.crinkle || 0; F.charrer = null;
  F.chewL = info.chew || 0; F.bites = (info.bites || []).map(b => ({ ...b })); F.slobL = info.slob || 0; F.flatL = info.flat || 0; F.tracks = (info.tracks || []).map(t => ({ ...t })); F.gooL = info.goo || 0; F.leafs = (info.leafs || []).map(t => ({ ...t })); F.eaten = F.chewL >= .999; updateBiteMask();
  F.book.leatherBase.copy(LEATHER); setWetLook(); F.endBurnt = null; F.book.inside.map = F.endpaper; F.book.inside.alphaTest = F.bites.length ? .5 : 0; F.book.inside.needsUpdate = true; chewEndpaper();
  const apply = img => {
    if (!F || F.coverInfo !== info) return;
    if (img) F.book.leatherBase.copy(BM.avgColor(img)).multiplyScalar(.92);
    F.charrer = F.hooks.makeCharrer ? F.hooks.makeCharrer(img, info.seed, info.title) : null;
    if (!F.charrer) return;
    charSet(F.burnL, false, 0);
    if (F.burnL >= .999) { F.ashes = true; F.ashGlow = 0; F.book.grp.visible = false; setAshPile(BOOK_POS.clone().add(new THREE.Vector3(0, -.03, .02)), 1.4); label('Only ashes left. Tap here to see the librarian', true); }
    else if (F.eaten) { F.book.grp.visible = false; label('The dog ate this one. Tap here to see the librarian', true); }
    if (F.coverTex) F.coverTex.dispose();
    F.coverTex = tex(F.charrer.canvas); F.book.coverMat.map = F.coverTex; F.book.coverMat.emissiveMap = F.coverTex; F.book.coverMat.needsUpdate = true;
    setBurnLook(F.burnL);
    if (F.burnL > 0 && F.hooks.charPage) {
      const c = cv(F.endpaper.image.width * 2, F.endpaper.image.height * 2); c.getContext('2d').drawImage(F.endpaper.image, 0, 0, c.width, c.height);
      Promise.resolve(F.hooks.charPage(c, -1)).then(() => { if (!F || F.coverInfo !== info) return; F.endBurnt = tex(c); F.book.inside.map = F.endBurnt; F.book.inside.alphaTest = .5; F.book.inside.needsUpdate = true; chewEndpaper(); });
    }
  };
  if (info.src) { const img = new Image(); img.onload = () => apply(img); img.onerror = () => apply(null); img.src = info.src; } else apply(null);
}
function charSet(L, live, t) {
  F.charrer.set(L, live, t);
  if ((F.wetL > 0 || F.crinkle > 0) && F.hooks.wetCover) F.hooks.wetCover(F.charrer.canvas, F.wetL, F.crinkle, F.coverInfo ? F.coverInfo.seed : 1);
  if ((F.flatL > 0 || (F.tracks && F.tracks.length)) && F.hooks.flatCover) F.hooks.flatCover(F.charrer.canvas, F.flatL, F.tracks, F.coverInfo ? F.coverInfo.seed : 1);
  if ((F.gooL > 0 || (F.leafs && F.leafs.length)) && F.hooks.gooCover) F.hooks.gooCover(F.charrer.canvas, F.gooL, F.leafs, F.coverInfo ? F.coverInfo.seed : 1);
  if (((F.bites && F.bites.length) || F.slobL > 0) && F.hooks.chewCover) F.hooks.chewCover(F.charrer.canvas, F.bites || [], F.slobL || 0);
}
function updateBody() {
  if (!F.charrer) return;
  const c = BM.charBody(F.charrer.canvas, F.bodyCv);
  if (c !== F.bodyCv) { F.bodyCv = c; if (F.bodyTex) F.bodyTex.dispose(); F.bodyTex = tex(c); F.bodyTex.channel = 1; F.book.body.map = F.bodyTex; F.book.body.needsUpdate = true; }
  F.bodyTex.needsUpdate = true;
}
function setBurnLook(L) {
  // black by 70%; past 40% the outline burns away, so the square parts underneath pull in behind the ragged cover
  const b = F.book, D = { burn: L, wet: F.wetL, crinkle: F.crinkle, slob: F.slobL, flat: F.flatL, goo: F.gooL };
  BM.damageLook(D, b.edge, b.leather, b.leatherBase); b.boards.color.copy(b.leather.color); b.boards.roughness = b.leather.roughness; b.fly.color.set(0xf4ecdc).multiply(b.edge.color); b.coverMat.roughness = BM.coverRough(D);
  const shrink = BM.burnShrink(L);
  b.back.scale.x = (BOOK.pw + OVER) * shrink; b.back.scale.y = (BOOK.ph + OVER * 2) * shrink; b.back.position.x = (BOOK.pw + OVER) / 2;
  b.blocks.forEach(bl => { bl.scale.y = (BOOK.ph - .003) * shrink; }); b.shrink = shrink;
  shapeBlock(b.blocks[0], -1); shapeBlock(b.blocks[1], 1);
  b.coverMat.alphaTest = L > .4 || (F.bites && F.bites.length) ? .5 : 0; b.coverMat.needsUpdate = true;
  // past 45% the whole book burns away along the cover's ragged outline, not just the cover
  const ragged = L > .45 && F.charrer;
  if (ragged) updateBody();
  b.blocks.forEach((bl, i) => { bl.material = ragged ? b.body : i ? [b.edge, b.edge, b.edge, b.edge, b.fly, b.edge] : b.edge; });
  b.back.material = ragged ? b.body : b.leather;
  for (let i = 0; i < 4; i++) b.front.material[i] = ragged ? b.body : b.boards;
  b.front.material[5] = ragged ? b.body : b.inside;
  const C = F.crinkle || 0;
  const em = C > .02 ? wetEdgeTex() : b.dryEdge; if (b.edge.map !== em) { b.edge.map = em; b.edge.needsUpdate = true; }
}
function setWetLook() {
  setBurnLook(F.burnL);
  const sw = Math.round((F.crinkle || 0) * 30); if (sw !== F.swellK) { F.swellK = sw; if (!F.turn) showSpread(F.spread); }
}
function stageLabel() {
  const pct = Math.round(F.burnL * 100), L = F.burnL;
  const s = L < .3 ? `Scorched ${pct}%` : L < .7 ? `On fire! ${pct}%` : `Charred black ${pct}%`;
  return `${s}. Tap the book to pull it out, or tap here to grab the poker`;
}
function label(t, button) { F.label.textContent = t || ''; F.label.style.opacity = t ? 1 : 0; F.label.style.pointerEvents = button ? 'auto' : 'none'; F.labelAct = typeof button === 'function' ? button : button ? () => F.hooks.onNewCopy && F.hooks.onNewCopy() : null; }
function ashPile() {
  const g = new THREE.SphereGeometry(1, 24, 12, 0, PI * 2, 0, PI / 2), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), n = 1 + .25 * Math.sin(x * 9) * Math.cos(z * 7) + .15 * Math.sin(x * 23 + z * 19); pos.setXYZ(i, x * n, y * .35 * n, z * n); }
  g.computeVertexNormals();
  // soft grey ash, flecked white and black, with a few embers that glow for a while and then go cold
  const c = cv(256, 256), cg = c.getContext('2d'), e = cv(256, 256), eg = e.getContext('2d'), r = rng(5);
  cg.fillStyle = '#8f8b86'; cg.fillRect(0, 0, 256, 256); eg.fillStyle = '#000'; eg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) { const k = r(), l = k < .14 ? 14 + r() * 18 : k < .34 ? 80 + r() * 14 : 46 + r() * 30; cg.fillStyle = `hsla(30,${r() * 6}%,${l}%,${.35 + r() * .5})`; cg.fillRect(r() * 256, r() * 256, 1 + r() * 3, 1 + r() * 2); }
  for (let i = 0; i < 30; i++) { cg.fillStyle = `rgba(${14 + r() * 20 | 0},${11 + r() * 12 | 0},${9 + r() * 8 | 0},.85)`; cg.beginPath(); cg.ellipse(r() * 256, r() * 256, 2 + r() * 7, 1 + r() * 3, r() * 3, 0, 7); cg.fill(); }
  for (let i = 0; i < 70; i++) { const x = r() * 256, y = r() * 256, s = 1 + r() * 3.5, gr = eg.createRadialGradient(x, y, 0, x, y, s * 2.2); gr.addColorStop(0, 'rgba(255,170,90,1)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); eg.fillStyle = gr; eg.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); }
  const map = tex(c, true, 1), em = tex(e, true, 1); map.repeat.set(2, 2); em.repeat.set(2, 2);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, color: 0xaab4be, roughness: 1, emissive: 0xff5a1a, emissiveMap: em, emissiveIntensity: 0 }));
  m.visible = false; F.scene.add(m); return m;
}
function setAshPile(at, k) { const a = F.ash; a.visible = k > 0; a.position.copy(at); a.position.y -= .02; a.scale.set(.09 * k + .001, .09 * k + .001, .07 * k + .001); }
/* --- throwing --- */
// Which way and how fast something leaves your hand. In the garden and the park the flick decides how far it goes
// and in which direction, and the throw is lobbed as high as the place allows: out from under the garden's low eave
// without clipping the beam, and never off the edge of the park.
const EAVES = [GD.edgeZ + .07, GD.eaveZ];
function aimThrow(from, vxPx, vyPx, tall) {
  const flick = clamp(-vyPx, .4, 9), s = flick < 3.5 ? flick : 3.5 + (flick - 3.5) * .4;   // a wild flick still goes further, but not off the map
  if (F.env === 'fire') { 
    // a hard flick goes in flat and fast, under the top of the fireplace, instead of up into the stone
    const f = Math.min(flick, 4.5), vz = f * 1.85, t = (from.z - FP.z) / vz, top = FP.y0 + FP.h - tall - .06;
    return new THREE.Vector3(clamp(vxPx * 2, -3.2, 3.2), Math.min(.45 + f * 1.15, (top - from.y) / t + 4.9 * t), -vz);   // (v94: sideways flicks go wider)
  }
  if (F.env === 'city') return aimCity(from, vxPx, vyPx, tall);
  if (F.env === 'yard') return aimYard(from, vxPx, vyPx, tall);
  const rain = F.env === 'rain', g = 9.8, drop = from.y - (rain ? GD.groundY : 0) - .04;
  let dir = clamp(1.25 * vxPx / Math.max(.8, -vyPx), -1.15, 1.15) /* (v94: sideways flicks go wider; was .75 and ±.7) */, R = rain ? 2.6 * Math.pow(s, .95) : 1.9 * Math.pow(s, 1.12);
  if (rain) {
    // a throw that's about right for the big puddle is nudged toward it
    const P = GD.puddles[0], want = from.z - P.z, side = Math.abs(from.x + dir * want - P.x);
    if (side < P.rx && Math.abs(R - want) < 1.7) R = want + (R - want) * .5;
    // and one heading straight at a post slips past it
    const d = from.z - EAVES[0]; if (d > .1) for (const px of [-2.1, .4]) { const off = from.x + dir * d - px, gap = .075 + tall * .8; if (Math.abs(off) < gap) dir = (px + (Math.sign(off) || -1) * gap - from.x) / d; }
    R = Math.min(R, from.z + 10.1);
  } else {
    R = clamp(R, 1.3, from.z + 10.6);
    if (Math.abs(dir) > .01) R = Math.min(R, (4.9 - Math.sign(dir) * from.x) / Math.abs(dir));
  }
  let k = .62, vz = 1;
  for (; k > -.15; k -= .02) {
    vz = R / Math.sqrt(2 * Math.max(.05, drop + k * R) / g);
    if (!rain || EAVES.every(z => { const d = from.z - z; return d <= 0 || from.y + k * d - g / 2 * (d / vz) ** 2 + tall < 1.38; })) break;
  }
  return new THREE.Vector3(vz * dir, vz * k, -vz);
}
// the closed book as a solid slab: how big it is and where its middle sits, seen from the spine (where the model's origin is)
function bookSlab() { const t = F.lift.T * swell(.7) + .0065; return { half: new THREE.Vector3((BOOK.pw + OVER) / 2, BOOK.ph / 2 + OVER, t / 2), off: new THREE.Vector3((BOOK.pw + OVER) / 2, 0, t / 2 - .004) }; }
function bookMid() { const g = F.book.grp; return bookSlab().off.applyQuaternion(g.quaternion).add(g.position); }
// turn the book about its middle (or its spine, once it's been picked up)
function turnAbout(q, k, keep) { const g = F.book.grp, a = bookMid(); g.quaternion.slerp(q, k); if (keep) g.position.add(a.sub(bookMid())); }
// a real throw: the flick sets the book's speed and spin, then its weight and corners and whatever it hits decide where it ends up
function throwBook(vxPx, vyPx) {
  if (F.env === 'space') { boom(vxPx, vyPx); return; }
  F.lifting = null; F.watch = null; F.pet = null;
  const g = F.book.grp, { half, off } = bookSlab(), mid = bookMid(), v = aimThrow(mid, vxPx, vyPx, half.y), sp = clamp(-vyPx, 0, 4), side = clamp(vxPx, -2, 2);
  const w = new THREE.Vector3(-2 - sp * 1.3 + (Math.random() - .5) * 1.5, -side * 1.6 + (Math.random() - .5) * 1.2, -side * .8 + (Math.random() - .5) * 1.6);
  const b = slab(mid, g.quaternion, half, v, w);
  F.toss = { b, v: b.v, off, t: 0, inBox: false };
  F.flap.coverVel += .35;
  if (F.env === 'park' && F.dog) { dropSide(); F.fetch = { phase: 'air', hold: 1 }; F.dogQueue = F.dogQueue.filter(b => F.balls.includes(b)); if (F.dj && F.dj.kind === 'ball' && F.dj.b) { F.dj.b.dog = false; if (!F.dj.b.v) F.dj.b.v = new THREE.Vector3(); } F.pack.play = null; wake(60); { const T = F.dogs.length < 2 && Math.random() < .2 ? invite() : null; if (T) F.pack.next = Infinity; } startJob({ kind: 'book', phase: 'chase', bites0: F.bites.length, tugAt: 2.5 + Math.random() * 5, tugs: F.dogs.length > 1 && (Math.random() < .15 + .1 * (F.tugMiss || 0) || !(F.tugMiss = (F.tugMiss || 0) + 1)) }); onYourMarks(); F.watch = 'dog'; sfx('bark', 1); label(''); }
  if (F.env === 'city') { F.out = { phase: 'air', t: 0, hits: 0, cars: 0 }; F.focus = mid.clone(); F.watch = 'street'; label(''); }
  if (F.env === 'yard') { const thru = YD.open > .55; F.out = { phase: thru ? 'air' : 'in', t: 0, hits: 0 }; F.toss.thru = thru; F.toss.near = []; F.catPet = null; F.focus = mid.clone(); F.watch = thru ? 'yard' : null; label(''); }
  aimCamera(); F.hooks.sfx && F.hooks.sfx('tap');
}
const BED_Y = () => FLOOR_Y() + .1;
// what a corner of the book is touching, room by room
function fireSurfaces(p, hit) {
  const y1 = FP.y0 + FP.h, hw = FP.w / 2, hearthZ = FP.z + .745, hearthX = (FP.w + 1.4) / 2;
  if (p.z < FP.z) {
    const bed = BED_Y(), back = FP.z - FP.depth + .06, over = Math.abs(p.x) - hw, top = p.y - y1, front = FP.z - p.z;
    if (over > 0 || top > 0) { // in the stone around the opening: out the shortest way
      if (over > 0 && over < front && top <= 0) hit(-Math.sign(p.x), 0, 0, over, .25, .5);
      else if (top > 0 && top < front && over <= 0) hit(0, -1, 0, top, .15, .4);
      else hit(0, 0, 1, front, .25, .5);
    }
    if (p.z < back) hit(0, 0, 1, back - p.z, .2, .5);
    if (p.y < bed) hit(0, 1, 0, bed - p.y, .15, .8);
  } else {
    const w = F.room && F.room.wood; if (w && p.x > w.x0 && p.x < w.x1 && p.y < w.y1 && p.z < w.z1) { const u = w.y1 - p.y, s = w.x1 - p.x, f = w.z1 - p.z; if (u <= s && u <= f) hit(0, 1, 0, u, .15, .7); else if (f <= s) hit(0, 0, 1, f, .2, .5); else hit(1, 0, 0, s, .2, .5); }
    const on = p.z <= hearthZ && Math.abs(p.x) < hearthX && p.y < FP.y0;
    if (on) { const up = FP.y0 - p.y, out = hearthZ - p.z; if (out < up && out < .12) hit(0, 0, 1, out, .2, .5); else hit(0, 1, 0, up, .25, .5); }
    else if (p.y < 0) hit(0, 1, 0, -p.y, .25, .5);
  }
  const R = F.room, M = R.mantel; if (M && p.z < M.z && Math.abs(p.x) < M.x && p.y > M.y0 && p.y < M.y1) { const a = M.z - p.z, b = M.y1 - p.y, c = p.y - M.y0; if (b < a && b < c) hit(0, 1, 0, b, .15, .6); else if (a < c) hit(0, 0, 1, a, .25, .5); else hit(0, -1, 0, c, .15, .4); }
  if (Math.abs(p.x) > 4.2) hit(-Math.sign(p.x), 0, 0, Math.abs(p.x) - 4.2, .3, .4);
  if (p.z > .8) hit(0, 0, -1, p.z - .8, .3, .4);
}
const _cp = new THREE.Vector3(), _cz = new THREE.Vector3();
function hitCols(p, hit) {
  for (const c of F.toss.near) { _cp.copy(p); _cz.set(0, 0, 0); if (!collide(_cp, _cz, .008, 0, _hitN, [c])) continue; const pen = _cp.distanceTo(p); if (pen > 1e-5) hit(_hitN.x, _hitN.y, _hitN.z, pen, .25, .5); }
}
function gardenSurfaces(p, hit) {
  if (p.z > GD.eaveZ) { const c = ceilY(p.z); if (p.y > c) hit(0, -1, 0, p.y - c, .15, .3); }
  if (p.z > GD.edgeZ && Math.abs(p.x) < GD.porchW) {
    if (p.y < GD.porchY) { const up = GD.porchY - p.y, out = p.z - GD.edgeZ; if (out < up) hit(0, 0, -1, out, .25, .4); else hit(0, 1, 0, up, .25, .45); }
  } else if (p.y < GD.groundY) hit(0, 1, 0, GD.groundY - p.y, .12, .75);
  if (!F.toss.wet) hitCols(p, hit);
  if (Math.abs(p.x) > 6) hit(-Math.sign(p.x), 0, 0, Math.abs(p.x) - 6, .3, .4);
  if (p.z < -10.8) hit(0, 0, 1, -10.8 - p.z, .3, .4);
  if (p.z > .8) hit(0, 0, -1, p.z - .8, .3, .4);
}
function parkSurfaces(p, hit) {
  if (p.y < 0) hit(0, 1, 0, -p.y, .22, .75);
  hitCols(p, hit);
  const T = F.toss, B = LAWN; if (T.b.p.z < B.z1 - .1) T.out = true;
  if (p.x < B.x0) hit(1, 0, 0, B.x0 - p.x, .2, .4); else if (p.x > B.x1) hit(-1, 0, 0, p.x - B.x1, .2, .4);
  if (p.z < B.z0) hit(0, 0, 1, B.z0 - p.z, .2, .4); else if (T.out && p.z > B.z1) hit(0, 0, -1, p.z - B.z1, .2, .4);
}
// the part of the park things can land on: all of it is grass the dog can get to
const LAWN = { x0: -5.7, x1: 5.7, z0: -11.8, z1: -.8 };
function keepOnLawn(p, v, r) {
  const B = LAWN;
  if (p.x < B.x0 + r) { p.x = B.x0 + r; v.x = Math.abs(v.x) * .2; } else if (p.x > B.x1 - r) { p.x = B.x1 - r; v.x = -Math.abs(v.x) * .2; }
  if (p.z < B.z0 + r) { p.z = B.z0 + r; v.z = Math.abs(v.z) * .2; }
  if (p.z > B.z1 && v.z > 0) v.z *= -.2;
}
function stepToss(dt) {
  const T = F.toss; if (!T) return;
  const g = F.book.grp, B = T.b, env = F.env, cols = env === 'rain' ? GD.cols : env === 'park' ? PK.cols : env === 'city' ? CT.cols : env === 'yard' ? YD.cols : null; T.t += dt;
  if (env === 'city' && meetStreet(T)) return;
  if (env === 'yard' && meetYard(T)) return;
  if (cols) T.near = nearCols(cols, B.p, B.rad + B.v.length() * dt + .05);
  if (T.wet) { B.v.multiplyScalar(Math.exp(-7 * dt)); B.w.multiplyScalar(Math.exp(-8 * dt)); }
  stepSlab(B, dt, env === 'rain' ? gardenSurfaces : env === 'park' ? parkSurfaces : env === 'city' ? citySurfaces : env === 'yard' ? yardSurfaces : fireSurfaces);
  g.quaternion.copy(B.q); g.position.copy(B.p).sub(T.off.clone().applyQuaternion(B.q));
  BM.shakeFlaps(F.flap, B.w.length(), B.contact ? 0 : B.v.length(), dt);
  if (env === 'fire' && B.p.z < FP.z) T.inBox = true;
  if (env === 'rain' && !T.wet && B.contact && B.p.y < GD.groundY + B.half.y && B.p.z < GD.edgeZ) {
    const pd = inPuddle(B.p.x, B.p.z);
    if (pd) { T.wet = pd; const k = clamp(B.hard / 4, .35, 1); F.garden.splash(B.p, k); F.hooks.sfx && F.hooks.sfx('splash', k); B.v.multiplyScalar(.3); }
  }
  if (B.hard > 1.1 && !T.wet && (!T.thud || T.t - T.thud > .07)) { T.thud = T.t; F.hooks.sfx && F.hooks.sfx('thud', Math.min(1, B.hard / 5)); }
  if (B.still > .15 || (T.wet && B.contact && B.v.length() < .5) || T.t > 7) landed(T);
}
// it's come to rest
function landed(T) {
  const g = F.book.grp, yaw = new THREE.Euler().setFromQuaternion(g.quaternion, 'YXZ').y; F.toss = null;
  if (F.env === 'fire' && T.b.p.z < FP.z) {
    // in the fire: it settles leaning on the logs and catches
    F.restQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.62, clamp(yaw, -.6, .6), 0, 'YXZ'));
    F.bookVel.set(0, 0, 0); F.bookSpin = 0;
    F.burning = { t: 0, rt: 0 }; F.fireSpot = g.position.clone(); F.watch = 'fire'; aimCamera();
    F.hooks.sfx && (F.hooks.sfx('whoosh'), F.hooks.sfx('fireLevel', .9));
    sparksAt(g.position, 40, 1.2); label(stageLabel(), () => holdPoker(true));
  } else if (T.wet) {
    // in the puddle: it lies there soaking up water, whichever way up it landed
    const up = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion).y >= 0 ? 1 : -1, x = new THREE.Vector3(1, 0, 0).applyQuaternion(g.quaternion), a = Math.atan2(-x.z, x.x);
    F.restQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(up > 0 ? -PI / 2 : PI / 2, 0, 0)));
    const deep = inPuddle(T.b.p.x, T.b.p.z) === GD.puddles[0];
    F.soaking = { at: F.time, t: 0, rt: 0, rip: 0, up, y: GD.groundY + (up > 0 ? -.003 : T.b.half.z * 2 - .007) }; F.fireSpot = T.b.p.clone();
    if (deep) { F.soaking.from = T.b.p.clone(); F.soaking.to = F.fireSpot = F.garden.pond.rest(T.b.p); }   // it'll go to the bottom, sliding down the bank to where it's level
    F.watch = 'fire'; aimCamera();
    label(soakLabel(), pullOutWater);
  } else if (F.out && F.env === 'yard') landedYard(T);
  else if (F.out) landedStreet(T);
  else if (F.fetch) F.fetch.phase = 'ground';
  else { F.grounded = { t: F.time }; label('Missed!'); }   // it lies where it fell for a moment, then comes back to you
}
function flyHome(dur = .8, arc = .4) {
  const L = lapPose();
  F.fly = { t: 0, dur, from: { p: F.book.grp.position.clone(), q: F.book.grp.quaternion.clone() }, to: L, arc, spin: 0, then: 'lap' };
}
function stepFly(dt) {
  const f = F.fly; if (!f) return;
  f.t = Math.min(1, f.t + dt / f.dur); const k = f.then === 'fire' ? f.t : ease(f.t), g = F.book.grp;
  g.position.lerpVectors(f.from.p, f.to.p, k); g.position.y += f.arc * 4 * k * (1 - k);
  g.quaternion.slerpQuaternions(f.from.q, f.to.q, k);
  if (f.spin) g.rotateZ(f.spin * Math.sin(k * PI));
  if (f.t >= 1) {
    F.fly = null;
    if (f.then === 'fire') {
      F.burning = { t: 0, rt: 0 }; F.fireSpot = F.book.grp.position.clone(); F.restQ = F.book.grp.quaternion.clone(); F.hooks.sfx && (F.hooks.sfx('thud'), F.hooks.sfx('whoosh'), F.hooks.sfx('fireLevel', .9));
      for (const e of F.room.ev) { e.life = e.max; }
      label(stageLabel(), () => holdPoker(true));
    } else { F.watch = null; aimCamera(); }
  }
}
function stepBurn(dt) {
  const B = F.burning, R = F.room;
  // right next to the coals the fire light would wash the book out to white; tone it down so the charring shows
  const inFire = !!(B || (F.toss && F.toss.inBox)), lk = inFire ? .45 : 1;
  if (F.litK !== lk) { F.litK = lk; F.book.coverMat.color.setScalar(lk); F.book.coverMat.emissiveIntensity = inFire ? .3 : F.coverEmi; setBurnLook(F.burnL); }
  const catchK = B ? clamp((F.burnL - .25) / .15, 0, 1) * (1 - .7 * clamp((F.burnL - .9) / .1, 0, 1)) : 0;
  const want = (B ? .35 + .6 * catchK : 0) + (F.ballFlare || 0); F.flare += (want - F.flare) * Math.min(1, dt * 2.5);
  F.bookFire += (catchK - F.bookFire) * Math.min(1, dt * 2);
  R.bookFlames.forEach((m, i) => { m.visible = F.bookFire > .02; m.material.uniforms.P.value = F.bookFire * (.85 + .2 * Math.sin(F.time * 3 + i)); const sp = F.fireSpot || F.book.grp.position; m.position.set(sp.x + (i - .5) * .06, sp.y + .2, sp.z - .05 - i * .03); });
  if (!B) return;
  if (B.ash) return;
  B.t += dt; F.burnL = Math.min(1, F.burnL + dt / 24); B.rt += dt;
  if (B.rt > .1 && F.charrer) { B.rt = 0; charSet(F.burnL, true, F.time); F.coverTex.needsUpdate = true; setBurnLook(F.burnL); }
  if (!F.fly) F.fireSpot.copy(F.book.grp.position);
  // the last few percent: it crumbles into a pile of ash
  const crumble = clamp((F.burnL - .93) / .07, 0, 1);
  if (crumble > 0) { F.book.grp.scale.setScalar(1 - crumble * .97); setAshPile(F.fireSpot, crumble); F.ashGlow = 1; }
  if (F.burnL >= 1) {
    B.ash = true; F.book.grp.visible = false; F.ashes = true; F.ashGlow = 1;
    for (const e of F.room.ev) e.life = e.max;
    F.hooks.onBookBurn && F.hooks.onBookBurn(1);
    holdPoker(false); F.hooks.sfx && F.hooks.sfx('fireLevel', 0);
    label('Burned to ashes. Tap here to see the librarian', true);
    return;
  }
  if (!F.poker.held && F.label.textContent !== stageLabel()) label(stageLabel(), () => holdPoker(true));
}
function pullOut() {
  if (!F.burning || F.burning.ash) return; holdPoker(false); F.burning = null; F.bookVel.set(0, 0, 0); F.bookSpin = 0;
  if (F.charrer) { charSet(F.burnL, false, 0); F.coverTex.needsUpdate = true; }
  F.hooks.sfx && (F.hooks.sfx('hiss'), F.hooks.sfx('fireLevel', 0));
  label(''); flyHome(.85, .45);
  F.hooks.onBookBurn && F.hooks.onBookBurn(F.burnL);
}

/* ---------------- tearing a page out, crumpling it, and throwing the ball ---------------- */
// Hold a page still for a moment to grab it, then pull down hard: the leaf rips out of the binding from the top down,
// leaving a ragged stub. Let go and it crumples into a paper ball you can flick into the fire.
const STUB = .065, RSX = 18, RSY = 14, R_BALL = .03;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function ripBaseZ(a, lift, b = .5) { const y = (b - .5) * BOOK.ph; return lift + .002 * ((F && F.crinkle) || 0) + arch(a, lift) + wave(a, y) + (lift - .0009) * (swell(a, y) - 1); }
function raggedA(b, s) { return STUB + (Math.sin(b * 37 + s) * .5 + Math.sin(b * 91 + s * 3) * .3 + Math.sin(b * 173 + s * 7) * .2) * .012; }
const handPos = () => BOOK_POS.clone().add(new THREE.Vector3(.085, .0, .18));
function tornMap() { try { return (F.hooks.coverInfo && F.hooks.coverInfo().torn) || {}; } catch (e) { return {}; } }
function canGrab() { return F.active && !F.boom && !F.transit && !F.closed && F.cover.ang >= PI && !F.turn && !F.fly && !F.toss && !F.grounded && !F.burning && !F.soaking && !F.ashes && !F.poker.held && !F.pinch && !F.rip && !F.lifting && !F.fetch && !F.out && !F.eaten; }
function tryGrab(P) {
  if (!F || F.ptr !== P || P.mode !== 'pending' || !canGrab()) return;
  if (startRip(P)) P.mode = 'rip';
}
function startRip(P) {
  const L = P.L0, { pw, ph } = BOOK; if (!L || Math.abs(L.y) > ph / 2 || Math.abs(L.x) > pw || Math.abs(L.x) < pw * STUB + .004) return false;
  const side = L.x < 0 ? -1 : 1, p = side < 0 ? Lp(F.spread) : Rp(F.spread);
  if (p < F.first || p >= F.num) return false;
  const mate = p + side, leaf = mate >= F.first && mate < F.num ? [p, mate] : [p];
  const front = pageMat(THREE.FrontSide), back = pageMat(THREE.BackSide);
  const g = new THREE.PlaneGeometry(1, 1, RSX, RSY), gb = new THREE.PlaneGeometry(1, 1, RSX, RSY), sg = new THREE.PlaneGeometry(1, 1, 1, RSY);
  const mf = new THREE.Mesh(g, front), mb = new THREE.Mesh(gb, back), ms = new THREE.Mesh(sg, front);
  F.book.grp.add(mf, mb, ms);
  setMat(front, p); setMat(back, mate); F.mats.push(front, back);
  const R = F.rip = { p, mate, leaf, side, phase: 'grab', L0: L.clone(), Lc: L.clone(), y0: P.y0, yc: P.y0, k: 0, kSnd: 0, free: 0, ret: 1, cr: 0, mf, mb, ms, front, back, seed: Math.random() * 50, lift: (side < 0 ? F.lift.l : F.lift.r) + .0009, own: [] };
  // each vertex: a = distance from the spine as a fraction of the page width, b = height up the page
  R.ab = []; const uvF = g.attributes.uv, uvB = gb.attributes.uv;
  for (let j = 0; j <= RSY; j++) for (let i = 0; i <= RSX; i++) {
    const b = 1 - j / RSY, c = side > 0 ? i : RSX - i, a = c === 0 ? raggedA(b, R.seed) : STUB + (1 - STUB) * c / RSX, u = side > 0 ? a : 1 - a, idx = j * (RSX + 1) + i;
    R.ab.push([a, b]); uvF.setXY(idx, u, b); uvB.setXY(idx, 1 - u, b);
  }
  uvF.needsUpdate = uvB.needsUpdate = true;
  // the stub that stays in the binding
  const sp = sg.attributes.position, su = sg.attributes.uv;
  for (let j = 0; j <= RSY; j++) for (let i = 0; i <= 1; i++) {
    const b = 1 - j / RSY, inner = side > 0 ? i === 0 : i === 1, a = inner ? 0 : raggedA(b, R.seed), idx = j * 2 + i;
    sp.setXYZ(idx, side * pw * a, (b - .5) * ph, ripBaseZ(a, R.lift, b)); su.setXY(idx, side > 0 ? a : 1 - a, b);
  }
  sp.needsUpdate = su.needsUpdate = true; sg.computeVertexNormals();
  // what's underneath once this leaf lifts away
  setMat(side > 0 ? F.book.right.material : F.book.left.material, side > 0 ? Rp(F.spread + 1) : Lp(F.spread - 1));
  layoutRip(); F.hooks.sfx && F.hooks.sfx('tap'); label('Pull down hard to tear it out');
  return true;
}
function layoutRip() {
  const R = F.rip, { pw, ph } = BOOK, pos = R.mf.geometry.attributes.position, posB = R.mb.geometry.attributes.position;
  let D = new THREE.Vector2(R.Lc.x - R.L0.x, R.Lc.y - R.L0.y), lz;
  if (R.phase === 'grab' || R.phase === 'ret') { if (D.length() > .06) D.setLength(.06); D.multiplyScalar(R.ret); lz = (.008 + D.length() * .45 + R.k * .02) * R.ret; }
  else lz = .03 + D.length() * .25;
  R.D = D; R.lz = lz;
  const aG = clamp(Math.abs(R.L0.x) / pw, STUB + .08, 1), bG = clamp(R.L0.y / ph + .5, 0, 1), pg = Math.max(.2, Math.pow((aG - STUB) / (1 - STUB), 1.3)), bt = 1 - R.k;
  for (let i = 0; i < R.ab.length; i++) {
    const [a, b] = R.ab[i];
    const near = Math.exp(-Math.pow(Math.hypot((a - aG) * pw, (b - bG) * ph) / .11, 2));
    let w = Math.min(1.15, Math.pow(Math.max(0, a - STUB) / (1 - STUB), 1.3) / pg * (.4 + .6 * near));
    if (R.k > 0) w = Math.max(w, smooth(bt - .05, bt + .03, b) * (.3 + .7 * near));
    w = lerp(w, 1, R.free);
    const x = R.side * pw * a + D.x * w, y = (b - .5) * ph + D.y * w, z = ripBaseZ(a, R.lift, b) + lz * w + Math.sin(PI * clamp(w, 0, 1)) * .006;
    pos.setXYZ(i, x, y, z); posB.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = posB.needsUpdate = true; R.mf.geometry.computeVertexNormals(); R.mb.geometry.computeVertexNormals();
  R.mf.geometry.computeBoundingSphere(); R.mb.geometry.computeBoundingSphere();
}
function ripMove(x, y, t) {
  const R = F.rip; if (!R) return; const L = bookLocal(x, y); if (L) R.Lc.copy(L); R.yc = y; R.xc = x;
  if (R.phase === 'free' || R.phase === 'scrunch') {
    const a = scribble(R.scr || (R.scr = {}), x, y, t || performance.now()), k = clamp((a - SCRIB0) / (SCRIB1 - SCRIB0), 0, 1);
    if (R.phase === 'free' && k > 0 && R.free >= 1) {
      R.phase = 'scrunch'; R.cr = 0; label(''); const pos = R.mf.geometry.attributes.position; R.snap = Float32Array.from(pos.array);
      R.c0 = new THREE.Vector3(R.L0.x + R.D.x, R.L0.y + R.D.y, R.lz + .01);
      R.front.flatShading = R.back.flatShading = true; R.front.needsUpdate = R.back.needsUpdate = true; R.ms.visible = false; F.hooks.sfx && F.hooks.sfx('crumple');
    }
    if (R.phase === 'scrunch') R.cr = Math.max(R.cr, k * .999);
  }
}
// the torn leaf as a loose sheet, where it is now (in the book's place) and facing the way the page faced
function sheetFromRip() {
  const R = F.rip, g = F.book.grp; g.updateMatrixWorld();
  const own = R.own.filter(t => t && t.image), tex0 = own[0] || null; for (const t of R.own) if (t !== tex0) t.dispose(); R.own = [];
  const b = makeBall(tex0, R.p, R.leaf, true), c = new THREE.Vector3(R.side * BOOK.pw * .55 + R.D.x, R.D.y, R.lz + .01);
  b.m.position.copy(g.localToWorld(c)); b.m.quaternion.copy(g.getWorldQuaternion(new THREE.Quaternion())); endRip(); return b;
}
function ripRelease(vx = 0, vy = 0, fresh = false) {
  const R = F.rip; if (!R) return;
  if (R.phase === 'grab') { R.phase = 'ret'; label(''); return; }
  if (R.phase === 'scrunch') { R.phase = 'crumple'; return; }   // (let go halfway: it finishes scrunching up by itself)
  if (R.phase === 'free' && R.free >= 1) {
    const b = sheetFromRip();
    if (vy < -.4 && fresh) { const old = F.ballHeld; if (old && old !== b) { old.held = false; old.v = new THREE.Vector3(.15, .4, .05); old.still = 0; old.thrown = false; } F.ballHeld = b; b.held = true; throwBall(vx, vy); return; }
    // just let go: it stays in your hand, to throw or scrunch up later
    const old = F.ballHeld; if (old) { old.held = false; old.v = new THREE.Vector3(.15, .4, .05); old.w.set(3, 1, 2); old.still = 0; old.thrown = false; }
    b.held = true; F.ballHeld = b; if (!F.burning) label('Flick it away · scribble to scrunch it up'); return;
  }
  if (R.phase === 'free') {
    // scrunch it up into a ball
    R.phase = 'crumple'; R.cr = 0; label('');
    const pos = R.mf.geometry.attributes.position; R.snap = Float32Array.from(pos.array);
    R.c0 = new THREE.Vector3(R.L0.x + R.D.x, R.L0.y + R.D.y, R.lz + .01);
    R.front.flatShading = R.back.flatShading = true; R.front.needsUpdate = R.back.needsUpdate = true; R.ms.visible = false;
    F.hooks.sfx && F.hooks.sfx('crumple'); setSide(0);
  }
}
function endRip() {
  const R = F.rip; if (!R) return; F.rip = null;
  for (const m of [R.mf, R.mb, R.ms]) { m.parent && m.parent.remove(m); m.geometry.dispose(); }
  F.mats = F.mats.filter(m => m !== R.front && m !== R.back); R.front.dispose(); R.back.dispose();
  if (F.active) showSpread(F.spread);
}
// the leaf comes free: it now belongs to your hand, and the book shows the torn stub where it was
function ripFree() {
  const R = F.rip; R.phase = 'free';
  for (const q of R.leaf) { const e = F.cache.get(q); if (e) { F.cache.delete(q); if (e.tex) R.own.push(e.tex); if (e.old) e.old.dispose(); } }
  F.mats = F.mats.filter(m => m !== R.front && m !== R.back);
  F.hooks.sfx && F.hooks.sfx('rip');
  F.hooks.onTear && F.hooks.onTear(R.leaf);
  // the leaf is gone from the book: the page that was under it shows, and its stub stays in the gutter
  for (const q of R.leaf) F.tornNow.add(q);
  rebuildSeq(); if (R.side < 0) F.spread = Math.max(0, F.spread - 1);
  showSpread(F.spread); reportPage();
  // (v95, user: all one motion. The torn page stays on your finger: move it anywhere, flick to throw it, or scribble for a
  // couple of seconds to scrunch it into a ball, still on your finger. Let go without a flick and it drops.)
  const x = R.xc != null ? R.xc : (F.ptr ? F.ptr.x0 : 0), y = R.yc, b = sheetFromRip(); startCarry(b, x, y);
  if (F.ptr && F.ptr.mode === 'rip') F.ptr.mode = 'carry';
  label('Move it about · flick to throw · scribble to scrunch it up');
}
// carrying a torn page (or the ball it became) on your finger, a little way in front of you
const carryPoint = (x, y) => { setRay(x, y); const d = F.camera.position.distanceTo(bookMid()) * .62; return ray.ray.origin.clone().addScaledVector(ray.ray.direction, d); };
function startCarry(b, x, y) {
  const old = F.ballHeld; if (old && old !== b) { old.held = false; old.carry = false; old.v = new THREE.Vector3(.15, .4, .05); old.w.set(3, 1, 2); old.still = 0; old.thrown = false; }
  F.carry = { b, x, y, scr: {}, snd: 0 }; b.held = true; b.carry = true; F.ballHeld = b;
}
function carryMove(x, y, t) {
  const C = F.carry; if (!C) return; C.x = x; C.y = y; const b = C.b, S = b.sheet; if (!S) return;
  const k = clamp((scribble(C.scr, x, y, t) - SCRIB0) / (SCRIB1 - SCRIB0), 0, 1); if (k <= (S.k || 0)) return;
  S.k = k; if (C.snd === 0 || (C.snd === 1 && k > .5)) { C.snd++; F.hooks.sfx && F.hooks.sfx('crumple'); label(''); }
}
function carryRelease(vx, vy, fresh) {
  const C = F.carry; if (!C) return; F.carry = null; const b = C.b; b.carry = false;
  if (b.sheet && b.sheet.k > 0) scrunchSheet(b);   // (half scrunched is a ball)
  if (vy < -.4 && fresh) { throwBall(vx, vy); return; }
  // just let go: it drops from where it was (a page floats down, a ball falls)
  b.held = false; if (F.ballHeld === b) F.ballHeld = null; b.v = new THREE.Vector3(0, .1, 0); b.w.set(2, 1, 1); b.still = 0; b.thrown = false; label('');
}
function stepRip(dt) {
  const R = F.rip; if (!R) return;
  if (R.phase === 'grab') {
    const H = F.canvas.clientHeight || innerHeight, k = clamp((R.yc - R.y0) / (H * .2), 0, 1);
    if (k > R.k) { R.k = k; if (R.k - R.kSnd > .07) { R.kSnd = R.k; F.hooks.sfx && F.hooks.sfx('tear', .5 + R.k * .6); } }
    if (R.k >= 1) { ripFree(); if (!F.rip) return; }
  }
  if (R.phase === 'free') R.free = Math.min(1, R.free + dt / .18);
  if (R.phase === 'ret') { R.ret = Math.max(0, R.ret - dt / .22); R.k = Math.max(0, R.k - dt * 5); if (R.ret <= 0) { endRip(); return; } }
  if (R.phase !== 'crumple' && R.phase !== 'scrunch') { layoutRip(); return; }
  // crumple: every point of the page collapses onto a lumpy ball that drifts into your hand (while scrunching, as far as
  // your scribbling has got; let go and it finishes by itself)
  if (R.phase === 'crumple') R.cr = Math.min(1, R.cr + dt / .5); const e = ease(R.cr), g = F.book.grp; g.updateMatrixWorld();
  const C = R.c0.clone().lerp(g.worldToLocal(handPos()), e), pos = R.mf.geometry.attributes.position, posB = R.mb.geometry.attributes.position, s = R.snap;
  for (let i = 0; i < R.ab.length; i++) {
    const [a, b] = R.ab[i], th = a * 7.5 + b * 3.1, ph = b * PI, n = 1 + .35 * Math.sin(a * 23 + b * 17) * Math.sin(b * 29 - a * 11);
    const tx = C.x + Math.sin(ph) * Math.cos(th) * R_BALL * n, ty = C.y + Math.cos(ph) * R_BALL * n, tz = C.z + Math.sin(ph) * Math.sin(th) * R_BALL * n;
    const wob = Math.sin(PI * e) * .012 * Math.sin(a * 31 + b * 13);
    const x = lerp(s[i * 3], tx, e) + wob, y = lerp(s[i * 3 + 1], ty, e) - wob, z = lerp(s[i * 3 + 2], tz, e) + wob;
    pos.setXYZ(i, x, y, z); posB.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = posB.needsUpdate = true; R.mf.geometry.computeVertexNormals(); R.mb.geometry.computeVertexNormals();
  if (R.cr >= 1) {
    const tex0 = R.own.find(t => t && t.image) || null; for (const t of R.own) if (t !== tex0) t.dispose();
    const old = F.ballHeld; if (old) { old.held = false; old.v = new THREE.Vector3(.15, .4, .05); old.w.set(3, 1, 2); old.still = 0; old.thrown = false; }
    const b = makeBall(tex0, R.p, R.leaf); b.m.position.copy(handPos()); b.held = true; F.ballHeld = b;
    endRip(); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'crumpled');
    if (!F.burning) label('Flick to throw it');
  }
}
function ballGeom() {
  const g = new THREE.IcosahedronGeometry(1, 2), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), n = 1 + .22 * Math.sin(x * 9.1 + y * 4.3) * Math.sin(y * 7.7 + z * 8.9) * Math.sin(z * 6.3 + x * 5.1) + .08 * Math.sin(x * 21 + z * 17); pos.setXYZ(i, x * n, y * n, z * n); }
  g.computeVertexNormals(); return g;
}
// (v94, user: a torn page can be thrown as it is, and floats like real paper; scribbling with it in hand scrunches it into a
// ball.) A sheet is a ball with `b.sheet`: a page-sized, gently curled plane (in R_BALL units, so the fates that scale
// balls still work), a thin collision radius, air that slows it, and a flutter as it comes down.
function sheetGeom() {
  if (F.sheetGeo && F.sheetGeo.ph === BOOK.ph) return F.sheetGeo;
  const w = BOOK.pw / R_BALL, h = BOOK.ph / R_BALL, g = new THREE.PlaneGeometry(w, h, 10, 14), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / w, y = pos.getY(i) / h; pos.setZ(i, .5 * x * x + .25 * Math.sin(y * 4 + x * 2)); }
  g.computeVertexNormals(); g.ph = BOOK.ph; return F.sheetGeo = g;
}
function makeBall(map, p, leaf, sheet) {
  F.ballGeo = F.ballGeo || ballGeom();
  const L = F.look || LOOK.fire, mat = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: L.emi, emissiveIntensity: sheet ? F.book.right.material.emissiveIntensity : L.ei * .6, roughness: .95, flatShading: !sheet, color: L.paper, side: sheet ? THREE.DoubleSide : THREE.FrontSide });
  const m = new THREE.Mesh(sheet ? sheetGeom() : F.ballGeo, mat); m.scale.setScalar(R_BALL); if (!sheet) m.rotation.set(Math.random() * 6, Math.random() * 6, 0); F.scene.add(m);
  const b = { m, map, p, leaf, r: sheet ? .006 : R_BALL, v: null, w: new THREE.Vector3(), held: false, burn: null, still: 0, thrown: false, sheet: sheet ? { seed: Math.random() * 9, yaw: Math.random() * 6, spin: (Math.random() - .5) * 2 } : null };
  F.balls.push(b); return b;
}
function removeBall(b) {
  F.balls = F.balls.filter(x => x !== b); if (F.ballHeld === b) F.ballHeld = null; if (F.carry && F.carry.b === b) F.carry = null;
  F.scene.remove(b.m); b.m.material.dispose(); if (b.map) b.map.dispose();
  if (b.flame) { F.scene.remove(b.flame); b.flame.geometry.dispose(); b.flame.material.dispose(); }
}
function scrunchSheet(b) {
  if (!b || !b.sheet) return; b.sheet = null; b.r = R_BALL; b.m.geometry = F.ballGeo; if (b.sg) { b.sg.dispose(); b.sg = null; } b.m.material.flatShading = true; b.m.material.side = THREE.FrontSide; b.m.material.emissiveIntensity = (F.look || LOOK.fire).ei * .6; b.m.material.needsUpdate = true;
  b.m.scale.setScalar(R_BALL); b.pop = 0; F.hooks.sfx && F.hooks.sfx('crumple'); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'crumpled'); if (!F.burning) label('Flick to throw it');
}
// scribbling: how much a finger has been going round and round or back and forth lately (radians of turning, fading)
function scribble(S, x, y, t) {
  if (S.lx == null) { S.lx = x; S.ly = y; S.amt = 0; return 0; }
  const dx = x - S.lx, dy = y - S.ly, d = Math.hypot(dx, dy); if (d < 8) return S.amt;
  const a = Math.atan2(dy, dx);
  // (v95, user: it scrunched whatever they did. Turning now drains at 4.5 rad/s, so a gentle curve or a wobble while
  // carrying never adds up; it takes a couple of seconds of real circles or back-and-forth)
  if (S.a != null) { let da = a - S.a; da = ((da + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; const g = clamp((t - (S.t || t)) / 1000, 0, 1); S.amt = Math.max(0, S.amt - 4.5 * g) + Math.abs(da); }
  S.a = a; S.t = t; S.lx = x; S.ly = y; return S.amt;
}
const SCRIB0 = 6, SCRIB1 = 20;   // it starts to scrunch after about half a circle, and is a ball after about two
function clearBalls() { for (const b of [...F.balls]) removeBall(b); F.ballHeld = null; }
function throwBall(vxPx, vyPx) {
  const b = F.ballHeld; if (!b) return; F.ballHeld = null; b.held = false; b.carry = false; if (!b.sheet) b.m.scale.setScalar(R_BALL);
  b.v = aimThrow(b.m.position, vxPx, vyPx, b.sheet ? .02 : b.r); if (b.sheet) b.v.multiplyScalar(.9); b.w.set(-4 - Math.random() * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6); b.still = 0; b.thrown = true;
  // (v96, user: the dogs only fetch balls and the book, never a flat page; and a dog's head is easily turned: a new throw
  // mid-chase usually wins, and with lots lying about he fetches the newest and may not bother with the rest)
  if (F.env === 'park' && F.dog && !b.sheet && !F.dogQueue.includes(b)) {
    const j = F.dj;
    if (j && j.kind === 'ball' && j.phase === 'chase' && j.b && j.b !== b && !j.b.dog && Math.random() < .75) {
      if (Math.random() < .5) F.dogQueue.unshift(j.b);   // (he might remember the other one later)
      j.b = b; j.t = 0; sfx('bark', .5);
    } else { F.dogQueue.push(b); if (!F.dj) sfx('bark', .6); }
  }
  if (!F.burning) label(''); F.hooks.sfx && F.hooks.sfx('swish');
  if (F.view.side) setSide(0); // sit back to watch it fly
}
function tempLabel(t) { label(t); clearTimeout(F.blT); F.blT = setTimeout(() => { if (F && F.label.textContent === t) label(''); }, 2600); }
function igniteBall(b) {
  b.burn = 0; const fm = new THREE.Mesh(new THREE.PlaneGeometry(.24, .36), flameMat(3.3 + Math.random() * 4)); fm.renderOrder = 3; F.scene.add(fm); b.flame = fm;
  const m = b.m.material; m.emissiveMap = null; m.emissive.set(0xff5a10); m.needsUpdate = true;
  sparksAt(b.m.position, 22, 1); F.hooks.sfx && F.hooks.sfx('whoosh', .45);
  if (!F.burning && b.thrown) tempLabel(`Page ${b.p + 1} is burning`);
}
const _hitN = new THREE.Vector3();
function stepBallPhysGarden(b, dt) {
  const p = b.m.position, r = b.r, v = b.v; let contact = false; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const z0 = p.z; v.y -= 9.8 * h; p.addScaledVector(v, h);
    if (p.z > GD.eaveZ && p.y > ceilY(p.z) - r) { p.y = ceilY(p.z) - r; v.y = -Math.abs(v.y) * .3; }
    if (z0 >= GD.edgeZ && p.z < GD.edgeZ && p.y < GD.porchY - r * .3) { p.z = GD.edgeZ; v.z = Math.abs(v.z) * .35; }
    const onPorch = p.z > GD.edgeZ && Math.abs(p.x) < GD.porchW, top = (onPorch ? GD.porchY : GD.groundY) + r;
    if (p.y < top) {
      p.y = top; contact = true;
      if (!onPorch && inPuddle(p.x, p.z) && b.sog == null) { b.sog = 0; F.garden.splash(p, .3); F.hooks.sfx && F.hooks.sfx('splash', .3); v.set(v.x * .2, 0, v.z * .2); }
      else { v.y = Math.abs(v.y) > .5 ? -v.y * .35 : 0; v.x *= .8; v.z *= .8; }
    }
    if (b.sog == null) { const n = collide(p, v, r, .4, _hitN); if (n) { if (n.y > .5) contact = true; else b.w.multiplyScalar(.7); } }
    if (Math.abs(p.x) > 6) { p.x = Math.sign(p.x) * 6; v.x *= -.3; }
    if (p.z < -10.7) { p.z = -10.7; v.z *= -.3; }
    if (p.z > .8) { p.z = .8; v.z *= -.3; }
  }
  const hs = Math.hypot(v.x, v.z);
  if (contact) { const f = b.sog != null ? .02 : .12; v.x *= Math.pow(f, dt); v.z *= Math.pow(f, dt); b.w.multiplyScalar(Math.pow(.02, dt)); if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt); }
  else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.still > .2) {
    b.v = null;
    // a miss just lies where it lands; one in a puddle turns to mush
    if (b.thrown && b.sog == null) { b.thrown = false; if (!F.ballHeld && !F.rip) tempLabel('Missed!'); }
  }
}
function stepBallPhys(b, dt) {
  if (F.env === 'rain') return stepBallPhysGarden(b, dt);
  if (F.env === 'park') return stepBallPhysPark(b, dt);
  if (F.env === 'city') return stepBallPhysCity(b, dt);
  if (F.env === 'yard') return stepBallPhysYard(b, dt);
  const p = b.m.position, r = b.r, y1 = FP.y0 + FP.h, hearthZ = FP.z + .745, hearthX = (FP.w + 1.4) / 2, v = b.v;
  let contact = false, hard = 0; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const z0 = p.z; v.y -= 9.8 * h; p.addScaledVector(v, h);
    const inOpen = Math.abs(p.x) < FP.w / 2 - r && p.y < y1 - r && p.y > FP.y0 - .05;
    if (z0 - r >= FP.z && p.z - r < FP.z && !inOpen) { p.z = FP.z + r; hard = Math.max(hard, Math.abs(v.z)); v.z = -v.z * .35; v.x *= .8; }
    if (p.z < FP.z) {
      const back = FP.z - FP.depth + .05 + r, side = FP.w / 2 - .1, bed = FLOOR_Y() + .02;
      if (p.z < back) { p.z = back; hard = Math.max(hard, Math.abs(v.z)); v.z = -v.z * .35; }
      if (Math.abs(p.x) > side) { p.x = Math.sign(p.x) * side; v.x = -v.x * .35; }
      if (p.y > y1 - r) { p.y = y1 - r; v.y = -Math.abs(v.y) * .2; }
      if (p.y < bed) { p.y = bed; contact = true; hard = Math.max(hard, -v.y); v.y = Math.abs(v.y) > .5 ? -v.y * .3 : 0; v.x *= .75; v.z *= .75; b.inFire = true; }
    } else {
      const onHearth = p.z <= hearthZ && Math.abs(p.x) < hearthX, top = (onHearth ? FP.y0 : 0) + r;
      if (p.y < top) { p.y = top; contact = true; hard = Math.max(hard, -v.y); v.y = Math.abs(v.y) > .5 ? -v.y * .35 : 0; v.x *= .8; v.z *= .8; }
      if (Math.abs(p.x) > 4.2) { p.x = Math.sign(p.x) * 4.2; v.x *= -.3; }
      if (p.z > .8) { p.z = .8; v.z *= -.3; }
    }
  }
  if (hard > 1.2) F.hooks.sfx && F.hooks.sfx('tap');
  const hs = Math.hypot(v.x, v.z);
  if (contact) {
    v.x *= Math.pow(.12, dt); v.z *= Math.pow(.12, dt); b.w.multiplyScalar(Math.pow(.02, dt));
    if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt);
  } else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.inFire && b.burn == null) igniteBall(b);
  if (b.still > .2) {
    b.v = null;
    // a miss just lies where it lands (on the hearth, the poker can still push it in)
    if (b.thrown && b.burn == null) { b.thrown = false; if (!F.burning && !F.ballHeld && !F.rip) tempLabel('Missed!'); }
  }
}
function stepBalls(dt) {
  F.ballFlare = 0;
  for (const b of [...F.balls]) {
    const m = b.m;
    if (b.sheet && b.burn == null && b.sog == null) { const pm = F.book.right.material, mt = m.material; mt.emissiveIntensity += (pm.emissiveIntensity * (b.held ? 1 : .8) - mt.emissiveIntensity) * Math.min(1, dt * 3); mt.color.copy(pm.color); }
    if (b.pop != null) { b.pop = Math.min(1, b.pop + dt / .3); const k = b.pop; m.scale.setScalar(R_BALL * (1 + .35 * Math.sin(PI * k) * (1 - k))); if (k >= 1) b.pop = null; }
    if (b.held && b.carry && F.carry) {
      // on your finger: it follows with a little lag, tipped back toward you; a page crumples as you scribble
      const C = F.carry, to = carryPoint(C.x, C.y); m.position.lerp(to, Math.min(1, dt * 16));
      const q = F.camera.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.45, 0, -.12)));
      if (b.sheet) {
        // (v96, user: in the fireplace room a torn page went from white to yellow at once: facing the camera it faced the
        // fire. It's held lying the way the book's pages lie, tipped a little toward you, so the light on it barely changes)
        F.book.grp.getWorldQuaternion(q); q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.35, 0, -.08)));
        const k = b.sheet.k || 0; m.quaternion.slerp(q, Math.min(1, dt * 9)); m.scale.setScalar(R_BALL * lerp(.6, .75, k));
        if (k > 0) {
          if (!b.sg) { b.sg = sheetGeom().clone(); b.base = Float32Array.from(b.sg.attributes.position.array); m.geometry = b.sg; m.material.flatShading = true; m.material.needsUpdate = true; }
          const P = b.sg.attributes.position, uv = b.sg.attributes.uv, e = ease(k);
          for (let i = 0; i < P.count; i++) {
            const a = uv.getX(i), c = uv.getY(i), th = a * 7.5 + c * 3.1, ph = c * PI, n = 1 + .35 * Math.sin(a * 23 + c * 17) * Math.sin(c * 29 - a * 11);
            P.setXYZ(i, lerp(b.base[i * 3], Math.sin(ph) * Math.cos(th) * n, e), lerp(b.base[i * 3 + 1], Math.cos(ph) * n, e), lerp(b.base[i * 3 + 2], Math.sin(ph) * Math.sin(th) * n, e));
          }
          P.needsUpdate = true; b.sg.computeVertexNormals();
          if (k >= 1) scrunchSheet(b);
        }
      } else { m.rotateY(dt * .6); if (b.pop == null) m.scale.setScalar(R_BALL * .75); }
    }
    else if (b.held) { m.position.copy(handPos()); m.position.y += Math.sin(F.time * 2.2) * .002; m.rotateY(dt * .25); }
    else if (b.dog || b.toHand) { }
    else if (b.v) {
      const S = b.sheet;
      if (S) {
        // paper: the air holds it up and slows it, and it slides from side to side as it comes down
        const v = b.v, t = F.time + S.seed, air = Math.abs(v.y) > .02;   // (it goes up like anything thrown; it's coming down that the air slows)
        if (v.y < 0) { v.y += 9.8 * .7 * dt; if (v.y < -1.05) v.y += (-1.05 - v.y) * Math.min(1, dt * 5); }
        if (air) { const dr = Math.exp(-1.15 * dt); v.x *= dr; v.z *= dr; if (v.y < 0) { v.x += Math.sin(t * 2.6) * 1.1 * dt; v.z += Math.cos(t * 1.9) * .45 * dt; } }
        m.scale.setScalar(R_BALL * Math.min(1, m.scale.x / R_BALL + dt * 3));
      }
      stepBallPhys(b, dt);
      if (S && b.sog == null && b.burn == null) {
        // it flutters while it's flying, and settles flat when it lands
        const air = b.v && b.still === 0 && b.v.length() > .15, t = F.time + S.seed; S.yaw += S.spin * dt * (air ? 1 : 0);
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2 + (air ? .55 * Math.sin(t * 4.1) : 0), S.yaw, air ? .6 * Math.sin(t * 3.2) : 0, 'YXZ'));
        m.quaternion.slerp(q, Math.min(1, dt * (air ? 4 : 9)));
      }
    }
    if (b.sog != null) {
      // soaks through, goes grey and slumps flat, then sinks into the puddle
      const deep = inPuddle(m.position.x, m.position.z) === GD.puddles[0]; b.sog = Math.min(1, b.sog + dt / (deep ? 4.6 : 2.6)); const k = b.sog, mt = m.material;
      mt.color.copy(F.look.paper).lerp(new THREE.Color(.42, .45, .46), k); mt.emissiveIntensity = F.look.ei * .6 * (1 - k);
      if (b.sheet) m.scale.setScalar(R_BALL * (1 - k * .08)); else m.scale.set(R_BALL * (1 + k * .35), R_BALL * (1 - k * .7), R_BALL * (1 + k * .35));
      if (!b.v) m.position.y = deep ? F.garden.pond.surf + R_BALL * .4 * (1 - k) - .22 * smooth(.3, 1, k) : GD.groundY + R_BALL * (1 - k * .7) - k * .02;
      if (!b.sr || F.time - b.sr > .9) { b.sr = F.time; F.garden.ripple(m.position.x, m.position.z, .12); }
      if (k >= 1) {
        removeBall(b); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'soggy');
        if (!F.ballHeld) tempLabel(`Page ${b.p + 1} turned to mush`);
      }
      continue;
    }
    if (b.burn != null) {
      b.burn = Math.min(1, b.burn + dt / 2.4); const k = b.burn, mt = m.material;
      mt.color.copy(F.look.paper).lerp(new THREE.Color(.09, .07, .06), Math.min(1, k * 1.6));
      mt.emissiveIntensity = (.25 + .5 * Math.sin(F.time * 11 + b.p) * .5 + .5) * Math.sin(PI * Math.min(1, k * 1.2)) * .9;
      if (k > .75) m.scale.setScalar(R_BALL * (1 - (k - .75) / .25 * .85));
      const f = b.flame; f.material.uniforms.T.value = F.time * 1.3; f.material.uniforms.P.value = Math.sin(PI * Math.min(1, k * 1.25)) * 1.05;
      f.position.set(m.position.x, m.position.y + .15, m.position.z + .02);
      F.ballFlare = Math.max(F.ballFlare, .3 * Math.sin(PI * k));
      if (k >= 1) {
        sparksAt(m.position, 14, .6); removeBall(b);
        F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'burned');
      }
    }
  }
}
// the poker can roll the paper balls around, and push one off the hearth into the fire
function pokeBalls(dt) {
  const P = F.poker; if (!F.poking || P.vel.length() < .1) return;
  for (const b of F.balls) {
    if (b.held) continue;
    if (b.m.position.distanceTo(P.tip) < b.r + .035) {
      const push = P.vel.clone(); push.y = 0; if (push.length() > 2) push.setLength(2);
      b.v = (b.v || new THREE.Vector3()).addScaledVector(push, 7 * dt); b.v.y = Math.max(b.v.y, Math.min(.6, push.length() * .2)); b.still = 0;
      if (!b.hit || F.time - b.hit > .3) { b.hit = F.time; F.hooks.sfx && F.hooks.sfx('tap'); }
    }
  }
}

/* ---------------- the poker ---------------- */
function buildPoker(scene) {
  const iron = new THREE.MeshStandardMaterial({ color: 0x1a1614, roughness: .45, metalness: .8 });
  const brass = new THREE.MeshStandardMaterial({ color: 0x9a7330, roughness: .35, metalness: .9 });
  const grp = new THREE.Group(); scene.add(grp); grp.visible = false;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.007, .007, 1, 10), iron); grp.add(shaft);
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(.006, .004, .07, 8), iron); grp.add(hook);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.035, .007, 8, 20), brass); grp.add(ring);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6a20 })); grp.add(glow);
  // a stand on the hearth, beside the opening, with the poker hanging in it
  const stand = new THREE.Group(); scene.add(stand);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .02, 20), iron); base.position.y = .01; stand.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .62, 8), iron); post.position.y = .32; stand.add(post);
  const arm = new THREE.Mesh(new THREE.TorusGeometry(.03, .006, 8, 16, PI), brass); arm.position.set(0, .6, 0); arm.rotation.y = PI / 2; stand.add(arm);
  const top = new THREE.Mesh(new THREE.SphereGeometry(.016, 12, 10), brass); top.position.y = .64; stand.add(top);
  const hung = new THREE.Group(); stand.add(hung);
  const hs = new THREE.Mesh(new THREE.CylinderGeometry(.007, .007, .66, 10), iron); hs.position.set(.032, .3, 0); hung.add(hs);
  const hr = new THREE.Mesh(new THREE.TorusGeometry(.03, .007, 8, 20), brass); hr.position.set(.032, .66, 0); hr.rotation.y = PI / 2; hung.add(hr);
  const hk = new THREE.Mesh(new THREE.CylinderGeometry(.006, .004, .06, 8), iron); hk.position.set(.05, .0, 0); hk.rotation.z = .9; hung.add(hk);
  stand.position.set(FP.w / 2 + .07, FP.y0, FP.z + .09); stand.rotation.y = -.7;
  // an invisible, bigger target so it's easy to tap
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .75, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .36; stand.add(hit);
  return Object.assign(grp, { shaft, hook, ring, glow, stand, hung, hit, tip: new THREE.Vector3(), vel: new THREE.Vector3(), heat: 0, held: false });
}
function hitStand(x, y) { if (F.env !== 'fire') return false; setRay(x, y); return ray.intersectObject(F.poker.hit, false).length > 0; }
function holdPoker(on) {
  const P = F.poker; if (P.held === on) return; P.held = on; P.hung.visible = !on; P.visible = on; F.poking = false;
  if (on) {
    const t = new THREE.Vector3(.12, FLOOR_Y() + .2, F.room.fz + .25); P.goal = t.clone(); P.tip.copy(t); P.vel.set(0, 0, 0); placePoker(t); P.heat = 0; F.hooks.sfx && F.hooks.sfx('tap');
    if (!F.burning) { F.watch = 'fire'; aimCamera(); }
  } else if (!F.burning && !F.toss && !F.grounded && F.active) { F.watch = null; aimCamera(); }
  if (F.burning && !F.burning.ash) on ? label('Drag to poke the book. Tap here to put the poker back', () => holdPoker(false)) : label(stageLabel(), () => holdPoker(true));
  else if (!F.burning && !F.ashes) label(on ? 'Drag to poke the fire. Tap here to put the poker back' : '', on ? () => holdPoker(false) : null);
}
const FLOOR_Y = () => F.room.gy + .07;
const ZMIN = .7, ZMAX = 2.6;
function zoomLabel() { if (F.burning || F.ashes) return; label(`Zoom ${Math.round(F.zoom * 100)}%`); clearTimeout(F.zlT); F.zlT = setTimeout(() => { if (F && !F.burning && !F.ashes && !F.poker.held) label(''); }, 900); }
function pokerTarget(x, y) {
  setRay(x, y); const n = new THREE.Vector3(0, .5, .87).normalize(), plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, new THREE.Vector3(0, FLOOR_Y() + .08, F.room.fz)), hit = new THREE.Vector3();
  if (!ray.ray.intersectPlane(plane, hit)) return null;
  hit.x = clamp(hit.x, -FP.w / 2 + .07, FP.w / 2 - .07); hit.y = clamp(hit.y, FP.y0 + .02, FP.y0 + .6); hit.z = clamp(hit.z, FP.z - FP.depth + .06, FP.z + .32);
  return hit;
}
// the tip chases your finger with a quick spring, so it moves smoothly and has real speed when it hits
function stepPoker(dt) {
  const P = F.poker; if (!P.held || !P.goal) return;
  const prev = P.tip.clone(); P.tip.lerp(P.goal, 1 - Math.exp(-dt * 24));
  const v = P.tip.clone().sub(prev).divideScalar(Math.max(dt, .001)); P.vel.lerp(v, .6);
  placePoker(P.tip); P.heat = Math.min(1, P.heat + dt * .4 * (F.burning ? 1 : .5)); P.glow.material.color.setRGB(.3 + .7 * P.heat, .12 + .3 * P.heat * P.heat, .05);
  stepLogs(dt); stepAsh(dt); pokeBalls(dt);
}
function sparksAt(p, n = 14, up = .8) { const ev = F.room.ev; for (let i = 0; i < n; i++) { if (!ev.length) break; const e = ev[(F.evi = (F.evi || 0) + 1) % ev.length]; e.life = 0; e.max = .5 + Math.random() * .9; e.x = p.x; e.y = p.y; e.z = p.z; e.vx = (Math.random() - .5) * .7; e.vy = .3 + Math.random() * up; } }
// logs roll and slide when you hit them; the flames drift with them
function stepLogs(dt) {
  const R = F.room, P = F.poker, tipV = P.vel.clone(); tipV.y = 0; const sp = tipV.length();
  let ax = 0, az = 0;
  for (const L of R.logs) {
    const m = L.m, axis = new THREE.Vector3(0, 1, 0).applyQuaternion(m.quaternion).normalize();
    if (F.poking && sp > .1) {
      const a = m.position.clone().addScaledVector(axis, -L.len / 2), ab = axis.clone().multiplyScalar(L.len);
      const t = clamp(P.tip.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1), c = a.clone().addScaledVector(ab, t), dist = c.distanceTo(P.tip);
      if (dist < L.r + .035) {
        const push = tipV.clone(); if (push.length() > 2.5) push.setLength(2.5);
        L.v.addScaledVector(push, 4 * dt);
        const across = new THREE.Vector3().crossVectors(axis, new THREE.Vector3(0, 1, 0)).normalize();
        L.roll += push.dot(across) / L.r * .25 * dt * 10;
        m.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), (t - .5) * push.length() * dt * 2);
        if (!L.hit || F.time - L.hit > .3) { L.hit = F.time; sparksAt(c, 16); F.hooks.sfx && F.hooks.sfx('thud', .3); }
      }
    }
    m.position.addScaledVector(L.v, dt); L.v.multiplyScalar(Math.pow(.03, dt));
    if (Math.abs(L.roll) > .001) { m.rotateOnWorldAxis(axis, L.roll * dt); L.roll *= Math.pow(.05, dt); }
    m.position.x = clamp(m.position.x, -FP.w / 2 + .3, FP.w / 2 - .3); m.position.z = clamp(m.position.z, R.fz - .24, R.fz + .22);
    ax += m.position.x - L.home.x; az += m.position.z - L.home.z;
  }
  ax /= R.logs.length; az /= R.logs.length;
  for (const f of R.flames) { f.position.x += (f.userData.home.x + ax * .8 - f.position.x) * Math.min(1, dt * 3); f.position.z += (f.userData.home.z + az * .8 - f.position.z) * Math.min(1, dt * 3); }
}
// the ash pile smears and spreads when you rake through it
function stepAsh(dt) {
  const A = F.ash, P = F.poker; if (!A.visible || !F.poking || !F.burning) return;
  const d = A.position.clone().sub(P.tip); d.y = 0; const v = P.vel.clone(); v.y = 0;
  if (d.length() < A.scale.x + .03 && v.length() > .08) {
    A.position.addScaledVector(v, dt * .6); A.position.x = clamp(A.position.x, -.6, .6); A.position.z = clamp(A.position.z, F.room.fz - .25, F.room.fz + .25);
    A.scale.x = Math.min(.2, A.scale.x * (1 + dt * .8)); A.scale.z = Math.min(.17, A.scale.z * (1 + dt * .6)); A.scale.y = Math.max(.02, A.scale.y * (1 - dt * .5));
    if (Math.random() < dt * 12) sparksAt(A.position, 3, .4);
  }
}
function placePoker(tip) {
  const P = F.poker, cam = F.camera, fwd = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  cam.getWorldDirection(fwd); right.crossVectors(fwd, cam.up).normalize(); up.crossVectors(right, fwd).normalize();
  const handle = cam.position.clone().addScaledVector(fwd, .35).addScaledVector(right, .2).addScaledVector(up, -.28);
  const d = tip.clone().sub(handle), len = d.length(), mid = handle.clone().addScaledVector(d, .5);
  P.shaft.position.copy(mid); P.shaft.scale.y = len; P.shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  P.ring.position.copy(handle); P.ring.quaternion.copy(P.shaft.quaternion);
  P.hook.position.copy(tip).add(new THREE.Vector3(0, .03, 0)); P.glow.position.copy(tip);
}
// the burning book slides and hops around the fire when the poker hits it
function stepPoke(dt) {
  const B = F.burning; if (!B || B.ash || F.fly) return;
  const g = F.book.grp, v = F.bookVel;
  if (F.poker.visible && F.poking) {
    const d = g.position.clone().sub(F.poker.tip); d.y = 0; const dist = d.length();
    if (dist < .14 && F.poker.vel.length() > .1) {
      const push = F.poker.vel.clone(); push.y = 0;
      if (push.length() > 2.2) push.setLength(2.2);
      v.addScaledVector(push, 7 * dt); v.y = Math.max(v.y, Math.min(1, push.length() * .38));
      F.bookSpin += (Math.random() - .5) * push.length() * 4;
      if (!F.lastHit || F.time - F.lastHit > .25) { F.lastHit = F.time; for (let i = 0; i < 18; i++) { const e = F.room.ev[(F.evi = (F.evi || 0) + 1) % F.room.ev.length]; e.life = 0; e.max = .6 + Math.random(); e.x = g.position.x; e.y = g.position.y; e.z = g.position.z; e.vx = (Math.random() - .5) * .6; e.vy = .4 + Math.random() * .8; } F.hooks.sfx && F.hooks.sfx('thud', .4); }
    }
  }
  const rest = FLOOR_Y() + .1;
  v.y -= 4.5 * dt; g.position.addScaledVector(v, dt);
  if (g.position.y <= rest) { g.position.y = rest; if (v.y < -.4) F.hooks.sfx && F.hooks.sfx('thud', .25); v.y = Math.abs(v.y) > .5 ? -v.y * .3 : 0; v.x *= Math.pow(.01, dt); v.z *= Math.pow(.01, dt); F.bookSpin *= Math.pow(.03, dt); }
  const xl = .34, z0 = F.room.fz - .06, z1 = F.room.fz + .26;
  if (Math.abs(g.position.x) > xl) { g.position.x = Math.sign(g.position.x) * xl; v.x *= -.4; }
  if (g.position.z < z0) { g.position.z = z0; v.z *= -.4; } if (g.position.z > z1) { g.position.z = z1; v.z *= -.4; }
  if (Math.abs(F.bookSpin) > .01) g.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), F.bookSpin * dt);
  if (g.position.y > rest + .01) { g.rotateX(v.length() * dt * 4); g.rotateZ(F.bookSpin * dt * .5); }
  else if (F.restQ) turnAbout(F.restQ, Math.min(1, dt * 5), true);
}

/* ---------------- which room: the fireplace, the rainy garden porch, or the sunny park ---------------- */
function setEnv(env) {
  env = env === 'rain' || env === 'park' || env === 'city' || env === 'yard' || env === 'space' ? env : 'fire';
  if (env === 'space' && !F.space) buildVoid();
  if (env === 'rain' && !F.garden) F.garden = buildGarden(F.scene, F.renderer, F.assetBase);
  if (env === 'park' && !F.park) { F.park = buildPark(F.scene, F.renderer, F.assetBase); buildParkDog(); }
  if (env === 'city' && !F.city) buildStreet();
  if (env === 'yard' && !F.yard) buildYardRoom();
  F.env = env; const rain = env === 'rain', park = env === 'park', city = env === 'city', yard = env === 'yard';
  if (env === 'fire' && F.makeFire) F.makeFire();
  // only the room you're in is part of the scene at all: the others cost nothing
  const put = (o, on) => { if (!o) return; if (on) { if (o.parent !== F.scene) F.scene.add(o); } else o.removeFromParent(); };
  put(F.fireGrp, env === 'fire'); put(F.garden && F.garden.grp, rain); put(F.park && F.park.grp, park); put(F.city && F.city.grp, city); put(F.yard && F.yard.grp, yard); put(F.space && F.space.grp, env === 'space'); put(F.lap, env !== 'space'); if (F.dog) { put(F.scraps, park); for (const D of F.dogs) { put(D.root, park); put(D.shadow, park); } }
  F.fireGrp.visible = env === 'fire'; if (F.garden) F.garden.grp.visible = rain; if (F.park) { F.park.grp.visible = park; }
  const bg = rain ? 0xb4bfc4 : park ? 0xcfe2ec : city ? 0xc78c80 : yard ? 0xedd6b2 : env === 'space' ? 0x010103 : 0x070403;
  dots(F.scene); F.scene.background.set(bg); F.scene.fog.color.set(bg); F.scene.fog.near = rain ? 6 : park ? 9 : city ? 13 : yard ? 15 : 5; F.scene.fog.far = rain ? 34 : park ? 34 : city ? 70 : yard ? 62 : 11;
  F.renderer.toneMappingExposure = rain ? 1.05 : park ? 1.12 : env === 'space' ? 1.1 : 1.25; applyMood();
  const b = F.book, L = F.look = LOOK[env]; b.lamp.color.set(L.lamp[0]); b.glow.color.set(L.glow[0]);
  for (const m of F.mats) { m.color.copy(L.paper); m.emissive.copy(L.emi); m.emissiveIntensity = L.ei; }
  b.coverMat.emissive.copy(L.cover); b.coverMat.emissiveIntensity = F.coverEmi = L.coverEi; F.litK = null;
  if (rain && !F.sashiko) { F.sashiko = sashikoTex(); F.sashiko.repeat.set(2.4, 1.7); }
  if (park && !F.gingham) { F.gingham = ginghamTex(); F.gingham.repeat.set(2, 1.4); }
  if (city && !F.throwT) { F.throwT = throwTex(); F.throwT.repeat.set(2.1, 1.5); }
  if (yard && !F.knit) { F.knit = knitTex(); F.knit.repeat.set(2.4, 1.7); }
  if (!F.plaid) F.plaid = F.lap.material.map;
  F.lap.material.map = rain ? F.sashiko : park ? F.gingham : city ? F.throwT : yard ? F.knit : F.plaid; F.lap.material.color.set(rain ? 0xd8dce4 : park ? 0xf0ece6 : city ? 0xd0c8c4 : yard ? 0xe2d8cc : 0xc0b8b0); F.lap.material.needsUpdate = true;
}
// whoever lives there starts afresh
function freshRoom() { if (F.env === 'park') resetDog(); if (F.env === 'city') { F.city.fixHydrant(); F.fun = 0; F.street.reset(true); F.folk.reset(true); } if (F.env === 'yard') { F.fun = 0; F.yard.reset(); F.nb.reset(); F.cat.reset(); } }
function applyMood() {
  const S = F.env === 'rain' ? F.garden : F.env === 'park' ? F.park : F.env === 'city' ? F.city : F.env === 'yard' ? F.yard : null; if (!S || !S.setMood) return;
  const m = S.setMood(F.mood), c = new THREE.Color().setRGB(...m.fog, THREE.SRGBColorSpace); F.scene.background.copy(c); F.scene.fog.color.copy(c); F.renderer.toneMappingExposure = m.expo;
}
function soakLabel() { const p = Math.round(F.wetL * 100); return (F.wetL >= 1 ? 'Completely waterlogged' : `Soaking up water ${p}%`) + '. Tap the book, or here, to pull it out'; }
function stepSoak(dt) {
  const S = F.soaking; if (!S) return;
  const g = F.book.grp;
  S.t += dt; S.rt += dt; S.rip += dt;
  F.wetL = Math.min(1, F.wetL + dt / 12); F.crinkle = Math.max(F.crinkle, F.wetL);
  if (S.to) { sinkBook(S, dt); soakLook(S); return; }
  turnAbout(F.restQ, Math.min(1, dt * 4), true);
  // floats, then slowly sinks as it fills with water
  g.position.y += ((S.y - F.wetL * .012 + Math.sin(F.time * 1.7) * .0015) - g.position.y) * Math.min(1, dt * 3);
  if (S.rip > .8) { S.rip = 0; F.garden.ripple(g.position.x, g.position.z, .25); }
  soakLook(S);
}
function soakLook(S) {
  if (S.rt > .3) { S.rt = 0; if (F.charrer) { charSet(F.burnL, false, 0); F.coverTex.needsUpdate = true; } setWetLook(); if (F.label.textContent !== soakLabel()) label(soakLabel(), pullOutWater); }
}
// In the pond: it bobs for a moment, half under, then the water gets into it and down it goes, rocking like a leaf,
// till it settles on the bottom among the koi
const _sq = new THREE.Quaternion(), _se = new THREE.Euler();
function sinkBook(S, dt) {
  const g = F.book.grp, P = F.garden.pond, k = smooth(1.5, 7.5, S.t), mid = 4 * k * (1 - k), sw = S.t * 1.25;
  _sq.setFromEuler(_se.set(Math.sin(sw) * .2 * mid + .05 * k, 0, Math.cos(sw * .8) * .16 * mid + Math.sin(S.t * 2.1) * .05 * (1 - k))).multiply(F.restQ); turnAbout(_sq, Math.min(1, dt * 4), true);
  // its middle: across to where it'll lie, swaying as it goes
  const T = F.lift.T * swell(.6) + .006, c = _v1.set(BOOK.pw / 2, 0, T / 2).applyQuaternion(g.quaternion), x = lerp(S.from.x, S.to.x, k) + Math.sin(sw) * .035 * mid, z = lerp(S.from.z, S.to.z, k), e = Math.min(1, dt * 5);
  const y = lerp(P.surf - T * .12 + Math.sin(F.time * 1.9) * .004, S.to.y + T / 2 + .012, k);
  g.position.x += (x - c.x - g.position.x) * e; g.position.z += (z - c.z - g.position.z) * e; g.position.y += (y - c.y - g.position.y) * e;
  // rings while it's afloat, then a few bubbles
  if (S.rip > (k < .1 ? .8 : 1.1) && S.t < 11) { S.rip = 0; F.garden.ripple(x + (Math.random() - .5) * .08 * k, z + (Math.random() - .5) * .08 * k, k < .1 ? .25 : .13); }
}
// a little light goes down with a sinking book, so you can see it on the bottom
function pondLight() {
  const b = F.book, S = F.soaking && F.soaking.to ? F.soaking : null;
  if (S) { if (!b.glowAt) b.glowAt = b.glow.position.clone(); b.glow.position.set(S.to.x + .12, GD.groundY + .3, S.to.z + .3); b.glow.intensity = 1.5 * smooth(0, 3, S.t); }
  else if (b.glowAt) { b.glow.position.copy(b.glowAt); b.glowAt = null; }
}
function pullOutWater() {
  if (!F.soaking) return; F.soaking = null; label('');
  F.hooks.sfx && F.hooks.sfx('splash', .35); F.garden.splash(F.book.grp.position.clone().setY(GD.groundY), .35);
  flyHome(.85, .45);
  F.hooks.onBookSoak && F.hooks.onBookSoak(F.wetL);
}

/* ---------------- the park: a Scottie who fetches (and chews) ---------------- */
// Throw the book and he's off after it. He grabs it, shakes it, lies down and gnaws it. Whistle and he trots back
// (usually: now and then he hears you perfectly well and ignores you). Every bite leaves its mark, and if you leave
// him at it long enough, over this visit or many, he eats the whole thing. Paper balls he just brings back, wetter each time.
const PB = { x0: -6, x1: 6, z0: -12.2, z1: -.78 };
const CHEW = { shake: .02, chomp: .021, tug: .05, eat: 1 };   // (how much of the book goes: a second of shaking, each chomp, a second of tug of war)
const BALL_DROP = new THREE.Vector3(.42, 0, -1.8);
const VIEWER = new THREE.Vector3(0, .95, .05);
const _mp = new THREE.Vector3(), _mq = new THREE.Quaternion(), _v1 = new THREE.Vector3(), _q1 = new THREE.Quaternion();
// Every dog carries his own state in D.ai. F.scottie is always here; F.dogs is whoever is in the park right now.
// F.dog is the one with a job to do (whoever has the book, or is after it), and F.dj is that job.
function addDog(breed) {
  const D = buildDog(F.scene, breed), [w, l] = D.K.shadow; D.r = D.K.r;
  D.shadow = blobShadow(w, l, .8); F.scene.add(D.shadow);
  D.ai = { mode: 'sit', t: 0, dur: 2, goal: new THREE.Vector3(), speed: .6, pose: 'sit', act: null, face: VIEWER.clone(), ready: false, pantT: 0 };
  D.onChomp = () => { if (D === F.dog && F.dj && F.dj.kind === 'book' && (F.dj.phase === 'chew' || F.dj.phase === 'eat')) chomp(F.dj.phase === 'eat' ? 0 : CHEW.chomp * D.B.chew); };
  return D;
}
function buildParkDog() {
  F.scottie = F.dog = addDog('scottie'); F.dogs = [F.scottie]; F.kennel = {}; F.pack = { next: 30, turn: [], play: null, playT: 6 };
  // bits of paper left on the grass once he's eaten it
  const sg = new THREE.PlaneGeometry(.022, .016), sm = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: .9, side: THREE.DoubleSide });
  F.scraps = new THREE.InstancedMesh(sg, sm, 60); F.scraps.count = 0; F.scraps.frustumCulled = false; F.scene.add(F.scraps); F.scrapV = [];
}
function resetDog() {
  if (!F.dog) return; F.pet = null; F.openAt = F.time; F.dj = null; F.side = null; F.dogQueue = []; F.fetch = null; F.scraps.count = 0; F.scrapV = [];
  for (const D of F.dogs.slice(1)) sendHome(D); F.dog = F.scottie; F.pack.play = null; F.pack.playT = 30; F.fun = 0; F.tugMiss = 0; F.pack.second = 0;
  // how you find the park: usually just him, now and then nobody for a moment, and sometimes a friend's about to turn up
  const q = Math.random(); F.pack.next = F.time + (q < .25 ? 10 + Math.random() * 25 : 90 + Math.random() * 260); F.pack.out = F.time + 150 + Math.random() * 300;
  const A = F.dog.ai; A.mode = 'walk'; A.t = 0; A.dur = 6; A.goal.set(.8 + Math.random(), 0, -2.6 - Math.random() * 2); A.speed = .7;
  F.dog.pos.set(-1.2 + Math.random() * 2.4, 0, -5.5 - Math.random() * 2); F.dog.yaw = PI * (Math.random() < .5 ? .85 : 1.15);
  if (q > .85) { wanderOff(F.dog); F.dog.pos.copy(A.goal); A.back = F.time + 8 + Math.random() * 20; }
}

// The park is somewhere to read. Left alone, the dogs mostly doze, sit and sniff about, off to the sides, and don't make
// a sound. Throw something, pet one or hold up a ball and they wake up: everyone gets lively for a while, then settles.
const lively = () => F.time < (F.fun || 0);
function wake(s = 45) { F.fun = Math.max(F.fun || 0, F.time + s); if (F.scottie && F.scottie.ai.mode === 'away') comeBack(F.scottie); }
// how far to the side you can see, at a given distance down the lawn
const sm01 = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const sight = z => (.4 - z) * Math.tan(F.camera.fov * PI / 360) * F.camera.aspect;
// The Scottie lives here, but he has his own business to see to: once in a while he trots off out of sight for a minute
// or two. (Pick up the book or a ball and he's back like a shot.)
function wanderOff(D) { const s = D.pos.x < 0 ? -1 : 1, z = -5 - Math.random() * 2.5; Object.assign(D.ai, { mode: 'away', t: 0, act: null, pose: 'stand', face: null, nap: false, speed: D.B.walk * 1.25, back: F.time + 45 + Math.random() * 100 }); D.ai.goal.set(s * Math.min(5.8, sight(z) + .9), 0, z); }
function comeBack(D) { const z = -4.5 - Math.random() * 3; Object.assign(D.ai, { mode: 'walk', t: 0, speed: D.B.walk * 1.35 }); D.ai.goal.set((Math.random() * 1.4 - .7) * Math.min(3, sight(z)), 0, z); F.pack.out = F.time + 230 + Math.random() * 400; }

/* --- visitors --- */
// Other people's dogs. Most of the time there's nobody but the Scottie; now and then one drops by, or two together, and
// stays for as long as it feels like (a minute, or seven). When they've gone it's quiet for a good while: nobody takes
// their place. Throw something and once in a while a passer-by can't resist. Every breed gets its turn.
const GUESTS = ['bulldog', 'pug', 'chihuahua', 'corgi'];
function sendHome(D) { D.root.removeFromParent(); D.shadow.removeFromParent(); F.dogs = F.dogs.filter(x => x !== D); }
function invite(breed) {
  if (!breed) { const T = F.pack.turn; if (!T.length) T.push(...GUESTS.slice().sort(() => Math.random() - .5)); breed = T.shift(); if (F.dogs.some(d => d.breed === breed)) breed = T.shift() || GUESTS.find(b => !F.dogs.some(d => d.breed === b)); }
  if (!breed || F.dogs.some(d => d.breed === breed)) return null;
  const D = F.kennel[breed] || (F.kennel[breed] = addDog(breed)); if (!D.root.parent) F.scene.add(D.root); if (!D.shadow.parent) F.scene.add(D.shadow);
  const side = Math.random() < .5 ? -1 : 1; D.pos.set(side * Math.min(6.6, sight(-7) + 1.3), 0, -6.2 - Math.random() * 2.5); D.yaw = -side * PI / 2; D.speed = 0;
  Object.assign(D.ai, { mode: 'arrive', t: 0, act: null, pose: 'stand', face: null, ready: false, leave: F.time + 75 + Math.pow(Math.random(), 1.4) * 350 });
  F.dogs.push(D); return D;
}
const free = D => !(F.dj && D === F.dog) && !(F.side && D === F.side.dog) && D.ai.mode !== 'arrive' && D.ai.mode !== 'leave' && D.ai.mode !== 'away';
/* --- petting --- */
// Tap a dog and he trots over and sits at your feet. Stroke him with a finger: he leans into it, his eyes narrow, his
// tail goes, and if you keep it up he does whatever his kind does when it can't stand it any more. The others get jealous.
const PET_AT = new THREE.Vector3(.02, 0, -1.72);
const BLISS = { scottie: 'belly', corgi: 'belly', bulldog: 'nap', pug: 'tilt', chihuahua: 'beg' };
const PET_SAYS = { scottie: 'Belly rub! He\'s all yours', corgi: 'The corgi has completely melted', bulldog: 'The bulldog fell asleep. He\'s snoring', pug: 'The pug can\'t believe his luck', chihuahua: 'The chihuahua wants more. Now' };
function startPet(D) {
  F.pack.play = null; F.pet = { D, phase: 'come', t: 0, joy: 0, rub: 0, lean: 0, idle: 0, bliss: 0 }; F.petted = true; wake(30); D.ai.ready = false; F.watch = 'pet';
  F.pet.view = F.view.side; F.view.side = 0; F.hooks.sfx && F.hooks.sfx('kiss', .5); if (Math.random() < .5) bark(D, .4); label(''); aimCamera();
}
function endPet() {
  const Q = F.pet; if (!Q) return; F.pet = null; if (F.watch === 'pet') F.watch = null; label(''); F.view.side = 0; aimCamera();
  Object.assign(Q.D.ai, { mode: 'sit', pose: 'sit', act: 'pant', face: VIEWER.clone(), t: 0, dur: 3 });
}
function petMove(x, y) {
  const Q = F.pet; if (!Q || Q.phase !== 'here') return false; setRay(x, y); const where = Q.D.hit(ray.ray, .05); const px = Q.px, py = Q.py; Q.px = x; Q.py = y;
  if (!where) return false; if (px == null) return true;
  const d = Math.min(40, Math.hypot(x - px, y - py)); Q.rub = Math.min(1, Q.rub + d / 60); Q.where = where; Q.idle = 0; { const v = Q.D.headPos(_v1.set(0, 0, 0)).project(F.camera), c = F.canvas.getBoundingClientRect(), hx = c.left + (v.x + 1) / 2 * c.width; Q.at = clamp((x - hx) / 60, -1, 1); }   // he pushes his head into your hand, wherever it is
  Q.dist = (Q.dist || 0) + d;
  if (Math.abs(y - py) + Math.abs(x - px) > .5) Q.dir = Math.abs(y - py) > Math.abs(x - px) ? (y < py ? 1 : -1) : (x > px ? 1 : -1);
  if (Q.dist > 30 && F.time - (Q.scr || 0) > .17) { Q.scr = F.time; F.hooks.sfx && F.hooks.sfx('scratch', clamp(.45 + Q.dist / 120, .45, 1), Q.dir || 1); Q.dist = 0; }
  return true;
}
function petStep(D, dt, ctl) {
  const Q = F.pet; Q.t += dt; ctl.wag = .8; ctl.face = VIEWER;
  if (Q.phase === 'come') {
    ctl.goal = PET_AT; ctl.speed = D.B.speed * .62; ctl.arrive = .07; ctl.act = 'pant'; ctl.obst = PK.obst;
    if (Math.hypot(D.pos.x - PET_AT.x, D.pos.z - PET_AT.z) < .12 || Q.t > 9) { Q.phase = 'here'; Q.t = 0; label(`Stroke ${D.B.the}'s head${BLISS[D.breed] === 'belly' ? ', or his side for a belly rub' : ''}. Tap away to stop`); }
    return;
  }
  Q.rub = Math.max(0, Q.rub - dt * .9); Q.idle += dt; const on = Q.rub > .12; Q.lean += ((on ? Q.at || 0 : 0) - Q.lean) * (1 - Math.exp(-dt * 7)); if (on && Q.where === 'body') Q.side = (Q.side || 0) + dt; wake(20);
  Q.joy = clamp(Q.joy + (on ? dt * .19 : -dt * .05), 0, 1); if (on && F.labelAct == null && Q.t > 1 && Q.joy > .12 && Q.joy < .2) label('');
  ctl.pose = 'sit'; ctl.faceBody = .12; ctl.wag = .5 + Q.joy * .5; ctl.joy = on ? Math.max(.3, Q.joy) : Q.joy * .5; ctl.lean = Q.lean; ctl.act = on ? null : 'pant'; ctl.kick = on && Q.where === 'body' && Q.joy > .3;
  if (on) { Q.hum = (Q.hum || 0) - dt; if (Q.hum < 0) { Q.hum = 1.5 + Math.random() * 1.6; F.hooks.sfx && F.hooks.sfx('happy', .3 + Q.joy * .4, D.B.voice); } }
  if (!Q.bliss && (BLISS[D.breed] === 'belly' ? Q.side > 1.4 && Q.joy > .3 || Q.joy >= 1 : Q.joy >= .8)) { Q.bliss = .01; label(PET_SAYS[D.breed]); if (D.breed === 'chihuahua') bark(D, .5); }
  if (Q.bliss) {
    Q.bliss += dt; const k = BLISS[D.breed];
    if (k === 'belly') {
      // gets up, turns side-on, lies down and flops over with his tummy toward you
      if (!Q.turned) { ctl.pose = 'stand'; ctl.act = null; const s = Q.sideTo || (Q.sideTo = Math.random() < .5 ? -1 : 1); ctl.face = D.pos.clone().add(new THREE.Vector3(s, .15, .62)); ctl.faceBody = .06; if (Q.bliss > .4 && Math.abs(angTo(D.yaw, Math.atan2(s, .62))) < .12 || Q.bliss > 2.2) Q.turned = true; }
      else { ctl.pose = 'belly'; ctl.faceBody = 9; ctl.act = on ? 'pant' : null; ctl.joy = .4; ctl.lean = 0; ctl.wag = on ? .8 : .3; ctl.kick = on && Q.rub > .3 && D.rollK > .8; }
    } else if (k === 'nap') { ctl.pose = 'lie'; ctl.act = null; ctl.shut = true; ctl.face = null; ctl.wag = .08; ctl.kick = on; Q.sn = (Q.sn || 0) - dt; if (Q.sn < 0) { Q.sn = 2.6; F.hooks.sfx && F.hooks.sfx('snore', .5); } }
    else if (k === 'tilt') { ctl.lean = Math.sin(Q.bliss * .8) > 0 ? 1.1 : -1.1; ctl.joy = .5; ctl.act = 'pant'; } else { ctl.pose = Math.sin(Q.bliss * .9) > -.3 ? 'beg' : 'sit'; ctl.act = 'pant'; }
    if (Q.idle > (k === 'nap' ? 14 : k === 'belly' ? 8 : 6)) { Q.bliss = 0; Q.joy = .3; Q.side = 0; Q.turned = false; Q.sideTo = 0; }
  }
  if (Q.idle > 20) endPet();
}
// the ones who aren't being petted
function jealous(D, dt, ctl) {
  const Q = F.pet, A = D.ai, k = F.dogs.filter(o => o !== Q.D).indexOf(D), at = new THREE.Vector3((k ? .5 : -.5) * (1 + Q.D.r), 0, -2.2 - k * .1); A.t += dt; ctl.face = Math.sin(F.time * .7 + k * 2) > .2 ? VIEWER : Q.D.pos.clone().setY(.2); ctl.wag = .7;
  if (Q.phase === 'here' && Q.t > 2 + k * 2 && Math.hypot(D.pos.x - at.x, D.pos.z - at.z) > (A.set ? .3 : .12)) { A.set = false; ctl.goal = at; ctl.speed = D.B.walk * 1.9; ctl.arrive = .1; return; }
  A.set = true; ctl.pose = Q.t > 2 && Math.sin(F.time * .45 + k) > .55 ? 'bow' : 'sit'; ctl.act = 'pant'; if (A.t > 7 && Q.phase === 'here') { A.t = Math.random() * 3; bark(D, .35); }
}
function endPlay() { const P = F.pack.play; F.pack.play = null; F.pack.playT = lively() ? 4 + Math.random() * 7 : 45 + Math.random() * 50; if (P) for (const D of [P.a, P.b]) if (free(D)) { D.ai.mode = 'sit'; D.ai.pose = Math.random() < .5 ? 'sit' : 'stand'; D.ai.act = 'pant'; D.ai.face = (D === P.a ? P.b : P.a).pos.clone().setY(.2); D.ai.t = 0; D.ai.dur = 2 + Math.random() * 2; } }
function startPlay(a, b, kind) { F.pack.play = { a, b, kind, t: 0, leg: 0, swap: 4 + Math.random() * 3 }; for (const D of [a, b]) { D.ai.act = null; D.ai.ready = false; } }
function stepPack(dt) {
  const K = F.pack, guests = F.dogs.slice(1), busy = !!(F.dj || F.side || F.toss || F.lifting || F.pet), fun = lively();
  if (fun && !F.wasFun) { K.playT = Math.min(K.playT, 3); } F.wasFun = fun;
  if (!guests.length && F.time > K.next && !busy) { invite(); K.next = Infinity; K.second = Math.random() < .35 ? F.time + 5 + Math.random() * 50 : 0; if (F.scottie.ai.mode === 'away') comeBack(F.scottie); }
  else if (K.second && F.time > K.second && !busy) { K.second = 0; if (guests.length === 1 && guests[0].ai.mode !== 'leave') invite(); }
  if (F.dogs.length < 2 && K.next === Infinity) { K.next = F.time + 150 + Math.random() * 420; K.second = 0; K.out = Math.max(K.out, F.time + 20); }
  if (F.time > K.out && !fun && !busy && !guests.length && free(F.scottie) && K.next - F.time > 30) { K.out = Infinity; wanderOff(F.scottie); }
  for (const D of guests) if (D.ai.mode !== 'leave' && F.time > D.ai.leave && free(D) && !busy && !(K.play && (K.play.a === D || K.play.b === D))) {
    D.ai.mode = 'leave'; D.ai.t = 0; D.ai.goal.set((D.pos.x < 0 ? -1 : 1) * 7.4, 0, -7 - Math.random() * 2);
  }
  if (K.play && (busy || !free(K.play.a) || !free(K.play.b) || !F.dogs.includes(K.play.a) || !F.dogs.includes(K.play.b))) K.play = null;
  if (!K.play && !busy && (K.playT -= dt) < 0) {
    const ok = F.dogs.filter(free); if (ok.length < 2) { K.playT = 2; return; }
    const a = ok.includes(F.scottie) && Math.random() < .8 ? F.scottie : ok[Math.random() * ok.length | 0], rest = ok.filter(d => d !== a), b = rest[Math.random() * rest.length | 0], q = Math.random();
    startPlay(a, b, !b.ai.met ? 'greet' : lively() ? (q < .6 ? 'chase' : q < .8 ? 'greet' : 'rest') : q < .8 ? 'rest' : 'greet'); b.ai.met = true;
  }
}
// two dogs together: sniffing hello, chasing each other round the lawn, or flopping down side by side
function playDog(D, dt, ctl) {
  const P = F.pack.play, first = D === P.a, O = first ? P.b : P.a, op = O.pos.clone().setY(O.K.stand + .04), d = Math.hypot(D.pos.x - O.pos.x, D.pos.z - O.pos.z); if (first) P.t += dt;
  ctl.face = op; ctl.wag = 1; ctl.obst = PK.obst;
  if (P.kind === 'greet') {
    const gap = D.K.reach + O.K.reach + .1;
    if (P.leg === 0) { // walk up to each other, nose to nose
      if (d > gap + .06) { ctl.goal = O.pos.clone(); ctl.speed = D.B.walk * (first ? 1.3 : 1.9); ctl.arrive = gap; } else if (first && P.t > 1) { P.leg = 1; P.t = 0; }
      if (first && P.t > 12) endPlay();
    } else if (P.leg === 1) { ctl.act = 'sniff'; ctl.faceBody = .2; if (first && P.t > 2.4) { P.leg = 2; P.t = 0; } }
    else { // and then the other end
      if (first) { ctl.pose = 'stand'; ctl.face = null; ctl.act = 'pant'; if (P.t > 5.5) { if (Math.random() < (lively() ? .75 : .08)) { P.kind = 'chase'; P.t = 0; P.leg = 0; } else endPlay(); } }
      else { const bx = Math.sin(O.yaw), bz = Math.cos(O.yaw), at = O.pos.clone().add(new THREE.Vector3(-bx, 0, -bz).multiplyScalar(O.K.reach + D.K.reach + .06)), near = Math.hypot(D.pos.x - at.x, D.pos.z - at.z) < .16; ctl.face = op; if (!near) { ctl.goal = at; ctl.speed = .8; ctl.arrive = .1; ctl.obst = PK.obst.concat({ x: O.pos.x, z: O.pos.z, r: O.r, soft: 1 }); } else { ctl.act = 'sniff'; ctl.faceBody = .2; } }
    }
  } else if (P.kind === 'chase') {
    const runs = first === (P.leg % 2 === 0);
    if (P.t < 1.5 && P.leg === 0) { ctl.pose = runs ? 'bow' : 'stand'; ctl.act = 'pant'; if (runs && !P.barked) { P.barked = true; bark(D, .5); } return; }
    if (runs) {
      if (!P.at || Math.hypot(D.pos.x - P.at.x, D.pos.z - P.at.z) < .5) P.at = lawnSpot(); // off somewhere else
      ctl.goal = P.at; ctl.speed = D.B.speed * (d < .8 ? .92 : d > 2 ? .45 : .7); ctl.face = null;   // (waits for a slower friend, then he's off again)
    } else { ctl.goal = O.pos.clone(); ctl.speed = D.B.speed * .86; ctl.arrive = .5; if (d < .6 && first === (P.leg % 2 === 1) && P.t > P.swap) { P.leg++; P.t = 1.5; P.at = null; bark(D, .45); } } // caught! now it's the other one's turn
    if (first && (P.leg > 2 || P.t > 13)) endPlay();
  } else {
    if (d > .75 && P.leg === 0) { if (!first) { ctl.goal = O.pos.clone(); ctl.speed = .8; ctl.arrive = .7; } else ctl.pose = 'lie'; if (first && P.t > 12) endPlay(); }
    else { P.leg = 1; ctl.pose = 'lie'; ctl.act = lively() ? 'pant' : null; ctl.face = first ? lawnAway : op; ctl.wag = .15; if (first && P.t > (lively() ? 14 : 40)) endPlay(); }
  }
}
function bark(D, k) { if (lively() && F.hooks.sfx) F.hooks.sfx('bark', k, D.B.voice); }
const lawnAway = new THREE.Vector3(3, .1, -9);
const The = D => D.B.the[0].toUpperCase() + D.B.the.slice(1);
// what the others do while one of them is after the book or a ball, has hold of it, or is bringing it back
function tagAlong(D, dt, ctl) {
  const J = F.dj, L = F.dog, A = D.ai; A.t += dt; ctl.wag = 1; ctl.act = 'pant';
  const lp = L.pos.clone().setY(L.K.stand), d = Math.hypot(D.pos.x - L.pos.x, D.pos.z - L.pos.z);
  if (J.phase === 'chase') { // it's a race
    const it = J.kind === 'book' ? bookMid() : J.b.m.position.clone(); ctl.face = it.clone();
    if (J.t < (A.lag || 0)) { ctl.pose = 'stand'; return; }
    ctl.goal = new THREE.Vector3(it.x, 0, it.z); ctl.speed = D.B.speed * (A.keen || 1); ctl.arrive = .18; ctl.act = null;
    const down = J.kind === 'book' ? F.fetch && F.fetch.phase === 'ground' : !J.b.v;
    if (down && it.y < .3 && Math.hypot(D.pos.x - it.x, D.pos.z - it.z) < D.K.reach + .1) { F.dog = D; J.phase = 'grab'; J.t = 0; L.ai.t = 0; } // got there first
    return;
  }
  if (J.phase === 'tug' && J.rival === D) { ctl.face = lp; ctl.act = 'tug'; ctl.faceBody = .05; return; }
  // hang about just out of reach, each on his own side, hoping for a turn
  const waits = F.dogs.filter(o => o !== L), k = waits.indexOf(D), v = new THREE.Vector3(L.pos.x, 0, L.pos.z).normalize(), gap = L.K.reach + D.K.reach + .14;
  // one to each side of him as you see it, and a little behind, so nobody stands between you and the book
  if (A.sideOf !== L) { A.sideOf = L; const s = waits.length < 2 ? null : (waits[0].pos.x - waits[1].pos.x) * -v.z + (waits[0].pos.z - waits[1].pos.z) * v.x > 0 ? 1 : -1; for (const [i, o] of waits.entries()) { o.ai.sideOf = L; o.ai.side = s == null ? ((D.pos.x - L.pos.x) * -v.z + (D.pos.z - L.pos.z) * v.x > 0 ? 1 : -1) : i ? -s : s; } }
  const want = L.pos.clone().add(new THREE.Vector3(-v.z, 0, v.x).multiplyScalar((A.side || (k ? 1 : -1)) * gap)).addScaledVector(v, .1); if (want.z > -1.35) want.z = -1.35;
  const off = Math.hypot(D.pos.x - want.x, D.pos.z - want.z); ctl.face = lp;
  if (off > (A.set ? .5 : .15)) { A.set = false; ctl.goal = want; ctl.speed = J.phase === 'return' ? Math.min(D.B.speed * .8, L.B.speed * .62) : Math.min(D.B.speed * .8, .7 + off * .9); ctl.arrive = .12; ctl.act = null; }
  else { A.set = true; if (A.t > A.dur) { A.t = 0; A.dur = 1.6 + Math.random() * 2.4; A.pose = ['bow', 'stand', 'sit', 'bow'][Math.random() * 4 | 0]; if (Math.random() < .35) bark(D, .4); } ctl.pose = J.phase === 'present' ? 'sit' : A.pose; }
}
// two of them get hold of the book at once
function startTug(R) {
  const J = F.dj; J.phase = 'tug'; J.t = 0; J.rival = R; J.dur = 4 + Math.random() * 2.5; J.bt = .3; J.grip = 0; F.tugMiss = 0; F.fetch.hold = 1; label(`Tug of war! ${The(F.dog)} and ${R.B.the}`, () => whistle());
}
function stepTug(dt, ctl) {
  const J = F.dj, L = F.dog, R = J.rival; ctl.pose = 'stand'; ctl.wag = 1; ctl.face = R.pos.clone().setY(R.K.stand); ctl.faceBody = .05; ctl.obst = PK.obst;
  if (!F.dogs.includes(R)) { J.phase = 'chew'; J.t = 0; return; }
  if (J.grip < 1) { // R trots round in front and takes hold of the other end
    ctl.act = 'carry'; if (J.t < .5) { ctl.face = null; const h = Math.hypot(L.pos.x, L.pos.z) || 1, px = -L.pos.z / h, pz = L.pos.x / h, s = (R.pos.x - L.pos.x) * px + (R.pos.z - L.pos.z) * pz > 0 ? 1 : -1; L.yaw += angTo(L.yaw, Math.atan2(px * s, pz * s)) * (1 - Math.exp(-dt * 9)); }   // side-on to you
    const want = L.pos.clone().add(new THREE.Vector3(Math.sin(L.yaw), 0, Math.cos(L.yaw)).multiplyScalar(tugGap(L, R))), k = 1 - Math.exp(-dt * 5);
    R.pos.x += (want.x - R.pos.x) * k; R.pos.z += (want.z - R.pos.z) * k; R.yaw += angTo(R.yaw, L.yaw + PI) * k;
    if (Math.hypot(want.x - R.pos.x, want.z - R.pos.z) < .05 && L.lieK < .2 && R.lieK < .2 && R.sitK < .2) { J.grip = 1; J.t = 0; sfx('chomp', .9); sfx('growl', 1.4); }
    return;
  }
  ctl.act = 'tug'; const ax = Math.sin(L.yaw), az = Math.cos(L.yaw), pull = (Math.sin(J.t * 6.3) * .5 + Math.sin(J.t * 2.3 + 1) * .75 * Math.min(1, J.t)) * dt * .62;
  for (const D of [L, R]) { D.pos.x += ax * pull; D.pos.z += az * pull; }
  const g = tugGap(L, R); R.pos.set(L.pos.x + ax * g, 0, L.pos.z + az * g); R.yaw = L.yaw + PI;
  F.chewL = Math.min(1, F.chewL + CHEW.tug * dt); J.bt += dt; if (J.bt > .5) { J.bt = 0; addBite(); sfx('tear', .45); D_mouth(L); spawnScraps(_mp, 1); }
  if (J.t > J.dur) {
    const s = R.K.reach / (R.K.reach + L.K.reach), won = Math.random() < s, W = won ? R : L, X = won ? L : R;
    X.pos.x += Math.sin(W.yaw) * .1; X.pos.z += Math.cos(W.yaw) * .1; Object.assign(X.ai, { t: 0, dur: 2, pose: 'stand', set: false }); bark(X, .7);
    F.dog = W; J.phase = 'chew'; J.t = 0; J.rival = null; J.tugAt = 6 + Math.random() * 6; J.tugs = Math.random() < .1; J.ignored = false; J.perk = 0; J.s = { mode: 'shake', t: 0, dur: 1.2, bt: .3 }; J.said = `${The(W)} ${won ? 'stole it' : 'won'}!`; J.saidT = 3; chewLabel(true);
  }
}
const D_mouth = D => D.mouthPose(_mp, _mq);
const angTo = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
const tugGap = (a, b) => a.K.neckZ + a.B.head[2] + a.B.mouth[2] + b.K.neckZ + b.B.head[2] + b.B.mouth[2] + BOOK.ph - .05;
function sfx(n, a) { F.hooks.sfx && F.hooks.sfx(n, a, F.dog && (n === 'growl' || n === 'pant' || n === 'gulp' || n === 'bark') ? F.dog.B.voice : 1); }
// somewhere open on the lawn
function lawnSpot(near, rad) {
  for (let k = 0; k < 20; k++) {
    const x = near ? near.x + (Math.random() - .5) * 2 * rad : PB.x0 + 1 + Math.random() * (PB.x1 - PB.x0 - 2), z = near ? near.z + (Math.random() - .5) * 2 * rad : -2.2 - Math.random() * 8.5;
    if (z > -1.4 || z < PB.z0 + .4 || x < PB.x0 || x > PB.x1) continue;
    if (PK.obst.some(o => Math.hypot(x - o.x, z - o.z) < o.r + .2)) continue;
    return new THREE.Vector3(x, 0, z);
  }
  return new THREE.Vector3(.8, 0, -3);
}
// what he gets up to when there's nothing to fetch
function idleDog(D, dt, ctl) {
  const A = D.ai; A.t += dt;
  // you're holding the book up, or a paper ball: he knows what that means
  const ready = !!(F.lifting || (F.ballHeld && F.ballHeld.held && !F.ballHeld.sheet && !F.dj));
  if (ready) {
    wake(20); if (!A.ready) { A.ready = true; bark(D, .7); }
    const k = F.dogs.indexOf(D); ctl.goal = new THREE.Vector3([.3, -.38, 1.0][k] || 0, 0, -2.3 - k * .12); ctl.speed = D.B.speed * .66; ctl.face = VIEWER; ctl.act = 'pant'; ctl.wag = 1; ctl.pose = 'stand'; ctl.arrive = .15; return;
  }
  A.ready = false;
  if (A.mode === 'away') { if (F.time > A.back) { comeBack(D); return; } if (Math.hypot(D.pos.x - A.goal.x, D.pos.z - A.goal.z) > .3) { ctl.goal = A.goal; ctl.speed = A.speed; ctl.wag = .3; } else ctl.act = 'sniff'; return; }
  const there = Math.hypot(D.pos.x - A.goal.x, D.pos.z - A.goal.z) < .2;
  if (A.mode === 'walk' || A.mode === 'come') {
    ctl.goal = A.goal; ctl.speed = A.speed; ctl.wag = lively() ? .45 : .15; ctl.face = null;
    if (there || A.t > 14) { if (A.mode === 'come') { A.mode = 'sit'; A.face = VIEWER.clone(); A.dur = 4 + Math.random() * 4; } else nextIdle(D); A.t = 0; }
    return;
  }
  ctl.face = A.face; ctl.pose = A.pose; ctl.act = A.act; ctl.wag = lively() ? (A.mode === 'sit' ? .7 : .3) : .06; if (A.nap && D.lieK > .9) ctl.shut = true;
  if (A.t > A.dur) nextIdle(D);
}
function nextIdle(D) {
  const A = D.ai, r = Math.random(), R = Math.random, w = D.B.walk; A.t = 0; A.act = null; A.pose = 'stand'; A.face = null; A.nap = false;
  if (!lively()) { // somebody's reading
    if (r < .36) { A.mode = 'lie'; A.pose = 'lie'; A.face = lawnAway; A.nap = R() < .5; A.dur = 18 + R() * 26; }
    else if (r < .56) { A.mode = 'sit'; A.pose = 'sit'; A.face = lawnSpot(); A.dur = 10 + R() * 12; }
    else if (r < .74) { A.mode = 'sniff'; A.act = 'sniff'; A.dur = 4 + R() * 5; }
    else { A.mode = 'walk'; A.goal = quietSpot(D); A.speed = w * (.65 + R() * .5); }
    return;
  }
  if (r < .42) { A.mode = 'walk'; A.goal = lawnSpot(R() < .6 ? D.pos : null, 3); A.speed = w * (R() < .3 ? 2 + R() * 1.4 : .8 + R() * .7); }
  else if (r < .62) { A.mode = 'sniff'; A.act = 'sniff'; A.dur = 2 + R() * 3; }
  else if (r < .76) { A.mode = 'sit'; A.pose = 'sit'; A.act = R() < .5 ? 'pant' : null; A.face = R() < .6 ? VIEWER.clone() : lawnSpot(); A.dur = 3 + R() * 4; }
  else if (r < .86) { A.mode = 'lie'; A.pose = 'lie'; A.face = lawnSpot(); A.dur = 4 + R() * 5; }
  else { A.mode = 'come'; const k = F.dogs.indexOf(D); A.goal = new THREE.Vector3((k === 1 ? -.75 : k === 2 ? 1.2 : .5) + R() * .4, 0, -1.7 - R() * .5); A.speed = w * 1.6; }
}
// somewhere out of the middle of the view, and not far from where he is
function quietSpot(D) { for (let k = 0; k < 12; k++) { const p = lawnSpot(D.pos, 3.2); const e = sight(p.z); if (p.z < -4 && Math.abs(p.x) > e * .35 && Math.abs(p.x) < e * 1.05) return p; } const s = D.pos.x < 0 ? -1 : 1; return lawnSpot(new THREE.Vector3(s * Math.min(3, sight(-6.5) * .75), 0, -6.5), .5); }
function startJob(j) { F.dj = Object.assign({ t: 0 }, j); F.dog.ai.ready = false; }
function stepDog(dt) {
  stepPack(dt); if (F.pet && (F.dj || F.lifting || F.toss || F.turn)) endPet();
  if (!F.petted && !F.petHint && F.time - F.openAt > 9 && !F.view.side && !F.dj && !F.closed && F.label.style.opacity !== '1') { F.petHint = true; tempLabel('Tap a dog to pet him'); }
  if (!F.dj && F.dogQueue.length) {
    F.dogQueue = F.dogQueue.filter(q => F.balls.includes(q) && !q.held && !q.sheet);
    const b = F.dogQueue.pop();   // the newest first
    // the more there are, the likelier he can't be bothered with the rest (and after each fetch he may lose interest)
    if (F.dogQueue.length && Math.random() < Math.min(.85, .2 + .17 * F.dogQueue.length + (F.fetchRun || 0) * .12)) F.dogQueue = [];
    if (b) { F.fetchRun = (F.fetchRun || 0) + 1; startJob({ kind: 'ball', b, phase: 'chase' }); onYourMarks(); }
  }
  if (!F.dj && !F.dogQueue.length) F.fetchRun = 0;
  // a second ball in the air while the first is still being fetched: whoever's nearest and has nothing to do goes for it
  if (F.dj && F.dj.kind === 'ball' && !F.side && F.dogQueue.length && F.dogs.length > 1) {
    F.dogQueue = F.dogQueue.filter(b => F.balls.includes(b) && !b.held && !b.sheet); const b = F.dogQueue[F.dogQueue.length - 1], near = b && F.dogs.filter(D => D !== F.dog && free(D)).sort((p, q) => p.pos.distanceTo(b.m.position) - q.pos.distanceTo(b.m.position))[0];
    if (near) { F.dogQueue.pop(); near.ai.lag = .12; near.ai.keen = 1.05; near.ai.ready = false; F.side = { dog: near, dj: { kind: 'ball', b, phase: 'chase', t: 0, off: -.72 } }; wake(); }
  }
  if (F.side && !F.dogs.includes(F.side.dog)) dropSide();
  for (const D of [...F.dogs]) {
    const A = D.ai, ctl = { bounds: PB, wag: .35, pose: 'stand', act: null, face: null, goal: null };
    ctl.obst = PK.obst.concat(F.dogs.filter(o => o !== D).map(o => ({ x: o.pos.x, z: o.pos.z, r: o.r * .75 + D.r * .5, soft: 1 })));
    if (A.mode === 'arrive') { const inX = Math.min(3.4, sight(-5.4) * .8); ctl.goal = new THREE.Vector3(Math.sign(D.pos.x) * inX * .9, 0, -5.4); ctl.speed = F.dj ? D.B.speed * .95 : lively() ? D.B.speed * .55 : D.B.walk * 1.5; ctl.wag = lively() ? 1 : .4; ctl.bounds = null; ctl.arrive = .4; if (Math.abs(D.pos.x) < inX + .2) { A.mode = 'sit'; A.t = 0; A.dur = .4; A.met = false; bark(D, .5); if (!F.dj && !F.pack.play && !F.lifting && free(F.scottie)) { startPlay(F.scottie, D, 'greet'); A.met = true; } } }
    else if (A.mode === 'leave') { ctl.goal = A.goal; ctl.speed = D.B.walk * 1.8; ctl.bounds = null; ctl.wag = .3; if (Math.abs(D.pos.x) > Math.min(6.9, sight(D.pos.z) + .7) || (A.t += dt) > 40) { sendHome(D); continue; } }
    else if (F.dj && D === F.dog) { if (F.dj.kind === 'book') bookJob(dt, ctl); else ballJob(dt, ctl); }
    else if (F.side && F.side.dog === D) asSide(() => ballJob(dt, ctl));
    else if (F.dj) tagAlong(D, dt, ctl);
    else if (F.pet && F.pet.D === D) petStep(D, dt, ctl);
    else if (F.pet) jealous(D, dt, ctl);
    else if (F.pack.play && (F.pack.play.a === D || F.pack.play.b === D) && !F.lifting && !(F.ballHeld && F.ballHeld.held)) playDog(D, dt, ctl);
    else idleDog(D, dt, ctl);
    D.update(dt, F.time, ctl);
    D.shadow.position.set(D.pos.x + Math.sin(D.yaw) * .01, .004 + Math.hypot(D.pos.x, D.pos.z) * .0008, D.pos.z + Math.cos(D.yaw) * .01); D.shadow.rotation.z = D.yaw; D.shadow.scale.set(1 + D.lieK * .3, 1 + D.lieK * .1, 1);
    if (lively() && (ctl.act === 'pant' || D.speed > 1.8)) { A.pantT -= dt; if (A.pantT < 0) { A.pantT = .34 / Math.sqrt(D.B.voice); const near = 1 / (1 + Math.hypot(D.pos.x, D.pos.z) * .25); F.hooks.sfx && F.hooks.sfx('pant', (D.speed > 1.8 ? .5 : .3) * (D === F.dog ? 1 : near), D.B.voice); } }
  }
  carryItems(dt);
  stepScraps(dt);
}
// who gets away first is luck, so everybody wins sometimes
function onYourMarks() { wake(); const lucky = F.dogs[Math.random() * F.dogs.length | 0]; for (const D of F.dogs) { D.ai.keen = D === lucky ? 1.12 : .95; D.ai.lag = D === lucky ? 0 : F.dogs.length > 1 ? .2 + Math.random() * .7 + Math.max(0, D.B.speed - 2) * .35 : 0; D.ai.set = false; D.ai.sideOf = null; } }

/* --- the book --- */
function bookJob(dt, ctl) {
  const J = F.dj, D = F.dog, g = F.book.grp, fp = F.fetch; J.t += dt; ctl.wag = .8;
  if (!fp) { F.dj = null; return; }
  if (J.phase === 'chase') {
    const bp = bookMid(); ctl.face = bp.clone(); ctl.wag = 1; if (J.t < (D.ai.lag || 0)) return;
    ctl.goal = new THREE.Vector3(bp.x, 0, bp.z); ctl.speed = D.B.speed * (D.ai.keen || 1); ctl.keen = true; ctl.arrive = .2;
    const near = getAtIt(J, bp, fp.phase === 'ground', dt, ctl);
    if (fp.phase === 'air' && F.toss) {
      // he can snatch it out of the air if it comes down right by him
      D.mouthPose(_mp, _mq);
      if (bp.y < .42 && F.toss.v.y < 0 && Math.hypot(bp.x - _mp.x, bp.z - _mp.z) < .2) { F.toss = null; sfx('chomp', 1); gotBook(); return; }
      ctl.goal.addScaledVector(new THREE.Vector3(F.toss.v.x, 0, F.toss.v.z), .25);
    }
    // (if it landed somewhere awkward, on a hedge or under your knees, he stretches for it after a bit)
    if (fp.phase === 'ground' && (Math.hypot(D.pos.x - bp.x, D.pos.z - bp.z) < (J.lie > 5 ? .9 : .3) || near)) { J.phase = 'grab'; J.t = 0; }
    return;
  }
  if (J.phase === 'grab') { ctl.face = g.position.clone(); ctl.act = 'grab'; if (J.t > .35) { sfx('chomp', 1); gotBook(); } return; }
  if (J.phase === 'tug') { stepTug(dt, ctl); return; }
  if (J.phase === 'chew') {
    const S = J.s; S.t += dt; if (J.saidT > 0) J.saidT -= dt;
    // every so often one of the others has had enough of waiting, and grabs the other end
    if (J.tugs && F.dogs.length > 1 && (J.tugAt -= dt) < 0 && !(J.perk > 0)) {
      const R = F.dogs.filter(o => o !== D && free(o) && o.speed < .6 && Math.hypot(o.pos.x - D.pos.x, o.pos.z - D.pos.z) < 1.1)[0]; if (R) { startTug(R); return; } J.tugAt = .3;
    }
    if (J.perk > 0) {
      // he heard you. He looks at you. He goes back to chewing.
      J.perk -= dt; ctl.face = VIEWER; ctl.act = 'perk'; ctl.wag = 1; ctl.pose = S.mode === 'gnaw' ? 'lie' : 'stand';
      if (J.perk <= 0) chewLabel(true);
      return;
    }
    if (S.mode === 'shake') {
      ctl.act = D.lieK < .3 ? 'shake' : null; ctl.pose = 'stand'; fp.hold = Math.min(1, (fp.hold || 0) + dt * 5);
      if (ctl.act === 'shake') { F.chewL = Math.min(1, F.chewL + CHEW.shake * D.B.chew * dt); S.bt += dt; if (S.bt > .55) { S.bt = 0; addBite(); sfx('chomp', .7); } if (!S.growl) { S.growl = true; sfx('growl', S.dur); } }
      if (S.t > S.dur) { S.mode = 'gnaw'; S.t = 0; S.dur = 2.6 + Math.random() * 2.4; S.growl = false; sfx('thud', .15); }
    } else {
      ctl.pose = 'lie'; ctl.act = D.lieK > .7 ? 'gnaw' : null; fp.hold = Math.max(0, (fp.hold || 0) - dt * 4);
      if (S.t > S.dur) { S.mode = 'shake'; S.t = 0; S.dur = .9 + Math.random() * .8; S.bt = .3; }
    }
    if (F.chewL >= CHEW.eat) { J.phase = 'eat'; J.t = 0; label(''); }
    else if (!J.lt || F.time - J.lt > .4) { J.lt = F.time; chewLabel(); }
    return;
  }
  if (J.phase === 'pickup') { ctl.pose = 'stand'; ctl.act = D.lieK < .3 ? 'grab' : null; if (D.lieK < .3) fp.hold = Math.min(1, (fp.hold || 0) + dt * 4); if (fp.hold >= 1) { J.phase = 'return'; J.t = 0; } return; }
  if (J.phase === 'return') {
    ctl.goal = PK.drop; ctl.speed = D.B.speed * .52; ctl.act = 'carry'; ctl.wag = 1; ctl.arrive = .1; ctl.face = VIEWER;
    if (Math.hypot(D.pos.x - PK.drop.x, D.pos.z - PK.drop.z) < .14 && D.speed < .3) { J.phase = 'present'; J.t = 0; fp.phase = 'present'; label('Good boy! Tap the book to take it back', () => takeBook()); }
    return;
  }
  if (J.phase === 'present') { ctl.pose = 'sit'; ctl.face = VIEWER; ctl.act = 'present'; ctl.wag = 1; ctl.faceBody = .15; return; }
  if (J.phase === 'eat') {
    // the last of it goes down: torn up, shredded, swallowed
    ctl.pose = 'lie'; ctl.act = J.t < 3 ? 'gnaw' : 'lick'; ctl.wag = .9; fp.hold = 0;
    if (J.t < 3) { const k = clamp(J.t / 3, 0, 1); g.scale.setScalar(Math.max(.05, 1 - k * .95)); if (Math.random() < dt * 14) { D.mouthPose(_mp, _mq); spawnScraps(_mp, 2); } if (Math.random() < dt * 3) sfx('tear', .8); }
    else if (!J.done) { J.done = true; g.visible = false; g.scale.setScalar(1); F.eaten = true; fp.phase = 'eaten'; sfx('gulp', 1); F.chewL = 1; saveChew(); label(`${D === F.scottie ? 'He' : The(D)} ate the whole book. Tap here to see the librarian`, true); }
    if (J.t > 5.5) { F.dj = null; F.dog.ai.mode = 'sit'; F.dog.ai.pose = 'sit'; F.dog.ai.face = VIEWER.clone(); F.dog.ai.act = 'pant'; F.dog.ai.dur = 4; F.dog.ai.t = 0; }
  }
}
// he never gives up on it. If a tree, a hedge or the edge of the lawn is in his way and he's stopped getting any
// closer, he pushes straight through; and if even that doesn't do it, he gets hold of it anyway
function getAtIt(J, at, down, dt, ctl) {
  if (!down) { J.best = null; J.stuck = J.lie = 0; return false; }
  const d = Math.hypot(F.dog.pos.x - at.x, F.dog.pos.z - at.z); J.lie = (J.lie || 0) + dt;
  if (J.best == null || d < J.best - .08) { J.best = d; J.stuck = 0; } else J.stuck += dt;
  if (J.stuck > 1.2) J.push = true;
  if (J.push) { ctl.obst = []; ctl.bounds = { x0: Math.min(PB.x0, at.x - .1), x1: Math.max(PB.x1, at.x + .1), z0: Math.min(PB.z0, at.z - .1), z1: Math.max(PB.z1, at.z + .1) }; }
  return J.lie > 12;
}
function gotBook() {
  const J = F.dj, fp = F.fetch; fp.phase = 'dog'; fp.hold = 1; J.phase = 'chew'; J.t = 0; J.s = { mode: 'shake', t: 0, dur: 1.4 + Math.random() * .6, bt: .4 };
  J.spot = null; J.ignored = false; J.perk = 0; F.slobL = Math.min(1, F.slobL + .15);
  addBite(true); chewLabel();
}
const J_said = () => F.dj && F.dj.saidT > 0 && F.dj.said;
function chewLabel(after) {
  const pct = Math.round(F.chewL * 100), s = J_said() || (pct < 25 ? F.dogs.length > 1 || F.dog !== F.scottie ? `${The(F.dog)} got it!` : 'Chomp!' : pct < 55 ? 'He\'s really chewing it up!' : pct < 85 ? 'There\'s not much left!' : 'He\'s nearly eaten it!');
  const t = `${s} ${pct}% chewed. Tap anywhere to whistle him back`; if (after || F.label.textContent !== t) label(t, () => whistle());
}
function whistle() {
  const J = F.dj; sfx('whistle', 1);
  if (J && J.phase === 'tug') { J.phase = 'return'; J.t = 0; J.rival = null; F.fetch.hold = 1; label(`They both let go! ${The(F.dog)} is bringing it`); return; }
  if (!J || J.kind !== 'book' || J.phase !== 'chew') return;
  // a terrier will hear you perfectly well and decide he's busy, now and then (never twice running)
  if (!J.ignored && Math.random() < F.dog.B.stubborn) { J.ignored = true; J.perk = 1.3; label('He heard you... and he\'s ignoring you. Whistle again!', () => whistle()); return; }
  J.ignored = false; J.perk = 0; J.phase = J.s.mode === 'gnaw' ? 'pickup' : 'return'; J.t = 0; F.fetch.hold = J.phase === 'return' ? 1 : F.fetch.hold;
  label('Here he comes!');
}
function takeBook() {
  if (!F.fetch || F.fetch.phase !== 'present') return;
  const n = F.bites.length - (F.dj ? F.dj.bites0 || 0 : 0);
  F.fetch = null; F.dj = null; F.dog.ai.mode = 'sit'; F.dog.ai.pose = 'sit'; F.dog.ai.act = 'pant'; F.dog.ai.face = VIEWER.clone(); F.dog.ai.dur = 3; F.dog.ai.t = 0;
  F.watch = null; label(''); sfx('tap'); flyHome(.75, .3); saveChew();
  setTimeout(() => { if (F && F.active && !F.fetch) tempLabel(n > 0 ? 'Big chomp marks, and it\'s covered in slobber. Gross!' : 'A bit slobbery, but no bite marks'); }, 900);
}
// you pick it up off the grass yourself before he gets there
function pickUpBook() { F.fetch = null; F.dj = null; F.dog.ai.mode = 'sit'; F.dog.ai.pose = 'sit'; F.dog.ai.face = VIEWER.clone(); F.dog.ai.act = null; F.dog.ai.dur = 3; F.dog.ai.t = 0; F.watch = null; label(''); flyHome(.8, .35); }
function saveChew() { F.hooks.onBookChew && F.hooks.onBookChew({ chew: F.chewL, bites: F.bites.map(b => ({ ...b })), slob: F.slobL }); }
// where his teeth go: corners mostly, then the edges; he likes to keep working at the same spot
function pickSpot() {
  const r = Math.random();
  if (r < .25) return [1, .97]; if (r < .5) return [1, .03]; if (r < .68) return [1, .25 + Math.random() * .5];
  if (r < .82) return [.35 + Math.random() * .55, 1]; if (r < .94) return [.35 + Math.random() * .55, 0]; return [0, Math.random() < .5 ? 0 : 1];
}
function addBite(first) {
  const J = F.dj; if (!J.spot || Math.random() < .3) J.spot = pickSpot();
  const [u, v] = J.spot, C = F.chewL, B = F.bites;
  const near = B.find(b => Math.hypot(b.u - u, (b.v - v) * 1.4) < b.r * .9);
  if (near && !first) { near.r = +Math.min(.5, near.r + .012 + C * .03).toFixed(3); near.d = Math.min(.95, near.d + .04); near.t = Math.min(1, near.t + .05); }
  else B.push({ u: +(u + (u === 1 || u === 0 ? 0 : (Math.random() - .5) * .08)).toFixed(3), v: +(v + (v === 1 || v === 0 ? 0 : (Math.random() - .5) * .08)).toFixed(3), r: +((first ? .21 + C * .1 : .11 + C * .16 + Math.random() * .04) * F.dog.B.bite).toFixed(3), d: +(.5 + Math.random() * .2).toFixed(2), t: +(.1 + C * .35).toFixed(2), s: Math.random() * 1e4 | 0 });
  if (B.length > 36) { B.sort((a, b) => b.r - a.r); B.length = 36; }
  F.slobL = Math.min(1, F.slobL + .06); setChewLook();
}
function chomp(k) { sfx('chomp', .8); if (!k) return; F.chewL = Math.min(1, F.chewL + k); const J = F.dj; J.nc = (J.nc || 0) + 1; if (J.nc % 2 === 0) addBite(); F.fetch.jig = .08; }

/* --- paper balls --- */
// the dog with the second ball does just what the first one does, with his own job in hand
const _drop2 = new THREE.Vector3();
function asSide(f) { const S = F.side, dj = F.dj, dog = F.dog; F.dj = S.dj; F.dog = S.dog; try { f(); } finally { S.dj = F.dj; F.dj = dj; F.dog = dog; if (!S.dj) F.side = null; } }
function dropSide() { const S = F.side; if (!S) return; F.side = null; const b = S.dj && S.dj.b; if (b && b.dog) { b.dog = false; b.v = new THREE.Vector3(); } S.dog.ai.mode = 'sit'; S.dog.ai.t = 0; }
function ballJob(dt, ctl) {
  const J = F.dj, D = F.dog, b = J.b; J.t += dt; ctl.wag = .9;
  if (!F.balls.includes(b) || b.held) { F.dj = null; return; }
  if (J.phase === 'chase') {
    const p = b.m.position; ctl.face = p.clone(); ctl.wag = 1; if (J.t < (D.ai.lag || 0)) return;
    ctl.goal = new THREE.Vector3(p.x, 0, p.z); ctl.speed = D.B.speed * (D.ai.keen || 1) * .97; ctl.arrive = .14;
    const near = getAtIt(J, p, !b.v, dt, ctl);
    if (!b.v && near || !b.v && Math.hypot(D.pos.x - p.x, D.pos.z - p.z) < (J.t > 6 ? .9 : .26) && (p.y < .3 || J.t > 6)) { J.phase = 'grab'; J.t = 0; }
    return;
  }
  if (J.phase === 'grab') { ctl.face = b.m.position.clone(); ctl.act = 'grab'; if (J.t > .3) { b.dog = true; b.by = D; b.v = null; sfx('chomp', .5); if (D !== F.scottie || F.dogs.length > 1) tempLabel(`${The(D)} got it!`); J.phase = 'return'; J.t = 0; } return; }
  if (J.phase === 'return') {
    const at = J.off ? _drop2.copy(BALL_DROP).setX(BALL_DROP.x + J.off) : BALL_DROP; ctl.goal = at; ctl.speed = D.B.speed * .61; ctl.act = 'carry'; ctl.arrive = .1; ctl.face = handPos();
    if (Math.hypot(D.pos.x - at.x, D.pos.z - at.z) < .14 && D.speed < .3) { J.phase = 'present'; J.t = 0; }
    return;
  }
  if (J.phase === 'present') {
    // sits up and offers it to you, then drops it in your hand
    ctl.pose = 'beg'; ctl.face = handPos(); ctl.act = 'present'; ctl.wag = 1; ctl.faceBody = .2;
    // (if your hand's full he holds on to it till you've thrown that one; after a while he just drops it)
    if (J.t > 1 && b.dog && (F.ballHeld || F.balls.some(q => q.toHand))) { J.t = 1; J.wait = (J.wait || 0) + dt; if (J.wait > 12) { b.dog = false; b.v = new THREE.Vector3(); J.t = 1.9; } }
    if (J.t > 1.1 && b.dog) { b.dog = false; sfx('bark', .4); D.mouthPose(_mp, _mq); b.toHand = { t: 0, from: _mp.clone() }; sfx('tap'); }
    if (J.t > 1.8) { F.dj = null; F.dog.ai.mode = 'sit'; F.dog.ai.pose = 'sit'; F.dog.ai.act = 'pant'; F.dog.ai.face = VIEWER.clone(); F.dog.ai.dur = 3; F.dog.ai.t = 0; }
  }
}
function ballInHand(b) {
  const old = F.ballHeld; if (old && old !== b) { old.held = false; old.v = new THREE.Vector3(.15, .4, .05); old.still = 0; old.thrown = false; }
  b.held = true; b.toHand = null; F.ballHeld = b; b.slob = (b.slob || 0) + 1; ballLook(b); sfx('slap', .25);
  if (b.slob >= 4) {
    tempLabel(`Page ${b.p + 1} is so soggy it fell apart`);
    setTimeout(() => { if (!F || !F.balls.includes(b)) return; removeBall(b); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'chewed'); }, 1300);
  } else tempLabel(b.slob === 1 ? 'Ew, it\'s all slobbery. Flick to throw it again' : b.slob === 2 ? 'Soggier. Flick to throw it again' : 'Dripping now. One more?');
}
// the more he's carried it, the wetter, greyer and flatter it gets
function ballLook(b) {
  const k = clamp((b.slob || 0) / 4, 0, 1), m = b.m.material;
  m.color.copy(F.look.paper).lerp(new THREE.Color(.74, .7, .58), k); m.roughness = lerp(.95, .3, k); m.emissiveIntensity = F.look.ei * .6 * (1 - k * .7);
  m.flatShading = k < .3; m.needsUpdate = true; b.m.scale.set(R_BALL * (1 + k * .18), R_BALL * (1 - k * .3), R_BALL * (1 + k * .14));
}
function stepBallPhysPark(b, dt) {
  const p = b.m.position, r = b.r, v = b.v; let contact = false; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    v.y -= 9.8 * h; p.addScaledVector(v, h);
    if (p.y < r) { p.y = r; contact = true; v.y = Math.abs(v.y) > .5 ? -v.y * .35 : 0; v.x *= .8; v.z *= .8; }
    const nn = collide(p, v, r, .4, _hitN, PK.cols); if (nn && nn.y > .5) contact = true;
    keepOnLawn(p, v, r);
  }
  const hs = Math.hypot(v.x, v.z);
  if (contact) { v.x *= Math.pow(.08, dt); v.z *= Math.pow(.08, dt); b.w.multiplyScalar(Math.pow(.02, dt)); if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt); }
  else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.still > .2) { b.v = null; b.thrown = false; }
}
// things in his mouth go where his mouth goes
function carryItems(dt) {
  const D = F.dog; D.mouthPose(_mp, _mq);
  for (const b of F.balls) {
    if (b.dog) { const by = b.by || D; by.mouthPose(_mp, _mq); _v1.set(0, 0, .012).applyQuaternion(_mq); b.m.position.copy(_mp).add(_v1); }
    if (b.toHand) { const T = b.toHand; T.t = Math.min(1, T.t + dt / .55); const e = T.t; b.m.position.lerpVectors(T.from, handPos(), e); b.m.position.y += Math.sin(PI * T.t) * .3; b.m.rotateX(dt * 9); if (T.t >= 1) ballInHand(b); }
  }
  D.mouthPose(_mp, _mq); const fp = F.fetch; if (!fp || !(fp.phase === 'dog' || fp.phase === 'present')) return;
  const g = F.book.grp, { pw, ph } = BOOK, T = F.lift.T + .004;
  const TJ = F.dj && F.dj.phase === 'tug' && F.dj.grip ? F.dj : null;
  if (TJ) { // stretched out flat between two of them
    const a = _mp.clone(), b = new THREE.Vector3(); TJ.rival.mouthPose(b, _q1); const y = b.clone().sub(a), n = new THREE.Vector3(0, 1, 0); y.normalize(); const x = y.clone().cross(n).normalize(); n.crossVectors(x, y);
    const tw = Math.sin(TJ.t * 9) * .3 + (x.dot(_v1.copy(F.camera.position).sub(a)) > 0 ? .75 : -.75),   // tipped so you can see the cover
      q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, n)).multiply(_q1.setFromAxisAngle(new THREE.Vector3(0, 1, 0), tw));
    g.quaternion.slerp(q, Math.min(1, dt * 12)); g.position.copy(a.add(b).multiplyScalar(.5)).sub(new THREE.Vector3(pw / 2, 0, T / 2).applyQuaternion(g.quaternion)); return;
  }
  // in his mouth: hanging by the top edge, swinging as he moves (and flailing when he shakes it)
  const G = _v1.set(pw * .62, ph / 2 - .014, T / 2);
  const sw = Math.sin(F.time * 40 + .6) * .5 * D.shakeK, swing = Math.sin(D.gait) * .06 * clamp(D.speed, 0, 1);
  _q1.setFromEuler(new THREE.Euler(swing + sw * .25, .75 + sw * .4, (D.breed === 'chihuahua' ? .85 : .28) + sw, 'XYZ'));
  const hq = _mq.clone().multiply(_q1), hp = _mp.clone().sub(G.clone().applyQuaternion(hq));
  // on the grass between his paws while he gnaws at a corner
  const fw = new THREE.Vector3(Math.sin(D.yaw), 0, Math.cos(D.yaw)), side = new THREE.Vector3(fw.z, 0, -fw.x);
  const gq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, D.yaw + PI * .78, 0, 'YXZ'));
  const gc = D.pos.clone().addScaledVector(fw, D.K.reach).addScaledVector(side, -.03); gc.y = .006 + (fp.jig || 0) * .2;
  const gp = gc.sub(new THREE.Vector3(pw / 2, 0, T / 2).applyQuaternion(gq));
  fp.jig = Math.max(0, (fp.jig || 0) - dt * .8);
  const k = ease(clamp(fp.hold == null ? 1 : fp.hold, 0, 1));
  g.position.lerpVectors(gp, hp, k); g.quaternion.slerpQuaternions(gq, hq, k);
}
function spawnScraps(p, n) {
  const S = F.scraps, M = new THREE.Matrix4();
  for (let i = 0; i < n && S.count < 60; i++) { const k = S.count++; F.scrapV[k] = { p: p.clone(), v: new THREE.Vector3((Math.random() - .5) * .9, .4 + Math.random() * .8, (Math.random() - .5) * .9), r: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0), live: true }; S.setMatrixAt(k, M.identity()); }
}
function stepScraps(dt) {
  const S = F.scraps; if (!S.count) return; const M = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let k = 0; k < S.count; k++) {
    const s = F.scrapV[k]; if (s.live) { s.v.y -= 6 * dt; s.p.addScaledVector(s.v, dt); s.r.x += dt * 6; s.r.y += dt * 4; if (s.p.y < .004) { s.p.y = .004; s.live = false; s.r.x = -PI / 2; } }
    M.compose(s.p, q.setFromEuler(s.r), new THREE.Vector3(1, 1, 1)); S.setMatrixAt(k, M);
  }
  S.instanceMatrix.needsUpdate = true;
}
// the cover, pages and edges take the bites and the slobber
function setChewLook() {
  if (F.charrer) { charSet(F.burnL, false, 0); if (F.coverTex) F.coverTex.needsUpdate = true; }
  chewEndpaper();
  updateBiteMask(); setBurnLook(F.burnL);
}
const throughBite = b => b.r >= .12;
// the page inside the front cover takes the same bites as the first page
function chewEndpaper() {
  const src = (F.endBurnt || F.endpaper).image; if (F.endChew) { F.endChew.dispose(); F.endChew = null; }
  if ((F.bites.length || F.slobL > .01) && F.hooks.chewPage && src) {
    const c = cv(src.width, src.height); c.getContext('2d').drawImage(src, 0, 0); F.hooks.chewPage(c, 0, true, F.bites, F.slobL); F.endChew = tex(c);
  }
  for (const m of F.mats) if (m.userData.p != null && m.userData.p < F.first) setMat(m, m.userData.p);
}
// Bites that go clean through cut the pages, the back cover and the spine. The front cover loses every bite, big or small,
// so from the inside (lying open on the left) it has the same chunks missing as from the outside
function updateBiteMask() {
  const b = F.book, thru = F.bites.some(throughBite), any = F.bites.length > 0;
  const mask = (k, on, all, mats) => {
    if (on) {
      if (!F[k]) { F[k] = new THREE.CanvasTexture(cv(128, 192)); F[k].channel = 1; }
      if (F.hooks.chewMask) F.hooks.chewMask(F[k].image, F.bites, all); F[k].needsUpdate = true;
    }
    for (const m of mats) { const at = on || (m === b.inside && F.endBurnt) ? .5 : 0, t = on ? F[k] : null; if (m.alphaMap !== t || m.alphaTest !== at) { m.alphaMap = t; m.alphaTest = at; m.needsUpdate = true; } }
  };
  mask('biteTex', thru, false, [b.edge, b.leather, b.fly]); mask('coverBites', any, true, [b.inside, b.boards]);
}

/* ---------------- the city: throw it at the traffic ---------------- */
// Lift the closed book and the street gets busier. Hit a windshield and it rides along till the wipers fling it off. Leave it
// lying in the road and everything drives over it: each wheel leaves a track and squashes it flatter and blacker, but
// there's always a book left to mend (user, Dec 31: no garbage truck). F.out is where the thrown book has got to:
// 'air', 'wind' (on a windshield), 'road', or 'walk' (the sidewalk, from where it comes back to you).
const TRACKS = 16;
function buildStreet() {
  F.city = buildCity(F.scene, F.renderer, F.assetBase);
  const wait = b => { const c = F.street.cars.find(q => q.mode === 'crash' || (q.mode === 'splat' && q.doom)); return (!!c && (!b || b.x < CT.hydrant.x + .5)) || F.folk.bikes.some(q => q !== b && !['ride', 'wobble', 'off'].includes(q.mode) && (!b || b.x < q.x)); };
  F.folk = buildPeople(F.city, { sfx, act, stopBike: wait, onFree: outOfSpokes, onShown: b => { if (F.out && F.out.show === b) F.out.show = null; },
    bookFor: w => { const O = F.out; if (!O || O.phase !== 'walk' || O.by !== w) return null; const r = Math.random(); return r < (F.kind == null ? .45 : F.kind) ? 'throw' : r < (F.kind == null ? .72 : 2) ? 'read' : null; }, bookAt: () => F.out && F.out.phase === 'walk' ? F.out.c : null,
    onTake: w => { const O = F.out; if (!O) return; O.phase = 'held'; O.w = w; O.t = 0; label('They’ve picked it up…'); sfx('tap'); }, onRead: () => { label('Hey! They’re walking off with it. Tap to shout', shoutAt); act('stolen'); }, onBored: () => label('Not their kind of book. Here it comes…'), onReturn: thrownBack });
  F.folk.prepare();
  F.street = buildTraffic(F.city, { sfx, clear: () => !F.folk.bikes.some(b => b.x > -3 && b.x < 5), onFling: flungOff, onCrash: c => { const p = new THREE.Vector3(c.S.L / 2 - .5, .95, 0).applyQuaternion(c.g.quaternion).add(c.g.position); F.city.puff(p, 26, { up: .9, size: .5, col: [.9, .88, .9], life: 2.6 }); sfx('gush', 1); act('crash'); } });
}
const act = (k, n = 1) => F.hooks.onStreet && F.hooks.onStreet(k, n);
const busyStreet = () => F.time < (F.fun || 0);
// Which way and how fast, toward the street. A throw that's about right for something moving is led, so it gets there when
// that does; how far you flick still decides how deep into the street it goes
function aimCity(from, vxPx, vyPx, tall) {
  const flick = clamp(-vyPx, .4, 9), s = flick < 3.5 ? flick : 3.5 + (flick - 3.5) * .4, g = 9.8, ball = tall < .05;
  const dir = clamp(1.25 * vxPx / Math.max(.8, -vyPx), -1.15, 1.15), R = clamp((ball ? 3.1 : 3.6) * s, 2.4, from.z - CT.wall - .6), k = .4, drop = from.y - CT.ry, vz = R / Math.sqrt(2 * (drop + k * R) / g);
  let best = null, bs = 1;
  for (const q of [...streetTargets(ball)]) {
    const dist = from.z - q.p.z; if (dist < 1) continue; const t = clamp(dist / Math.max(vz, 5.5), .34, 1.25), x = q.p.x + q.v * t, off = Math.abs(x - (from.x + dir * dist)), far = R - dist;
    const score = off / q.w + Math.max(0, far > 0 ? far / (q.far || 5) : -far / 2.6) * .7; if (score < bs) { bs = score; best = { q, t, x }; }
  }
  if (best) { const { q, t, x } = best; return new THREE.Vector3((x - from.x) / t, (q.p.y - from.y) / t + g / 2 * t, (q.p.z - from.z) / t); }
  return new THREE.Vector3(vz * dir, vz * k, -vz);
}
function streetTargets(ball) {
  if (ball) return [...F.folk.targets(true), { kind: 'can', p: new THREE.Vector3(CT.can.x, CT.gy + .86, CT.can.z), v: 0, w: .62, far: 2.6 }];
  return [...F.street.targets(), ...F.folk.targets()];
}
function citySurfaces(p, hit) {
  const y = groundY(p.x, p.z), up = y - p.y;
  if (up > 0) { const a = p.z - CT.curb, b = CT.far - p.z; if (a > 0 && a < up && a < .1) hit(0, 0, -1, a, .2, .4); else if (b > 0 && b < up && b < .1) hit(0, 0, 1, b, .2, .4); else hit(0, 1, 0, up, .22, .62); }
  hitCols(p, hit);
  if (p.z < CT.wall + .03) hit(0, 0, 1, CT.wall + .03 - p.z, .3, .4); if (Math.abs(p.x) > CT.x) hit(-Math.sign(p.x), 0, 0, Math.abs(p.x) - CT.x, .2, .4); if (p.z > .8) hit(0, 0, -1, p.z - .8, .3, .4);
}
// does it hit something that's moving? True if it's stuck to it now
function meetStreet(T) {
  const B = T.b, who = F.folk.strike(B.p, .1), O = F.out;
  if (who && who.b) {
    const b = who.b; O.show = b;
    if (who.zone === 'spokes') { F.toss = null; O.phase = 'spoke'; O.b = b; O.t = 0; F.flap.coverVel = .8; label('Right in the spokes!'); F.folk.jam(b, who.wheel, true); rideAlong(); return true; }
    if (Math.random() < .5) { F.folk.jam(b, 1, false); label('Down they go!'); } else { F.folk.knock(b, B.v); label('So close'); setTimeout(() => { if (F.out && F.out.show === b) F.out.show = null; }, 1500); }
    act('rider'); B.v.set(B.v.x * .3 + b.v * .4, 1.4, Math.abs(B.v.z) * .12 * (Math.random() < .5 ? -1 : 1)); B.w.set(6, 4, -7); return false;
  }
  if (who && who.w) {
    const w = who.w; F.folk.bonk(w, B.v, false); O.by = w; O.show = w.far ? null : w; act('person'); label(who.zone === 'head' ? 'Bonk! Right on the head' : 'Bonk!');
    B.v.set(B.v.x * .15 + w.dir * .3, 1.5 + Math.random() * .6, w.far ? .9 : .25 + Math.random() * .5); B.p.z += .16; B.w.set((Math.random() - .5) * 10, (Math.random() - .5) * 8, (Math.random() - .5) * 10); return false;
  }
  const h = F.street.strike(B.p, .1); if (!h) return false; const c = h.car;
  if (h.zone === 'wind') {
    F.toss = null; F.out.phase = 'wind'; F.out.car = c; F.out.t = 0; F.out.scr = F.street.land(c); F.flap.coverVel = .9; label('Right on the windshield!'); act('wind'); rideAlong(0); return true;
  }
  F.street.thump(c, h.zone); act('car');
  if (h.zone === 'top') { B.v.y = Math.abs(B.v.y) * .35 + 1.2; B.v.x = B.v.x * .4 + c.v * c.dir * .7; B.v.z *= .5; B.p.y += .06; }
  else { B.p.z = c.z + h.n.z * (c.S.W / 2 + .16); B.v.z = h.n.z * (Math.abs(B.v.z) * .22 + .5); B.v.x = B.v.x * .3 + c.v * c.dir * .35; B.v.y = Math.max(B.v.y, .6); }
  B.w.set((Math.random() - .5) * 12, (Math.random() - .5) * 9, (Math.random() - .5) * 12); return false;
}
// plastered across the glass, pushed about by the wipers
const _wp = new THREE.Vector3(), _wq = new THREE.Quaternion(), _wz = new THREE.Quaternion(), _ZAX = new THREE.Vector3(0, 0, 1);
function rideAlong() {
  if (F.out.phase !== 'wind') { const O = F.out, g = F.book.grp, { off } = bookSlab(); if (O.phase === 'spoke') F.folk.wheelSpot(O.b, _v1, _wq); else F.folk.handSpot(O.w, _v1, _wq); g.quaternion.copy(_wq); g.position.copy(_v1).sub(off.applyQuaternion(_wq)); return; }
  const O = F.out, c = O.car, s = O.scr, g = F.book.grp, w = F.street.wipeOf(c), { half, off } = bookSlab(); c.g.updateMatrixWorld(true); c.body.getWorldQuaternion(_wq).multiply(s.q).multiply(_wz.setFromAxisAngle(_ZAX, .22 - w * .7));
  const p = s.p.clone().add(new THREE.Vector3(w * .42 - .02, .02 + Math.abs(w) * .05, half.z + .012).applyQuaternion(s.q)); c.body.localToWorld(p); g.quaternion.copy(_wq); g.position.copy(p).sub(off.applyQuaternion(_wq));
}
function flungOff(c, v) {
  const O = F.out; if (!O || O.phase !== 'wind' || O.car !== c) return; const { half, off } = bookSlab(), b = slab(bookMid(), F.book.grp.quaternion, half, v, new THREE.Vector3(5, 3, -7)); b.p.y += .1;
  c.hitAt = F.time; O.phase = 'air'; O.car = null; F.toss = { b, v: b.v, off, t: 0, inBox: false, near: [] }; F.flap.coverVel += .6; label(''); sfx('swish');
}
// the bike's on its side, and the book comes out of the wheel: one thin tire mark, and off across the road
function outOfSpokes(b) {
  const O = F.out; if (!O || O.phase !== 'spoke' || O.b !== b) return; const { half, off } = bookSlab(), q = slab(bookMid(), F.book.grp.quaternion, half, new THREE.Vector3(.5 + Math.random() * 1.2, 2.0, -.2 - Math.random() * 2.6), new THREE.Vector3(5, -4, 6));
  O.phase = 'air'; O.b = null; F.toss = { b: q, v: q.v, off, t: 0, inBox: false, near: [] }; F.flap.coverVel += .5; bikeMark(.05); label(''); sfx('swish');
}
function bikeMark(k) { F.flatL = Math.min(1, F.flatL + k); F.tracks.push({ u: +(.3 + Math.random() * .4).toFixed(3), v: .5, a: +(Math.random() * 3).toFixed(3), w: .17, k: 1, s: Math.random() * 1e5 | 0 }); while (F.tracks.length > TRACKS) F.tracks.splice(1, 1); F.out.dirty = true; flatLook(); }
function shoutAt() { const O = F.out; if (!O || O.phase !== 'held' || O.w.mode !== 'read') return; sfx('yell', 'hey', 1.1); label('That got their attention'); setTimeout(() => { if (F && F.out === O && O.phase === 'held') F.folk.shout(O.w); }, 260); }
function thrownBack(w) { const O = F.out; if (!O || O.w !== w) return; F.out = null; F.fun = F.time + 12; label(''); flyHome(.8, .75); F.fly.spin = 5; F.watch = null; aimCamera(); if (O.dirty) saveFlat(); setTimeout(() => { if (F && F.active && !F.out) tempLabel('They threw it back!'); }, 700); }
function landedStreet(T) {
  const O = F.out, g = F.book.grp, mid = T.b.p; O.t = 0;
  // flat on its back or its face, whichever way up it landed
  const up = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion).y >= 0 ? 1 : -1, x = new THREE.Vector3(1, 0, 0).applyQuaternion(g.quaternion), a = Math.atan2(-x.z, x.x);
  O.q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(up > 0 ? -PI / 2 : PI / 2, 0, 0))); O.c = mid.clone(); O.up = up; O.h = Math.max(0, mid.y - groundY(mid.x, mid.z) - T.b.half.z); O.vh = 0; O.sx = 0; O.spin = 0;
  if (inRoad(mid.z) && mid.y < CT.ry + .2) { O.phase = 'road';
    // it skids the last bit, into the path of the wheels (or nothing would ever run over one on the center line)
    if (mid.z < CT.edge + .05) O.toZ = CT.lanes.flatMap(z => [z - .74, z + .74]).sort((p, q) => Math.abs(p - mid.z) - Math.abs(q - mid.z))[0];
    label(roadLabel(), pickUpStreet); }
  else { O.phase = 'walk'; if (!O.by) label('Missed!'); }
}
const roadLabel = () => { const O = F.out, n = O.cars, f = F.flatL; return !n ? 'It’s in the road! Tap the book to get it back' : f >= .999 ? 'Flat as a pancake. Tap the book to peel it off the road' : `Run over ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'} · ${Math.round(f * 100)}% flat. Tap the book to get it back`; };
// a wheel goes over it: flatter, blacker, and another track across the cover
function runOver(c, k, side, axle) {
  const O = F.out; if (!O || O.phase !== 'road') return; const big = c.kind === 'bus' || c.kind === 'van'; if (!axle) { O.cars++; act('run'); }
  F.flatL = Math.min(1, F.flatL + (big ? .12 : .07) * k); O.dirty = true; if (F.flatL > .985) F.flatL = 1;
  const d = new THREE.Vector3(c.dir, 0, 0).applyQuaternion(F.book.grp.quaternion.clone().invert()), { off } = bookSlab(), q = new THREE.Vector3(0, 0, c.z + side * (c.S.W / 2 - .14) - O.c.z).applyQuaternion(F.book.grp.quaternion.clone().invert());
  F.tracks.push({ u: +clamp(.5 + q.x / BOOK.pw, .12, .88).toFixed(3), v: +clamp(.5 + q.y / BOOK.ph, .1, .9).toFixed(3), a: +(Math.atan2(d.y, d.x) + (Math.random() - .5) * .24).toFixed(3), w: +(big ? .78 : .6).toFixed(2), k: +k.toFixed(2), s: Math.random() * 1e5 | 0 }); while (F.tracks.length > TRACKS) F.tracks.splice(1, 1);
  const f = 1 - .75 * F.flatL; O.vh = (.5 + Math.random() * .8) * f; O.sx = c.dir * (.35 + Math.random() * .7) * f; O.spin = (Math.random() - .5) * 5 * f; F.flap.coverVel += .5 * f;
  sfx('runOver', big ? 1.2 : .9); F.city.puff(O.c.clone().setY(CT.ry + .05), 5, { up: .25, size: .22, col: [.55, .48, .48], life: .8 });
  flatLook(); label(roadLabel(), pickUpStreet);
}
function flatLook() { if (F.charrer) { charSet(F.burnL, false, 0); if (F.coverTex) F.coverTex.needsUpdate = true; } setBurnLook(F.burnL); showSpread(F.spread); }
function saveFlat() { F.hooks.onBookFlat && F.hooks.onBookFlat({ flat: F.flatL, tracks: F.tracks }); }
function pickUpStreet() {
  const O = F.out; if (!O || !(O.phase === 'road' || O.phase === 'walk')) return; F.out = null; F.fun = F.time + 12; label(''); sfx('tap'); flyHome(.95, .7); F.watch = null; aimCamera();
  if (O.dirty) { const f = F.flatL; saveFlat(); setTimeout(() => { if (F && F.active && !F.out) tempLabel(f >= .999 ? 'It’s about as thick as a pancake now' : f > .5 ? 'That’s a lot of tire tracks' : 'Tire tracks. They’ll never come out'); }, 950); }
}
function tapOut(x, y) { const O = F.out; if (O.phase === 'held') { shoutAt(); return; } if (O.show && O.show.B && O.phase !== 'spoke' && !F.toss) { O.show = null; return; } if (O.phase === 'road' || O.phase === 'walk') { if (hitBook(x, y, 95)) pickUpStreet(); } }
function stepStreet(t, dt) {
  if (F.closed || F.lifting || F.ballHeld || F.out) F.fun = Math.max(F.fun || 0, t + 8);
  const O = F.out; F.city.update(t, dt, F.camera);
  F.street.update(dt, t, { cam: F.camera, lively: busyStreet(), book: O && O.phase === 'road' && !O.show && O.h < .12 ? { p: O.c, hit: runOver } : null });
  F.folk.update(dt, t, { cam: F.camera, lively: busyStreet(), show: O && O.show, book: O && O.phase === 'road' && !O.show && O.h < .1 ? { p: O.c, bike: b => { b.v *= .8; O.vh = .8; O.spin = 3; bikeMark(.03); sfx('runOver', .4); act('run'); O.cars++; label(roadLabel(), pickUpStreet); } } : null });
  for (const b of F.balls) if (!b.held && !b.v && !b.squashed && inRoad(b.m.position.z)) for (const c of F.street.cars) if (Math.abs(b.m.position.z - c.z) < c.S.W / 2 && Math.abs(b.m.position.x - c.x) < c.S.wb / 2) { b.squashed = true; if (!b.sheet) b.m.scale.set(R_BALL * 1.5, R_BALL * .16, R_BALL * 1.35); b.m.position.y = CT.ry + .006; sfx('tap'); break; }
  if (!O) return; O.t += dt; const g = F.book.grp;
  if (F.out !== O) return;
  if (O.phase === 'held' && (!F.folk.walkers.includes(O.w) || O.t > 30)) { thrownBack(O.w); return; }   // (whatever happens, it comes back)
  if (O.phase === 'wind' || O.phase === 'spoke' || O.phase === 'held') rideAlong();
  else if (O.phase === 'road' || O.phase === 'walk') {
    O.vh -= 9.8 * dt; O.h += O.vh * dt; if (O.h <= 0) { O.h = 0; if (O.vh < -.6) sfx('thud', .25); O.vh = 0; O.sx *= Math.pow(.002, dt); O.spin *= Math.pow(.002, dt); }
    if (O.toZ != null) O.c.z += (O.toZ - O.c.z) * Math.min(1, dt * 3.2);
    O.c.x = clamp(O.c.x + O.sx * dt, -CT.x + .5, CT.x - .5); if (Math.abs(O.spin) > .01) O.q.premultiply(_wq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), O.spin * dt));
    const { half, off } = bookSlab(); g.quaternion.slerp(O.q, Math.min(1, dt * 9)); _v1.copy(O.c); _v1.y = (O.phase === 'road' ? CT.ry : O.c.y - half.z * 0) + O.h + (O.phase === 'road' ? half.z + .004 : 0); g.position.copy(_v1).sub(off.applyQuaternion(g.quaternion));
    // (if it hit somebody, it waits to see what they do about it)
    if (O.phase === 'walk' && O.t > .9 && !(O.by && F.folk.walkers.includes(O.by) && O.t < 9 && ['bonk', 'who', 'fist', 'fetch'].includes(O.by.mode))) { pickUpStreet(); return; }
  }
  const S = O.show || (O.phase === 'held' ? O.w : null), P = S ? S.B ? _v1.copy(F.folk.riderAt(S)).lerp(_wp.set(S.B.g.position.x + .3, 0, CT.bike), .25) : _v1.set(S.x, CT.gy + 1.2, S.z) : O.phase === 'road' ? _v1.copy(O.c).setY(CT.ry) : bookMid(); F.focus.lerp(P, 1 - Math.exp(-dt * 9));
}
// standing up to see over the steps, and out at the curb when it's lying in the road
function streetPose() {
  const f = F.focus, O = F.out, up = new THREE.Vector3(0, 1, 0);
  if (O && O.show && O.show.B) return { pos: new THREE.Vector3(f.x - .25, 1.0, -2.55), tgt: new THREE.Vector3(f.x + .1, lerp(f.y, -.2, .55), -6.7), up };
  if (O && (O.show || O.phase === 'held')) { const far = f.z < CT.far; return { pos: new THREE.Vector3(f.x * .8, far ? 1.1 : .78, far ? -9.6 : -.9), tgt: new THREE.Vector3(f.x, CT.gy + 1.08, f.z), up }; }
  // lying in the road: right down beside it, just out of the way of the lane it's in, so the wheels go by in front of you
  if (O && O.phase === 'road') { const bike = f.z > CT.edge, lane = f.z > CT.mid ? CT.lanes[0] : CT.lanes[1]; const d = bike ? 0 : lane === CT.lanes[0] ? 1 : -1; return { pos: new THREE.Vector3(f.x + d * 1.75, bike ? .72 : .02, bike ? -5.85 : lane + 1.5), tgt: new THREE.Vector3(f.x - d * .22, CT.ry + .16, f.z), up }; }
  // on a windshield: in close, until he heads for the hydrant
  if (O && O.phase === 'wind') { const c = O.car; if (c.mode === 'crash') return { pos: new THREE.Vector3(f.x - .5, 1.05, -2.9), tgt: new THREE.Vector3(f.x + .3, -.1, f.z), up }; return c.lane ? { pos: new THREE.Vector3(f.x - .5, 1.5, -8.1), tgt: f.clone(), up } : { pos: new THREE.Vector3(f.x + .5, .78, -6.3), tgt: f.clone().add(new THREE.Vector3(-.15, -.06, 0)), up }; }
  const k = smooth(1.5, 6, -f.z); return { pos: new THREE.Vector3(f.x * .5 * k, lerp(.95, 1.28, k), lerp(.1, -1.9, k)), tgt: new THREE.Vector3(f.x, lerp(f.y, -.15, .6 * k), Math.min(f.z, -2)), up };
}
function stepBallPhysCity(b, dt) {
  const p = b.m.position, r = b.r, v = b.v; let contact = false; const n = 4, h = dt / n, can = CT.can;
  for (let i = 0; i < n; i++) {
    const y0 = p.y; v.y -= 9.8 * h; p.addScaledVector(v, h); const d = Math.hypot(p.x - can.x, p.z - can.z), rim = CT.gy + .82;
    if (d < .225 && p.y < rim && p.y > CT.gy) { // into the basket
      if (y0 >= rim - .02) b.bin = true;
      if (b.bin) { if (p.y < CT.gy + .56 + r) { p.y = CT.gy + .56 + r; contact = true; v.y = 0; v.x *= .6; v.z *= .6; } const m = .2 - r; if (d > m) { p.x = can.x + (p.x - can.x) * m / d; p.z = can.z + (p.z - can.z) * m / d; } continue; }
    } else if (d < .25 + r && d > .2 && p.y < rim && p.y > CT.gy && !b.bin) { const nx = (p.x - can.x) / d, nz = (p.z - can.z) / d, vn = v.x * nx + v.z * nz; p.x = can.x + nx * (.25 + r); p.z = can.z + nz * (.25 + r); if (vn < 0) { v.x -= 1.45 * vn * nx; v.z -= 1.45 * vn * nz; } }
    const gy = groundY(p.x, p.z) + r; if (p.y < gy) { if (gy - p.y > .09 && p.z > CT.curb - .1 && p.z < CT.curb + .1) { p.z = CT.curb - .02; v.z = -Math.abs(v.z) * .3; } else { p.y = gy; contact = true; v.y = Math.abs(v.y) > .5 ? -v.y * .38 : 0; v.x *= .82; v.z *= .82; } }
    const nn = collide(p, v, r, .4, _hitN, CT.cols); if (nn && nn.y > .5) contact = true;
    if (p.z < CT.wall + r) { p.z = CT.wall + r; v.z = Math.abs(v.z) * .3; } if (Math.abs(p.x) > CT.x) { p.x = Math.sign(p.x) * CT.x; v.x *= -.3; } if (p.z > .8) { p.z = .8; v.z *= -.3; }
  }
  const ow = F.folk.strike(p, r); if (ow && ow.w) { F.folk.bonk(ow.w, v, true); act('paper'); if (b.thrown) tempLabel(ow.zone === 'head' ? 'Right on the head!' : 'Got them!'); b.thrown = false; v.set(v.x * .2, 1.1, .5); p.z += .1; }
  const hit = F.street.strike(p, r); if (hit) { const c = hit.car; sfx('tap'); if (hit.zone === 'side') { p.z = c.z + hit.n.z * (c.S.W / 2 + r + .03); v.z = hit.n.z * (Math.abs(v.z) * .3 + .4); v.x = v.x * .3 + c.v * c.dir * .4; } else { v.y = Math.abs(v.y) * .4 + .8; v.x = v.x * .4 + c.v * c.dir * .6; v.z = v.z * .3 + (Math.random() - .5) * 2; p.y += .05; } c.hitAt = F.time - .1; }
  const hs = Math.hypot(v.x, v.z);
  if (contact) { v.x *= Math.pow(.1, dt); v.z *= Math.pow(.1, dt); b.w.multiplyScalar(Math.pow(.02, dt)); if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt); } else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.still > .2) { b.v = null; if (b.thrown) { b.thrown = false; if (b.bin) { sfx('crumple'); act('bin'); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'binned'); tempLabel(`Nice shot! Page ${b.p + 1} is in the trash`); } else if (!F.ballHeld && !F.rip) tempLabel('Missed!'); } }
}

/* ---------------- the bay window: his leaves, his pumpkins, and your cat ---------------- */
// The middle window slides up with a finger. Shut, a thrown book thunks off the glass; open, it goes out over the yard. F.out is
// where it's got to: 'air', 'pile' (in the leaves), 'ground', 'held' (the neighbor has it), 'basket' (on the rope under the
// window), 'reel' (on its way up), 'in' (it never got out), or 'sill', where you've put it down yourself and the cat has seen it.
// Pumpkin sticks to the pages (F.gooL), and so do leaves (F.leafs); like everything else, there's always a book left to mend.
const LEAFS = 14;
function buildYardRoom() {
  const Y = F.yard = buildYard(F.scene, F.renderer);
  F.cat = buildCat(Y.grp, Y.std, { sfx, onBliss: () => tempLabel('She’s making biscuits'), onLost: out => tempLabel(out ? 'Out it goes. She’s very pleased with herself' : 'She’s bored of it now'), onSill: () => label('Uh oh. Tap the book to save it'),
    onPush: (k, n) => { const O = F.out; if (!O || O.phase !== 'sill') return; O.slid += k * (n ? .075 : .05); if (!n && k && !O.seen) { O.seen = true; label('She’s looking right at you'); } } });
  F.nb = buildNeighbor(Y, { sfx, act, say: k => { if (k === 'swap') { tempLabel('He’s had enough. He’s off to get something'); } else tempLabel('He’s got the leaf blower now'); },
    bookAt: () => { const O = F.out; return O && (O.phase === 'pile' || (O.phase === 'ground' && O.can)) && !O.near ? O.c : null; }, inPile: () => F.out && F.out.phase === 'pile',
    onTake: () => { const O = F.out; if (!O) return; O.phase = 'held'; O.t = 0; sfx('tap'); label(''); }, onThrow: () => { if (F.out && F.out.phase === 'held') pickUpYard('He threw it back!'); },
    onCarry: () => { if (!F.out || F.out.phase !== 'held') return; label('He’s bringing it over'); F.out.carry = true; F.yard.basket.to = 1; sfx('rope', .6); }, onBasket: () => { const O = F.out; if (!O || O.phase !== 'held') return; O.phase = 'basket'; O.t = 0; sfx('tap'); label('Tap the basket to pull it up', reelUp); },
    onRevenge: on => { if (on) { F.revenge = true; act('revenge'); sfx('gust', 1); label(YD.open > .5 ? 'He’s blowing them back at you!' : 'Good thing the window’s shut'); if (YD.open > .5) F.cat.glare('leaves'); } else { F.revenge = false; label(''); } } });
}
const yardLive = () => F.time < (F.fun || 0);
// Which way and how fast, out of the window. However you flick, it goes cleanly through the opening; the flick decides how far
// out it goes and which way, and a throw that's about right for something gets there
function aimYard(from, vxPx, vyPx, tall) {
  const flick = clamp(-vyPx, .4, 9), s = flick < 3.5 ? flick : 3.5 + (flick - 3.5) * .4, g = 9.8, W = YD.win, ball = tall < .05, tilt = clamp(vxPx / Math.max(.8, -vyPx), -1, 1);
  if (YD.open < .55) return new THREE.Vector3(tilt * 2, 1.5, -3.2 - Math.min(3, flick));
  const gap = from.z - W.z, room = (W.hw - (ball ? .06 : .13)), top = W.mid - (ball ? .06 : .15), low = W.y0 + (ball ? .06 : .15), R = clamp(6.1 * s, 2.6, 21), dir = tilt * .3;
  let best = null, bs = 1; for (const q of yardTargets(ball)) { const d = from.z - q.p.z, off = Math.abs(from.x + dir * d - q.p.x), far = R - d, score = off / (q.w * 2.3) + Math.max(0, far > 0 ? far / (q.far || 4) : -far / 4.4) * .7; if (score < bs) { bs = score; best = q; } }
  const to = best ? best.p.clone() : new THREE.Vector3(from.x + dir * R, YD.gy + .1, from.z - R), D = from.z - to.z, dy = to.y - from.y; let t = clamp(D / 10.5, .42, 1.35), vy = 0;
  for (; t > .3; t -= .03) { vy = dy / t + g / 2 * t; const tw = t * gap / D, y = from.y + vy * tw - g / 2 * tw * tw; if (y < top && y > low - .1) break; }
  const vz = -D / t, tw = gap / -vz, x = clamp(from.x + (to.x - from.x) / t * tw, -room, room); return new THREE.Vector3((x - from.x) / tw, vy, vz);
}
function yardTargets(ball) {
  const P = YD.pile, h = F.yard.heapSize(), a = [{ kind: 'pile', p: new THREE.Vector3(P.x, YD.gy + h.H * .5, P.z), w: .85, far: 3.2 }, F.nb.target()]; for (const q of YD.pumpkins) if (!q.gone) a.push({ kind: 'pumpkin', p: new THREE.Vector3(q.p.x, q.p.y + q.s * .6, q.p.z), w: .3 + q.s, far: 5 }); return a;
}
function yardSurfaces(p, hit) {
  const T = F.toss, W = YD.win;
  if (!T.out) { // still in the window seat
    const y = p.z < W.z + .2 ? YD.sill : YD.seat + .045; if (p.y < y && p.z < -.7) hit(0, 1, 0, y - p.y, .2, .6); { const c = F.cat.A.pos, dx = p.x - c.x, dy = (p.y - c.y - .05) * 1.1, dz = p.z - c.z, d = Math.hypot(dx, dy, dz) || 1e-3; if (d < .19) hit(dx / d, dy / d, dz / d, .19 - d, .1, .3); }
    if (!T.thru && p.z < W.z + .035) hit(0, 0, 1, W.z + .035 - p.z, .3, .4); if (Math.abs(p.x) > .9) hit(-Math.sign(p.x), 0, 0, Math.abs(p.x) - .9, .2, .4); if (p.z > .5) hit(0, 0, -1, p.z - .5, .2, .4); return;
  }
  const r = roofY(p.x, p.z); if (r != null && p.y < r && p.y > r - .7 && p.y > YD.gy + YD.house.H - .5) hit(0, 1, 0, r - p.y, .2, .35);
  const g = yardY(p.x, p.z); if (p.y < g) hit(0, 1, 0, g - p.y, .2, .72); hitCols(p, hit);
  if (p.z > W.z - .24) hit(0, 0, -1, p.z - W.z + .24, .2, .4); if (p.x < YD.x[0]) hit(1, 0, 0, YD.x[0] - p.x, .2, .4); if (p.x > YD.x[1]) hit(-1, 0, 0, p.x - YD.x[1], .2, .4); if (p.z < YD.z) hit(0, 0, 1, YD.z - p.z, .2, .4);
}
function inHeap(p, r) { const { R, H } = F.yard.heapSize(), d = Math.hypot(p.x - YD.pile.x, (p.z - YD.pile.z) / .9) / R; return d < 1 && p.y < YD.gy + H * (1 - d * d) + r; }
function hitPumpkin(p, r) { for (const q of YD.pumpkins) if (!q.gone && Math.hypot(p.x - q.p.x, (p.y - q.p.y - q.s * .62) * 1.15, p.z - q.p.z) < q.s * .95 + r) return q; return null; }
function addLeafs(n) { for (let i = 0; i < n; i++) F.leafs.push({ u: +(.1 + Math.random() * .8).toFixed(3), v: +(.08 + Math.random() * .84).toFixed(3), a: +(Math.random() * 6.28).toFixed(2), s: +(.3 + Math.random() * .3).toFixed(2), k: Math.random() * 4 | 0, c: Math.random() * 6 | 0, p: +clamp(Math.random() < .6 ? ((F.page || 0) + (Math.random() * 9 | 0) - 3) / Math.max(1, F.num - 1) : Math.random(), 0, 1).toFixed(4) });   /* (mostly near where you've got to, so you'll come across them) */ while (F.leafs.length > LEAFS) F.leafs.shift(); F.out && (F.out.dirty = true); }
function addGoo(k) { F.gooL = Math.min(1, F.gooL + k); if (F.gooL > .985) F.gooL = 1; if (F.out) F.out.dirty = true; }
// has it hit anything worth hitting? True if it's stopped there
function meetYard(T) {
  const B = T.b, O = F.out, W = YD.win; if (!T.out) { if (T.thru && B.p.z < W.z - .2) { T.out = true; O.phase = 'air'; } else if (!T.thru && !T.bang && B.p.z < W.z + .18) { T.bang = true; sfx('glass', 1); act('glass'); F.cat.glare('bang'); label('Thunk'); } return false; }
  const q = hitPumpkin(B.p, .09);
  if (q) { F.yard.smash(q, B.v); sfx('squash', .6 + q.s * 1.3); addGoo(.1 + q.s * .28); gooLook(); act('pumpkin'); O.pump = true; O.hits++; label(q.face ? 'Splat! Right in the face' : 'Splat!'); F.nb.hurt('pumpkin'); B.v.multiplyScalar(.22); B.v.y = 1.4; B.w.set((Math.random() - .5) * 10, (Math.random() - .5) * 8, (Math.random() - .5) * 10); return false; }
  const who = F.nb.strike(B.p, .1);
  if (who) { F.nb.bonk(B.v, false); act('neighbor'); O.hits++; label(who === 'head' ? 'Bonk! Right on the head' : 'Bonk!'); B.v.set(B.v.x * .2 + (Math.random() - .5), 1.7, Math.abs(B.v.z) * .08); B.p.z += .16; B.w.set((Math.random() - .5) * 10, (Math.random() - .5) * 8, (Math.random() - .5) * 10); return false; }
  if (inHeap(B.p, .05) && B.v.y < 1) {
    const k = F.yard.pile.k; F.yard.burst(B.p, B.v, 1); sfx('leaves', .5 + .5 * k); addLeafs(1 + (Math.random() * 2.4 | 0)); gooLook(); if (k > .45) { act('pile'); O.hits++; label(k > .9 ? 'Right in the middle of his leaves!' : 'Leaves everywhere. Again'); } else label('It’s in what’s left of the leaves'); F.nb.hurt('pile');
    F.toss = null; O.phase = 'pile'; O.t = 0; O.c = new THREE.Vector3(clamp(B.p.x, YD.pile.x - .6, YD.pile.x + .6), YD.gy + .12, clamp(B.p.z, YD.pile.z - .3, YD.pile.z + .5)); { const h = F.yard.heapSize(), e = Math.hypot(O.c.x - YD.pile.x, O.c.z - YD.pile.z) / h.R; O.c.y = YD.gy + Math.max(.1, h.H * (1 - e * e)) + .05; } O.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.75, Math.random() * 1.2 - .6, .45 * (Math.random() < .5 ? -1 : 1))); F.flap.coverVel = .6; return true;
  }
  return false;
}
function landedYard(T) {
  const O = F.out, g = F.book.grp, mid = T.b.p; O.t = 0; if (!T.out) { O.phase = 'in'; return; }
  const up = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion).y >= 0 ? 1 : -1, x = new THREE.Vector3(1, 0, 0).applyQuaternion(g.quaternion), a = Math.atan2(-x.z, x.x);
  O.q = T.b.contact && mid.y < YD.gy + .9 ? new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(up > 0 ? -PI / 2 : PI / 2, 0, 0))) : g.quaternion.clone(); O.c = mid.clone(); O.phase = 'ground'; O.near = mid.z > -5.2; const road = mid.x < curbX(mid.z);
  O.can = !O.near && !road && mid.y < YD.gy + .95 && mid.x < 5.2 && mid.z > -20; if (O.near) label('It’s in the flower bed. Tap it to let the basket down', () => reelUp()); else if (road) label('It’s in the road'); else if (!O.hits) label(mid.y > YD.gy + 2 ? 'It’s on his roof!' : 'Missed! It’s on his lawn');
}
function gooLook() { if (F.charrer) { charSet(F.burnL, false, 0); if (F.coverTex) F.coverTex.needsUpdate = true; } setBurnLook(F.burnL); showSpread(F.spread); }
function saveGoo() { F.hooks.onBookGoo && F.hooks.onBookGoo({ goo: F.gooL, leafs: F.leafs }); }
// it comes home through the open window: the arc is worked out so that's where it crosses
function pickUpYard(say) {
  const O = F.out; if (!O) return; F.out = null; F.toss = null; F.fun = F.time + 12; F.revenge = false; F.cat.leaveIt(); if (F.yard.basket.to) F.yard.basket.to = 0; label(''); sfx('swish'); const at = F.book.grp.position, W = YD.win; let arc = .12, dur = .5;
  if (at.z < W.z) { const L = lapPose().p, k = (W.z - at.z) / (L.z - at.z); arc = clamp((.86 - lerp(at.y, L.y, k)) / Math.max(.08, 4 * k * (1 - k)), .1, 3.2); dur = clamp(.5 + Math.abs(at.z) * .055, .7, 1.35); if (at.z > -4) dur = 1.05; }
  flyHome(dur, arc); F.fly.spin = at.z < -5 ? 5 : 1; F.watch = null; aimCamera();
  if (O.dirty) { saveGoo(); const g = F.gooL, pump = O.pump; setTimeout(() => { if (F && F.active && !F.out && F.env === 'yard') tempLabel(pump ? g >= .999 ? 'It’s more pumpkin than book now' : g > .5 ? 'It’s starting to go moldy' : 'There’s pumpkin in the pages' : 'There are leaves in it now'); }, 1100); } else if (say) setTimeout(() => { if (F && F.active && !F.out) tempLabel(say); }, 700);
}
function reelUp() { const O = F.out; if (!O || !(O.phase === 'basket' || (O.phase === 'ground' && O.near))) return; if (O.phase === 'ground') { O.phase = 'drop'; O.t = 0; F.yard.basket.to = 1; sfx('rope', .6); label(''); return; } O.phase = 'reel'; O.t = 0; F.yard.basket.to = 0; sfx('rope', 1); label(''); }
function putOnSill() { const g = F.book.grp; F.out = { phase: 'sill', t: 0, hits: 0, slid: 0, p0: g.position.clone(), q0: g.quaternion.clone(), c: new THREE.Vector3(-.13, YD.sill, -1.7), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, .12)) }; F.lifting = null; F.focus = F.out.c.clone(); F.watch = 'yard'; sfx('tap'); label(YD.open > .5 ? 'The cat’s seen it' : 'She’s not interested while the window’s shut'); aimCamera(); }
function tapYard(x, y) {
  const O = F.out; if (F.toss) return;
  if (O.phase === 'sill') { if (hitBook(x, y, 60)) { pickUpYard(); tempLabel('Just in time'); } else if (!tapSash(x, y)) F.hooks.onTap && F.hooks.onTap(); return; }
  if (O.phase === 'basket') { reelUp(); return; }
  if (O.phase === 'held') { if (hitBook(x, y, 95)) pickUpYard(); return; }
  if ((O.phase === 'pile' || O.phase === 'ground') && hitBook(x, y, 95)) { if (O.near) reelUp(); else if (O.tapped || !(O.phase === 'pile' || O.can)) pickUpYard(); else { O.tapped = true; F.nb.fetch(true); label('He’s getting it. Tap again to take it back now'); } }
}
// the window: where a touch is on it, and whether that's the rail at the bottom of the sliding half
function onWindow(x, y) { setRay(x, y); const o = ray.ray.origin, d = ray.ray.direction, t = (YD.win.z - o.z) / d.z; if (!(t > 0)) return null; const p = ray.ray.at(t, new THREE.Vector3()), W = YD.win; return Math.abs(p.x) < W.hw + .04 && p.y > W.y0 - .06 && p.y < W.y1 ? { y: p.y, rail: Math.abs(p.y - (W.y0 + .03 + YD.open * (W.mid - W.y0 - .05))) < .085, mpp: 2 * t * Math.tan(F.camera.fov * PI / 360) / F.canvas.clientHeight } : null; }
function slideSash(to) { const S = F.yard.sash, was = S.to; S.to = to; if (was !== to || S.k !== to) sfx('sash', to ? 1 : .7); sfx('yardOpen', to); if (to && !F.tipOut) { F.tipOut = true; tempLabel(F.closed ? 'Now flick the book out, or leave it on the sill' : 'Shut the book and flick it out of the window'); } }
function tapSash(x, y) { const w = onWindow(x, y); if (!w || !w.rail) return false; slideSash(F.yard.sash.k > .5 ? 0 : 1); return true; }
const canTouchRoom = () => F.env === 'yard' && !F.view.side && !F.rip && !F.toss && !F.fly && !F.turn && !F.carry && (!F.out || F.out.phase === 'sill');
function strokeCat(x, y) { const S = F.stroke || (F.stroke = {}); setRay(x, y); const where = F.cat.hit(ray.ray, .03); const px = S.x, py = S.y; S.x = x; S.y = y; if (!where || px == null) return !!where; const d = Math.min(40, Math.hypot(x - px, y - py)), v = F.cat.headPos(_v1).project(F.camera), c = F.canvas.getBoundingClientRect(); F.cat.stroke(d, (x - (c.left + (v.x + 1) / 2 * c.width)) / 60, where); S.d = (S.d || 0) + d; if (S.d > 30 && F.time - (S.at || 0) > .17) { S.at = F.time; S.d = 0; sfx('scratch', .5, y < py ? 1 : -1); } return true; }
function startCat() { F.catPet = { t: 0, idle: 0 }; F.watch = 'cat'; F.cat.stroke(20, 0, 'head'); label('Stroke her. Tap away to stop'); aimCamera(); }
function endCat() { if (!F.catPet) return; F.catPet = null; if (F.watch === 'cat') F.watch = null; label(''); aimCamera(); }
const SEAT_EYE = new THREE.Vector3(0, .94, .1);
function stepYard(t, dt) {
  if (F.closed || F.lifting || F.ballHeld || F.out) F.fun = Math.max(F.fun || 0, t + 10); const Y = F.yard, O = F.out, g = F.book.grp;
  if (F.closed && !F.tipShut && !F.out && !F.fly && YD.open < .1) { F.tipShut = true; tempLabel('Slide the window up'); }
  Y.update(t, dt, F.camera); F.nb.update(dt, t, { lively: yardLive() }); if (F.revenge) F.cat.A.mode === 'nap' && YD.open > .5 && F.cat.glare('leaves');
  // a ball of paper lying about on the cushion is more than she can stand
  for (const b of F.balls) if (!b.held && !b.cat && !b.sheet && b.m.position.z > YD.win.z + .08 && b.m.position.z < -.8 && (!b.v || b.v.length() < .5) && F.cat.play(b)) b.cat = true;
  F.cat.update(dt, t, { viewer: F.watch === 'cat' ? F.camera.position : SEAT_EYE, balls: F.balls });
  if (F.catPet) { const Q = F.catPet; Q.t += dt; Q.idle = F.cat.A.rub > .1 ? 0 : Q.idle + dt; if (Q.t > 3.5 && F.labelAct == null && !Q.hush) { Q.hush = true; label(''); } if (Q.idle > 20) endCat(); }
  // (a broken pumpkin is replaced once you've stopped throwing things for a while)
  for (const q of YD.pumpkins) if (q.gone && q.t > 50 && !O) Y.regrow(q);
  if (!O) return; O.t += dt; const { half, off } = bookSlab();
  const rest = (p, q, k) => { g.quaternion.slerp(q, Math.min(1, dt * k)); _v1.copy(off).applyQuaternion(g.quaternion); g.position.lerp(_v2.copy(p).sub(_v1), Math.min(1, dt * k)); };
  if (O.phase === 'pile') { rest(O.c, O.q, 10); if (O.t > 40) { pickUpYard(); return; } if (O.t > 3 && !F.nb.eager()) F.nb.fetch(false); }
  else if (O.phase === 'ground') { rest(_v3.copy(O.c), O.q, 9); if (O.near) { if (O.t > 5) { reelUp(); return; } } else if (!O.can) { if (O.t > 2) { pickUpYard(); return; } } else if (O.t > 2.2 && !F.nb.eager()) { if (F.nb.N.mode !== 'swap') { F.nb.fetch(false); if (!O.hits && !O.said) { O.said = true; label('He’s getting it for you'); } } } if (O.t > 40) { pickUpYard(); return; } }
  else if (O.phase === 'held') { F.nb.handSpot(_v1, _wq); g.quaternion.copy(_wq); g.position.copy(_v1).sub(off.applyQuaternion(_wq)); if (O.t > 25) { pickUpYard(); return; } }
  else if (O.phase === 'drop') { rest(_v3.copy(O.c), O.q, 9); if (O.t > 1.2) { Y.basketAt(_v3); O.c.lerp(_v3.setY(_v3.y + .16), Math.min(1, dt * 7)); O.q.slerp(_wq.setFromEuler(_eu.set(-.35, .3, .1)), Math.min(1, dt * 7)); } if (O.t > 1.9) { O.phase = 'reel'; O.t = 0; Y.basket.to = 0; sfx('rope', 1); } }
  else if (O.phase === 'basket' || O.phase === 'reel') { Y.basketAt(_v3); _v3.y += .16; rest(_v3, _wq.setFromEuler(_eu.set(-.35, .3, .1)), 14); if (O.phase === 'basket') { if (O.t > 7) reelUp(); } else if (Y.basket.k < .03) { pickUpYard(); return; } }
  else if (O.phase === 'in') { if (F.toss) O.t = 0; else if (O.t > .6) { pickUpYard('The window’s shut. Slide it up first'); return; } }
  else if (O.phase === 'sill') {
    if (YD.open > .5 && O.t > .8 && F.cat.mode() !== 'sill' && !O.called) { O.called = true; F.cat.sill(O.c); } if (YD.open < .5 && O.called) { O.called = false; F.cat.leaveIt(); label('Saved by the window'); } if (O.t > 90) { pickUpYard(); return; }
    O.c.z = -1.7 - O.slid; const over = clamp((O.slid - .12) / .1, 0, 1); _v3.copy(O.c).setY(YD.sill + half.z + .012 + (O.slid > .03 ? .02 : 0) - over * .01); const q = _wq.copy(O.q); if (over) q.premultiply(_wz.setFromAxisAngle(_v4.set(1, 0, 0), -over * .25)); rest(_v3, q, O.t < .6 ? 9 : 22);
    if (O.slid > .215) { act('cat'); F.cat.leaveIt(); const b = slab(bookMid(), g.quaternion, half, new THREE.Vector3(.1, .1, -1.0), new THREE.Vector3(-3, .4, .6)); b.p.z = Math.min(b.p.z, YD.win.z - .26); O.phase = 'air'; F.toss = { b, v: b.v, off: bookSlab().off, t: 0, inBox: false, near: [], thru: true, out: true }; F.flap.coverVel += .4; label('She did that on purpose'); sfx('swish'); }
  }
  if (F.out !== O) return; const P = O.phase === 'air' ? bookMid() : O.phase === 'held' ? _v1.set(F.nb.N.x, YD.gy + 1.1, F.nb.N.z) : O.c; if (P) F.focus.lerp(P, 1 - Math.exp(-dt * (O.phase === 'air' ? 11 : 5)));
}
const _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3(), _eu = new THREE.Euler();
// leaning on the sill to see where it went, out over the grass to look at the damage, or straight down at the basket
function yardPose() {
  const O = F.out, f = F.focus, up = new THREE.Vector3(0, 1, 0), P = (x, y, z, a, b, c) => ({ pos: new THREE.Vector3(x, y, z), tgt: new THREE.Vector3(a, b, c), up });
  if (F.revenge || !O) return P(0, 1.0, .0, 0, .78, -1.9);
  if (O.phase === 'sill' || (O.phase === 'in')) return P(.04, 1.0, -.62, .05, .52, -1.55);
  if (['basket', 'reel', 'drop'].includes(O.phase) || (O.phase === 'held' && F.nb.N.z > -6.5) || (O.phase === 'ground' && O.near)) return P(-.1, .98, -2.0, .08, YD.gy + .35, Math.max(-4.1, Math.min(-3.3, f.z)));
  if (O.phase === 'air') { const k = smooth(2.5, 10, -f.z); return P(f.x * .2 * k, lerp(.95, .8, k), lerp(-.3, -2.5, k), f.x, lerp(f.y, YD.gy + .7, .4 * k), Math.min(f.z, -2.6)); }
  // (the book and him both in the picture, from as far back as that takes)
  const N = F.nb.N, both = F.nb.eager() && N.mode !== 'revenge' && Math.abs(N.x - f.x) < 5, w = both ? N.x - f.x : 0, hf = Math.tan(F.camera.fov * PI / 360) * F.camera.aspect, x = f.x + w * .5, d = Math.max(3.9, (Math.abs(w) * .5 + .55) / hf + (both ? Math.max(0, N.z - f.z) : 0)); O.cx = O.cx == null ? x : lerp(O.cx, x, .06); O.cd = O.cd == null ? d : lerp(O.cd, d, .05);
  return P(O.cx * .8, YD.gy + 1.5 + O.cd * .12, Math.min(f.z + O.cd, -2.4), O.cx, YD.gy + .78, f.z);
}
function catPose() { const C = F.cat.A.pos, n = F.camera.aspect < .8 ? 1 : .8; return { pos: new THREE.Vector3(C.x - .13, C.y + .33 * n, C.z + .66 * n), tgt: new THREE.Vector3(C.x - .03, C.y + .1, C.z + .02), up: new THREE.Vector3(0, 1, 0) }; }
function stepBallPhysYard(b, dt) {
  const p = b.m.position, r = b.r, v = b.v, W = YD.win; let contact = false; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const z0 = p.z; v.y -= 9.8 * h; p.addScaledVector(v, h);
    if ((z0 - W.z) * (p.z - W.z) <= 0 && z0 !== p.z) { const thru = YD.open > .5 && Math.abs(p.x) < W.hw + .02 && p.y > W.y0 - .03 && p.y < W.mid + .04; if (!thru) { const s = z0 > W.z ? 1 : -1; p.z = W.z + s * (r + .02); if (Math.abs(v.z) > .8) { sfx('glass', .25); if (s > 0 && Math.abs(v.z) > 3) { if (b.thrown) tempLabel('The window’s shut'); b.thrown = false; } } v.z = s * Math.abs(v.z) * .3; v.x *= .7; } }
    if (p.z > W.z) { const y = (p.z < W.z + .2 ? YD.sill : p.z < -.72 ? YD.seat + .045 : YD.seat + .1) + r; if (p.y < y) { p.y = y; contact = true; v.y = Math.abs(v.y) > .5 ? -v.y * .4 : 0; v.x *= .84; v.z *= .84; } if (Math.abs(p.x) > .42 && v.x * p.x > 0) v.x *= -.4; if (p.z > -.95 && !b.held) { v.z -= 2.4 * h; if (p.z > .2) { p.z = .2; v.z *= -.3; } } continue; }   // (it rolls away from your lap, to where she can get at it)
    const q = hitPumpkin(p, r); if (q) { _v3.copy(p).sub(_v2.set(q.p.x, q.p.y + q.s * .62, q.p.z)).normalize(); p.copy(_v2).addScaledVector(_v3, q.s * .95 + r + .002); const vn = v.dot(_v3); if (vn < 0) { v.addScaledVector(_v3, -1.5 * vn); if (b.thrown && vn < -1) { b.thrown = false; sfx('tap'); tempLabel('It bounced off. Try the whole book'); } } }
    if (b.thrown && inHeap(p, r)) { b.thrown = false; F.yard.burst(p, v, .22); sfx('leaves', .25); v.multiplyScalar(.08); tempLabel('Lost in the leaves'); }
    const ro = roofY(p.x, p.z); if (ro != null && p.y < ro + r && p.y > ro - .6 && p.y > YD.gy + YD.house.H - .5) { p.y = ro + r; v.y = Math.abs(v.y) * .35; const s = p.z > YD.house.z - 2 ? 1 : -1; v.z += s * 1.2 * h * 4; v.x -= .8 * h * 4; }
    const gy = Math.max(yardY(p.x, p.z), F.yard.porchY(p)) + r; if (p.y < gy) { p.y = gy; contact = true; v.y = Math.abs(v.y) > .5 ? -v.y * .32 : 0; v.x *= .78; v.z *= .78; }
    const nn = collide(p, v, r, .35, _hitN, YD.cols); if (nn && nn.y > .5) contact = true; if (p.x < YD.x[0] || p.x > YD.x[1]) { p.x = clamp(p.x, ...YD.x); v.x *= -.3; } if (p.z < YD.z) { p.z = YD.z; v.z *= -.3; }
  }
  const who = p.z < W.z && F.nb.strike(p, r); if (who) { F.nb.bonk(v, true); act('paper'); if (b.thrown) tempLabel(who === 'head' ? 'Right on the head!' : 'Got him!'); b.thrown = false; v.set(v.x * .2, 1.1, .5); p.z += .1; }
  const hs = Math.hypot(v.x, v.z); if (contact) { v.x *= Math.pow(.1, dt); v.z *= Math.pow(.1, dt); b.w.multiplyScalar(Math.pow(.02, dt)); if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt); } else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0; if (b.still > .2) { b.v = null; if (b.thrown) { b.thrown = false; if (!F.ballHeld && !F.rip) tempLabel('Missed!'); } }
}

/* ---------------- camera ---------------- */
const BOOK_POS = new THREE.Vector3(0, .66, -.36), BOOK_TILT = -PI / 2 + 1.05;
function bookFrame() {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(BOOK_TILT, 0, 0));
  return { q, n: new THREE.Vector3(0, 0, 1).applyQuaternion(q), up: new THREE.Vector3(0, 1, 0).applyQuaternion(q) };
}
function closeDist() { const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect; return Math.max((BOOK.pw / 2 * 1.08) / hf, (BOOK.ph / 2 * 1.05) / vf); }
// how far you can pan at the current zoom before the page edge reaches the screen edge
function panLimits() {
  const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect, d = closeDist() / F.zoom;
  return { x: Math.max(0, BOOK.pw / 2 + .006 - hf * d), y: Math.max(0, BOOK.ph / 2 + .006 - vf * d) };
}
// You can also slide the page up or down past its edges, so any part of it can sit wherever is comfortable to read
function panRoom() { const b = panLimits(), vf = Math.tan(F.camera.fov * PI / 360); return { x: b.x, y: b.y + vf * closeDist() / F.zoom * .45 }; }
const topLeft = () => { const l = panLimits(); return { x: -l.x, y: l.y }; };
// lean out over the puddle, from wherever there's a clear view of the book: not from inside a bush, or behind a rock
const _sp = new THREE.Vector3(), _sv = new THREE.Vector3();
function soakView() {
  const P = F.soaking && F.fireSpot ? F.fireSpot : new THREE.Vector3(GD.puddles[0].x, GD.groundY, GD.puddles[0].z), up = new THREE.Vector3(0, 1, 0), tgt = new THREE.Vector3(P.x, GD.groundY + (F.soaking && F.soaking.to ? -.12 : .03), P.z - .05);
  if (F.soaking && F.soaking.view) return { pos: F.soaking.view.clone(), tgt, up };
  const near = nearCols(GD.cols, new THREE.Vector3(P.x, GD.groundY + .8, P.z + .6), 2.2);
  const clear = pos => { for (const dx of [-.12, 0, .12]) for (let t = 0; t < .86; t += .05) { _sp.copy(pos).lerp(tgt, t); _sp.x += dx * t; _sv.set(0, 0, 0); if (collide(_sp, _sv, t < .2 ? .2 : .09, 0, _hitN, near)) return false; } return true; };
  let pos = new THREE.Vector3(P.x, GD.groundY + 2, P.z + .45);   // failing all else, from right above
  for (const [x, y, z] of [[0, 1.15, 1.35], [.6, 1.25, 1.2], [-.6, 1.25, 1.2], [0, 1.6, .9], [.8, 1.6, .6], [-.8, 1.6, .6], [0, 1.9, .6], [1.1, 1.3, .3], [-1.1, 1.3, .3], [.4, 2, .2], [-.4, 2, .2], [0, 1.3, -1.1], [.9, 1.3, -.7], [-.9, 1.3, -.7]]) { const c = new THREE.Vector3(P.x * .97 + x, GD.groundY + y, P.z + z); if (clear(c)) { pos = c; break; } }
  if (F.soaking && F.soaking.to) pos.lerp(tgt, .24);   // (closer in, to see down through the water)
  if (F.soaking) F.soaking.view = pos.clone();
  return { pos, tgt, up };
}
// when the whole page fits on the screen with room to spare, it sits this far above the middle
const rise = z => Math.max(0, Math.tan(F.camera.fov * PI / 360) * closeDist() / z - BOOK.ph / 2) * (F.env === 'space' ? .2 : .55);   // (in space it's nearer the middle, with the ring around it)
function poseFor(side, pan) {
  const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect, { q, n, up } = bookFrame();
    if (F.watch === 'fire' && F.env === 'rain') return soakView();
    if (F.watch === 'fire') { // lean in toward the fire so you can see (and poke) what's burning
      const fz = FP.z - FP.depth * .45;
      return { pos: new THREE.Vector3(.12, FP.y0 + .55, FP.z + 1.2), tgt: new THREE.Vector3(.09, FP.y0 + .22, fz + .1), up: new THREE.Vector3(0, 1, 0) };
    }
    if (F.watch === 'pet' && F.pet) { const D = F.pet.D, d = F.pet.phase === 'here' ? PET_AT : D.pos.clone().lerp(PET_AT, .6); const sd = F.pet.phase === 'here' ? Math.sin(D.yaw) : 0, q = Math.max(clamp(D.rollK, 0, 1), sm01((Math.abs(sd) - .25) / .5)), hx = sd * D.K.reach * .62 * q; return { pos: new THREE.Vector3(.04 + hx * .7, .32 + D.K.stand * 1.2 + q * .2, d.z + .4 + D.K.reach * 1.45 + q * D.K.reach * .75), tgt: new THREE.Vector3(d.x + hx, D.K.stand * lerp(.86, .42, clamp(D.rollK, 0, 1)), d.z + q * .05), up: new THREE.Vector3(0, 1, 0) }; }
    if (F.watch === 'dog' && F.dog) { // follow the dog out across the lawn; when he's back at your feet, look down at him
      const J = F.dj, d = J && J.phase === 'tug' && J.rival ? F.dog.pos.clone().lerp(J.rival.pos, .5) : F.dog.pos, dist = Math.hypot(d.x, d.z);
      if (dist < 2.4) return { pos: new THREE.Vector3(d.x * .3, 1.15, -.05), tgt: new THREE.Vector3(d.x * .9, .22, d.z), up: new THREE.Vector3(0, 1, 0) };
      const dir = new THREE.Vector3(-d.x, 0, -d.z).normalize(), pos = d.clone().addScaledVector(dir, F.dogs.length > 1 ? 2.1 : 1.7); pos.y = 1.0; pos.z = Math.min(pos.z, .1);
      return { pos, tgt: new THREE.Vector3(d.x, .18, d.z), up: new THREE.Vector3(0, 1, 0) };
    }
    if (F.watch === 'street' && F.focus) return streetPose();
    if (F.env === 'yard' && ((F.watch === 'yard' && F.focus) || F.revenge)) return yardPose();
    if (F.watch === 'cat' && F.cat) return catPose();
    if (F.watch === 'spot' && F.spot) return { pos: F.spot.clone().add(new THREE.Vector3(0, .65, .85)), tgt: F.spot.clone(), up: new THREE.Vector3(0, 1, 0) };
  if (!side) {
    // seated: look down at the book in your lap, with the fire above it
    if (F.env === 'space') { const r = ringR(0), d = Math.max(r / (hf * .955), r * 1.3 / vf), up2 = new THREE.Vector3(0, 1, 0).applyQuaternion(q), c = BOOK_POS.clone().addScaledVector(up2, -.012); return { pos: c.clone().addScaledVector(n, d), tgt: c, up }; }
    const spreadW = BOOK.pw * 2 + .018, d = (spreadW / 2) / (hf * .995);
    const dir = new THREE.Vector3(0, -.5, -.87).normalize();
    const pos = BOOK_POS.clone().sub(dir.clone().multiplyScalar(d));
    let tgt = pos.clone().add(dir.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), Math.atan(vf * .42)));
    return { pos, tgt, up: new THREE.Vector3(0, 1, 0) };
  }
  // up close: your own zoom level, and where you've panned to on the page
  const d = closeDist() / F.zoom, lim = panRoom(), pn = pan || F.pan;
  const px = clamp(pn.x, -lim.x, lim.x), py = clamp(pn.y, -lim.y, lim.y) + rise(F.zoom);
  // aim at the top page of that side, so the left and right stacks are the same distance away however thick each is
  const top = (side < 0 ? F.lift.l : F.lift.r) + .0045;
  const local = new THREE.Vector3(side * BOOK.pw / 2 + px, py, top).applyQuaternion(q).add(BOOK_POS);
  return { pos: local.clone().add(n.clone().multiplyScalar(d)), tgt: local, up };
}
function aimCamera(instant) {
  const P = poseFor(F.view.side);
  F.camGoal = { pos: P.pos, tgt: P.tgt, up: P.up };
  if (instant || !F.camCur) F.camCur = { pos: P.pos.clone(), tgt: P.tgt.clone(), up: P.up.clone() };
  F.camT = instant ? 1 : 0; F.camFrom = { pos: F.camCur.pos.clone(), tgt: F.camCur.tgt.clone(), up: F.camCur.up.clone() };
}
function stepCamera(dt) {
  if (!F.camGoal) return;
  const C = F.camCur, t = F.turn;
  if (F.watch === 'dog' || F.watch === 'pet' || F.watch === 'street' || F.watch === 'yard' || F.watch === 'cat') {
    const P = poseFor(0), q = F.watch === 'street' ? 1.9 : F.watch === 'yard' ? F.out && F.out.near ? 3 : 1.7 : 1; F.camGoal = P; C.pos.lerp(P.pos, 1 - Math.exp(-dt * 2 * q)); C.tgt.lerp(P.tgt, 1 - Math.exp(-dt * 3.2 * q)); C.up.lerp(P.up, 1 - Math.exp(-dt * 4)).normalize();
    F.camT = 1; F.camFrom = { pos: C.pos.clone(), tgt: C.tgt.clone(), up: C.up.clone() };
  } else if (t && t.follow && !F.watch) {
    // follow the page across the spread as it turns
    const k = t.dir > 0 ? t.theta / PI : 1 - t.theta / PI, ks = k * k * (3 - 2 * k), A = poseFor(t.follow), B = poseFor(-t.follow);
    C.pos.lerpVectors(A.pos, B.pos, ks); C.tgt.lerpVectors(A.tgt, B.tgt, ks); C.up.lerpVectors(A.up, B.up, ks).normalize();
    F.camT = 1;
  } else {
    F.camT = Math.min(1, F.camT + dt / .6); const k = ease(F.camT), A = F.camFrom, B = F.camGoal;
    C.pos.lerpVectors(A.pos, B.pos, k); C.tgt.lerpVectors(A.tgt, B.tgt, k); C.up.lerpVectors(A.up, B.up, k).normalize();
  }
  const cam = F.camera; cam.position.copy(C.pos);
  // leaning forward to a dog and back again: over the book and your knees, not through them
  if (F.watch === 'pet') F.leanT = F.time; if (F.time - (F.leanT || -9) < 1.2) { const k = clamp((cam.position.z + .92) / .3, 0, 1); cam.position.y = Math.max(cam.position.y, .5 + .44 * k * k * (3 - 2 * k)); }
  if (!F.view.side) { cam.position.x += Math.sin(F.time * .21) * .004; cam.position.y += Math.sin(F.time * .29) * .003; } // breathing
  cam.up.copy(C.up); cam.lookAt(C.tgt);
}

/* ---------------- input ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function setRay(x, y) { const r = F.canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, F.camera); }
// where a touch lands in the book's own coordinates (x across the spread, y up the page)
function bookLocal(x, y) {
  setRay(x, y); const g = F.book.grp; g.updateMatrixWorld();
  const n = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion), plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, g.position);
  const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(plane, hit)) return null;
  return g.worldToLocal(hit);
}
// which page is under a touch, and where on it: u from its left edge to its right, v from top to bottom
function hitPage(x, y) {
  setRay(x, y); F.book.grp.updateMatrixWorld();
  for (const m of [F.book.left, F.book.right]) m.geometry.computeBoundingSphere();
  const h = ray.intersectObjects([F.book.left, F.book.right], false)[0]; if (!h || !h.uv) return null;
  const side = h.object === F.book.left ? -1 : 1, p = side < 0 ? Lp(F.spread) : Rp(F.spread);
  return p < F.first || p >= F.num ? null : { p, side, u: h.uv.x, v: 1 - h.uv.y };
}
// the same page, wherever the finger has wandered off to
function onSamePage(o, x, y) {
  const h = hitPage(x, y); if (h && h.p === o.p) return h;
  const L = bookLocal(x, y); return L ? { p: o.p, side: o.side, u: clamp(o.side < 0 ? 1 + L.x / BOOK.pw : L.x / BOOK.pw, 0, 1), v: clamp(.5 - L.y / BOOK.ph, 0, 1) } : null;
}
const _pt = new THREE.Vector3(), _pa = new THREE.Vector3();
export function pageToScreen(p, pts) {
  if (!F || !F.active || F.turn || F.closed) return null;
  const m = p === Lp(F.spread) ? F.book.left : p === Rp(F.spread) ? F.book.right : null; if (!m) return null;
  m.updateWorldMatrix(true, false); const pos = m.geometry.attributes.position, r = F.canvas.getBoundingClientRect(), NX = 32, NY = 28;
  return pts.map(([u, v]) => {
    const gx = clamp(u, 0, 1) * NX, gy = clamp(v, 0, 1) * NY, i = Math.min(NX - 1, gx | 0), j = Math.min(NY - 1, gy | 0), fx = gx - i, fy = gy - j; _pt.set(0, 0, 0);
    for (const [a, b, k] of [[i, j, (1 - fx) * (1 - fy)], [i + 1, j, fx * (1 - fy)], [i, j + 1, (1 - fx) * fy], [i + 1, j + 1, fx * fy]]) _pt.addScaledVector(_pa.fromBufferAttribute(pos, b * (NX + 1) + a), k);
    m.localToWorld(_pt).project(F.camera); return [r.left + (_pt.x + 1) / 2 * r.width, r.top + (1 - _pt.y) / 2 * r.height];
  });
}
// highlighting: while it's on, dragging one finger across a page picks words instead of tearing, sliding or turning it
export function setMark(on, top = 0, bottom = 0) { if (!F) return; stir(); F.mark = !!on; F.inset.gt = on ? top : 0; F.inset.gb = on ? bottom : 0; if (on && F.active && !F.view.side && canGrab()) setSide(sideFor(F.page) < 0 && F.spread > 0 ? -1 : hasRight(F.spread) ? 1 : -1); }
// did a tap land on the book, or close enough to it to be meant for it?
function hitBook(x, y, slack = 44) {
  setRay(x, y); if (ray.intersectObject(F.book.grp, true).length > 0) return true;
  const v = bookMid().project(F.camera), r = F.canvas.getBoundingClientRect();
  return v.z < 1 && Math.hypot(r.left + (v.x + 1) / 2 * r.width - x, r.top + (1 - v.y) / 2 * r.height - y) < slack;
}
function inBook(L) {
  if (!L || Math.abs(L.y) > BOOK.ph / 2 + .008) return false;
  return F.closed || F.cover.target < PI ? (L.x > -.006 && L.x < BOOK.pw + .008) : Math.abs(L.x) < BOOK.pw + .008;
}
const sideFor = p => (p - F.first > 0 && (p - F.first) % 2 === 1) ? -1 : 1;
function setSide(side) { if (F.view.side === side) return; F.view.side = side; aimCamera(); reportPage(); F.hooks.onView && F.hooks.onView(side); }
function pinchDist() { const a = [...F.touches.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); }
// tap on the outer part of a page: turn it (or move across the spread when up close)
const atEnd = () => F.view.side < 0 ? !hasRight(F.spread) : F.spread >= maxSpread();
function step(dir) {
  const s = F.view.side; if (dir > 0 && !F.turn && atEnd()) { F.hooks.onEnd && F.hooks.onEnd(); return; }
  if (!s) { if (dir < 0 && F.spread === 0) closeCover(); else turnPage(dir); return; }
  if (dir > 0) { if (s < 0) { if (hasRight(F.spread)) setSide(1); } else turnPage(1); }
  else { if (s > 0) { if (F.spread > 0) setSide(-1); else closeCover(); } else turnPage(-1); }
}
// a page you've let go of keeps sliding for a moment, like any scrolling page on the phone
function stepGlide(dt) {
  const G = F.glide; if (!G) return; const r = panRoom(), k = Math.exp(-4.2 * dt);
  const x = clamp(F.pan.x + G.x * dt, -r.x, r.x), y = clamp(F.pan.y + G.y * dt, -r.y, r.y), stuck = x === F.pan.x && y === F.pan.y; F.pan = { x, y }; G.x *= k; G.y *= k;
  if (!F.view.side || F.turn || F.closed) { F.glide = null; return; }
  aimCamera(true); if (stuck || Math.hypot(G.x, G.y) < .004) { F.glide = null; F.hooks.onZoom && F.hooks.onZoom(F.zoom, F.pan); }
}
function onDown(e) {
  if (F.transit) { if (F.time - F.transit.t0 > .25) F.transit.skip = true; return; }   // (a tap skips the rest of it)
  if (F.boom || F.hold) return;
  F.busyT = performance.now() + 500; F.pace.poke();
  F.glide = null;
  F.hooks.onInteract && F.hooks.onInteract();
  F.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (F.touches.size === 2) {
    if (F.ptr) { clearTimeout(F.ptr.hold); if (F.ptr.mode === 'mark') F.hooks.onMark('cancel'); }
    if (F.rip && F.rip.phase === 'grab') ripRelease();
    if (F.turn && F.turn.target == null) F.turn.target = F.turn.dir > 0 ? 0 : PI;
    if (F.lifting) { F.lifting = null; flyHome(.3, .02); }
    F.ptr = null;
    const a = [...F.touches.values()]; F.pinch = { d0: pinchDist(), mx: (a[0].x + a[1].x) / 2, my: (a[0].y + a[1].y) / 2, done: false, z0: F.zoom, pan0: { ...F.pan } };
    return;
  }
  if (F.ptr || F.pinch) return;
  if (F.pet) { F.pet.px = null; const on = petMove(e.clientX, e.clientY); F.ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), hist: [], mode: 'pet', on }; try { F.canvas.setPointerCapture(e.pointerId); } catch (er) { } return; }
  const P = F.ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), L0: bookLocal(e.clientX, e.clientY), hist: [], mode: 'pending' };
  if (F.env === 'yard') { F.stroke = null; if (F.catPet) { P.mode = 'cat'; P.on = strokeCat(e.clientX, e.clientY); } else if (canTouchRoom() && !(inBook(P.L0) && !F.out)) { setRay(e.clientX, e.clientY); if (!F.out && !F.ballHeld && F.cat.hit(ray.ray, .015)) P.cat = true; else if (!F.ballHeld) P.sash = onWindow(e.clientX, e.clientY); } }
  // hold still on a page to grab it (for tearing it out)
  if (F.mark && canGrab()) P.mark = hitPage(e.clientX, e.clientY);
  else if (canGrab() && F.env !== 'space' && P.mode === 'pending' && !P.cat) P.hold = setTimeout(() => tryGrab(P), F.view.side && F.zoom > 1.05 ? 560 : 380);   // (a bit longer when zoomed in, so resting a finger before scrolling doesn't tear the page)
  try { F.canvas.setPointerCapture(e.pointerId); } catch (er) { }
}
function onMove(e) {
  if (F.touches.has(e.pointerId)) F.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (F.pinch && F.touches.size >= 2 && !F.pinch.done) {
    const k = pinchDist() / Math.max(1, F.pinch.d0);
    if (F.fly || F.burning || F.soaking || F.ashes || F.fetch || F.out || F.eaten) return;
    if (F.closed || F.cover.target < PI) { if (k > 1.18) { F.pinch.done = true; openCover(); } return; }
    if (k < .85 && !F.view.side && !F.turn) { F.pinch.done = true; closeCover(); return; }
    if (k > 1.18 && !F.view.side) { F.pinch.done = true; const L = bookLocal(F.pinch.mx, F.pinch.my); setSide(L && L.x < 0 && F.spread > 0 ? -1 : (hasRight(F.spread) ? 1 : -1)); }
    else if (F.view.side && !F.turn) {
      F.pinch.zoomed = true; F.zoom = clamp(F.pinch.z0 * k, ZMIN, ZMAX);
      if (F.pinch.z0 * k < ZMIN * .82) { F.pinch.done = true; F.pinch.zoomed = false; F.zoom = F.pinch.z0; setSide(0); return; }
      // the spot between your fingers stays between your fingers, so two fingers can zoom and move the page at once
      const a = [...F.touches.values()], r = F.canvas.getBoundingClientRect(), hf = Math.tan(F.camera.fov * PI / 360) * F.camera.aspect, m = z => 2 * hf * (closeDist() / z) / r.width, cx = r.left + r.width / 2, cy = r.top + (r.height + F.inset.t - F.inset.b) / 2, m0 = m(F.pinch.z0), m1 = m(F.zoom), lim = panRoom();
      F.pan = { x: clamp(F.pinch.pan0.x + (F.pinch.mx - cx) * m0 - ((a[0].x + a[1].x) / 2 - cx) * m1, -lim.x, lim.x), y: clamp(F.pinch.pan0.y + rise(F.pinch.z0) - rise(F.zoom) + (cy - F.pinch.my) * m0 - (cy - (a[0].y + a[1].y) / 2) * m1, -lim.y, lim.y) };
      aimCamera(true); zoomLabel();
    }
    return;
  }
  const P = F.ptr; if (!P || P.id !== e.pointerId) return;
  const dx = e.clientX - P.x0, dy = e.clientY - P.y0;
  P.hist.push([e.clientX, e.clientY, e.timeStamp]); while (P.hist.length > 24) P.hist.shift();
  if (P.mode === 'pet') { if (petMove(e.clientX, e.clientY)) P.on = true; return; }
  if (P.mode === 'rip') { ripMove(e.clientX, e.clientY, e.timeStamp); return; }
  if (P.mode === 'carry') { carryMove(e.clientX, e.clientY, e.timeStamp); return; }
  if (P.mode === 'cat') { if (strokeCat(e.clientX, e.clientY)) P.on = true; return; }
  if (P.mode === 'sash') { F.yard.sash.to = null; F.yard.setSash(P.k0 - (e.clientY - P.ys) * P.sash.mpp / (YD.win.mid - YD.win.y0 - .05)); sfx('yardOpen', YD.open); if (Math.abs(YD.open - P.ks) > .16) { P.ks = YD.open; sfx('sash', .35); } return; }
  if (P.mode === 'pending' && P.cat && Math.hypot(dx, dy) > 6) { clearTimeout(P.hold); P.mode = 'cat'; strokeCat(e.clientX, e.clientY); return; }
  if (P.mode === 'pending' && P.sash && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx) * 1.2) { clearTimeout(P.hold); P.mode = 'sash'; P.k0 = P.ks = YD.open; P.ys = e.clientY; return; }
  if (P.mode === 'ball' && F.ballHeld && F.ballHeld.sheet) { const a = scribble(P.scr || (P.scr = {}), e.clientX, e.clientY, e.timeStamp); if (a > SCRIB1 * .8) { scrunchSheet(F.ballHeld); P.mode = 'none'; } return; }
  if (P.mark && F.mark && P.mode === 'pending' && Math.hypot(dx, dy) > 6) { P.mode = 'mark'; F.hooks.onMark('start', P.mark.p, P.mark.u, P.mark.v); }
  if (P.mode === 'mark') { const h = onSamePage(P.mark, e.clientX, e.clientY); if (h) F.hooks.onMark('move', h.p, h.u, h.v); return; }
  if (P.mode === 'pending' && Math.hypot(dx, dy) > (F.soaking || F.burning || F.fetch || F.out ? 18 : 8)) {
    clearTimeout(P.hold);
    if (F.ballHeld && (F.ballHeld.sheet || dy < 0 && Math.abs(dy) > Math.abs(dx)) && !(F.closed && inBook(P.L0))) P.mode = 'ball';   // (a loose page in hand: any way you move is a throw or a scribble)
    else if (F.poker.held && !F.fly && !F.toss) { P.mode = 'poke'; F.poking = true; const t = pokerTarget(e.clientX, e.clientY); if (t) F.poker.goal = t; }
    else if (F.burning || F.soaking || F.fetch || F.out || F.eaten) P.mode = 'none';
    else if (F.closed && !F.fly && !F.burning && !F.toss && !F.grounded && inBook(P.L0)) {
      // pick the closed book up
      P.mode = 'lift'; const g = F.book.grp; F.lifting = { base: g.position.clone() }; F.hooks.sfx && F.hooks.sfx('tap');
    } else if (F.env === 'space' && !F.view.side && !F.closed && !F.turn && dy < 0 && -dy > Math.abs(dx) * 1.1 && inBook(P.L0)) P.mode = 'fling';   // (sitting back in space, the open book can be thrown as it is)
    else if (F.line.on && F.view.side && !F.closed && !F.turn && Math.abs(dy) > Math.abs(dx) * 1.1) { P.mode = 'line'; P.ly = F.line.raw; P.y1 = e.clientY; }
    else if (F.view.side && !F.closed && !F.turn && (panLimits().x > .0005 || Math.abs(dy) > Math.abs(dx) * 1.2)) {
      const r = panRoom(); P.mode = 'pan'; P.pan0 = { x: clamp(F.pan.x, -r.x, r.x), y: clamp(F.pan.y, -r.y, r.y) };
    } else if (!F.closed && !F.fly && !F.burning && F.cover.ang >= PI && Math.abs(dx) > Math.abs(dy) && !F.turn) {
      const dir = P.L0 ? (P.L0.x < 0 ? -1 : 1) : (dx > 0 ? -1 : 1);
      if ((dir > 0 && dx < 0) || (dir < 0 && dx > 0)) {
        if (dir < 0 && F.spread === 0) { closeCover(); P.mode = 'none'; }
        else { P.mode = beginTurn(dir) ? 'turn' : 'none'; if (dir > 0 && P.mode === 'none' && atEnd()) F.hooks.onEnd && F.hooks.onEnd(); }
      } else P.mode = F.view.side ? 'slide' : 'none';
    }
    else P.mode = 'none';
  }
  if (P.mode === 'line') { const W = F.canvas.clientWidth || innerWidth, cam = F.camera, hf = Math.tan(cam.fov * PI / 360) * cam.aspect, mpp = 2 * hf * (closeDist() / F.zoom) / W; moveLine(P.ly + (e.clientY - P.y1) * mpp / BOOK.ph); return; }
  if (P.mode === 'fling') { const k = clamp(-dy / 260, 0, 1), L = lapPose(), g = F.book.grp; F.lifting = F.lifting || { base: L.p.clone() }; g.position.copy(L.p).add(new THREE.Vector3(dx * .0003, .05 * k, .05 * k)); g.quaternion.copy(L.q); g.rotateX(.28 * k); return; }
  if (P.mode === 'pan') {
    const W = F.canvas.clientWidth || innerWidth, cam = F.camera, hf = Math.tan(cam.fov * PI / 360) * cam.aspect, mpp = 2 * hf * (closeDist() / F.zoom) / W, lim = panRoom();
    F.pan = { x: clamp(P.pan0.x - dx * mpp, -lim.x, lim.x), y: clamp(P.pan0.y + dy * mpp, -lim.y, lim.y) };
    P.over = { x: (P.pan0.x - dx * mpp) - F.pan.x, y: (P.pan0.y + dy * mpp) - F.pan.y, mpp };
    aimCamera(true); return;
  }
  if (P.mode === 'poke') { const t = pokerTarget(e.clientX, e.clientY); if (t) F.poker.goal = t; return; }
  if (P.mode === 'lift' && F.lifting) {
    // the book follows your finger, held up a little closer to you
    const W = F.canvas.clientWidth || innerWidth, k = .9 / W, g = F.book.grp, camR = new THREE.Vector3(1, 0, 0), up = new THREE.Vector3(0, 1, 0);
    g.position.copy(F.lifting.base).addScaledVector(camR, dx * k * .45).addScaledVector(up, Math.max(-.02, .22 * Math.tanh(-dy * k * .5 / .22)) + .03).add(new THREE.Vector3(0, 0, .06));
    g.quaternion.copy(bookFrame().q); g.rotateX(clamp(-dy / 600, -.2, .5)); g.rotateY(clamp(dx / 900, -.3, .3));
  }
  if (P.mode === 'turn' && F.turn) {
    const L = bookLocal(e.clientX, e.clientY);
    let th; const W = F.canvas.clientWidth || innerWidth;
    if (F.view.side) th = F.turn.dir > 0 ? clamp(-dx / (W * .75), 0, 1) * PI : PI - clamp(dx / (W * .75), 0, 1) * PI;
    else if (L) th = Math.acos(clamp(L.x / (BOOK.pw * .92), -1, 1));
    else th = F.turn.dir > 0 ? clamp(-dx / 200, 0, 1) * PI : PI - clamp(dx / 200, 0, 1) * PI;
    F.turn.theta = clamp(th, 0, PI); F.turn.target = null; shapeTurn(F.turn.theta);
  }
}
function onUp(e) {
  F.touches.delete(e.pointerId); if (F.pinch) { if (F.touches.size === 0) { if (F.pinch.zoomed) { const l = F.zoom > 1.05 ? panRoom() : panLimits(); F.pan = { x: clamp(F.pan.x, -l.x, l.x), y: clamp(F.pan.y, -l.y, l.y) }; F.hooks.onZoom && F.hooks.onZoom(F.zoom, F.pan); } F.pinch = null; } return; }
  const P = F.ptr; if (!P || P.id !== e.pointerId) return; F.ptr = null; clearTimeout(P.hold);
  if (P.mode === 'pet') { if (!P.on && F.pet && performance.now() - P.t0 < 450) { setRay(e.clientX, e.clientY); const o = F.dogs.find(D => D !== F.pet.D && free(D) && D.hit(ray.ray, .06)); endPet(); if (o) startPet(o); } else if (F.pet) { F.pet.px = null; if (performance.now() - P.t0 < 250) F.pet.rub = Math.min(1, F.pet.rub + .35); } return; }
  if (P.mode === 'mark') { F.hooks.onMark('end'); return; }
  if (P.mode === 'cat') { if (F.catPet && !P.on && performance.now() - P.t0 < 450) endCat(); else if (performance.now() - P.t0 < 250) F.cat.stroke(25, 0, 'head'); F.stroke = null; return; }
  // how fast the finger was going as it let go: the last tenth of a second, however often the screen reports touches
  const all = P.hist, last = all[all.length - 1], h = last ? all.filter(q => last[2] - q[2] <= 100) : [], first = h[0], dtm = h.length > 1 ? Math.max(12, last[2] - first[2]) : 1;
  const vx = h.length > 1 ? (last[0] - first[0]) / dtm : 0, vy = h.length > 1 ? (last[1] - first[1]) / dtm : 0; // px per ms
  if (P.mode === 'rip') { ripRelease(vx, vy, !!last && e.timeStamp - last[2] < 220); return; }
  if (P.mode === 'carry') { carryRelease(vx, vy, !!last && e.timeStamp - last[2] < 220); return; }
  if (P.mode === 'sash') { slideSash(vy < -.3 ? 1 : vy > .3 ? 0 : YD.open > .5 ? 1 : 0); return; }
  if (P.mode === 'line') { F.line.raw = F.line.goal; return; }
  if (P.mode === 'fling') { F.lifting = null; if (vy < -.35 && e.timeStamp - last[2] < 220) boom(vx, vy); else flyHome(.3, .02); return; }
  if (P.mode === 'poke') { F.poking = false; return; }
  if (P.mode === 'ball') { if (vy < -.4 && e.timeStamp - last[2] < 220) throwBall(vx, vy); return; }
  if (P.mode === 'lift') {
    const W = F.canvas.clientWidth || innerWidth;
    if (vy < -.4 && e.timeStamp - last[2] < 220) throwBook(vx, vy); else if (F.env === 'yard' && e.clientY - P.y0 < -85) putOnSill(); else { F.lifting = null; flyHome(.35, .03); }
    return;
  }
  if (P.mode === 'turn' && F.turn) {
    const t = F.turn, fwd = t.dir > 0;
    let done = fwd ? (t.theta > PI / 2 || vx < -.25) : (t.theta < PI / 2 || vx > .25);
    if (fwd && vx > .25) done = false; if (!fwd && vx < -.25) done = false;
    t.target = fwd ? (done ? PI : 0) : (done ? 0 : PI);
    return;
  }
  if (P.mode === 'pan') {
    const o = P.over, dy = e.clientY - P.y0; if (!o) return;
    // a quick swipe down from the top of the page still means "sit back"
    if (vy > .45 && dy > 60 && dy > Math.abs(e.clientX - P.x0) && P.pan0.y >= panLimits().y - .004) { F.pan = P.pan0; setSide(0); return; }
    if (Math.abs(o.x / o.mpp) > 70 && Math.abs(e.clientX - P.x0) > Math.abs(dy)) step(o.x > 0 ? 1 : -1);
    else if (e.timeStamp - last[2] < 80 && Math.hypot(vx, vy) > .15) F.glide = { x: -vx * 1000 * o.mpp, y: vy * 1000 * o.mpp };   // let go while moving: it glides on
    F.hooks.onZoom && F.hooks.onZoom(F.zoom, F.pan);
    return;
  }
  if (P.mode === 'slide') {
    const dx = e.clientX - P.x0;
    if (dx < -50 && F.view.side < 0 && hasRight(F.spread)) setSide(1);
    else if (dx > 50 && F.view.side > 0 && F.spread > 0) setSide(-1);
    return;
  }
  if (P.mode !== 'pending' || performance.now() - P.t0 > (F.soaking || F.burning || F.fetch || F.out ? 1200 : 400)) return;
  // a tap
  if (!F.fly && !F.toss && hitStand(e.clientX, e.clientY)) { holdPoker(!F.poker.held); return; }
  if (F.rip) return;
  if (F.poker.held && !F.burning) return;
  if (F.out && F.env === 'yard') { tapYard(e.clientX, e.clientY); return; }
  if (F.out) { tapOut(e.clientX, e.clientY); return; }
  if (F.toss) return;
  if (F.grounded) { if (hitBook(e.clientX, e.clientY)) { F.grounded = null; label(''); flyHome(.8, .35); } return; }
  if (F.fetch) {
    const ph = F.fetch.phase;
    if (ph === 'ground' && hitBook(e.clientX, e.clientY)) pickUpBook();
    else if (ph === 'dog') whistle();
    else if (ph === 'present') takeBook();
    else if (ph === 'eaten') F.hooks.onTap && F.hooks.onTap();
    return;
  }
  if (F.ashes || F.eaten) { F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.burning) { if (hitBook(e.clientX, e.clientY, 70)) pullOut(); else F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.soaking) { if (hitBook(e.clientX, e.clientY, 110)) pullOutWater(); else F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.fly) return;
  if (!F.closed && F.cover.ang >= PI && tapPin(e.clientX, e.clientY)) return;
  const L = bookLocal(e.clientX, e.clientY), on = inBook(L);
  if (F.closed || F.cover.target < PI) { if (on) openCover(); else if (!tapScene(e.clientX, e.clientY)) F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.cover.ang < PI) return;
  if (!F.view.side) {
    if (!on) { if (!tapScene(e.clientX, e.clientY)) F.hooks.onTap && F.hooks.onTap(); return; }
    if (L.x > BOOK.pw * .62) return step(1);
    if (L.x < -BOOK.pw * .62) return step(-1);
    setSide(L.x < 0 ? (F.spread > 0 ? -1 : 1) : (hasRight(F.spread) ? 1 : -1)); return;
  }
  if (!on) { setSide(0); return; } // tap above the page: sit back
  const r = F.canvas.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width;
  // a tap on a highlight opens it (not near the edges, where a tap turns the page, unless you're highlighting)
  if (F.hooks.onPageTap && (F.mark || (fx >= .28 && fx <= .72))) { const h = hitPage(e.clientX, e.clientY); if (h && F.hooks.onPageTap(h.p, h.u, h.v, e.clientX, e.clientY)) return; }
  if (fx > .72) step(1); else if (fx < .28) step(-1); else F.hooks.onTap && F.hooks.onTap();
}

// taps on the scenery: the koi pond (feeds them), or a dog (he comes to be petted). True if it was one of those.
function tapScene(x, y) {
  setRay(x, y);
  if (F.env === 'yard') { if (F.view.side || F.ballHeld) return false; if (F.cat.hit(ray.ray, .03) && F.cat.mode() !== 'play') { startCat(); return true; } return tapSash(x, y); }
  if (F.env === 'rain') { const P = F.garden.pond, t = (P.surf - ray.ray.origin.y) / ray.ray.direction.y; if (t > 0) { const p = ray.ray.at(t, new THREE.Vector3()); if (P.inside(p.x, p.z, .95) && P.feed(p)) { sfx('plip', .5); return true; } } return false; }
  if (F.env === 'park' && !F.dj && !F.side && !F.fetch && !F.ballHeld) { let best = null, bd = 99; for (const D of F.dogs) { const d = D.pos.distanceTo(ray.ray.origin); if (free(D) && d < bd && D.hit(ray.ray, .05 + d * .022)) { best = D; bd = d; } } if (best) { startPet(best); return true; } }
  return false;
}

/* ---------------- loop ---------------- */
function isBusy(now) {
  const b = !!(F.transit || F.boom || F.line.move || F.ptr || F.touches.size || F.turn || F.rip || F.fly || F.toss || F.glide || F.lifting || F.fetch || F.out || F.watch || F.pet || F.catPet || (F.env === 'yard' && (['play', 'glare'].includes(F.cat.mode()) || F.cat.A.hop || F.yard.sashBusy())) || F.ballHeld || F.camT < 1 || F.cover.ang !== F.cover.target || F.balls.some(q => q.v || q.toHand || q.sog != null || q.burn != null));
  if (b) F.busyT = now + 500; return b || now < (F.busyT || 0);
}
/* How long to wait between drawings when nothing but the scenery moves (v109: her phone got hot just reading). Half the frames at first;
   after three seconds the room rests. Touching anything, turning a page or throwing something is back at full speed on the very next frame.
   (v110, user: sitting back, he could see it go blurry and the rain slow down.) So sitting back, nothing goes soft, and rain and flames keep
   their full pace, drawn over a picture of the room that's only made again now and then (drawLive). Leaned in, you mostly see the page, so
   that's where most of the rest comes from. Returns [between drawings, between whole new pictures], or nothing while it isn't resting. */
const REST_AFTER = 3000;
function restful(now) {
  if (now - (F.busyT || 0) < REST_AFTER || F.burning || F.soaking) return null;   // (a burning or sinking book is worth watching)
  const near = !!F.view.side, s = F.strain.level, talk = F.hooks.talking && F.hooks.talking(), dogs = F.env === 'park' && F.dogs && F.dogs.some(d => d.speed > .15);
  const live = living().length ? near ? talk || s ? 15 : 20 : [30, 30, 20][s] : 0;
  let all = F.env === 'space' ? near ? 12 : 20 : near ? F.env === 'fire' ? 12 : 10 : live ? 15 : dogs ? 30 : 20;
  all = Math.max(6, all * (talk && (near || live) ? .75 : 1) * [1, .75, .55][s]);
  return [1000 / Math.max(live, all), 1000 / all];
}
// what keeps moving over the still picture of the room
function living() { return F.env === 'rain' ? F.garden.live : F.env === 'fire' && F.room.live ? F.room.live : NONE; }
const NONE = [];
// draws the picture: all of it new, or (at rest) the moving parts over the last one; leaned in, the words sharp and the scenery softer
function paint(now, rest) {
  const still = rest && !F.burning && !F.soaking && !F.watch && !F.ash.visible && !F.ballHeld && F.cover.ang === F.cover.target, ok = still && !F.closed && F.view.side && F.env !== 'space';   // (space is cheap to draw, and soft stars would show)
  const goal = ok ? .55 * [1, .85, .7][F.strain.level] : 1, was = F.soft || 1, front = [F.book.grp, F.lap];
  F.soft = goal >= was ? goal : Math.max(goal, was - .05);   // (eases off over a second or so, and sharpens at once)
  if (F.soft <= .97 && was > .97) mark(F.scene, front);
  const all = () => { if (F.soft > .97) F.renderer.render(F.scene, F.camera); else drawSoft(F.renderer, F.scene, F.camera, front, F.soft); };
  const live = still ? living() : NONE; if (!live.length) { F.keptT = 0; all(); return; }
  if (!F.keptT) markLive(F.scene, live, front);
  const fresh = !F.keptT || now - F.keptT >= rest[1] - 9; if (fresh) F.keptT = now;
  drawLive(F.renderer, F.scene, F.camera, live, fresh, all);
}
function frame(now) {
  if (!F || !F.active || F.hold) return;
  const gap = now - (F.last || now - 260), busy = isBusy(now), rest = busy ? null : restful(now), wait = busy ? 0 : rest ? rest[0] : 33, calm = !!rest;
  if (!busy && gap < wait * .88) { F.pace.next(wait - gap); return; }
  F.pace.next(wait);
  if (calm && !(F.strain.n++ % 4)) requestAnimationFrame(t => { if (F.active && !document.hidden) F.strain.note(t - now); });   // (how late is the next refresh?)
  F.gov.tick(gap, busy && F.wasBusy); F.wasBusy = busy;
  const dt = Math.min(calm ? .17 : .05, gap / 1000); F.last = now; F.time += dt;
  if (stepEars(dt)) F.busyT = now + 300;
  stepPins();
  stepRoom(dt); const t = F.time;
  if (F.ash.visible) { F.ashGlow = Math.max(0, (F.ashGlow || 0) - dt / 9); F.ash.material.emissiveIntensity = F.ashGlow * F.ashGlow * (1.1 + .35 * Math.sin(t * 5.3) * Math.sin(t * 2.1)); }
  animateTurn(dt); stepGlide(dt); stepRip(dt); stepBalls(dt); stepCover(dt); stepFly(dt); stepToss(dt); stepPoker(dt); stepPoke(dt); stepSoak(dt); stepBurn(dt); stepInset(dt); stepBoom(dt); stepLine(dt); stepCamera(dt); stepRing(dt); stepTransit(dt);
  if (F.grounded) { if (F.time - F.grounded.t > .7) { F.grounded = null; label(''); F.watch = null; flyHome(.75, .4); } }
  paint(now, rest);
  if (!F.checked) {
    F.checked = true; const gl = F.renderer.getContext();
    if (gl.isContextLost && gl.isContextLost()) throw new Error('3D graphics are unavailable right now');
  }
}
// whatever moves in the room you're in
function stepRoom(dt) {
  const R = F.room, t = F.time, b = F.book;
  if (F.env === 'space') {
    b.lamp.intensity = LOOK.space.lamp[1]; const far = F.boom ? Math.sin(PI * Math.min(1, F.boom.t / F.boom.dur)) : 0; b.glow.intensity = LOOK.space.glow[1] + 1.6 * far;   // (a thrown book keeps a little light on it, or it'd be a black speck)
    if (far > 0) { b.glowAt = b.glowAt || b.glow.position.clone(); b.glow.position.copy(b.grp.position).add(_v2.set(.1, .3, .45)); } else if (b.glowAt) { b.glow.position.copy(b.glowAt); b.glowAt = null; } F.space.update(t, dt, F.renderer.getPixelRatio() * Math.max(.8, Math.min(1.5, (F.canvas.clientHeight || 800) / 844)));
  } else if (F.env === 'rain') {
    for (let n = dt > .06 ? 2 : 1, i = n; i--;) F.garden.update(t - dt * i / n, dt / n, F.camera, F.soaking ? F.soaking.to || (F.time - F.soaking.at > 2.2 ? F.book.grp.position : null) : null); b.lamp.intensity = LOOK.rain.lamp[1]; b.glow.intensity = LOOK.rain.glow[1];
    pondLight();
  } else if (F.env === 'park') {
    b.lamp.intensity = LOOK.park.lamp[1]; b.glow.intensity = LOOK.park.glow[1];
    for (let n = Math.ceil(dt / .05), i = 0; i < n; i++) stepDog(dt / n); F.park.update(t, dt, F.camera, F.dogs);
  } else if (F.env === 'city') {
    b.lamp.intensity = LOOK.city.lamp[1]; b.glow.intensity = LOOK.city.glow[1]; stepStreet(t, dt);
  } else if (F.env === 'yard') {
    b.lamp.intensity = LOOK.yard.lamp[1]; b.glow.intensity = LOOK.yard.glow[1]; stepYard(t, dt);
  } else {
  // while a book is burning, the flames in front of it part, so you can see what the fire's doing to it
  for (const m of R.flames) { const u = m.material.uniforms, front = F.burning && !F.burning.ash && m.position.z > F.book.grp.position.z - .03; u.T.value = t; u.A.value += ((front ? .2 : 1) - u.A.value) * Math.min(1, dt * 2.5); }
  for (const m of R.bookFlames) m.material.uniforms.T.value = t * 1.2;
  R.ember.material.uniforms.T.value = t;
  const fl = .82 + .1 * Math.sin(t * 7.3) + .06 * Math.sin(t * 13.1 + 1) + .05 * Math.sin(t * 2.3);
  const boost = 1 + F.flare * .7; R.tick(t, dt, fl * boost);
  F.lift2 = (F.lift2 || 0) + ((F.burning && !F.burning.ash ? 1 : 0) - (F.lift2 || 0)) * Math.min(1, dt * 2); R.fire.position.y = R.gy + .42 + .42 * F.lift2; R.fire2.position.y = R.gy + .2 + .5 * F.lift2;   // (up off a burning book, so char looks black)
  R.fire.intensity = 9 * fl * boost * (1 - .55 * F.lift2); R.fire2.intensity = 1.2 * (1.6 - fl) * (1 - .8 * F.lift2); R.halo.material.opacity = (.32 + .12 * fl) * boost; R.logMat.emissiveIntensity = .9 + .5 * Math.sin(t * 1.7) * Math.sin(t * .9);
  R.fire.position.x = Math.sin(t * 3.1) * .03;
  // firelight on the pages
  b.lamp.intensity = .5 + .25 * fl; b.glow.intensity = (.85 + .3 * (fl - .82) * 5) * boost;   // (soft, and steady enough that the words don't shimmer)
  const ei = .27 + .05 * fl; for (const m of F.mats) m.emissiveIntensity = ei;
  // embers
  const pos = R.embers.geometry.attributes.position;
  R.ev.forEach((p, i) => {
    p.life += dt; if (p.life > p.max) { p.life = 0; p.max = 1.2 + Math.random() * 2.2; p.x = (Math.random() - .5) * .5; p.y = R.gy + .1; p.z = R.fz + (Math.random() - .5) * .2; p.vx = (Math.random() - .5) * .05; p.vy = .25 + Math.random() * .35 + F.flare * .3; }
    p.vx += Math.sin(t * 3 + i) * .08 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    const alive = p.y < FP.y0 + FP.h + .3; pos.setXYZ(i, p.x, alive ? p.y : -10, p.z);
  });
  pos.needsUpdate = true;
  }
}
function safeFrame(now) { try { frame(now); } catch (e) { if (F) { F.active = false; F.pace.stop(); } F && F.hooks.onError && F.hooks.onError(e); } }

/* ---------------- Lock In (v111): the book alone in space ---------------- */
// User: press a button and the scenery turns into black, quiet space with the book in the middle. No tearing here. You can throw the book
// into the void when you're distracted, and it flies right back into your hand like a boomerang, with "It's time to lock in".
const seen = (e, ei) => ({ paper: new THREE.Color(0x8a8a8a), emi: new THREE.Color(e), ei }), FLAT = seen(0xffffff, 1.5);   // (the plain white page you came from)
// the room's own lamps aren't there in space, so this is how bright a page has to glow by itself to look the way it did in the room
const SEEN = { rain: seen(0xd4dae4, .3), fire: seen(0xffa87e, .85), park: seen(0xfff8e4, .52), city: seen(0xfff0dd, .5), yard: seen(0xfff2de, .6) };
function buildVoid() { F.space = buildSpace(F.scene, F.renderer, BOOK_POS, bookFrame().q); F.shards = buildShards(); F.shards.mesh.material.depthWrite = false; F.scene.add(F.shards.mesh); F.words = buildWords('It’s time to lock in'); F.space.grp.add(F.words); }
const ringR = side => (side ? Math.hypot(BOOK.pw / 2, BOOK.ph / 2) * 1.02 + .003 : Math.hypot(BOOK.pw, BOOK.ph / 2) * 1.05);
function stepRing(dt) {
  if (F.env !== 'space') return; const S = F.space, side = F.view.side, cam = F.camera.position.distanceTo(F.camT < 1 ? F.camGoal.tgt : F.camCur.tgt), d = Math.max(.1, cam);
  S.ringAt(side * BOOK.pw / 2, 0, ringR(side) * (d + .03) / d, S.placed ? dt : 0); S.placed = true;
  if (S.f == null || (F.camT >= 1 && !F.boom && F.time - S.chk < .25)) return; S.chk = F.time;
  const shut = F.cover.ang < PI * .5, w = BOOK.pw + .003; S.measure(F.camera, F.boom ? { x0: 1, x1: 0, h: 0, z: .008 } : { x0: shut ? -w / 2 : -w, x1: shut ? w / 2 : w, h: BOOK.ph / 2 + .003, z: .008 });
}
/* ---- out into the void, and back ---- */
function boom(vxPx, vyPx) {
  if (F.boom || F.transit || F.turn) return; F.lifting = null; F.fly = null; const g = F.book.grp, sp = clamp(-vyPx, .4, 4.5), side = Math.abs(vxPx) > .12 ? Math.sign(vxPx) : Math.random() < .5 ? -1 : 1, w = (BOOK.pw + OVER) / 2 * (1 - F.cover.ang / PI);
  F.boom = { t: 0, dur: 2.5 + sp * .14, D: 4.2 + sp * 1.5, side, A: .55 + Math.min(2, Math.abs(vxPx)) * .55 + sp * .12, turns: 4 + Math.round(sp), shut: F.closed, c0: new THREE.Vector3(w, 0, 0).applyQuaternion(g.quaternion).add(g.position), q0: g.quaternion.clone(), said: 0 };
  F.cover.target = 0; F.flap.coverVel += .35; F.words.visible = false; F.glide = null; sfx('swish'); sfx('whoosh', .5); stir();
}
const _bq = new THREE.Quaternion(), _be = new THREE.Euler(), _bc = new THREE.Vector3();
function boomAt(B, u, out) { const s = Math.sin(PI * u); return out.set(B.side * B.A * Math.sin(2 * PI * u) * (.55 + .45 * s), .34 * s + .16 * Math.sin(2 * PI * u), -B.D * Math.pow(Math.max(0, s), 1.2)); }   // (in the book's own directions)
function stepBoom(dt) {
  const B = F.boom, W = F.words; if (W && W.visible && !B) { W.userData.t -= dt * (F.view.side ? 4 : 1); W.material.opacity = Math.min(1, Math.max(0, W.userData.t / .6)) * .92; if (W.userData.t <= 0) W.visible = false; }
  if (!B) return; B.t += dt; const u = Math.min(1, B.t / B.dur), { q } = bookFrame(), g = F.book.grp, s = Math.sin(PI * u), near = 1 - smooth(0, .12, u);
  boomAt(B, u, _v1).applyQuaternion(q).add(BOOK_POS);
  if (u >= 1) { const k = (B.t - B.dur) / .4; _v1.addScaledVector(_bc.set(0, -.35, 1).applyQuaternion(q), .035 * Math.sin(Math.min(1, k) * PI) * (1 - .4 * k)); if (!B.caught) { B.caught = true; sfx('tap'); sfx('thud', .22); F.space.flash = Math.max(F.space.flash, .45); } }   // (caught: it gives a little in your hand)
  _be.set(-.95 * s, 0, 0); _bq.setFromEuler(_be); g.quaternion.copy(q).multiply(_bq); g.rotateZ(B.side * -2 * PI * B.turns * u);
  if (near > 0) { _v1.addScaledVector(_bc.copy(B.c0).sub(BOOK_POS), near); g.quaternion.slerp(B.q0, near * near); }
  if (!B.shut && u > .6) F.cover.target = PI;
  const w = (BOOK.pw + OVER) / 2 * (1 - F.cover.ang / PI); g.position.copy(_v1).sub(_bc.set(w, 0, 0).applyQuaternion(g.quaternion));
  // the words trail after it, and settle under the book
  const k = smooth(.5, .78, u); if (k > 0) { W.visible = true; W.userData.t = 3; W.material.opacity = .92 * k; boomAt(B, Math.min(1, Math.max(.5, u - .045 * (1 - smooth(.86, 1, u)))), W.position); W.position.y -= BOOK.ph / 2 + .034; W.position.z += .006; }
  if (u >= 1 && B.t > B.dur + .4 && F.cover.ang === F.cover.target) { F.boom = null; F.hooks.onBoom && F.hooks.onBoom(); }
}
/* ---- the focus line: three lines lit, the rest of the page sunk back. Slide a finger to move it ---- */
function moveLine(raw) {
  const L = F.line; L.raw = clamp(raw, 0, 1); let best = L.raw, bd = 9; for (const y of L.rows) { const d = Math.abs(y - L.raw); if (d < bd) { bd = d; best = y; } } best = L.rows.length ? best : clamp(L.raw, L.h, 1 - L.h); if (best !== L.goal) { L.goal = best; stir(); }
}
function stepLine(dt) {
  const L = F.line, want = L.on && F.env === 'space' && F.view.side && !F.closed && !F.boom && !F.transit ? 1 : 0;
  L.k += (want - L.k) * (1 - Math.exp(-dt * 6)); if (Math.abs(want - L.k) < .004) L.k = want; L.y += (L.goal - L.y) * (1 - Math.exp(-dt * 13)); if (Math.abs(L.goal - L.y) < .0004) L.y = L.goal;
  L.move = L.k !== want || L.y !== L.goal; BEAM.value.set(L.y, L.h, L.k);
  // a page longer than the screen slides along with it
  if (want && !F.turn && !F.pinch && F.camT >= 1 && panLimits().y > .002) { const half = Math.tan(F.camera.fov * PI / 360) * closeDist() / F.zoom * .42, y = (.5 - L.y) * BOOK.ph, at = F.pan.y + rise(F.zoom), to = clamp(at, y - half, y + half); if (Math.abs(to - at) > 1e-5) { const r = panRoom(); F.pan.y = clamp(to - rise(F.zoom), -r.y, r.y); aimCamera(true); } }
}
export function line(o) {
  if (!F) return; const L = F.line; if (o.on != null) L.on = o.on; if (o.rows) { L.rows = o.rows; L.h = o.h || .05; } if (o.first) { L.goal = L.raw = L.rows.length ? L.rows[0] : .12; if (!L.k || o.jump) L.y = L.goal; } if (o.y != null) { moveLine(o.y); L.raw = L.goal; } else if (F.active) stir();
}
export function ring(f, flash) { if (!F || !F.space) return; F.space.f = f; if (flash) { F.space.flash = 1; stir(); } }

/* ---- the room comes apart into the stars, and puts itself together again when you leave ---- */
function snap() {   // what's on the screen, without the book
  const r = F.renderer, g = F.book.grp, v = new THREE.Vector2(), was = g.visible; r.getDrawingBufferSize(v); const t = new THREE.FramebufferTexture(v.x, v.y); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; r.initTexture(t);
  g.visible = false; try { r.render(F.scene, F.camera); r.copyFramebufferToTexture(t, new THREE.Vector2()); } finally { g.visible = was; } return t;
}
function flatTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; }
function begin(dir, o) {
  const U = F.shards.U, cam = F.camera, h = 2 * Math.tan(cam.fov * PI / 360) * 5; U.tex.value = o.tex; U.S.value.set(h * cam.aspect, h); U.O.value = o.over ? 1 : 0; U.K.value = dir > 0 ? 0 : 1; U.Q.value = 1;
  const m = F.shards.mesh; m.visible = true; m.material.depthTest = !o.over; sparkFrom(F.space, cam, 5, o.over); F.space.U.K.value = dir > 0 ? 0 : 1; if (dir > 0) F.space.U.B.value = 1.1;
  F.transit = { dir, k: 0, dur: o.calm ? .6 : dir > 0 ? 2.7 : 2.1, calm: !!o.calm, tex: o.tex, l0: o.l0, l1: o.l1, x0: o.x0, x1: o.x1, dest: o.dest, t0: F.time }; F.busyT = performance.now() + 500;
}
function stepTransit(dt) {
  const T = F.transit; if (!T) return; if (!T.told) { T.told = true; F.hooks.onSpace && F.hooks.onSpace(T.dir > 0 ? 'begin' : 'leaving'); } else T.k = T.skip ? 1 : Math.min(1, T.k + dt / T.dur);
  const k = T.k, K = T.dir > 0 ? k : 1 - k, S = F.space, U = F.shards.U, e = smooth(.05, .8, k); U.K.value = T.calm ? 0 : K; U.Q.value = T.calm ? 1 - K : 1; S.U.K.value = T.calm ? 1 : K; S.want = T.dir > 0 && k > .7 ? .42 : 1.05;
  for (const m of F.mats) { m.color.lerpColors(T.l0.paper, T.l1.paper, e); m.emissive.lerpColors(T.l0.emi, T.l1.emi, e); m.emissiveIntensity = lerp(T.l0.ei, T.l1.ei, e); } F.renderer.toneMappingExposure = lerp(T.x0, T.x1, e);
  if (k < 1) return; F.transit = null; F.shards.mesh.visible = false; U.tex.value = null; T.tex.dispose(); F.busyT = performance.now() + 500;
  if (T.dir > 0) { S.U.K.value = 1; F.hooks.onSpace && F.hooks.onSpace('in'); }
  else { if (T.dest) { setEnv(T.dest); aimCamera(true); stepRoom(.016); stepCamera(0); } F.hooks.onSpace && F.hooks.onSpace('out'); }
}
// the copy in Lock In is always whole and clean (the app's coverInfo says so), so coming from or going back to a damaged one means looking again
function renew() { const k = F.spread, p = clamp(F.view.side < 0 ? Lp(k) : Rp(k), F.first, F.num - 1); F.tornNow = new Set(); rebuildSeq(); loadCover(); showSpread(spreadOf(p)); if (F.view.side && sideFor(p) !== F.view.side) F.view.side = sideFor(p); refreshPages(); reportPage(); }
const pagesUp = async () => { for (let i = 0; i < 30 && F && F.active; i++) { const e = [F.book.left, F.book.right].map(m => m.material.userData.p).filter(p => p >= F.first && p < F.num).map(p => F.cache.get(p)); if (e.every(x => x && x.tex)) return; await nap(50); } };
const atMost = (p, ms) => Promise.race([p.catch(() => { }), nap(ms)]);
// into space, from the plain page (`info.cover`: a picture of it) or from whatever room you're in
export function lock(info) {
  if (!F || F.transit || F.hold) return false; const calm = info.calm;
  if (!F.active) { open({ ...info, env: 'space', wait: () => atMost(pagesUp(), 1600) }); begin(1, { tex: flatTex(info.cover), over: true, l0: info.dark ? LOOK.space : FLAT, l1: LOOK.space, x0: 1.25, x1: F.renderer.toneMappingExposure, calm }); return true; }
  const l0 = SEEN[F.env] || FLAT, x0 = F.renderer.toneMappingExposure, quiet = canGrab() && !F.ballHeld && !F.balls.length && !F.watch && !F.pet && !F.catPet;
  if (F.ptr) { clearTimeout(F.ptr.hold); F.ptr = null; } F.touches.clear(); F.pinch = null; const tex = snap(); F.renderer.render(F.scene, F.camera);
  if (!quiet) { const page = F.page; close(); open({ ...info, page, env: 'space', wait: () => atMost(pagesUp(), 1600) }); begin(1, { tex, l0, l1: LOOK.space, x0, x1: F.renderer.toneMappingExposure, calm }); return true; }
  F.hold = true; F.pace.stop(); setEnv('space'); const x1 = F.renderer.toneMappingExposure; label('');
  const go = F.opening = {}; atMost(ready(), 1500).then(() => { if (F.opening !== go || !F.active) { tex.dispose(); return; } F.opening = null; F.hold = false; if (info.dirty) renew(); aimCamera(); begin(1, { tex, l0, l1: LOOK.space, x0, x1, calm }); F.last = 0; F.pace.next(0); });
  return true;
}
// and out again: to a room, or (no `dest`) to the plain page, which `o.cover` stands in for
export async function unlock(dest, o = {}) {
  if (!F || !F.active || F.env !== 'space' || F.hold) return false;
  if (F.transit) { const T = F.transit; F.transit = null; F.shards.mesh.visible = false; T.tex.dispose(); F.space.U.K.value = 1; }
  if (F.boom) { F.cover.target = F.cover.ang = F.boom.shut ? 0 : PI; F.boom = null; } F.words.visible = false; F.space.f = null; if (F.turn) endTurn(F.turn.target === (F.turn.dir > 0 ? PI : 0)); F.glide = null; if (F.ptr) clearTimeout(F.ptr.hold); F.ptr = null; F.touches.clear(); F.pinch = null; if (F.closed) { F.closed = false; F.cover.target = PI; }
  const l0 = LOOK.space, x0 = F.renderer.toneMappingExposure, calm = o.calm;
  if (!dest) { begin(-1, { tex: flatTex(o.cover), over: true, l0, l1: FLAT, x0, x1: 1.25, calm, dest: '' }); F.pace.next(0); return true; }
  F.hold = true; F.pace.stop(); setEnv(dest); if (o.fresh) freshRoom(); const go = F.opening = {}; await atMost(ready(), 2500); if (F.opening !== go || !F.active) return false; F.opening = null; F.hold = false;
  stepRoom(.016); const l1 = SEEN[F.env], x1 = F.renderer.toneMappingExposure, P = poseFor(F.view.side), cam = F.camera; cam.position.copy(P.pos); cam.up.copy(P.up); cam.lookAt(P.tgt); cam.updateMatrixWorld(); const tex = snap();
  setEnv('space'); if (o.dirty) renew(); F.camGoal = { pos: P.pos, tgt: P.tgt, up: P.up }; F.camFrom = { pos: F.camCur.pos.clone(), tgt: F.camCur.tgt.clone(), up: F.camCur.up.clone() }; F.camT = 0;
  cam.position.copy(F.camCur.pos); cam.up.copy(F.camCur.up); cam.lookAt(F.camCur.tgt); cam.updateMatrixWorld(); begin(-1, { tex, l0, l1, x0, x1, calm, dest }); F.last = 0; frame(performance.now()); return true;
}
function dropVoid() {
  if (!F.space) { F.hold = false; return; } if (F.transit) { F.transit.tex.dispose(); F.transit = null; } F.shards.mesh.visible = false; F.space.U.K.value = 1; F.space.want = .42; F.space.f = null; F.space.vis = 0; F.space.placed = false; F.boom = null; if (F.book.glowAt) { F.book.glow.position.copy(F.book.glowAt); F.book.glowAt = null; } F.hold = false; F.words.visible = false; F.line.k = 0; BEAM.value.z = 0;
}
export function _boom(vx = 0, vy = -2) { if (F) boom(vx, vy); }

/* ---------------- public API ---------------- */
export function init(container, hooks, opts = {}) {
  if (F) { F.hooks = hooks; return; }
  const canvas = document.createElement('canvas'); canvas.className = 'fside'; container.prepend(canvas);
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none';
  const lab = document.createElement('div'); lab.className = 'fslabel';
  lab.style.cssText = 'position:absolute;left:0;right:0;margin:auto;width:max-content;max-width:86%;bottom:calc(env(safe-area-inset-bottom) + 96px);padding:9px 15px;border-radius:18px;background:rgba(30,16,8,.72);color:#ffd9a8;font:600 14px -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s;z-index:2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)';
  container.append(lab);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25; renderer.debug.checkShaderErrors = false;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070403); scene.fog = new THREE.Fog(0x070403, 5, 11);
  const camera = new THREE.PerspectiveCamera(60, 1, .02, 30);
  F = { canvas, label: lab, renderer, scene, camera, hooks, active: false, time: 0, num: 0, spread: 0, page: 0, view: { side: 0 }, cache: new Map(), mats: [], lift: { l: .002, r: .002, T: .01 }, first: 0, turn: null, ptr: null, touches: new Map(), pinch: null,
    cover: { ang: PI, target: PI }, ashes: false, bookFire: 0, bookVel: new THREE.Vector3(), bookSpin: 0, poking: false, fireSpot: new THREE.Vector3(), closed: false, closing: false, fly: null, burning: null, lifting: null, flare: 0, burnL: 0, watch: null, toss: null, grounded: null, boom: null, transit: null, hold: false, line: { on: false, y: .2, h: .05, raw: .2, goal: .2, k: 0, rows: [], move: false }, zoom: 1, pan: { x: 0, y: 0 }, inset: { t: 0, b: 0, gt: 0, gb: 0 }, rip: null, balls: [], ballHeld: null, ballFlare: 0, stale: new Map(), soaking: null, wetL: 0, crinkle: 0, chewL: 0, bites: [], slobL: 0, fetch: null, dj: null, dogQueue: [], eaten: false, flap: BM.newFlaps() };
  F.pace = pacer(safeFrame); F.strain = strain();
  F.pq = []; F.gov = governor(() => renderer.getPixelRatio(), v => { renderer.setPixelRatio(v); resize(true); if (F.park) F.park.thin(v / Math.min(devicePixelRatio || 1, 2)); }, Math.min(devicePixelRatio || 1, 1.5));
  F.blank = blankPage(''); F.endpaper = blankPage('Ex Libris'); F.loadingTex = blankPage('…');
  F.assetBase = opts.assetBase || 'assets/'; F.env = 'fire'; F.fireGrp = new THREE.Group(); scene.add(F.fireGrp);
  // the fireplace itself is only built if you go there; the other rooms just need to know where it would be
  F.room = { gy: FP.y0 + .1, fz: FP.z - FP.depth * .48, ev: [], flames: [], bookFlames: [], logs: [] };
  F.makeFire = () => { F.makeFire = null; F.room = buildHome(F.fireGrp, F.assetBase, FP, glowTex);
  F.room.bookFlames = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.38, .5), flameMat(7.3 + i * 2.1)); m.rotation.y = i ? .5 : -.4; m.visible = false; m.renderOrder = 3; F.fireGrp.add(m); return m; }); };
  F.lap = buildLap(scene);
  F.book = buildBook(scene); F.ears = buildEars(F.book); F.pins = buildPins(F.book); F.stubs = F.book.stubs; F.stubTex = new Map(); F.tornNow = new Set(); F.poker = buildPoker(F.fireGrp); F.ash = ashPile();
  lab.addEventListener('click', e => { e.stopPropagation(); if (F.labelAct) F.labelAct(); });
  F.mats = [F.book.left.material, F.book.right.material, F.book.turnF.material, F.book.turnB.material]; if (F.ears) for (const E of F.ears) { E.back.material.userData.p = E.low.material.userData.p = null; E.p = null; E.ph = 0; }
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
  addEventListener('resize', () => setTimeout(resize, 60));
  // iPhones sometimes take the graphics away from an app in the background and give them back later. The page pictures only
  // live on the graphics card, so they're drawn again; if the graphics don't come back, you get the plain page instead
  canvas.addEventListener('webglcontextrestored', () => {
    clearTimeout(F.lostT); forget(); F.soft = 1; F.keptT = 0; if (F.space) F.space.pic.draw(); if (F.transit) { F.transit.skip = true; } if (!F.active) return;
    for (const [, v] of F.cache) { if (v.tex) v.tex.dispose(); if (v.old) v.old.dispose(); } F.cache.clear(); F.pq.length = 0; for (const [, t] of F.stale) t.dispose(); F.stale.clear();
    for (const m of F.mats) if (m.userData.p != null) setMat(m, m.userData.p); F.last = 0; F.pace.next(0);
  });
  canvas.addEventListener('webglcontextlost', () => { clearTimeout(F.lostT); F.lostT = setTimeout(() => { if (!F.active || document.hidden || !F.renderer.getContext().isContextLost()) return; F.active = false; F.pace.stop(); F.hooks.onError && F.hooks.onError(new Error('graphics lost')); }, 5000); });
  document.addEventListener('visibilitychange', () => { if (!F.active) return; if (document.hidden) { F.pace.stop(); } else if (!F.opening) { F.last = 0; F.pace.next(0); } });
}
function resize(keep) {
  if (!F) return; const w = F.canvas.clientWidth || innerWidth, h = F.canvas.clientHeight || innerHeight;
  F.renderer.setSize(w, h, false); lens(w, h); if (!keep) aimCamera(true);
}
// The highlighter keeps a strip of the screen to itself. The camera frames the book in what's left (t and b are pixels taken off the top and bottom), so nothing sits on the words
function lens(w, h) {
  const I = F.inset, cam = F.camera, v = Math.max(80, h - I.t - I.b);
  cam.aspect = w / v; cam.fov = clamp(2 * Math.atan(Math.tan(18 * PI / 180) / cam.aspect) * 180 / PI, 40, 72);
  if (I.t || I.b) cam.setViewOffset(w, v, 0, -I.t, w, h); else { cam.clearViewOffset(); cam.updateProjectionMatrix(); }
}
function stepInset(dt) {
  const I = F.inset; if (I.t === I.gt && I.b === I.gb) return;
  const k = 1 - Math.exp(-dt * 11), go = (a, b) => Math.abs(b - a) < .6 ? b : a + (b - a) * k; I.t = go(I.t, I.gt); I.b = go(I.b, I.gb);
  lens(F.canvas.clientWidth || innerWidth, F.canvas.clientHeight || innerHeight); const P = poseFor(F.view.side); if (F.camGoal) F.camGoal = { pos: P.pos, tgt: P.tgt, up: P.up };
}
export function open(info) {
  if (!F) return;
  if (F.rip) { for (const t of F.rip.own) t.dispose(); endRip(); }
  clearBalls();
  for (const [, v] of F.cache) { if (v.tex) v.tex.dispose(); if (v.old) v.old.dispose(); } F.cache.clear(); F.pq.length = 0;
  for (const [, t] of F.stale) t.dispose(); F.stale.clear();
  clearStubs(); for (const [, e] of F.stubTex) if (e.t) e.t.dispose(); F.stubTex = new Map(); F.tornNow = new Set();
  setEnv(info.env); F.soaking = null; pondLight(); F.fetch = null; F.dj = null; F.side = null; F.dogQueue = []; F.eaten = false; F.out = null; freshRoom(); F.catPet = null; F.revenge = false; F.stroke = null;
  F.num = info.num; F.first = info.skipFirst && info.num > 2 ? 1 : 0; F.turn = null; F.book.turnF.visible = F.book.turnB.visible = false;   // (the last book may have been shut halfway through a page turn)
  dropVoid(); F.fly = null; F.burning = null; F.lifting = null; F.toss = null; F.grounded = null; F.flap = BM.newFlaps(); F.flare = 0; F.watch = null; label(''); F.zoom = clamp(info.zoom || 1, ZMIN, ZMAX); F.pan = info.pan ? { x: +info.pan.x || 0, y: +info.pan.y || 0 } : { x: 0, y: 1 };
  F.cover.ang = F.cover.target = PI; F.closed = false; F.closing = false; F.ashes = false; F.bookFire = 0; F.bookVel.set(0, 0, 0); F.bookSpin = 0; F.poking = false; F.poker.held = true; holdPoker(false); F.ash.visible = false; F.viewBefore = 0; F.hooks.sfx && F.hooks.sfx('fireLevel', 0); F.book.grp.visible = true; F.book.grp.scale.setScalar(1);
  const r = info.ratio && info.ratio > .8 && info.ratio < 2 ? info.ratio : 1.47; BOOK.ph = BOOK.pw * r;
  for (const m of [F.book.left, F.book.right]) { m.geometry.dispose(); m.geometry = pageGeom(m === F.book.left ? -1 : 1); }
  const tg = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 32, 28), tb = tg.clone(); const uv = tb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  F.book.turnF.geometry.dispose(); F.book.turnB.geometry.dispose(); F.book.turnF.geometry = tg; F.book.turnB.geometry = tb;
  rebuildSeq(); sizeBook(); showSpread(spreadOf(info.page || 0));
  F.view.side = info.close ? sideFor(info.page || 0) : 0; F.touches.clear(); F.pinch = null;
  loadCover();
  F.canvas.style.display = 'block'; F.active = true; F.inset = { t: 0, b: 0, gt: 0, gb: 0 }; resize(); if (!info.pan) { F.pan.y = panLimits().y; aimCamera(true); }
  F.glide = null; stepCover(0); F.last = 0; F.checked = false; F.pace.stop();
  const go = F.opening = {}, start = () => { if (!F || !F.active || F.opening !== go) return; F.opening = null; F.last = 0; F.busyT = performance.now() + 500; F.pace.next(0); };
  if (info.wait) Promise.all([ready(), info.wait()]).then(start, start); else { setTimeout(start, 1500); ready().then(start, start); }
}
// build the shaders in the background, so nothing stalls while the room appears or the first page turns
function ready() { return F.renderer.compileAsync ? F.renderer.compileAsync(F.scene, F.camera) : Promise.resolve(); }
// get a room ready ahead of time, while nothing else is going on, so the first book opens straight into it
export async function warm(env) {
  if (!F || F.active) return;
  setEnv(env); await ready(); const seen = new Set();
  const all = []; F.scene.traverse(o => { for (const m of [].concat(o.material || [])) for (const k of ['map', 'bumpMap', 'emissiveMap', 'alphaMap']) { const t = m[k]; if (t && t.image && !seen.has(t)) { seen.add(t); all.push(t); } } });
  for (const t of all) { if (F.active) return; F.renderer.initTexture(t); await nap(30); }
}
export function close() {
  if (!F) return;
  if (F.burning && !F.burning.ash) pullOut();
  if (F.soaking) pullOutWater();
  // left the park while he had it: he gives it back, with whatever damage he's done
  if (F.fetch) { const had = F.fetch.phase !== 'air' && F.fetch.phase !== 'ground' && F.fetch.phase !== 'eaten'; F.fetch = null; F.dj = null; F.book.grp.scale.setScalar(1); if (had) saveChew(); }
  if (F.out) { F.out = null; if (F.env === 'yard') saveGoo(); else saveFlat(); }
  F.catPet = null; F.revenge = false;
  if (F.poker.held) holdPoker(false);
  if (F.ptr) clearTimeout(F.ptr.hold);
  for (const b of F.balls) { const fate = b.burn != null ? 'burned' : b.sog != null ? 'soggy' : null; if (fate) F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, fate); }
  clearBalls();
  if (F.rip) { const R = F.rip; if (R.phase === 'free' || R.phase === 'crumple' || R.phase === 'scrunch') F.hooks.onPageFate && F.hooks.onPageFate(R.leaf, 'crumpled'); for (const t of R.own) t.dispose(); F.active = false; endRip(); }
  dropVoid(); F.active = false; F.pace.stop(); F.canvas.style.display = 'none'; label(''); F.turn = null; F.ptr = null; F.touches.clear(); F.pinch = null; F.fly = null; F.lifting = null; F.toss = null; F.grounded = null;
}
export function setPage(p) { if (!F || !F.active || F.turn || F.closed || F.boom) return; stir(); p = clamp(p, F.first, F.num - 1); const k = spreadOf(p); if (k !== F.spread) showSpread(k); if (F.view.side && sideFor(p) !== F.view.side) { F.view.side = sideFor(p); aimCamera(); } F.page = p; }
export function refreshPages(pages) {
  if (F && F.active) stir();
  if (!F) return;
  for (const [k, v] of [...F.cache]) {
    if (pages && !pages.includes(k)) continue;
    const keep = v.tex || v.old; if (v.tex && v.old) v.old.dispose();
    if (keep) { const s = F.stale.get(k); if (s && s !== keep) s.dispose(); F.stale.set(k, keep); }
    F.cache.delete(k);
  }
  for (const m of F.mats) if (m.userData.p != null) setMat(m, m.userData.p);
  for (const [k, t] of [...F.stale]) if (!F.cache.has(k)) { t.dispose(); F.stale.delete(k); }
}
// something's about to change: full speed from the next frame
function stir() { F.busyT = performance.now() + 500; F.pace.poke(); }
// true when the picture isn't moving, apart from the scenery
export function still() { return !(F && F.active && F.wasBusy); }
export function _rest() { const r = F && restful(performance.now()); return F && { ms: r ? r[0] : 33, all: r ? r[1] : 33, kept: !!F.keptT, soft: F.soft || 1, strain: F.strain.level, on: F.pace.on }; }
export function _strain(n) { if (F) F.strain.level = n; }
export { stir as _stir };
export function setView(side) { if (!F) return; stir(); F.view.side = side; aimCamera(); reportPage(); }
export { turnPage };
export function state() { return F && { env: F.env, soaking: !!F.soaking, wet: F.wetL, crinkle: F.crinkle, rip: F.rip && { phase: F.rip.phase, k: F.rip.k, p: F.rip.p }, balls: F.balls.map(b => ({ p: b.p, sheet: !!b.sheet, held: b.held, sog: b.sog, moving: !!b.v, burn: b.burn, x: +b.m.position.x.toFixed(3), y: +b.m.position.y.toFixed(3), z: +b.m.position.z.toFixed(3) })), spread: F.spread, page: F.page, side: F.view.side, turning: !!F.turn, num: F.num, closed: F.closed, cover: F.cover.ang, burning: !!F.burning, burn: F.burnL, flying: !!F.fly || !!F.boom, boom: !!F.boom, transit: !!F.transit, ring: F.space ? F.space.f : null, line: F.line.on ? +F.line.y.toFixed(3) : null, tossing: !!F.toss, grounded: !!F.grounded, zoom: F.zoom, pan: F.pan, held: F.poker.held, ashes: F.ashes, first: F.first, eaten: !!F.eaten, chew: F.chewL, bites: F.bites ? F.bites.length : 0, slob: F.slobL, fetch: F.fetch && F.fetch.phase, out: F.out && F.out.phase, flat: F.flatL || 0, tracks: F.tracks ? F.tracks.length : 0, label: F.label.textContent, goo: F.gooL || 0, leafs: F.leafs ? F.leafs.length : 0, sash: F.yard ? +YD.open.toFixed(2) : 0, pet: F.catPet ? { breed: 'cat', joy: +F.cat.A.joy.toFixed(2) } : F.pet && { breed: F.pet.D.breed, phase: F.pet.phase, joy: +F.pet.joy.toFixed(2), bliss: !!F.pet.bliss }, dog: F.dog && { x: +F.dog.pos.x.toFixed(2), z: +F.dog.pos.z.toFixed(2), job: F.dj && F.dj.kind + ':' + F.dj.phase, mode: F.dog.ai.mode, chewMode: F.dj && F.dj.s && F.dj.s.mode, perk: F.dj && F.dj.perk > 0 } }; }
export function active() { return !!(F && F.active); }
// for tests: where a point on the book (in metres from the spine) shows on screen
export function _screen(lx, ly) { const g = F.book.grp; g.updateMatrixWorld(); const v = g.localToWorld(new THREE.Vector3(lx, ly, .003)).project(F.camera); const r = F.canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
export function _throw(vx = 0, vy = -2) { if (F && F.closed) throwBook(vx, vy); }
export function _poke(x, y, mode) { if (!F) return; const t = pokerTarget(x, y); if (t) F.poker.goal = t; F.poking = mode !== 'up'; }
export function _hold() { holdPoker(true); }
export function _burn(L) { if (F) F.burnL = L; }
export function _standScreen() { const v = F.poker.stand.localToWorld(new THREE.Vector3(0, .36, 0)).project(F.camera); const r = F.canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
export function _throwBall(vx = 0, vy = -2) { if (F) throwBall(vx, vy); }
export function _soak(L) { if (F) { F.wetL = L; F.crinkle = Math.max(F.crinkle, L); setWetLook(); } }
export function _close() { if (F) closeCover(); }
export function _whistle() { if (F) whistle(); }
export function _take() { if (F) takeBook(); }
export function _chew(L) { if (F) { F.chewL = L; } }
// how the place is lit: the garden's 'storm' | 'sunset' | 'night', the park's 'day' | 'sunset' | 'night' (not in the app yet)
export function _pet(b) { const D = F && F.dogs.find(d => d.breed === b); if (D) startPet(D); }
export function _dogScreen(b) { const D = F.dogs.find(d => d.breed === b), v = D.headPos(new THREE.Vector3()).project(F.camera), r = F.canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
export function _mood(m) { if (F) { F.mood = m; applyMood(); } }
export function _invite(b) { if (F && F.dogs) { const D = invite(b); return !!D; } }
export function _pack() { return F && F.dogs && { dogs: F.dogs.map(d => ({ breed: d.breed, mode: d.ai.mode, x: +d.pos.x.toFixed(2), z: +d.pos.z.toFixed(2), speed: +d.speed.toFixed(2) })), play: F.pack.play && F.pack.play.kind + F.pack.play.leg, lead: F.dog.breed, job: F.dj && F.dj.kind + ':' + F.dj.phase, label: F.label.textContent, chew: +F.chewL.toFixed(3) }; }
export function _dogTo(x, z) { if (F && F.dog) { F.dog.pos.set(x, 0, z); } }
export function _cam() { return F && { pos: F.camera.position.toArray().map(v => +v.toFixed(2)) }; }
export function _open() { if (F && F.closed) openCover(); }
export function _street() { return F && F.street && { cars: F.street.cars.map(c => ({ kind: c.kind, lane: c.lane, x: +c.x.toFixed(2), z: +c.z.toFixed(2), v: +c.v.toFixed(2), mode: c.mode, yaw: +c.yaw.toFixed(2) })), focus: F.focus && F.focus.toArray().map(v => +v.toFixed(2)), water: F.city.spouting() }; }
export function _spawn(l, k, x) { if (F && F.street) F.street.spawn(l, k, x); }
export function _road(x, z) { if (!F || F.env !== 'city') return; if (!F.closed) return false; F.out = { phase: 'air', t: 0, hits: 0, cars: 0 }; F.focus = new THREE.Vector3(x, 0, z); F.watch = 'street'; const { half, off } = bookSlab(), b = slab(new THREE.Vector3(x, 0, z), F.book.grp.quaternion, half, new THREE.Vector3(), new THREE.Vector3(1, 1, 1)); F.toss = { b, v: b.v, off, t: 0, inBox: false }; return true; }
export function _crashy(v) { if (F && F.street) F.street.crashy(v); }
export function _pick() { if (F) pickUpStreet(); }
export function _folk() { return F && F.folk && { walkers: F.folk.walkers.map(w => ({ mode: w.mode, x: +w.x.toFixed(2), z: +w.z.toFixed(2), far: w.far, hat: !!w.R.hatOff })), bikes: F.folk.bikes.map(b => ({ mode: b.mode, x: +b.x.toFixed(2), v: +b.v.toFixed(2) })) }; }
export function _add(what, x, i) { if (!F || !F.folk) return; return what === 'bike' ? !!F.folk.addBike(x, i) : !!F.folk.addWalker(i, x); }
export function _kind(v) { if (F) F.kind = v; }
export function _bookAt() { const v = bookMid().project(F.camera), r = F.canvas.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }
export function _mkball() { const b = makeBall(null, 3, [3, 4]); b.m.position.copy(handPos()); b.held = true; F.ballHeld = b; }
// the bay window: where everything is, and ways to set things up
export function _yard() { return F && F.yard && { pile: +F.yard.pile.k.toFixed(2), nb: { mode: F.nb.N.mode, tool: F.nb.N.tool, mad: F.nb.N.mad, x: +F.nb.N.x.toFixed(2), z: +F.nb.N.z.toFixed(2) }, cat: { mode: F.cat.A.mode, step: F.cat.A.step, x: +F.cat.A.pos.x.toFixed(2), z: +F.cat.A.pos.z.toFixed(2), joy: +F.cat.A.joy.toFixed(2) }, pumpkins: YD.pumpkins.map(p => !p.gone), loose: F.yard.loose(), basket: +F.yard.basket.k.toFixed(2), revenge: !!F.revenge }; }
export function _sash(k) { if (F && F.yard) slideSash(k); }
export function _mad(n) { if (F && F.nb) F.nb.N.mad = n; }
export function _goo(k, n = 0) { if (F) { F.gooL = k; for (let i = 0; i < n; i++) addLeafs(1); gooLook(); saveGoo(); } }
export function _sill() { if (F && F.env === 'yard' && F.closed && !F.out) putOnSill(); }
export function _look(a) { if (F) { F.camera.position.set(...a.slice(0, 3)); F.camera.lookAt(...a.slice(3)); F.renderer.render(F.scene, F.camera); return F.renderer.info.render.calls + ' draws, ' + F.renderer.info.render.triangles + ' triangles'; } }
export function _at(x, y, z) { const v = new THREE.Vector3(x, y, z).project(F.camera), r = F.canvas.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }
export function _catAt() { const v = F.cat.headPos(); return _at(v.x, v.y, v.z); }
