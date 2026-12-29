// The Desk: Cornelius, a big, round librarian behind his counter. Kind and calm until you give him reasons not to be (`atRest`). Units are metres (hall.js stands him in the shared room).
// Every bit of his face and pose is a number on a spring (`K`); a mood just sets where the springs are pulling.
// What he says and when lives in repair.js: this file only knows how to act it out.
import * as THREE from 'three';
import * as Rack from './rack.js';
import { make } from './props.js';
import { hammerModel, HALF } from './hammer.js';
import * as Knock from './knock.js';

export const WALL = -.95, FROM = 2.93;             // where his wall is, and about how far away you stand (hall.js)
export const TOP = 1.06;                                  // counter top
export const HEAD = new THREE.Vector3(0, 1.61, .015);     // middle of his head when he stands up straight
const NECK = -.16;                                 // where the head turns, below that
const MOUTH = -.082, DROP = .135;                  // mouth line, and how far the jaw can fall (metres at jaw = 1)
export const EYE = .038;                                  // height of his eyes on his face
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- the shape of his head: wide at the jowls, narrower on top ---------------- */
//            y     half width  front   back
const PROF = [[-.205, 0, .05, 0], [-.196, .068, .098, .04], [-.168, .124, .127, .072], [-.125, .16, .14, .096], [-.075, .171, .144, .115], [-.025, .162, .138, .13],
  [.025, .146, .131, .136], [.075, .138, .13, .136], [.122, .123, .117, .124], [.162, .094, .088, .097], [.19, .054, .05, .058], [.2, 0, 0, 0]];
export function prof(y) {
  let i = 0; while (i < PROF.length - 2 && PROF[i + 1][0] < y) i++;
  const a = PROF[Math.max(0, i - 1)], b = PROF[i], c = PROF[i + 1], d = PROF[Math.min(PROF.length - 1, i + 2)], t = clamp((y - b[0]) / (c[0] - b[0]), 0, 1);
  return [1, 2, 3].map(k => { const m0 = (c[k] - a[k]) / (c[0] - a[0]) * (c[0] - b[0]), m1 = (d[k] - b[k]) / (d[0] - b[0]) * (c[0] - b[0]), t2 = t * t, t3 = t2 * t; return Math.max(0, (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m1); });
}
export const frontZ = (x, y) => { const [w, f] = prof(y); return f * Math.sqrt(Math.max(.02, 1 - (x / w) * (x / w))); };
// where a point on the closed-mouth face goes when the jaw drops, and back
const unJaw = (y, J) => y > MOUTH ? y : Math.min(MOUTH, y + J * DROP);
const Y0 = PROF[0][0], Y1 = PROF[PROF.length - 1][0];
function headGeom() {
  const NY = 48, NA = 56, p = [], q = [], uv = [], ix = [];
  for (let j = 0; j <= NY; j++) {
    const t = j / NY, y = lerp(Y0, Y1, (1 - Math.cos(t * Math.PI)) / 2 * .5 + t * .5), [w, f, b] = prof(y);
    for (let i = 0; i <= NA; i++) {
      const a = i / NA * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), x = s * w, z = c > 0 ? c * f : c * b;
      p.push(x, y, z); uv.push(i / NA, (y - Y0) / (Y1 - Y0));
      const k = 1 - sm(MOUTH - .02, MOUTH + .006, y), fr = sm(-.6, .3, c);      // the front of the jaw swings down; the back of the head stays put
      q.push(x * (1 - .1 * k * fr), y - DROP * k * lerp(.2, 1, fr), z - .012 * k * fr);
    }
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const mk = arr => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const g = mk(p), o = mk(q); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  for (const h of [g, o]) { const n = h.attributes.normal; for (let j = 0; j <= NY; j++) { const a = j * (NA + 1), b = a + NA, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  g.morphAttributes.position = [o.attributes.position]; g.morphAttributes.normal = [o.attributes.normal];
  return g;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
// flushed cheeks and nose, tired shadows under his eyes (u 0/1 is the middle of his face)
function faceTex() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#e9b08c'; g.fillRect(0, 0, w, h);
    const Y = y => h - (y - Y0) / (Y1 - Y0) * h, blot = (u, y, r, c, sq = 1) => { for (const o of [0, w]) { g.save(); g.translate(u * w + o, Y(y)); g.scale(1, sq); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(210,100,80,0)'); g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); } };
    blot(.135, -.035, 46, 'rgba(222,88,70,.55)'); blot(-.135, -.035, 46, 'rgba(222,88,70,.55)'); blot(0, 0, 30, 'rgba(222,88,70,.4)'); blot(0, .15, 90, 'rgba(255,225,200,.35)', .5);
    for (const s of [-1, 1]) blot(s * .073, EYE - .055, 26, 'rgba(120,70,90,.42)', .5);
    // his beard never quite goes away, however often he shaves
    let q = 9; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 1500; i++) { const u = (r() - .5) * .5, y = -.2 + r() * .13; g.fillStyle = `rgba(80,56,56,${.1 + r() * .16})`; g.fillRect(((u + 1) % 1) * w, Y(y), 1.4, 1.4); }
  });
}
// a teal cardigan that no longer quite does up over his shirt (the middle of the picture is his front)
function cardiTex() {
  return canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#2c6f73'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.13)'; for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 4, h); g.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 3);
    const m = w / 2, edge = y => 62 - 34 * sm(120, 250, y) + 40 * sm(250, 470, y);      // done up at one brave button
    const side = (pad, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(m - edge(0) - pad, 0); for (let y = 0; y <= h; y += 8) g.lineTo(m - edge(y) - pad, y); for (let y = h; y >= 0; y -= 8) g.lineTo(m + edge(y) + pad, y); g.fill(); };
    side(20, '#1f5458'); side(0, '#f3e9d3');
    g.strokeStyle = 'rgba(120,96,64,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(m, 0); g.lineTo(m, h); g.stroke();
    g.lineWidth = 1.6; for (const y of [150, 330, 420]) { g.strokeStyle = 'rgba(120,96,64,.35)'; for (const s of [-1, 1]) for (const d of [-14, 0, 14]) { g.beginPath(); g.moveTo(m + s * 5, y); g.lineTo(m + s * 44, y + d * 1.6); g.stroke(); } g.fillStyle = '#b79f74'; g.beginPath(); g.arc(m, y, 6, 0, 7); g.fill(); }
    g.fillStyle = '#e0b04c'; g.beginPath(); g.arc(m + 2, 246, 12, 0, 7); g.fill(); g.fillStyle = '#8a6420'; for (const d of [-3, 3]) { g.beginPath(); g.arc(m + 2 + d, 246, 1.8, 0, 7); g.fill(); }
    g.strokeStyle = '#1f5458'; g.lineWidth = 5; g.beginPath(); g.moveTo(m + 14, 246); g.lineTo(m + 46, 246); g.stroke();
    // a breast pocket with pens
    g.fillStyle = '#255f63'; g.fillRect(m + 158, 150, 72, 74); g.fillStyle = '#1f5458'; g.fillRect(m + 158, 150, 72, 10); for (const [x, c] of [[172, '#c0392b'], [188, '#e8c14a'], [205, '#e9e2d0']]) { g.fillStyle = c; g.fillRect(m + x, 122, 8, 30); }
  });
}
const PERM = Array.from({ length: 400 }, (_, i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); });
let pi = 0; const rnd = () => PERM[pi = (pi + 1) % 400];      // the same curls every time


/* ---------------- moods ---------------- */
// mouth: jaw 0-1, mw width, smile -1 to 1, wave (one side up, the other down), wob (quivering), gr lips pulled back, cl teeth clenched together, sq squarer corners
// eyes: two small black dots with a worry line under each. eye how alarmed they look (1 = normal), lid (0 wide open, 1 shut), low (worry lines pushed up), pup dot size,
// pop his eyes bulge right out, whites and all (only when it's really serious), tw one eye twitching, lx/ly where he looks. brows: by up, ba angry (+) or worried (-), bs one up
// head hx/hy/hz nod/turn/tilt, fw leaning in, y sinking behind the counter, sway, shake, puff cheeks full of air. hair standing up, tie flying up, gl glasses slipping (-) or hopping (+)
// diz his eyes going round and round. sweat, tears, pale (1 as a sheet, -1 beetroot), zoom how close the camera gets
const REST = { jaw: 0, mw: .055, smile: .1, wave: 0, wob: .3, zig: 0, gr: 0, cl: 0, sq: 0, eye: 1, pop: 0, lid: .1, low: .1, pup: 1, tw: 0, by: .004, ba: -.95, bs: 0, lx: 0, ly: 0, hx: 0, hy: 0, hz: 0, fw: 0, y: 0, sway: 0, shake: .04, puff: 0, hair: 0, tie: 0, gl: 0, sweat: 0, tears: 0, pale: 0, zoom: 0, diz: 0, hands: 'wring' };
const MOOD = {
  idle: { zig: 1, gr: .7, cl: 1, sq: .9, mw: .074, smile: -.1 },
  greet: { smile: .8, by: .012, ba: -.2, hz: .05, mw: .068, hands: 'rest' },
  brace: { gr: .7, cl: 1, sq: .8, mw: .07, eye: 1.12, lid: .1, by: .014, ba: -.8, fw: -.04, hz: .08, sweat: .35, hands: 'chest' },
  peer: { smile: -.35, wob: .5, zig: 1, gr: .68, cl: 1, sq: .9, lid: .1, low: .3, ba: -.7, by: .006, ly: -.75, hx: .17, fw: .05, gl: -.35, mw: .066, zoom: .35, sweat: .3, hands: 'hold' },
  poke: { smile: -.4, wob: .5, zig: 1, gr: .68, cl: 1, sq: .9, lid: .1, low: .2, by: .014, ba: -.8, ly: -.95, hx: .26, fw: .07, gl: -.45, mw: .062, zoom: .3, sweat: .3, hands: 'poke' },
  // the faces he pulls at the damage
  grimace: { gr: 1.25, cl: 1, sq: 1, mw: .102, smile: .3, eye: 1.36, lid: 0, low: 0, pup: .55, by: .03, ba: -.35, fw: .04, hair: .25, sweat: .7, shake: .3, zoom: .9, hands: 'rest' },
  wobble: { jaw: .3, gr: .8, cl: .3, wave: 1, wob: 1, sq: .9, mw: .108, smile: -.15, eye: 1.18, lid: .06, low: .3, pup: .55, tw: 1, by: .022, ba: -.7, bs: .5, hz: .13, hair: .2, sweat: .9, shake: .4, zoom: .9, hands: 'chest' },
  nails: { jaw: .1, gr: .7, cl: .6, sq: .4, mw: .052, eye: 1.5, lid: 0, low: 0, pup: .42, by: .036, ba: -.8, hx: .06, hair: .55, sweat: .8, shake: .8, tie: .2, zoom: .85, hands: 'nails' },
  scream: { jaw: 1, gr: .5, sq: .35, mw: .078, smile: -.2, eye: 1.5, lid: 0, low: 0, pup: .36, by: .045, ba: -.6, hx: -.08, fw: -.03, hair: 1.1, tie: 1, gl: 1, shake: 1, sweat: .5, zoom: .55, hands: 'beside' },
  wail: { jaw: .66, gr: .5, sq: .75, wave: -.25, wob: 1, mw: .1, smile: -1, eye: 1.02, lid: .3, low: .6, by: .03, ba: -1.25, hx: -.2, hz: -.08, tears: 1, pale: -.3, shake: .35, zoom: .7, hands: 'chest' },
  peek: { gr: .9, cl: 1, sq: .8, mw: .07, eye: 1.42, lid: 0, pup: .5, by: .02, ba: -.8, hz: -.07, hair: .35, shake: .5, zoom: .85, hands: 'peek' },
  swoon: { jaw: .2, wave: .4, wob: 1, mw: .058, smile: -.4, eye: 1.08, lid: .42, low: .1, pup: .8, ly: 1.2, by: .026, ba: -1, hx: -.16, hz: .2, sway: 1, pale: 1, sweat: .6, zoom: .6, hands: 'swoon' },
  hide: { mw: .05, gr: .5, cl: 1, eye: 1.45, lid: 0, low: 0, pup: .45, by: .02, ba: -.8, y: -.3, hair: .3, shake: .6, hx: .1, zoom: .55, hands: 'grip' },
  puffed: { mw: .02, smile: -.3, puff: 1, eye: 1.38, lid: 0, low: .15, pup: .5, by: .026, ba: -.3, pale: -1, shake: .7, sweat: 1, hair: .3, zoom: .9, hands: 'rest' },
  faint: { jaw: .15, mw: .045, wave: .3, lid: .6, ly: 1.7, pale: 1, y: -1.02, hz: .5, hands: 'beside' },
  // pulling himself together
  breathe: { mw: .024, smile: 0, puff: .5, lid: .95, low: .3, by: .012, ba: -.5, hx: -.07, sweat: .4, zoom: .4, hands: 'chest' },
  give: { smile: -.1, zig: 1, gr: .68, cl: 1, sq: .9, mw: .07, wob: .6, lid: .1, low: .2, ly: -.4, hx: .08, sweat: .3, hands: 'take' },
  proud: { smile: .7, wave: .35, wob: .7, gr: .75, cl: 1, sq: .5, mw: .095, eye: 1.1, lid: .14, low: .3, by: .018, ba: -.5, hx: -.05, hz: .06, sweat: .3, tears: 0, zoom: .15, hands: 'show' },
  thumb: { smile: .5, wave: .8, wob: .8, gr: .85, cl: .75, sq: .8, mw: .104, eye: 1.14, lid: .12, low: .32, pup: .75, tw: .6, by: .02, ba: -.5, bs: .4, hz: .1, sweat: .5, zoom: .4, hands: 'thumb' },
  // on a good day (v59): the same man with his shoulders down
  hi: { smile: .85, mw: .07, wob: 0, by: .016, ba: -.12, hz: .07, shake: 0, hands: 'wave' },
  nod: { smile: .7, mw: .064, wob: 0, by: .01, ba: -.2, hx: .07, shake: 0, hands: 'rest' },
  study: { smile: .12, mw: .046, wob: 0, low: .15, ba: -.3, by: .006, ly: -.75, hx: .17, fw: .05, gl: -.4, shake: 0, zoom: .35, hands: 'hold' },
  tut: { smile: .15, mw: .046, wob: 0, low: .15, ba: -.3, by: .01, ly: -.9, hx: .24, fw: .06, gl: -.45, shake: 0, zoom: .35, hands: 'poke' },
  hmm: { smile: -.1, wave: .55, mw: .044, wob: 0, by: .014, ba: -.15, bs: .9, hz: .13, lx: .35, ly: .3, shake: 0, zoom: .7, hands: 'hold' },
  wince: { smile: -.35, gr: .75, cl: 1, sq: .8, mw: .066, wob: .1, lid: .3, low: .5, by: .012, ba: -.85, hx: -.05, hz: -.08, shake: 0, zoom: .7, hands: 'hold' },
  strain: { smile: .75, gr: .95, cl: 1, sq: .8, mw: .09, wob: .5, eye: 1.2, lid: .04, low: .25, pup: .7, tw: 1, by: .024, ba: -.35, bs: .4, shake: .25, sweat: .6, hair: .15, zoom: .85, hands: 'rest' },
  settle: { smile: .35, mw: .05, wob: 0, lid: .95, low: .2, by: .01, ba: -.25, hx: -.04, shake: 0, zoom: .4, hands: 'rest' },
  reach: { smile: .3, mw: .05, wob: 0, ba: -.3, by: .006, ly: -1, hx: .34, hz: .12, y: -.36, shake: 0, hands: 'down' },
  dash: { jaw: .75, gr: .5, sq: .4, mw: .08, smile: -.3, wob: .6, eye: 1.45, lid: 0, low: 0, pup: .45, by: .04, ba: -.7, hair: .9, tie: 1, sweat: .9, shake: .5, hands: 'beside' },
  tinker: { smile: -.2, wob: .3, zig: .6, gr: .5, cl: 1, sq: .9, mw: .066, by: .01, ba: -.6, hx: .08, hair: .3, sweat: .6, shake: .05, hands: 'build' },
  jog: { smile: .5, gr: .7, cl: 1, sq: .6, mw: .08, wob: .3, eye: 1.05, by: .014, ba: -.35, hair: .25, sweat: .8, tie: .4, shake: .05, hands: 'run' },
  pass: { smile: .5, mw: .06, wob: 0, ba: -.2, by: .008, ly: -.35, hx: .07, shake: 0, hands: 'take' },
  pleased: { smile: .95, mw: .078, wob: 0, low: .3, by: .016, ba: -.12, hx: -.04, hz: .06, shake: 0, zoom: .15, hands: 'show' },
  thumbs: { smile: .95, mw: .076, wob: 0, low: .3, by: .014, ba: -.15, hz: .08, shake: 0, zoom: .3, hands: 'thumb' },
  startled: { smile: -.1, jaw: .12, mw: .036, eye: 1.18, lid: .02, by: .024, ba: -.35, hx: -.06, fw: -.02, shake: .08, hands: 'rest' },
  poked: { smile: -.4, gr: .6, cl: 1, lid: .02, eye: 1.32, by: .034, pup: .6, hx: -.12, fw: -.04, mw: .07, hair: .3, tie: .4, hands: 'beside' },
};
// (things you've thrown at him: knock.js)
Object.assign(MOOD, {
  ouch: { gr: 1, cl: 1, sq: .8, mw: .088, smile: -.55, wob: .3, lid: .72, low: .9, by: -.004, ba: -.5, hx: -.08, hz: -.1, hair: .35, gl: .4, shake: .2, sweat: .2, zoom: .3, hands: 'swoon' },
  winded: { jaw: .42, mw: .034, puff: .45, eye: 1.42, lid: 0, low: 0, pup: .5, by: .03, ba: -.7, hx: .14, fw: .06, pale: -.7, tie: .5, shake: .2, zoom: .2, hands: 'chest' },
  miffed: { smile: -.35, mw: .042, wob: 0, lid: .4, low: .25, by: -.006, ba: .25, lx: 0, hz: .06, hair: .2, shake: 0, zoom: .3, hands: 'rest' },
  dizzy: { jaw: .14, gr: .75, cl: .5, wave: .7, wob: .7, sq: .7, mw: .082, smile: -.1, lid: .28, low: .25, by: .02, ba: -.75, bs: .4, hz: .1, sway: 1, diz: 1, hair: .5, gl: -.25, pale: .35, zoom: .3, hands: 'swoon' },
  ko: { jaw: .5, gr: .5, wave: .5, wob: .4, mw: .074, lid: .1, eye: 1.15, by: .03, ba: -.9, diz: 1, hair: 1, tie: 1, gl: .8, hands: 'beside' },
  under: { y: -1.04, diz: .6, lid: .3, hair: .7, gl: -.5, hands: 'slap' },
  dread: { jaw: .7, gr: .5, sq: .4, mw: .07, smile: -.3, eye: 1.5, lid: 0, low: 0, pup: .4, by: .045, ba: -.8, hy: .5, ly: -1.1, hx: -.12, hair: 1, tie: .8, gl: 1, shake: 1, sweat: .8, hands: 'beside' },
  // (user, Dec 28: he gets cross, not only nervous)
  glare: { smile: -.8, mw: .05, wob: 0, lid: .36, low: .4, by: -.012, ba: .95, hx: .07, fw: .03, pale: -.25, shake: 0, zoom: .35, hands: 'fold' },
  scold: { jaw: .28, gr: .5, sq: .7, mw: .066, smile: -.6, wob: .1, lid: .12, low: .3, by: -.012, ba: 1, bs: .25, hx: .08, fw: .06, pale: -.45, hair: .2, shake: .08, zoom: .35, hands: 'wag' },
  fume: { jaw: .62, gr: .7, sq: .75, mw: .092, smile: -.75, wob: .3, eye: 1.18, lid: .02, low: .4, by: -.016, ba: 1.15, hx: .06, fw: .07, pale: -1, hair: .55, tie: .5, gl: .3, shake: .55, zoom: .3, hands: 'fist' },
  seethe: { gr: 1.15, cl: 1, sq: 1, mw: .094, smile: -.55, wob: .5, lid: .22, low: .7, by: -.016, ba: 1.15, hx: .1, fw: .05, pale: -.9, hair: .4, shake: .6, tw: .6, zoom: .5, hands: 'fold' },
  palm: { smile: -.6, mw: .05, wob: 0, lid: 1, low: .5, by: -.004, ba: .2, hx: .2, fw: .02, shake: 0, zoom: .25, hands: 'palm' },
  toil: { smile: -.6, gr: .5, cl: 1, sq: .9, mw: .07, by: -.008, ba: .8, hx: .04, hair: .25, sweat: .5, shake: .04, hands: 'build' },
  over: { y: -.33, gr: .6, cl: 1, wave: .5, mw: .066, lid: .2, low: .2, by: .022, ba: -.85, hz: .13, diz: .55, hair: .6, gl: -.6, zoom: .3, hands: 'grip' },
});
const LOOSE = ['idle', 'greet', 'rest', 'hi', 'nod'];
// how he stands about when nothing's happening: at ease (0), his old nervous self (.5), or at the end of his tether (1)
const CALM = { smile: .6, mw: .062, wob: 0, by: .007, ba: -.25, lid: .14, shake: 0, hands: 'rest' };
const FRAYED = { ...MOOD.idle, hair: .5, sweat: .8, shake: .4, tw: .7, eye: 1.16, lid: .06, by: .016, pup: .75, gl: -.12, mw: .08, hands: 'chest' };
const GRUMPY = { smile: -.72, mw: .054, wob: 0, by: -.009, ba: .8, bs: .12, lid: .3, low: .35, hx: .05, shake: 0, pale: -.2, hands: 'fold' };
// n: nerves, c: how cross he is
function atRest(n, c = 0) { const o = easy(n), t = sm(.5, .9, c); if (t > 0) { const G = { ...REST, ...GRUMPY }; for (const k in REST) o[k] = k === 'hands' ? (c > .7 ? 'fold' : o[k]) : lerp(o[k], G[k], t); } return o; }
function easy(n) {
  const [a, b, t] = n < .5 ? [CALM, MOOD.idle, sm(.12, .46, n)] : [MOOD.idle, FRAYED, sm(.5, .95, n)], o = {}, A = { ...REST, ...a }, B = { ...REST, ...b };
  for (const k in REST) o[k] = k === 'hands' ? (n < .28 ? 'rest' : n < .7 ? 'wring' : 'chest') : lerp(A[k], B[k], t); return o;
}
// the final straw: from a proper fright (0) to a full meltdown (1)
const shock = s => ({ ...MOOD.scream, pop: s > .6 ? .75 + .4 * s : 0, jaw: .5 + .55 * s, mw: .07 + .014 * s, eye: 1.36 + .24 * s, pup: .5 - .18 * s, hair: .5 + .75 * s, tie: .5 + .6 * s, tears: s > .8 ? .8 : 0, zoom: .5, hands: s > .6 ? 'hair' : 'beside' });

// where each hand goes, for the hand on the right of the picture (the other is its mirror image). r: fingers point along +y, palm faces +z before turning.
// c finger curl, s spread, i first finger's own curl, t thumb out, o what the other hand does, h moves with his head, w stays put when he sinks
const HAND = {
  rest: { p: [.235, TOP + .03, .2], r: [1.5, 0, .45], c: .15 }, wring: { p: [.036, 1.185, .275], r: [-.25, -1.15, .95], c: .8 }, chest: { p: [.062, 1.27, .23], r: [-.15, -2.6, .75], c: .45, s: .12 },
  hold: { p: [.135, 1.17, .28], r: [-.5, -1.3, .15], c: .55 }, poke: { p: [.11, 1.21, .33], r: [2.5, -.2, .35], c: 1.5, i: 0, o: 'chest' },
  nails: { p: [.05, 1.462, .215], r: [.05, -2.75, .5], c: 1.15, h: 1 }, beside: { p: [.232, 1.47, .15], r: [-.1, -.95, -.06], c: .4, s: .3 },
  peek: { p: [.08, 1.55, .215], r: [.0, 3.0, .12], c: .1, s: .75, h: 1 }, hair: { p: [.185, 1.66, .07], r: [-.1, -1.5, .5], c: .65, s: .25, h: 1 },
  swoon: { p: [.13, 1.735, .13], r: [-.35, .1, 1.35], c: .35, o: 'chest', h: 1 }, grip: { p: [.2, TOP + .02, .185], r: [1.55, 0, 0], c: .75, w: 1 },
  take: { p: [.12, 1.13, .36], r: [1.1, -.9, .2], c: .4 }, show: { p: [.135, 1.24, .34], r: [-.4, -1.3, .15], c: .55 }, thumb: { p: [.205, 1.36, .27], r: [.05, -.25, -1.35], c: 1.8, t: 1, o: 'rest' }, run: { p: [.27, 1.14, .16], r: [-.5, -1.1, .2], c: 1.6 }, build: { p: [.36, 1.5, .14], r: [0, 0, 0], c: 1.65, t: 0, o: 'steady' }, steady: { p: [.3, 1.42, .33], r: [0, 0, .12], c: .12, s: .2 }, wave: { p: [.33, 1.5, .16], r: [-.05, -.15, -.12], c: .06, s: .35, o: 'rest' }, fold: { p: [-.115, 1.215, .235], r: [-.12, -2.75, 1.42], c: .5 }, fist: { p: [.27, 1.5, .23], r: [-.05, -.75, -.12], c: 1.8, o: 'rest' }, wag: { p: [.17, 1.44, .3], r: [.12, -.25, -.05], c: 1.7, i: 0, o: 'rest' }, palm: { p: [-.005, 1.585, .2], r: [.05, 3.0, .12], c: .12, s: .25, h: 1, o: 'rest' }, down: { p: [.18, 1.0, .1], r: [.6, -.6, .2], c: .8 }, slap: { p: [.06, TOP + .04, .235], r: [1.45, 0, .25], c: .3, s: .35, w: 1, o: 'down' },
};

/* ---------------- building him and his desk ---------------- */
export function createDesk(R, H) {
  const { woodMat, glowTex, dotTex } = H;
  const G = new THREE.Group(); R.scene.add(G);
  const std = (color, rough = .7, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, par = G, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; par.add(o); return o; };
  const ball = new THREE.SphereGeometry(1, 28, 20), cyl = new THREE.CylinderGeometry(1, 1, 1, 18);

  /* the room */
  mesh(new THREE.PlaneGeometry(10.9, 6.2), woodMat(new THREE.Color(0x3a2416), 4.6, 2.5, Math.PI / 2, .85), 2.58, 3.1, WALL, G, false);
  const caseM = woodMat(new THREE.Color(0x4a2c16), .5, 2, Math.PI / 2), racks = Rack.build(G, { mesh, caseM });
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
  const pot = mesh(cyl, std(0xe9e2d0, .35), .33, TOP + .04, .36); pot.scale.set(.034, .08, .034); const lab = mesh(cyl, std(0xb8452f, .6), .33, TOP + .036, .36, G, false); lab.scale.set(.0348, .03, .0348); const br = mesh(cyl, oak, .345, TOP + .12, .355); br.scale.set(.005, .13, .005); br.rotation.z = -.3; const pile = [];
  [[0x7a2f2a, .15, .034, 0], [0x2b4a5c, .14, .028, .16], [0xb18436, .125, .024, -.12]].reduce((y, [c, w, t, r]) => { const b = mesh(new THREE.BoxGeometry(w, t, w * .72), std(c, .6), -.35, y + t / 2, .3); b.rotation.y = r; const pg = mesh(new THREE.BoxGeometry(w * .985, t * .74, w * .69), std(0xeadfc4, .95), -.347, y + t / 2, .306); pg.rotation.y = r; pile.push([b, pg]); return y + t; }, TOP);
  const lamp = new THREE.Group(); lamp.position.set(.36, TOP, .24); G.add(lamp);
  mesh(cyl, brass, 0, .01, 0, lamp).scale.set(.05, .02, .05); mesh(cyl, brass, 0, .13, 0, lamp).scale.set(.006, .24, .006);
  const shade = mesh(new THREE.CylinderGeometry(.045, .045, .17, 24, 1, true, 0, Math.PI), std(0x2f8a5c, .25, { emissive: 0x1d6a40, emissiveIntensity: .8, side: THREE.DoubleSide }), 0, .245, 0, lamp, false); shade.rotation.set(0, 0, Math.PI / 2);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc070, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(.5, .4, 1); glow.position.set(0, .2, .03); lamp.add(glow);
  // his hammer, lying ready by the mat
  const ham = hammerModel(); ham.position.set(.275, TOP + .019, .6); ham.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 1.22)); G.add(ham);
  // what you can pick up (once it's all in the room, so the sizes are right)
  const props = () => { const at = (t, L) => { t.parts = L.map(([a, b, c, x, y, z]) => [a, b, c, x - t.at.x, y - t.at.y, z - t.at.z]); }; make(R, G, [bell], { kind: 'bell', area: 'desk', mass: .4, snd: 'clang', ring: true }); at(make(R, G, [pot, lab, br], { kind: 'pot', area: 'desk', mass: .5, snd: 'tock' }), [[.031, .04, .031, .33, TOP + .04, .36], [.012, .06, .005, .347, TOP + .125, .355]]); at(make(R, G, [lamp], { kind: 'lamp', area: 'desk', mass: .8, snd: 'clang', half: [.085, .145, .05] }), [[.045, .01, .045, .36, TOP + .01, .24], [.006, .12, .006, .36, TOP + .13, .24], [.085, .022, .04, .36, TOP + .268, .24]]); const hm = make(R, G, [ham], { kind: 'hammer', area: 'desk', mass: 4, snd: 'thud', heavy: true, half: HALF, like: { position: ham.position.clone(), quaternion: ham.quaternion.clone() } }); hm.parts = [[.0145, .16, .0125, 0, -.01, 0], [.062, .019, .0175, 0, .128, 0]]; for (const b of pile) make(R, G, b, { kind: 'book', area: 'desk', mass: .7 }); Rack.props(R, D); };

  /* him */
  const man = new THREE.Group(); G.add(man); pi = 0;
  const skin = std(0xffffff, .55, { map: faceTex() }), skinP = std(0xe9b08c, .58), faceP = std(0xe9b08c, .55), skinD = std(0xdd8b70, .55), hairM = std(0x3b2418, .6), wool = std(0x2c6f73, .95), black = std(0x120d0a, .25);
  // body: a barrel in a cardigan, set back a little so his tummy just meets the counter
  const tp = [[0, .7], [.3, .72], [.335, .86], [.342, 1.0], [.332, 1.12], [.31, 1.21], [.278, 1.295], [.22, 1.365], [.15, 1.405], [.08, 1.425], [0, 1.43]].map(q => new THREE.Vector2(...q));
  const lg = new THREE.LatheGeometry(new THREE.SplineCurve(tp).getPoints(48), 56), vt = cardiTex(); vt.wrapS = THREE.RepeatWrapping; vt.offset.x = .5;
  { const p = lg.attributes.position, u = lg.attributes.uv; for (let i = 0; i < p.count; i++) u.setY(i, clamp((p.getY(i) - .95) / .46, 0, 1)); }
  const torso = mesh(lg, std(0xffffff, .95, { map: vt }), 0, 0, -.1, man); torso.scale.z = .7;
  const chin2 = mesh(ball, skinP, 0, 1.425, -.005, man); chin2.scale.set(.128, .042, .1);
  const colM = std(0xfaf2de, .8, { side: THREE.DoubleSide }), colS = new THREE.Shape(); colS.moveTo(0, 0); colS.lineTo(.115, .03); colS.lineTo(.1, -.034); colS.lineTo(.03, -.05);
  for (const s of [-1, 1]) { const c = mesh(new THREE.ExtrudeGeometry(colS, { depth: .006, bevelEnabled: false }), colM, s * .006, 1.392, .1, man); c.scale.x = s; c.rotation.set(-.5, s * .5, 0); }
  // a tie that's too short and has a life of its own
  const tie = new THREE.Group(); tie.position.set(0, 1.388, .112); man.add(tie);
  { const m = canvasTex(64, 128, (g, w, h) => { g.fillStyle = '#8e2836'; g.fillRect(0, 0, w, h); g.fillStyle = '#e6b65a'; for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(i * 18 + (j % 2 ? 9 : 0), j * 15 + 6, 3, 0, 7); g.fill(); } }); m.wrapS = m.wrapT = THREE.RepeatWrapping; m.repeat.set(12, 6);
    const tm = std(0xffffff, .7, { map: m }), s = new THREE.Shape(); s.moveTo(-.013, 0); s.lineTo(.013, 0); s.lineTo(.034, -.125); s.lineTo(0, -.16); s.lineTo(-.034, -.125); mesh(new THREE.ExtrudeGeometry(s, { depth: .006, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 2 }), tm, 0, 0, 0, tie); mesh(ball, std(0x8e2836, .7), 0, .004, .006, tie).scale.set(.02, .017, .013); }

  // legs: nobody sees them until he comes out from behind the counter
  const legs = new THREE.Group(); legs.visible = false; man.add(legs); const trou = std(0x4a3a30, .95), shoe = std(0x1d1410, .35);
  const hips = mesh(ball, trou, 0, .78, -.1, legs); hips.scale.set(.3, .15, .205);
  const leg = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .125, .78, -.1); legs.add(a); mesh(new THREE.CapsuleGeometry(.098, .27, 6, 14), trou, 0, -.18, 0, a); const b = new THREE.Group(); b.position.y = -.37; a.add(b); mesh(new THREE.CapsuleGeometry(.072, .25, 6, 14), trou, 0, -.16, 0, b); const f = mesh(ball, shoe, 0, -.365, .045, b); f.scale.set(.062, .045, .12); return { s, a, b }; });

  // head
  const head = new THREE.Group(); man.add(head); const face = new THREE.Group(); face.position.y = -NECK; head.add(face);
  const skull = mesh(headGeom(), skin, 0, 0, 0, face); skull.morphTargetInfluences = [0]; skull.frustumCulled = false;
  const ears = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .148, .012, -.012); g.rotation.set(0, s * -.62, s * -.2); face.add(g); mesh(ball, faceP, s * .012, 0, 0, g).scale.set(.0165, .054, .04); mesh(ball, skinD, s * .017, .002, .009, g, false).scale.set(.0135, .036, .025); mesh(ball, faceP, s * .021, -.008, .012, g, false).scale.set(.009, .018, .012); mesh(ball, faceP, s * .009, -.043, .008, g).scale.set(.013, .018, .017); return { s, g }; });
  // a small turned-up nose
  const nose = new THREE.Group(); nose.position.set(0, -.004, .133); face.add(nose);
  { mesh(ball, faceP, 0, .012, 0, nose).scale.set(.016, .026, .017); mesh(ball, skinD, 0, -.006, .014, nose).scale.set(.0235, .0185, .0185); for (const s of [-1, 1]) { mesh(ball, skinD, s * .019, -.01, .004, nose).scale.set(.0125, .0115, .013); mesh(ball, black, s * .0095, -.0175, .0235, nose, false).scale.set(.0045, .0035, .0045); } }
  // eyes: small black dots, each with a worry line under it. The whites sit flat behind them until something is bad enough to make them pop out
  const eyes = [], eyeW = std(0xfffaf2, .22, { emissive: 0x2a2622 }), bagM = std(0x7c3a2c, .7), hlM = new THREE.MeshBasicMaterial({ color: 0xffffff }), arc = (w, h, r) => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(-w, h, -.002), V(0, -h, .003), V(w, h, -.002)), 16, r, 7);
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); face.add(g); const white = mesh(ball, eyeW, 0, 0, 0, g, false), dot = new THREE.Group(); g.add(dot); mesh(ball, black, 0, 0, 0, dot, false).scale.set(.0112, .0165, .007); const hl = mesh(ball, hlM, .0033, .0064, .006, dot, false); hl.scale.setScalar(.0027);
    const shut = mesh(arc(.0185, .004, .0029), black, 0, 0, 0, g, false), bag = mesh(arc(.0185, .0048, .0027), bagM, 0, 0, 0, g, false); shut.visible = false;
    eyes.push({ s, g, white, dot, shut, bag });
  }
  // (the back of his head, filled in for when he turns round)
  const nape = mesh(ball, hairM, 0, .052, -.03, face); nape.scale.set(.1475, .112, .121); nape.visible = false;
  // small round wire glasses, always a touch too small for him
  const spec = new THREE.Group(); face.add(spec); const rims = [];
  const lens = new THREE.MeshStandardMaterial({ color: 0xdff2ff, transparent: true, opacity: .09, roughness: .05, depthWrite: false }), frameM = std(0x8f7433, .3, { metalness: .75, emissive: 0x1c1404 });
  for (const s of [-1, 1]) { const g = new THREE.Group(); spec.add(g); mesh(new THREE.TorusGeometry(.0515, .0034, 10, 48), frameM, 0, 0, 0, g); mesh(new THREE.CircleGeometry(.05, 36), lens, 0, 0, .001, g, false); const gl = mesh(new THREE.PlaneGeometry(.007, .034), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .24, depthWrite: false }), -.028, .018, .003, g, false); gl.rotation.z = -.6; const t = mesh(cyl, frameM, s * .073, .006, -.06, g); t.scale.set(.0028, .125, .0028); t.rotation.set(Math.PI / 2, 0, s * -.34); rims.push({ s, g }); }
  const bridge = mesh(new THREE.TorusGeometry(.0165, .0034, 8, 18, Math.PI), frameM, 0, .004, 0, spec);
  // brows
  const brows = [-1, 1].map(s => { const c = new THREE.CatmullRomCurve3([V(-.036, -.008, -.01), V(-.014, .006, .002), V(.012, .007, .002), V(.038, -.009, -.014)]), g = new THREE.TubeGeometry(c, 20, .0105, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - .55 * Math.pow(Math.min(1, Math.abs(p.getX(i)) / .038), 3), q = c.getPoint(clamp((p.getX(i) + .038) / .076, 0, 1)); p.setY(i, q.y + (p.getY(i) - q.y) * k); } g.computeVertexNormals(); return { s, m: mesh(g, hairM, 0, 0, 0, face) }; });
  // hair: thick at the sides, and a comb-over on top that gives up and stands on end when he's horrified
  const curls = []; for (let i = 0; i < 120; i++) { const a = lerp(1.25, 5.03, rnd()), y = lerp(-.03, .125, rnd()), [w, f, b] = prof(y), c = Math.cos(a), sn = Math.sin(a); if (Math.abs(sn) > .8 && y < .045 && c > -.35) continue; curls.push([sn * w * 1.0, y, (c > 0 ? c * f : c * b), .017 + rnd() * .012]); }
  for (const s of [-1, 1]) for (const [y, z, r] of [[.075, .045, .016], [.052, .05, .014], [.03, .05, .012], [.01, .048, .01], [.098, .03, .019], [.112, .05, .016]]) { const [w, f] = prof(y); curls.push([s * w * Math.sqrt(1 - (z / f) ** 2) * 1.01, y, z, r]); }
  const hair = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), hairM, curls.length); hair.castShadow = hair.receiveShadow = true; hair.frustumCulled = false; face.add(hair);
  { const c = new THREE.Color(); curls.forEach((q, i) => hair.setColorAt(i, c.setHSL(0, 0, .8 + rnd() * .2))); }
  { // each strand is a flattened tube with two shapes: combed across, and straight up
    const pos = [], up = [], ix = [], N = 17, S = 16, C = 7; let base = 0; const tube = (pts, r, out) => { const c = new THREE.CatmullRomCurve3(pts), fr = c.computeFrenetFrames(S, false); for (let j = 0; j <= S; j++) { const q = c.getPointAt(j / S), rr = r * (1 - .75 * Math.pow(j / S, 3)) * (.7 + .3 * Math.min(1, j / 3)); for (let i = 0; i <= C; i++) { const a = i / C * Math.PI * 2, v = fr.normals[j].clone().multiplyScalar(Math.cos(a) * rr).addScaledVector(fr.binormals[j], Math.sin(a) * rr); out.push(q.x + v.x, q.y + v.y, q.z + v.z); } } };
    const dome = (ph, be, k = 1) => V(.143 * k * Math.sin(ph) * Math.cos(be), .058 + .151 * k * Math.cos(ph) * Math.cos(be), .136 * k * Math.sin(be));
    for (let n = 0; n < N; n++) { const be = lerp(-1.05, .76, n / (N - 1)), j = rnd(), e = lerp(1.05, 1.32, j), k = 1.01 + rnd() * .025, flat = []; for (let i = 0; i <= 7; i++) flat.push(dome(lerp(-1.32, e, i / 7), be + Math.sin(i * .9 + j * 6) * .035 + (i / 7) ** 2 * .06, k)); tube(flat, .0125, pos);
      const a = lerp(-.95, .95, ((n * 7) % N) / (N - 1)), r0 = dome(a, be * .8, .97), d = V(Math.sin(a) * .85, 1, Math.sin(be) * .45).normalize(), L = .1 + rnd() * .09, st = []; for (let i = 0; i <= 7; i++) { const t = i / 7; st.push(r0.clone().addScaledVector(d, L * t).add(V(Math.sin(t * 7 + j * 9) * .012 * t, 0, Math.cos(t * 6 + j * 5) * .01 * t))); } tube(st, .0105, up);
      for (let j2 = 0; j2 < S; j2++) for (let i = 0; i < C; i++) { const p = base + j2 * (C + 1) + i, q = p + C + 1; ix.push(p, q, p + 1, p + 1, q, q + 1); } base += (S + 1) * (C + 1); }
    const mk = a => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; }, g = mk(pos), o = mk(up); g.morphAttributes.position = [o.attributes.position]; g.morphAttributes.normal = [o.attributes.normal];
    const m = hairM.clone(); m.side = THREE.DoubleSide; man.userData.comb = mesh(g, m, 0, 0, 0, face); man.userData.comb.morphTargetInfluences = [0]; man.userData.comb.frustumCulled = false; }
  // the one curl that never lies down
  const curl = new THREE.Group(); curl.position.set(.108, .135, .055); face.add(curl);
  for (const [r, x, y, z, t] of [[.021, .012, .012, .006, 0], [.016, .03, -.008, .012, 1], [.014, .006, .034, -.004, 2]]) { const pts = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 9 + t, q = r * (1 - i / 34); pts.push(V(x + Math.cos(a) * q, y + Math.sin(a) * q, z + i * .0006)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .0065, 7), hairM, 0, 0, 0, curl); }

  // mouth: the inside, two rows of teeth, a tongue and lips, all re-shaped as it moves
  const MC = 28, MR = 7, mg = new THREE.BufferGeometry(), mpos = new Float32Array((MC + 1) * (MR + 1) * 3), mix = [], mcol = new Float32Array(mpos.length);
  for (let j = 0; j <= MR; j++) for (let i = 0; i <= MC; i++) { const k = (j * (MC + 1) + i) * 3, e = Math.min(j / MR, 1 - j / MR, i / MC, 1 - i / MC) * 2, d = 1 - .72 * Math.min(1, e * 2.2); mcol[k] = .34 * d; mcol[k + 1] = .05 * d; mcol[k + 2] = .06 * d; if (i < MC && j < MR) { const a = j * (MC + 1) + i, b = a + MC + 1; mix.push(a, b, a + 1, a + 1, b, b + 1); } }
  mg.setAttribute('position', new THREE.BufferAttribute(mpos, 3)); mg.setAttribute('color', new THREE.BufferAttribute(mcol, 3)); mg.setIndex(mix);
  const cave = mesh(mg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), 0, 0, 0, face, false); cave.frustumCulled = false; cave.receiveShadow = false;
  const LN = 56, LR = 8, lpg = new THREE.BufferGeometry(), lpos = new Float32Array((LN + 1) * (LR + 1) * 3), lix = []; for (let j = 0; j < LN; j++) for (let i = 0; i < LR; i++) { const a = j * (LR + 1) + i, b = a + LR + 1; lix.push(a, b, a + 1, a + 1, b, b + 1); }
  lpg.setAttribute('position', new THREE.BufferAttribute(lpos, 3)); lpg.setIndex(lix); const lips = mesh(lpg, std(0xc56a58, .5, { side: THREE.DoubleSide }), 0, 0, 0, face, false); lips.frustumCulled = false;
  const toothM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, emissive: 0x2a2822, side: THREE.DoubleSide }), TC = 96, TN = [9, 8];
  const teeth = TN.map((n, r) => { const g = new THREE.BufferGeometry(), a = new Float32Array((TC + 1) * 6), c = new Float32Array((TC + 1) * 6), x = []; for (let i = 0; i <= TC; i++) { const f = Math.abs(((i / TC * n) % 1) * 2 - 1), v = f > .86 ? .5 : 1; for (let j = 0; j < 2; j++) { c[i * 6 + j * 3] = v; c[i * 6 + j * 3 + 1] = v * .97; c[i * 6 + j * 3 + 2] = v * .87; } if (i < TC) x.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const nn = new Float32Array(a.length); for (let i = 2; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setIndex(x); const m = mesh(g, toothM, 0, 0, 0, face, false); m.frustumCulled = false; m.receiveShadow = false; return { m, a, n, top: !r }; });
  const tongue = mesh(ball, std(0xd0555a, .45), 0, 0, 0, face, false);
  // sweat on his forehead, and tears that go everywhere
  const drop = new THREE.LatheGeometry([[0, 1.9], [.16, 1.35], [.5, .6], [.72, 0], [.6, -.5], [.3, -.78], [0, -.85]].map(q => new THREE.Vector2(...q)), 12), wet = std(0xbfe6ff, .08, { transparent: true, opacity: .82, emissive: 0x3a6a86, depthWrite: false });
  const sweat = new THREE.InstancedMesh(drop, wet, 9), tears = new THREE.InstancedMesh(drop, wet, 36); for (const q of [sweat, tears]) { q.frustumCulled = false; q.visible = false; face.add(q); }

  // arms and hands: plump, with rolled-up sleeves
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 16);
  const arms = [-1, 1].map(s => {
    const up = mesh(cap(.068, UPR - .06), wool, 0, 0, 0, man), fo = mesh(cap(.0455, FORE - .06), skinP, 0, 0, 0, man), cuff = mesh(new THREE.TorusGeometry(.05, .017, 10, 26), std(0x1f5458, .95), 0, 0, 0, man);
    const hand = new THREE.Group(); man.add(hand); hand.scale.set(s * 1.32, 1.32, 1.32); const palm = mesh(ball, skinP, 0, .032, 0, hand); palm.scale.set(.034, .038, .02);
    mesh(ball, skinP, 0, .002, 0, hand).scale.set(.029, .026, .024);
    const fing = [0, 1, 2, 3].map(i => { const L = [.026, .029, .027, .022][i], a = new THREE.Group(); a.position.set(-.0235 + i * .0157, .056 - Math.abs(i - 1.4) * .004, 0); hand.add(a); mesh(cap(.0092, L - .008), skinP, 0, L / 2, 0, a); const b = new THREE.Group(); b.position.y = L; a.add(b); mesh(cap(.0085, L * .75 - .008), skinP, 0, L * .36, 0, b); return { a, b, sp: (i - 1.5) * .5 }; });
    const th = new THREE.Group(); th.position.set(-.027, .024, .006); hand.add(th); mesh(cap(.0108, .03), skinP, 0, .02, 0, th);
    return { s, up, fo, cuff, hand, fing, th, pos: V(s * .2, TOP, .2), q: new THREE.Quaternion(), c: .12, i: .12, sp: 0, t: 0 };
  });

  /* bits that fly about while he's working */
  const bits = [], paper = std(0xf2ead6, .9, { side: THREE.DoubleSide }), bitG = new THREE.PlaneGeometry(1, 1.3);
  for (let i = 0; i < 26; i++) { const m = mesh(bitG, paper, 0, 0, 0, G); m.scale.setScalar(.018 + rnd() * .03); m.visible = false; bits.push({ m, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }); }
  const tool = (...parts) => { const g = new THREE.Group(); for (const [geo, m, x, y, z, sx, sy, sz] of parts) mesh(geo, m, x, y, z, g).scale.set(sx, sy, sz); g.visible = false; G.add(g); return { m: g, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }; };
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tools = [tool([cyl, oak, 0, 0, 0, .009, .15, .009], [box, steel, 0, .075, 0, .07, .026, .026]), tool([box, oak, 0, -.07, 0, .035, .05, .014], [box, steel, 0, .02, 0, .032, .14, .003]), tool([cyl, std(0xf4f0e2, .35), 0, 0, 0, .02, .07, .02], [new THREE.ConeGeometry(1, 1, 14), std(0xd8542f, .5), 0, .05, 0, .014, .035, .014]), tool([new THREE.TorusGeometry(.03, .011, 10, 26), std(0xd8b25c, .4), 0, 0, 0, 1, 1, 1])];
  const spG = new THREE.BufferGeometry(); spG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(48 * 3), 3));
  const spark = new THREE.Points(spG, new THREE.PointsMaterial({ map: dotTex, color: 0xffe6a0, size: .045 * (H.scale || 1), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); spark.frustumCulled = false; spark.visible = false; G.add(spark);

  const K = {}; for (const k in REST) if (k !== 'hands') K[k] = { v: REST[k], d: 0, t: REST[k] };
  const tint = [skin, faceP, skinD, bagM].map(m => [m, m.color.clone()]);
  const D = { R, G, racks, dotTex, scale: H.scale || 1, props, man, head, face, skull, ears, eyes, spec, rims, bridge, brows, hair, comb: man.userData.comb, curl, curls, cave, mpos, lips, lpos, MC, MR, LN, LR, teeth, TC, tongue, arms, torso, chin2, tie, tint, sweat, tears, K, hands: 'rest', mood: 'idle', legs, leg, nape, out: null, bits, tools, spark, sparkT: 9, sparkV: [], nose, dome, glow,
    nerve: 0, hunt: false, talk: false, tk: 0, tkT: 0, blink: 2, bl: 0, fid: 6, look: null, book: null, stage: 'none', st: 0, sev: 0, time: 0, work: false, workT: 0, pose: { p: V(0, 0, 0), t: V(0, 0, 0) }, hz: -1 };
  Knock.build(D, { std, mesh, ball, cyl, face, spec, rims, G });
  mouth(D); hairPose(D, 0); setMood(D, 'rest', 0); for (let i = 0; i < 90; i++) deskTick(D, 1 / 30, i / 30);
  return D;
}

/* ---------------- posing ---------------- */
export function setMood(D, m, sev, force) {
  if (Knock.knocked(D) && !force) { D.after = [m, sev]; if (m === 'rest') D.nerve = clamp(sev || 0, 0, 1); return; }   // (he's on the floor: it'll have to wait)
  const o = { ...REST, ...(m === 'shock' ? shock(clamp(sev || 0, 0, 1)) : m === 'rest' ? atRest(clamp(sev || 0, 0, 1), D.temper || 0) : MOOD[m] || {}) }; if (m === 'rest') D.nerve = clamp(sev || 0, 0, 1); D.mood = m; D.sev = sev || 0;
  if (D.sore && LOOSE.includes(m)) { if (D.gappy) { o.gr = Math.max(o.gr, .72); o.cl = 1; o.sq = Math.max(o.sq, .7); o.mw = Math.max(o.mw, .078); } o.hair = Math.max(o.hair, .32 * D.sore); o.gl = Math.min(o.gl, -.12 * D.sore); }   // (his gappy smile)
  for (const k in D.K) D.K[k].t = o[k]; D.hands = o.hands; if (o.eye > 1.25) { D.blink = 9; D.bl = 0; D.K.hx.d -= 1.2; if (o.pop) D.K.pop.d += 9; } else D.blink = Math.min(D.blink, 1.5);
}
function mouth(D) {
  const { K, mpos, lpos, MC, MR, LN, LR } = D, T = D.time || 0, J = clamp(K.jaw.v, 0, 1.15), gr = clamp(K.gr.v, 0, 1.6), W = Math.max(.014, K.mw.v * (1 - .06 * J)), sml = K.smile.v, open = J * DROP, sq = 2.3 + 3.2 * clamp(K.sq.v, 0, 1), wv = K.wave.v, wb = K.wob.v;
  const Z = (x, y) => frontZ(x, unJaw(y, J)) - (y < MOUTH ? .012 * J * clamp((MOUTH - y) / Math.max(.001, J * DROP), 0, 1) : 0) + .0045 * Math.min(1, J * 4 + gr), th = .0052 + .0014 * Math.min(1, J + gr * .5);
  const arch = u => Math.sqrt(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(u)), sq))), w1 = W / .1;
  const mid = u => MOUTH + sml * .026 * w1 * (u * u - .35) + wv * .017 * w1 * Math.sin(u * 2.5) + clamp(K.zig.v, 0, 1.1) * .0062 * Math.sin(u * 7.4 + .5) * (1 - .35 * u * u) + wb * .0022 * Math.sin(u * 8 + T * 21) * (.4 + .6 * w1);
  const yT = u => mid(u) + (open * .12 + gr * .017) * arch(u) + wv * gr * .006 * Math.sin(u * 5), yB = u => mid(u) - (open * .92 + gr * .021 + .0012) * arch(u) + wv * gr * .006 * Math.sin(u * 5 + .6);
  for (let j = 0; j <= MR; j++) for (let i = 0; i <= MC; i++) { const u = i / MC * 2 - 1, k = (j * (MC + 1) + i) * 3, y = lerp(yT(u), yB(u), j / MR), x = u * W; mpos[k] = x; mpos[k + 1] = y; mpos[k + 2] = Z(x, y) + .0022; }
  const gap = yT(0) - yB(0); D.cave.geometry.attributes.position.needsUpdate = true; D.cave.visible = gap > .004;
  for (let j = 0; j <= LN; j++) {
    const a = j / LN * Math.PI * 2, u = Math.cos(a), up = Math.sin(a) >= 0, x = u * W, y = up ? yT(u) : yB(u), z = Z(x, y) + .0015, r = th * (.5 + .5 * arch(u)) * (up ? .85 : 1.15);
    const nx = u * .5, ny = up ? .87 : -.87, nl = Math.hypot(nx, ny);      // a little tube round the outline of his mouth
    for (let i = 0; i <= LR; i++) { const b = i / LR * Math.PI * 2, k = (j * (LR + 1) + i) * 3, c = Math.cos(b) * r, s = Math.sin(b) * r; lpos[k] = x + nx / nl * c; lpos[k + 1] = y + ny / nl * c; lpos[k + 2] = z + s; }
  }
  D.lips.geometry.attributes.position.needsUpdate = true; D.lips.geometry.computeVertexNormals();
  const cl = clamp(K.cl.v, 0, 1);
  for (const t of D.teeth) {
    t.m.visible = gap > .007; const TC = D.TC;
    for (let i = 0; i <= TC; i++) { const u = lerp(-.95, .95, i / TC), x = u * W, a = yT(u), b = yB(u), g = Math.max(0, a - b), f = Math.abs(((i / TC * t.n) % 1) * 2 - 1), sc = .76 + .24 * Math.sqrt(1 - f * f * .98), h = lerp(Math.min(g * .42, t.top ? .025 : .021), g * .51, cl) * lerp(sc, .5 + .5 * sc, cl), n = Math.min(t.n - 1, Math.floor(i / TC * t.n)), hh = t.gone && t.gone.has(n) ? 0 : n === t.fake ? Math.min(g, h * (.95 + .5 * ((i / TC * t.n) % 1)) + .002) : h, y0 = t.top ? a : b, y1 = t.top ? a - hh : b + hh, k = i * 6; t.a[k] = t.a[k + 3] = x; t.a[k + 1] = y0; t.a[k + 4] = y1; t.a[k + 2] = Z(x, y0) + .0032; t.a[k + 5] = Z(x, y1) + .0042; }
    t.m.geometry.attributes.position.needsUpdate = true;
  }
  D.tongue.visible = open > .025 && cl < .25; D.tongue.scale.set(W * .6, clamp(open * .24, .004, .03), .006); D.tongue.position.set(0, yB(0) + D.tongue.scale.y * .9, Z(0, yB(0) + .014) + .001 + Math.sin(T * 26) * .0006 * J);
  D.skull.morphTargetInfluences[0] = J;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S3 = V(1, 1, 1), P3 = V(0, 0, 0), E = new THREE.Euler(), PQ = V(0, 0, 0);
function hairPose(D, f) {
  if (Math.abs(f - D.hz) < .004) return; D.hz = f; const k = Math.max(0, f);
  D.curls.forEach(([x, y, z, r], i) => { // the sides stick out like a startled cat
    const j = PERM[i % 400], len = 1 + k * (.7 + j * 1.5), d = P3.set(x, y * .6, z * .6).normalize(); S3.set(r * (1 - .2 * k), r * len, r * (1 - .2 * k)); Q.setFromUnitVectors(UP, d); const o = r * (len - 1) * .85;
    M4.compose(PQ.set(x + d.x * o, y + d.y * o, z + d.z * o), Q, S3); D.hair.setMatrixAt(i, M4);
  }); D.hair.instanceMatrix.needsUpdate = true;
  D.comb.morphTargetInfluences[0] = clamp(f, -.06, 1.25); D.curl.scale.set(1 - .1 * k, 1 + .9 * k, 1); D.curl.rotation.z = -.35 * k;
}
const UP = V(0, 1, 0);
function between(m, a, b) { m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); }
const POLE = V(0, 0, 0);
function armTo(D, A, dt, sh) {
  const h = HAND[D.hands] || HAND.rest, one = h.o && A.s < 0, o = one ? HAND[h.o] : h, name = one ? h.o : D.hands, s = A.s, t = D.time, tg = V(o.p[0] * s, o.p[1], o.p[2]), sk = D.K.shake.v; let [rx, ry, rz] = o.r;
  if (name === 'wring') { const a = t * 3.1 + (s > 0 ? 0 : 1.6); tg.x += Math.sin(a) * .012; tg.y += Math.cos(a) * .012 + s * .012; tg.z += s * .012; rz += Math.sin(a) * .16; }
  if (name === 'chest') tg.y += Math.sin(t * 9 + s) * .005 * (1 + sk * 2) + s * .03;
  if (name === 'beside') { tg.x += Math.sin(t * 31 + s) * .009 * sk; tg.y += Math.sin(t * 27 + s * 2) * .011 * sk; rz += Math.sin(t * 29) * .1 * sk; }
  if (name === 'nails') { tg.y += Math.sin(t * 24 + s * 1.6) * .0055; tg.x += Math.sin(t * 19) * .003; }
  if (name === 'poke') tg.y += Math.max(0, Math.sin(t * 5)) * .035;
  if (name === 'hair') tg.x += Math.sin(t * 12) * .008 * s;
  if (name === 'run') { const a = Math.sin(D.stride + (s > 0 ? Math.PI : 0)); tg.z += a * .2; tg.y += Math.abs(a) * .07; }
  // at work: one hand holds it steady, the other hammers (dash.js says how high he's reaching and how far into the swing he is)
  let arm = null; if (D.out && (name === 'build' || name === 'steady')) { const o = D.out, f = o.beat; tg.y += o.reach * .27; if (name === 'build') { tg.x += .02 - f * .07; tg.y += .13 - f * .16; tg.z += f * .2; arm = -1.05 + f * 1.35; } else { tg.x += Math.sin(t * 2.3) * .025; tg.y += Math.sin(t * 1.7) * .02; } }
  if (name === 'wave') { const a = Math.sin(t * 9); tg.x += a * .03; rz -= a * .3; }
  if (name === 'thumb') { tg.y += Math.sin(t * 13) * .006; rz += Math.sin(t * 17) * .05; }
  if (name === 'fist') { tg.y += Math.sin(t * 15) * .022; tg.z += Math.cos(t * 15) * .02; }
  if (name === 'wag') { const a = Math.sin(t * 10); tg.x += a * .018; rz -= a * .28; }
  if (name === 'fold') { tg.y += s * .022; tg.z += s * .022; }
  if (name === 'swoon') tg.y += Math.sin(t * 2) * .006;
  if (o.h) { const c = P3.set(tg.x - 0, tg.y - (HEAD.y + NECK), tg.z - HEAD.z).applyEuler(D.head.rotation); tg.copy(c).add(D.head.position); if (name === 'nails') tg.y -= D.K.jaw.v * .03; }
  if (o.w) tg.y -= D.man.position.y;
  const rag = D.rag && D.rag.hands[s > 0 ? 1 : 0].l, long = !rag && name === 'slap' && Knock.reaching(D); tg.x += sh * .5; if (rag) tg.copy(rag); const k = rag ? 1 : 1 - Math.exp(-dt * 13); A.pos.lerp(tg, k); E.set(rx, ry, rz, 'YXZ'); Q.setFromEuler(E); if (arm != null) Q.setFromAxisAngle(XAX, arm).multiply(FIST); if (s < 0) { Q.y *= -1; Q.z *= -1; } A.q.slerp(Q, k);
  A.c = lerp(A.c, o.c, k); A.i = lerp(A.i, o.i != null ? o.i : o.c, k); A.sp = lerp(A.sp, o.s || 0, k); A.t = lerp(A.t, o.t || 0, k);
  const S = V(s * .262, 1.285 + sk * .012 + D.K.puff.v * .01, -.07), W = A.pos.clone(); let d = W.distanceTo(S); const mx = UPR + FORE - .004; if (long) { S.copy(W).add(P3.set(s * .05, -.36, -.16)); d = W.distanceTo(S); }   // (all you can see of him is a hand)
   if (d > mx) { W.sub(S).multiplyScalar(mx / d).add(S); d = mx; }
  const a = (UPR * UPR - FORE * FORE + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, UPR * UPR - a * a)), dir = W.clone().sub(S).normalize(); POLE.set(s * .7, -.8, .1); const pole = POLE.clone().addScaledVector(dir, -POLE.dot(dir)).normalize(), el = S.clone().addScaledVector(dir, a).addScaledVector(pole, hh);
  between(A.up, S, el); between(A.fo, el, W); A.cuff.position.copy(el).lerp(W, .2); A.cuff.quaternion.setFromUnitVectors(FWD, P3.copy(W).sub(el).normalize()); A.hand.position.copy(W); A.hand.quaternion.copy(A.q);
  if (rag) A.hand.quaternion.slerp(Q.setFromUnitVectors(UP, P3.copy(W).sub(el).normalize()), .5);
  A.fing.forEach((f, i) => { const c = i === 0 ? A.i : A.c; f.a.rotation.set(c * .85, 0, -f.sp * A.sp); f.b.rotation.x = c * 1.05; }); A.th.rotation.set(lerp(.25 + A.c * .35, 0, A.t), 0, lerp(.75 - A.c * .35, 1.45, A.t));
}
// fist forward, thumb up, the way you hold a hammer
const XAX = V(1, 0, 0), FIST = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0)));
const UPR = .225, FORE = .225, FWD = V(0, 0, 1), TINT = new THREE.Color();

export function deskTick(D, dt, time) {
  D.time = time; const K = D.K; D.st += dt;
  // blinking, fidgeting and glancing about nervously when nothing's happening
  D.blink -= dt; if (D.blink < 0) { D.bl = 1; D.blink = Math.random() < .25 ? .22 : 1.2 + Math.random() * 2.8; } D.bl = Math.max(0, D.bl - dt * 7);
  const calm = LOOSE.includes(D.mood);
  if (calm && !D.talk) { D.fid -= dt; if (D.fid < 0) { const n = D.mood === 'rest' ? clamp(D.nerve * 2, 0, 1) : 1; D.fid = lerp(2.4, .8, n) + Math.random() * lerp(3.5, 2, n); const r = Math.random(), far = lerp(.55, 1, n); K.lx.t = r < .4 ? 0 : (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6) * far; K.ly.t = r < .4 ? 0 : (Math.random() - .6) * .5; K.hy.t = K.lx.t * .22; K.hz.t = (Math.random() - .5) * .1; if (r > .85 && n > .5) K.gl.d = 4; } }
  if (D.look) { D.look.t -= dt; if (D.look.t <= 0) { D.look = null; if (calm) K.lx.t = K.ly.t = K.hy.t = 0; } else { K.lx.t = D.look.x; K.ly.t = D.look.y; K.hy.t = D.look.x * .3; } }
  // talking: his jaw goes a syllable at a time
  D.tkT -= dt; if (D.talk && D.tkT < 0) { D.tkT = .06 + Math.random() * .07; D.tk = D.tk > .08 ? .02 : .1 + Math.random() * .2; D.tw = (Math.random() - .5) * .014; if (Math.random() < .12) K.hx.d += .4; } if (!D.talk) { D.tk = 0; D.tw = 0; }
  const snap = K.eye.t > 1.25;
  for (const k in K) { const q = K[k], base = k === 'jaw' && D.talk && q.t > .4 ? q.t * .72 : q.t, tg = base + (k === 'jaw' ? D.tk : k === 'mw' ? D.tw || 0 : 0), tk = k === 'jaw' && D.talk, soft = k === 'pale' || k === 'sweat' || k === 'tears' || k === 'zoom', st = tk ? 900 : k === 'y' ? (D.mood === 'faint' ? 60 : 110) : soft ? 40 : snap ? 330 : 120, c = tk ? 45 : k === 'y' ? 15 : soft ? 12 : snap ? 17 : 16; const n = Math.max(1, Math.ceil(dt / .012)); for (let i = 0; i < n; i++) { q.d += ((tg - q.v) * st - q.d * c) * dt / n; q.v += q.d * dt / n; } }
  const pant = .35 + K.sweat.v * .65, br = Math.sin(time * (1.7 + K.sweat.v * 4)), T = K.shake.v, sh = T * Math.sin(time * 47) * .005, sh2 = T * Math.sin(time * 39 + 1) * .017, sw = K.sway.v * Math.sin(time * 1.9);
  if (D.work) K.y.t = -.76 + Math.abs(Math.sin(time * 6.3)) * .05 + (Math.sin(time * 1.9) > .75 ? .2 : 0);
  D.man.position.set(sh + sw * .04 + (D.work ? Math.sin(time * 2.3) * .06 : 0), K.y.v, 0); D.man.rotation.z = 0;
  // getting out of the hammer's way (`dodge`): a step aside, down under the counter, or off out of the room at a scurry
  { const g = D.dg; if (g && !D.out) { const n = Math.max(1, Math.ceil(dt / .006)), t = dt / n, k = g.k, c = 2 * k * g.z; for (let i = 0; i < n; i++) { g.vx += ((g.tx - g.x) * k * k - c * g.vx) * t; g.x += g.vx * t; g.vy += ((g.ty - g.y) * g.ky * g.ky - 2 * g.ky * g.z * g.vy) * t; g.y += g.vy * t; g.l += (g.tl - g.l) * Math.min(1, t * 14); }
    const run = clamp(Math.abs(g.vx) / 2.5, 0, 1) * (Math.abs(g.tx) > 1 || Math.abs(g.x) > 1 ? 1 : 0); g.st = (g.st || 0) + dt * 21 * run; D.man.position.x += g.x; D.man.position.y += g.y + Math.abs(Math.sin(g.st)) * .06 * run; D.man.rotation.z = g.l + Math.sin(g.st) * .06 * run; } }
  if (D.out) { const o = D.out, st = D.stride = o.stride; D.man.position.copy(o.p); D.man.position.y += Math.abs(Math.sin(st)) * .045 * o.k * o.s; D.man.rotation.set(.12 * o.k, o.yaw, Math.sin(st) * .05 * o.k, 'YXZ'); for (const l of D.leg) { const a = Math.sin(st + (l.s > 0 ? 0 : Math.PI)), c = Math.cos(st + (l.s > 0 ? 0 : Math.PI)); l.a.rotation.x = -a * .85 * o.k; l.b.rotation.x = (.25 + Math.max(0, c) * 1.35) * o.k; l.a.rotation.x -= o.low * 1.05; l.b.rotation.x += o.low * 1.95; } D.man.position.y -= o.low * .29 * o.s; if (D.tool) D.tool.visible = D.hands === 'build'; }
  const pf = clamp(K.puff.v, -.1, 1.2); D.torso.rotation.x = K.fw.v * .5; D.torso.scale.set(1 + br * .007 * pant + pf * .02, 1, .7 * (1 + br * .014 * pant + pf * .04));
  D.head.position.set(sw * .02, HEAD.y + NECK + br * .003 * pant - Math.abs(K.fw.v) * .1, HEAD.z + K.fw.v); D.head.rotation.set(K.hx.v + sh2 * .4 + (D.talk ? Math.sin(time * 7) * .018 : 0), K.hy.v + sh2, K.hz.v + sw * .1 + (D.talk ? Math.sin(time * 4.3) * .025 : 0));
  D.chin2.position.z = -.005 + K.fw.v * .5; D.tie.position.z = .112 + K.jaw.v * .05 + K.fw.v * .2; D.tie.position.y = 1.388 - K.jaw.v * .1; D.tie.rotation.set(-.5 - clamp(K.tie.v, 0, 1.3) * .75 + Math.sin(time * 33) * .1 * K.tie.v * T, 0, Math.sin(time * 21) * .12 * K.tie.v);
  // his colour: white as a sheet, or beetroot
  const pa = clamp(K.pale.v, -1, 1); if (Math.abs(pa - (D.pa || 0)) > .004 || D.pa == null) { D.pa = pa; pa >= 0 ? TINT.setRGB(lerp(1, .86, pa), lerp(1, 1.12, pa), lerp(1, 1.08, pa)) : TINT.setRGB(1, lerp(1, .5, -pa), lerp(1, .46, -pa)); for (const [m, c] of D.tint) m.color.copy(c).multiply(TINT); }
  for (const e of D.ears) e.g.rotation.z = e.s * (-.2 + .22 * clamp(K.hair.v, 0, 1.2) + Math.sin(time * 28) * .05 * T);
  // eyes
  const pop = clamp(K.pop.v, 0, 1.35), al = clamp((K.eye.v - 1) / .5, 0, 1.2), ek = al * .12 + pop * .5, lid0 = K.lid.v;
  for (const e of D.eyes) {
    const tw = e.s > 0 ? clamp(K.tw.v, 0, 1) : 0, jit = tw * (Math.sin(time * 34) > .3 ? .45 : .1), lid = clamp(Math.max(lid0 + jit + (D.shiner ? D.shiner[e.s > 0 ? 1 : 0] : 0), D.bl > .5 ? 1 : D.bl * 2 * (1 - lid0) + lid0 * (1 - D.bl)), 0, 1), open = 1 - lid;
    // the dots never quite keep still
    const dz = clamp(K.diz.v, 0, 1), da = time * 8.5 * e.s + e.s, nx = dz * Math.cos(da) * .0125 + Math.sin(time * 2.3 + Math.sin(time * 1.1) * 2) * .0012 + T * Math.sin(time * 41) * .0012, gx = clamp(K.lx.v, -1.1, 1.1) * .0145 + nx, gy = clamp(K.ly.v, -1.1, 1.25) * .0135 + dz * Math.sin(da) * .0125 + T * Math.sin(time * 37) * .0009, x = e.s * (.055 + pop * .015), y = EYE + pop * .004;
    e.g.position.set(x, y, frontZ(x, y)); e.g.rotation.set(0, e.s * .3 * (1 - pop * .7), 0);
    const R0 = .034 * Math.min(1, pop * 1.6) + .019 * pop; e.white.visible = pop > .04; e.white.scale.set(R0, R0 * 1.06, R0 * (.35 + .95 * pop)); e.white.position.z = -.004 + pop * .006;
    const p = clamp(K.pup.v, .3, 1.3), ds = lerp(1 + al * .12 + (1 - al) * (p - 1) * .5, .62 + p * .5, Math.min(1, pop)); e.dot.visible = open > .22; e.dot.scale.set(ds * (1 + (1 - open) * .25), ds * Math.max(.2, Math.min(1, open * 1.12)), 1);
    const zz = pop > .04 ? e.white.position.z + e.white.scale.z * Math.sqrt(Math.max(0, 1 - (gx / R0) ** 2 - (gy / R0) ** 2)) : 0, zf = frontZ(clamp(x + gx, -.13, .13), y + gy) - frontZ(x, y); e.dot.position.set(gx, gy, Math.max(zz, zf + .002));
    e.shut.visible = open <= .22; e.shut.position.set(0, -.002, Math.max(.004, e.white.visible ? zz + .003 : 0));
    const lw = clamp(K.low.v + D.bl * .15 + jit * .4, 0, 1), by = -.0262 + lw * .005 - pop * .026 + gy * .25; e.bag.position.set(gx * .3 - e.s * .001, by, frontZ(x, y + by) - frontZ(x, y) + .001); e.bag.rotation.z = -e.s * (.28 + .16 * clamp(-K.ba.v, 0, 1)); e.bag.scale.setScalar(1 + pop * .25 + al * .08);
  }
  // glasses slip down his nose when he peers at something and hop when he's shocked
  const g = K.gl.v; D.spec.position.set(0, EYE - .001 + ek * .005 + (g > 0 ? g * .013 : g * .034), .143 + pop * .024 + Math.max(0, -g) * .012); D.spec.rotation.set(g < 0 ? -g * .16 : -.02, 0, (g > 0 ? Math.sin(time * 30) * .02 * g * T + g * .035 : 0) + (D.bent || 0) * .13);
  for (const q of D.rims) { q.g.position.y = q.s > 0 ? -.007 * (D.bent || 0) : 0; q.g.position.x = q.s * (.0645 + ek * .008); q.g.scale.setScalar(1.04 + ek * .3); q.g.rotation.y = q.s * .17; } D.bridge.scale.setScalar(.95);
  for (const b of D.brows) { const up = K.by.v + (b.s > 0 ? K.bs.v * .02 : -K.bs.v * .004) + ek * .016, x = b.s * (.062 + ek * .008), y = EYE + .073 + up; b.m.position.set(x, y, frontZ(x, Math.min(y, .15)) + .008 + ek * .008); b.m.rotation.set(y > .12 ? -.3 : 0, b.s * .4, b.s * (K.ba.v * .42 - .06 + (b.s > 0 ? -K.bs.v * .12 : 0))); }
  hairPose(D, K.hair.v + (K.hair.v > .3 ? Math.sin(time * 31) * .02 * T : 0)); D.face.scale.set(1 - .02 * K.jaw.v + pf * .1, 1 + .015 * K.jaw.v - pf * .02, 1 + pf * .05); D.nose.scale.setScalar(1 + .07 * Math.max(0, Math.sin(time * 9)) * K.sweat.v);
  mouth(D); drips(D, time);
  Knock.pose(D, dt); for (const A of D.arms) armTo(D, A, dt, sh);
  Knock.tick(D, dt, time); stepBook(D, dt); stepBits(D, dt);
  D.glow.material.opacity = .5 + Math.sin(time * 5.1) * .03;
}
// sweat rolls down his forehead and temples; tears shoot out in two fountains
function drips(D, t) {
  const sw = clamp(D.K.sweat.v, 0, 1), te = clamp(D.K.tears.v, 0, 1); D.sweat.visible = sw > .05; D.tears.visible = te > .05; Q.identity();
  if (D.sweat.visible) { for (let i = 0; i < 9; i++) { const a = PERM[i * 7 + 1], f = (t * (.22 + PERM[i * 5] * .2) + a) % 1, x = [-.1, .095, -.052, .04, -.128, .126, .0, -.085, .075][i], y = lerp(.135, [-.02, .0, .1, .1, -.08, -.07, .095, .07, .06][i], f * f), on = i < sw * 9.5 ? Math.min(1, f * 6) * Math.min(1, (1 - f) * 5) : 0, s = Math.max(.0001, (.0062 + a * .003) * on), w = prof(y)[0], xx = clamp(x, -w * .97, w * .97); M4.compose(P3.set(xx, y, frontZ(xx, y) + .003), Q, S3.set(s, s * 1.2, s)); D.sweat.setMatrixAt(i, M4); } D.sweat.instanceMatrix.needsUpdate = true; }
  if (D.tears.visible) { for (let i = 0; i < 36; i++) { const e = i % 2 ? 1 : -1, a = PERM[i * 3 + 2], b = PERM[i * 11 + 5], f = (t * 1.35 + i / 36 * 3.1) % 1, vx = e * (.1 + a * .16), vy = .3 + b * .2, s = Math.max(.0001, (.0065 + a * .004) * te * Math.min(1, f * 8) * Math.min(1, (1 - f) * 4)); P3.set(e * .085 + vx * f, EYE - .005 + vy * f - .85 * f * f, .145 + .1 * f); E.set(0, 0, Math.atan2(vy - 1.7 * f, vx) + Math.PI / 2, 'XYZ'); Q.setFromEuler(E); M4.compose(P3, Q, S3.set(s, s * 1.25, s)); D.tears.setMatrixAt(i, M4); } D.tears.instanceMatrix.needsUpdate = true; }
}

/* ---------------- the book, on its way through ---------------- */
// where: 'drop' falls onto the counter, 'held' in his hands, 'desk' on the mat, 'down' behind the counter, 'show' held up, 'gone' handed back
const WHERE = { desk: { p: [0, TOP + .02, .46], r: [-1.4, 0, .1] }, held: { p: [0, 1.2, .335], r: [-.3, 0, 0] }, open: { p: [.05, 1.2, .335], r: [-.35, .12, 0], open: 1 }, side: { p: [0, 1.21, .345], r: [-.2, -1.05, .06] }, back: { p: [0, 1.2, .335], r: [-.25, Math.PI, 0] },
  sniff: { p: [0, 1.31, .3], r: [-.75, 0, 0] }, shake: { p: [0, 1.22, .345], r: [-.2, 0, Math.PI], open: .35 }, down: { p: [0, .8, .02], r: [-.6, 0, .4] }, show: { p: [0, 1.26, .38], r: [-.14, 0, 0] }, gone: { p: [0, 1.18, 1.75], r: [-.2, 0, 0] } };
export function setBook(D, vis, heap, dispose) {
  if (D.book) { D.G.remove(D.book.g); D.book.dispose && D.book.dispose(); D.book = null; }
  if (!vis) return; const g = new THREE.Group(); g.add(vis); D.G.add(g); D.book = { g, vis, heap: !!heap, dispose, w: null, v: V(0, 0, 0) };
}
export function moveBook(D, where, instant) {
  const b = D.book; if (!b) return; if (b.heap && !['drop', 'down', 'show', 'gone'].includes(where)) where = 'desk'; if (b.w === 'shake' || where === 'shake') b.sh = 0; b.w = where;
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
  const w = WHERE[b.w], k = 1 - Math.exp(-dt * (b.w === 'gone' ? 5 : 11)); g.position.lerp(P3.set(...w.p), k); if (b.w === 'shake') { b.sh = (b.sh || 0) + dt; const q = Math.max(0, 1.3 - b.sh); g.position.y += Math.sin(D.time * 30) * .012 * Math.min(1, q * 2); if (b.sh > .3 && b.sh < 1.2 && Math.random() < dt * 11) { puff(D, 1, g.position); } }
  if (D.onCover) D.onCover(w.open || 0, dt); if (b.w === 'held' || b.w === 'show') { g.position.x += D.man.position.x * .6; if (b.w === 'held') g.position.y -= D.K.jaw.v * .03 * k; }
  g.rotation.x = lerp(g.rotation.x, b.heap ? 0 : w.r[0], k); g.rotation.y = lerp(g.rotation.y, w.r[1] + (b.w === 'show' ? Math.sin(D.time * 2.2) * .22 : 0), k); g.rotation.z = lerp(g.rotation.z, w.r[2], k);
  if (b.w === 'down' && g.position.y < .85) g.visible = false; else g.visible = true;
  if (b.w === 'gone' && g.position.z > 1.6) setBook(D, null);
}
function toss(q, x, k) { q.m.visible = true; q.t = 0; q.m.position.set(x, TOP - .06, .02 + Math.random() * .06); q.v.set((Math.random() - .5) * .9 * k - x * .5, 1.9 + Math.random() * 1.3, .1 + Math.random() * .35); q.w.set(Math.random() * 9, Math.random() * 9, Math.random() * 9); }
function puff(D, n, p) { let c = 0; for (const q of D.bits) { if (c >= n) break; if (q.t < 2) continue; toss(q, 0, 1); q.m.position.set(p.x + (Math.random() - .5) * .16, p.y + .02, p.z); q.v.y *= .5; c++; } }
function stepBits(D, dt) {
  if (D.work) { D.workT -= dt; if (D.workT < 0) { D.workT = .16 + Math.random() * .2; const f = D.bits.filter(q => q.t > 2); for (let i = 0; i < 2 && f[i]; i++) toss(f[i], (Math.random() - .5) * .3, 1); if (!D.hunt && Math.random() < .3) { const w = D.tools.filter(q => q.t > 2); if (w.length) toss(w[Math.random() * w.length | 0], (Math.random() - .5) * .36, .5); } } }
  for (const q of [...D.bits, ...D.tools]) { if (!q.m.visible) { q.t = 9; continue; } q.t += dt; const big = q.m.isGroup; q.v.y -= (big ? 7 : 5.5) * dt; if (!big && q.v.y < -.9) q.v.y = -.9; q.m.position.addScaledVector(q.v, dt); q.m.rotation.x += q.w.x * dt; q.m.rotation.y += q.w.y * dt; q.m.rotation.z += q.w.z * dt;
    const p = q.m.position; if (big ? p.y < TOP - .1 : (p.y < TOP + .008 && p.z > .13)) { if (big) q.m.visible = false; else { p.y = TOP + .008; q.v.set(0, 0, 0); q.w.set(0, 0, 0); q.m.rotation.x = -Math.PI / 2; if (q.t > 6) q.m.visible = false; } } else if (p.y < TOP - .3) q.m.visible = false; }
  if (D.sparkT < 1.3) { D.sparkT += dt; const a = D.spark.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const v = D.sparkV[i]; a.setXYZ(i, a.getX(i) + v.x * dt, a.getY(i) + v.y * dt, a.getZ(i) + v.z * dt); v.y -= .8 * dt; } a.needsUpdate = true; D.spark.material.opacity = Math.max(0, 1 - D.sparkT / 1.2); } else D.spark.visible = false;
}
export function sparkle(D) { const a = D.spark.geometry.attributes.position; D.sparkV = []; for (let i = 0; i < a.count; i++) { const an = Math.random() * 6.28, s = .15 + Math.random() * .5; a.setXYZ(i, Math.cos(an) * .06, 1.3 + Math.sin(an) * .1, .4); D.sparkV.push(V(Math.cos(an) * s, Math.sin(an) * s + .2, Math.random() * .3)); } D.sparkT = 0; D.spark.visible = true; }
// out from behind the counter and into the shared room, or back again
export function comeOut(D, scene, s) { if (D.out) return; scene.add(D.man); D.man.scale.setScalar(s); D.legs.visible = D.nape.visible = true; D.out = { p: V(0, 0, 0), yaw: 0, k: 0, stride: 0, s }; D.K.y.v = D.K.y.t = D.K.y.d = 0; Object.assign(D.out, { beat: 0, reach: 0, low: 0 });
  handTool(D); }
export function handTool(D) { if (!D.tool) { D.tool = hammerModel(); D.tool.position.set(-.1, .045, .014); D.tool.rotation.z = Math.PI / 2; D.tool.scale.setScalar(.95); D.arms[1].hand.add(D.tool); } D.tool.visible = false; }
export function goBack(D) { if (!D.out) return; D.out = null; D.G.add(D.man); D.man.scale.setScalar(1); D.man.rotation.set(0, 0, 0); D.legs.visible = D.nape.visible = false; if (D.tool) D.tool.visible = false; D.K.y.v = -.9; D.K.y.t = 0; }
export function setWork(D, on, hunt) { D.work = on; D.hunt = !!hunt; if (on) D.hands = 'down'; else D.K.y.t = 0; }
export const duck = D => { D.K.y.t = -.8; D.hands = 'down'; };
// x: how far to the side (metres), y: how far down (-1.15 is right under the counter), lean: tilts him (radians). k: how quick
// (about 1/k seconds to get there; ky for up and down, if that's quicker), z: 1 for no overshoot, less for a little bounce at the end
export function dodge(D, x = 0, y = 0, lean = 0, k = 22, z = .8, ky = k) { const g = D.dg = D.dg || { x: 0, y: 0, l: 0, vx: 0, vy: 0, tx: 0, ty: 0, tl: 0 }; g.tx = x; g.ty = y; g.tl = lean; g.k = k; g.z = z; g.ky = ky; }
export const dodging = D => !!D.dg && (Math.abs(D.dg.x) > .02 || D.dg.y < -.02 || Math.abs(D.dg.tx) > .02 || D.dg.ty < -.02);
export function lookAt(D, x, y) { D.look = { x: clamp(x, -1, 1), y: clamp(y, -1, 1), t: 1.4 }; }
// the camera keeps his head and the counter inside the part of the screen the controls leave free (top and bot are in 0-1 of its height)
export function deskPose(D, aspect, top, bot, fov) {
  const z = clamp(D.K.zoom.v, 0, 1), yT = lerp(1.97, 1.9, z), yB = lerp(TOP - .13, 1.17, z), free = Math.max(.3, 1 - top - bot), tan = Math.tan(fov * Math.PI / 360), vis = Math.max((yT - yB) / free, lerp(.74, .54, z) / aspect), dist = vis / (2 * tan), cy = yT - vis * (.5 - 0) + vis * top;
  const j = D.nk.jolt * .016 * Math.sin((D.time || 0) * 52); D.pose.p.set(j * .6, cy + dist * .17 + j, dist + .1); D.pose.t.set(j * .6, cy + j, .1); return D.pose;
}
export const busy = D => Knock.busy(D) || D.talk || D.work || !LOOSE.includes(D.mood) || !!D.book || !!D.look || D.st < 1.5 || D.sparkT < 1.3 || D.bl > 0 || D.bits.some(q => q.m.visible && q.v.y);
export function touchMood(D) { D.st = 0; }
