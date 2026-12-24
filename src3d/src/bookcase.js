// The bookcase: carved mahogany with fluted pilasters, candle sconces and a dentil cornice, built from separate boards so
// it can come apart (quake.js), the panelled wall behind it, and the old things that stand on top.
import * as THREE from 'three';
import { MAHOGANY, DARK, PANEL, BRASS, woodMat, floorMat, brassMat, cloth, plank, merge, around, straight, panelling, lathe, PROFILE, sconce, beamMat, rugTex } from './room.js';

export const LIP = .165;        // height of a shelf's front edge, where the progress marks go
export const TOP = .4;          // from the top shelf's ceiling to the top of the cornice
let M;
export function mats() {
  if (M) return M;
  return (M = { wood: woodMat(MAHOGANY, .4, .6), inside: Object.assign(woodMat(0x80502f, .7, 0), { bumpMap: null }), wall: woodMat(0x36221a, .62, 0), floor: floorMat(2.6, 5.2, 0x4a3629, .5), rug: new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 1 }) });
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
  piece('crown', merge(L.map(g => { g.translate(0, -TOP / 2, 0); return g; })), cw + .3, TOP, D + .4, 0, TOP / 2, 0);
  piece('plinth', merge([plank(cw + .04, .28, D + .13, 'x', 0, 0, 0, .006), around(PROFILE.base(.95), cw + .04, D + .13, -.14)]), cw + .16, .28, D + .24, 0, bottom - .19, .03);
  for (let k = 0; k < 3; k++) {
    const w = W / 3 + .002, x = (k - 1) * W / 3, S = []; for (let i = 0; i < 4; i++) S.push(plank(w / 4 - .001, H + .1, .03, 'y', (i - 1.5) * w / 4, 0, 0, .009)); const b = piece('back', merge(S), w, H + .1, .03, x, bottom / 2, -D / 2 - .02, m.inside);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, H), shadeMat(rows, W, x)); q.position.z = .017; b.add(q); b.renderOrder = 2;
  }
  return out;
}
// the wall and floor. These stay put whatever happens to the bookcase
export function surroundings(c, floorY, glow, lights) {
  const { W, D } = c, m = mats(), G = new THREE.Group(), z = -D / 2 - .13, top = 4.4, w = W + 8, add = (g, mt, x, y, zz) => { const q = new THREE.Mesh(g, mt); q.position.set(x, y, zz); q.receiveShadow = true; q.renderOrder = 3;   /* drawn after the bookcase, so the part it hides costs nothing */ G.add(q); return q; };
  const tiers = [[floorY + .42, floorY + 1.75]]; for (let y = floorY + 2.12; y < top - .5; y += 2.72) tiers.push([y, Math.min(top, y + 2.5)]);
  add(merge([panelling(-w / 2, w / 2, floorY, top + 1, z, 8, tiers, 2), straight(PROFILE.base(1.7), -w / 2, w / 2, floorY, z), straight([[0, 0, 1], [.05, .01], [.08, .04], [.05, .07, 1], [.11, .08], [.12, .11], [.1, .14, 1], [0, .14]], -w / 2, w / 2, floorY + 1.84, z)]), m.wall, 0, 0, 0);
  for (const [x, r, k] of [[-1.1, .5, .035], [.5, .45, .025]]) { const b = add(new THREE.PlaneGeometry(1.1, 7), beamMat(0xffc27a, k * 1.5), x, .6, z + .5 + x * .1); b.rotation.z = -r; b.receiveShadow = false; }
  const fl = add(new THREE.PlaneGeometry(w, 24), m.floor, 0, floorY, z + 12); fl.rotation.x = -Math.PI / 2;
  const rug = add(new THREE.CircleGeometry(2.05, 72), m.rug, 0, floorY + .006, 3.1); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.12, 1, 1);
  // candles on the wall, either side of the bookcase
  for (let y = -.95; y > floorY + 1.6; y -= c.P * 2) for (const s of [-1, 1]) { const q = sconce(lights, glow, 1.9); q.position.set(s * (W / 2 + c.SIDE + .3), y, z + .03); q.renderOrder = 3; G.add(q); }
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
// an ivory dial with Roman numerals
let _dial; function clockFace() {
  if (_dial) return _dial; const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), R = N / 2; g.fillStyle = '#e9d9b2'; g.fillRect(0, 0, N, N); g.translate(R, R); g.strokeStyle = g.fillStyle = '#23150b';
  g.lineWidth = 3; for (const q of [.95, .87]) { g.beginPath(); g.arc(0, 0, R * q, 0, 7); g.stroke(); } for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * Math.PI * 2); g.lineWidth = i % 5 ? 3 : 8; g.beginPath(); g.moveTo(0, -R * .87); g.lineTo(0, -R * .95); g.stroke(); g.restore(); }
  g.font = '700 62px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { g.save(); g.rotate(i / 12 * Math.PI * 2); g.fillText(t, 0, -R * .69); g.restore(); });
  _dial = new THREE.CanvasTexture(c); _dial.colorSpace = THREE.SRGBColorSpace; _dial.anisotropy = 4; return _dial;
}
export function tellTime(list) { const h = list.map(t => t.grp.children[0].userData.hands).find(Boolean); if (!h) return false; const d = new Date(), m = d.getMinutes(); if (h.m === m) return false; h.m = m; h[1].rotation.z = -m / 60 * Math.PI * 2; h[0].rotation.z = -((d.getHours() % 12) + m / 60) / 12 * Math.PI * 2; return true; }
// each one: {kind, snd, grp, half (its size), shape, x, mass, breaks?}. The group's origin is the middle of the thing
export function toppers(y) {
  const brass = brassMat(), wood = mats().wood, list = [], K = 1.2;
  const make = (kind, x, y0, w, h, d, o, build) => { y0 *= K; w *= K; h *= K; d *= K; const grp = new THREE.Group(), body = new THREE.Group(); body.position.y = -h / 2; body.scale.setScalar(K); grp.add(body); build(body, (g, m, X = 0, Y = 0, Z = 0) => { const q = g.isObject3D ? g : new THREE.Mesh(g, m); q.position.set(X, Y, Z); q.traverse(e => { if (e.isMesh) e.castShadow = e.receiveShadow = true; }); body.add(q); return q; }); grp.position.set(x, y + y0 + h / 2, .08); list.push({ kind, grp, x, y: y + y0 + h / 2, z: .08, half: new THREE.Vector3(w / 2, h / 2, d / 2), shape: 'box', ...o }); };
  make('globe', -.92, 0, .5, .68, .5, { shape: 'ball', mass: 1.2, snd: 'thump' }, (b, add) => {
    add(lathe([[0, 0], [.17, 0], [.176, .012], [.17, .028], [.13, .036], [.12, .05], [.05, .062], [.03, .085], [.045, .11], [.03, .135], [.022, .15], [0, .15]]), wood);
    const tilt = new THREE.Group(); tilt.position.y = .405; tilt.rotation.z = -.4; b.add(tilt);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.222, 48, 32), new THREE.MeshStandardMaterial({ map: globeTex(), roughness: .38, envMap: brass.envMap, envMapIntensity: .5 })); ball.castShadow = true; ball.rotation.y = -1.75; tilt.add(ball); b.userData.ball = ball;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.248, .0095, 10, 64), brass); ring.scale.z = 1.8; ring.castShadow = true; tilt.add(ring); for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.017, 12, 8), brass); k.position.y = s * .255; tilt.add(k); }
  });
  // an old bracket clock, showing the real time
  make('clock', .92, 0, .46, .66, .26, { mass: 1.4, snd: 'clang', breaks: true }, (b, add) => {
    const f = .1; add(merge([plank(.46, .05, .27, 'x', 0, .045, 0, .012), plank(.42, .03, .24, 'x', 0, .084, 0, .01), plank(.38, .3, .2, 'y', 0, .245, 0, .006)]), wood);
    const s = new THREE.Shape(); s.moveTo(-.19, 0); s.lineTo(.19, 0); s.absarc(0, 0, .19, 0, Math.PI, false); const g = new THREE.ExtrudeGeometry(s, { depth: .2, bevelEnabled: false, curveSegments: 40 }); g.translate(0, 0, -.1); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * .4, u.getY(i) * .5); add(g, wood, 0, .395);
    for (const q of [-1, 1]) for (const e of [-1, 1]) add(new THREE.SphereGeometry(.024, 16, 12), brass, q * .19, .02, e * .1);
    add(lathe([[0, 0], [.03, 0], [.034, .01], [.012, .02], [.01, .03], [.024, .045], [.024, .055], [.008, .075], [0, .08]], 20), brass, 0, .58);
    const F = clockFace(), face = add(new THREE.CircleGeometry(.142, 48), new THREE.MeshStandardMaterial({ map: F, roughness: .6 }), 0, .39, f + .002); face.castShadow = false; add(new THREE.TorusGeometry(.15, .0125, 12, 56), brass, 0, .39, f + .004);
    add(merge([plank(.22, .008, .006, 'x', 0, .195, f + .002), plank(.22, .008, .006, 'x', 0, .125, f + .002), plank(.008, .078, .006, 'y', -.107, .16, f + .002), plank(.008, .078, .006, 'y', .107, .16, f + .002)]), brass);
    const ink = new THREE.MeshStandardMaterial({ color: 0x1a100a, roughness: .5 }), hand = (l, w, z) => { const h = new THREE.Shape(); h.moveTo(-w * .4, -l * .16); h.lineTo(-w, l * .55); h.lineTo(0, l); h.lineTo(w, l * .55); h.lineTo(w * .4, -l * .16); return add(new THREE.ShapeGeometry(h), ink, 0, .39, f + z); }; b.userData.hands = [hand(.08, .0075, .005), hand(.12, .0055, .007)]; add(new THREE.CircleGeometry(.0095, 16), brass, 0, .39, f + .009);
    const gl = add(new THREE.CircleGeometry(.146, 40), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .1, roughness: .05, metalness: .3, envMap: brass.envMap, envMapIntensity: 1.6, depthWrite: false }), 0, .39, f + .013); gl.castShadow = false; b.userData.glass = gl;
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
