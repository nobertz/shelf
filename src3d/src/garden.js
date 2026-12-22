// Zen garden porch: reading on the engawa (the wooden veranda) of an old house on an overcast, rainy afternoon.
// Raked wet gravel, moss mounds, a stone lantern, clipped pines and a maple, a bamboo fence, a little tea house,
// and puddles that ripple in the rain (and take a book, if you throw one in).
// Same coordinates as the fireplace room: the viewer sits at the origin looking toward -z, the floor is y = 0.
import * as THREE from 'three';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

export const GD = {
  porchY: 0, edgeZ: -1.3, eaveZ: -1.65, eaveY: 1.5, groundY: -.5, porchW: 4.5,
  // the big puddle is where a good flick lands; the small ones are scenery (but still wet)
  puddles: [{ x: .1, z: -5.6, rx: 1.35, rz: .85 }, { x: -2.25, z: -4.3, rx: .55, rz: .3 }, { x: 2.5, z: -7.3, rx: .75, rz: .38 }],
};
export function inPuddle(x, z, m = 0) { for (const p of GD.puddles) if (((x - p.x) / (p.rx + m)) ** 2 + ((z - p.z) / (p.rz + m)) ** 2 < .8) return p; return null; }
// Solid things in the garden that a thrown book or paper ball bounces off: boxes (turned by ry), ellipsoids,
// and capsules (a line with a radius). Filled in by buildGarden.
GD.cols = [];
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Vector3();
// pushes a sphere at p (radius r, moving at v) out of anything it's in, and bounces it. Returns the surface normal it hit, or null.
export function collide(p, v, r, bounce = .35, out = new THREE.Vector3(), cols = GD.cols) {
  let hit = null;
  for (const c of cols) {
    let d, pen;
    if (c.t === 'box') {
      // into the box's own frame
      const cs = Math.cos(c.ry || 0), sn = Math.sin(c.ry || 0), lx = p.x - c.x, lz = p.z - c.z, x = lx * cs - lz * sn, z = lx * sn + lz * cs, y = p.y - c.y;
      if (Math.abs(x) > c.hx + r || Math.abs(y) > c.hy + r || Math.abs(z) > c.hz + r) continue;
      const qx = clamp(x, -c.hx, c.hx), qy = clamp(y, -c.hy, c.hy), qz = clamp(z, -c.hz, c.hz);
      _n.set(x - qx, y - qy, z - qz); d = _n.length();
      if (d > r) continue;
      if (d < 1e-6) { // centre inside: leave by the nearest face
        const ex = c.hx - Math.abs(x), ey = c.hy - Math.abs(y), ez = c.hz - Math.abs(z);
        if (ex < ey && ex < ez) _n.set(Math.sign(x) || 1, 0, 0); else if (ey < ez) _n.set(0, Math.sign(y) || 1, 0); else _n.set(0, 0, Math.sign(z) || 1);
        pen = r + Math.min(ex, ey, ez);
      } else { _n.divideScalar(d); pen = r - d; }
      const nx = _n.x * cs + _n.z * sn, nz = -_n.x * sn + _n.z * cs; _n.set(nx, _n.y, nz);
    } else if (c.t === 'ell') {
      const ax = c.rx + r, ay = c.ry + r, az = c.rz + r, qx = (p.x - c.x) / ax, qy = (p.y - c.y) / ay, qz = (p.z - c.z) / az, L = Math.hypot(qx, qy, qz);
      if (L >= 1) continue;
      _n.set(qx / ax, qy / ay, qz / az); if (_n.lengthSq() < 1e-12) _n.set(0, 1, 0); _n.normalize();
      // move to the (padded) surface along the same direction from the centre
      const k = L > 1e-6 ? 1 / L : 1; _c.set(c.x + (p.x - c.x) * k, c.y + (p.y - c.y) * k, c.z + (p.z - c.z) * k);
      p.copy(_c); pen = 0;
    } else { // capsule
      _v.set(c.bx - c.ax, c.by - c.ay, c.bz - c.az); const L2 = _v.lengthSq();
      const t = clamp(((p.x - c.ax) * _v.x + (p.y - c.ay) * _v.y + (p.z - c.az) * _v.z) / L2, 0, 1);
      _c.set(c.ax + _v.x * t, c.ay + _v.y * t, c.az + _v.z * t); _n.copy(p).sub(_c); d = _n.length();
      if (d >= c.r + r) continue; if (d < 1e-6) _n.set(0, 0, 1); else _n.divideScalar(d); pen = c.r + r - d;
    }
    if (pen) p.addScaledVector(_n, pen);
    const vn = v.dot(_n);
    if (vn < 0) { v.addScaledVector(_n, -(1 + bounce) * vn); const tv = _v.copy(v).addScaledVector(_n, -v.dot(_n)); v.addScaledVector(tv, -.2); }
    hit = out.copy(_n);
  }
  return hit;
}
// the underside of the eave: it slopes up toward the house, so there's more headroom where you're sitting
export const ceilY = z => GD.eaveY - .065 + .172 * (z - GD.eaveZ);
// just the solid things near a point (r away or less), so a tumbling book only checks those
export function nearCols(cols, p, r) {
  return cols.filter(c => {
    if (c.t === 'cap') { if (!c.mid) { c.mid = [(c.ax + c.bx) / 2, (c.ay + c.by) / 2, (c.az + c.bz) / 2]; c.br = Math.hypot(c.bx - c.ax, c.by - c.ay, c.bz - c.az) / 2 + c.r; } return Math.hypot(p.x - c.mid[0], p.y - c.mid[1], p.z - c.mid[2]) < c.br + r; }
    const hx = c.rx || c.hx, hy = c.ry && c.t === 'ell' ? c.ry : c.hy, hz = c.rz || c.hz, k = c.ry && c.t === 'box' ? Math.hypot(hx, hz) : 0;
    return Math.abs(p.x - c.x) < (k || hx) + r && Math.abs(p.y - c.y) < hy + r && Math.abs(p.z - c.z) < (k || hz) + r;
  });
}
export function surfaceY(x, z) { return z > GD.edgeZ && Math.abs(x) < GD.porchW ? GD.porchY : GD.groundY; }

const NOISE = `
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;

/* ---------------- textures ---------------- */
function gravelTex() {
  const N = 1024, c = cv(N, N), b = cv(N, N), g = c.getContext('2d'), bg = b.getContext('2d'), r = rng(41);
  g.fillStyle = '#4b4c4a'; g.fillRect(0, 0, N, N); bg.fillStyle = '#808080'; bg.fillRect(0, 0, N, N);
  // raked grooves running across the garden
  for (let y = 0; y < N; y += 16) {
    for (const [col, off, w] of [['rgba(0,0,0,.28)', 0, 5], ['rgba(255,255,255,.07)', 7, 4]]) {
      g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let x = 0; x <= N; x += 16) { const yy = y + off + Math.sin(x * .011 + y * .3) * 1.2; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke();
    }
    bg.strokeStyle = 'rgba(0,0,0,.55)'; bg.lineWidth = 6; bg.beginPath(); bg.moveTo(0, y + 1); bg.lineTo(N, y + 1); bg.stroke();
    bg.strokeStyle = 'rgba(255,255,255,.35)'; bg.lineWidth = 5; bg.beginPath(); bg.moveTo(0, y + 9); bg.lineTo(N, y + 9); bg.stroke();
  }
  for (let i = 0; i < 26000; i++) {
    const x = r() * N, y = r() * N, s = 1 + r() * 2.6, l = 30 + r() * 45, wet = r() < .5;
    g.fillStyle = `hsl(${30 + r() * 30},${4 + r() * 6}%,${wet ? l * .7 : l}%)`; g.beginPath(); g.ellipse(x, y, s, s * (.6 + r() * .4), r() * 3, 0, 7); g.fill();
    if (r() < .3) { g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - s * .3, y - s * .5, 1, 1); }
    bg.fillStyle = `rgba(255,255,255,${.1 + r() * .2})`; bg.beginPath(); bg.arc(x, y, s, 0, 7); bg.fill();
  }
  return { map: tex(c, true, 1), bump: tex(b, false, 1) };
}
function noiseTex(base, spread, seed, N = 256, dots = 6000) {
  const c = cv(N, N), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, N, N);
  for (let i = 0; i < dots; i++) { const k = r(); g.fillStyle = spread(k, r); g.fillRect(r() * N, r() * N, 1 + r() * 3, 1 + r() * 3); }
  return tex(c, true, 1);
}
const mossTex = () => noiseTex('#3e5a26', (k, r) => `hsla(${80 + r() * 30},${35 + r() * 25}%,${16 + k * 26}%,.7)`, 7, 256, 9000);
const leafTex = (hue, l) => noiseTex(`hsl(${hue},38%,${l}%)`, (k, r) => `hsla(${hue - 10 + r() * 25},${30 + r() * 30}%,${l * .5 + k * l * 1.1}%,.75)`, hue | 0, 256, 7000);
const stoneTex = () => noiseTex('#6c6d68', (k, r) => r() < .12 ? `hsla(90,30%,${25 + k * 15}%,.5)` : `hsla(40,${r() * 8}%,${25 + k * 45}%,.45)`, 13, 256, 9000);
function shojiTex() {
  const c = cv(256, 512), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#f6d9a2'); gr.addColorStop(1, '#e8b56a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = '#3a2716'; g.lineWidth = 7; for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  return tex(c);
}
// bumpy, lumpy foliage: noise in the vertex positions (duplicated vertices move together, so no cracks)
function blobGeom(detail = 3, amt = .18, f = 3.1) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + amt * (Math.sin(x * f * 1.7 + y * 2.3) * Math.sin(y * f * 1.3 + z * 2.9) * Math.sin(z * f * 1.9 + x * 1.1)) + amt * .5 * Math.sin(x * 11 + z * 13 + y * 7); p.setXYZ(i, x * n, y * n, z * n); }
  g.computeVertexNormals(); return g;
}
function rockGeom(seed, flat = .6) {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, s = seed * 1.37;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + .22 * Math.sin(x * 2.3 + s) * Math.cos(z * 2.1 - s) + .1 * Math.sin(y * 5 + x * 4 + s); p.setXYZ(i, x * n, Math.max(-.2, y) * n * flat, z * n); }
  g.computeVertexNormals(); return g;
}

// moss over the top of a rock: the rock's own upward-facing triangles, lifted a little off its surface,
// with a ragged edge where the moss gives out
function mossSkin(rock, seed) {
  const src = rock.attributes.position, out = [], s = seed * 2.1;
  for (let i = 0; i < src.count; i += 3) {
    const a = [0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(src, i + k)), n = a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).normalize();
    const c = a[0].clone().add(a[1]).add(a[2]).divideScalar(3), edge = .74 + .13 * Math.sin(c.x * 5 + s) * Math.cos(c.z * 4 - s) + .06 * Math.sin(c.x * 13 + c.z * 11);
    if (n.y < edge) continue;
    for (const v of a) { const l = v.length() || 1; out.push(v.x * (1 + .035 / l), v.y * (1 + .035 / l) + .006, v.z * (1 + .035 / l)); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); g.computeVertexNormals();
  // the moss texture needs coordinates: lay it on from above
  const uv = []; for (let i = 0; i < out.length; i += 3) uv.push(out[i] * .8 + .5, out[i + 2] * .8 + .5); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/* ---------------- shaders ---------------- */
function skyMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 } }, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision mediump float;varying vec3 vD;uniform float T;${NOISE}
void main(){float y=vD.y;vec2 q=vD.xz/(max(y,0.)+.18)*1.4+vec2(T*.012,T*.004);
 float c=fbm(q)*.75+fbm(q*2.7-vec2(T*.02,0.))*.35;
 vec3 lo=vec3(.42,.46,.49),hi=vec3(.74,.77,.79);
 vec3 col=mix(lo,hi,smoothstep(.35,.85,c));
 col=mix(col,vec3(.6,.64,.66),smoothstep(.25,-.02,y)); // rain haze at the horizon
 gl_FragColor=vec4(col,1.);}`,
  });
}
// puddle: reflects the grey sky and the dark trees, with raindrop rings and the ripples of whatever falls in
function puddleMat(shared, p) {
  return new THREE.ShaderMaterial({
    uniforms: { T: shared.T, IMP: shared.IMP, C: { value: new THREE.Vector4(p.x, p.z, p.rx, p.rz) }, FOG: shared.FOG }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vW;varying float vZ;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vZ=-v.z;gl_Position=projectionMatrix*v;}',
    fragmentShader: `precision highp float;varying vec3 vW;varying float vZ;uniform float T;uniform vec4 IMP[6];uniform vec4 C;uniform vec4 FOG;${NOISE}
vec2 rings(vec2 p,float sc,float sp){vec2 g=floor(p/sc),acc=vec2(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 c=g+vec2(float(i),float(j));vec2 hh=h2(c);vec2 ctr=(c+hh)*sc;
  float ph=fract(T*sp+hh.x*7.3+hh.y*3.1);vec2 d=p-ctr;float L=length(d)+1e-4;float r=ph*sc*.55;
  float w=exp(-pow((L-r)*90./sc*.35,2.))*(1.-ph)*(1.-ph);acc+=d/L*w*sin((L-r)*120.);}
 return acc;}
void main(){
 vec2 e=(vW.xz-C.xy)/C.zw;float ang=atan(e.y,e.x);float edge=.88+.09*sin(ang*3.+C.x*7.)+.05*sin(ang*7.+C.y*3.);
 float L=length(e);float a=smoothstep(edge,edge-.08,L);if(a<.01)discard;
 vec2 nr=rings(vW.xz,.22,1.15)*.16+rings(vW.xz+7.,.13,1.6)*.1;
 for(int k=0;k<6;k++){vec4 I=IMP[k];float age=T-I.z;if(I.w<=0.||age<0.||age>4.)continue;vec2 d=vW.xz-I.xy;float dl=length(d)+1e-4;float r=age*.45;
  nr+=d/dl*sin((dl-r)*55.)*exp(-pow((dl-r)*7.,2.))*exp(-age*1.1)*I.w*.6;}
 vec3 n=normalize(vec3(nr.x,1.,nr.y));vec3 v=normalize(cameraPosition-vW);vec3 r=reflect(-v,n);
 float fres=.25+.75*pow(1.-max(dot(n,v),0.),3.);
 float trees=smoothstep(.02,.2,r.y);vec3 sky=mix(vec3(.17,.2,.17),mix(vec3(.6,.64,.66),vec3(.72,.75,.77),smoothstep(.2,.7,r.y)),trees);
 sky+=vec3(1.,.72,.4)*.15*smoothstep(.97,1.,dot(r,normalize(vec3(-.25,.12,-1.))));
 vec3 col=mix(vec3(.07,.075,.07),sky*.92,fres);
 col+=vec3(.7)*smoothstep(.05,.3,length(nr))*.12;
 col=mix(col,FOG.rgb,smoothstep(3.,FOG.a,vZ)*.85);
 gl_FragColor=vec4(col,a*.95);
}`,
  });
}
// rain streaks: every drop's position is worked out on the GPU from time, so nothing is updated per frame
function rainLines(n, box, opt) {
  const r = rng(opt.seed || 5), pos = new Float32Array(n * 6), A = new Float32Array(n * 8), E = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = opt.xs ? opt.xs(i, r) : box.x0 + r() * (box.x1 - box.x0), z = opt.zs ? opt.zs(i, r) : box.z0 + Math.pow(r(), opt.bias || 1.5) * (box.z1 - box.z0), ph = r(), sp = opt.sp * (.8 + r() * .4);
    for (let k = 0; k < 2; k++) { A.set([x, ph, z, sp], (i * 2 + k) * 4); E[i * 2 + k] = k; }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('a', new THREE.BufferAttribute(A, 4)); g.setAttribute('e', new THREE.BufferAttribute(E, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { T: opt.T, Y0: { value: box.y0 }, Y1: { value: box.y1 }, LEN: { value: opt.len }, AL: { value: opt.alpha } }, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 a;attribute float e;uniform float T,Y0,Y1,LEN;varying float vA;
void main(){float H=Y1-Y0;float y=Y0+mod(a.y*H-T*a.w,H);vec3 p=vec3(a.x+(y-Y0)*.04,y+e*LEN*a.w/7.,a.z);
 vA=1.-e*.85;vec4 mv=modelViewMatrix*vec4(p,1.);vA*=smoothstep(30.,6.,-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: 'precision mediump float;varying float vA;uniform float AL;void main(){gl_FragColor=vec4(.82,.86,.9,vA*AL);}',
  });
  const L = new THREE.LineSegments(g, m); L.frustumCulled = false; return L;
}
// little splash rings popping up all over the ground
const shared_PX = { value: 600 };
function splashPoints(n, T, area, size = 1) {
  const r = rng(77), P = new Float32Array(n * 3), S = new Float32Array(n);
  for (let i = 0; i < n; i++) { const p = area(r); P.set(p, i * 3); S[i] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('s', new THREE.BufferAttribute(S, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { T, SZ: { value: size }, PX: shared_PX }, transparent: true, depthWrite: false,
    vertexShader: `attribute float s;uniform float T,SZ,PX;varying float vT;
float hh(float n){return fract(sin(n)*43758.5453);}
void main(){float c=T*1.6+s*17.;float k=floor(c);vT=fract(c);vec3 p=position+vec3(hh(k+s*91.)-.5,0.,hh(k*1.3+s*37.)-.5)*.6;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.02+vT*.09)*SZ*PX/-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision mediump float;varying float vT;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.4;float d=length(q);
 float a=smoothstep(.55,.85,d)*smoothstep(1.,.85,d)*(1.-vT)*.55;if(a<.01)discard;gl_FragColor=vec4(.85,.88,.9,a);}`,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
}

/* ---------------- the garden ---------------- */
export function buildGarden(parent, renderer, assetBase) {
  const grp = new THREE.Group(); parent.add(grp);
  const T = { value: 0 }, IMP = { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) }, FOG = { value: new THREE.Vector4(.486, .525, .545, 24) }, shared = { T, IMP, FOG };
  // a soft reflection of the grey sky for the wet wood and stone
  let envMap = null;
  try {
    const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), skyMat()));
    const ground = new THREE.Mesh(new THREE.CircleGeometry(10, 24), new THREE.MeshBasicMaterial({ color: 0x1c1f1b })); ground.rotation.x = -PI / 2; ground.position.y = -.4; es.add(ground);
    const pm = new THREE.PMREMGenerator(renderer); envMap = pm.fromScene(es, .03).texture; pm.dispose();
  } catch (e) { }
  const wetStd = (o) => new THREE.MeshStandardMaterial(Object.assign({ envMap, envMapIntensity: .7 }, o));

  // sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(26, 32, 16), skyMat()); sky.renderOrder = -1; grp.add(sky);

  // the porch: dark wet boards running along the veranda, a beam along the edge, posts, and the low eave above
  const woodMap = new THREE.TextureLoader().load(assetBase + 'wood.jpg'); woodMap.colorSpace = THREE.SRGBColorSpace; woodMap.wrapS = woodMap.wrapT = THREE.RepeatWrapping; woodMap.repeat.set(3, 1.4); woodMap.anisotropy = 8;
  const bumpMap = new THREE.TextureLoader().load(assetBase + 'wood_bump.jpg'); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.copy(woodMap.repeat);
  const boards = wetStd({ map: woodMap, bumpMap, bumpScale: 1.5, color: 0x7a5a42, roughness: .42 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(GD.porchW * 2, .08, 2.9), boards); floor.position.set(0, -.04, GD.edgeZ + 1.45); grp.add(floor);
  const darkWood = wetStd({ map: woodMap, color: 0x3b2a1e, roughness: .55 });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(GD.porchW * 2, .2, .14), darkWood); beam.position.set(0, -.15, GD.edgeZ + .05); grp.add(beam);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(GD.porchW * 2, .3), new THREE.MeshBasicMaterial({ color: 0x0b0a08 })); under.position.set(0, -.4, GD.edgeZ + .12); grp.add(under);
  GD.cols.length = 0; const C = GD.cols;
  for (const x of [-2.1, .4, 3.3]) { const post = new THREE.Mesh(new THREE.BoxGeometry(.11, GD.eaveY + .2, .11), darkWood); post.position.set(x, (GD.eaveY + .2) / 2 - .02, GD.edgeZ + .07); grp.add(post); C.push({ t: 'box', x, y: post.position.y, z: GD.edgeZ + .07, hx: .055, hy: (GD.eaveY + .2) / 2, hz: .055 }); }
  const eaveMat = new THREE.MeshStandardMaterial({ color: 0x2a1d14, roughness: .8 });
  const eave = new THREE.Mesh(new THREE.PlaneGeometry(GD.porchW * 2.2, 3.6), eaveMat); eave.position.set(0, GD.eaveY + .32, GD.eaveZ + 1.75); eave.rotation.x = PI / 2 - .17; grp.add(eave);
  for (let x = -4.8; x <= 4.8; x += .32) { const raf = new THREE.Mesh(new THREE.BoxGeometry(.05, .07, 3.6), eaveMat); raf.position.set(x, GD.eaveY + .27, GD.eaveZ + 1.75); raf.rotation.x = -.17; grp.add(raf); }
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(GD.porchW * 2.2, .16, .05), darkWood); fascia.position.set(0, GD.eaveY + .02, GD.eaveZ); grp.add(fascia);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(GD.porchW * 2, .1, .1), darkWood); lintel.position.set(0, GD.eaveY - .05, GD.edgeZ + .07); grp.add(lintel);
  C.push({ t: 'box', x: 0, y: GD.eaveY + .02, z: GD.eaveZ, hx: GD.porchW * 1.1, hy: .08, hz: .025 }, { t: 'box', x: 0, y: GD.eaveY - .05, z: GD.edgeZ + .07, hx: GD.porchW, hy: .05, hz: .05 });
  // the house to the right: glowing shoji screens
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.85), new THREE.MeshStandardMaterial({ map: shojiTex(), emissive: 0xffc070, emissiveIntensity: .9, emissiveMap: null, roughness: 1 }));
  sh.material.emissiveMap = sh.material.map; sh.position.set(1.15, .93, 1.6); sh.rotation.y = PI; grp.add(sh);

  // ground: wet raked gravel
  const gv = gravelTex(); gv.map.repeat.set(6, 5); gv.bump.repeat.set(6, 5);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 25), wetStd({ map: gv.map, bumpMap: gv.bump, bumpScale: 2.5, color: 0x6a6a64, roughness: .78, envMapIntensity: .12 }));
  ground.rotation.x = -PI / 2; ground.position.set(0, GD.groundY, -12.4); grp.add(ground);
  // puddles
  const puddles = GD.puddles.map(p => { const m = new THREE.Mesh(new THREE.PlaneGeometry(p.rx * 2.3, p.rz * 2.3), puddleMat(shared, p)); m.rotation.x = -PI / 2; m.position.set(p.x, GD.groundY + .006, p.z); m.renderOrder = 1; grp.add(m); return m; });

  const stone = wetStd({ map: stoneTex(), color: 0x9a9a92, roughness: .5, envMapIntensity: .5 });
  const moss = new THREE.MeshStandardMaterial({ map: mossTex(), color: 0xa8b890, roughness: .95 });
  // stepping stones out to the garden
  [[-.45, -1.85, .26], [-.75, -2.55, .24], [-.5, -3.3, .27], [-.95, -4.0, .23], [-1.35, -4.75, .25]].forEach(([x, z, s], i) => {
    const m = new THREE.Mesh(rockGeom(i + 3, .25), stone); m.scale.set(s, s, s * .85); m.position.set(x, GD.groundY - .01, z); m.rotation.y = i; grp.add(m);
    C.push({ t: 'ell', x, y: GD.groundY - .01, z, rx: s * 1.1, ry: s * .3, rz: s * 1.05 });
  });
  // rocks with moss caps
  [[1.2, -4.6, .32], [-1.9, -6.0, .45], [2.1, -5.4, .25], [.9, -8.2, .5], [-3.2, -7.4, .38]].forEach(([x, z, s], i) => {
    const rg = rockGeom(i + 11, .7), m = new THREE.Mesh(rg, stone); m.scale.setScalar(s); m.position.set(x, GD.groundY - .05, z); m.rotation.y = i * 1.7; grp.add(m);
    // the moss grows over the top of this rock: a skin taken from the rock's own surface, so nothing pokes through
    const cap = new THREE.Mesh(mossSkin(rg, i + 31), moss); cap.scale.setScalar(s); cap.position.copy(m.position); cap.rotation.y = m.rotation.y; grp.add(cap);
    C.push({ t: 'ell', x, y: GD.groundY - .05, z, rx: s * 1.12, ry: s * .9, rz: s * 1.12 });
  });
  // moss mounds and clipped shrubs
  const blob = blobGeom(3, .12, 2.4);
  [[1.9, -6.4, .75, .35], [-.8, -7.6, .9, .38], [2.9, -8.6, .8, .4], [-2.6, -8.4, .7, .3], [.4, -7.0, .45, .18]].forEach(([x, z, s, hgt]) => { const m = new THREE.Mesh(blob, moss); m.scale.set(s, hgt, s * .8); m.position.set(x, GD.groundY - .03, z); grp.add(m); C.push({ t: 'ell', x, y: GD.groundY - .03, z, rx: s, ry: hgt, rz: s * .8 }); });
  const shrubMat = new THREE.MeshStandardMaterial({ map: leafTex(105, 22), color: 0xc8d4b0, roughness: .9 });
  [[2.4, -6.2, .55], [1.6, -7.0, .45], [-2.2, -7.2, .5], [-1.4, -8.2, .62], [3.6, -6.8, .6], [-3.5, -6.0, .55]].forEach(([x, z, s], i) => { const m = new THREE.Mesh(blob, shrubMat); m.scale.set(s, s * .7, s * .85); m.position.set(x, GD.groundY + s * .35, z); m.rotation.y = i; grp.add(m); C.push({ t: 'ell', x, y: GD.groundY + s * .35, z, rx: s * .95, ry: s * .7, rz: s * .9 }); });

  // stone lantern (tōrō), lit
  const toro = new THREE.Group(); toro.position.set(-1.45, GD.groundY, -6.55); grp.add(toro);
  const tm = stone, add = (g, y, sx = 1, sz = sx) => { const m = new THREE.Mesh(g, tm); m.position.y = y; m.scale.set(sx, 1, sz); toro.add(m); return m; };
  add(new THREE.CylinderGeometry(.24, .27, .12, 6), .06); add(new THREE.CylinderGeometry(.075, .09, .5, 10), .37); add(new THREE.CylinderGeometry(.22, .16, .09, 6), .66);
  add(new THREE.BoxGeometry(.24, .24, .24), .82); add(new THREE.CylinderGeometry(.04, .36, .2, 6), 1.04); add(new THREE.SphereGeometry(.05, 10, 8), 1.17);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffb257 });
  for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.13, .13), glowMat); const a = k * PI / 2; w.position.set(Math.sin(a) * .1205, .82, Math.cos(a) * .1205); w.rotation.y = a; toro.add(w); }
  const tx = toro.position.x, tz = toro.position.z, gy = GD.groundY;
  C.push({ t: 'cap', ax: tx, ay: gy, az: tz, bx: tx, by: gy + .1, bz: tz, r: .26 }, { t: 'cap', ax: tx, ay: gy, az: tz, bx: tx, by: gy + .62, bz: tz, r: .09 },
    { t: 'cap', ax: tx, ay: gy + .7, az: tz, bx: tx, by: gy + 1.02, bz: tz, r: .2 }, { t: 'ell', x: tx, y: gy + 1.04, z: tz, rx: .34, ry: .12, rz: .34 });
  const lantern = new THREE.PointLight(0xffa850, 1.6, 4, 1.6); lantern.position.set(-1.45, GD.groundY + .82, -6.3); grp.add(lantern);

  // trees: two clipped pines (niwaki) with cloud-pruned pads, a maple, and taller trees behind the fence
  const bark = new THREE.MeshStandardMaterial({ color: 0x2b211b, roughness: .9 });
  const pineMat = new THREE.MeshStandardMaterial({ map: leafTex(110, 14), color: 0xb4c4a4, roughness: .9 });
  const mapleMat = new THREE.MeshStandardMaterial({ map: leafTex(88, 28), color: 0xd0dcb0, roughness: .9 });
  const tree = (x, z, ht, mat, pads, seed, lean = .3) => {
    const r = rng(seed), pts = []; for (let k = 0; k <= 5; k++) pts.push(new THREE.Vector3(Math.sin(k * 1.1 + seed) * lean * k / 5, k / 5 * ht, Math.cos(k * .9 + seed) * lean * .5 * k / 5));
    const curve = new THREE.CatmullRomCurve3(pts), trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, ht * .03, 7), bark); trunk.position.set(x, GD.groundY, z); grp.add(trunk);
    for (let k = 0; k < 5; k++) { const a = curve.getPoint(k / 5), b = curve.getPoint((k + 1) / 5); C.push({ t: 'cap', ax: x + a.x, ay: GD.groundY + a.y, az: z + a.z, bx: x + b.x, by: GD.groundY + b.y, bz: z + b.z, r: ht * .03 + .01 }); }
    for (let k = 0; k < pads; k++) {
      const t = .45 + .55 * k / Math.max(1, pads - 1), c = curve.getPoint(Math.min(1, t)), ang = r() * PI * 2, reach = (1 - t) * ht * .45 + .15;
      const to = new THREE.Vector3(c.x + Math.cos(ang) * reach, c.y + .05, c.z + Math.sin(ang) * reach * .6);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(ht * .008, ht * .014, reach, 5), bark); br.position.set(x + (c.x + to.x) / 2, GD.groundY + (c.y + to.y) / 2, z + (c.z + to.z) / 2); br.lookAt(x + to.x, GD.groundY + to.y, z + to.z); br.rotateX(PI / 2); grp.add(br);
      const s = (.35 + r() * .25) * ht * .32 + .2, pad = new THREE.Mesh(blob, mat); pad.scale.set(s, s * .38, s * .8); pad.position.set(x + to.x, GD.groundY + to.y + s * .12, z + to.z); pad.rotation.y = r() * 6; grp.add(pad);
      C.push({ t: 'ell', x: pad.position.x, y: pad.position.y, z: pad.position.z, rx: s * .95, ry: s * .38, rz: s * .9 });
    }
    const top = curve.getPoint(1), crown = new THREE.Mesh(blob, mat), s = ht * .17 + .2; crown.scale.set(s, s * .5, s * .8); crown.position.set(x + top.x, GD.groundY + top.y + s * .1, z + top.z); grp.add(crown);
    C.push({ t: 'ell', x: crown.position.x, y: crown.position.y, z: crown.position.z, rx: s * .95, ry: s * .5, rz: s * .85 });
  };
  tree(-2.6, -8.9, 2.6, pineMat, 5, 3, .5); tree(2.0, -9.4, 3.2, mapleMat, 7, 8, .35); tree(-.4, -10.2, 2.2, pineMat, 4, 12, .4); tree(3.9, -7.6, 2.4, pineMat, 4, 21, .6);
  const farMat = new THREE.MeshStandardMaterial({ map: leafTex(115, 12), color: 0x8a9a88, roughness: 1 });
  for (let i = 0; i < 14; i++) { const r = rng(i + 90), m = new THREE.Mesh(blob, farMat), s = 1.4 + r() * 1.4; m.scale.set(s, s * (.7 + r() * .4), s); m.position.set(-11 + i * 1.7 + r(), GD.groundY + s * .35 + r() * .6, -13.5 - r() * 3.5); grp.add(m); }
  for (let i = 0; i < 6; i++) { const r = rng(i + 140), x = -9 + i * 3.4 + r(), h = 2.6 + r() * 1.6; const tr = new THREE.Mesh(new THREE.CylinderGeometry(.08, .14, h, 6), bark); tr.position.set(x, GD.groundY + h / 2, -12.6 - r()); grp.add(tr); const c = new THREE.Mesh(blob, farMat), s = 1.4 + r(); c.scale.set(s * 1.3, s * .8, s); c.position.set(x, GD.groundY + h, -12.6); grp.add(c); }

  // bamboo fence along the back
  const bamboo = new THREE.MeshStandardMaterial({ color: 0x7d6e48, roughness: .55 });
  const poleG = new THREE.CylinderGeometry(.02, .02, 1.6, 6), FZ = -10.9, poles = Math.round(16 / .045);
  const im = new THREE.InstancedMesh(poleG, bamboo, poles), M = new THREE.Matrix4();
  for (let i = 0; i < poles; i++) { M.makeTranslation(-8 + i * .045, GD.groundY + .8, FZ + (i % 2) * .01); im.setMatrixAt(i, M); } grp.add(im);
  for (const y of [.35, .95, 1.45]) { const rail = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 16, 8), bamboo); rail.rotation.z = PI / 2; rail.position.set(0, GD.groundY + y, FZ + .05); grp.add(rail); }
  for (let x = -7.2; x <= 7.2; x += 1.8) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1.75, 8), bark); p.position.set(x, GD.groundY + .87, FZ + .07); grp.add(p); }
  // a small tea house in the corner, lights on
  const th = new THREE.Group(); th.position.set(3.4, GD.groundY, -9.6); th.rotation.y = -.5; grp.add(th);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1.2), new THREE.MeshStandardMaterial({ color: 0x4a3c30, roughness: .9 })); wall.position.y = .575; th.add(wall);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(.9, .55), new THREE.MeshBasicMaterial({ map: shojiTex(), color: 0xffd090 })); win.position.set(0, .65, .601); th.add(win);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.25, .7, 4), new THREE.MeshStandardMaterial({ color: 0x23201c, roughness: .6, envMap, envMapIntensity: .4 })); roof.position.y = 1.5; roof.rotation.y = PI / 4; roof.scale.set(1.15, 1, 1); th.add(roof);
  C.push({ t: 'box', x: 3.4, y: GD.groundY + .575, z: -9.6, hx: .75, hy: .575, hz: .6, ry: -.5 }, { t: 'ell', x: 3.4, y: GD.groundY + 1.2, z: -9.6, rx: 1.15, ry: .55, rz: 1.15 });
  const thLight = new THREE.PointLight(0xffb060, 1.2, 3, 1.5); thLight.position.set(3.2, GD.groundY + .7, -9.0); grp.add(thLight);

  // rain: streaks everywhere beyond the eave, heavier drips off the eave's edge, and splashes on the ground
  const rain = rainLines(2600, { x0: -7, x1: 7, z0: GD.eaveZ - .05, z1: -15, y0: GD.groundY, y1: 7 }, { T, sp: 7.5, len: .2, alpha: .42, bias: 1.6, seed: 5 }); grp.add(rain);
  const drips = rainLines(70, { y0: GD.groundY, y1: GD.eaveY - .04 }, { T, sp: 4.2, len: .09, alpha: .8, seed: 9, xs: (i, r) => -4.5 + i * .13 + r() * .03, zs: () => GD.eaveZ - .02 }); grp.add(drips);
  const splashes = splashPoints(700, T, r => { const z = -1.9 - Math.pow(r(), 1.3) * 11; return [(r() - .5) * (6 + (-z) * 1.1), GD.groundY + .01, z]; }); grp.add(splashes);
  const dripSplash = splashPoints(60, T, r => [-4.5 + r() * 9, GD.groundY + .01, GD.eaveZ - .02], 1.3); grp.add(dripSplash);

  // spray from something landing in water
  const NS = 120, sp = new Float32Array(NS * 3), sv = []; for (let i = 0; i < NS; i++) { sv.push({ life: 9, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0 }); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const spray = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfd8dc, size: .018, transparent: true, opacity: .8, depthWrite: false })); spray.frustumCulled = false; grp.add(spray);
  let si = 0, ii = 0;
  function splash(p, k = 1) {
    const n = Math.round(14 + 40 * k);
    for (let i = 0; i < n; i++) { const d = sv[si = (si + 1) % NS], a = Math.random() * PI * 2, s = (.4 + Math.random() * 1.2) * (.5 + k * .6); Object.assign(d, { life: 0, x: p.x, y: GD.groundY + .02, z: p.z, vx: Math.cos(a) * s * .6, vz: Math.sin(a) * s * .6, vy: 1 + Math.random() * 2.2 * k }); }
    ripple(p.x, p.z, k);
  }
  function ripple(x, z, k = .5) { IMP.value[ii = (ii + 1) % 6].set(x, z, T.value, k); }

  // lights: soft overcast daylight from above, a little warmth from the house behind you
  const hemi = new THREE.HemisphereLight(0xb9c5cc, 0x3c4038, 1.05); grp.add(hemi);
  const sun = new THREE.DirectionalLight(0xd6dde2, .5); sun.position.set(1.5, 6, -2); grp.add(sun);
  const house = new THREE.PointLight(0xffc488, 1.3, 0, 1.4); house.position.set(.4, 1.3, 1.2); grp.add(house);

  const dbs = new THREE.Vector2();
  function update(t, dt, cam) {
    T.value = t; sky.material.uniforms.T.value = t;
    if (cam) { renderer.getDrawingBufferSize(dbs); shared_PX.value = dbs.y / (2 * Math.tan(cam.fov * PI / 360)); }
    lantern.intensity = 1.6 * (.92 + .08 * Math.sin(t * 9.1) * Math.sin(t * 3.7));
    const p = spray.geometry.attributes.position;
    for (let i = 0; i < NS; i++) { const d = sv[i]; if (d.life < 1.2) { d.life += dt; d.vy -= 9.8 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < GD.groundY) { d.life = 9; d.y = -99; } } p.setXYZ(i, d.x, d.life < 1.2 ? d.y : -99, d.z); }
    p.needsUpdate = true;
  }
  return { grp, update, splash, ripple, envMap };
}

// an indigo sashiko blanket for the porch
export function sashikoTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(4);
  g.fillStyle = '#1d2a44'; g.fillRect(0, 0, N, N);
  const im = g.getImageData(0, 0, N, N), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 16; d[i] += n; d[i + 1] += n; d[i + 2] += n * 1.2; } g.putImageData(im, 0, 0);
  g.strokeStyle = 'rgba(225,228,235,.75)'; g.lineWidth = 2.2; g.setLineDash([7, 5]);
  for (let k = 0; k <= N; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, N); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(N, k); g.stroke(); }
  g.setLineDash([]); g.lineWidth = 2;
  for (let x = 16; x < N; x += 32) for (let y = 16; y < N; y += 32) { g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke(); }
  const t = tex(c, true, 1); return t;
}
