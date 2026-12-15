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

/* ============ persistent damage art ============ */
async function damagedCover(coverSrc, dmg, title) {
  const burn = clamp(dmg && dmg.burn || 0, 0, 1);
  let img = null; try { if (coverSrc) img = await loadImg(coverSrc); } catch (e) { }
  const ch = charrer(img, dmg && dmg.seed || 1, title); ch.set(burn, false, 0);
  return burn > .4 ? ch.canvas.toDataURL('image/png') : ch.canvas.toDataURL('image/jpeg', .82);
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
const Snd = {
  ctx: null, out: null, on: true, fire: null,
  unlock() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        this.ctx = new AC(); this.out = this.ctx.createGain(); this.out.gain.value = .9; this.out.connect(this.ctx.destination);
        const sr = this.ctx.sampleRate, mk = (sec, fn) => { const b = this.ctx.createBuffer(1, sr * sec, sr), d = b.getChannelData(0); fn(d); return b; };
        this.white = mk(2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
        this.brown = mk(4, d => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } });
      }
      if (this.ctx.state !== 'running') this.ctx.resume();
    } catch (e) { }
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
    const c = this.ctx, bus = c.createGain(); bus.gain.value = 0; bus.connect(this.out); bus.gain.setTargetAtTime(1, c.currentTime, .6);
    const loop = (buf, type, f, q, gain) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(bus); s.start(); return { s, g }; };
    const rumble = loop(this.brown, 'lowpass', 380, .5, .55), hiss = loop(this.white, 'bandpass', 2600, .5, .018);
    const F = this.fire = { bus, rumble, hiss, level: 0, next: c.currentTime, iv: 0 };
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
  fireLevel(k) { const F = this.fire; if (!F) return; F.level = k; const t = this.ctx.currentTime; F.rumble.g.gain.setTargetAtTime(.55 + k * .9, t, .3); F.hiss.g.gain.setTargetAtTime(.018 + k * .06, t, .3); },
  fireStop() { const F = this.fire; if (!F) return; this.fire = null; clearInterval(F.iv); const t = this.ctx.currentTime; F.bus.gain.setTargetAtTime(0, t, .25); setTimeout(() => { try { F.rumble.s.stop(); F.hiss.s.stop(); F.bus.disconnect(); } catch (e) { } }, 1500); },
  tear(k = 1, dur = .12) { if (!this.ok()) return; const t = this.ctx.currentTime, n = Math.round(dur / .007); for (let i = 0; i < n; i++) this.noise(this.white, t + i * .007 + Math.random() * .004, .01 + Math.random() * .018, 'bandpass', 1800 + Math.random() * 3800, 1.1, (.12 + Math.random() * .3) * k, .001); },
  rip() { if (!this.ok()) return; this.tear(1.3, .32); const t = this.ctx.currentTime; this.noise(this.white, t, .35, 'bandpass', 900, .7, .25, .01); },
  crumple() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 46; i++) { const at = t + Math.pow(Math.random(), 1.4) * .55; this.noise(this.white, at, .008 + Math.random() * .03, 'bandpass', 2000 + Math.random() * 5000, 1.4, .1 + Math.random() * .25, .001); } },
  whoosh(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime; const n = this.noise(this.brown, t, 1.6 * k + .4, 'lowpass', 200, .8, .9 * k, .25); n.fl.frequency.setValueAtTime(200, t); n.fl.frequency.exponentialRampToValueAtTime(1600, t + .35); n.fl.frequency.exponentialRampToValueAtTime(300, t + 1.4); },
  thud(k = 1) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + .2); g.gain.setValueAtTime(.5 * k, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + .3); this.noise(this.white, t, .08, 'lowpass', 900, .7, .3 * k); },
  tap() { if (!this.ok()) return; this.noise(this.white, this.ctx.currentTime, .05, 'bandpass', 2400, 1, .12); },
  swish() { if (!this.ok()) return; const t = this.ctx.currentTime; const n = this.noise(this.white, t, .28, 'bandpass', 1500, .9, .07, .06); n.fl.frequency.setValueAtTime(900, t); n.fl.frequency.linearRampToValueAtTime(2600, t + .25); },
  hiss() { if (!this.ok()) return; this.noise(this.white, this.ctx.currentTime, 1.4, 'highpass', 3500, .7, .1, .05); },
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
  start(sound) { Hearth.on = true; Snd.on = sound !== false; if (Snd.ctx && Snd.on) Snd.fireStart(); },
  stop() { Hearth.on = false; Snd.fireStop(); },
  setSound(on) { Snd.on = on; if (!on) Snd.fireStop(); else if (Hearth.on) { Snd.unlock(); Snd.fireStart(); } },
  swish() { Snd.swish(); },
  snd: Snd,
  damagedCover, edgeArt, creaseArt, charrer,
};
window.Hearth = Hearth;
document.addEventListener('visibilitychange', () => {
  if (!Snd.ctx) return;
  if (document.hidden) { Snd.stale = true; return; }
  // try straight away; if iOS still won't play, the next tap rebuilds it
  Snd.ctx.resume().then(() => { if (Snd.ctx && Snd.ctx.state === 'running' && Snd.fire) Snd.stale = false; }).catch(() => { });
});
})();
