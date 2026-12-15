/* Shelf: reading scenes (fireplace) + book damage.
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
  const W = 300, Hh = img ? Math.round(W * img.height / img.width) : 440;
  const c = cvs(W, Hh), g = c.getContext('2d');
  if (img) g.drawImage(img, 0, 0, W, Hh);
  else { g.fillStyle = '#5a3420'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#e8d2a8'; g.font = '600 26px Georgia,serif'; g.textAlign = 'center'; g.fillText(String(title || '').slice(0, 18), W / 2, Hh / 2); }
  if (burn > 0) {
    const d = g.getImageData(0, 0, W, Hh), map = burnMap(W, Hh, 'edge', dmg.seed || 1);
    burnPixels(d.data, map, burn, 'char', false, 0, d.data);
    g.putImageData(d, 0, 0);
  }
  return c.toDataURL('image/jpeg', .82);
}
// scorched edges for the reading view: an overlay (multiply) and a mask that eats the outer rim
function edgeArt(seed, burn) {
  const W = 180, Hh = 240, map = burnMap(W, Hh, 'edge', seed, { grain: 6 });
  const L = .03 + burn * .26;
  const ov = cvs(W, Hh), mk = cvs(W, Hh);
  const od = ov.getContext('2d').createImageData(W, Hh), md = mk.getContext('2d').createImageData(W, Hh);
  for (let i = 0; i < W * Hh; i++) {
    const v = map[i], j = i * 4;
    md.data[j] = md.data[j + 1] = md.data[j + 2] = 255; md.data[j + 3] = v < L - .05 ? 0 : 255;
    if (v < L) { od.data[j] = 22; od.data[j + 1] = 15; od.data[j + 2] = 10; od.data[j + 3] = 255; }
    else {
      const base = burn * .1, k = v < L + .2 ? Math.pow(1 - (v - L) / .2, 1.6) : 0;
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

/* ============ the scene ============ */
const H = {
  mounted: false, active: false, hearth: false, lean: 0, leanT: 0, t: 0, last: 0, raf: 0, W: 0, Hh: 0, dpr: 1, G: null,
  embers: [], parts: [], obj: null, hooks: {}, flare: 0, flareX: .5, ptr: null, hint: '', sa: { top: 0, bottom: 0 },
};
const CSS = `
#hearth{position:absolute;inset:0;overflow:hidden;background:#0b0604;display:none}
#reader.scene{background:#0b0604}
#reader.scene #hearth{display:block}
#hearth .hs{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
#hearth canvas{position:absolute;left:0;top:0;display:block}
#hearth .hfire{mix-blend-mode:screen}
#hearth .hglow{position:absolute;pointer-events:none;mix-blend-mode:screen;border-radius:50%}
#reader.scene #scroller{background:transparent;z-index:1;transition:transform .55s cubic-bezier(.3,.7,.2,1),opacity .4s}
#reader.scene .pg{box-shadow:0 10px 36px rgba(0,0,0,.6)}
#reader.scene .pg::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:5;mix-blend-mode:multiply;background:radial-gradient(130% 90% at 50% 115%,rgba(255,170,90,calc(.16 + var(--flick,0)*.1)),rgba(255,214,170,.1) 70%)}
#reader.scene #scroller.paged .slot{align-items:flex-start}
#reader.scene #scroller.paged .pg{margin:46px auto auto}
#reader.scene #scroller:not(.paged) .slot{margin-bottom:26px}
#reader.scene #scroller:not(.paged) #pages{padding:calc(var(--st) + 54px) 0 55vh}
#reader.hearth #scroller{transform:translateY(105%);opacity:0;pointer-events:none}
#reader.hearth .rtop,#reader.hearth .pagepill,#reader.hearth .scrub,#reader.hearth .floatbar,#reader.hearth .rsearch,#reader.hearth .rresults{visibility:hidden!important}
#hearth .hfx{z-index:3;touch-action:none;pointer-events:none}
#reader.hearth #hearth{z-index:2}
#reader.hearth #hearth .hfx{pointer-events:auto}
#hearth .hui{position:absolute;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity .35s;font:15px -apple-system,system-ui,sans-serif;color:#f4e6d0}
#reader.hearth #hearth .hui{opacity:1}
#hearth .hui button{pointer-events:auto;font:600 15px -apple-system,system-ui,sans-serif;color:#f8ead4;background:rgba(40,22,12,.72);border:1px solid rgba(255,200,140,.25);border-radius:22px;padding:11px 16px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 4px 18px rgba(0,0,0,.4)}
#hearth .hui button:active{transform:scale(.96)}
#hearth .hback{position:absolute;top:calc(var(--st) + 8px);left:12px}
#hearth .hbar{position:absolute;left:0;right:0;bottom:calc(var(--sb) + 22px);display:flex;justify-content:center;gap:10px;transition:opacity .25s,transform .25s}
#hearth .hbar.off{opacity:0;transform:translateY(16px)}
#hearth .hbar.off button{pointer-events:none}
#hearth .hhint{position:absolute;left:20px;right:20px;top:calc(var(--st) + 64px);text-align:center;font-weight:600;font-size:16px;text-shadow:0 2px 10px #000,0 0 2px #000;transition:opacity .3s}
#hearth .hmeter{position:absolute;left:50%;top:calc(var(--st) + 94px);transform:translateX(-50%);font:600 13px -apple-system,sans-serif;color:#ffcf9a;text-shadow:0 1px 6px #000}
#hearth .hpull{position:absolute;left:0;right:0;margin:auto;width:max-content;bottom:calc(var(--sb) + 22px);background:rgba(160,50,10,.85)!important}
`;

function mount(reader, hooks) {
  H.hooks = hooks || {};
  if (H.mounted) return; H.mounted = true;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const root = document.createElement('div'); root.id = 'hearth';
  root.innerHTML = `<div class="hs"><canvas class="hbg"></canvas><canvas class="hfire"></canvas><div class="hglow"></div><canvas class="hamb"></canvas></div>
  <canvas class="hfx"></canvas>
  <div class="hui"><button class="hback" data-h="back">&lsaquo; Back to Reading</button><div class="hhint"></div><div class="hmeter" hidden></div>
  <div class="hbar"><button data-h="tear">Tear Out a Page</button><button data-h="book">Throw the Book In</button></div>
  <button class="hpull" data-h="pull" hidden>Pull It Out</button></div>`;
  reader.prepend(root);
  H.root = root; H.wrap = root.querySelector('.hs'); H.bg = root.querySelector('.hbg'); H.fireC = root.querySelector('.hfire'); H.glow = root.querySelector('.hglow');
  H.amb = root.querySelector('.hamb'); H.fx = root.querySelector('.hfx'); H.ui = root.querySelector('.hui');
  H.ui.addEventListener('click', onUI);
  H.fx.addEventListener('pointerdown', onDown); H.fx.addEventListener('pointermove', onMove);
  H.fx.addEventListener('pointerup', onUp); H.fx.addEventListener('pointercancel', onUp);
  initGL();
  addEventListener('resize', () => { if (H.active) resize(); });
  document.addEventListener('visibilitychange', () => { if (!H.active) return; if (document.hidden) { cancelAnimationFrame(H.raf); H.raf = 0; } else loop(); });
}

function geo() {
  const W = H.W, Hh = H.Hh;
  const ow = Math.min(W * .84, 520, Hh * .5), oh = ow * .64;
  const ob = Hh - H.sa.bottom - Math.max(64, Hh * .085), ox = (W - ow) / 2, oy = ob - oh;
  const sw = ow * .15, slab = Math.max(26, oh * .16);
  // leaning in: fireplace grows and moves up so there's room to hold things below it
  const s = clamp(Math.min(W * .98 / (ow + sw * 2), 1.4), 1, 1.4);
  const cy = Hh * .37;
  const tx = W / 2 - s * W / 2, ty = cy - s * (oy + oh / 2);
  return { W, Hh, ow, oh, ob, ox, oy, sw, slab, s, tx, ty, logY: ob - oh * .2, floorY: ob + slab * .55 };
}
function xform() { const G = H.G, k = ease(H.lean); return { s: lerp(1, G.s, k), tx: lerp(0, G.tx, k), ty: lerp(0, G.ty, k) }; }
const toScreen = (x, y) => { const T = xform(); return { x: x * T.s + T.tx, y: y * T.s + T.ty, s: T.s }; };
const toScene = (x, y) => { const T = xform(); return { x: (x - T.tx) / T.s, y: (y - T.ty) / T.s }; };

function resize() {
  const W = H.W = innerWidth, Hh = H.Hh = innerHeight, dpr = H.dpr = Math.min(devicePixelRatio || 1, 2);
  try { const cs = getComputedStyle(document.documentElement); H.sa.top = parseFloat(cs.getPropertyValue('--st')) || 0; H.sa.bottom = parseFloat(cs.getPropertyValue('--sb')) || 0; } catch (e) { }
  const G = H.G = geo();
  const ext = 1.9; // the room extends below the screen so leaning in never shows an edge
  H.wrap.style.width = W + 'px'; H.wrap.style.height = Hh * ext + 'px';
  setC(H.bg, W, Hh * ext, Math.min(dpr, 2)); drawRoom(H.bg.getContext('2d'), G, Hh * ext);
  setC(H.amb, W, Hh, dpr); setC(H.fx, W, Hh, dpr);
  const fw = G.ow, fh = G.oh * 1.02;
  H.fireC.style.left = G.ox + 'px'; H.fireC.style.top = (G.ob - fh) + 'px'; H.fireC.style.width = fw + 'px'; H.fireC.style.height = fh + 'px';
  const fs = Math.min(1, 420 / fw) * Math.min(dpr, 1.5) * .7; H.fireC.width = Math.round(fw * fs); H.fireC.height = Math.round(fh * fs);
  const gr = G.ow * 2.1; Object.assign(H.glow.style, { left: (W / 2 - gr / 2) + 'px', top: (G.ob - G.oh * .3 - gr / 2) + 'px', width: gr + 'px', height: gr + 'px', background: 'radial-gradient(closest-side,rgba(255,140,50,.38),rgba(255,110,30,.14) 45%,rgba(0,0,0,0))' });
  if (GL.gl) GL.gl.viewport(0, 0, H.fireC.width, H.fireC.height);
}
function setC(c, w, h, d) { c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = w + 'px'; c.style.height = h + 'px'; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }

/* ----- the painted room ----- */
function drawRoom(g, G, RH) {
  const { W, ow, oh, ob, ox, oy, sw, slab } = G, r = rng(7);
  const cx = W / 2;
  // wall
  let gr = g.createLinearGradient(0, 0, 0, ob); gr.addColorStop(0, '#120a07'); gr.addColorStop(1, '#2a1810');
  g.fillStyle = gr; g.fillRect(0, 0, W, RH);
  // wallpaper stripes, very faint
  g.globalAlpha = .07; for (let x = 0; x < W; x += 22) { g.fillStyle = (x / 22) % 2 ? '#6a4630' : '#3a2416'; g.fillRect(x, 0, 11, ob); } g.globalAlpha = 1;
  // floor boards
  const fy = ob + slab * .35;
  gr = g.createLinearGradient(0, fy, 0, RH); gr.addColorStop(0, '#2b170c'); gr.addColorStop(.25, '#1c0f08'); gr.addColorStop(1, '#0e0704');
  g.fillStyle = gr; g.fillRect(0, fy, W, RH - fy);
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1;
  for (let y = fy, k = 0; y < RH; k++) { const h = 9 + k * 4; y += h; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); for (let x = r() * 120; x < W; x += 90 + r() * 120) { g.beginPath(); g.moveTo(x, y - h); g.lineTo(x, y); g.stroke(); } }
  // stone surround
  const L = ox - sw, R = ox + ow + sw, T = oy - sw * 1.05;
  g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 30; g.fillStyle = '#211812'; g.fillRect(L, T, R - L, ob - T); g.restore();
  const rowH = sw * .46;
  for (let y = T, row = 0; y < ob - 1; y += rowH, row++) {
    let x = L - (row % 2 ? rowH * .9 : 0);
    while (x < R) {
      const w = rowH * (1.3 + r() * 1.3), x0 = Math.max(L, x) + 1.5, x1 = Math.min(R, x + w) - 1.5, y0 = y + 1.5, y1 = Math.min(ob, y + rowH) - 1.5;
      if (x1 - x0 > 3) {
        const dx = ((x0 + x1) / 2 - cx) / (ow * .9), dy = ((y0 + y1) / 2 - (ob - oh * .25)) / (oh * 1.4), lit = Math.max(0, 1 - Math.hypot(dx, dy));
        const l = 13 + lit * 20 + r() * 8, sg = g.createLinearGradient(0, y0, 0, y1);
        sg.addColorStop(0, `hsl(${20 + r() * 12},${14 + r() * 10 + lit * 10}%,${l}%)`); sg.addColorStop(1, `hsl(22,16%,${l * .62}%)`);
        g.fillStyle = sg; rr(g, x0, y0, x1 - x0, y1 - y0, 3); g.fill();
        g.fillStyle = `rgba(255,200,150,${.04 + lit * .08})`; g.fillRect(x0 + 2, y0 + 1, x1 - x0 - 4, 1.5);
        for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(0,0,0,${.05 + r() * .08})`; g.beginPath(); g.arc(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 3, 0, 7); g.fill(); }
      }
      x += w;
    }
  }
  // the opening
  const arch = oh * .2;
  const op = () => { g.beginPath(); g.moveTo(ox, ob); g.lineTo(ox, oy + arch); g.quadraticCurveTo(ox, oy, ox + arch * 1.4, oy); g.lineTo(ox + ow - arch * 1.4, oy); g.quadraticCurveTo(ox + ow, oy, ox + ow, oy + arch); g.lineTo(ox + ow, ob); g.closePath(); };
  op(); g.fillStyle = '#0a0503'; g.fill();
  g.save(); op(); g.clip();
  // firebrick back wall, angled sides
  const bx = ox + ow * .14, bw = ow * .72, bt = oy + oh * .05;
  g.fillStyle = '#1b0d07'; g.fillRect(bx, bt, bw, ob - bt);
  const bh = oh * .085;
  for (let y = bt, row = 0; y < ob; y += bh, row++) for (let x = bx - (row % 2) * bh; x < bx + bw; x += bh * 2.1) {
    g.fillStyle = `rgba(${90 + r() * 40},${38 + r() * 14},${22},${.35 + r() * .2})`; g.fillRect(Math.max(bx, x + 1), y + 1, Math.min(bh * 2.1 - 2, bx + bw - x - 1), bh - 2);
  }
  g.fillStyle = 'rgba(40,18,10,.85)'; g.beginPath(); g.moveTo(ox, oy); g.lineTo(bx, bt); g.lineTo(bx, ob - oh * .06); g.lineTo(ox, ob); g.fill();
  g.beginPath(); g.moveTo(ox + ow, oy); g.lineTo(bx + bw, bt); g.lineTo(bx + bw, ob - oh * .06); g.lineTo(ox + ow, ob); g.fill();
  // soot towards the top, warm light low
  gr = g.createLinearGradient(0, oy, 0, ob); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(.55, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(120,40,10,.35)');
  g.fillStyle = gr; g.fillRect(ox, oy, ow, oh);
  // ash bed
  gr = g.createLinearGradient(0, ob - oh * .1, 0, ob); gr.addColorStop(0, 'rgba(60,40,30,0)'); gr.addColorStop(1, 'rgba(70,58,50,.9)');
  g.fillStyle = gr; g.fillRect(ox, ob - oh * .1, ow, oh * .1);
  // logs
  log(g, ox + ow * .2, ob - oh * .16, ox + ow * .8, ob - oh * .19, oh * .06, r);
  const fl = H.frontLog = cvs(ow * H.dpr, oh * .3 * H.dpr), fg = fl.getContext('2d'); fg.scale(H.dpr, H.dpr); fg.translate(-ox, -(ob - oh * .3));
  log(fg, ox + ow * .26, ob - oh * .055, ox + ow * .74, ob - oh * .085, oh * .065, rng(11));
  // andirons
  for (const ax of [ox + ow * .2, ox + ow * .8]) { g.fillStyle = '#0d0907'; rr(g, ax - 4, ob - oh * .2, 8, oh * .2, 3); g.fill(); g.beginPath(); g.arc(ax, ob - oh * .2, 7, 0, 7); g.fill(); g.fillStyle = 'rgba(255,150,70,.25)'; g.fillRect(ax - 3, ob - oh * .19, 2, oh * .17); }
  g.restore();
  // hearth slab
  const hl = L - ow * .05, hr = R + ow * .05;
  gr = g.createLinearGradient(0, ob, 0, ob + slab); gr.addColorStop(0, '#5a4c42'); gr.addColorStop(.2, '#463a32'); gr.addColorStop(1, '#2a221d');
  g.fillStyle = gr; g.beginPath(); g.moveTo(hl + 8, ob); g.lineTo(hr - 8, ob); g.lineTo(hr, ob + slab); g.lineTo(hl, ob + slab); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,190,140,.16)'; g.fillRect(hl + 8, ob, hr - hl - 16, 2);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(hl, ob + slab, hr - hl, 4);
  // mantel
  const mh = Math.max(14, ow * .075), ml = L - ow * .07, mr = R + ow * .07, my = T - mh;
  g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
  gr = g.createLinearGradient(0, my, 0, my + mh); gr.addColorStop(0, '#6b4528'); gr.addColorStop(.5, '#4a2e19'); gr.addColorStop(1, '#2e1c0f');
  g.fillStyle = gr; rr(g, ml, my, mr - ml, mh, 3); g.fill(); g.restore();
  g.strokeStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 7; k++) { g.beginPath(); const yy = my + 3 + r() * (mh - 6); g.moveTo(ml + 4, yy); g.bezierCurveTo(ml + (mr - ml) * .3, yy + (r() - .5) * 4, ml + (mr - ml) * .7, yy + (r() - .5) * 4, mr - 4, yy); g.stroke(); }
  // things on the mantel: a few books and a candle
  let bxp = ml + ow * .08; const bcol = ['#6b2a1c', '#2c3d52', '#5a4a1e', '#3b2a44', '#2f4a32'];
  for (let k = 0; k < 5; k++) { const bw2 = ow * (.025 + r() * .02), bh2 = ow * (.11 + r() * .05); g.fillStyle = bcol[k]; g.fillRect(bxp, my - bh2, bw2, bh2); g.fillStyle = 'rgba(230,190,110,.35)'; g.fillRect(bxp, my - bh2 * .8, bw2, 1.5); g.fillRect(bxp, my - bh2 * .25, bw2, 1.5); bxp += bw2 + 1; }
  const cxp = mr - ow * .14, ch = ow * .11; g.fillStyle = '#e9dcc0'; g.fillRect(cxp - 5, my - ch, 10, ch); g.fillStyle = '#8a6a30'; rr(g, cxp - 11, my - 5, 22, 5, 2); g.fill();
  H.candle = { x: cxp, y: my - ch };
  // vignette
  gr = g.createRadialGradient(cx, ob - oh * .3, ow * .4, cx, ob - oh * .3, Math.max(W, RH) * .9); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.75)');
  g.fillStyle = gr; g.fillRect(0, 0, W, RH);
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function log(g, x0, y0, x1, y1, rad, r) {
  const a = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
  g.save(); g.translate(x0, y0); g.rotate(a);
  const gr = g.createLinearGradient(0, -rad, 0, rad); gr.addColorStop(0, '#5a3820'); gr.addColorStop(.4, '#3a2213'); gr.addColorStop(1, '#120a05');
  g.fillStyle = gr; rr(g, 0, -rad, len, rad * 2, rad * .9); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1.2;
  for (let k = 0; k < 9; k++) { const yy = (r() - .5) * rad * 1.6; g.beginPath(); g.moveTo(rad * .6 + r() * 10, yy); g.lineTo(len - rad * .6 - r() * 10, yy + (r() - .5) * 3); g.stroke(); }
  // glowing cracks underneath
  const eg = g.createLinearGradient(0, rad * .2, 0, rad); eg.addColorStop(0, 'rgba(255,90,20,0)'); eg.addColorStop(1, 'rgba(255,110,30,.5)'); g.fillStyle = eg; rr(g, rad * .5, rad * .2, len - rad, rad * .8, rad * .4); g.fill();
  g.strokeStyle = 'rgba(255,150,60,.55)'; g.lineWidth = 1;
  for (let k = 0; k < 7; k++) { const xx = rad + r() * (len - rad * 2), yy = rad * (.1 + r() * .6); g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 6 + r() * 14, yy + (r() - .5) * 3); g.stroke(); }
  // cut end with rings
  g.fillStyle = '#8a5c34'; g.beginPath(); g.ellipse(len - rad * .2, 0, rad * .45, rad * .95, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(60,30,12,.6)'; g.lineWidth = 1; for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(len - rad * .2, 0, rad * .45 * k / 4, rad * .95 * k / 4, 0, 0, 7); g.stroke(); }
  g.restore();
}

/* ----- fire shader ----- */
const GL = { gl: null };
function initGL() {
  const gl = H.fireC.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 R;uniform float T;uniform vec3 F;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/R;float x=uv.x,y=uv.y;
 float base=smoothstep(.12,.32,x)*smoothstep(.88,.68,x);
 float fl=F.y*exp(-pow((x-F.x)/.13,2.));
 float wx=fbm(vec2(x*3.,y*2.-T*1.2))-.5;
 float xd=x+wx*.18*y;
 vec2 q=vec2(xd*7.,y*4.-T*2.6);
 float d=fbm(q+vec2(fbm(q*.5+T*.2)*1.5,0.));
 float tong=n(vec2(xd*5.5,T*1.3))*.7+n(vec2(xd*2.5,T*.6+5.))*.3;
 tong=smoothstep(.2,.85,tong);
 float top=(.38+.6*tong)*base+fl*.55;
 float heat=1.-y/max(top,.02)+(d-.5)*1.1;
 heat*=smoothstep(0.,.2,base+fl);
 float bed=smoothstep(.07,0.,y)*(base*.8+fl*.5)*(.5+.5*n(vec2(x*30.,T*.7)));
 heat=clamp(max(heat,bed*.7),0.,1.);
 vec3 c=mix(vec3(.5,.04,0.),vec3(1.,.36,.03),smoothstep(.1,.45,heat));
 c=mix(c,vec3(1.,.72,.26),smoothstep(.45,.75,heat));
 c=mix(c,vec3(1.,.94,.75),smoothstep(.85,1.,heat));
 float a=smoothstep(.06,.42,heat)*.97;
 gl_FragColor=vec4(c*a,a);
}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs); if (!v || !f) return;
  const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  GL.gl = gl; GL.uR = gl.getUniformLocation(pr, 'R'); GL.uT = gl.getUniformLocation(pr, 'T'); GL.uF = gl.getUniformLocation(pr, 'F');
}
function drawFire() {
  const gl = GL.gl; if (!gl) return;
  gl.uniform2f(GL.uR, H.fireC.width, H.fireC.height); gl.uniform1f(GL.uT, H.t % 1000); gl.uniform3f(GL.uF, H.flareX, H.flare, 0);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ----- particles ----- */
function spawnEmber(x, y, burst) {
  H.embers.push({ x, y, vx: (Math.random() - .5) * (burst ? 90 : 18), vy: -(burst ? 60 + Math.random() * 140 : 25 + Math.random() * 45), life: 0, max: 1.2 + Math.random() * 2.2, r: .8 + Math.random() * 1.6, ph: Math.random() * 9 });
}
function drawAmbient(dt) {
  const g = H.amb.getContext('2d'), G = H.G; g.clearRect(0, 0, H.W, H.Hh);
  if (Math.random() < dt * (6 + H.flare * 30) && H.embers.length < 120) spawnEmber(G.ox + G.ow * (.25 + Math.random() * .5), G.logY - G.oh * .05, false);
  g.globalCompositeOperation = 'lighter';
  for (let i = H.embers.length - 1; i >= 0; i--) {
    const e = H.embers[i]; e.life += dt; if (e.life > e.max || e.y < G.oy - G.sw * .2) { H.embers.splice(i, 1); continue; }
    e.vx += Math.sin(H.t * 3 + e.ph) * 30 * dt; e.vy -= 8 * dt; e.x += e.vx * dt; e.y += e.vy * dt;
    const k = 1 - e.life / e.max, fl = .6 + .4 * Math.sin(H.t * 20 + e.ph);
    g.fillStyle = `rgba(255,${120 + k * 110 | 0},${40 + k * 60 | 0},${k * fl})`; g.beginPath(); g.arc(e.x, e.y, e.r * (.5 + k * .5), 0, 7); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  // candle flame on the mantel
  if (H.candle) { const c = H.candle, f = Math.sin(H.t * 11) * .6 + Math.sin(H.t * 17.3) * .4; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(c.x, c.y - 7, 0, c.x, c.y - 7, 26); gr.addColorStop(0, 'rgba(255,200,120,.35)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = gr; g.fillRect(c.x - 26, c.y - 33, 52, 52); g.fillStyle = 'rgba(255,220,150,.95)'; g.beginPath(); g.ellipse(c.x + f * .6, c.y - 6, 2.6, 6 + f, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; }
  if (H.frontLog) { const G2 = H.G; g.drawImage(H.frontLog, G2.ox, G2.ob - G2.oh * .3, G2.ow, G2.oh * .3); }
  // smoke / ash / flame particles in scene space
  drawParts(g, dt, 'scene');
  // objects lying in the scene (in the fire or on the hearth)
  const o = H.obj; if (o && (o.state === 'fire' || o.state === 'floor')) drawObj(g, o, o.sx, o.sy, o.sw / o.cv.width, o.rot);
}
function addPart(p) { H.parts.push(Object.assign({ life: 0, vx: 0, vy: 0, space: 'scene' }, p)); }
function drawParts(g, dt, space) {
  for (let i = H.parts.length - 1; i >= 0; i--) {
    const p = H.parts[i]; if (p.space !== space) continue;
    p.life += dt; if (p.life > p.max) { H.parts.splice(i, 1); continue; }
    p.vx += (p.ax || 0) * dt + Math.sin(H.t * 2 + i) * (p.wob || 0) * dt; p.vy += (p.ay || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    const k = p.life / p.max;
    if (p.kind === 'smoke') { const r = p.r * (1 + k * 2.5); const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); gr.addColorStop(0, `rgba(90,82,76,${.28 * (1 - k)})`); gr.addColorStop(1, 'rgba(90,82,76,0)'); g.fillStyle = gr; g.fillRect(p.x - r, p.y - r, r * 2, r * 2); }
    else if (p.kind === 'flame') { g.globalCompositeOperation = 'lighter'; const r = p.r * (1 - k * .6); const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); gr.addColorStop(0, `rgba(255,${200 - k * 120 | 0},90,${.55 * (1 - k)})`); gr.addColorStop(1, 'rgba(255,80,0,0)'); g.fillStyle = gr; g.fillRect(p.x - r, p.y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
    else if (p.kind === 'ash') { g.fillStyle = `rgba(${p.glow ? 255 : 120},${p.glow ? 120 : 112},${p.glow ? 50 : 104},${1 - k})`; g.save(); g.translate(p.x, p.y); g.rotate(H.t * p.spin); g.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); g.restore(); }
  }
}

/* ----- interactive objects ----- */
function drawObj(g, o, x, y, sc, rot) {
  g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(sc, sc);
  const w = o.cv.width, h = o.cv.height;
  if (o.kind === 'page' && !o.torn && o.state === 'held') {
    // stub stays in the binding; the rest is being pulled down and away
    const stub = w * .045, k = o.tear;
    g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 24 / sc; g.shadowOffsetY = 10 / sc;
    g.drawImage(o.cv, 0, 0, stub, h, -w / 2, -h / 2, stub, h);
    g.save(); g.translate(-w / 2 + stub, -h / 2); g.rotate(k * .1); g.translate(k * 8, k * 46);
    g.drawImage(o.cv, stub, 0, w - stub, h, 0, 0, w - stub, h); g.restore();
    g.shadowColor = 'transparent';
    if (k > .02) { // jagged white fibres along the tear
      g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2 / sc; g.beginPath(); const len = h * Math.min(1, k * 1.15);
      for (let yy = 0; yy <= len; yy += 6) { const xx = -w / 2 + stub + ((yy * 7) % 5) - 2 + k * 6 * (yy / h); yy ? g.lineTo(xx, -h / 2 + yy + k * 30 * (yy / h)) : g.moveTo(xx, -h / 2); } g.stroke();
    }
  } else {
    if (o.state === 'held' || o.state === 'fly') { g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 22 / sc; g.shadowOffsetY = 12 / sc; }
    g.drawImage(o.cv, -w / 2, -h / 2);
  }
  g.restore();
}
function holdPos(o) {
  const W = H.W, Hh = H.Hh;
  if (o.kind === 'page') return { x: W / 2, y: Hh - H.sa.bottom - 30 - o.dw * o.cv.height / o.cv.width / 2 };
  if (o.kind === 'book') return { x: W / 2, y: Hh - H.sa.bottom - 40 - o.dw * o.cv.height / o.cv.width / 2 };
  return { x: W / 2, y: Hh - H.sa.bottom - 120 };
}
function drawFx(dt) {
  const g = H.fx.getContext('2d'); g.clearRect(0, 0, H.W, H.Hh);
  const o = H.obj;
  if (o) {
    if (o.state === 'held') {
      if (!o.drag) { const p = holdPos(o); o.x += (p.x - o.x) * Math.min(1, dt * 10); o.y += (p.y - o.y) * Math.min(1, dt * 10); o.rot *= Math.pow(.02, dt); if (!o.torn && o.kind === 'page') o.tear *= Math.pow(.004, dt); }
      drawObj(g, o, o.x, o.y, o.dw / o.cv.width, o.rot);
    } else if (o.state === 'crumple') stepCrumple(g, o, dt);
    else if (o.state === 'fly') stepFly(g, o, dt);
  }
  drawParts(g, dt, 'screen');
}

function setHint(t) { const h = H.ui.querySelector('.hhint'); h.textContent = t || ''; h.style.opacity = t ? 1 : 0; }
function setBar(on) { H.ui.querySelector('.hbar').classList.toggle('off', !on); }
function setPull(on) { H.ui.querySelector('.hpull').hidden = !on; }
function setMeter(t) { const m = H.ui.querySelector('.hmeter'); m.hidden = !t; m.textContent = t || ''; }
function idleUI() { setBar(true); setPull(false); setMeter(''); setHint(''); }

async function startTear() {
  if (H.obj || H.busy) return; H.busy = true;
  try {
    const r = H.hooks.tearPage && await H.hooks.tearPage(); if (!r) return;
    const o = H.obj = { kind: 'page', p: r.p, cv: r.canvas, state: 'held', torn: false, tear: 0, rot: 0, dw: Math.min(H.W * .62, 300), drag: null };
    const hp = holdPos(o); o.x = hp.x; o.y = H.Hh + 300;
    setBar(false); setHint('Pull the page down hard to rip it out');
  } finally { H.busy = false; }
}
async function startBook() {
  if (H.obj || H.busy) return; H.busy = true;
  try {
    const r = H.hooks.bookArt && await H.hooks.bookArt(); if (!r) return;
    const art = await bookArt(r.cover, r.title);
    const o = H.obj = { kind: 'book', cv: art, base: art.getContext('2d').getImageData(0, 0, art.width, art.height), L: r.burn || 0, seed: r.seed || 1, state: 'held', rot: 0, dw: Math.min(H.W * .44, 200), drag: null };
    o.map = burnMap(art.width, art.height, 'edge', o.seed); renderBurn(o, false);
    const hp = holdPos(o); o.x = hp.x; o.y = H.Hh + 300;
    setBar(false); setHint(o.L >= .99 ? 'Not much left of this one. Flick it up into the fire anyway' : 'Flick the book up into the fire');
  } finally { H.busy = false; }
}
async function bookArt(coverSrc, title) {
  let img = null; try { if (coverSrc) img = await loadImg(coverSrc); } catch (e) { }
  const cw = 170, ch = img ? Math.round(cw * clamp(img.height / img.width, 1.1, 1.7)) : 240, d = 14;
  const c = cvs(cw + d, ch + d * .6), g = c.getContext('2d');
  g.fillStyle = '#e8dcc2'; g.beginPath(); g.moveTo(cw, d * .6); g.lineTo(cw + d, 0); g.lineTo(cw + d, ch); g.lineTo(cw, ch + d * .6); g.fill();
  g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = .6; for (let k = 2; k < d; k += 2.2) { g.beginPath(); g.moveTo(cw + k, d * .6 - k * .6); g.lineTo(cw + k, ch + d * .6 - k * .6); g.stroke(); }
  g.fillStyle = '#d8cbb0'; g.beginPath(); g.moveTo(0, d * .6); g.lineTo(d, 0); g.lineTo(cw + d, 0); g.lineTo(cw, d * .6); g.fill();
  if (img) g.drawImage(img, 0, d * .6, cw, ch); else { g.fillStyle = '#5a3420'; g.fillRect(0, d * .6, cw, ch); g.fillStyle = '#e8d2a8'; g.font = '600 16px Georgia,serif'; g.textAlign = 'center'; g.fillText(String(title || '').slice(0, 16), cw / 2, ch / 2); }
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, d * .6, 4, ch);
  return c;
}
function renderBurn(o, live) {
  const g = o.cv.getContext('2d'); const out = o.out || (o.out = g.createImageData(o.cv.width, o.cv.height));
  burnPixels(o.base.data, o.map, o.L, o.kind === 'book' ? 'char' : 'vanish', live, H.t, out.data); g.putImageData(out, 0, 0);
}
function rip(o) {
  o.torn = true; o.tear = 0; Snd.rip(); vib(18);
  // jagged edge where it came out of the binding
  const g = o.cv.getContext('2d'), w = o.cv.width, h = o.cv.height, r = rng(o.p * 31 + 7);
  g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(-1, -1);
  for (let y = 0; y <= h + 6; y += 5) g.lineTo(w * .03 + r() * w * .035, y); g.lineTo(-1, h + 1); g.closePath(); g.fill(); g.restore();
  H.hooks.onTear && H.hooks.onTear(o.p);
  setHint('Flick it into the fire, or tap to crumple it up');
}
function crumple(o) {
  const w = o.cv.width, h = o.cv.height, R = Math.round(Math.min(w, h) * .3), c = cvs(R * 2.3, R * 2.3), g = c.getContext('2d'), r = rng(o.p * 13 + 5), n = 20;
  const cx = c.width / 2, cy = c.height / 2, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rad = R * (.8 + r() * .28); pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]); }
  g.save(); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip();
  g.drawImage(o.cv, w * .1, h * .1, w * .8, h * .8, cx - R * 1.3, cy - R * 1.6, R * 2.6, R * 3.2);
  g.fillStyle = 'rgba(245,240,230,.35)'; g.fillRect(0, 0, c.width, c.height);
  g.lineCap = 'round';
  for (let k = 0; k < 24; k++) { let x = cx + (r() - .5) * R * 2, y = cy + (r() - .5) * R * 2; const pts2 = [[x, y]]; for (let s = 0; s < 3; s++) { x += (r() - .5) * R * .8; y += (r() - .5) * R * .8; pts2.push([x, y]); } for (const [col, off] of [['rgba(0,0,0,.35)', 0], ['rgba(255,255,255,.7)', 1.4]]) { g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); pts2.forEach(([px, py], i) => i ? g.lineTo(px + off, py + off) : g.moveTo(px + off, py + off)); g.stroke(); } }
  for (let k = 0; k < 10; k++) { const a = r() * 7, d2 = r() * R; const x = cx + Math.cos(a) * d2, y = cy + Math.sin(a) * d2; g.fillStyle = `rgba(0,0,0,${.06 + r() * .1})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * R, y + (r() - .5) * R); g.lineTo(x + (r() - .5) * R, y + (r() - .5) * R); g.fill(); }
  const sh = g.createRadialGradient(cx - R * .4, cy - R * .5, R * .1, cx, cy, R * 1.1); sh.addColorStop(0, 'rgba(255,255,255,.15)'); sh.addColorStop(.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.45)');
  g.fillStyle = sh; g.fillRect(0, 0, c.width, c.height); g.restore();
  o.from = o.cv; o.ball = c; o.state = 'crumple'; o.ct = 0; Snd.crumple(); vib(12);
}
function stepCrumple(g, o, dt) {
  o.ct += dt / .5; const k = ease(Math.min(1, o.ct));
  const fw = o.dw, fh = o.dw * o.from.height / o.from.width, bw = o.dw * .6;
  g.save(); g.translate(o.x, o.y); g.rotate(k * 1.2);
  g.globalAlpha = 1 - clamp((k - .55) / .45, 0, 1);
  // squeeze: the page shrinks and pinches toward the middle
  const sx = lerp(fw, bw * .7, k) / fw, sy = lerp(fh, bw * .7, k) / fh; g.scale(sx, sy);
  g.beginPath(); const n = 16;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rect = Math.min(Math.abs(fw / 2 / Math.cos(a)), Math.abs(fh / 2 / Math.sin(a))), rad = rect * (1 - k * .25 * (i % 2)); const x = Math.cos(a) * rad, y = Math.sin(a) * rad; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath(); g.clip(); g.drawImage(o.from, -fw / 2, -fh / 2, fw, fh); g.restore();
  g.save(); g.translate(o.x, o.y); g.rotate(k * 1.2); g.globalAlpha = clamp((k - .4) / .5, 0, 1); const s = bw / o.ball.width * lerp(1.4, 1, k); g.scale(s, s); g.drawImage(o.ball, -o.ball.width / 2, -o.ball.height / 2); g.restore();
  if (o.ct >= 1) { o.kind = 'ball'; o.cv = o.ball; o.dw = bw; o.state = 'held'; o.rot = 1.2; o.from = null; setHint('Flick it into the fire'); }
}
function throwObj(o, vx, vy) {
  const G = H.G, sp = -vy, need = o.kind === 'book' ? 650 : 420;
  const aimS = toScene(o.x + vx * .22, 0).x;
  let where, tx, ty, depth;
  if (sp < need * .5) { where = 'floor'; tx = clamp(aimS, G.ox, G.ox + G.ow); ty = G.floorY; depth = .62; }
  else {
    const inside = aimS > G.ox + G.ow * .14 && aimS < G.ox + G.ow * .86;
    if (inside) { where = 'fire'; tx = aimS; ty = G.logY - (o.kind === 'book' ? G.oh * .12 : G.oh * .03); depth = o.kind === 'book' ? .5 : .45; }
    else { where = 'stone'; tx = clamp(aimS, G.ox - G.sw, G.ox + G.ow + G.sw); ty = G.oy + G.oh * .45; depth = .5; }
  }
  Object.assign(o, { state: 'fly', ft: 0, f0: { x: o.x, y: o.y, rot: o.rot }, where, tsx: tx, tsy: ty, depth, arc: clamp(sp * .16, 30, 200), spin: (vx * .004 + (Math.random() - .5) * 3) * (o.kind === 'book' ? .5 : 1), dur: .62 });
  setHint(''); Snd.tap();
}
function stepFly(g, o, dt) {
  o.ft += dt / o.dur; const k = Math.min(1, o.ft);
  const end = toScreen(o.tsx, o.tsy);
  const x = lerp(o.f0.x, end.x, k), y = lerp(o.f0.y, end.y, k) - o.arc * 4 * k * (1 - k);
  const sc = lerp(1, o.depth * end.s, Math.pow(k, .8));
  o.rot = o.f0.rot + o.spin * k * 2.4;
  let dw = o.dw * sc;
  if (o.kind === 'page') { // paper flutters
    g.save(); g.translate(x, y); g.scale(1, .65 + .35 * Math.cos(H.t * 18)); drawObj(g, o, 0, 0, dw / o.cv.width, o.rot); g.restore();
  } else drawObj(g, o, x, y, dw / o.cv.width, o.rot);
  if (k >= 1) land(o);
}
function land(o) {
  const G = H.G, T = xform();
  o.sx = o.tsx; o.sy = o.tsy; o.sw = o.dw * o.depth; // scene-space width
  if (o.where === 'fire') {
    o.state = 'fire'; o.rot = o.kind === 'book' ? (Math.random() - .5) * .5 : o.rot;
    H.flareX = clamp((o.sx - G.ox) / G.ow, 0, 1);
    for (let i = 0; i < 26; i++) spawnEmber(o.sx + (Math.random() - .5) * o.sw * .6, o.sy, true);
    if (o.kind === 'book') { Snd.thud(1); Snd.whoosh(1.2); o.bt = 0; setHint('Tap the book to pull it out'); setPull(true); vib(25); }
    else { // pages catch from the bottom where they touch the coals
      const w = o.kind === 'ball' ? o.cv.width : Math.round(o.cv.width * .5), h = Math.round(w * o.cv.height / o.cv.width);
      if (o.kind === 'page') { const c = cvs(w, h); c.getContext('2d').drawImage(o.cv, 0, 0, w, h); o.sw *= 1; o.cv = c; }
      o.base = o.cv.getContext('2d').getImageData(0, 0, o.cv.width, o.cv.height);
      o.map = burnMap(o.cv.width, o.cv.height, 'point', (o.p || 1) * 7 + 3, { ix: .3 + Math.random() * .4, iy: .95 }); o.L = 0; o.out = null;
      Snd.whoosh(.8); setHint('');
    }
    Snd.fireLevel(o.kind === 'book' ? .8 : .5);
  } else {
    o.state = 'floor'; o.rot = o.kind === 'book' ? (Math.random() - .5) * .3 : o.rot;
    if (o.where === 'stone') { Snd.thud(o.kind === 'book' ? 1 : .35); o.sy = G.floorY; o.sx = clamp(o.sx, G.ox - G.sw * .6, G.ox + G.ow + G.sw * .6); o.sw = o.dw * .62; }
    else Snd.thud(o.kind === 'book' ? .8 : .25);
    setHint(o.where === 'stone' ? 'Bounced off the stone. Tap it to pick it up' : 'Not hard enough. Tap it to pick it up');
  }
}
function stepScene(dt) {
  const o = H.obj; let target = 0;
  if (o && o.state === 'fire') {
    const G = H.G;
    if (o.kind === 'book') {
      target = .85 + .15 * Math.sin(H.t * 2);
      o.L = Math.min(1, o.L + dt / 16); o.bt += dt;
      if ((o.rt = (o.rt || 0) + dt) > .05) { o.rt = 0; renderBurn(o, true); }
      setMeter(o.L >= 1 ? 'Burnt to a crisp' : `Charred ${Math.round(o.L * 100)}%`);
      if (Math.random() < dt * 30) addPart({ kind: 'flame', x: o.sx + (Math.random() - .5) * o.sw * .8, y: o.sy - o.sw * .3 * Math.random(), vy: -60 - Math.random() * 60, vx: (Math.random() - .5) * 20, r: 10 + Math.random() * 14, max: .6 + Math.random() * .4 });
      if (Math.random() < dt * 3) Snd.tear(.25, .04);
    } else {
      target = .6;
      o.L += dt / (o.kind === 'ball' ? 2.2 : 2.6); renderBurn(o, true);
      if (Math.random() < dt * 22) addPart({ kind: 'flame', x: o.sx + (Math.random() - .5) * o.sw * .6, y: o.sy - Math.random() * o.sw * .3, vy: -70 - Math.random() * 50, vx: (Math.random() - .5) * 20, r: 8 + Math.random() * 10, max: .5 + Math.random() * .3 });
      if (o.L > 1.12) {
        for (let i = 0; i < 14; i++) addPart({ kind: 'ash', x: o.sx + (Math.random() - .5) * o.sw * .5, y: o.sy - Math.random() * 20, vx: (Math.random() - .5) * 30, vy: -30 - Math.random() * 60, ay: 14, r: 1.5 + Math.random() * 2.5, spin: (Math.random() - .5) * 6, max: 1.5 + Math.random() * 1.5, glow: Math.random() < .4 });
        H.hooks.onPageFate && H.hooks.onPageFate(o.p, 'burned');
        H.obj = null; Snd.fireLevel(0); idleUI(); setHint('Gone.'); setTimeout(() => { if (!H.obj) setHint(''); }, 1500);
        H.ui.querySelector('[data-h=tear]').textContent = 'Tear Out Another';
      }
    }
  }
  H.flare += (target - H.flare) * Math.min(1, dt * 3);
}
function pullOut() {
  const o = H.obj; if (!o || o.state !== 'fire' || o.kind !== 'book') return;
  const sp = toScreen(o.sx, o.sy);
  renderBurn(o, false);
  o.state = 'held'; o.x = sp.x; o.y = sp.y; o.rot = 0; o.smoke = 4;
  for (let i = 0; i < 10; i++) addPart({ space: 'screen', kind: 'smoke', x: sp.x + (Math.random() - .5) * 40, y: sp.y, vy: -40 - Math.random() * 30, vx: (Math.random() - .5) * 20, r: 14 + Math.random() * 10, max: 2 + Math.random() });
  Snd.hiss(); Snd.fireLevel(0); setPull(false); setMeter('');
  H.hooks.onBookBurn && H.hooks.onBookBurn(o.L);
  setHint(o.L >= 1 ? 'Burnt to a crisp. Your shelf copy will show it' : `Pulled out, ${Math.round(o.L * 100)}% charred. The damage stays on your copy`);
  setTimeout(() => { if (H.obj === o && o.state === 'held') { setBar(true); setHint(''); } }, 2600);
}

/* ----- pointer ----- */
function hitObj(x, y) {
  const o = H.obj; if (!o) return false;
  if (o.state === 'held') { const w = o.dw, h = o.dw * o.cv.height / o.cv.width; return Math.abs(x - o.x) < w / 2 + 30 && Math.abs(y - o.y) < h / 2 + 30; }
  if (o.state === 'fire' || o.state === 'floor') { const p = toScene(x, y), w = o.sw, h = o.sw * o.cv.height / o.cv.width; return Math.abs(p.x - o.sx) < w / 2 + 34 && Math.abs(p.y - o.sy) < h / 2 + 34; }
  return false;
}
function onDown(e) {
  Snd.unlock();
  const x = e.clientX, y = e.clientY; if (!hitObj(x, y)) return;
  try { H.fx.setPointerCapture(e.pointerId); } catch (er) { }
  const o = H.obj; const ts = (e.timeStamp || performance.now()) / 1000; H.ptr = { id: e.pointerId, x0: x, y0: y, t0: ts, hist: [[x, y, ts]], ox: o.x - x, oy: o.y - y, moved: false };
  if (o.state === 'held') o.drag = true;
}
function onMove(e) {
  const P = H.ptr; if (!P || P.id !== e.pointerId) return;
  const x = e.clientX, y = e.clientY, o = H.obj; if (!o) return;
  P.hist.push([x, y, (e.timeStamp || performance.now()) / 1000]); while (P.hist.length > 2 && P.hist[P.hist.length - 1][2] - P.hist[0][2] > .1) P.hist.shift();
  if (Math.hypot(x - P.x0, y - P.y0) > 8) P.moved = true;
  if (o.state !== 'held') return;
  if (o.kind === 'page' && !o.torn) {
    const prev = o.tear; o.tear = clamp((y - P.y0) / 170, 0, 1.05);
    if (Math.floor(o.tear * 9) > Math.floor(prev * 9) && o.tear > prev) { Snd.tear(.5 + o.tear, .05); vib(4); }
    if (o.tear >= 1) { rip(o); P.ox = o.x - x; P.oy = o.y - y + 30; o.y += 30; }
    return;
  }
  o.x = x + P.ox; o.y = y + P.oy; o.rot = clamp((x - P.x0) * .002, -.4, .4);
}
function onUp(e) {
  const P = H.ptr; if (!P || P.id !== e.pointerId) return; H.ptr = null;
  const o = H.obj; if (!o) return; o.drag = null;
  if (o.state === 'fire') { if (!P.moved) pullOut(); return; }
  if (o.state === 'floor') { if (!P.moved) { const sp = toScreen(o.sx, o.sy); o.x = sp.x; o.y = sp.y; o.state = 'held'; Snd.tap(); setHint(o.kind === 'book' ? 'Flick the book up into the fire' : 'Flick it into the fire'); } return; }
  if (o.state !== 'held') return;
  const h = P.hist, a = h[0], b = h[h.length - 1], dt = Math.max(.016, b[2] - a[2]), vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt;
  if (o.kind === 'page' && !o.torn) { if (!P.moved) setHint('Pull down harder. Rip it out of the binding'); return; }
  if (!P.moved) { if (o.kind === 'page') crumple(o); return; }
  const upT = (e.timeStamp || performance.now()) / 1000;
  if (vy < -300 && upT - b[2] < .15) throwObj(o, vx, vy);
}
function vib(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } }

function onUI(e) {
  const b = e.target.closest('[data-h]'); if (!b) return; Snd.unlock();
  const a = b.dataset.h;
  if (a === 'back') H.hooks.onBack && H.hooks.onBack();
  if (a === 'tear') startTear();
  if (a === 'book') startBook();
  if (a === 'pull') pullOut();
}

/* ----- main loop ----- */
function loop() {
  cancelAnimationFrame(H.raf);
  const step = () => {
    if (!H.active) return;
    const t = now(), dt = Math.min(.05, t - (H.last || t)); H.last = t; H.t += dt;
    H.lean += (H.leanT - H.lean) * Math.min(1, dt * 4.5); if (Math.abs(H.leanT - H.lean) < .001) H.lean = H.leanT;
    const T = xform(); H.wrap.style.transform = `translate(${T.tx}px,${T.ty}px) scale(${T.s})`;
    stepScene(dt); drawFire(); drawAmbient(dt);
    if (H.hearth || H.obj) drawFx(dt);
    const fl = .72 + .14 * Math.sin(H.t * 7.3) + .08 * Math.sin(H.t * 13.1 + 1) + .06 * Math.sin(H.t * 2.1) + H.flare * .35;
    H.glow.style.opacity = fl.toFixed(3); H.reader.style.setProperty('--flick', fl.toFixed(3));
    H.raf = requestAnimationFrame(step);
  };
  H.last = now(); H.raf = requestAnimationFrame(step);
}

const Hearth = {
  mount(reader, hooks) { H.reader = reader; mount(reader, hooks); },
  start(sound) { if (!H.mounted) return; H.active = true; Snd.on = sound !== false; resize(); loop(); if (Snd.ctx && Snd.on) Snd.fireStart(); },
  stop() { H.active = false; cancelAnimationFrame(H.raf); H.raf = 0; Snd.fireStop(); this.leave(true); H.lean = H.leanT = 0; },
  unlock() { Snd.unlock(); if (H.active && Snd.on && Snd.ctx && !Snd.fire) Snd.fireStart(); },
  setSound(on) { Snd.on = on; if (!on) Snd.fireStop(); else if (H.active) { Snd.unlock(); Snd.fireStart(); } },
  enter() { H.hearth = true; H.leanT = 1; idleUI(); H.ui.querySelector('[data-h=tear]').textContent = 'Tear Out a Page'; },
  leave(silent) {
    const o = H.obj;
    if (o) {
      if (o.kind === 'book' && o.state === 'fire') { renderBurn(o, false); H.hooks.onBookBurn && H.hooks.onBookBurn(o.L); Snd.fireLevel(0); }
      if ((o.kind === 'page' || o.kind === 'ball') && o.torn) H.hooks.onPageFate && H.hooks.onPageFate(o.p, o.kind === 'ball' ? 'crumpled' : 'torn');
    }
    H.obj = null; H.hearth = false; H.leanT = 0; H.parts = H.parts.filter(p => p.space === 'scene');
    if (H.fx) H.fx.getContext('2d').clearRect(0, 0, H.W, H.Hh);
  },
  swish() { Snd.swish(); },
  damagedCover, edgeArt, creaseArt,
  get state() { return H; },
};
window.Hearth = Hearth;
})();
