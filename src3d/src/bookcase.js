// The bookcase: carved mahogany with fluted pilasters, candle sconces and a dentil cornice, built from separate boards so
// it can come apart (quake.js), the panelled wall behind it, and the old things that stand on top.
import * as THREE from 'three';
import { MAHOGANY, DARK, PANEL, BRASS, woodMat, follow, archPath, brassMat, cloth, plank, merge, around, straight, panelling, lathe, PROFILE, sconce, beamMat, rugTex } from './room.js';

export const LIP = .165;        // height of a shelf's front edge, where the progress marks go
export const WALL_Z = -.54;     // the wall behind it, which Home and the Desk share
export const TOP = .4;          // from the top shelf's ceiling to the top of the cornice
let M;
export function mats() {
  if (M) return M;
  return (M = { wood: woodMat(MAHOGANY, .4, .6), inside: Object.assign(woodMat(0x80502f, .7, 0), { bumpMap: null }), wall: woodMat(0x36221a, .62, 0), rug: new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 1 }) });
}
// the shade inside each bay: dark in the corners and under the shelf above
function shadeMat(rows, w, x) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { n: { value: rows }, w: { value: w }, x: { value: x } }, vertexShader: 'varying vec2 u; varying float X; void main(){ u = uv; X = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 u; varying float X; uniform float n, w, x; void main(){ float v = fract(u.y * n), e = w * .5 - abs(X + x); float a = .62 * smoothstep(.5, 1., v) + .3 * smoothstep(.16, 0., v) + .6 * smoothstep(.42, 0., e); gl_FragColor = vec4(.02, .008, .003, min(.88, a)); }' });
}
// a pilaster: a plain post behind, and on its face three flutes between a foot and a capital
function pilaster(w, y0, y1, d) {
  const h = y1 - y0, L = [plank(w, h, d, 'y', 0, (y0 + y1) / 2, 0, .008)], f = d / 2, cap = .24, foot = .2, a = y0 + foot, b = y1 - cap, n = 3, fw = (w - .03) / n, pr = [[-w / 2, 0, 1], [-w / 2, .018, 1], [-w / 2 + .012, .018, 1]];
  for (let i = 0; i < n; i++) { const c = -w / 2 + .015 + (i + .5) * fw, r = fw * .38; for (let k = 0; k <= 6; k++) { const t = Math.PI * k / 6; pr.push([c - Math.cos(t) * r, .018 - Math.sin(t) * r * .8, k === 0 || k === 6 ? 1 : 0]); } }
  pr.push([w / 2 - .012, .018, 1], [w / 2, .018, 1], [w / 2, 0]);
  const pos = [], idx = []; for (let i = 0; i < pr.length - 1; i++) { const A = pr[i], B = pr[i + 1], o = pos.length / 3; pos.push(A[0], b, f + A[1], A[0], a, f + A[1], B[0], b, f + B[1], B[0], a, f + B[1]); idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const uv = new Float32Array(pos.length / 3 * 2); for (let i = 0; i < pos.length / 3; i++) { uv[i * 2] = pos[i * 3 + 1] * .25; uv[i * 2 + 1] = pos[i * 3] * .5 + .3; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); L.push(g);
  const ring = (y, o, t) => L.push(plank(w + o * 2, t, d + o * 2, 'x', 0, y, 0, t * .45)); ring(a - .015, .03, .035); ring(a - .06, .02, .05); L.push(plank(w + .03, foot - .08, d + .04, 'y', 0, y0 + (foot - .08) / 2, 0, .006));
  ring(b + .015, .026, .03); L.push(plank(w + .012, cap - .09, d + .03, 'y', 0, b + .03 + (cap - .09) / 2, 0, .006)); ring(y1 - .045, .03, .03); ring(y1 - .014, .045, .034);
  // a carved rosette on the capital
  const ry = b + .03 + (cap - .09) / 2, rz = f + .016; for (let i = 0; i < 8; i++) { const q = i / 8 * Math.PI * 2, s = new THREE.SphereGeometry(1, 8, 6); s.scale(.0125, .022, .011); s.rotateZ(-q); s.translate(Math.sin(q) * .028, ry + Math.cos(q) * .028, rz); L.push(s); } const c = new THREE.SphereGeometry(.014, 10, 8); c.translate(0, ry, rz + .005); L.push(c);
  return merge(L);
}
const lipProfile = [[0, 0, 1], [.012, 0, 1], [.022, .006], [.026, .014], [.022, .023], [.012, .028, 1], [.012, .136, 1], [.024, .139], [.031, .148], [.03, .157], [.022, LIP, 1], [0, LIP]];
// c: {W, D, P, PLANK, SIDE, rows}. Its top shelf's ceiling is at y = 0. Every board is {kind, mesh, half, at}
export function boards(c) {
  const { W, D, P, PLANK, SIDE, rows } = c, m = mats(), bottom = -rows * P, out = [], H = rows * P, cw = W + SIDE * 2;
  const piece = (kind, geo, w, h, d, x, y, z, mat = m.wood) => { const mesh = geo.isMesh ? geo : new THREE.Mesh(geo, mat); mesh.position.set(x, y, z); mesh.castShadow = kind !== 'back'; mesh.receiveShadow = true; out.push({ kind, mesh, half: new THREE.Vector3(w / 2, h / 2, d / 2), at: new THREE.Vector3(x, y, z) }); return mesh; };
  const py = (bottom - .05 + .03) / 2, ph = H + .08; for (const s of [-1, 1]) piece('post', pilaster(SIDE, -ph / 2, ph / 2, D + .1), SIDE, ph, D + .1, s * (W / 2 + SIDE / 2), py, .02);
  for (let r = 0; r <= rows; r++) piece('shelf', merge([plank(W, PLANK, D - .02, 'x', 0, 0, -.01, .006), straight(lipProfile, -W / 2, W / 2, PLANK / 2 - LIP, D / 2 - .012)]), W, PLANK, D, 0, -r * P - PLANK / 2, 0);
  // frieze, dentils, cornice
  const L = [plank(cw + .02, .24, D + .12, 'x', 0, .1, 0, .006), around(PROFILE.cornice(.82), cw + .02, D + .12, .203), plank(cw + .24, .012, D + .34, 'x', 0, TOP - .008, 0, .004)], n = Math.round(cw / .085);
  for (let i = 0; i < n; i++) L.push(plank(.046, .05, .04, 'y', -cw / 2 + (i + .5) * cw / n, .185, D / 2 + .075, .005)); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) L.push(plank(.04, .05, .046, 'y', s * (cw / 2 + .022), .185, D / 2 - .02 - i * .085, .005));
  L.push(plank(cw + .05, .022, D + .15, 'x', 0, .012, 0, .009), plank(cw + .034, .012, D + .134, 'x', 0, .135, 0, .005));
  // a carved swag either side of a cartouche
  const cz = D / 2 + .062, ball = (x, y, z, a, b, d) => { const s = new THREE.SphereGeometry(1, 12, 8); s.scale(a, b, d); s.translate(x, y, z); L.push(s); };
  ball(0, .075, cz, .085, .046, .02); ball(0, .075, cz + .008, .062, .031, .022); for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { const t = i / 12, x = s * (.12 + t * .62); ball(x, .098 - Math.sin(t * Math.PI) * .045, cz - .002, .024 - .008 * Math.abs(t - .5), .013 + .008 * Math.sin(t * Math.PI), .012); }
  piece('crown', merge(L.map(g => { g.translate(0, -TOP / 2, 0); return g; })), cw + .3, TOP, D + .4, 0, TOP / 2, 0);
  piece('plinth', merge([plank(cw + .04, .28, D + .13, 'x', 0, 0, 0, .006), around(PROFILE.base(.95), cw + .04, D + .13, -.14)]), cw + .16, .28, D + .24, 0, bottom - .19, .03);
  for (let k = 0; k < 3; k++) {
    const w = W / 3 + .002, x = (k - 1) * W / 3, S = []; for (let i = 0; i < 4; i++) S.push(plank(w / 4 - .001, H + .1, .03, 'y', (i - 1.5) * w / 4, 0, 0, .009)); const b = piece('back', merge(S), w, H + .1, .03, x, bottom / 2, -D / 2 - .02, m.inside);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, H), shadeMat(rows, W, x)); q.position.z = .017; b.add(q); b.renderOrder = 2;
  }
  return out;
}
// the wall and floor. These stay put whatever happens to the bookcase
export function surroundings(c, floorY, top, glow, lights) {
  const { W, D } = c, m = mats(), G = new THREE.Group(), z = WALL_Z, w = W + 8, add = (g, mt, x, y, zz) => { const q = new THREE.Mesh(g, mt); q.position.set(x, y, zz); q.receiveShadow = true; q.renderOrder = 3;   /* drawn after the bookcase, so the part it hides costs nothing */ G.add(q); return q; };
  const tiers = [[floorY + .42, floorY + 1.75]]; for (let y = floorY + 2.12; y < top - 1.5; y += 2.72) tiers.push([y, Math.min(top - 1, y + 2.5)]);
  add(merge([panelling(-w / 2, w / 2, floorY, top, z, 8, tiers, 2), straight(PROFILE.base(1.7), -w / 2, w / 2, floorY, z), straight([[0, 0, 1], [.05, .01], [.08, .04], [.05, .07, 1], [.11, .08], [.12, .11], [.1, .14, 1], [0, .14]], -w / 2, w / 2, floorY + 1.84, z)]), m.wall, 0, 0, 0);
  for (const [x, r, k] of [[-1.1, .5, .035], [.5, .45, .025]]) { const b = add(new THREE.PlaneGeometry(1.1, 7), beamMat(0xffc27a, k * 1.5), x, .6, z + .5 + x * .1); b.rotation.z = -r; b.receiveShadow = false; }
  const rug = add(new THREE.CircleGeometry(2.05, 72), m.rug, 0, floorY + .006, 3.1); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.12, 1, 1);
  // candles on the wall, either side of the bookcase
  for (let y = -1.1; y > floorY + 1.6; y -= c.P * 3.5) for (const s of [-1, 1]) {   // (Dec 28: fewer and further apart, the user asked)
    const q = sconce(lights, glow, 1.45); q.position.set(s * (W / 2 + c.SIDE + .25), y, z + .03); q.renderOrder = 3; G.add(q); }
  return G;
}

/* ---------------- on top ---------------- */
// an old sepia globe: parchment seas, inked coasts, foxing round the edges
let _globe; function globeTex() {
  if (_globe) return _globe; const w = 1024, h = 512, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#b98a4c'; g.fillRect(0, 0, w, h); let sd = 5; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '70,38,12' : '232,196,128'},${.03 + r() * .05})`; g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 60, 6 + r() * 30, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(66,34,12,.35)'; g.lineWidth = 1.2; for (let x = 0; x <= w; x += w / 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += h / 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const L = [[[-168, 66], [-150, 71], [-125, 70], [-95, 72], [-80, 66], [-75, 60], [-62, 58], [-56, 51], [-66, 45], [-70, 42], [-76, 35], [-80, 32], [-80, 25], [-84, 30], [-97, 27], [-97, 18], [-88, 21], [-84, 10], [-95, 16], [-105, 20], [-112, 30], [-118, 33], [-124, 41], [-125, 48], [-135, 58], [-150, 60]], [[-80, 9], [-72, 12], [-60, 9], [-50, 1], [-36, -6], [-39, -15], [-40, -22], [-49, -28], [-58, -38], [-65, -42], [-68, -54], [-74, -45], [-72, -30], [-70, -18], [-77, -12], [-81, -4]], [[-10, 36], [-9, 44], [-1, 46], [3, 51], [10, 58], [6, 62], [14, 68], [28, 70], [44, 67], [60, 70], [80, 73], [105, 77], [140, 72], [178, 68], [163, 60], [156, 52], [140, 58], [140, 48], [128, 38], [120, 38], [121, 30], [108, 21], [109, 12], [104, 2], [98, 14], [92, 22], [86, 20], [80, 14], [77, 8], [72, 20], [66, 25], [56, 26], [56, 18], [44, 13], [38, 22], [34, 30], [36, 36], [28, 38], [23, 37], [15, 40], [8, 44], [0, 39]], [[-16, 14], [-16, 24], [-6, 35], [11, 37], [20, 32], [32, 31], [37, 20], [43, 12], [51, 11], [42, -2], [40, -14], [34, -26], [27, -34], [20, -35], [14, -24], [12, -16], [9, -2], [9, 4], [-8, 4]], [[114, -22], [122, -17], [130, -12], [136, -12], [141, -17], [143, -11], [148, -20], [153, -27], [150, -37], [141, -38], [131, -32], [116, -35]], [[-52, 60], [-42, 62], [-22, 70], [-20, 82], [-58, 82], [-66, 76], [-55, 70]], [[44, -13], [50, -16], [47, -25], [44, -22]], [[130, 32], [140, 36], [142, 44], [138, 38]], [[-5, 50], [1, 52], [-3, 58], [-6, 55]]];
  for (const p of L) { g.beginPath(); p.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo']((a + 180) / 360 * w, (90 - b) / 180 * h)); g.closePath(); g.fillStyle = '#7d4a22'; g.fill(); g.strokeStyle = 'rgba(44,20,6,.85)'; g.lineWidth = 2.4; g.stroke(); g.strokeStyle = 'rgba(66,34,12,.28)'; g.lineWidth = 7; g.stroke(); }
  _globe = new THREE.CanvasTexture(c); _globe.colorSpace = THREE.SRGBColorSpace; _globe.anisotropy = 4; return _globe;
}
// the glass under the dial: near black, with a gilt border down each side
let _door; function doorTex() {
  if (_door) return _door; const w = 256, h = 422, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#12100f'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#c79a4a';
  for (const x of [12, w - 12 - 26]) { g.lineWidth = 2.5; g.strokeRect(x, h * .42, 26, h * .5); for (let i = 0; i < 9; i++) { const y = h * .42 + (i + .5) * h * .5 / 9; g.save(); g.translate(x + 13, y); g.rotate(Math.PI / 4); g.fillRect(-6, -6, 12, 12); g.restore(); g.beginPath(); g.arc(x + 13, y + h * .5 / 18, 2.4, 0, 7); g.fill(); } }
  g.fillStyle = '#d8c79c'; g.fillRect(12, h * .93, w - 24, 18); _door = new THREE.CanvasTexture(c); _door.colorSpace = THREE.SRGBColorSpace; return _door;
}
// a white dial with Roman numerals
let _dial; function clockFace() {
  if (_dial) return _dial; const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), R = N / 2; g.fillStyle = '#f3ede0'; g.fillRect(0, 0, N, N); g.translate(R, R); g.strokeStyle = g.fillStyle = '#23150b';
  g.lineWidth = 3; for (const q of [.95, .87]) { g.beginPath(); g.arc(0, 0, R * q, 0, 7); g.stroke(); } for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * Math.PI * 2); g.lineWidth = i % 5 ? 3 : 8; g.beginPath(); g.moveTo(0, -R * .87); g.lineTo(0, -R * .95); g.stroke(); g.restore(); }
  g.font = '700 74px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { g.save(); g.rotate(i / 12 * Math.PI * 2); g.fillText(t, 0, -R * .7); g.restore(); });
  _dial = new THREE.CanvasTexture(c); _dial.colorSpace = THREE.SRGBColorSpace; _dial.anisotropy = 4; return _dial;
}
export function tellTime(list, t = 0) { for (const q of list) { const p = q.grp.children[0].userData.pendulum; if (p) p.rotation.z = q.body ? p.rotation.z * .97 : Math.sin(t * 3.6) * .2; }
  const h = list.map(t => t.grp.children[0].userData.hands).find(Boolean); if (!h) return false; const d = new Date(), m = d.getMinutes(); if (h.m === m) return false; h.m = m; h[1].rotation.z = -m / 60 * Math.PI * 2; h[0].rotation.z = -((d.getHours() % 12) + m / 60) / 12 * Math.PI * 2; return true; }
// the leaves, as one mesh. Each is a stalk that opens into a long blade, folded a little along the middle, arching over at the tip
function leaves() {
  let sd = 11; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647, pos = [], col = [], idx = [], N = 14, dark = new THREE.Color(0x1d4a22), light = new THREE.Color(0x4f8a3a), rib = new THREE.Color(0x8fb765), c = new THREE.Color();
  for (let i = 0; i < 34; i++) {   // (Dec 28: bigger and fuller, the user asked)
    const a = i * 2.399963 + r() * .5, k = i / 33, len = .4 + (1 - k) * .16 + r() * .07, wide = .04 + r() * .014, out = .12 + k * .75 + r() * .12, bend = .55 + k * .8 + r() * .35, tone = r(), ca = Math.cos(a), sa = Math.sin(a) * .82, o = pos.length / 3;   // (a little flatter from front to back: it stands near the wall)
    let x = .02 + r() * .035, y = 0; for (let j = 0; j <= N; j++) {
      const t = j / N, th = out * .55 + bend * t * t * 1.25, w = t < .22 ? .0045 + .004 * t : wide * Math.pow(Math.sin(Math.min(1, (t - .2) / .8) * Math.PI), .72) + .002 * (1 - t), dip = w * .34;
      for (const e of [-1, 0, 1]) { const px = x + (e ? Math.cos(th) * -dip : 0), py = y + (e ? Math.sin(th) * dip : 0); pos.push(px * ca - e * w * sa, py, px * sa + e * w * ca); c.copy(dark).lerp(light, .18 + tone * .5 + (e ? .12 : 0) + t * .15); if (!e) c.lerp(rib, .55); if (t > .93) c.lerp(new THREE.Color(0x8a7a3a), .35); col.push(c.r, c.g, c.b); }
      x += Math.sin(th) * len / N; y += Math.cos(th) * len / N; if (j < N) for (const e of [0, 1]) { const p = o + j * 3 + e; idx.push(p, p + 3, p + 1, p + 1, p + 3, p + 4); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// each one: {kind, snd, grp, half (its size), shape, x, mass, breaks?}. The group's origin is the middle of the thing
export function toppers(y) {
  const brass = brassMat(), wood = mats().wood, list = [];
  const make = (kind, x, y0, w, h, d, o, build) => { const K = o.k || 1.2; y0 *= K; w *= K; h *= K; d *= K; const grp = new THREE.Group(), body = new THREE.Group(); body.position.y = -h / 2; body.scale.setScalar(K); grp.add(body); build(body, (g, m, X = 0, Y = 0, Z = 0) => { const q = g.isObject3D ? g : new THREE.Mesh(g, m); q.position.set(X, Y, Z); q.traverse(e => { if (e.isMesh) e.castShadow = e.receiveShadow = true; }); body.add(q); return q; }); grp.position.set(x, y + y0 + h / 2, .08); list.push({ kind, grp, x, y: y + y0 + h / 2, z: .08, half: new THREE.Vector3(w / 2, h / 2, d / 2), shape: 'box', ...o }); };
  make('globe', -.92, 0, .5, .68, .5, { shape: 'ball', mass: 1.2, snd: 'thump' }, (b, add) => {
    add(lathe([[0, 0], [.17, 0], [.176, .012], [.17, .028], [.13, .036], [.12, .05], [.05, .062], [.03, .085], [.045, .11], [.03, .135], [.022, .15], [0, .15]]), wood);
    const tilt = new THREE.Group(); tilt.position.y = .405; tilt.rotation.z = -.4; b.add(tilt);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.222, 48, 32), new THREE.MeshStandardMaterial({ map: globeTex(), roughness: .38, envMap: brass.envMap, envMapIntensity: .5 })); ball.castShadow = true; ball.rotation.y = -1.75; tilt.add(ball); b.userData.ball = ball;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.248, .0095, 10, 64), brass); ring.scale.z = 1.8; ring.castShadow = true; tilt.add(ring); for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.017, 12, 8), brass); k.position.y = s * .255; tilt.add(k); }
  });
  // a parlour palm's old rival, the aspidistra: broad dark leaves arching out of a glazed pot with a gilt rim
  make('plant', -.03, 0, .56, .74, .46, { shape: 'pot', mass: 1.6, snd: 'thump', k: 1.72, breaks: 'pot' }, (b, add) => {
    const glaze = new THREE.MeshStandardMaterial({ color: 0xd9ccb0, roughness: .28, envMap: brass.envMap, envMapIntensity: .55 }), soil = new THREE.MeshStandardMaterial({ color: 0x24160c, roughness: 1 });
    // (the pot can break: `pot` is what goes, `clump` is the root ball and soil left behind with the leaves; quake.js `smash`)
    const pot = [add(lathe([[0, 0], [.088, 0], [.092, .006], [.088, .014], [.078, .02], [.082, .034], [.104, .075], [.118, .12], [.121, .155], [.116, .178], [.106, .19]], 48), glaze),
      add(lathe([[.106, .188], [.119, .189], [.127, .196], [.127, .207], [.119, .213], [.108, .212], [.104, .2], [.103, .18]], 48), brass)]; for (const [r, y] of [[.1185, .115], [.0815, .029]]) { const q = add(new THREE.TorusGeometry(r, .0032, 8, 56), brass, 0, y, 0); q.rotation.x = Math.PI / 2; pot.push(q); }
    const s = add(new THREE.CircleGeometry(.105, 32), soil, 0, .186, 0); s.rotation.x = -Math.PI / 2; pot.push(s);
    const clump = add(new THREE.IcosahedronGeometry(.1, 2), soil, 0, .135, 0); clump.scale.set(1, .78, 1); clump.visible = false; { const P = clump.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const k = 1 + .14 * Math.sin(P.getX(i) * 61 + P.getZ(i) * 37) * Math.cos(P.getY(i) * 53); P.setXYZ(i, P.getX(i) * k, P.getY(i) * k, P.getZ(i) * k); } clump.geometry.computeVertexNormals(); }
    b.userData.pot = pot; b.userData.clump = clump; b.userData.glaze = glaze; b.userData.soil = soil;
    const lv = new THREE.Group(); lv.position.y = .18; b.add(lv); b.userData.leaves = lv; const m = new THREE.Mesh(leaves(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, side: THREE.DoubleSide, envMap: brass.envMap, envMapIntensity: .25 })); m.castShadow = m.receiveShadow = true; lv.add(m);
  });
  // an old carved mantel clock: turned columns, finials, an arched glass door with a pendulum swinging behind it. It tells the real time
  make('clock', .9, 0, .52, .77, .26, { mass: 1.4, snd: 'clang', breaks: true, k: 1.38 }, (b, add) => {
    const oak = woodMat(0xb27442, .4, .55), L = [], f = .085, turn = (pts, x, y, z, n = 16) => L.push(lathe(pts, n).translate(x, y, z));
    // stepped foot, and the case with its low arch
    L.push(plank(.52, .036, .26, 'x', 0, .018, 0, .007), plank(.48, .028, .235, 'x', 0, .05, 0, .008), plank(.445, .024, .215, 'x', 0, .076, 0, .009));
    const s = new THREE.Shape(); s.moveTo(-.17, .085); s.lineTo(.17, .085); s.lineTo(.17, .52); s.absellipse(0, .52, .17, .085, 0, Math.PI, false); s.lineTo(-.17, .085);
    const door = new THREE.Path(); door.moveTo(-.108, .135); door.lineTo(-.108, .385); door.absarc(0, .385, .108, Math.PI, 0, true); door.lineTo(.108, .135); door.lineTo(-.108, .135); s.holes.push(door);
    const g = new THREE.ExtrudeGeometry(s, { depth: f * 2, bevelEnabled: false, curveSegments: 36 }); g.translate(0, 0, -f); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * .3, u.getX(i) * .6 + .2); L.push(g);
    const top = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI; top.push([Math.cos(a) * .17, .52 + Math.sin(a) * .085, Math.cos(a) * .5, Math.sin(a)]); } L.push(follow([[-.004, f, 1], [-.004, f + .012, 1], [.008, f + .02], [.018, f + .012, 1], [.022, f + .012, 1], [.022, -f]], top));
    L.push(follow([[-.004, f - .01, 1], [-.002, f + .008], [.008, f + .015], [.018, f + .009, 1], [.02, f, 1]], archPath(.216, .358, .135, 36)), plank(.256, .024, .02, 'x', 0, .127, f + .005, .008));
    // columns: square blocks with a carved boss, turned between
    const boss = (x, y, z, k = 1) => { L.push(new THREE.TorusGeometry(.0145 * k, .0045 * k, 8, 20).translate(x, y, z)); const q = new THREE.SphereGeometry(.0085 * k, 12, 8); q.scale(1, 1, .7); L.push(q.translate(x, y, z)); };
    const spin = (y0, y1) => { const h = y1 - y0, p = [[.012, 0], [.021, .03], [.021, .06], [.013, .09], [.0125, .14], [.0165, .3], [.0175, .46], [.0215, .485], [.0215, .53], [.0165, .555], [.0155, .7], [.0125, .86], [.013, .9], [.021, .93], [.021, .97], [.012, 1]]; return p.map(([r, t]) => [r, y0 + t * h]); };
    for (const x of [-.205, .205]) for (const z of [-.062, .072]) { for (const y of [.115, .315, .5]) { L.push(plank(.052, .054, .052, 'y', x, y, z, .009)); if (z > 0) boss(x, y, z + .027, 1.15); } turn(spin(.142, .288), x, 0, z); turn(spin(.342, .473), x, 0, z); }
    const finial = (x, y, k) => turn([[0, 0], [.036, 0], [.038, .006], [.03, .014], [.017, .026], [.01, .036], [.0075, .046], [.0105, .052], [.0075, .058], [.0125, .064], [.0205, .076], [.0205, .086], [.013, .098], [0, .103]].map(([r, t]) => [r * k, t * k]), x, y, 0, 24);
    for (const q of [-1, 1]) { L.push(plank(.1, .014, .225, 'x', q * .205, .535, .004, .005), plank(.122, .014, .245, 'x', q * .205, .549, .004, .005)); finial(q * .205, .556, .92); }
    L.push(plank(.064, .088, .06, 'y', 0, .59, f - .012, .006), plank(.086, .013, .08, 'x', 0, .64, f - .02, .005), plank(.082, .012, .07, 'x', 0, .543, f - .012, .005)); boss(0, .592, f + .019, 1.5); turn([[0, 0], [.043, 0], [.045, .007], [.036, .016], [.02, .032], [.011, .044], [.0085, .056], [.012, .062], [.0085, .068], [.015, .076], [.0245, .09], [.0245, .102], [.015, .117], [0, .123]], 0, .646, f - .02, 28);
    add(merge(L), oak);
    // behind the door: dark, with gilt stencilling, the dial, and the pendulum
    const A = new THREE.Shape(); A.moveTo(-.11, .133); A.lineTo(.11, .133); A.lineTo(.11, .385); A.absarc(0, .385, .11, 0, Math.PI, false); A.lineTo(-.11, .133); const ag = new THREE.ShapeGeometry(A, 36), au = ag.attributes.uv; for (let i = 0; i < au.count; i++) au.setXY(i, au.getX(i) / .22 + .5, (au.getY(i) - .133) / .362);
    const back = add(ag, new THREE.MeshStandardMaterial({ map: doorTex(), roughness: .55 }), 0, 0, f - .034); back.castShadow = false;
    const pen = new THREE.Group(); pen.position.set(0, .385, f - .026); b.add(pen); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.0022, .0022, .15, 6), brass); rod.position.y = -.075; pen.add(rod); const bobG = new THREE.SphereGeometry(.03, 28, 18); bobG.scale(1, 1, .3); const bob = new THREE.Mesh(bobG, brass); bob.position.y = -.152; pen.add(bob); b.userData.pendulum = pen;
    const face = add(new THREE.CircleGeometry(.09, 56), new THREE.MeshStandardMaterial({ map: clockFace(), roughness: .5 }), 0, .385, f - .012); face.castShadow = false; add(new THREE.TorusGeometry(.093, .0058, 12, 56), brass, 0, .385, f - .01);
    const ink = new THREE.MeshStandardMaterial({ color: 0x15100c, roughness: .5 }), hand = (l, w, z) => { const h = new THREE.Shape(); h.moveTo(-w * .5, 0); h.lineTo(-w * .5, l * .55); h.lineTo(-w * 1.5, l * .68); h.lineTo(0, l); h.lineTo(w * 1.5, l * .68); h.lineTo(w * .5, l * .55); h.lineTo(w * .5, 0); return add(new THREE.ShapeGeometry(h), ink, 0, .385, f + z); }; b.userData.hands = [hand(.054, .0055, -.0095), hand(.077, .0042, -.008)]; const hub = new THREE.SphereGeometry(.024, 24, 14); hub.scale(1, 1, .22); add(hub, brass, 0, .385, f - .008);
    const gl = add(new THREE.ShapeGeometry(A, 36), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .09, roughness: .05, metalness: .3, envMap: brass.envMap, envMapIntensity: 1.6, depthWrite: false }), 0, 0, f + .002); gl.castShadow = false; b.userData.glass = gl;
  });
  return list;
}

/* ---------------- progress marks ---------------- */
// Gilded onto the shelf's edge: a thin bar and a number while you're reading, a word otherwise. No plaque.
export function markTex(text, kind) {
  const w = 384, h = 72, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), F = 'ui-serif, "New York", Georgia, serif', y = h / 2;
  g.textBaseline = 'middle'; g.textAlign = 'left'; const ink = '#ffe6b0', gold = '#ffcf74';
  if (kind === 'prog') {
    const pct = parseInt(text, 10) || 0, bw = 172, gap = 18; g.font = `700 44px ${F}`; const tw = g.measureText(text).width, x = (w - bw - gap - tw) / 2;
    g.fillStyle = 'rgba(18,7,2,.72)'; g.beginPath(); g.roundRect(x, y - 6, bw, 12, 6); g.fill(); g.fillStyle = gold; g.beginPath(); g.roundRect(x, y - 6, Math.max(12, bw * pct / 100), 12, 6); g.fill();
    g.fillStyle = ink; g.fillText(text, x + bw + gap, y + 2);
  } else {
    const done = kind === 'done', t = done ? 'Finished' : text; g.font = `italic 700 42px ${F}`; const tw = g.measureText(t).width, s = done ? 26 : 14, x = (w - tw - s - 14) / 2;
    if (done) { g.strokeStyle = gold; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x + 2, y + 1); g.lineTo(x + 10, y + 9); g.lineTo(x + 25, y - 9); g.stroke(); } else { g.fillStyle = gold; g.save(); g.translate(x + 7, y); g.rotate(Math.PI / 4); g.fillRect(-6, -6, 12, 12); g.restore(); }
    g.fillStyle = ink; g.fillText(t, x + s + 14, y + 2);
  }
  // a dark edge, so it reads on lit wood
  const e = document.createElement('canvas'); e.width = w; e.height = h; const q = e.getContext('2d'); q.filter = 'none'; for (const [dx, dy] of [[0, 3], [2, 2], [-2, 2], [0, -1], [2, 0], [-2, 0]]) q.drawImage(c, dx, dy); q.globalCompositeOperation = 'source-in'; q.fillStyle = 'rgba(24,8,2,.8)'; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'source-over'; q.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
