/* Shelf: fireplace sounds (all generated) + book damage art. The 3D fireside room lives in lib3d.js (src3d/src/fireside.js).
   Exposes window.Hearth. Plain script, no build step. */
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const now = () => performance.now() / 1000;
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = i => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
function makeNoise(seed) {
  const r = rng(seed), P = new Float32Array(65536); for (let i = 0; i < P.length; i++) P[i] = r();
  const n = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const X = xi & 255, Y = yi & 255, X1 = (X + 1) & 255, Y1 = (Y + 1) & 255;
    const a = P[Y * 256 + X], b = P[Y * 256 + X1], c = P[Y1 * 256 + X], d = P[Y1 * 256 + X1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  return (x, y, oct = 4) => { let v = 0, amp = .5, f = 1, s = 0; for (let o = 0; o < oct; o++) { v += amp * n(x * f + o * 17.3, y * f + o * 9.1); s += amp; amp *= .5; f *= 2; } return v / s; };
}
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

/* ============ burning: a per-pixel "when does this pixel catch" map ============ */
// mode 'edge': chars from the edges inward (books). mode 'point': spreads from an ignition point (pages).
function burnMap(w, h, mode, seed, o = {}) {
  const nz = makeNoise(seed), m = new Float32Array(w * h), sc = (o.grain || 5) / Math.max(w, h);
  let lo = 1e9, hi = -1e9;
  const ix = (o.ix ?? .5) * w, iy = (o.iy ?? 1) * h, diag = Math.hypot(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const nv = nz(x * sc, y * sc, 4); let v;
    if (mode === 'edge') { const d = Math.min(x, w - 1 - x, y, h - 1 - y) / (Math.min(w, h) / 2); v = Math.pow(d, .8) * .9 + nv * .6; }
    else v = Math.hypot(x - ix, y - iy) / diag * 1.3 + nv * .55;
    m[y * w + x] = v; if (v < lo) lo = v; if (v > hi) hi = v;
  }
  const k = 1 / (hi - lo); for (let i = 0; i < m.length; i++) m[i] = (m[i] - lo) * k;
  return m;
}
// src/out: RGBA Uint8ClampedArray. kind 'char' keeps a blackened shape, 'vanish' burns away.
function burnPixels(src, map, L, kind, live, t, out) {
  const n = map.length, band = .07, sc = .2 * Math.min(1, L * 5), soot = kind === 'char' ? Math.min(.45, L * .45) : 0, fl = (t * 7) | 0;
  for (let i = 0; i < n; i++) {
    const j = i * 4, v = map[i]; let r = src[j], g = src[j + 1], b = src[j + 2], a = src[j + 3];
    if (a && L > 0) {
      if (v < L - band) {
        if (kind === 'vanish') a = 0;
        else {
          const hh = hash(i), ash = hh > .72 ? (hh - .72) * 170 : 0;
          r = 20 + ash; g = 15 + ash; b = 12 + ash * .9;
          if (live) {
            const depth = L - band - v;
            if (depth < band * 1.6) { const k = 1 - depth / (band * 1.6); r += 170 * k * k; g += 40 * k * k; }
            if (hash(i * 7 + fl) > .994) { r = 255; g = 140; b = 40; }
          }
        }
      } else if (v < L) {
        const k = (L - v) / band; // 0 at the burning front, 1 behind it
        if (live) { r = lerp(255, 150, k); g = lerp(215, 30, k); b = lerp(110, 4, k); }
        else { r = lerp(60, 24, k); g = lerp(32, 17, k); b = lerp(14, 12, k); }
      } else if (v < L + sc) {
        const k = 1 - (v - L) / sc, kk = k * k;
        r = r * (1 - .78 * kk) + 55 * kk * .6; g = g * (1 - .85 * kk) + 28 * kk * .6; b = b * (1 - .92 * kk) + 10 * kk * .6;
        if (soot) { r *= 1 - soot; g *= 1 - soot * 1.1; b *= 1 - soot * 1.2; }
      } else if (soot) { r *= 1 - soot; g *= 1 - soot * 1.1; b *= 1 - soot * 1.25; }
    }
    out[j] = r; out[j + 1] = g; out[j + 2] = b; out[j + 3] = a;
  }
}

/* ============ water damage ============ */
// W: how wet it is right now (darker, greyer, see-through paper). C: how badly it was ever soaked (tide lines, ripples)
function wetArt(c, W, C, seed, see) {
  if (!(W > .01 || C > .01)) return;
  const g = c.getContext('2d'), w = c.width, h = c.height, r = rng(seed || 1), u = Math.min(w, h);
  g.save(); g.globalCompositeOperation = 'source-atop';
  if (W > .01 && see) { g.globalAlpha = .1 * W; g.translate(w, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; }
  if (C > .01) {
    // tide lines: where the water wicked in from the edges and stopped, a wavy brown line with a yellowed band outside it
    const edges = [['b', .16 + .42 * C], [r() < .5 ? 'l' : 'r', .08 + .3 * C]]; if (C > .5) edges.push(['t', .05 + .12 * C]);
    for (const [e, depth] of edges) {
      const horiz = e === 'b' || e === 't', len = horiz ? w : h, across = horiz ? h : w, ph = r() * 9;
      for (let line = 0; line < 3; line++) {
        const d = depth * (1 - line * .22) * across, pts = [];
        for (let i = 0; i <= 48; i++) { const t = i / 48, wob = (Math.sin(t * 11 + ph + line) * .5 + Math.sin(t * 27 + ph * 2) * .3 + Math.sin(t * 5 - ph) * .6) * across * .035; pts.push([t * len, d + wob]); }
        const map = ([a, dd]) => e === 'b' ? [a, h - dd] : e === 't' ? [a, dd] : e === 'l' ? [dd, a] : [w - dd, a];
        g.beginPath(); pts.forEach((pt, i) => { const [x, y] = map(pt); i ? g.lineTo(x, y) : g.moveTo(x, y); });
        if (!line) { const c1 = map([len, 0]), c0 = map([0, 0]); g.lineTo(c1[0], c1[1]); g.lineTo(c0[0], c0[1]); g.closePath(); g.fillStyle = `rgba(170,130,60,${.09 * C})`; g.fill(); g.beginPath(); pts.forEach((pt, i) => { const [x, y] = map(pt); i ? g.lineTo(x, y) : g.moveTo(x, y); }); }
        g.strokeStyle = `rgba(110,74,28,${(.5 - line * .15) * C})`; g.lineWidth = u * (.006 - line * .0015); g.stroke();
      }
    }
    // the paper dried in ripples: soft light and dark bands
    for (let k = 0; k < 16; k++) {
      const y0 = (k + .5) / 16 * h, ph = r() * 6, dark = k % 2;
      g.strokeStyle = dark ? `rgba(40,30,15,${.07 * C})` : `rgba(255,250,235,${.09 * C})`; g.lineWidth = h / 16 * .55;
      g.beginPath(); for (let x = 0; x <= w; x += w / 24) { const y = y0 + Math.sin(x / w * 7 + ph) * h * .02; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    g.fillStyle = `rgba(190,160,100,${.1 * C})`; g.fillRect(0, 0, w, h);
  }
  if (W > .01) {
    g.fillStyle = `rgba(60,68,72,${.38 * W})`; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 6; k++) { const x = r() * w, y = r() * h, R = u * (.1 + r() * .3), gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(30,36,40,${.25 * W})`); gr.addColorStop(1, 'rgba(30,36,40,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  }
  g.restore();
}
const wetCover = (c, W, C, seed) => wetArt(c, W, C, (seed || 1) * 7 + 3, false);
const wetPage = (c, p, W, C, seed) => wetArt(c, W, C, (seed || 1) + p * 131, true);
// how wet a copy is now: it dries over three days (the ripples and tide lines stay)
const wetNow = d => d && d.wet ? d.wet * clamp(1 - (Date.now() - (d.wetAt || 0)) / (3 * 864e5), 0, 1) : 0;

/* ============ dog damage: bite marks and slobber ============ */
// bites: [{u, v, r, d, t, s}] in book coordinates. u runs from the spine (0) to the fore-edge (1), v from the bottom (0)
// to the top (1); r is the bite's radius as a fraction of the page width, d how far into the page it reaches (as a
// fraction of r), t how far into the book the teeth went (a fraction of the pages from each cover), s a seed.
const through = b => b.r >= .12;
function biteAt(b, w, h, mirror) {
  const u = mirror ? 1 - b.u : b.u, x = u * w, y = (1 - b.v) * h;
  let nx = b.u >= .999 ? 1 : b.u <= .001 ? -1 : 0, ny = b.v >= .999 ? -1 : b.v <= .001 ? 1 : 0; if (mirror) nx = -nx;
  if (!nx && !ny) nx = 1; const L = Math.hypot(nx, ny); nx /= L; ny /= L;
  const R = b.r * w, k = R * (1 - b.d);
  return { cx: x + nx * k, cy: y + ny * k, R, nx, ny, a0: Math.atan2(-ny, -nx) };
}
// the outline of one bite: a round chunk with a scalloped rim where each tooth tore through
function bitePath(g, B, b, grow = 1) {
  const r = rng(b.s || 1), N = 13 + (r() * 4 | 0), j = []; for (let i = 0; i < N; i++) j.push(.92 + r() * .14);
  g.beginPath();
  for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, f = a / (Math.PI * 2) * N, t = j[Math.floor(f) % N], sc = 1 - .07 * Math.pow(Math.abs(Math.sin(f * Math.PI)), .6); const R = B.R * grow * t * sc; const x = B.cx + Math.cos(a) * R, y = B.cy + Math.sin(a) * R; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
}
function teeth(g, B, b, u, alpha) {
  const r = rng((b.s || 1) + 7);
  for (const [row, rad] of [[0, 1.16], [1, 1.3]]) for (let k = -3; k <= 3; k++) {
    const a = B.a0 + k * .23 + (r() - .5) * .05 + row * .11, canine = Math.abs(k) === 3, R = B.R * (rad + (r() - .5) * .06), x = B.cx + Math.cos(a) * R, y = B.cy + Math.sin(a) * R;
    const s = u * (canine ? .016 : .009) * (row ? .8 : 1) * (.8 + b.r * 2);
    g.fillStyle = `rgba(0,0,0,${alpha})`; g.beginPath(); g.ellipse(x, y, s, s * .65, a, 0, 7); g.fill();
  }
}
// mode: 'cover', or a page at fraction f of the way through the book (0 = right behind the front cover)
function chewArt(c, bites, slob, o = {}) {
  if (!(bites && bites.length) && !(slob > .01)) return;
  const g = c.getContext('2d'), w = c.width, h = c.height, u = Math.min(w, h), cover = o.cover, f = o.f == null ? 0 : o.f, mirror = !!o.mirror;
  const outer = Math.min(f, 1 - f);
  const hits = (bites || []).map(b => ({ b, B: biteAt(b, w, h, mirror), cut: cover || through(b) || outer < b.t, holes: cover || outer < b.t * .5 }));
  g.save();
  // crushed, dented paper and board around each bite, and damp patches where he slobbered on it
  for (const { b, B, cut, holes } of hits) {
    if (!cut && !holes) continue;
    g.globalCompositeOperation = 'source-atop';
    const gr = g.createRadialGradient(B.cx, B.cy, B.R * .9, B.cx, B.cy, B.R * 1.55); gr.addColorStop(0, `rgba(60,45,30,${cover ? .32 : .2})`); gr.addColorStop(1, 'rgba(60,45,30,0)'); g.fillStyle = gr; g.fillRect(B.cx - B.R * 1.6, B.cy - B.R * 1.6, B.R * 3.2, B.R * 3.2);
    if (holes) { teeth(g, B, b, u, .55); }
    g.lineWidth = u * .014; g.strokeStyle = cover ? 'rgba(235,225,205,.8)' : 'rgba(120,105,85,.45)'; bitePath(g, B, b, 1.03); g.stroke(); // torn fibres / the board's core showing
    g.lineWidth = u * .006; g.strokeStyle = 'rgba(40,30,20,.35)'; bitePath(g, B, b, 1.07); g.stroke();
  }
  const S = cover ? slob : slob * clamp(1 - outer / .1, 0, 1);
  if (S > .01) {
    const r = rng(((bites && bites[0] && bites[0].s) || 3) + 101);
    for (const { B, cut } of hits) {
      if (!cut) continue;
      const gr = g.createRadialGradient(B.cx, B.cy, B.R, B.cx, B.cy, B.R * 2.4); gr.addColorStop(0, `rgba(90,80,55,${.22 * S})`); gr.addColorStop(1, 'rgba(90,80,55,0)'); g.fillStyle = gr; g.fillRect(B.cx - B.R * 2.5, B.cy - B.R * 2.5, B.R * 5, B.R * 5);
      // glistening spit: bright smears, and little bubbles
      for (let k = 0; k < 5; k++) { const a = B.a0 + (r() - .5) * 2, d = B.R * (1.2 + r() * .9), x = B.cx + Math.cos(a) * d, y = B.cy + Math.sin(a) * d; g.fillStyle = `rgba(255,255,255,${(.35 + r() * .35) * S})`; g.beginPath(); g.ellipse(x, y, u * (.01 + r() * .02), u * (.003 + r() * .004), a + 1.5, 0, 7); g.fill(); }
      for (let k = 0; k < 9; k++) { const a = B.a0 + (r() - .5) * 2.2, d = B.R * (1.1 + r() * .7), x = B.cx + Math.cos(a) * d, y = B.cy + Math.sin(a) * d, s = u * (.003 + r() * .006); g.strokeStyle = `rgba(255,255,255,${.55 * S})`; g.lineWidth = Math.max(1, s * .35); g.beginPath(); g.arc(x, y, s, 0, 7); g.stroke(); g.fillStyle = `rgba(255,255,255,${.8 * S})`; g.fillRect(x - s * .4, y - s * .5, Math.max(1, s * .3), Math.max(1, s * .3)); }
    }
    // a trail of drool across it
    if (cover || outer < .03) for (let k = 0; k < (cover ? 2 : 1); k++) {
      const x0 = r() * w, y0 = r() * h * .5, x1 = x0 + (r() - .5) * w * .6, y1 = y0 + h * (.25 + r() * .4);
      for (const [col, lw] of [[`rgba(120,110,80,${.18 * S})`, u * .03], [`rgba(230,240,245,${.4 * S})`, u * .012], [`rgba(255,255,255,${.7 * S})`, u * .004]]) { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + (r() - .5) * w * .3, (y0 + y1) / 2, x1, y1); g.stroke(); }
    }
    if (cover) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(.3, 'rgba(255,255,255,0)'); gr.addColorStop(.45, `rgba(255,255,255,${.16 * S})`); gr.addColorStop(.6, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  }
  // finally the bites themselves: chunks gone, and holes where the teeth went right through
  g.globalCompositeOperation = 'destination-out';
  for (const { b, B, cut, holes } of hits) { if (cut) { g.fillStyle = '#000'; bitePath(g, B, b); g.fill(); } if (holes) teeth(g, B, b, u * .6, 1); }
  g.restore();
}
const chewCover = (c, bites, slob) => chewArt(c, bites, slob, { cover: true });
const chewPage = (c, f, mirror, bites, slob) => chewArt(c, bites, slob, { f, mirror });
// for the 3D book: white where the book is still there, clear where he's bitten a chunk clean through it
// (all: every bite, for the front cover, which even the small ones go through)
function chewMask(c, bites, all) {
  const g = c.getContext('2d'), w = c.width, h = c.height; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
  for (const b of bites || []) if (all || through(b)) { bitePath(g, biteAt(b, w, h, false), b, all ? 1 : .92); g.fill(); }
  g.globalCompositeOperation = 'source-over';
}
// how slobbery it still is: spit dries in about half a day (the bite marks don't go anywhere)
const slobNow = d => d && d.slob ? d.slob * clamp(1 - (Date.now() - (d.slobAt || 0)) / (12 * 36e5), 0, 1) : 0;

/* ============ run over: tire tracks, road grime, and everything squashed flat ============ */
// tracks: [{u, v, a, w, k, s}]: where the wheel crossed (book coordinates, as for bites), its angle, how wide (a fraction of the
// page's width), how hard, and a seed. flat (0 to 1) is how squashed it is: by the end the cover is black with rubber.
let _tread = null;
function tread() { // one length of tire tread, drawn white to be tinted
  if (_tread) return _tread; const W = 128, H = 64, c = cvs(W, H), g = c.getContext('2d'); g.fillStyle = '#fff'; g.lineJoin = 'round';
  for (const y of [21, 37]) g.fillRect(0, y, W, 6);   // the two ribs round the middle
  for (let x = -32; x < W + 32; x += 16) { g.beginPath(); g.moveTo(x, 1); g.lineTo(x + 9, 1); g.lineTo(x + 17, 18); g.lineTo(x + 8, 18); g.fill(); g.beginPath(); g.moveTo(x, 63); g.lineTo(x + 9, 63); g.lineTo(x + 17, 46); g.lineTo(x + 8, 46); g.fill(); g.fillRect(x + 3, 29, 9, 6); }
  return _tread = c;
}
function trackArt(c, t, alpha, col) {
  const g = c.getContext('2d'), w = c.width, h = c.height, D = Math.hypot(w, h) * 1.2, tw = t.w * w, r = rng(t.s || 1), n = cvs(D, tw), q = n.getContext('2d'), T = tread(), L = tw * 2;
  for (let x = -r() * L; x < D; x += L) q.drawImage(T, x, 0, L + 1, tw);
  // worn and patchy, as rubber leaves it
  q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 46; i++) { const x = r() * D, y = r() * tw, R = tw * (.05 + r() * .2); const gr = q.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(0,0,0,${.25 + r() * .5})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(x - R, y - R, R * 2, R * 2); }
  q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, D, tw);
  g.save(); g.globalCompositeOperation = 'source-atop'; g.translate(t.u * w, (1 - t.v) * h); g.rotate(-t.a); g.globalAlpha = alpha * .3; g.fillStyle = col; g.fillRect(-D / 2, -tw / 2, D, tw); g.globalAlpha = alpha; g.drawImage(n, -D / 2, -tw / 2); g.restore(); n.width = n.height = 0;
}
function grime(c, k, seed, n = 60) { // dirt ground in, darkest round the edges
  const g = c.getContext('2d'), w = c.width, h = c.height, r = rng(seed); g.save(); g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < n; i++) { const e = r() < .5, x = e ? (r() < .5 ? r() * .2 : 1 - r() * .2) * w : r() * w, y = e || r() < .6 ? r() * h : (r() < .5 ? r() * .15 : 1 - r() * .15) * h, R = Math.min(w, h) * (.05 + r() * .22), gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(26,23,24,${(.1 + r() * .22) * k})`); gr.addColorStop(1, 'rgba(26,23,24,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  g.restore();
}
function squashCreases(c, k, seed) { // where the boards gave way
  const g = c.getContext('2d'), w = c.width, h = c.height, r = rng(seed + 9), u = Math.min(w, h); g.save(); g.globalCompositeOperation = 'source-atop'; g.lineCap = 'round';
  for (let i = 0; i < 3 + k * 13; i++) { let x = r() * w, y = r() * h; const a = r() * 6.3, L = u * (.2 + r() * .6), p = [[x, y]]; for (let s = 0; s < 5; s++) { x += Math.cos(a + (r() - .5) * 1.1) * L / 5; y += Math.sin(a + (r() - .5) * 1.1) * L / 5; p.push([x, y]); } for (const [col, o, lw] of [[`rgba(0,0,0,${.28 + .3 * k})`, 0, .006], [`rgba(255,250,240,${.3 + .25 * k})`, .005, .0035]]) { g.strokeStyle = col; g.lineWidth = Math.max(.8, u * lw); g.beginPath(); p.forEach(([a, b], j) => j ? g.lineTo(a + o * u, b + o * u) : g.moveTo(a + o * u, b + o * u)); g.stroke(); } }
  g.restore();
}
function flatCover(c, flat, tracks, seed) {
  const g = c.getContext('2d'), w = c.width, h = c.height, f = clamp(flat || 0, 0, 1); if (!(f > 0) && !(tracks && tracks.length)) return;
  squashCreases(c, f, seed || 1); grime(c, .5 + f * 1.1, (seed || 1) * 3 + 5, 50 + f * 60);
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(16,14,16,${.84 * Math.pow(f, 1.5)})`; g.fillRect(0, 0, w, h); g.restore();
  // black rubber on a clean cover; on a blackened one the newest tracks show as paler dust
  (tracks || []).forEach((t, i) => { const late = (i + 1) / tracks.length; trackArt(c, t, (.5 + .35 * (t.k || 1)) * (.55 + .45 * late) * (1 - .5 * f), 'rgb(18,16,18)'); });
  if (f > .5) (tracks || []).slice(-3).forEach((t, i, l) => { trackArt(c, { ...t, w: t.w * 1.02 }, .5 * f, 'rgb(20,18,20)'); trackArt(c, { ...t, u: clamp(t.u + (i - 1) * .2, .1, .9), a: t.a + (i - 1) * .34, w: t.w * .8 }, (f - .4) * (.3 + .28 * (i + 1) / l.length), 'rgb(168,158,152)'); });
}
// a page: the same wheels, fainter the deeper into the book it is, but always light enough to read through
function flatPage(c, p, num, mirror, flat, tracks, seed) {
  const f = clamp(flat || 0, 0, 1); if (!(f > 0)) return; const d = p / Math.max(1, num - 1), near = 1 - Math.min(d, 1 - d) * 2, r = rng((seed || 1) + p * 77);
  squashCreases(c, f * .5, (seed || 1) + p * 31); grime(c, .2 + .5 * f, (seed || 1) + p * 13, 34);
  const list = tracks || [], n = near > .9 ? 2 : r() < .2 + .45 * f ? 1 : 0; for (let i = 0; i < Math.min(n, list.length); i++) { const t = list[(p * 7 + i * 3) % list.length]; trackArt(c, { ...t, u: mirror ? 1 - t.u : t.u, a: mirror ? Math.PI - t.a : t.a, v: clamp(t.v + (r() - .5) * .5, .05, .95), s: t.s + p }, .1 + .12 * f * (.4 + .6 * near), 'rgb(44,38,40)'); }
}

/* ============ out of the window: pumpkin in the pages, and autumn leaves stuck to everything ============ */
// goo (0 to 1) is how much pumpkin there is in it: orange pulp, strings and seeds, and past half way it starts to go moldy.
// leafs: [{u, v, a, s, k, c, p}]: where each leaf is stuck, its angle and size, which shape and color, and how far into the book (0 to 1)
const LEAFC = ['#b8431a', '#cf6f1c', '#d99a28', '#9c2f18', '#c4561a', '#8a5a22'];
function leafShape(g, k, R) { // pointing up, from its stalk
  g.beginPath();
  if (k < 2) { const T = [[-2.35, .62], [-1.2, .92], [0, 1], [1.2, .92], [2.35, .62]]; g.moveTo(0, R * .36); for (const [a, q] of T) { const L = R * q, d = (b, l) => g.lineTo(Math.sin(b) * l, -Math.cos(b) * l + R * .06); d(a - .5, L * .34); d(a - .34, L * .7); d(a - .17, L * .66); d(a, L); d(a + .17, L * .66); d(a + .34, L * .7); } }
  else { const w = k === 2 ? .52 : .36, n = 14; for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const t = s > 0 ? i / n : 1 - i / n, y = -R + t * R * 1.7, x = s * Math.sin(Math.pow(t, .8) * Math.PI) * R * w * (1 + (k === 3 ? .2 * Math.sin(t * 24) : 0)); i || s < 0 ? g.lineTo(x, y) : g.moveTo(x, y); } }
  g.closePath();
}
function stuckLeaf(c, l, o = {}) { // o.ghost: only the stain it left on the page next to it
  const g = c.getContext('2d'), w = c.width, h = c.height, R = l.s * w * .5, col = LEAFC[l.c % 6]; g.save(); g.globalCompositeOperation = 'source-atop'; g.translate((o.u == null ? l.u : o.u) * w, (1 - (o.v == null ? l.v : o.v)) * h); g.rotate(l.a);
  if (o.ghost) { g.globalAlpha = .13; g.fillStyle = '#7a3a12'; leafShape(g, l.k, R); g.fill(); g.globalAlpha = .16; g.strokeStyle = '#7a3a12'; g.lineWidth = Math.max(1, R * .03); g.stroke(); g.restore(); return; }
  g.shadowColor = 'rgba(40,18,4,.5)'; g.shadowBlur = R * .1; g.shadowOffsetY = R * .05; g.fillStyle = col; leafShape(g, l.k, R); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(60,26,8,.55)'; g.lineWidth = Math.max(.8, R * .025);
  g.beginPath(); g.moveTo(0, R * .98); g.lineTo(0, -R * .78); if (l.k < 2) for (const a of [-2.2, -1.15, 1.15, 2.2]) { g.moveTo(0, R * .12); g.lineTo(Math.sin(a) * R * .66, -Math.cos(a) * R * .66); } else for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const y = R * (.45 - i * .24); g.moveTo(0, y); g.lineTo(s * R * .24, y - R * .16); } g.stroke(); g.restore();
}
function gooArt(c, k, seed, page) {
  const g = c.getContext('2d'), w = c.width, h = c.height, u = Math.min(w, h), r = rng(seed), m = page ? .5 : 1; g.save(); g.globalCompositeOperation = 'source-atop'; g.lineCap = 'round';
  // the wet stain round it all
  for (let i = 0; i < 4 + k * 16; i++) { const e = page || r() < .6, x = e && r() < .7 ? (r() < .5 ? r() * .2 : 1 - r() * .2) * w : r() * w, y = e ? (r() < .5 ? r() * .22 : 1 - r() * .22) * h : r() * h, R = u * (.1 + r() * .28), q = g.createRadialGradient(x, y, R * .1, x, y, R); q.addColorStop(0, `rgba(214,112,24,${(.2 + .3 * k) * m})`); q.addColorStop(.82, `rgba(196,96,20,${(.14 + .22 * k) * m})`); q.addColorStop(.9, `rgba(140,62,10,${(.2 + .2 * k) * m})`); q.addColorStop(1, 'rgba(140,62,10,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  // pulp: splats with runs and strings
  const N = page ? Math.round(1 + k * 5) : Math.round(3 + k * 15); for (let i = 0; i < N; i++) {
    const side = r() * 4 | 0, t = r(), d = page ? r() * .1 : r() * .42, x = (side < 2 ? (side ? 1 - d : d) : t) * w, y = (side < 2 ? t : side === 2 ? d : 1 - d) * h, R = u * (.035 + r() * .085) * (.8 + k * .5) * (page ? .75 : 1);
    g.fillStyle = `rgba(${212 + r() * 24 | 0},${104 + r() * 34 | 0},${18 + r() * 16 | 0},${page ? .62 : .93})`; for (let j = 0; j < 9; j++) { const a = r() * 6.3, q = r() * R * 1.1; g.beginPath(); g.ellipse(x + Math.cos(a) * q, y + Math.sin(a) * q, R * (.25 + r() * .5), R * (.2 + r() * .36), a, 0, 7); g.fill(); }
    if (!page) { g.fillStyle = 'rgba(255,196,110,.35)'; g.beginPath(); g.ellipse(x - R * .3, y - R * .35, R * .4, R * .16, -.5, 0, 7); g.fill(); g.strokeStyle = 'rgba(206,100,18,.85)'; g.lineWidth = R * .22; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * R * .6, y + R * (1 + r() * 2.4)); g.stroke(); }
    g.strokeStyle = `rgba(240,158,62,${page ? .5 : .85})`; g.lineWidth = Math.max(.8, u * .005); for (let j = 0; j < 5; j++) { g.beginPath(); g.moveTo(x + (r() - .5) * R, y + (r() - .5) * R); g.quadraticCurveTo(x + (r() - .5) * R * 4, y + (r() - .5) * R * 4, x + (r() - .5) * R * 3.4, y + (r() - .5) * R * 3.4); g.stroke(); }
    for (let j = 0; j < 2 + r() * 3; j++) { const sx = x + (r() - .5) * R * 2.6, sy = y + (r() - .5) * R * 2.6, a = r() * 6.3, L = u * .021; g.save(); g.translate(sx, sy); g.rotate(a); g.fillStyle = page ? 'rgba(244,226,178,.85)' : '#f4e2b2'; g.strokeStyle = 'rgba(140,84,28,.7)'; g.lineWidth = Math.max(.6, L * .12); g.beginPath(); g.moveTo(L, 0); g.quadraticCurveTo(0, -L * .8, -L * .8, 0); g.quadraticCurveTo(0, L * .8, L, 0); g.fill(); g.stroke(); g.restore(); }
  }
  // and the mold, once it's had enough: fuzzy rings of grey-green with a pale rim
  if (k > .45) { const M = (k - .45) / .55; if (!page) { g.fillStyle = `rgba(52,34,14,${.5 * M})`; g.fillRect(0, 0, w, h); } for (let i = 0; i < (page ? 3 : 13) * M + 1; i++) { const e = page, x = e ? (r() < .5 ? r() * .12 : 1 - r() * .12) * w : r() * w, y = r() * h, R0 = u * (.03 + r() * .075) * (.6 + M * .7), a = page ? .45 : .72; for (const [pale, col] of [[1, '206,212,190'], [0, '104,120,88']]) { const s = rng(i * 31 + (seed | 0)); for (let j = 0; j < 7; j++) { const b = s() * 6.3, d = R0 * s() * .8, R = R0 * (.35 + s() * .5) * (pale ? 1.35 : 1), X = x + Math.cos(b) * d, Y = y + Math.sin(b) * d, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${col},${a * .7})`); q.addColorStop(.6, `rgba(${col},${a * .5})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(X - R, Y - R, R * 2, R * 2); } } for (let j = 0; j < 60; j++) { const b = r() * 6.3, d = R0 * Math.pow(r(), .6) * 1.4; g.fillStyle = r() < .5 ? `rgba(226,230,212,${.5 * a})` : `rgba(58,72,48,${.5 * a})`; g.fillRect(x + Math.cos(b) * d, y + Math.sin(b) * d, 1.2, 1.2); } } }
  g.restore();
}
function gooCover(c, goo, leafs, seed) { const k = clamp(goo || 0, 0, 1); if (k > 0) gooArt(c, k, (seed || 1) * 7 + 3, false); for (const l of (leafs || []).slice(-6)) stuckLeaf(c, l); }
// a page: the mess stays round the edges, so it can still be read. A leaf sits in the margin of the page it's in, and leaves its shape on the next one
function gooPage(c, p, num, mirror, goo, leafs, seed) {
  const k = clamp(goo || 0, 0, 1), d = p / Math.max(1, num - 1), near = 1 - Math.min(d, 1 - d) * 2, r = rng((seed || 1) + p * 91); if (k > 0) { const q = k * (.45 + .55 * near) * (.6 + .6 * r()); if (q > .03) gooArt(c, Math.min(1, q), (seed || 1) + p * 37, true); }
  for (const l of leafs || []) { const at = Math.round(l.p * (num - 1)); if (Math.abs(at - p) > 1) continue; const out = .985 + .02 * Math.sin(l.a * 5), u = mirror ? 1 - out : out, v = .025 + l.v * .04; stuckLeaf(c, { ...l, s: l.s * .5 }, { u, v, ghost: at !== p }); }
}

/* ============ persistent damage art ============ */
async function damagedCover(coverSrc, dmg, title) {
  const burn = clamp(dmg && dmg.burn || 0, 0, 1);
  let img = null; try { if (coverSrc) img = await loadImg(coverSrc); } catch (e) { }
  const ch = charrer(img, dmg && dmg.seed || 1, title); ch.set(burn, false, 0);
  wetCover(ch.canvas, wetNow(dmg), dmg && dmg.crinkle || 0, dmg && dmg.seed || 1);
  if (dmg && dmg.flat) flatCover(ch.canvas, dmg.flat, dmg.tracks, dmg.seed || 1);
  if (dmg && (dmg.goo || (dmg.leafs || []).length)) gooCover(ch.canvas, dmg.goo, dmg.leafs, dmg.seed || 1);
  const bites = dmg && dmg.bites || []; chewCover(ch.canvas, bites, slobNow(dmg));
  return burn > .4 || bites.length ? ch.canvas.toDataURL('image/png') : ch.canvas.toDataURL('image/jpeg', .82);
}
// how a burnt copy's pages look: an overlay (multiplied on) and a mask (what's left of the page).
// The rim burns away into a ragged edge, a black char band sits inside it, then a brown scorch.
// By 70% the page is almost all black; the outline keeps eating in until 100%.
function edgeArt(seed, burn) {
  const W = 300, Hh = 400, map = burnMap(W, Hh, 'edge', seed, { grain: 6 });
  const gone = burn < .35 ? Math.max(0, burn - .05) * .12 : .036 + (burn - .35) / .65 * .5;
  const charL = burn < .3 ? .04 + burn * .45 : burn < .7 ? .175 + (burn - .3) / .4 * .78 : 1.2;
  const ov = cvs(W, Hh), mk = cvs(W, Hh);
  const od = ov.getContext('2d').createImageData(W, Hh), md = mk.getContext('2d').createImageData(W, Hh);
  for (let i = 0; i < W * Hh; i++) {
    const v = map[i], j = i * 4;
    md.data[j] = md.data[j + 1] = md.data[j + 2] = 255; md.data[j + 3] = v < gone ? 0 : 255;
    if (v < charL) {
      // char: nearly black, with a faint glow-brown right at the burnt edge and grey ash flecks
      const edgeK = clamp(1 - (v - gone) / .03, 0, 1), fleck = hash(i) > .93 ? 40 : 0;
      od.data[j] = 20 + 50 * edgeK + fleck; od.data[j + 1] = 14 + 18 * edgeK + fleck; od.data[j + 2] = 10 + fleck; od.data[j + 3] = 255;
    } else {
      const base = burn * .1, k = v < charL + .2 ? Math.pow(1 - (v - charL) / .2, 1.6) : 0;
      od.data[j] = lerp(150, 105, k); od.data[j + 1] = lerp(110, 55, k); od.data[j + 2] = lerp(60, 16, k); od.data[j + 3] = Math.round(255 * (base + (.88 - base) * k));
    }
  }
  ov.getContext('2d').putImageData(od, 0, 0); mk.getContext('2d').putImageData(md, 0, 0);
  return { overlay: ov.toDataURL('image/png'), mask: mk.toDataURL('image/png') };
}
// crease lines for a crumpled-then-flattened page
function creaseArt(seed) {
  const W = 300, Hh = 400, c = cvs(W, Hh), g = c.getContext('2d'), r = rng(seed);
  g.lineCap = 'round';
  for (let k = 0; k < 26; k++) {
    let x = r() * W, y = r() * Hh; const a = r() * Math.PI * 2; const len = 60 + r() * 220; const pts = [[x, y]];
    for (let s = 0; s < 5; s++) { x += Math.cos(a + (r() - .5) * .9) * len / 5; y += Math.sin(a + (r() - .5) * .9) * len / 5; pts.push([x, y]); }
    for (const [col, off, wdt] of [['rgba(0,0,0,.22)', 0, 1.3], ['rgba(255,255,255,.55)', 1.2, 1]]) {
      g.strokeStyle = col; g.lineWidth = wdt; g.beginPath(); pts.forEach(([px, py], i) => i ? g.lineTo(px + off, py + off) : g.moveTo(px + off, py + off)); g.stroke();
    }
  }
  for (let k = 0; k < 18; k++) { const x = r() * W, y = r() * Hh, rr = 30 + r() * 70; const gr = g.createRadialGradient(x, y, 0, x, y, rr); const dark = r() < .5; gr.addColorStop(0, dark ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  return c.toDataURL('image/png');
}

/* ============ sound (all generated, no files) ============ */
const DUCK = .45;   // (the room under a reading voice)
const Snd = {
  ctx: null, out: null, door: null, on: true, fire: null, vol: 1, low: false, shut: 0,
  unlock() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        this.ctx = new AC(); this.out = this.ctx.createGain(); this.out.gain.value = this.level(); this.door = this.ctx.createGain(); this.out.connect(this.door); this.door.connect(this.ctx.destination); this.shut = 0;
        const sr = this.ctx.sampleRate, mk = (sec, fn) => { const b = this.ctx.createBuffer(1, sr * sec, sr), d = b.getChannelData(0); fn(d); return b; };
        this.white = mk(2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
        this.brown = mk(4, d => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } });
      }
      if (this.shut && !document.hidden) this.back(); else if (this.ctx.state !== 'running') this.ctx.resume();
    } catch (e) { }
  },
  // how loud a reading room is: your own setting, and a good way down while a voice is reading to you. (Cornelius' desk isn't a room: always full)
  level() { return .9 * (Hearth.on ? this.vol * this.vol * (this.low ? DUCK : 1) : 1); },
  turn(slow, wait = 0) { if (!this.ctx) return; try { const g = this.out.gain, t = this.ctx.currentTime + wait; g.cancelScheduledValues(t); g.setTargetAtTime(this.level(), t, slow); } catch (e) { } },
  /* (v110, user: a high electronic noise when leaving the app.) An iPhone freezes the app within a moment of leaving it, and whatever was
     sounding right then can hang there as a whine. So fade everything out first, in a blink, and only then put the sound to sleep: if the
     phone freezes us halfway, what hangs is silence. */
  leave() {
    if (!this.ctx || this.shut || this.ctx.state === 'closed') return; this.stale = true;
    try { const g = this.door.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .025); } catch (e) { }
    const c = this.ctx; this.shut = setTimeout(() => { if (c === this.ctx && this.shut && c.state === 'running') c.suspend().catch(() => { }); }, 90);
  },
  back() {
    const c = this.ctx; if (!c) return; clearTimeout(this.shut); const was = c.currentTime;
    return c.resume().then(() => {
      if (c !== this.ctx || c.state !== 'running') return; if (document.hidden) { c.suspend().catch(() => { }); return; } this.shut = 0; this.stale = false;
      const g = this.door.gain, t = c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(0, t); g.linearRampToValueAtTime(1, t + .5);
      // sometimes an iPhone says it's playing and isn't: then the next tap starts the sound afresh
      setTimeout(() => { if (c === this.ctx && !document.hidden) this.stale = c.currentTime <= was + .05; }, 600);
    }).catch(() => { });
  },
  ok() { return this.on && this.ctx && this.ctx.state === 'running'; },
  rebuild() {
    const F = this.fire; this.fire = null; if (F) clearInterval(F.iv);
    try { this.ctx && this.ctx.close(); } catch (e) { }
    this.ctx = null; this.stale = false; this.unlock();
    if (Hearth.on && this.on) this.fireStart();
  },
  noise(buf, t, dur, filt, f, q, gain, attack = .002, dest) {
    const c = this.ctx, s = c.createBufferSource(); s.buffer = buf; const fl = c.createBiquadFilter(); fl.type = filt; fl.frequency.value = f; fl.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(dest || this.out); s.start(t, Math.random() * (buf.duration - dur - .05)); s.stop(t + dur + .05);
    return { fl, g };
  },
  fireStart() {
    if (!this.ctx || this.fire) return;
    if (this.kind === 'rain') return this.rainStart();
    if (this.kind === 'park') return this.parkStart();
    if (this.kind === 'city') return this.cityStart();
    if (this.kind === 'yard') return this.yardStart();
    if (this.kind === 'space' || this.kind === 'noise') return this.spaceStart(this.kind);
    const c = this.ctx, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .6);
    const loop = (buf, type, f, q, gain) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(); return { s, g }; };
    const rumble = loop(this.brown, 'lowpass', 380, .5, .55), hiss = loop(this.white, 'bandpass', 2600, .5, .018);
    const F = this.fire = { kind: 'fire', bus, rumble, hiss, level: 0, next: c.currentTime, iv: 0 };
    F.iv = setInterval(() => {
      if (!this.ctx || !this.fire) return;
      const tnow = c.currentTime; if (F.next < tnow) F.next = tnow;
      while (F.next < tnow + .15) {
        const t = F.next, big = Math.random() < .07 + F.level * .08;
        if (big) { this.noise(this.white, t, .04 + Math.random() * .05, 'bandpass', 700 + Math.random() * 900, 1.2, .5 + F.level * .4, .001, bus); for (let k = 0; k < 4; k++) this.noise(this.white, t + .01 + Math.random() * .09, .006 + Math.random() * .012, 'highpass', 2500 + Math.random() * 3000, .7, .12 + Math.random() * .2, .001, bus); }
        else this.noise(this.white, t, .003 + Math.random() * .016, Math.random() < .5 ? 'highpass' : 'bandpass', 1400 + Math.random() * 4500, .8, Math.pow(Math.random(), 2.5) * (.3 + F.level * .3), .001, bus);
        F.next += -Math.log(1 - Math.random()) / (7 + F.level * 22);
      }
    }, 60);
  },
  fireLevel(k) { const F = this.fire; if (!F || F.kind !== 'fire') return; F.level = k; const t = this.ctx.currentTime; F.rumble.g.gain.setTargetAtTime(.55 + k * .9, t, .3); F.hiss.g.gain.setTargetAtTime(.018 + k * .06, t, .3); },
  fireStop() { const F = this.fire; if (!F) return; this.fire = null; clearInterval(F.iv); const t = this.ctx.currentTime; F.bus.gain.setTargetAtTime(0, t, .25); setTimeout(() => { try { for (const l of F.loops || [F.rumble, F.hiss]) l.s.stop(); F.bus.disconnect(); } catch (e) { } }, 1500); },
  // Lock In (v111). Space: a low, slow hush with a few soft notes in it that swell and fade so slowly you don't notice any of them.
  // White noise: even and steady, with the sharp top taken off so it's easy on the ears for a long time
  spaceStart(kind) {
    const c = this.ctx, t0 = c.currentTime, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, t0, kind === 'noise' ? .8 : 1.6); const loops = [];
    const loop = (buf, type, f, q, gain, at = 0) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(0, at); const o = { s, fl, g }; loops.push(o); return o; };
    const sway = (param, base, by, sec) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 1 / sec; g.gain.value = by; param.value = base; o.connect(g); g.connect(param); o.start(); loops.push({ s: o }); };
    if (kind === 'noise') { loop(this.long(), 'lowpass', 5200, .3, .085); loop(this.brown, 'lowpass', 500, .4, .16, 1); }
    else {
      const a = loop(this.brown, 'lowpass', 210, .5, .5), b = loop(this.brown, 'bandpass', 430, .5, .2, 2), h = loop(this.long(), 'bandpass', 1500, .4, .006, 3); sway(a.fl.frequency, 210, 60, 23); sway(b.g.gain, .2, .09, 37); sway(h.g.gain, .006, .004, 29);
      for (const [f, v, sec] of [[98, .05, 31], [146.8, .034, 43], [196, .026, 53], [293.7, .012, 37], [440, .005, 61]]) for (const d of [-.17, .17]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f + d * f / 200; o.connect(g); g.connect(bus); o.start(); loops.push({ s: o }); sway(g.gain, v * .55, v * .4, sec + d * 9); }
    }
    this.fire = { kind, bus, loops, iv: 0 };
  },
  // ten seconds of noise, so you never hear it come round again
  long() { if (!this._long || this._longC !== this.ctx) { const n = this.ctx.sampleRate * 10, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this._long = b; this._longC = this.ctx; } return this._long; },
  // the room letting go: a breath out into the distance. And the way back, breathed in
  voidIn() { if (!this.ok()) return; const t = this.ctx.currentTime + .02, n = this.sigh(t, 3, .10, .9); n.frequency.setValueAtTime(900, t); n.frequency.exponentialRampToValueAtTime(1700, t + .8); n.frequency.exponentialRampToValueAtTime(160, t + 2.9); const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(44, t + 2.4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .5); g.gain.exponentialRampToValueAtTime(.0006, t + 2.8); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 2.9); },
  voidOut() { if (!this.ok()) return; const t = this.ctx.currentTime + .02, n = this.sigh(t, 2.2, .07, 1.7); n.frequency.setValueAtTime(200, t); n.frequency.exponentialRampToValueAtTime(1500, t + 1.8); },
  sigh(t, dur, gain, peak) { const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.long(); fl.type = 'bandpass'; fl.Q.value = .7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + peak); g.gain.linearRampToValueAtTime(0, t + dur); s.connect(fl); fl.connect(g); g.connect(this.out); s.start(t, Math.random() * 5); s.stop(t + dur + .05); return fl; },
  // time's up: two soft bells
  chime() {
    if (!this.ok()) return; const c = this.ctx, t0 = c.currentTime + .03;
    for (const [f, at, v] of [[523.25, 0, .11], [783.99, .42, .085]]) for (const [m, k, d] of [[1, 1, 3.4], [2.01, .22, 1.9], [3.02, .07, 1]]) { const t = t0 + at, o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .05); }
  },
  // steady rain on gravel and leaves, drops ticking on the eave and the porch, the odd far-off roll of thunder
  rainStart() {
    const c = this.ctx, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .8);
    const loop = (buf, type, f, q, gain) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(0, Math.random() * buf.duration); return { s, g }; };
    const loops = [loop(this.brown, 'lowpass', 700, .5, .42), loop(this.white, 'bandpass', 2400, .35, .07), loop(this.white, 'highpass', 6500, .5, .018), loop(this.brown, 'bandpass', 260, .7, .25)];
    const F = this.fire = { kind: 'rain', bus, loops, next: c.currentTime, iv: 0, thunder: c.currentTime + 20 + Math.random() * 40 };
    F.iv = setInterval(() => {
      if (!this.ctx || this.fire !== F) return;
      const tnow = c.currentTime; if (F.next < tnow) F.next = tnow;
      while (F.next < tnow + .15) {
        const t = F.next, r = Math.random();
        if (r < .07) { // a fat drop off the eave onto the boards
          const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(700 + Math.random() * 700, t); o.frequency.exponentialRampToValueAtTime(260, t + .05);
          g.gain.setValueAtTime(.06 + Math.random() * .08, t); g.gain.exponentialRampToValueAtTime(.0001, t + .07); o.connect(g); g.connect(bus); o.start(t); o.stop(t + .08);
        } else this.noise(this.white, t, .004 + Math.random() * .012, 'bandpass', 1800 + Math.random() * 5000, 1, Math.pow(Math.random(), 2) * .16, .001, bus);
        F.next += -Math.log(1 - Math.random()) / 45;
      }
      if (tnow > F.thunder) {
        F.thunder = tnow + 45 + Math.random() * 80;
        const n = this.noise(this.brown, tnow, 3.6, 'lowpass', 140, .6, .6, 1.2, bus); n.fl.frequency.setValueAtTime(90, tnow); n.fl.frequency.linearRampToValueAtTime(220, tnow + 1.2); n.fl.frequency.linearRampToValueAtTime(80, tnow + 3.4);
      }
    }, 60);
  },
  splash(k = 1) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime;
    this.noise(this.brown, t, .5 * k + .2, 'lowpass', 700, .7, .7 * k, .004);
    this.noise(this.white, t, .3 * k + .1, 'bandpass', 1400, .8, .25 * k, .003);
    for (let i = 0; i < 3 + k * 6; i++) { const at = t + .05 + Math.random() * .5 * k, o = c.createOscillator(), g = c.createGain(), f = 300 + Math.random() * 500; o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * 2.2, at + .05); g.gain.setValueAtTime(.05 * k, at); g.gain.exponentialRampToValueAtTime(.0001, at + .06); o.connect(g); g.connect(this.out); o.start(at); o.stop(at + .07); }
  },
  // a soggy page flopping over
  slap() {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime + .12;
    this.noise(this.white, t, .07, 'lowpass', 1300, .7, .4, .002);
    const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(70, t + .09); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + .14);
  },
  tear(k = 1, dur = .12) { if (!this.ok()) return; const t = this.ctx.currentTime, n = Math.round(dur / .007); for (let i = 0; i < n; i++) this.noise(this.white, t + i * .007 + Math.random() * .004, .01 + Math.random() * .018, 'bandpass', 1800 + Math.random() * 3800, 1.1, (.12 + Math.random() * .3) * k, .001); },
  rip() { if (!this.ok()) return; this.tear(1.3, .32); const t = this.ctx.currentTime; this.noise(this.white, t, .35, 'bandpass', 900, .7, .25, .01); },
  crumple() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 46; i++) { const at = t + Math.pow(Math.random(), 1.4) * .55; this.noise(this.white, at, .008 + Math.random() * .03, 'bandpass', 2000 + Math.random() * 5000, 1.4, .1 + Math.random() * .25, .001); } },
  whoosh(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime; const n = this.noise(this.brown, t, 1.6 * k + .4, 'lowpass', 200, .8, .9 * k, .25); n.fl.frequency.setValueAtTime(200, t); n.fl.frequency.exponentialRampToValueAtTime(1600, t + .35); n.fl.frequency.exponentialRampToValueAtTime(300, t + 1.4); },
  thud(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + .2); g.gain.setValueAtTime(.5 * k, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + .3); this.noise(this.white, t, .08, 'lowpass', 900, .7, .3 * k); },
  // the bookcase: a knuckle on hollow wood, everything on it rattling, the frame groaning, and the whole thing coming down
  shelf(kind, k = 1) {
    if (!this.ok()) return; const t = this.ctx.currentTime, r = () => Math.random();
    if (kind === 'knock') { const f = 150 + r() * 30; this.tone(t, .16 + .06 * k, f * 1.25, f * .7, .24 + .16 * Math.min(2, k)); this.tone(t, .07, f * 2.9, f * 2.3, .1, null, 'triangle'); this.noise(this.brown, t, .1, 'bandpass', 420, 1, .5 + .3 * Math.min(2, k), .001); if (k > 1.5) this.thud(Math.min(1.4, k * .5)); }
    else if (kind === 'bump') { this.tone(t, .12, 105, 60, .22 * k); this.noise(this.brown, t, .08, 'lowpass', 500, .8, .4 * k, .001); }
    else if (kind === 'rattle') { const n = Math.round(3 + k * 7); for (let i = 0; i < n; i++) { const a = t + .02 + Math.pow(r(), 1.5) * (.16 + .22 * k), f = 260 + r() * 420; this.tone(a, .045, f, f * .8, .035 + .05 * r() * k, null, 'triangle'); this.noise(this.white, a, .012 + r() * .02, 'bandpass', 700 + r() * 1200, 1.3, .08 * k + .03, .001); } }
    else if (kind === 'creak') { let a = t; for (let i = 0; i < 9 + k * 14; i++) { const f = 210 + 90 * Math.sin(i * .5) + r() * 40; this.noise(this.white, a, .018, 'bandpass', f * 2.6, 9, .3 + .5 * k, .002); this.tone(a, .02, f, f * 1.1, .05 + .06 * k, null, 'sawtooth'); a += .022 + r() * .03; } }
    else if (kind === 'crack') { for (let i = 0; i < 7; i++) this.noise(this.white, t + i * .03 + r() * .03, .03 + r() * .03, 'bandpass', 900 + r() * 1800, 1.1, .5, .001); }
    else if (kind === 'boom') { this.tone(t, .7, 78, 30, .75); this.noise(this.brown, t, 1.1, 'lowpass', 260, .7, 1.1, .004); this.noise(this.white, t, .22, 'bandpass', 700, .7, .5, .002); this.shelf('rattle', 1.6); }
    else if (kind === 'crash') { const f = 190 + r() * 160; this.tone(t, .11, f, f * .6, .2 * k); this.noise(this.white, t, .05 + r() * .05, 'bandpass', 600 + r() * 900, 1, .34 * k, .001); }
    else if (kind === 'thump') { this.noise(this.brown, t, .09, 'lowpass', 620, .7, .55 * k, .002); this.tone(t, .07, 130, 70, .14 * k); }
    else if (kind === 'tock') { const f = 330 + r() * 120; this.tone(t, .07, f, f * .75, .13 * k, null, 'triangle'); this.noise(this.white, t, .02, 'bandpass', 1100, 1.2, .16 * k, .001); }
    else if (kind === 'clang') { for (const [m, v] of [[1, .1], [2.76, .06], [5.4, .035]]) this.tone(t, .5 + .4 * k, 620 * m, 616 * m, v * (.4 + k)); this.noise(this.white, t, .02, 'highpass', 3000, .7, .12 * k, .001); }
    else if (kind === 'ding') { this.tone(t, .35, 1480, 1470, .07); this.tone(t, .16, 3600, 3580, .025); }
    else if (kind === 'smash') { this.noise(this.white, t, .16, 'highpass', 2400, .7, .4, .001); for (let i = 0; i < 16; i++) { const a = t + Math.pow(r(), 1.6) * .6, f = 1900 + r() * 3600; this.tone(a, .06 + r() * .08, f, f * .98, .035 + r() * .04, null, 'triangle'); } }
    else if (kind === 'glass') { for (const [f, v] of [[1240, .1], [2310, .07], [3680, .04]]) this.tone(t, .16 + .2 * k, f * (.97 + r() * .06), f * .97, v * (.3 + k)); this.noise(this.brown, t, .08, 'bandpass', 380, 1, .5 * k, .001); }
    else if (kind === 'whoosh') this.swish();
    else if (kind === 'whack') { this.tone(t, .2, 190, 62, .34 * k); this.tone(t, .09, 900, 860, .05 * k, null, 'triangle'); this.noise(this.white, t, .05, 'bandpass', 1300, .9, .5 * k, .001); this.noise(this.brown, t, .16, 'lowpass', 420, .8, .8 * k, .001); }
    else if (kind === 'thud') this.thud(Math.min(1.4, k));
    // things hitting Cornelius: a hollow coconut knock, the wind going out of him, a tooth on the counter, a cracked lens, and little birds
    else if (kind === 'bonk') { const f = 430 - 70 * k + r() * 50; this.tone(t, .16, f * 1.5, f, .3 * (.5 + k * .5)); this.tone(t, .07, f * 3.1, f * 2.6, .07, null, 'triangle'); this.noise(this.brown, t, .09, 'bandpass', 520, 1.1, .5 * k, .001); if (k > .6) { this.tone(t + .015, .34, 150, 66, .3 * k); this.tone(t + .05, .4, 700, 1050, .025 * k, null, 'triangle'); } }
    else if (kind === 'oof') { this.tone(t, .16, 128, 58, .34 * k); this.noise(this.brown, t, .14, 'lowpass', 480, .8, .7 * k, .002); this.noise(this.white, t + .04, .26, 'bandpass', 820, 1.6, .16, .05); this.tone(t + .04, .2, 250, 150, .09, null, 'sawtooth'); }
    else if (kind === 'heave') { this.shelf('creak', .5); this.noise(this.white, t, .3, 'bandpass', 620, 1.4, .13, .12); this.tone(t + .05, .28, 190, 260, .08, null, 'sawtooth'); }
    else if (kind === 'tink') { const f = 2700 + r() * 700; this.tone(t, .12, f, f * .99, .03 + .05 * k, null, 'triangle'); this.tone(t, .05, f * 2.2, f * 2.2, .02 * k); }
    else if (kind === 'specs') { this.noise(this.white, t, .03, 'highpass', 3200, .8, .3, .001); for (let i = 0; i < 6; i++) { const a = t + .01 + Math.pow(r(), 1.4) * .26, f = 2600 + r() * 2600; this.tone(a, .05 + r() * .05, f, f * .98, .03, null, 'triangle'); } }
    else if (kind === 'birds') { for (let i = 0; i < 7; i++) { const a = t + .1 + i * .2 + r() * .05, f = 2100 + (i % 3) * 330 + r() * 120; this.tone(a, .07, f, f * 1.25, .026, null, 'sine'); this.tone(a + .08, .06, f * 1.22, f * .96, .022, null, 'sine'); } }
    else if (kind === 'step') { this.tone(t, .07, 120, 62, .2); this.noise(this.brown, t, .05, 'lowpass', 700, .7, .45, .001); }
    else if (kind === 'poof') { const n = this.noise(this.white, t, .7, 'lowpass', 900, .6, .32, .03); n.fl.frequency.setValueAtTime(1500, t); n.fl.frequency.exponentialRampToValueAtTime(240, t + .6); }
    else if (kind === 'tap') { const f = 240 + r() * 90; this.tone(t, .1, f, f * .5, .24); this.tone(t, .07, f * 7.6, f * 7.2, .03, null, 'triangle'); this.noise(this.white, t, .035, 'bandpass', 1500, 1.2, .3, .001); }
    else if (kind === 'saw') { for (let i = 0; i < 2; i++) this.noise(this.white, t + i * .17, .14, 'bandpass', i ? 1400 : 2100, 2.4, .2, .04); }
    else if (kind === 'snow') { this.noise(this.brown, t + .35, .22, 'lowpass', 340, .7, .4, .03); }
  },
  // a page corner folded over (a dog-ear): a soft crease, then the paper pressed flat
  fold() { if (!this.ok()) return; const t = this.ctx.currentTime; this.noise(this.white, t, .07, 'bandpass', 3400, 1.3, .1); this.noise(this.white, t + .09, .12, 'bandpass', 1800, .9, .07); },
  tap() { if (!this.ok()) return; this.noise(this.white, this.ctx.currentTime, .05, 'bandpass', 2400, 1, .12); },
  swish() { if (!this.ok()) return; const t = this.ctx.currentTime; const n = this.noise(this.white, t, .28, 'bandpass', 1500, .9, .07, .06); n.fl.frequency.setValueAtTime(900, t); n.fl.frequency.linearRampToValueAtTime(2600, t + .25); },
  hiss() { if (!this.ok()) return; this.noise(this.white, this.ctx.currentTime, 1.4, 'highpass', 3500, .7, .1, .05); },
  // the librarian: his mumbling, a horrified gasp, and the noises from behind the counter
  mumble(p = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, f = (185 + Math.random() * 75) * p, o = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain(), d = .055 + Math.random() * .04; o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * (.86 + Math.random() * .3), t + d); b.type = 'bandpass'; b.Q.value = 3.2; b.frequency.setValueAtTime(420 + Math.random() * 900, t); b.frequency.linearRampToValueAtTime(500 + Math.random() * 700, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d + .03); o.connect(b); b.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .05); },
  gasp(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, n = this.noise(this.white, t, .42, 'bandpass', 700, 1.6, .16 + .14 * k, .22); n.fl.frequency.setValueAtTime(600, t); n.fl.frequency.exponentialRampToValueAtTime(2600, t + .34);
    if (k < .3) return; const d = .35 + k * .9, o = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain(), v = c.createOscillator(), vg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(250, t + .34); o.frequency.exponentialRampToValueAtTime(430 + 230 * k, t + .5); o.frequency.exponentialRampToValueAtTime(300, t + .34 + d); v.frequency.value = 7.5; vg.gain.value = 16 * k; v.connect(vg); vg.connect(o.frequency); b.type = 'bandpass'; b.Q.value = 1.7; b.frequency.value = 1050; g.gain.setValueAtTime(0, t + .33); g.gain.linearRampToValueAtTime(.1 + .13 * k, t + .42); g.gain.exponentialRampToValueAtTime(.001, t + .34 + d); o.connect(b); b.connect(g); g.connect(this.out); for (const q of [o, v]) { q.start(t + .33); q.stop(t + .4 + d); } },
  // a little squeak of alarm, a wobbly whimper, and a shaky breath in and out
  eek(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime, f = 520 + Math.random() * 160; this.noise(this.white, t, .16, 'bandpass', 1900, 1.4, .1 + .08 * k, .09); this.tone(t + .08, .2, f, f * 1.7, .1 + .06 * k, null, 'triangle'); },
  whimper() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 5; i++) { const f = 560 - i * 34 + Math.random() * 20; this.tone(t + i * .17, .15, f * 1.12, f * .84, .13, null, 'triangle'); } this.noise(this.white, t + .92, .22, 'bandpass', 1500, 1.5, .12, .12); },
  breath() { if (!this.ok()) return; const t = this.ctx.currentTime; this.noise(this.white, t, .75, 'bandpass', 1500, 1.1, .11, .5); this.noise(this.white, t + .95, .95, 'bandpass', 720, .9, .12, .12); },
  hammer() { if (!this.ok()) return; const t = this.ctx.currentTime; [0, .26, .52, .92, 1.1].forEach((d, i) => { const k = .8 + Math.random() * .4; this.noise(this.white, t + d, .05, 'bandpass', 1500 * k, 1.2, .3, .001); this.tone(t + d, .13, 260 * k, 120, .28); this.tone(t + d, .1, 2100 * k, 1900 * k, .035, null, 'triangle'); }); },
  saw() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 4; i++) { const n = this.noise(this.white, t + i * .3, .24, 'bandpass', 1700, 2.4, .2, .07); n.fl.frequency.setValueAtTime(i % 2 ? 2100 : 1300, t + i * .3); n.fl.frequency.linearRampToValueAtTime(i % 2 ? 1300 : 2100, t + i * .3 + .22); } },
  squish() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 5; i++) { const a = t + i * .24 + Math.random() * .05; this.noise(this.brown, a, .14, 'bandpass', 480 + Math.random() * 300, 3, .7, .03); this.tone(a, .12, 150 + Math.random() * 60, 320, .1); } },
  sneeze() { if (!this.ok()) return; const t = this.ctx.currentTime; this.tone(t, .3, 260, 430, .1, null, 'triangle'); this.noise(this.white, t + .42, .34, 'bandpass', 2300, .8, .4, .004); this.tone(t + .42, .22, 420, 170, .16, null, 'sawtooth'); },
  // on a calm day: humming to himself, a soft brush, and boxes being shifted about in the back
  hum() { if (!this.ok()) return; const t = this.ctx.currentTime, k = [[0, 4, 7, 4], [7, 5, 4, 0], [0, 2, 4, 7]][Math.random() * 3 | 0]; k.forEach((n, i) => { const f = 147 * Math.pow(2, n / 12); this.tone(t + i * .3, .34, f * .98, f, .13, null, 'triangle'); this.tone(t + i * .3, .3, f * 2, f * 2, .025); }); },
  brush() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 4; i++) { const n = this.noise(this.white, t + i * .3, .24, 'bandpass', 2600, .8, .055, .09); n.fl.frequency.setValueAtTime(i % 2 ? 3000 : 2200, t + i * .3); n.fl.frequency.linearRampToValueAtTime(i % 2 ? 2200 : 3000, t + i * .3 + .22); } },
  chime() { if (!this.ok()) return; const t = this.ctx.currentTime; [1047, 1319, 1568, 2093].forEach((f, i) => { this.tone(t + i * .085, .9, f, f, .1); this.tone(t + i * .085, .5, f * 2.01, f * 2, .025); }); },
  // a sunny afternoon in the park: a breeze through the leaves, birds all round, a bike bell now and then
  parkStart() {
    const c = this.ctx, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .8);
    const loop = (buf, type, f, q, gain) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(0, Math.random() * buf.duration); return { s, g }; };
    const loops = [loop(this.brown, 'lowpass', 420, .5, .22), loop(this.white, 'bandpass', 2600, .5, .018), loop(this.white, 'highpass', 7000, .5, .004)];
    const t0 = c.currentTime, F = this.fire = { kind: 'park', bus, loops, iv: 0, gust: t0 + 2, bird: t0 + .4, bell: t0 + 30 + Math.random() * 40 };
    F.iv = setInterval(() => {
      if (!this.ctx || this.fire !== F) return;
      const t = c.currentTime;
      if (t > F.gust) { F.gust = t + 2 + Math.random() * 5; const k = Math.random(); loops[0].g.gain.setTargetAtTime(.12 + k * .3, t, 1.4); loops[1].g.gain.setTargetAtTime(.008 + k * .035, t, 1.1); }
      if (t > F.bird) { F.bird = t + .5 + Math.random() * 2.6; this.bird(bus, t + .05); }
      if (t > F.bell) { F.bell = t + 50 + Math.random() * 80; this.bell(bus, t + .05); }
    }, 60);
  },
  // a city street at dusk: the steady hush of traffic a few blocks off, swelling and fading, a murmur from the café, and now and
  // then something far away (a horn, a train). Nothing sudden: the noisy things only happen once you start throwing
  cityStart() {
    const c = this.ctx, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .9);
    const loop = (buf, type, f, q, gain, pan = 0) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); let o = g; if (pan && c.createStereoPanner) { o = c.createStereoPanner(); o.pan.value = pan; g.connect(o); } o.connect(bus); s.start(0, Math.random() * buf.duration); return { s, g, fl }; };
    const loops = [loop(this.brown, 'lowpass', 240, .4, .42), loop(this.brown, 'bandpass', 520, .5, .16, -.5), loop(this.brown, 'bandpass', 760, .6, .11, .55), loop(this.white, 'bandpass', 1500, .4, .007)];
    const t0 = c.currentTime, F = this.fire = { kind: 'city', bus, loops, iv: 0, swell: t0 + 1, talk: t0 + 2, far: t0 + 14 + Math.random() * 20 };
    F.iv = setInterval(() => {
      if (!this.ctx || this.fire !== F) return; const t = c.currentTime;
      if (t > F.swell) { F.swell = t + 2.5 + Math.random() * 4; loops[0].g.gain.setTargetAtTime(.3 + Math.random() * .26, t, 1.8); loops[1].g.gain.setTargetAtTime(.08 + Math.random() * .18, t, 1.6); loops[2].g.gain.setTargetAtTime(.05 + Math.random() * .14, t, 1.5); }
      if (t > F.talk) { F.talk = t + .12 + Math.random() * (Math.random() < .2 ? 2.6 : .3); const v = Math.random() < .5 ? 1 : 1.6, f = (118 + Math.random() * 40) * v, d = .09 + Math.random() * .1, n = this.noise(this.brown, t + .03, d, 'bandpass', 380 + Math.random() * 500, 3, .05, .03, bus); this.tone(t + .03, d, f, f * (.85 + Math.random() * .3), .006, bus, 'triangle', .35); }
      if (t > F.far) { F.far = t + 26 + Math.random() * 45; const r = Math.random(), pan = Math.random() * 1.4 - .7;
        if (r < .5) { const f = 330 + Math.random() * 90; for (const m of [1, 1.26]) this.tone(t + .05, .42, f * m, f * m * .99, .007, bus, 'triangle', pan); }
        else if (r < .8) for (let i = 0; i < 9; i++) for (const q of [0, .13]) this.noise(this.brown, t + i * .62 + q, .1, 'bandpass', 210, 2, .16 * Math.sin((i + 1) / 10 * Math.PI), .01, bus);
        else this.bell(bus, t + .05); }
    }, 90);
  },
  // the yard in autumn, through the window: wind in dry leaves, a few birds, a crow now and then. Shut, it's all muffled; yardOpen(k) lets it in
  yardStart() {
    const c = this.ctx, bus = c.createGain(), wall = c.createBiquadFilter(); wall.type = 'lowpass'; wall.frequency.value = this.openK > .1 ? 9000 : 620; wall.Q.value = .3; bus.gain.value = 0; bus.connect(wall); wall.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .9);
    const loop = (buf, type, f, q, gain) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = .92 + Math.random() * .16; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(0, Math.random() * buf.duration); return { s, g, fl }; };
    const loops = [loop(this.brown, 'lowpass', 380, .5, .2), loop(this.white, 'bandpass', 3400, .6, .012), loop(this.white, 'highpass', 6200, .5, .005)], t0 = c.currentTime, F = this.fire = { kind: 'yard', bus, wall, loops, iv: 0, gust: t0 + 1, bird: t0 + 2, crow: t0 + 12 + Math.random() * 25, tick: t0 + 1 };
    F.iv = setInterval(() => { if (!this.ctx || this.fire !== F) return; const t = c.currentTime;
      if (t > F.gust) { F.gust = t + 2.5 + Math.random() * 5; const k = Math.pow(Math.random(), 1.4); F.k = k; loops[0].g.gain.setTargetAtTime(.12 + k * .3, t, 1.5); loops[1].g.gain.setTargetAtTime(.006 + k * .04, t, 1.2); loops[2].g.gain.setTargetAtTime(.002 + k * .014, t, 1); }
      if (t > F.tick) { F.tick = t + .03 + Math.random() * (.5 - .36 * (F.k || 0)); this.noise(this.white, t + .02, .008 + Math.random() * .02, 'bandpass', 2600 + Math.random() * 3800, 1.4, .05 * Math.random() * (.3 + (F.k || 0)), .001, bus); }   // (dry leaves, scraping along)
      if (t > F.bird) { F.bird = t + 2.5 + Math.random() * 7; this.bird(bus, t + .05); }
      if (t > F.crow) { F.crow = t + 35 + Math.random() * 60; const pan = Math.random() * 1.2 - .6; for (let i = 0, n = 2 + (Math.random() * 2 | 0); i < n; i++) for (let j = 0; j < 9; j++) { const a = t + .05 + i * .5 + j * .026, e = Math.sin((j + 1) / 10 * Math.PI); this.tone(a, .032, 520 - j * 9, 430, .012 * e, bus, 'sawtooth', pan); this.noise(this.white, a, .03, 'bandpass', 1500, 2, .03 * e, .002, bus); } }
    }, 70);
  },
  yardOpen(k) { this.openK = k; const F = this.fire; if (!F || F.kind !== 'yard') return; F.wall.frequency.setTargetAtTime(620 * Math.pow(15, Math.min(1, k * 1.3)), this.ctx.currentTime, .12); },
  sash(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime; const n = this.noise(this.brown, t, .34 * k + .1, 'bandpass', 420, .9, .55 * k, .04); n.fl.frequency.linearRampToValueAtTime(760, t + .3); for (let i = 0; i < 5; i++) this.noise(this.white, t + i * .05 + Math.random() * .03, .03, 'bandpass', 900 + Math.random() * 900, 3, .05 * k, .004); if (k >= .7) { this.tone(t + .34, .09, 150, 82, .28 * k); this.noise(this.brown, t + .34, .09, 'lowpass', 500, .8, .5 * k, .001); } },
  glass(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime; this.tone(t, .2, 176, 120, .34 * k); this.noise(this.brown, t, .16, 'lowpass', 460, .8, .8 * k, .001); for (const [f, v] of [[590, .05], [1130, .035], [1840, .016]]) this.tone(t, .34, f, f * .985, v * k, null, 'triangle'); for (let i = 0; i < 4; i++) this.noise(this.white, t + .03 + i * .034, .012, 'bandpass', 2400, 3, .1 * k * (1 - i * .2), .001); },
  leaves(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; this.noise(this.brown, t, .24, 'lowpass', 340, .7, .9 * k, .003); this.noise(this.white, t, .5, 'bandpass', 2600, .5, .24 * k, .008); this.noise(this.white, t + .05, 1.3, 'bandpass', 4300, .5, .08 * k, .05); for (let i = 0; i < 46 * k + 6; i++) this.noise(this.white, t + Math.pow(r(), 1.7) * 1.5, .006 + r() * .022, 'bandpass', 2000 + r() * 4600, 1.3, (.05 + r() * .13) * k, .001); },
  rake(k = .5) { if (!this.ok()) return; const F = this.fire, t = this.ctx.currentTime, d = F && F.kind === 'yard' ? F.bus : this.out, r = Math.random, n = this.noise(this.white, t, .62, 'bandpass', 2300, .8, .06 * k, .16, d); n.fl.frequency.linearRampToValueAtTime(3300, t + .5); for (let i = 0; i < 16; i++) this.noise(this.white, t + .04 + r() * .55, .012 + r() * .02, 'bandpass', 2600 + r() * 2800, 2, .06 * k, .001, d); },
  squash(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; k = Math.min(1.1, k); this.tone(t, .16, 190, 62, .55 * k); this.noise(this.brown, t, .2, 'lowpass', 620, .8, 1.1 * k, .001); this.noise(this.white, t, .05, 'bandpass', 1300, 1, .4 * k, .001); for (let i = 0; i < 12; i++) { const a = t + .04 + Math.pow(r(), 1.5) * .5, n = this.noise(this.white, a, .03 + r() * .05, 'bandpass', 500 + r() * 900, 4, .22 * k, .006); n.fl.frequency.exponentialRampToValueAtTime(250 + r() * 300, a + .05); } for (let i = 0; i < 6; i++) this.tone(t + .25 + r() * .5, .05, 300 + r() * 260, 130, .07 * k); },
  // the leaf blower: 0 off, .5 ticking over, 1 blowing, 2 flat out and pointed at you
  blower(k = 1) {
    const F = this.fire; if (!this.ok() || !F || F.kind !== 'yard') return; const c = this.ctx, t = c.currentTime;
    if (!F.blow) { if (!k) return; const g = c.createGain(), fl = c.createBiquadFilter(), o = c.createOscillator(), o2 = c.createOscillator(), a = c.createGain(), l = c.createOscillator(), lg = c.createGain(), s = c.createBufferSource(), sf = c.createBiquadFilter(), sg = c.createGain(); g.gain.value = 0; fl.type = 'lowpass'; fl.frequency.value = 900; o.type = o2.type = 'sawtooth'; o.frequency.value = o2.frequency.value = 70; a.gain.value = .3; l.frequency.value = 7.3; lg.gain.value = 3; l.connect(lg); lg.connect(o.frequency); s.buffer = this.white; s.loop = true; sf.type = 'bandpass'; sf.frequency.value = 900; sf.Q.value = .5; sg.gain.value = .3; o.connect(a); o2.connect(a); a.connect(fl); s.connect(sf); sf.connect(sg); fl.connect(g); sg.connect(g); g.connect(F.bus); for (const q of [o, o2, l, s]) q.start(); F.blow = { g, o, o2, sf, sg }; F.loops.push({ s: o }, { s: o2 }, { s: l }, { s }); }
    const B = F.blow, f = k >= 2 ? 176 : k >= 1 ? 132 : 64; B.o.frequency.setTargetAtTime(f, t, .18); B.o2.frequency.setTargetAtTime(f * 1.507, t, .18); B.g.gain.setTargetAtTime(k >= 2 ? .2 : k >= 1 ? .07 : k > 0 ? .02 : 0, t, .14); B.sg.gain.setTargetAtTime(k >= 2 ? .8 : .35 * Math.min(1, k), t, .15); B.sf.frequency.setTargetAtTime(k >= 2 ? 1700 : 1000, t, .2);
  },
  gust(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, n = this.noise(this.brown, t, 3.8, 'bandpass', 420, .5, .01, .5); n.g.gain.cancelScheduledValues(t); n.g.gain.setValueAtTime(0, t); n.g.gain.linearRampToValueAtTime(.5 * k, t + .8); n.g.gain.setValueAtTime(.5 * k, t + 3); n.g.gain.linearRampToValueAtTime(0, t + 3.75); n.fl.frequency.linearRampToValueAtTime(900, t + 1.2); for (let i = 0; i < 60; i++) this.noise(this.white, t + .5 + Math.random() * 3.2, .008 + Math.random() * .03, 'bandpass', 2200 + Math.random() * 4200, 1.4, .09 * k * Math.random(), .001); },
  // the cat. A purr is a breath in and a breath out, chopped up about twenty-five times a second
  purr(k = .6) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime; for (const [s, d, f, v] of [[0, .72, 25.5, 1], [.76, .72, 22.5, .72]]) { const src = c.createBufferSource(), fl = c.createBiquadFilter(), am = c.createGain(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain(); src.buffer = this.brown; fl.type = 'lowpass'; fl.frequency.value = 320; lfo.type = 'sawtooth'; lfo.frequency.value = f; lg.gain.value = .5; am.gain.value = .5; lfo.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, t + s); g.gain.linearRampToValueAtTime(.62 * k * v, t + s + .12); g.gain.setValueAtTime(.62 * k * v, t + s + d - .14); g.gain.linearRampToValueAtTime(0, t + s + d); src.connect(fl); fl.connect(am); am.connect(g); g.connect(this.out); src.start(t + s, Math.random() * 2); src.stop(t + s + d + .02); lfo.start(t + s); lfo.stop(t + s + d + .02); } },
  cry(t, d, pts, gain) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), m = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(pts[0][1], t); for (const [k, f] of pts.slice(1)) o.frequency.linearRampToValueAtTime(f, t + k * d); a.type = b.type = 'bandpass'; a.Q.value = 3.5; b.Q.value = 5; a.frequency.setValueAtTime(900, t); a.frequency.linearRampToValueAtTime(1500, t + d * .4); a.frequency.linearRampToValueAtTime(800, t + d); b.frequency.setValueAtTime(2300, t); b.frequency.linearRampToValueAtTime(2900, t + d * .4); b.frequency.linearRampToValueAtTime(2000, t + d); m.gain.value = .45; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + d * .18); g.gain.setValueAtTime(gain, t + d * .6); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(a); o.connect(b); b.connect(m); a.connect(g); m.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .03); },
  meow(k = .6) { if (!this.ok()) return; const p = .94 + Math.random() * .14; this.cry(this.ctx.currentTime, .62, [[0, 470 * p], [.3, 720 * p], [.65, 640 * p], [1, 400 * p]], .2 * k); },
  mrrp(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime, p = .95 + Math.random() * .12; for (let i = 0; i < 5; i++) this.tone(t + i * .032, .028, (430 + i * 26) * p, (440 + i * 26) * p, .07 * k, null, 'triangle'); this.cry(t + .15, .17, [[0, 560 * p], [1, 860 * p]], .15 * k); },
  paws(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime; for (const s of [0, .07, .36, .41]) this.noise(this.brown, t + s, .05, 'lowpass', 300, .7, .3 * k, .004); },
  rope(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; for (let i = 0; i < 4; i++) { const a = t + i * .42; this.tone(a, .16, 290 + r() * 60, 350 + r() * 80, .022 * k, null, 'sawtooth'); this.noise(this.white, a, .2, 'bandpass', 1100, 1.5, .05 * k, .05); this.tone(a + .05, .1, 620 + r() * 120, 560, .012 * k, null, 'triangle'); } },
  // something driving past. dir: which way it's going
  carPass(k = .5, dir = 1) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime, d = 1.9;
    for (const [buf, f0, f1, v] of [[this.brown, 190, 150, .5], [this.white, 900, 620, .035]]) { const s = c.createBufferSource(); s.buffer = buf; const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = .6; fl.frequency.setValueAtTime(f0 * 1.15, t); fl.frequency.linearRampToValueAtTime(f1, t + d); const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + d * .42); g.gain.linearRampToValueAtTime(0, t + d); s.connect(fl); fl.connect(g); let o = g; if (c.createStereoPanner) { o = c.createStereoPanner(); o.pan.setValueAtTime(-.8 * dir, t); o.pan.linearRampToValueAtTime(.8 * dir, t + d); g.connect(o); } o.connect(this.out); s.start(t, Math.random()); s.stop(t + d + .05); }
  },
  honk(k = 1, p = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, long = k > .9, n = long ? [[0, .75]] : k > .65 ? [[0, .13], [.19, .3]] : [[0, .14]], fl = c.createBiquadFilter(), g = c.createGain(); fl.type = 'lowpass'; fl.frequency.value = 1700 * p; fl.Q.value = 1.5; g.gain.value = .085 * k; fl.connect(g); g.connect(this.out);
    for (const [s, d] of n) for (const f of [392 * p, 494 * p]) { const o = c.createOscillator(), a = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .97, t + s); o.frequency.linearRampToValueAtTime(f, t + s + .03); a.gain.setValueAtTime(0, t + s); a.gain.linearRampToValueAtTime(1, t + s + .015); a.gain.setValueAtTime(1, t + s + d); a.gain.linearRampToValueAtTime(0, t + s + d + .05); o.connect(a); a.connect(fl); o.start(t + s); o.stop(t + s + d + .08); } },
  carHit(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime; this.tone(t, .22, 150, 74, .36 * k); this.noise(this.brown, t, .18, 'bandpass', 330, 1.1, .9 * k, .001); this.tone(t, .3, 410, 396, .05 * k, null, 'triangle'); this.noise(this.white, t, .03, 'bandpass', 1900, 1, .2 * k, .001); },
  splat(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime; this.noise(this.white, t, .07, 'bandpass', 1500, .8, .5 * k, .001); this.tone(t, .16, 240, 88, .4 * k); this.noise(this.brown, t, .2, 'lowpass', 700, .8, .9 * k, .001); for (const f of [1320, 2250]) this.tone(t, .22, f, f * .98, .035 * k, null, 'triangle'); this.noise(this.white, t + .03, .22, 'bandpass', 3200, 1, .07 * k, .02); },
  skid(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, d = .5 + .45 * k, g = c.createGain(), fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1150; fl.Q.value = 2.2; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06 * k, t + .05); g.gain.setValueAtTime(.06 * k, t + d * .6); g.gain.linearRampToValueAtTime(0, t + d); fl.connect(g); g.connect(this.out); for (const f of [880, 1012, 1190]) { const o = c.createOscillator(), l = c.createOscillator(), a = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.06, t); o.frequency.linearRampToValueAtTime(f * .8, t + d); l.frequency.value = 27 + Math.random() * 20; a.gain.value = f * .03; l.connect(a); a.connect(o.frequency); o.connect(fl); o.start(t); l.start(t); o.stop(t + d + .05); l.stop(t + d + .05); } this.noise(this.white, t, d, 'bandpass', 1900, 1.1, .1 * k, .04); },
  wiper(k = .6) { if (!this.ok()) return; const t = this.ctx.currentTime, n = this.noise(this.white, t, .3, 'bandpass', 900, 2.5, .12 * k, .08); n.fl.frequency.setValueAtTime(700, t); n.fl.frequency.linearRampToValueAtTime(1500, t + .28); this.tone(t + .05, .18, 620, 880, .016 * k, null, 'sawtooth'); this.noise(this.brown, t + .29, .06, 'lowpass', 400, .7, .4 * k, .002); },
  crunch(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; this.tone(t, .4, 105, 38, .6 * k); this.noise(this.brown, t, .5, 'lowpass', 420, .8, 1.1 * k, .001); for (let i = 0; i < 12; i++) this.noise(this.white, t + Math.pow(r(), 1.7) * .4, .03 + r() * .05, 'bandpass', 700 + r() * 2600, 1.6, .34 * k, .001); for (const f of [523, 1180, 1710]) this.tone(t + .02, .55, f, f * .97, .05 * k, null, 'triangle'); for (let i = 0; i < 7; i++) { const f = 2200 + r() * 2600; this.tone(t + .1 + r() * .5, .07, f, f * .98, .025 * k, null, 'triangle'); } },
  // people, without any words in it: a wordless 'hey!', an 'oof', somebody going over the handlebars, and some grumbling after
  yell(kind = 'hey', p = 1) {
    if (!this.ok()) return; const c = this.ctx, t0 = c.currentTime, r = Math.random, B = 138 * Math.pow(p, 1.5) * (.95 + r() * .1);
    // each bit: when, how long, pitch from and to, the two vowel sounds it slides between, how loud
    const A = [760, 1180], E = [530, 1840], I = [320, 2250], O = [480, 860], U = [350, 760], S = { hey: [[0, .1, 1.25, 1.75, E, E, .8], [.1, .3, 1.85, 1.25, E, I, 1]], oof: [[0, .24, 1.35, .72, O, U, .9]], huh: [[0, .22, 1.0, 1.5, A, U, .45]], eek: [[0, .28, 2.0, 3.1, I, I, .7]], whoa: [[0, .16, 1.3, 1.9, U, O, .9], [.15, .62, 2.1, 1.15, O, A, 1]], mutter: [0, 1, 2, 3, 4, 5].slice(0, 4 + (r() * 3 | 0)).map(i => { const V = [A, E, O, U, I]; return [i * .135 + r() * .03, .1 + r() * .05, .85 + r() * .4, .8 + r() * .35, V[r() * 5 | 0], V[r() * 5 | 0], .42]; }) }[kind] || [];
    for (const [s, d, f0, f1, v0, v1, k] of S) { const t = t0 + s, o = c.createOscillator(), g = c.createGain(), m = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(B * f0, t); o.frequency.linearRampToValueAtTime(B * f1, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.34 * k, t + .025); g.gain.setValueAtTime(.34 * k, t + d * .55); g.gain.exponentialRampToValueAtTime(.001, t + d + .05); m.gain.value = 1; for (const i of [0, 1]) { const b = c.createBiquadFilter(), a = c.createGain(); b.type = 'bandpass'; b.Q.value = i ? 7 : 5; b.frequency.setValueAtTime(v0[i] * Math.pow(p, .35), t); b.frequency.linearRampToValueAtTime(v1[i] * Math.pow(p, .35), t + d); a.gain.value = i ? .55 : 1; o.connect(b); b.connect(a); a.connect(g); } g.connect(this.out); o.start(t); o.stop(t + d + .08); if (kind === 'hey' && !s) this.noise(this.white, t - 0, .05, 'bandpass', 1500, 1, .07, .01); }
  },
  bonk(k = 1) { this.shelf('bonk', k); },
  // a book in the spokes: tac-tac-tac, then everything stops at once
  spokes(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; for (let i = 0; i < 7; i++) { const a = t + .018 * i * (1 + i * .16); this.noise(this.white, a, .016, 'bandpass', 2100 + r() * 900, 2, .36 * k, .001); this.tone(a, .05, 1250 + r() * 700, 1150, .05 * k, null, 'triangle'); } this.tone(t + .2, .5, 690, 672, .09 * k, null, 'triangle'); this.tone(t + .2, .36, 1610, 1580, .05 * k, null, 'triangle'); this.noise(this.brown, t + .19, .14, 'lowpass', 600, .8, .8 * k, .001); },
  // somebody landing in a heap of garbage bags, and a bike landing on the road
  bagland(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; this.noise(this.brown, t, .3, 'lowpass', 330, .7, 1 * k, .004); this.noise(this.white, t, .5, 'bandpass', 1500, .5, .17 * k, .01); for (let i = 0; i < 22; i++) this.noise(this.white, t + Math.pow(r(), 1.5) * .7, .01 + r() * .03, 'bandpass', 2400 + r() * 3600, 1.3, (.05 + r() * .12) * k, .001); for (const f of [1350, 2040]) this.tone(t + .16 + r() * .1, .12, f, f * .97, .03 * k, null, 'triangle'); },
  bikeland(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; for (const [s, v] of [[0, 1], [.16, .5], [.27, .25]]) { for (const f of [520, 1240, 2130, 3300]) this.tone(t + s, .2 + r() * .15, f * (.96 + r() * .08), f * .95, .04 * v * k, null, 'triangle'); this.noise(this.white, t + s, .06, 'bandpass', 1900, 1, .3 * v * k, .001); this.tone(t + s, .1, 130, 60, .2 * v * k); } this.ting(.5); },
  ting(k = 1) { if (this.ok()) for (const s of k > .8 ? [0, .17, .34] : [.05]) this.bell(this.fire ? this.fire.bus : this.out, this.ctx.currentTime + s); },
  // the hydrant: a roar of water, and it pattering down
  gush(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, d = 14.5; for (const [buf, ty, f, v] of [[this.white, 'bandpass', 1100, .1], [this.brown, 'lowpass', 600, .5], [this.white, 'highpass', 4200, .03]]) { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = ty; fl.frequency.value = f; fl.Q.value = .5; const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + .12); g.gain.setTargetAtTime(v * k * .55, t + 1, 2); g.gain.setTargetAtTime(0, t + d - 2.5, .8); s.connect(fl); fl.connect(g); g.connect(this.fire ? this.fire.bus : this.out); s.start(t, Math.random()); s.stop(t + d); } },
  // a wheel going over a book: a double bump with a crunch of boards in it
  runOver(k = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, r = Math.random; this.tone(t, .13, 118, 50, .5 * k); this.noise(this.brown, t, .13, 'lowpass', 380, .8, 1 * k, .001); for (let i = 0; i < 6; i++) this.noise(this.white, t + r() * .08, .012 + r() * .03, 'bandpass', 1200 + r() * 2600, 1.3, .24 * k, .001); this.tone(t + .09, .1, 92, 48, .3 * k); },
  tone(t, dur, f0, f1, gain, dest, type = 'sine', pan = 0) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + Math.min(.012, dur * .3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    let out = g; if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    o.connect(g); out.connect(dest || this.out); o.start(t); o.stop(t + dur + .02); return o;
  },
  bird(dest, t) {
    const r = Math.random(), pan = (Math.random() - .5) * 1.6, far = .35 + Math.random() * .65;
    if (r < .4) { // a robin's warble
      let at = t; const n = 4 + (Math.random() * 4 | 0), base = 2300 + Math.random() * 900;
      for (let i = 0; i < n; i++) { const f = base * (.85 + Math.random() * .4), d = .06 + Math.random() * .09; this.tone(at, d, f, f * (.8 + Math.random() * .5), .07 * far, dest, 'sine', pan); at += d + .03 + Math.random() * .06; }
    } else if (r < .62) { // fee-bee
      const f = 3700 + Math.random() * 400; this.tone(t, .26, f, f * .97, .06 * far, dest, 'sine', pan); this.tone(t + .33, .3, f * .84, f * .82, .055 * far, dest, 'sine', pan);
    } else if (r < .88) { // a sparrow's trill
      const n = 8 + (Math.random() * 9 | 0), f = 4200 + Math.random() * 1200, sp = .04 + Math.random() * .02;
      for (let i = 0; i < n; i++) this.tone(t + i * sp, .028, f * 1.15, f * .85, .045 * far, dest, 'sine', pan);
    } else { // a wood pigeon, off in the trees
      const f = 480 + Math.random() * 60; [[0, .28, .8], [.4, .42, 1], [.95, .26, .8], [1.3, .26, .7]].forEach(([dt, d, k]) => this.tone(t + dt, d, f * (k > .9 ? 1.05 : 1), f * .95, .05 * k * far, dest, 'sine', pan * .5));
    }
  },
  bell(dest, t) { for (const s of [0, .22]) for (const [f, g] of [[2380, .05], [3560, .025], [5210, .012]]) { const c = this.ctx, o = c.createOscillator(), gg = c.createGain(); o.frequency.value = f; gg.gain.setValueAtTime(g, t + s); gg.gain.exponentialRampToValueAtTime(.0001, t + s + .9); o.connect(gg); gg.connect(dest); o.start(t + s); o.stop(t + s + .95); } },
  // petting: a hand scratching through fur, a contented little grumble, a bulldog asleep, and the kissy noise that calls him over
  // (scratching: soft, muffled strokes of fingertips in thick fur, each swelling and fading, a shade brighter one way than the other)
  scratch(k = .5, up = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, f = (up > 0 ? 820 : 640) * (.93 + Math.random() * .14); for (let i = 0; i < 2; i++) this.noise(this.white, t + i * .085, .13, 'lowpass', f * (1 + i * .08), .3, (.085 + Math.random() * .02) * k * (i ? .7 : 1), .045); this.noise(this.white, t, .19, 'bandpass', f * 2.1, .5, .022 * k, .07); },
  happy(k = .5, v = 1) { if (!this.ok()) return; const t = this.ctx.currentTime, f = 210 * Math.pow(v, .8) * (.95 + Math.random() * .1); this.tone(t, .34, f, f * 1.28, .1 * k); this.tone(t + .3, .42, f * 1.28, f * .82, .09 * k); this.noise(this.brown, t, .6, 'bandpass', 420 * v, 1, .1 * k, .12); },
  snore(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 16; i++) this.noise(this.brown, t + i * .05, .045, 'bandpass', 190 + i * 7, 2, .5 * k * Math.sin((i + 1) / 17 * Math.PI), .006); this.noise(this.white, t + 1.25, .7, 'bandpass', 800, .8, .035 * k, .2); },
  kiss(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime; for (const s of [0, .17, .34]) { this.tone(t + s, .06, 1500, 2700, .07 * k); this.noise(this.white, t + s, .03, 'highpass', 3000, .8, .1 * k, .002); } },
  // a pinch of fish food landing on the water
  plip(k = .5) { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 6; i++) this.tone(t + i * .035 + Math.random() * .03, .05, 900 + Math.random() * 900, 1700 + Math.random() * 900, .05 * k); },
  // the dogs. v is the voice: 1 is the Scottie, lower is a bigger chest, higher is a yap
  bark(k = 1, v = 1) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime;
    const n = v > 1.4 ? [[0, 640], [.13, 660], [.26, 620]] : v < .8 ? [[0, 640]] : [[0, 640], [.17, 600]], q = Math.pow(v, -.4); k *= v > 1.4 ? .7 : 1;
    for (const [s, f0] of n) {
      const f = f0 * v * (.96 + Math.random() * .08);
      const o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t + s); o.frequency.exponentialRampToValueAtTime(f * .62, t + s + .1 * q);
      fl.type = 'bandpass'; fl.frequency.value = 1350 * Math.pow(v, .7); fl.Q.value = 1.4; g.gain.setValueAtTime(0, t + s); g.gain.linearRampToValueAtTime(.32 * k, t + s + .012); g.gain.exponentialRampToValueAtTime(.0001, t + s + .13 * q);
      o.connect(fl); fl.connect(g); g.connect(this.out); o.start(t + s); o.stop(t + s + .15 * q);
      this.noise(this.white, t + s, .07, 'bandpass', 1900, 1, .12 * k, .003);
    }
  },
  growl(dur = 1.2, v = 1) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime, g = c.createGain(), fl = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
    fl.type = 'lowpass'; fl.frequency.value = 650; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.13, t + .12); g.gain.setValueAtTime(.13, t + Math.max(.15, dur - .2)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    lfo.frequency.value = 24; lg.gain.value = .06; lfo.connect(lg); lg.connect(g.gain);
    for (const f of [128 * v, 131.5 * v]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.12, t + dur * .5); o.frequency.linearRampToValueAtTime(f * .95, t + dur); o.connect(fl); o.start(t); o.stop(t + dur + .05); }
    fl.connect(g); g.connect(this.out); lfo.start(t); lfo.stop(t + dur + .05);
    this.noise(this.brown, t, dur, 'bandpass', 380, .9, .25, .1);
  },
  chomp(k = 1) {
    if (!this.ok()) return; const t = this.ctx.currentTime;
    for (let i = 0; i < 7; i++) this.noise(this.white, t + i * .011 + Math.random() * .008, .012 + Math.random() * .02, 'highpass', 1800 + Math.random() * 3000, .8, (.08 + Math.random() * .12) * k, .001);
    this.tone(t, .07, 150, 60, .22 * k);
  },
  pant(k = .4, v = 1) { if (!this.ok()) return; const t = this.ctx.currentTime; this.noise(this.white, t, .12, 'bandpass', 1150 * v, .8, .06 * k, .02); this.noise(this.white, t + .16, .11, 'bandpass', 950 * v, .8, .045 * k, .02); },
  whistle() {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime;
    const a = this.tone(t, .22, 1650, 2550, .2); a.frequency.setValueAtTime(1650, t); a.frequency.exponentialRampToValueAtTime(2550, t + .18);
    const b = this.tone(t + .3, .4, 2550, 1850, .2), lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 6.5; lg.gain.value = 35; lfo.connect(lg); lg.connect(b.frequency); lfo.start(t + .3); lfo.stop(t + .72);
    this.noise(this.white, t, .7, 'highpass', 4500, .7, .015, .05);
  },
  gulp() { if (!this.ok()) return; const t = this.ctx.currentTime; this.tone(t, .2, 280, 105, .3); this.noise(this.brown, t, .15, 'lowpass', 500, .7, .3, .01); },
  // a slobbery page peeling off the one under it
  stick() {
    if (!this.ok()) return; const t = this.ctx.currentTime + .06;
    for (let i = 0; i < 16; i++) this.noise(this.white, t + Math.pow(Math.random(), 1.6) * .16, .006 + Math.random() * .01, 'highpass', 2200 + Math.random() * 3000, .8, .05 + Math.random() * .08, .001);
    this.tone(t + .14, .09, 160, 75, .14); this.noise(this.white, t + .14, .06, 'lowpass', 1200, .7, .18, .002);
  },
};


// a cover that can char live in the 3D fire. Stages: scorched edges, black all over by 70%, then the outline
// burns away into a ragged shape (transparent pixels) until there's almost nothing left at 100%.
function charrer(img, seed, title) {
  const W = 300, Hh = img ? Math.round(W * img.height / img.width) : 440, c = cvs(W, Hh), g = c.getContext('2d');
  if (img) g.drawImage(img, 0, 0, W, Hh);
  else { g.fillStyle = '#5a3420'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#e8d2a8'; g.font = '600 26px Georgia,serif'; g.textAlign = 'center'; g.fillText(String(title || '').slice(0, 18), W / 2, Hh / 2); }
  const base = g.getImageData(0, 0, W, Hh), out = g.createImageData(W, Hh); let map = null;
  return { canvas: c, set(L, live, t) {
    L = clamp(L || 0, 0, 1);
    if (!map && L > 0) map = burnMap(W, Hh, 'edge', seed || 1);
    if (!map) { g.putImageData(base, 0, 0); return; }
    burnPixels(base.data, map, Math.min(1.08, L / .7), 'char', live, t || 0, out.data);
    if (L > .4) {
      const cut = (L - .4) / .6 * .97, d = out.data, fl = ((t || 0) * 7) | 0;
      for (let i = 0; i < map.length; i++) {
        const v = map[i], j = i * 4;
        if (v < cut) d[j + 3] = 0;
        else if (v < cut + .035) { const k = 1 - (v - cut) / .035; if (live) { d[j] = 255; d[j + 1] = 90 + 110 * k; d[j + 2] = 20; } else { d[j] = d[j + 1] = d[j + 2] = 30 + 50 * k * (hash(i) > .5 ? 1 : .4); } }
        else if (live && v < cut + .1 && hash(i * 3 + fl) > .985) { d[j] = 255; d[j + 1] = 120; d[j + 2] = 30; }
      }
    }
    g.putImageData(out, 0, 0);
  } };
}
const Hearth = {
  unlock() { if (Snd.stale && Snd.ctx) { Snd.rebuild(); return; } Snd.unlock(); if (Hearth.on && Snd.on && Snd.ctx && !Snd.fire) Snd.fireStart(); },
  start(sound, kind) {
    Hearth.on = true; Snd.turn(.02); Snd.on = sound !== false; Snd.kind = ['rain', 'park', 'city', 'yard', 'space', 'noise'].includes(kind) ? kind : 'fire'; if (kind === 'yard') Snd.openK = 0;
    if (Snd.fire && Snd.fire.kind !== Snd.kind) Snd.fireStop();
    if (Snd.ctx && Snd.on) Snd.fireStart();
  },
  stop() { Hearth.on = false; Snd.fireStop(); Snd.turn(.3, 1); },
  volume(v) { Snd.vol = Math.min(1, Math.max(0, v)); Snd.turn(.05); },   // (0 to 1, from Settings)
  under(yes) { if (Snd.low !== !!yes) { Snd.low = !!yes; Snd.turn(.5); } },   // (a voice is reading: the room keeps its voice down)
  setSound(on) { Snd.on = on; if (!on) Snd.fireStop(); else if (Hearth.on) { Snd.unlock(); Snd.fireStart(); } },
  swish() { Snd.swish(); },
  snd: Snd,
  flatCover, flatPage, gooCover, gooPage, damagedCover, edgeArt, creaseArt, charrer, wetCover, wetPage, wetNow, chewCover, chewPage, chewMask, slobNow,
};
window.Hearth = Hearth;
document.addEventListener('visibilitychange', () => { if (document.hidden) Snd.leave(); else if (Snd.ctx) Snd.back(); });
for (const e of ['pagehide', 'freeze']) addEventListener(e, () => Snd.leave());
addEventListener('pageshow', e => { if (e.persisted && Snd.ctx) Snd.back(); });
})();
