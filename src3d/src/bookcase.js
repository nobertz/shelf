// The bookcase (v48), built from separate boards so it can come apart (quake.js), the wall behind it, and the three
// things that stand on top.
import * as THREE from 'three';
import { GREEN, WALNUT, CREAM, BRASS, woodMat, floorMat, paint, plank, merge, wainscot, washMat } from './room.js';
import { glowMap } from './foliage.js';

export const LIP = .165;        // height of a shelf's front edge, where the progress marks go
let M;
export function mats() {
  if (M) return M;
  const inside = paint(0x52695d, .95);
  return (M = { wood: woodMat(WALNUT, .5), inside, wall: paint(GREEN), fresh: paint(0x4c6a5b), trim: paint(0x46604f, .7), floor: floorMat(4, 5), rug: new THREE.MeshStandardMaterial({ color: 0xd6c8ac, roughness: 1 }), rugEdge: new THREE.MeshStandardMaterial({ color: 0x6b8172, roughness: 1 }) });
}
// a warm wash down the back of each shelf, as if there were a strip light under the one above
let _strip; function stripTex() {
  if (_strip) return _strip; const N = 64, d = new Uint8Array(N * 4); for (let y = 0; y < N; y++) { const k = y / (N - 1), v = 255 * Math.pow(k, 2.2); d.set([v, v, v, 255], y * 4); }
  _strip = new THREE.DataTexture(d, 1, N, THREE.RGBAFormat); _strip.magFilter = _strip.minFilter = THREE.LinearFilter; _strip.wrapT = THREE.RepeatWrapping; _strip.needsUpdate = true; return _strip;
}
// c: {W, D, P, PLANK, SIDE, rows}. Its top shelf's ceiling is at y = 0. Every board is {mesh, half, at}
export function boards(c) {
  const { W, D, P, PLANK, SIDE, rows } = c, m = mats(), bottom = -rows * P, out = [], H = rows * P;
  const piece = (kind, geo, w, h, d, x, y, z, mat = m.wood) => { const mesh = new THREE.Mesh(geo, mat); mesh.position.set(x, y, z); mesh.castShadow = kind !== 'back'; mesh.receiveShadow = true; out.push({ kind, mesh, half: new THREE.Vector3(w / 2, h / 2, d / 2), at: new THREE.Vector3(x, y, z) }); return mesh; };
  for (const s of [-1, 1]) piece('post', plank(SIDE, H + .3, D + .1, 'y', 0, 0, 0, .018), SIDE, H + .3, D + .1, s * (W / 2 + SIDE / 2), bottom / 2 + .02, .03);
  for (let r = 0; r <= rows; r++) piece('shelf', merge([plank(W, PLANK, D - .02, 'x', 0, 0, -.01, .006), plank(W, LIP, .04, 'x', 0, -(LIP - PLANK) / 2, D / 2 + .005, .01)]), W, PLANK, D, 0, -r * P - PLANK / 2, 0);
  const cw = W + SIDE * 2; piece('crown', merge([plank(cw + .04, .2, D + .16, 'x', 0, -.07, 0), plank(cw + .16, .06, D + .24, 'x', 0, .05, .01, .02)]), cw + .16, .26, D + .24, 0, .172, .05);
  piece('plinth', plank(cw + .05, .26, D + .14, 'x'), cw + .05, .26, D + .14, 0, bottom - .2, .04);
  for (let k = 0; k < 3; k++) { const w = W / 3 + .006, g = new THREE.BoxGeometry(w, H + .1, .03), x = (k - 1) * W / 3; piece('back', g, w, H + .1, .03, x, bottom / 2, -D / 2 - .02, m.inside); }
  for (const b of out) if (b.kind === 'back') { // each bay glows a little from the top
    const g = new THREE.PlaneGeometry(W / 3 + .006, H), t = stripTex().clone(); t.repeat.set(1, rows); t.needsUpdate = true;
    const q = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, color: 0x2e2414, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); q.position.z = .0165; b.mesh.add(q);
  }
  return out;
}
// the wall and floor. These stay put whatever happens to the bookcase
export function surroundings(c, floorY) {
  const { W, D, SIDE } = c, m = mats(), G = new THREE.Group(), z = -D / 2 - .06, top = 9, w = W + 14, add = (g, mt, x, y, zz) => { const q = new THREE.Mesh(g, mt); q.position.set(x, y, zz); q.receiveShadow = true; G.add(q); return q; };
  add(new THREE.PlaneGeometry(w, top - floorY), m.wall, 0, (top + floorY) / 2, z);
  // (the bookcase is built in: the panelling stops either side of it, and the wall behind never got much sun)
  const gap = W / 2 + SIDE + .05; for (const s of [-1, 1]) add(wainscot(s < 0 ? -w / 2 : gap, s < 0 ? -gap : w / 2, floorY, 2.1, z, 4, 2.2), m.trim, 0, 0, 0);
  add(new THREE.PlaneGeometry(gap * 2, .3 - floorY), m.fresh, 0, (.3 + floorY) / 2, z + .003);
  const wash = add(new THREE.PlaneGeometry(W + 5, 9), washMat(0xffc88a, .3, true), 0, .4, z + .004); wash.receiveShadow = false;
  const fl = add(new THREE.PlaneGeometry(w, 24), m.floor, 0, floorY, z + 12); fl.rotation.x = -Math.PI / 2;
  const rug = add(new THREE.PlaneGeometry(4.6, 3), m.rug, 0, floorY + .006, 3.4); rug.rotation.x = -Math.PI / 2;
  const f = .07, E = []; for (const s of [-1, 1]) { const a = new THREE.PlaneGeometry(4.2, f); a.translate(0, s * 1.3, 0); const b = new THREE.PlaneGeometry(f, 2.6 + f); b.translate(s * 2.1, 0, 0); E.push(a, b); }
  const e = add(merge(E), m.rugEdge, 0, floorY + .01, 3.4); e.rotation.x = -Math.PI / 2;
  return G;
}

/* ---------------- on top ---------------- */
let _globe; function globeTex() {
  if (_globe) return _globe; const w = 512, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#7fa3a0'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1; for (let x = 0; x <= w; x += w / 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += h / 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // rough continents, lon/lat
  const L = [[[-168, 66], [-125, 70], [-95, 72], [-80, 66], [-62, 58], [-66, 45], [-80, 32], [-82, 26], [-97, 27], [-97, 18], [-84, 10], [-105, 20], [-118, 33], [-125, 48], [-150, 60]], [[-80, 9], [-60, 9], [-36, -6], [-40, -22], [-58, -38], [-68, -54], [-74, -45], [-70, -18], [-81, -4]], [[-10, 36], [-9, 44], [3, 51], [10, 58], [28, 70], [60, 70], [105, 77], [140, 72], [178, 68], [160, 60], [140, 52], [128, 38], [120, 30], [108, 18], [104, 2], [98, 14], [88, 22], [78, 8], [70, 22], [56, 26], [44, 13], [34, 30], [28, 38], [15, 40]], [[-16, 14], [-6, 35], [11, 37], [32, 31], [43, 12], [51, 11], [40, -8], [34, -26], [20, -35], [12, -16], [9, 4], [-8, 4]], [[114, -22], [122, -17], [136, -12], [143, -11], [153, -27], [147, -39], [131, -32], [116, -35]], [[-52, 60], [-22, 70], [-20, 82], [-58, 82], [-66, 76]]];
  g.fillStyle = '#d9c38f'; g.strokeStyle = 'rgba(90,70,40,.45)'; g.lineWidth = 1.5; for (const p of L) { g.beginPath(); p.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo']((a + 180) / 360 * w, (90 - b) / 180 * h)); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = '#efe6d2'; g.fillRect(0, h * .93, w, h * .07);
  _globe = new THREE.CanvasTexture(c); _globe.colorSpace = THREE.SRGBColorSpace; return _globe;
}
const lathe = (pts, n = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n);
// each one: {kind, grp, half (its size), shape, x, mass}. The group's origin is the middle of the thing
export function toppers(y) {
  const brass = new THREE.MeshStandardMaterial({ color: BRASS, metalness: .55, roughness: .36 }), wood = mats().wood, list = [];
  const make = (kind, x, w, h, shape, mass, build) => { const grp = new THREE.Group(), body = new THREE.Group(); body.position.y = -h / 2; grp.add(body); build(body, (g, m, X = 0, Y = 0, Z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(X, Y, Z); q.castShadow = q.receiveShadow = true; body.add(q); return q; }); grp.position.set(x, y + h / 2, .08); grp.traverse(o => { o.userData.top = kind; }); list.push({ kind, grp, x, y: y + h / 2, z: .08, half: new THREE.Vector3(w / 2, h / 2, w / 2), shape, mass }); };
  make('globe', -1.02, .5, .66, 'ball', 1.2, (b, add) => {
    add(lathe([[0, 0], [.17, 0], [.17, .02], [.1, .045], [.03, .07], [.02, .12]]), wood);
    const tilt = new THREE.Group(); tilt.position.y = .39; tilt.rotation.z = -.4; b.add(tilt);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.225, 40, 28), new THREE.MeshStandardMaterial({ map: globeTex(), roughness: .5 })); ball.castShadow = true; ball.rotation.y = 2.6; tilt.add(ball); b.userData.ball = ball;
    const arc = new THREE.Mesh(new THREE.TorusGeometry(.252, .011, 10, 40, Math.PI), brass); arc.rotation.z = -Math.PI / 2; arc.castShadow = true; tilt.add(arc);
  });
  make('cup', .12, .3, .5, 'box', .9, (b, add) => {
    add(plank(.24, .11, .24, 'x', 0, .055, 0, .01), wood); add(new THREE.PlaneGeometry(.13, .045), brass, 0, .056, .1215);
    add(lathe([[0, .11], [.075, .11], [.07, .125], [.022, .15], [.018, .19], [.03, .205], [.09, .25], [.125, .33], [.13, .44], [.137, .45], [.12, .45], [.115, .34], [.02, .25], [0, .25]]), brass);
    for (const s of [-1, 1]) { const h = add(new THREE.TorusGeometry(.062, .0095, 8, 24, Math.PI * 1.15), brass, s * .122, .36, 0); h.rotation.z = s > 0 ? -Math.PI * .58 : Math.PI * .43; }
  });
  make('vase', 1.08, .34, .6, 'box', .8, (b, add) => {
    add(lathe([[0, 0], [.09, 0], [.1, .01], [.15, .1], [.17, .2], [.155, .31], [.09, .41], [.058, .47], [.055, .53], [.08, .585], [.085, .6], [.07, .595], [.04, .53], [.04, .4]], 48), new THREE.MeshStandardMaterial({ color: 0xe9e1d0, roughness: .32 }));
    const ring = new THREE.MeshStandardMaterial({ color: 0x4f7188, roughness: .35 }); for (const [r, Y] of [[.1715, .2], [.163, .27], [.161, .13]]) { const t = add(new THREE.TorusGeometry(r, .0055, 6, 48), ring, 0, Y, 0); t.rotation.x = Math.PI / 2; }
  });
  return list;
}

/* ---------------- progress marks ---------------- */
// Printed straight onto the shelf's edge: a thin bar and a number while you're reading, a word otherwise. No plaque.
export function markTex(text, kind) {
  const w = 384, h = 72, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), F = '-apple-system, "SF Pro Text", Helvetica, sans-serif', y = h / 2;
  g.textBaseline = 'middle'; g.textAlign = 'left'; const ink = '#fbf0d9', gold = '#ffd27a';
  if (kind === 'prog') {
    const pct = parseInt(text, 10) || 0, bw = 172, gap = 18; g.font = `600 40px ${F}`; const tw = g.measureText(text).width, x = (w - bw - gap - tw) / 2;
    g.fillStyle = 'rgba(20,10,4,.55)'; g.beginPath(); g.roundRect(x, y - 6, bw, 12, 6); g.fill(); g.fillStyle = gold; g.beginPath(); g.roundRect(x, y - 6, Math.max(12, bw * pct / 100), 12, 6); g.fill();
    g.fillStyle = ink; g.fillText(text, x + bw + gap, y + 2);
  } else {
    const done = kind === 'done', t = done ? 'Finished' : text; g.font = `600 38px ${F}`; const tw = g.measureText(t).width, s = done ? 26 : 14, x = (w - tw - s - 14) / 2;
    if (done) { g.strokeStyle = gold; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x + 2, y + 1); g.lineTo(x + 10, y + 9); g.lineTo(x + 25, y - 9); g.stroke(); } else { g.fillStyle = gold; g.beginPath(); g.arc(x + 7, y, 7, 0, 7); g.fill(); }
    g.fillStyle = ink; g.globalAlpha = done ? .8 : 1; g.fillText(t, x + s + 14, y + 2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
