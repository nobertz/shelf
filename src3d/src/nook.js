// Home: the reading nook. A leaded stained-glass window with light pouring through it, a velvet window seat, tall shelves of
// old books, a brass lamp and a spiral staircase. Units are metres (hall.js stands it in the shared room).
import * as THREE from 'three';
import { rng } from './foliage.js';
import { make } from './props.js';
import { createWindow } from './panes.js';
import { MAHOGANY, DARK, PANEL, woodMat, brassMat, cloth, plank, merge, around, straight, follow, archPath, panelling, lathe, PROFILE, candle, flicker, bookRows, beamMat, rugTex } from './room.js';

export const WALL = -.62, EAST = 2.87, FROM = 6, LX = -.95, LZ = .55;   // where its wall is, how far it goes to the corner by the bookcase, and how far away you stand (hall.js), and where the lamp is
const WW = 1.62, WH = 2.75, WY = .96;   // the window

// Leaded glass, drawn pane by pane: a rose at the top, a border of small panes, and shards between them.
// Each pane is noted down as it's painted, so it can be broken later (panes.js).
let _glass; function glassTex(again) {
  if (_glass && !again) return _glass; const panes = []; let clip = null, out = null; const w = 960, h = Math.round(w * WH / WW), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), r = rng(41), R = w / 2, cx = R, cy = R * 1.06, rose = R * .62, bd = 74;
  const pal = ['#f0a92c', '#e2851f', '#f7cf6a', '#79ad3f', '#3f8a38', '#235f34', '#b5361f', '#d2602a', '#2f64a8', '#f5e4a8', '#9fcb52', '#c98a22'], arch = o => { g.beginPath(); g.moveTo(o, h - o); g.lineTo(o, R); g.arc(R, R, R - o, Math.PI, 0); g.lineTo(w - o, h - o); g.closePath(); };
  const hex = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), mix = (q, k) => `rgb(${hex(q).map(v => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k))))).join()})`;
  // one pane: colour that's never quite even, with streaks and seeds in the glass, darker where it meets the lead
  const pane = (pts, col, lead = 7) => {
    const k = (r() - .5) * .3, X = pts.reduce((a, p) => a + p[0], 0) / pts.length, Y = pts.reduce((a, p) => a + p[1], 0) / pts.length, S = Math.max(...pts.map(p => Math.hypot(p[0] - X, p[1] - Y))); panes.push({ pts, col, X, Y, clip, out }); const path = () => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); };
    g.save(); path(); g.clip(); const gr = g.createRadialGradient(X - S * .2, Y - S * .25, S * .05, X, Y, S * 1.05); gr.addColorStop(0, mix(col, .34 + k)); gr.addColorStop(.55, mix(col, k * .5)); gr.addColorStop(1, mix(col, -.36)); g.fillStyle = gr; g.fillRect(X - S, Y - S, S * 2, S * 2);
    const a = r() * 3; g.translate(X, Y); g.rotate(a); for (let i = 0; i < 9; i++) { g.fillStyle = r() < .55 ? `rgba(255,250,220,${.05 + r() * .1})` : `rgba(40,14,0,${.04 + r() * .08})`; g.beginPath(); g.ellipse((r() - .5) * S, (r() - .5) * S * 2, S * (.5 + r() * .7), S * (.02 + r() * .06), (r() - .5) * .3, 0, 7); g.fill(); } for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,240,.35)'; g.beginPath(); g.arc((r() - .5) * S * 1.4, (r() - .5) * S * 1.4, 1 + r() * 1.6, 0, 7); g.fill(); } g.restore();
    path(); g.lineJoin = 'round'; g.strokeStyle = '#120b06'; g.lineWidth = lead + 3; g.stroke(); g.strokeStyle = '#2c2018'; g.lineWidth = lead * .55; g.stroke(); g.strokeStyle = 'rgba(255,214,150,.16)'; g.lineWidth = 1.4; g.stroke();
  };
  g.fillStyle = '#120b06'; g.fillRect(0, 0, w, h); g.save(); arch(0); g.clip();
  // shards: each point's cell is the page cut down by the line halfway to every other point
  const P = []; for (let t = 0; P.length < 74 && t < 4000; t++) { const p = [r() * w, r() * h]; if (P.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 92) && Math.hypot(p[0] - cx, p[1] - cy) > rose * .84) P.push(p); }
  clip = g => { g.beginPath(); g.moveTo(bd, h - bd); g.lineTo(bd, R); g.arc(R, R, R - bd, Math.PI, 0); g.lineTo(w - bd, h - bd); g.closePath(); g.clip(); g.beginPath(); g.rect(0, 0, w, h); g.arc(cx, cy, rose + 6, 0, 7); g.clip('evenodd'); };
  out = (x, y) => Math.hypot(x - cx, y - cy) < rose || x < bd || x > w - bd || y > h - 6 || (y < R && Math.hypot(x - R, y - R) > R - bd);   // (this bit of it is behind something else)
  for (const p of P) { let c0 = [[0, 0], [w, 0], [w, h], [0, h]]; for (const q of P) { if (q === p) continue; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[0] - p[0], ny = q[1] - p[1], out = []; for (let i = 0; i < c0.length; i++) { const A = c0[i], B = c0[(i + 1) % c0.length], a = (A[0] - mx) * nx + (A[1] - my) * ny, b = (B[0] - mx) * nx + (B[1] - my) * ny; if (a <= 0) out.push(A); if (a * b < 0) { const t = a / (a - b); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); } } c0 = out; } if (c0.length > 2) { const low = p[1] / h; pane(c0, pal[Math.floor(r() * pal.length * (low > .75 ? .85 : 1))]); } }
  clip = out = null;
  // the rose
  const seg = (n, a, b, ph, col, bulge = 0) => { for (let i = 0; i < n; i++) { const t0 = (i + ph) / n * Math.PI * 2, t1 = (i + 1 + ph) / n * Math.PI * 2, pts = []; for (let k = 0; k <= 8; k++) { const t = t0 + (t1 - t0) * k / 8, q = b + bulge * Math.sin(k / 8 * Math.PI); pts.push([cx + Math.cos(t) * q, cy + Math.sin(t) * q]); } for (let k = 8; k >= 0; k--) { const t = t0 + (t1 - t0) * k / 8; pts.push([cx + Math.cos(t) * a, cy + Math.sin(t) * a]); } pane(pts, col(i), 6); } };
  g.beginPath(); g.arc(cx, cy, rose, 0, 7); g.fillStyle = '#120b06'; g.fill();
  seg(24, rose * .82, rose * .99, 0, i => ['#235f34', '#f0a92c'][i % 2]); seg(12, rose * .4, rose * .72, .5, i => ['#b5361f', '#e2851f', '#2f64a8'][i % 3], rose * .085); seg(12, rose * .22, rose * .4, 0, i => i % 2 ? '#f7cf6a' : '#3f8a38'); seg(6, rose * .06, rose * .22, 0, i => i % 2 ? '#2f64a8' : '#b5361f'); pane(Array.from({ length: 28 }, (_, i) => [cx + Math.cos(i / 14 * Math.PI) * rose * .085, cy + Math.sin(i / 14 * Math.PI) * rose * .085]), '#f7cf6a');
  g.lineWidth = 15; g.strokeStyle = '#120b06'; g.beginPath(); g.arc(cx, cy, rose, 0, 7); g.stroke();
  // the border
  const bp = []; const step = 92; for (let y = h - 6; y > R; y -= step) bp.push([[6, y], [bd, y], [bd, Math.max(R, y - step)], [6, Math.max(R, y - step)]], [[w - 6, y], [w - bd, y], [w - bd, Math.max(R, y - step)], [w - 6, Math.max(R, y - step)]]); const n = 16; for (let i = 0; i < n; i++) { const a0 = Math.PI + i / n * Math.PI, a1 = Math.PI + (i + 1) / n * Math.PI, q = (a, o) => [R + Math.cos(a) * (R - o), R + Math.sin(a) * (R - o)], am = (a0 + a1) / 2; bp.push([q(a0, 6), q(am, 6), q(a1, 6), q(a1, bd), q(am, bd), q(a0, bd)]); }
  bp.forEach((p, i) => pane(p, ['#c98a22', '#b5361f', '#f0a92c', '#235f34'][Math.floor(i / 2) % 4])); g.lineWidth = 13; g.strokeStyle = '#120b06'; arch(bd); g.stroke(); arch(5); g.lineWidth = 12; g.stroke(); g.restore();
  // the lead round some panes again, once their glass is gone
  const lead = (g, list) => { for (const i of list) { const q = panes[i]; g.save(); if (q.clip) q.clip(g); g.beginPath(); q.pts.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.lineJoin = 'round'; g.strokeStyle = '#120b06'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#3a2c20'; g.lineWidth = 3.4; g.stroke(); g.restore(); }
    g.save(); g.beginPath(); g.moveTo(0, h); g.lineTo(0, R); g.arc(R, R, R, Math.PI, 0); g.lineTo(w, h); g.closePath(); g.clip(); g.strokeStyle = '#120b06'; g.lineWidth = 15; g.beginPath(); g.arc(cx, cy, rose, 0, 7); g.stroke(); const A = o => { g.beginPath(); g.moveTo(o, h - o); g.lineTo(o, R); g.arc(R, R, R - o, Math.PI, 0); g.lineTo(w - o, h - o); g.closePath(); g.stroke(); }; g.lineWidth = 13; A(bd); g.lineWidth = 12; A(5); g.restore(); };
  if (_glass) _glass.dispose(); _glass = new THREE.CanvasTexture(c); _glass.userData = { canvas: c, panes, lead }; _glass.colorSpace = THREE.SRGBColorSpace; _glass.anisotropy = 8; return _glass;
}

export function createNook(R, H) {
  const lights = [], { glowTex } = H, G = new THREE.Group(); R.scene.add(G);
  const add = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = geo.isObject3D ? geo : new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; G.add(m); return m; };
  const wood = woodMat(MAHOGANY, .4, .6), dark = woodMat(DARK, .45, .5), wallM = woodMat(0x442a1d, .55, 0), brass = brassMat(), iron = new THREE.MeshStandardMaterial({ color: 0x2a211b, metalness: .85, roughness: .42, envMap: brass.envMap, envMapIntensity: .9 });

  // rug, panelled wall (the floor is in hall.js)
  const rug = add(new THREE.CircleGeometry(1.3, 72), new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 1 }), -.1, .008, 1.75, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.3, 1, 1);
  add(panelling(-3 * EAST, EAST, 0, 6.2, WALL, 8, [[4.1, 5.9]], 1.4), wallM, 0, 0, 0, false);
  // the window: glass, bars, and a carved arch round it
  const glass = add(new THREE.PlaneGeometry(WW, WH), new THREE.MeshBasicMaterial({ map: glassTex(), toneMapped: false, fog: false, alphaTest: .5 }), 0, WY + WH / 2, -.6, false); glass.receiveShadow = false; const p = glass.geometry.attributes.position; glass.geometry = new THREE.ShapeGeometry((() => { const s = new THREE.Shape(), r = WW / 2; s.moveTo(-r, -WH / 2); s.lineTo(r, -WH / 2); s.lineTo(r, WH / 2 - r); s.absarc(0, WH / 2 - r, r, 0, Math.PI, false); s.lineTo(-r, -WH / 2); return s; })(), 48); const q = glass.geometry.attributes; for (let i = 0; i < q.position.count; i++) q.uv.setXY(i, q.position.getX(i) / WW + .5, q.position.getY(i) / WH + .5);
  const bars = [plank(.03, WH - WW * .82, .05, 'y', 0, WY + (WH - WW * .82) / 2, -.58, .01)]; for (const y of [.52, 1.04]) bars.push(plank(WW, .026, .045, 'x', 0, WY + y, -.58, .01)); add(merge(bars), iron);
  const path = archPath(WW, WH, WY, 48), pr = [[-.012, 0, 1], [-.012, .06, 1], [.012, .085], [.04, .09], [.055, .075, 1], [.075, .075, 1], [.085, .11], [.115, .125], [.145, .11], [.155, .075, 1], [.2, .075, 1], [.21, .1], [.235, .105], [.25, .08], [.25, 0]]; add(follow(pr, path, -.62), wood);
  const beads = []; for (let i = 0; i < 46; i++) { const a = i / 45 * Math.PI, s = new THREE.SphereGeometry(.0115, 8, 6); s.translate(Math.cos(a) * (WW / 2 + .178), WY + WH - WW / 2 + Math.sin(a) * (WW / 2 + .178), -.542); beads.push(s); } beads.push(plank(.17, .24, .16, 'y', 0, WY + WH + .13, -.55, .03), plank(.22, .04, .2, 'x', 0, WY + WH + .26, -.55, .014)); add(merge(beads), wood);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd08a, transparent: true, opacity: .24, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(3.8, 4.8, 1); halo.position.set(0, WY + WH * .55, -.2); G.add(halo);
  // sill and window seat
  add(merge([plank(WW + .72, .05, .44, 'x', 0, WY - .02, -.42, .016), plank(WW + .6, .05, .34, 'x', 0, WY - .07, -.44, .016)]), wood);
  add(merge([plank(2.5, .46, .7, 'x', 0, .25, -.26, .01), plank(2.6, .045, .8, 'x', 0, .5, -.25, .015), panelling(-1.25, 1.25, .06, .46, .092, 4, [[.1, .43]], .8), around(PROFILE.base(.5), 2.5, .7, 0, -.26)]), wood);
  const velvet = new THREE.MeshPhysicalMaterial({ color: 0x24472a, roughness: .85, sheen: 1, sheenColor: new THREE.Color(0x9cc27a), sheenRoughness: .4 }), cg = new THREE.BoxGeometry(2.44, .16, .72, 72, 2, 22), cp = cg.attributes.position;
  for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), z = cp.getZ(i), ex = Math.max(0, Math.abs(x) - 1.16) / .06, ez = Math.max(0, Math.abs(z) - .3) / .06; if (cp.getY(i) > .05) { const u = x / .3, v = z / .24, a = Math.abs(Math.sin((u + v) * Math.PI / 1)) * Math.abs(Math.sin((u - v) * Math.PI / 1)); cp.setY(i, .062 + .034 * Math.pow(a, .45) - .03 * Math.min(1, Math.hypot(ex, ez))); } } cg.computeVertexNormals(); add(cg, velvet, 0, .605, -.25);
  const loose = []; const pillow = (x, z, col, rz, k = 1, trim = 0xc98a2e) => { const g = new THREE.SphereGeometry(1, 44, 28), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), t = Math.atan2(Y, X), r = Math.min(1, Math.hypot(X, Y)), e = r * Math.pow(Math.pow(Math.abs(Math.cos(t)), 5) + Math.pow(Math.abs(Math.sin(t)), 5), -.2); a.setXYZ(i, Math.cos(t) * e * .24, Math.sin(t) * e * .225, Math.sign(a.getZ(i)) * .1 * Math.pow(1 - Math.pow(r, 2.6), .7)); } g.computeVertexNormals(); const m = add(g, new THREE.MeshPhysicalMaterial({ color: col, roughness: .85, sheen: 1, sheenColor: new THREE.Color(col).lerp(new THREE.Color(0xffd9a0), .5), sheenRoughness: .45 }), x, .69 + .21 * k, z); m.rotation.set(-.2, 0, rz); m.scale.setScalar(k); loose.push([m, k]);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { const d = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), cloth(trim)); d.position.set(s * .225, t * .21, 0); m.add(d); } };
  pillow(-.8, -.085, 0x2f5a2a, .1); pillow(-.47, -.03, 0xa86e22, -.12, .82, 0x6a2418); pillow(.8, -.085, 0x7a2418, -.1);
  // (they're put in the room first, so their size is right)
  const props = () => { for (const [m, k] of loose) { const like = { position: m.position.clone(), quaternion: m.quaternion.clone() }; make(R, G, [m], { kind: 'pillow', area: 'nook', mass: .5, soft: true, half: [.21 * k, .195 * k, .085 * k], like }); } return make(R, G, lampBits, { kind: 'floorlamp', area: 'nook', fixed: true, mass: 5, snd: 'clang', shapes: [[.176, .025, .176, .025], [.028, .86, .028, .88], [.245, .165, .245, 1.92]] }); };

  // shelves of old books on either side
  const rows = [], fr = []; for (const s of [-1, 1]) {
    const x0 = s < 0 ? -2.6 : 1.12, x1 = x0 + 1.48, xm = (x0 + x1) / 2; fr.push(plank(1.52, 4.7, .05, 'y', xm, 2.35, -.6), plank(.07, 4.6, .44, 'y', x0, 2.3, -.36, .01), plank(.07, 4.6, .44, 'y', x1, 2.3, -.36, .01));
    for (let i = 0; i <= 9; i++) { const y = .3 + i * .475; fr.push(plank(1.46, .035, .42, 'x', xm, y, -.37, .008)); if (i < 9) rows.push({ x0: x0 + .04, x1: x1 - .04, y: y + .018, z: -.2, h: .44 }); }
    const c = around(PROFILE.cornice(.7), 1.56, .46, 4.5, -.36); c.translate(xm, 0, 0); const b = around(PROFILE.base(.9), 1.56, .46, 0, -.36); b.translate(xm, 0, 0); fr.push(c, b, plank(1.56, .3, .45, 'x', xm, .15, -.36));
  }
  add(merge(fr), dark); G.add(bookRows(rows, 12));

  // floor lamp
  const lx = LX, lz = LZ, ly = 1.8; add(lathe([[0, 0], [.17, 0], [.178, .012], [.165, .026], [.12, .034], [.05, .05], [.03, .08], [.02, .12], [.0145, .2], [.0145, .8], [.03, .82], [.034, .845], [.02, .87], [.0135, .9], [.0135, 1.66], [.024, 1.68], [.01, 1.72], [0, 1.72]], 36), brass, lx, 0, lz); const lampBits = [G.children[G.children.length - 1]];
  const sg = new THREE.CylinderGeometry(.13, .255, .32, 96, 6, true), sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) { const a = Math.atan2(sp.getZ(i), sp.getX(i)), r = Math.hypot(sp.getX(i), sp.getZ(i)), v = sp.getY(i) / .32 + .5, k = r * (1 + .022 * Math.sin(a * 32)) - .03 * Math.sin(v * Math.PI); sp.setX(i, Math.cos(a) * k); sp.setZ(i, Math.sin(a) * k); } sg.computeVertexNormals();
  const shade = add(sg, new THREE.MeshStandardMaterial({ color: 0xe8b56a, emissive: 0xffa24a, emissiveIntensity: 1.5, side: THREE.DoubleSide, roughness: .9 }), lx, ly + .12, lz, false); const rim = add(merge([new THREE.TorusGeometry(.254, .0075, 8, 64), new THREE.TorusGeometry(.13, .006, 8, 48).translate(0, 0, .32)]), brass, lx, ly - .04, lz, false); rim.rotation.x = -Math.PI / 2;
  const fg = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; fg.push(new THREE.CylinderGeometry(.0028, .004, .045, 5).translate(Math.cos(a) * .254, -.028, Math.sin(a) * .254)); } add(merge(fg), cloth(0xc98a2e), lx, ly - .04, lz, false);
  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffa850, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending })); lampGlow.scale.set(2.3, 2.3, 1); lampGlow.position.set(lx, ly + .1, lz + .06); G.add(lampGlow); lampBits.push(...G.children.slice(G.children.indexOf(lampBits[0]) + 1));   // (it can be knocked over)
  // the spiral staircase: wooden treads round an iron column, tied together by a curved board under their ends, with a
  // plain iron railing that starts from a post on the floor
  const st = new THREE.Group(); st.position.set(1.2, 0, .85); G.add(st); const nS = 22, rise = .185, turn = .3, R0 = .58, A0 = 3.3, steps = [], irons = [new THREE.CylinderGeometry(.05, .05, nS * rise + 1, 24).translate(0, (nS * rise + 1) / 2, 0)];
  const ang = t => A0 + t * turn, at = (t, r, y) => new THREE.Vector3(Math.cos(ang(t)) * r, y, -Math.sin(ang(t)) * r);
  for (let i = 0; i < nS; i++) {
    const a = ang(i), y = (i + 1) * rise, w = turn * .56, sh = new THREE.Shape(); sh.moveTo(.045, -.04); sh.lineTo(Math.cos(w) * R0, -Math.sin(w) * R0); sh.absarc(0, 0, R0, -w, w, false); sh.lineTo(.045, .04); sh.lineTo(.045, -.04);
    const g = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 8 }); g.rotateX(-Math.PI / 2); g.rotateY(a); g.translate(0, y - .038, 0); const u = g.attributes.uv, P = g.attributes.position, c = Math.cos(a), n = Math.sin(a); for (let k = 0; k < u.count; k++) { const x = P.getX(k), z = P.getZ(k); u.setXY(k, (x * n + z * c) * .25 + i * .37, (x * c - z * n) * .5 + (P.getY(k) - y) + i * .61); } steps.push(g);
    for (const f of [-.25, .25]) { const q = at(i + f, R0 - .035, 0); irons.push(new THREE.CylinderGeometry(.0075, .0075, .86 + f * rise, 8).translate(q.x, y + (.86 + f * rise) / 2, q.z)); }
  }
  const helix = (r, dy, t0, t1, n = 150) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return at(t, r, (t + 1) * rise + dy); });
  // the curved board: a helical band with some thickness to it
  const band = (r0, r1, y0, y1) => { const n = 160, L = [[r1, y1], [r1, y0], [r0, y0], [r0, y1], [r1, y1]], pos = [], uv = [], idx = []; for (let k = 0; k < 4; k++) { const o = pos.length / 3; for (let i = 0; i <= n; i++) { const t = -.5 + nS * i / n; for (const [r, y] of [L[k], L[k + 1]]) { const p = at(t, r, Math.max(0, (t + 1) * rise + y)); pos.push(p.x, p.y, p.z); uv.push(t * .11, (y + r) * .5); } if (i < n) { const e = o + i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const stairW = woodMat(MAHOGANY, .4, .5); stairW.side = THREE.DoubleSide; steps.push(band(R0 - .012, R0 + .022, -.2, .035)); const sm = new THREE.Mesh(merge(steps), stairW); sm.castShadow = sm.receiveShadow = true; st.add(sm);
  const im = new THREE.Mesh(merge(irons), iron); im.castShadow = true; st.add(im);
  const rail = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix(R0 - .035, .87, -.6, nS)), 260, .024, 12, false), ru = rail.attributes.uv; for (let i = 0; i < ru.count; i++) ru.setXY(i, ru.getX(i) * 8, ru.getY(i) * .1); const rm = new THREE.Mesh(rail, wood); rm.castShadow = true; st.add(rm);
  const np = at(-.75, R0 - .03, 0), nh = .25 * rise + .92, post = new THREE.Mesh(merge([plank(.09, nh, .09, 'y', 0, nh / 2, 0, .01), plank(.12, .12, .12, 'y', 0, .06, 0, .01), plank(.115, .03, .115, 'x', 0, nh, 0, .01), new THREE.SphereGeometry(.045, 20, 14).translate(0, nh + .05, 0)]), wood); post.position.copy(np); post.rotation.y = ang(-.75); post.castShadow = true; st.add(post);

  // light through the window, and its colours on the floor
  const rays = new THREE.Group(); G.add(rays); [0xffd08a, 0xffe2a8, 0xe6e89a, 0xffb866, 0xffe0a8].forEach((c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.55 + (i % 3) * .16, 5.4).translate(0, -2.7, 0), beamMat(c, .09)); m.position.set(-.5 + i * .25, WY + WH * .74 - (i % 2) * .35, -.45); m.rotation.set(-.98 - (i % 3) * .07, (i - 2) * .06, .1 - i * .05); m.renderOrder = 3; rays.add(m); });
  const pool = add(new THREE.PlaneGeometry(1.7, 2.7), new THREE.MeshBasicMaterial({ map: glassTex(), transparent: true, opacity: .05, depthWrite: false, blending: THREE.AdditiveBlending }), .1, .014, 1.95, false); pool.rotation.x = -Math.PI / 2; pool.rotation.z = .15;

  let first = true; const win = createWindow({ G, glass, WW, WH, WY, Z: -.6 }, () => { const t = first ? glassTex() : glassTex(true); first = false; glass.material.map = pool.material.map = t; return { ...t.userData, sheet: t }; }, { dot: H.dotTex, scale: H.scale });

  const N = { G, props: () => { N.lampT = props(); }, win, hit: 0, rays, halo, lampGlow, shade, lights, pose: { p: new THREE.Vector3(.05, 1.28, FROM), t: new THREE.Vector3(0, 1.1, -.6) }, lampPos: new THREE.Vector3(lx + .12, ly + .1, lz + .25), lampUp: new THREE.Vector3(lx + .12, ly + .1, lz + .25), lampT: null, out: 0, lamp2: new THREE.Vector3(.3, 1.6, .7) }; return N;
}
const w1 = new THREE.Vector3();
export function nookTick(N, t, dt = 0) {
  N.rays.children.forEach((m, i) => { m.material.uniforms.k.value = .085 + Math.sin(t * .35 + i * 1.9) * .03; }); flicker(N.lights, t); N.halo.material.opacity = .22 + Math.sin(t * .4) * .04;
  const on = N.win.tick(t, dt);
  if (N.hit > 0) { N.hit = Math.max(0, N.hit - .035); N.halo.material.opacity += N.hit * .3; }   // (something hit the glass)
  // the light goes with the lamp when it's knocked over, and flickers as it lands
  const T = N.lampT; if (T && T.state !== 'home') { N.out += dt; N.G.worldToLocal(N.shade.getWorldPosition(w1)); w1.x += .06; w1.y = Math.max(.3, w1.y + .08); w1.z += .22; N.lampPos.lerp(w1, .35); } else { N.out = 0; N.lampPos.copy(N.lampUp); }
  const f = (N.out > .25 && N.out < 1.7 && Math.sin(t * 43) + Math.sin(t * 71) > .35 ? .25 : 1) * (.94 + Math.sin(t * 6.1) * .02 + Math.sin(t * 11.7) * .012); N.flick = f; N.lampGlow.material.opacity = .8 * f; N.shade.material.emissiveIntensity = 1.5 * f; return on;
}
