// The repair desk: a nerdy, very expressive librarian behind his counter (Repair tab). Units are metres.
// Every bit of his face and pose is a number on a spring (`K`); a mood just sets where the springs are pulling.
// What he says and when lives in index.html's repair section: this file only knows how to act it out.
import * as THREE from 'three';
import { spinesTex } from './decor.js';

export const DX = 80;
const TOP = 1.06;                                  // counter top
const HEAD = new THREE.Vector3(0, 1.645, .02);     // middle of his head when he stands up straight
const NECK = -.15;                                 // where the head turns, below that
const MOUTH = -.088, DROP = .15;                   // mouth line, and how far the jaw can fall (metres at jaw = 1)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- the shape of his head ---------------- */
//            y     half width  front   back
const PROF = [[-.178, 0, .035, .0], [-.17, .034, .072, .02], [-.15, .055, .092, .045], [-.115, .073, .097, .068], [-.075, .086, .096, .09], [-.03, .096, .098, .108],
  [.02, .104, .102, .12], [.07, .108, .106, .124], [.115, .101, .099, .114], [.15, .08, .078, .09], [.172, .048, .046, .054], [.18, 0, 0, 0]];
function prof(y) {
  let i = 0; while (i < PROF.length - 2 && PROF[i + 1][0] < y) i++;
  const a = PROF[Math.max(0, i - 1)], b = PROF[i], c = PROF[i + 1], d = PROF[Math.min(PROF.length - 1, i + 2)], t = clamp((y - b[0]) / (c[0] - b[0]), 0, 1);
  return [1, 2, 3].map(k => { const m0 = (c[k] - a[k]) / (c[0] - a[0]) * (c[0] - b[0]), m1 = (d[k] - b[k]) / (d[0] - b[0]) * (c[0] - b[0]), t2 = t * t, t3 = t2 * t; return Math.max(0, (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m1); });
}
const frontZ = (x, y) => { const [w, f] = prof(y); return f * Math.sqrt(Math.max(.02, 1 - (x / w) * (x / w))); };
// where a point on the closed-mouth face goes when the jaw drops, and back
const unJaw = (y, J) => y > MOUTH ? y : Math.min(MOUTH, y + J * DROP);
function headGeom() {
  const NY = 44, NA = 48, p = [], q = [], uv = [], ix = [];
  for (let j = 0; j <= NY; j++) {
    const t = j / NY, y = lerp(-.178, .18, t < .5 ? t : t), [w, f, b] = prof(y);
    for (let i = 0; i <= NA; i++) {
      const a = i / NA * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), x = s * w, z = c > 0 ? c * f : c * b;
      p.push(x, y, z); uv.push(i / NA, t);
      const k = 1 - sm(MOUTH - .02, MOUTH + .006, y), fr = sm(-.6, .3, c);      // the front of the jaw swings down; the back of the head stays put
      q.push(x * (1 - .13 * k * fr), y - DROP * k * lerp(.25, 1, fr), z - .012 * k * fr);
    }
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const mk = arr => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const g = mk(p), o = mk(q); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  for (const h of [g, o]) { const n = h.attributes.normal; for (let j = 0; j <= NY; j++) { const a = j * (NA + 1), b = a + NA; const v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  g.morphAttributes.position = [o.attributes.position]; g.morphAttributes.normal = [o.attributes.normal];
  return g;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
// rosy cheeks and nose, freckles (u .0/1 is the middle of his face)
function faceTex() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#eebb96'; g.fillRect(0, 0, w, h);
    const Y = y => h - (y + .178) / .358 * h, blot = (u, y, r, c) => { for (const o of [0, w]) { const gr = g.createRadialGradient(u * w + o, Y(y), 0, u * w + o, Y(y), r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(230,120,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } };
    blot(.11, -.035, 44, 'rgba(224,92,70,.62)'); blot(-.11, -.035, 44, 'rgba(224,92,70,.62)'); blot(0, -.03, 34, 'rgba(232,112,86,.35)'); blot(0, -.15, 36, 'rgba(225,130,100,.25)');
    let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 44; i++) { const u = (r() - .5) * .34, y = -.045 + r() * .05; g.fillStyle = `rgba(150,74,40,${.35 + r() * .35})`; g.beginPath(); g.arc(((u + 1) % 1) * w, Y(y), 1.2 + r() * 1.5, 0, 7); g.fill(); }
  });
}
// a V-neck argyle sweater vest over a shirt (the middle of the picture is his front)
function vestTex() {
  return canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#2f5d50'; g.fillRect(0, 0, w, h);
    const dw = 128, dh = 170; for (let j = -1; j < 5; j++) for (let i = 0; i < 9; i++) { const x = i * dw + (j % 2 ? dw / 2 : 0), y = j * dh / 2 + 40; g.fillStyle = j % 2 ? '#c9973a' : '#244a40'; g.beginPath(); g.moveTo(x, y - dh / 2); g.lineTo(x + dw / 2, y); g.lineTo(x, y + dh / 2); g.lineTo(x - dw / 2, y); g.fill(); }
    g.strokeStyle = 'rgba(240,226,190,.7)'; g.lineWidth = 2.5; g.setLineDash([9, 6]); for (let k = -8; k < 18; k++) { g.beginPath(); g.moveTo(k * dw / 1 + 8, 0); g.lineTo(k * dw + h * dw / dh + 8, h); g.stroke(); g.beginPath(); g.moveTo(k * dw, 0); g.lineTo(k * dw - h * dw / dh, h); g.stroke(); } g.setLineDash([]);
    g.fillStyle = 'rgba(0,0,0,.07)'; for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2);     // knit
    const v = (a, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(w / 2 - a, 0); g.lineTo(w / 2 + a, 0); g.lineTo(w / 2, a * 1.95); g.fill(); };
    v(150, '#1d3b33'); v(128, '#f0e6d0'); g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, 246); g.stroke();
    for (const y of [120, 185]) { g.fillStyle = '#b9a67e'; g.beginPath(); g.arc(w / 2, y, 6, 0, 7); g.fill(); }
  });
}
const PERM = Array.from({ length: 400 }, (_, i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); });
let pi = 0; const rnd = () => PERM[pi = (pi + 1) % 400];      // the same curls every time

/* ---------------- moods ---------------- */
// jaw 0-1, mw mouth width, smile -1 to 1, eye size, lid (upper lid: 0 wide open, 1 shut), low (lower lid), pup pupil size, by brows up,
// ba brows angry (+) or worried (-), bs one brow up, lx/ly where he looks, hx/hy/hz head nod/turn/tilt, fw leaning in, hair frizz, gl glasses slipping (-) or hopping (+)
const REST = { jaw: 0, mw: .034, smile: .25, eye: 1, lid: .3, low: .12, pup: 1, by: 0, ba: 0, bs: 0, lx: 0, ly: 0, hx: 0, hy: 0, hz: 0, fw: 0, hair: 0, gl: 0, y: 0, shake: 0, hands: 'rest' };
const MOOD = {
  idle: {},
  greet: { smile: .75, by: .012, lid: .24, hz: .07, mw: .042 },
  bored: { smile: -.15, lid: .52, by: -.002, hz: -.1, hands: 'chin' },
  look: { smile: -.15, lid: .36, low: .3, by: .004, bs: .6, ly: -.75, hx: .2, fw: .06, gl: -.35, mw: .026, hands: 'hold' },
  poke: { smile: -.3, lid: .3, low: .2, by: .012, ba: -.3, ly: -.95, hx: .34, fw: .12, gl: -.5, mw: .024, hands: 'poke' },
  rant: { smile: -.55, lid: .36, low: .2, by: -.004, ba: .8, hx: .05, fw: .07, mw: .04, pup: .8, eye: 1.08, hands: 'wag' },
  plead: { smile: -.6, lid: .18, low: .1, by: .026, ba: -.85, hx: -.04, hz: .1, mw: .036, eye: 1.12, hands: 'why' },
  furious: { smile: -.8, lid: .3, low: .34, by: -.01, ba: 1.15, hx: .08, fw: .13, mw: .048, pup: .55, eye: 1.2, hair: .45, shake: .35, hands: 'fists' },
  despair: { smile: -.5, lid: .92, low: .3, by: .02, ba: -.7, hx: .3, hands: 'facepalm', mw: .03 },
  sigh: { smile: -.35, lid: .8, low: .25, by: .012, ba: -.4, hx: .16, hz: -.08, mw: .024 },
  give: { smile: -.1, lid: .45, low: .2, bs: .5, ly: -.4, hx: .08, hands: 'take' },
  proud: { smile: 1, jaw: .13, lid: .42, low: .42, by: .016, hx: -.08, hz: .08, mw: .05, hands: 'show', gl: .1 },
  stern: { smile: .05, lid: .44, low: .24, bs: 1, ba: .25, hx: .1, fw: .05, gl: -.45, hands: 'wag' },
  poked: { smile: -.35, lid: .12, eye: 1.18, by: .03, pup: .75, hx: -.12, jaw: .06, mw: .028 },
};
// how badly the sight of the book hits him, from a wince (0) to a full meltdown (1)
const shock = s => ({ jaw: .16 + .84 * Math.pow(s, .8), mw: .03 + .014 * s, smile: -.35, eye: 1.16 + .44 * s, lid: .1 - .1 * s, low: 0, pup: .85 - .5 * s, by: .02 + .03 * s, ba: -.35 - .3 * s, ly: -.15, hx: -.06 - .12 * s, fw: .05 - .1 * s,
  hair: s * s * 1.1, gl: .25 + .75 * s, shake: .2 + .8 * s, hands: s > .7 ? 'hair' : s > .3 ? 'cheeks' : 'gasp' });

// where each hand goes, for the hand on the right of the picture (the other is its mirror image). r: fingers point along +y, palm faces +z before turning
const HAND = {
  rest: { p: [.17, TOP + .025, .2], r: [1.5, 0, .5], c: .12 }, chin: { p: [.055, 1.475, .13], r: [-.2, -.9, .5], c: 1.3, o: 'rest' },
  hold: { p: [.128, 1.2, .24], r: [-.5, -1.3, .15], c: .55 }, poke: { p: [.1, 1.2, .3], r: [2.5, -.2, .35], c: 1.5, i: 0, o: 'rest' },
  gasp: { p: [.075, 1.475, .19], r: [-.1, -2.7, .75], c: .35, o: 'rest' },
  cheeks: { p: [.118, 1.52, .085], r: [.12, -1.45, .1], c: .22, s: .16 }, hair: { p: [.14, 1.69, .06], r: [-.1, -1.5, .38], c: .7, s: .22 },
  wag: { p: [.2, 1.47, .22], r: [.1, -.35, -.05], c: 1.65, i: 0, o: 'rest' }, why: { p: [.23, 1.33, .24], r: [-1.05, .3, -.75], c: .3, s: .2 },
  fists: { p: [.185, 1.36, .24], r: [.1, -.5, .1], c: 1.75 }, facepalm: { p: [.03, 1.6, .185], r: [.12, 3.02, .55], c: .2, s: .1, o: 'rest' },
  take: { p: [.12, 1.13, .34], r: [1.1, -.9, .2], c: .4 }, show: { p: [.128, 1.27, .3], r: [-.4, -1.3, .15], c: .55 }, down: { p: [.16, 1.0, .1], r: [.6, -.6, .2], c: .8 },
};

/* ---------------- building him and his desk ---------------- */
export function createDesk(R, H) {
  const { woodMat, glowTex, dotTex } = H;
  const G = new THREE.Group(); G.position.set(DX, 0, 0); R.scene.add(G);
  const std = (color, rough = .7, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, par = G, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; par.add(o); return o; };
  const ball = new THREE.SphereGeometry(1, 28, 20), cyl = new THREE.CylinderGeometry(1, 1, 1, 18);

  /* the room */
  mesh(new THREE.PlaneGeometry(7, 5), woodMat(new THREE.Color(0x3a2416), 3, 2, Math.PI / 2, .85), 0, 2, -.95, G, false);
  const spines = spinesTex(), caseM = woodMat(new THREE.Color(0x4a2c16), .5, 2, Math.PI / 2);
  for (const x of [-.95, .95]) { mesh(new THREE.BoxGeometry(1.36, 3.4, .3), caseM, x, 1.7, -.8); mesh(new THREE.PlaneGeometry(1.22, 3.2), std(0xffffff, .85, { map: spines }), x, 1.72, -.645, G, false); }
  // his tools, hung up between the bookcases
  const steel = std(0xb9bec4, .35, { metalness: .8 }), brass = std(0xd9a64a, .3, { metalness: .85, emissive: 0x2a1604 }), oak = std(0x9a6536, .6), dark = std(0x2a1c12, .5);
  /* the counter */
  const woodTop = woodMat(new THREE.Color(0x6e4a30), 1.6, .4, 0, .42), front = woodMat(new THREE.Color(0x46301f), 1.6, .7, 0, .6);
  mesh(new THREE.BoxGeometry(3.4, .05, .6), woodTop, 0, TOP - .025, .43); mesh(new THREE.BoxGeometry(3.4, .98, .5), front, 0, .53, .41);
  mesh(new THREE.BoxGeometry(3.4, .018, .012), brass, 0, TOP - .058, .725, G, false);
  const mat = mesh(new THREE.BoxGeometry(.5, .006, .4), std(0x27513f, .95), 0, TOP + .003, .44); mat.castShadow = false;
  // bell, glue pot with a brush, a leaning stack of books, a green banker's lamp
  const bell = new THREE.Group(); bell.position.set(-.29, TOP, .56); G.add(bell);
  const dome = mesh(new THREE.SphereGeometry(.036, 24, 12, 0, 7, 0, Math.PI / 2), brass, 0, .012, 0, bell); mesh(cyl, dark, 0, .006, 0, bell).scale.set(.04, .012, .04); mesh(ball, brass, 0, .052, 0, bell).scale.setScalar(.006); dome.scale.y = .85;
  const pot = mesh(cyl, std(0xe9e2d0, .35), .33, TOP + .04, .36); pot.scale.set(.034, .08, .034); const lab = mesh(cyl, std(0xb8452f, .6), .33, TOP + .036, .36, G, false); lab.scale.set(.0348, .03, .0348); const br = mesh(cyl, oak, .345, TOP + .12, .355); br.scale.set(.005, .13, .005); br.rotation.z = -.3;
  [[0x7a2f2a, .15, .034, 0], [0x2b4a5c, .14, .028, .16], [0xb18436, .125, .024, -.12]].reduce((y, [c, w, t, r]) => { const b = mesh(new THREE.BoxGeometry(w, t, w * .72), std(c, .6), -.35, y + t / 2, .3); b.rotation.y = r; const pg = mesh(new THREE.BoxGeometry(w * .985, t * .74, w * .69), std(0xeadfc4, .95), -.347, y + t / 2, .306); pg.rotation.y = r; return y + t; }, TOP);
  const lamp = new THREE.Group(); lamp.position.set(.36, TOP, .24); G.add(lamp);
  mesh(cyl, brass, 0, .01, 0, lamp).scale.set(.05, .02, .05); mesh(cyl, brass, 0, .13, 0, lamp).scale.set(.006, .24, .006);
  const shade = mesh(new THREE.CylinderGeometry(.045, .045, .17, 24, 1, true, 0, Math.PI), std(0x2f8a5c, .25, { emissive: 0x1d6a40, emissiveIntensity: .8, side: THREE.DoubleSide }), 0, .245, 0, lamp, false); shade.rotation.set(0, 0, Math.PI / 2);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc070, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(.5, .4, 1); glow.position.set(0, .2, .03); lamp.add(glow);

  /* him */
  const man = new THREE.Group(); G.add(man);
  const skin = std(0xffffff, .62, { map: faceTex() }), skinP = std(0xeebb96, .62), skinD = std(0xe79a7c, .6), hairM = std(0x7d3c1a, .85), shirt = std(0xf0e6d0, .85), black = std(0x17110d, .3);
  // body: narrow shoulders, a sweater vest, shirt sleeves
  const tp = [[.0, .76], [.118, .76], [.12, 1.0], [.127, 1.16], [.136, 1.27], [.13, 1.325], [.1, 1.36], [.05, 1.385], [.034, 1.39]].map(q => new THREE.Vector2(...q));
  const lg = new THREE.LatheGeometry(new THREE.SplineCurve(tp).getPoints(40), 40), vt = vestTex(); vt.wrapS = THREE.RepeatWrapping; vt.offset.x = .5;
  { const p = lg.attributes.position, u = lg.attributes.uv; for (let i = 0; i < p.count; i++) u.setY(i, clamp((p.getY(i) - .98) / .4, 0, 1)); }
  const torso = mesh(lg, std(0xffffff, .95, { map: vt }), 0, 0, 0, man); torso.scale.z = .68;
  const neck = mesh(cyl, skinP, 0, 1.435, -.005, man); neck.scale.set(.034, .15, .034); const adam = mesh(ball, skinP, 0, 1.425, .028, man); adam.scale.set(.012, .014, .012);
  const colG = new THREE.Shape(); colG.moveTo(0, 0); colG.lineTo(.062, .02); colG.lineTo(.05, -.036); colG.lineTo(.012, -.022);
  for (const s of [-1, 1]) { const c = mesh(new THREE.ExtrudeGeometry(colG, { depth: .005, bevelEnabled: false }), shirt, s * .004, 1.387, .052, man); c.scale.x = s; c.rotation.set(-.38, s * .55, 0); c.material = std(0xf6eedb, .85, { side: THREE.DoubleSide }); }
  const bow = new THREE.Group(); bow.position.set(0, 1.372, .074); bow.rotation.x = -.25; man.add(bow); const red = std(0xb5332b, .7);
  for (const s of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(.026, .05, 20), red, s * .027, 0, 0, bow); w.rotation.z = s * Math.PI / 2; w.scale.z = .45; const w2 = mesh(ball, red, s * .049, 0, 0, bow); w2.scale.set(.007, .025, .011); } mesh(ball, std(0x8e241e, .7), 0, 0, .003, bow).scale.set(.0105, .012, .011);

  // head
  const head = new THREE.Group(); man.add(head); const face = new THREE.Group(); face.position.y = -NECK; head.add(face);
  const skull = mesh(headGeom(), skin, 0, 0, 0, face); skull.morphTargetInfluences = [0]; skull.frustumCulled = false;
  for (const s of [-1, 1]) { const e = mesh(ball, skinP, s * .112, -.012, -.012, face); e.scale.set(.012, .036, .025); e.rotation.set(0, s * -.55, s * -.16); const e2 = mesh(ball, skinD, s * .1165, -.012, -.004, face, false); e2.scale.set(.0095, .025, .016); e2.rotation.copy(e.rotation); }
  const nose = new THREE.Group(); nose.position.set(0, -.024, .1); nose.scale.setScalar(1.3); face.add(nose);
  { const b = mesh(ball, skinP, 0, .012, .004, nose); b.scale.set(.0125, .036, .018); b.rotation.x = -.32; mesh(ball, skinD, 0, -.021, .021, nose).scale.set(.0175, .0155, .018); for (const s of [-1, 1]) mesh(ball, skinP, s * .012, -.025, .009, nose).scale.set(.0095, .0085, .011); }
  // eyes: the ball, an iris and pupil that turn with his gaze, and lids that slide over it
  const eyes = [], irisM = std(0x4f8f6a, .35, { emissive: 0x12281c }), eyeW = std(0xfffaf0, .22, { emissive: 0x2a2622 }), lidM = std(0xecb896, .62, { side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); face.add(g); mesh(ball, eyeW, 0, 0, 0, g, false);
    const gaze = new THREE.Group(); g.add(gaze); const cap = (r, th, m) => { const c = mesh(new THREE.SphereGeometry(r, 28, 8, 0, 7, 0, th), m, 0, 0, 0, gaze, false); c.rotation.x = Math.PI / 2; return c; };
    const iris = cap(1.012, .46, irisM), pup = cap(1.02, .25, black), hl = mesh(ball, new THREE.MeshBasicMaterial({ color: 0xffffff }), .2, .27, .965, g, false); hl.scale.setScalar(.1);
    const up = mesh(new THREE.SphereGeometry(1.07, 28, 12, 0, 7, 0, Math.PI / 2), lidM, 0, 0, 0, g, false), lo = mesh(new THREE.SphereGeometry(1.06, 28, 12, 0, 7, Math.PI / 2, Math.PI / 2), lidM, 0, 0, 0, g, false);
    eyes.push({ s, g, gaze, iris, pup, up, lo });
  }
  // big round glasses
  const spec = new THREE.Group(); face.add(spec); const rims = [];
  const lens = new THREE.MeshStandardMaterial({ color: 0xdff2ff, transparent: true, opacity: .1, roughness: .05, depthWrite: false }), frameM = std(0x2b1a10, .28);
  for (const s of [-1, 1]) { const g = new THREE.Group(); spec.add(g); mesh(new THREE.TorusGeometry(.049, .0052, 12, 44), frameM, 0, 0, 0, g); mesh(new THREE.CircleGeometry(.047, 36), lens, 0, 0, .001, g, false); const gl = mesh(new THREE.PlaneGeometry(.007, .034), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .26, depthWrite: false }), -.026, .016, .003, g, false); gl.rotation.z = -.6; const t = mesh(cyl, frameM, s * .053, .008, -.055, g); t.scale.set(.0035, .12, .0035); t.rotation.x = Math.PI / 2; t.rotation.z = s * .06; rims.push({ s, g }); }
  const bridge = mesh(new THREE.TorusGeometry(.012, .0042, 8, 16, Math.PI), frameM, 0, .004, 0, spec);
  // brows
  const brows = [-1, 1].map(s => { const c = new THREE.CatmullRomCurve3([V(-.032, -.006, -.008), V(-.012, .004, .002), V(.012, .005, .002), V(.034, -.007, -.012)]), g = new THREE.TubeGeometry(c, 20, .0085, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - .5 * Math.pow(Math.abs(p.getX(i)) / .034, 3), q = c.getPoint(clamp((p.getX(i) + .034) / .068, 0, 1)); p.setY(i, q.y + (p.getY(i) - q.y) * k); } g.computeVertexNormals(); return { s, m: mesh(g, hairM, 0, 0, 0, face) }; });
  // hair: a mop of curls that stands on end when he's horrified
  const curls = []; for (let i = 0; i < 150; i++) {
    const a = rnd() * Math.PI * 2, c = Math.cos(a), lo = c > .55 ? .142 : c > .1 ? .085 : c > -.2 ? .035 : -.06, y = lerp(lo, .178, Math.pow(rnd(), .8)), [w, f, b] = prof(Math.min(y, .172));
    if (c > .3 && Math.abs(Math.sin(a)) > .75 && y < .1) continue;
    curls.push([Math.sin(a) * w * 1.02, y + .006 + (y > .13 ? .012 : 0), (c > 0 ? c * f : c * b) * 1.02, .019 + rnd() * .015]);
  }
  for (const [x, y, z, r] of [[-.03, .2, .05, .032], [.018, .208, .056, .034], [.055, .19, .045, .03], [-.066, .178, .035, .029], [.0, .214, .01, .036], [.03, .205, -.03, .036], [-.04, .206, -.02, .036], [-.012, .19, .078, .026], [.036, .182, .078, .024], [.1, .1, .01, .024], [-.1, .1, .01, .024], [.107, .062, .004, .018], [-.107, .062, .004, .018], [.05, .224, .02, .02], [-.022, .236, .03, .017]]) curls.push([x, y, z, r]);
  const hair = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), hairM, curls.length); hair.castShadow = hair.receiveShadow = true; hair.frustumCulled = false; face.add(hair);
  { const c = new THREE.Color(); curls.forEach((q, i) => hair.setColorAt(i, c.setHSL(0, 0, .8 + rnd() * .2))); }
  const pencil = new THREE.Group(); pencil.position.set(.112, .04, .01); pencil.rotation.set(1.25, -.12, 0); face.add(pencil); mesh(cyl, std(0xe8b52e, .5), 0, 0, 0, pencil).scale.set(.0045, .13, .0045); mesh(new THREE.ConeGeometry(.0045, .014, 10), std(0xf0d3a4, .7), 0, .072, 0, pencil); mesh(cyl, std(0xe08a86, .6), 0, -.069, 0, pencil).scale.set(.0047, .01, .0047);
  // mouth: the inside, two front teeth, a tongue and lips, all re-shaped as it moves
  const MC = 22, MR = 7, mg = new THREE.BufferGeometry(), mpos = new Float32Array((MC + 1) * (MR + 1) * 3), mix = [], mcol = new Float32Array(mpos.length);
  for (let j = 0; j <= MR; j++) for (let i = 0; i <= MC; i++) { const k = (j * (MC + 1) + i) * 3, e = Math.min(j / MR, 1 - j / MR, i / MC, 1 - i / MC) * 2, d = 1 - .72 * Math.min(1, e * 2.2); mcol[k] = .4 * d; mcol[k + 1] = .06 * d; mcol[k + 2] = .06 * d; if (i < MC && j < MR) { const a = j * (MC + 1) + i, b = a + MC + 1; mix.push(a, b, a + 1, a + 1, b, b + 1); } }
  mg.setAttribute('position', new THREE.BufferAttribute(mpos, 3)); mg.setAttribute('color', new THREE.BufferAttribute(mcol, 3)); mg.setIndex(mix);
  const cave = mesh(mg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), 0, 0, 0, face, false); cave.frustumCulled = false; cave.receiveShadow = false;
  const LN = 44, LR = 8, lpg = new THREE.BufferGeometry(), lpos = new Float32Array((LN + 1) * (LR + 1) * 3), lix = []; for (let j = 0; j < LN; j++) for (let i = 0; i < LR; i++) { const a = j * (LR + 1) + i, b = a + LR + 1; lix.push(a, b, a + 1, a + 1, b, b + 1); }
  lpg.setAttribute('position', new THREE.BufferAttribute(lpos, 3)); lpg.setIndex(lix); const lips = mesh(lpg, std(0xd8836a, .5, { side: THREE.DoubleSide }), 0, 0, 0, face, false); lips.frustumCulled = false;
  const toothM = std(0xfffbee, .3, { emissive: 0x2c2a24 }), teeth = [-1, 1].map(s => { const t = mesh(new THREE.BoxGeometry(1, 1, 1, 3, 3, 1), toothM, 0, 0, 0, face, false); t.userData.s = s; return t; }), tongue = mesh(ball, std(0xd9605c, .45), 0, 0, 0, face, false);

  // arms and hands
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14), UPR = .19, FORE = .195;
  const arms = [-1, 1].map(s => {
    const up = mesh(cap(.034, UPR - .03), shirt, 0, 0, 0, man), fo = mesh(cap(.026, FORE - .05), shirt, 0, 0, 0, man), cuff = mesh(cyl, std(0xf6eedb, .8), 0, 0, 0, man); cuff.scale.set(.03, .022, .03);
    const hand = new THREE.Group(); man.add(hand); hand.scale.x = s; const palm = mesh(ball, skinP, 0, .034, 0, hand); palm.scale.set(.027, .038, .0135);
    const wr = mesh(ball, skinP, 0, .002, 0, hand); wr.scale.set(.0165, .022, .0135);
    const fing = [0, 1, 2, 3].map(i => { const L = [.032, .036, .033, .026][i], a = new THREE.Group(); a.position.set(-.0195 + i * .013, .064 - Math.abs(i - 1.4) * .0035, 0); hand.add(a); mesh(cap(.0068, L - .006), skinP, 0, L / 2, 0, a); const b = new THREE.Group(); b.position.y = L; a.add(b); mesh(cap(.0062, L * .8 - .006), skinP, 0, L * .4, 0, b); return { a, b, sp: (i - 1.5) * .5 }; });
    const th = new THREE.Group(); th.position.set(-.022, .024, .004); th.rotation.set(.25, 0, .75); hand.add(th); mesh(cap(.0078, .034), skinP, 0, .02, 0, th);
    return { s, up, fo, cuff, hand, fing, th, pos: V(s * .17, TOP, .2), q: new THREE.Quaternion(), c: .12, i: .12, sp: 0, vel: V(0, 0, 0) };
  });

  /* bits that fly about while he's working */
  const bits = [], paper = std(0xf2ead6, .9, { side: THREE.DoubleSide }), bitG = new THREE.PlaneGeometry(1, 1.3);
  for (let i = 0; i < 26; i++) { const m = mesh(bitG, paper, 0, 0, 0, G); m.scale.setScalar(.018 + rnd() * .03); m.visible = false; bits.push({ m, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }); }
  const tool = (...parts) => { const g = new THREE.Group(); for (const [geo, m, x, y, z, sx, sy, sz] of parts) mesh(geo, m, x, y, z, g).scale.set(sx, sy, sz); g.visible = false; G.add(g); return { m: g, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }; };
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tools = [tool([cyl, oak, 0, 0, 0, .009, .15, .009], [box, steel, 0, .075, 0, .07, .026, .026]), tool([box, oak, 0, -.07, 0, .035, .05, .014], [box, steel, 0, .02, 0, .032, .14, .003]), tool([cyl, std(0xf4f0e2, .35), 0, 0, 0, .02, .07, .02], [new THREE.ConeGeometry(1, 1, 14), std(0xd8542f, .5), 0, .05, 0, .014, .035, .014]), tool([new THREE.TorusGeometry(.03, .011, 10, 26), std(0xd8b25c, .4), 0, 0, 0, 1, 1, 1])];
  const spG = new THREE.BufferGeometry(); spG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(48 * 3), 3));
  const spark = new THREE.Points(spG, new THREE.PointsMaterial({ map: dotTex, color: 0xffe6a0, size: .045, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); spark.frustumCulled = false; spark.visible = false; G.add(spark);

  const K = {}; for (const k in REST) if (k !== 'hands') K[k] = { v: REST[k], d: 0, t: REST[k] };
  const D = { R, G, man, head, face, skull, eyes, spec, rims, bridge, brows, hair, curls, cave, mpos, lips, lpos, MC, MR, LN, LR, teeth, tongue, arms, torso, neck, adam, bow, K, hands: 'rest', mood: 'idle', bits, tools, spark, sparkT: 9, sparkV: [], nose, pencil, dome, glow,
    talk: false, tk: 0, tkT: 0, blink: 2, bl: 0, fid: 6, look: null, book: null, stage: 'none', st: 0, sev: 0, time: 0, work: false, workT: 0, pose: { p: V(0, 0, 0), t: V(0, 0, 0) }, hz: -1 };
  mouth(D); hairPose(D, 0); setMood(D, 'idle'); for (let i = 0; i < 90; i++) deskTick(D, 1 / 30, i / 30);
  return D;
}

/* ---------------- posing ---------------- */
export function setMood(D, m, sev) {
  const o = { ...REST, ...(m === 'shock' ? shock(sev || 0) : MOOD[m] || {}) }; D.mood = m; D.sev = sev || 0;
  for (const k in D.K) D.K[k].t = o[k]; D.hands = o.hands; if (m === 'shock') D.blink = 9;
}
function mouth(D) {
  const { K, mpos, lpos, MC, MR, LN, LR } = D, J = clamp(K.jaw.v, 0, 1.15), W = Math.max(.012, K.mw.v * (1 - .1 * J)), sml = K.smile.v, open = J * DROP;
  const Z = (x, y) => frontZ(x, unJaw(y, J)) - (y < MOUTH ? .012 * J * clamp((MOUTH - y) / Math.max(.001, J * DROP), 0, 1) : 0) + .0045 * Math.min(1, J * 4), th = .0045 + .0012 * J;
  const top = u => MOUTH + sml * .02 * (u * u - .35), arch = u => Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 2.4)));
  const lift = open * .1, yT = u => top(u) + lift * arch(u), yB = u => top(u) - open * .93 * arch(u) - .0012 * arch(u);
  for (let j = 0; j <= MR; j++) for (let i = 0; i <= MC; i++) { const u = i / MC * 2 - 1, k = (j * (MC + 1) + i) * 3, y = lerp(yT(u), yB(u), j / MR), x = u * W; mpos[k] = x; mpos[k + 1] = y; mpos[k + 2] = Z(x, y) + .0022; }
  D.cave.geometry.attributes.position.needsUpdate = true; D.cave.visible = open > .002;
  for (let j = 0; j <= LN; j++) {
    const a = j / LN * Math.PI * 2, u = Math.cos(a), up = Math.sin(a) >= 0, x = u * W, y = up ? yT(u) : yB(u), z = Z(x, y) + .0015, r = th * (.45 + .55 * arch(u)) * (up ? .85 : 1.1);
    // a little tube round the outline of his mouth
    const nx = u * .5, ny = up ? .87 : -.87, nl = Math.hypot(nx, ny);
    for (let i = 0; i <= LR; i++) { const b = i / LR * Math.PI * 2, k = (j * (LR + 1) + i) * 3, c = Math.cos(b) * r, s = Math.sin(b) * r; lpos[k] = x + nx / nl * c; lpos[k + 1] = y + ny / nl * c; lpos[k + 2] = z + s; }
  }
  D.lips.geometry.attributes.position.needsUpdate = true; D.lips.geometry.computeVertexNormals();
  for (const t of D.teeth) { const h = clamp(open * .5, .0, .019), w = .0125; t.visible = open > .006; t.scale.set(w, Math.max(.001, h), .004); t.position.set(t.userData.s * w * .53, yT(0) - h / 2 - .001, Z(.006, yT(0) - h / 2) + .0045); }
  D.tongue.visible = open > .02; D.tongue.scale.set(W * .62, clamp(open * .2, .003, .024), .007); D.tongue.position.set(0, yB(0) + D.tongue.scale.y * .9, Z(0, yB(0) + .012) + .0015);
  D.skull.morphTargetInfluences[0] = J;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S3 = V(1, 1, 1), P3 = V(0, 0, 0), E = new THREE.Euler();
function hairPose(D, f) {
  if (Math.abs(f - D.hz) < .004) return; D.hz = f;
  D.curls.forEach(([x, y, z, r], i) => {
    const k = Math.max(0, f), up = sm(.02, .2, y), j = PERM[i % 400], len = 1 + k * up * (1.1 + j * 1.5);
    // standing on end: each curl stretches outwards from the middle of his head
    const d = P3.set(x, y - .04, z).normalize(); S3.set(r * (1 - .22 * k * up), r * len, r * (1 - .22 * k * up)); Q.setFromUnitVectors(V(0, 1, 0), d); const o = r * (len - 1) * .85;
    M4.compose(V(x + d.x * o, y + d.y * o, z + d.z * o), Q, S3); D.hair.setMatrixAt(i, M4);
  }); D.hair.instanceMatrix.needsUpdate = true;
}
const UP = V(0, 1, 0);
function between(m, a, b) { m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); }
function armTo(D, A, dt, sh) {
  const h = HAND[D.hands] || HAND.rest, one = h.o && A.s < 0, o = one ? HAND[h.o] : h, s = A.s, t = D.time, tg = V(o.p[0] * s, o.p[1], o.p[2]); let [rx, ry, rz] = o.r;
  if (D.hands === 'wag' && !one) { rz += Math.sin(t * 11) * .26 * (D.talk ? 1 : .25); tg.x += Math.sin(t * 11) * .012; tg.y += Math.sin(t * 5) * .014; }
  if (D.hands === 'fists') { tg.y += Math.sin(t * 17 + s) * .014 * (D.talk ? 1.6 : 1); }
  if (D.hands === 'why') tg.y += Math.sin(t * 6) * .018 * (D.talk ? 1 : .2);
  if (D.hands === 'poke' && !one) tg.y += Math.max(0, Math.sin(t * 5)) * .035;
  if (D.hands === 'hair') { tg.x += Math.sin(t * 9) * .006 * s; }
  // hands on his head move with it
  const hd = ['cheeks', 'hair', 'facepalm', 'gasp', 'chin'].includes(D.hands) && !one; if (hd) { tg.y += D.K.jaw.v * (D.hands === 'cheeks' ? -.02 : 0) + D.head.position.y - (HEAD.y + NECK) - D.man.position.y * 0; tg.z += D.head.position.z - HEAD.z; tg.x += D.K.hy.v * .1; }
  tg.x += sh * .5; const k = 1 - Math.exp(-dt * 13); A.pos.lerp(tg, k); E.set(rx, ry, rz, 'YXZ'); Q.setFromEuler(E); if (s < 0) { Q.y *= -1; Q.z *= -1; } A.q.slerp(Q, k);
  A.c = lerp(A.c, o.c, k); A.i = lerp(A.i, o.i != null ? o.i : o.c, k); A.sp = lerp(A.sp, o.s || 0, k);
  const S = V(s * .128, 1.318 + D.K.shake.v * .012, -.005), W = A.pos.clone(); let d = W.distanceTo(S); const mx = UPR_ + FORE_ - .004; if (d > mx) { W.sub(S).multiplyScalar(mx / d).add(S); d = mx; }
  const a = (UPR_ * UPR_ - FORE_ * FORE_ + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, UPR_ * UPR_ - a * a)), dir = W.clone().sub(S).normalize(), pole = V(s * .8, -.75, .12).addScaledVector(dir, -V(s * .8, -.75, .12).dot(dir)).normalize(), el = S.clone().addScaledVector(dir, a).addScaledVector(pole, hh);
  between(A.up, S, el); between(A.fo, el, W); A.cuff.position.copy(W).addScaledVector(W.clone().sub(el).normalize(), -.012); A.cuff.quaternion.copy(A.fo.quaternion); A.hand.position.copy(W); A.hand.quaternion.copy(A.q);
  A.fing.forEach((f, i) => { const c = i === 0 ? A.i : A.c; f.a.rotation.set(c * .85, 0, -f.sp * A.sp); f.b.rotation.x = c * 1.05; }); A.th.rotation.set(.25 + A.c * .35, 0, .75 - A.c * .35);
}
const UPR_ = .19, FORE_ = .205;

export function deskTick(D, dt, time) {
  D.time = time; const K = D.K; D.st += dt;
  // blinking, fidgeting and looking about when nothing's happening
  D.blink -= dt; if (D.blink < 0) { D.bl = 1; D.blink = 1.6 + Math.random() * 3.6; } D.bl = Math.max(0, D.bl - dt * 7);
  const calm = D.mood === 'idle' || D.mood === 'greet';
  if (calm && !D.talk) { D.fid -= dt; if (D.fid < 0) { D.fid = 2 + Math.random() * 3; const r = Math.random(); K.lx.t = r < .5 ? 0 : (Math.random() - .5) * 1.1; K.ly.t = r < .5 ? 0 : (Math.random() - .6) * .5; K.hy.t = K.lx.t * .3; K.hz.t = (Math.random() - .5) * .12; if (r > .85) K.gl.d = 4; } }
  if (D.look) { D.look.t -= dt; if (D.look.t <= 0) { D.look = null; if (calm) K.lx.t = K.ly.t = K.hy.t = 0; } else { K.lx.t = D.look.x; K.ly.t = D.look.y; K.hy.t = D.look.x * .35; } }
  // talking: his jaw goes a syllable at a time
  D.tkT -= dt; if (D.talk && D.tkT < 0) { D.tkT = .07 + Math.random() * .08; D.tk = D.tk > .08 ? .02 : .1 + Math.random() * (D.mood === 'furious' ? .32 : .17); D.tw = (Math.random() - .5) * .012; if (Math.random() < .12) K.hx.d += .5; } if (!D.talk) { D.tk = 0; D.tw = 0; }
  const snap = D.mood === 'shock' || D.mood === 'poked';
  for (const k in K) { const q = K[k], tg = q.t + (k === 'jaw' ? D.tk : k === 'mw' ? D.tw || 0 : 0), st = k === 'jaw' && D.talk ? 900 : k === 'y' ? 90 : snap ? 330 : 120, c = k === 'jaw' && D.talk ? 45 : k === 'y' ? 14 : snap ? 17 : 16; const n = Math.max(1, Math.ceil(dt / .012)); for (let i = 0; i < n; i++) { q.d += ((tg - q.v) * st - q.d * c) * dt / n; q.v += q.d * dt / n; } }
  const br = Math.sin(time * 1.7), sh = K.shake.v * Math.sin(time * 47) * .006, sh2 = K.shake.v * Math.sin(time * 39 + 1) * .02;
  if (D.work) K.y.t = -.735 + Math.abs(Math.sin(time * 6.3)) * .05 + (Math.sin(time * 1.9) > .75 ? .16 : 0);
  D.man.position.set(sh + (D.work ? Math.sin(time * 2.3) * .07 : 0), K.y.v, 0);
  D.torso.rotation.x = K.fw.v * .9; D.torso.scale.x = 1 + br * .006; D.torso.scale.z = .68 * (1 + br * .012);
  D.head.position.set(0, HEAD.y + NECK + br * .0025 - Math.abs(K.fw.v) * .12, HEAD.z + K.fw.v); D.head.rotation.set(K.hx.v + sh2 * .4 + (D.talk ? Math.sin(time * 7) * .02 : 0), K.hy.v + sh2, K.hz.v + (D.talk ? Math.sin(time * 4.3) * .035 : 0));
  D.neck.position.z = -.005 + K.fw.v * .5; D.neck.rotation.x = K.fw.v * 3; D.adam.position.y = 1.425 + (D.talk ? Math.sin(time * 13) * .004 : 0); D.adam.position.z = .028 + K.fw.v * .5; D.bow.position.z = .074 + K.fw.v * .22;
  // eyes
  const ek = Math.max(0, K.eye.v - 1), r = .0355 * K.eye.v, lid = clamp(Math.max(K.lid.v, D.bl > .5 ? 1 : D.bl * 2 * (1 - K.lid.v) + K.lid.v * (1 - D.bl)), -.05, 1);
  for (const e of D.eyes) {
    e.g.position.set(e.s * (.0455 + ek * .021), .022 + ek * .008, .078 + ek * .012); e.g.scale.setScalar(r);
    e.gaze.rotation.set(-K.ly.v * .5, K.lx.v * .55 - e.s * .05, 0); const p = clamp(K.pup.v, .25, 1.3); e.pup.scale.set(p, 1, p); e.iris.scale.set(.75 + .25 * p, 1, .75 + .25 * p);
    e.pup.position.z = Math.max(0, Math.sqrt(1 - (p * .247) ** 2) - .988) + .006 * (1 - p) + .004; { const q = .75 + .25 * p; e.iris.position.z = Math.max(0, Math.sqrt(1 - (q * .444) ** 2) - .907) + .002; e.pup.position.z += e.iris.position.z * .3; } e.up.rotation.set(lerp(-1.32, .3, lid), 0, -e.s * K.ba.v * .2 * (1 - lid)); e.lo.rotation.set(lerp(1.25, .15, clamp(K.low.v + D.bl * .2, 0, 1)), 0, 0);
  }
  // glasses slip down his nose when he peers at something and hop when he's shocked
  const g = K.gl.v; D.spec.position.set(0, .02 + ek * .008 + (g > 0 ? g * .013 : g * .03), .1175 + ek * .026 + Math.max(0, -g) * .012); D.spec.rotation.set(g < 0 ? -g * .16 : -.02, 0, g > 0 ? Math.sin(time * 30) * .02 * g * K.shake.v + g * .035 : 0);
  for (const q of D.rims) { q.g.position.x = q.s * (.0525 + ek * .017); q.g.scale.setScalar(1 + ek * .32); q.g.rotation.y = q.s * .1; } D.bridge.scale.setScalar(.62);
  // brows
  for (const b of D.brows) { const up = K.by.v + (b.s > 0 ? K.bs.v * .02 : -K.bs.v * .004) + ek * .03, x = b.s * (.047 + ek * .016), y = .088 + up; b.m.position.set(x, y, frontZ(x, Math.min(y, .125)) + .008 + ek * .012); b.m.rotation.set(0, b.s * .42, b.s * (K.ba.v * .42 - .08 + (b.s > 0 ? -K.bs.v * .12 : 0))); }
  hairPose(D, K.hair.v); D.face.scale.set(1 - .03 * K.jaw.v, 1 + .02 * K.jaw.v, 1);
  mouth(D);
  for (const A of D.arms) armTo(D, A, dt, sh);
  stepBook(D, dt); stepBits(D, dt);
  D.glow.material.opacity = .5 + Math.sin(time * 5.1) * .03;
}

/* ---------------- the book, on its way through ---------------- */
// where: 'drop' falls onto the counter, 'held' in his hands, 'desk' on the mat, 'down' behind the counter, 'show' held up, 'gone' handed back
const WHERE = { desk: { p: [0, TOP + .02, .46], r: [-1.4, 0, .1] }, held: { p: [0, 1.225, .3], r: [-.3, 0, 0] }, down: { p: [0, .8, .02], r: [-.6, 0, .4] }, show: { p: [0, 1.3, .36], r: [-.14, 0, 0] }, gone: { p: [0, 1.18, 1.75], r: [-.2, 0, 0] } };
export function setBook(D, vis, heap, dispose) {
  if (D.book) { D.G.remove(D.book.g); D.book.dispose && D.book.dispose(); D.book = null; }
  if (!vis) return; const g = new THREE.Group(); g.add(vis); D.G.add(g); D.book = { g, vis, heap: !!heap, dispose, w: null, v: V(0, 0, 0) };
}
export function moveBook(D, where, instant) {
  const b = D.book; if (!b) return; if (b.heap && where === 'held') where = 'desk'; b.w = where;
  if (where === 'drop') { b.g.position.set(.05, 2.25, .5); b.g.rotation.set(-1.1, .1, .5); b.v.set(0, -.6, 0); b.hit = 0; }
  else if (instant) { const w = WHERE[where]; b.g.position.set(...w.p); b.g.rotation.set(...w.r); }
}
function stepBook(D, dt) {
  const b = D.book; if (!b || !b.w) return; const g = b.g, flat = b.heap ? 0 : -1.4;
  if (b.w === 'drop') {
    b.v.y -= 9.8 * dt; g.position.y += b.v.y * dt; const f = TOP + (b.heap ? .006 : .02);
    if (g.position.y < f) { g.position.y = f; if (!b.hit) { b.hit = 1; b.v.y = .75; D.onHit && D.onHit(); puff(D, b.heap ? 14 : 5, g.position); } else { b.v.y = 0; b.w = 'desk'; } }
    const k = 1 - Math.exp(-dt * (b.hit ? 18 : 5)); g.rotation.x = lerp(g.rotation.x, flat, k); g.rotation.y = lerp(g.rotation.y, 0, k); g.rotation.z = lerp(g.rotation.z, .1, k); return;
  }
  const w = WHERE[b.w], k = 1 - Math.exp(-dt * (b.w === 'gone' ? 5 : 11)); g.position.lerp(P3.set(...w.p), k); if (b.w === 'held' || b.w === 'show') { g.position.x += D.man.position.x * .6; if (b.w === 'held') g.position.y -= D.K.jaw.v * .03 * k; }
  g.rotation.x = lerp(g.rotation.x, b.heap ? 0 : w.r[0], k); g.rotation.y = lerp(g.rotation.y, w.r[1] + (b.w === 'show' ? Math.sin(D.time * 2.2) * .22 : 0), k); g.rotation.z = lerp(g.rotation.z, w.r[2], k);
  if (b.w === 'down' && g.position.y < .85) g.visible = false; else g.visible = true;
  if (b.w === 'gone' && g.position.z > 1.6) setBook(D, null);
}
function toss(q, x, k) { q.m.visible = true; q.t = 0; q.m.position.set(x, TOP - .06, .02 + Math.random() * .06); q.v.set((Math.random() - .5) * .9 * k - x * .5, 1.9 + Math.random() * 1.3, .1 + Math.random() * .35); q.w.set(Math.random() * 9, Math.random() * 9, Math.random() * 9); }
function puff(D, n, p) { let c = 0; for (const q of D.bits) { if (c >= n) break; if (q.t < 2) continue; toss(q, 0, 1); q.m.position.set(p.x + (Math.random() - .5) * .16, p.y + .02, p.z); q.v.y *= .5; c++; } }
function stepBits(D, dt) {
  if (D.work) { D.workT -= dt; if (D.workT < 0) { D.workT = .16 + Math.random() * .2; const f = D.bits.filter(q => q.t > 2); for (let i = 0; i < 2 && f[i]; i++) toss(f[i], (Math.random() - .5) * .3, 1); if (Math.random() < .3) { const w = D.tools.filter(q => q.t > 2); if (w.length) toss(w[Math.random() * w.length | 0], (Math.random() - .5) * .36, .5); } } }
  for (const q of [...D.bits, ...D.tools]) { if (!q.m.visible) { q.t = 9; continue; } q.t += dt; const big = q.m.isGroup; q.v.y -= (big ? 7 : 5.5) * dt; if (!big && q.v.y < -.9) q.v.y = -.9; q.m.position.addScaledVector(q.v, dt); q.m.rotation.x += q.w.x * dt; q.m.rotation.y += q.w.y * dt; q.m.rotation.z += q.w.z * dt;
    const p = q.m.position; if (big ? p.y < TOP - .1 : (p.y < TOP + .008 && p.z > .13)) { if (big) q.m.visible = false; else { p.y = TOP + .008; q.v.set(0, 0, 0); q.w.set(0, 0, 0); q.m.rotation.x = -Math.PI / 2; if (q.t > 6) q.m.visible = false; } } else if (p.y < TOP - .3) q.m.visible = false; }
  if (D.sparkT < 1.3) { D.sparkT += dt; const a = D.spark.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const v = D.sparkV[i]; a.setXYZ(i, a.getX(i) + v.x * dt, a.getY(i) + v.y * dt, a.getZ(i) + v.z * dt); v.y -= .8 * dt; } a.needsUpdate = true; D.spark.material.opacity = Math.max(0, 1 - D.sparkT / 1.2); } else D.spark.visible = false;
}
export function sparkle(D) { const a = D.spark.geometry.attributes.position; D.sparkV = []; for (let i = 0; i < a.count; i++) { const an = Math.random() * 6.28, s = .15 + Math.random() * .5; a.setXYZ(i, Math.cos(an) * .06, 1.3 + Math.sin(an) * .1, .4); D.sparkV.push(V(Math.cos(an) * s, Math.sin(an) * s + .2, Math.random() * .3)); } D.sparkT = 0; D.spark.visible = true; }
export function setWork(D, on) { D.work = on; if (on) D.hands = 'down'; else D.K.y.t = 0; }
export const duck = D => { D.K.y.t = -.78; D.hands = 'down'; };
export function lookAt(D, x, y) { D.look = { x: clamp(x, -1, 1), y: clamp(y, -1, 1), t: 1.4 }; }
// the camera keeps his head and the counter inside the part of the screen the controls leave free (top and bot are in 0-1 of its height)
export function deskPose(D, aspect, top, bot, fov) {
  const yT = 1.99, yB = TOP - .13, free = Math.max(.3, 1 - top - bot), tan = Math.tan(fov * Math.PI / 360), vis = Math.max((yT - yB) / free, .66 / aspect), dist = vis / (2 * tan), cy = yT - vis * (.5 - 0) + vis * top;
  D.pose.p.set(DX, cy + dist * .17, dist + .1); D.pose.t.set(DX, cy, .1); return D.pose;
}
export const busy = D => D.talk || D.work || (D.mood !== 'idle' && D.mood !== 'greet') || !!D.book || !!D.look || D.st < 1.5 || D.sparkT < 1.3 || D.bl > 0 || D.bits.some(q => q.m.visible && q.v.y);
export function touchMood(D) { D.st = 0; }
