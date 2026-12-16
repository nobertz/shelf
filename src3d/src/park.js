// Sunny park: reading on a bench at the edge of a big shade tree, looking out over a mown lawn.
// A path, a lamppost, a flower bed, another bench, a picnic blanket, trees all round, butterflies, and a blue sky
// with fair-weather clouds. Same coordinates as the other rooms: the viewer sits at the origin looking toward -z,
// and here the lawn is the floor, y = 0.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

// the lawn you can throw onto, and the solid things on it
export const PK = {
  groundY: 0,
  // the dog roams this part of the lawn
  x0: -5.2, x1: 5.2, z0: -11.5, z1: -1.0,
  // where the dog brings things back to: just past your feet
  drop: new THREE.Vector3(.05, 0, -1.45),
  cols: [],   // for thrown things (same shapes as the garden's)
  obst: [],   // circles on the ground the dog walks around: {x, z, r}
};

const NOISE = `
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;

/* ---------------- textures ---------------- */
// mown lawn: light and dark stripes from the mower, clover, little daisies, the odd bare patch
function lawnTex() {
  const N = 1024, c = cv(N, N), g = c.getContext('2d'), r = rng(17);
  g.fillStyle = '#6fae3c'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? 'rgba(20,50,0,.13)' : 'rgba(210,255,140,.10)'; g.fillRect(i * N / 4, 0, N / 4, N); }
  for (let i = 0; i < 60000; i++) {
    const x = r() * N, y = r() * N, k = r(), h = 76 + r() * 28, l = 30 + k * 34;
    g.strokeStyle = `hsla(${h},${48 + r() * 30}%,${l}%,${.35 + r() * .4})`; g.lineWidth = 1 + r();
    const a = -PI / 2 + (r() - .5) * 1.2, len = 3 + r() * 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  for (let i = 0; i < 140; i++) { const x = r() * N, y = r() * N; for (let k = 0; k < 5; k++) { g.fillStyle = `hsla(105,45%,${26 + r() * 10}%,.8)`; g.beginPath(); g.arc(x + (r() - .5) * 14, y + (r() - .5) * 14, 2.5 + r() * 2, 0, 7); g.fill(); } }
  for (let i = 0; i < 90; i++) { const x = r() * N, y = r() * N; g.fillStyle = 'rgba(255,255,250,.95)'; for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2, 1.6, .8, a, 0, 7); g.fill(); } g.fillStyle = '#f2c230'; g.beginPath(); g.arc(x, y, 1.3, 0, 7); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = r() * N, y = r() * N, R = 18 + r() * 30, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(150,140,70,.35)'); gr.addColorStop(1, 'rgba(150,140,70,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  return tex(c, true, 1);
}
function pathTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(23);
  g.fillStyle = '#b9a688'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 16000; i++) { const s = .8 + r() * 2.4, l = 52 + r() * 30; g.fillStyle = `hsla(${32 + r() * 14},${14 + r() * 16}%,${l}%,${.4 + r() * .5})`; g.beginPath(); g.ellipse(r() * N, r() * N, s, s * (.6 + r() * .4), r() * 3, 0, 7); g.fill(); }
  return tex(c, true, 1);
}
function noiseTex(base, spread, seed, N = 256, dots = 6000) {
  const c = cv(N, N), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, N, N);
  for (let i = 0; i < dots; i++) { const k = r(); g.fillStyle = spread(k, r); g.fillRect(r() * N, r() * N, 1 + r() * 3, 1 + r() * 3); }
  return tex(c, true, 1);
}
const leafTex = (hue, l, seed) => noiseTex(`hsl(${hue},46%,${l}%)`, (k, r) => `hsla(${hue - 18 + r() * 34},${38 + r() * 35}%,${l * .55 + k * l * 1.3}%,.8)`, seed, 256, 9000);
function barkTex() {
  const c = cv(256, 512), g = c.getContext('2d'), r = rng(8);
  g.fillStyle = '#5a4a3c'; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${r() < .55 ? '30,24,18' : '130,115,95'},${.25 + r() * .45})`; g.fillRect(r() * 256, r() * 512, 2 + r() * 7, 18 + r() * 80); }
  return tex(c, true, 1);
}
// a red-and-white picnic check, for the blanket over your knees and the one out on the lawn
export function ginghamTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(6);
  g.fillStyle = '#f4eee4'; g.fillRect(0, 0, N, N);
  for (let k = 0; k < N; k += 64) { g.fillStyle = 'rgba(190,30,36,.55)'; g.fillRect(k, 0, 32, N); g.fillRect(0, k, N, 32); }
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, tw = ((x + y) % 4 < 2) ? 7 : -7, n = (r() - .5) * 14 + tw; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  return tex(c, true, 1);
}
// soft dappled shade under a tree, laid on the grass
function shadeTex(seed) {
  const N = 256, c = cv(N, N), g = c.getContext('2d'), r = rng(seed);
  for (let i = 0; i < 70; i++) {
    const a = r() * PI * 2, d = Math.pow(r(), .7) * N * .42, x = N / 2 + Math.cos(a) * d, y = N / 2 + Math.sin(a) * d, R = 10 + r() * 26;
    const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2);
  }
  return tex(c, false);
}
function blobShadowTex() {
  const c = cv(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.55, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return tex(c, false);
}
let _blobTex = null;
// a soft round shadow on the grass (the sun is high; this is cheaper than real shadows and reads just as well)
export function blobShadow(w = 1, d = 1, k = 1) {
  _blobTex = _blobTex || blobShadowTex();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: _blobTex, transparent: true, depthWrite: false, opacity: k, fog: false }));
  m.rotation.x = -PI / 2; m.renderOrder = 1; return m;
}
// a lumpy, leafy clump: smooth-shaded so it reads as foliage, not cut glass
function blobGeom(detail = 3, amt = .18, f = 3.1) {
  let g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + amt * (Math.sin(x * f * 1.7 + y * 2.3) * Math.sin(y * f * 1.3 + z * 2.9) * Math.sin(z * f * 1.9 + x * 1.1)) + amt * .5 * Math.sin(x * 11 + z * 13 + y * 7); p.setXYZ(i, x * n, y * n, z * n); }
  const uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = Math.atan2(p.getX(i), p.getZ(i)) / PI + 1; uv[i * 2 + 1] = p.getY(i) + 1; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}

/* ---------------- shaders ---------------- */
function skyMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 } }, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision mediump float;varying vec3 vD;uniform float T;${NOISE}
void main(){float y=vD.y;
 vec3 top=vec3(.2,.45,.86),hor=vec3(.7,.84,.95);vec3 col=mix(hor,top,pow(clamp(y,0.,1.),.55));
 vec2 q=vD.xz/(max(y,0.)+.22)*1.1+vec2(T*.006,T*.002);
 float c=fbm(q)*.8+fbm(q*2.3+4.)*.35;float cl=smoothstep(.62,.86,c)*smoothstep(.02,.18,y);
 vec3 cc=mix(vec3(.86,.89,.94),vec3(1.),smoothstep(.62,1.,fbm(q*1.7+vec2(.3,.9))));
 col=mix(col,cc,cl*.92);
 col=mix(col,vec3(.8,.88,.92),smoothstep(.08,-.02,y));
 gl_FragColor=vec4(col,1.);}`,
  });
}
// near the bench the grass is real blades, swaying in the breeze; further out the lawn texture takes over
function grassBlades(n, T, sun, fogCol) {
  const r = rng(31), P = new Float32Array(n * 9), H = new Float32Array(n * 3), B = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const z = -.75 - Math.pow(r(), 1.7) * 6.5, spread = 2.4 + (-z) * .9, x = (r() - .5) * 2 * spread, h = .045 + r() * .05, w = .006 + r() * .005, a = r() * PI;
    const lean = (r() - .5) * .025, cx = Math.cos(a) * w, cz = Math.sin(a) * w;
    P.set([x - cx, 0, z - cz, x + cx, 0, z + cz, x + lean, h, z + lean * .6], i * 9);
    H.set([0, 0, 1], i * 3); for (let k = 0; k < 3; k++) B.set([x, z], (i * 3 + k) * 2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('h', new THREE.BufferAttribute(H, 1)); g.setAttribute('b', new THREE.BufferAttribute(B, 2));
  const m = new THREE.ShaderMaterial({
    uniforms: { T, SUN: sun, FOG: fogCol, DOG: { value: new THREE.Vector3(0, 0, -99) } }, side: THREE.DoubleSide,
    vertexShader: `attribute float h;attribute vec2 b;uniform float T;uniform vec3 DOG;varying float vH;varying float vS;varying float vZ;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 p=position;float k=h*h;
 float w=sin(T*1.7+b.x*1.3+b.y*.9)*.6+sin(T*3.1+b.x*3.7)*.3;p.x+=w*.018*k;p.z+=w*.01*k;
 vec2 d=b-DOG.xy;float dd=length(d);p.xz+=d/max(dd,.001)*k*.05*smoothstep(.35,.05,dd);p.y-=k*.035*smoothstep(.3,.05,dd);
 vH=h;vS=.75+.5*hh(b);vec4 mv=modelViewMatrix*vec4(p,1.);vZ=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision mediump float;varying float vH;varying float vS;varying float vZ;uniform float SUN;uniform vec4 FOG;
void main(){vec3 c=mix(vec3(.2,.38,.08),mix(vec3(.55,.8,.25),vec3(.85,.92,.42),vS-.75),vH)*(.85+.25*(vS-.75))*SUN;
 c=mix(c,FOG.rgb,smoothstep(FOG.a*.4,FOG.a,vZ));gl_FragColor=vec4(c,1.);}`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

/* ---------------- the park ---------------- */
export function buildPark(parent, renderer, assetBase) {
  const grp = new THREE.Group(); parent.add(grp);
  const T = { value: 0 }, FOG = { value: new THREE.Vector4(.8, .88, .92, 34) }, SUN = { value: 1 };
  PK.cols.length = 0; PK.obst.length = 0; const C = PK.cols, O = PK.obst;
  const swaying = [];

  const sky = new THREE.Mesh(new THREE.SphereGeometry(29, 32, 16), skyMat()); sky.renderOrder = -1; grp.add(sky);

  // the lawn, mown in stripes, with a darker, longer rough toward the far trees
  const lawn = lawnTex(); lawn.repeat.set(9, 7);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(64, 46), new THREE.MeshStandardMaterial({ map: lawn, color: 0xffffff, roughness: .95 }));
  ground.rotation.x = -PI / 2; ground.position.set(0, 0, -16); grp.add(ground);
  // a gentle rise behind the trees so the lawn doesn't just stop
  const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ map: leafTex(90, 44, 2), color: 0xa8c890, roughness: 1 }));
  hill.scale.set(26, 3.2, 6); hill.position.set(-4, -.4, -27); grp.add(hill);

  // a gravel path sweeping across the lawn
  const pathPts = [[-11, -12.5], [-6, -9.6], [-2.5, -7.9], [1.2, -6.6], [4.5, -5.0], [8.5, -2.4]].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(pathPts), SEG = 80, pw = .75, pp = [], pu = [], pi = [];
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG, p = curve.getPoint(t), tg = curve.getTangent(t), nx = -tg.z, nz = tg.x, wob = pw * (1 + .06 * Math.sin(i * .9));
    pp.push(p.x + nx * wob, .006, p.z + nz * wob, p.x - nx * wob, .006, p.z - nz * wob); pu.push(0, t * 18, 1, t * 18);
    if (i) { const a = (i - 1) * 2; pi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); pg.setAttribute('uv', new THREE.Float32BufferAttribute(pu, 2)); pg.setIndex(pi); pg.computeVertexNormals();
  const ptx = pathTex(); const path = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: ptx, color: 0xf0e6d6, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); path.renderOrder = 0; grp.add(path);

  // the big shade tree you're sitting under: its trunk to your left, its branches reaching over the top of the view
  const bark = new THREE.MeshStandardMaterial({ map: barkTex(), color: 0xc8bcae, roughness: .95 });
  const leafA = new THREE.MeshStandardMaterial({ map: leafTex(92, 40, 11), color: 0xd4ecb4, roughness: .9 });
  const leafB = new THREE.MeshStandardMaterial({ map: leafTex(100, 34, 12), color: 0xc4e0a8, roughness: .9 });
  const blob = blobGeom(4, .2, 2.6);
  const tree = (x, z, ht, rad, mats, seed, canopy) => {
    const r = rng(seed), pts = []; for (let k = 0; k <= 5; k++) pts.push(new THREE.Vector3(Math.sin(k * .8 + seed) * .25 * k / 5, k / 5 * ht, Math.cos(k * .7 + seed) * .12 * k / 5));
    const cu = new THREE.CatmullRomCurve3(pts), trunk = new THREE.Mesh(new THREE.TubeGeometry(cu, 12, rad, 10), bark); trunk.position.set(x, 0, z); grp.add(trunk);
    // flared roots
    for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2 + r(), root = new THREE.Mesh(new THREE.ConeGeometry(rad * .55, rad * 2.4, 6), bark); root.position.set(x + Math.cos(a) * rad * .9, rad * .35, z + Math.sin(a) * rad * .9); root.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); grp.add(root); }
    const top = cu.getPoint(1);
    C.push({ t: 'cap', ax: x, ay: 0, az: z, bx: x + top.x, by: ht, bz: z + top.z, r: rad + .02 }); O.push({ x, z, r: rad + .3 });
    const clusters = [];
    for (const [dx, dy, dz, s] of canopy) {
      const m = new THREE.Mesh(blob, mats[clusters.length % mats.length]); m.scale.set(s, s * .72, s * .9); m.position.set(x + top.x + dx, ht + dy, z + top.z + dz); m.rotation.y = r() * 6; grp.add(m);
      clusters.push(m); swaying.push({ m, base: m.position.clone(), ph: r() * 6, amt: .025 + s * .01 });
      C.push({ t: 'ell', x: m.position.x, y: m.position.y, z: m.position.z, rx: s * .95, ry: s * .7, rz: s * .9 });
      // a branch out to each cluster
      const from = new THREE.Vector3(x + top.x * .8, ht * .82, z + top.z * .8), to = m.position.clone().lerp(from, .35), len = from.distanceTo(to);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(rad * .18, rad * .4, len, 6), bark); br.position.copy(from).lerp(to, .5); br.lookAt(to); br.rotateX(PI / 2); grp.add(br);
    }
    return clusters;
  };
  tree(-2.05, -1.55, 2.5, .24, [leafA, leafB], 5, [[.2, .7, .1, 1.6], [1.5, .9, .6, 1.3], [-.9, .5, -.4, 1.3], [.6, 1.4, -1.2, 1.4], [2.3, .55, -.2, 1.05], [-.2, 1.7, .9, 1.25], [1.2, .2, 1.4, 1.1]]);
  // the shade it throws on the grass (to your left; you're sitting at its sunny edge)
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5), new THREE.MeshBasicMaterial({ map: shadeTex(4), transparent: true, depthWrite: false, opacity: .95, fog: false }));
  shade.rotation.x = -PI / 2; shade.position.set(-2.6, .008, -2.2); shade.renderOrder = 1; grp.add(shade);
  // trees further out: rounded parkland trees, and a line of them along the far edge
  const farA = new THREE.MeshStandardMaterial({ map: leafTex(96, 40, 21), color: 0xc0d8a8, roughness: 1 });
  const farB = new THREE.MeshStandardMaterial({ map: leafTex(84, 44, 22), color: 0xd0dca0, roughness: 1 });
  tree(-5.6, -9.2, 2.6, .2, [farA, leafB], 14, [[0, .5, 0, 1.5], [.9, .3, .3, 1.1], [-.8, .4, -.2, 1.15], [.1, 1.2, -.3, 1.1]]);
  tree(6.2, -10.5, 3.0, .22, [farB, farA], 15, [[0, .6, 0, 1.7], [1, .3, .2, 1.2], [-1, .35, .1, 1.2], [0, 1.4, -.2, 1.2]]);
  tree(-8.5, -4.5, 2.4, .2, [leafA, farA], 16, [[0, .5, 0, 1.5], [.8, .2, .5, 1.1], [-.7, .3, -.4, 1.1]]);
  for (let i = 0; i < 12; i++) {
    const r = rng(i + 60), x = -15 + i * 2.7 + r() * 1.2, z = -17 - r() * 4, s = 1.6 + r() * 1.3, mat = i % 2 ? farA : farB;
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.1, .16, 2.2, 6), bark); tr.position.set(x, 1.1, z); grp.add(tr);
    const c = new THREE.Mesh(blob, mat); c.scale.set(s * 1.1, s * .85, s); c.position.set(x, 2.2 + s * .5, z); grp.add(c);
    const c2 = new THREE.Mesh(blob, mat); c2.scale.set(s * .8, s * .6, s * .75); c2.position.set(x + s * .6, 1.9 + s * .4, z + .4); grp.add(c2);
  }
  // hedges and shrubs
  const hedge = new THREE.MeshStandardMaterial({ map: leafTex(105, 32, 31), color: 0xb8d0a0, roughness: 1 });
  [[4.6, -2.8, .55], [5.3, -3.4, .5], [-4.2, -6.4, .6], [-3.4, -10.6, .7], [3.1, -12.2, .8]].forEach(([x, z, s], i) => { const m = new THREE.Mesh(blob, hedge); m.scale.set(s * 1.3, s * .75, s); m.position.set(x, s * .5, z); m.rotation.y = i; grp.add(m); C.push({ t: 'ell', x, y: s * .5, z, rx: s * 1.25, ry: s * .75, rz: s * .95 }); O.push({ x, z, r: s * 1.3 + .25 }); });

  // a park lamppost, off to the right
  const iron = new THREE.MeshStandardMaterial({ color: 0x1d2a24, roughness: .45, metalness: .6 });
  const lp = new THREE.Group(); lp.position.set(2.5, 0, -3.4); grp.add(lp);
  const lpBase = new THREE.Mesh(new THREE.CylinderGeometry(.09, .13, .4, 10), iron); lpBase.position.y = .2; lp.add(lpBase);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 2.6, 10), iron); pole.position.y = 1.5; lp.add(pole);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(.06, .18, .32, 6), iron); head.position.y = 2.95; lp.add(head);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.16, .1, .26, 6), new THREE.MeshStandardMaterial({ color: 0xf6f0d8, roughness: .2, emissive: 0x30281a })); glass.position.y = 2.7; lp.add(glass);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), iron); cap.position.y = 3.14; lp.add(cap);
  C.push({ t: 'cap', ax: 2.5, ay: 0, az: -3.4, bx: 2.5, by: 3.1, bz: -3.4, r: .07 }); O.push({ x: 2.5, z: -3.4, r: .35 });
  const lps = blobShadow(.5, .5, .7); lps.position.set(2.5, .009, -3.4); grp.add(lps);

  // another bench across the lawn, and a bin beside it
  const slat = new THREE.MeshStandardMaterial({ map: new THREE.TextureLoader().load(assetBase + 'wood.jpg', t => { t.colorSpace = THREE.SRGBColorSpace; }), color: 0xb08a62, roughness: .7 });
  const bench = new THREE.Group(); bench.position.set(-3.1, 0, -7.4); bench.rotation.y = .55; grp.add(bench);
  for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.5, .035, .1), slat); s.position.set(0, .44, -.12 + k * .12); bench.add(s); }
  for (let k = 0; k < 2; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.5, .1, .03), slat); s.position.set(0, .62 + k * .14, -.24); s.rotation.x = -.12; bench.add(s); }
  for (const sx of [-.66, .66]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.05, .44, .36), iron); leg.position.set(sx, .22, -.02); bench.add(leg); const arm = new THREE.Mesh(new THREE.BoxGeometry(.05, .3, .05), iron); arm.position.set(sx, .72, -.24); bench.add(arm); }
  C.push({ t: 'box', x: -3.1, y: .3, z: -7.4, hx: .78, hy: .3, hz: .22, ry: .55 }); O.push({ x: -3.1, z: -7.4, r: .95 });
  const bs = blobShadow(1.9, .8, .8); bs.position.set(-3.1, .009, -7.35); bs.rotation.z = -.55; grp.add(bs);
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(.2, .18, .62, 12, 1, true), iron); bin.position.set(-2.05, .31, -8.2); grp.add(bin);
  const binTop = new THREE.Mesh(new THREE.TorusGeometry(.2, .02, 6, 16), iron); binTop.rotation.x = PI / 2; binTop.position.set(-2.05, .62, -8.2); grp.add(binTop);
  C.push({ t: 'cap', ax: -2.05, ay: 0, az: -8.2, bx: -2.05, by: .6, bz: -8.2, r: .2 }); O.push({ x: -2.05, z: -8.2, r: .45 });

  // a round flower bed, with a low brick edge
  const bed = new THREE.Group(); bed.position.set(3.4, 0, -7.6); grp.add(bed);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.1, .08, 28), new THREE.MeshStandardMaterial({ color: 0x4a3424, roughness: 1 })); soil.position.y = .04; bed.add(soil);
  const brick = new THREE.Mesh(new THREE.TorusGeometry(1.1, .05, 6, 36), new THREE.MeshStandardMaterial({ color: 0x9a5a44, roughness: .9 })); brick.rotation.x = PI / 2; brick.position.y = .05; bed.add(brick);
  const NF = 220, fg = new THREE.SphereGeometry(1, 6, 4), fm = new THREE.MeshStandardMaterial({ roughness: .7 }), flowers = new THREE.InstancedMesh(fg, fm, NF), stems = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 5), new THREE.MeshStandardMaterial({ color: 0x3c7a24, roughness: .9 }), NF);
  const M = new THREE.Matrix4(), cols = [0xe63b5a, 0xf5c22b, 0xffffff, 0xa45ad8, 0xff8a2a, 0xf06aa8], fr = rng(9);
  for (let i = 0; i < NF; i++) {
    const a = fr() * PI * 2, d = Math.sqrt(fr()) * .95, x = Math.cos(a) * d, z = Math.sin(a) * d, h = .18 + fr() * .2 + (1 - d) * .15, s = .028 + fr() * .025;
    M.compose(new THREE.Vector3(x, h, z), new THREE.Quaternion(), new THREE.Vector3(s, s * .7, s)); flowers.setMatrixAt(i, M); flowers.setColorAt(i, new THREE.Color(cols[(i * 7 + (fr() * 3 | 0)) % cols.length]));
    M.compose(new THREE.Vector3(x, h / 2, z), new THREE.Quaternion(), new THREE.Vector3(.035, h, .035)); stems.setMatrixAt(i, M);
  }
  bed.add(stems, flowers);
  C.push({ t: 'ell', x: 3.4, y: .1, z: -7.6, rx: 1.12, ry: .32, rz: 1.12 }); O.push({ x: 3.4, z: -7.6, r: 1.35 });

  // somebody's picnic blanket out on the lawn, with a basket
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshStandardMaterial({ map: ginghamTex(), roughness: 1, polygonOffset: true, polygonOffsetFactor: -3 }));
  pic.material.map.repeat.set(1.6, 1.3); pic.rotation.x = -PI / 2; pic.rotation.z = .4; pic.position.set(-1.4, .007, -10.2); grp.add(pic);
  const wicker = new THREE.MeshStandardMaterial({ color: 0xa8743c, roughness: .95 });
  const basket = new THREE.Mesh(new THREE.BoxGeometry(.42, .24, .28), wicker); basket.position.set(-1.0, .12, -10.0); basket.rotation.y = .4; grp.add(basket);
  const lid = new THREE.Mesh(new THREE.TorusGeometry(.14, .015, 6, 14, PI), wicker); lid.position.set(-1.0, .24, -10.0); lid.rotation.y = .4; grp.add(lid);
  C.push({ t: 'box', x: -1.0, y: .12, z: -10.0, hx: .21, hy: .12, hz: .14, ry: .4 }); O.push({ x: -1.0, z: -10.0, r: .45 });

  // close-up blades of grass in front of the bench
  const blades = grassBlades(9000, T, SUN, FOG); grp.add(blades);

  // butterflies, wandering between the flowers and the shade
  const wingTex = (() => { const c = cv(64, 64), g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, 22, 26, 18, -.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(26, 46, 16, 12, .4, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.ellipse(46, 14, 6, 5, 0, 0, 7); g.fill(); return tex(c); })();
  const flies = [0xffd23a, 0xff8a30, 0xf4f4ff, 0x8ac6ff].map((col, i) => {
    const b = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ map: wingTex, color: col, side: THREE.DoubleSide, alphaTest: .5, roughness: .6, emissive: col, emissiveIntensity: .15 });
    const wg = new THREE.PlaneGeometry(.05, .05); wg.translate(.025, 0, 0);
    const L = new THREE.Mesh(wg, mat), R = new THREE.Mesh(wg, mat); R.scale.x = -1; b.add(L, R); grp.add(b);
    const c = [[3.4, .5, -7.6], [-.4, .9, -3.2], [1.2, .7, -5.5], [-2.2, 1.1, -4.0]][i];
    return { b, L, R, c: new THREE.Vector3(...c), ph: i * 1.7, sp: .35 + i * .07 };
  });

  // light: a high summer sun from behind your right shoulder, blue sky above, green bounce off the grass
  const hemi = new THREE.HemisphereLight(0xd6ecff, 0x8aa860, 1.7); grp.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff2dc, 3.2); sun.position.set(3.5, 8, 4.5); grp.add(sun);
  const fill = new THREE.DirectionalLight(0xcfe4ff, .35); fill.position.set(-4, 3, -6); grp.add(fill);

  const dbs = new THREE.Vector2();
  function update(t, dt, cam, dogXZ) {
    T.value = t; sky.material.uniforms.T.value = t;
    if (dogXZ) blades.material.uniforms.DOG.value.set(dogXZ.x, dogXZ.z, 0);
    for (const s of swaying) { const w = Math.sin(t * .9 + s.ph) * s.amt + Math.sin(t * 2.3 + s.ph * 2) * s.amt * .3; s.m.position.set(s.base.x + w, s.base.y + w * .3, s.base.z + w * .4); }
    for (const f of flies) {
      const k = t * f.sp + f.ph, p = f.b.position;
      p.set(f.c.x + Math.sin(k * 1.3) * 1.1 + Math.sin(k * 3.1) * .2, f.c.y + Math.sin(k * 2.2) * .25 + Math.sin(k * 7.3) * .05, f.c.z + Math.cos(k * .9) * .9);
      const dx = Math.cos(k * 1.3) * 1.43, dz = -Math.sin(k * .9) * .81; f.b.rotation.y = Math.atan2(dx, dz);
      const flap = Math.sin(t * 22 + f.ph * 5) * .9 + .2; f.L.rotation.z = flap; f.R.rotation.z = -flap; f.b.rotation.x = -.3;
    }
  }
  return { grp, update, fog: FOG };
}
