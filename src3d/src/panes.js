// The window at Home can be broken (v60). The glass is one painted picture made of leaded panes (nook.js draws it and
// tells us each pane's outline); breaking one cuts a jagged hole in the picture, and there's a snowy evening behind it.
// Something thrown hard enough takes the lead with it and goes right out. Cornelius puts it back (`mend`). In metres.
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a = -1, b = 1) => a + Math.random() * (b - a);
const far2 = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], t = clamp(((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1), 0, 1); return Math.hypot(a[0] + x * t - p[0], a[1] + y * t - p[1]); };
const inside = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const away = (p, P) => { if (inside(p, P)) return 0; let d = 1e9; for (let i = 0; i < P.length; i++) d = Math.min(d, far2(p, P[i], P[(i + 1) % P.length])); return d; };

// a cold, clear evening: low sun behind the hills, firs, one lit cottage, and snow coming down at different distances
const SNOW = `varying vec3 vP; varying vec3 vC; uniform float t; 
float h1(float n){ n = fract(n * .1031); n *= n + 33.33; n *= n + n; return fract(n); }
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ns(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h1(i), h1(i + 1.), f); }
vec2 at(float d){ vec3 r = vP - vC; return vP.xy + r.xy / -r.z * d; }
float fir(vec2 p, float cell, float seed, float tall){ float i = floor(p.x / cell), a = 0.; for (float k = -1.; k <= 1.; k++) { float n = i + k, r = h1(n + seed), H = tall * (.55 + .6 * r), x = p.x - (n + .5 + (r - .5) * .7) * cell, y = (p.y) / H; if (y > 1. || y < 0.) continue; float w = (1. - y) * H * .23, s = fract(y * 6.5); w *= .62 + .5 * (1. - s); a = max(a, smoothstep(.03, -.03, abs(x) - w)); } return a; }
void main(){
  vec2 s = at(60.); float y = (s.y - 1.) / 26.; 
  vec3 c = mix(vec3(.97,.70,.47), vec3(.80,.55,.56), smoothstep(0., .22, y)); c = mix(c, vec3(.42,.42,.62), smoothstep(.15, .5, y)); c = mix(c, vec3(.17,.21,.40), smoothstep(.42, 1.1, y));
  vec2 g = s - vec2(-5., 5.5); c += vec3(.55,.34,.14) * exp(-dot(g, g) * .02); c += vec3(.5,.4,.25) * exp(-dot(g, g) * .5);
  vec2 q = at(45.); float hh = 3.2 + 3.4 * ns(q.x * .11 + 4.) + .7 * ns(q.x * .45); float m = smoothstep(.12, -.12, q.y - hh); c = mix(c, mix(vec3(.55,.53,.68), vec3(.78,.62,.62), smoothstep(hh - 3., hh, q.y)), m);
  q = at(24.); float gl = .55 + .5 * ns(q.x * .16 + 9.); float f = fir(q - vec2(0., gl), 1.25, 11., 5.2); c = mix(c, vec3(.22,.26,.37) + .10 * smoothstep(0., 4., q.y), f); c = mix(c, vec3(.60,.62,.78), smoothstep(.06, -.06, q.y - gl));
  // the cottage
  vec2 k = q - vec2(1.7, gl - .1); float wall = step(abs(k.x), .95) * step(0., k.y) * step(k.y, 1.05), roof = step(0., k.y - .95) * smoothstep(.04, -.04, k.y - 1.95 + abs(k.x) * .8); c = mix(c, vec3(.17,.13,.15), wall); c = mix(c, vec3(.80,.81,.92), roof);
  float win = step(abs(abs(k.x) - .42), .17) * step(abs(k.y - .52), .19); c = mix(c, vec3(1.,.78,.36), win); c += vec3(.5,.28,.08) * exp(-dot(k - vec2(0., .5), k - vec2(0., .5)) * .9) * (1. - wall);
  q = at(9.); gl = -.25 + .5 * ns(q.x * .3 + 2.); f = fir(q - vec2(.2, gl), 3.1, 47., 5.0); float cap = fir(q - vec2(.2, gl + .1), 3.1, 47., 5.0); c = mix(c, vec3(.72,.76,.90), f); c = mix(c, vec3(.09,.14,.19), min(f, cap)); c = mix(c, mix(vec3(.62,.67,.86), vec3(.90,.88,.94), smoothstep(gl - .9, gl, q.y)), smoothstep(.04, -.04, q.y - gl));
  for (float i = 0.; i < 4.; i++) { float d = .5 + i * i * 1.5, z = .34 + i * .2; vec2 p = at(d); p.y += t * (.55 + .1 * i); p.x += sin(t * .5 + i * 2. + p.y * .8) * .16 + t * .07; vec2 id = floor(p / z), u = (fract(p / z) - .5) * z; float r = h2(id + i * 17.); vec2 o = (vec2(h2(id + 3.1), h2(id + 7.7)) - .5) * z * .7; float R = (.011 + .012 * r) * (1. + i * .55); c = mix(c, vec3(.98,.98,1.), smoothstep(R, R * .35, length(u - o)) * step(r, .62) * .9); }
  gl_FragColor = vec4(c, 1.);
}`;

// N: {G, glass, WW, WH, WY, Z}, draw() -> {canvas, panes: [{pts, col, clip}], lead(ctx), sheet (the texture)}
export function createWindow(N, draw, o = {}) {
  const { G, glass, WW, WH, WY } = N, Z = N.Z; let pic = draw(); const w = pic.canvas.width, h = pic.canvas.height, K = w / WW, broken = new Set(), holes = []; let whole = null;
  const px = (x, y) => [(x / WW + .5) * w, (1 - (y - WY) / WH) * h];
  const out = new THREE.Mesh(glass.geometry, new THREE.ShaderMaterial({ uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 vP; varying vec3 vC; void main(){ vP = (vec4(position, 1.)).xyz + vec3(0., ' + (WY + WH / 2).toFixed(4) + ', 0.); vC = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz + vec3(0., ' + (WY + WH / 2).toFixed(4) + ', 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: SNOW }));
  out.position.set(0, WY + WH / 2, Z - .011); out.visible = false; G.add(out);
  // bits of glass on their way down, and a little snow finding its way in
  const tri = [3, 4, 3].map((n, i) => { const s = new THREE.Shape(); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + i, r = k % 2 ? .75 : 1.1; s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ShapeGeometry(s); }), cols = new Map(), bits = [];
  const matOf = c => { if (!cols.has(c)) cols.set(c, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .15, side: THREE.DoubleSide, transparent: true, opacity: .85 })); return cols.get(c); };
  const nF = 34, fa = new Float32Array(nF * 3).fill(-9), fv = Array.from({ length: nF }, () => ({ t: rnd(0, 6), l: 0 })), fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fa, 3)); const drift = new THREE.Points(fg, new THREE.PointsMaterial({ map: o.dot, color: 0xffffff, size: .035 * (o.scale || 1), transparent: true, opacity: .9, depthWrite: false })); drift.frustumCulled = false; drift.visible = false; G.add(drift);

  // cutting it out of the picture. The break never runs quite along the lead: a few teeth of glass are left standing
  const cut = (pts, X, Y, seed) => { const g = pic.canvas.getContext('2d'); let q = seed * 7919 + 13; const r = () => (q = q * 16807 % 2147483647) / 2147483647; g.beginPath(); let first = true; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 17)); for (let k = 0; k < n; k++) { const t = (k + r() * .6) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, d = Math.hypot(X - x, Y - y) || 1, e = 4 + (r() < .3 ? r() * Math.min(26, d * .4) : r() * 5); g[first ? 'moveTo' : 'lineTo'](x + (X - x) / d * e, y + (Y - y) / d * e); first = false; } } g.closePath(); g.fill(); };
  function paint(list, hs) {
    const g = pic.canvas.getContext('2d'); g.save(); g.globalCompositeOperation = 'destination-out'; for (const i of list) { const p = pic.panes[i]; g.save(); if (p.clip) p.clip(g); cut(p.pts, p.X, p.Y, i + 1); g.restore(); } g.restore(); if (list.length) { pic.lead(g, list); hs = holes; }
    g.save(); g.globalCompositeOperation = 'destination-out'; hs.forEach(([x, y, r], k) => { const [X, Y] = px(x, y), n = 22, P = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, e = r * K * (1 + .16 * Math.sin(i * 2.7 + x * 40)); return [X + Math.cos(a) * e, Y + Math.sin(a) * e * 1.05]; }); cut(P, X, Y, 90 + k); }); g.restore();
    pic.sheet.needsUpdate = true; out.visible = drift.visible = !!(broken.size || holes.length);
  }
  const near = (x, y, r) => { const p = px(x, y), L = []; pic.panes.forEach((q, i) => { const d = away(p, q.pts); if (d > r * K) return; if (q.clip && d === 0 && q.out(...p)) return; L.push([i, d]); }); return L; };
  const W = {
    inside(x, y, m = 0) { const R = WW / 2 - m, top = WY + WH - WW / 2; return y > WY + m && (y < top ? Math.abs(x) < R : Math.hypot(x, y - top) < R); },
    // is there nothing in the way of something this big?
    open(x, y, r) { return holes.some(q => Math.hypot(q[0] - x, q[1] - y) < Math.max(.02, q[2] - r * .5)); },
    // breaks whatever is within r of the spot; `through` takes the lead out too. Returns how many panes went
    hit(x, y, r, through) {
      const p = px(x, y), L = near(x, y, r).filter(([i]) => !broken.has(i)); let list = L.map(q => q[0]); if (list.length > 26) list = L.sort((a, b) => a[1] - b[1]).slice(0, 26).map(q => q[0]); for (const i of list) broken.add(i); const hs = []; if (through && !W.open(x, y, through)) { const q = [+x.toFixed(3), +y.toFixed(3), +through.toFixed(3)]; holes.push(q); hs.push(q); if (holes.length > 40) holes.shift(); }
      if (!list.length && !hs.length) return 0; paint(list, hs);
      for (const i of list) { const q = pic.panes[i], n = list.length > 10 ? 3 : 5; for (let k = 0; k < n && bits.length < 90; k++) { const m = new THREE.Mesh(tri[k % 3], matOf(q.col)); m.scale.setScalar(rnd(.014, .036)); m.position.set((q.X / w - .5) * WW + rnd() * .05, WY + (1 - q.Y / h) * WH + rnd() * .05, Z + .03); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); G.add(m); bits.push({ m, v: new THREE.Vector3(rnd() * .7 + (m.position.x - x) * 1.5, rnd(-.2, 1.1), rnd(.25, 1.7)), w: new THREE.Vector3(rnd() * 9, rnd() * 9, rnd() * 9), rest: false }); } }
      return list.length;
    },
    count: () => broken.size + (broken.size ? 0 : holes.length),
    state: () => broken.size || holes.length ? { p: [...broken], h: holes.map(q => [...q]) } : null,
    load(s) { if (!s) return; for (const i of s.p || []) if (pic.panes[i]) broken.add(i); holes.push(...(s.h || [])); paint([...broken], holes); },
    // a bit at a time, nearest the spot he's working on first. Call `ready` once before, as it paints a whole window to copy from
    ready() { const keep = [...broken], hs = holes.map(q => [...q]); pic = draw(); whole = document.createElement('canvas'); whole.width = w; whole.height = h; whole.getContext('2d').drawImage(pic.canvas, 0, 0); if (keep.length || hs.length) paint(keep, hs); },
    heal(n, x, y) {
      if (!whole) return; const g = pic.canvas.getContext('2d'), p = px(x, y), L = [...broken].sort((a, b) => Math.hypot(pic.panes[a].X - p[0], pic.panes[a].Y - p[1]) - Math.hypot(pic.panes[b].X - p[0], pic.panes[b].Y - p[1])).slice(0, n); for (const i of L) { const q = pic.panes[i]; broken.delete(i); g.save(); if (q.clip) q.clip(g); g.beginPath(); q.pts.forEach((v, k) => g[k ? 'lineTo' : 'moveTo'](v[0], v[1])); g.closePath(); g.lineJoin = 'round'; g.clip(); g.drawImage(whole, 0, 0); g.restore(); }
      if (holes.length) { holes.sort((a, b) => Math.hypot(b[0] - x, b[1] - y) - Math.hypot(a[0] - x, a[1] - y)); const [hx, hy, r] = holes.pop(), [X, Y] = px(hx, hy); g.save(); g.beginPath(); g.arc(X, Y, r * K * 1.25, 0, 7); g.clip(); g.drawImage(whole, 0, 0); g.restore(); const back = [...broken].filter(i => away([X, Y], pic.panes[i].pts) < r * K * 1.3); if (back.length) paint(back, holes); }
      pic.sheet.needsUpdate = true; return L.length;
    },
    // where the damage is, from side to side
    middle() { const L = [...[...broken].map(i => (pic.panes[i].X / w - .5) * WW), ...holes.map(q => q[0])]; return L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0; },
    mend() { whole = null; broken.clear(); holes.length = 0; pic = draw(); out.visible = drift.visible = false; for (const b of bits) b.m.removeFromParent(); bits.length = 0; return pic; },
    tick(t, dt) {
      let on = false; if (out.visible) { out.material.uniforms.t.value = t % 2000;
        // a few flakes blow in through the holes, float over the seat and melt
        for (let i = 0; i < nF; i++) { const f = fv[i]; f.t -= dt; if (f.t < 0) { const q = holes.length && Math.random() < .5 ? holes[Math.random() * holes.length | 0] : null, L = [...broken], p = q || !L.length ? null : pic.panes[L[Math.random() * L.length | 0]]; if (q || p) { fa[i * 3] = q ? q[0] : (p.X / w - .5) * WW; fa[i * 3 + 1] = q ? q[1] : WY + (1 - p.Y / h) * WH; fa[i * 3 + 2] = Z + .02; } f.t = f.l = rnd(3, 6); f.x = rnd() * .16; f.z = rnd(.12, .5); } fa[i * 3] += (f.x + Math.sin(t * 1.3 + i) * .08) * dt; fa[i * 3 + 1] -= (.2 + (i % 5) * .035) * dt; fa[i * 3 + 2] += f.z * dt * Math.min(1, f.t / f.l + .2); if (fa[i * 3 + 1] < .1) f.t = 0; } fg.attributes.position.needsUpdate = true; }
      for (const b of bits) { if (b.rest) continue; on = true; b.v.y -= 6.5 * dt; const p = b.m.position; p.addScaledVector(b.v, dt); b.m.rotation.x += b.w.x * dt; b.m.rotation.y += b.w.y * dt; const fl = p.z < -.2 && Math.abs(p.x) < 1.15 ? .95 : p.z < .13 && Math.abs(p.x) < 1.22 ? .69 : .016; if (p.y < fl) { p.y = fl; if (Math.abs(b.v.y) < .9) { b.rest = true; b.m.rotation.set(-Math.PI / 2, 0, b.m.rotation.z); } else { b.v.y *= -.25; b.v.x *= .6; b.v.z *= .6; b.w.multiplyScalar(.4); } } }
      return on;
    },
  };
  return W;
}
