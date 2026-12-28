// Throwing things at Cornelius (user, Dec 28): what hurts, how he goes down, and the state he's in afterwards.
// It's slapstick: lumps, black eyes, plasters, cracked glasses and missing teeth. Never any blood.
// This file only knows how to act it out. What each blow does to him, and how he heals, is in repair.js.
import * as THREE from 'three';
import { slab, stepSlab } from './rigid.js';
import * as Rack from './rack.js';
import { TOP, HEAD, EYE, frontZ, prof, setMood } from './librarian.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (a = -1, b = 1) => a + Math.random() * (b - a), sm = t => t * t * (3 - 2 * t);

/* ---------------- how much it hurts ---------------- */
// how much each thing weighs in a throw. Pillows only annoy him
const HEFT = { hammer: 2.6, clock: 1.6, globe: 1.5, plant: 1.4, lamp: 1.25, pot: .95, bell: .85, book: .78, pillow: .03 };
// v: how fast it met him (room units a second: a gentle toss is about 22, a really hard flick 45 or more)
export const force = (kind, v, head) => (HEFT[kind] ?? 1.2) * clamp(v / 34, .12, 1.35) * (head ? 1 : .85);

/* ---------------- what's wrong with him ---------------- */
function pic(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const strip = (g, a) => { g.save(); g.translate(64, 64); g.rotate(a); g.fillStyle = 'rgba(70,30,10,.28)'; g.beginPath(); g.roundRect(-57, -15, 116, 36, 17); g.fill(); g.fillStyle = '#f3c391'; g.beginPath(); g.roundRect(-57, -18, 114, 36, 17); g.fill(); g.fillStyle = '#ffe3bf'; g.fillRect(-19, -18, 38, 36); g.fillStyle = 'rgba(130,80,40,.4)'; for (const s of [-1, 1]) for (const x of [29, 38, 47]) for (const y of [-8, 0, 8]) { g.beginPath(); g.arc(s * x, y, 1.7, 0, 7); g.fill(); } g.restore(); };
const PICS = {
  bruise: () => pic(128, 128, g => { const r = (x, y, R, c) => { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, c[0]); q.addColorStop(.6, c[1]); q.addColorStop(1, c[2]); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }; r(64, 64, 62, ['rgba(150,120,60,.55)', 'rgba(150,120,60,.4)', 'rgba(150,120,60,0)']); r(62, 66, 48, ['rgba(70,34,92,.95)', 'rgba(98,44,104,.72)', 'rgba(120,60,100,0)']); }),
  scrape: () => pic(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 60); q.addColorStop(0, 'rgba(222,96,88,.5)'); q.addColorStop(1, 'rgba(222,96,88,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); g.lineCap = 'round'; [[-26, 30, 30], [-13, 40, 36], [0, 46, 44], [13, 38, 40], [25, 26, 28]].forEach(([y, a, b], i) => { g.strokeStyle = i % 2 ? 'rgba(176,62,58,.85)' : 'rgba(196,84,74,.8)'; g.lineWidth = 4.4; g.beginPath(); g.moveTo(64 - a, 64 + y + 6); g.quadraticCurveTo(64, 64 + y - 3, 64 + b, 64 + y - 5); g.stroke(); }); }),
  plaster: () => pic(128, 128, g => strip(g, -.18)), cross: () => pic(128, 128, g => { strip(g, .78); strip(g, -.78); }),
  crack: () => pic(256, 256, g => { g.lineJoin = 'round'; let q = 7; const r = () => (q = (q * 16807) % 2147483647) / 2147483647, cx = 108, cy = 118, P = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + r() * .4, l = []; let x = cx, y = cy; for (let k = 1; k < 7; k++) { x = cx + Math.cos(a + (r() - .5) * .6) * k * 25; y = cy + Math.sin(a + (r() - .5) * .6) * k * 25; l.push([x, y]); } P.push(l); }
    const line = (l, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...l[0]); for (const p of l.slice(1)) g.lineTo(...p); g.stroke(); }; for (const [o, w, c] of [[2, 4, 'rgba(30,40,50,.5)'], [0, 3.4, 'rgba(255,255,255,.95)']]) { g.save(); g.translate(o, o); for (const l of P) line([[cx, cy], ...l], w, c); for (const k of [1, 3]) P.forEach((l, i) => { if ((i * 7 + k * 3) % 5 < 2) line([l[k], P[(i + 1) % 9][k]], w * .8, c); }); g.restore(); } }),
};
const LOSE = [['top', 5], ['bot', 3], ['top', 3], ['top', 6], ['bot', 5]];      // which teeth go, in order

export function build(D, H) {
  const { std, mesh, ball, cyl, face, spec, rims, G } = H, tex = {}, N = D.nk = { marks: [], hands: null, chips: [], steam: [], hot: 0, stars: [], starK: 0, starTo: 0, fx: 0, jolt: 0, sig: '', side: 0, lens: [] };
  const mat = k => { if (!tex[k]) { tex[k] = new THREE.MeshStandardMaterial({ map: PICS[k](), transparent: true, roughness: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); } return tex[k].clone(); }; N.mat = mat; N.H = H; for (const k in PICS) mat(k);
  N.lumpM = std(0xf09a86, .42);
  // a lens can be cracked, or gone altogether
  const ck = new THREE.CircleGeometry(.0495, 32); rims.forEach(q => { const [, glass, glint] = q.g.children, c = mesh(ck, new THREE.MeshBasicMaterial({ map: tex.crack.map, transparent: true, depthWrite: false }), 0, 0, .002, q.g, false); c.receiveShadow = false; if (q.s < 0) c.rotation.z = 2.2; c.visible = false; N.lens.push({ glass, glint, c }); });
  const wh = std(0xf4efe2, .85); N.tape = new THREE.Group(); spec.add(N.tape); N.tape.visible = false; for (const [z, w] of [[.5, .046], [-.42, .042]]) { const b = mesh(new THREE.BoxGeometry(w, .015, .013), wh, 0, .015, .006, N.tape, false); b.rotation.z = z; }
  // a bandage round his head, for when it's been a really bad day
  { const p = [], ix = [], n = 72, m = 6; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), out = lerp(.034, .027, clamp(c * 1.4, 0, 1)); for (let j = 0; j <= m; j++) { const v = j / m, y0 = .152 - .044 * (1 - c) / 2 + s * .012, y = y0 + (v - .5) * .04, [w, f, b] = prof(Math.min(.185, y)), o = out + .004 * Math.sin(v * Math.PI) + .0012 * Math.sin(v * 19 + a * 2); p.push(s * (w + o), y, c * ((c > 0 ? f : b) + o)); if (i < n && j < m) { const q = i * (m + 1) + j; ix.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); N.band = mesh(g, std(0xf1eada, .95, { side: THREE.DoubleSide }), 0, 0, 0, face); N.band.visible = false; }
  // stars, going round and round
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .012 : .027; st[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } st.closePath();
  const sg = new THREE.ExtrudeGeometry(st, { depth: .006, bevelEnabled: true, bevelSize: .0025, bevelThickness: .0025, bevelSegments: 2 }), sM = std(0xffcf4a, .35, { emissive: 0xc07a10, emissiveIntensity: .75 }); for (let i = 0; i < 5; i++) { const m = mesh(sg, sM, 0, 0, 0, G, false); m.visible = false; N.stars.push(m); }
  // steam out of his ears, when he's really had enough
  for (let i = 0; i < 10; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: D.dotTex, color: 0xf2ece2, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; G.add(m); N.steam.push({ m, t: 9, s: i % 2 ? 1 : -1 }); }
  // teeth and bits of lens that fly off
  const tg = new THREE.SphereGeometry(1, 12, 8), tM = std(0xfffaf0, .25, { emissive: 0x3a382f }), gM = std(0xdff2ff, .08, { transparent: true, opacity: .7, emissive: 0x33505e }), sh = new THREE.ConeGeometry(1, 1, 3); for (let i = 0; i < 12; i++) { const t = i < 5, m = mesh(t ? tg : sh, t ? tM : gM, 0, 0, 0, G); if (t) m.scale.set(.0105, .0145, .0085); else m.scale.set(.008, .003 + Math.random() * .012, .002); m.visible = false; N.chips.push({ m, tooth: t, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }); }
}
// a picture stuck to his face, following its curves
function patch(N, face, k, x, y, r, rot) {
  const n = 10, p = [], u = [], ix = [], c = Math.cos(rot), s = Math.sin(rot); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = (i / n * 2 - 1) * r, b = (j / n * 2 - 1) * r, yy = clamp(y + a * s + b * c, -.19, .188), w = prof(yy)[0] * .985, xx = clamp(x + a * c - b * s, -w, w); p.push(xx, yy, frontZ(xx, yy) + .0014); u.push(i / n, j / n); if (i < n && j < n) { const q = j * (n + 1) + i; ix.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, N.mat(k)); m.receiveShadow = true; m.renderOrder = 1; face.add(m); return m;
}
const nrm = (x, y) => { const e = .004, z = frontZ(x, y); return V(-(frontZ(x + e, y) - z) / e, -(frontZ(x, y + e) - z) / e, 1).normalize(); };
// h: {marks: [{id, k, x, y, s, r, v (1 fresh, 0 healed), p (patched up)}], band, lost (teeth), fake, lens: [left, right] (0 whole, 1 cracked, 2 gone), bent, tape}, or null when he's well
export function setHurt(D, h) {
  const N = D.nk, sig = JSON.stringify(h || 0); if (N.sig === sig) return; N.sig = sig; const was = new Set(N.marks.map(q => q.id)); for (const q of N.marks) for (const m of q.all) { D.face.remove(m); if (m.material !== N.lumpM) { m.geometry.dispose(); m.material.dispose(); } } N.marks = []; h = h || { marks: [], lens: [0, 0] };
  D.shiner = [0, 0]; for (const q of h.marks) {
    const all = [], o = { id: q.id, all, t: was.has(q.id) ? 9 : 0, lump: null, op: 1 }, add = (k, x, y, r, rot, op = 1) => { const m = patch(N, D.face, k, x, y, r, rot); m.material.opacity = op; all.push(m); return m; }, fade = clamp(q.v * 1.6, 0, 1);
    if (q.k === 'lump') { const n = nrm(q.x, q.y), out = n.clone(), m = new THREE.Mesh(N.H.ball, N.lumpM), s = q.s * lerp(.45, 1, q.v), odd = Math.abs(q.r * 7.31) % 1, tall = lerp(.95, 1.55, odd), fat = lerp(1.2, .92, odd);   // (no two alike: some are eggs, some are just swellings)
      m.castShadow = m.receiveShadow = true; m.position.set(q.x, q.y, frontZ(q.x, q.y)); m.quaternion.setFromUnitVectors(V(0, 1, 0), n.add(V(q.r * .35, .12 + .4 * (1 - odd), 0)).normalize()); o.size = V(.0265 * fat * s, .026 * tall * s, .0265 * fat * s); m.scale.copy(o.size); D.face.add(m); all.push(m); o.lump = m; if (q.p) { const c = new THREE.Mesh(new THREE.PlaneGeometry(.036, .036), N.mat('cross')); const f = out.multiplyScalar(.7).add(V(0, 0, .8)).normalize(), l = f.clone().applyQuaternion(m.quaternion.clone().invert()).divide(o.size); c.position.copy(m.position).addScaledVector(f, 1.03 / l.length()); c.quaternion.setFromUnitVectors(V(0, 0, 1), f); c.rotateZ(q.r); c.renderOrder = 2; D.face.add(c); all.push(c); } }
    else if (q.k === 'eye') { add('bruise', Math.sign(q.x) * .057, EYE - .006, .049, q.r, .92 * fade); D.shiner[q.x > 0 ? 1 : 0] = q.v > .35 ? .34 * q.v : 0; }
    else if (q.k === 'bruise') add('bruise', q.x, q.y, .034 * q.s, q.r, .8 * fade);
    else { add('scrape', q.x, q.y, .034 * q.s, q.r, fade); if (q.p) { const m = add(q.s > 1 ? 'cross' : 'plaster', q.x, q.y, .037, q.r); m.renderOrder = 3; m.position.z = .0012; } }
    N.marks.push(o);
  }
  N.band.visible = !!h.band; N.lens.forEach((l, i) => { const k = h.lens[i]; l.glass.visible = l.glint.visible = k < 2; l.c.visible = k === 1; }); N.tape.visible = !!h.tape; D.bent = h.bent || 0;
  // gaps where his teeth were, and a false one that nearly fits
  const L = LOSE.slice(0, h.lost || 0), fake = h.fake && L.length ? L[0] : null; for (const t of D.teeth) { t.gone = new Set(L.filter(q => q !== fake && (q[0] === 'top') === t.top).map(q => q[1])); t.fake = fake && (fake[0] === 'top') === t.top ? fake[1] : -1; const c = t.m.geometry.attributes.color, TC = D.TC; for (let i = 0; i <= TC; i++) { const f = Math.abs(((i / TC * t.n) % 1) * 2 - 1), v = f > .86 ? .5 : 1, k = Math.min(t.n - 1, Math.floor(i / TC * t.n)) === t.fake; for (let j = 0; j < 2; j++) c.setXYZ(i * 2 + j, v * (k ? .93 : 1), v * (k ? .72 : .97), v * (k ? .34 : .87)); } c.needsUpdate = true; }
  D.gappy = !!L.length; D.sore = clamp(h.marks.length * .2 + (h.lost ? .2 : 0) + (h.bent ? .15 : 0), 0, 1); N.fx = Math.max(N.fx, .8);
  if (D.mood === 'rest') setMood(D, 'rest', D.nerve);
}

/* ---------------- being hit ---------------- */
// o: {f: how hard, head: in the head or in the tummy, x, y: where, from the middle of it (metres), d: which way it was going}
export function hit(D, o, how, fresh = {}) {
  const K = D.K, k = clamp(o.f, .15, 2), sx = Math.sign(o.x) || 1, N = D.nk; N.fx = 1.5;
  if (o.head) { K.hx.d -= 3.4 * k; K.hz.d += sx * 2.4 * k; K.hy.d -= sx * 2 * k; K.fw.d -= .35 * k; K.gl.d += 9 * k; K.hair.d += 6 * k; } else { K.hx.d += 3 * k; K.fw.d += .5 * k; K.puff.d += 7 * k; K.tie.d += 9 * k; }
  N.shove = { x: clamp(o.d.x * .02, -.06, .06) * k, z: -.05 * k, v: 0, t: 0 }; if (how !== 'soft') N.jolt = Math.max(N.jolt, .35 * k);
  const at = D.head.getWorldPosition(V(0, 0, 0)); D.G.worldToLocal(at); if (fresh.tooth) for (let i = 0; i < fresh.tooth; i++) chip(N, true, at.x + sx * .02, at.y + .06, .2, -sx); if (fresh.specs) for (let i = 0; i < 5; i++) chip(N, false, at.x + sx * .06, at.y + .2, .17, sx);
  if (how === 'fall') fall(D, o); else if (how === 'stagger') { N.starTo = 1; N.starT = 2.1; }
}
function chip(N, tooth, x, y, z, s) { const c = N.chips.filter(q => q.tooth === tooth).sort((a, b) => b.t - a.t)[0]; if (!c) return; c.t = 0; c.hop = 0; c.m.visible = true; c.m.position.set(x, y, z); c.v.set(rnd(-.35, .35) + (tooth ? s * .22 : s * .3), tooth ? 1.5 + Math.random() * .7 : .5 + Math.random() * .9, .45 + Math.random() * .4); c.w.set(rnd() * 14, rnd() * 14, rnd() * 14); }

/* ---------------- over he goes ---------------- */
// His body is one solid slab that really tumbles (rigid.js) in the gap between the counter and his shelves; his arms trail
// after it on the end of his shoulders, his head lolls and his knees give way. Then up comes a hand, then his glasses.
const MID = V(0, 1.24, -.1), HALFS = V(.29, .52, .2), BACK = -.63, EDGE = .125, FACE = .73, SIDE = .52, ARM = .43;
const q1 = new THREE.Quaternion(), a1 = V(0, 0, 0), a2 = V(0, 0, 0), E1 = new THREE.Euler();
function fall(D, o) {
  const N = D.nk, k = clamp(o.f, .95, 2.6), dx = clamp(o.d.x / (Math.abs(o.d.z) + .6), -.8, .8), p = MID.clone().add(D.man.position), sx = clamp(o.x * 6, -1, 1);
  D.up = null; D.nk.side = 0;
  // (from behind, as when a shelf comes down on him, he goes flat on his face over the counter)
  const front = o.d.z > 0, v = front ? V(dx * .6, .55, 1.25) : V(dx * (.7 + .3 * k) - sx * .25, 1.15 + .35 * k, -(.75 + .4 * k)), w = front ? V(3.4, rnd() * .5, -dx * 1.6) : o.head ? V(-(2.1 + .8 * k), sx * (1 + k), -dx * 2.4 + sx * (.6 + .5 * k)) : V(1.6 + .5 * k, sx * 1.4, -dx * 1.5 + rnd() * .8);
  const B = slab(p, new THREE.Quaternion(), HALFS, v, w); D.rag = { B, near: round(D), hold: o.hold || 0, t: 0, ph: 'fall', k, hx: 0, hz: 0, vx: front ? 9 : -(o.head ? 9 : -6), vz: sx * 5, kick: 2.5 + 1.5 * k, leg: 0, thud: 0, hands: D.arms.map(A => { const h = A.pos.clone().add(D.man.position); return { p: h, o: h.clone().sub(V(A.s * .012 + dx * .01, .034 + rnd(0, .01), .012)), l: h.clone() }; }) }; D.nk.shove = null;
  D.legs.visible = D.nape.visible = true; D.talk = false; setMood(D, 'ko', 0, true); D.K.eye.d += 4; D.nk.jolt = Math.max(D.nk.jolt, .8);
}
export const knocked = D => !!(D.rag || D.up);
const say = (D, k, v = 1) => D.onSay && D.onSay(k, v);
// what's solid around him
function room(p, hit) {
  if (p.y < 0) hit(0, 1, 0, -p.y, .18, .8); if (p.z < BACK) hit(0, 0, 1, BACK - p.z, .42, .3); if (p.x > SIDE) hit(-1, 0, 0, p.x - SIDE, .3, .2); else if (p.x < -SIDE) hit(1, 0, 0, -SIDE - p.x, .3, .2);
  if (p.y < TOP && p.z > EDGE && p.z < FACE) { const u = TOP - p.y, b = p.z - EDGE; if (u < b * 1.3) hit(0, 1, 0, u, .25, .35); else hit(0, 0, -1, b, .25, .25); }
}
const round = D => (p, hit) => { room(p, hit); Rack.press(D, p, hit); };
function ragdoll(D, dt) {
  const g = D.rag, B = g.B, N = D.nk, man = D.man; g.t += dt; const h = dt * .82;      // (a touch slower than life, so you can enjoy it)
  if (g.ph === 'fall') {
    const n = Math.max(1, Math.ceil(h / .009)); for (let i = 0; i < n; i++) { stepSlab(B, h / n, g.near); if (B.hard > 1.1 && g.t - g.thud > .16) { g.thud = g.t; const back = B.p.z < -.3; say(D, back && B.p.y > .75 ? 'shelf' : 'floor', clamp(B.hard / 3.5, .35, 1)); N.jolt = Math.max(N.jolt, clamp(B.hard * .3, .3, 1)); } }
    B.w.multiplyScalar(Math.exp(-h * 1.1)); if (g.t > .75 && !Rack.falling(D) && (B.still > .12 || g.t > 2)) { g.ph = 'down'; g.t = 0; N.starTo = 1; N.starT = 9; say(D, 'birds', 1); }
  } else if (g.ph === 'down') { if (g.t > .95 + g.k * .3 + g.hold && !Rack.falling(D)) { g.ph = 'lift'; g.t = 0; g.q0 = B.q.clone(); g.p0 = B.p.clone().sub(a1.copy(MID).applyQuaternion(B.q)); } }
  else { const k = sm(clamp(g.t / .32, 0, 1)); g.x = clamp(B.p.x, -.2, .2); a1.set(g.x, -1.04, 0); man.position.lerpVectors(g.p0, a1, k); man.quaternion.slerpQuaternions(g.q0, q1.identity(), k); if (k >= 1) { D.rag = null; D.legs.visible = D.nape.visible = false; N.side = g.x; man.rotation.set(0, 0, 0); D.K.y.v = D.K.y.t = -1.04; D.K.y.d = 0; D.up = { ph: 'hand', t: 0 }; for (const A of D.arms) A.pos.set(A.s * .2, 1.1, .1); setMood(D, 'under', 0, true); return; } }
  if (g.ph !== 'lift' || !g.t) { man.quaternion.copy(B.q); man.position.copy(B.p).sub(a1.copy(MID).applyQuaternion(B.q)); }
  man.updateMatrix(); const down = a1.set(0, -1, 0).applyQuaternion(q1.copy(man.quaternion).invert()), sp = 70, dm = 6.5; g.vx += ((clamp(down.z * 1.05, -.75, .6) - g.hx) * sp - g.vx * dm) * h; g.vz += ((clamp(-down.x * 1.05, -.7, .7) - g.hz) * sp - g.vz * dm) * h; g.hx = clamp(g.hx + g.vx * h, -.85, .7); g.hz = clamp(g.hz + g.vz * h, -.8, .8); D.head.rotation.set(g.hx, 0, g.hz);
  // arms: each hand is a weight on the end of a string
  D.arms.forEach((A, i) => {
    const H = g.hands[i], v = a1.copy(H.p).sub(H.o); v.multiplyScalar(Math.exp(-h * .8)); if (v.length() > .09) v.setLength(.09); H.o.copy(H.p); H.p.add(v); H.p.y -= 9.8 * h * h; const S = a2.set(A.s * .262, 1.285, -.07).applyQuaternion(man.quaternion).add(man.position);
    for (let j = 0; j < 2; j++) { const L = H.p.distanceTo(S); if (L > ARM) H.p.sub(S).multiplyScalar(ARM / L).add(S); else if (L < .16) H.p.sub(S).setLength(.16).add(S); if (H.p.z > EDGE - .03 && H.p.z < FACE && H.p.y < TOP + .035) { if (H.p.y > TOP - .12) { H.p.y = TOP + .035; H.o.lerp(H.p, .25); } else H.p.z = EDGE - .03; } if (H.p.y < .04) { H.p.y = .04; H.o.lerp(H.p, .5); } if (H.p.z < BACK) H.p.z = BACK; }
    H.l.copy(H.p).sub(man.position).applyQuaternion(q1.copy(man.quaternion).invert());
  });
  // legs: his knees fold up under him, after one good kick
  const hip = a1.set(0, .78, -.1).applyQuaternion(man.quaternion).add(man.position).y, bend = Math.acos(clamp(hip / .74, .12, 1)), pitch = E1.setFromQuaternion(man.quaternion, 'YXZ').x; g.leg += (g.kick - g.leg * 3) * h; g.kick *= Math.exp(-h * 4); for (const l of D.leg) { l.a.rotation.x = -bend - pitch * .7 - g.leg * (l.s > 0 ? 1 : .7); l.b.rotation.x = bend * 1.9 + g.leg * .5; }
}
// up he comes: one hand on the counter, a look over the top, and then the rest of him
function getUp(D, dt) {
  const u = D.up, was = u.ph; u.t += dt; if (u.ph === 'hand' && u.t > .62 && !Rack.falling(D)) { u.ph = 'peek'; setMood(D, 'over', 0, true); } else if (u.ph === 'peek' && u.t > 1.05) { D.up = null; const a = D.after; D.after = null; setMood(D, 'dizzy', a && a[0] === 'rest' ? a[1] : 0); D.nk.starT = 2.4; D.onUp && D.onUp(); return; }
  if (u.ph !== was) { u.t = 0; say(D, 'thump', .3); }
}
// while he's down, what falls on him stays on him: where his head and his middle are
const L1 = V(0, 0, 0), L2 = V(0, 0, 0), LY = [L1, L2];
export const lying = D => { if (!D.rag || D.rag.ph !== 'down') return null; D.head.getWorldPosition(L1); D.G.worldToLocal(L1); L2.copy(D.rag.B.p); return LY; };
export const reaching = D => D.up && D.up.ph === 'hand';

/* ---------------- every frame ---------------- */
// before his arms are posed: where the blow has pushed him, or where he's tumbled to
export function pose(D, dt) {
  const N = D.nk; if (D.rag) { ragdoll(D, dt); return; } if (D.up) getUp(D, dt); if (D.out) { N.side = 0; N.shove = null; return; }
  const s = N.shove; if (s) { s.t += dt; const e = Math.exp(-s.t * 5) * Math.sin(Math.min(1, s.t * 14) * Math.PI / 2 + Math.max(0, s.t - .11) * 6); D.man.position.x += s.x * e; D.man.position.z += s.z * e; D.man.rotation.z -= s.x * e * 1.2; if (s.t > 1) N.shove = null; }
  if (N.side) { D.man.position.x += N.side; if (!D.up) N.side = Math.abs(N.side) < .002 ? 0 : N.side * Math.exp(-dt * 2.6); }
}
export function tick(D, dt, time) {
  const N = D.nk; N.fx = Math.max(0, N.fx - dt); N.jolt *= Math.exp(-dt * 7); if (N.jolt < .01) N.jolt = 0;
  // lumps grow with a wobble
  for (const q of N.marks) if (q.t < 1.2) { q.t += dt; const k = q.t < .12 ? .02 : 1 - Math.exp(-(q.t - .12) * 6.5) * Math.cos((q.t - .12) * 19); if (q.lump) q.lump.scale.set(q.size.x * lerp(.8, 1, k), q.size.y * Math.max(.05, k), q.size.z * lerp(.8, 1, k)); if (q.t >= 1.2 && q.lump) q.lump.scale.copy(q.size); }
  if (N.starT > 0) { N.starT -= dt; if (N.starT <= 0) N.starTo = 0; } if (N.starK !== N.starTo) { N.starK += clamp(N.starTo - N.starK, -dt * 2.6, dt * 5); }
  if (N.starK > .01) { const c = a1; if (D.rag || D.up) { c.set(clamp(D.rag ? D.rag.B.p.x : N.side, -.24, .24), D.rag && D.rag.ph === 'fall' ? Math.max(TOP + .2, D.man.position.y + 1.9) : TOP + (D.up && D.up.ph === 'peek' ? .5 : .17), D.up ? .02 : .0); } else { D.head.getWorldPosition(c); D.G.worldToLocal(c); c.y += .335; } N.c = N.c || c.clone(); N.c.lerp(c, 1 - Math.exp(-dt * 9)); N.stars.forEach((m, i) => { const a = time * 3.1 + i / 5 * Math.PI * 2, s = N.starK * (.8 + .25 * Math.sin(a)); m.visible = true; m.position.set(N.c.x + Math.cos(a) * .155, N.c.y + Math.sin(a) * .028 + Math.sin(time * 5 + i * 2) * .007, N.c.z + Math.sin(a) * .1); m.scale.setScalar(s); m.rotation.set(0, Math.sin(time * 2 + i) * .5, time * 1.6 + i); }); } else if (N.c) { N.c = null; for (const m of N.stars) m.visible = false; }
  if ((D.mood === 'fume' || D.mood === 'seethe') && !D.rag && !D.up) { N.hot -= dt; if (N.hot < 0) { N.hot = .13; D.head.getWorldPosition(a1); D.G.worldToLocal(a1); for (const s of [-1, 1]) { const q = N.steam.find(q => q.s === s && q.t > .8); if (q) { q.t = 0; q.m.visible = true; q.m.position.set(a1.x + s * .17, a1.y + .17, a1.z - .01); } } } }
  for (const q of N.steam) { if (!q.m.visible) continue; q.t += dt; N.fx = Math.max(N.fx, .1); if (q.t > .8) { q.m.visible = false; continue; } q.m.position.x += q.s * dt * .34 * (1 - q.t); q.m.position.y += dt * (.1 + q.t * .3); q.m.scale.setScalar(.05 + q.t * .16); q.m.material.opacity = .62 * Math.min(1, q.t * 14) * (1 - q.t / .8); }
  for (const c of N.chips) { if (!c.m.visible) continue; c.t += dt; if (c.t > 7) { c.m.visible = false; continue; } if (c.hop < 4) { c.v.y -= 7.5 * dt; c.m.position.addScaledVector(c.v, dt); c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt; const p = c.m.position, r = c.tooth ? .01 : .003; if (p.y < TOP + r && p.z > .14 && p.z < .72 && c.v.y < 0) { p.y = TOP + r; if (c.tooth) say(D, 'tink', Math.min(1, -c.v.y / 2)); c.v.set(c.v.x * .5, -c.v.y * .42, c.v.z * .45); c.w.multiplyScalar(.5); c.hop++; if (c.hop > 3) c.v.set(0, 0, 0); } else if (p.y < .7) c.m.visible = false; } }
}
export const busy = D => knocked(D) || D.nk.fx > 0 || D.nk.starK > .01 || D.nk.jolt > 0 || !!D.nk.shove || !!D.nk.side || D.nk.chips.some(c => c.m.visible && c.hop < 4);
