// What Home, the Library and Hoops are built from (v48): smooth walnut, oak floorboards, painted plaster and simple
// panelling, so the three look like rooms in the same house.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeAll, rng, noiseMap } from './foliage.js';

export const GREEN = 0x3c5247, WALNUT = 0x8c6f53, OAK = 0xc39a6b, CREAM = 0xefe6d2, BRASS = 0xc9a25a;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function tex(d, w, h) {
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
// smooth noise that repeats every (px, py) cells
function lattice(px, py, seed) {
  const r = rng(seed), g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r();
  return (x, y) => { const x0 = Math.floor(x), y0 = Math.floor(y); let a = x - x0, b = y - y0; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const X = (x0 % px + px) % px, Y = (y0 % py + py) % py, X1 = (X + 1) % px, Y1 = (Y + 1) % py;
    return (g[Y * px + X] * (1 - a) + g[Y * px + X1] * a) * (1 - b) + (g[Y1 * px + X] * (1 - a) + g[Y1 * px + X1] * a) * b; };
}
// long, quiet grain running along x; nearly white, so a material's colour decides what wood it is
function grainAt(seed) {
  const warp = lattice(3, 5, seed), broad = lattice(2, 14, seed + 1), fine = lattice(6, 128, seed + 2), pore = lattice(20, 256, seed + 3);
  return (u, v) => {
    const y = v * 14 + (warp(u * 3, v * 5) - .5) * 2.4, ring = .5 + .5 * Math.sin(y * 6.283 * 1);
    return clamp(1 - .15 * ring * broad(u * 2, v * 14) - .13 * fine(u * 6, v * 128) - .12 * Math.pow(pore(u * 20, v * 256), 3) - .1 * broad(u * 2 + .7, v * 14 + 5), 0, 1);
  };
}
let _grain, _boards;
const put = (d, i, k, tone) => { d[i] = 255 * clamp(k * tone + .02, 0, 1); d[i + 1] = 255 * clamp(Math.pow(k, 1.35) * tone, 0, 1); d[i + 2] = 255 * clamp(Math.pow(k, 1.75) * tone, 0, 1); d[i + 3] = 255; };
export function grain() {
  if (_grain) return _grain; const N = 512, d = new Uint8Array(N * N * 4), f = grainAt(11);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) put(d, (y * N + x) * 4, f(x / N, y / N), 1);
  return (_grain = tex(d, N, N));
}
// eight floorboards, each its own piece of oak, staggered, with a hairline between them
export function boards() {
  if (_boards) return _boards; const N = 512, B = 8, bh = N / B, d = new Uint8Array(N * N * 4), r = rng(5), f = grainAt(23);
  const cut = [], tone = [], off = []; for (let b = 0; b < B; b++) { cut.push(((b % 2 ? .5 : 0) + (r() - .5) * .3 + 1) % 1); tone.push([.9 + r() * .1, .9 + r() * .1]); off.push([r(), r()]); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const b = Math.floor(y / bh), u = x / N, half = ((u - cut[b] + 1) % 1) < .5 ? 0 : 1, e = (u - cut[b] + 1) % .5, vy = y % bh;
    let k = f(u + off[b][half], (vy / bh) * .3 + off[b][half] * .7) * tone[b][half];
    if (vy < 1 || e < 1.2 / N) k *= .55; else if (vy < 2) k *= .86;
    put(d, (y * N + x) * 4, k, 1);
  }
  return (_boards = tex(d, N, N));
}
export const woodMat = (color = WALNUT, rough = .5) => new THREE.MeshStandardMaterial({ map: grain(), color, roughness: rough });
export function floorMat(sx, sy, color = OAK, rough = .42) { const t = boards().clone(); t.repeat.set(sx, sy); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, color, roughness: rough }); }
// painted plaster: one flat colour, with a slow unevenness so it doesn't look like plastic
export function paint(color = GREEN, rough = .92, scale = 1) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough });
  m.onBeforeCompile = s => {
    s.uniforms.uN = { value: noiseMap() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uN;')
      .replace('#include <color_fragment>', `#include <color_fragment>\nvec2 q = vW.xy * ${(scale * .11).toFixed(3)} + vW.zz * .07; diffuseColor.rgb *= .93 + .1 * texture2D(uN, q).r + .05 * texture2D(uN, q * 5.3).r;`);
  };
  m.customProgramCacheKey = () => 'paint' + scale; return m;
}
// a piece of wood with softened edges. `along` is the axis the grain runs along; the grain keeps the same size on every piece
let nth = 0;
export function plank(w, h, d, along = 'x', x = 0, y = 0, z = 0, r = .012, dens = .42) {
  const g = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, o = (nth++ * .37) % 1;
  for (let i = 0; i < p.count; i++) {
    const P = [p.getX(i), p.getY(i), p.getZ(i)], a = 'xyz'.indexOf(along), ax = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    const c = [0, 1, 2].filter(k => k !== a).sort((s, t) => ax[s] - ax[t])[0];   // across: the axis this face isn't facing
    uv.setXY(i, P[a] * dens * .5 + o, P[c] * dens + o * 1.7);
  }
  g.translate(x, y, z); return g;
}
// a piece snapped off a longer board: `lo` and `hi` say which of its ends are splintered
export function snapped(w, h, d, along, lo, hi, dens = .42) {
  const a = 'xyz'.indexOf(along), S = [w, h, d], seg = [0, 1, 2].map(k => k === a ? 3 : S[k] > .25 ? 6 : 2), g = new THREE.BoxGeometry(w, h, d, ...seg), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, o = Math.random(), sd = Math.random() * 9;
  for (let i = 0; i < p.count; i++) {
    const P = [p.getX(i), p.getY(i), p.getZ(i)], N = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], end = P[a] / S[a] * 2;
    if ((end > .99 && hi) || (end < -.99 && lo)) { const q = Math.sin(P[(a + 1) % 3] * 41 + P[(a + 2) % 3] * 67 + sd) * 43.7; P[a] -= Math.sign(end) * (q - Math.floor(q)) * .2; p.setXYZ(i, ...P); }
    const c = [0, 1, 2].filter(k => k !== a).sort((s, t) => N[s] - N[t])[0]; uv.setXY(i, P[a] * dens * .5 + o, P[c] * dens + o * 1.7);
  }
  g.computeVertexNormals(); return g;
}
export const merge = mergeAll;
// painted panelling along a wall in the xy plane, its bottom at y0 and its face at z: skirting, frames and a rail on top
export function wainscot(x0, x1, y0, h, z, n, sc = 1) {
  const L = [], w = x1 - x0, m = (x0 + x1) / 2, t = .02 * sc, bw = .07 * sc, box = (a, b, c, X, Y, Z) => L.push(plank(a, b, c, 'x', X, Y, Z, .006 * sc));
  box(w, .16 * sc, .05 * sc, m, y0 + .08 * sc, z + .025 * sc); box(w, .05 * sc, .085 * sc, m, y0 + h, z + .042 * sc); box(w, .1 * sc, t, m, y0 + h - .07 * sc, z + t / 2);
  const cw = w / n; for (let i = 0; i < n; i++) {
    const cx = x0 + (i + .5) * cw, pw = cw - .16 * sc, lo = y0 + .27 * sc, hi = y0 + h - .2 * sc, ph = hi - lo, f = .028 * sc;
    for (const s of [-1, 1]) { box(f, ph, t, cx + s * pw / 2, (lo + hi) / 2, z + t / 2); box(pw + f, f, t, cx, (lo + hi) / 2 + s * ph / 2, z + t / 2); }
  }
  return mergeAll(L);
}
// a soft pool of light on a wall or floor, brightest at the top (or in the middle)
export function washMat(color, k = .5, round = false) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 u; uniform vec3 c; uniform float k; void main(){ vec2 p = u * 2. - 1.; ${round ? 'float a = smoothstep(1., 0., length(p));' : 'float a = smoothstep(1., 0., length(vec2(p.x * (1.35 - .55 * u.y * -1. - .55), (1. - u.y) * 1.02)));'} gl_FragColor = vec4(c * a * a * k, 1.); }` });
}
// a window with an evening outside: a sky going from blue to peach, hills in the haze, a moon and a few stars
export function duskMat() {
  return new THREE.ShaderMaterial({ fog: false, toneMapped: false, uniforms: { t: { value: 0 }, uN: { value: noiseMap() }, asp: { value: .7 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `precision highp float; varying vec2 u; uniform float t, asp; uniform sampler2D uN;
    vec3 sky(float y){ vec3 a = vec3(.055,.085,.17), b = vec3(.17,.20,.36), c = vec3(.50,.36,.44), d = vec3(.93,.62,.42);
      return y > .72 ? mix(b, a, smoothstep(.72, 1., y)) : y > .45 ? mix(c, b, smoothstep(.45, .72, y)) : mix(d, c, smoothstep(.24, .45, y)); }
    float ridge(float x, float s, float a){ return a * (.55 * sin(x * 2.1 + s) + .3 * sin(x * 4.7 + s * 2.3) + .15 * sin(x * 11. + s * 4.1)) + a * .28 * (texture2D(uN, vec2(x * .9 + s, s)).r - .5); }
    void main(){
      vec2 p = vec2((u.x - .5) * asp, u.y); vec3 col = sky(u.y);
      // long thin clouds, barely moving
      float c = texture2D(uN, vec2(p.x * .35 + t * .0016, p.y * 1.7)).r * .65 + texture2D(uN, vec2(p.x * .9 - t * .001, p.y * 4.2 + .3)).r * .35;
      float band = smoothstep(.3, .45, u.y) * smoothstep(.86, .55, u.y); col = mix(col, vec3(.86,.58,.50), smoothstep(.52, .8, c) * band * .42);
      // stars
      vec2 g = floor(p * 46.), f = fract(p * 46.) - .5; float h = fract(sin(mod(dot(g, vec2(12.99, 78.23)), 6.283)) * 437.5); vec2 o = vec2(h - .5, fract(h * 7.3) - .5) * .6;
      col += step(.9, h) * smoothstep(.09, .02, length(f - o)) * smoothstep(.6, .9, u.y) * (.45 + .3 * sin(t * .8 + h * 60.)) * vec3(.9,.92,1.);
      // the moon
      vec2 m = p - vec2(.35 * asp, .851); float r = length(m); col += vec3(.95,.9,.78) * (.16 * smoothstep(.17, .02, r)); col = mix(col, vec3(.99,.96,.87) - .1 * texture2D(uN, m * 3. + .2).r, smoothstep(.0225, .0208, r));
      // hills, paler the further off they are
      float w = .0025; vec3 haze = vec3(.86,.58,.47);
      for (int i = 0; i < 4; i++) { float k = float(i) / 3., y = .30 - k * .105 + ridge(p.x * (1.3 + k * 1.2) + k * 7., 1.7 + k * 4., .036 + .018 * k);
        vec3 hc = mix(mix(vec3(.30,.27,.41), haze, .42), vec3(.055,.085,.115), pow(k, .8)); hc = mix(hc, haze, .3 * (1. - k) * smoothstep(.13, 0., u.y - y + .13)); col = mix(col, hc, smoothstep(y + w, y - w, u.y)); }
      gl_FragColor = vec4(pow(col, vec3(1.)), 1.);
    }` });
}
