// Growing things and skies, shared by the garden and the park.
// - Foliage is made of small sprays of leaves (instanced cards that always face you), lit as if they were one soft
//   round mass. That reads as a real tree, and a whole park of them is a single draw call.
// - The clouds come from one small tiling noise picture instead of being worked out per pixel: it's cheaper, and it
//   looks the same on a phone (sums like sin(x)*43758 fall apart at a phone's lower shader precision).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

/* ---------------- noise ---------------- */
let _noise = null;
// r, g: two soft cloudy fields; b: billows (rounded bumps with creases); a is left alone. Tiles in both directions.
export function noiseMap() {
  if (_noise) return _noise;
  const N = 256, out = new Uint8Array(N * N * 4);
  const field = (seed, per, oct, billow) => {
    const f = new Float32Array(N * N); let lo = 9, hi = -9;
    for (let o = 0, p = per, a = 1; o < oct; o++, p *= 2, a *= .5) {
      const r = rng(seed + o * 31), gx = new Float32Array(p * p), gy = new Float32Array(p * p);
      for (let i = 0; i < p * p; i++) { const t = r() * PI * 2; gx[i] = Math.cos(t); gy[i] = Math.sin(t); }
      const s = p / N;
      for (let y = 0; y < N; y++) {
        const v = y * s, j = v | 0, fy = v - j, wy = fy * fy * fy * (fy * (fy * 6 - 15) + 10), j0 = j % p * p, j1 = (j + 1) % p * p;
        for (let x = 0; x < N; x++) {
          const u = x * s, i = u | 0, fx = u - i, wx = fx * fx * fx * (fx * (fx * 6 - 15) + 10), i0 = i % p, i1 = (i + 1) % p;
          const a0 = gx[j0 + i0] * fx + gy[j0 + i0] * fy, b0 = gx[j0 + i1] * (fx - 1) + gy[j0 + i1] * fy, c0 = gx[j1 + i0] * fx + gy[j1 + i0] * (fy - 1), d0 = gx[j1 + i1] * (fx - 1) + gy[j1 + i1] * (fy - 1);
          const n = (a0 + (b0 - a0) * wx) * (1 - wy) + (c0 + (d0 - c0) * wx) * wy;
          f[y * N + x] += a * (billow ? 1 - Math.abs(n) * 2.6 : n);
        }
      }
    }
    for (const v of f) { if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < f.length; i++) f[i] = (f[i] - lo) / (hi - lo);
    return f;
  };
  const A = field(3, 4, 5), B = field(77, 5, 5), C = field(151, 6, 4, true);
  for (let i = 0; i < N * N; i++) { out[i * 4] = A[i] * 255; out[i * 4 + 1] = B[i] * 255; out[i * 4 + 2] = C[i] * 255; out[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(out, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return _noise = t;
}

// A soft round glow. Worked out number by number, not drawn on a canvas: iPhones slip a little noise into canvas
// pictures, and in something this faint, blown up this big, it shows as red and green dots.
// stops: [distance from the middle 0..1, r, g, b, opacity 0..1]
export function glowMap(stops, N = 128) {
  const d = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = Math.min(1, Math.hypot(x + .5 - N / 2, y + .5 - N / 2) / (N / 2)); let i = 1; while (i < stops.length - 1 && stops[i][0] < q) i++; const a = stops[i - 1], b = stops[i], k = Math.max(0, Math.min(1, (q - a[0]) / (b[0] - a[0]))), o = (y * N + x) * 4; for (let c = 0; c < 3; c++) d[o + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * k; d[o + 3] = 255 * (a[4] + (b[4] - a[4]) * k); }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

/* ---------------- leaves ---------------- */
// Four sprays per picture. Red is how light the leaf is, green is where there is a leaf at all.
const _atlas = {};
export function leafAtlas(kind) {
  if (_atlas[kind]) return _atlas[kind];
  const N = 512, H = N / 2, c = cv(N, N), g = c.getContext('2d'), r = rng(kind.length * 97 + 5);
  g.fillStyle = 'rgb(110,0,0)'; g.fillRect(0, 0, N, N);
  const col = l => `rgb(${Math.max(20, Math.min(255, l | 0))},255,0)`;
  const leaf = (x, y, a, len, w, l) => { // a pointed oval, one half a little lighter than the other
    g.save(); g.translate(x, y); g.rotate(a);
    for (const s of [-1, 1]) { g.fillStyle = col(l + s * 12); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * .42, s * w, len, 0); g.lineTo(0, 0); g.fill(); }
    g.restore();
  };
  const maple = (x, y, a, R, l) => { // five long fingers
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col(l); g.beginPath();
    const tips = [-2.1, -1.1, 0, 1.1, 2.1]; g.moveTo(-R * .15, 0);
    tips.forEach((t, i) => { const L = R * (1 - Math.abs(t) * .22), b = t + .5; g.quadraticCurveTo(Math.cos(t - .3) * L * .45, Math.sin(t - .3) * L * .45, Math.cos(t) * L, Math.sin(t) * L); g.quadraticCurveTo(Math.cos(t + .3) * L * .45, Math.sin(t + .3) * L * .45, Math.cos(b) * R * .22, Math.sin(b) * R * .22); });
    g.closePath(); g.fill(); g.restore();
  };
  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * H, oy = (q >> 1) * H; g.save(); g.beginPath(); g.rect(ox + 3, oy + 3, H - 6, H - 6); g.clip(); g.translate(ox + H / 2, oy + H / 2);
    const M = H * .43;
    if (kind === 'broad') {
      for (let i = 0; i < 95; i++) { const k = i / 95, a = r() * PI * 2, d = Math.pow(r(), .62) * M * .86, sz = 20 + r() * 15; leaf(Math.cos(a) * d - Math.cos(a) * sz * .4, Math.sin(a) * d - Math.sin(a) * sz * .4, a + (r() - .5) * 1.7, sz, sz * .46, 62 + k * 105 + r() * 50); }
    } else if (kind === 'fine') { // tiny clipped leaves: azalea, box, hedges
      for (let i = 0; i < 330; i++) { const k = i / 330, a = r() * PI * 2, d = Math.pow(r(), .55) * M * .93, sz = 9 + r() * 9; leaf(Math.cos(a) * d, Math.sin(a) * d, a + (r() - .5) * 2.4, sz, sz * .5, 55 + k * 100 + r() * 60); }
    } else if (kind === 'needle') { // tufts of pine needles, all reaching up and out
      g.lineCap = 'round';
      for (let i = 0; i < 26; i++) {
        const k = i / 26, x = (r() - .5) * M * 1.5, y = M * (.55 - k * .55) + (r() - .5) * M * .5;
        for (let j = 0; j < 30; j++) { const a = -PI / 2 + (r() - .5) * 2.7, L = 26 + r() * 26; g.strokeStyle = col(50 + k * 85 + r() * 75); g.lineWidth = 1.7 + r() * 1.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * .5, y + Math.sin(a) * L * .55, x + Math.cos(a) * L, y + Math.sin(a) * L * .9); g.stroke(); }
      }
    } else if (kind === 'bamboo') { // long narrow leaves, hanging in fans
      for (let i = 0; i < 30; i++) { const k = i / 30, a = r() * PI * 2, d = Math.pow(r(), .6) * M * .72, x = Math.cos(a) * d, y = Math.sin(a) * d - M * .25; for (let j = 0; j < 3; j++) leaf(x, y, PI / 2 + (j - 1) * .55 + (r() - .5) * .9, 46 + r() * 26, 6.5, 60 + k * 95 + r() * 50); }
    } else { for (let i = 0; i < 60; i++) { const k = i / 60, a = r() * PI * 2, d = Math.pow(r(), .6) * M * .84; maple(Math.cos(a) * d, Math.sin(a) * d * .8, r() * 7, 19 + r() * 13, 75 + k * 95 + r() * 50); } }
    g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return _atlas[kind] = t;
}

// Collects sprays of leaves, then turns them all into one mesh.
export class Foliage {
  constructor(kind) { this.kind = kind; this.items = []; }
  // a rounded mass of leaves. dens: how many sprays; size: how big each is; col: its colour; flat: 0 sphere … 1 only the top half
  mass(c, rx, ry, rz, o) {
    const r = rng(o.seed || 1), n = o.n, K = new THREE.Color(o.col), hsl = {}; K.getHSL(hsl);
    for (let i = 0; i < n; i++) {
      // spread evenly over the ball, a few tucked further in so you can't see through it
      let y = 1 - 2 * (i + .5) / n; if (o.flat) y = Math.max(y, -1 + o.flat + (r() - .5) * .3); const a = i * 2.39996 + r() * .5, s = Math.sqrt(Math.max(0, 1 - y * y)), dx = Math.cos(a) * s, dz = Math.sin(a) * s;
      const wob = 1 + (o.lump == null ? .12 : o.lump) * (Math.sin(dx * 5 + (o.seed || 1)) * Math.sin(y * 4.3 + 1.3) + Math.sin(dz * 6 + (o.seed || 1) * 2) * .7), d = (r() < .22 ? .45 + r() * .35 : .86 + r() * .16) * wob;
      const nx = dx / rx, ny = y / ry, nz = dz / rz, L = Math.hypot(nx, ny, nz) || 1;
      const q = new THREE.Color().setHSL(hsl.h + (r() - .5) * (o.hue || .035), hsl.s * (.9 + r() * .2), hsl.l * (.84 + r() * .32));
      this.items.push({ x: c.x + dx * rx * d, y: c.y + y * ry * d, z: c.z + dz * rz * d, nx: nx / L, ny: ny / L, nz: nz / L, s: o.size * (.75 + r() * .5), rot: this.kind === 'needle' || this.kind === 'bamboo' ? (r() - .5) * .8 : r() * PI * 2, cell: r() * 4 | 0, ao: Math.min(1, (.42 + .58 * d) * (.62 + .38 * (y * .5 + .5))), sw: o.sway == null ? 1 : o.sway, c: q });
    }
    return this;
  }
  build(U, o = {}) {
    const it = this.items.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)), n = it.length;   // nearest first: what's hidden behind costs nothing
    const g = new THREE.InstancedBufferGeometry(); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.instanceCount = n;
    const P = new Float32Array(n * 4), Q = new Float32Array(n * 4), C = new Float32Array(n * 4);
    it.forEach((e, i) => { P.set([e.x, e.y, e.z, e.s], i * 4); Q.set([e.nx, e.ny, e.nz, e.rot], i * 4); C.set([e.c.r, e.c.g, e.c.b, e.cell + .5 * e.ao], i * 4); });
    const S = new Float32Array(it.map(e => e.sw));
    g.setAttribute('p', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('q', new THREE.InstancedBufferAttribute(Q, 4)); g.setAttribute('c', new THREE.InstancedBufferAttribute(C, 4)); g.setAttribute('sw', new THREE.InstancedBufferAttribute(S, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { MAP: { value: leafAtlas(this.kind) }, T: U.T, SUN: { value: U.sun }, SUNC: { value: U.sunC }, SKYC: { value: U.skyC }, GNDC: { value: U.gndC }, LP: { value: U.lamp || new THREE.Vector4(0, -99, 0, 1) }, LC: { value: U.lampC || new THREE.Vector3() }, THRU: U.thru || { value: 0 }, WET: { value: o.wet || 0 }, THICK: { value: this.kind === 'bamboo' ? .1 : .28 }, WIND: { value: o.wind == null ? 1 : o.wind } }),
      fog: true, alphaToCoverage: true,
      // soft leaf edges through multisampling, but the picture itself stays opaque (or the page behind would shine through)
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: `attribute vec4 p,q,c;attribute float sw;uniform float T,WIND,THRU;uniform vec3 SUN,SUNC,SKYC,GNDC,LC;uniform vec4 LP;varying vec2 vU;varying vec3 vL;varying vec3 vC;varying float vG;
#include <fog_pars_vertex>
void main(){float cell=floor(c.w),ao=fract(c.w)*2.;vec3 w=(modelMatrix*vec4(p.xyz,1.)).xyz;
 float g=sin(T*.9+w.x*.7+w.z*.5)+.5*sin(T*2.1+w.x*1.9+w.y);w.x+=g*.014*sw*WIND;w.y+=g*.006*sw*WIND;
 float a=q.w+.09*sin(T*1.7+w.x*3.+w.z*2.)*sw*WIND;vec2 k=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
 vec4 mvPosition=viewMatrix*vec4(w,1.);mvPosition.xy+=k*p.w;gl_Position=projectionMatrix*mvPosition;
 vU=(vec2(mod(cell,2.),floor(cell*.5))+(position.xy*.5+.5)*.976+.012)*.5;
 vec3 n=normalize(q.xyz+vec3(0.,.15,0.));float d=dot(n,SUN),nl=clamp(d*.72+.28,0.,1.);
 vL=SUNC*nl*mix(.35,1.,ao)+mix(GNDC,SKYC,n.y*.5+.5)*ao;
 vec3 lv=LP.xyz-w;float ld=length(lv);vL+=LC*max(0.,dot(n,lv/ld)*.6+.4)/(1.+ld*ld*LP.w);
 vL+=SUNC*THRU*pow(max(dot(normalize(w-cameraPosition),SUN),0.),4.)*(1.-.4*ao);   // a low sun behind the leaves lights them up
 vC=c.rgb;vG=max(0.,d)*ao;
 #include <fog_vertex>
}`,
      fragmentShader: `uniform sampler2D MAP;uniform float WET,THICK;varying vec2 vU;varying vec3 vL;varying vec3 vC;varying float vG;
#include <common>
#include <fog_pars_fragment>
void main(){vec4 t=texture2D(MAP,vU);
 // far away, small leaves blur into nothing: thicken them so a distant tree stays as full as a near one
 vec2 dx=dFdx(vU*512.),dy=dFdy(vU*512.);float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
 float a=t.g*(1.+lod*THICK);a=clamp((a-.5)/max(fwidth(a),.001)+.5,0.,1.);if(a<.08)discard;
 float l=t.r;vec3 col=vC*(.35+1.5*l)*vL;col+=vC*vec3(1.1,1.,.4)*smoothstep(.55,.95,l)*vG*.35;col+=WET*vL*smoothstep(.62,.95,l)*.09;
 gl_FragColor=vec4(col,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`,
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = o.order || 0; return mesh;
  }
}

/* ---------------- wood ---------------- */
export function barkMaps(dark = false) {
  const W = 256, H = 512, c = cv(W, H), b = cv(W, H), g = c.getContext('2d'), k = b.getContext('2d'), r = rng(dark ? 9 : 8);
  g.fillStyle = dark ? '#3a3029' : '#7b6a58'; g.fillRect(0, 0, W, H); k.fillStyle = '#9a9a9a'; k.fillRect(0, 0, W, H);
  // long plates of bark with dark cracks between them, wandering as they go up
  for (let i = 0; i < 46; i++) {
    let x = r() * W, y = -20; const w = 1.5 + r() * 3.5;
    for (const [q, col, lw] of [[g, `rgba(${dark ? '16,12,10' : '42,32,24'},${.35 + r() * .4})`, w], [k, 'rgba(0,0,0,.6)', w * 1.2]]) { const s = rng(i + 50); let xx = x, yy = y; for (const ox of [0, W, -W]) { xx = x + ox; yy = y; q.strokeStyle = col; q.lineWidth = lw; q.beginPath(); q.moveTo(xx, yy); while (yy < H + 20) { xx += (s() - .5) * 16; yy += 14 + s() * 22; q.lineTo(xx, yy); } q.stroke(); } }
  }
  for (let i = 0; i < 2600; i++) { const l = r(); g.fillStyle = l < .5 ? `rgba(20,14,10,${.08 + r() * .14})` : `rgba(${dark ? '110,104,92' : '190,176,150'},${.06 + r() * .14})`; g.fillRect(r() * W, r() * H, 1 + r() * 3, 3 + r() * 16); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(110,130,80,${.05 + r() * .1})`; g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 18, 10 + r() * 30, 0, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c), u = new THREE.CanvasTexture(b); t.colorSpace = THREE.SRGBColorSpace; for (const e of [t, u]) { e.wrapS = e.wrapT = THREE.RepeatWrapping; e.anisotropy = 4; }
  return { map: t, bumpMap: u };
}
// a limb: a curved tube that gets thinner toward its end, flaring at the foot if you ask it to
export function limb(pts, r0, r1, seg = 10, sides = 8, flare = 0) {
  const cu = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(cu, seg, 1, sides), p = g.attributes.position, uv = g.attributes.uv, len = cu.getLength(), v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, c = cu.getPointAt(t), f = flare * Math.exp(-t * len * 7), rad = r0 + (r1 - r0) * Math.pow(t, .8);
    for (let j = 0; j <= sides; j++) { const k = i * (sides + 1) + j, a = j / sides * PI * 2, lob = 1 + f * (1 + .45 * Math.sin(a * 5 + 1)); v.fromBufferAttribute(p, k).sub(c).multiplyScalar(rad * lob * (1 + .05 * Math.sin(a * 3 + t * 9))).add(c); p.setXYZ(k, v.x, v.y, v.z); uv.setXY(k, j / sides * 2, t * len * .8); }
  }
  g.computeVertexNormals(); return g;
}
export function mergeAll(list) { const g = mergeGeometries(list.map(e => { const q = e.index ? e.toNonIndexed() : e; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) q.deleteAttribute(k); return q; }), false); for (const e of list) e.dispose(); return g; }
export function placed(g, x, y, z, ry = 0, s = 1) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), typeof s === 'number' ? new THREE.Vector3(s, s, s) : s); return g.applyMatrix4(m); }
