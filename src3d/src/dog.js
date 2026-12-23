// The park dogs. The regular is a scruffy black Scottish terrier: long low body with a skirt that nearly sweeps the
// grass, a long head with bushy eyebrows and a beard, prick ears, and a carrot tail that never stops.
// A bulldog, a pug, a chihuahua and a corgi come by to play. They're all sculpted from the same clay and share one
// skeleton; everything that makes a breed itself is in BREEDS.
// Everything here is the body and how it moves; what a dog decides to do lives in fireside.js.
// He faces +z in his own frame; his mouth is an anchor that things he carries hang from.
import * as THREE from 'three';
import { sculpt, solid } from './sculpt.js';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function angDiff(a, b) { let d = b - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d; }

/* ---------------- the dogs ---------------- */
const hex = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wob = (x, y, z) => Math.sin(x * 61 + z * 23) * .5 + Math.sin(z * 47 - y * 53) * .5;   // keeps the edge of a marking ragged
const both = f => [...f(1), ...f(-1)];
// short, sleek hair: faint streaks along the body
let _hair = null;
function hairTex() {
  if (_hair) return _hair; const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rng(4); g.fillStyle = '#ececec'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 1500; i++) { const x = r() * N, y = r() * N, l = 5 + r() * 10; g.strokeStyle = r() < .5 ? `rgba(0,0,0,${.03 + r() * .06})` : `rgba(255,255,255,${.08 + r() * .2})`; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 3, y + l); g.stroke(); }
  _hair = new THREE.CanvasTexture(c); _hair.colorSpace = THREE.SRGBColorSpace; _hair.wrapS = _hair.wrapT = THREE.RepeatWrapping; _hair.repeat.set(2, 1); return _hair;
}
// an ear: a cupped leaf shape standing up from its base. fold: how far the tip flops over forward
function earGeom({ h, w, pow = 1.6, cup = .35, fold = 0, at = .35, out, inn }) {
  const nu = 8, nv = 10, P = [], C = [], I = [], a = hex(out), b = hex(inn);
  for (const side of [0, 1]) {
    let y = 0, z = 0; const base = P.length / 3;
    for (let j = 0; j <= nv; j++) {
      const v = j / nv, th = fold * sm(at - .2, at + .3, v); if (j) { y += Math.cos(th) * h / nv; z += Math.sin(th) * h / nv; }
      const ww = w * Math.pow(Math.max(0, 1 - Math.pow(v, pow)), .6) * (.78 + .22 * sm(0, .3, v));
      for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, d = cup * w * (1 - u * u) * (1 - v * .6) + side * .0025, inner = side ? 0 : sm(1, .55, Math.abs(u)) * sm(1, .7, v); P.push(u * ww, y + Math.sin(th) * d, z - Math.cos(th) * d); C.push(...mix3(a, b, inner)); }
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = base + j * (nu + 1) + i; if (side) I.push(q, q + nu + 1, q + 1, q + 1, q + nu + 1, q + nu + 2); else I.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const WHITE = hex('#f3ece0'), CREAM = hex('#ecd9b8'), BLACK = hex('#17130f'), LIP = hex('#2a1f1b'), TUMMY = hex('#eda99b');

// Everything that makes one breed look and act different from another. Sizes are real: metres.
// speed: flat out; walk: pottering about; puff: seconds of running before it has to ease off
// gait: how it runs. max: quickest its legs will go; bounce: how high it bounds; roll: how much it rolls from side to side;
//   gallop: the speed where a trot breaks into a gallop; pick: how quickly it picks up speed
// chew: how quickly it gets through a book; bite: how big its bites are; stubborn: how often it ignores a whistle
export const BREEDS = {
  scottie: {
    the: 'the Scottie', speed: 2.9, walk: .52, puff: 12, gait: { max: 27, bounce: .011, roll: .035, gallop: 1.7, pick: 4.5 }, chew: 1, bite: 1, stubborn: .35, voice: 1, collar: '#a8322e', hairy: 1,
    leg: .125, hip: -.032, legX: .042, legF: .1, legB: -.112, rb: .082, zb: .14, neck: [0, .036, .128], head: [0, .064, .058], reach: .2, r: .2, shadow: [.3, .52],
    body: [['e', 0, -.006, .088, .062, .08, .07], ['e', 0, .004, .01, .058, .064, .085], ['e', 0, .014, -.062, .05, .051, .07], ['e', 0, .012, -.118, .056, .058, .05],
      ...both(s => [['e', s * .036, -.02, .092, .026, .056, .04], ['e', s * .034, -.016, -.118, .028, .05, .044]]),
      ['e', 0, -.066, .075, .04, .036, .062], ['e', 0, -.054, .0, .036, .026, .06], ['e', 0, -.036, .142, .04, .056, .03]], k: .036, shag: .0028,
    coat: (x, y, z) => { const g = .5 + .5 * Math.sin(Math.atan2(x, y) * 26 + z * 60 + y * 40); return mix3(hex('#0f0f11'), hex('#3a3c43'), .12 + .5 * g * g * sm(-.1, .06, y)); },
    neckS: [['c', 0, -.016, -.006, 0, .045, .026, .062, .045]], neckC: (x, y, z) => mix3(hex('#101012'), hex('#3a3c43'), .3 + .3 * Math.sin(x * 160 + y * 90)),
    skull: [['e', 0, .004, -.004, .044, .042, .05], ['c', 0, -.008, .03, 0, -.012, .104, .03, .0215], ['e', 0, -.012, .012, .042, .036, .036],
      // moustache and beard, combed forward and down
      ...both(s => [['c', s * .016, -.02, .06, s * .026, -.052, .078, .018, .008, { k: .01 }], ['c', s * .014, -.02, .095, s * .018, -.05, .108, .014, .006, { k: .01 }], ['c', s * .019, .026, .044, s * .025, .021, .078, .0095, .004, { k: .008 }], ['c', s * .012, .027, .046, s * .013, .023, .079, .008, .0035, { k: .008 }]])], ks: .018, shag2: .0016,
    face: (x, y, z) => mix3(hex('#0f0f11'), hex('#43454d'), sm(.012, .03, y) * sm(.05, .066, z) * .8 + .28 * (.5 + .5 * Math.sin(x * 190 + z * 70 + y * 120)) + .3 * sm(-.035, -.06, y) * sm(.04, .06, z)),
    jaw: [['c', 0, .002, .004, 0, .002, .062, .017, .012], ['c', 0, -.012, .04, 0, -.05, .056, .021, .007], ['c', .008, -.01, .056, .009, -.046, .07, .013, .005], ['c', -.008, -.01, .056, -.009, -.046, .07, .013, .005]], jawAt: [0, -.036, .03], jawC: '#1b1b1e',
    eye: [.0215, .013, .049, .0085], nose: [0, -.002, .1235, 1.02], ear: { h: .052, w: .021, pow: 1.25, cup: .45, out: '#141416', inn: '#4a3a3c' }, earAt: [.024, .034, -.014], earR: [-.04, .3, .2],
    tail: [['c', 0, 0, 0, 0, .05, -.006, .0165, .012], ['c', 0, .05, -.006, 0, .088, .004, .012, .004]], tailAt: [0, .05, -.152], paw: [.022, .014, .028], shin: .0185, thigh: .027, mouth: [0, -.04, .095],
  },
  bulldog: {
    the: 'the bulldog', speed: 2.1, walk: .36, puff: 4.5, gait: { max: 20, bounce: .015, roll: .1, gallop: 1.45, pick: 2.2 }, chew: 1.5, bite: 1.3, stubborn: .5, voice: .62, wiggle: 1, collar: '#b3262b',
    leg: .148, hip: -.05, legX: .083, legF: .085, legB: -.13, rb: .085, zb: .15, neck: [0, .035, .125], head: [0, .052, .088], reach: .24, r: .24, shadow: [.42, .6],
    body: [['e', 0, -.004, .065, .118, .108, .115], ['e', 0, .004, -.05, .09, .085, .13], ['e', 0, .01, -.14, .087, .085, .075], ...both(s => [['e', s * .078, -.018, .085, .048, .08, .062], ['e', s * .058, -.028, -.135, .044, .07, .062]]), ['e', 0, -.03, .15, .07, .07, .05]], k: .05,
    coat: (x, y, z) => mix3(WHITE, hex('#b67c48'), sm(.0, .022, y - .02 + wob(x, y, z) * .012 - Math.abs(z + .06) * .12) * sm(-.02, .03, .07 - Math.abs(z + .075)) + sm(.0, .02, .05 - Math.hypot(x - .07, y - .03, z - .09) + wob(x, y, z) * .008)),
    neckS: [['e', 0, .022, .03, .082, .078, .07]],
    skull: [['e', 0, .012, -.004, .078, .064, .064], ...both(s => [['e', s * .05, -.016, .022, .037, .042, .042], ['e', s * .03, -.03, .066, .031, .036, .028, { k: .012 }], ['e', s * .026, .03, .045, .026, .013, .02, { k: .01 }]]), ['e', 0, -.008, .062, .044, .03, .032], ['e', 0, .01, .072, .034, .009, .02, { k: .006 }], ['e', 0, .05, .046, .004, .02, .012, { cut: 1, k: .02 }]], ks: .026,
    face: (x, y, z) => { let c = mix3(WHITE, hex('#b67c48'), sm(.0, .012, .046 - Math.hypot(x - .046, (y - .024) * .9, (z - .022) * .7) + wob(x, y, z) * .004)); c = mix3(c, LIP, .85 * sm(.004, -.003, Math.abs(y + .058) - .004) * sm(.05, .066, z)); return mix3(c, hex('#8d6a5a'), .5 * sm(.006, 0, Math.abs(y - .0205)) * sm(.066, .076, z)); },
    jaw: [['e', 0, .004, .046, .042, .015, .036], ['e', 0, .002, .07, .032, .014, .02]], jawAt: [0, -.052, .02], teeth: .027, tongue: .5,
    eye: [.037, .013, .0635, .0125], nose: [0, .002, .097, 1.55], ear: { h: .052, w: .024, fold: 2.3, at: .3, out: '#a86f40', inn: '#c98f80' }, earAt: [.055, .05, -.008], earR: [.1, .5, .75],
    tail: [['c', 0, 0, 0, 0, .012, -.022, .017, .01]], tailAt: [0, .045, -.2], paw: [.03, .02, .036], shin: .026, thigh: .036, mouth: [0, -.052, .085],
  },
  pug: {
    the: 'the pug', speed: 2.35, walk: .44, puff: 5, gait: { max: 28, bounce: .015, roll: .07, gallop: 1.6, pick: 4 }, chew: .9, bite: .85, stubborn: .4, voice: .85, collar: '#2f6fb5',
    leg: .122, hip: -.038, legX: .055, legF: .072, legB: -.095, rb: .072, zb: .115, neck: [0, .035, .092], head: [0, .055, .06], reach: .19, r: .19, shadow: [.31, .43],
    body: [['e', 0, 0, .045, .08, .08, .09], ['e', 0, .003, -.05, .069, .069, .095], ['e', 0, .008, -.1, .067, .068, .056], ...both(s => [['e', s * .048, -.018, -.095, .032, .055, .046]]), ['e', 0, -.012, .1, .05, .055, .04]], k: .04,
    coat: (x, y, z) => mix3(mix3(hex('#dcbc8c'), CREAM, sm(.0, -.05, y)), hex('#6b553d'), .55 * sm(.02, .004, Math.abs(x)) * sm(.04, .06, y)),
    neckS: [['e', 0, .025, .018, .055, .06, .05]],
    skull: [['e', 0, .012, -.002, .062, .057, .054], ...both(s => [['e', s * .036, -.016, .018, .028, .032, .034], ['e', s * .016, -.026, .046, .019, .022, .018, { k: .008 }], ['e', s * .021, .024, .043, .02, .007, .012, { k: .006 }]]), ['e', 0, -.014, .044, .029, .023, .022], ['e', 0, .036, .042, .026, .0055, .01, { k: .005 }], ['e', 0, .004, .052, .021, .006, .01, { k: .005 }]], ks: .02,
    face: (x, y, z) => { const m = Math.max(sm(.044, .034, Math.hypot(x * 1.0, (y + .018) * 1.15, (z - .05) * .85)), sm(.0225, .0165, Math.hypot(Math.abs(x) - .029, y - .004, z - .042)), .6 * sm(.003, .0, Math.abs(y - .031)) * sm(.036, .044, z)); return mix3(hex('#dcbc8c'), BLACK, m); },
    jaw: [['e', 0, .004, .03, .024, .011, .026]], jawAt: [0, -.041, .016], jawC: '#1d1814',
    eye: [.03, .005, .0445, .0118], nose: [0, .0, .0665, .95], ear: { h: .046, w: .021, fold: 2.5, at: .22, out: '#1c1714', inn: '#3a2c28' }, earAt: [.045, .046, .004], earR: [.15, .35, .55],
    tail: [['c', 0, 0, 0, .012, .032, -.012, .013, .013], ['c', .012, .032, -.012, .026, .048, .012, .013, .012], ['c', .026, .048, .012, .034, .028, .03, .012, .011], ['c', .034, .028, .03, .036, .008, .014, .011, .008]], tailAt: [0, .05, -.13], paw: [.02, .015, .026], shin: .0165, thigh: .024, mouth: [0, -.042, .058],
  },
  chihuahua: {
    the: 'the chihuahua', speed: 3.5, walk: .68, puff: 9, gait: { max: 42, bounce: .008, roll: .02, gallop: 2.1, pick: 9 }, chew: .45, bite: .6, tongue: .42, stubborn: .2, voice: 1.75, collar: '#e0559a',
    leg: .108, hip: -.022, legX: .029, legF: .05, legB: -.065, rb: .042, zb: .078, neck: [0, .024, .058], head: [0, .056, .036], reach: .135, r: .14, shadow: [.18, .3],
    body: [['e', 0, 0, .034, .043, .048, .053], ['e', 0, .008, -.03, .033, .033, .062], ['e', 0, .007, -.065, .038, .038, .036], ...both(s => [['e', s * .025, -.01, -.064, .017, .034, .027]]), ['e', 0, -.008, .062, .029, .036, .025]], k: .026,
    coat: (x, y, z) => mix3(hex('#c48a4e'), CREAM, Math.max(sm(-.014, -.034, y + wob(x, y, z) * .006), sm(.05, .078, z - y * .3))),
    neckS: [['c', 0, -.005, 0, 0, .042, .018, .027, .022]],
    skull: [['e', 0, .009, -.002, .0395, .038, .038], ['e', 0, -.012, .028, .017, .014, .024], ...both(s => [['e', s * .02, -.008, .012, .017, .018, .02]])], ks: .014,
    face: (x, y, z) => { let c = mix3(hex('#c48a4e'), CREAM, Math.max(sm(.031, .021, Math.hypot(x, y + .018, (z - .042) * .8)), sm(.0085, .0045, Math.hypot(Math.abs(x) - .015, y - .021, (z - .032) * .8)))); return mix3(c, LIP, .5 * sm(.0145, .0115, Math.hypot(Math.abs(x) - .019, y - .004, z - .03))); },
    jaw: [['c', 0, .002, .004, 0, .002, .034, .0145, .0072]], jawAt: [0, -.0225, .008],
    eye: [.0195, .004, .0315, .0092], nose: [0, -.0065, .0525, .52], ear: { h: .062, w: .025, pow: 1.35, cup: .5, out: '#b87d44', inn: '#dfa996' }, earAt: [.026, .032, -.006], earR: [-.05, .3, .5],
    tail: [['c', 0, 0, 0, 0, .04, -.018, .008, .0075], ['c', 0, .04, -.018, 0, .072, .004, .0075, .005]], tailAt: [0, .03, -.095], paw: [.011, .009, .017], shin: .0085, thigh: .014, mouth: [0, -.024, .046],
  },
  corgi: {
    the: 'the corgi', speed: 3.25, walk: .58, puff: 14, gait: { max: 31, bounce: .024, roll: .04, gallop: 1.25, pick: 6 }, chew: 1, bite: 1, stubborn: .25, voice: 1.15, wiggle: 1.3, collar: '#2f8f5b',
    leg: .092, hip: -.045, legX: .05, legF: .115, legB: -.135, rb: .08, zb: .155, neck: [0, .038, .142], head: [0, .066, .05], reach: .24, r: .22, shadow: [.31, .56],
    body: [['e', 0, 0, .09, .077, .081, .088], ['e', 0, .004, -.03, .069, .069, .14], ['e', 0, .008, -.135, .077, .076, .066], ...both(s => [['e', s * .046, -.02, -.135, .037, .056, .052]]), ['e', 0, -.012, .155, .054, .064, .045]], k: .045,
    coat: (x, y, z) => mix3(hex('#c47632'), WHITE, Math.max(sm(-.022, -.04, y + wob(x, y, z) * .008), sm(.1, .135, z - Math.abs(x) * .3 - y * .35 + wob(x, y, z) * .006), sm(-.165, -.188, z + Math.abs(x) * .3) * sm(.035, .0, y))),
    neckS: [['c', 0, -.008, 0, 0, .05, .02, .058, .044]], neckC: (x, y, z) => mix3(hex('#c47632'), WHITE, sm(.012, .03, z - y * .15 + wob(x, y, z) * .003)),
    skull: [['e', 0, .008, -.004, .05, .044, .048], ['c', 0, -.008, .022, 0, -.015, .074, .025, .0135], ...both(s => [['e', s * .032, -.015, .004, .025, .029, .034]])], ks: .022, 
    face: (x, y, z) => mix3(hex('#c47632'), WHITE, Math.max(sm(.013, .008, Math.abs(x) - z * .03 + (y > .03 ? .002 : 0)) * sm(.0, .02, z), sm(.004, -.01, y - (z - .05) * .25 + wob(x, y, z) * .002) * sm(.0, .03, z + .01), sm(-.02, -.034, y))),
    jaw: [['c', 0, .003, .006, 0, .0035, .056, .021, .0092]], jawAt: [0, -.03, .012], jawC: '#f3ece0',
    eye: [.0235, .012, .038, .0078], nose: [0, -.007, .09, .82], ear: { h: .07, w: .03, pow: 2.1, cup: .35, out: '#b96c2c', inn: '#e2b3a0' }, earAt: [.031, .035, -.012], earR: [-.02, .2, .28],
    tail: [['e', 0, .004, -.01, .02, .02, .024]], tailAt: [0, .035, -.196], paw: [.021, .014, .027], shin: .019, thigh: .027, mouth: [0, -.032, .078],
  },
};
function body(root, B) {
  const fur = new THREE.MeshPhysicalMaterial({ vertexColors: true, map: hairTex(), roughness: .72, sheen: B.hairy ? .5 : .35, sheenColor: new THREE.Color(B.hairy ? 0x7c8494 : 0xfff0dc), sheenRoughness: .5, side: THREE.DoubleSide });
  const shiny = new THREE.MeshPhysicalMaterial({ color: 0x0a0706, roughness: .12, clearcoat: 1, clearcoatRoughness: .06 }), pink = new THREE.MeshStandardMaterial({ color: 0xd8606a, roughness: .35 });
  const torso = new THREE.Group(); root.add(torso);
  const skin = (blobs, o, to) => { const m = new THREE.Mesh(sculpt(blobs, o), fur); to.add(m); return m; };
  // body and neck are one continuous skin on two bones, so there's no seam where the neck comes out of the chest, and
  // the collar is fitted to that same skin and bends with it: it can't sink in or stick out, however he holds his head
  const neck = new THREE.Group(); neck.position.set(...B.neck); torso.add(neck);
  const bones = [new THREE.Bone(), new THREE.Bone()]; torso.add(bones[0]); neck.add(bones[1]);
  const skel = new THREE.Skeleton(bones, [new THREE.Matrix4(), new THREE.Matrix4().makeTranslation(-B.neck[0], -B.neck[1], -B.neck[2])]);
  const [nx, ny0, nz0] = B.neck, hd = new THREE.Vector3(...B.head), nl = hd.length(), ax = hd.clone().normalize();
  const bend = (x, y, z) => sm(-.35, .85, ((x - nx) * ax.x + (y - ny0) * ax.y + (z - nz0) * ax.z) / nl);   // 0 on the body, 1 up by the head
  const skinned = (g, m, w) => { const p = g.attributes.position, n = p.count, I = new Uint16Array(n * 4), W = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const k = w ? w[i] : bend(p.getX(i), p.getY(i), p.getZ(i)); I[i * 4 + 1] = 1; W[i * 4] = 1 - k; W[i * 4 + 1] = k; } g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); const o = new THREE.SkinnedMesh(g, m); o.boundingSphere = new THREE.Sphere(new THREE.Vector3(), .7); torso.add(o); o.bind(skel, new THREE.Matrix4()); return o; };
  const nb = B.neckS.map(b => { const o = b.filter(v => typeof v !== 'object'); for (const a of b[0] === 'e' ? [1] : [1, 4]) { o[a] += nx; o[a + 1] += ny0; o[a + 2] += nz0; } return [...o, { k: B.k * .9 }]; });
  const whole = [...B.body, ...nb], coat = B.hairy ? B.coat : (x, y, z) => mix3(B.coat(x, y, z), TUMMY, .42 * sm(-.5, -.8, y / B.rb) * sm(.75, .3, Math.abs(x) / B.rb) * sm(.75, .35, Math.abs(z + B.zb * .25) / B.zb));
  const neckP = B.neckC ? (x, y, z) => B.neckC(x, y - ny0, z - nz0) : (x, y, z) => B.coat(x, y, z - .02);
  skinned(sculpt(whole, { k: B.k, cell: Math.max(.0062, B.rb / 9), paint: (x, y, z) => mix3(coat(x, y, z), neckP(x, y, z), sm(.25, .75, bend(x, y, z))), rough: B.rough, shag: B.shag }), fur);
  // legs: straight in front, with a proper thigh and hock behind
  const L = B.leg, [pw, ph, pl] = B.paw, legC = (x, y, z) => B.hairy ? hex('#141416') : B === BREEDS.pug ? mix3(hex('#dcbc8c'), hex('#8a6f50'), sm(-L * .8, -L, y) * .6) : B === BREEDS.chihuahua ? mix3(hex('#c48a4e'), CREAM, sm(-L * .35, -L * .7, y)) : WHITE;
  // each is two pieces that overlap at the joint (elbow or stifle), so it can bend
  const sk = B.shin, lo = { k: sk * .7, cell: Math.max(.0036, sk / 3.4) }, JF = L * .48, JB = L * .42, down = J => ({ ...lo, paint: (x, y, z) => legC(x, y - J, z) });
  const fu = sculpt([['c', 0, .012, 0, 0, -JF, -.003, sk * 1.4, sk * 1.04]], { ...lo, paint: legC }), fl = sculpt([['c', 0, 0, 0, 0, -L + JF + ph, .004, sk * 1.03, sk * .92], ['e', 0, -L + JF + ph, .004 + pl * .32, pw, ph, pl]], down(JF));
  const bu = sculpt([['c', 0, .01, .004, 0, -JB, .012, B.thigh, sk * 1.16]], { ...lo, paint: legC }), bl = sculpt([['c', 0, 0, 0, 0, -L * .26, -.022, sk * 1.14, sk * .86], ['c', 0, -L * .26, -.022, 0, -L + JB + ph, -.016, sk * .86, sk * .84], ['e', 0, -L + JB + ph, -.012 + pl * .25, pw, ph, pl]], down(JB));
  const legs = [[B.legX, B.legF, 1], [-B.legX, B.legF, 1], [B.legX * .92, B.legB, 0], [-B.legX * .92, B.legB, 0]].map(([x, z, f], i) => { const g = new THREE.Group(), k = new THREE.Group(); g.position.set(x, B.hip, z); torso.add(g); k.position.set(0, f ? -JF : -JB, f ? -.003 : .012); g.add(new THREE.Mesh(f ? fu : bu, fur), k); k.add(new THREE.Mesh(f ? fl : bl, fur)); return { g, k, front: !!f, side: x > 0 ? 1 : -1, i }; });
  // the collar: a flat band laid on the skin all the way round, and a brass tag
  {
    const F = solid(whole, { k: B.k, shag: B.shag }), N = 40, up = ax.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), B.band ? B.band[1] : 0), fw = new THREE.Vector3(0, 0, 1).addScaledVector(up, -up.z).normalize(), sd = new THREE.Vector3().crossVectors(up, fw), c0 = new THREE.Vector3(...B.neck).addScaledVector(ax, nl * (B.band ? B.band[0] : .5)), wd = B.rb * .1, th = B.rb * .035, q = new THREE.Vector3();
    const reach = h => { const R = []; for (let i = 0; i < N; i++) { const a = i / N * PI * 2, dx = sd.x * Math.sin(a) + fw.x * Math.cos(a), dy = sd.y * Math.sin(a) + fw.y * Math.cos(a), dz = sd.z * Math.sin(a) + fw.z * Math.cos(a); let r = B.rb * .2; const o = c0.clone().addScaledVector(up, h); for (let k = 0; k < 60; k++) { const d = F(o.x + dx * r, o.y + dy * r, o.z + dz * r); if (d > -.0002 || r > B.rb * 1.35) break; r += Math.max(.0004, -d * .7); } R.push(r); }
      let S = R; for (let k = 0; k < 5; k++) S = S.map((v, i) => Math.max(R[i], (S[(i + N - 1) % N] + v * 2 + S[(i + 1) % N]) / 4)); return S; };
    const lo2 = reach(-wd), mid = reach(0), hi2 = reach(wd), P = [], I = [], rows = [[-wd * 1.02, lo2, -th], [-wd, lo2, th * .7], [-wd * .55, mid.map((v, i) => v * .45 + lo2[i] * .55), th], [wd * .55, mid.map((v, i) => v * .45 + hi2[i] * .55), th], [wd, hi2, th * .7], [wd * 1.02, hi2, -th]];
    for (const [h, R, o] of rows) for (let i = 0; i < N; i++) { const a = i / N * PI * 2; q.copy(c0).addScaledVector(up, h).addScaledVector(sd, Math.sin(a) * (R[i] + o)).addScaledVector(fw, Math.cos(a) * (R[i] + o)); P.push(q.x, q.y, q.z); }
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N; I.push(a, b, a + N, b, b + N, a + N); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); skinned(g, new THREE.MeshStandardMaterial({ color: B.collar, roughness: .5, side: THREE.DoubleSide }));
    const tr = B.rb * .13, tg = new THREE.CylinderGeometry(tr, tr, .0022, 16).rotateX(PI / 2), at = c0.clone().addScaledVector(up, -wd).addScaledVector(fw, lo2[0] + th * 1.6); tg.translate(0, -tr * .8, 0).rotateX(-.12).translate(at.x, at.y, at.z); const k = bend(at.x, at.y, at.z); skinned(tg, new THREE.MeshStandardMaterial({ color: 0xe8c25a, roughness: .25, metalness: .7 }), new Float32Array(tg.attributes.position.count).fill(k));
  }
  // head
  const head = new THREE.Group(); head.position.set(...B.head); neck.add(head);
  const jl = Math.max(...B.jaw.map(b => b[0] === 'e' ? b[3] + b[6] : b[6] + b[8])), jw = Math.max(...B.jaw.map(b => b[0] === 'e' ? b[4] : b[1] ? 0 : b[7])), [, jy, jz] = B.jawAt, GUM = hex('#5a2a2c');
  // (the roof of his mouth is dark: you only see it when it's open)
  skin(B.skull, { k: B.ks, cell: Math.max(.0034, B.skull[0][4] / 12.5), paint: (x, y, z, a, b) => mix3(B.face(x, y, z), GUM, sm(-.55, -.8, b) * sm(jw * .95, jw * .7, Math.abs(x)) * sm(jz + jl * .98, jz + jl * .86, z) * sm(jz, jz + jl * .2, z)), rough: B.rough2, shag: B.shag2 }, head);
  const [ex, ey, ez, er] = B.eye, glint = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  const eyes = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * ex, ey, ez); head.add(g); g.add(new THREE.Mesh(new THREE.SphereGeometry(er, 14, 10), shiny)); const w = new THREE.Mesh(new THREE.SphereGeometry(er * .2, 6, 5), glint); w.position.set(er * .3, er * .42, er * .86); g.add(w); return g; });
  const [, ny, nz, ns] = B.nose, nose = new THREE.Mesh(sculpt([['e', 0, 0, 0, .0135 * ns, .0088 * ns, .008 * ns], ['e', .006 * ns, -.003 * ns, .002 * ns, .006 * ns, .005 * ns, .006 * ns], ['e', -.006 * ns, -.003 * ns, .002 * ns, .006 * ns, .005 * ns, .006 * ns]], { k: .004, cell: .0022 * ns, paint: () => [1, 1, 1] }), shiny); nose.position.set(0, ny, nz); head.add(nose);
  const eg = earGeom(B.ear), ears = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * B.earAt[0], B.earAt[1], B.earAt[2]); head.add(g); const e = new THREE.Mesh(eg, fur); e.rotation.set(B.earR[0], s * B.earR[1], -s * B.earR[2], 'YZX'); g.add(e); g.userData.s = s; return g; });
  const jaw = new THREE.Group(); jaw.position.set(...B.jawAt); head.add(jaw);
  const jc = hex(B.jawC || '#ecdcc8'), JF0 = solid(B.jaw, { k: .008 });
  skin(B.jaw, { k: .008, cell: .003, paint: (x, y, z, a, b) => mix3(jc, GUM, sm(.55, .8, b) * sm(jl * .97, jl * .88, z) * sm(jw * .95, jw * .75, Math.abs(x))) }, jaw);
  if (B.teeth) for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.0042, .015, 6), new THREE.MeshStandardMaterial({ color: 0xfbf6ea, roughness: .3 })); t.position.set(s * B.teeth, .019, .074); jaw.add(t); }
  // the tongue slides along a path that follows the jaw: along the floor of the mouth, over the lip and down the front
  // of his chin. Whatever length it is, it lies on what's under it.
  const tw = (B.tongue || .62) * jw, tk = Math.max(.0011, tw * .13), line = [];
  { const X = [-.7, -.35, 0, .35, .7].map(k => k * tw), top = z => { let m = -1; for (const x of X) { let y = .05; for (let i = 0; i < 40 && y > -.03; i++) { const d = JF0(x, y, z); if (d < .0002) break; y -= Math.max(.0004, d * .8); } if (y > -.03) m = Math.max(m, y); } return m; }, front = y => { let m = -1; for (const x of X) { let z = jl + .03; for (let i = 0; i < 40 && z > 0; i++) { const d = JF0(x, y, z); if (d < .0002) break; z -= Math.max(.0004, d * .8); } m = Math.max(m, z); } return m; };
    let zt = 0, yt = 0; for (let z = jl * .15; z < jl; z += jl * .05) { const y = top(z); if (y < -.02 || (zt && y < yt - jl * .07)) break; line.push([y + tk, z]); zt = z; yt = y; }
    let far = zt; for (let y = yt - tk; y > yt - jl * 1.1; y -= jl * .05) { far = Math.max(far, front(y)); line.push([y, far + tk * 1.15]); }
    for (let k = 0; k < 3; k++) for (let i = 1; i < line.length - 1; i++) { const l = line[i]; l[0] = (line[i - 1][0] + l[0] * 2 + line[i + 1][0]) / 4; l[1] = Math.max(l[1] * (i > line.length * .5 ? 1 : 0), (line[i - 1][1] + l[1] * 2 + line[i + 1][1]) / 4); }
    line.lip = 0; line.L = [0]; for (let i = 1; i < line.length; i++) { line.L.push(line.L[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])); if (line[i][1] <= zt + 1e-6) line.lip = line.L[i]; } }
  const TU = 8, TV = 18, tp = new Float32Array((TU + 1) * (TV + 1) * 3), tgx = new THREE.BufferGeometry(), ti = []; tgx.setAttribute('position', new THREE.BufferAttribute(tp, 3)); for (let j = 0; j < TV; j++) for (let i = 0; i < TU; i++) { const q = j * (TU + 1) + i; ti.push(q, q + TU + 1, q + 1, q + 1, q + TU + 1, q + TU + 2); } tgx.setIndex(ti);
  pink.side = THREE.DoubleSide; const tongue = new THREE.Mesh(tgx, pink); jaw.add(tongue); tongue.frustumCulled = false;
  const along = d => { const T = line.L; let i = 1; while (i < T.length - 1 && T[i] < d) i++; const k = clamp((d - T[i - 1]) / Math.max(1e-6, T[i] - T[i - 1]), 0, 1); return [lerp(line[i - 1][0], line[i][0], k), lerp(line[i - 1][1], line[i][1], k), Math.atan2(line[i][1] - line[i - 1][1], line[i][0] - line[i - 1][0])]; };
  // out: 0 tucked in behind the lip, 1 lolling right out
  let was = -9; const loll = out => { if (Math.abs(out - was) < .004) return; was = out; const end = lerp(line.lip * .82, Math.min(line.L[line.L.length - 1], line.lip + jl * (B.loll || .5)), out);
    for (let j = 0; j <= TV; j++) { const v = 1 - Math.pow(1 - j / TV, 1.6), d = end * v, [y, z, a] = along(d), e = clamp((end - d) / (tw * 1.7), 0, 1), w = tw * Math.sqrt(e * (2 - e)) * (.84 + .16 * sm(tw * 3, tw * 1.2, end - d)); for (let i = 0; i <= TU; i++) { const u = i / TU * 2 - 1, up = tk * (.55 + .5 * Math.sqrt(1 - Math.min(1, u * u)) - .35 * Math.exp(-u * u * 30)), o = (j * (TU + 1) + i) * 3; tp[o] = u * w; tp[o + 1] = y + Math.sin(a) * up; tp[o + 2] = z - Math.cos(a) * up; } }
    tgx.attributes.position.needsUpdate = true; tgx.computeVertexNormals(); };
  const mouth = new THREE.Object3D(); mouth.position.set(...B.mouth); head.add(mouth);
  const tail = new THREE.Group(); tail.position.set(...B.tailAt); torso.add(tail);
  skin(B.tail, { k: .008, cell: .0036, paint: B === BREEDS.corgi ? () => WHITE : (x, y, z) => B.coat(0, .05, -.05) }, tail);
  const dim = { stand: L - B.hip, sit: .9 * B.rb + .435 * B.zb + .004, sitZ: -.03, lie: B.rb + .012, beg: .436 * B.rb + .9 * B.zb + .006 + (B === BREEDS.chihuahua ? .021 : 0), begZ: -.05, neckZ: B.neck[2], neckY: B.neck[1] + B.head[1], hipF: [B.hip, B.legF], leg: L, rb: B.rb, reach: B.reach, r: B.r, ear: 0, wiggle: B.wiggle || 0, shadow: B.shadow };
  return { torso, neck, head, jaw, tongue, loll, tail, ears, eyes, legs, mouth, dim };
}

export function buildDog(scene, breed = 'scottie') {
  const root = new THREE.Group(); scene.add(root);
  const { torso, neck, head, jaw, tongue, loll, tail, ears, eyes, legs, mouth, dim: K } = body(root, BREEDS[breed]);
  const D = {
    breed, B: BREEDS[breed], K, root, torso, neck, head, jaw, tongue, tail, ears, legs, mouth,
    pos: new THREE.Vector3(1.4, 0, -5), yaw: PI, speed: 0, gait: 0,
    sitK: 0, lieK: 0, begK: 0, bowK: 0, rollK: 0, squint: 0, hy: 0, hp: 0, hr: 0, jawK: 0, tongueK: 0, earK: 0, wagK: .3, twitch: 0, shakeK: 0, gnawK: 0, chompAt: 0,
    gk: 0, rollDir: 1, seed: Math.random() * 20, run: 0, onStep: null, onChomp: null,
  };
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), mb = new THREE.Matrix4();

  // ctl: { goal, speed, arrive, face, pose: 'stand'|'sit'|'lie'|'beg', act, wag, obst, bounds }
  D.update = (dt, t, ctl) => {
    // --- getting about ---
    let want = 0, turnTo = null;
    if (ctl.goal) {
      tmp.set(ctl.goal.x - D.pos.x, 0, ctl.goal.z - D.pos.z); const dist = tmp.length();
      if (dist > (ctl.arrive || .08)) {
        tmp.divideScalar(dist);
        // steer around trees, posts and benches
        for (const o of ctl.obst || []) {
          tmp2.set(D.pos.x - o.x, 0, D.pos.z - o.z); const d = tmp2.length() - o.r, near = o.soft ? .25 : .7;
          if (d < near) { tmp2.normalize(); const side = new THREE.Vector3(-tmp.z, 0, tmp.x); const s = Math.sign(side.dot(tmp2)) || 1; tmp.addScaledVector(side, s * (near - d) * 2.2).addScaledVector(tmp2, Math.max(0, .25 - d) * 4); }
        }
        tmp.normalize(); turnTo = Math.atan2(tmp.x, tmp.z);
        want = (ctl.speed || .6) * clamp(dist / .45, .3, 1);
      }
    }
    const moving = want > .02 || D.speed > .05;
    if (turnTo == null && ctl.face && !moving) {
      const a = Math.atan2(ctl.face.x - D.pos.x, ctl.face.z - D.pos.z);
      if (Math.abs(angDiff(D.yaw, a)) > (ctl.faceBody || .9)) turnTo = a; // turn the body only when the head can't reach
    }
    if (turnTo != null) {
      const da = angDiff(D.yaw, turnTo), rate = (moving ? 4 + D.speed * 2 : 3.2) * dt;
      D.yaw += clamp(da, -rate, rate);
      if (Math.abs(da) > 1.3) want *= .35; // slow down to turn round
      if (!moving && Math.abs(da) > .05) D.turning = Math.sign(da); else D.turning = 0;
    } else D.turning = 0;
    if (D.sitK > .4 || D.lieK > .4 || D.begK > .3 || D.rollK > .2) want = 0; // gets up first
    // nobody runs at one steady speed: it surges and slackens, and after a while a short-legged dog has to ease off
    const G = D.B.gait; D.run = want > 1.3 ? D.run + dt : Math.max(0, D.run - dt * .7);
    if (want > .25) want *= 1 + .13 * Math.sin(t * 1.15 + D.seed) + .08 * Math.sin(t * 2.9 + D.seed * 3); if (want > 1.2 && !ctl.keen) want *= 1 - .42 * clamp((D.run - D.B.puff) / 2, 0, 1);
    D.speed = damp(D.speed, want, want > D.speed ? G.pick : 6, dt);
    D.pos.x += Math.sin(D.yaw) * D.speed * dt; D.pos.z += Math.cos(D.yaw) * D.speed * dt;
    for (const o of ctl.obst || []) { tmp2.set(D.pos.x - o.x, 0, D.pos.z - o.z); const d = tmp2.length(); if (d < o.r * .8) { tmp2.multiplyScalar((o.r * .8 - d) / Math.max(d, .001)); D.pos.add(tmp2); } }
    if (ctl.bounds) { const B = ctl.bounds; D.pos.x = clamp(D.pos.x, B.x0, B.x1); D.pos.z = clamp(D.pos.z, B.z0, B.z1); }

    // --- posture ---
    const pose = D.speed > .08 || want > .02 ? 'stand' : (ctl.pose || 'stand');
    // over on his back: he lies down first, then flops over; and rolls back again before he gets up
    const belly = pose === 'belly', down = pose === 'lie' || belly || D.rollK > .12;
    if (belly && D.rollK < .02 && ctl.face) D.rollDir = Math.sign(Math.cos(D.yaw) * (ctl.face.x - D.pos.x) - Math.sin(D.yaw) * (ctl.face.z - D.pos.z)) || 1;   // whichever way shows you his tummy
    D.sitK = damp(D.sitK, pose === 'sit' ? 1 : 0, 5, dt); D.lieK = damp(D.lieK, down ? 1 : 0, down ? 4 : 6, dt); D.begK = damp(D.begK, pose === 'beg' ? 1 : 0, 5, dt); D.bowK = damp(D.bowK, pose === 'bow' ? 1 : 0, 7, dt);
    D.rollV = (D.rollV || 0) + ((belly && D.lieK > .8 ? 1 : 0) - D.rollK) * 26 * dt; D.rollV *= Math.exp(-dt * 7.5); D.rollK = clamp(D.rollK + D.rollV * dt, 0, 1.06);
    const sk = D.sitK, lk = D.lieK, bk = D.begK, run = clamp(D.speed / 3, 0, 1);
    // Walking and trotting, diagonal pairs of legs go together. Faster than that it's a gallop: both back legs, then both
    // front ones, with the whole dog rocking and leaving the ground. The feet keep pace with the grass until the legs
    // are going as fast as they can.
    const v = D.speed + (D.turning ? .28 : 0); D.gk = damp(D.gk, D.speed > G.gallop ? 1 : 0, 5, dt); const gk = D.gk;
    const stride = v < .04 ? 0 : lerp(lerp(.2, .56, clamp(v / 1.6, 0, 1)), .78, gk) * clamp(v / .25, 0, 1);
    D.gait += dt * Math.min(G.max * lerp(1, .74, gk), v * PI / (2 * Math.max(.2, stride) * K.leg)); const ph = D.gait, mv = clamp(v / .5, 0, 1);
    const bob = lerp(Math.abs(Math.sin(ph)) * G.bounce * .55 * clamp(v / 1.2, 0, 1), (.5 + .5 * Math.sin(ph + 2.4)) * G.bounce * 2.1, gk);
    const breathe = Math.sin(t * (ctl.act === 'pant' ? 13 : 3.2)) * (ctl.act === 'pant' ? .0035 : .0015);
    let ty = K.stand - .004 * mv + bob + breathe, tz = 0, pitch = gk * .15 * Math.sin(ph + .5);
    ty = lerp(ty, K.sit, sk); tz = lerp(tz, K.sitZ, sk); pitch = lerp(pitch, -.45, sk);
    ty = lerp(ty, K.lie, lk); pitch = lerp(pitch, 0, lk);
    ty = lerp(ty, K.beg, bk); tz = lerp(tz, K.begZ, bk); pitch = lerp(pitch, -1.12, bk);
    // "play with me": elbows on the grass, bottom in the air
    const wk = D.bowK; ty -= K.stand * .2 * wk; pitch += .42 * wk;
    const ro = D.rollK; if (ro > .001) { ty = lerp(ty, K.rb * .92, clamp(ro, 0, 1)) + Math.sin(clamp(ro, 0, 1) * PI) * .012; pitch = lerp(pitch, 0, clamp(ro, 0, 1)); }
    torso.position.set(0, ty, tz); torso.rotation.x = pitch; torso.rotation.z = D.rollDir * ro * (2.15 + (ctl.kick ? Math.sin(t * 6.5) * .07 : Math.sin(t * 1.3) * .035)) + Math.sin(ph) * G.roll * mv * (1 - sk) * (1 - lk) + (ctl.joy ? (ctl.lean || 0) * -.07 * (1 - lk) : 0);
    // body twists against the head when he shakes something
    torso.rotation.y = -Math.sin(t * 38) * .12 * D.shakeK + (K.wiggle ? Math.sin(t * (7 + D.wagK * 11)) * .07 * D.wagK * K.wiggle * (1 - lk) : 0);
    // when sitting, the front legs are as long as it takes to reach the ground
    const sitLeg = clamp((ty + K.hipF[0] * Math.cos(pitch) - K.hipF[1] * Math.sin(pitch)) / K.leg, .6, 1.4);
    for (const L of legs) {
      const p = ph + lerp((L.front ? 0 : PI) + (L.side > 0 ? 0 : PI), (L.front ? PI + .4 : 0) + (L.side > 0 ? .55 : 0), gk);
      // back along the ground, then picked up, bent and swung through
      let rx = Math.sin(p) * stride - pitch - (L.front ? .06 : -.05) * gk, kx = Math.max(0, -Math.cos(p)) * (.45 + stride * 1.15) * mv, rz = 0, sy = 1;
      if (L.front) {
        rx = lerp(rx, -pitch, sk); sy = lerp(1, sitLeg, sk); kx = lerp(kx, 0, sk);
        rx = lerp(rx, .22, lk); kx = lerp(kx, -1.66, lk);                       // elbows down, forearms out in front
        rx = lerp(rx, -.75, bk); kx = lerp(kx, 1.35, bk);                       // paws tucked up, begging
        rx = lerp(rx, -.55 - pitch, wk); kx = lerp(kx, -.95, wk);
      } else {
        rx = lerp(rx, -1.35, sk); kx = lerp(kx, .62, sk);
        rx = lerp(rx, -1.25, lk); kx = lerp(kx, 1.35, lk); rz = lerp(0, L.side * .5, lk);
        rx = lerp(rx, -.5 - pitch * .2, bk); kx = lerp(kx, .35, bk);
      }
      if (ro > .001) { // limp and folded, except the one that can't help kicking when you find the spot
        const w = Math.sin(t * 1.7 + L.i * 2.1) * .09, z = L.kick ? Math.sin(t * 27) * .42 : 0, q = clamp(ro, 0, 1);
        rx = lerp(rx, (L.front ? -.35 : -.55) + w + z, q); kx = lerp(kx, (L.front ? 1.55 : 1.15) + w - z * .8, q); rz = lerp(rz, L.side * (L.front ? .12 : .42), q);
      }
      L.g.rotation.set(rx, 0, rz); L.k.rotation.x = kx; L.g.scale.y = sy;
    }

    // --- head, jaw, ears, tail ---
    let hy = 0, hp = 0, hr = 0, jawT = .02, tongueT = 0, earT = 0;
    if (ctl.face) {
      root.updateMatrixWorld(); tmp.copy(ctl.face); neck.parent.worldToLocal(tmp); tmp.sub(neck.position);
      hy = clamp(Math.atan2(tmp.x, tmp.z), -1.1, 1.1); hp = clamp(-Math.atan2(tmp.y - K.neckY, Math.hypot(tmp.x, tmp.z)), -.5, .9);
    }
    const act = ctl.act;
    if (act === 'sniff') { hp = .95 + Math.sin(t * 17) * .05; hy += Math.sin(t * 1.3) * .3; }
    if (act === 'grab') { hp = 1.05; jawT = .45; }
    if (act === 'carry') { hp = -.12 + Math.sin(ph) * .04; jawT = .16; }
    if (act === 'tug') { hp = -.08 + Math.sin(t * 6.3) * .1; hr = Math.sin(t * 9) * .22; jawT = .13; hy *= .4; earT = -.8; }
    if (act === 'pant') { jawT = .26 + Math.sin(t * 13) * .05; tongueT = 1; }
    if (act === 'perk') { earT = 1; hr = .28 * Math.sin(t * 1.5 + .4); }
    if (act === 'lick') { jawT = .14; tongueT = Math.sin(t * 9) > 0 ? 1.2 : .2; }
    if (act === 'gnaw') { hp = .62; hr = .5; hy = .3; jawT = Math.sin(t * 8.5) > -.1 ? .32 : .02; }
    if (act === 'present') { jawT = .14; hp = lerp(-.25, .25, bk); }
    if (act === 'gulp') { hp = -.35 + Math.sin(t * 7) * .15; jawT = Math.sin(t * 7) > 0 ? .3 : 0; }
    // being stroked: he tips his head into your hand and his eyes go narrow
    const jo = ctl.joy || 0; if (jo) { const l = ctl.lean || 0; hr += l * .4; hy -= l * .22; hp += -.16 + .05 * Math.sin(t * 2.1); earT -= .9; }
    if (ro > .001) { const q = clamp(ro, 0, 1); hy *= 1 - q; hp = lerp(hp, .9, q); hr *= 1 - q; }
    D.squint = damp(D.squint, ctl.shut ? 1 : jo > .15 ? .8 : 0, 7, dt); for (const e of eyes) e.scale.y = 1 - D.squint * .84;
    for (const L of legs) L.kick = !!ctl.kick && !L.front && L.side === -D.rollDir;
    D.shakeK = damp(D.shakeK, act === 'shake' ? 1 : 0, 9, dt); D.gnawK = damp(D.gnawK, act === 'gnaw' ? 1 : 0, 6, dt);
    if (D.shakeK > .01) { hp = lerp(hp, .3, D.shakeK); jawT = lerp(jawT, .16, D.shakeK); }
    const hk = jo ? 11 : 7; D.hy = damp(D.hy, hy, hk, dt); D.hp = damp(D.hp, hp, hk, dt); D.hr = damp(D.hr, hr, jo ? 9 : 6, dt);
    neck.rotation.set(D.hp * .45, D.hy * .4, 0);
    head.rotation.set(D.hp * .6, D.hy * .6 + Math.sin(t * 40) * .72 * D.shakeK, D.hr + Math.sin(t * 40 + 1.1) * .3 * D.shakeK);
    // on his back: his head lolls on the grass, tipped over, still looking at you
    if (ro > .001 && ctl.face) {
      root.position.copy(D.pos); root.rotation.y = D.yaw; root.updateMatrixWorld(); neck.getWorldQuaternion(qa); head.getWorldPosition(tmp);
      const fx = Math.sin(D.yaw), fz = Math.cos(D.yaw); tmp2.copy(ctl.face).sub(tmp).setY(0).normalize(); tmp2.x += fx * .45; tmp2.z += fz * .45; tmp2.y = .12 + Math.sin(t * .9) * .05; tmp2.normalize();
      const up = tmp.set(fx * .75, .62 + (ctl.kick ? Math.sin(t * 6.5) * .08 : 0), fz * .75).normalize(), sx = new THREE.Vector3().crossVectors(up, tmp2).normalize(); up.crossVectors(tmp2, sx);
      qb.setFromRotationMatrix(mb.makeBasis(sx, up, tmp2)); head.quaternion.slerp(qa.invert().multiply(qb), clamp(ro, 0, 1));
    }
    // chewing tugs the head back each time the jaws close
    if (D.gnawK > .1) neck.position.z = K.neckZ - (Math.sin(t * 8.5) > -.1 ? 0 : .012) * D.gnawK; else neck.position.z = K.neckZ;
    const wasOpen = D.jawK > .2; D.jawK = damp(D.jawK, jawT, 22, dt); jaw.rotation.x = D.jawK;
    if (wasOpen && D.jawK <= .2 && (act === 'gnaw') && D.onChomp) D.onChomp();
    D.tongueK = damp(D.tongueK, tongueT, 10, dt); D.tongue.visible = D.tongueK > .05;
if (D.tongue.visible) loll(clamp(D.tongueK + (act === 'pant' ? Math.sin(t * 13 + .8) * .1 - .1 : 0), 0, 1));
    D.earK = damp(D.earK, earT - D.shakeK * .8, 8, dt);
    D.twitch -= dt; if (D.twitch < -3 - Math.random() * 4) D.twitch = .25;
    for (const e of ears) e.rotation.set(-.12 - D.earK * .12 + (D.twitch > 0 && e.userData.s > 0 ? Math.sin(t * 50) * .25 : 0), 0, e.userData.s * (K.ear - D.earK * .12));
    D.wagK = damp(D.wagK, ctl.wag == null ? .3 : ctl.wag, 3, dt);
    const wf = 7 + D.wagK * 11, wa = .12 + D.wagK * .5;
    tail.rotation.set(-.3 + lk * .9 + sk * .5, 0, Math.sin(t * wf) * wa);

    root.position.copy(D.pos); root.rotation.y = D.yaw;
    if (D.speed > .3 && D.onStep && Math.floor(ph / PI) !== D.lastStep) { D.lastStep = Math.floor(ph / PI); D.onStep(D.speed); }
  };
  D.mouthPose = (p, q) => { root.updateMatrixWorld(true); mouth.getWorldPosition(p); mouth.getWorldQuaternion(q); };
  // which part of him a ray goes through: his 'head', 'body', or nothing
  D.hit = (ray, slack = 0) => { root.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3(); head.getWorldPosition(a); torso.getWorldPosition(b); const s = K.r + slack; return ray.distanceToPoint(a) < s * .55 ? 'head' : ray.distanceToPoint(b) < s * .95 ? 'body' : null; };
  D.headPos = p => { head.getWorldPosition(p); return p; };
  root.position.copy(D.pos); root.rotation.y = D.yaw;
  return D;
}
