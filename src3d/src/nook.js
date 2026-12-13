// Home: a reading nook with a stained-glass window, window seat, plants,
// ivy, a floor lamp and a spiral staircase. Units are meters.
import * as THREE from 'three';
import { leafMesh, vineStrand, vineAlong, stainedGlassTex, spinesTex } from './decor.js';

export const NX = -40;

function archShape(w, h, r) {
  // rectangle with a semicircular top, origin at bottom center
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0);
  return s;
}
function archPoints(w, h, r, n = 24, y0 = 0) {
  const pts = [new THREE.Vector3(-w / 2, y0, 0), new THREE.Vector3(-w / 2, y0 + h - r, 0)];
  for (let i = 1; i < n; i++) { const a = Math.PI - i / n * Math.PI; pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + h - r + Math.sin(a) * r, 0)); }
  pts.push(new THREE.Vector3(w / 2, y0 + h - r, 0), new THREE.Vector3(w / 2, y0, 0));
  return pts;
}

export function createNook(R, H) {
  const { woodMat, glowTex, shaftTex, rugTex, paperTex } = H;
  const G = new THREE.Group(); G.position.set(NX, 0, 0); R.scene.add(G);
  const add = (m, x, y, z, cast = true) => { m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; G.add(m); return m; };

  // floor, rug, wall
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), woodMat(new THREE.Color(0x8a5a32), 3, 3, 0, .5));
  floor.rotation.x = -Math.PI / 2; add(floor, 0, 0, 3, false);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.3, 48), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }));
  rug.rotation.x = -Math.PI / 2; rug.scale.set(1.3, 1, 1); add(rug, -.1, .006, 1.7, false);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), woodMat(new THREE.Color(0x3a2416), 4, 3, Math.PI / 2, .85));
  add(wall, 0, 4, -.62, false);

  // stained-glass window
  const WW = 1.5, WH = 2.9, WY = 1.05;
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(WW, WW * 2 * (WH / WW) / 2 * 1), new THREE.MeshBasicMaterial({ map: stainedGlassTex(), transparent: true, alphaTest: .4, toneMapped: false, fog: false }));
  glass.geometry = new THREE.PlaneGeometry(WW, WH); glass.material.color.setRGB(1.05, 1.0, .92);
  add(glass, 0, WY + WH / 2, -.58, false);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd9a0, transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(3.6, 4.6, 1); add(halo, 0, WY + WH * .55, -.2, false);
  // frame: thick dark wood arch around the glass
  const outer = archShape(WW + .34, WH + .17, (WW + .34) / 2), inner = archShape(WW, WH, WW / 2);
  outer.holes.push(new THREE.Path(inner.getPoints(40).reverse()));
  const frameGeo = new THREE.ExtrudeGeometry(outer, { depth: .24, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2, curveSegments: 40 });
  const frameMat = woodMat(new THREE.Color(0x4a2c16), .6, .6, 0, .6);
  add(new THREE.Mesh(frameGeo, frameMat), 0, WY, -.66);
  // sill + window seat
  add(new THREE.Mesh(new THREE.BoxGeometry(WW + .6, .08, .5), frameMat), 0, WY - .04, -.38);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.3, .5, .7), woodMat(new THREE.Color(0x5a3418), 1, .3)), 0, .25, -.25);
  const velvet = new THREE.MeshStandardMaterial({ color: 0x2c4a26, roughness: .92, metalness: 0, sheen: 1 });
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(2.2, .14, .64), velvet); add(cushion, 0, .57, -.24);
  const pillow = (x, c, rz) => { const p = new THREE.Mesh(new THREE.SphereGeometry(.22, 20, 14), new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); p.scale.set(1.1, .85, .45); p.rotation.z = rz; add(p, x, .82, -.43); };
  pillow(-.88, 0x2f5a2a, .25); pillow(-.6, 0xb8862e, -.1); pillow(.95, 0x6a2418, -.2);
  // open book resting on the cushion
  const bookG = new THREE.Group();
  const pageMat = new THREE.MeshStandardMaterial({ map: paperTex, roughness: .95, side: THREE.DoubleSide });
  for (const sd of [-1, 1]) { const pg = new THREE.Mesh(new THREE.BoxGeometry(.2, .012, .27), pageMat); pg.position.set(sd * .1, .008, 0); pg.rotation.z = sd * -.12; pg.castShadow = true; bookG.add(pg); }
  const bc = new THREE.Mesh(new THREE.BoxGeometry(.43, .008, .29), new THREE.MeshStandardMaterial({ color: 0x5a1d14, roughness: .6 })); bc.position.y = -.004; bookG.add(bc);
  bookG.position.set(.28, .655, -.12); bookG.rotation.y = .35; G.add(bookG);
  // tea cup on the sill
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(.045, .035, .08, 20), new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: .3 })); add(cup, .55, WY + .04, -.3);

  // bookcases either side of the window
  const spines = spinesTex(), caseMat = woodMat(new THREE.Color(0x4a2c16), .5, 2, Math.PI / 2);
  for (const sx of [-1, 1]) {
    const x = sx * 1.85;
    add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 4.6, .5), caseMat), x, 2.3, -.4);
    const books = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.3), new THREE.MeshStandardMaterial({ map: spines, roughness: .8 })); add(books, x, 2.3, -.14, false);
    add(new THREE.Mesh(new THREE.BoxGeometry(1.75, .14, .62), caseMat), x, 4.65, -.36);
  }

  // floor lamp (left)
  const brass = new THREE.MeshStandardMaterial({ color: 0xc8953e, metalness: .85, roughness: .3 });
  add(new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1.55, 10), brass), -1.05, .78, .55);
  add(new THREE.Mesh(new THREE.CylinderGeometry(.16, .18, .03, 24), brass), -1.05, .015, .55);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(.14, .26, .3, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2d39a, emissive: 0xffa040, emissiveIntensity: 1.6, side: THREE.DoubleSide, roughness: .8 }));
  add(shade, -1.05, 1.62, .55, false);
  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb060, transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending }));
  lampGlow.scale.set(1.6, 1.6, 1); add(lampGlow, -1.05, 1.58, .6, false);

  // potted plants
  const terracotta = new THREE.MeshStandardMaterial({ color: 0x9a4a2a, roughness: .85 });
  const leaves = [];
  const plant = (x, y, z, r, hgt, n) => {
    add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * .75, r * 1.4, 18), terracotta), x, y + r * .7, z);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, rr = Math.random() * r * 2.2, hh = y + r * 1.4 + Math.random() * hgt;
      leaves.push({ p: new THREE.Vector3(x + Math.cos(a) * rr, hh, z + Math.sin(a) * rr), s: .09 + Math.random() * .08, rx: -1 + Math.random() * .6, ry: a, rz: Math.PI + (Math.random() - .5) * 1.2 });
    }
  };
  plant(-.5, WY, -.36, .07, .35, 40); plant(.2, WY, -.4, .06, .25, 26);
  plant(1.05, 0, .35, .2, 1.0, 120);
  // ivy around the arch and hanging from the bookcases
  const arch = archPoints(WW + .4, WH + .2, (WW + .4) / 2, 30, WY).map(p => p.add(new THREE.Vector3(0, 0, -.38)));
  vineAlong(leaves, arch.slice(1, -1), 16, .12, .12);
  for (let i = 0; i < 9; i++) { const k = .15 + i / 9 * .7; const idx = Math.floor(k * (arch.length - 1)); const p = arch[idx].clone(); p.z += .04; vineStrand(leaves, p, .4 + Math.random() * 1.3, .1, 10, .18); }
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) vineStrand(leaves, new THREE.Vector3(sx * (1.25 + i * .32 + Math.random() * .1), 4.68, -.08), .6 + Math.random() * 1.8, .11, 9, .2);
  vineAlong(leaves, [new THREE.Vector3(-2.6, 4.75, -.1), new THREE.Vector3(-1, 4.8, -.12), new THREE.Vector3(1, 4.8, -.12), new THREE.Vector3(2.6, 4.75, -.1)], 12, .12, .15);
  G.add(leafMesh(leaves, { shadow: true }));

  // spiral staircase (right foreground)
  const stairs = new THREE.Group(); stairs.position.set(1.15, 0, 1.75); G.add(stairs);
  const stepMat = woodMat(new THREE.Color(0x6a4224), .3, .3), iron = new THREE.MeshStandardMaterial({ color: 0x1a1410, metalness: .7, roughness: .45 });
  const nSteps = 24, rise = .19, turn = .32, R0 = .82;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, nSteps * rise + 1.2, 12), iron); pole.position.y = (nSteps * rise + 1.2) / 2; pole.castShadow = true; stairs.add(pole);
  const balPos = [];
  for (let i = 0; i < nSteps; i++) {
    const a = 2.3 + i * turn, y = (i + 1) * rise;
    const st = new THREE.Mesh(new THREE.BoxGeometry(R0, .045, .34), stepMat);
    st.position.set(Math.cos(a) * R0 / 2, y, -Math.sin(a) * R0 / 2); st.rotation.y = a; st.castShadow = st.receiveShadow = true; stairs.add(st);
    balPos.push(new THREE.Vector3(Math.cos(a) * (R0 - .04), y + .45, -Math.sin(a) * (R0 - .04)));
  }
  const bal = new THREE.InstancedMesh(new THREE.CylinderGeometry(.01, .01, .9, 6), iron, balPos.length);
  const mm = new THREE.Matrix4(); balPos.forEach((p, i) => { mm.makeTranslation(p.x, p.y, p.z); bal.setMatrixAt(i, mm); }); bal.castShadow = true; stairs.add(bal);
  const helix = new THREE.CatmullRomCurve3(Array.from({ length: nSteps + 1 }, (_, i) => { const a = 2.3 + i * turn; return new THREE.Vector3(Math.cos(a) * (R0 - .04), (i + 1) * rise + .9, -Math.sin(a) * (R0 - .04)); }));
  const rail = new THREE.Mesh(new THREE.TubeGeometry(helix, 160, .028, 8, false), woodMat(new THREE.Color(0x5a3418), .2, 2)); rail.castShadow = true; stairs.add(rail);

  // god rays from the window
  const rays = new THREE.Group(); G.add(rays);
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.45 + Math.random() * .4, 5.5), new THREE.MeshBasicMaterial({ map: shaftTex, color: [0xffd08a, 0xffe2a8, 0xd8f0a0, 0xffc070, 0xffe8b8][i], transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.geometry.translate(0, -2.75, 0);
    m.position.set(-.5 + i * .25, WY + WH * .7 - (i % 2) * .4, -.5); m.rotation.set(-.95 - Math.random() * .2, (Math.random() - .5) * .35, .12 - i * .06); rays.add(m);
  }
  // dappled colored light on the floor
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), new THREE.MeshBasicMaterial({ map: glass.material.map, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.rotation.z = .15; pool.position.set(.1, .012, 1.9); G.add(pool);

  return { G, rays, halo, lampGlow, shade, pose: { p: new THREE.Vector3(NX + .1, 1.85, 6.2), t: new THREE.Vector3(NX - .05, 1.55, 0) }, lampPos: new THREE.Vector3(NX - 1.05, 1.62, .6) };
}
export function nookTick(N, t) {
  N.rays.children.forEach((m, i) => { m.material.opacity = .075 + Math.sin(t * .35 + i * 1.9) * .03; });
  N.halo.material.opacity = .28 + Math.sin(t * .4) * .05;
  const f = .92 + Math.sin(t * 6.1) * .03 + Math.sin(t * 11.7) * .02;
  N.lampGlow.material.opacity = .8 * f; N.shade.material.emissiveIntensity = 1.6 * f;
}
