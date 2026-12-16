// Fireside reading room: a stone fireplace with a real fire, and an open 3D book in your lap.
// Pages are the PDF's own pages (rendered by the app and handed in as canvases).
import * as THREE from 'three';
import { buildGarden, GD, inPuddle, sashikoTex, collide } from './garden.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const PI = Math.PI;

let F = null;

/* ---------------- procedural textures ---------------- */
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return t; }

// rubble stone wall: colour + bump from the same stones
function stoneTex(seed, warm = 0) {
  const N = 1024, col = cv(N, N), bmp = cv(N, N), g = col.getContext('2d'), b = bmp.getContext('2d'), r = rng(seed);
  g.fillStyle = '#2c251f'; g.fillRect(0, 0, N, N); b.fillStyle = '#000'; b.fillRect(0, 0, N, N);
  const rows = []; let y = 0; while (y < N) { let h = 64 + r() * 60; if (N - y - h < 50) h = N - y; rows.push([y, h]); y += h; }
  for (const [ry, rh] of rows) {
    let x = -r() * 120; const start = x; const widths = [];
    while (x < N + start) { const w = rh * (1 + r() * 1.4); widths.push([x, w]); x += w; }
    for (const [sx, sw] of widths) for (const ox of [0, N, -N]) {
      const x0 = sx + ox + 3 + r() * 3, x1 = sx + ox + sw - 3 - r() * 3, y0 = ry + 3 + r() * 3, y1 = ry + rh - 3 - r() * 3;
      if (x1 < 0 || x0 > N) continue;
      const c = Math.min(x1 - x0, y1 - y0) * (.12 + r() * .14), j = () => (r() - .5) * 8;
      const pts = [[x0 + c, y0 + j()], [(x0 + x1) / 2 + j() * 2, y0 + j() * .6], [x1 - c, y0 + j()], [x1 + j() * .5, y0 + c], [x1 + j() * .6, (y0 + y1) / 2], [x1 + j() * .5, y1 - c], [x1 - c, y1 + j()], [(x0 + x1) / 2, y1 + j() * .6], [x0 + c, y1 + j()], [x0 + j() * .5, y1 - c], [x0 + j() * .6, (y0 + y1) / 2], [x0 + j() * .5, y0 + c]];
      const path = ctx => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
      const hue = 20 + r() * 22, sat = 4 + r() * 12 + warm, lit = 26 + r() * 22;
      path(g); g.fillStyle = `hsl(${hue},${sat}%,${lit}%)`; g.fill();
      g.save(); path(g); g.clip();
      const sh = g.createLinearGradient(x0, y0, x1 * .3 + x0 * .7, y1); sh.addColorStop(0, 'rgba(255,240,220,.12)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = sh; g.fillRect(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10);
      for (let k = 0; k < 220; k++) { g.fillStyle = `rgba(${r() < .55 ? '0,0,0' : '255,235,210'},${r() * .08})`; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 3, 1 + r() * 2.5); }
      for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1; g.beginPath(); const ax = x0 + r() * (x1 - x0), ay = y0 + r() * (y1 - y0); g.moveTo(ax, ay); g.lineTo(ax + (r() - .5) * 60, ay + (r() - .5) * 30); g.stroke(); }
      g.lineWidth = 3; g.strokeStyle = 'rgba(0,0,0,.2)'; path(g); g.stroke();
      g.restore();
      path(b); b.fillStyle = `rgb(${190 + r() * 50 | 0},${190 + r() * 50 | 0},${190 + r() * 50 | 0})`; b.fill();
      b.save(); path(b); b.clip(); b.lineWidth = 14; b.strokeStyle = 'rgba(0,0,0,.55)'; path(b); b.stroke();
      for (let k = 0; k < 160; k++) { b.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .12})`; b.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 3, 1 + r() * 3); }
      b.restore();
    }
  }
  return { map: tex(col, true, 1), bump: tex(bmp, false, 1) };
}
function plaidTex() {
  const N = 512, c = cv(N, N), g = c.getContext('2d');
  g.fillStyle = '#2a2e38'; g.fillRect(0, 0, N, N);
  const bands = [[0, 60, 'rgba(70,78,96,.7)'], [90, 14, 'rgba(150,130,110,.45)'], [140, 40, 'rgba(25,28,36,.7)'], [210, 8, 'rgba(160,60,40,.35)'], [260, 60, 'rgba(70,78,96,.7)'], [350, 14, 'rgba(150,130,110,.45)'], [400, 40, 'rgba(25,28,36,.7)'], [470, 8, 'rgba(160,60,40,.35)']];
  for (const [p, w, c2] of bands) { g.fillStyle = c2; g.fillRect(p, 0, w, N); g.fillRect(0, p, N, w); }
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, tw = ((x + y) % 4 < 2) ? 10 : -10, n = (Math.random() - .5) * 26 + tw; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  return tex(c, true, 1);
}
function barkTex() {
  const c = cv(256, 512), g = c.getContext('2d'), r = rng(3);
  g.fillStyle = '#2b1a0f'; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() < .5 ? '10,6,3' : '90,60,36'},${.2 + r() * .4})`; g.fillRect(r() * 256, r() * 512, 2 + r() * 6, 20 + r() * 90); }
  return tex(c, true, 1);
}
function barkGlow() {
  const c = cv(256, 512), g = c.getContext('2d'), r = rng(9);
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 512; g.strokeStyle = `rgba(255,${80 + r() * 100 | 0},20,${.4 + r() * .6})`; g.lineWidth = 1 + r() * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 20, y + 10 + r() * 50); g.stroke(); }
  return tex(c, true, 1);
}
function ringTex() {
  const c = cv(128, 128), g = c.getContext('2d');
  g.fillStyle = '#7a5030'; g.fillRect(0, 0, 128, 128);
  for (let k = 1; k < 9; k++) { g.strokeStyle = `rgba(50,25,10,${.25 + (k % 2) * .2})`; g.lineWidth = 2; g.beginPath(); g.arc(64, 64, k * 7, 0, 7); g.stroke(); }
  g.strokeStyle = '#140a05'; g.lineWidth = 10; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.stroke();
  return tex(c);
}
function leatherTex() {
  const c = cv(256, 256), g = c.getContext('2d');
  g.fillStyle = '#4a2414'; g.fillRect(0, 0, 256, 256);
  const im = g.getImageData(0, 0, 256, 256), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 18; d[i] += n; d[i + 1] += n * .7; d[i + 2] += n * .5; } g.putImageData(im, 0, 0);
  return tex(c, true, 1);
}
function edgeTex() {
  const c = cv(64, 256), g = c.getContext('2d');
  g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, 64, 256);
  for (let x = 0; x < 64; x++) { g.fillStyle = `rgba(120,95,60,${Math.random() * .35})`; g.fillRect(x, 0, 1, 256); }
  return tex(c);
}
// the edge of a page block that got soaked and dried: pages stuck together in wavy clumps with dark gaps between them,
// and brown tide lines where the water stopped
function wetEdgeTex() {
  const seed = (F.coverInfo && F.coverInfo.seed) || 7; if (F.wetEdge && F.wetEdge.seed === seed) return F.wetEdge.t;
  if (F.wetEdge) F.wetEdge.t.dispose();
  const W = 256, H = 512, c = cv(W, H), g = c.getContext('2d'), r = rng(seed * 3 + 1);
  g.fillStyle = '#e4d9c2'; g.fillRect(0, 0, W, H);
  // the pages swell and stick together in clumps; each clump wanders a little, and there's a dark gap between clumps
  const clumps = []; for (let u = 0; u < W;) { const w = 12 + r() * 26; clumps.push({ u, w, ph: r() * 6, sh: (r() - .5) * .16 }); u += w; }
  const off = (cl, y) => Math.sin(y * .011 + cl.ph) * 2.2 + Math.sin(y * .037 + cl.ph * 2) * .8;
  for (const cl of clumps) {
    g.fillStyle = cl.sh > 0 ? `rgba(255,250,236,${cl.sh})` : `rgba(70,52,30,${-cl.sh})`; g.beginPath();
    for (let y = 0; y <= H; y += 8) { const x = cl.u + off(cl, y); y ? g.lineTo(x, y) : g.moveTo(x, y); }
    for (let y = H; y >= 0; y -= 8) g.lineTo(cl.u + cl.w + off(cl, y), y); g.fill();
    // fine page lines inside the clump
    for (let x = 1.5; x < cl.w - 1; x += 1.6 + r() * 1.2) {
      g.strokeStyle = `rgba(105,82,52,${.06 + r() * .16})`; g.lineWidth = .8; g.beginPath();
      for (let y = 0; y <= H; y += 8) { const xx = cl.u + x + off(cl, y) + Math.sin(y * .05 + x) * .3; y ? g.lineTo(xx, y) : g.moveTo(xx, y); } g.stroke();
    }
    // the gap where this clump has pulled away from the next
    const gw = .8 + r() * 1.8; g.strokeStyle = `rgba(45,32,18,${.35 + r() * .3})`; g.lineWidth = gw; g.beginPath();
    for (let y = 0; y <= H; y += 6) { const x = cl.u + cl.w + off(cl, y) * .5; y ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  }
  // brown tide lines where the water stopped
  for (let k = 0; k < 3; k++) { const y0 = H * (.15 + r() * .7); g.strokeStyle = `rgba(140,98,48,${.16 + r() * .14})`; g.lineWidth = 2 + r() * 4; g.beginPath(); for (let x = 0; x <= W; x += 4) { const y = y0 + Math.sin(x * .05 + k) * 9 + Math.sin(x * .17) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  const t = tex(c); F.wetEdge = { seed, t }; return t;
}
function glowTex() {
  const c = cv(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c);
}
function blankPage(label) {
  const c = cv(256, 380), g = c.getContext('2d');
  g.fillStyle = '#f4ecdc'; g.fillRect(0, 0, 256, 380);
  if (label) { g.fillStyle = 'rgba(120,90,50,.45)'; g.font = 'italic 22px Georgia,serif'; g.textAlign = 'center'; g.fillText(label, 128, 196); }
  return tex(c);
}

/* ---------------- fire ---------------- */
const NOISE = `
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}`;
function flameMat(seed) {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, S: { value: seed }, P: { value: 1 } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision mediump float;varying vec2 vUv;uniform float T,S,P;${NOISE}
void main(){
 float x=vUv.x,y=vUv.y,t=T+S*13.;
 float base=smoothstep(.0,.3,x)*smoothstep(1.,.7,x);
 float wx=fbm(vec2(x*3.+S,y*2.-t*1.2))-.5;
 float xd=x+wx*.22*y;
 vec2 q=vec2(xd*6.+S*3.,y*3.6-t*2.6);
 float d=fbm(q+vec2(fbm(q*.5+t*.2)*1.5,0.));
 float tong=n(vec2(xd*5.+S*7.,t*1.3))*.7+n(vec2(xd*2.5,t*.6+5.+S))*.3;
 tong=smoothstep(.2,.85,tong);
 float top=(.38+.6*tong)*base*P;
 float heat=1.-y/max(top,.02)+(d-.5)*1.1;
 heat*=smoothstep(0.,.25,base);
 heat=clamp(heat,0.,1.);
 vec3 c=mix(vec3(.5,.04,0.),vec3(1.,.36,.03),smoothstep(.1,.45,heat));
 c=mix(c,vec3(1.,.72,.26),smoothstep(.45,.75,heat));
 c=mix(c,vec3(1.,.94,.75),smoothstep(.85,1.,heat));
 float a=smoothstep(.06,.42,heat);
 gl_FragColor=vec4(c*a*1.25,1.);
}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
function emberMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision mediump float;varying vec2 vUv;uniform float T;${NOISE}
void main(){vec2 p=vUv*vec2(14.,6.);float c=n(p*2.+vec2(0.,T*.2));float g=n(p*.7-vec2(T*.15,0.));
 float k=smoothstep(.45,.9,c*.6+g*.6);float e=smoothstep(.5,.1,length((vUv-.5)*vec2(1.,1.8)));
 vec3 col=mix(vec3(.08,.05,.04),vec3(1.,.32,.05),k)+vec3(1.,.7,.3)*pow(k,4.)*.6;
 gl_FragColor=vec4(col*e,e);}`,
    transparent: true, depthWrite: false,
  });
}

/* ---------------- room ---------------- */
// fireplace opening, in metres; the viewer sits at the origin looking toward -z
const FP = { z: -3.0, w: 1.6, h: 1.1, y0: .32, depth: .75 };
function worldUV(g, sc = 1.6) {
  const pos = g.attributes.position, nrm = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) { const ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i)); const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); if (ay > .5) uv.setXY(i, x / sc, z / sc); else if (ax > .5) uv.setXY(i, z / sc, y / sc); else uv.setXY(i, x / sc, y / sc); }
  return g;
}
function wallPiece(mat, x0, x1, y0, y1, z) {
  const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z);
  const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 1.6, pos.getY(i) / 1.6);
  return new THREE.Mesh(g, mat);
}
function buildRoom(scene, assetBase) {
  const st = stoneTex(11), inner = stoneTex(23, 6);
  const wallMat = new THREE.MeshStandardMaterial({ map: st.map, bumpMap: st.bump, bumpScale: 2, roughness: .95, color: 0xb0a49a });
  const inMat = new THREE.MeshStandardMaterial({ map: inner.map, bumpMap: inner.bump, bumpScale: 2, roughness: .95, color: 0x5e5048 });
  const { z, w, h, y0, depth } = FP, x0 = -w / 2, x1 = w / 2, y1 = y0 + h, W = 4.5, TOP = 3.4;
  const room = new THREE.Group(); scene.add(room);
  // front wall around the opening
  room.add(wallPiece(wallMat, -W, x0, 0, TOP, z), wallPiece(wallMat, x1, W, 0, TOP, z), wallPiece(wallMat, x0, x1, y1, TOP, z), wallPiece(wallMat, x0, x1, 0, y0, z));
  // firebox: back, sides, floor, ceiling (sides splay outward)
  const back = wallPiece(inMat, x0 + .2, x1 - .2, y0, y1, z - depth); room.add(back);
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(Math.hypot(depth, .2), h); const m = new THREE.Mesh(g, inMat);
    m.position.set(s * (w / 2 - .1), y0 + h / 2, z - depth / 2); m.rotation.y = s * (PI / 2 - Math.atan2(.2, depth) * -1) * -1;
    m.rotation.y = -s * (PI / 2) + s * Math.atan2(.2, depth); room.add(m);
  }
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, depth), new THREE.MeshStandardMaterial({ color: 0x2a221c, roughness: 1 })); fl.rotation.x = -PI / 2; fl.position.set(0, y0 + .001, z - depth / 2); room.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(w, depth), new THREE.MeshStandardMaterial({ color: 0x0c0806, roughness: 1 })); ce.rotation.x = PI / 2; ce.position.set(0, y1, z - depth / 2); room.add(ce);
  // stone lintel and raised hearth
  const lint = new THREE.Mesh(worldUV(new THREE.BoxGeometry(w + .5, .26, .2)), wallMat); lint.position.set(0, y1 + .13, z + .06); room.add(lint);
  const hearthMat = new THREE.MeshStandardMaterial({ map: st.map, bumpMap: st.bump, bumpScale: 2, roughness: .9, color: 0x9a8878 });
  const hearth = new THREE.Mesh(worldUV(new THREE.BoxGeometry(w + 1.4, y0, .75), 1.1), hearthMat); hearth.position.set(0, y0 / 2, z + .37); room.add(hearth);
  // floor and beams
  const beamTex = new THREE.Texture();
  const wood = new THREE.TextureLoader().load(assetBase + 'wood.jpg', t => { beamTex.image = t.image; beamTex.needsUpdate = true; }); wood.colorSpace = THREE.SRGBColorSpace; wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(3, 3); wood.anisotropy = 8;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: wood, color: 0x6a4a34, roughness: .8 })); floor.rotation.x = -PI / 2; floor.position.z = -2; room.add(floor);
  beamTex.colorSpace = THREE.SRGBColorSpace; beamTex.wrapS = beamTex.wrapT = THREE.RepeatWrapping; beamTex.repeat.set(4, .5); beamTex.anisotropy = 8;
  const beamMat = new THREE.MeshStandardMaterial({ map: beamTex, color: 0x5a3a24, roughness: .75 });
  const mantel = new THREE.Mesh(new THREE.BoxGeometry(W * 2, .3, .32), beamMat); mantel.position.set(0, TOP - .15, z + .12); room.add(mantel);
  for (const bx of [-1.4, 1.4]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.28, .26, 4), beamMat); b.position.set(bx, TOP + .1, z + 2); room.add(b); }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), new THREE.MeshStandardMaterial({ color: 0x140c07, roughness: 1 })); ceil.rotation.x = PI / 2; ceil.position.set(0, TOP + .24, -1); room.add(ceil);
  // side walls (dark, lit by the fire)
  for (const s of [-1, 1]) { const m = wallPiece(wallMat, -4, 4, 0, TOP, 0); m.rotation.y = -s * PI / 2; m.position.set(s * W, 0, z + 4); m.scale.set(1, 1, 1); room.add(m); }

  // grate, logs, ember bed
  const iron = new THREE.MeshStandardMaterial({ color: 0x141110, roughness: .5, metalness: .7 });
  const fz = z - depth * .48, gy = y0 + .1;
  for (let i = 0; i < 7; i++) { const bar = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .34, 6), iron); bar.rotation.x = PI / 2; bar.position.set(-.33 + i * .11, gy, fz); room.add(bar); }
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .72, 6), iron); rail.rotation.z = PI / 2; rail.position.set(0, gy, fz + s * .17); room.add(rail);
    for (const fx of [-.36, .36]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, s > 0 ? .26 : .14, 6), iron); post.position.set(fx, gy + (s > 0 ? .1 : .04), fz + s * .17); room.add(post);
      if (s > 0) { const knob = new THREE.Mesh(new THREE.SphereGeometry(.024, 10, 8), iron); knob.position.set(fx, gy + .24, fz + .17); room.add(knob); }
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .12, 6), iron); leg.position.set(fx, y0 + .05, fz + s * .17); room.add(leg);
    }
  }
  const ember = new THREE.Mesh(new THREE.PlaneGeometry(.9, .5), emberMat()); ember.rotation.x = -PI / 2; ember.position.set(0, y0 + .006, fz); room.add(ember);
  const bark = barkTex(), glow = barkGlow(), ring = ringTex();
  const logMat = new THREE.MeshStandardMaterial({ map: bark, emissiveMap: glow, emissive: 0xff7a30, emissiveIntensity: 1, roughness: .9, color: 0x8a7a6a });
  const endMat = new THREE.MeshStandardMaterial({ map: ring, emissiveMap: ring, emissive: 0x401808, roughness: .9 });
  const logs = [[-.05, gy + .06, fz + .02, .62, .055, 0, .25, 0], [.05, gy + .065, fz - .06, .58, .05, 0, -.4, .05], [0, gy + .14, fz - .02, .5, .045, .9, .1, .35]];
  const logList = [];
  for (const [x, y, zz, len, r, rx, ry, rz] of logs) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, len, 14, 1), [logMat, endMat, endMat]); m.rotation.set(rx, ry, PI / 2 + rz); m.position.set(x, y, zz); room.add(m); logList.push({ m, r, len, v: new THREE.Vector3(), roll: 0, home: m.position.clone() }); }
  // flames: crossed planes so the fire has volume from any angle
  const flames = [];
  const fdefs = [[0, 0, .78, 1.05, 0], [-.12, .03, .55, .8, .6], [.14, -.03, .55, .85, -.55], [0, -.08, .7, .95, .25]];
  fdefs.forEach(([x, zz, fw, fh, ry], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), flameMat(i * 1.37 + .2)); m.position.set(x, gy + .04 + fh / 2, fz + zz); m.rotation.y = ry; m.renderOrder = 2; m.userData.home = m.position.clone(); room.add(m); flames.push(m); });
  const gtex = glowTex();
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: gtex, color: 0xff7a30, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(2.6, 2, 1); halo.position.set(0, gy + .35, fz - .3); room.add(halo);
  // embers rising
  const NE = 70, ep = new Float32Array(NE * 3), ev = [];
  for (let i = 0; i < NE; i++) ev.push({ life: Math.random() * 3, max: 1.5 + Math.random() * 2, x: 0, y: 0, z: 0, vx: 0, vy: 0 });
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(ep, 3));
  const embers = new THREE.Points(eg, new THREE.PointsMaterial({ map: gtex, color: 0xffa040, size: .025, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  room.add(embers);
  // lights
  const fire = new THREE.PointLight(0xffa868, 11, 0, 1.7); fire.position.set(0, gy + .45, fz - .02); room.add(fire);
  const fire2 = new THREE.PointLight(0xff7a30, 1.2, 0, 2); fire2.position.set(0, gy + .2, fz - .1); room.add(fire2);
  scene.add(new THREE.HemisphereLight(0x5a4030, 0x100804, .35));
  return { flames, ember, embers, ev, fire, fire2, halo, logMat, fz, gy, logs: logList };
}

/* ---------------- blanket + book ---------------- */
function buildLap(scene) {
  const g = new THREE.PlaneGeometry(1.6, 1.1, 40, 30), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const knees = Math.exp(-Math.pow((x - .17) / .17, 2)) * .07 + Math.exp(-Math.pow((x + .17) / .17, 2)) * .07;
    const fold = Math.sin(x * 9 + y * 4) * .012 + Math.sin(x * 23 - y * 7) * .005;
    const drop = -Math.pow(Math.max(0, Math.abs(x) - .32), 2) * 1.6;
    pos.setZ(i, knees * (1 - Math.max(0, y - .2)) + fold + drop);
  }
  g.computeVertexNormals();
  const t = plaidTex(); t.repeat.set(2.4, 1.7);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 1, color: 0xc0b8b0 }));
  m.rotation.x = -PI / 2; m.position.set(0, .44, -.26); scene.add(m);
  return m;
}
const BOOK = { pw: .16, ph: .235 };
const OVER = .0022; // how far the covers reach past the pages
const PAGE_EMI = new THREE.Color(0xffe2c4);
function pageGeom(side) { const g = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 24, 12); g.translate(side * BOOK.pw / 2, 0, 0); return g; }
// a waterlogged page dries wavy: ripples that grow away from the spine
// cockling: ridges running up the page, parallel to the spine, that grow toward the outer edge
function wave(s, y) {
  const A = .005 * ((F && F.crinkle) || 0); if (!A) return 0;
  return A * Math.min(1, s * 3) * (Math.sin(s * 34 + 1.3 + Math.sin(y * 13 + s * 2) * 1.1) * .6 + Math.sin(y * 29 - s * 7) * .25 + .5);
}
// a soaked page block swells: the binding holds it tight at the spine, so it fans open toward the outer edge,
// lumpy and uneven up the height of the page. 1 = dry; s is 0 at the spine and 1 at the outer edge
function swell(s, y = 0) {
  const C = (F && F.crinkle) || 0; if (!C) return 1; s = clamp(s, 0, 1);
  return 1 + C * (.15 + 1.45 * Math.pow(s, 1.3)) + C * .4 * s * s * (Math.sin(y * 31 + 1.7) * .6 + Math.sin(y * 67 + s * 5) * .4);
}
function curvePage(geom, side, lift) {
  const pos = geom.attributes.position, T = lift - .0004;
  for (let i = 0; i < pos.count; i++) { const s = Math.abs(pos.getX(i)) / BOOK.pw, y = pos.getY(i); pos.setZ(i, lift - Math.min(lift + .001, .007) * Math.exp(-s * 12) + .006 * Math.sin(PI * Math.min(1, s * 1.1)) * (1 - s * .4) + wave(s, y) + T * (swell(s, y) - 1)); }
  pos.needsUpdate = true; geom.computeVertexNormals();
}
// shape a page block: its top follows the swelling, and a soaked outer edge bulges out past the covers
function shapeBlock(bl, side) {
  const C = (F && F.crinkle) || 0, g = bl.geometry, pos = g.attributes.position, base = g.userData.base || (g.userData.base = Float32Array.from(pos.array));
  const key = [bl.position.x, bl.scale.x, bl.scale.y, C].map(v => v.toFixed(5)).join();
  if (bl.userData.key === key) return; bl.userData.key = key;
  for (let i = 0; i < pos.count; i++) {
    let x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const px = bl.position.x + x * bl.scale.x, s = Math.abs(px) / BOOK.pw, py = y * bl.scale.y, zf = z + .5;
    z = -.5 + zf * swell(s, py);
    if (C) { const fore = Math.pow(clamp(x * side + .5, 0, 1), 6); x += side * C * fore * .035 * Math.sin(PI * zf) * (.65 + .35 * Math.sin(py * 53 + 2)); }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
}
function pageMat(side = THREE.FrontSide) { const L = (F && F.look) || LOOK.fire; return new THREE.MeshStandardMaterial({ roughness: .92, color: L.paper, emissive: L.emi, emissiveIntensity: L.ei, side, alphaTest: .5 }); }
// how paper looks in each room: warm firelight, or the cool grey light of a rainy afternoon
const LOOK = {
  fire: { paper: new THREE.Color(0xffffff), emi: PAGE_EMI, ei: .3, cover: new THREE.Color(0xffd8b0), coverEi: .22, lamp: [0xffb878, .8], glow: [0xff8a40, 1.4] },
  rain: { paper: new THREE.Color(0xb0b7bf), emi: new THREE.Color(0x98a4b2), ei: .05, cover: new THREE.Color(0x9fb0c2), coverEi: .06, lamp: [0xb8c6d6, .35], glow: [0x8ea4ba, .45] },
};
// a page block; on the top and bottom ends the texture is turned so the page lines run from the spine to the edge
function blockGeom() {
  const g = new THREE.BoxGeometry(1, 1, 1, 14, 10, 4), n = g.attributes.normal, uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < n.count; i++) if (Math.abs(n.getY(i)) > .5) uv.setXY(i, p.getZ(i) + .5, p.getX(i) + .5);
  return g;
}
function buildBook(scene) {
  const grp = new THREE.Group(); scene.add(grp);
  const leather = new THREE.MeshStandardMaterial({ map: leatherTex(), roughness: .7, side: THREE.DoubleSide });
  const edge = new THREE.MeshStandardMaterial({ map: edgeTex(), roughness: .95 });
  const coverMat = new THREE.MeshStandardMaterial({ roughness: .55, color: 0xffffff, emissive: 0xffd8b0, emissiveIntensity: .22 });
  const insideMat = new THREE.MeshStandardMaterial({ map: F.endpaper, roughness: .95 });
  // back cover sits under the right-hand pages; the front cover is hinged at the spine
  const back = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .003), leather); back.position.z = -.0025; grp.add(back);
  const hinge = new THREE.Group(); grp.add(hinge);
  const front = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .003), [leather, leather, leather, leather, coverMat, insideMat]); hinge.add(front);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, 1, 12, 1, false, 0, PI), leather); spine.rotation.y = PI / 2; spine.position.z = -.004; grp.add(spine);
  // when the book is shut, a rounded spine wraps the whole thickness, from the back cover to the front
  const spineC = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true, 0, PI), leather); spineC.rotation.y = PI; spineC.visible = false; grp.add(spineC);
  const blocks = [-1, 1].map(s => { const b = new THREE.Mesh(blockGeom(), edge); grp.add(b); return b; });
  const mk = side => { const mesh = new THREE.Mesh(pageGeom(side), pageMat()); grp.add(mesh); return mesh; };
  const left = mk(-1), right = mk(1);
  const stubs = new THREE.Group(); grp.add(stubs);
  const tg = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 32, 10), tb = tg.clone(); const uv = tb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  const turnF = new THREE.Mesh(tg, pageMat(THREE.FrontSide)), turnB = new THREE.Mesh(tb, pageMat(THREE.BackSide)); turnF.visible = turnB.visible = false; grp.add(turnF, turnB);
  // light on the page in your lap. These stay put over your lap (they're not part of the book), and only reach
  // a short way, so a thrown book flies out of them instead of carrying a glow across the room.
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(BOOK_TILT, 0, 0)), at = v => v.applyQuaternion(q).add(BOOK_POS);
  const lamp = new THREE.PointLight(0xffb878, .8, 1.3, 1.2); lamp.position.copy(at(new THREE.Vector3(-.2, .28, .38))); scene.add(lamp);
  const glow = new THREE.PointLight(0xff8a40, 1.4, 1.4, 1.4); glow.position.copy(at(new THREE.Vector3(.35, .05, .5))); scene.add(glow);
  const body = new THREE.MeshStandardMaterial({ roughness: 1, alphaTest: .5, color: 0xffffff });
  return { grp, stubs, left, right, blocks, turnF, turnB, lamp, glow, back, hinge, front, spine, spineC, coverMat, edge, dryEdge: edge.map, leather, body, inside: insideMat, shrink: 1 };
}
function sizeBook() {
  const b = F.book, { pw, ph } = BOOK, W = pw + OVER, H = ph + OVER * 2;
  b.back.scale.set(W, H, 1); b.back.position.x = W / 2;
  b.front.scale.set(W, H, 1); b.front.position.x = W / 2;
  b.spine.scale.y = H; b.spineC.scale.y = H;
  b.blocks.forEach((bl, i) => { const s = i ? 1 : -1; bl.scale.x = pw - .022; bl.scale.y = ph - .003; bl.position.x = s * (pw / 2 + .0095); });
}

/* ---------------- page textures ---------------- */
function pageTex(p) {
  const C = F.cache;
  if (p < F.first || p >= F.num) return p < F.first ? (F.endBurnt || F.endpaper) : F.blank;
  let e = C.get(p);
  if (!e) {
    // a page being redrawn keeps showing its old picture until the new one is ready
    const old = F.stale.get(p); F.stale.delete(p);
    e = { tex: null, loading: true, used: 0, old }; C.set(p, e);
    Promise.resolve(F.hooks.pageCanvas && F.hooks.pageCanvas(p, 1100, { side: sideFor(p) })).then(c => {
      if (!F || !c || F.cache.get(p) !== e) return; e.loading = false; e.tex = tex(c); e.tex.anisotropy = F.renderer.capabilities.getMaxAnisotropy();
      if (e.old) { const o = e.old; e.old = null; setTimeout(() => o.dispose(), 0); }
      for (const m of F.mats) if (m.userData.p === p) setMat(m, p);
    }).catch(() => { e.loading = false; });
  }
  e.used = performance.now();
  if (C.size > 10) {
    const old = [...C.entries()].filter(([k]) => !F.mats.some(m => m.userData.p === k)).sort((a, b) => a[1].used - b[1].used);
    while (C.size > 10 && old.length) { const [k, v] = old.shift(); if (v.tex) v.tex.dispose(); if (v.old) v.old.dispose(); C.delete(k); }
  }
  return e.tex || e.old || F.loadingTex;
}
function setMat(m, p) { m.userData.p = p; const t = pageTex(p); m.map = t; m.emissiveMap = t; m.needsUpdate = true; }
// Pages leave the book a whole leaf at a time (a page and its back), so the book is the list of leaves still in it.
// vp(i) is the i-th page still in the book: -1 is the endpaper, and anything past the end is blank.
const leafOf = p => (p - F.first) >> 1;
function rebuildSeq() {
  const torn = tornMap(), seq = []; F.gone = new Set();
  const out = q => { const t = torn[q]; return (t && !t.taped) || (F.tornNow && F.tornNow.has(q)); };
  for (let p = F.first; p < F.num; p += 2) { if (out(p) || (p + 1 < F.num && out(p + 1))) F.gone.add(leafOf(p)); else seq.push(p, p + 1); }
  F.seq = seq; F.real = seq.filter(p => p < F.num).length;
}
const vp = i => i < 0 ? F.first - 1 : i < F.seq.length ? F.seq[i] : F.num;
const Lp = k => vp(2 * k - 1), Rp = k => vp(2 * k), hasRight = k => Rp(k) < F.num;
const realPages = () => F.seq ? F.real : F.num - F.first;
// where page p sits in the book now; a page that's been torn out points at the next one still there
function vIndex(p) { if (p < F.first) return -1; let i = F.seq.indexOf(p); if (i >= 0) return i; i = F.seq.findIndex(q => q > p); return i < 0 ? Math.max(0, F.real - 1) : i; }
function prefetch() { const k = F.spread; for (const p of [vp(2 * k + 1), vp(2 * k + 2), vp(2 * k - 2), vp(2 * k - 3)]) if (p >= F.first && p < F.num) pageTex(p); }

/* ---------------- stubs of torn-out leaves ---------------- */
// Where leaves were torn out, their ragged stubs stay in the binding, standing up in the gutter between the pages.
function stubTex(p) {
  const S = F.stubTex; if (S.has(p)) return S.get(p);
  const e = { t: null }; S.set(p, e);
  Promise.resolve(F.hooks.pageCanvas && F.hooks.pageCanvas(p, 360, { raw: true })).then(c => {
    if (!F || F.stubTex !== S || !c) return; e.t = tex(c);
    for (const m of F.stubs.children) if (m.userData.p === p) { m.material.map = m.material.emissiveMap = e.t; m.material.color.copy(F.look.paper); m.material.needsUpdate = true; }
  }).catch(() => { });
  return e;
}
function clearStubs() { for (const m of [...F.stubs.children]) { F.stubs.remove(m); m.geometry.dispose(); m.material.dispose(); } }
function layoutStubs(k) {
  clearStubs(); if (!F.gone || !F.gone.size) return;
  const L = Lp(k), Rr = Rp(k), jl = L >= F.first ? leafOf(L) : -1, jr = Rr < F.num ? leafOf(Rr) : 1e9;
  let js = [...F.gone].filter(j => j > jl && j < jr).sort((a, b) => a - b); if (!js.length) return;
  if (js.length > 14) js = js.filter((_, i) => i % Math.ceil(js.length / 14) === 0);
  const { pw, ph } = BOOK, gz = l => l + .0004 - Math.min(l + .0014, .007), z0 = Math.max(-.0006, Math.min(gz(F.lift.l), gz(F.lift.r))) + .0005, n = js.length;
  js.forEach((j, i) => {
    const p = F.first + 2 * j, seed = j * 7.31 + 3, wide = 1.5 + .9 * (Math.sin(seed * 5.3) * .5 + .5), g = new THREE.PlaneGeometry(1, 1, 1, RSY), pos = g.attributes.position, uv = g.attributes.uv;
    for (let r = 0; r <= RSY; r++) for (let c = 0; c <= 1; c++) {
      const b = 1 - r / RSY, a = c ? raggedA(b, seed) * wide + Math.sin(b * 23 + seed) * .012 : 0, idx = r * 2 + c;
      pos.setXYZ(idx, pw * a, (b - .5) * ph, 0); uv.setXY(idx, a, b);
    }
    pos.needsUpdate = uv.needsUpdate = true; g.computeVertexNormals();
    const e = stubTex(p), m = pageMat(THREE.DoubleSide); m.alphaTest = 0;
    if (e.t) { m.map = m.emissiveMap = e.t; } else m.color.copy(F.look.paper).multiplyScalar(.95);
    const mesh = new THREE.Mesh(g, m); mesh.userData.p = p;
    // fanned out a little, like pages stuck up in the binding
    const f = n > 1 ? i / (n - 1) : .5, ang = PI * (.36 + .28 * f) + Math.sin(seed * 3.7) * .06;
    mesh.position.set((f - .5) * .0012, 0, z0); mesh.rotation.y = -ang; F.stubs.add(mesh);
  });
}

/* ---------------- spreads + turning ---------------- */
// spread k shows page 2k-1 on the left and 2k on the right (page 0 sits alone on the right, like a real book)
const spreadOf = p => Math.floor((Math.max(vIndex(p), 0) + 1) / 2);
const maxSpread = () => Math.floor(F.real / 2);
function showSpread(k) {
  F.spread = k = clamp(k, 0, maxSpread());
  setMat(F.book.left.material, Lp(k)); setMat(F.book.right.material, Rp(k));
  const frac = F.real > 0 ? clamp((2 * k) / F.real, 0, 1) : 0, T = clamp((F.first + realPages()) * .00009, .006, .028); F.lift.T = T;
  const tl = Math.max(.0012, T * frac), tr = Math.max(.0012, T * (1 - frac));
  F.lift.l = tl; F.lift.r = tr;
  const [bl, br] = F.book.blocks; bl.scale.z = tl; bl.position.z = tl / 2; br.scale.z = tr; br.position.z = tr / 2; shapeBlock(bl, -1); shapeBlock(br, 1);
  curvePage(F.book.left.geometry, -1, tl + .0004); curvePage(F.book.right.geometry, 1, tr + .0004);
  layoutStubs(k); prefetch();
}
function shapeTurn(theta) {
  const { pw } = BOOK, gs = [F.book.turnF.geometry, F.book.turnB.geometry];
  const zb = lerp(F.lift.r, F.lift.l, theta / PI) + .0012, cols = 33, ds = pw / (cols - 1), bend = Math.sin(theta) * .9;
  const xs = [], zs = []; let x = 0, z = zb;
  for (let i = 0; i < cols; i++) { const s = i / (cols - 1); xs.push(x); zs.push(z); const a = theta + bend * s * s * (F.turn && F.turn.dir < 0 ? -1 : 1); x += Math.cos(a) * ds; z += Math.sin(a) * ds; }
  const sT = lerp(F.lift.r, F.lift.l, theta / PI);
  for (const g of gs) { const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const col = i % cols, s = col / (cols - 1), y = pos.getY(i); pos.setX(i, xs[col]); pos.setZ(i, zs[col] + wave(s, y) + sT * (swell(s, y) - 1)); } pos.needsUpdate = true; g.computeVertexNormals(); }
}
// dir +1: right page flips over to the left (forward). dir -1: left page flips back to the right.
function beginTurn(dir) {
  const k = F.spread; if (dir > 0 && k >= maxSpread()) return null; if (dir < 0 && k <= 0) return null;
  const b = F.book;
  if (dir > 0) { setMat(b.turnF.material, Rp(k)); setMat(b.turnB.material, Lp(k + 1)); setMat(b.right.material, Rp(k + 1)); }
  else { setMat(b.turnF.material, Rp(k - 1)); setMat(b.turnB.material, Lp(k)); setMat(b.left.material, Lp(k - 1)); }
  b.turnF.visible = b.turnB.visible = true;
  // up close, the camera glides across with the page
  F.turn = { dir, theta: dir > 0 ? 0 : PI, target: null, from: k, follow: F.view.side === (dir > 0 ? 1 : -1) ? F.view.side : 0 };
  shapeTurn(F.turn.theta);
  return F.turn;
}
function endTurn(done) {
  const t = F.turn; if (!t) return; F.turn = null; const b = F.book; b.turnF.visible = b.turnB.visible = false;
  showSpread(done ? t.from + t.dir : t.from);
  if (t.follow) { if (done) F.view.side = -t.follow; aimCamera(true); }
  if (done) { F.hooks.onTurn && F.hooks.onTurn(t.dir); reportPage(); }
}
function animateTurn(dt) {
  const t = F.turn; if (!t || t.target == null) return;
  const d = t.target - t.theta; t.theta += Math.sign(d) * Math.min(Math.abs(d), 5.5 * dt * (.35 + Math.abs(d)));
  shapeTurn(t.theta);
  if (Math.abs(t.target - t.theta) < .002) endTurn(t.target === (t.dir > 0 ? PI : 0));
}
function turnPage(dir) { if (F.turn || F.rip || F.soaking || F.closed || F.fly || F.burning || F.toss || F.grounded) return false; const t = beginTurn(dir); if (!t) return false; t.target = dir > 0 ? PI : 0; return true; }
function reportPage() {
  const k = F.spread, side = F.view.side;
  let p = side < 0 ? Lp(k) : Rp(k); if (p >= F.num) p = Lp(k); if (p < F.first) p = F.first;
  F.page = clamp(p, 0, F.num - 1); F.hooks.onPage && F.hooks.onPage(F.page);
}

/* ---------------- the front cover: closing and opening ---------------- */
function closeCover() {
  if (F.turn || F.rip || F.fly || F.burning || F.soaking || F.ashes) return;
  F.viewBefore = F.view.side; F.cover.target = 0; F.closing = true; setSide(0); F.hooks.sfx && F.hooks.sfx('swish');
}
function openCover() { F.cover.target = PI; F.closed = false; if (F.viewBefore) setSide(F.viewBefore); F.hooks.sfx && F.hooks.sfx('swish'); }
function closedShift() { return -(BOOK.pw + OVER) / 2 * (1 - F.cover.ang / PI); }
function lapPose() { const q = bookFrame().q; return { p: BOOK_POS.clone().add(new THREE.Vector3(closedShift(), 0, 0).applyQuaternion(q)), q }; }
function stepCover(dt) {
  const c = F.cover, b = F.book;
  if (c.ang !== c.target) { const d = c.target - c.ang; c.ang += Math.sign(d) * Math.min(Math.abs(d), dt * 4.2 * (.3 + Math.abs(d) / PI)); if (Math.abs(c.target - c.ang) < .003) c.ang = c.target; }
  if (c.ang === 0 && F.closing) { F.closing = false; F.closed = true; }
  const open = c.ang / PI;
  // while closed, the right-hand block stands in for the whole book
  const thick = lerp(F.lift.T, F.lift.r, open), br = b.blocks[1]; br.scale.z = thick; br.position.z = thick / 2;
  const shut = c.ang <= PI * .5, { pw } = BOOK, x1 = pw / 2 + .0095 + (pw - .022) * b.shrink / 2, x0 = shut ? .003 : pw / 2 + .0095 - (pw - .022) * b.shrink / 2;
  br.scale.x = x1 - x0; br.position.x = (x0 + x1) / 2; shapeBlock(br, 1);
  // a swollen book won't close flat: the cover rests on the fat outer edge of the pages
  const sp = thick * swell(0), gape = Math.atan2(thick * (swell(1) - swell(0)), pw) * (1 - open);
  b.hinge.rotation.y = -(c.ang + gape); b.hinge.position.z = lerp(sp + .0017, -.0025, open);
  const flat = c.ang > PI - .01;
  b.left.visible = flat; b.blocks[0].visible = flat; b.right.visible = !shut; b.stubs.visible = flat;
  const spineOk = F.burnL < .6; b.spine.visible = spineOk && !shut; b.spineC.visible = spineOk && shut;
  if (shut) { const z0 = -.004, z1 = sp + .0034, hs = (z1 - z0) / 2; b.spineC.position.set(.0015, 0, z0 + hs); b.spineC.scale.x = .0035 + hs * .55; b.spineC.scale.z = hs; }
  if (!F.fly && !F.burning && !F.soaking && !F.lifting && !F.toss && !F.grounded) { const L = lapPose(); b.grp.position.copy(L.p); b.grp.quaternion.copy(L.q); }
}

/* ---------------- burning + throwing the closed book ---------------- */
function loadCover() {
  const info = F.hooks.coverInfo ? F.hooks.coverInfo() : null; if (!info) return;
  F.coverInfo = info; F.burnL = info.burn || 0; F.wetL = info.wet || 0; F.crinkle = info.crinkle || 0; F.charrer = null; setWetLook(); F.endBurnt = null; F.book.inside.map = F.endpaper; F.book.inside.alphaTest = 0; F.book.inside.needsUpdate = true;
  const apply = img => {
    if (!F || F.coverInfo !== info) return;
    F.charrer = F.hooks.makeCharrer ? F.hooks.makeCharrer(img, info.seed, info.title) : null;
    if (!F.charrer) return;
    charSet(F.burnL, false, 0);
    if (F.burnL >= .999) { F.ashes = true; F.ashGlow = 0; F.book.grp.visible = false; setAshPile(BOOK_POS.clone().add(new THREE.Vector3(0, -.03, .02)), 1.4); label('Only ashes left. Tap here to buy a new copy', true); }
    if (F.coverTex) F.coverTex.dispose();
    F.coverTex = tex(F.charrer.canvas); F.book.coverMat.map = F.coverTex; F.book.coverMat.emissiveMap = F.coverTex; F.book.coverMat.needsUpdate = true;
    setBurnLook(F.burnL);
    if (F.burnL > 0 && F.hooks.charPage) {
      const c = cv(F.endpaper.image.width * 2, F.endpaper.image.height * 2); c.getContext('2d').drawImage(F.endpaper.image, 0, 0, c.width, c.height);
      Promise.resolve(F.hooks.charPage(c, -1)).then(() => { if (!F || F.coverInfo !== info) return; F.endBurnt = tex(c); F.book.inside.map = F.endBurnt; F.book.inside.alphaTest = .5; F.book.inside.needsUpdate = true; for (const m of F.mats) if (m.userData.p != null && m.userData.p < F.first) setMat(m, m.userData.p); });
    }
  };
  if (info.src) { const img = new Image(); img.onload = () => apply(img); img.onerror = () => apply(null); img.src = info.src; } else apply(null);
}
function charSet(L, live, t) {
  F.charrer.set(L, live, t);
  if ((F.wetL > 0 || F.crinkle > 0) && F.hooks.wetCover) F.hooks.wetCover(F.charrer.canvas, F.wetL, F.crinkle, F.coverInfo ? F.coverInfo.seed : 1);
}
function updateBody() {
  if (!F.charrer) return;
  const src = F.charrer.canvas, w = src.width, h = src.height;
  if (!F.bodyCv || F.bodyCv.width !== w || F.bodyCv.height !== h) { F.bodyCv = cv(w, h); if (F.bodyTex) F.bodyTex.dispose(); F.bodyTex = tex(F.bodyCv); F.book.body.map = F.bodyTex; F.book.body.needsUpdate = true; }
  const d = src.getContext('2d').getImageData(0, 0, w, h), o = d.data;
  for (let i = 0; i < o.length; i += 4) { const n = ((i * 2654435761) >>> 24) / 255; o[i] = 18 + n * 22; o[i + 1] = 13 + n * 14; o[i + 2] = 10 + n * 10; }
  F.bodyCv.getContext('2d').putImageData(d, 0, 0); F.bodyTex.needsUpdate = true;
}
function setBurnLook(L) {
  // black by 70%; past 40% the outline burns away, so the square parts underneath pull in behind the ragged cover
  const k = clamp(L / .7, 0, 1), b = F.book;
  b.edge.color.copy(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.26, .17, .11), Math.pow(k, .8)));
  b.leather.color.copy(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.3, .22, .17), k));
  const shrink = 1 - .3 * clamp((L - .4) / .6, 0, 1);
  b.back.scale.x = (BOOK.pw + OVER) * shrink; b.back.scale.y = (BOOK.ph + OVER * 2) * shrink; b.back.position.x = (BOOK.pw + OVER) / 2;
  b.blocks.forEach(bl => { bl.scale.y = (BOOK.ph - .003) * shrink; }); b.shrink = shrink;
  shapeBlock(b.blocks[0], -1); shapeBlock(b.blocks[1], 1);
  b.coverMat.alphaTest = L > .4 ? .5 : 0; b.coverMat.needsUpdate = true;
  // past 45% the whole book burns away along the cover's ragged outline, not just the cover
  const ragged = L > .45 && F.charrer;
  if (ragged) updateBody();
  b.blocks.forEach(bl => { bl.material = ragged ? b.body : b.edge; });
  b.back.material = ragged ? b.body : b.leather;
  for (let i = 0; i < 4; i++) b.front.material[i] = ragged ? b.body : b.leather;
  b.front.material[5] = ragged ? b.body : b.inside;
  if (L > .7) b.edge.color.lerp(new THREE.Color(.08, .06, .05), clamp((L - .7) / .2, 0, 1));
  // soaked: darker, greyer paper and leather; dried: yellowed, tide-stained edges
  const W = F.wetL || 0, C = F.crinkle || 0;
  const em = C > .02 ? wetEdgeTex() : b.dryEdge; if (b.edge.map !== em) { b.edge.map = em; b.edge.needsUpdate = true; }
  if (W || C) { b.edge.color.multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(.9, .82, .64), C * .6).lerp(new THREE.Color(.62, .62, .58), W * .8)); b.leather.color.multiplyScalar(1 - .45 * W); }
}
function setWetLook() {
  setBurnLook(F.burnL);
  const sw = Math.round((F.crinkle || 0) * 30); if (sw !== F.swellK) { F.swellK = sw; if (!F.turn) showSpread(F.spread); }
}
function stageLabel() {
  const pct = Math.round(F.burnL * 100), L = F.burnL;
  const s = L < .3 ? `Scorched ${pct}%` : L < .7 ? `On fire! ${pct}%` : `Charred black ${pct}%`;
  return `${s}. Tap the book to pull it out, or tap here to grab the poker`;
}
function label(t, button) { F.label.textContent = t || ''; F.label.style.opacity = t ? 1 : 0; F.label.style.pointerEvents = button ? 'auto' : 'none'; F.labelAct = typeof button === 'function' ? button : button ? () => F.hooks.onNewCopy && F.hooks.onNewCopy() : null; }
function ashPile() {
  const g = new THREE.SphereGeometry(1, 24, 12, 0, PI * 2, 0, PI / 2), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), n = 1 + .25 * Math.sin(x * 9) * Math.cos(z * 7) + .15 * Math.sin(x * 23 + z * 19); pos.setXYZ(i, x * n, y * .35 * n, z * n); }
  g.computeVertexNormals();
  // soft grey ash, flecked white and black, with a few embers that glow for a while and then go cold
  const c = cv(256, 256), cg = c.getContext('2d'), e = cv(256, 256), eg = e.getContext('2d'), r = rng(5);
  cg.fillStyle = '#8f8b86'; cg.fillRect(0, 0, 256, 256); eg.fillStyle = '#000'; eg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) { const k = r(), l = k < .14 ? 14 + r() * 18 : k < .34 ? 80 + r() * 14 : 46 + r() * 30; cg.fillStyle = `hsla(30,${r() * 6}%,${l}%,${.35 + r() * .5})`; cg.fillRect(r() * 256, r() * 256, 1 + r() * 3, 1 + r() * 2); }
  for (let i = 0; i < 30; i++) { cg.fillStyle = `rgba(${14 + r() * 20 | 0},${11 + r() * 12 | 0},${9 + r() * 8 | 0},.85)`; cg.beginPath(); cg.ellipse(r() * 256, r() * 256, 2 + r() * 7, 1 + r() * 3, r() * 3, 0, 7); cg.fill(); }
  for (let i = 0; i < 70; i++) { const x = r() * 256, y = r() * 256, s = 1 + r() * 3.5, gr = eg.createRadialGradient(x, y, 0, x, y, s * 2.2); gr.addColorStop(0, 'rgba(255,170,90,1)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); eg.fillStyle = gr; eg.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); }
  const map = tex(c, true, 1), em = tex(e, true, 1); map.repeat.set(2, 2); em.repeat.set(2, 2);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, color: 0xaab4be, roughness: 1, emissive: 0xff5a1a, emissiveMap: em, emissiveIntensity: 0 }));
  m.visible = false; F.scene.add(m); return m;
}
function setAshPile(at, k) { const a = F.ash; a.visible = k > 0; a.position.copy(at); a.position.y -= .02; a.scale.set(.09 * k + .001, .09 * k + .001, .07 * k + .001); }
// a real throw: the flick sets the book's speed and spin, then gravity, stone, the hearth and the coals decide where it ends up
function throwBook(vxPx, vyPx) {
  const sp = clamp(-vyPx, 0, 4.5) * (F.env === 'rain' ? 1.25 : 1), vx = clamp(vxPx * 1.4, -2.2, 2.2);
  F.lifting = null; F.watch = null;
  F.toss = { v: new THREE.Vector3(vx * .95, .45 + sp * 1.15, -sp * 1.85), w: new THREE.Vector3(-1.5 - sp * 1.6 + (Math.random() - .5) * 2, vx * 1.5 + (Math.random() - .5), (Math.random() - .5) * 3), still: 0, inBox: false };
  aimCamera(); F.hooks.sfx && F.hooks.sfx('tap');
}
const BED_Y = () => FLOOR_Y() + .1;
function stepToss(dt) {
  const T = F.toss; if (!T) return;
  if (F.env === 'rain') return stepTossGarden(dt);
  const g = F.book.grp, R = .06, y1 = FP.y0 + FP.h, hearthZ = FP.z + .745, hearthX = (FP.w + 1.4) / 2;
  let contact = false, hard = 0;
  const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const p = g.position, z0 = p.z;
    T.v.y -= 9.8 * h; p.addScaledVector(T.v, h);
    if (T.w.lengthSq() > 1e-4) g.rotateOnWorldAxis(T.w.clone().normalize(), T.w.length() * h);
    const inOpen = Math.abs(p.x) < FP.w / 2 - .07 && p.y < y1 - .05 && p.y > FP.y0 - .05;
    // the stone face around the opening
    if (z0 - R >= FP.z && p.z - R < FP.z && !inOpen) { p.z = FP.z + R; hard = Math.max(hard, Math.abs(T.v.z)); T.v.z = -T.v.z * .3; T.v.x *= .8; T.w.multiplyScalar(.6); }
    if (p.z < FP.z) { // inside the fireplace
      T.inBox = true;
      const back = FP.z - FP.depth + .09, side = FP.w / 2 - .12;
      if (p.z < back) { p.z = back; hard = Math.max(hard, Math.abs(T.v.z)); T.v.z = -T.v.z * .3; }
      if (Math.abs(p.x) > side) { p.x = Math.sign(p.x) * side; T.v.x = -T.v.x * .3; }
      if (p.y > y1 - .06) { p.y = y1 - .06; T.v.y = -Math.abs(T.v.y) * .2; }
      if (p.y < BED_Y()) { p.y = BED_Y(); contact = true; hard = Math.max(hard, -T.v.y); T.v.y = Math.abs(T.v.y) > .6 ? -T.v.y * .25 : 0; T.v.x *= .7; T.v.z *= .7; T.w.multiplyScalar(.6); }
    } else {
      const onHearth = p.z <= hearthZ && Math.abs(p.x) < hearthX, top = onHearth ? FP.y0 + .02 : .02;
      if (p.y < top) { p.y = top; contact = true; hard = Math.max(hard, -T.v.y); T.v.y = Math.abs(T.v.y) > .6 ? -T.v.y * .3 : 0; T.v.x *= .7; T.v.z *= .7; T.w.multiplyScalar(.55); }
      if (Math.abs(p.x) > 4.2) { p.x = Math.sign(p.x) * 4.2; T.v.x *= -.3; }
      if (p.z > .8) { p.z = .8; T.v.z *= -.3; }
    }
  }
  if (hard > 1.1) F.hooks.sfx && F.hooks.sfx('thud', Math.min(1, hard / 4));
  T.still = contact && T.v.length() < .3 ? T.still + dt : 0;
  if (T.still > .25) {
    F.toss = null; const yaw = new THREE.Euler().setFromQuaternion(g.quaternion, 'YXZ').y;
    if (g.position.z < FP.z) {
      // in the fire: it settles leaning on the logs and catches
      F.restQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.62, clamp(yaw, -.6, .6), 0, 'YXZ'));
      g.position.y = BED_Y(); F.bookVel.set(0, 0, 0); F.bookSpin = 0;
      F.burning = { t: 0, rt: 0 }; F.fireSpot = g.position.clone(); F.watch = 'fire'; aimCamera();
      F.hooks.sfx && (F.hooks.sfx('whoosh'), F.hooks.sfx('fireLevel', .9));
      sparksAt(g.position, 40, 1.2); label(stageLabel(), () => holdPoker(true));
    } else {
      // missed: it lies where it fell until you pick it up
      F.grounded = { q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, yaw, 0, 'YXZ')), t: F.time };
      label('Missed!');
    }
  }
}
function flyHome(dur = .8, arc = .4) {
  const L = lapPose();
  F.fly = { t: 0, dur, from: { p: F.book.grp.position.clone(), q: F.book.grp.quaternion.clone() }, to: L, arc, spin: 0, then: 'lap' };
}
function stepFly(dt) {
  const f = F.fly; if (!f) return;
  f.t = Math.min(1, f.t + dt / f.dur); const k = f.then === 'fire' ? f.t : ease(f.t), g = F.book.grp;
  g.position.lerpVectors(f.from.p, f.to.p, k); g.position.y += f.arc * 4 * k * (1 - k);
  g.quaternion.slerpQuaternions(f.from.q, f.to.q, k);
  if (f.spin) g.rotateZ(f.spin * Math.sin(k * PI));
  if (f.t >= 1) {
    F.fly = null;
    if (f.then === 'fire') {
      F.burning = { t: 0, rt: 0 }; F.fireSpot = F.book.grp.position.clone(); F.restQ = F.book.grp.quaternion.clone(); F.hooks.sfx && (F.hooks.sfx('thud'), F.hooks.sfx('whoosh'), F.hooks.sfx('fireLevel', .9));
      for (const e of F.room.ev) { e.life = e.max; }
      label(stageLabel(), () => holdPoker(true));
    } else { F.watch = null; aimCamera(); }
  }
}
function stepBurn(dt) {
  const B = F.burning, R = F.room;
  // right next to the coals the fire light would wash the book out to white; tone it down so the charring shows
  const inFire = !!(B || (F.toss && F.toss.inBox)), lk = inFire ? .45 : 1;
  if (F.litK !== lk) { F.litK = lk; F.book.coverMat.color.setScalar(lk); F.book.coverMat.emissiveIntensity = inFire ? .3 : F.coverEmi; setBurnLook(F.burnL); }
  const catchK = B ? clamp((F.burnL - .25) / .15, 0, 1) * (1 - .7 * clamp((F.burnL - .9) / .1, 0, 1)) : 0;
  const want = (B ? .35 + .6 * catchK : 0) + (F.ballFlare || 0); F.flare += (want - F.flare) * Math.min(1, dt * 2.5);
  F.bookFire += (catchK - F.bookFire) * Math.min(1, dt * 2);
  R.bookFlames.forEach((m, i) => { m.visible = F.bookFire > .02; m.material.uniforms.P.value = F.bookFire * (.85 + .2 * Math.sin(F.time * 3 + i)); const sp = F.fireSpot || F.book.grp.position; m.position.set(sp.x + (i - .5) * .06, sp.y + .2, sp.z - .05 - i * .03); });
  if (!B) return;
  if (B.ash) return;
  B.t += dt; F.burnL = Math.min(1, F.burnL + dt / 24); B.rt += dt;
  if (B.rt > .1 && F.charrer) { B.rt = 0; charSet(F.burnL, true, F.time); F.coverTex.needsUpdate = true; setBurnLook(F.burnL); }
  if (!F.fly) F.fireSpot.copy(F.book.grp.position);
  // the last few percent: it crumbles into a pile of ash
  const crumble = clamp((F.burnL - .93) / .07, 0, 1);
  if (crumble > 0) { F.book.grp.scale.setScalar(1 - crumble * .97); setAshPile(F.fireSpot, crumble); F.ashGlow = 1; }
  if (F.burnL >= 1) {
    B.ash = true; F.book.grp.visible = false; F.ashes = true; F.ashGlow = 1;
    for (const e of F.room.ev) e.life = e.max;
    F.hooks.onBookBurn && F.hooks.onBookBurn(1);
    holdPoker(false); F.hooks.sfx && F.hooks.sfx('fireLevel', 0);
    label('Burned to ashes. Tap here to buy a new copy', true);
    return;
  }
  if (!F.poker.held && F.label.textContent !== stageLabel()) label(stageLabel(), () => holdPoker(true));
}
function pullOut() {
  if (!F.burning || F.burning.ash) return; holdPoker(false); F.burning = null; F.bookVel.set(0, 0, 0); F.bookSpin = 0;
  if (F.charrer) { charSet(F.burnL, false, 0); F.coverTex.needsUpdate = true; }
  F.hooks.sfx && (F.hooks.sfx('hiss'), F.hooks.sfx('fireLevel', 0));
  label(''); flyHome(.85, .45);
  F.hooks.onBookBurn && F.hooks.onBookBurn(F.burnL);
}

/* ---------------- tearing a page out, crumpling it, and throwing the ball ---------------- */
// Hold a page still for a moment to grab it, then pull down hard: the leaf rips out of the binding from the top down,
// leaving a ragged stub. Let go and it crumples into a paper ball you can flick into the fire.
const STUB = .065, RSX = 18, RSY = 14, R_BALL = .03;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function ripBaseZ(a, lift, b = .5) { const y = (b - .5) * BOOK.ph; return lift - Math.min(lift + .001, .007) * Math.exp(-a * 12) + .006 * Math.sin(PI * Math.min(1, a * 1.1)) * (1 - a * .4) + wave(a, y) + (lift - .0009) * (swell(a, y) - 1); }
function raggedA(b, s) { return STUB + (Math.sin(b * 37 + s) * .5 + Math.sin(b * 91 + s * 3) * .3 + Math.sin(b * 173 + s * 7) * .2) * .012; }
const handPos = () => BOOK_POS.clone().add(new THREE.Vector3(.085, .0, .18));
function tornMap() { try { return (F.hooks.coverInfo && F.hooks.coverInfo().torn) || {}; } catch (e) { return {}; } }
function canGrab() { return F.active && !F.closed && F.cover.ang >= PI && !F.turn && !F.fly && !F.toss && !F.grounded && !F.burning && !F.soaking && !F.ashes && !F.poker.held && !F.pinch && !F.rip && !F.lifting; }
function tryGrab(P) {
  if (!F || F.ptr !== P || P.mode !== 'pending' || !canGrab()) return;
  if (startRip(P)) P.mode = 'rip';
}
function startRip(P) {
  const L = P.L0, { pw, ph } = BOOK; if (!L || Math.abs(L.y) > ph / 2 || Math.abs(L.x) > pw || Math.abs(L.x) < pw * STUB + .004) return false;
  const side = L.x < 0 ? -1 : 1, p = side < 0 ? Lp(F.spread) : Rp(F.spread);
  if (p < F.first || p >= F.num) return false;
  const mate = p + side, leaf = mate >= F.first && mate < F.num ? [p, mate] : [p];
  const front = pageMat(THREE.FrontSide), back = pageMat(THREE.BackSide);
  const g = new THREE.PlaneGeometry(1, 1, RSX, RSY), gb = new THREE.PlaneGeometry(1, 1, RSX, RSY), sg = new THREE.PlaneGeometry(1, 1, 1, RSY);
  const mf = new THREE.Mesh(g, front), mb = new THREE.Mesh(gb, back), ms = new THREE.Mesh(sg, front);
  F.book.grp.add(mf, mb, ms);
  setMat(front, p); setMat(back, mate); F.mats.push(front, back);
  const R = F.rip = { p, mate, leaf, side, phase: 'grab', L0: L.clone(), Lc: L.clone(), y0: P.y0, yc: P.y0, k: 0, kSnd: 0, free: 0, ret: 1, cr: 0, mf, mb, ms, front, back, seed: Math.random() * 50, lift: (side < 0 ? F.lift.l : F.lift.r) + .0009, own: [] };
  // each vertex: a = distance from the spine as a fraction of the page width, b = height up the page
  R.ab = []; const uvF = g.attributes.uv, uvB = gb.attributes.uv;
  for (let j = 0; j <= RSY; j++) for (let i = 0; i <= RSX; i++) {
    const b = 1 - j / RSY, c = side > 0 ? i : RSX - i, a = c === 0 ? raggedA(b, R.seed) : STUB + (1 - STUB) * c / RSX, u = side > 0 ? a : 1 - a, idx = j * (RSX + 1) + i;
    R.ab.push([a, b]); uvF.setXY(idx, u, b); uvB.setXY(idx, 1 - u, b);
  }
  uvF.needsUpdate = uvB.needsUpdate = true;
  // the stub that stays in the binding
  const sp = sg.attributes.position, su = sg.attributes.uv;
  for (let j = 0; j <= RSY; j++) for (let i = 0; i <= 1; i++) {
    const b = 1 - j / RSY, inner = side > 0 ? i === 0 : i === 1, a = inner ? 0 : raggedA(b, R.seed), idx = j * 2 + i;
    sp.setXYZ(idx, side * pw * a, (b - .5) * ph, ripBaseZ(a, R.lift, b)); su.setXY(idx, side > 0 ? a : 1 - a, b);
  }
  sp.needsUpdate = su.needsUpdate = true; sg.computeVertexNormals();
  // what's underneath once this leaf lifts away
  setMat(side > 0 ? F.book.right.material : F.book.left.material, side > 0 ? Rp(F.spread + 1) : Lp(F.spread - 1));
  layoutRip(); F.hooks.sfx && F.hooks.sfx('tap'); label('Pull down hard to tear it out');
  return true;
}
function layoutRip() {
  const R = F.rip, { pw, ph } = BOOK, pos = R.mf.geometry.attributes.position, posB = R.mb.geometry.attributes.position;
  let D = new THREE.Vector2(R.Lc.x - R.L0.x, R.Lc.y - R.L0.y), lz;
  if (R.phase === 'grab' || R.phase === 'ret') { if (D.length() > .06) D.setLength(.06); D.multiplyScalar(R.ret); lz = (.008 + D.length() * .45 + R.k * .02) * R.ret; }
  else lz = .03 + D.length() * .25;
  R.D = D; R.lz = lz;
  const aG = clamp(Math.abs(R.L0.x) / pw, STUB + .08, 1), bG = clamp(R.L0.y / ph + .5, 0, 1), pg = Math.max(.2, Math.pow((aG - STUB) / (1 - STUB), 1.3)), bt = 1 - R.k;
  for (let i = 0; i < R.ab.length; i++) {
    const [a, b] = R.ab[i];
    const near = Math.exp(-Math.pow(Math.hypot((a - aG) * pw, (b - bG) * ph) / .11, 2));
    let w = Math.min(1.15, Math.pow(Math.max(0, a - STUB) / (1 - STUB), 1.3) / pg * (.4 + .6 * near));
    if (R.k > 0) w = Math.max(w, smooth(bt - .05, bt + .03, b) * (.3 + .7 * near));
    w = lerp(w, 1, R.free);
    const x = R.side * pw * a + D.x * w, y = (b - .5) * ph + D.y * w, z = ripBaseZ(a, R.lift, b) + lz * w + Math.sin(PI * clamp(w, 0, 1)) * .006;
    pos.setXYZ(i, x, y, z); posB.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = posB.needsUpdate = true; R.mf.geometry.computeVertexNormals(); R.mb.geometry.computeVertexNormals();
  R.mf.geometry.computeBoundingSphere(); R.mb.geometry.computeBoundingSphere();
}
function ripMove(x, y) { const R = F.rip; if (!R) return; const L = bookLocal(x, y); if (L) R.Lc.copy(L); R.yc = y; }
function ripRelease() {
  const R = F.rip; if (!R) return;
  if (R.phase === 'grab') { R.phase = 'ret'; label(''); return; }
  if (R.phase === 'free') {
    // scrunch it up into a ball
    R.phase = 'crumple'; R.cr = 0; label('');
    const pos = R.mf.geometry.attributes.position; R.snap = Float32Array.from(pos.array);
    R.c0 = new THREE.Vector3(R.L0.x + R.D.x, R.L0.y + R.D.y, R.lz + .01);
    R.front.flatShading = R.back.flatShading = true; R.front.needsUpdate = R.back.needsUpdate = true; R.ms.visible = false;
    F.hooks.sfx && F.hooks.sfx('crumple'); setSide(0);
  }
}
function endRip() {
  const R = F.rip; if (!R) return; F.rip = null;
  for (const m of [R.mf, R.mb, R.ms]) { m.parent && m.parent.remove(m); m.geometry.dispose(); }
  F.mats = F.mats.filter(m => m !== R.front && m !== R.back); R.front.dispose(); R.back.dispose();
  if (F.active) showSpread(F.spread);
}
// the leaf comes free: it now belongs to your hand, and the book shows the torn stub where it was
function ripFree() {
  const R = F.rip; R.phase = 'free';
  for (const q of R.leaf) { const e = F.cache.get(q); if (e) { F.cache.delete(q); if (e.tex) R.own.push(e.tex); if (e.old) e.old.dispose(); } }
  F.mats = F.mats.filter(m => m !== R.front && m !== R.back);
  F.hooks.sfx && F.hooks.sfx('rip');
  F.hooks.onTear && F.hooks.onTear(R.leaf);
  // the leaf is gone from the book: the page that was under it shows, and its stub stays in the gutter
  for (const q of R.leaf) F.tornNow.add(q);
  rebuildSeq(); if (R.side < 0) F.spread = Math.max(0, F.spread - 1);
  showSpread(F.spread); reportPage();
  label('Let go to crumple it up');
}
function stepRip(dt) {
  const R = F.rip; if (!R) return;
  if (R.phase === 'grab') {
    const H = F.canvas.clientHeight || innerHeight, k = clamp((R.yc - R.y0) / (H * .2), 0, 1);
    if (k > R.k) { R.k = k; if (R.k - R.kSnd > .07) { R.kSnd = R.k; F.hooks.sfx && F.hooks.sfx('tear', .5 + R.k * .6); } }
    if (R.k >= 1) ripFree();
  }
  if (R.phase === 'free') R.free = Math.min(1, R.free + dt / .18);
  if (R.phase === 'ret') { R.ret = Math.max(0, R.ret - dt / .22); R.k = Math.max(0, R.k - dt * 5); if (R.ret <= 0) { endRip(); return; } }
  if (R.phase !== 'crumple') { layoutRip(); return; }
  // crumple: every point of the page collapses onto a lumpy ball that drifts into your hand
  R.cr = Math.min(1, R.cr + dt / .5); const e = ease(R.cr), g = F.book.grp; g.updateMatrixWorld();
  const C = R.c0.clone().lerp(g.worldToLocal(handPos()), e), pos = R.mf.geometry.attributes.position, posB = R.mb.geometry.attributes.position, s = R.snap;
  for (let i = 0; i < R.ab.length; i++) {
    const [a, b] = R.ab[i], th = a * 7.5 + b * 3.1, ph = b * PI, n = 1 + .35 * Math.sin(a * 23 + b * 17) * Math.sin(b * 29 - a * 11);
    const tx = C.x + Math.sin(ph) * Math.cos(th) * R_BALL * n, ty = C.y + Math.cos(ph) * R_BALL * n, tz = C.z + Math.sin(ph) * Math.sin(th) * R_BALL * n;
    const wob = Math.sin(PI * e) * .012 * Math.sin(a * 31 + b * 13);
    const x = lerp(s[i * 3], tx, e) + wob, y = lerp(s[i * 3 + 1], ty, e) - wob, z = lerp(s[i * 3 + 2], tz, e) + wob;
    pos.setXYZ(i, x, y, z); posB.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = posB.needsUpdate = true; R.mf.geometry.computeVertexNormals(); R.mb.geometry.computeVertexNormals();
  if (R.cr >= 1) {
    const tex0 = R.own.find(t => t && t.image) || null; for (const t of R.own) if (t !== tex0) t.dispose();
    const old = F.ballHeld; if (old) { old.held = false; old.v = new THREE.Vector3(.15, .4, .05); old.w.set(3, 1, 2); old.still = 0; old.thrown = false; }
    const b = makeBall(tex0, R.p, R.leaf); b.m.position.copy(handPos()); b.held = true; F.ballHeld = b;
    endRip(); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'crumpled');
    if (!F.burning) label('Flick to throw it');
  }
}
function ballGeom() {
  const g = new THREE.IcosahedronGeometry(1, 2), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), n = 1 + .22 * Math.sin(x * 9.1 + y * 4.3) * Math.sin(y * 7.7 + z * 8.9) * Math.sin(z * 6.3 + x * 5.1) + .08 * Math.sin(x * 21 + z * 17); pos.setXYZ(i, x * n, y * n, z * n); }
  g.computeVertexNormals(); return g;
}
function makeBall(map, p, leaf) {
  F.ballGeo = F.ballGeo || ballGeom();
  const L = F.look || LOOK.fire, mat = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: L.emi, emissiveIntensity: L.ei * .6, roughness: .95, flatShading: true, color: L.paper });
  const m = new THREE.Mesh(F.ballGeo, mat); m.scale.setScalar(R_BALL); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); F.scene.add(m);
  const b = { m, map, p, leaf, r: R_BALL, v: null, w: new THREE.Vector3(), held: false, burn: null, still: 0, thrown: false };
  F.balls.push(b); return b;
}
function removeBall(b) {
  F.balls = F.balls.filter(x => x !== b); if (F.ballHeld === b) F.ballHeld = null;
  F.scene.remove(b.m); b.m.material.dispose(); if (b.map) b.map.dispose();
  if (b.flame) { F.scene.remove(b.flame); b.flame.geometry.dispose(); b.flame.material.dispose(); }
}
function clearBalls() { for (const b of [...F.balls]) removeBall(b); F.ballHeld = null; }
function throwBall(vxPx, vyPx) {
  const b = F.ballHeld; if (!b) return; F.ballHeld = null; b.held = false;
  const sp = clamp(-vyPx, 0, 4.5) * (F.env === 'rain' ? 1.25 : 1), vx = clamp(vxPx * 1.4, -2.2, 2.2);
  b.v = new THREE.Vector3(vx * .95, .45 + sp * 1.15, -sp * 1.85); b.w.set(-4 - Math.random() * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6); b.still = 0; b.thrown = true;
  if (!F.burning) label(''); F.hooks.sfx && F.hooks.sfx('swish');
  if (F.view.side) setSide(0); // sit back to watch it fly
}
function tempLabel(t) { label(t); clearTimeout(F.blT); F.blT = setTimeout(() => { if (F && F.label.textContent === t) label(''); }, 2600); }
function igniteBall(b) {
  b.burn = 0; const fm = new THREE.Mesh(new THREE.PlaneGeometry(.24, .36), flameMat(3.3 + Math.random() * 4)); fm.renderOrder = 3; F.scene.add(fm); b.flame = fm;
  const m = b.m.material; m.emissiveMap = null; m.emissive.set(0xff5a10); m.needsUpdate = true;
  sparksAt(b.m.position, 22, 1); F.hooks.sfx && F.hooks.sfx('whoosh', .45);
  if (!F.burning && b.thrown) tempLabel(`Page ${b.p + 1} is burning`);
}
const _hitN = new THREE.Vector3();
function stepBallPhysGarden(b, dt) {
  const p = b.m.position, r = b.r, v = b.v; let contact = false; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const z0 = p.z; v.y -= 9.8 * h; p.addScaledVector(v, h);
    if (p.y > GD.eaveY - r && p.z > GD.eaveZ) { p.y = GD.eaveY - r; v.y = -Math.abs(v.y) * .3; }
    if (z0 >= GD.edgeZ && p.z < GD.edgeZ && p.y < GD.porchY - r * .3) { p.z = GD.edgeZ; v.z = Math.abs(v.z) * .35; }
    const onPorch = p.z > GD.edgeZ && Math.abs(p.x) < GD.porchW, top = (onPorch ? GD.porchY : GD.groundY) + r;
    if (p.y < top) {
      p.y = top; contact = true;
      if (!onPorch && inPuddle(p.x, p.z) && b.sog == null) { b.sog = 0; F.garden.splash(p, .3); F.hooks.sfx && F.hooks.sfx('splash', .3); v.set(v.x * .2, 0, v.z * .2); }
      else { v.y = Math.abs(v.y) > .5 ? -v.y * .35 : 0; v.x *= .8; v.z *= .8; }
    }
    if (b.sog == null) { const n = collide(p, v, r, .4, _hitN); if (n) { if (n.y > .5) contact = true; else b.w.multiplyScalar(.7); } }
    if (Math.abs(p.x) > 6) { p.x = Math.sign(p.x) * 6; v.x *= -.3; }
    if (p.z < -10.7) { p.z = -10.7; v.z *= -.3; }
    if (p.z > .8) { p.z = .8; v.z *= -.3; }
  }
  const hs = Math.hypot(v.x, v.z);
  if (contact) { const f = b.sog != null ? .02 : .12; v.x *= Math.pow(f, dt); v.z *= Math.pow(f, dt); b.w.multiplyScalar(Math.pow(.02, dt)); if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt); }
  else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.still > .2) {
    b.v = null;
    // a miss just lies where it lands; one in a puddle turns to mush
    if (b.thrown && b.sog == null) { b.thrown = false; if (!F.ballHeld && !F.rip) tempLabel('Missed!'); }
  }
}
function stepBallPhys(b, dt) {
  if (F.env === 'rain') return stepBallPhysGarden(b, dt);
  const p = b.m.position, r = b.r, y1 = FP.y0 + FP.h, hearthZ = FP.z + .745, hearthX = (FP.w + 1.4) / 2, v = b.v;
  let contact = false, hard = 0; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const z0 = p.z; v.y -= 9.8 * h; p.addScaledVector(v, h);
    const inOpen = Math.abs(p.x) < FP.w / 2 - r && p.y < y1 - r && p.y > FP.y0 - .05;
    if (z0 - r >= FP.z && p.z - r < FP.z && !inOpen) { p.z = FP.z + r; hard = Math.max(hard, Math.abs(v.z)); v.z = -v.z * .35; v.x *= .8; }
    if (p.z < FP.z) {
      const back = FP.z - FP.depth + .05 + r, side = FP.w / 2 - .1, bed = FLOOR_Y() + .02;
      if (p.z < back) { p.z = back; hard = Math.max(hard, Math.abs(v.z)); v.z = -v.z * .35; }
      if (Math.abs(p.x) > side) { p.x = Math.sign(p.x) * side; v.x = -v.x * .35; }
      if (p.y > y1 - r) { p.y = y1 - r; v.y = -Math.abs(v.y) * .2; }
      if (p.y < bed) { p.y = bed; contact = true; hard = Math.max(hard, -v.y); v.y = Math.abs(v.y) > .5 ? -v.y * .3 : 0; v.x *= .75; v.z *= .75; b.inFire = true; }
    } else {
      const onHearth = p.z <= hearthZ && Math.abs(p.x) < hearthX, top = (onHearth ? FP.y0 : 0) + r;
      if (p.y < top) { p.y = top; contact = true; hard = Math.max(hard, -v.y); v.y = Math.abs(v.y) > .5 ? -v.y * .35 : 0; v.x *= .8; v.z *= .8; }
      if (Math.abs(p.x) > 4.2) { p.x = Math.sign(p.x) * 4.2; v.x *= -.3; }
      if (p.z > .8) { p.z = .8; v.z *= -.3; }
    }
  }
  if (hard > 1.2) F.hooks.sfx && F.hooks.sfx('tap');
  const hs = Math.hypot(v.x, v.z);
  if (contact) {
    v.x *= Math.pow(.12, dt); v.z *= Math.pow(.12, dt); b.w.multiplyScalar(Math.pow(.02, dt));
    if (hs > .01) b.m.rotateOnWorldAxis(new THREE.Vector3(v.z, 0, -v.x).normalize(), hs / r * dt);
  } else if (b.w.lengthSq() > 1e-4) b.m.rotateOnWorldAxis(b.w.clone().normalize(), b.w.length() * dt);
  b.still = contact && v.length() < .05 ? b.still + dt : 0;
  if (b.inFire && b.burn == null) igniteBall(b);
  if (b.still > .2) {
    b.v = null;
    // a miss just lies where it lands (on the hearth, the poker can still push it in)
    if (b.thrown && b.burn == null) { b.thrown = false; if (!F.burning && !F.ballHeld && !F.rip) tempLabel('Missed!'); }
  }
}
function stepBalls(dt) {
  F.ballFlare = 0;
  for (const b of [...F.balls]) {
    const m = b.m;
    if (b.held) { m.position.copy(handPos()); m.position.y += Math.sin(F.time * 2.2) * .002; m.rotateY(dt * .25); }
    else if (b.v) stepBallPhys(b, dt);
    if (b.sog != null) {
      // soaks through, goes grey and slumps flat, then sinks into the puddle
      b.sog = Math.min(1, b.sog + dt / 2.6); const k = b.sog, mt = m.material;
      mt.color.copy(F.look.paper).lerp(new THREE.Color(.42, .45, .46), k); mt.emissiveIntensity = F.look.ei * .6 * (1 - k);
      m.scale.set(R_BALL * (1 + k * .35), R_BALL * (1 - k * .7), R_BALL * (1 + k * .35));
      if (!b.v) m.position.y = GD.groundY + R_BALL * (1 - k * .7) - k * .02;
      if (!b.sr || F.time - b.sr > .9) { b.sr = F.time; F.garden.ripple(m.position.x, m.position.z, .12); }
      if (k >= 1) {
        removeBall(b); F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'soggy');
        if (!F.ballHeld) tempLabel(`Page ${b.p + 1} turned to mush`);
      }
      continue;
    }
    if (b.burn != null) {
      b.burn = Math.min(1, b.burn + dt / 2.4); const k = b.burn, mt = m.material;
      mt.color.copy(F.look.paper).lerp(new THREE.Color(.09, .07, .06), Math.min(1, k * 1.6));
      mt.emissiveIntensity = (.25 + .5 * Math.sin(F.time * 11 + b.p) * .5 + .5) * Math.sin(PI * Math.min(1, k * 1.2)) * .9;
      if (k > .75) m.scale.setScalar(R_BALL * (1 - (k - .75) / .25 * .85));
      const f = b.flame; f.material.uniforms.T.value = F.time * 1.3; f.material.uniforms.P.value = Math.sin(PI * Math.min(1, k * 1.25)) * 1.05;
      f.position.set(m.position.x, m.position.y + .15, m.position.z + .02);
      F.ballFlare = Math.max(F.ballFlare, .3 * Math.sin(PI * k));
      if (k >= 1) {
        sparksAt(m.position, 14, .6); removeBall(b);
        F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, 'burned');
      }
    }
  }
}
// the poker can roll the paper balls around, and push one off the hearth into the fire
function pokeBalls(dt) {
  const P = F.poker; if (!F.poking || P.vel.length() < .1) return;
  for (const b of F.balls) {
    if (b.held) continue;
    if (b.m.position.distanceTo(P.tip) < b.r + .035) {
      const push = P.vel.clone(); push.y = 0; if (push.length() > 2) push.setLength(2);
      b.v = (b.v || new THREE.Vector3()).addScaledVector(push, 7 * dt); b.v.y = Math.max(b.v.y, Math.min(.6, push.length() * .2)); b.still = 0;
      if (!b.hit || F.time - b.hit > .3) { b.hit = F.time; F.hooks.sfx && F.hooks.sfx('tap'); }
    }
  }
}

/* ---------------- the poker ---------------- */
function buildPoker(scene) {
  const iron = new THREE.MeshStandardMaterial({ color: 0x1a1614, roughness: .45, metalness: .8 });
  const brass = new THREE.MeshStandardMaterial({ color: 0x9a7330, roughness: .35, metalness: .9 });
  const grp = new THREE.Group(); scene.add(grp); grp.visible = false;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.007, .007, 1, 10), iron); grp.add(shaft);
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(.006, .004, .07, 8), iron); grp.add(hook);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.035, .007, 8, 20), brass); grp.add(ring);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6a20 })); grp.add(glow);
  // a stand on the hearth, beside the opening, with the poker hanging in it
  const stand = new THREE.Group(); scene.add(stand);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .02, 20), iron); base.position.y = .01; stand.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .62, 8), iron); post.position.y = .32; stand.add(post);
  const arm = new THREE.Mesh(new THREE.TorusGeometry(.03, .006, 8, 16, PI), brass); arm.position.set(0, .6, 0); arm.rotation.y = PI / 2; stand.add(arm);
  const top = new THREE.Mesh(new THREE.SphereGeometry(.016, 12, 10), brass); top.position.y = .64; stand.add(top);
  const hung = new THREE.Group(); stand.add(hung);
  const hs = new THREE.Mesh(new THREE.CylinderGeometry(.007, .007, .66, 10), iron); hs.position.set(.032, .3, 0); hung.add(hs);
  const hr = new THREE.Mesh(new THREE.TorusGeometry(.03, .007, 8, 20), brass); hr.position.set(.032, .66, 0); hr.rotation.y = PI / 2; hung.add(hr);
  const hk = new THREE.Mesh(new THREE.CylinderGeometry(.006, .004, .06, 8), iron); hk.position.set(.05, .0, 0); hk.rotation.z = .9; hung.add(hk);
  stand.position.set(FP.w / 2 + .07, FP.y0, FP.z + .09); stand.rotation.y = -.7;
  // an invisible, bigger target so it's easy to tap
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .75, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .36; stand.add(hit);
  return Object.assign(grp, { shaft, hook, ring, glow, stand, hung, hit, tip: new THREE.Vector3(), vel: new THREE.Vector3(), heat: 0, held: false });
}
function hitStand(x, y) { if (F.env !== 'fire') return false; setRay(x, y); return ray.intersectObject(F.poker.hit, false).length > 0; }
function holdPoker(on) {
  const P = F.poker; if (P.held === on) return; P.held = on; P.hung.visible = !on; P.visible = on; F.poking = false;
  if (on) {
    const t = new THREE.Vector3(.12, FLOOR_Y() + .2, F.room.fz + .25); P.goal = t.clone(); P.tip.copy(t); P.vel.set(0, 0, 0); placePoker(t); P.heat = 0; F.hooks.sfx && F.hooks.sfx('tap');
    if (!F.burning) { F.watch = 'fire'; aimCamera(); }
  } else if (!F.burning && !F.toss && !F.grounded && F.active) { F.watch = null; aimCamera(); }
  if (F.burning && !F.burning.ash) on ? label('Drag to poke the book. Tap here to put the poker back', () => holdPoker(false)) : label(stageLabel(), () => holdPoker(true));
  else if (!F.burning && !F.ashes) label(on ? 'Drag to poke the fire. Tap here to put the poker back' : '', on ? () => holdPoker(false) : null);
}
const FLOOR_Y = () => F.room.gy + .07;
const ZMIN = .7, ZMAX = 2.6;
function zoomLabel() { if (F.burning || F.ashes) return; label(`Zoom ${Math.round(F.zoom * 100)}%`); clearTimeout(F.zlT); F.zlT = setTimeout(() => { if (F && !F.burning && !F.ashes && !F.poker.held) label(''); }, 900); }
function pokerTarget(x, y) {
  setRay(x, y); const n = new THREE.Vector3(0, .5, .87).normalize(), plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, new THREE.Vector3(0, FLOOR_Y() + .08, F.room.fz)), hit = new THREE.Vector3();
  if (!ray.ray.intersectPlane(plane, hit)) return null;
  hit.x = clamp(hit.x, -FP.w / 2 + .07, FP.w / 2 - .07); hit.y = clamp(hit.y, FP.y0 + .02, FP.y0 + .6); hit.z = clamp(hit.z, FP.z - FP.depth + .06, FP.z + .32);
  return hit;
}
// the tip chases your finger with a quick spring, so it moves smoothly and has real speed when it hits
function stepPoker(dt) {
  const P = F.poker; if (!P.held || !P.goal) return;
  const prev = P.tip.clone(); P.tip.lerp(P.goal, 1 - Math.exp(-dt * 24));
  const v = P.tip.clone().sub(prev).divideScalar(Math.max(dt, .001)); P.vel.lerp(v, .6);
  placePoker(P.tip); P.heat = Math.min(1, P.heat + dt * .4 * (F.burning ? 1 : .5)); P.glow.material.color.setRGB(.3 + .7 * P.heat, .12 + .3 * P.heat * P.heat, .05);
  stepLogs(dt); stepAsh(dt); pokeBalls(dt);
}
function sparksAt(p, n = 14, up = .8) { const ev = F.room.ev; for (let i = 0; i < n; i++) { const e = ev[(F.evi = (F.evi || 0) + 1) % ev.length]; e.life = 0; e.max = .5 + Math.random() * .9; e.x = p.x; e.y = p.y; e.z = p.z; e.vx = (Math.random() - .5) * .7; e.vy = .3 + Math.random() * up; } }
// logs roll and slide when you hit them; the flames drift with them
function stepLogs(dt) {
  const R = F.room, P = F.poker, tipV = P.vel.clone(); tipV.y = 0; const sp = tipV.length();
  let ax = 0, az = 0;
  for (const L of R.logs) {
    const m = L.m, axis = new THREE.Vector3(0, 1, 0).applyQuaternion(m.quaternion).normalize();
    if (F.poking && sp > .1) {
      const a = m.position.clone().addScaledVector(axis, -L.len / 2), ab = axis.clone().multiplyScalar(L.len);
      const t = clamp(P.tip.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1), c = a.clone().addScaledVector(ab, t), dist = c.distanceTo(P.tip);
      if (dist < L.r + .035) {
        const push = tipV.clone(); if (push.length() > 2.5) push.setLength(2.5);
        L.v.addScaledVector(push, 4 * dt);
        const across = new THREE.Vector3().crossVectors(axis, new THREE.Vector3(0, 1, 0)).normalize();
        L.roll += push.dot(across) / L.r * .25 * dt * 10;
        m.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), (t - .5) * push.length() * dt * 2);
        if (!L.hit || F.time - L.hit > .3) { L.hit = F.time; sparksAt(c, 16); F.hooks.sfx && F.hooks.sfx('thud', .3); }
      }
    }
    m.position.addScaledVector(L.v, dt); L.v.multiplyScalar(Math.pow(.03, dt));
    if (Math.abs(L.roll) > .001) { m.rotateOnWorldAxis(axis, L.roll * dt); L.roll *= Math.pow(.05, dt); }
    m.position.x = clamp(m.position.x, -FP.w / 2 + .3, FP.w / 2 - .3); m.position.z = clamp(m.position.z, R.fz - .24, R.fz + .22);
    ax += m.position.x - L.home.x; az += m.position.z - L.home.z;
  }
  ax /= R.logs.length; az /= R.logs.length;
  for (const f of R.flames) { f.position.x += (f.userData.home.x + ax * .8 - f.position.x) * Math.min(1, dt * 3); f.position.z += (f.userData.home.z + az * .8 - f.position.z) * Math.min(1, dt * 3); }
}
// the ash pile smears and spreads when you rake through it
function stepAsh(dt) {
  const A = F.ash, P = F.poker; if (!A.visible || !F.poking || !F.burning) return;
  const d = A.position.clone().sub(P.tip); d.y = 0; const v = P.vel.clone(); v.y = 0;
  if (d.length() < A.scale.x + .03 && v.length() > .08) {
    A.position.addScaledVector(v, dt * .6); A.position.x = clamp(A.position.x, -.6, .6); A.position.z = clamp(A.position.z, F.room.fz - .25, F.room.fz + .25);
    A.scale.x = Math.min(.2, A.scale.x * (1 + dt * .8)); A.scale.z = Math.min(.17, A.scale.z * (1 + dt * .6)); A.scale.y = Math.max(.02, A.scale.y * (1 - dt * .5));
    if (Math.random() < dt * 12) sparksAt(A.position, 3, .4);
  }
}
function placePoker(tip) {
  const P = F.poker, cam = F.camera, fwd = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  cam.getWorldDirection(fwd); right.crossVectors(fwd, cam.up).normalize(); up.crossVectors(right, fwd).normalize();
  const handle = cam.position.clone().addScaledVector(fwd, .35).addScaledVector(right, .2).addScaledVector(up, -.28);
  const d = tip.clone().sub(handle), len = d.length(), mid = handle.clone().addScaledVector(d, .5);
  P.shaft.position.copy(mid); P.shaft.scale.y = len; P.shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  P.ring.position.copy(handle); P.ring.quaternion.copy(P.shaft.quaternion);
  P.hook.position.copy(tip).add(new THREE.Vector3(0, .03, 0)); P.glow.position.copy(tip);
}
// the burning book slides and hops around the fire when the poker hits it
function stepPoke(dt) {
  const B = F.burning; if (!B || B.ash || F.fly) return;
  const g = F.book.grp, v = F.bookVel;
  if (F.poker.visible && F.poking) {
    const d = g.position.clone().sub(F.poker.tip); d.y = 0; const dist = d.length();
    if (dist < .14 && F.poker.vel.length() > .1) {
      const push = F.poker.vel.clone(); push.y = 0;
      if (push.length() > 2.2) push.setLength(2.2);
      v.addScaledVector(push, 7 * dt); v.y = Math.max(v.y, Math.min(1, push.length() * .38));
      F.bookSpin += (Math.random() - .5) * push.length() * 4;
      if (!F.lastHit || F.time - F.lastHit > .25) { F.lastHit = F.time; for (let i = 0; i < 18; i++) { const e = F.room.ev[(F.evi = (F.evi || 0) + 1) % F.room.ev.length]; e.life = 0; e.max = .6 + Math.random(); e.x = g.position.x; e.y = g.position.y; e.z = g.position.z; e.vx = (Math.random() - .5) * .6; e.vy = .4 + Math.random() * .8; } F.hooks.sfx && F.hooks.sfx('thud', .4); }
    }
  }
  const rest = FLOOR_Y() + .1;
  v.y -= 4.5 * dt; g.position.addScaledVector(v, dt);
  if (g.position.y <= rest) { g.position.y = rest; if (v.y < -.4) F.hooks.sfx && F.hooks.sfx('thud', .25); v.y = Math.abs(v.y) > .5 ? -v.y * .3 : 0; v.x *= Math.pow(.01, dt); v.z *= Math.pow(.01, dt); F.bookSpin *= Math.pow(.03, dt); }
  const xl = .34, z0 = F.room.fz - .06, z1 = F.room.fz + .26;
  if (Math.abs(g.position.x) > xl) { g.position.x = Math.sign(g.position.x) * xl; v.x *= -.4; }
  if (g.position.z < z0) { g.position.z = z0; v.z *= -.4; } if (g.position.z > z1) { g.position.z = z1; v.z *= -.4; }
  if (Math.abs(F.bookSpin) > .01) g.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), F.bookSpin * dt);
  if (g.position.y > rest + .01) { g.rotateX(v.length() * dt * 4); g.rotateZ(F.bookSpin * dt * .5); }
  else if (F.restQ) g.quaternion.slerp(F.restQ, Math.min(1, dt * 5));
}

/* ---------------- which room: the fireplace, or the rainy garden porch ---------------- */
function setEnv(env) {
  env = env === 'rain' ? 'rain' : 'fire';
  if (env === 'rain' && !F.garden) F.garden = buildGarden(F.scene, F.renderer, F.assetBase);
  F.env = env; const rain = env === 'rain';
  F.fireGrp.visible = !rain; if (F.garden) F.garden.grp.visible = rain;
  F.scene.background.set(rain ? 0x7c868b : 0x070403); F.scene.fog.color.set(rain ? 0x7c868b : 0x070403); F.scene.fog.near = rain ? 3 : 5; F.scene.fog.far = rain ? 24 : 11;
  F.renderer.toneMappingExposure = rain ? 1.05 : 1.25;
  const b = F.book, L = F.look = LOOK[env]; b.lamp.color.set(L.lamp[0]); b.glow.color.set(L.glow[0]);
  for (const m of F.mats) { m.color.copy(L.paper); m.emissive.copy(L.emi); m.emissiveIntensity = L.ei; }
  b.coverMat.emissive.copy(L.cover); b.coverMat.emissiveIntensity = F.coverEmi = L.coverEi; F.litK = null;
  if (rain && !F.sashiko) { F.sashiko = sashikoTex(); F.sashiko.repeat.set(2.4, 1.7); }
  if (!F.plaid) F.plaid = F.lap.material.map;
  F.lap.material.map = rain ? F.sashiko : F.plaid; F.lap.material.color.set(rain ? 0xd8dce4 : 0xc0b8b0); F.lap.material.needsUpdate = true;
}
// a book thrown out into the garden: the porch, the gravel, the eave above, and the puddles
function stepTossGarden(dt) {
  const T = F.toss, g = F.book.grp, R = .03;
  let contact = false, hard = 0; const n = 4, h = dt / n;
  for (let i = 0; i < n; i++) {
    const p = g.position, z0 = p.z;
    T.v.y -= 9.8 * h; p.addScaledVector(T.v, h);
    if (T.w.lengthSq() > 1e-4) g.rotateOnWorldAxis(T.w.clone().normalize(), T.w.length() * h);
    if (p.y > GD.eaveY - .06 && p.z > GD.eaveZ) { p.y = GD.eaveY - .06; T.v.y = -Math.abs(T.v.y) * .3; }
    if (z0 >= GD.edgeZ && p.z < GD.edgeZ && p.y < GD.porchY - .01) { p.z = GD.edgeZ; hard = Math.max(hard, Math.abs(T.v.z)); T.v.z = Math.abs(T.v.z) * .3; }
    const onPorch = p.z > GD.edgeZ && Math.abs(p.x) < GD.porchW, top = (onPorch ? GD.porchY : GD.groundY) + R;
    if (p.y < top) {
      p.y = top; contact = true; hard = Math.max(hard, -T.v.y);
      const pd = !onPorch && inPuddle(p.x, p.z);
      if (pd) {
        if (!T.wet) { T.wet = pd; F.garden.splash(p, clamp(-T.v.y / 3, .35, 1)); F.hooks.sfx && F.hooks.sfx('splash', clamp(-T.v.y / 3, .4, 1)); }
        T.v.y = 0; T.v.x *= .25; T.v.z *= .25; T.w.multiplyScalar(.2);
      } else { T.v.y = Math.abs(T.v.y) > .6 ? -T.v.y * .3 : 0; T.v.x *= .7; T.v.z *= .7; T.w.multiplyScalar(.55); }
    }
    // posts, beams, rocks, shrubs, the lantern, trees, the tea house
    if (!T.wet) { const n = collide(p, T.v, .05, .3, _hitN); if (n) { hard = Math.max(hard, T.v.length() * .6); T.w.multiplyScalar(.6); if (n.y > .5) contact = true; } }
    if (Math.abs(p.x) > 6) { p.x = Math.sign(p.x) * 6; T.v.x *= -.3; }
    if (p.z < -10.7) { p.z = -10.7; T.v.z *= -.3; }
    if (p.z > .8) { p.z = .8; T.v.z *= -.3; }
  }
  if (hard > 1.1 && !T.wet) F.hooks.sfx && F.hooks.sfx('thud', Math.min(1, hard / 4));
  T.still = contact && T.v.length() < .3 ? T.still + dt : 0;
  if (T.still > .2 || (T.wet && contact && T.v.length() < .6)) {
    F.toss = null; const yaw = new THREE.Euler().setFromQuaternion(g.quaternion, 'YXZ').y;
    if (T.wet) {
      // in the puddle: it lies there soaking up water
      F.restQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, yaw, 0, 'YXZ'));
      F.soaking = { t: 0, rt: 0, rip: 0, y: GD.groundY - .003 }; F.fireSpot = g.position.clone(); F.watch = 'fire'; aimCamera();
      label(soakLabel(), null);
    } else {
      F.grounded = { q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, yaw, 0, 'YXZ')), t: F.time };
      label('Missed!');
    }
  }
}
function soakLabel() { const p = Math.round(F.wetL * 100); return (F.wetL >= 1 ? 'Completely waterlogged' : `Soaking up water ${p}%`) + '. Tap the book to pull it out'; }
function stepSoak(dt) {
  const S = F.soaking; if (!S) return;
  const g = F.book.grp;
  S.t += dt; S.rt += dt; S.rip += dt;
  F.wetL = Math.min(1, F.wetL + dt / 12); F.crinkle = Math.max(F.crinkle, F.wetL);
  g.quaternion.slerp(F.restQ, Math.min(1, dt * 4));
  // floats, then slowly sinks as it fills with water
  g.position.y += ((S.y - F.wetL * .012 + Math.sin(F.time * 1.7) * .0015) - g.position.y) * Math.min(1, dt * 3);
  if (S.rip > .8) { S.rip = 0; F.garden.ripple(g.position.x, g.position.z, .25); }
  if (S.rt > .3) { S.rt = 0; if (F.charrer) { charSet(F.burnL, false, 0); F.coverTex.needsUpdate = true; } setWetLook(); if (F.label.textContent !== soakLabel()) label(soakLabel(), null); }
}
function pullOutWater() {
  if (!F.soaking) return; F.soaking = null; label('');
  F.hooks.sfx && F.hooks.sfx('splash', .35); F.garden.splash(F.book.grp.position, .35);
  flyHome(.85, .45);
  F.hooks.onBookSoak && F.hooks.onBookSoak(F.wetL);
}

/* ---------------- camera ---------------- */
const BOOK_POS = new THREE.Vector3(0, .66, -.36), BOOK_TILT = -PI / 2 + 1.05;
function bookFrame() {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(BOOK_TILT, 0, 0));
  return { q, n: new THREE.Vector3(0, 0, 1).applyQuaternion(q), up: new THREE.Vector3(0, 1, 0).applyQuaternion(q) };
}
function closeDist() { const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect; return Math.max((BOOK.pw / 2 * 1.08) / hf, (BOOK.ph / 2 * 1.05) / vf); }
// how far you can pan at the current zoom before the page edge reaches the screen edge
function panLimits() {
  const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect, d = closeDist() / F.zoom;
  return { x: Math.max(0, BOOK.pw / 2 + .006 - hf * d), y: Math.max(0, BOOK.ph / 2 + .006 - vf * d) };
}
const topLeft = () => { const l = panLimits(); return { x: -l.x, y: l.y }; };
function poseFor(side, pan) {
  const cam = F.camera, vf = Math.tan(cam.fov * PI / 360), hf = vf * cam.aspect, { q, n, up } = bookFrame();
    if (F.watch === 'fire' && F.env === 'rain') { // lean out over the garden toward the puddle
      const P = F.fireSpot && F.soaking ? F.fireSpot : new THREE.Vector3(GD.puddles[0].x, GD.groundY, GD.puddles[0].z);
      return { pos: new THREE.Vector3(P.x * .6, GD.groundY + 1.3, P.z + 2.1), tgt: new THREE.Vector3(P.x, GD.groundY + .05, P.z - .1), up: new THREE.Vector3(0, 1, 0) };
    }
    if (F.watch === 'fire') { // lean in toward the fire so you can see (and poke) what's burning
      const fz = FP.z - FP.depth * .45;
      return { pos: new THREE.Vector3(.12, FP.y0 + .55, FP.z + 1.2), tgt: new THREE.Vector3(.09, FP.y0 + .22, fz + .1), up: new THREE.Vector3(0, 1, 0) };
    }
    if (F.watch === 'spot' && F.spot) return { pos: F.spot.clone().add(new THREE.Vector3(0, .65, .85)), tgt: F.spot.clone(), up: new THREE.Vector3(0, 1, 0) };
  if (!side) {
    // seated: look down at the book in your lap, with the fire above it
    const spreadW = BOOK.pw * 2 + .018, d = (spreadW / 2) / (hf * .995);
    const dir = new THREE.Vector3(0, -.5, -.87).normalize();
    const pos = BOOK_POS.clone().sub(dir.clone().multiplyScalar(d));
    let tgt = pos.clone().add(dir.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), Math.atan(vf * .42)));
    return { pos, tgt, up: new THREE.Vector3(0, 1, 0) };
  }
  // up close: your own zoom level, and where you've panned to on the page
  const d = closeDist() / F.zoom, lim = panLimits(), pn = pan || F.pan;
  const slack = Math.max(0, vf * d - BOOK.ph / 2), px = clamp(pn.x, -lim.x, lim.x), py = clamp(pn.y, -lim.y, lim.y) + slack * .55;
  // aim at the top page of that side, so the left and right stacks are the same distance away however thick each is
  const top = (side < 0 ? F.lift.l : F.lift.r) + .0045;
  const local = new THREE.Vector3(side * BOOK.pw / 2 + px, py, top).applyQuaternion(q).add(BOOK_POS);
  return { pos: local.clone().add(n.clone().multiplyScalar(d)), tgt: local, up };
}
function aimCamera(instant) {
  const P = poseFor(F.view.side);
  F.camGoal = { pos: P.pos, tgt: P.tgt, up: P.up };
  if (instant || !F.camCur) F.camCur = { pos: P.pos.clone(), tgt: P.tgt.clone(), up: P.up.clone() };
  F.camT = instant ? 1 : 0; F.camFrom = { pos: F.camCur.pos.clone(), tgt: F.camCur.tgt.clone(), up: F.camCur.up.clone() };
}
function stepCamera(dt) {
  if (!F.camGoal) return;
  const C = F.camCur, t = F.turn;
  if (t && t.follow && !F.watch) {
    // follow the page across the spread as it turns
    const k = t.dir > 0 ? t.theta / PI : 1 - t.theta / PI, ks = k * k * (3 - 2 * k), A = poseFor(t.follow), B = poseFor(-t.follow);
    C.pos.lerpVectors(A.pos, B.pos, ks); C.tgt.lerpVectors(A.tgt, B.tgt, ks); C.up.lerpVectors(A.up, B.up, ks).normalize();
    F.camT = 1;
  } else {
    F.camT = Math.min(1, F.camT + dt / .6); const k = ease(F.camT), A = F.camFrom, B = F.camGoal;
    C.pos.lerpVectors(A.pos, B.pos, k); C.tgt.lerpVectors(A.tgt, B.tgt, k); C.up.lerpVectors(A.up, B.up, k).normalize();
  }
  const cam = F.camera; cam.position.copy(C.pos);
  if (!F.view.side) { cam.position.x += Math.sin(F.time * .21) * .004; cam.position.y += Math.sin(F.time * .29) * .003; } // breathing
  cam.up.copy(C.up); cam.lookAt(C.tgt);
}

/* ---------------- input ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function setRay(x, y) { const r = F.canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, F.camera); }
// where a touch lands in the book's own coordinates (x across the spread, y up the page)
function bookLocal(x, y) {
  setRay(x, y); const g = F.book.grp; g.updateMatrixWorld();
  const n = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion), plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, g.position);
  const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(plane, hit)) return null;
  return g.worldToLocal(hit);
}
function hitBook(x, y) { setRay(x, y); return ray.intersectObject(F.book.grp, true).length > 0; }
function inBook(L) {
  if (!L || Math.abs(L.y) > BOOK.ph / 2 + .008) return false;
  return F.closed || F.cover.target < PI ? (L.x > -.006 && L.x < BOOK.pw + .008) : Math.abs(L.x) < BOOK.pw + .008;
}
const sideFor = p => (p - F.first > 0 && (p - F.first) % 2 === 1) ? -1 : 1;
function setSide(side) { if (F.view.side === side) return; F.view.side = side; aimCamera(); reportPage(); F.hooks.onView && F.hooks.onView(side); }
function pinchDist() { const a = [...F.touches.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); }
// tap on the outer part of a page: turn it (or move across the spread when up close)
function step(dir) {
  const s = F.view.side;
  if (!s) { if (dir < 0 && F.spread === 0) closeCover(); else turnPage(dir); return; }
  if (dir > 0) { if (s < 0) { if (hasRight(F.spread)) setSide(1); } else turnPage(1); }
  else { if (s > 0) { if (F.spread > 0) setSide(-1); else closeCover(); } else turnPage(-1); }
}
function onDown(e) {
  F.hooks.onInteract && F.hooks.onInteract();
  F.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (F.touches.size === 2) {
    if (F.ptr) clearTimeout(F.ptr.hold);
    if (F.rip && F.rip.phase === 'grab') ripRelease();
    if (F.turn && F.turn.target == null) F.turn.target = F.turn.dir > 0 ? 0 : PI;
    if (F.lifting) { F.lifting = null; flyHome(.3, .02); }
    F.ptr = null;
    const a = [...F.touches.values()]; F.pinch = { d0: pinchDist(), mx: (a[0].x + a[1].x) / 2, my: (a[0].y + a[1].y) / 2, done: false, z0: F.zoom };
    return;
  }
  if (F.ptr || F.pinch) return;
  const P = F.ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), L0: bookLocal(e.clientX, e.clientY), hist: [], mode: 'pending' };
  // hold still on a page to grab it (for tearing it out)
  if (canGrab()) P.hold = setTimeout(() => tryGrab(P), 380);
  try { F.canvas.setPointerCapture(e.pointerId); } catch (er) { }
}
function onMove(e) {
  if (F.touches.has(e.pointerId)) F.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (F.pinch && F.touches.size >= 2 && !F.pinch.done) {
    const k = pinchDist() / Math.max(1, F.pinch.d0);
    if (F.fly || F.burning || F.soaking || F.ashes) return;
    if (F.closed || F.cover.target < PI) { if (k > 1.18) { F.pinch.done = true; openCover(); } return; }
    if (k < .85 && !F.view.side && !F.turn) { F.pinch.done = true; closeCover(); return; }
    if (k > 1.18 && !F.view.side) { F.pinch.done = true; const L = bookLocal(F.pinch.mx, F.pinch.my); setSide(L && L.x < 0 && F.spread > 0 ? -1 : (hasRight(F.spread) ? 1 : -1)); }
    else if (F.view.side && !F.turn) {
      F.pinch.zoomed = true; F.zoom = clamp(F.pinch.z0 * k, ZMIN, ZMAX);
      if (F.pinch.z0 * k < ZMIN * .82) { F.pinch.done = true; F.pinch.zoomed = false; F.zoom = F.pinch.z0; setSide(0); return; }
      aimCamera(true); zoomLabel();
    }
    return;
  }
  const P = F.ptr; if (!P || P.id !== e.pointerId) return;
  const dx = e.clientX - P.x0, dy = e.clientY - P.y0;
  P.hist.push([e.clientX, e.clientY, e.timeStamp]); if (P.hist.length > 6) P.hist.shift();
  if (P.mode === 'rip') { ripMove(e.clientX, e.clientY); return; }
  if (P.mode === 'pending' && Math.hypot(dx, dy) > 8) {
    clearTimeout(P.hold);
    if (F.ballHeld && dy < 0 && Math.abs(dy) > Math.abs(dx) && !(F.closed && inBook(P.L0))) P.mode = 'ball';
    else if (F.poker.held && !F.fly && !F.toss) { P.mode = 'poke'; F.poking = true; const t = pokerTarget(e.clientX, e.clientY); if (t) F.poker.goal = t; }
    else if (F.burning || F.soaking) P.mode = 'none';
    else if (F.closed && !F.fly && !F.burning && !F.toss && !F.grounded && inBook(P.L0)) {
      // pick the closed book up
      P.mode = 'lift'; const g = F.book.grp; F.lifting = { base: g.position.clone() }; F.hooks.sfx && F.hooks.sfx('tap');
    } else if (F.view.side && !F.closed && !F.turn && (panLimits().x > .0005 || panLimits().y > .0005)) {
      P.mode = 'pan'; P.pan0 = { x: clamp(F.pan.x, -panLimits().x, panLimits().x), y: clamp(F.pan.y, -panLimits().y, panLimits().y) };
    } else if (!F.closed && !F.fly && !F.burning && F.cover.ang >= PI && Math.abs(dx) > Math.abs(dy) && !F.turn) {
      const dir = P.L0 ? (P.L0.x < 0 ? -1 : 1) : (dx > 0 ? -1 : 1);
      if ((dir > 0 && dx < 0) || (dir < 0 && dx > 0)) {
        if (dir < 0 && F.spread === 0) { closeCover(); P.mode = 'none'; }
        else P.mode = beginTurn(dir) ? 'turn' : 'none';
      } else P.mode = F.view.side ? 'slide' : 'none';
    } else if (!F.closed && F.view.side && dy > 0 && Math.abs(dy) > Math.abs(dx) * 1.3 && !F.fly && !F.burning) P.mode = 'down';
    else P.mode = 'none';
  }
  if (P.mode === 'pan') {
    const W = F.canvas.clientWidth || innerWidth, cam = F.camera, hf = Math.tan(cam.fov * PI / 360) * cam.aspect, mpp = 2 * hf * (closeDist() / F.zoom) / W, lim = panLimits();
    F.pan = { x: clamp(P.pan0.x - dx * mpp, -lim.x, lim.x), y: clamp(P.pan0.y + dy * mpp, -lim.y, lim.y) };
    P.over = { x: (P.pan0.x - dx * mpp) - F.pan.x, y: (P.pan0.y + dy * mpp) - F.pan.y, mpp };
    aimCamera(true); return;
  }
  if (P.mode === 'poke') { const t = pokerTarget(e.clientX, e.clientY); if (t) F.poker.goal = t; return; }
  if (P.mode === 'lift' && F.lifting) {
    // the book follows your finger, held up a little closer to you
    const W = F.canvas.clientWidth || innerWidth, k = .9 / W, g = F.book.grp, camR = new THREE.Vector3(1, 0, 0), up = new THREE.Vector3(0, 1, 0);
    g.position.copy(F.lifting.base).addScaledVector(camR, dx * k * .45).addScaledVector(up, Math.max(-.02, -dy * k * .5) + .03).add(new THREE.Vector3(0, 0, .06));
    g.quaternion.copy(bookFrame().q); g.rotateX(clamp(-dy / 600, -.2, .5)); g.rotateY(clamp(dx / 900, -.3, .3));
  }
  if (P.mode === 'turn' && F.turn) {
    const L = bookLocal(e.clientX, e.clientY);
    let th; const W = F.canvas.clientWidth || innerWidth;
    if (F.view.side) th = F.turn.dir > 0 ? clamp(-dx / (W * .75), 0, 1) * PI : PI - clamp(dx / (W * .75), 0, 1) * PI;
    else if (L) th = Math.acos(clamp(L.x / (BOOK.pw * .92), -1, 1));
    else th = F.turn.dir > 0 ? clamp(-dx / 200, 0, 1) * PI : PI - clamp(dx / 200, 0, 1) * PI;
    F.turn.theta = clamp(th, 0, PI); F.turn.target = null; shapeTurn(F.turn.theta);
  }
}
function onUp(e) {
  F.touches.delete(e.pointerId); if (F.pinch) { if (F.touches.size === 0) { if (F.pinch.zoomed) { const l = panLimits(); F.pan = { x: clamp(F.pan.x, -l.x, l.x), y: clamp(F.pan.y, -l.y, l.y) }; F.hooks.onZoom && F.hooks.onZoom(F.zoom, F.pan); } F.pinch = null; } return; }
  const P = F.ptr; if (!P || P.id !== e.pointerId) return; F.ptr = null; clearTimeout(P.hold);
  if (P.mode === 'rip') { ripRelease(); return; }
  const h = P.hist, last = h[h.length - 1], first = h[0], dtm = h.length > 1 ? Math.max(1, last[2] - first[2]) : 1;
  const vx = h.length > 1 ? (last[0] - first[0]) / dtm : 0, vy = h.length > 1 ? (last[1] - first[1]) / dtm : 0; // px per ms
  if (P.mode === 'poke') { F.poking = false; return; }
  if (P.mode === 'ball') { if (vy < -.4 && e.timeStamp - last[2] < 220) throwBall(vx, vy); return; }
  if (P.mode === 'lift') {
    const W = F.canvas.clientWidth || innerWidth;
    if (vy < -.4 && e.timeStamp - last[2] < 220) throwBook(vx, vy); else { F.lifting = null; flyHome(.35, .03); }
    return;
  }
  if (P.mode === 'turn' && F.turn) {
    const t = F.turn, fwd = t.dir > 0;
    let done = fwd ? (t.theta > PI / 2 || vx < -.25) : (t.theta < PI / 2 || vx > .25);
    if (fwd && vx > .25) done = false; if (!fwd && vx < -.25) done = false;
    t.target = fwd ? (done ? PI : 0) : (done ? 0 : PI);
    return;
  }
  if (P.mode === 'pan') {
    F.hooks.onZoom && F.hooks.onZoom(F.zoom, F.pan);
    const o = P.over; if (!o) return;
    if (o.x / o.mpp > 70) step(1); else if (o.x / o.mpp < -70) step(-1); else if (o.y / o.mpp > 90 && Math.abs(o.x / o.mpp) < 40) setSide(0);
    return;
  }
  if (P.mode === 'down') { if (e.clientY - P.y0 > 60) setSide(0); return; }
  if (P.mode === 'slide') {
    const dx = e.clientX - P.x0;
    if (dx < -50 && F.view.side < 0 && hasRight(F.spread)) setSide(1);
    else if (dx > 50 && F.view.side > 0 && F.spread > 0) setSide(-1);
    return;
  }
  if (P.mode !== 'pending' || performance.now() - P.t0 > 400) return;
  // a tap
  if (!F.fly && !F.toss && hitStand(e.clientX, e.clientY)) { holdPoker(!F.poker.held); return; }
  if (F.rip) return;
  if (F.poker.held && !F.burning) return;
  if (F.toss) return;
  if (F.grounded) { if (hitBook(e.clientX, e.clientY)) { F.grounded = null; label(''); flyHome(.8, .35); } return; }
  if (F.ashes) { F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.burning) { if (hitBook(e.clientX, e.clientY)) pullOut(); return; }
  if (F.soaking) { if (hitBook(e.clientX, e.clientY)) pullOutWater(); return; }
  if (F.fly) return;
  const L = bookLocal(e.clientX, e.clientY), on = inBook(L);
  if (F.closed || F.cover.target < PI) { if (on) openCover(); else F.hooks.onTap && F.hooks.onTap(); return; }
  if (F.cover.ang < PI) return;
  if (!F.view.side) {
    if (!on) { F.hooks.onTap && F.hooks.onTap(); return; }
    if (L.x > BOOK.pw * .62) return step(1);
    if (L.x < -BOOK.pw * .62) return step(-1);
    setSide(L.x < 0 ? (F.spread > 0 ? -1 : 1) : (hasRight(F.spread) ? 1 : -1)); return;
  }
  if (!on) { setSide(0); return; } // tap above the page: sit back
  const r = F.canvas.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width;
  if (fx > .72) step(1); else if (fx < .28) step(-1); else F.hooks.onTap && F.hooks.onTap();
}

/* ---------------- loop ---------------- */
function frame(now) {
  if (!F || !F.active) return;
  F.raf = requestAnimationFrame(safeFrame);
  const dt = Math.min(.05, (now - (F.last || now)) / 1000); F.last = now; F.time += dt;
  const R = F.room, t = F.time, b = F.book;
  if (F.env === 'rain') {
    F.garden.update(t, dt, F.camera); b.lamp.intensity = LOOK.rain.lamp[1]; b.glow.intensity = LOOK.rain.glow[1];
  } else {
  for (const m of R.flames) m.material.uniforms.T.value = t;
  for (const m of R.bookFlames) m.material.uniforms.T.value = t * 1.2;
  R.ember.material.uniforms.T.value = t;
  const fl = .82 + .1 * Math.sin(t * 7.3) + .06 * Math.sin(t * 13.1 + 1) + .05 * Math.sin(t * 2.3);
  const boost = 1 + F.flare * .7;
  R.fire.intensity = 11 * fl * boost; R.fire2.intensity = 1.2 * (1.6 - fl); R.halo.material.opacity = (.32 + .12 * fl) * boost; R.logMat.emissiveIntensity = .9 + .5 * Math.sin(t * 1.7) * Math.sin(t * .9);
  R.fire.position.x = Math.sin(t * 3.1) * .03;
  // firelight on the pages
  b.lamp.intensity = .55 + .35 * fl; b.glow.intensity = (1.1 + .6 * (fl - .82) * 5) * boost;
  const ei = .27 + .05 * fl; for (const m of F.mats) m.emissiveIntensity = ei;
  // embers
  const pos = R.embers.geometry.attributes.position;
  R.ev.forEach((p, i) => {
    p.life += dt; if (p.life > p.max) { p.life = 0; p.max = 1.2 + Math.random() * 2.2; p.x = (Math.random() - .5) * .5; p.y = R.gy + .1; p.z = R.fz + (Math.random() - .5) * .2; p.vx = (Math.random() - .5) * .05; p.vy = .25 + Math.random() * .35 + F.flare * .3; }
    p.vx += Math.sin(t * 3 + i) * .08 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    const alive = p.y < FP.y0 + FP.h + .3; pos.setXYZ(i, p.x, alive ? p.y : -10, p.z);
  });
  pos.needsUpdate = true;
  }
  if (F.ash.visible) { F.ashGlow = Math.max(0, (F.ashGlow || 0) - dt / 9); F.ash.material.emissiveIntensity = F.ashGlow * F.ashGlow * (1.1 + .35 * Math.sin(t * 5.3) * Math.sin(t * 2.1)); }
  animateTurn(dt); stepRip(dt); stepBalls(dt); stepCover(dt); stepFly(dt); stepToss(dt); stepPoker(dt); stepPoke(dt); stepSoak(dt); stepBurn(dt); stepCamera(dt);
  if (F.grounded) { F.book.grp.quaternion.slerp(F.grounded.q, Math.min(1, dt * 6)); if (F.time - F.grounded.t > .7) { F.grounded = null; label(''); F.watch = null; flyHome(.75, .4); } }
  F.renderer.render(F.scene, F.camera);
  if (!F.checked) {
    F.checked = true; const gl = F.renderer.getContext();
    if (gl.isContextLost && gl.isContextLost()) throw new Error('3D graphics are unavailable right now');
  }
}
function safeFrame(now) { try { frame(now); } catch (e) { if (F) { F.active = false; cancelAnimationFrame(F.raf); } F && F.hooks.onError && F.hooks.onError(e); } }

/* ---------------- public API ---------------- */
export function init(container, hooks, opts = {}) {
  if (F) { F.hooks = hooks; return; }
  const canvas = document.createElement('canvas'); canvas.className = 'fside'; container.prepend(canvas);
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none';
  const lab = document.createElement('div'); lab.className = 'fslabel';
  lab.style.cssText = 'position:absolute;left:0;right:0;margin:auto;width:max-content;max-width:86%;bottom:calc(env(safe-area-inset-bottom) + 96px);padding:9px 15px;border-radius:18px;background:rgba(30,16,8,.72);color:#ffd9a8;font:600 14px -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s;z-index:2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)';
  container.append(lab);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070403); scene.fog = new THREE.Fog(0x070403, 5, 11);
  const camera = new THREE.PerspectiveCamera(60, 1, .02, 30);
  F = { canvas, label: lab, renderer, scene, camera, hooks, active: false, time: 0, num: 0, spread: 0, page: 0, view: { side: 0 }, cache: new Map(), mats: [], lift: { l: .002, r: .002, T: .01 }, first: 0, turn: null, ptr: null, touches: new Map(), pinch: null,
    cover: { ang: PI, target: PI }, ashes: false, bookFire: 0, bookVel: new THREE.Vector3(), bookSpin: 0, poking: false, fireSpot: new THREE.Vector3(), closed: false, closing: false, fly: null, burning: null, lifting: null, flare: 0, burnL: 0, watch: null, toss: null, grounded: null, zoom: 1, pan: { x: 0, y: 0 }, rip: null, balls: [], ballHeld: null, ballFlare: 0, stale: new Map(), soaking: null, wetL: 0, crinkle: 0 };
  F.blank = blankPage(''); F.endpaper = blankPage('Ex Libris'); F.loadingTex = blankPage('…');
  F.assetBase = opts.assetBase || 'assets/'; F.env = 'fire'; F.fireGrp = new THREE.Group(); scene.add(F.fireGrp);
  F.room = buildRoom(F.fireGrp, F.assetBase);
  F.room.bookFlames = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.38, .5), flameMat(7.3 + i * 2.1)); m.rotation.y = i ? .5 : -.4; m.visible = false; m.renderOrder = 3; F.fireGrp.add(m); return m; });
  F.lap = buildLap(scene);
  F.book = buildBook(scene); F.stubs = F.book.stubs; F.stubTex = new Map(); F.tornNow = new Set(); F.poker = buildPoker(F.fireGrp); F.ash = ashPile();
  lab.addEventListener('click', e => { e.stopPropagation(); if (F.labelAct) F.labelAct(); });
  F.mats = [F.book.left.material, F.book.right.material, F.book.turnF.material, F.book.turnB.material];
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
  addEventListener('resize', () => setTimeout(resize, 60));
  document.addEventListener('visibilitychange', () => { if (!F.active) return; if (document.hidden) { cancelAnimationFrame(F.raf); F.raf = 0; } else { F.last = 0; F.raf = requestAnimationFrame(safeFrame); } });
}
function resize() {
  if (!F) return; const w = F.canvas.clientWidth || innerWidth, h = F.canvas.clientHeight || innerHeight;
  F.renderer.setSize(w, h, false); F.camera.aspect = w / h;
  F.camera.fov = clamp(2 * Math.atan(Math.tan(18 * PI / 180) / F.camera.aspect) * 180 / PI, 40, 72);
  F.camera.updateProjectionMatrix(); aimCamera(true);
}
export function open(info) {
  if (!F) return;
  if (F.rip) { for (const t of F.rip.own) t.dispose(); endRip(); }
  clearBalls();
  for (const [, v] of F.cache) { if (v.tex) v.tex.dispose(); if (v.old) v.old.dispose(); } F.cache.clear();
  for (const [, t] of F.stale) t.dispose(); F.stale.clear();
  clearStubs(); for (const [, e] of F.stubTex) if (e.t) e.t.dispose(); F.stubTex = new Map(); F.tornNow = new Set();
  setEnv(info.env); F.soaking = null;
  F.num = info.num; F.first = info.skipFirst && info.num > 2 ? 1 : 0; F.turn = null; F.fly = null; F.burning = null; F.lifting = null; F.toss = null; F.grounded = null; F.flare = 0; F.watch = null; label(''); F.zoom = clamp(info.zoom || 1, ZMIN, ZMAX); F.pan = info.pan ? { x: +info.pan.x || 0, y: +info.pan.y || 0 } : { x: 0, y: 1 };
  F.cover.ang = F.cover.target = PI; F.closed = false; F.closing = false; F.ashes = false; F.bookFire = 0; F.bookVel.set(0, 0, 0); F.bookSpin = 0; F.poking = false; F.poker.held = true; holdPoker(false); F.ash.visible = false; F.viewBefore = 0; F.hooks.sfx && F.hooks.sfx('fireLevel', 0); F.book.grp.visible = true; F.book.grp.scale.setScalar(1);
  const r = info.ratio && info.ratio > .8 && info.ratio < 2 ? info.ratio : 1.47; BOOK.ph = BOOK.pw * r;
  for (const m of [F.book.left, F.book.right]) { m.geometry.dispose(); m.geometry = pageGeom(m === F.book.left ? -1 : 1); }
  const tg = new THREE.PlaneGeometry(BOOK.pw, BOOK.ph, 32, 10), tb = tg.clone(); const uv = tb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  F.book.turnF.geometry.dispose(); F.book.turnB.geometry.dispose(); F.book.turnF.geometry = tg; F.book.turnB.geometry = tb;
  rebuildSeq(); sizeBook(); showSpread(spreadOf(info.page || 0));
  F.view.side = info.close ? sideFor(info.page || 0) : 0; F.touches.clear(); F.pinch = null;
  loadCover();
  F.canvas.style.display = 'block'; F.active = true; resize(); stepCover(0); F.last = 0; F.checked = false; cancelAnimationFrame(F.raf); F.raf = requestAnimationFrame(safeFrame);
}
export function close() {
  if (!F) return;
  if (F.burning && !F.burning.ash) pullOut();
  if (F.soaking) pullOutWater();
  if (F.poker.held) holdPoker(false);
  if (F.ptr) clearTimeout(F.ptr.hold);
  for (const b of F.balls) { const fate = b.burn != null ? 'burned' : b.sog != null ? 'soggy' : null; if (fate) F.hooks.onPageFate && F.hooks.onPageFate(b.leaf, fate); }
  clearBalls();
  if (F.rip) { const R = F.rip; if (R.phase === 'free' || R.phase === 'crumple') F.hooks.onPageFate && F.hooks.onPageFate(R.leaf, 'crumpled'); for (const t of R.own) t.dispose(); F.active = false; endRip(); }
  F.active = false; cancelAnimationFrame(F.raf); F.raf = 0; F.canvas.style.display = 'none'; label(''); F.turn = null; F.ptr = null; F.touches.clear(); F.pinch = null; F.fly = null; F.lifting = null; F.toss = null; F.grounded = null;
}
export function setPage(p) { if (!F || !F.active || F.turn || F.closed) return; p = clamp(p, F.first, F.num - 1); const k = spreadOf(p); if (k !== F.spread) showSpread(k); if (F.view.side && sideFor(p) !== F.view.side) { F.view.side = sideFor(p); aimCamera(); } F.page = p; }
export function refreshPages(pages) {
  if (!F) return;
  for (const [k, v] of [...F.cache]) {
    if (pages && !pages.includes(k)) continue;
    const keep = v.tex || v.old; if (v.tex && v.old) v.old.dispose();
    if (keep) { const s = F.stale.get(k); if (s && s !== keep) s.dispose(); F.stale.set(k, keep); }
    F.cache.delete(k);
  }
  for (const m of F.mats) if (m.userData.p != null) setMat(m, m.userData.p);
  for (const [k, t] of [...F.stale]) if (!F.cache.has(k)) { t.dispose(); F.stale.delete(k); }
}
export function setView(side) { if (!F) return; F.view.side = side; aimCamera(); reportPage(); }
export { turnPage };
export function state() { return F && { env: F.env, soaking: !!F.soaking, wet: F.wetL, crinkle: F.crinkle, rip: F.rip && { phase: F.rip.phase, k: F.rip.k, p: F.rip.p }, balls: F.balls.map(b => ({ p: b.p, held: b.held, sog: b.sog, moving: !!b.v, burn: b.burn, x: +b.m.position.x.toFixed(3), y: +b.m.position.y.toFixed(3), z: +b.m.position.z.toFixed(3) })), spread: F.spread, page: F.page, side: F.view.side, turning: !!F.turn, num: F.num, closed: F.closed, cover: F.cover.ang, burning: !!F.burning, burn: F.burnL, flying: !!F.fly, tossing: !!F.toss, grounded: !!F.grounded, zoom: F.zoom, pan: F.pan, held: F.poker.held, ashes: F.ashes, first: F.first }; }
export function active() { return !!(F && F.active); }
// for tests: where a point on the book (in metres from the spine) shows on screen
export function _screen(lx, ly) { const g = F.book.grp; g.updateMatrixWorld(); const v = g.localToWorld(new THREE.Vector3(lx, ly, .003)).project(F.camera); const r = F.canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
export function _throw(vx = 0, vy = -2) { if (F && F.closed) throwBook(vx, vy); }
export function _poke(x, y, mode) { if (!F) return; const t = pokerTarget(x, y); if (t) F.poker.goal = t; F.poking = mode !== 'up'; }
export function _hold() { holdPoker(true); }
export function _burn(L) { if (F) F.burnL = L; }
export function _standScreen() { const v = F.poker.stand.localToWorld(new THREE.Vector3(0, .36, 0)).project(F.camera); const r = F.canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
export function _throwBall(vx = 0, vy = -2) { if (F) throwBall(vx, vy); }
export function _soak(L) { if (F) { F.wetL = L; F.crinkle = Math.max(F.crinkle, L); setWetLook(); } }
export function _close() { if (F) closeCover(); }
