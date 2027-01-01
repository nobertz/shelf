// The city: reading on the front steps of a brownstone at dusk, with a blanket over your knees and the street going by.
// The steps lift you enough to see over your book: the sidewalk, a bike lane, two lanes of traffic, a row of lit shops,
// and the towers of downtown behind them against the last of the sunset.
// Same coordinates as the other rooms: the viewer sits at the origin looking toward -z. The sidewalk is y = CT.gy.
// What drives and walks past is in traffic.js and people.js.
import * as THREE from 'three';
import { glowMap, Foliage, noiseMap, barkMaps, limb, mergeAll, placed, rng, cv } from './foliage.js';
import { blobShadow } from './park.js';

const PI = Math.PI;
function tex(c, rep, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const GY = -.72, RY = GY - .13;
export const CT = {
  gy: GY, ry: RY,            // the sidewalk, and the road a curb lower
  curb: -6.2, far: -14,      // the near and far curbs
  wall: -17.2,               // the shop fronts across the street
  bike: -7.02, lanes: [-9.35, -12.45], mid: -10.95, edge: -7.85,
  x: 17,                     // nothing thrown goes further to the side than this
  stoopW: .74, stoopZ: -2.35, topY: .1, topZ: -.75,   // the steps you're sitting on
  hydrant: V3(3.4, GY, -5.95), can: V3(.28, GY, -5.7), bags: V3(1.32, GY, -5.62), lamp: V3(2.3, GY, -5.95), tree: V3(-2.3, GY, -5.55),
  cols: [],                  // for thrown things (same shapes as the garden's)
};
const STEPS = 5;
// how high the ground is at a point: the landing, the steps down, the sidewalk, the road, the far sidewalk
export function groundY(x, z) {
  if (Math.abs(x) < CT.stoopW + .08 && z > CT.stoopZ) { if (z > CT.topZ) return CT.topY; const k = Math.floor((CT.topZ - z) / (CT.topZ - CT.stoopZ) * (STEPS - 1)) + 1; return CT.topY + (GY - CT.topY) * k / STEPS; }
  return z < CT.curb && z > CT.far ? RY : GY;
}
export const inRoad = z => z < CT.curb - .05 && z > CT.far + .05;

/* ---------------- textures ---------------- */
// a teal wool throw with mustard and cream lines
export function throwTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(8);
  g.fillStyle = '#2c5a5f'; g.fillRect(0, 0, N, N);
  for (const [p, w, col] of [[0, 70, 'rgba(22,52,58,.75)'], [128, 10, 'rgba(226,170,70,.85)'], [146, 4, 'rgba(240,226,196,.6)'], [256, 70, 'rgba(22,52,58,.75)'], [400, 18, 'rgba(168,70,48,.6)']]) { g.fillStyle = col; g.fillRect(p, 0, w, N); g.fillRect(0, p, N, w); }
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, tw = ((x + y) % 4 < 2) ? 8 : -8, n = (r() - .5) * 22 + tw; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0); return tex(c, true);
}
function speckle(g, N, H, n, r, dark = 14, light = 14) { const im = g.getImageData(0, 0, N, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const k = r(), q = k < .5 ? -k * 2 * dark * r() : (k - .5) * 2 * light * r(); d[i] += q * n; d[i + 1] += q * n; d[i + 2] += q * n; } g.putImageData(im, 0, 0); }
// concrete slabs, 1.5 m square, a little stained, with cracks here and there (a 3 m tile)
export function slabTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(21);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const k = 142 + r() * 16; g.fillStyle = `rgb(${k + 6},${k},${k - 6})`; g.fillRect(x * 256, y * 256, 256, 256); }
  for (let i = 0; i < 26; i++) { const x = r() * N, y = r() * N, R = 14 + r() * 60, q = g.createRadialGradient(x, y, 0, x, y, R), a = .05 + r() * .09; q.addColorStop(0, `rgba(50,42,40,${a})`); q.addColorStop(1, 'rgba(50,42,40,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < 34; i++) { g.fillStyle = `rgba(40,34,34,${.2 + r() * .3})`; g.beginPath(); g.ellipse(r() * N, r() * N, 1.5 + r() * 3, 1.2 + r() * 2.4, r() * 3, 0, 7); g.fill(); }   // (old chewing gum)
  speckle(g, N, N, 1, r, 24, 20);
  for (const p of [0, 256]) { g.fillStyle = 'rgba(40,34,34,.75)'; g.fillRect(p, 0, 3, N); g.fillRect(0, p, N, 3); g.fillStyle = 'rgba(255,245,230,.22)'; g.fillRect(p + 3, 0, 2, N); g.fillRect(0, p + 3, N, 2); }
  g.strokeStyle = 'rgba(40,34,34,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(40, 0); g.lineTo(62, 50); g.lineTo(50, 96); g.lineTo(84, 150); g.stroke();
  return tex(c, true);
}
export function asphaltTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(22);
  g.fillStyle = '#56535a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 24; i++) { const x = r() * N, y = r() * N, R = 30 + r() * 90, q = g.createRadialGradient(x, y, 0, x, y, R), k = r() < .5; q.addColorStop(0, k ? 'rgba(24,22,28,.2)' : 'rgba(140,134,140,.12)'); q.addColorStop(1, 'rgba(60,58,62,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  speckle(g, N, N, 1, r, 40, 46);
  g.strokeStyle = 'rgba(20,18,22,.75)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 130); g.bezierCurveTo(120, 100, 200, 190, 330, 150); g.bezierCurveTo(400, 130, 450, 150, N, 130); g.stroke();   // (a tarred crack)
  return tex(c, true);
}
function brownstoneTex() {
  const N = 256, c = cv(N, N), g = c.getContext('2d'), r = rng(23); g.fillStyle = '#85706a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 40; i++) { const x = r() * N, y = r() * N, R = 10 + r() * 50, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, r() < .5 ? 'rgba(60,34,26,.14)' : 'rgba(210,160,130,.1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  speckle(g, N, N, 1, r, 26, 24); return tex(c, true);
}

/* ---------------- the far side of the street, painted ---------------- */
// Everything that doesn't move over there is one picture with its evening light already in it, so it costs next to nothing.
const FX0 = -14, FW = 28, FH = 8, P = 128;
const SHOPS = [
  { x: -14, w: 4.6, h: 7.6, brick: [112, 62, 52], front: '#3b4a5c', sign: 'LAUNDRY', ink: '#e8eef2', fill: 'wash', awn: null, up: 2 },
  { x: -9.4, w: 4.7, h: 6.3, brick: [150, 128, 108], front: '#5a2a2c', sign: 'PIZZA', ink: '#ffe6a8', fill: 'pizza', awn: ['#a83228', '#efe4d0'], up: 1 },
  { x: -4.7, w: 4.3, h: 6.5, brick: [126, 66, 50], front: '#27443f', sign: 'CAFÉ', ink: '#f6e2b0', fill: 'cafe', awn: ['#2f6a5c', '#e9dfc8'], up: 1 },
  { x: -.4, w: 4.2, h: 4.25, brick: [92, 84, 100], front: '#5b2e22', sign: 'BOOKS', ink: '#ffdf92', fill: 'books', awn: ['#8c2f2a', '#8c2f2a'], up: 0 },
  { x: 3.8, w: 4.6, h: 6.4, brick: [140, 82, 58], front: '#33405e', sign: 'BAKERY', ink: '#fff0c8', fill: 'bread', awn: ['#d9a03c', '#f0e6d0'], up: 1 },
  { x: 8.4, w: 5.6, h: 7.7, brick: [104, 74, 82], front: '#2c3a30', sign: 'FLOWERS', ink: '#f4f0dc', fill: 'flowers', awn: ['#4a6a3c', '#e8e2cc'], up: 2 },
];
function paintShops() {
  const W = FW * P, H = FH * P, c = cv(W, H), g = c.getContext('2d'), r = rng(31);
  const X = x => (x - FX0) * P, Y = y => H - y * P;   // y: metres above the sidewalk
  const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(X(x), Y(y + h), w * P, h * P); };
  const shade = (x, y, w, h, stops, horiz) => { const q = horiz ? g.createLinearGradient(X(x), 0, X(x + w), 0) : g.createLinearGradient(0, Y(y + h), 0, Y(y)); stops.forEach(([k, col]) => q.addColorStop(k, col)); g.fillStyle = q; g.fillRect(X(x), Y(y + h), w * P, h * P); };
  const lit = (x, y, w, h, warm) => { // a room with the lights on, seen from outside
    shade(x, y, w, h, warm ? [[0, '#ffdf9a'], [.45, '#fcc873'], [1, '#c98742']] : [[0, '#3c4666'], [1, '#272b42']]);
  };
  for (const s of SHOPS) {
    const { x, w, h } = s, [br, bg, bb] = s.brick, L = 3.35;
    box(x, 0, w, h, `rgb(${br * .55 | 0},${bg * .55 | 0},${bb * .58 | 0})`);
    for (let yy = 0, row = 0; yy < h; yy += .078, row++) for (let xx = x - (row % 2) * .11; xx < x + w; xx += .22) {
      const a = Math.max(x, xx), b = Math.min(x + w, xx + .208); if (b <= a) continue; const k = .78 + r() * .3 - (r() < .06 ? .2 : 0);
      g.fillStyle = `rgb(${br * k | 0},${bg * k | 0},${bb * k | 0})`; g.fillRect(X(a), Y(yy + .068), (b - a) * P, .068 * P);
    }
    // upstairs windows, some with the lights on
    for (let f = 0; f < s.up; f++) {
      const y0 = L + .62 + f * 2.05, n = w > 5 ? 4 : 3, sp = w / n;
      for (let i = 0; i < n; i++) {
        const ww = .88, hh = 1.42, x0 = x + sp * (i + .5) - ww / 2, on = r() < .55;
        box(x0 - .1, y0 - .13, ww + .2, .13, '#b7a695'); box(x0 - .1, y0 - .15, ww + .2, .03, '#4b3c3a'); box(x0 - .07, y0 + hh, ww + .14, .17, '#a99886');
        box(x0 - .03, y0, ww + .06, hh, '#2a2226'); lit(x0, y0, ww, hh, on);
        if (on) { // curtains, and now and then somebody's plant or lamp
          for (const sd of [0, 1]) shade(sd ? x0 + ww * .74 : x0, y0, ww * .26, hh, [[0, 'rgba(190,92,58,.75)'], [1, 'rgba(120,52,40,.8)']]);
          if (r() < .6) { g.fillStyle = 'rgba(58,40,30,.85)'; const px = X(x0 + ww * (.35 + r() * .3)); g.fillRect(px - 9, Y(y0 + .16), 18, .16 * P); g.fillStyle = 'rgba(52,70,38,.95)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(px + (r() - .5) * 34, Y(y0 + .2 + r() * .26), 7, 4, r() * 3, 0, 7); g.fill(); } }
          else { g.fillStyle = 'rgba(255,246,214,.95)'; g.beginPath(); const px = X(x0 + ww * .5), py = Y(y0 + .46); g.moveTo(px - 16, py); g.lineTo(px + 16, py); g.lineTo(px + 9, py - 22); g.lineTo(px - 9, py - 22); g.fill(); g.fillStyle = 'rgba(70,46,30,.9)'; g.fillRect(px - 2, py, 4, .46 * P); }
        } else { g.fillStyle = 'rgba(238,160,120,.22)'; g.beginPath(); g.moveTo(X(x0), Y(y0 + hh)); g.lineTo(X(x0 + ww * .7), Y(y0 + hh)); g.lineTo(X(x0 + ww * .2), Y(y0)); g.lineTo(X(x0), Y(y0)); g.fill(); }
        g.fillStyle = '#ddd0bd'; for (const [a, b, d, e] of [[x0, y0, .05, hh], [x0 + ww - .05, y0, .05, hh], [x0, y0, ww, .05], [x0, y0 + hh - .05, ww, .05], [x0, y0 + hh / 2 - .025, ww, .05], [x0 + ww / 2 - .016, y0, .032, hh]]) g.fillRect(X(a), Y(b + e), d * P, e * P);
      }
    }
    // the shop front: painted wood, a big lit window either side of the door, a sign over the top
    box(x + .12, 0, w - .24, L, s.front); shade(x + .12, 0, w - .24, L, [[0, 'rgba(0,0,0,.28)'], [.3, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.34)']]);
    const dw = .92, dx = s.sign === 'BOOKS' || s.sign === 'PIZZA' ? x + w - .3 - dw : x + w / 2 - dw / 2, wins = s.sign === 'BOOKS' || s.sign === 'PIZZA' ? [[x + .32, dx - x - .5]] : [[x + .32, dx - x - .5], [dx + dw + .18, x + w - dx - dw - .5]];
    for (const [wx, ww] of wins) {
      const wy = .62, wh = 1.95; box(wx - .05, wy - .05, ww + .1, wh + .1, '#1f1715'); lit(wx, wy, ww, wh, true); goods(s.fill, wx, wy, ww, wh);
      shade(wx, wy, ww, wh, [[0, 'rgba(255,236,190,.35)'], [.3, 'rgba(255,220,160,0)'], [1, 'rgba(70,30,14,.3)']]);
      g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.moveTo(X(wx + ww * .12), Y(wy + wh)); g.lineTo(X(wx + ww * .34), Y(wy + wh)); g.lineTo(X(wx + ww * .14), Y(wy)); g.lineTo(X(wx), Y(wy)); g.lineTo(X(wx), Y(wy + wh * .5)); g.fill();
      if (ww > 1.5) box(wx + ww / 2 - .025, wy, .05, wh, '#1f1715');
      box(wx, .14, ww, .36, 'rgba(0,0,0,.22)'); box(wx + .05, .18, ww - .1, .28, 'rgba(255,255,255,.07)');
    }
    box(dx - .06, 0, dw + .12, 2.66, '#1f1715'); box(dx, .04, dw, 2.1, s.front); box(dx, .04, dw, 2.1, 'rgba(255,255,255,.08)'); lit(dx + .13, .62, dw - .26, 1.4, true); lit(dx, 2.2, dw, .4, true);
    g.fillStyle = 'rgba(90,50,26,.5)'; g.fillRect(X(dx + .13), Y(1.25), (dw - .26) * P, .6 * P); g.fillStyle = '#e8c878'; g.fillRect(X(dx + .06), Y(1.12), 5, 22);
    g.fillStyle = '#fbf3df'; g.fillRect(X(dx + .28), Y(1.72), .36 * P, .17 * P); g.fillStyle = '#a8322a'; g.font = '700 17px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OPEN', X(dx + .46), Y(1.63));
    box(x + .12, L - .62, w - .24, .6, '#00000055'); box(x + .2, L - .56, w - .4, .48, s.front); box(x + .2, L - .56, w - .4, .48, 'rgba(0,0,0,.3)');
    g.fillStyle = s.ink; g.font = `700 ${s.sign.length > 6 ? 46 : 52}px Georgia,"Times New Roman",serif`; if ('letterSpacing' in g) g.letterSpacing = '9px'; g.fillText(s.sign, X(x + w / 2), Y(L - .33)); if ('letterSpacing' in g) g.letterSpacing = '0px';
    // warm light spilling up the brick from the lamps over the sign, and evening gloom higher up and down the sides
    const q = g.createRadialGradient(X(x + w / 2), Y(L), 10, X(x + w / 2), Y(L), w * .62 * P); q.addColorStop(0, 'rgba(255,190,100,.34)'); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(X(x), Y(h), w * P, h * P);
    shade(x, L, w, h - L, [[0, 'rgba(54,34,66,.34)'], [1, 'rgba(40,22,40,.08)']]); box(x, 0, .05, h, 'rgba(20,10,20,.5)'); box(x + w - .05, 0, .05, h, 'rgba(20,10,20,.5)');
    shade(x, 0, w, .3, [[0, 'rgba(20,12,16,0)'], [1, 'rgba(20,12,16,.6)']]);
  }
  function goods(kind, wx, wy, ww, wh) {
    const at = (a, b) => [X(wx + a * ww), Y(wy + b * wh)], R = rng(kind.length * 7 + (wx * 10 | 0) + 90);
    g.save(); g.beginPath(); g.rect(X(wx), Y(wy + wh), ww * P, wh * P); g.clip();
    const shelf = b => { g.fillStyle = '#6a3d22'; g.fillRect(X(wx), Y(wy + b * wh), ww * P, 6); };
    if (kind === 'books') for (const b of [.02, .25, .48, .71]) { shelf(b); for (let px = X(wx) + 3; px < X(wx + ww) - 6;) { const w = 5 + R() * 9, h = (.13 + R() * .07) * wh * P; if (R() < .08) { px += 14; continue; } g.fillStyle = ['#8a2b22', '#234b5a', '#b9842c', '#3d5a34', '#5b2f56', '#d9c9a0', '#2f3152', '#a5522a'][R() * 8 | 0]; g.fillRect(px, Y(wy + b * wh) - h, w, h); g.fillStyle = 'rgba(255,226,150,.5)'; g.fillRect(px + 1, Y(wy + b * wh) - h * .8, w - 2, 2); px += w + .6; } }
    else if (kind === 'bread') for (const b of [.04, .32, .6]) { shelf(b); for (let k = 0; k < ww * 5; k++) { const [px, py] = at((k + .5) / (ww * 5), b); g.fillStyle = ['#c98a3e', '#b06f2c', '#dda556', '#e9c58a'][R() * 4 | 0]; g.beginPath(); g.ellipse(px, py - 9, 11, 9 + R() * 4, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(90,44,14,.5)'; g.lineWidth = 1.5; for (const d of [-4, 0, 4]) { g.beginPath(); g.moveTo(px + d - 2, py - 15); g.lineTo(px + d + 2, py - 7); g.stroke(); } } }
    else if (kind === 'flowers') { for (let k = 0; k < 90 * ww; k++) { const b = R() * .62, [px, py] = at(R(), b); g.fillStyle = b < .12 ? '#7a5638' : R() < .55 ? ['#3e5f2c', '#55783a', '#2f4d26'][R() * 3 | 0] : ['#d9485a', '#f0b03c', '#f4ece0', '#a95bb0', '#ec8f9e'][R() * 5 | 0]; g.beginPath(); g.ellipse(px, py, 4 + R() * 6, 4 + R() * 5, 0, 0, 7); g.fill(); } }
    else if (kind === 'wash') { for (let k = 0; k < Math.floor(ww / .5); k++) { const px = X(wx + .28 + k * .5), py = Y(wy + .5); g.fillStyle = '#d9dde0'; g.fillRect(px - 27, py - 36, 54, 100); g.fillStyle = '#4b5660'; g.beginPath(); g.arc(px, py + 4, 19, 0, 7); g.fill(); g.fillStyle = '#9fc2cf'; g.beginPath(); g.arc(px, py + 4, 14, 0, 7); g.fill(); g.fillStyle = ['#b85a4a', '#e0c35a', '#5a78a8'][k % 3]; g.beginPath(); g.arc(px + 2, py + 9, 9, 0, 3.6); g.fill(); } }
    else { // café and pizza: pendant lamps, tables, and people sitting inside
      for (let k = 0; k < ww / .75; k++) { const px = X(wx + .4 + k * .75), py = Y(wy + wh * .72); g.strokeStyle = '#4a2c1c'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, Y(wy + wh)); g.lineTo(px, py); g.stroke(); g.fillStyle = '#3a221a'; g.beginPath(); g.moveTo(px - 17, py + 12); g.lineTo(px + 17, py + 12); g.lineTo(px + 5, py - 4); g.lineTo(px - 5, py - 4); g.fill(); g.fillStyle = '#fff6d8'; g.beginPath(); g.ellipse(px, py + 13, 11, 5, 0, 0, 7); g.fill(); }
      for (let k = 0; k < ww / .9; k++) { const px = X(wx + .42 + k * .9 + (R() - .5) * .1), base = Y(wy), col = ['#6b3a34', '#3c4a5e', '#57614a', '#7a5a34'][R() * 4 | 0]; g.fillStyle = col; g.beginPath(); g.ellipse(px, base - 26, 23, 40, 0, 0, 7); g.fill(); g.fillStyle = ['#a87452', '#d0a07c', '#6f4630'][R() * 3 | 0]; g.beginPath(); g.arc(px, base - 78, 13, 0, 7); g.fill(); g.fillStyle = ['#2c1a14', '#5a3418', '#8a8078'][R() * 3 | 0]; g.beginPath(); g.arc(px, base - 83, 13.5, PI, 0); g.fill(); }
      g.fillStyle = '#5a3320'; g.fillRect(X(wx), Y(wy + .1), ww * P, .1 * P);
    }
    g.restore();
  }
  return tex(c);
}
// downtown, in layers, each further one paler with the evening haze
const SKY_R = 27, ARC = 2.5, SKY_H = 17;
function paintTowers() {
  const W = 4096, H = 1024, c = cv(W, H), g = c.getContext('2d'), m = H / SKY_H;
  const layer = (seed, col, hz, sz, wz, litK, winC) => {
    const r = rng(seed), [R, G, B] = col; let last = 0;
    for (let x = -40; x < W + 20;) {
      const w = (wz[0] + r() * (wz[1] - wz[0])) * m, mid = Math.exp(-Math.pow((x / W - .5) / .2, 2)), h0 = (hz[0] + r() * (hz[1] - hz[0]) * (.45 + .75 * mid)) * m, h = last > hz[1] * .62 * m && h0 > hz[1] * .5 * m ? h0 * .58 : h0, y = H - h, k = .9 + r() * .2, style = h > 9.5 * m ? r() * .22 : r(); last = h;
      const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, `rgb(${R * k * 1.22 | 0},${G * k * 1.08 | 0},${B * k | 0})`); q.addColorStop(.2, `rgb(${R * k | 0},${G * k | 0},${B * k | 0})`); q.addColorStop(1, `rgb(${R * k * .84 | 0},${G * k * .84 | 0},${B * k * .9 | 0})`); g.fillStyle = q;
      g.fillRect(x, y, w, h);
      if (style < .22) { g.fillRect(x + w * .16, y - .5 * m, w * .68, .5 * m + 1); g.fillRect(x + w * .32, y - .95 * m, w * .36, .5 * m); g.fillRect(x + w * .49, y - 2.1 * m, 3, 1.3 * m); }
      else if (style < .36) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w / 2, y - w * .7); g.lineTo(x + w, y); g.fill(); g.fillRect(x + w / 2 - 1.5, y - w * .7 - .7 * m, 3, .8 * m); }
      else if (style < .48) { g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x + w, y - .8 * m); g.lineTo(x + w, y + 1); g.fill(); }
      else if (style < .62) { // a water tower on the roof
        const tx = x + w * (.3 + r() * .4), s = .17 * m; g.fillRect(tx - s, y - s * 3.6, s * 2, s * 2.1); g.beginPath(); g.moveTo(tx - s * 1.15, y - s * 3.6); g.lineTo(tx, y - s * 4.8); g.lineTo(tx + s * 1.15, y - s * 3.6); g.fill(); for (const d of [-.8, 0, .8]) g.fillRect(tx + d * s - 1, y - s * 1.6, 2, s * 1.7);
      } else if (style < .74) g.fillRect(x + w * .1, y - .22 * m, w * .3, .24 * m);
      // rows of windows
      const step = sz * m, cols = Math.floor((w - step * .6) / step), x1 = x + (w - cols * step) / 2, band = r() < .28;
      for (let yy = y + step * .8; yy < H - step; yy += step * 1.25) { const row = r(); for (let i = 0; i < cols; i++) { const on = r() < litK * (band ? (row < .5 ? 1.7 : .3) : 1); g.fillStyle = on ? `rgba(${winC},${.55 + r() * .45})` : `rgba(255,190,170,${.03 + r() * .05})`; g.fillRect(x1 + i * step + step * .2, yy, step * .56, step * .66); } }
      x += w * (.82 + r() * .3) + (r() < .2 ? 10 : 0);
    }
  };
  layer(5, [176, 128, 148], [5, 15.2], .15, [1.3, 2.6], .1, '255,214,150');
  const hz = a => { const q = g.createLinearGradient(0, H * .25, 0, H); q.addColorStop(0, 'rgba(246,160,120,0)'); q.addColorStop(1, `rgba(250,176,128,${a})`); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; };
  hz(.55); layer(12, [122, 88, 124], [4, 11.8], .18, [1.6, 3], .2, '255,206,132'); hz(.38); layer(29, [78, 60, 98], [3.4, 8.2], .22, [1.9, 3.4], .3, '255,204,120'); hz(.14);
  return tex(c);
}

/* ---------------- sky ---------------- */
function skyMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, NZ: { value: noiseMap() } }, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec3 vD;uniform float T;uniform sampler2D NZ;
void main(){vec3 d=normalize(vD);float el=asin(clamp(d.y,-1.,1.)),az=atan(d.x,-d.z);
 vec3 c=mix(vec3(.985,.66,.40),vec3(.90,.50,.47),smoothstep(.03,.24,el));c=mix(c,vec3(.56,.38,.56),smoothstep(.16,.46,el));c=mix(c,vec3(.24,.24,.46),smoothstep(.38,.95,el));
 vec2 s=vec2((az+.16)*cos(el),el-.13);float r=length(s);c+=vec3(1.,.62,.28)*(exp(-r*r*16.)*.24+exp(-r*3.)*.16);
 // long thin clouds, lit from underneath
 vec2 q=vec2(az*.42+T*.0011,el*2.3);float n=texture2D(NZ,q).r*.6+texture2D(NZ,q*vec2(2.3,2.1)+.3).g*.4,u=texture2D(NZ,(q+vec2(0.,-.05))).r*.6+texture2D(NZ,(q+vec2(0.,-.05))*vec2(2.3,2.1)+.3).g*.4;
 float a=smoothstep(.5,.7,n)*smoothstep(.06,.2,el)*(1.-.5*smoothstep(.7,1.2,el));
 vec3 cl=mix(vec3(.47,.33,.5),vec3(1.,.62,.46),clamp(.35+(n-u)*5.,0.,1.));cl=mix(cl,vec3(1.,.74,.48),exp(-r*2.6)*.6);
 c=mix(c,cl,a*.72);gl_FragColor=vec4(c,1.);}`,
  });
}
// what polished things reflect: the sunset in front, lit windows low down, dark road underneath
function envFor(renderer) {
  const c = cv(256, 128), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 128);
  q.addColorStop(0, '#3c3c66'); q.addColorStop(.3, '#8a6488'); q.addColorStop(.45, '#f2a878'); q.addColorStop(.5, '#ffd09a'); q.addColorStop(.52, '#5a4650'); q.addColorStop(1, '#26222a'); g.fillStyle = q; g.fillRect(0, 0, 256, 128);
  const r = rng(3); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,214,140,${.4 + r() * .6})`; g.fillRect(r() * 256, 54 + r() * 9, 2 + r() * 6, 2 + r() * 3); }
  const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer), e = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose(); return e;
}

/* ---------------- the street ---------------- */
export function buildCity(parent, renderer) {
  const grp = new THREE.Group(); parent.add(grp); const T = { value: 0 }, C = CT.cols; C.length = 0;
  const env = envFor(renderer), std = o => new THREE.MeshStandardMaterial({ envMap: env, envMapIntensity: .6, ...o });
  const colored = (g, hex) => { const k = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(28.5, 32, 16), skyMat()); sky.renderOrder = -2; grp.add(sky);
  const towers = new THREE.Mesh(new THREE.CylinderGeometry(SKY_R, SKY_R, SKY_H, 48, 1, true, PI - ARC / 2, ARC), new THREE.MeshBasicMaterial({ map: paintTowers(), side: THREE.BackSide, transparent: true, depthWrite: false, fog: false, toneMapped: false }));
  towers.material.map.wrapS = THREE.RepeatWrapping; towers.material.map.repeat.x = -1; towers.position.y = GY - 2 + SKY_H / 2; towers.renderOrder = -1; grp.add(towers);

  /* --- the shops --- */
  const shops = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshBasicMaterial({ map: paintShops(), alphaTest: .5, toneMapped: false, color: 0xe6dcd8 })); shops.position.set(FX0 + FW / 2, GY + FH / 2, CT.wall); grp.add(shops);
  const trim = [], cloth = [];
  for (const s of SHOPS) {
    const mid = s.x + s.w / 2, top = GY + s.h; for (const [h, d, y, col] of [[.16, .34, 0, 0x6a5658], [.12, .24, -.14, 0x4f4046], [.07, .3, .11, 0x80696a]]) trim.push(colored(placed(new THREE.BoxGeometry(s.w - .02, h, d), mid, top + y, CT.wall + d / 2), col));
    for (let k = 0; k < s.w / .34; k++) trim.push(colored(placed(new THREE.BoxGeometry(.1, .13, .2), s.x + .2 + k * .34, top - .25, CT.wall + .1), 0x5d4a4e));
    trim.push(colored(placed(new THREE.BoxGeometry(s.w - .1, .08, .2), mid, GY + 3.42, CT.wall + .1), 0x3a2c30));
    // a striped awning, out over the sidewalk
    if (s.awn) { const n = Math.round((s.w - .3) / .3), sw = (s.w - .3) / n; for (let k = 0; k < n; k++) { const g = new THREE.BufferGeometry(), x0 = s.x + .15 + k * sw, x1 = x0 + sw, y0 = GY + 2.72, y1 = GY + 2.28, z0 = CT.wall + .03, z1 = CT.wall + 1.05, yd = y1 - .2, mx = (x0 + x1) / 2;
      g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y1, z1, x1, y1, z1, x1, y0, z0, x0, y1, z1, x1, y0, z0, x0, y0, z0, x0, yd + .03, z1, x1, y1, z1, x0, y1, z1, x0, yd + .03, z1, x1, yd + .03, z1, x1, y1, z1, x0, yd + .03, z1, mx, yd - .05, z1, x1, yd + .03, z1], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(30), 2)); g.computeVertexNormals(); cloth.push(colored(g, s.awn[k % 2])); } }
  }
  grp.add(new THREE.Mesh(mergeAll(trim), std({ vertexColors: true, roughness: .9, envMapIntensity: .3 })), new THREE.Mesh(mergeAll(cloth), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, emissive: 0xff9a50, emissiveIntensity: .05 })));

  /* --- the ground --- */
  const flat = (x0, x1, z0, z1, y, tile) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / tile, p.getZ(i) / tile); return g; };
  const walk = std({ map: slabTex(), roughness: .92, envMapIntensity: .25, color: 0xd2c6c4 });
  grp.add(new THREE.Mesh(mergeAll([flat(-26, 26, CT.curb - .01, 4, GY, 3), flat(-26, 26, CT.wall - .1, CT.far + .01, GY, 3)]), walk));
  grp.add(new THREE.Mesh(flat(-26, 26, CT.far, CT.curb, RY, 4), std({ map: asphaltTex(), roughness: .62, envMapIntensity: .5, color: 0xc4bcc4 })));
  // curbs, the painted lines, a green bike lane, a drain and a manhole
  const kerb = [-1, 1].map(s => placed(new THREE.BoxGeometry(52, .17, .2), 0, GY - .077, s > 0 ? CT.curb + .09 : CT.far - .09));
  grp.add(new THREE.Mesh(mergeAll(kerb), std({ color: 0xa79d9a, roughness: .9, envMapIntensity: .25 })));
  const paint = (x0, x1, z0, z1, hex, y = .004) => colored(flat(x0, x1, z0, z1, RY + y, 1), hex), marks = [paint(-26, 26, CT.edge + .12, CT.curb - .16, 0x3f7259, .002)];
  for (let x = -26; x < 26; x += 6.5) marks.push(paint(x, x + 6.3, CT.edge - .05, CT.edge + .07, 0xd9d2c4)); marks.push(paint(-26, 26, CT.mid + .07, CT.mid + .18, 0xd8a53a), paint(-26, 26, CT.mid - .18, CT.mid - .07, 0xd8a53a), paint(-26, 26, CT.far + .2, CT.far + .3, 0xcfc8bc));
  const disc = (x, z, R, hex, y) => { const g = new THREE.CircleGeometry(R, 26); g.rotateX(-PI / 2); g.translate(x, RY + y, z); return colored(g, hex); }; marks.push(disc(2.1, -9.9, .36, 0x35323a, .003), disc(2.1, -9.9, .31, 0x4d4850, .004), paint(-3.1, -2.4, CT.curb - .34, CT.curb - .03, 0x1c1a20, .005));
  for (let k = 0; k < 6; k++) marks.push(paint(-3.06 + k * .115, -3.0 + k * .115, CT.curb - .32, CT.curb - .05, 0x6a646c, .007));
  // the little painted bike in the lane
  { const ring = (x, z) => { const g = new THREE.RingGeometry(.15, .195, 22); g.rotateX(-PI / 2); g.scale(1, 1, 1.5); g.translate(x, RY + .005, z); return colored(g, 0xe2ded2); }, bar = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), g = new THREE.PlaneGeometry(L, .045); g.rotateX(-PI / 2); g.rotateY(-Math.atan2(bz - az, bx - ax)); g.translate((ax + bx) / 2, RY + .006, (az + bz) / 2); return colored(g, 0xe2ded2); };
    for (const x of [-4.6, 3.1]) { const z = CT.bike + .12; marks.push(ring(x - .32, z), ring(x + .32, z), bar(x - .32, z, x - .12, z - .36), bar(x - .12, z - .36, x + .2, z - .36), bar(x + .2, z - .36, x, z), bar(x - .32, z, x, z), bar(x, z, x - .16, z - .46), bar(x + .32, z, x + .18, z - .5)); } }
  const mk = new THREE.Mesh(mergeAll(marks), std({ vertexColors: true, roughness: .75, envMapIntensity: .3, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })); grp.add(mk);

  /* --- the steps you're sitting on --- */
  const stone = [], W = CT.stoopW * 2 + .16, rise = (CT.topY - GY) / STEPS, tread = (CT.topZ - CT.stoopZ) / (STEPS - 1);
  stone.push(placed(new THREE.BoxGeometry(W, .3, 2), 0, CT.topY - .15, CT.topZ + 1)); for (let k = 1; k < STEPS; k++) { const y = CT.topY - rise * k, z = CT.topZ - tread * (k - 1); stone.push(placed(new THREE.BoxGeometry(W, .8, tread), 0, y - .4, z - tread / 2), placed(new THREE.BoxGeometry(W + .03, .04, .04), 0, y - .02, z - tread - .012)); }
  const sm = std({ map: brownstoneTex(), roughness: .95, envMapIntensity: .2, color: 0xd6cbc6 }); grp.add(new THREE.Mesh(mergeAll(stone), sm));
  const iron = [], rod = (a, b, r0) => iron.push(limb([a, a.clone().lerp(b, .5), b], r0, r0, 4, 7));
  for (const s of [-1, 1]) {
    const x = s * CT.stoopW, top = V3(x, CT.topY + .86, CT.topZ + .1), low = V3(x, GY + .98, CT.stoopZ - .08);
    rod(top, low, .019); rod(V3(x, CT.topY + .12, CT.topZ + .1), V3(x, GY + .2, CT.stoopZ - .08), .012); for (let k = 1; k < 10; k++) { const a = top.clone().lerp(low, k / 10); rod(V3(x, a.y - .76, a.z), a, .0075); }
    rod(V3(x, GY, CT.stoopZ - .08), V3(x, GY + 1.02, CT.stoopZ - .08), .026); const b = new THREE.SphereGeometry(.05, 14, 10); iron.push(placed(b, x, GY + 1.08, CT.stoopZ - .08)); iron.push(placed(new THREE.CylinderGeometry(.045, .045, .025, 12), x, GY + 1.02, CT.stoopZ - .08));
    C.push({ t: 'cap', ax: x, ay: GY, az: low.z, bx: x, by: GY + 1.1, bz: low.z, r: .035 });
  }

  /* --- things on the sidewalk: a street lamp, a wire litter basket, and lamps over the road --- */
  const lampAt = (x, z, near) => {
    const H = 3.25; iron.push(placed(new THREE.LatheGeometry([[.15, 0], [.15, .06], [.11, .1], [.095, .42], [.06, .5], [.04, .58], [.032, 2.0], [.05, 2.04], [.032, 2.08], [.028, H - .1], [.055, H - .05], [.1, H], [0, H]].map(p => new THREE.Vector2(...p)), 12), x, GY, z));
    iron.push(placed(new THREE.LatheGeometry([[.17, H + .33], [.13, H + .4], [.05, H + .46], [.02, H + .54], [0, H + .56]].map(p => new THREE.Vector2(...p)), 12), x, GY, z));
    if (near) C.push({ t: 'cap', ax: x, ay: GY, az: z, bx: x, by: GY + H + .4, bz: z, r: .06 }); return V3(x, GY + H + .17, z);
  };
  const heads = [lampAt(CT.lamp.x, CT.lamp.z, 1), lampAt(-6.4, -15.0), lampAt(1.9, -15.0), lampAt(9, -15.0)];
  const bulbs = heads.map(p => placed(new THREE.SphereGeometry(.16, 14, 10), p.x, p.y, p.z)); grp.add(new THREE.Mesh(mergeAll(bulbs), new THREE.MeshBasicMaterial({ color: 0xffe9bc, toneMapped: false })));
  const haloT = glowMap([[0, 255, 214, 140, .8], [.25, 255, 184, 96, .26], [1, 255, 160, 70, 0]]), glows = new THREE.Group(); grp.add(glows);
  const halo = (p, s, o = 1) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: o })); h.position.copy(p); h.scale.set(s, s, 1); h.renderOrder = 3; glows.add(h); };
  heads.forEach((p, i) => halo(p, i ? 1.9 : 1.7, .8));
  // pools of warm light on the ground, under the lamps and in front of the shops (one draw)
  const pools = []; const pool = (x, z, w, d, y, k) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-PI / 2); g.translate(x, y, z); pools.push(colored(g, new THREE.Color(1, .72, .4).multiplyScalar(k))); };
  pool(CT.lamp.x + .1, CT.lamp.z, 4.4, 3.4, GY + .012, .3); pool(CT.lamp.x, CT.lamp.z - 1.6, 4, 2.6, RY + .012, .17); for (const s of SHOPS) { pool(s.x + s.w / 2, CT.wall + 1.5, s.w * 1.15, 3.6, GY + .012, .42); pool(s.x + s.w / 2, CT.far + 1.2, s.w * 1.1, 3.4, RY + .012, .15); }
  const poolM = new THREE.Mesh(mergeAll(pools), new THREE.MeshBasicMaterial({ map: haloT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); poolM.renderOrder = 1; grp.add(poolM);
  // the litter basket: thin iron straps, wider at the top
  { const { x, z } = CT.can; for (let k = 0; k < 22; k++) { const a = k / 22 * PI * 2; rod(V3(x + Math.sin(a) * .17, GY + .04, z + Math.cos(a) * .17), V3(x + Math.sin(a) * .245, GY + .82, z + Math.cos(a) * .245), .006); }
    for (const [y, R] of [[.06, .17], [.42, .207], [.82, .247]]) { const g = new THREE.TorusGeometry(R, .012, 6, 26); g.rotateX(PI / 2); iron.push(placed(g, x, GY + y, z)); } iron.push(placed(new THREE.CylinderGeometry(.165, .165, .02, 18), x, GY + .05, z)); }
  // and over the way: a bench, some planters
  for (const x of [-3.0, 6.3]) { iron.push(placed(new THREE.BoxGeometry(1.5, .05, .42), x, GY + .45, -15.1), placed(new THREE.BoxGeometry(1.5, .34, .05), x, GY + .74, -14.9)); for (const d of [-.6, .6]) iron.push(placed(new THREE.BoxGeometry(.06, .45, .4), x + d, GY + .22, -15.1)); }
  grp.add(new THREE.Mesh(mergeAll(iron), std({ color: 0x2b2830, roughness: .45, metalness: .5 })));
  // what's in the basket: a few crumpled papers and a cup, to show where to aim
  const junk = [], jr = rng(61); for (let k = 0; k < 9; k++) { const g = new THREE.IcosahedronGeometry(.05 + jr() * .03, 1); junk.push(colored(placed(g, CT.can.x + (jr() - .5) * .24, GY + .5 + jr() * .1, CT.can.z + (jr() - .5) * .24, jr() * 6), ['#e8dfcc', '#d8c8a8', '#c0553c', '#f2ece0'][k % 4])); }

  /* --- a heap of garbage bags at the curb (something soft to land in) --- */
  const bags = new THREE.Group(); bags.position.copy(CT.bags); grp.add(bags); const bagMat = std({ color: 0x1d1c24, roughness: .32, envMapIntensity: 1.1 });
  const bagG = (() => { const g = new THREE.SphereGeometry(1, 22, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), f = Math.max(0, y), n = 1 + .07 * Math.sin(a * 7 + y * 5) + .05 * Math.sin(a * 13 - y * 9) + .04 * Math.sin(y * 17 + a * 3); let yy = y < 0 ? y * .62 : y; const pinch = f > .72 ? 1 - (f - .72) * 2.1 : 1; if (f > .9) yy += (f - .9) * 1.6; p.setXYZ(i, x * n * pinch, yy, z * n * pinch); } g.computeVertexNormals(); return g; })();
  const BAGS = [[-.42, .24, .12, .32, .3], [.3, .25, .16, .34, 1.7], [-.06, .25, -.16, .36, 2.9], [.66, .2, -.1, .27, 4.1], [-.72, .18, -.12, .25, .9], [.1, .62, .02, .3, 5.2]];
  const bagM = new THREE.InstancedMesh(bagG, bagMat, BAGS.length), bm = new THREE.Matrix4(), bq = new THREE.Quaternion(); let squash = 0, squashV = 0;
  const layBags = () => { BAGS.forEach(([x, y, z, s, a], i) => { const k = 1 - squash * (i === 5 ? .5 : .3); bm.compose(V3(x * (1 + squash * .25), y * k, z * (1 + squash * .25)), bq.setFromAxisAngle(V3(0, 1, 0), a), V3(s * (1 + squash * .25), s * .9 * k, s * (1 + squash * .25))); bagM.setMatrixAt(i, bm); }); bagM.instanceMatrix.needsUpdate = true; }; layBags(); bags.add(bagM);
  grp.add(new THREE.Mesh(mergeAll(junk), std({ vertexColors: true, roughness: .95, envMapIntensity: .2 })));
  C.push({ t: 'ell', x: CT.bags.x, y: GY + .25, z: CT.bags.z, rx: .95, ry: .55, rz: .45 });

  /* --- the hydrant --- */
  const hyd = new THREE.Group(); hyd.position.copy(CT.hydrant); grp.add(hyd); const hp = [];
  hp.push(new THREE.LatheGeometry([[.15, 0], [.15, .05], [.1, .07], [.095, .46], [.125, .48], [.125, .53], [.105, .55], [.09, .62], [.05, .69], [.03, .7], [.03, .745], [0, .745]].map(p => new THREE.Vector2(...p)), 18)); { const a = new THREE.CylinderGeometry(.045, .045, .36, 12); a.rotateZ(PI / 2); hp.push(placed(a, 0, .38, 0)); const b = new THREE.CylinderGeometry(.06, .06, .16, 14); b.rotateX(PI / 2); hp.push(placed(b, 0, .36, .1)); }
  const hmesh = new THREE.Mesh(mergeAll(hp), std({ color: 0xc23a28, roughness: .5 })); hyd.add(hmesh); const hcol = { t: 'cap', ax: CT.hydrant.x, ay: GY, az: CT.hydrant.z, bx: CT.hydrant.x, by: GY + .7, bz: CT.hydrant.z, r: .12 }; C.push(hcol);
  // the fountain when somebody knocks it over
  const NW = 760, wp = new Float32Array(NW * 4), wr = rng(44); for (let i = 0; i < NW; i++) wp.set([wr(), wr(), wr(), wr()], i * 4);
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NW * 3), 3)); wg.setAttribute('a', new THREE.BufferAttribute(wp, 4));
  const jet = new THREE.Points(wg, new THREE.ShaderMaterial({ uniforms: { T, K: { value: 0 }, O: { value: CT.hydrant.clone() }, PX: { value: 800 } }, transparent: true, depthWrite: false,
    vertexShader: 'attribute vec4 a;uniform float T,K,PX;uniform vec3 O;varying float vA;void main(){float L=1.25,k=fract(a.x+T*(.72+a.y*.16)),t=k*L,an=a.z*6.283,s=(.25+a.w*.75)*.62;vec3 p=O+vec3(cos(an)*s*t,(6.1-a.w*1.5)*t*K-4.9*t*t,sin(an)*s*t);if(p.y<O.y-.02){p.y=O.y-.02;}vA=(1.-k*.75)*K;vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=clamp((.05+.2*k)*PX/-m.z,2.,110.)*step(.01,K);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'precision mediump float;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.86,.89,.97,(1.-smoothstep(.0,1.,d))*.34*vA);}' })); jet.frustumCulled = false; jet.visible = false; jet.renderOrder = 4; grp.add(jet);
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 30), std({ color: 0x24303a, roughness: .04, envMapIntensity: 1.5, transparent: true, opacity: 0, depthWrite: false })); puddle.rotation.x = -PI / 2; puddle.position.set(CT.hydrant.x + .2, RY + .01, CT.curb - .75); puddle.renderOrder = 1; puddle.visible = false; grp.add(puddle);
  let burst = null;   // {t, vx, spin}: knocked off and spouting
  function breakHydrant(dir = 1) { if (burst) return false; burst = { t: 0, x: 0, y: 0, vx: 2.2 * dir, vy: 4.6, a: 0 }; hcol.r = -9; jet.visible = puddle.visible = true; return true; }
  function fixHydrant() { burst = null; hcol.r = .12; hyd.position.copy(CT.hydrant); hyd.rotation.set(0, 0, 0); jet.visible = puddle.visible = false; jet.material.uniforms.K.value = 0; }

  /* --- a street tree, hanging into the top corner of the view --- */
  const U = { T, sun: V3(-.45, .35, -.82).normalize(), sunC: V3(1.1, .6, .34), skyC: V3(.42, .36, .46), gndC: V3(.24, .17, .12), amb: V3(.3, .27, .3), lampC: V3(.5, .34, .15), lamps: [new THREE.Vector3(9, 9, 0), new THREE.Vector3(9, 9, 0)], lamp: new THREE.Vector4(CT.lamp.x, GY + 3.4, CT.lamp.z, .2), thru: { value: 1.1 } };
  const wood = [], leaf = new Foliage('broad'), tx = CT.tree.x, tz = CT.tree.z;
  wood.push(limb([V3(tx, GY - .05, tz), V3(tx - .05, GY + 1.1, tz + .02), V3(tx + .03, GY + 2.3, tz)], .085, .055, 10, 9, .6)); C.push({ t: 'cap', ax: tx, ay: GY, az: tz, bx: tx, by: GY + 2.3, bz: tz, r: .09 });
  for (const [dx, dy, dz, s, k] of [[.35, 3.4, .1, .82, 0], [-.45, 3.5, -.1, .85, 1], [1.0, 2.95, .15, .5, 2], [0, 4.1, 0, .8, 3], [-.85, 2.95, .2, .55, 4]]) { const c = V3(tx + dx, GY + dy, tz + dz); leaf.mass(c, s, s * .78, s * .9, { n: Math.round(150 * s * s + 30), size: .17, col: ['#7c7a2c', '#8a6a24', '#a8702a', '#6f7430', '#93692a'][k], seed: 70 + k, lump: .22, sway: 1 }); wood.push(limb([V3(tx, GY + 2.0, tz), V3(tx + dx * .5, GY + (2.2 + dy) / 2, tz + dz * .5), c], .035, .01, 6, 5)); C.push({ t: 'ell', x: c.x, y: c.y, z: c.z, rx: s * .8, ry: s * .6, rz: s * .7 }); }
  grp.add(new THREE.Mesh(mergeAll(wood), new THREE.MeshStandardMaterial({ ...barkMaps(), bumpScale: 2, color: 0xb0a090, roughness: .95 })), leaf.build(U, { wind: .5 }));
  for (const [p, w, d, k] of [[CT.hydrant, .6, .6, .8], [CT.can, .8, .75, .8], [CT.bags, 2.5, 1.4, 1], [CT.tree, .9, .8, .7], [CT.lamp, .6, .6, .7]]) { const b = blobShadow(w, d, k); b.position.set(p.x, GY + .014, p.z); grp.add(b); }

  /* --- light: the last of the sunset in front of you, a dusky sky, and the warm hallway behind --- */
  grp.add(new THREE.HemisphereLight(0xd9c2d8, 0x6e5548, 1.75));
  const sun = new THREE.DirectionalLight(0xff9c5c, 1.5); sun.position.set(-4, 3.4, -8); grp.add(sun);
  const fill = new THREE.DirectionalLight(0xffdcb8, 1.25); fill.position.set(2.5, 5, 7); grp.add(fill);
  const street = new THREE.PointLight(0xffb868, 7, 8, 1.6); street.position.copy(heads[0]); grp.add(street);

  /* --- puffs of dust and steam --- */
  const NP = 90, pv = Array.from({ length: NP }, () => ({ t: 9, life: 1 })), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3)); pg.setAttribute('c', new THREE.BufferAttribute(new Float32Array(NP * 4), 4)); pg.setAttribute('s', new THREE.BufferAttribute(new Float32Array(NP), 1));
  const puffs = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: { PX: { value: 800 } }, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 c;attribute float s;uniform float PX;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=clamp(s*PX/-m.z,0.,220.);gl_Position=projectionMatrix*m;}', fragmentShader: 'precision mediump float;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb,vC.a*(1.-smoothstep(.1,1.,d)));}' })); puffs.frustumCulled = false; puffs.visible = false; puffs.renderOrder = 4; grp.add(puffs); let pi = 0;
  function puff(p, n, o = {}) { for (let i = 0; i < n; i++) { const q = pv[pi = (pi + 1) % NP], s = o.spread || .5; Object.assign(q, { t: -Math.random() * (o.life || 1) * .5, life: (o.life || 1) * (.6 + Math.random() * .5), x: p.x + (Math.random() - .5) * s, y: p.y, z: p.z + (Math.random() - .5) * s, vx: (Math.random() - .5) * (o.out || .7), vy: (o.up || .5) * (.5 + Math.random()), vz: (Math.random() - .5) * (o.out || .7), s: (o.size || .3) * (.7 + Math.random() * .6), col: o.col || [.8, .76, .76], a: o.a || .4 }); } puffs.visible = true; }
  function stepPuffs(dt, cam) {
    renderer.getDrawingBufferSize(dbs); puffs.material.uniforms.PX.value = dbs.y / (2 * Math.tan(cam.fov * PI / 360)); const P = pg.attributes.position, C = pg.attributes.c, S = pg.attributes.s; let live = false;
    pv.forEach((q, i) => { q.t += dt; const k = q.t / q.life; if (k < 0 || k > 1) { S.setX(i, 0); if (k < 0) live = true; return; } live = true; const d = Math.exp(-1.6 * dt); q.vx *= d; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; P.setXYZ(i, q.x, q.y, q.z); S.setX(i, q.s * (.5 + k)); C.setXYZW(i, ...q.col, q.a * Math.min(1, k * 6) * (1 - k)); });
    P.needsUpdate = C.needsUpdate = S.needsUpdate = true; if (!live) puffs.visible = false;
  }

  const dbs = new THREE.Vector2();
  function update(t, dt, cam) {
    T.value = t; sky.material.uniforms.T.value = t;
    if (Math.abs(squash) > .001 || Math.abs(squashV) > .001) { squashV += (-squash * 130 - squashV * 9) * dt; squash += squashV * dt; layBags(); }
    if (puffs.visible) stepPuffs(dt, cam);
    if (burst) {
      const B = burst, u = jet.material.uniforms; B.t += dt; renderer.getDrawingBufferSize(dbs); u.PX.value = dbs.y / (2 * Math.tan(cam.fov * PI / 360));
      const k = Math.min(1, B.t * 5) * (B.t > 13 ? Math.max(0, 1 - (B.t - 13) / 2) : 1); u.K.value = k; const q = Math.min(1, B.t / 5) * (B.t > 15 ? Math.max(0, 1 - (B.t - 15) / 4) : 1); puddle.material.opacity = .42 * q; puddle.scale.set(.3 + 1.5 * Math.min(1, B.t / 7), .2 + .6 * Math.min(1, B.t / 7), 1);
      if (B.t < 6) { B.vy -= 9.8 * dt; B.x += B.vx * dt; B.y += B.vy * dt; B.a += dt * 7 * Math.sign(B.vx) * (B.y > .12 ? 1 : .15); if (B.y < .1) { B.y = .1; B.vy = Math.abs(B.vy) > 1 ? -B.vy * .3 : 0; B.vx *= Math.pow(.05, dt); } hyd.position.set(CT.hydrant.x + B.x, GY + B.y, CT.hydrant.z); hyd.rotation.z = -B.a; }
      if (B.t > 19) fixHydrant();
    }
  }
  return { puff, grp, update, env, std, colored, breakHydrant, fixHydrant, spouting: () => !!burst && burst.t < 15, squashBags: (k = 1) => { squashV += 7 * k; }, setMood: () => ({ fog: [.78, .55, .5], expo: 1.08 }) };
}
