// The bay window: reading on a cushioned window seat upstairs on a warm autumn afternoon, with a cat beside you (cat.js).
// Out of the window: the road going off to the left, and the neighbor's house straight ahead, with his maple, his pumpkins
// and the leaves he's raking (neighbor.js). The middle window slides up, and then things can be thrown out of it.
// Same coordinates as the other rooms: the viewer sits at the origin looking toward -z. The yard is y = YD.gy.
import * as THREE from 'three';
import { glowMap, Foliage, noiseMap, barkMaps, limb, mergeAll, placed, rng, cv } from './foliage.js';
import { asphaltTex, slabTex } from './city.js';
import { parkedCar } from './traffic.js';
import { blobShadow } from './park.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function tex(c, rep, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const GY = -2.0, HA = Math.atan2(-.6, .8);
export const YD = {
  gy: GY, seat: .42, sill: .445,
  win: { z: -1.9, hw: .42, y0: .46, y1: 2.06, mid: 1.3, sx: 1.0, sz: -1.1 },   // the middle window, and where the angled side windows end
  pile: V3(.55, GY, -12.7), tree: V3(3.55, GY, -13), can: null,
  house: { x: 3.6, z: -17.3, a: HA, W: 6.4, D: 6, H: 4.5, rise: 2.1 },          // its near corner; the front faces the road, turned a little toward you
  x: [-11, 7.5], z: -24,                                                         // nothing thrown goes further than this
  away: V3(6.3, GY, -15.8),                                                      // where he goes to swap tools, out of sight behind the maple
  basket: V3(.06, GY, -3.05),
  cat: V3(.275, .42, -1.47),
  cols: [], pumpkins: [],
};
// the edge of the road: it runs away from you on the left, leaning in a little
export const curbX = z => -3.95 + (-z - 9) * .1;
const hx = (x, z) => YD.house.x + .8 * x - .6 * z, hz = (x, z) => YD.house.z + .6 * x + .8 * z;   // a place by the house (x along its front, z out from it)
const inHouse = (x, z) => { const dx = x - YD.house.x, dz = z - YD.house.z; return [dx * .8 + dz * .6, -dx * .6 + dz * .8]; };
// the roof over a spot, or null
export function roofY(x, z) { const H = YD.house, [a, b] = inHouse(x, z); if (a < -H.W - .35 || a > .35 || b > .45 || b < -H.D - .45) return null; return GY + H.H - .3 + (H.rise + .3) * (1 - Math.abs(b + H.D / 2) / (H.D / 2 + .45)); }
export const onRoad = (x, z) => x < curbX(z) - .05 && x > curbX(z) - 5.2;
export const yardY = (x, z) => x < curbX(z) ? GY - .1 : GY;

/* ---------------- textures ---------------- */
function speckle(g, W, H, r, dark, light) { const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const k = r(), q = k < .5 ? -k * 2 * dark * r() : (k - .5) * 2 * light * r(); d[i] += q; d[i + 1] += q; d[i + 2] += q; } g.putImageData(im, 0, 0); }
// a chunky knitted blanket in pumpkin orange and cream
export function knitTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(18); g.fillStyle = '#9c4a24'; g.fillRect(0, 0, N, N);
  const S = 16; for (let y = 0; y < N / S; y++) for (let x = 0; x < N / S; x++) {
    const band = y % 16, cream = band === 3 || band === 4 || band === 8, k = .86 + r() * .24, col = cream ? [226, 204, 166] : band === 6 ? [196, 132, 46] : [164, 76, 38];
    for (const s of [0, 1]) { const px = x * S + (s ? S / 2 : 0), py = y * S; for (const [o, q] of [[0, .62], [1.6, 1]]) { g.fillStyle = `rgb(${col[0] * k * q | 0},${col[1] * k * q | 0},${col[2] * k * q | 0})`; g.beginPath(); g.ellipse(px + S / 4, py + S / 2 + 2 - o, S * .24, S * .6, s ? .5 : -.5, 0, 7); g.fill(); } }
  }
  speckle(g, N, N, r, 16, 12); return tex(c, true);
}
function cushionTex() { // corduroy: soft ribs
  const N = 256, c = cv(N, N), g = c.getContext('2d'), r = rng(19); g.fillStyle = '#6d7f62'; g.fillRect(0, 0, N, N);
  for (let x = 0; x < N; x += 8) { const q = g.createLinearGradient(x, 0, x + 8, 0); q.addColorStop(0, 'rgba(30,40,28,.55)'); q.addColorStop(.45, 'rgba(178,194,160,.28)'); q.addColorStop(1, 'rgba(30,40,28,.5)'); g.fillStyle = q; g.fillRect(x, 0, 8, N); }
  for (let i = 0; i < 20; i++) { const x = r() * N, y = r() * N, R = 20 + r() * 50, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, r() < .5 ? 'rgba(210,220,190,.12)' : 'rgba(30,40,28,.12)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; for (const o of [0, N, -N]) g.fillRect(x - R + o, y - R, R * 2, R * 2); }
  speckle(g, N, N, r, 14, 12); return tex(c, true);
}
function lawnTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(20); g.fillStyle = '#77803a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 40; i++) { const x = r() * N, y = r() * N, R = 30 + r() * 90, k = r(); for (const ox of [0, N, -N]) for (const oy of [0, N, -N]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); q.addColorStop(0, k < .5 ? 'rgba(64,78,28,.28)' : 'rgba(178,160,76,.24)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x + ox - R, y + oy - R, R * 2, R * 2); } }
  for (let i = 0; i < 15000; i++) { const x = r() * N, y = r() * N, l = 4 + r() * 8, k = r(); g.strokeStyle = k < .45 ? `rgba(56,70,24,${.2 + r() * .3})` : k < .85 ? `rgba(150,158,72,${.2 + r() * .3})` : `rgba(206,188,110,${.2 + r() * .25})`; g.lineWidth = 1 + r() * .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 5, y - l); g.stroke(); }
  return tex(c, true);
}
const LEAF_COL = ['#c8481c', '#dd7a1e', '#e8a72c', '#b8341c', '#d4601a', '#eec04a', '#a85a22', '#8a4a20'];
// four fallen leaves, pale so each can be tinted
function leafSheet() {
  const N = 256, H = N / 2, c = cv(N, N), g = c.getContext('2d'), r = rng(41); g.clearRect(0, 0, N, N);
  for (let q = 0; q < 4; q++) {
    g.save(); g.translate((q % 2) * H + H / 2, (q >> 1) * H + H / 2); g.fillStyle = '#e9e4da'; g.strokeStyle = '#e9e4da'; g.lineJoin = 'round'; g.beginPath(); const R = H * .43;
    if (q < 2) { // a maple leaf: five points, each with a couple of teeth
      const T = [[-2.35, .62], [-1.2, .92], [0, 1], [1.2, .92], [2.35, .62]]; g.moveTo(0, R * .36);
      for (const [a, k] of T) { const L = R * k, dir = (b, l) => [Math.sin(b) * l, -Math.cos(b) * l + R * .06]; g.lineTo(...dir(a - .5, L * .34)); g.lineTo(...dir(a - .34, L * .7)); g.lineTo(...dir(a - .17, L * .66)); g.lineTo(...dir(a, L)); g.lineTo(...dir(a + .17, L * .66)); g.lineTo(...dir(a + .34, L * .7)); }
      g.closePath(); g.fill(); g.lineWidth = 4; g.beginPath(); g.moveTo(0, R * .1); g.lineTo(q ? 5 : -5, R * .98); g.stroke();
      g.strokeStyle = 'rgba(70,40,24,.45)'; g.lineWidth = 2; for (const [a, k] of T) { g.beginPath(); g.moveTo(0, R * .2); g.lineTo(Math.sin(a) * R * k * .8, -Math.cos(a) * R * k * .8 + R * .06); g.stroke(); }
    } else { // an oval one, and a long wavy one
      const w = q === 2 ? .52 : .36; g.moveTo(0, -R); for (let k = 0; k <= 12; k++) { const t = k / 12, y = -R + t * R * 1.7, x = Math.sin(Math.pow(t, .8) * PI) * R * w * (1 + (q === 3 ? .22 * Math.sin(t * 24) : .04 * Math.sin(t * 40))); g.lineTo(x, y); } for (let k = 12; k >= 0; k--) { const t = k / 12, y = -R + t * R * 1.7, x = -Math.sin(Math.pow(t, .8) * PI) * R * w * (1 + (q === 3 ? .22 * Math.sin(t * 24 + 1) : .04 * Math.sin(t * 40 + 1))); g.lineTo(x, y); } g.closePath(); g.fill(); g.lineWidth = 4; g.beginPath(); g.moveTo(0, R * .6); g.lineTo(4, R); g.stroke();
      g.strokeStyle = 'rgba(70,40,24,.42)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -R * .9); g.lineTo(0, R * .7); g.stroke(); for (let k = 1; k < 6; k++) for (const s of [-1, 1]) { const y = -R * .7 + k * R * .25; g.beginPath(); g.moveTo(0, y + 8); g.lineTo(s * R * w * .7 * Math.sin(k / 6 * PI), y - 6); g.stroke(); }
    }
    for (let i = 0; i < 10; i++) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(90,50,26,${.08 + r() * .14})`; g.beginPath(); g.arc((r() - .5) * R * 1.4, (r() - .5) * R * 1.4, 2 + r() * 7, 0, 7); g.fill(); }
    g.restore();
  }
  return tex(c);
}
// a deep heap of leaves, seen up close
function litterTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(42), L = leafSheet().image, t = cv(128, 128), q = t.getContext('2d'); g.fillStyle = '#7a3a18'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 620; i++) { const k = i / 620, cell = r() * 4 | 0; q.globalCompositeOperation = 'copy'; q.drawImage(L, (cell % 2) * 128, (cell >> 1) * 128, 128, 128, 0, 0, 128, 128); q.globalCompositeOperation = 'multiply'; q.fillStyle = LEAF_COL[r() * 8 | 0]; q.fillRect(0, 0, 128, 128); q.globalCompositeOperation = 'destination-in'; q.drawImage(L, (cell % 2) * 128, (cell >> 1) * 128, 128, 128, 0, 0, 128, 128); const s = 46 + r() * 34, x = r() * N, y = r() * N, a = r() * 6.3; for (const ox of [0, N, -N]) for (const oy of [0, N, -N]) { if (x + ox < -50 || x + ox > N + 50 || y + oy < -50 || y + oy > N + 50) continue; g.save(); g.translate(x + ox, y + oy); g.rotate(a); g.shadowColor = 'rgba(40,14,4,.7)'; g.shadowBlur = 6; g.shadowOffsetY = 2; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(t, -s / 2, -s / 2, s, s); g.restore(); } if (k < .5 && i % 40 === 0) { g.fillStyle = 'rgba(60,24,8,.16)'; g.fillRect(0, 0, N, N); } }
  return tex(c, true);
}

/* ---------------- his house ---------------- */
function siding(W, H, P, paint, seed) { // painted boards, with windows let into them
  const c = cv(Math.round(W * P), Math.round(H * P)), g = c.getContext('2d'), r = rng(seed), h = c.height, X = x => x * P, Y = y => h - y * P; g.fillStyle = '#d9cfb4'; g.fillRect(0, 0, c.width, h);
  for (let y = 0; y < H; y += .17) { const k = .94 + r() * .08; g.fillStyle = `rgb(${222 * k | 0},${212 * k | 0},${184 * k | 0})`; g.fillRect(0, Y(y + .17), c.width, .17 * P); g.fillStyle = 'rgba(92,78,58,.42)'; g.fillRect(0, Y(y) - 2, c.width, 2.5); g.fillStyle = 'rgba(255,250,232,.3)'; g.fillRect(0, Y(y + .17), c.width, 1.5); }
  const box = (x, y, w, hh, col) => { g.fillStyle = col; g.fillRect(X(x), Y(y + hh), w * P, hh * P); };
  const win = (x, y, w, hh, warm, shut = true) => { // green shutters, white frames, a curtain, and somebody's lamp on
    if (shut) for (const s of [-1, 1]) { const sx = s < 0 ? x - w * .46 : x + w * 1.08; box(sx, y - .03, w * .38, hh + .06, '#3d5b4c'); for (let k = .06; k < hh; k += .09) box(sx + .05, y + k, w * .38 - .1, .03, 'rgba(18,34,28,.55)'); }
    box(x - .08, y - .08, w + .16, hh + .16, '#f4eedd'); box(x - .12, y - .14, w + .24, .07, '#fbf6e8'); const q = g.createLinearGradient(0, Y(y + hh), 0, Y(y)); if (warm) { q.addColorStop(0, '#f6c980'); q.addColorStop(1, '#c98a4a'); } else { q.addColorStop(0, '#9fb6bd'); q.addColorStop(.6, '#5f7277'); q.addColorStop(1, '#42504f'); } g.fillStyle = q; g.fillRect(X(x), Y(y + hh), w * P, hh * P);
    for (const s of [0, 1]) { g.fillStyle = 'rgba(248,240,220,.78)'; g.beginPath(); const a = X(s ? x + w : x), d = s ? -1 : 1; g.moveTo(a, Y(y + hh)); g.lineTo(a + d * w * .42 * P, Y(y + hh)); g.quadraticCurveTo(a + d * w * .3 * P, Y(y + hh * .4), a + d * w * .12 * P, Y(y + hh * .28)); g.lineTo(a + d * w * .16 * P, Y(y)); g.lineTo(a, Y(y)); g.fill(); }
    box(x, y + hh / 2 - .025, w, .05, '#f4eedd'); box(x + w / 2 - .018, y, .036, hh, '#f4eedd');
  };
  paint({ g, X, Y, P, box, win }); speckle(g, c.width, h, r, 10, 8); return tex(c);
}
function shingleTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(52); g.fillStyle = '#5b443d'; g.fillRect(0, 0, N, N);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 12; x++) { const k = .74 + r() * .46, px = x * 44 + (y % 2) * 22; g.fillStyle = `rgb(${112 * k | 0},${82 * k | 0},${72 * k | 0})`; g.fillRect(px + 1, y * 32, 42, 30); g.fillStyle = 'rgba(26,16,14,.45)'; g.fillRect(px, y * 32 + 28, 44, 4); }
  speckle(g, N, N, r, 22, 18); return tex(c, true);
}

/* ---------------- sky ---------------- */
function skyMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, NZ: { value: noiseMap() } }, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec3 vD;uniform float T;uniform sampler2D NZ;
void main(){vec3 d=normalize(vD);float el=asin(clamp(d.y,-1.,1.)),az=atan(d.x,-d.z);
 vec3 c=mix(vec3(1.,.87,.66),vec3(.93,.84,.72),smoothstep(.02,.16,el));c=mix(c,vec3(.60,.74,.82),smoothstep(.1,.42,el));c=mix(c,vec3(.36,.56,.74),smoothstep(.4,1.1,el));
 c+=vec3(1.,.66,.3)*exp(-pow(az+.95,2.)*2.2)*.2*(1.-smoothstep(.1,.9,el));
 vec2 q=vec2(az*.5+T*.0013,el*1.9);float n=texture2D(NZ,q).r*.62+texture2D(NZ,q*vec2(2.2,2.)+.3).g*.38,u=texture2D(NZ,q+vec2(.02,-.05)).r*.62+texture2D(NZ,(q+vec2(.02,-.05))*vec2(2.2,2.)+.3).g*.38;
 float a=smoothstep(.5,.68,n)*smoothstep(.05,.2,el);vec3 cl=mix(vec3(.86,.78,.74),vec3(1.,.97,.9),clamp(.5+(n-u)*5.,0.,1.));
 gl_FragColor=vec4(mix(c,cl,a*.8),1.);}`,
  });
}
function envFor(renderer) {
  const c = cv(256, 128), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 128);
  q.addColorStop(0, '#7fa6c0'); q.addColorStop(.4, '#dfe2d8'); q.addColorStop(.49, '#ffe2ae'); q.addColorStop(.51, '#8a7a3c'); q.addColorStop(1, '#5a4a28'); g.fillStyle = q; g.fillRect(0, 0, 256, 128);
  const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer), e = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose(); return e;
}

export function buildYard(parent, renderer) {
  const grp = new THREE.Group(); parent.add(grp); const T = { value: 0 }, C = YD.cols, W = YD.win; C.length = 0;
  const env = envFor(renderer), std = o => new THREE.MeshStandardMaterial({ envMap: env, envMapIntensity: .5, ...o }), r = rng(77);
  const colored = (g, hex) => { const k = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const box = (w, h, d, x, y, z, ry = 0) => placed(new THREE.BoxGeometry(w, h, d), x, y, z, ry);
  const SUN = V3(-.8, .5, .2).normalize();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(28.8, 32, 16), skyMat()); sky.renderOrder = -2; grp.add(sky);

  /* ================= the window seat ================= */
  const room = new THREE.Group(); grp.add(room);
  // the bay, from above: along the middle window, round the two angled ones, and back along the alcove
  const ring = (inset, back) => { const s = new THREE.Shape(), a = W.hw - inset * .4, b = W.sx - inset, zc = -W.z - inset, zs = -W.sz - inset * .4; s.moveTo(-b, -back); s.lineTo(b, -back); s.lineTo(b, zs); s.lineTo(a, zc); s.lineTo(-a, zc); s.lineTo(-b, zs); s.closePath(); return s; };
  const slabOf = (shape, y0, y1, bevel) => { const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(.001, y1 - y0 - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 4 }); g.rotateX(-PI / 2); g.translate(0, y0 + bevel, 0); return g; };
  const wood = [], WHITE = 0xe9dfca, SHADE = 0xcfc2a8;
  wood.push(colored(slabOf(ring(-.03, .9), .18, YD.sill, 0), WHITE));
  const cushG = slabOf(ring(.16, .85), .3, YD.seat + .035, .035); { const p = cushG.attributes.position, u = cushG.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); u.setXY(i, x * 3.4, z * 3.4); if (p.getY(i) > YD.seat) p.setY(i, p.getY(i) + .006 * Math.sin(x * 6 + 1) * Math.cos(z * 5)); } cushG.computeVertexNormals(); }
  const cushM = std({ map: cushionTex(), roughness: 1, envMapIntensity: .2, color: 0xd8d4c4 }); room.add(new THREE.Mesh(cushG, cushM));
  // a window frame standing along a line on the floor, from A to B
  const along = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), cx = (ax + bx) / 2, cz = (az + bz) / 2; return { L, a, put: g => g.applyMatrix4(new THREE.Matrix4().makeRotationY(a).setPosition(cx, 0, cz)) }; };
  const glassG = [], rail = .034;
  const sashOf = (L, y0, y1, d, bars = 1, out = []) => { const h = y1 - y0, m = (y0 + y1) / 2; out.push(box(L, rail * 1.25, d, 0, y0 + rail * .6, 0), box(L, rail, d, 0, y1 - rail / 2, 0), box(rail, h, d, -L / 2 + rail / 2, m, 0), box(rail, h, d, L / 2 - rail / 2, m, 0)); for (let i = 1; i <= bars; i++) out.push(box(.014, h, d * .7, -L / 2 + L * i / (bars + 1), m, 0)); return out; };
  const pane = (L, y0, y1) => { const g = new THREE.PlaneGeometry(L - rail, y1 - y0 - rail); return g.translate(0, (y0 + y1) / 2, 0); };
  for (const s of [-1, 1]) {
    const A = s < 0 ? along(-W.sx, W.sz, -W.hw, W.z) : along(W.hw, W.z, W.sx, W.sz), L = A.L - .05;
    for (const g of [...sashOf(L, W.y0, W.mid + .02, .03, 1), ...sashOf(L, W.mid - .02, W.y1, .026, 1)]) wood.push(colored(A.put(g), WHITE)); glassG.push(A.put(pane(L, W.y0, W.y1)));
    wood.push(colored(A.put(box(A.L + .06, .2, .07, 0, W.y1 + .09, 0)), WHITE)); wood.push(colored(box(.062, W.y1 - .36, .062, s * W.hw, (W.y1 + .44) / 2, W.z, s * .5), WHITE), colored(box(.1, 2.2, .1, s * (W.sx + .01), 1.1, W.sz + .02), WHITE));
    // the sides of the alcove: paneled, with a curtain tied back where the window meets the wall
    wood.push(colored(box(.05, 2.4, 2.4, s * (W.sx + .05), 1.0, W.sz + 1.2), SHADE)); for (const z of [-.72, -.1, .5]) wood.push(colored(box(.02, .5, .5, s * (W.sx + .02), .82, z), WHITE), colored(box(.02, .7, .5, s * (W.sx + .02), 1.55, z), WHITE));
  }
  for (const g of sashOf(W.hw * 2 - .05, W.mid - .02, W.y1, .024, 0)) wood.push(colored(g.translate(0, 0, W.z - .03), WHITE)); glassG.push(pane(W.hw * 2 - .06, W.mid, W.y1).translate(0, 0, W.z - .03));
  wood.push(colored(box(W.hw * 2 + .06, .2, .08, 0, W.y1 + .09, W.z), WHITE), colored(slabOf(ring(-.06, .9), 2.24, 2.3, 0), SHADE)); for (const s of [-1, 1]) wood.push(colored(box(.022, W.y1 - W.y0, .05, s * (W.hw - .014), (W.y0 + W.y1) / 2, W.z), SHADE));
  // the ledge outside, just below it
  wood.push(colored(box(W.hw * 2 + .1, .035, .12, 0, W.y0 - .03, W.z - .06), WHITE));
  const woodM = std({ vertexColors: true, roughness: .55, envMapIntensity: .25, emissive: 0xffe2b4, emissiveIntensity: .05 }); room.add(new THREE.Mesh(mergeAll(wood), woodM));
  const glassM = new THREE.MeshStandardMaterial({ envMap: env, envMapIntensity: .55, roughness: .05, metalness: 0, color: 0xffffff, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide }); const glass = new THREE.Mesh(mergeAll(glassG), glassM); glass.renderOrder = 5; room.add(glass);
  // the bottom half slides up
  const sash = new THREE.Group(); room.add(sash); sash.position.z = W.z + .012; { const L = W.hw * 2 - .05, parts = sashOf(L, W.y0, W.mid + .02, .028, 0).map(g => colored(g, WHITE)); for (const s of [-1, 1]) parts.push(colored(box(.07, .014, .024, s * .15, W.y0 + .026, .022), 0xb08a3c)); sash.add(new THREE.Mesh(mergeAll(parts), woodM)); const gl = new THREE.Mesh(pane(L, W.y0, W.mid), glassM); gl.renderOrder = 6; sash.add(gl); }
  // curtains
  { const g = []; for (const s of [-1, 1]) { const q = new THREE.PlaneGeometry(.5, 1.75, 30, 16), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / .5 + .5, v = p.getY(i) / 1.75 + .5, tie = 1 - .5 * Math.exp(-Math.pow((v - .36) / .2, 2)); p.setXYZ(i, s * (W.sx - .04 - u * .34 * tie), 2.2 - (1 - v) * 1.75, W.sz + .07 + .03 * Math.sin(u * 26) * (.6 + .4 * v)); } q.computeVertexNormals(); g.push(colored(q, 0xc56a34)); } room.add(new THREE.Mesh(mergeAll(g), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, emissive: 0xff8a40, emissiveIntensity: .07 }))); }
  // a plump pillow for the cat, and a mug of something hot on the other side
  { const g = new THREE.SphereGeometry(1, 36, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = Math.pow(Math.pow(Math.abs(x), 3.4) + Math.pow(Math.abs(z), 3.4), 1 / 3.4) || 1e-4, q = Math.min(1.25, Math.hypot(x, z) / k); x *= q; z *= q; const dent = .32 * Math.exp(-(x * x + z * z) * 2.2); p.setXYZ(i, x * .205, y > 0 ? y * .07 * (1 - dent) + .034 : y * .032 + .034, z * .18); } g.computeVertexNormals(); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) * 5, p.getZ(i) * 5); const m = new THREE.Mesh(g, std({ map: knitTex(), roughness: 1, envMapIntensity: .15, color: 0xf2e6d4 })); m.position.copy(YD.cat).setY(YD.seat + .012); m.rotation.y = -.35; room.add(m); YD.pillow = YD.seat + .088; }
  const mug = V3(-.36, YD.sill, -1.62); { const g = [colored(placed(new THREE.LatheGeometry([[0, .004], [.026, .004], [.033, .012], [.036, .05], [.036, .085], [.033, .086], [.032, .05], [.03, .03]].map(p => new THREE.Vector2(...p)), 24), mug.x, mug.y, mug.z), 0x3f6470), colored(placed(new THREE.CircleGeometry(.0325, 20).rotateX(-PI / 2), mug.x, mug.y + .073, mug.z), 0x4a2a16)]; const h = new THREE.TorusGeometry(.022, .006, 8, 18, PI * 1.2); h.rotateZ(-PI * .6); g.push(colored(placed(h, mug.x + .04, mug.y + .047, mug.z, .5), 0x3f6470)); room.add(new THREE.Mesh(mergeAll(g), std({ vertexColors: true, roughness: .3 }))); }
  // sunshine on the cushion, with the shape of the panes in it
  const patch = (() => { const N = 128, c = cv(N, N), g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.filter = 'blur(2px)'; g.fillStyle = '#fff'; for (const [x, y] of [[14, 10], [68, 10], [14, 66], [68, 66]]) g.fillRect(x, y, 46, 50); return tex(c, false, false); })();
  const sunM = new THREE.MeshBasicMaterial({ map: patch, color: 0xffb45a, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
  { const q = (x, z, w, d, sk) => { const g = new THREE.BufferGeometry(), y = YD.seat + .046; g.setAttribute('position', new THREE.Float32BufferAttribute([x, y, z, x + w, y, z + sk, x + w, y, z + d + sk, x, y, z + d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); return g; }; const m = new THREE.Mesh(mergeAll([q(-.62, -1.5, .46, .36, .1), q(-.1, -1.42, .3, .34, .08)]), sunM); m.renderOrder = 1; room.add(m); }

  /* ================= outside ================= */
  const flat = (pts, y, tile) => { const g = new THREE.BufferGeometry(), P = [], U = [], I = [], n = pts.length / 2; pts.forEach(([x, z]) => { P.push(x, y, z); U.push(x / tile, z / tile); }); for (let i = 0; i < n - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const strip = (x0, x1, z0, z1, y, tile) => { const q = []; for (let z = z0; z >= z1 - .01; z -= 2) q.push([curbX(z) + x0, z], [curbX(z) + x1, z]); return flat(q, y, tile); };   // along the road: from x0 to x1 beside its edge
  const lawnM = std({ map: lawnTex(), roughness: 1, envMapIntensity: .15, color: 0xf0e6cc }), lg = []; { const q = []; for (let z = 2; z >= -31; z -= 3) q.push([curbX(z), z], [24, z]); lg.push(flat(q, GY, 2.6)); const w = []; for (let z = 2; z >= -31; z -= 3) w.push([-34, z], [curbX(z) - 5.3, z]); lg.push(flat(w, GY, 2.6)); } grp.add(new THREE.Mesh(mergeAll(lg), lawnM));
  const roadM = std({ map: asphaltTex(), roughness: .85, envMapIntensity: .3, color: 0xded8d2 }); grp.add(new THREE.Mesh(strip(-5.3, 0, 2, -30, GY - .1, 4), roadM));
  const walkT = slabTex(), walkM = std({ map: walkT, roughness: .95, envMapIntensity: .2, color: 0xe6dccb, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const pathPts = (() => { const a = [hx(-4.0, 2.75), hz(-4.0, 2.75)], b = [hx(-2.9, 2.75), hz(-2.9, 2.75)], n = 8, q = []; for (let i = 0; i <= n; i++) { const t = i / n, e = t * t, zA = -15.4, zB = -14.3; q.push([a[0] + (curbX(zA) + .7 - a[0]) * t, a[1] + (zA - a[1]) * Math.sqrt(t)], [b[0] + (curbX(zB) + .7 - b[0]) * t, b[1] + (zB - b[1]) * (.5 * e + .5 * Math.sqrt(t))]); } return q; })();
  grp.add(new THREE.Mesh(mergeAll([strip(.13, 1.15, 2, -30, GY + .012, 2.2), flat(pathPts, GY + .014, 2.2)]), walkM)); walkM.side = THREE.DoubleSide; lawnM.side = roadM.side = THREE.DoubleSide;
  { const g = []; for (const x of [0, -5.3]) for (let z = 1; z >= -29; z -= 2) g.push(box(.16, .14, 2.02, curbX(z) + x + (x ? -.07 : .07), GY - .05, z, Math.atan(.085))); for (let z = -2; z > -30; z -= 3.2) g.push(colored(box(.1, .012, 1.5, curbX(z) - 2.65, GY - .1, z, Math.atan(.085)), 0xe2b84a)); grp.add(new THREE.Mesh(mergeAll(g.map(q => q.attributes.color ? q : colored(q, 0xb9ada0))), std({ vertexColors: true, roughness: .9, envMapIntensity: .2 }))); }

  /* --- the neighbor's house --- */
  const H = YD.house, house = new THREE.Group(); house.position.set(H.x, GY, H.z); house.rotation.y = H.a; grp.add(house);
  const frontT = siding(H.W, H.H, 100, ({ box: b, win, g, X, Y }) => { // (x = 0 is the far end, by the road)
    win(.75, .95, .95, 1.35, 1); win(H.W - 1.75, .95, .95, 1.35, 0); win(.95, 3.0, .82, 1.1, 0); win(2.85, 3.0, .7, 1.1, 1); win(H.W - 1.7, 3.0, .82, 1.1, 0);
    const d = 2.5; b(d - .12, .5, 1.24, 2.3, '#f4eedd'); b(d, .5, 1, 2.14, '#9c3324'); for (const [x, y, w, h] of [[.12, .15, .33, .75], [.55, .15, .33, .75], [.12, 1.05, .33, .85], [.55, 1.05, .33, .85]]) { b(d + x, .5 + y, w, h, '#842718'); b(d + x + .03, .5 + y + .03, w - .06, h - .06, '#a83a29'); } b(d + .86, 1.5, .06, .06, '#e9c566');
    g.strokeStyle = '#4a3a1a'; g.lineWidth = 15; g.beginPath(); g.arc(X(d + .5), Y(2.02), 20, 0, 7); g.stroke(); for (let k = 0; k < 40; k++) { const a = k / 40 * 6.28; g.fillStyle = ['#c98a1e', '#5d6a2a', '#d9741a', '#44521f'][k % 4]; g.beginPath(); g.ellipse(X(d + .5) + Math.cos(a) * 20, Y(2.02) + Math.sin(a) * 20, 7, 4, a * 3, 0, 7); g.fill(); }   // (a wreath of leaves on the door)
  }, 61), sideT = siding(H.D, H.H, 90, ({ win }) => { win(.9, .95, .9, 1.3, 0); win(H.D - 2.0, .95, .9, 1.3, 1); win(1.0, 3.0, .8, 1.1, 1); win(H.D - 1.9, 3.0, .8, 1.1, 0); }, 62);
  const wallM = t => std({ map: t, roughness: .9, envMapIntensity: .2 });
  const fw = new THREE.PlaneGeometry(H.W, H.H).translate(-H.W / 2, H.H / 2, 0), sw = new THREE.PlaneGeometry(H.D, H.H).rotateY(PI / 2).translate(0, H.H / 2, -H.D / 2); house.add(new THREE.Mesh(fw, wallM(frontT)), new THREE.Mesh(sw, wallM(sideT)));
  const gable = []; { const s = new THREE.Shape(); s.moveTo(-H.D / 2, 0); s.lineTo(H.D / 2, 0); s.lineTo(0, H.rise * .96); s.closePath(); for (const x of [0, -H.W]) gable.push(colored(new THREE.ShapeGeometry(s).rotateY(PI / 2).translate(x, H.H, -H.D / 2), 0xdccfae)); const c = new THREE.CircleGeometry(.3, 20).rotateY(PI / 2); gable.push(colored(c.translate(.02, H.H + .75, -H.D / 2), 0xf4eedd)); gable.push(colored(new THREE.CircleGeometry(.24, 20).rotateY(PI / 2).translate(.03, H.H + .75, -H.D / 2), 0x6a7c80)); }
  // the porch: a floor, steps, posts and a railing under its own little roof
  const PX0 = -5.9, PX1 = -1.0, PD = 1.75, FLR = .5, SX = -3.45, trim = gable;
  trim.push(colored(box(PX1 - PX0, .1, PD, (PX0 + PX1) / 2, FLR - .05, PD / 2), 0x8a7860), colored(box(PX1 - PX0 - .1, FLR - .1, PD - .15, (PX0 + PX1) / 2, (FLR - .1) / 2, PD / 2 - .07), 0xb5a78c)); for (let k = 0; k < 3; k++) trim.push(colored(box(1.3, FLR - (k + 1) * .125, .26, SX, (FLR - (k + 1) * .125) / 2, PD + .13 + k * .26), 0x9a876c));
  const posts = [PX0 + .1, SX - .8, SX + .8, PX1 - .1]; for (const x of posts) trim.push(colored(box(.13, 2.05, .13, x, FLR + 1.02, PD - .12), 0xf4eedd), colored(box(.19, .1, .19, x, FLR + 2.02, PD - .12), 0xf4eedd)); for (const [a, b] of [[posts[0], posts[1]], [posts[2], posts[3]]]) { trim.push(colored(box(b - a, .06, .07, (a + b) / 2, FLR + .78, PD - .12), 0xf4eedd), colored(box(b - a, .05, .05, (a + b) / 2, FLR + .16, PD - .12), 0xf4eedd)); for (let x = a + .16; x < b - .1; x += .17) trim.push(colored(box(.035, .6, .035, x, FLR + .46, PD - .12), 0xf4eedd)); }
  trim.push(colored(box(PX1 - PX0 + .3, .14, .12, (PX0 + PX1) / 2, FLR + 2.14, PD - .1), 0xf4eedd), colored(box(.14, H.H, .14, 0, H.H / 2, 0), 0xf4eedd), colored(box(.14, H.H, .14, -H.W, H.H / 2, 0), 0xf4eedd), colored(box(.3, .1, H.D + 1, 0.14, H.H - .03, -H.D / 2), 0xf4eedd));
  for (const s of [-1, 1]) { const L = Math.hypot(H.D / 2 + .45, H.rise + .3), g = new THREE.BoxGeometry(.1, .16, L); g.rotateX(s * Math.atan2(H.rise + .3, H.D / 2 + .45)); trim.push(colored(g.translate(.33, H.H + H.rise / 2 - .25, -H.D / 2 + s * (H.D / 2 + .45) / 2), 0xf4eedd)); }   // (boards along the gable)
  trim.push(colored(box(.7, 1.5, .55, -4.6, H.H + H.rise + .05, -H.D / 2 - .5), 0x94503c), colored(box(.82, .12, .66, -4.6, H.H + H.rise + .8, -H.D / 2 - .5), 0x7a6a60)); trim.push(colored(box(.9, .06, .34, -1.75, FLR + .44, .55), 0x6a4a30), colored(box(.9, .5, .05, -1.75, FLR + .72, .4), 0x6a4a30)); for (const d of [-.4, .4]) trim.push(colored(box(.05, .44, .3, -1.75 + d, FLR + .22, .55), 0x6a4a30));   // (a chimney, and a bench by the door)
  house.add(new THREE.Mesh(mergeAll(trim), std({ vertexColors: true, roughness: .85, envMapIntensity: .25, side: THREE.DoubleSide })));
  const slope = (x0, x1, z0, y0, z1, y1) => { const g = new THREE.BufferGeometry(), L = Math.hypot(z1 - z0, y1 - y0); g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y0, z0, x1, y0, z0, x1, y1, z1, x0, y1, z1], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([x0 / 2.4, 0, x1 / 2.4, 0, x1 / 2.4, L / 2.4, x0 / 2.4, L / 2.4], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; };
  const roofM = std({ map: shingleTex(), roughness: .95, envMapIntensity: .2, side: THREE.DoubleSide, color: 0xf0e0d4 }); house.add(new THREE.Mesh(mergeAll([slope(-H.W - .35, .35, .45, H.H - .3, -H.D / 2, H.H + H.rise), slope(.35, -H.W - .35, -H.D - .45, H.H - .3, -H.D / 2, H.H + H.rise), slope(PX0 - .2, PX1 + .2, PD + .15, FLR + 2.18, 0, FLR + 2.62)]), roofM));
  const at = (x, y, z) => V3(hx(x, z), GY + y, hz(x, z)), hb = (x0, x1, y0, y1, z0, z1) => { const p = at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); C.push({ t: 'box', x: p.x, y: p.y, z: p.z, hx: (x1 - x0) / 2, hy: (y1 - y0) / 2, hz: (z1 - z0) / 2, ry: H.a }); };
  hb(-H.W, 0, 0, H.H, -H.D, 0); hb(PX0, PX1, 0, FLR, 0, PD); hb(SX - .65, SX + .65, 0, .25, PD, PD + .52); hb(PX0 - .2, PX1 + .2, FLR + 2.15, FLR + 2.5, 0, PD + .1); for (const [a, b] of [[posts[0], posts[1]], [posts[2], posts[3]]]) hb(a, b, FLR, FLR + .8, PD - .17, PD - .07);
  for (const x of posts) { const p = at(x, FLR, PD - .12); C.push({ t: 'cap', ax: p.x, ay: p.y, az: p.z, bx: p.x, by: p.y + 2, bz: p.z, r: .08 }); }
  const smokeAt = at(-4.6, H.H + H.rise + .95, -H.D / 2 - .5);

  /* --- other houses down the road, far enough off to be simple --- */
  const far = []; const cottage = (x, z, a, w, h, d, wall, roof) => { const q = []; q.push(colored(box(w, h, d, 0, h / 2, 0), wall)); const s = new THREE.Shape(); s.moveTo(-d / 2 - .25, 0); s.lineTo(d / 2 + .25, 0); s.lineTo(0, d * .42); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: w + .4, bevelEnabled: false }); g.rotateY(PI / 2); q.push(colored(g.translate(-w / 2 - .2, h, 0), roof)); for (const k of [-.3, .3]) for (const y of [.3, .74]) { q.push(colored(box(.62, .78, .04, k * w, h * y, d / 2), 0xf1e8d4), colored(box(.5, .66, .05, k * w, h * y, d / 2 + .01), y < .5 ? 0xf2c076 : 0x6f8084)); } q.push(colored(box(.8, 1.5, .05, 0, .75, d / 2), 0x5d3a30)); for (const e of q) far.push(placed(e, x, GY, z, a)); };
  cottage(-13.6, -19.5, PI / 2 - .1, 6, 4, 5, 0xb7c0b4, 0x6a5450); cottage(-12.4, -27, PI / 2 - .1, 5.4, 3.8, 5, 0xd8b898, 0x5a4a4c); cottage(1.6, -28.2, -PI / 2 + .5, 5, 3.9, 5, 0xc9a48a, 0x6a4a40); grp.add(new THREE.Mesh(mergeAll(far), std({ vertexColors: true, roughness: .95, envMapIntensity: .15 })));
  // a mailbox, and his car at the curb
  { const x = curbX(-14.9) + .34, z = -14.9, g = [colored(box(.07, 1.0, .07, x, GY + .5, z), 0x8a7458)]; const b = new THREE.CylinderGeometry(.13, .13, .42, 16, 1, false, -PI / 2, PI); b.rotateX(PI / 2); b.rotateY(PI / 2); g.push(colored(b.translate(x, GY + 1.14, z), 0x4b6a7c), colored(box(.42, .14, .26, x, GY + 1.08, z), 0x4b6a7c), colored(box(.02, .16, .05, x + .02, GY + 1.26, z + .15), 0xc8402c)); grp.add(new THREE.Mesh(mergeAll(g), std({ vertexColors: true, roughness: .6 }))); C.push({ t: 'cap', ax: x, ay: GY, az: z, bx: x, by: GY + 1.2, bz: z, r: .13 }); }
  const carZ = -24.5, carX = curbX(carZ) - 1.12, carA = PI / 2 - .1, car = parkedCar('suv', 0x3f6470, env); car.position.set(carX, GY - .1, carZ); car.rotation.y = carA; grp.add(car); C.push({ t: 'box', x: carX, y: GY + .6, z: carZ, hx: 2.25, hy: .75, hz: .93, ry: carA });
  { const b = blobShadow(2.6, 5.4, 1); b.position.set(carX, GY - .088, carZ); b.rotation.z = -.1; grp.add(b); }

  /* --- trees --- */
  const U = { T, sun: SUN, sunC: V3(1.5, 1.14, .74), skyC: V3(.6, .62, .62), gndC: V3(.42, .3, .17), thru: { value: .5 } };
  const bark = [], maple = new Foliage('maple'), broad = new Foliage('broad'), tr = YD.tree;
  bark.push(limb([V3(tr.x, GY - .05, tr.z), V3(tr.x - .06, GY + 1.1, tr.z + .03), V3(tr.x + .05, GY + 2.4, tr.z), V3(tr.x, GY + 3.4, tr.z)], .17, .09, 12, 10, .55)); C.push({ t: 'cap', ax: tr.x, ay: GY, az: tr.z, bx: tr.x, by: GY + 3, bz: tr.z, r: .17 });
  for (const [dx, dy, dz, s, c, k] of [[-1.15, 3.3, .35, .95, '#d2581a', 1], [.35, 3.5, .5, 1.05, '#c8421a', 2], [-.35, 4.35, -.1, 1.15, '#dc7a20', 3], [1.2, 3.9, -.2, 1.0, '#b83a1c', 4], [-1.75, 3.0, .1, .62, '#e6962a', 5], [.4, 5.05, -.2, .95, '#e08a24', 6], [-.5, 3.2, -.7, .9, '#c4501c', 7], [1.5, 3.0, .4, .7, '#d8701e', 8]]) { const p = V3(tr.x + dx, GY + dy, tr.z + dz); maple.mass(p, s, s * .76, s * .92, { n: Math.round(150 * s * s + 30), size: .2, col: c, seed: 300 + k, lump: .2, hue: .05, sway: 1 }); bark.push(limb([V3(tr.x, GY + 2.1 + (k % 3) * .25, tr.z), V3(tr.x + dx * .5, GY + (2.4 + dy) / 2, tr.z + dz * .5), p], .07, .018, 7, 6)); C.push({ t: 'ell', x: p.x, y: p.y, z: p.z, rx: s * .74, ry: s * .55, rz: s * .7 }); }
  const street = (x, z, h, s, c, seed) => { bark.push(limb([V3(x, GY - .05, z), V3(x + .04, GY + h * .45, z), V3(x, GY + h, z)], .11, .05, 7, 7, .4)); for (const [dx, dy, dz, k] of [[0, .2, 0, 1], [-.5, -.25, .2, .72], [.5, -.15, -.2, .75], [0, .85, 0, .72]]) broad.mass(V3(x + dx * s, GY + h + dy * s, z + dz * s), s * k, s * k * .85, s * k, { n: Math.round(70 * k), size: .24 * s, col: c, seed: seed + dx * 9 + dy, lump: .2, hue: .05, sway: .7 }); };
  street(curbX(-25) + 1.6, -25.4, 2.9, 1.2, '#e0a22c', 20); street(curbX(-16) - 6, -15.5, 2.9, 1.25, '#c8601e', 22); street(curbX(-23) - 6, -22.5, 2.9, 1.3, '#d8a034', 23); street(curbX(-28) - 6, -27.5, 2.8, 1.3, '#b8502a', 24);
  // a soft bank of autumn woods along the skyline
  { const q = rng(88), cols = ['#b5622a', '#c98a34', '#8f6a2c', '#a84a24', '#d0a040', '#7d6a34']; for (let i = 0; i < 34; i++) { const a = -1.15 + i / 33 * 2.3, R = 25.5 + q() * 1.8, s = 1.35 + q() * .9; broad.mass(V3(Math.sin(a) * R, GY + .9 + q() * 1.7, -Math.cos(a) * R), s * 1.3, s, s * .7, { n: 52, size: .55, col: cols[q() * 6 | 0], seed: 500 + i, lump: .25, hue: .05, sway: .3 }); } }
  { const g = new THREE.CylinderGeometry(28, 27.2, 1, 60, 3, true, PI - 1.5, 3), p = g.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(0xa8743a), B = new THREE.Color(0xc79a56), k = new THREE.Color(); for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), -p.getZ(i)), v = p.getY(i) + .5; p.setY(i, GY - .6 + v * (3.1 + .7 * Math.sin(a * 5 + 1) + .35 * Math.sin(a * 13))); k.copy(A).lerp(B, v); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: true })); m.renderOrder = -1; grp.add(m); }   // (a wooded hill behind it all)
  // shrubs along the front of his house, and under your window
  const fine = new Foliage('fine'); for (const [x, z, s, c] of [[-.55, .5, .42, '#5f7038'], [-6.3, .6, .45, '#6d7638'], [.55, -1.2, .45, '#8a4a2a'], [.55, -2.6, .42, '#5f7038'], [.55, -4.2, .46, '#8a4a2a']]) { const p = at(x, .28, z); fine.mass(p, s, s * .75, s, { n: 70, size: .12, col: c, seed: 900 + x * 7 + z * 3, lump: .1, sway: .3 }); C.push({ t: 'ell', x: p.x, y: p.y, z: p.z, rx: s, ry: s * .75, rz: s }); }
  for (let i = 0; i < 7; i++) { const x = -1.75 + i * .58; fine.mass(V3(x, GY + .2, -2.15), .3, .28, .22, { n: 40, size: .1, col: i % 2 ? '#8a5a8c' : '#6b7838', seed: 950 + i, lump: .1, sway: .3 }); }
  grp.add(new THREE.Mesh(mergeAll(bark), new THREE.MeshStandardMaterial({ ...barkMaps(), bumpScale: 2, color: 0xc4b098, roughness: .95 })), maple.build(U, { wind: .7 }), broad.build(U, { wind: .5 }), fine.build(U, { wind: .4 }));
  const sh = (x, z, w, d, k, y = .016) => { const b = blobShadow(w, d, k); b.position.set(x, GY + y, z); grp.add(b); return b; }; sh(tr.x + .7, tr.z - .2, 5.2, 3.6, .75); sh(tr.x + .1, tr.z, .8, .7, 1); { const p = at(.9, 0, -3); sh(p.x, p.z, 3, 7, .8).rotation.z = H.a; const q = at(-3.4, 0, 2.6); sh(q.x, q.z, 5.4, 2.2, .6).rotation.z = H.a; }

  /* --- leaves: on the ground, coming down, and flying about --- */
  const sheet = leafSheet(), K = LEAF_COL.map(c => new THREE.Color(c));
  const leafGeo = () => { const g = new THREE.PlaneGeometry(1, 1, 2, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .16 * p.getX(i) * p.getX(i) * 4 - .05 * p.getY(i)); g.computeVertexNormals(); return g; };
  // each instance picks one of the four leaves: its cell is worked out from its place in the list
  const leafM = (o = {}) => { const m = new THREE.MeshLambertMaterial({ map: sheet, alphaTest: .45, side: THREE.DoubleSide, emissive: 0x6a2c08, emissiveIntensity: .35, ...o }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n float cell=mod(float(gl_InstanceID)*7.+floor(float(gl_InstanceID)/4.),4.);vMapUv=(vMapUv+vec2(mod(cell,2.),floor(cell*.5)))*.5;'); }; m.customProgramCacheKey = () => 'yardleaf'; return m; };
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = V3(0, 0, 0), _s = V3(0, 0, 0);
  const lay = (M, i, x, y, z, s, ry, tilt = .35) => { _e.set(-PI / 2 + (r() - .5) * tilt, (r() - .5) * tilt, ry); M.setMatrixAt(i, _m.compose(_p.set(x, y, z), _q.setFromEuler(_e), _s.set(s, s, s))); };
  const NG = 1500, ground = new THREE.InstancedMesh(leafGeo(), leafM(), NG); let n = 0;
  while (n < NG) { const u = r(); let x, z; if (u < .46) { const a = r() * 6.28, d = Math.pow(r(), .6) * 3.9; x = tr.x + Math.cos(a) * d - .5; z = tr.z + Math.sin(a) * d * .8; } else if (u < .62) { z = -3 - r() * 23; x = curbX(z) + (r() < .7 ? .02 + r() * .7 : -r() * .7); } else { x = -4.5 + r() * 12; z = -2.6 - r() * 17; } const [a, b] = inHouse(x, z); if (b < PD + .1 && a > -H.W - .2 && a < .2) continue; if (x < curbX(z) - 1 || z > -2.2) continue; if (Math.hypot(x - YD.pile.x, z - YD.pile.z) < 2.3 && r() < .72) continue; lay(ground, n, x, yardY(x, z) + .022 + r() * .012, z, .1 + r() * .075, r() * 6.28); ground.setColorAt(n, K[r() * 8 | 0]); n++; } ground.frustumCulled = false; grp.add(ground);
  // drifting down, all worked out on the graphics card
  const ND = 120, fg = new THREE.InstancedBufferGeometry(); { const b = leafGeo(); fg.index = b.index; fg.attributes.position = b.attributes.position; fg.attributes.uv = b.attributes.uv; fg.instanceCount = ND; const a = new Float32Array(ND * 4), b4 = new Float32Array(ND * 4), c = new Float32Array(ND * 3); for (let i = 0; i < ND; i++) { const near = i < 16, under = i < 74; a.set([near ? (r() - .5) * 2.6 : under ? tr.x - .9 + (r() - .5) * 4.4 : (r() - .5) * 12, near ? 2.6 : under ? 1.9 + r() * 1.2 : 4.5, near ? -2.7 - r() * 1.6 : under ? tr.z + .4 + (r() - .5) * 2.6 : -5 - r() * 15, r()], i * 4); b4.set([.28 + r() * .22, near ? .055 + r() * .025 : .1 + r() * .06, r() * 6.28, r() * 4 | 0], i * 4); const k = K[r() * 7 | 0]; c.set([k.r, k.g, k.b], i * 3); } fg.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); fg.setAttribute('b', new THREE.InstancedBufferAttribute(b4, 4)); fg.setAttribute('c', new THREE.InstancedBufferAttribute(c, 3)); }
  const drift = new THREE.Mesh(fg, new THREE.ShaderMaterial({ uniforms: { T, MAP: { value: sheet }, SUN: { value: SUN } }, side: THREE.DoubleSide, toneMapped: true,
    vertexShader: `attribute vec4 a,b;attribute vec3 c;uniform float T;varying vec2 vU;varying vec3 vC;varying vec3 vN;
mat3 rx(float t){float s=sin(t),c=cos(t);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}mat3 rz(float t){float s=sin(t),c=cos(t);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}mat3 ry(float t){float s=sin(t),c=cos(t);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
void main(){float H=a.y-(${GY.toFixed(2)}),L=H/b.x+3.,k=mod(T+a.w*L*7.,L),f=min(k*b.x,H-.03),w=step(f,H-.04);float t=T*(1.3+a.w)+b.z;
 vec3 p=vec3(a.x+sin(t*.9)*.34+k*.07,a.y-f,a.z+cos(t*.7)*.26);float live=smoothstep(0.,.5,k)*(1.-smoothstep(L-.9,L,k));
 mat3 R=ry(b.z+t*.5*w)*rx(-1.57+w*(.9*sin(t*1.6)))*rz(w*sin(t*1.1)*1.1);vec3 q=R*(position*b.y*live);vN=R*vec3(0.,0.,1.);
 vU=(uv+vec2(mod(b.w,2.),floor(b.w*.5)))*.5;vC=c;gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}`,
    fragmentShader: `precision mediump float;uniform sampler2D MAP;uniform vec3 SUN;varying vec2 vU;varying vec3 vC;varying vec3 vN;void main(){vec4 t=texture2D(MAP,vU);if(t.a<.45)discard;float l=abs(dot(normalize(vN),SUN));gl_FragColor=vec4(t.rgb*vC*(vec3(.95,.86,.76)+vec3(1.25,.95,.6)*l),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }` })); drift.frustumCulled = false; grp.add(drift);
  // the heap
  const heap = new THREE.Group(); heap.position.copy(YD.pile); grp.add(heap); const heapG = new THREE.SphereGeometry(1, 40, 18, 0, PI * 2, 0, PI / 2); { const p = heapG.attributes.position, u = heapG.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + .07 * Math.sin(a * 5 + y * 4) + .05 * Math.sin(a * 9 - y * 7) + .03 * Math.sin(a * 17); p.setXYZ(i, x * k, Math.pow(y, 1.15) * (1 + .05 * Math.sin(a * 4)), z * k); u.setXY(i, a / (2 * PI) * 6, Math.acos(clamp(y, 0, 1)) * 1.05); } heapG.computeVertexNormals(); }
  const heapM = new THREE.Mesh(heapG, std({ map: litterTex(), roughness: 1, envMapIntensity: .15, emissive: 0x5a2208, emissiveIntensity: .25 })); heap.add(heapM);
  const NP = 460, crust = new THREE.InstancedMesh(leafGeo(), leafM(), NP), cr = []; for (let i = 0; i < NP; i++) { const a = r() * 6.28, h = Math.pow(r(), .75), s = Math.sqrt(1 - h * h) * (1 + r() * (i < 130 ? .55 : .06)); cr.push([Math.cos(a) * s, i < 130 ? 0 : h * 1.01, Math.sin(a) * s, a, .13 + r() * .07]); crust.setColorAt(i, K[r() * 8 | 0]); } crust.frustumCulled = false; heap.add(crust);
  const PILE = { k: 1, jolt: 0, v: 0, R: 1.15, H: .82 }; const heapSize = () => ({ R: PILE.R * (.42 + .58 * PILE.k), H: PILE.H * (.16 + .84 * PILE.k) });
  function layHeap() { const { R, H: h } = heapSize(), j = 1 + PILE.jolt; heapM.scale.set(R * j, h / j, R * .9 * j); cr.forEach(([x, y, z, a, s], i) => { _e.set(-PI / 2 + (1 - y) * .8 * Math.sin(a) + Math.sin(i * 7.1) * .4, (1 - y) * .8 * Math.cos(a) + Math.cos(i * 5.3) * .4, i * 2.4); crust.setMatrixAt(i, _m.compose(_p.set(x * R * j, Math.max(.02, y * h / j + .01), z * R * .9 * j), _q.setFromEuler(_e), _s.setScalar(s))); }); crust.instanceMatrix.needsUpdate = true; } layHeap();
  const heapSh = sh(YD.pile.x, YD.pile.z, 3.2, 2.7, .9, .018);
  // loose leaves with a life of their own: kicked up by a book, blown about by the blower, blown in at the window
  const NB = 340, fly = new THREE.InstancedMesh(leafGeo(), leafM(), NB), FL = []; for (let i = 0; i < NB; i++) { FL.push({ on: false, p: V3(0, -50, 0), v: V3(0, 0, 0), e: V3(0, 0, 0), w: V3(0, 0, 0), s: .14, t: 0 }); fly.setColorAt(i, K[r() * 7 | 0]); _m.makeScale(0, 0, 0); fly.setMatrixAt(i, _m); } fly.frustumCulled = false; fly.visible = false; grp.add(fly); let fi = 0, flying = 0;
  function toss(p, v, o = {}) { const q = FL[fi = (fi + 1) % NB]; if (!q.on) flying++; Object.assign(q, { on: true, t: 0, life: o.life || 6 + Math.random() * 5, s: (o.size || .14) * (.75 + Math.random() * .5), seek: o.seek || null, in: !!o.in }); q.p.copy(p); q.v.copy(v); q.e.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); q.w.set((Math.random() - .5) * 9, (Math.random() - .5) * 9, (Math.random() - .5) * 9); fly.visible = true; }
  function stepFly(dt) {
    for (let i = 0; i < NB; i++) { const q = FL[i]; if (!q.on) continue; q.t += dt; const k = q.t / q.life;
      if (k >= 1) { q.on = false; flying--; _m.makeScale(0, 0, 0); fly.setMatrixAt(i, _m); continue; }
      const inside = q.p.z > W.z + .02, gy = (inside ? q.p.z > -.9 ? YD.seat + .1 : YD.seat + .045 : yardY(q.p.x, q.p.z)) + .02; let down = q.p.y <= gy + .002 && q.v.y <= 0;
      if (q.seek) { const d = _p.copy(q.seek).sub(q.p), L = d.length(); if (L < .5) { q.seek = null; q.life = q.t + .25; } else q.v.addScaledVector(d, 7 * dt / L); down = false; }
      const dr = Math.exp(-(down ? 9 : q.in ? .5 : 1.7) * dt); q.v.multiplyScalar(dr); if (!down) { q.v.y -= (q.v.y > -.7 ? 4.2 : 0) * dt; q.v.x += Math.sin(q.t * 3 + i) * .9 * dt; q.v.z += Math.cos(q.t * 2.3 + i) * .7 * dt; }
      const z0 = q.p.z; q.p.addScaledVector(q.v, dt); if ((z0 - W.z) * (q.p.z - W.z) < 0) { const thru = YD.open > .5 && Math.abs(q.p.x) < W.hw && q.p.y > W.y0 && q.p.y < W.mid; if (!thru) { q.p.z = z0; q.v.z *= -.15; q.v.x *= .4; if (Math.random() < .5) q.v.set(0, 0, 0); } }
      if (inside && Math.abs(q.p.x) > .92) q.p.x = Math.sign(q.p.x) * .92; if (q.p.y < gy) { q.p.y = gy; if (q.v.y < 0) q.v.y = 0; }
      if (down) { q.e.x += (-PI / 2 - q.e.x) * Math.min(1, dt * 7); q.e.y *= Math.exp(-dt * 7); } else q.e.addScaledVector(q.w, dt * .7);
      _e.set(q.e.x, q.e.y, q.e.z); const s = q.s * Math.min(1, (1 - k) * 5) * Math.min(1, q.t * 12); fly.setMatrixAt(i, _m.compose(q.p, _q.setFromEuler(_e), _s.setScalar(s)));
    }
    fly.instanceMatrix.needsUpdate = true; if (flying <= 0) { flying = 0; fly.visible = false; }
  }
  // something lands in the heap: it goes everywhere
  function burst(p, v, k = 1) {
    const { R, H: h } = heapSize(), N = Math.round(150 * k * (.35 + .65 * PILE.k)); for (let i = 0; i < N; i++) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * R * .8, q = V3(YD.pile.x + Math.cos(a) * d, GY + Math.random() * h, YD.pile.z + Math.sin(a) * d), o = q.clone().sub(p).setY(0).normalize(); toss(q, V3(o.x * (1 + Math.random() * 3.2) + v.x * .12, 1.6 + Math.random() * 3.9, o.z * (1 + Math.random() * 3) + v.z * .1).multiplyScalar(.55 + k * .45), { size: .15 }); }
    PILE.jolt = .35 * k; PILE.v = 0; if (k > .6) { PILE.k = Math.max(0, PILE.k * .22); } layHeap();
  }

  /* --- pumpkins --- */
  const PK = YD.pumpkins; PK.length = 0; const spot = (x, y, z, s, face) => { const p = at(x, y, z); PK.push({ p, s, face, t: 9, gone: false, yaw: face ? -p.x * .06 + .1 : Math.random() * 6 }); };
  spot(SX - .98, 0, PD + .62, .34, 1); spot(SX + 1.05, 0, PD + .5, .3, 0); spot(SX - .5, .25, PD + .38, .17, 0); spot(SX + .5, .375, PD + .13, .2, 1); spot(SX + 1.5, 0, PD + .95, .2, 0); spot(-4.9, FLR, PD - .5, .22, 0);
  const pg = []; { const g = new THREE.SphereGeometry(1, 40, 20), p = g.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(0xe2701a), B = new THREE.Color(0xa83f0c), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), rib = Math.pow(Math.abs(Math.cos(a * 5)), .55), k = .87 + .13 * rib, top = Math.exp(-(x * x + z * z) * 9) * (y > 0 ? .3 : .22); p.setXYZ(i, x * k, y * .8 * (1 - top), z * k); q.copy(B).lerp(A, rib * .85 + .15); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); pg.push(g, colored(limb([V3(0, .5, 0), V3(.02, .72, .01), V3(.1, .9, .03)], .12, .075, 6, 7), 0x5f6a30)); }
  const pumM = new THREE.InstancedMesh(mergeAll(pg), std({ vertexColors: true, roughness: .45, envMapIntensity: .5 }), PK.length); pumM.frustumCulled = false; grp.add(pumM);
  const fg2 = []; { const tri = (x, y, s, up) => { const sh2 = new THREE.Shape(); sh2.moveTo(-s, 0); sh2.lineTo(s, 0); sh2.lineTo(0, up * s * 1.6); sh2.closePath(); return new THREE.ShapeGeometry(sh2).translate(x, y, 0); }, mouth = new THREE.Shape(); mouth.moveTo(-.52, .02); for (const [x, y] of [[-.34, -.14], [-.24, -.02], [-.12, -.2], [0, -.07], [.12, -.2], [.24, -.02], [.34, -.14], [.52, .02], [.3, -.3], [0, -.4], [-.3, -.3]]) mouth.lineTo(x, y); mouth.closePath(); for (const g of [tri(-.3, .16, .15, 1), tri(.3, .16, .15, 1), tri(0, .0, .08, 1), new THREE.ShapeGeometry(mouth)]) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sqrt(Math.max(.05, 1 - x * x - y * y * 1.4)) * 1.015); } g.computeVertexNormals(); fg2.push(g); } }
  const faces = PK.filter(p => p.face), faceM = new THREE.InstancedMesh(mergeAll(fg2), new THREE.MeshBasicMaterial({ color: 0xffc24a, side: THREE.DoubleSide }), faces.length); faceM.frustumCulled = false; grp.add(faceM);
  const NC = 44, chunkG = (() => { const g = new THREE.SphereGeometry(1, 5, 4, 0, .9, .9, .9); g.translate(-.55, -.25, -.55); g.computeBoundingSphere(); return g; })(), chunks = new THREE.InstancedMesh(chunkG, std({ color: 0xe8821e, roughness: .5, side: THREE.DoubleSide }), NC), CH = Array.from({ length: NC }, () => ({ on: 0, p: V3(0, -50, 0), v: V3(0, 0, 0), q: new THREE.Quaternion(), w: V3(0, 0, 0), s: .1 })); chunks.frustumCulled = false; chunks.visible = false; grp.add(chunks); let ci = 0, chunksOn = false;
  const gooT = (() => { const N = 128, c = cv(N, N), g = c.getContext('2d'), q = rng(5); g.fillStyle = '#d9721c'; for (let i = 0; i < 34; i++) { const a = q() * 6.28, d = Math.pow(q(), .7) * 46; g.globalAlpha = .9; g.beginPath(); g.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 4 + (1 - d / 50) * 16, 3 + (1 - d / 50) * 13, a, 0, 7); g.fill(); } g.strokeStyle = '#f0a43c'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = 30 + q() * 68, y = 30 + q() * 68; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (q() - .5) * 40, y + (q() - .5) * 40, x + (q() - .5) * 34, y + (q() - .5) * 34); g.stroke(); } g.fillStyle = '#f6e6bc'; for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse(26 + q() * 76, 26 + q() * 76, 3.4, 1.9, q() * 3, 0, 7); g.fill(); } return tex(c); })();
  const goo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ map: gooT, transparent: true, depthWrite: false, roughness: .3, envMap: env, envMapIntensity: .5, polygonOffset: true, polygonOffsetFactor: -2 }), PK.length); goo.frustumCulled = false; goo.renderOrder = 2; grp.add(goo);
  PK.forEach(p => sh(p.p.x, p.p.z, p.s * 2.9, p.s * 2.5, .8, p.p.y - GY + .02));
  const Q0 = new THREE.Quaternion(), UP = V3(0, 1, 0);
  function layPumpkins() { let f = 0; PK.forEach((p, i) => { const k = p.gone ? 0 : Math.min(1, p.t * 3) * (1 + .18 * Math.sin(Math.min(1, p.t * 3) * PI)); _m.compose(_p.copy(p.p).setY(p.p.y + p.s * .74 * k), _q.setFromAxisAngle(UP, p.yaw), _s.setScalar(p.s * k || 1e-5)); pumM.setMatrixAt(i, _m); if (p.face) faceM.setMatrixAt(f++, _m); goo.setMatrixAt(i, _m.compose(_p.copy(p.p).setY(p.p.y + .021), _q.setFromAxisAngle(UP, i * 2), _s.setScalar(p.gone ? p.s * 5.2 * Math.min(1, p.t * 6) : 1e-5))); }); pumM.instanceMatrix.needsUpdate = faceM.instanceMatrix.needsUpdate = goo.instanceMatrix.needsUpdate = true; } layPumpkins(); let pumT = 0;
  function smash(p, v) {
    p.gone = true; p.t = 0; pumT = 1; const c = V3(p.p.x, p.p.y + p.s * .7, p.p.z); for (let i = 0; i < 15; i++) { const q = CH[ci = (ci + 1) % NC], a = Math.random() * 6.28, u = Math.random(); q.on = 9 + Math.random() * 5; q.s = p.s * (.5 + Math.random() * .5); q.p.set(c.x + Math.cos(a) * p.s * .5, c.y + (u - .5) * p.s, c.z + Math.sin(a) * p.s * .5); q.v.set(Math.cos(a) * (1 + Math.random() * 2.4) + v.x * .1, 1.5 + Math.random() * 2.8, Math.sin(a) * (1 + Math.random() * 2.4) + v.z * .1); q.w.set((Math.random() - .5) * 18, (Math.random() - .5) * 18, (Math.random() - .5) * 18); q.q.random(); } chunks.visible = chunksOn = true;
    puff(c, 26, { up: 2.2, out: 3.4, size: .16, col: [.93, .46, .1], life: .65, a: .95, spread: p.s }); puff(c, 12, { up: 1.6, out: 2.6, size: .07, col: [.98, .9, .7], life: .8, a: 1, spread: p.s * 1.4 }); layPumpkins();
  }
  function regrow(p) { p.gone = false; p.t = 0; pumT = 1; layPumpkins(); }
  function stepChunks(dt) { let live = false; CH.forEach((q, i) => { if (q.on <= 0) return; q.on -= dt; live = true; const g = Math.max(GY, collarY(q.p)) + .03; if (q.p.y > g || q.v.y > 0) { q.v.y -= 9.8 * dt; q.p.addScaledVector(q.v, dt); const a = q.w.length(); if (a > .1) q.q.premultiply(_q.setFromAxisAngle(_p.copy(q.w).normalize(), a * dt)); } if (q.p.y <= g) { q.p.y = g; if (Math.abs(q.v.y) > .8) { q.v.y *= -.3; } else { q.v.y = 0; } q.v.x *= .55; q.v.z *= .55; q.w.multiplyScalar(.4); } chunks.setMatrixAt(i, _m.compose(q.p, q.q, _s.setScalar(q.s * clamp(q.on, 0, 1) || 1e-5))); }); chunks.instanceMatrix.needsUpdate = true; if (!live) chunks.visible = chunksOn = false; }
  const collarY = p => { const [a, b] = inHouse(p.x, p.z); return a > PX0 && a < PX1 && b > 0 && b < PD ? GY + FLR : a > SX - .65 && a < SX + .65 && b >= PD && b < PD + .78 ? GY + FLR - .125 * (1 + Math.floor((b - PD) / .26)) : GY; };
  for (let i = 0; i < NC; i++) { _m.makeScale(0, 0, 0); chunks.setMatrixAt(i, _m); }

  /* --- the basket on its rope --- */
  const bask = new THREE.Group(); { const g = [], c = 0xa9743c; for (let k = 0; k < 7; k++) { const q = new THREE.TorusGeometry(.13 + k * .008, .0125, 6, 26); q.rotateX(PI / 2); g.push(colored(q.translate(0, .015 + k * .023, 0), k % 2 ? c : 0xc08a4c)); } g.push(colored(new THREE.CylinderGeometry(.13, .12, .014, 24).translate(0, .012, 0), 0x8a5c2e)); const h = new THREE.TorusGeometry(.175, .01, 6, 24, PI); g.push(colored(h.translate(0, .16, 0), 0x8a5c2e)); bask.add(new THREE.Mesh(mergeAll(g), std({ vertexColors: true, roughness: .9, envMapIntensity: .2 }))); }
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, 1, 6).translate(0, .5, 0), std({ color: 0xcdb486, roughness: 1 })); grp.add(bask, rope); bask.visible = rope.visible = false; const BK = { k: 0, to: 0, sw: 0 };
  const basketAt = (out = V3(0, 0, 0)) => out.set(YD.basket.x + Math.sin(BK.sw) * .06 * BK.k, .3 + (GY + .03 - .3) * sm(0, 1, BK.k), W.z - .2 + (YD.basket.z - W.z + .2) * sm(.1, .9, BK.k));
  function stepBasket(dt) { const d = BK.to - BK.k; if (d) { BK.k += Math.sign(d) * Math.min(Math.abs(d), dt / (d > 0 ? 1.1 : 1.7)); } BK.sw += dt * 2.3; const on = BK.k > 0 || BK.to > 0; bask.visible = rope.visible = on; if (!on) return; basketAt(bask.position); bask.rotation.z = Math.sin(BK.sw) * .05 * (BK.to ? 1 : 1.6); const top = _p.set(.36, 1.2, W.z - .16), b = _s.copy(bask.position).setY(bask.position.y + .335), L = top.distanceTo(b); rope.position.copy(b); rope.scale.set(1, L, 1); rope.quaternion.setFromUnitVectors(UP, top.sub(b).normalize()); }

  /* --- light: a low golden sun from the left --- */
  grp.add(new THREE.HemisphereLight(0xe6e2d8, 0x9a7444, 1.7));
  const sun = new THREE.DirectionalLight(0xffc078, 2.5); sun.position.copy(SUN).multiplyScalar(10); grp.add(sun);
  const fill = new THREE.DirectionalLight(0xffe6c4, .75); fill.position.set(2, 4, 8); grp.add(fill);

  /* --- puffs: chimney smoke, dust, steam off the mug --- */
  const NV = 110, pv = Array.from({ length: NV }, () => ({ t: 9, life: 1 })), vg = new THREE.BufferGeometry(); vg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NV * 3), 3)); vg.setAttribute('c', new THREE.BufferAttribute(new Float32Array(NV * 4), 4)); vg.setAttribute('s', new THREE.BufferAttribute(new Float32Array(NV), 1));
  const puffs = new THREE.Points(vg, new THREE.ShaderMaterial({ uniforms: { PX: { value: 800 } }, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 c;attribute float s;uniform float PX;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=clamp(s*PX/-m.z,0.,220.);gl_Position=projectionMatrix*m;}', fragmentShader: 'precision mediump float;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb,vC.a*(1.-smoothstep(.1,1.,d)));}' })); puffs.frustumCulled = false; puffs.renderOrder = 4; grp.add(puffs); let pi = 0, smokeT = 0, steamT = 0; const dbs = new THREE.Vector2();
  function puff(p, n, o = {}) { for (let i = 0; i < n; i++) { const q = pv[pi = (pi + 1) % NV], s = o.spread == null ? .5 : o.spread; Object.assign(q, { t: n > 1 ? -Math.random() * (o.life || 1) * .3 : 0, life: (o.life || 1) * (.7 + Math.random() * .5), x: p.x + (Math.random() - .5) * s, y: p.y + (Math.random() - .5) * s * .3, z: p.z + (Math.random() - .5) * s, vx: (Math.random() - .5) * (o.out || .7) + (o.wx || 0), vy: (o.up || .5) * (.5 + Math.random()), vz: (Math.random() - .5) * (o.out || .7), g: o.g || 0, s: (o.size || .3) * (.7 + Math.random() * .6), col: o.col || [.8, .76, .7], a: o.a || .4, dr: o.dr == null ? 1.6 : o.dr }); } }
  function stepPuffs(dt, cam) { renderer.getDrawingBufferSize(dbs); puffs.material.uniforms.PX.value = dbs.y / (2 * Math.tan(cam.fov * PI / 360)); const P = vg.attributes.position, Cc = vg.attributes.c, S = vg.attributes.s; pv.forEach((q, i) => { q.t += dt; const k = q.t / q.life; if (k < 0 || k > 1) { S.setX(i, 0); return; } const d = Math.exp(-q.dr * dt); q.vx *= d; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; P.setXYZ(i, q.x, q.y, q.z); S.setX(i, q.s * (.5 + k)); Cc.setXYZW(i, ...q.col, q.a * Math.min(1, k * 6) * (1 - k)); }); P.needsUpdate = Cc.needsUpdate = S.needsUpdate = true; }

  YD.open = 0; const SA = { k: 0, to: 0, v: 0 };
  function setSash(k) { SA.k = clamp(k, 0, 1); YD.open = SA.k; sash.position.y = SA.k * (W.mid - W.y0 - .05); }
  function update(t, dt, cam) {
    T.value = t; sky.material.uniforms.T.value = t; if (SA.to !== null && SA.k !== SA.to) { const d = SA.to - SA.k; setSash(SA.k + Math.sign(d) * Math.min(Math.abs(d), dt * 2.6)); }
    if (flying) stepFly(dt); if (chunksOn) stepChunks(dt); if (BK.k || BK.to) stepBasket(dt); else if (bask.visible) bask.visible = rope.visible = false;
    if (Math.abs(PILE.jolt) > .002 || Math.abs(PILE.v) > .002) { PILE.v += (-PILE.jolt * 90 - PILE.v * 8) * dt; PILE.jolt += PILE.v * dt; layHeap(); }
    for (const p of PK) p.t += dt; if (pumT > 0) { pumT -= dt; layPumpkins(); }
    smokeT -= dt; if (smokeT < 0) { smokeT = .5; puff(smokeAt, 1, { up: .32, out: .1, wx: .22, size: .8, life: 6, a: .26, spread: .15, col: [.94, .9, .86], dr: .05 }); } steamT -= dt; if (steamT < 0) { steamT = .55; puff(_p.set(mug.x, mug.y + .085, mug.z), 1, { up: .045, out: .012, size: .03, life: 2.2, a: .2, spread: .02, col: [1, .97, .92], dr: .2 }); }
    stepPuffs(dt, cam);
  }
  return { grp, env, std, colored, update, puff, toss, burst, smash, regrow, pile: PILE, heapSize, grow(k) { PILE.k = Math.min(1, PILE.k + k); layHeap(); heapSh.scale.setScalar(.45 + .55 * PILE.k); }, basket: BK, basketAt, setSash, sash: SA, sashBusy: () => SA.to !== null && SA.k !== SA.to, loose: () => flying, porchY: collarY, reset() { PILE.k = 1; PILE.jolt = PILE.v = 0; layHeap(); for (const p of PK) { p.gone = false; p.t = 9; } layPumpkins(); BK.k = BK.to = 0; for (const q of FL) q.t = 99; for (const q of CH) q.on = Math.min(q.on, .01); SA.to = 0; setSash(0); }, setMood: () => ({ fog: [.93, .84, .7], expo: 1.06 }) };
}
