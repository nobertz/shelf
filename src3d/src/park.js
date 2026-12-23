// Sunny park: reading on a bench at the edge of a big shade tree, looking out over a mown lawn.
// A path, a lamppost, a flower bed, another bench, a picnic blanket, trees all round, butterflies, and a blue sky
// with fair-weather clouds. Same coordinates as the other rooms: the viewer sits at the origin looking toward -z,
// and here the lawn is the floor, y = 0 (it only starts to rise well past anywhere you can throw).
import * as THREE from 'three';
import { Foliage, noiseMap, barkMaps, limb, mergeAll, placed, rng, cv } from './foliage.js';

const PI = Math.PI;
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

// the lawn you can throw onto, and the solid things on it
export const PK = {
  groundY: 0,
  // the dogs roam this part of the lawn
  x0: -5.2, x1: 5.2, z0: -11.5, z1: -1.0,
  // where a dog brings things back to: just past your feet
  drop: new THREE.Vector3(.05, 0, -1.45),
  cols: [],   // for thrown things (same shapes as the garden's)
  obst: [],   // circles on the ground the dogs walk around: {x, z, r}
};
// past the far trees the ground climbs gently, so the grass runs right up to the trees at the back
const rise = z => { const k = Math.min(1, Math.max(0, (-12.6 - z) / 14)); return 2.1 * k * k * (3 - 2 * k); };

/* ---------------- textures ---------------- */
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

/* ---------------- the lawn ---------------- */
// One picture of the whole lawn from above, 28 m across: red is sunlight (dappled under the trees), green is the
// gravel path, blue is where no grass grows (path, flower bed, blanket). The ground and every blade of grass read
// from the same picture, so they always agree.
const MAP = { x: -14, z: -26, s: 28 };
function lawnMap(paint) {
  const N = 1024, c = cv(N, N), g = c.getContext('2d'), k = N / MAP.s;
  const X = x => (x - MAP.x) * k, Z = z => (z - MAP.z) * k;
  const layer = fn => { const a = cv(N, N), b = a.getContext('2d'); fn(b); return a; };
  const shade = layer(b => paint.shade(b, X, Z, k)), path = layer(b => paint.path(b, X, Z, k)), bare = layer(b => paint.bare(b, X, Z, k));
  const get = a => a.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, N, N).data, S = get(shade), P = get(path), B = get(bare), im = g.createImageData(N, N), d = im.data;
  for (let i = 0; i < d.length; i += 4) { d[i] = 255 - S[i + 3]; d[i + 1] = P[i + 3]; d[i + 2] = Math.max(P[i + 3], B[i + 3]); d[i + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 4; return t;
}
const LAWN_GLSL = `
uniform sampler2D NZ,LM;uniform vec3 SUNC,AMB,LMPC;uniform vec3 LMP[2];
vec2 lmUV(vec2 p){return (p-vec2(${MAP.x.toFixed(1)},${MAP.z.toFixed(1)}))/${MAP.s.toFixed(1)};}
// soft stripes from the mower, and a slow drift of greener and yellower patches
vec3 lawnCol(vec2 p,float n,float m){
 float st=smoothstep(-.55,.55,sin(dot(p,vec2(.97,.24))*2.45));
 vec3 c=mix(vec3(.118,.27,.028),vec3(.205,.385,.05),st*.5+n*.5);
 return c*(.8+.4*m);}
vec3 lawnLight(float sun,vec2 p){vec3 l=AMB+SUNC*mix(.1,1.,sun);for(int i=0;i<2;i++){vec2 d=p-LMP[i].xy;float q=dot(d,d);l+=LMPC*(1./(1.+q*.42)-.03*step(q,60.))*step(q,60.);}return l;}`;
function groundMat(U) {
  return new THREE.ShaderMaterial({
    uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { NZ: { value: noiseMap() }, LM: U.LM, SUNC: { value: U.sunC }, AMB: { value: U.amb }, LMPC: { value: U.lampC }, LMP: { value: U.lamps } }), fog: true,
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`,
    fragmentShader: `varying vec3 vW;
#include <common>
#include <fog_pars_fragment>
${LAWN_GLSL}
void main(){vec2 p=vW.xz;vec4 L=texture2D(LM,lmUV(p));
 float n=texture2D(NZ,p*.043).r,m=texture2D(NZ,p*.19).g,f=texture2D(NZ,p*1.7).b,ff=texture2D(NZ,p*vec2(5.1,3.3)).r;
 vec3 c=lawnCol(p,n,m)*(.62+.42*f)*(.78+.44*ff);
 // gravel: fine, pale and dry, with a soft worn edge where the grass creeps in
 float e=smoothstep(.36,.62,L.g+(ff-.5)*.3);
 vec3 gr=vec3(.47,.385,.275)*(.72+.34*texture2D(NZ,p*3.1).b+.3*(texture2D(NZ,p*9.7).r-.5)+.22*(m-.5));
 vec3 soil=vec3(.055,.034,.02)*(.7+.6*ff);
 c=mix(c,soil,smoothstep(.4,.7,L.b)*(1.-step(.02,L.g)));c=mix(c,gr,e);
 gl_FragColor=vec4(c*lawnLight(L.r,p),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`,
  });
}
// Real blades, in two sets. The near set is a dense square of grass that moves along with whatever you're looking at
// (each blade stays put in the world: only the ones that fall out of the square reappear on its other side). The far
// set covers the whole lawn right back to the trees. Every blade starts out exactly the colour of the ground it
// stands on and is only a little lighter at the tip, so together they read as turf and not as spikes.
function grass(n, U, near) {
  const r = rng(near ? 31 : 32), B = new Float32Array(n * 2), A = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    if (near) B.set([r(), r()], i * 2);
    else { const z = -.7 - Math.pow(r(), .85) * 22.6, w = Math.min(13.5, 2 + -z * .75); B.set([(r() - .5) * 2 * w, z], i * 2); }
    A.set([r(), r(), r() * PI, r()], i * 4);
  }
  const g = new THREE.InstancedBufferGeometry(); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -.8, .55, 0, .8, .55, 0, 0, 1, 0], 3)); g.instanceCount = n;
  g.setAttribute('b', new THREE.InstancedBufferAttribute(B, 2)); g.setAttribute('a', new THREE.InstancedBufferAttribute(A, 4));
  const L = near ? 5 : 0;
  const m = new THREE.ShaderMaterial({
    uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { NZ: { value: noiseMap() }, LM: U.LM, SUNC: { value: U.sunC }, AMB: { value: U.amb }, LMPC: { value: U.lampC }, LMP: { value: U.lamps }, T: U.T, FC: U.FC, DOGS: U.DOGS }), fog: true, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 b;attribute vec4 a;uniform float T;uniform vec2 FC;uniform vec3 DOGS[4];varying vec3 vC;
#include <common>
#include <fog_pars_vertex>
${LAWN_GLSL}
void main(){
 ${near ? `vec2 p=(b+floor(FC/${L.toFixed(1)}-b+.5))*${L.toFixed(1)};vec2 e=abs(p-FC)/${(L / 2).toFixed(1)};float ed=1.-smoothstep(.72,1.,max(e.x,e.y));` : `vec2 p=b;vec2 e=abs(p-FC)/2.5;float ed=mix(.7,1.,smoothstep(.6,1.,max(e.x,e.y)));`}
 vec4 M=texture2D(LM,lmUV(p));ed*=1.-smoothstep(.25,.5,M.b);
 float n=texture2D(NZ,p*.043).r,m=texture2D(NZ,p*.19).g;float k=position.y;
 float dist=distance(cameraPosition.xz,p);
 float h=(.022+.022*a.x+.016*m)*ed*${near ? '1.' : '1.15'},w=(.0027+.0018*a.y)*(1.+dist*${near ? '.24' : '.3'});
 float ca=cos(a.z),sa=sin(a.z);
 // turn each blade most of the way to face you, so none is seen as a thin dark sliver
 vec2 tc=normalize(cameraPosition.xz-p);vec2 rt=normalize(vec2(tc.y,-tc.x)+vec2(ca,sa)*.55);
 vec2 lean=vec2(cos(a.w*6.283),sin(a.w*6.283))*(.25+.5*a.x);
 float wi=sin(T*1.5+p.x*1.1+p.y*.8)*.6+sin(T*2.7+p.x*2.9)*.3;lean+=vec2(wi,wi*.5)*.28;
 float down=0.;for(int i=0;i<4;i++){vec2 d=p-DOGS[i].xy;float dd=length(d);float q=smoothstep(DOGS[i].z*1.6,DOGS[i].z*.5,dd);down=max(down,q);lean+=d/max(dd,.001)*q*1.4;}
 vec3 w3=vec3(p.x+rt.x*position.x*w+lean.x*h*k*k,h*k*(1.-down*.6),p.y+rt.y*position.x*w+lean.y*h*k*k);
 ${near ? '' : `float q=clamp((-12.6-p.y)/14.,0.,1.);w3.y+=2.1*q*q*(3.-2.*q);`}
 vec4 mvPosition=viewMatrix*vec4(w3,1.);gl_Position=projectionMatrix*mvPosition;
 float far=smoothstep(3.,13.,dist);
 vec3 c=lawnCol(p,n,m);c=mix(c,c*vec3(1.25,1.12,.8),a.y*a.y*.6);
 vC=c*mix(mix(.74,1.24,k),mix(.84,1.12,k),far)*(.86+.28*a.x)*lawnLight(M.r,p);
 #include <fog_vertex>
}`,
    fragmentShader: `varying vec3 vC;
#include <common>
#include <fog_pars_fragment>
void main(){gl_FragColor=vec4(vC,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = -.1; return mesh;
}

/* ---------------- sky ---------------- */
// fair-weather cumulus: rounded tops lit by the sun, soft grey undersides, drifting very slowly
// What time of day it is. 'day' is the park as you know it; the other two aren't in the app yet.
// top/hor: the sky. lit/shade: the clouds. haze: along the horizon. glow [r, g, b, how much] around the sun at [azimuth, height].
// dir: where the light comes from. sun/sky/gnd/amb: how strong and what colour. lamp: the lampposts. thru: light through the leaves.
export const PARK_MOODS = {
  day: { top: [.25, .5, .87], hor: [.72, .86, .965], lit: [1, .998, .985], shade: [.66, .735, .845], haze: [.8, .895, .945], glow: [0, 0, 0, 0], at: [0, 1.2], night: 0, dir: [3.5, 8, 4.5], sun: [1.24, 1.13, .92], sky: [.5, .62, .78], gnd: [.2, .27, .1], amb: [.34, .42, .46], lamp: [0, 0, 0], thru: 0, depth: 1, woods: [1, 1, 1], hemi: [0xd6ecff, 0x8aa860, 1.7], sunL: [0xfff2dc, 3.2], fill: .35, fog: [.812, .886, .925], expo: 1.12 },
  sunset: { top: [.33, .4, .66], hor: [.98, .7, .46], lit: [1, .72, .5], shade: [.55, .4, .52], haze: [1, .74, .46], glow: [1, .6, .22, 1], at: [-.06, .29], night: 0, dir: [-1.7, 2.7, -7.6], sun: [1.35, .72, .3], sky: [.42, .37, .47], gnd: [.2, .15, .07], amb: [.36, .32, .37], lamp: [.42, .27, .11], thru: 1.5, depth: 1, woods: [1.05, .72, .56], hemi: [0xf0c8b8, 0x7a6a40, 1.35], sunL: [0xffa860, 2.6], fill: .5, fog: [.96, .74, .56], expo: 1.08 },
  night: { top: [.022, .035, .09], hor: [.075, .11, .21], lit: [.24, .29, .42], shade: [.06, .08, .15], haze: [.1, .14, .24], glow: [.5, .62, .9, .5], at: [-.03, .345], night: 1, dir: [1.6, 5, -6], sun: [.13, .18, .3], sky: [.05, .075, .14], gnd: [.012, .018, .025], amb: [.035, .055, .1], lamp: [1.3, .82, .36], thru: .25, depth: .75, woods: [.13, .19, .3], hemi: [0x7f9ad8, 0x20281c, .42], sunL: [0xa8c0ff, .75], fill: .15, fog: [.075, .105, .18], expo: 1.12 },
};
function skyMat() {
  const v = () => ({ value: new THREE.Vector3() });
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, NZ: { value: noiseMap() }, TOP: v(), HOR: v(), LIT: v(), SHD: v(), HAZ: v(), GLO: { value: new THREE.Vector4() }, AT: { value: new THREE.Vector2() }, NIGHT: { value: 0 } }, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec3 vD;uniform float T,NIGHT;uniform sampler2D NZ;uniform vec3 TOP,HOR,LIT,SHD,HAZ;uniform vec4 GLO;uniform vec2 AT;
const float OFFX=.0,OFFY=.0;
// how thick the cloud is at a point: big slow shapes, broken up by rounded puffs on puffs
float dens(vec2 q){
 float big=texture2D(NZ,q*vec2(.42,.62)).r*.66+texture2D(NZ,q*vec2(.9,1.2)+.31).g*.34;
 float puff=1.-(texture2D(NZ,q*vec2(1.5,1.8)+vec2(.37,T*.0004)).b*.56+texture2D(NZ,q*vec2(3.7,4.1)+vec2(T*.0008,.2)).b*.29+texture2D(NZ,q*vec2(8.3,9.1)+.6).b*.15);
 return big+(puff-.4)*.34;}
void main(){vec3 d=normalize(vD);float el=asin(clamp(d.y,-1.,1.)),az=atan(d.x,-d.z);
 vec3 col=mix(HOR,TOP,pow(clamp(el/1.1,0.,1.),.6));
 vec2 sd=vec2((az-AT.x)*cos(el),el-AT.y);float sr=length(sd);
 col+=GLO.rgb*GLO.w*(exp(-sr*sr*40.)*.26+exp(-sr*2.4)*.2);
 if(NIGHT>.5){vec2 g=vec2(az*26.,el*30.),c=floor(g);vec4 h=texture2D(NZ,(c+.5)*.37);vec2 o=fract(vec2(h.r*37.,h.g*53.))*.7+.15;float b=fract(h.b*91.);float s=smoothstep(.1*b+.02,0.,length(fract(g)-o))*step(.42,b);col+=vec3(.85,.9,1.)*s*(.5+.5*b)*(.75+.25*sin(T*1.7+h.r*90.))*smoothstep(.05,.3,el);}
 float disc=smoothstep(.0355,.0335,sr);vec3 face=NIGHT>.5?vec3(.98,.97,.9)*(.82+.25*texture2D(NZ,sd*3.+.3).r):vec3(1.,.98,.86);col=mix(col,face,disc*step(.01,GLO.w));
 vec2 q=vec2(az*.8+T*.0021+OFFX,el*.86+OFFY);
 float n=dens(q);
 float cover=.535+.05*smoothstep(.3,.9,el);
 float a=smoothstep(cover,cover+.1,n)*(1.-.92*step(.01,GLO.w)*smoothstep(.2,.06,sr));
 // the sun is high and behind you: a cloud is bright where it thins out above, and shaded where more cloud sits over it
 float up=dens(q+vec2(.008,.016)),up2=dens(q+vec2(.016,.045)),up3=dens(q+vec2(.02,.09));
 float shade=clamp((up2-cover)*2.6+(up3-cover)*2.6+(up-n)*4.5+.08,0.,1.);
 vec3 cl=mix(LIT,SHD,shade*.68);cl+=GLO.rgb*GLO.w*exp(-sr*3.4)*(1.-shade)*.5;
 float wisp=smoothstep(.45,.95,texture2D(NZ,vec2(az*.3-T*.0003,el*2.)).g*.6+texture2D(NZ,vec2(az*.9,el*5.)).r*.45)*.28*smoothstep(.1,.4,el);
 col=mix(col,LIT,wisp);
 col=mix(col,cl,a*smoothstep(-.01,.06,el));
 col=mix(col,HAZ,smoothstep(.14,-.01,el)*.8);
 gl_FragColor=vec4(col,1.);}`,
  });
}
// woods beyond the park, softened by the air between you and them
function farWoods() {
  const W = 2048, H = 160, c = cv(W, H), g = c.getContext('2d');
  [['#a9c4b4', 62, 15], ['#8fb394', 86, 19]].forEach(([col, base, R], k) => {
    const r = rng(k + 3); g.fillStyle = col;
    for (let x = -30; x < W + 30; x += 7) { const h = base + Math.sin(x / W * PI * 4 + k * 2) * 11 + Math.sin(x / W * PI * 14) * 6, s = R * (.6 + r() * .7); g.beginPath(); g.ellipse(x, h + r() * 7, s, s * (.8 + r() * .5), 0, 0, 7); g.fill(); g.fillRect(x - 6, h, 14, H); }
  });
  const im = g.getImageData(0, 0, W, H), d = im.data, r = rng(9); for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 9; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
  const around = tex(c); around.wrapS = THREE.RepeatWrapping; around.repeat.set(2, 1);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(27.4, 27.4, 4.6, 64, 1, true), new THREE.MeshBasicMaterial({ map: around, transparent: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  m.position.y = 2.6; m.renderOrder = -.5; return m;
}

/* ---------------- the park ---------------- */
export function buildPark(parent, renderer, assetBase) {
  const grp = new THREE.Group(); parent.add(grp);
  const T = { value: 0 };
  PK.cols.length = 0; PK.obst.length = 0; const C = PK.cols, O = PK.obst;
  const sunDir = new THREE.Vector3(3.5, 8, 4.5).normalize();
  const U = {
    T, sun: sunDir, sunC: new THREE.Vector3(1.24, 1.13, .92), skyC: new THREE.Vector3(.5, .62, .78), gndC: new THREE.Vector3(.2, .27, .1), amb: new THREE.Vector3(.34, .42, .46),
    lampC: new THREE.Vector3(), lamps: [new THREE.Vector3(2.5, -3.4, 0), new THREE.Vector3(1.75, -10.2, 0)], lamp: new THREE.Vector4(1.75, 2.76, -10.2, .22), thru: { value: 0 }, LM: { value: null }, FC: { value: new THREE.Vector2(0, -4) }, DOGS: { value: Array.from({ length: 4 }, () => new THREE.Vector3(0, 99, .2)) },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(29, 32, 16), skyMat()); sky.renderOrder = -1; grp.add(sky);
  const woods = farWoods(); grp.add(woods);

  /* --- trees --- */
  const bark = new THREE.MeshStandardMaterial({ ...barkMaps(), bumpScale: 2.2, color: 0xd8cdbf, roughness: .95 });
  const wood = [], broad = new Foliage('broad'), fine = new Foliage('fine'), shadeOf = [];
  const tree = (x, z, ht, rad, col, seed, canopy, o = {}) => {
    const r = rng(seed), y0 = rise(z), pts = []; for (let k = 0; k <= 5; k++) pts.push(new THREE.Vector3(Math.sin(k * .8 + seed) * .25 * k / 5, k / 5 * ht, Math.cos(k * .7 + seed) * .12 * k / 5));
    const top = pts[5]; pts[0].y = -.06; wood.push(placed(limb(pts, rad, rad * .55, o.far ? 5 : 14, o.far ? 6 : 14, o.far ? .3 : .9), x, y0, z));
    if (!o.far) { C.push({ t: 'cap', ax: x, ay: 0, az: z, bx: x + top.x, by: ht, bz: z + top.z, r: rad + .02 }); O.push({ x, z, r: rad + .3 }); }
    canopy.forEach(([dx, dy, dz, s], i) => {
      const c = new THREE.Vector3(x + top.x + dx, y0 + ht + dy, z + top.z + dz);
      broad.mass(c, s, s * .74, s * .92, { n: Math.round((o.n || 150) * Math.min(1.6, s * s * .62)), size: o.size || .27, col: col[i % col.length], seed: seed * 7 + i, lump: .15, sway: 1 });
      shadeOf.push([c.x, c.y, c.z, s]);
      if (o.far) return;
      C.push({ t: 'ell', x: c.x, y: c.y, z: c.z, rx: s * .95, ry: s * .7, rz: s * .9 });
      // a limb reaching out into each part of the crown
      const a = new THREE.Vector3(x + top.x * .7, ht * (.62 + r() * .2), z + top.z * .7), b = c.clone().lerp(a, .2), m = a.clone().lerp(b, .5); m.y -= .1;
      wood.push(limb([a, m, b], rad * .42, rad * .12, 6, 7));
    });
    shadeOf.push([x, ht * .45, z, -rad]);
  };
  // the big shade tree you're sitting under: its trunk to your left, its branches reaching over the top of the view
  tree(-2.05, -1.55, 2.5, .24, ['#4f8a26', '#437a22', '#5b962c'], 5, [[.2, .7, .1, 1.6], [1.5, .9, .6, 1.3], [-.9, .5, -.4, 1.3], [.6, 1.4, -1.2, 1.4], [2.3, .55, -.2, 1.05], [-.2, 1.7, .9, 1.25], [1.2, .2, 1.4, 1.1]], { n: 210, size: .2 });
  // a few leafy ends of its branches hang down into the top of the view
  for (const [x, y, z, s] of [[-1.05, 1.98, -2.0, .3], [-.72, 2.12, -2.25, .28], [-1.35, 1.84, -2.3, .32], [-.3, 2.3, -2.5, .26], [1.05, 2.42, -2.6, .3], [.75, 2.5, -2.4, .24]]) {
    broad.mass(new THREE.Vector3(x, y, z), s, s * .55, s * .8, { n: 26, size: .13, col: '#55922a', seed: (x * 90 | 0) + 200, lump: .3, sway: 1.8 });
    wood.push(limb([new THREE.Vector3(x - .3, y + .55, z + .5), new THREE.Vector3(x - .1, y + .22, z + .2), new THREE.Vector3(x + .05, y, z)], .016, .005, 5, 5));
  }
  tree(-5.6, -9.2, 2.6, .2, ['#5c9a2e', '#4d8828'], 14, [[0, .5, 0, 1.5], [.9, .3, .3, 1.1], [-.8, .4, -.2, 1.15], [.1, 1.2, -.3, 1.1]], { n: 150 });
  tree(6.2, -10.5, 3.0, .22, ['#6ea334', '#5d942e'], 15, [[0, .6, 0, 1.7], [1, .3, .2, 1.2], [-1, .35, .1, 1.2], [0, 1.4, -.2, 1.2]], { n: 150 });
  tree(-8.5, -4.5, 2.4, .2, ['#4c8a28', '#5a962e'], 16, [[0, .5, 0, 1.5], [.8, .2, .5, 1.1], [-.7, .3, -.4, 1.1]], { n: 110 });
  // and the trees along the far side, different heights and greens, standing on the rise
  const greens = ['#5f9a34', '#4f8b30', '#74a63a', '#47813a', '#86a942'];
  for (let i = 0; i < 13; i++) {
    const r = rng(i + 60), x = -16 + i * 2.65 + r() * 1.5, z = -16.2 - r() * 6.5, s = 1.0 + r() * .62, col = greens[r() * greens.length | 0], ht = 1.35 + r() * .65;
    tree(x, z, ht, .12 + s * .03, [col], i + 40, [[0, s * .55, 0, s * 1.15], [s * .75, s * .2, .2, s * .75], [-s * .72, s * .25, .1, s * .8], [s * .1, s * 1.15, -.1, s * .78]], { far: 1, n: 62, size: .4 });
  }
  // shrubs
  [[4.6, -2.8, .55], [5.3, -3.4, .5], [-4.2, -6.4 + 1.1, .55], [-3.4, -10.6, .7], [3.1, -12.2, .8]].forEach(([x, z, s], i) => {
    fine.mass(new THREE.Vector3(x, s * .42, z), s * 1.25, s * .74, s, { n: Math.round(230 * s + 60), size: .15, col: ['#3f7a2a', '#4a8430'][i % 2], seed: i + 3, flat: .75, lump: .08, sway: .3 });
    C.push({ t: 'ell', x, y: s * .5, z, rx: s * 1.25, ry: s * .75, rz: s * .95 }); O.push({ x, z, r: s * 1.3 + .25 }); shadeOf.push([x, s * .3, z, s * .8, 1]);
  });
  // undergrowth at the foot of the far trees, so the lawn ends in green rather than on a line
  for (let i = 0; i < 22; i++) { const r = rng(i + 300), x = -15 + i * 1.42 + r(), z = -21.5 - r() * 2.5, s = .6 + r() * .6; broad.mass(new THREE.Vector3(x, rise(z) + s * .3, z), s * 1.5, s * .8, s, { n: 26, size: .42, col: greens[i % 4], seed: i + 90, flat: .7, sway: .4 }); }

  /* --- the flower bed: low green leaves, then rings of colour --- */
  const bx = 3.4, bz = -7.6;
  fine.mass(new THREE.Vector3(bx, .05, bz), 1.02, .26, 1.02, { n: 300, size: .1, col: '#4c8c30', seed: 60, flat: .95, lump: .05, sway: .4 });
  const blooms = [], fr = rng(9), rings = [[.98, ['#f2f0ea', '#f7d23e']], [.74, ['#e8527a', '#f28ab0']], [.48, ['#f59b2c', '#f7c53a']], [.24, ['#8f55c8', '#b487e0']]];
  for (const [R, cs] of rings) for (let i = 0; i < R * 90; i++) { const a = fr() * PI * 2, d = R - fr() * .23; blooms.push([bx + Math.cos(a) * d, .25 + (1 - d) * .16 + fr() * .08, bz + Math.sin(a) * d, cs[fr() * cs.length | 0], .046 + fr() * .02]); }
  // daisies in the grass, in a few loose drifts
  for (const [x, z, n] of [[1.2, -4.0, 16], [-1.3, -5.0, 14], [2.6, -5.6, 12], [-.2, -9.4, 14], [-4.3, -3.6, 12], [4.6, -9.6, 12]]) for (let i = 0; i < n; i++) { const a = fr() * 7, d = Math.sqrt(fr()) * .8; blooms.push([x + Math.cos(a) * d * 1.4, .048 + fr() * .012, z + Math.sin(a) * d, '#fbfaf4', .016]); }
  const petal = (() => { const c = cv(64, 64), g = c.getContext('2d'); g.translate(32, 32); for (let i = 0; i < 9; i++) { g.save(); g.rotate(i / 9 * PI * 2); g.fillStyle = i % 2 ? '#fff' : '#e9e9e9'; g.beginPath(); g.ellipse(17, 0, 13, 6.4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#f3b52a'; g.beginPath(); g.arc(0, 0, 7.5, 0, 7); g.fill(); return tex(c); })();
  const bg = new THREE.PlaneGeometry(2, 2); bg.rotateX(-1.0);
  const flowers = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ map: petal, alphaTest: .5, side: THREE.DoubleSide, roughness: .7 }), blooms.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
  blooms.forEach(([x, y, z, c, s], i) => { M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(new THREE.Euler((fr() - .5) * .7, 0, (fr() - .5) * .7)), new THREE.Vector3(s, s, s)); flowers.setMatrixAt(i, M); flowers.setColorAt(i, new THREE.Color(c)); }); flowers.frustumCulled = false; grp.add(flowers);
  const brickG = []; for (let i = 0; i < 34; i++) { const a = i / 34 * PI * 2; brickG.push(placed(new THREE.BoxGeometry(.185, .1, .09), bx + Math.sin(a) * 1.12, .035, bz + Math.cos(a) * 1.12, a)); }
  grp.add(new THREE.Mesh(mergeAll(brickG), new THREE.MeshStandardMaterial({ color: 0xa9705a, roughness: .9 })));
  C.push({ t: 'ell', x: bx, y: .1, z: bz, rx: 1.12, ry: .32, rz: 1.12 }); O.push({ x: bx, z: bz, r: 1.35 });

  /* --- things people have put here --- */
  const iron = new THREE.MeshStandardMaterial({ color: 0x24332c, roughness: .5, metalness: .35 }), ironG = [];
  const glassG = [], LAMPS = [[2.5, -3.4], [1.75, -10.2]];
  for (const [lx, lz] of LAMPS) {
    ironG.push(placed(new THREE.LatheGeometry([[.13, 0], [.13, .05], [.1, .08], [.09, .3], [.06, .36], [.036, .42], [.03, 1.5], [.045, 1.53], [.03, 1.56], [.026, 2.5], [.05, 2.54], [.09, 2.6], [.1, 2.62], [0, 2.62]].map(p => new THREE.Vector2(...p)), 14), lx, 0, lz));
    ironG.push(placed(new THREE.LatheGeometry([[.185, 2.9], [.15, 2.96], [.06, 3.02], [.03, 3.08], [.035, 3.12], [0, 3.17]].map(p => new THREE.Vector2(...p)), 14), lx, 0, lz));
    for (let k = 0; k < 4; k++) { const a = k / 4 * PI * 2 + .4; ironG.push(limb([new THREE.Vector3(lx + Math.cos(a) * .095, 2.62, lz + Math.sin(a) * .095), new THREE.Vector3(lx + Math.cos(a) * .16, 2.9, lz + Math.sin(a) * .16)], .008, .008, 2, 5)); }
    glassG.push(placed(new THREE.CylinderGeometry(.15, .09, .28, 14, 1, true), lx, 2.76, lz));
    C.push({ t: 'cap', ax: lx, ay: 0, az: lz, bx: lx, by: 3.1, bz: lz, r: .07 }); O.push({ x: lx, z: lz, r: .35 });
  }
  const glass = new THREE.Mesh(mergeAll(glassG), new THREE.MeshStandardMaterial({ color: 0xfbf6e4, roughness: .25, emissive: 0x8a8066, transparent: true, opacity: .8 })); grp.add(glass);
  const haloT = (() => { const c = cv(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,214,140,.85)'); q.addColorStop(.25, 'rgba(255,184,96,.28)'); q.addColorStop(1, 'rgba(255,160,70,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return tex(c); })();
  const lampOn = new THREE.Group(); lampOn.visible = false; grp.add(lampOn);
  for (const [lx, lz] of LAMPS) { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); h.position.set(lx, 2.78, lz); h.scale.set(2.4, 2.4, 1); h.renderOrder = 3; const l = new THREE.PointLight(0xffc070, 7, 9, 1.6); l.position.set(lx, 2.7, lz); lampOn.add(h, l); }
  // fireflies come out at dusk
  const FN = 60, fp = new Float32Array(FN * 4), fq = rng(77); for (let i = 0; i < FN; i++) fp.set([(fq() - .5) * 9, .15 + fq() * .9, -2.2 - fq() * 10, fq()], i * 4);
  const fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FN * 3), 3)); fgeo.setAttribute('a', new THREE.BufferAttribute(fp, 4));
  const fireflies = new THREE.Points(fgeo, new THREE.ShaderMaterial({ uniforms: { T }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec4 a;uniform float T;varying float vB;void main(){float k=a.w*40.;vec3 p=a.xyz+vec3(sin(T*.33+k)*.7,sin(T*.52+k*2.)*.22,cos(T*.27+k)*.6);vB=smoothstep(.35,1.,sin(T*(.8+a.w*.7)+k*3.));vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=clamp(46./-m.z,3.,22.);gl_Position=projectionMatrix*m;}', fragmentShader: 'precision mediump float;varying float vB;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85,1.,.35)*(exp(-d*d*14.)*1.4+exp(-d*3.5)*.3*(1.-d))*vB,1.);}' })); fireflies.frustumCulled = false; fireflies.visible = false; fireflies.renderOrder = 3; grp.add(fireflies);

  const slat = new THREE.MeshStandardMaterial({ map: new THREE.TextureLoader().load(assetBase + 'wood.jpg', t => { t.colorSpace = THREE.SRGBColorSpace; }), color: 0x9c8468, roughness: .75 });
  const BX = -3.1, BZ = -7.4, BR = .55, slats = [], at = (g, x, y, z, rx = 0) => { if (rx) g.rotateX(rx); g.translate(x, y, z); return placed(g, BX, 0, BZ, BR); };
  for (let k = 0; k < 4; k++) slats.push(at(new THREE.BoxGeometry(1.5, .03, .085), 0, .44 - (k === 3 ? .012 : 0), -.15 + k * .105));
  for (let k = 0; k < 3; k++) slats.push(at(new THREE.BoxGeometry(1.5, .085, .026), 0, .57 + k * .115, -.225 - k * .028, -.22));
  for (const sx of [-.62, .62]) {
    const V = (y, z) => new THREE.Vector3(sx, y, z), add = p => ironG.push(placed(limb(p, .018, .016, 8, 6), BX, 0, BZ, BR));
    add([V(0, .2), V(.22, .17), V(.42, .2), V(.62, .2), V(.66, .1), V(.62, -.12), V(.63, -.22)]); add([V(0, -.26), V(.25, -.2), V(.44, -.2), V(.7, -.26), V(.86, -.31)]); add([V(.41, .19), V(.4, 0), V(.42, -.2)]);
  }
  grp.add(new THREE.Mesh(mergeAll(slats), slat));
  C.push({ t: 'box', x: BX, y: .3, z: BZ, hx: .78, hy: .3, hz: .22, ry: BR }); O.push({ x: BX, z: BZ, r: .95 });
  // a slatted litter bin
  const nx = -2.05, nz = -8.2; for (let k = 0; k < 18; k++) { const a = k / 18 * PI * 2; ironG.push(placed(new THREE.BoxGeometry(.045, .56, .012), nx + Math.sin(a) * .19, .33, nz + Math.cos(a) * .19, a)); }
  for (const [y, R] of [[.62, .2], [.1, .19]]) { const g = new THREE.TorusGeometry(R, .015, 6, 22); g.rotateX(PI / 2); ironG.push(placed(g, nx, y, nz)); } ironG.push(placed(new THREE.CylinderGeometry(.165, .165, .5, 14), nx, .3, nz));
  C.push({ t: 'cap', ax: nx, ay: 0, az: nz, bx: nx, by: .6, bz: nz, r: .2 }); O.push({ x: nx, z: nz, r: .45 });
  grp.add(new THREE.Mesh(mergeAll(ironG), iron));

  // somebody's picnic blanket out on the lawn, with a basket
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2, 12, 10), new THREE.MeshStandardMaterial({ map: ginghamTex(), roughness: 1 })), pp = pic.geometry.attributes.position;
  for (let i = 0; i < pp.count; i++) pp.setZ(i, .008 + .012 * Math.max(0, Math.sin(pp.getX(i) * 7 + 1) * Math.sin(pp.getY(i) * 6))); pic.geometry.computeVertexNormals();
  pic.material.map.repeat.set(1.6, 1.3); pic.rotation.x = -PI / 2; pic.rotation.z = .4; pic.position.set(-1.4, .012, -10.2); grp.add(pic);
  const weave = (() => { const c = cv(64, 64), g = c.getContext('2d'); g.fillStyle = '#7a4f26'; g.fillRect(0, 0, 64, 64); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#c9965a' : '#b07c42'; if ((x + y) % 2) g.fillRect(x * 8, y * 8 + 1, 8, 6); else g.fillRect(x * 8 + 1, y * 8, 6, 8); } const t = tex(c, true, 1); t.repeat.set(2, 1); return t; })();
  const wk = [placed(new THREE.CylinderGeometry(.25, .21, .22, 20), 0, .12, 0, 0, new THREE.Vector3(1, 1, .68)), placed(new THREE.TorusGeometry(.25, .014, 6, 24).rotateX(PI / 2), 0, .23, 0, 0, new THREE.Vector3(1, 1, .68)), placed(new THREE.TorusGeometry(.19, .012, 6, 18, PI), 0, .23, 0)].map(g => placed(g, -1.0, 0, -10.0, .4));
  grp.add(new THREE.Mesh(mergeAll(wk), new THREE.MeshStandardMaterial({ map: weave, roughness: .9 })));
  C.push({ t: 'box', x: -1.0, y: .12, z: -10.0, hx: .21, hy: .12, hz: .14, ry: .4 }); O.push({ x: -1.0, z: -10.0, r: .45 });

  grp.add(new THREE.Mesh(mergeAll(wood), bark), broad.build(U), fine.build(U, { wind: .5 }));

  /* --- the lawn, now that everything standing on it is known --- */
  const way = new THREE.CatmullRomCurve3([[-15, -5.9], [-9, -6.5], [-4, -6.35], [-.6, -6.9], [1.6, -8.9], [4.2, -11.2], [8, -13.2], [15, -14.8]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const lawnFor = (sunDir, depth) => { const dx = -sunDir.x / sunDir.y, dz = -sunDir.z / sunDir.y;   // which way shadows fall, per metre of height
  return lawnMap({
    shade(g, X, Z, k) {
      const r = rng(4);
      for (const [x, y, z, s, solid] of shadeOf) {
        const cx = x + dx * y, cz = z + dz * y;
        if (s < 0) { g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = -s * 1.7 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + dx * y * 2), Z(z + dz * y * 2)); g.stroke(); continue; }
        if (solid) { g.fillStyle = 'rgba(0,0,0,.6)'; g.filter = 'none'; g.beginPath(); g.ellipse(X(cx), Z(cz), s * 1.35 * k, s * 1.15 * k, 0, 0, 7); g.fill(); continue; }
        // light comes through a crown in patches
        for (let i = 0; i < 46; i++) { const a = r() * 7, d = Math.sqrt(r()) * s, R = (.12 + r() * .3) * s; const gx = X(cx + Math.cos(a) * d), gy = Z(cz + Math.sin(a) * d), q = g.createRadialGradient(gx, gy, 0, gx, gy, R * k); q.addColorStop(0, 'rgba(0,0,0,.42)'); q.addColorStop(.6, 'rgba(0,0,0,.3)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(gx - R * k, gy - R * k, R * 2 * k, R * 2 * k); }
      }
      const soft = (x, z, rx, rz, ry, al) => { g.save(); g.translate(X(x), Z(z)); g.rotate(-ry); g.scale(rx * k, rz * k); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(0,0,0,${al})`); q.addColorStop(.6, `rgba(0,0,0,${al * .75})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
      soft(BX - .18, BZ - .25, 1.0, .5, BR, .75); soft(nx - .12, nz - .16, .36, .34, 0, .8); soft(-1.08, -10.1, .36, .28, .4, .7); soft(bx - .1, bz - .12, 1.35, 1.35, 0, .5);
      g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = .06 * k; for (const [lx, lz] of LAMPS) { soft(lx, lz, .22, .22, 0, .8); g.beginPath(); g.moveTo(X(lx), Z(lz)); g.lineTo(X(lx + dx * 2.6), Z(lz + dz * 2.6)); g.stroke(); soft(lx + dx * 2.8, lz + dz * 2.8, .2, .26, 0, .5); }
      if (depth < 1) { g.globalCompositeOperation = 'destination-in'; g.fillStyle = `rgba(0,0,0,${depth})`; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = 'source-over'; }
    },
    path(g, X, Z, k) {
      const r = rng(6); for (let i = 0; i <= 420; i++) { const p = way.getPoint(i / 420), w = .62 * (1 + .05 * Math.sin(i * .21) + .04 * Math.sin(i * .57)); const R = w * k, q = g.createRadialGradient(X(p.x), Z(p.z), R * .82, X(p.x), Z(p.z), R * 1.1); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(X(p.x), Z(p.z), R * 1.12, 0, 7); g.fill(); }
    },
    bare(g, X, Z, k) {
      g.fillStyle = '#000'; g.beginPath(); g.arc(X(bx), Z(bz), 1.16 * k, 0, 7); g.fill();
      g.save(); g.translate(X(-1.4), Z(-10.2)); g.rotate(-.4); g.fillRect(-.74 * k, -.59 * k, 1.48 * k, 1.18 * k); g.restore();
    },
  }); };
  const gg = new THREE.PlaneGeometry(60, 30, 1, 40); gg.rotateX(-PI / 2); gg.translate(0, 0, -12); const gp = gg.attributes.position; for (let i = 0; i < gp.count; i++) gp.setY(i, rise(gp.getZ(i))); gg.computeVertexNormals();
  grp.add(new THREE.Mesh(gg, groundMat(U)));
  const near = grass(46000, U, true), far = grass(26000, U, false); grp.add(near, far);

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

  const fw = new THREE.Vector3();
  // dogs: [{ pos, r }], so the grass lies down under them
  function update(t, dt, cam, dogs) {
    T.value = t; sky.material.uniforms.T.value = t;
    // the dense grass goes where you're looking: where the middle of the view meets the ground, but never far off
    cam.getWorldDirection(fw); const d = Math.min(5, Math.max(1.2, cam.position.y / Math.max(.12, -fw.y))), h = Math.hypot(fw.x, fw.z) || 1;
    U.FC.value.set(cam.position.x + fw.x / h * d, cam.position.z + fw.z / h * d);
    U.DOGS.value.forEach((v, i) => { const e = dogs && dogs[i]; if (e) v.set(e.pos.x, e.pos.z, e.r || .2); else v.set(0, 99, .2); });
    for (const f of flies) {
      const k = t * f.sp + f.ph, p = f.b.position;
      p.set(f.c.x + Math.sin(k * 1.3) * 1.1 + Math.sin(k * 3.1) * .2, f.c.y + Math.sin(k * 2.2) * .25 + Math.sin(k * 7.3) * .05, f.c.z + Math.cos(k * .9) * .9);
      f.b.visible = f.out && p.distanceToSquared(cam.position) > 1.4;   // never a giant wing across the view
      const dx = Math.cos(k * 1.3) * 1.43, dz = -Math.sin(k * .9) * .81; f.b.rotation.y = Math.atan2(dx, dz);
      const flap = Math.sin(t * 22 + f.ph * 5) * .9 + .2; f.L.rotation.z = flap; f.R.rotation.z = -flap; f.b.rotation.x = -.3;
    }
  }
  // on a phone that can't keep up, fewer blades (k: 1 all of them)
  function thin(k) { near.geometry.instanceCount = Math.round(46000 * k * k); far.geometry.instanceCount = Math.round(26000 * k); }
  const lawns = {};
  function setMood(name) {
    if (!PARK_MOODS[name]) name = 'day'; const m = PARK_MOODS[name], u = sky.material.uniforms;
    u.TOP.value.set(...m.top); u.HOR.value.set(...m.hor); u.LIT.value.set(...m.lit); u.SHD.value.set(...m.shade); u.HAZ.value.set(...m.haze); u.GLO.value.set(...m.glow); u.AT.value.set(...m.at); u.NIGHT.value = m.night;
    sunDir.set(...m.dir).normalize(); U.sunC.set(...m.sun); U.skyC.set(...m.sky); U.gndC.set(...m.gnd); U.amb.set(...m.amb); U.lampC.set(...m.lamp); U.thru.value = m.thru;
    U.LM.value = lawns[name] || (lawns[name] = lawnFor(sunDir, m.depth)); woods.material.color.setRGB(...m.woods, THREE.SRGBColorSpace);
    hemi.color.set(m.hemi[0]); hemi.groundColor.set(m.hemi[1]); hemi.intensity = m.hemi[2]; sun.color.set(m.sunL[0]); sun.intensity = m.sunL[1]; sun.position.set(...m.dir); fill.intensity = m.fill;
    lampOn.visible = m.lamp[0] > 0; for (const o of lampOn.children) if (o.isLight) o.intensity = 9 * m.lamp[0]; else o.material.opacity = Math.min(1, m.lamp[0]); glass.material.emissive.set(m.lamp[0] ? 0xffd890 : 0x8a8066); glass.material.emissiveIntensity = m.lamp[0] ? 1.3 : 1;
    fireflies.visible = !!m.night; for (const f of flies) f.out = !m.night;
    return { fog: m.fog, expo: m.expo };
  }
  setMood('day');
  return { grp, update, thin, setMood };
}
