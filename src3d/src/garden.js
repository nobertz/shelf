// Zen garden porch: reading on the engawa (the wooden veranda) of an old house on an overcast, rainy afternoon.
// Raked wet gravel, moss mounds, a stone lantern, clipped pines and a maple, a bamboo fence, a little tea house,
// and puddles that ripple in the rain (and take a book, if you throw one in).
// Same coordinates as the fireplace room: the viewer sits at the origin looking toward -z, the floor is y = 0.
import * as THREE from 'three';
import { buildPond, POND_EDGE } from './pond.js';
import { Foliage, noiseMap, barkMaps, limb, mergeAll, placed, rng, cv } from './foliage.js';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

export const GD = {
  porchY: 0, edgeZ: -1.3, eaveZ: -1.65, eaveY: 1.5, groundY: -.5, porchW: 4.5,
  // the first is the koi pond, where a good flick lands; the others are just puddles (but still wet)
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


/* ---------------- textures ---------------- */
// small rounded stones, wet and packed together; one tile covers about 60 cm
function gravelTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d'), r = rng(41);
  g.fillStyle = '#3c3d3e'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) {
    const x = r() * N, y = r() * N, s = 3.2 + r() * 4.4, l = 42 + r() * 34, a = r() * 3, q = .65 + r() * .35, hue = r() < .25 ? 32 : 205;
    for (const ox of [0, x < 9 ? N : x > N - 9 ? -N : 0]) for (const oy of [0, y < 9 ? N : y > N - 9 ? -N : 0]) {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x + ox + .6, y + oy + 1.3, s, s * q, a, 0, 7); g.fill();
      g.fillStyle = `hsl(${hue},${3 + r() * 6}%,${l}%)`; g.beginPath(); g.ellipse(x + ox, y + oy, s * .93, s * q * .93, a, 0, 7); g.fill();
      g.fillStyle = `hsla(210,10%,${l + 18}%,.5)`; g.beginPath(); g.ellipse(x + ox - s * .2, y + oy - s * .25, s * .45, s * q * .35, a, 0, 7); g.fill();
      if (!ox && !oy) continue; else break;
    }
  }
  return tex(c, true, 1);
}
function noiseTex(base, spread, seed, N = 256, dots = 6000) {
  const c = cv(N, N), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, N, N);
  for (let i = 0; i < dots; i++) { const k = r(); g.fillStyle = spread(k, r); g.fillRect(r() * N, r() * N, 1 + r() * 2, 1 + r() * 2); }
  return tex(c, true, 1);
}
// moss close up: thousands of tiny stars of green
function mossTex() {
  const N = 256, c = cv(N, N), g = c.getContext('2d'), r = rng(7); g.fillStyle = '#6f7f52'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) { const x = r() * N, y = r() * N, k = r(), R = 1.5 + r() * 2.6; g.strokeStyle = `hsla(${76 + r() * 26},${26 + r() * 22}%,${34 + k * 40}%,.75)`; g.lineWidth = .9; g.beginPath(); for (let j = 0; j < 3; j++) { const a = r() * 7; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.stroke(); }
  return tex(c, true, 1);
}
const stoneTex = () => noiseTex('#b4b4b0', (k, r) => r() < .1 ? `rgba(90,96,84,.4)` : `hsla(${r() < .5 ? 40 : 210},${r() * 8}%,${48 + k * 44}%,.4)`, 13, 256, 11000);
function shojiTex() {
  const c = cv(256, 512), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#f6d9a2'); gr.addColorStop(1, '#e8b56a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = '#3a2716'; g.lineWidth = 7; for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  return tex(c);
}
// A weathered boulder: a ball cut by a handful of planes with the corners worn round, then roughened.
// Moss (painted into its colours) settles wherever it faces up. moss: 0 bare … 1 well covered
const ball = det => { const g = new THREE.SphereGeometry(1, det * 2, det); return g; };
function rockGeom(seed, flat = .6, moss = .5, det = 22) {
  const r = rng(seed * 13 + 1), planes = []; for (let i = 0; i < 9; i++) { const a = i * 2.4 + r(), y = r() * 1.5 - .5, q = Math.sqrt(Math.max(0, 1 - y * y)); planes.push([Math.cos(a) * q, y, Math.sin(a) * q, .72 + r() * .24]); }
  const g = ball(det), p = g.attributes.position, uv = g.attributes.uv, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let k = Math.exp(-16);
    for (const [a, b, c, h] of planes) { const d = x * a + y * b + z * c; if (d > .05) k += Math.exp(-14 * h / d); }
    const R = Math.min(1.12, -Math.log(k) / 14) * (1 + .028 * Math.sin(x * 6 + seed) * Math.sin(z * 5 - y * 6));
    p.setXYZ(i, x * R, Math.max(-.25, y * R) * flat, z * R); uv.setXY(i, x * R * 1.3 + z * R * .4, y * R * 1.1 + z * R * .9);
  }
  // the seam and the two ends of the ball are single points repeated: weld them so there's no crease
  g.computeVertexNormals(); const n = g.attributes.normal, W = det * 2 + 1;
  for (let j = 0; j <= det; j++) { const a = j * W, b = a + W - 1; const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  for (let i = 0; i < W; i++) { n.setXYZ(i, 0, 1, 0); }
  const S = new THREE.Color(), M = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), up = n.getY(i), w = Math.sin(x * 5 + seed * 2) * Math.cos(z * 4 - seed) * .16 + Math.sin(x * 13 + z * 11 + y * 9) * .07;
    const m = moss <= 0 ? 0 : THREE.MathUtils.smoothstep(up + w, 1.08 - moss * .5, 1.24 - moss * .5), l = .4 + .06 * Math.sin(x * 2.3 + y * 4 + seed) - .13 * Math.max(0, .25 - y / flat);
    S.setRGB(l, l * 1.0, l * .98); M.setRGB(.17 + .05 * w, .26 + .08 * w, .055); S.lerp(M, m); col.set([S.r, S.g, S.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
}
// lay a texture on from three sides at once, so it never stretches however the stone is turned
function wrapAround(m, k) {
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vTP,vTN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTP=(modelMatrix*vec4(position,1.)).xyz;vTN=normalize(mat3(modelMatrix)*normal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTP,vTN;').replace('#include <map_fragment>', `vec3 tw=pow(abs(vTN),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 tp=vTP*${k.toFixed(2)};
      vec3 tc=texture2D(map,tp.zy).rgb*tw.x+texture2D(map,tp.xz).rgb*tw.y+texture2D(map,tp.xy).rgb*tw.z;vec3 td=texture2D(map,tp.zy*.23+.4).rgb*tw.x+texture2D(map,tp.xz*.23+.4).rgb*tw.y+texture2D(map,tp.xy*.23+.4).rgb*tw.z;
      diffuseColor.rgb*=tc*(.55+.7*td);`);
  };
}
// a soft cushion of moss
function mossGeom(seed) {
  const g = ball(18), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .09 * Math.sin(x * 3.1 + seed) * Math.sin(z * 2.7 - seed) + .035 * Math.sin(x * 8 + z * 9 + seed); p.setXYZ(i, x * k, y * k, z * k); uv.setXY(i, x * 1.6, z * 1.6); }
  g.computeVertexNormals(); return g;
}

/* ---------------- shaders ---------------- */
// Rain clouds: heavy, soft-bellied banks with paler gaps between them, sliding slowly across while they change shape.
// The puddles use the same sky, so what you see in them is what's overhead.
const SKY = `
uniform sampler2D NZ;uniform float T;uniform vec3 CT,CP,CD,CH;uniform vec4 CG;
float cloud(vec2 q){
 float big=texture2D(NZ,q*vec2(.27,.5)).r*.62+texture2D(NZ,q*vec2(.62,1.05)+vec2(.31,-T*.00025)).g*.38;
 float puff=1.-(texture2D(NZ,q*vec2(.95,1.5)+vec2(T*.0006,.1)).b*.62+texture2D(NZ,q*vec2(2.3,3.3)+vec2(.2,T*.0008)).b*.38);
 return big*.78+puff*.29;}
vec3 skyCol(vec3 d){float el=asin(clamp(d.y,-1.,1.)),az=atan(d.x,-d.z);
 vec2 q=vec2(az*1.05+T*.0062+.3,pow(max(el,0.),.85)*1.7+.55);
 float n=cloud(q),lo=cloud(q+vec2(.015,.05)),lo2=cloud(q+vec2(.03,.14));
 // each bank is pale along its top and dark underneath, and the thin places between let the light through
 float body=smoothstep(.36,.56,n);
 float shade=clamp(.36+(lo-n)*3.6+(lo2-.45)*2.4,0.,1.);shade=shade*shade*(3.-2.*shade);
 vec3 c=mix(CT,mix(CP,CD,shade),body*.94);
 // toward sunset the light comes in low, under the clouds
 float g=exp(-pow((az+.25)*1.05,2.))*smoothstep(.62,.0,el)*CG.w;c=mix(c,CG.rgb*(.55+.6*(1.-shade*body)),g);
 c*=1.-.14*smoothstep(.35,1.3,el);
 return mix(c,mix(CH,CG.rgb,g*.75),smoothstep(.16,-.02,el)*.85);}`; // rain haze toward the horizon
// What the light is like. 'storm' is the garden as you know it: a dark, cold, wet afternoon, with the lantern and the
// house lights doing the warming. The other two aren't in the app yet.
// thin, pale, dark, haze: the clouds, from the gaps to their bellies, and the air at the horizon. glow: low sun under them.
// amb: light on the ground. sun/sky/gnd: light on leaves. lamp: how strongly the lantern shows.
export const GARDEN_MOODS = {
  storm: { thin: [.6, .64, .675], pale: [.49, .53, .57], dark: [.24, .275, .32], haze: [.45, .49, .52], glow: [0, 0, 0, 0], amb: [.3, .345, .385], sun: [.17, .195, .215], sky: [.235, .275, .305], gnd: [.05, .06, .055], lamp: 1.35, hemi: .95, dir: .42, hemiC: 0xb4c4ce, mist: [.6, .635, .665], shine: .62, rain: 1, expo: 1.05 },
  sunset: { thin: [.78, .66, .66], pale: [.62, .5, .56], dark: [.27, .235, .33], haze: [.74, .55, .5], glow: [1.0, .56, .32, .95], amb: [.4, .315, .32], sun: [.42, .22, .13], sky: [.28, .23, .29], gnd: [.07, .055, .05], lamp: 1.45, hemi: 1.0, dir: .75, hemiC: 0xd8b0b0, mist: [.86, .62, .6], shine: .8, rain: .8, expo: 1.05 },
  night: { thin: [.17, .205, .285], pale: [.125, .155, .225], dark: [.045, .06, .1], haze: [.105, .135, .2], glow: [0, 0, 0, 0], amb: [.075, .1, .155], sun: [.05, .07, .115], sky: [.065, .09, .15], gnd: [.012, .016, .025], lamp: 2.1, hemi: .34, dir: .2, hemiC: 0x7090c8, mist: [.155, .195, .285], shine: .22, rain: .62, expo: 1.08 },
};
const newSky = () => ({ T: { value: 0 }, NZ: { value: noiseMap() }, CT: { value: new THREE.Vector3() }, CP: { value: new THREE.Vector3() }, CD: { value: new THREE.Vector3() }, CH: { value: new THREE.Vector3() }, CG: { value: new THREE.Vector4() } });
function paintSky(k, m) { k.CT.value.set(...m.thin); k.CP.value.set(...m.pale); k.CD.value.set(...m.dark); k.CH.value.set(...m.haze); k.CG.value.set(...m.glow); }
function skyMat(k) {
  return new THREE.ShaderMaterial({
    uniforms: k, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec3 vD;${SKY}
void main(){gl_FragColor=vec4(skyCol(normalize(vD)),1.);}`,
  });
}
// The floor of the garden: gravel raked in long lines, which bend into rings around every rock and island of moss.
// ISL: islands [x, z, radius, 1 = moss, 0 = just a rock]. Everything behind BACK is moss, up to the fence.
const BACK = -8.5;
function groundMat(U, isl) {
  const n = isl.length;
  return new THREE.ShaderMaterial({
    uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { NZ: { value: noiseMap() }, GR: { value: gravelTex() }, MS: { value: U.mossMap }, ISL: { value: isl.map(a => new THREE.Vector4(...a)) }, PD: { value: GD.puddles.map(p => new THREE.Vector4(p.x, p.z, p.rx, p.rz)) }, LP: { value: U.lamp }, LC: { value: U.lampC }, TP: { value: U.tea }, AMB: { value: U.amb }, SHINE: U.shine }), fog: true,
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`,
    fragmentShader: `varying vec3 vW;uniform sampler2D NZ,GR,MS;uniform vec4 ISL[${n}];uniform vec4 PD[3];uniform vec4 LP;uniform vec3 LC,TP,AMB;uniform float SHINE;
#include <common>
#include <fog_pars_fragment>
${POND_EDGE}
void main(){vec2 p=vW.xz;vec2 pe=(p-PD[0].xy)/PD[0].zw;if(length(pe)<pondR(atan(pe.y,pe.x))*1.01)discard;vec4 nz=texture2D(NZ,p*.37);float ff=texture2D(NZ,p*2.3).r;
 // how far to the nearest island, and which way
 float D=9.,mossD=9.;vec2 G=vec2(0.,1.);
 for(int i=0;i<${n};i++){vec2 e=p-ISL[i].xy;float l=length(e)+1e-4,d=l-ISL[i].z;if(d<D){D=d;G=e/l;}if(ISL[i].w>.5)mossD=min(mossD,d);}
 float bk=p.y-(${BACK.toFixed(2)})+.22*sin(p.x*1.3)+.1*sin(p.x*3.1);if(bk<D){D=bk;G=vec2(0.,1.);}mossD=min(mossD,bk);
 float ring=1.-step(.44,D);vec2 dir=mix(vec2(0.,1.),G,ring);float s=mix(p.y+.012*sin(p.x*1.9),D,ring);
 float fr=6.28318/.088,ph=s*fr,aa=1.-smoothstep(.25,1.1,fwidth(s)*fr*.5);
 float rk=cos(ph)*aa;float wetd=9.;
 for(int i=0;i<3;i++){vec2 e=(p-PD[i].xy)/PD[i].zw;wetd=min(wetd,length(e)-1.);}
 float dampen=1.-smoothstep(-.02,.42,wetd+(nz.g-.5)*.25);
 rk*=1.-dampen*.75;
 vec3 g=texture2D(GR,p*1.55).rgb;
 vec3 N=normalize(vec3(dir.x*sin(ph)*.42*aa*(1.-dampen*.7)+(ff-.5)*.35,1.,dir.y*sin(ph)*.42*aa*(1.-dampen*.7)+(nz.b-.6)*.3));
 vec3 col=g*vec3(.93,.94,.94)*(.88+.3*(nz.r-.5))*(1.+rk*.13);
 col*=mix(1.,.45,dampen);
 // moss, creeping over the edge of the gravel in tongues
 float mo=1.-smoothstep(-.05,.035,mossD+(ff-.5)*.16+(nz.b-.6)*.12);
 vec3 mt=texture2D(MS,p*1.9).rgb*texture2D(MS,p*.7+.3).rgb*1.55;vec3 mc=mt*mix(vec3(.52,.72,.2),vec3(.34,.56,.16),nz.r)*(.55+.9*nz.g);
 col=mix(col,mc,mo);N=normalize(mix(N,vec3((ff-.5)*.5,1.,(nz.b-.6)*.5),mo));
 vec3 v=normalize(cameraPosition-vW);
 float sky=.62+.38*dot(N,normalize(vec3(.25,.75,-.62)));
 vec3 lit=AMB*sky;
 // darker right under and beside things
 lit*=mix(.6,1.,smoothstep(-.02,.16,abs(D)+ring*.02));
 vec3 lv=LP.xyz-vW;float ld=length(lv);lit+=LC*max(0.,dot(N,lv/ld)*.7+.3)/(1.+ld*ld*LP.w);
 vec3 tv=TP-vW;float td=length(tv);lit+=LC*.55*max(0.,dot(N,tv/td)*.7+.3)/(1.+td*td*1.6);
 vec3 o=col*lit;vec3 hv=normalize(lv/ld+normalize(cameraPosition-vW));o+=LC*pow(max(dot(N,hv),0.),26.)*.5/(1.+ld*ld*.35)*(1.-mo*.8);
 // wet: the pale sky glances off the ridges
 float fz=pow(1.-max(dot(N,v),0.),4.);o+=AMB*(.9*SHINE+.3)*fz*mix(.30,.07,mo)*(.55+.9*(g.r-.3))*(1.+dampen);
 gl_FragColor=vec4(o,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`,
  });
}
// puddle: the clouds and the dark shapes of the trees upside down, with raindrop rings and the ripples of whatever falls in
function puddleMat(shared, p, pond) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared.sky, IMP: shared.IMP, DIM: shared.shine, POND: { value: pond ? 1 : 0 }, C: { value: new THREE.Vector4(p.x, p.z, p.rx, p.rz) }, LP: { value: shared.lamp } }, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `precision highp float;varying vec3 vW;uniform vec4 IMP[6];uniform vec4 C,LP;uniform float DIM,POND;${SKY}
${POND_EDGE}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec2 rings(vec2 p,float sc,float sp){vec2 g=floor(p/sc),acc=vec2(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 c=g+vec2(float(i),float(j));vec2 hh=h2(c+40.);vec2 ctr=(c+hh)*sc;
  float ph=fract(T*sp+hh.x*7.3+hh.y*3.1);vec2 d=p-ctr;float L=length(d)+1e-4;float r=ph*sc*.55;
  float w=exp(-pow((L-r)*90./sc*.35,2.))*(1.-ph)*(1.-ph);acc+=d/L*w*sin((L-r)*120.);}
 return acc;}
void main(){
 vec2 e=(vW.xz-C.xy)/C.zw;float ang=atan(e.y,e.x);float nn=texture2D(NZ,vW.xz*.55).r-.5;float edge=POND>.5?1.2:.88+.09*sin(ang*3.+C.x*7.)+.05*sin(ang*7.+C.y*3.)+nn*.22;
 float L=length(e);float a=smoothstep(edge,edge-.1,L);if(a<.01)discard;
 float dist=distance(cameraPosition,vW),near=1.-smoothstep(5.,13.,dist);
 vec2 nr=(rings(vW.xz,.24,.95)*.15+rings(vW.xz+7.,.14,1.35)*.09)*mix(.35,1.,near);
 for(int k=0;k<6;k++){vec4 I=IMP[k];float age=T-I.z;if(I.w<=0.||age<0.||age>4.)continue;vec2 d=vW.xz-I.xy;float dl=length(d)+1e-4;float r=age*.45;
  nr+=d/dl*sin((dl-r)*55.)*exp(-pow((dl-r)*7.,2.))*exp(-age*1.1)*I.w*.6;}
 vec3 n=normalize(vec3(nr.x,1.,nr.y));vec3 v=normalize(cameraPosition-vW);vec3 r=reflect(-v,n);r.y=max(r.y,.01);
 float nv=max(dot(n,v),0.),fres=.34+.66*pow(1.-nv,2.4);
 vec3 sky=skyCol(normalize(r));
 float az=atan(r.x,-r.z),el=r.y;
 float tr=.15+.24*texture2D(NZ,vec2(az*.42,.3)).r+.08*(texture2D(NZ,vec2(az*2.3,el*1.2)).b-.5);
 sky=mix(vec3(.235,.275,.245)*DIM,sky,smoothstep(tr-.03,tr+.035,el));
 vec3 lv=LP.xyz-vW;float t=max(0.,dot(lv,r));float cl=length(lv-r*t);sky+=vec3(1.,.62,.26)*(exp(-cl*cl*90.)*1.1+exp(-cl*cl*9.)*.2);
 vec3 bed=vec3(.15,.16,.155)*DIM*(.8+.5*texture2D(NZ,vW.xz*2.1).b);
 vec3 col=mix(bed,sky,fres);
 col+=vec3(.8,.85,.88)*DIM*smoothstep(.06,.3,length(nr))*.13*near;
 if(POND>.5){ // deep, clear water: you see down into it, except where the sky glances off
  float f=.05+.95*pow(1.-nv,3.6);vec3 deep=vec3(.045,.095,.08)*DIM;float al=f+(1.-f)*.34;vec3 c2=(sky*f+deep*(1.-f)*.34)/al+vec3(.8,.85,.88)*DIM*smoothstep(.05,.25,length(nr))*.16*near;gl_FragColor=vec4(c2,clamp(al,0.,1.));return;}
 gl_FragColor=vec4(col,a*mix(.72,.97,smoothstep(edge,edge-.3,L)));
}`,
  });
}
// hills and cedars beyond the wall, each layer paler than the one in front of it, like an ink painting
function mistLayers() {
  const W = 2048, H = 384, c = cv(W, H), g = c.getContext('2d'), Y = d => H * (1 - (d + 2) / 14);   // d: degrees above the horizon
  const ridge = (col, f) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 6) g.lineTo(x, Y(f(x / W * 162))); g.lineTo(W, H); g.fill(); };
  const mist = (d0, d1, al) => { const q = g.createLinearGradient(0, Y(d1), 0, Y(d0)); q.addColorStop(0, 'rgba(186,196,201,0)'); q.addColorStop(1, `rgba(186,196,201,${al})`); g.fillStyle = q; g.fillRect(0, Y(d1), W, H); };
  ridge('rgba(164,176,184,.85)', a => 5.2 + 2.4 * Math.sin(a * .075 + 1.2) + 1.1 * Math.sin(a * .19) + .22 * Math.sin(a * 1.1)); mist(-1, 6.5, .85);
  ridge('rgba(138,152,158,.9)', a => 3.1 + 1.7 * Math.sin(a * .1 + 3.6) + .8 * Math.sin(a * .27 + 1) + .2 * Math.sin(a * 1.4)); mist(-1, 4.2, .8);
  const cedar = (x, h, col, r) => { const top = Y(h), bot = Y(-2), w = (bot - top) * .15; g.fillStyle = col; g.beginPath(); g.moveTo(x, top); const n = 15; for (let i = 1; i <= n; i++) { const y = top + (bot - top) * i / n, ww = w * Math.pow(i / n, .75) * (.75 + r() * .5); g.lineTo(x + ww, y); g.lineTo(x + ww * .62, y - 2); } for (let i = n; i >= 1; i--) { const y = top + (bot - top) * i / n, ww = w * Math.pow(i / n, .75) * (.75 + r() * .5); g.lineTo(x - ww * .62, y - 2); g.lineTo(x - ww, y); } g.closePath(); g.fill(); };
  for (const [col, base, n, sd] of [['rgba(120,136,138,.92)', 3.6, 74, 5], ['rgba(88,106,104,.95)', 2.7, 58, 6]]) { const r = rng(sd); for (let i = 0; i < n; i++) { const x = (i + r() * .9) / n * W; cedar(x, base + 1.5 * Math.sin(x * .009 + sd) + r() * 1.9, col, r); } mist(-1.5, 2.6, .75); }
  // and, half lost in it, the roofs of an old pagoda
  { const px = W * .435, b = 1.2, k = W / 162; for (let i = 0; i < 5; i++) { const w = (2.5 - i * .3) * k, y = Y(b + i * .82), h = H / 14; g.fillStyle = 'rgba(104,118,122,.9)'; g.fillRect(px - w * .3, y - h * .62, w * .6, h * .66); g.beginPath(); g.moveTo(px - w * .68, y - h * .5); g.quadraticCurveTo(px - w * .3, y - h * .62, px - w * .2, y - h * .95); g.lineTo(px + w * .2, y - h * .95); g.quadraticCurveTo(px + w * .3, y - h * .62, px + w * .68, y - h * .5); g.fill(); } g.fillRect(px - 1.5, Y(b + 6.1), 3, H / 14 * 1.6); mist(-1.5, 3.4, .7); }
  const R = 24, y0 = R * Math.tan(-2 * PI / 180), y1 = R * Math.tan(12 * PI / 180);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, y1 - y0, 48, 1, true, PI * .55, PI * .9), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  m.position.y = .92 + (y0 + y1) / 2; m.renderOrder = -.5; return m;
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
 float a=smoothstep(.55,.85,d)*smoothstep(1.,.85,d)*(1.-vT)*.42;if(a<.01)discard;gl_FragColor=vec4(.85,.88,.9,a);}`,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
}

// one cherry petal, with the little notch at its tip
function petalTex() { const c = cv(32, 32), g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(16, 31); g.bezierCurveTo(-2, 20, 4, 2, 13, 2); g.lineTo(16, 7); g.lineTo(19, 2); g.bezierCurveTo(28, 2, 34, 20, 16, 31); g.fill(); return tex(c); }
// petals drifting down from the tree, each one worked out on the GPU from the time
function petalFall(U, map) {
  const n = 26, r = rng(5), A = new Float32Array(n * 4), g = new THREE.InstancedBufferGeometry(); for (let i = 0; i < n; i++) A.set([-1.2 + r() * 4.2, r(), -8.6 + r() * 2.6, r()], i * 4);
  g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setAttribute('a', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ uniforms: { T: U.T, MAP: { value: map }, L: { value: U.amb } }, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 a;uniform float T;varying vec2 vU;void main(){float t=fract(T*(.045+.03*a.w)+a.y);vec3 p=vec3(a.x+sin(t*17.+a.w*9.)*.16-t*.7,mix(1.9,${GD.groundY.toFixed(2)},t),a.z+cos(t*13.+a.w*5.)*.12);
 float r=t*22.+a.w*6.;vec3 q=vec3(position.x*cos(r),position.y*sin(r*.7+1.),position.x*sin(r))*.017;vU=position.xy*.5+.5;gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}`,
    fragmentShader: 'uniform sampler2D MAP;uniform vec3 L;varying vec2 vU;void main(){if(texture2D(MAP,vU).a<.5)discard;gl_FragColor=vec4(vec3(1.,.8,.87)*(L*1.6+.05),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

/* ---------------- the garden ---------------- */
export function buildGarden(parent, renderer, assetBase) {
  const grp = new THREE.Group(); parent.add(grp);
  const sk = newSky(), T = sk.T, shine = { value: 1 }; paintSky(sk, GARDEN_MOODS.storm);
  const IMP = { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) };
  const gy = GD.groundY, TX = -1.45, TZ = -6.55;   // the ground, and where the stone lantern stands
  const U = {
    T, sun: new THREE.Vector3(.25, .9, -.35).normalize(), sunC: new THREE.Vector3(.36, .39, .41), skyC: new THREE.Vector3(.44, .49, .52), gndC: new THREE.Vector3(.1, .12, .1),
    lamp: new THREE.Vector4(TX, gy + .82, TZ, 1.5), lampC: new THREE.Vector3(1.5, .82, .34), amb: new THREE.Vector3(), shine, tea: new THREE.Vector3(2.95, gy + .7, -8.8), mossMap: mossTex(),
  };
  const shared = { T, IMP, lamp: U.lamp, sky: sk, shine };
  // a soft reflection of the grey sky for the wet wood and stone
  let envMap = null;
  try {
    const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), skyMat(sk)));
    const ground = new THREE.Mesh(new THREE.CircleGeometry(10, 24), new THREE.MeshBasicMaterial({ color: 0x1c1f1b })); ground.rotation.x = -PI / 2; ground.position.y = -.4; es.add(ground);
    const pm = new THREE.PMREMGenerator(renderer); envMap = pm.fromScene(es, .03).texture; pm.dispose();
  } catch (e) { }
  const wetStd = (o) => new THREE.MeshStandardMaterial(Object.assign({ envMap, envMapIntensity: .6 }, o));

  // sky, and the hills and cedars in the mist
  const sky = new THREE.Mesh(new THREE.SphereGeometry(26, 32, 16), skyMat(sk)); sky.renderOrder = -1; grp.add(sky);
  const mist = mistLayers(); grp.add(mist);

  // the porch: dark wet boards running along the veranda, a beam along the edge, posts, and the low eave above
  const woodMap = new THREE.TextureLoader().load(assetBase + 'wood.jpg'); woodMap.colorSpace = THREE.SRGBColorSpace; woodMap.wrapS = woodMap.wrapT = THREE.RepeatWrapping; woodMap.repeat.set(3, 1.4); woodMap.anisotropy = 8;
  const bumpMap = new THREE.TextureLoader().load(assetBase + 'wood_bump.jpg'); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.copy(woodMap.repeat);
  const boards = wetStd({ map: woodMap, bumpMap, bumpScale: 1.5, color: 0x8a6a50, roughness: .4 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(GD.porchW * 2, .08, 2.9), boards); floor.position.set(0, -.04, GD.edgeZ + 1.45); grp.add(floor);
  const darkWood = wetStd({ map: woodMap, color: 0x5e463a, roughness: .5 });
  GD.cols.length = 0; const C = GD.cols, frame = [];
  const box = (w, h, d, x, y, z) => frame.push(placed(new THREE.BoxGeometry(w, h, d), x, y, z));
  box(GD.porchW * 2, .2, .14, 0, -.15, GD.edgeZ + .05);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(GD.porchW * 2, .3), new THREE.MeshBasicMaterial({ color: 0x0b0a08 })); under.position.set(0, -.4, GD.edgeZ + .12); grp.add(under);
  for (const x of [-2.1, .4, 3.3]) { const h = GD.eaveY + .2; box(.11, h, .11, x, h / 2 - .02, GD.edgeZ + .07); C.push({ t: 'box', x, y: h / 2 - .02, z: GD.edgeZ + .07, hx: .055, hy: h / 2, hz: .055 }); }
  const eaveMat = new THREE.MeshStandardMaterial({ map: woodMap, color: 0x6b5140, roughness: .85 });
  const eave = new THREE.Mesh(new THREE.PlaneGeometry(GD.porchW * 2.2, 3.6), eaveMat); eave.position.set(0, GD.eaveY + .32, GD.eaveZ + 1.75); eave.rotation.x = PI / 2 - .17; grp.add(eave);
  const raf = []; for (let x = -4.8; x <= 4.8; x += .32) { const g = new THREE.BoxGeometry(.05, .07, 3.6); g.rotateX(-.17); raf.push(placed(g, x, GD.eaveY + .27, GD.eaveZ + 1.75)); } grp.add(new THREE.Mesh(mergeAll(raf), eaveMat));
  box(GD.porchW * 2.2, .16, .05, 0, GD.eaveY + .02, GD.eaveZ); box(GD.porchW * 2, .1, .1, 0, GD.eaveY - .05, GD.edgeZ + .07);
  grp.add(new THREE.Mesh(mergeAll(frame), darkWood));
  C.push({ t: 'box', x: 0, y: GD.eaveY + .02, z: GD.eaveZ, hx: GD.porchW * 1.1, hy: .08, hz: .025 }, { t: 'box', x: 0, y: GD.eaveY - .05, z: GD.edgeZ + .07, hx: GD.porchW, hy: .05, hz: .05 });
  // the house to the right: glowing shoji screens
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.85), new THREE.MeshStandardMaterial({ map: shojiTex(), emissive: 0xffc070, emissiveIntensity: .9, roughness: 1 }));
  sh.material.emissiveMap = sh.material.map; sh.position.set(1.15, .93, 1.6); sh.rotation.y = PI; grp.add(sh);

  /* --- stones and moss --- */
  const stoneMap = stoneTex(), stone = wetStd({ map: stoneMap, vertexColors: true, color: 0xffffff, roughness: .55, envMapIntensity: .4 }), rocks = [];
  wrapAround(stone, 2.6);
  const rock = (g, x, y, z, ry, s) => rocks.push(placed(g, x, y, z, ry, s));
  // stepping stones out to the garden, worn flat
  [[-.45, -1.85, .26], [-.75, -2.55, .24], [-.5, -3.3, .27], [-.95, -4.0, .23], [-1.35, -4.75, .25]].forEach(([x, z, s], i) => {
    const g = rockGeom(i + 3, .5, 0, 16), p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, Math.min(.2 + .012 * Math.sin(p.getX(k) * 4 + i), p.getY(k))); g.computeVertexNormals();
    rock(g, x, gy - .01, z, i, new THREE.Vector3(s * 1.08, s, s * .92));
    C.push({ t: 'ell', x, y: gy - .01, z, rx: s * 1.1, ry: s * .3, rz: s * 1.05 });
  });
  const ROCKS = [[1.2, -4.6, .32], [-1.9, -6.0, .45], [2.1, -5.4, .25], [.35, -8.5, .46], [-3.2, -7.4, .38]];
  ROCKS.forEach(([x, z, s], i) => { rock(rockGeom(i + 11, .95, [.55, .8, .45, .75, .9][i]), x, gy - .03, z, i * 1.7, s * 1.08); C.push({ t: 'ell', x, y: gy - .05, z, rx: s * 1.12, ry: s * .9, rz: s * 1.12 }); });
  // a smaller stone leaning in beside two of them, the way they're always set
  rock(rockGeom(31, .75, .5, 14), 1.55, gy - .02, -4.42, 1, .17); rock(rockGeom(32, .7, .7, 14), -1.42, gy - .02, -5.72, 2, .2);
  grp.add(new THREE.Mesh(mergeAll(rocks), stone));
  const MOUNDS = [[1.9, -6.4, .75, .35], [-.8, -7.6, .9, .38], [2.9, -8.6, .8, .4], [-2.6, -8.4, .7, .3], [.4, -7.0, .45, .18]];
  const moss = new THREE.MeshStandardMaterial({ map: U.mossMap, color: 0x93ad5c, roughness: .95 });
  grp.add(new THREE.Mesh(mergeAll(MOUNDS.map(([x, z, s, h], i) => placed(mossGeom(i * 3 + 1), x, gy - .03, z, 0, new THREE.Vector3(s, h, s * .8)))), moss));
  MOUNDS.forEach(([x, z, s, h]) => C.push({ t: 'ell', x, y: gy - .03, z, rx: s, ry: h, rz: s * .8 }));

  // ground: raked gravel, ringed around the rocks, with islands of moss
  const ISL = [[1.32, -4.55, .42, 0], [-1.8, -5.95, .56, 0], [2.1, -5.4, .3, 0], [TX, TZ, .52, 1], [2.05, -6.75, 1.15, 1], [-2.35, -7.35, 1.0, 1], [-.75, -7.75, 1.0, 1], [.5, -7.35, .72, 1], [3.5, -6.9, .95, 1], [-3.6, -6.3, .8, 1]];
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(34, 25).rotateX(-PI / 2), groundMat(U, ISL)); ground.position.set(0, gy, -12.4); grp.add(ground);
  // puddles
  GD.puddles.forEach((p, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(p.rx * 2.5, p.rz * 2.5), puddleMat(shared, p, i === 0)); m.rotation.x = -PI / 2; m.position.set(p.x, i ? gy + .006 : gy - .025, p.z); m.renderOrder = 1; grp.add(m); });

  const pond = buildPond(grp, U, GD.puddles[0], gy, stone, rockGeom, C, (x, z, k) => ripple(x, z, k));

  /* --- planting --- */
  const fine = new Foliage('fine'), needle = new Foliage('needle'), cherry = new Foliage('cherry'), cane = new Foliage('bamboo'), broad = new Foliage('broad'), wood = [];
  // clipped azaleas
  [[2.4, -6.2, .55], [1.6, -7.0, .45], [-2.2, -7.2, .5], [-1.4, -8.2, .62], [3.6, -6.8, .6], [-3.5, -6.0, .55]].forEach(([x, z, s], i) => {
    fine.mass(new THREE.Vector3(x, gy + s * .25, z), s, s * .72, s * .88, { n: Math.round(300 * s + 60), size: .115, col: ['#33562a', '#3d6330', '#2f5230'][i % 3], seed: i + 3, flat: .8, lump: .05, sway: .15 });
    C.push({ t: 'ell', x, y: gy + s * .35, z, rx: s * .95, ry: s * .7, rz: s * .9 });
  });
  // grasses at the foot of the lantern and the rocks
  for (const [x, z, s] of [[-1.72, -6.3, .15], [-1.2, -6.32, .13], [1.02, -4.42, .1], [-2.25, -5.72, .15], [.55, -7.9, .16], [2.9, -6.2, .15]]) needle.mass(new THREE.Vector3(x, gy + s * .5, z), s * .7, s * .4, s * .7, { n: 12, size: s * .9, col: '#3f5a2b', seed: x * 9 | 0, sway: .8 });

  const bark = wetStd({ ...barkMaps(true), bumpScale: 2, color: 0xcabfb4, roughness: .7, envMapIntensity: .3 });
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), cap = (a, b, r) => C.push({ t: 'cap', ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r });
  // Garden bonsai (niwaki): old black pines, trained for decades. A thick trunk that twists as it climbs, and flat clouds
  // of needles held out on bare arms. d: which way it leans; pads: [how far up, how far out, how big]
  const PINE = ['#2d4f33', '#335738', '#294a31'];
  const niwaki = (x, z, ht, d, seed, pads) => {
    const r = rng(seed), at = V3(x, gy, z), pts = [[0, -.05], [.1, .1], [.3, .26], [.16, .45], [-.08, .6], [.1, .78], [.26, .92]].map(([a, b], i) => V3(a * d * ht * .72, b * ht, Math.sin(i * 1.9 + seed) * ht * .05).add(at)), cu = new THREE.CatmullRomCurve3(pts);
    wood.push(limb(pts, ht * .062, ht * .018, 22, 10, .8)); for (let k = 0; k < 6; k++) cap(cu.getPoint(k / 6), cu.getPoint((k + 1) / 6), ht * .045);
    const puff = (c, s, i) => { needle.mass(c, s, s * .3, s * .74, { n: Math.round(60 + 200 * s), size: .125, col: PINE[i % 3], seed: seed * 5 + i, flat: .75, lump: .07, sway: .25 }); needle.mass(V3(c.x + (r() - .5) * s * .9, c.y + s * .13, c.z), s * .5, s * .24, s * .42, { n: Math.round(26 + 70 * s), size: .12, col: PINE[(i + 1) % 3], seed: seed * 9 + i, flat: .7, sway: .25 }); C.push({ t: 'ell', x: c.x, y: c.y, z: c.z, rx: s * .95, ry: s * .32, rz: s * .72 }); };
    pads.forEach(([t, out, s, dz = 0], i) => { const a = cu.getPoint(t), b = V3(a.x + out * d, a.y + .05 + Math.abs(out) * .05, a.z + dz); wood.push(limb([a, V3(a.x + out * d * .45, a.y - .06, a.z + dz * .4), V3(b.x - out * d * .15, b.y - .05, b.z), b], ht * .024, ht * .009, 8, 6)); puff(b.clone().add(V3(0, s * .1, 0)), s, i); });
    const top = cu.getPoint(1); puff(top.clone().add(V3(0, .04, 0)), ht * .17, 9);
  };
  niwaki(-2.45, -8.7, 2.5, 1, 3, [[.33, -.62, .42], [.5, .72, .46, .15], [.68, -.56, .36], [.84, .5, .33]]);
  niwaki(-.75, -10.1, 1.9, -1, 12, [[.36, .55, .38], [.52, -.5, .34], [.74, .42, .28]]);
  niwaki(3.7, -7.5, 2.2, -1, 21, [[.35, .5, .4], [.5, -.6, .4], [.7, .5, .34], [.86, -.3, .28]]);
  // A cherry tree in full blossom, leaning out toward the water
  const PINK = ['#f0bccb', '#eaa9bd', '#f6cfd8', '#e79db4'];
  {
    const x = 1.55, z = -8.35, B = [[0, -.05, 0], [-.08, .3, .03], [.05, .62, .06], [-.02, .95, .1]].map(p => V3(x + p[0], gy + p[1], z + p[2])); wood.push(limb(B, .135, .085, 12, 11, .9)); cap(B[0], B[3], .11);
    const fork = B[3], arms = [[[-.35, 1.32, .25], [-.85, 1.62, .5], [-1.45, 1.72, .7]], [[-.15, 1.4, -.1], [-.4, 1.95, -.1], [-.6, 2.4, 0]], [[.25, 1.35, .1], [.6, 1.85, .2], [.95, 2.25, .15]], [[.4, 1.2, .3], [.95, 1.5, .5], [1.5, 1.62, .55]], [[.05, 1.4, .1], [.12, 2.0, .15], [.1, 2.65, .1]]];
    const mass = (c, s, i) => { cherry.mass(c, s, s * .62, s * .85, { n: Math.round(40 + 190 * s), size: .17, col: PINK[i % 4], seed: 70 + i, lump: .26, hue: .02, sway: .9 }); C.push({ t: 'ell', x: c.x, y: c.y, z: c.z, rx: s * .9, ry: s * .55, rz: s * .8 }); };
    let n = 0; for (const A of arms) { const p = A.map(q => V3(x + q[0], gy + q[1], z + q[2])); wood.push(limb([fork, ...p], .062, .014, 12, 8)); cap(fork, p[1], .045); mass(p[2], .46, n++); mass(p[1].clone().add(V3(.05, .16, .05)), .36, n++); mass(p[2].clone().lerp(p[1], .45).add(V3(0, .2, -.12)), .4, n++); }
    // a few boughs hang down over the pond
    for (const [a, b, c] of [[-1.75, 1.42, .85], [-1.2, 1.28, .8], [1.65, 1.3, .7]]) cherry.mass(V3(x + a, gy + b, z + c), .2, .26, .2, { n: 30, size: .13, col: PINK[0], seed: a * 90 | 0, lump: .3, sway: 1.6 });
  }
  // a stand of bamboo rising behind the fence
  const canes = []; for (let i = 0; i < 26; i++) { const r = rng(i + 400), x = i < 15 ? -5.4 + i * .2 + r() * .2 : 2.9 + (i - 15) * .24 + r() * .2, z = -11.6 - r() * 1.1, h = 2.5 + r() * 1.0, lean = (r() - .5) * .5; canes.push(limb([V3(x, gy, z), V3(x + lean * .3, gy + h * .55, z), V3(x + lean, gy + h, z)], .032, .012, 6, 6)); for (let k = 0; k < 4; k++) { const t = .5 + k * .16; cane.mass(V3(x + lean * t * t + (r() - .5) * .3, gy + h * t, z + (r() - .5) * .2), .3, .24, .2, { n: 9, size: .19, col: ['#46633a', '#527042', '#3d5834'][k % 3], seed: i * 5 + k, lump: .2, sway: 1.5 }); } }
  grp.add(new THREE.Mesh(mergeAll(canes), new THREE.MeshStandardMaterial({ color: 0x6f8450, roughness: .5 })));
  // two potted bonsai on a low bench beside the water
  const potG = [], bx = 2.0, bz = -5.95;
  const table = [placed(new THREE.BoxGeometry(.72, .035, .26), bx, gy + .3, bz, -.25)]; for (const s of [-.3, .3]) table.push(placed(new THREE.BoxGeometry(.04, .29, .2), bx + s * Math.cos(.25), gy + .145, bz + s * Math.sin(.25), -.25)); grp.add(new THREE.Mesh(mergeAll(table), darkWood));
  C.push({ t: 'box', x: bx, y: gy + .16, z: bz, hx: .36, hy: .16, hz: .13, ry: -.25 });
  for (const [o, kind, col] of [[-.18, needle, '#38593a'], [.19, fine, '#c2562c']]) {
    const x = bx + o, z = bz + o * .25, y = gy + .32; potG.push(placed(new THREE.CylinderGeometry(.1, .075, .055, 20), x, y + .03, z, 0, new THREE.Vector3(1, 1, .7))); 
    const p = [V3(x - .01, y + .05, z), V3(x + .035, y + .1, z), V3(x - .02, y + .15, z), V3(x + .02, y + .21, z)]; wood.push(limb(p, .015, .006, 8, 7, .6));
    for (const [a, b, s] of [[-.075, .14, .06], [.075, .175, .058], [.015, .24, .062]]) { kind.mass(V3(x + a, y + b, z), s, s * .45, s * .8, { n: 22, size: .042, col, seed: (a * 100 | 0) + 60, flat: .5, sway: .1 }); wood.push(limb([p[2], V3(x + a * .6, y + b - .02, z), V3(x + a, y + b, z)], .006, .003, 4, 5)); }
  }
  grp.add(new THREE.Mesh(mergeAll(potG), wetStd({ color: 0x33506a, roughness: .28, envMapIntensity: .8 })));
  // darker trees just the other side of the fence, kept low enough to leave the sky open
  for (let i = 0; i < 13; i++) { const r = rng(i + 90), s = .75 + r() * .6, x = -9 + i * 1.5 + r() * .7, z = -12.2 - r() * 1.8, y = gy + .95 + r() * .55; broad.mass(new THREE.Vector3(x, y, z), s * 1.15, s * .85, s, { n: 60, size: .3, col: ['#3d5a44', '#466349', '#38543f'][i % 3], seed: i + 20, lump: .2, sway: .5 }); }
  // petals: on the moss, on the gravel, and one now and then still coming down
  const fl = rng(18), NL = 420, lg = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), petalT = petalTex(), lm = new THREE.MeshStandardMaterial({ map: petalT, alphaTest: .5, side: THREE.DoubleSide, roughness: .5 }), fallen = new THREE.InstancedMesh(lg, lm, NL), M = new THREE.Matrix4();
  for (let i = 0; i < NL; i++) { let x, z; do { const a = fl() * PI * 2, d = Math.pow(fl(), .75) * 3.2; x = 1.0 + Math.cos(a) * d; z = -7.4 + Math.sin(a) * d * .8; } while (inPuddle(x, z, .25) === GD.puddles[0] && fl() < .8); const s = .02 + fl() * .014; let y = inPuddle(x, z, .25) === GD.puddles[0] ? gy - .02 : gy + .012; for (const [mx, mz, ms, mh] of MOUNDS) { const q = 1 - ((x - mx) / ms) ** 2 - ((z - mz) / (ms * .8)) ** 2; if (q > 0) y = Math.max(y, gy - .015 + mh * Math.sqrt(q)); } M.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((fl() - .5) * .5, fl() * 7, (fl() - .5) * .5)), new THREE.Vector3(s, s, s)); fallen.setMatrixAt(i, M); fallen.setColorAt(i, new THREE.Color(PINK[fl() * 4 | 0])); }
  fallen.renderOrder = 2; fallen.frustumCulled = false; grp.add(fallen);
  grp.add(petalFall(U, petalT));
  grp.add(new THREE.Mesh(mergeAll(wood), bark), needle.build(U, { wet: .7, wind: .6 }), fine.build(U, { wet: .6, wind: .5 }), cherry.build(U, { wet: .2 }), cane.build(U, { wet: .5 }), broad.build(U, { wind: .5 }));

  // stone lantern (tōrō), lit
  const lat = (pts, n) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n).toNonIndexed(), tg = [];
  const six = (pts, y) => { const g = lat(pts, 6); g.computeVertexNormals(); tg.push(placed(g, TX, gy + y, TZ, .3)); }, rnd = (pts, y) => { const g = lat(pts, 16); g.deleteAttribute('normal'); const q = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 16); tg.push(placed(q, TX, gy + y, TZ)); };
  six([[.28, 0], [.27, .07], [.2, .1], [.15, .15], [0, .15]], 0); rnd([[.1, .13], [.082, .18], [.078, .33], [.092, .35], [.092, .39], [.078, .41], [.08, .56], [.1, .62]], 0);
  six([[.1, 0], [.2, .06], [.23, .09], [.23, .13], [0, .13]], .6); six([[.3, 0], [.345, .015], [.33, .045], [.2, .09], [.1, .16], [.06, .21], [0, .21]].map(p => p), .95); six([[0, -.001], [.3, 0]], .95); rnd([[.05, 0], [.035, .03], [.062, .07], [.05, .11], [.012, .155], [0, .165]], 1.15);
  for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4 + .3; tg.push(placed(new THREE.BoxGeometry(.05, .24, .05).toNonIndexed(), TX + Math.sin(a) * .145, gy + .84, TZ + Math.cos(a) * .145, a)); }
  const tgm = mergeAll(tg), tc = new Float32Array(tgm.attributes.position.count * 3), tn = tgm.attributes.normal, tp = tgm.attributes.position;
  for (let i = 0; i < tn.count; i++) { const w = Math.sin(tp.getX(i) * 31) * Math.cos(tp.getZ(i) * 27) * .2, m = clamp((tn.getY(i) - .55 + w) * 1.6, 0, .75) * (tp.getY(i) > gy + .9 || tp.getY(i) < gy + .2 ? 1 : .3); tc.set([.44 + (.2 - .44) * m, .44 + (.29 - .44) * m, .42 + (.08 - .42) * m], i * 3); } tgm.setAttribute('color', new THREE.BufferAttribute(tc, 3));
  grp.add(new THREE.Mesh(tgm, stone));
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffc878 }), core = new THREE.Mesh(placed(new THREE.BoxGeometry(.19, .21, .19), TX, gy + .84, TZ, .3), flameMat); grp.add(core);
  const haloT = (() => { const c = cv(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,196,110,.75)'); q.addColorStop(.3, 'rgba(255,170,80,.24)'); q.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return tex(c); })();
  const halo = (x, y, z, s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .55 })); m.position.set(x, y, z); m.scale.set(s, s, 1); m.renderOrder = 2; grp.add(m); return m; };
  const glow = halo(TX, gy + .84, TZ + .2, 1.1);
  C.push({ t: 'cap', ax: TX, ay: gy, az: TZ, bx: TX, by: gy + .1, bz: TZ, r: .26 }, { t: 'cap', ax: TX, ay: gy, az: TZ, bx: TX, by: gy + .62, bz: TZ, r: .09 },
    { t: 'cap', ax: TX, ay: gy + .7, az: TZ, bx: TX, by: gy + 1.02, bz: TZ, r: .2 }, { t: 'ell', x: TX, y: gy + 1.04, z: TZ, rx: .34, ry: .12, rz: .34 });
  const lantern = new THREE.PointLight(0xffa850, 1.6, 4, 1.6); lantern.position.set(TX, gy + .82, TZ + .25); grp.add(lantern);

  // bamboo fence along the back: every pole its own shade, nodes along it, and dark twine at the rails
  const FZ = -10.9, bam = new THREE.MeshStandardMaterial({ map: (() => { const c = cv(16, 128), g = c.getContext('2d'); g.fillStyle = '#e8e2d0'; g.fillRect(0, 0, 16, 128); for (const y of [18, 62, 104]) { g.fillStyle = 'rgba(80,68,46,.5)'; g.fillRect(0, y, 16, 2); g.fillStyle = 'rgba(255,255,240,.5)'; g.fillRect(0, y + 2, 16, 2); } const r = rng(2); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(90,80,50,${r() * .18})`; g.fillRect(r() * 16, r() * 128, 1, 10 + r() * 30); } return tex(c); })(), roughness: .5 });
  const poles = Math.round(17 / .047), im = new THREE.InstancedMesh(new THREE.CylinderGeometry(.0225, .0225, 1.6, 7, 1, true), bam, poles), bc = rng(5), BC = ['#8f8460', '#9c9068', '#7c7556', '#a39a74', '#86805f'];
  for (let i = 0; i < poles; i++) { M.compose(new THREE.Vector3(-8.5 + i * .047, gy + .765 + bc() * .05, FZ + (i % 2) * .01), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), bc() * 6), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, M); im.setColorAt(i, new THREE.Color(BC[bc() * 5 | 0]).multiplyScalar(.95 + bc() * .22)); } grp.add(im);
  const rail = [], twine = []; for (const y of [.35, .95, 1.45]) { const g = new THREE.CylinderGeometry(.03, .03, 17, 8); g.rotateZ(PI / 2); rail.push(placed(g, 0, gy + y, FZ + .05)); for (let x = -8.1; x < 8.2; x += .6) twine.push(placed(new THREE.BoxGeometry(.022, .075, .05), x + (y * 7 % 1) * .3, gy + y, FZ + .06)); }
  grp.add(new THREE.Mesh(mergeAll(rail), new THREE.MeshStandardMaterial({ color: 0x8c8260, roughness: .5 })));
  for (let x = -7.2; x <= 7.2; x += 1.8) twine.push(placed(new THREE.CylinderGeometry(.045, .045, 1.78, 8), x, gy + .88, FZ + .07));
  grp.add(new THREE.Mesh(mergeAll(twine), new THREE.MeshStandardMaterial({ color: 0x2e2822, roughness: .8 })));

  // a small tea house in the corner, lights on
  const th = new THREE.Group(); th.position.set(3.4, gy, -9.6); th.rotation.y = -.5; grp.add(th);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1.2), new THREE.MeshStandardMaterial({ color: 0x9a8a72, roughness: .95 })); wall.position.y = .575; th.add(wall);
  const tim = []; for (const x of [-.75, -.47, .47, .75]) tim.push(placed(new THREE.BoxGeometry(.06, 1.18, .06), x, .59, .6)); for (const y of [.03, .36, .95, 1.16]) tim.push(placed(new THREE.BoxGeometry(1.56, .055, .05), 0, y, .6)); for (const z of [-.6, 0, .6]) for (const x of [-.75, .75]) tim.push(placed(new THREE.BoxGeometry(.06, 1.18, .06), x, .59, z)); tim.push(placed(new THREE.BoxGeometry(1.7, .06, .4), 0, .12, .78));
  th.add(new THREE.Mesh(mergeAll(tim), darkWood));
  const win = new THREE.Mesh(new THREE.PlaneGeometry(.9, .56), new THREE.MeshBasicMaterial({ map: shojiTex(), color: 0xffdca8 })); win.position.set(0, .655, .612); th.add(win);
  // a thatched roof, sweeping out toward the eaves
  const rp = [[1.38, 0], [1.36, .07], [1.05, .19], [.72, .4], [.42, .68], [.2, .86], [0, .88]], roofG = lat(rp, 4); roofG.rotateY(PI / 4); roofG.computeVertexNormals(); const roof = new THREE.Mesh(roofG, wetStd({ map: noiseTex('#8a8378', (k) => `rgba(${40 + k * 120},${38 + k * 112},${34 + k * 100},.35)`, 3), color: 0x8a847c, roughness: .75, envMapIntensity: .35, side: THREE.DoubleSide })); roof.position.y = 1.12; roof.scale.set(1.12, 1, .98); th.add(roof);
  const ridgeP = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .62, 8).rotateZ(PI / 2), darkWood); ridgeP.position.y = 1.99; th.add(ridgeP);
  C.push({ t: 'box', x: 3.4, y: gy + .575, z: -9.6, hx: .75, hy: .575, hz: .6, ry: -.5 }, { t: 'ell', x: 3.4, y: gy + 1.2, z: -9.6, rx: 1.15, ry: .55, rz: 1.15 });
  const thLight = new THREE.PointLight(0xffb060, 1.2, 3, 1.5); thLight.position.set(3.2, gy + .7, -9.0); grp.add(thLight); const teaHalo = halo(3.05, gy + .66, -8.75, 1.5);

  // rain: streaks everywhere beyond the eave, heavier drips off the eave's edge, and splashes on the ground
  const rain = rainLines(2600, { x0: -7, x1: 7, z0: GD.eaveZ - .05, z1: -15, y0: GD.groundY, y1: 7 }, { T, sp: 7.5, len: .17, alpha: .34, bias: 1.6, seed: 5 }); grp.add(rain);
  const drips = rainLines(70, { y0: GD.groundY, y1: GD.eaveY - .04 }, { T, sp: 4.2, len: .09, alpha: .8, seed: 9, xs: (i, r) => -4.5 + i * .13 + r() * .03, zs: () => GD.eaveZ - .02 }); grp.add(drips);
  const splashes = splashPoints(700, T, r => { const z = -1.9 - Math.pow(r(), 1.3) * 11; return [(r() - .5) * (6 + (-z) * 1.1), GD.groundY + .01, z]; }); grp.add(splashes);
  const dripSplash = splashPoints(60, T, r => [-4.5 + r() * 9, GD.groundY + .01, GD.eaveZ - .02], 1.3); grp.add(dripSplash);

  // spray from something landing in water
  const NS = 120, sp = new Float32Array(NS * 3), sv = []; for (let i = 0; i < NS; i++) { sv.push({ life: 9, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0 }); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const spray = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfd8dc, size: .018, transparent: true, opacity: .8, depthWrite: false })); spray.frustumCulled = false; grp.add(spray);
  let si = 0, ii = 0;
  function splash(p, k = 1) {
    if (inPuddle(p.x, p.z, .1) === GD.puddles[0]) pond.scare(p);
    const n = Math.round(14 + 40 * k);
    for (let i = 0; i < n; i++) { const d = sv[si = (si + 1) % NS], a = Math.random() * PI * 2, s = (.4 + Math.random() * 1.2) * (.5 + k * .6); Object.assign(d, { life: 0, x: p.x, y: GD.groundY + .02, z: p.z, vx: Math.cos(a) * s * .6, vz: Math.sin(a) * s * .6, vy: 1 + Math.random() * 2.2 * k }); }
    ripple(p.x, p.z, k);
  }
  function ripple(x, z, k = .5) { IMP.value[ii = (ii + 1) % 6].set(x, z, T.value, k); }

  // lights: soft overcast daylight from above, a little warmth from the house behind you
  const hemi = new THREE.HemisphereLight(0xc4d0d6, 0x3c4038, 1.7); grp.add(hemi);
  const sun = new THREE.DirectionalLight(0xdce4e8, .9); sun.position.set(1.5, 6, -2); grp.add(sun);
  const house = new THREE.PointLight(0xffc488, 1.3, 0, 1.4); house.position.set(.4, 1.3, 1.2); grp.add(house);

  const dbs = new THREE.Vector2();
  function update(t, dt, cam, book) {
    T.value = t; pond.update(t, dt, book);
    if (cam) { renderer.getDrawingBufferSize(dbs); shared_PX.value = dbs.y / (2 * Math.tan(cam.fov * PI / 360)); }
    const fk = .92 + .08 * Math.sin(t * 9.1) * Math.sin(t * 3.7); lantern.intensity = 1.6 * fk * mood.lamp; glow.material.opacity = Math.min(1, .5 * fk * mood.lamp); U.lampC.set(1.5, .82, .34).multiplyScalar(fk * mood.lamp * .8);
    const p = spray.geometry.attributes.position;
    for (let i = 0; i < NS; i++) { const d = sv[i]; if (d.life < 1.2) { d.life += dt; d.vy -= 9.8 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < GD.groundY) { d.life = 9; d.y = -99; } } p.setXYZ(i, d.x, d.life < 1.2 ? d.y : -99, d.z); }
    p.needsUpdate = true;
  }
  let mood = GARDEN_MOODS.storm;
  function setMood(name) {
    const m = mood = GARDEN_MOODS[name] || GARDEN_MOODS.storm; paintSky(sk, m); shine.value = m.shine;
    U.amb.set(...m.amb); U.sunC.set(...m.sun); U.skyC.set(...m.sky); U.gndC.set(...m.gnd);
    hemi.intensity = m.hemi; hemi.color.set(m.hemiC); sun.intensity = m.dir; mist.material.color.setRGB(...m.mist);
    rain.material.uniforms.AL.value = .34 * m.rain; drips.material.uniforms.AL.value = .7 * m.rain; thLight.intensity = 1.2 * m.lamp; teaHalo.material.opacity = Math.min(.9, .4 * m.lamp);
    return { fog: m.haze, expo: m.expo };
  }
  setMood('storm');
  return { grp, update, splash, ripple, envMap, setMood, pond };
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
