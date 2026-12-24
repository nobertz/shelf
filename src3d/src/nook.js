// Home (v48): a quiet corner at dusk. One big window, a seat under it and a lamp. It sits behind the day's numbers, so it's
// kept plain: the sky is where the words go. Units are metres.
import * as THREE from 'three';
import { GREEN, WALNUT, CREAM, BRASS, woodMat, floorMat, paint, plank, merge, wainscot, washMat, duskMat } from './room.js';

export const NX = -40;

export function createNook(R, H) {
  const { glowTex } = H, G = new THREE.Group(); G.position.set(NX, 0, 0); R.scene.add(G);
  const add = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; G.add(m); return m; };
  const wall = paint(GREEN), trim = paint(0x46604f, .7), walnut = woodMat(WALNUT, .5), brass = new THREE.MeshStandardMaterial({ color: BRASS, metalness: .85, roughness: .34 });
  const cloth = (c, r = .95) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const W = 2.3, HT = 4.3, Y = 1.12;   // the window: how wide and tall, and where its sill is

  const fl = add(new THREE.PlaneGeometry(9, 8), floorMat(3.4, 3), 0, 0, 3.4, false); fl.rotation.x = -Math.PI / 2;
  // the wall, with a hole for the window
  const s = new THREE.Shape(); s.moveTo(-4.5, 0); s.lineTo(4.5, 0); s.lineTo(4.5, 7); s.lineTo(-4.5, 7); s.lineTo(-4.5, 0);
  const o = new THREE.Path(); o.moveTo(-W / 2, Y); o.lineTo(-W / 2, Y + HT); o.lineTo(W / 2, Y + HT); o.lineTo(W / 2, Y); o.lineTo(-W / 2, Y); s.holes.push(o);
  add(new THREE.ShapeGeometry(s), wall, 0, 0, -.6, false);
  const sky = duskMat(); sky.uniforms.asp.value = W / HT; const view = add(new THREE.PlaneGeometry(W + .5, HT + .4), sky, 0, Y + HT / 2, -1.05, false); view.receiveShadow = false;
  // reveal, casing and slim glazing bars
  const fr = [], b = (w, h, d, x, y, z) => fr.push(plank(w, h, d, h > w ? 'y' : 'x', x, y, z, .008));
  for (const q of [-1, 1]) { b(.05, HT, .3, q * (W / 2 + .02), Y + HT / 2, -.72); b(.11, HT + .22, .05, q * (W / 2 + .07), Y + HT / 2 + .02, -.575); }
  b(W + .28, .13, .06, 0, Y + HT + .065, -.57); b(W + .36, .035, .1, 0, Y + HT + .145, -.56); b(W + .1, .05, .3, 0, Y + HT + .02, -.72);
  b(.036, HT, .04, 0, Y + HT / 2, -.8); for (const k of [.12, .488]) b(W, .03, .035, 0, Y + HT * k, -.8);
  add(merge(fr), trim); add(plank(W + .5, .06, .42, 'x', 0, 0, 0, .014), walnut, 0, Y - .02, -.45);
  // panelling below, and the seat
  add(wainscot(-4.5, 4.5, 0, .98, -.6, 9), trim, 0, 0, 0, false);
  add(merge([plank(2.5, .05, .72, 'x', 0, .47, 0), plank(2.42, .4, .66, 'x', 0, .245, 0), ...[-1, 0, 1].map(k => plank(.7, .28, .02, 'x', k * .79, .25, .335, .008))]), walnut, 0, 0, -.22);
  add(plank(2.44, .14, .68, 'x', 0, 0, 0, .06), cloth(CREAM), 0, .565, -.21);
  const pillow = (x, c, rz, k = 1) => { const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position;   // a ball squared off, thinning toward the seams
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Yy = p.getY(i), a = Math.atan2(Yy, X), r = Math.min(1, Math.hypot(X, Yy)), q = r * Math.pow(Math.pow(Math.abs(Math.cos(a)), 5) + Math.pow(Math.abs(Math.sin(a)), 5), -.2); p.setXYZ(i, Math.cos(a) * q * .25, Math.sin(a) * q * .235, Math.sign(p.getZ(i)) * .1 * Math.pow(1 - Math.pow(r, 2.6), .7)); } g.computeVertexNormals();
    const m = add(g, cloth(c), x, .83, -.38); m.rotation.set(-.22, 0, rz); m.scale.setScalar(k); };
  pillow(-.93, 0xb9683f, .1); pillow(-.58, 0xe0c48c, -.12, .86); pillow(.98, 0x5b7a86, -.08);
  // an open book and a folded blanket
  const bk = new THREE.Group(), page = cloth(0xf4ecd9); for (const q of [-1, 1]) { const m = new THREE.Mesh(plank(.17, .02, .24, 'x', q * .087, .014, 0, .008), page); m.rotation.z = q * -.1; m.castShadow = true; bk.add(m); }
  const cov = new THREE.Mesh(plank(.37, .008, .26, 'x'), cloth(0x7a3328, .6)); bk.add(cov); bk.position.set(.3, .645, -.08); bk.rotation.y = .4; G.add(bk);
  // curtains: two still, soft folds
  const drape = (x, w) => { const g = new THREE.PlaneGeometry(w, HT + 1.02, 40, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = p.getY(i) / HT; p.setZ(i, Math.sin(u * 27 + Math.sin(v * 2.2 + x) * .5) * .035 + Math.sin(u * 11) * .02); p.setX(i, p.getX(i) * (1 + .1 * (.5 - v))); } g.computeVertexNormals(); const m = add(g, new THREE.MeshStandardMaterial({ color: 0xe9dcc2, roughness: 1, side: THREE.DoubleSide }), x, Y + HT / 2 - .32, -.44); return m; };
  drape(-1.44, .5); drape(1.44, .5);
  const rod = add(new THREE.CylinderGeometry(.018, .018, 3.4, 12), brass, 0, Y + HT + .24, -.44); rod.rotation.z = Math.PI / 2;
  // floor lamp
  const lx = .93, lz = .42; add(new THREE.CylinderGeometry(.013, .013, 1.5, 12), brass, lx, .76, lz); add(new THREE.CylinderGeometry(.15, .16, .022, 32), brass, lx, .011, lz);
  const shade = add(new THREE.CylinderGeometry(.16, .23, .28, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xf6e3bf, emissive: 0xffb562, emissiveIntensity: .95, side: THREE.DoubleSide, roughness: 1 }), lx, 1.58, lz, false);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc27c, transparent: true, opacity: .34, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(1.9, 1.9, 1); halo.position.set(lx, 1.56, lz + .05); G.add(halo);
  const pool = add(new THREE.CircleGeometry(1.5, 40), washMat(0xffb066, .22, true), lx - .1, .01, lz + .2, false); pool.rotation.x = -Math.PI / 2;
  // a plain wool rug
  const rug = add(new THREE.CircleGeometry(1.25, 64), cloth(0xd9ccb2, 1), -.15, .006, 1.75, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.25, 1, 1);
  const edge = add(new THREE.RingGeometry(1.1, 1.14, 64), cloth(0x6b8172, 1), -.15, .009, 1.75, false); edge.rotation.x = -Math.PI / 2; edge.scale.set(1.25, 1, 1);

  return { G, sky, halo, shade, pose: { p: new THREE.Vector3(NX, 1.95, 6.35), t: new THREE.Vector3(NX, 2.02, 0) }, lampPos: new THREE.Vector3(NX + lx, 1.6, lz + .1) };
}
export function nookTick(N, t) { N.sky.uniforms.t.value = t; }
