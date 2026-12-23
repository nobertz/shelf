// The fireplace room: somebody's living room on a snowy night. A fieldstone chimney with an oak beam for a mantel,
// candles, a painting, a clock that tells the real time, shelves of books either side, an armchair, a window with the
// snow coming down, and a cat asleep on the hearth. The opening (FP) is where it always was: throwing, burning and
// the poker all depend on it.
import * as THREE from 'three';
import { Foliage, noiseMap, barkMaps, limb, mergeAll, placed, rng, cv } from './foliage.js';
import { sculpt } from './sculpt.js';

const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function tex(c, srgb = true, rep) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const lin = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------------- fire ---------------- */
// Flames: tongues that sway, narrow and tear off at the top. Deep orange at the edges, gold inside, palest low in the
// middle. P: how high it's burning.
export function flameMat(seed) {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, S: { value: seed }, P: { value: 1 }, A: { value: 1 }, NZ: { value: noiseMap() } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec2 vUv;uniform float T,S,P,A;uniform sampler2D NZ;
void main(){
 float x=(vUv.x-.5)*2.,y=vUv.y/max(P,.05),t=T*.85+S*13.;if(y>1.)discard;
 float sway=texture2D(NZ,vec2(S*.37+y*.16-t*.17,t*.031)).g-.5;x+=sway*1.5*y*y;
 float a=texture2D(NZ,vec2(x*.17+S*.7,y*.26-t*.36)).r,b=texture2D(NZ,vec2(x*.4+S*1.7,y*.46-t*.62)).g,c=texture2D(NZ,vec2(x*.95+S*2.3,y*.95-t*1.15)).r;
 float n=(a*.55+b*.3+c*.15-.5)*2.;
 // several tongues side by side, each its own height
 float k=texture2D(NZ,vec2(x*.21+S,t*.045)).r;float top=(.78+1.1*(k-.4))*(1.-.8*x*x);
 float body=1.-abs(x)/mix(.9,.36,y);
 float heat=body<0.?body*2.:min(body*1.7,1.)*max(1.-y/max(top,.08),-.6);heat+=n*(.28+.6*y)*smoothstep(-.25,.2,body);
 heat*=smoothstep(0.,.16,1.-abs(x))*smoothstep(1.,.75,y);
 vec3 col=mix(vec3(.42,.035,0.),vec3(.98,.27,.02),smoothstep(.02,.3,heat));
 col=mix(col,vec3(1.,.57,.13),smoothstep(.26,.55,heat));col=mix(col,vec3(1.,.83,.45),smoothstep(.55,.95,heat));
 float al=smoothstep(.02,.3,heat);
 gl_FragColor=vec4(col*al*.5*A,1.);
}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
function emberMat() {
  return new THREE.ShaderMaterial({
    uniforms: { T: { value: 0 }, NZ: { value: noiseMap() } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec2 vUv;uniform float T;uniform sampler2D NZ;
void main(){float g=texture2D(NZ,vUv*vec2(1.6,.9)).b,c=texture2D(NZ,vUv*vec2(.8,.5)+vec2(T*.012,-T*.02)).r;float e=smoothstep(.5,.16,length((vUv-.5)*vec2(1.,1.3)));
 float k=smoothstep(.45,.8,(1.-g)*.7+c*.55);vec3 col=mix(vec3(.05,.035,.03),vec3(1.,.27,.03),k)+vec3(1.,.6,.2)*pow(k,5.)*.5;gl_FragColor=vec4(col,e);}`,
    transparent: true, depthWrite: false,
  });
}

/* ---------------- textures ---------------- */
function grit(base, spread, seed, N = 256, dots = 9000) { const c = cv(N, N), g = c.getContext('2d'), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, N, N); for (let i = 0; i < dots; i++) { g.fillStyle = spread(r(), r); g.fillRect(r() * N, r() * N, 1 + r() * 2.4, 1 + r() * 2.4); } return tex(c, true, 1); }
function brickTex() { // the firebox: old bricks, smoked black toward the middle
  const W = 512, H = 416, c = cv(W, H), b = cv(W, H), g = c.getContext('2d'), k = b.getContext('2d'), r = rng(23); g.fillStyle = '#57483c'; g.fillRect(0, 0, W, H); k.fillStyle = '#404040'; k.fillRect(0, 0, W, H);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) { const x = i * 128 + (row % 2) * 64 + 3, y = row * 52 + 3, w = 122, h = 46, l = 24 + r() * 14; for (const ox of [0, W]) { g.fillStyle = `hsl(${12 + r() * 12},${26 + r() * 16}%,${l}%)`; g.beginPath(); g.roundRect(x + ox - (i > 2 ? W : 0), y, w, h, 6); g.fill(); k.fillStyle = '#b0b0b0'; k.beginPath(); k.roundRect(x + ox - (i > 2 ? W : 0), y, w, h, 8); k.fill(); } }
  for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(${r() < .6 ? '0,0,0' : '255,220,190'},${r() * .12})`; g.fillRect(r() * W, r() * H, 1 + r() * 4, 1 + r() * 3); k.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .15})`; k.fillRect(r() * W, r() * H, 2, 2); }
  return { map: tex(c, true, 1), bump: tex(b, false, 1) };
}
function rugTex() {
  const W = 1024, H = 672, c = cv(W, H), g = c.getContext('2d'), r = rng(12), box = (m, f) => { g.fillStyle = f; g.fillRect(m, m, W - 2 * m, H - 2 * m); };
  box(0, '#c4b48e'); box(14, '#5a2f2a'); box(50, '#a88f62'); box(58, '#2a333a'); box(112, '#a88f62'); box(120, '#6b3831');
  const dia = (x, y, w, h, f) => { g.fillStyle = f; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + w, y); g.lineTo(x, y + h); g.lineTo(x - w, y); g.fill(); };
  const flower = (x, y, s, a, b) => { for (let i = 0; i < 8; i++) { const t = i / 8 * PI * 2; g.fillStyle = a; g.beginPath(); g.ellipse(x + Math.cos(t) * s * .6, y + Math.sin(t) * s * .6, s * .42, s * .22, t, 0, 7); g.fill(); } g.fillStyle = b; g.beginPath(); g.arc(x, y, s * .3, 0, 7); g.fill(); };
  for (let x = 85; x < W - 60; x += 61) for (const y of [85, H - 85]) flower(x, y, 19, '#b9a47a', '#70392f'); for (let y = 146; y < H - 110; y += 63) for (const x of [85, W - 85]) flower(x, y, 19, '#b9a47a', '#70392f');
  for (let i = 0; i < 26; i++) { const x = 32 + i * 38.4; for (const y of [32, H - 32]) dia(x, y, 12, 9, '#a88f62'); } for (let i = 1; i < 17; i++) for (const x of [32, W - 32]) dia(x, 32 + i * 38, 9, 12, '#a88f62');
  const X = W / 2, Y = H / 2; dia(X, Y, 330, 205, '#2a333a'); dia(X, Y, 312, 193, '#a88f62'); dia(X, Y, 304, 187, '#5a2f2a'); dia(X, Y, 190, 118, '#c4b48e'); dia(X, Y, 180, 111, '#34424a'); flower(X, Y, 56, '#b9a47a', '#70392f'); flower(X, Y, 28, '#70392f', '#e8d3a0');
  for (const s of [-1, 1]) { flower(X + s * 236, Y, 34, '#a88f62', '#34424a'); flower(X, Y + s * 142, 26, '#a88f62', '#34424a'); } for (const sx of [-1, 1]) for (const sy of [-1, 1]) { flower(X + sx * 300, Y + sy * 150, 30, '#a88f62', '#2a333a'); flower(X + sx * 205, Y + sy * 168, 22, '#b9a47a', '#70392f'); }
  const im = g.getImageData(0, 0, W, H), d = im.data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, n = (r() - .5) * 26 + (y % 3 ? 4 : -10); d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0); return tex(c);
}
function paintingTex() { // a cottage in the hills at dusk, one window lit
  const W = 768, H = 480, c = cv(W, H), g = c.getContext('2d'), r = rng(31), s = g.createLinearGradient(0, 0, 0, 300); s.addColorStop(0, '#5d6f92'); s.addColorStop(.55, '#d9a47c'); s.addColorStop(1, '#f1d39a'); g.fillStyle = s; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 34; i++) { g.fillStyle = `rgba(${r() < .5 ? '250,214,170' : '132,112,138'},.16)`; g.beginPath(); g.ellipse(r() * W, 40 + r() * 170, 50 + r() * 110, 6 + r() * 13, 0, 0, 7); g.fill(); }
  const hill = (col, base, a, f, p) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 8) g.lineTo(x, base - a * Math.sin(x * f + p) - a * .4 * Math.sin(x * f * 2.7 + p * 2)); g.lineTo(W, H); g.fill(); };
  hill('#7e86a0', 262, 34, .008, .5); hill('#66768a', 292, 26, .011, 2.2); hill('#5b7358', 330, 22, .009, 4); hill('#4c6640', 372, 18, .007, 1); hill('#3d5532', 420, 14, .01, 3);
  g.strokeStyle = '#c9b083'; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(330, H + 10); g.bezierCurveTo(420, 440, 400, 402, 486, 372); g.stroke();
  g.fillStyle = '#e2d6bd'; g.fillRect(470, 312, 92, 58); g.fillStyle = '#6e4632'; g.beginPath(); g.moveTo(456, 316); g.lineTo(484, 272); g.lineTo(550, 272); g.lineTo(578, 316); g.fill(); g.fillStyle = '#8b5a44'; g.fillRect(534, 254, 15, 30); g.fillStyle = '#ffd36a'; g.fillRect(484, 328, 17, 17); g.fillRect(534, 328, 17, 17); g.fillStyle = '#5a3a28'; g.fillRect(511, 336, 14, 34);
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(230,220,214,${.3 - i * .035})`; g.beginPath(); g.ellipse(544 + i * 9, 246 - i * 17, 8 + i * 3.4, 7 + i * 2, 0, 0, 7); g.fill(); }
  for (const [x, y, k] of [[120, 372, 1.3], [178, 384, 1], [640, 372, 1.25], [694, 386, 1.5], [66, 398, 1.1], [590, 366, .7]]) { g.fillStyle = '#38291e'; g.fillRect(x - 3 * k, y - 20 * k, 6 * k, 36 * k); for (let i = 0; i < 60; i++) { const a = r() * 7, d = Math.sqrt(r()) * 34 * k; g.fillStyle = `hsl(${70 + r() * 35},${30 + r() * 20}%,${18 + r() * 20}%)`; g.beginPath(); g.ellipse(x + Math.cos(a) * d, y - 46 * k + Math.sin(a) * d * 1.05, 7 * k, 5 * k, a, 0, 7); g.fill(); } }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${r() < .5 ? '255,240,200' : '20,26,14'},${r() * .11})`; g.lineWidth = 2 + r() * 3; const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - .5) * 9); g.stroke(); }
  return tex(c);
}

/* ---------------- the cat ---------------- */
const GING = lin('#c9742c'), DARK = lin('#8c4617'), CHIN = lin('#f1e2c8');
const tabby = (x, y, z) => { const a = Math.atan2(z + .01, x); return mix(GING, DARK, .55 * sm(.35, .85, Math.sin(a * 8 + Math.sin(y * 40) * .9)) * sm(.05, .09, y + .35 * Math.hypot(x, z)) * sm(.045, .08, Math.hypot(x, z * 1.2)) + .4 * sm(.012, .0, Math.abs(z + .012 + x * .1)) * sm(.1, .12, y)); };
function buildCat(grp, at) {
  const root = new THREE.Group(); root.position.copy(at); root.rotation.y = .5; root.scale.setScalar(1.12); grp.add(root);
  const fur = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .85, sheen: .15, sheenColor: new THREE.Color(0xffd8a8), sheenRoughness: .5, side: THREE.DoubleSide });
  const body = new THREE.Mesh(sculpt([['e', 0, .056, -.012, .135, .06, .095], ['e', .078, .068, -.012, .07, .068, .075], ['e', -.075, .06, -.02, .058, .058, .062], ['e', .04, .035, .055, .055, .034, .035], ['c', .02, .022, .1, -.075, .02, .115, .018, .015]], { k: .04, cell: .0075, rough: .0011, paint: (x, y, z) => mix(tabby(x, y, z), CHIN, sm(.024, .008, y) * .8 + sm(.1, .125, z) * sm(.04, .02, y)) }), fur); root.add(body);
  const tail = new THREE.Mesh(sculpt([['c', .13, .03, -.03, .135, .024, .05, .02, .0185], ['c', .135, .024, .05, .075, .021, .125, .0185, .0175], ['c', .075, .021, .125, -.01, .02, .15, .0175, .013]], { k: .014, cell: .006, paint: (x, y, z) => mix(GING, DARK, sm(.2, .6, Math.sin((x - z) * 95))) }), fur); root.add(tail);
  const neck = new THREE.Group(); neck.position.set(-.07, .05, .075); root.add(neck); const head = new THREE.Group(); head.scale.setScalar(1.32); neck.add(head);
  head.add(new THREE.Mesh(sculpt([['e', 0, .008, 0, .046, .039, .04], ['e', .013, -.009, .033, .016, .012, .013], ['e', -.013, -.009, .033, .016, .012, .013], ['e', 0, -.02, .026, .014, .009, .013]], { k: .012, cell: .0045, paint: (x, y, z) => mix(mix(GING, DARK, .8 * sm(.3, .7, Math.sin(Math.abs(x) * 170 + 1.2)) * sm(.012, .026, y)), CHIN, sm(.0, -.012, y) * sm(.006, .022, z)) }), fur));
  const ear = new THREE.ConeGeometry(.0195, .038, 4); ear.translate(0, .018, 0); ear.scale(1, 1, .45); const ec = new Float32Array(ear.attributes.position.count * 3); for (let i = 0; i < ec.length / 3; i++) ec.set(GING, i * 3); ear.setAttribute('color', new THREE.BufferAttribute(ec, 3));
  const ears = [-1, 1].map(s => { const e = new THREE.Mesh(ear, fur); e.position.set(s * .027, .034, -.002); e.rotation.set(-.08, s * .3, -s * .3); head.add(e); return e; });
  const pink = new THREE.Mesh(new THREE.SphereGeometry(.0048, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd98a80, roughness: .5 })); pink.scale.set(1.2, .8, .8); pink.position.set(0, .001, .0445); head.add(pink);
  const line = new THREE.MeshBasicMaterial({ color: 0x3a1c0c }), shut = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.TorusGeometry(.0085, .0016, 5, 12, PI), line); e.position.set(s * .0185, .011, .0385); e.rotation.set(-.2, s * .46, PI); head.add(e); return e; });
  const open = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .0185, .011, .0325); e.rotation.y = s * .35; const o = new THREE.Mesh(new THREE.SphereGeometry(.0088, 12, 8), new THREE.MeshPhysicalMaterial({ color: 0x9fae3a, roughness: .15, clearcoat: 1 })), p = new THREE.Mesh(new THREE.SphereGeometry(.0052, 8, 8), line); p.scale.set(.5, 1.25, .6); p.position.z = .0062; e.add(o, p); head.add(e); return e; });
  const C = { root, awake: 0, up: 0, purr: 0, twitch: 3, r: .15, c: at.clone().add(V3(0, .06, 0)) };
  C.wake = s => { C.awake = Math.max(C.awake, s); }; C.pet = () => { C.purr = 5; C.wake(4); };
  C.update = (t, dt) => {
    C.awake = Math.max(0, C.awake - dt); C.purr = Math.max(0, C.purr - dt); C.up += ((C.awake > 0 ? 1 : 0) - C.up) * (1 - Math.exp(-dt * 3.5)); const u = C.up, br = Math.sin(t * 1.45);
    body.scale.set(1 + br * .006, 1 + br * .022, 1 + br * .008); neck.position.y = .05 + u * .055; neck.position.z = .075 + u * .02; head.rotation.set((1 - u) * .02 - u * .05 - (C.purr ? .16 : 0), -.42 + u * (.15 + .25 * Math.sin(t * .8)), (1 - u) * -.34 + (C.purr ? Math.sin(t * 2.2) * .2 : 0));
    const see = u > .6 && !C.purr; open.forEach(e => { e.visible = see; }); shut.forEach(e => { e.visible = !see; });
    C.twitch -= dt; if (C.twitch < -.3) C.twitch = 3 + Math.random() * 7; ears.forEach((e, i) => { e.rotation.x = -.08 + (C.twitch < 0 && i ? Math.sin(t * 45) * .25 : 0); }); tail.rotation.y = Math.sin(t * .7) * .02 + (u > .5 && !C.purr ? Math.sin(t * 3.2) * .09 : 0);
  };
  return C;
}

/* ---------------- the room ---------------- */
export function buildHome(scene, assetBase, FP, glowTex) {
  const { z, w, h, y0, depth } = FP, x0 = -w / 2, x1 = w / 2, y1 = y0 + h, W = 4.5, TOP = 3.4, BR = 1.38;   // BR: half the width of the chimney
  const room = new THREE.Group(); scene.add(room); const add = (g, m) => { const o = new THREE.Mesh(g, m); room.add(o); return o; }, box = (w, h, d, x, y, z, ry = 0) => placed(new THREE.BoxGeometry(w, h, d), x, y, z, ry);
  const T = { value: 0 }, load = (n, rep, srgb) => { const t = new THREE.TextureLoader().load(assetBase + n); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; };

  /* --- the chimney: real stones, laid in rough courses round the opening --- */
  const r = rng(11), S = [], TONES = ['#8f8375', '#a39483', '#776d63', '#b0a08a', '#8a7a68', '#6d6660', '#9c8b78'].map(lin);
  const stone = (a, b, c, d, out = .04) => { // fills a..b across, c..d up
    const g = new THREE.SphereGeometry(1, 12, 8), p = g.attributes.position, uv = g.attributes.uv, K = new Float32Array(p.count * 3), t = TONES[r() * 7 | 0], q = r() * 9, W2 = (b - a) / 2 - .007, H2 = (d - c) / 2 - .007, D = out * (.8 + r() * .7), e = .36 + r() * .2, l = .8 + r() * .35, X = (a + b) / 2, Y = (c + d) / 2;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), v = p.getZ(i); const f = k => Math.sign(k) * Math.pow(Math.abs(k), e), n = 1 + .035 * Math.sin(x * 4 + q) * Math.sin(y * 5 - q); x = f(x) * W2 * n; y = f(y) * H2 * n; v = f(v) * D * (1 + .2 * Math.sin(x * 40 + q) * Math.sin(y * 33)); p.setXYZ(i, X + x, Y + y, z + v); uv.setXY(i, (X + x) * 1.7 + q, (Y + y) * 1.7); const ed = .62 + .38 * sm(-.2, .9, v / D); K.set([t[0] * l * ed, t[1] * l * ed, t[2] * l * ed], i * 3); }
    g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); S.push(g);
  };
  const course = (a, b, lo, hi) => { let y = lo; while (y < hi - .001) { let q = .11 + r() * .1; if (hi - y - q < .09) q = hi - y; let x = a; while (x < b - .001) { let s = q * (1.1 + r() * 1.3); if (b - x - s < .1) s = b - x; if (q > .16 && s < .3 && r() < .25) { stone(x, x + s, y, y + q / 2); stone(x, x + s, y + q / 2, y + q); } else stone(x, x + s, y, y + q); x += s; } y += q; } };
  course(-BR, x0, .3, y1 + .03); course(x1, BR, .3, y1 + .03); course(-BR, BR, y1 + .16, 2.72);
  const stoneMap = grit('#c8c8c8', (k, q) => `rgba(${q() < .5 ? '0,0,0' : '255,255,255'},${k * .11})`, 13), stoneMat = new THREE.MeshStandardMaterial({ map: stoneMap, vertexColors: true, roughness: .9, bumpMap: stoneMap, bumpScale: 1.2 });
  add(mergeAll(S), stoneMat); const mortar = new THREE.MeshStandardMaterial({ map: grit('#b5aa98', (k, q) => `rgba(${q() < .5 ? '60,48,34' : '255,250,235'},${k * .22})`, 17), color: 0x8a7f70, roughness: 1 });
  const flat = (a, b, c, d, zz, m) => { const g = new THREE.PlaneGeometry(b - a, d - c); g.translate((a + b) / 2, (c + d) / 2, zz); return add(g, m); };
  flat(-BR, x0, 0, y1, z + .016, mortar); flat(x1, BR, 0, y1, z + .016, mortar); flat(-BR, BR, y1, 2.72, z + .016, mortar);
  // the firebox
  const bk = brickTex(), brick = new THREE.MeshStandardMaterial({ map: bk.map, bumpMap: bk.bump, bumpScale: 1.6, roughness: .95, color: 0x9a8678 }), wall = (a, b) => { const L = a.distanceTo(b), g = new THREE.PlaneGeometry(L, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / .8, uv.getY(i) * h / .52); const m = add(g, brick); m.position.copy(a).lerp(b, .5).setY(y0 + h / 2); m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); return m; };
  wall(V3(x0, 0, z), V3(x0 + .2, 0, z - depth)); wall(V3(x0 + .2, 0, z - depth), V3(x1 - .2, 0, z - depth)); wall(V3(x1 - .2, 0, z - depth), V3(x1, 0, z));
  const soot = (() => { const c = cv(128, 128), g = c.getContext('2d'); const q = g.createRadialGradient(64, 70, 4, 64, 62, 66); q.addColorStop(0, 'rgba(8,5,4,.92)'); q.addColorStop(.6, 'rgba(8,5,4,.55)'); q.addColorStop(1, 'rgba(8,5,4,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return tex(c); })();
  flat(x0 + .22, x1 - .22, y0 + .05, y1, z - depth + .006, new THREE.MeshStandardMaterial({ map: soot, transparent: true, roughness: 1, depthWrite: false }));
  add(new THREE.PlaneGeometry(w, depth).rotateX(-PI / 2).translate(0, y0 + .001, z - depth / 2), new THREE.MeshStandardMaterial({ color: 0x2a221c, roughness: 1 })); add(new THREE.PlaneGeometry(w, depth).rotateX(PI / 2).translate(0, y1, z - depth / 2), new THREE.MeshStandardMaterial({ color: 0x0c0806, roughness: 1 }));

  /* --- the hearth: big worn slabs on a stone step --- */
  const H = [], hw = (w + 1.4) / 2, hz = z + .745, slab = (a, b, c, d) => { const g = new THREE.BoxGeometry(b - a - .012, .06, d - c - .012, 6, 2, 5), p = g.attributes.position, t = lin('#8d8074'), l = .85 + r() * .3, K = new Float32Array(p.count * 3), uv = g.attributes.uv, q = r() * 5; for (let i = 0; i < p.count; i++) { const ex = Math.abs(p.getX(i)) / ((b - a) / 2), ez = Math.abs(p.getZ(i)) / ((d - c) / 2), e = Math.max(ex, ez); if (p.getY(i) > .02) p.setY(i, .03 - (e > .93 ? .012 : 0) + .002 * Math.sin(p.getX(i) * 14 + q)); K.set([t[0] * l, t[1] * l, t[2] * l], i * 3); uv.setXY(i, p.getX(i) * 1.6 + q, p.getZ(i) * 1.6 + p.getY(i)); } g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.translate((a + b) / 2, y0 - .03, (c + d) / 2); H.push(g.toNonIndexed()); };
  const cut = [-hw, -.86, -.12, .62, 1.0, hw]; for (let i = 0; i < 5; i++) { const m = z + (i % 2 ? .4 : .34); slab(cut[i], cut[i + 1], z - .02, m); } const cut2 = [-hw, -.5, .3, 1.12, hw]; for (let i = 0; i < 4; i++) slab(cut2[i], cut2[i + 1], z + .38, hz);
  S.length = 0; for (const [lo, hi] of [[0, .14], [.14, y0 - .06]]) { let x = -hw; while (x < hw - .001) { let s = .2 + r() * .22; if (hw - x - s < .12) s = hw - x; stone(x, x + s, lo, hi, .03); x += s; } } const front = mergeAll(S); front.translate(0, 0, hz - z - .03);
  add(mergeAll(H), stoneMat); add(front, stoneMat); add(box(hw * 2 - .02, y0 - .05, .7, 0, (y0 - .05) / 2, z + .37), mortar);

  /* --- timber --- */
  const oak = new THREE.MeshStandardMaterial({ map: load('wood.jpg', [1.3, .5], 1), bumpMap: load('wood_bump.jpg', [1.3, .5]), bumpScale: 2.2, color: 0x8e7356, roughness: .75 });
  // the mantel: one great hand-hewn beam
  const MY = y1 + .02, MH = .2, MD = .34, beam = new THREE.BoxGeometry(2.62, MH, MD, 40, 4, 5), bp = beam.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), zz = bp.getZ(i), e = Math.max(Math.abs(y) / (MH / 2), Math.abs(zz) / (MD / 2)); bp.setXYZ(i, x, y * (1 - .05 * sm(.9, 1, Math.abs(zz) / (MD / 2)) * (y < 0 ? 1 : .4)) + (y < .09 ? .006 * Math.sin(x * 11) * Math.sin(x * 4.3 + 1) : 0), zz + (zz > .1 ? .008 * Math.sin(x * 9 + y * 20) : 0)); } beam.computeVertexNormals(); beam.translate(0, MY + MH / 2, z + MD / 2 - .02); add(beam, oak);
  const MT = MY + MH;   // the top of it
  const corb = []; for (const s of [-1, 1]) corb.push(box(.15, .2, .2, s * 1.02, MY - .1, z + .09)); add(mergeAll(corb), oak);
  const ceilMat = new THREE.MeshStandardMaterial({ map: load('wood.jpg', [1, 4], 1), color: 0x6d5844, roughness: .85 }), beams = []; for (const x of [-3.1, -1.4, 1.4, 3.1]) beams.push(box(.2, .22, 5, x, TOP - .1, z + 2.4)); add(mergeAll(beams), ceilMat);
  add(new THREE.PlaneGeometry(12, 8).rotateX(PI / 2).translate(0, TOP, -1), new THREE.MeshStandardMaterial({ color: 0xb9a88c, roughness: 1 }));
  const fl = add(new THREE.PlaneGeometry(12, 12).rotateX(-PI / 2).translate(0, 0, -2), new THREE.MeshStandardMaterial({ map: load('wood.jpg', [3, 3], 1), color: 0x86705a, roughness: .5 })); void fl;
  const rug = add(new THREE.PlaneGeometry(2.9, 1.9).rotateX(-PI / 2).translate(0, .008, -1.18), new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 1 })); void rug;

  /* --- walls: warm plaster above, green panelling and bookcases either side --- */
  const plaster = new THREE.MeshStandardMaterial({ map: grit('#e9e0cc', (k, q) => `rgba(${q() < .5 ? '120,96,60' : '255,255,250'},${k * .08})`, 5), color: 0xc9b592, roughness: 1 }), green = new THREE.MeshStandardMaterial({ color: 0x3c4f42, roughness: .75 });
  for (const s of [-1, 1]) { flat(s < 0 ? -W : BR, s < 0 ? -BR : W, 0, TOP, z - .36, plaster); const g = new THREE.PlaneGeometry(8, TOP).rotateY(-s * PI / 2); add(g.translate(s * W, TOP / 2, z + 3.6), plaster); add(new THREE.PlaneGeometry(.4, 2.8).rotateY(s * PI / 2).translate(s * BR, 1.4, z - .18), mortar); }
  add(box(BR * 2, TOP - 2.7, .2, 0, (TOP + 2.7) / 2, z - .06), plaster); add(box(BR * 2 + .08, .07, .16, 0, 2.74, z), oak);
  const cs = [], CX0 = BR + .06, CX1 = 2.62, rows = [.92, 1.29, 1.65, 1.99, 2.33]; for (const s of [-1, 1]) {
    const X = (CX0 + CX1) / 2 * s, wd = CX1 - CX0; for (const x of [CX0, CX1]) cs.push(box(.045, 2.7, .34, x * s, 1.35, z - .17)); for (const y of [...rows, 2.68]) cs.push(box(wd, .028, .32, X, y, z - .18)); cs.push(box(wd + .1, .1, .38, X, 2.75, z - .17), box(wd, .82, .3, X, .5, z - .18), box(wd + .06, .035, .37, X, .905, z - .165));
    for (const q of [-.25, .25]) cs.push(box(wd * .44, .62, .02, X + q * wd, .48, z - .022), box(wd * .34, .48, .012, X + q * wd, .48, z - .008)); add(new THREE.PlaneGeometry(wd, 1.8).translate(X, 1.8, z - .335), green);
  } add(mergeAll(cs), green);
  const spine = (() => { const c = cv(64, 128), g = c.getContext('2d'); g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 64, 128); const q = g.createLinearGradient(0, 0, 64, 0); q.addColorStop(0, 'rgba(0,0,0,.45)'); q.addColorStop(.3, 'rgba(255,255,255,.2)'); q.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = q; g.fillRect(0, 0, 64, 128); g.fillStyle = '#ffe2a0'; for (const y of [14, 20, 98, 104]) g.fillRect(6, y, 52, 2.4); g.fillRect(16, 40, 32, 3); g.fillRect(20, 48, 24, 3); return tex(c); })();
  const bl = [], BC = ['#6b2226', '#23405c', '#2f5140', '#8a5a26', '#4a2f4e', '#9a7a3a', '#3a3530', '#7c3b22', '#c8b48c', '#1f3338'], q = rng(6); for (const s of [-1, 1]) rows.forEach((y, k) => { let x = CX0 + .04; while (x < CX1 - .05) { if (q() < .07) { x += .1 + q() * .12; continue; } const t = .018 + q() * .026, hh = .2 + q() * .085; if (x + t > CX1 - .03) break; bl.push([s * (x + t / 2), y + .014 + hh / 2, t, hh, q() < .05 ? .16 : 0, BC[q() * 10 | 0]]); x += t + .0015; } });
  const bks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: spine, roughness: .6 }), bl.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(); bl.forEach(([x, y, t, hh, a, c], i) => { M.compose(V3(x, y, z - .15 - (i % 3) * .008), Q.setFromEuler(new THREE.Euler(0, 0, a)), V3(t, hh, .17)); bks.setMatrixAt(i, M); bks.setColorAt(i, new THREE.Color(c)); }); room.add(bks);

  /* --- a window with the snow coming down --- */
  const wx = 3.42, wy = 1.75, ww = .95, wh = 1.5, night = (() => { const c = cv(256, 384), g = c.getContext('2d'), s = g.createLinearGradient(0, 0, 0, 384); s.addColorStop(0, '#101a33'); s.addColorStop(.7, '#2b3b60'); s.addColorStop(1, '#54678c'); g.fillStyle = s; g.fillRect(0, 0, 256, 384); const e = rng(4); for (let i = 0; i < 12; i++) { const x = e() * 256, hh = 90 + e() * 90; g.fillStyle = i % 2 ? '#1a2742' : '#22314f'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x, 330 - hh + k * hh * .16); g.lineTo(x + 12 + k * 7, 330 - hh * .7 + k * hh * .17); g.lineTo(x - 12 - k * 7, 330 - hh * .7 + k * hh * .17); g.fill(); } } g.fillStyle = '#8fa3c6'; g.beginPath(); g.ellipse(100, 384, 240, 62, 0, 0, 7); g.fill(); g.fillStyle = '#ffd98a'; g.fillRect(196, 300, 7, 9); g.fillRect(208, 300, 7, 9); return tex(c); })();
  flat(wx - ww / 2, wx + ww / 2, wy - wh / 2, wy + wh / 2, z - .35, new THREE.MeshBasicMaterial({ map: night, fog: false }));
  const NS = 90, sa = new Float32Array(NS * 3), e2 = rng(3); for (let i = 0; i < NS; i++) sa.set([e2(), e2(), e2()], i * 3); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 3), 3)); sg.setAttribute('a', new THREE.BufferAttribute(sa, 3));
  const snow = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: { T }, transparent: true, depthWrite: false, vertexShader: `attribute vec3 a;uniform float T;void main(){float y=fract(a.y-T*(.05+.05*a.z));float x=fract(a.x+sin(T*.6+a.z*20.)*.03+T*.008);vec4 m=viewMatrix*vec4(${(wx - ww / 2).toFixed(2)}+x*${ww},${(wy - wh / 2).toFixed(2)}+y*${wh},${(z - .345).toFixed(3)},1.);gl_PointSize=(10.+14.*a.z)/-m.z;gl_Position=projectionMatrix*m;}`, fragmentShader: 'precision mediump float;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.85,.9,1.,(1.-d*d)*.8);if(d>1.)discard;}' })); snow.frustumCulled = false; room.add(snow);
  const wf = []; for (const x of [-ww / 2, 0, ww / 2]) wf.push(box(x ? .07 : .03, wh + .07, .06, wx + x, wy, z - .32)); for (const y of [-wh / 2, -wh / 6, wh / 6, wh / 2]) wf.push(box(ww, Math.abs(y) > .5 ? .07 : .026, .06, wx, wy + y, z - .32)); wf.push(box(ww + .24, .045, .18, wx, wy - wh / 2 - .05, z - .28)); add(mergeAll(wf), new THREE.MeshStandardMaterial({ color: 0xd8ccb4, roughness: .6 }));
  const cur = []; for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(.4, 2.45, 26, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = (1.22 - p.getY(i)) / 2.44; p.setX(i, p.getX(i) * (1 - .25 * Math.sin(v * PI))); p.setZ(i, Math.sin(p.getX(i) * 62) * .026 * (.5 + v)); } g.computeVertexNormals(); cur.push(placed(g, wx + s * .64, 1.42, z - .24)); } add(mergeAll(cur), new THREE.MeshStandardMaterial({ color: 0x8c3a30, roughness: 1, side: THREE.DoubleSide })); add(new THREE.CylinderGeometry(.014, .014, 1.9, 8).rotateZ(PI / 2).translate(wx, 2.67, z - .22), new THREE.MeshStandardMaterial({ color: 0x9a7330, metalness: .8, roughness: .35 }));

  /* --- on the mantel --- */
  const mz = z + .17, brass = new THREE.MeshStandardMaterial({ color: 0xb58a3e, roughness: .32, metalness: .75 }), wax = new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: .6, emissive: 0xffa040, emissiveIntensity: .22 });
  // the painting, in an old gilt frame
  const PX = .02, PY = MT + .295, PW = .8, PH = .5, fr = [], bar = (l, x, y, v) => { const g = new THREE.LatheGeometry([[.0, -.5], [.034, -.5], [.034, .5], [0, .5]].map(p => new THREE.Vector2(p[0], p[1] * l)), 4); g.rotateY(PI / 4); g.scale(1, 1, .75); if (!v) g.rotateZ(PI / 2); g.translate(x, y, z + .062); fr.push(g); };
  bar(PW + .07, PX, PY + PH / 2 + .02); bar(PW + .07, PX, PY - PH / 2 - .02); bar(PH + .07, PX - PW / 2 - .02, PY, 1); bar(PH + .07, PX + PW / 2 + .02, PY, 1); add(mergeAll(fr), brass); flat(PX - PW / 2, PX + PW / 2, PY - PH / 2, PY + PH / 2, z + .06, new THREE.MeshStandardMaterial({ map: paintingTex(), roughness: .55 }));
  // candles
  const flameT = (() => { const c = cv(32, 64), g = c.getContext('2d'), a = g.createRadialGradient(16, 44, 1, 16, 38, 26); a.addColorStop(0, '#fffbe8'); a.addColorStop(.4, '#ffd070'); a.addColorStop(.8, 'rgba(255,140,40,.6)'); a.addColorStop(1, 'rgba(255,110,20,0)'); g.fillStyle = a; g.beginPath(); g.moveTo(16, 2); g.bezierCurveTo(30, 30, 28, 60, 16, 61); g.bezierCurveTo(4, 60, 2, 30, 16, 2); g.fill(); return tex(c); })();
  const cand = [], holds = [], waxG = []; const candle = (x, zz, ch, rad, stick) => { const b = MT + (stick || .008); if (stick) holds.push(placed(new THREE.LatheGeometry([[.045, 0], [.045, .006], [.014, .02], [.009, .04], [.015, stick * .5], [.008, stick * .62], [.012, stick - .02], [.026, stick - .006], [.026, stick], [0, stick]].map(p => new THREE.Vector2(...p)), 16), x, MT, zz)); else holds.push(placed(new THREE.CylinderGeometry(rad * 1.5, rad * 1.35, .008, 20), x, MT + .004, zz)); waxG.push(placed(new THREE.CylinderGeometry(rad * .96, rad, ch, 14), x, b + ch / 2, zz)); const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); f.position.set(x, b + ch + .024, zz); f.scale.set(.024, .052, 1); const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff9a48, transparent: true, opacity: .32, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); o.position.copy(f.position); o.scale.set(.42, .42, 1); room.add(f, o); cand.push({ f, o, y: f.position.y, s: x * 9 }); };
  candle(-.83, mz + .03, .13, .012, .15); candle(-.7, mz - .03, .1, .012, .1); candle(1.0, mz + .02, .1, .03); candle(1.09, mz - .05, .15, .03); add(mergeAll(holds), brass); add(mergeAll(waxG), wax);
  // the clock
  const kx = .575, kz = mz - .02, ck = []; { const s = new THREE.Shape(); s.moveTo(-.075, 0); s.lineTo(-.075, .12); s.absarc(0, .12, .075, PI, 0, true); s.lineTo(.075, 0); ck.push(placed(new THREE.ExtrudeGeometry(s, { depth: .06, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 2, curveSegments: 18 }), kx, MT + .018, kz - .03), box(.19, .018, .095, kx, MT + .009, kz)); } add(mergeAll(ck), new THREE.MeshStandardMaterial({ color: 0x5b3019, roughness: .35 }));
  const face = (() => { const c = cv(128, 128), g = c.getContext('2d'); g.fillStyle = '#f5ecd6'; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); g.fillStyle = g.strokeStyle = '#2a1c10'; g.font = 'bold 17px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i / 12 * PI * 2; g.fillText(['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i], 64 + Math.sin(a) * 48, 64 - Math.cos(a) * 48); } return tex(c); })();
  add(new THREE.CircleGeometry(.057, 28).translate(kx, MT + .138, kz + .0365), new THREE.MeshStandardMaterial({ map: face, roughness: .5, emissive: 0xffe0a8, emissiveIntensity: .08 })); add(new THREE.TorusGeometry(.058, .004, 6, 28).translate(kx, MT + .138, kz + .037), brass);
  const hands = [[.028, .0042], [.043, .003]].map(([l, t]) => { const g = new THREE.Group(); g.position.set(kx, MT + .138, kz + .039); g.add(new THREE.Mesh(new THREE.PlaneGeometry(t, l).translate(0, l / 2 - .004, 0), new THREE.MeshBasicMaterial({ color: 0x1c120a }))); room.add(g); return g; });
  // a few books, with a mug of something hot on top
  const st = [[.2, .032, '#6b2226', .1], [.185, .026, '#23405c', -.12], [.17, .03, '#9a7a3a', .05]]; let sy = MT; for (const [l, t, c, a] of st) { add(box(l, t, .13, .8, sy + t / 2, mz, a), new THREE.MeshStandardMaterial({ color: c, roughness: .6 })); add(box(l * .97, t * .74, .132, .802, sy + t / 2, mz + .003, a), new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: .9 })); sy += t; }
  add(placed(new THREE.LatheGeometry([[0, .004], [.027, .004], [.032, .012], [.034, .07], [.031, .07], [.029, .012]].map(p => new THREE.Vector2(...p)), 20), .78, sy, mz), new THREE.MeshStandardMaterial({ color: 0xd9d2c2, roughness: .35, side: THREE.DoubleSide })); add(placed(new THREE.TorusGeometry(.018, .0048, 6, 14, PI), .815, sy + .038, mz).rotateZ(0), new THREE.MeshStandardMaterial({ color: 0xd9d2c2, roughness: .35 })); add(placed(new THREE.CircleGeometry(.03, 16).rotateX(-PI / 2), .78, sy + .06, mz), new THREE.MeshStandardMaterial({ color: 0x4a2614, roughness: .3 }));
  const steamM = new THREE.ShaderMaterial({ uniforms: { T, NZ: { value: noiseMap() } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision highp float;varying vec2 vU;uniform float T;uniform sampler2D NZ;void main(){vec2 u=vU;u.x+=(texture2D(NZ,vec2(.3,u.y*.4-T*.08)).r-.5)*.9*u.y;float n=texture2D(NZ,vec2(u.x*.35,u.y*.45-T*.11)).g;float a=smoothstep(.45,.8,n)*smoothstep(.5,.1,abs(u.x-.5))*smoothstep(0.,.15,u.y)*smoothstep(1.,.35,u.y);gl_FragColor=vec4(1.,.93,.85,a*.32);}' }); add(new THREE.PlaneGeometry(.09, .2).translate(.78, sy + .165, mz), steamM);
  // ivy, spilling over the edge, with a string of little lights wound along it
  const U = { T, sun: V3(.1, -.35, .93).normalize(), sunC: V3(.5, .27, .12), skyC: V3(.16, .12, .08), gndC: V3(.3, .15, .06) }, ivy = new Foliage('fine'), vine = [];
  add(placed(new THREE.CylinderGeometry(.055, .042, .085, 18), -.5, MT + .043, mz), new THREE.MeshStandardMaterial({ color: 0xa5583a, roughness: .85 }));
  ivy.mass(V3(-.5, MT + .125, mz), .1, .055, .09, { n: 46, size: .034, col: '#4f7a34', seed: 3, sway: .1 }); const lights = [];
  for (const [xa, xb, dip, sd] of [[-.5, -1.28, .1, 1], [-.5, .18, .12, 2], [.18, .74, .1, 3], [.74, 1.28, .12, 4]]) { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(V3(xa + (xb - xa) * t, MT + (i && i < 10 ? -.01 : .015) - Math.sin(t * PI) * dip, z + MD - .005 + .02 * Math.sin(i * 2 + sd))); } vine.push(limb(pts, .0035, .003, 16, 5)); const cu = new THREE.CatmullRomCurve3(pts), e = rng(sd + 20), n = Math.round(Math.abs(xb - xa) * 34); for (let i = 0; i < n; i++) { const p = cu.getPoint(e()); ivy.mass(p.add(V3(0, (e() - .5) * .025, e() * .012)), .016, .016, .01, { n: 2, size: .021 + e() * .009, col: ['#4f7a34', '#3e6a30', '#64883c'][i % 3], seed: sd * 50 + i, sway: .12 }); } for (let i = 0; i < n / 3; i++) lights.push(cu.getPoint((i + .5) / (n / 3)).add(V3(0, (e() - .5) * .03, .018))); }
  add(mergeAll(vine), new THREE.MeshStandardMaterial({ color: 0x4a3a22, roughness: 1 })); room.add(ivy.build(U, { wind: .15 }));
  const lp = new Float32Array(lights.length * 4); lights.forEach((p, i) => lp.set([p.x, p.y, p.z, i * 1.7], i * 4)); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lights.length * 3), 3)); lg.setAttribute('a', new THREE.BufferAttribute(lp, 4));
  const tw = new THREE.Points(lg, new THREE.ShaderMaterial({ uniforms: { T }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec4 a;uniform float T;varying float vB;void main(){vB=.72+.28*sin(T*1.1+a.w);vec4 m=viewMatrix*vec4(a.xyz,1.);gl_PointSize=62./-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'precision mediump float;varying float vB;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.72,.36)*(exp(-d*d*46.)*1.5+exp(-d*4.2)*.32*(1.-d))*vB,1.);}' })); tw.frustumCulled = false; tw.renderOrder = 3; room.add(tw);

  /* --- by the hearth --- */
  // a basket of split logs
  const bx = -1.22, bz2 = z + .4, bkt = [], lg2 = []; for (let i = 0; i < 7; i++) { const g = new THREE.TorusGeometry(.19 + i * .006, .017, 6, 30); g.rotateX(PI / 2); g.scale(1.1, 1, .85); bkt.push(placed(g, bx, y0 + .02 + i * .03, bz2)); } add(mergeAll(bkt), new THREE.MeshStandardMaterial({ map: grit('#b98a50', (k) => `rgba(${50 + k * 80},${30 + k * 50},10,.4)`, 9), color: 0xc49a66, roughness: .9 })); add(placed(new THREE.CylinderGeometry(.19, .17, .2, 20), bx, y0 + .1, bz2), new THREE.MeshStandardMaterial({ color: 0x3a2614, roughness: 1 }));
  const bm = barkMaps(), ring = ringTex(); for (const [x, y, zz, a, l] of [[-.1, .2, -.02, .3, .3], [.02, .21, .05, -.2, .32], [.1, .2, -.04, .1, .3], [-.03, .28, 0, .5, .3], [.06, .275, .02, -.45, .28]]) { const o = new THREE.Mesh(new THREE.CylinderGeometry(.045, .048, l, 12), [new THREE.MeshStandardMaterial({ ...bm, bumpScale: 1.5, color: 0xc0a890, roughness: .95 }), new THREE.MeshStandardMaterial({ map: ring, color: 0xffe2b8, roughness: .9 }), new THREE.MeshStandardMaterial({ map: ring, color: 0xffe2b8, roughness: .9 })]); o.position.set(bx + x, y0 + y - .03, bz2 + zz); o.rotation.set(PI / 2 + .12, 0, a); room.add(o); } void lg2;
  const blob = (() => { const c = cv(64, 64), g = c.getContext('2d'), a = g.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, 'rgba(0,0,0,.7)'); a.addColorStop(.6, 'rgba(0,0,0,.4)'); a.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = a; g.fillRect(0, 0, 64, 64); return tex(c, false); })(), shade = (x, y, zz, a, b, k = .8) => { const m = add(new THREE.PlaneGeometry(a, b).rotateX(-PI / 2).translate(x, y, zz), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, opacity: k })); m.renderOrder = 1; };
  shade(bx, y0 + .004, bz2 + .05, .6, .5); shade(-.55, y0 + .004, z + .56, .46, .38);
  for (const [x, a] of [[-.76, .13], [.575, .24], [.8, .28], [-.5, .16], [1.04, .24]]) shade(x, MT + .002, mz + .02, a, .16, .6);
  const cat = buildCat(room, V3(-.55, y0, z + .53));
  // an armchair and a standing lamp, for whoever has the other half of the fire
  const chair = new THREE.Group(); chair.position.set(-2.3, 0, -1.75); chair.rotation.y = 1.9; room.add(chair);
  chair.add(new THREE.Mesh(sculpt([['e', 0, .36, .02, .4, .14, .38], ['e', 0, .72, -.3, .4, .42, .13], ['c', -.38, .5, -.25, -.38, .47, .3, .1, .1], ['c', .38, .5, -.25, .38, .47, .3, .1, .1], ['e', -.38, .3, .03, .09, .22, .32], ['e', .38, .3, .03, .09, .22, .32], ['e', 0, .47, .05, .29, .09, .3, { k: .02 }]], { k: .06, cell: .022, paint: (x, y, zz) => mix(lin('#4f5f52'), lin('#3d4c43'), .5 + .5 * Math.sin(x * 30) * Math.sin(y * 30)) }), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .8, sheen: .4, sheenColor: new THREE.Color(0xffb890) })));
  chair.add(new THREE.Mesh(sculpt([['e', 0, 0, 0, .19, .17, .06]], { k: .01, cell: .02, paint: () => lin('#c8a55a') }).rotateX(-.35).translate(.05, .68, -.12), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }))); const cl = []; for (const a of [-.32, .32]) for (const b of [-.28, .28]) cl.push(placed(new THREE.CylinderGeometry(.025, .018, .16, 8), a, .08, b)); chair.add(new THREE.Mesh(mergeAll(cl), new THREE.MeshStandardMaterial({ color: 0x3a2214, roughness: .5 }))); shade(-2.3, .012, -1.75, 1.4, 1.3);
  const LX = -3.25, LZ = -2.3; add(mergeAll([placed(new THREE.CylinderGeometry(.13, .15, .025, 20), LX, .012, LZ), placed(new THREE.CylinderGeometry(.011, .011, 1.6, 8), LX, .8, LZ)]), brass); const shadeM = add(placed(new THREE.CylinderGeometry(.13, .22, .26, 24, 1, true), LX, 1.68, LZ), new THREE.MeshStandardMaterial({ color: 0xf2dcae, emissive: 0xffa850, emissiveIntensity: .5, roughness: 1, side: THREE.DoubleSide })); void shadeM;

  /* --- grate, logs, ember bed --- */
  const iron = new THREE.MeshStandardMaterial({ color: 0x1c1816, roughness: .55, metalness: .5 }), fz = z - depth * .48, gy = y0 + .1, G = [];
  for (let i = 0; i < 7; i++) G.push(placed(new THREE.CylinderGeometry(.009, .009, .34, 6).rotateX(PI / 2), -.33 + i * .11, gy, fz));
  for (const s of [-1, 1]) { G.push(placed(new THREE.CylinderGeometry(.011, .011, .72, 6).rotateZ(PI / 2), 0, gy, fz + s * .17)); for (const fx of [-.36, .36]) { G.push(placed(new THREE.CylinderGeometry(.01, .01, .12, 6), fx, y0 + .05, fz + s * .17)); if (s > 0) G.push(placed(new THREE.LatheGeometry([[.012, -.03], [.012, .06], [.018, .08], [.011, .1], [.011, .19], [.026, .22], [.028, .245], [.018, .268], [0, .272]].map(p => new THREE.Vector2(...p)), 12), fx, gy, fz + .17)); else G.push(placed(new THREE.CylinderGeometry(.012, .012, .14, 6), fx, gy + .04, fz + s * .17)); } }
  add(mergeAll(G), iron);
  const ember = add(new THREE.PlaneGeometry(1.0, .52).rotateX(-PI / 2).translate(0, y0 + .006, fz), emberMat());
  const coal = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ toneMapped: false }), 90), e3 = rng(44);
  for (let i = 0; i < 90; i++) { const a = e3() * 7, d = Math.sqrt(e3()), s = .012 + e3() * .018; M.compose(V3(Math.cos(a) * d * .36, y0 + .012 + (1 - d) * .035, fz + Math.sin(a) * d * .17), Q.setFromEuler(new THREE.Euler(e3() * 6, e3() * 6, 0)), V3(s, s * .75, s)); coal.setMatrixAt(i, M); const k = Math.pow(e3(), 1.6) * (1.15 - d * .7); coal.setColorAt(i, new THREE.Color(Math.min(1, .02 + k * 1.7), .008 + k * k * .34, .005 + k * .008)); } room.add(coal);
  const glow = barkGlow(), db = barkMaps(true), logMat = new THREE.MeshStandardMaterial({ ...db, bumpScale: 2, emissiveMap: glow, emissive: 0xff6a24, emissiveIntensity: 1, roughness: .95, color: 0xb09a88 }), endMat = new THREE.MeshStandardMaterial({ map: ring, emissiveMap: ring, emissive: 0x501c08, roughness: .9 }), logs = [];
  for (const [x, y, zz, len, rr, rx, ry, rz] of [[-.05, gy + .06, fz + .02, .62, .055, 0, .25, 0], [.05, gy + .065, fz - .06, .58, .05, 0, -.4, .05], [0, gy + .14, fz - .02, .5, .045, .9, .1, .35]]) { const g = new THREE.CylinderGeometry(rr, rr * 1.08, len, 18, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + .07 * Math.sin(a * 5 + p.getY(i) * 9) + .04 * Math.sin(a * 9 - p.getY(i) * 21); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); const m = new THREE.Mesh(g, [logMat, endMat, endMat]); m.rotation.set(rx, ry, PI / 2 + rz); m.position.set(x, y, zz); room.add(m); logs.push({ m, r: rr, len, v: V3(0, 0, 0), roll: 0, home: m.position.clone() }); }
  const flames = []; [[0, .03, .78, .9, 0], [-.12, .06, .5, .5, .4], [.13, 0, .5, .54, -.4], [.02, -.08, .7, 1.0, .15], [-.05, .1, .36, .36, -.2]].forEach(([x, zz, fw, fh, ry], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), flameMat(i * 1.37 + .2)); m.position.set(x, gy + .02 + fh / 2, fz + zz); m.rotation.y = ry; m.renderOrder = 2; m.userData.home = m.position.clone(); room.add(m); flames.push(m); });
  const gtex = glowTex(), halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: gtex, color: 0xff7a30, transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(2.2, 1.7, 1); halo.position.set(0, gy + .32, fz - .25); room.add(halo);
  const NE = 70, ep = new Float32Array(NE * 3), ev = []; for (let i = 0; i < NE; i++) ev.push({ life: Math.random() * 3, max: 1.5 + Math.random() * 2, x: 0, y: 0, z: 0, vx: 0, vy: 0 }); const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(ep, 3)); const embers = new THREE.Points(eg, new THREE.PointsMaterial({ map: gtex, color: 0xffa040, size: .022, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); embers.frustumCulled = false; room.add(embers);

  /* --- light --- */
  const fire = new THREE.PointLight(0xffa060, 9, 0, 1.7); fire.position.set(0, gy + .42, fz + .02); room.add(fire);
  const fire2 = new THREE.PointLight(0xff7a30, 1.2, 0, 2); fire2.position.set(0, gy + .2, fz - .1); room.add(fire2);
  // the fire's glow out in the room, on the stones, the beam and the cat; and the lamps
  const spill = new THREE.PointLight(0xff8c46, 1.5, 6, 1.5); spill.position.set(0, .82, z + 1.05); room.add(spill);
  const lampL = new THREE.PointLight(0xffc383, 3.4, 8, 1.5); lampL.position.set(LX + .25, 1.7, LZ + .2); room.add(lampL);
  const over = new THREE.PointLight(0xffc890, 1.5, 4.5, 1.4); over.position.set(.25, 2.35, z + 1.5); room.add(over);
  scene.add(new THREE.HemisphereLight(0x7a5a40, 0x2a1408, .5));
  let mins = -1;
  function tick(t, dt, fl) {
    T.value = t; spill.intensity = 1.5 * fl; spill.position.x = Math.sin(t * 3.1) * .04; cat.update(t, dt);
    for (const c of cand) { const k = Math.sin(t * 9 + c.s) * .05 + Math.sin(t * 17 + c.s * 2) * .04; c.f.scale.set(.024 * (1 - k), .052 * (1 + k * 1.6), 1); c.f.position.y = c.y + k * .03; c.f.material.rotation = Math.sin(t * 2.3 + c.s) * .07; c.o.material.opacity = .3 + k; }
    const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); if (m !== mins) { mins = m; hands[0].rotation.z = -m / 720 * PI * 2; hands[1].rotation.z = -m / 60 * PI * 2; }
  }
  return { flames, ember, embers, ev, fire, fire2, halo, logMat, fz, gy, logs, cat, tick, mantel: { y0: MY, y1: MT, z: z + MD, x: 1.31 } };
}
function ringTex() { const c = cv(128, 128), g = c.getContext('2d'), r = rng(2); g.fillStyle = '#a5784c'; g.fillRect(0, 0, 128, 128); for (let k = 1; k < 15; k++) { g.strokeStyle = `rgba(70,38,16,${.2 + (k % 2) * .22})`; g.lineWidth = 1.6; g.beginPath(); g.ellipse(62, 65, k * 4.2, k * 4.1, k * .3, 0, 7); g.stroke(); } for (let i = 0; i < 9; i++) { const a = r() * 7; g.strokeStyle = 'rgba(40,20,8,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(62, 65); g.lineTo(62 + Math.cos(a) * 56, 65 + Math.sin(a) * 56); g.stroke(); } g.strokeStyle = '#2a180c'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 61, 0, 7); g.stroke(); return tex(c); }
function barkGlow() { const c = cv(256, 512), g = c.getContext('2d'), r = rng(9); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 512; g.strokeStyle = `rgba(255,${80 + r() * 100 | 0},20,${.4 + r() * .6})`; g.lineWidth = 1 + r() * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 20, y + 10 + r() * 50); g.stroke(); } return tex(c, true, 1); }
