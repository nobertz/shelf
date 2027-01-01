// Shelf 3D library: a candlelit bookcase room with real 3D books you can
// pick up, drag between shelves, and throw around (cannon-es physics).
import * as THREE from 'three';
import { glowMap } from './foliage.js';
import * as CANNON from 'cannon-es';
import * as Hoop from './hoop.js';
import * as Nook from './nook.js';
import * as Knock from './knock.js';
import * as Rack from './rack.js';
import * as Desk from './librarian.js';
import * as BM from './bookmodel.js';
import * as Case from './bookcase.js';
import * as Quake from './quake.js';
import { reflections, flicker } from './room.js';
import { governor, strain, pacer } from './perf.js';
import * as Hall from './hall.js';
import * as Things from './things.js';
import * as Hammer from './hammer.js';
import * as Dash from './dash.js';

const S = 1.0;          // slot width
const P = 1.42;         // shelf pitch (vertical)
const D = 0.62;         // shelf depth
const PLANK = 0.075;    // plank thickness
const SIDE = 0.14;      // side post thickness
const GRAV = -26;
const FRONT_Z = D / 2;  // front edge of shelves
const HOLD_Z = FRONT_Z + 0.55;
const LANE_Z = FRONT_Z + 1.0;   // thrown books fly up in front of the bookcase, clear of the shelves
const TOP_Y = Case.TOP;                // the top of the bookcase, where things stand
const HEAD = 1.5;                  // room left above the shelves for them
const LOOK_UP = 2.4;             // how far above the bookcase the view will follow one
const CASE = 2;                 // collision group for the shelves themselves
const DIM = .5;                 // how far back in the dark the other books stand when a chip is on
const TAU = Math.PI * 2;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);

let R; // module state

/* ---------------- textures ---------------- */
function loadTex(url, srgb = true) {
  const t = new THREE.TextureLoader().load(url, () => { if (!R) return; wake(); R.texN = (R.texN || 0) + 1; if (R.texN >= 2) { R.woodReady = true; for (const f of R.unwooded || []) f(); R.unwooded = null; } });
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function paperTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#f2e4c6'; g.fillRect(0, 0, w, h);
    const im = g.getImageData(0, 0, w, h), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n * .8; }
    g.putImageData(im, 0, 0);
    const gr = g.createRadialGradient(w / 2, h / 2, w * .2, w / 2, h / 2, w * .75);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(110,70,20,.28)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(60,40,20,.16)';
    for (let y = 40; y < h - 30; y += 11) g.fillRect(28, y, w - 56 - (Math.random() * 40 | 0), 2);
  });
}
const softDotTex = () => glowMap([[0, 255, 255, 255, 1], [.25, 255, 255, 255, .55], [.6, 255, 255, 255, .12], [1, 255, 255, 255, 0]], 64);
const glowTex = () => glowMap([[0, 255, 190, 100, 1], [.2, 255, 190, 100, .55], [.55, 255, 190, 100, .12], [1, 255, 190, 100, 0]]);
function leatherCover(title, hue) {
  return canvasTex(360, 520, (g, w, h) => {
    const base = `hsl(${hue},45%,22%)`;
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const im = g.getImageData(0, 0, w, h), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 18; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    g.putImageData(im, 0, 0);
    g.strokeStyle = 'rgba(232,186,96,.85)'; g.lineWidth = 4; g.strokeRect(22, 22, w - 44, h - 44);
    g.lineWidth = 1.5; g.strokeRect(32, 32, w - 64, h - 64);
    g.fillStyle = '#e8ba60'; g.textAlign = 'center'; g.font = '600 34px Georgia, serif';
    const words = String(title).split(/\s+/); const lines = []; let cur = '';
    for (const wd of words) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w - 90 && cur) { lines.push(cur); cur = wd; } else cur = t; }
    if (cur) lines.push(cur);
    const ls = lines.slice(0, 6); let y = h / 2 - (ls.length - 1) * 21;
    for (const l of ls) { g.fillText(l, w / 2, y); y += 42; }
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(.07, 'rgba(255,255,255,.06)'); gr.addColorStop(.12, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
/* ---------------- dust particles (soft bokeh, world space) ---------------- */
function makeDust(n) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = Math.random(); pos[i * 3 + 1] = Math.random(); pos[i * 3 + 2] = Math.random(); seed[i] = Math.random(); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uBox: { value: new THREE.Vector3(6, 7, 4) }, uOrigin: { value: new THREE.Vector3() }, uMap: { value: softDotTex() }, uPx: { value: 1 }, uFocus: { value: 4 }, uAlpha: { value: 1 }, uS: { value: 1 } },
    vertexShader: `
      attribute float seed; uniform float uTime; uniform vec3 uBox; uniform vec3 uOrigin; uniform float uPx; uniform float uFocus; uniform float uS;
      varying float vA; varying float vS;
      void main(){
        vec3 p = position * uBox;
        float t = uTime * (0.03 + seed * 0.05);
        p.y += t * uBox.y * 0.35;
        p.x += sin(uTime * 0.21 + seed * 40.0) * 0.18 + sin(uTime*0.07+seed*9.0)*0.3;
        p.z += cos(uTime * 0.17 + seed * 31.0) * 0.12;
        vec3 rel = mod(p - uOrigin + uBox*0.5, uBox) - uBox*0.5;   // wrap around camera
        vec3 w = uOrigin + rel;
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float dist = -mv.z / uS;
        float blur = abs(dist - uFocus);
        vS = blur;
        float tw = 0.55 + 0.45 * sin(uTime * (0.8 + seed * 1.7) + seed * 60.0);
        // brighter inside the diagonal window light
        float shaft = smoothstep(1.6, 0.0, abs((w.x - uOrigin.x) + (w.y - uOrigin.y) * 0.45 + 0.6));
        vA = tw * (0.25 + 0.75 * shaft) / (1.0 + blur * 0.9);
        gl_PointSize = uPx * (3.0 + seed * 3.5 + blur * 9.0) * (4.0 / max(dist, 0.5));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uMap; uniform float uAlpha; varying float vA; varying float vS;
      void main(){
        vec4 c = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(1.0, 0.86, 0.6), vec3(1.0, 0.7, 0.4), clamp(vS*0.3,0.0,1.0));
        gl_FragColor = vec4(col * c.a * vA * uAlpha, c.a * vA * uAlpha);
      }`
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 10;
  return pts;
}

/* ---------------- book meshes ---------------- */
const ORIENT_Q = new THREE.Quaternion();
function hashHue(s) { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return [8, 18, 28, 140, 160, 210, 350, 0][Math.abs(h) % 8]; }

// how much of a real metre one unit of shelf height is
const REAL = BM.REAL_H, UP = 1 / REAL;
const dmgKey = i => JSON.stringify([i.burn || 0, i.swell || 0, i.wet || 0, i.slob || 0, i.flat || 0, i.goo || 0, i.seed || 0, i.bites || [], i.pages, i.ratio]);
// The book itself: the same boards, page block, rounded spine and damage as the one you read (bookmodel.js), blown up to
// shelf size. With `from`, it borrows that book's materials (for Hoops). It stands facing +z with the spine on the left.
function bookVisual(info, from) {
  const ratio = info.ratio || 1.45, C = info.swell || 0, L = info.burn || 0;
  const h = 1.0, w = clamp(h / ratio, .55, .85), coverT = BM.COVER_T * UP;
  const T = BM.pagesThick(info.pages || 200) * BM.flatK(info.flat || 0) * UP, sw = s => BM.swellAt(s, 0, C);
  const tSpine = T * sw(0), tFore = T * sw(1), t = T * sw(.7) + coverT * 2;   // a waterlogged book fans open toward the outer edge
  const grp = new THREE.Group(); grp.userData.id = info.id;
  const inner = new THREE.Group(), parts = new THREE.Group(); grp.add(inner); inner.add(parts);
  const M = from ? from : {
    spineMat: new THREE.MeshStandardMaterial({ map: R.tex.leather, color: 0x4a2414, roughness: .7, side: THREE.DoubleSide }),
    edgeMat: new THREE.MeshStandardMaterial({ map: R.tex.edge, roughness: .95 }),
    paperMat: new THREE.MeshStandardMaterial({ map: R.tex.paper, roughness: .95 }),
    insideMat: new THREE.MeshStandardMaterial({ map: R.tex.paper, roughness: .95 }),
    coverMat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .55 }),
    bodyMat: new THREE.MeshStandardMaterial({ roughness: 1, alphaTest: .5, color: 0xffffff }), leatherBase: new THREE.Color(0x4a2414),
  };
  const { spineMat, edgeMat, paperMat, insideMat, coverMat, bodyMat } = M;
  const shrink = BM.burnShrink(L), ragged = L > .45, z0 = -t / 2 + coverT;   // z0: where the pages start, on top of the back cover
  const x0 = -w / 2 + .012, W = w - .012, uv = (m, f) => { BM.flatUV(m.geometry, f); return m; };
  // page block, bulging and lumpy if it's been soaked
  const bx0 = x0 + .008, bw = (W - .008 - .017) * (ragged ? (1 + shrink) / 2 : 1), bh = (h - .031) * shrink;
  const bg = BM.blockGeom(!C); if (C) BM.bendBlock(bg, C, 1, x => (bx0 - x0 + (x + .5) * bw) / W, y => y * bh * REAL);
  const e = ragged ? bodyMat : edgeMat, pp = ragged ? bodyMat : paperMat;
  const pages = uv(new THREE.Mesh(bg, [e, e, e, e, pp, pp]), x => x + .5); pages.scale.set(bw, bh, T); pages.position.set(bx0 + bw / 2, 0, z0 + T / 2); pages.castShadow = pages.receiveShadow = true; parts.add(pages);
  // back and front covers, each on a hinge at the spine
  const lm = ragged ? bodyMat : spineMat;
  const board = mats => { const m = uv(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mats), x => x + .5); m.scale.set(W, h, coverT); m.position.x = W / 2; m.castShadow = true; return m; };
  const backHinge = new THREE.Group(); backHinge.position.set(x0, 0, -t / 2 + coverT / 2); parts.add(backHinge);
  const back = board([lm, lm, lm, lm, ragged ? bodyMat : insideMat, lm]); back.scale.x *= shrink; back.scale.y *= shrink; backHinge.add(back);
  const hinge = new THREE.Group(); hinge.position.set(x0, 0, z0 + tSpine + coverT / 2); parts.add(hinge);
  const front = board([lm, lm, lm, lm, coverMat, ragged ? bodyMat : insideMat]); hinge.add(front);
  // rounded spine wrapping the whole thickness, from the back cover to the front
  const hs = (tSpine + coverT * 2) / 2 + .002;
  const spine = uv(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true, Math.PI, Math.PI), spineMat), () => .01); spine.scale.set(.015 + hs * .55, h, hs); spine.position.set(x0 + .004, 0, -t / 2 + hs - .001); spine.castShadow = true; spine.visible = L < .6; parts.add(spine);
  // glow over the first page (used by the opening animation)
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.6, h * 1.3), new THREE.MeshBasicMaterial({ map: R.tex.glow, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.position.set(.02, 0, z0 + tFore + .004); glow.visible = false; inner.add(glow);
  const gape = Math.atan2(tFore - tSpine, W);   // a swollen book won't close flat: the cover rests on the fat outer edge of the pages
  let still = null;
  if (!from) {
    hinge.rotation.y = -gape; const bitten = (info.bites || []).length;
    still = BM.bakeBook(parts, C || L > .4 || bitten ? [] : [paperMat, insideMat]); still.castShadow = still.receiveShadow = true; inner.add(still); parts.visible = false;
  }
  return { grp, inner, parts, still, hinge, backHinge, front, glow, w, h, t, spineMat, edgeMat, paperMat, insideMat, coverMat, bodyMat, leatherBase: M.leatherBase, mats: [spineMat, edgeMat, paperMat, insideMat, coverMat, bodyMat],
    gape };
}
function poseCovers(b) {
  const shut = b.still && b.state === 'shelf' && b.coverAng > -.004 && b.backAng < .004;
  if (b.still && b.still.visible !== shut) { b.still.visible = shut; b.parts.visible = !shut; }
  if (shut) return;
  b.hinge.rotation.y = b.coverAng - b.gape * clamp(1 + b.coverAng / 1.5, 0, 1); b.backHinge.rotation.y = b.backAng; if (b.glow) b.glow.visible = b.glow.material.opacity > 0; }
function setLeather(b, img) { b.leatherBase.copy(BM.avgColor(img)).multiplyScalar(.92); applyLook(b, b.info); }
// burnt, soaked, chewed or slobbered on: the same colours, shine and missing chunks as in the reading rooms
function applyLook(b, info) {
  const d = { burn: info.burn, wet: info.wet, crinkle: info.swell, slob: info.slob, flat: info.flat, goo: info.goo }, L = d.burn || 0, bites = info.bites || [];
  BM.damageLook(d, b.edgeMat, b.spineMat, b.leatherBase); b.coverMat.roughness = BM.coverRough(d);
  b.paperMat.color.copy(b.edgeMat.color); b.insideMat.color.setRGB(1, 1, 1).lerp(new THREE.Color(.5, .38, .28), L).multiplyScalar(1 - .3 * (d.wet || 0));
  if ((d.crinkle || 0) > .02 && !b.wetTex) { b.wetTex = BM.wetEdgeTex(info.seed || 7); b.edgeMat.map = b.wetTex; b.edgeMat.needsUpdate = true; }
  const at = L > .4 || bites.length ? .5 : 0; if (b.coverMat.alphaTest !== at) { b.coverMat.alphaTest = at; b.coverMat.needsUpdate = true; }
  // bites that went clean through cut the pages, the back and the spine as well
  if (bites.some(q => q.r >= .12) && !b.biteTex && R.cb.chewMask) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 192; R.cb.chewMask(c, bites); b.biteTex = new THREE.CanvasTexture(c); b.biteTex.channel = 1;
    for (const m of [b.edgeMat, b.spineMat, b.paperMat, b.insideMat]) { m.alphaMap = b.biteTex; m.alphaTest = .5; m.needsUpdate = true; }
  }
  wake();
}
// badly burnt: the whole book is black and has burned away along the cover's ragged outline
function charLook(b, img) {
  if (!((b.info.burn || 0) > .45)) return;
  const c = document.createElement('canvas'); c.width = Math.min(400, img.width); c.height = Math.round(c.width * img.height / img.width); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const t = new THREE.CanvasTexture(BM.charBody(c)); t.colorSpace = THREE.SRGBColorSpace; t.channel = 1; if (b.bodyMat.map) b.bodyMat.map.dispose(); b.bodyMat.map = t; b.bodyMat.needsUpdate = true;
}
function makeBook(info) {
  const vis = bookVisual(info);
  // how far you've got, printed on the shelf's edge (put in place each frame)
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(.8, .15), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
  R.scene.add(plate);

  const b = { ...vis, ...BM.newFlaps(), id: info.id, plate, info: {}, state: 'shelf', slot: -1, body: null, target: new THREE.Vector3(), yaw: (Math.random() < .5 ? -1 : 1) * (.12 + Math.random() * .16), lean: -.05 - Math.random() * .04, lift: 0 };
  if (info.swell > .2) b.yaw = -.3 - .12 * info.swell;   // turned a little, so you can see how fat and wavy the pages have gone
  R.scene.add(b.grp);
  updateBookInfo(b, info);
  return b;
}
function updateBookInfo(b, info) {
  if (b.info.cover !== info.cover || b.info.title !== info.title) {
    if (b.coverMat.map) b.coverMat.map.dispose();
    if (info.cover) {
      const img = new Image();
      img.onload = () => {
        const tx = new THREE.Texture(img); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tx.needsUpdate = true;
        b.coverMat.map = tx; b.coverMat.color.set(0xffffff); b.coverMat.needsUpdate = true;
        if (!info.clean || info.clean === info.cover) setLeather(b, img);
        charLook(b, img); wake();
        const want = clamp(b.h / (img.height / img.width), .5, .9); b.inner.scale.x = want / b.w; b.wv = want;
      };
      img.src = info.cover;
      // the leather takes its colour from the undamaged cover, like it does in the reading rooms
      if (info.clean && info.clean !== info.cover) { const im2 = new Image(); im2.onload = () => { setLeather(b, im2); wake(); }; im2.src = info.clean; }
    } else {
      const hue = hashHue(info.title);
      b.coverMat.map = leatherCover(info.title || 'Untitled', hue); b.coverMat.needsUpdate = true;
      b.leatherBase.setHSL(hue / 360, .45, .2, THREE.SRGBColorSpace);
    }
  }
  if (b.info.plate !== info.plate || b.info.plateKind !== info.plateKind) {
    if (b.plate.material.map) b.plate.material.map.dispose();
    b.plate.material.map = Case.markTex(info.plate || '', info.plateKind); b.plate.material.needsUpdate = true;
  }
  applyLook(b, info);
  // burned all the way: only a heap of grey ash is left in its spot
  const ash = (info.burn || 0) >= .999;
  if (ash !== !!b.ash) {
    b.ash = ash; b.inner.visible = !ash;
    if (ash && !b.heap) { b.heap = new THREE.Mesh(ashGeo(), ashMat()); b.heap.castShadow = b.heap.receiveShadow = true; b.grp.add(b.heap); }
    if (b.heap) { b.heap.visible = ash; b.heap.position.set(0, -b.h / 2 - .004, 0); b.heap.rotation.set(-b.lean, 0, 0); b.heap.scale.set(Math.min(.36, b.w * .5), .2, .27); }
    wake();
  }
  // eaten: just a few soggy scraps of paper left in its spot
  const ate = !!info.eaten && !ash;
  if (ate !== !!b.ate) {
    b.ate = ate; if (!ash) b.inner.visible = !ate;
    if (ate && !b.scraps) { b.scraps = scrapHeap(b.spineMat.color); b.grp.add(b.scraps); }
    if (b.scraps) { b.scraps.visible = ate; b.scraps.position.set(0, -b.h / 2 - .004, 0); b.scraps.rotation.set(-b.lean, 0, 0); }
    wake();
  }
  b.info = { ...info };
}
function scrapHeap(coverCol) {
  const grp = new THREE.Group(), paper = new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: .9, side: THREE.DoubleSide }), wet = new THREE.MeshStandardMaterial({ color: 0xb8ac90, roughness: .4, side: THREE.DoubleSide }), cov = new THREE.MeshStandardMaterial({ color: coverCol.clone(), roughness: .6, side: THREE.DoubleSide });
  for (let i = 0; i < 22; i++) {
    const w = .14 + Math.random() * .2, g = new THREE.PlaneGeometry(w, w * (.5 + Math.random() * .6), 3, 2), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) p.setZ(k, (Math.random() - .5) * .05);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, i < 4 ? cov : i % 3 ? paper : wet), a = Math.random() * TAU, d = Math.random() * .28;
    m.position.set(Math.cos(a) * d, .012 + i * .006, Math.sin(a) * d * .6); m.rotation.set(-Math.PI / 2 + (Math.random() - .5) * .6, (Math.random() - .5) * .5, Math.random() * TAU);
    grp.add(m);
  }
  return grp;
}
function ashGeo() {
  if (R.ashGeo) return R.ashGeo;
  const g = new THREE.SphereGeometry(1, 40, 16, 0, TAU, 0, Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x);
    const n = 1 + .14 * Math.sin(a * 3 + 1) + .08 * Math.sin(a * 7 + 2) + .05 * Math.sin(x * 19 + z * 23);
    // a soft, slumped mound: low and wide, with a lumpy outline
    const h = Math.pow(Math.max(0, y), 1.25) * (1 + .22 * Math.sin(x * 9 + 1) * Math.cos(z * 8) + .12 * Math.sin(x * 23 - z * 17));
    p.setXYZ(i, x * n, h, z * n);
  }
  g.computeVertexNormals(); return (R.ashGeo = g);
}
function ashMat() {
  if (R.ashMat) return R.ashMat;
  const map = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#8d8a85'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const r = Math.random(), l = r < .12 ? 18 + Math.random() * 20 : r < .3 ? 82 + Math.random() * 12 : 48 + Math.random() * 30;
      g.fillStyle = `hsla(30,${Math.random() * 6}%,${l}%,${.35 + Math.random() * .5})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 2);
    }
    // a few curled flakes of charred paper
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${12 + Math.random() * 20 | 0},${10 + Math.random() * 14 | 0},${8 + Math.random() * 10 | 0},.85)`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 1 + Math.random() * 3, Math.random() * 3, 0, TAU); g.fill(); }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 1);
  return (R.ashMat = new THREE.MeshStandardMaterial({ map, color: 0xc6cacf, roughness: 1 }));
}
function disposeBook(b) {
  R.scene.remove(b.grp); R.scene.remove(b.plate);
  b.grp.traverse(o => { if (o.geometry && o !== b.heap) o.geometry.dispose(); });
  for (const m of b.mats) m.dispose(); if (b.wetTex) b.wetTex.dispose(); if (b.biteTex) b.biteTex.dispose(); if (b.bodyMat.map) b.bodyMat.map.dispose();
  if (b.coverMat.map) b.coverMat.map.dispose(); if (b.plate.material.map) b.plate.material.map.dispose();
  if (b.body) R.world.removeBody(b.body);
}

/* ---------------- bookcase + room ---------------- */
function woodMat(tint, repeatX = 1, repeatY = 1, rot = 0, rough = .62) {
  // (built before the pictures have loaded, as when the app opens on Service: plain for a moment, and the grain comes as soon as it's here)
  if (!R.woodReady) { const m = new THREE.MeshStandardMaterial({ color: tint.clone().multiplyScalar(1.6), roughness: rough }); (R.unwooded = R.unwooded || []).push(() => { m.copy(woodMat(tint, repeatX, repeatY, rot, rough)); m.needsUpdate = true; R.moved = true; }); return m; }
  const map = R.tex.wood.clone(); map.repeat.set(repeatX, repeatY); map.rotation = rot;
  const bump = R.tex.woodBump.clone(); bump.repeat.set(repeatX, repeatY); bump.rotation = rot;
  return new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.2, color: tint, roughness: rough, metalness: 0 });
}
function box(w, h, d, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true; R.caseGroup.add(m); return m;
}
function staticBox(w, h, d, x, y, z, group) {
  const body = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC, material: R.physMat, collisionFilterGroup: group || 1 });
  body.addShape(new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2))); body.position.set(x, y, z);
  R.world.addBody(body); R.caseBodies.push(body); return body;
}
function buildCase(rows) {
  // what's on top is kept from one bookcase to the next: something may be in mid-air just now
  const tops = R.tops || []; for (const t of tops) if (!t.out) t.grp.removeFromParent();
  if (R.caseGroup) { for (const g of [R.caseGroup, R.roomGroup]) { R.scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } }
  for (const b of R.caseBodies) R.world.removeBody(b); R.caseBodies = [];
  R.rows = rows; wake();
  const cols = R.cols, W = cols * S + .16, top = 0, bottom = -rows * P, dim = { W, D, P, PLANK, SIDE, rows };
  const sunk = R.floorY == null ? 0 : bottom - .33 - R.floorY; R.caseW = W; R.caseTop = top; R.caseBottom = bottom; R.floorY = bottom - .33;
  // whatever is lying about at Home or on the Desk goes down with the floor
  if (sunk) for (const e of [...R.books.values(), ...(R.tops || []), ...Things.list(R)]) if (e.body && (e.out || e.state === 'loose') && Things.areaOf(e.body.position) !== 'room') { e.body.position.y += sunk; e.grp.position.y += sunk; }
  R.caseGroup = new THREE.Group(); R.caseGroup.matrixAutoUpdate = false; R.scene.add(R.caseGroup);
  R.flames = []; R.boards = Case.boards(dim); for (const b of R.boards) R.caseGroup.add(b.mesh);
  R.tops = tops.length ? tops : Case.toppers(TOP_Y); for (const t of R.tops) if (!t.out) R.caseGroup.add(t.grp);
  R.roomGroup = Case.surroundings(dim, R.floorY, Hall.wallHeight(R), R.tex.glow, R.flames); R.scene.add(R.roomGroup); Hall.place(R); Things.solids(R);
  for (const sx of [-1, 1]) staticBox(SIDE, rows * P + 24, 4, sx * (W / 2 + SIDE / 2), (top + bottom) / 2, 1.6).userData = { wood: true };
  for (let r = 0; r <= rows; r++) staticBox(W, PLANK, D, 0, top - r * P - PLANK / 2, 0, CASE);
  staticBox(W + SIDE * 2 + .06, .26, D + .16, 0, bottom - .2, .04); staticBox(W + SIDE * 2 + .2, TOP_Y, D + .3, 0, TOP_Y / 2, 0);   // (you can stand things on top)
  // physics bounds: floor, back, front glass, ceiling
  const fb = new CANNON.Body({ mass: 0, material: R.physMat }); fb.addShape(new CANNON.Plane()); fb.quaternion.setFromEuler(-Math.PI / 2, 0, 0); fb.position.set(0, R.floorY, 0); fb.collisionFilterGroup = 1 | 4; R.world.addBody(fb); R.caseBodies.push(fb);
  // the floor may have moved: anything lying about has to fall to it, or be lifted onto it
  for (const e of [...R.tops, ...R.books.values()]) if (e.body && (e.out || e.state === 'loose')) { if (e.body.position.y < R.floorY + .35) e.body.position.y = R.floorY + .45; e.body.wakeUp(); }
  staticBox(W + 8, rows * P + 20, .2, 0, (top + bottom) / 2, -D / 2 - .12).userData = { wood: true };
  staticBox(W + 8, rows * P + 24, .2, 0, (top + bottom) / 2, LANE_Z + 1.3, 8);   // (invisible: a throw is aimed straight past it)
  staticBox(W + 8, .2, 6, 0, top + 11, 0);   // (well out of sight)
}
/* ---------------- layout ---------------- */
function slotPos(i, b) {
  const r = Math.floor(i / R.cols), c = i % R.cols;
  const x = -R.caseW / 2 + .08 + (c + .5) * S;
  const y = R.caseTop - (r + 1) * P + b.h / 2 + .005;
  const z = FRONT_Z - .13 - b.t / 2;
  return new THREE.Vector3(x, y, z);
}
// (a book that was thrown or knocked off keeps its spot, so it can go back)
function shelfBooks() { const out = []; for (const b of R.books.values()) if (b.state === 'shelf' || (b.state === 'loose' && b.slot >= 0)) out.push(b); return out; }
function occMap(excl) { const m = new Map(); for (const b of shelfBooks()) if (b !== excl && b.slot >= 0) m.set(b.slot, b); return m; }
function firstFree(occ, from = 0) { let i = from; while (occ.has(i)) i++; return i; }
// Where everything goes if `b` is dropped on slot t: empty spot -> just place it;
// occupied -> nudge that shelf's books toward a gap on the same shelf, else swap.
function planDrop(t, b, fromSlot) {
  const occ = occMap(b), plan = new Map();
  if (R.group) {   // a chip is on: its books stand in a row with no gaps, and only they can be moved about
    const L = [...occ.values()].filter(q => q.inG).sort((p, q) => p.slot - q.slot), home = fromSlot != null && fromSlot >= 0 ? fromSlot : b.slot;
    if (!b.inG || !R.groupEdit || t >= R.rest) { plan.set(b, home >= 0 ? home : firstFree(occ)); return plan; }
    L.splice(Math.min(t, L.length), 0, b); L.forEach((q, i) => plan.set(q, i)); return plan;
  }
  plan.set(b, t);
  const x = occ.get(t); if (!x) return plan;
  // that spot belongs to a book that's lying about somewhere: it looks free, so it is, and that book gets another
  if (x.state === 'loose') { occ.set(t, b); plan.set(x, fromSlot != null && fromSlot >= 0 ? fromSlot : firstFree(occ)); return plan; }
  const row = Math.floor(t / R.cols), r0 = row * R.cols, r1 = r0 + R.cols - 1;
  let gap = -1;
  for (let i = t + 1; i <= r1; i++) if (!occ.has(i)) { gap = i; break; }
  if (gap >= 0) { for (let i = t; i < gap; i++) plan.set(occ.get(i), i + 1); return plan; }
  for (let i = t - 1; i >= r0; i--) if (!occ.has(i)) { gap = i; break; }
  if (gap >= 0) { for (let i = gap + 1; i <= t; i++) plan.set(occ.get(i), i - 1); return plan; }
  if (fromSlot != null && fromSlot >= 0) { plan.set(x, fromSlot); return plan; }
  plan.set(x, firstFree(occ, t + 1)); return plan;
}
function relayoutShelf() {
  const plan = R.drag && R.drag.plan;
  for (const b of shelfBooks()) {
    if (b.slot < 0) b.slot = firstFree(occMap(b));
    const s = plan && plan.has(b) ? plan.get(b) : b.slot;
    b.target.copy(slotPos(s, b));
  }
  R.order = shelfBooks().sort((a, b) => a.slot - b.slot).map(b => b.id);
}
function neededRows() {
  // grows only with the number of books (plus one spare shelf), or to fit a saved spot
  const list = shelfBooks(); let m = -1; for (const b of list) m = Math.max(m, b.slot);
  if (R.show) m = Math.max(m, R.show.b.slot);
  const n = list.length + (R.drag || R.show ? 1 : 0);
  return Math.max(5, Math.ceil(n / R.cols) + 1, Math.floor(m / R.cols) + 1);   // (a chip's layout needs one more at most)
}
function slotsObj() { const o = {}; for (const b of shelfBooks()) if (b.slot >= 0) o[b.id] = b.slot; return o; }
function emitOrder() { relayoutShelf(); R.cb.onOrder && R.cb.onOrder(R.key3 || 'all', R.group ? R.order.filter(id => R.books.get(id).inG) : R.order.slice(), looseMap(), slotsObj()); }

/* ---------------- physics helpers ---------------- */
function makeBody(b, type) {
  if (b.body) R.world.removeBody(b.body);
  const body = new CANNON.Body({ mass: type === 'dyn' ? 1 : 0, type: type === 'dyn' ? CANNON.Body.DYNAMIC : CANNON.Body.KINEMATIC, material: R.physMat, linearDamping: .08, angularDamping: .12, allowSleep: true, sleepSpeedLimit: .25, sleepTimeLimit: .6 });
  body.addShape(new CANNON.Box(new CANNON.Vec3(b.w / 2, b.h / 2, b.t / 2)));
  body.position.copy(b.grp.position); body.quaternion.copy(b.grp.quaternion);
  body.userData = { book: b };
  if (type === 'dyn') body.addEventListener('collide', e => onCollide(b, e));
  R.world.addBody(body); b.body = body; return body;
}
function onCollide(b, e) {
  const other = e.body.userData?.book; let v = 0;
  try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (_) { }
  if (v > 2.2 && (b.fallen || Quake.wrecked(R)) && R.cb.onThump) { const w = Things.heard(R, e.target.position); if (w) R.cb.onThump('thump', Math.min(1, v / 14) * w); }
  // a book thrown at the bookcase shakes it a little, but can't bring it down
  if (v > 5 && !b.fallen && e.body.userData?.wood && !Quake.wrecked(R)) R.knock.push({ x: b.body.position.x, y: b.body.position.y, soft: clamp((v - 4) / 10, .2, 1) });
  if (Things.areaOf(b.body.position) !== 'room') Things.bump(R, b, e, 'thump');
  if (other && other.state === 'shelf' && !other.ash && !other.ate && v > 4.2) R.knock.push({ b: other, v: b.body.velocity.clone(), fell: b.fallen });
}
// A book thrown upward swings out in front of the bookcase and flies up there, so it can't bang into the shelf above
// where you picked it up. On the way down the shelves are solid again.
function flight(pos, v) {
  const k = R.wpp, up = v.vy < 0 && -v.vy > Math.abs(v.vx) * .3, side = v.vx * k * 1.15, speed = Math.hypot(v.vx, v.vy) * k;
  // an ordinary throw stays in view. A really hard one goes up past the top of the screen, and the view goes with it
  const high = -v.vy > 2600;
  let vy = -v.vy * k * 1.15 + 2;
  if (vy > 0) {
    // harder flicks go higher, up to a little past the top of the screen
    const top = R.camera.position.y + R.visH / 2 - R.insetTopW + (high ? clamp(R.scroll, 0, 5) + LOOK_UP : 0), most = Math.sqrt(2 * -GRAV * Math.max(1.2, top - pos.y + .5)), knee = most * .6;
    if (vy > knee) vy = knee + (most - knee) * Math.tanh((vy - knee) / (most - knee));
  }
  const r = () => Math.random() - .5, s = Math.min(speed, 16);
  // it tumbles the way your finger sent it, with a bit of wobble
  return { high, vel: new CANNON.Vec3(clamp(side, -14, 14), vy, up ? 2 : -(1.5 + Math.random() * 2.5)), ang: new CANNON.Vec3(-Math.sign(vy) * (1.5 + s * .32) + r() * 2, clamp(side, -8, 8) * .35 + r() * 2, clamp(-side, -8, 8) * .3 + r() * 2.5) };
}
function throwLoose(b, v) { const f = flight(b.grp.position, v); setLoose(b, f.vel, f.ang); if (swingOut(b) && f.high) R.follow = { b, home: R.scroll, t: 0 }; }
function swingOut(b) { if (b.body.velocity.y <= 0 || b.body.velocity.z <= 0) return false; b.fly = { t: 0 }; b.body.collisionFilterMask = ~CASE; return true; }
function flyBooks(dt) {
  for (const b of [...R.books.values(), ...R.tops, ...Things.list(R)]) {
    const f = b.fly; if (!f) continue; if (!b.body || b.held || (b.state && b.state !== 'loose')) { b.fly = null; continue; }
    f.t += dt; const v = b.body.velocity, z = b.body.position.z;
    if ((v.y > 0 || z < LANE_Z - .15) && f.t < 2.5) v.z = clamp((LANE_Z - z) * 9, -3, 6);
    else { v.z = -.5; b.body.collisionFilterMask = -1; b.fly = null; }
  }
}
// if it flies up out of view, look up after it, then come back down with it
function followBook(dt) {
  const f = R.follow; if (!f) return; f.t += dt;
  const y = f.b.grp.position.y, want = clamp(Math.min(f.home, R.caseTop + HEAD - (y + .9)), R.scrollMin - LOOK_UP, R.scrollMax);
  R.scroll = lerp(R.scroll, want, 1 - Math.exp(-dt * 11)); R.scrollVel = 0;
  if (f.b.state !== 'loose' || f.t > 5 || (f.t > .5 && want === f.home && Math.abs(R.scroll - want) < .01)) R.follow = null;
}
function setLoose(b, vel, angVel) {
  b.state = 'loose';
  const body = makeBody(b, 'dyn');
  if (vel) body.velocity.copy(vel);
  if (angVel) body.angularVelocity.copy(angVel);
  body.wakeUp();
}

/* ---------------- input ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function screenToNdc(x, y) { const r = R.canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); }
function pickBook(x, y) {
  screenToNdc(x, y); ray.setFromCamera(ndc, R.camera);
  const objs = []; for (const b of R.books.values()) if (b.grp.visible) objs.push(b.grp);
  const hit = ray.intersectObjects(objs, true)[0];
  pickBook.d = hit ? hit.distance : 1e9; if (!hit) return null; let o = hit.object; while (o && !o.userData.id) o = o.parent;
  return o ? R.books.get(o.userData.id) : null;
}
// nearest moving loose book within a forgiving radius of the touch (for mid-air catches)
function catchable(x, y) {
  const r = R.canvas.getBoundingClientRect(); let best = null, bd = 70;
  for (const b of R.books.values()) {
    if (b.state !== 'loose' || !b.body || b.body.velocity.length() < .6) continue;
    const v = b.grp.position.clone().project(R.camera);
    const sx = (v.x + 1) / 2 * r.width + r.left, sy = (1 - v.y) / 2 * r.height + r.top;
    const d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = b; }
  }
  return best;
}
function worldAt(x, y, z) {
  screenToNdc(x, y); ray.setFromCamera(ndc, R.camera);
  const pl = new THREE.Plane(new THREE.Vector3(0, 0, 1), -z), out = new THREE.Vector3();
  return ray.ray.intersectPlane(pl, out) || out.set(0, 0, z);
}
// what you're holding hangs this far in front of you, so it's about the same size whichever way you're facing
const camD = new THREE.Vector3();
function holdPoint(x, y, out = new THREE.Vector3(), nook = 15.5) {
  screenToNdc(x, y); ray.setFromCamera(ndc, R.camera); R.camera.getWorldDirection(camD); const d = R.w.room * (Quake.wrecked(R) ? 10.5 : FRONT_Z + R.dist - HOLD_Z) + R.w.nook * nook + R.w.desk * (R.place.desk.x - .53 * Hall.K - R.camera.position.x);
  return out.copy(ray.ray.origin).addScaledVector(ray.ray.direction, (d || 10) / Math.max(.3, ray.ray.direction.dot(camD)));
}
// Whatever is under your finger that can be picked up, besides a book standing on the shelf: {kind, ref, o, d}
function pickAny(x, y, slack = 32, all) {
  const L = [], area = R.view, here = o => Things.areaOf(o.getWorldPosition(tmpV)) === area;
  for (const b of R.books.values()) if (b.state === 'loose' && b.grp.visible && !b.thru && !b.ash && !b.ate && here(b.grp)) L.push({ kind: 'book', ref: b, o: b.grp });
  for (const t of R.tops) if (!t.gone && !t.back && !t.held && !t.outside && !t.thru && here(t.grp)) L.push({ kind: 'top', ref: t, o: t.grp });
  for (const t of Things.list(R)) if (t.state !== 'back' && t.state !== 'held' && !(t.shelf && (t.state === 'home' || R.desk.job)) && !t.outside && !t.thru && (all || !t.fixed) && here(t.grp)) L.push({ kind: 'thing', ref: t, o: t.grp });
  screenToNdc(x, y); ray.setFromCamera(ndc, R.camera); let best = null; for (const q of L) { const h = ray.intersectObject(q.o, true).find(h => h.object.isMesh); if (h && (!best || h.distance < best.d)) best = { ...q, d: h.distance }; }
  const cr = R.canvas.getBoundingClientRect(), w = Quake.pickPiece(R, ray, here, slack && !best ? m => { m.getWorldPosition(tmpV).project(R.camera); return Math.hypot((tmpV.x + 1) / 2 * cr.width + cr.left - x, (1 - tmpV.y) / 2 * cr.height + cr.top - y); } : null); if (w && (!best || w.d < best.d)) best = { kind: 'board', ref: w.p, o: w.p.mesh, d: w.d }; if (best || !slack) return best;
  // (small things and far away ones are easy to miss)
  const r = R.canvas.getBoundingClientRect(); let bd = slack; for (const q of L) { q.o.getWorldPosition(tmpV).project(R.camera); const d = Math.hypot((tmpV.x + 1) / 2 * r.width + r.left - x, (1 - tmpV.y) / 2 * r.height + r.top - y); if (d < bd) { bd = d; best = { ...q, d: 1e3 }; } } return best;
}
function grab(p) { clearTimeout(p.timer); if (R.pan || R.ptr !== p) return; if (p.book) { startHold(p); return; } if (p.any) p.any.kind === 'book' ? (p.book = p.any.ref, startHold(p)) : startCarry(p); }
// is `ray` on him? (tears and sweat that aren't showing don't count)
const shows = o => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
const touches = o => !Knock.knocked(R.desk) && ray.intersectObject(o, true).some(h => shows(h.object));
// What the hammer lands on. p: how hard, from .6 to 3. dx, dy: which way it was going on the screen
function hammerHit(x, y, p, dx = 0, dy = 0) {
  const boom = (k, v) => R.cb.onThump && R.cb.onThump(k, v), any = pickAny(x, y, 0, true); screenToNdc(x, y); ray.setFromCamera(ndc, R.camera); wake(2500); navigator.vibrate && navigator.vibrate(Math.round(6 + p * 8));
  if (R.view === 'room' && Quake.wrecked(R)) { Quake.pokeHeap(R, ray, .8 + p * .8); boom('whack', .4 + p * .3); return; }
  if (R.view === 'room') {
    const book = pickBook(x, y), w = worldAt(x, y, FRONT_Z), side = R.caseW / 2 + SIDE + .12; if (any && any.kind !== 'book' && !(book && pickBook.d < any.d)) { bat(any, p, dx, dy); if (any.kind === 'top') Quake.hit(R, w.x, R.caseTop, p * .4, true); return; }
    if (Math.abs(w.x) < side && w.y < R.caseTop + .45 && w.y > R.floorY) { if (book && book.state === 'loose') bat({ kind: 'book', ref: book }, p, dx, dy); else if (book && !book.ash && !book.ate && p > .9) Quake.drop(R, book, p); Quake.hit(R, clamp(w.x, -side, side), w.y, .2 + p * .34, true); return; }
    if (book && book.state === 'loose') { bat({ kind: 'book', ref: book }, p, dx, dy); return; } if (w.y < R.caseTop + 2 || p > 1.5) boom('thud', .4 + p * .25); return;
  }
  if (any) { bat(any, p, dx, dy); return; }
  const now = R.time; if (touches(R.desk.man)) { boom('whoosh', 1); if (now - (R.dodged || -9) > 1.6) { R.dodged = now; R.cb.onDesk && R.cb.onDesk('dodge'); } return; }
  // swung high enough, it reaches the shelves behind him
  { const h = ray.intersectObjects(R.desk.racks.filter(k => k.ph === 'up').map(k => k.g), true).find(h => shows(h.object)), c = Hall.world(R, 'desk', tmpV.set(0, 1.1, .4)); if (h && ray.ray.at(h.distance, new THREE.Vector3()).y > c.y) { boom('whack', .3 + p * .2); const i = R.desk.racks.findIndex(k => { let o = h.object; while (o && o !== k.g) o = o.parent; return !!o; }); R.blows.push({ rack: i, f: .22 + p * .2, y: Things.local(R, 'desk', h.point.clone()).y }); return; } }
  boom('whack', .4 + p * .3); for (const t of Things.list(R)) if (t.area === 'desk' && !t.shelf && t.state === 'home') t.hop = { v: 1.6 + p * 1.7, y: 0, r: (Math.random() - .5) * 3 }; if (now - (R.slammed || -9) > 1.6) { R.slammed = now; R.cb.onDesk && R.cb.onDesk('slam'); }
}
/* ---------------- Cornelius sees the hammer coming ---------------- */
// User, Dec 28: when he dodges the hammer he must get right out of its reach, and (after trying v76) not run off to the side:
// he ducks under the counter, a little hop and down, with a puff of dust off the counter to show how quick he was. He watches
// it while it's in your hand at Service and goes before it gets to him, and comes back up once it's left him alone a moment.
// (Thrown, it still gets him: knock.js)
const DG = { lead: .22, near: .55, far: 1.7 };
const scr = (v, c) => { v.project(R.camera); return { x: (v.x + 1) / 2 * c.width + c.left, y: (1 - v.y) / 2 * c.height + c.top }; };
function segDist(p, a, b) { const ux = b.x - a.x, uy = b.y - a.y, l = ux * ux + uy * uy || 1, t = clamp(((p.x - a.x) * ux + (p.y - a.y) * uy) / l, 0, 1); return Math.hypot(p.x - a.x - ux * t, p.y - a.y - uy * t); }
// a puff of dust off the top of his counter, where he was (x: across, in metres)
function deskPuff(x) {
  if (R.calm) return; if (R.dpuff) { R.scene.remove(R.dpuff.pts); R.dpuff.pts.geometry.dispose(); R.dpuff.pts.material.dispose(); }
  const n = 44, a = new Float32Array(n * 3), v = [], o = Hall.world(R, 'desk', new THREE.Vector3()); for (let i = 0; i < n; i++) { const s = Math.random() - .5, p = Hall.world(R, 'desk', new THREE.Vector3(x + s * .75, 1.08 + Math.random() * .14, .12 + Math.random() * .3)); a.set([p.x, p.y, p.z], i * 3); v.push(Hall.world(R, 'desk', new THREE.Vector3(s * 1.7, .35 + Math.random() * .8, .1 + Math.random() * .45)).sub(o)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: R.tex.dot, color: 0xdccfb6, size: 1.1, transparent: true, opacity: .42, depthWrite: false })); pts.frustumCulled = false; pts.renderOrder = 4; R.scene.add(pts); R.dpuff = { pts, v, t: 0, life: 1.1 };
}
function tickPuff(dt) {
  const d = R.dpuff; if (!d) return; d.t += dt; const a = d.pts.geometry.attributes.position, f = Math.exp(-dt * 3.2); for (let i = 0; i < a.count; i++) { const v = d.v[i]; a.setXYZ(i, a.getX(i) + v.x * dt, a.getY(i) + v.y * dt, a.getZ(i) + v.z * dt); v.multiplyScalar(f); }
  a.needsUpdate = true; d.pts.material.size = 1.1 + d.t * 1.6; d.pts.material.opacity = .42 * Math.max(0, 1 - d.t / d.life); R.moved = true; if (d.t > d.life) { R.scene.remove(d.pts); d.pts.geometry.dispose(); d.pts.material.dispose(); R.dpuff = null; }
}
function watchHammer(dt) {
  tickPuff(dt); const D = R.desk; if (!D) return; const S = R.dg || (R.dg = { mode: null, t: 0, calm: 0, hx: 0, hy: 0, vx: 0, vy: 0, px: 0, py: 0, fx: 0, fy: 0, seen: false });
  const h = R.carry, held = !!h && h.ref.kind === 'hammer' && R.view === 'desk' && !R.pan && R.time - (R.turned ?? -9) > .4;
  if (Knock.knocked(D) || D.out || D.job || R.dash || D.work) { if (S.mode) { S.mode = null; Desk.dodge(D); } S.seen = false; S.wait = null; return; }
  S.t += dt; let threat = false, sp = 0, b = null;
  if (held) {
    const c = R.canvas.getBoundingClientRect(), hp = scr(tmpV.set(0, Hammer.TOPH * Hall.K, 0).applyQuaternion(h.o.quaternion).add(h.o.position), c);
    if (S.seen && dt > 0) { const k = 1 - Math.exp(-dt / .03); S.vx += ((hp.x - S.hx) / dt - S.vx) * k; S.vy += ((hp.y - S.hy) / dt - S.vy) * k; S.fx += ((h.sx - S.px) / dt - S.fx) * k; S.fy += ((h.sy - S.py) / dt - S.fy) * k; } else S.vx = S.vy = S.fx = S.fy = 0; S.hx = hp.x; S.hy = hp.y; S.px = h.sx; S.py = h.sy; S.seen = true; sp = Math.hypot(S.vx, S.vy);
    // his head on the screen, from the top of it down to his chin, where it is when he's standing (down under the counter, all
    // that matters is whether it's safe to come up)
    const g = D.dg, at = y => g ? D.man.parent.localToWorld(tmpV.set(D.man.position.x - g.x, y, D.man.position.z)) : D.man.localToWorld(tmpV.set(0, y, 0));
    const a = scr(at(1.78), c); b = scr(at(1.35), c); const r = Math.abs(scr(D.man.localToWorld(tmpV.set(.3, 1.5, 0)), c).x - scr(D.man.localToWorld(tmpV.set(0, 1.5, 0)), c).x);
    const ahead = Math.min(1, 300 / (sp * DG.lead || 1)), p = { x: hp.x + S.vx * DG.lead * ahead, y: hp.y + S.vy * DG.lead * ahead }, now = segDist(hp, a, b), soon = segDist(p, a, b);
    // (swung at him, or pushed right up in his face. Held still to take aim at him, it's only a worry)
    threat = now < r * DG.near || sp > 300 && soon < r * DG.far && soon < now;
  } else {
    // thrown at him in the very instant he starts to go: too late, it gets him (v68: a thrown hammer always does)
    S.wait = null; if (S.seen && S.mode === 'under' && S.t < .08 && D.dg) { S.mode = 'caught'; S.t = 0; Desk.dodge(D, D.dg.x, D.dg.y, 0, 40, 1); }
    S.seen = false;
  }
  if (threat && S.mode !== 'caught') {
    S.calm = 0;
    // (a flick up at him from below may be a throw, and for that he takes a moment to react, about a tenth of a second: let go
    // of it in that time and it gets him. A sweep or a chop he's out of the way of at once)
    if ((!S.mode || S.mode === 'rise') && !S.wait) S.wait = { t: S.fy < -Math.abs(S.fx) * .7 && h.sy > b.y ? .12 : 0 };
  } else S.calm += dt;
  if (S.wait && (S.wait.t -= dt) <= 0) {
    S.wait = null; if (held) {
      // a little hop, then down he goes
      const x = (Math.random() - .5) * .16, was = S.mode; S.mode = 'under'; S.t = 0; S.hop = was === 'rise' ? 0 : .04; S.x = x; S.puffed = false; wake(1500);
      if (S.hop) Desk.dodge(D, x, .07, 0, 46, .9); else Desk.dodge(D, x, -1.2, 0, 28, .85);
      if (R.time - (R.dodged ?? -9) > 1.6) { R.dodged = R.time; R.cb.onDesk && R.cb.onDesk('dodge'); }
    }
  }
  if (S.mode === 'under') {
    if (S.hop > 0 && (S.hop -= dt) <= 0) Desk.dodge(D, S.x, -1.2, 0, 30, .85);
    if (!S.puffed && D.dg && D.dg.y < -.45) { S.puffed = true; deskPuff(D.man.position.x); R.cb.onThump && R.cb.onThump('whoosh', .5); }
  }
  // and back up again, once it's left him alone for a bit
  if (S.mode === 'caught' && S.t > 1.2) { S.mode = 'rise'; S.t = 0; Desk.dodge(D, 0, 0, 0, 9, .9); }
  else if (S.mode === 'under' && S.t > .9 && S.calm > (held ? 1.2 : .5)) { S.mode = 'rise'; S.t = 0; Desk.dodge(D, 0, 0, 0, 9, .9); }
  else if (S.mode === 'rise' && D.dg && Math.abs(D.dg.x) < .04 && D.dg.y > -.03) { S.mode = null; Desk.dodge(D); }
  if (S.mode || R.dpuff) wake(300);
}
// Which of the shelves behind Cornelius your finger is on, if he isn't in the way: {i, y}
function rackAt(x, y) {
  screenToNdc(x, y); ray.setFromCamera(ndc, R.camera); const D = R.desk; if (!D || touches(D.man)) return null; let best = null;
  for (const k of D.racks) { if (k.ph !== 'up') continue; const h = ray.intersectObject(k.g, true).find(h => shows(h.object)); if (h && (!best || h.distance < best.d)) best = { i: k.i, d: h.distance, y: Things.local(R, 'desk', h.point.clone()).y }; }
  return best && ray.ray.at(best.d, tmpV).y > Hall.world(R, 'desk', new THREE.Vector3(0, 1.1, .4)).y ? best : null;
}
// knocking on one, like knocking on the big bookcase (user, Dec 28). p: 1 for a tap, up to 3.2 after a long hold
function knockRack(q, p) { R.cb.onTouchWood && R.cb.onTouchWood(); navigator.vibrate && navigator.vibrate(Math.round(5 + p * 5)); R.blows.push({ rack: q.i, f: .1 + p * .13, y: q.y, tap: p }); wake(2500); }
// something loose goes flying, the way the hammer was going and away from you
function bat(q, p, dx, dy) {
  q.ref.thrown = R.tossed = R.time;
  const d = ray.ray.direction, e = R.camera.matrixWorld.elements, r = () => Math.random() - .5, s = 5 + 6 * p, a = .6 * s; const vel = new CANNON.Vec3(d.x * a + e[0] * dx * s + r() * 2, d.y * a * .3 - dy * s * .7 + 2 + 1.6 * p, d.z * a + e[2] * dx * s + r() * 2), ang = new CANNON.Vec3(r() * 14, r() * 14, r() * 14); R.cb.onThump && R.cb.onThump('whack', .35 + p * .25);
  if (q.kind === 'thing') { if (q.ref.fixed) { Things.tip(R, q.ref, vel); return; } if (q.ref.kind === 'hammer') return; Things.take(R, q.ref); Things.loosen(R, q.ref, vel, ang); } else if (q.kind === 'top') { Quake.takeTop(R, q.ref); Quake.letTop(R, q.ref, vel.toArray(), ang.toArray()); if (q.ref.breaks) q.ref.smash = true; } else if (q.kind === 'book') { q.ref.fly = null; setLoose(q.ref, vel, ang); q.ref.coverVel += .5; } wake(2500);
}
// on its way past, it knocks loose things flying and goes through glass
function hammerBrush(x, y, p, dx, dy) {
  if (R.view === 'room' && Quake.wrecked(R)) return false; const any = pickAny(x, y, 0, true); if (any && any.kind !== 'board') { screenToNdc(x, y); ray.setFromCamera(ndc, R.camera); if (any.kind === 'thing' && any.ref.fixed && (any.ref.state !== 'home' || p < 1.7)) return false; bat(any, p * .8, dx, dy); return true; }
  return false;
}
function onDown(e) {
  if (R.drag || R.carry || R.dash) return;   // (one thing at a time)
  if (R.active && R.view === 'hoops' && R.mode === 'hoops' && R.hoop && !R.xfading) {
    R.canvas.setPointerCapture?.(e.pointerId); R.hptr = { id: e.pointerId, sx: e.clientX, sy: e.clientY };
    Hoop.hoopDown(R.hoop, e.clientX, e.clientY, e.timeStamp); return;
  }
  if (R.active && !R.opening && R.mode === 'home' && R.view === 'nook') {
    R.canvas.setPointerCapture?.(e.pointerId); if (R.pan) return;
    const p = R.ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), sx: e.clientX, sy: e.clientY, hist: [], mode: 'pending', homeOnly: true, any: pickAny(e.clientX, e.clientY) }; if (p.any) p.timer = setTimeout(() => { if (p.mode === 'pending') grab(p); }, 230); return;
  }
  if (R.active && R.mode === 'repair' && R.view === 'desk') {
    R.canvas.setPointerCapture?.(e.pointerId); if (R.pan) return; screenToNdc(e.clientX, e.clientY); Desk.lookAt(R.desk, ndc.x * 1.1, (ndc.y - .3) * 1.4);
    const p = R.ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), sx: e.clientX, sy: e.clientY, hist: [], mode: 'pending', homeOnly: true, desk: true, any: R.desk.book ? null : pickAny(e.clientX, e.clientY, 20) }; if (p.any) p.timer = setTimeout(() => { if (p.mode === 'pending') grab(p); }, 230);
    // nothing there to pick up, so it may be one of his shelves: a tap knocks on it, holding winds up a harder one
    else if (!deskBusy() && (p.rack = rackAt(e.clientX, e.clientY))) p.timer = setTimeout(() => { if (R.ptr === p && p.mode === 'pending') { p.mode = 'windrack'; p.wound = R.time; RACKS.say('creak', .3); wake(4000); } }, 230);
    return;
  }
  if (!R.active || R.opening || R.mode !== 'library' || R.view !== 'room') return;
  R.canvas.setPointerCapture?.(e.pointerId);
  const p = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), sx: e.clientX, sy: e.clientY, hist: [], mode: 'pending' };
  if (Quake.wrecked(R)) { p.heap = true; R.ptr = p; p.any = pickAny(e.clientX, e.clientY); if (p.any) p.timer = setTimeout(() => { if (p.mode === 'pending') grab(p); }, 230); return; }
  p.book = pickBook(e.clientX, e.clientY); p.any = pickAny(e.clientX, e.clientY, 0); if (p.any && p.book && p.any.kind !== 'book' && p.any.d < pickBook.d) p.book = null; if (!p.book && !p.any) p.book = catchable(e.clientX, e.clientY); if (p.any && p.any.kind === 'book') p.any = null;
  R.ptr = p; R.scrollVel = 0; R.follow = null; R.scrollTo = null;
  if (!p.book) {
    // no book there, so it's the bookcase: a tap knocks on it, holding winds up a harder one
    if (p.any) { if (p.any.kind === 'top') p.top = p.any.ref; if (p.any.ref.body && p.any.ref.body.velocity.length() > .6) { grab(p); return; } p.timer = setTimeout(() => { if (p.mode === 'pending') grab(p); }, 230); return; }
    const w = worldAt(e.clientX, e.clientY, FRONT_Z), side = R.caseW / 2 + SIDE + .12;
    if (Math.abs(w.x) < side && w.y < R.caseTop + .3 && w.y > R.floorY) { p.wood = w; p.timer = setTimeout(() => { if (R.ptr === p && p.mode === 'pending') { p.mode = 'wind'; R.q.wind = { t: 0 }; wake(4000); } }, 230); }
    return;
  }
  // a book that's flying or tumbling is caught instantly; books at rest need a short hold
  if (p.book && p.book.state === 'loose' && p.book.body && p.book.body.velocity.length() > .6) { startHold(p); return; }
  if (p.book) p.timer = setTimeout(() => { if (R.ptr === p && p.mode === 'pending') startHold(p); }, 230);
}
function onMove(e) {
  if (R.hptr && R.hptr.id === e.pointerId) { Hoop.hoopMove(R.hoop, e.clientX, e.clientY, e.timeStamp); return; }
  const p = R.ptr; if (!p || p.id !== e.pointerId) return;
  const now = e.timeStamp || performance.now();
  p.hist.push({ x: e.clientX, y: e.clientY, t: now }); while (p.hist.length > 24) p.hist.shift();
  const dx = e.clientX - p.sx, dy = e.clientY - p.sy;
  if (p.mode === 'pending' && Math.hypot(dx, dy) > 9) {
    clearTimeout(p.timer);
    // up and down scrolls the shelves. Sideways takes hold of the book your finger is on (only the tabs change section)
    // (anything that isn't standing on a shelf comes along whichever way you pull it)
    if (p.any) { p.mode = 'none'; grab(p); } else if (Math.abs(dx) <= Math.abs(dy) * 1.4) p.mode = 'scroll'; else { p.mode = 'none'; if (p.book && !p.homeOnly && !p.heap) startHold(p); }
  }
  if (p.mode === 'wind' && Math.hypot(dx, dy) > 44) { p.mode = 'none'; R.q.wind = null; } if (p.mode === 'windrack' && Math.hypot(dx, dy) > 44) p.mode = 'none';
  if (p.mode === 'scroll' && !p.homeOnly && !p.heap) {
    R.scroll = clamp(R.scroll - (e.clientY - p.y) * R.wpp, R.scrollMin - .4, R.scrollMax + .4);
  } else if (p.mode === 'hold') {
    const h = R.carry || R.drag; if (h) { holdPoint(e.clientX, e.clientY, h.goal); h.sx = e.clientX; h.sy = e.clientY; updateDrop(); }
  }
  p.x = e.clientX; p.y = e.clientY;
}
function fingerVel(p, now) {
  const h = p.hist; if (h.length < 2) return { vx: 0, vy: 0 };
  const b = h[h.length - 1], a = h.find(q => b.t - q.t <= 100), dt = Math.max(16, b.t - a.t) / 1000;
  if (now - b.t > 90) return { vx: 0, vy: 0 };
  return { vx: (b.x - a.x) / dt, vy: (b.y - a.y) / dt };
}
function onUp(e) {
  if (R.hptr && R.hptr.id === e.pointerId) {
    R.hptr = null;
    Hoop.hoopUp(R.hoop, e.clientX, e.clientY, hoopEvt, e.timeStamp); return;
  }
  const p = R.ptr; if (!p || p.id !== e.pointerId) return; R.ptr = null; clearTimeout(p.timer);
  const v = fingerVel(p, e.timeStamp || performance.now());
  if (p.homeOnly && p.any && p.mode === 'pending') { if (e.type !== 'pointercancel') { R.cb.onTouchWood && R.cb.onTouchWood(); const a = p.any; if (a.kind === 'thing') Things.poke(R, a.ref); else if (a.ref.body) { a.ref.body.wakeUp(); a.ref.body.velocity.set(0, 6, 0); a.ref.body.angularVelocity.set(Math.random() * 5, 2, Math.random() * 5); } wake(1500); } return; }
  if (p.rack && (p.mode === 'pending' || p.mode === 'windrack')) { if (e.type !== 'pointercancel' && !deskBusy()) knockRack(p.rack, p.mode === 'pending' ? 1 : 1.2 + 2 * clamp((R.time - p.wound) / 1.1, 0, 1)); return; }
  if (p.desk && p.mode === 'pending') { ray.setFromCamera((screenToNdc(e.clientX, e.clientY), ndc), R.camera); R.cb.onDesk && R.cb.onDesk(touches(R.desk.head) ? 'poke' : 'tap'); return; }
  if (p.mode === 'pending') {
    if (e.type === 'pointercancel') return;
    if (p.heap) { screenToNdc(e.clientX, e.clientY); ray.setFromCamera(ndc, R.camera); const a = p.any && p.any.d < 900 ? p.any.kind === 'book' ? p.any.ref : null : pickBook(e.clientX, e.clientY); /* (a board in front of a book is what you tapped, not the book behind it) */ if (a && a.state === 'loose') { R.cb.onOpen && R.cb.onOpen(a.id); return; } screenToNdc(e.clientX, e.clientY); ray.setFromCamera(ndc, R.camera); Quake.pokeHeap(R, ray); }
    else if (p.book) R.cb.onOpen && R.cb.onOpen(p.book.id);
    else if (p.any && p.any.kind === 'thing') { R.cb.onTouchWood && R.cb.onTouchWood(); Things.poke(R, p.any.ref); wake(1500); }
    else if (p.top) { R.cb.onTouchWood && R.cb.onTouchWood(); Quake.pokeTop(R, p.top, worldAt(e.clientX, e.clientY, .1).x); }
    else if (p.wood) { R.cb.onTouchWood && R.cb.onTouchWood(); Quake.hit(R, p.wood.x, p.wood.y, 1); }
    return;
  }
  if (p.mode === 'wind') { const t = R.q.wind ? R.q.wind.t : 0; R.q.wind = null; R.cb.onTouchWood && R.cb.onTouchWood(); if (e.type !== 'pointercancel') Quake.hit(R, p.wood.x, p.wood.y, 1.2 + 2 * clamp(t / 1.1, 0, 1)); return; }
  if (p.mode === 'hold') { const w = e.type === 'pointercancel' ? { vx: 0, vy: 0 } : v; if (R.carry) endCarry(e.clientX, e.clientY, w); else if (R.drag) endHold(e.clientX, e.clientY, w); return; }
  if (p.heap || p.homeOnly) return;
  if (p.mode === 'scroll') { R.scrollVel = -v.vy * R.wpp; return; }
}
function startHold(p) {
  const b = p.book;
  if (b.ash || b.ate) return;   // a heap of ashes can't be picked up (letting go counts as a tap)
  p.mode = 'hold';
  const wasShelf = b.slot >= 0; b.fallen = false; b.rest = null; b.back = null; b.given = false; b.fly = null; b.lost = b.pass = 0;
  if (b.body && b.state === 'loose') { R.world.removeBody(b.body); b.body = null; }
  b.state = 'held';
  const goal = holdPoint(p.x, p.y); R.edge = { side: 0, t: 0, armed: false };
  R.drag = { b, goal, insert: undefined, plan: null, from: wasShelf ? b.slot : -1, sx: p.x, sy: p.y, x0: p.x, y0: p.y, wasShelf, prev: b.grp.position.clone() };
  makeBody(b, 'kin');
  R.cb.onHold && R.cb.onHold(true);
  navigator.vibrate && navigator.vibrate(8);
  updateDrop(); Quake.notify(R); wake();
}
function dropIndexAt(pos) {
  const r = Math.floor((R.caseTop - pos.y) / P);
  if (r < 0 || r >= R.rows || Math.abs(pos.x) > R.caseW / 2 + .2) return null;
  const c = clamp(Math.floor((pos.x + R.caseW / 2 - .08) / S), 0, R.cols - 1);
  return r * R.cols + c;
}
function updateDrop() {
  const d = R.drag; if (!d) return;
  const idx = R.view === 'room' && !R.pan && !Quake.wrecked(R) ? dropIndexAt(d.goal) : null;
  if (idx !== d.insert) { d.insert = idx; d.plan = idx == null ? null : planDrop(idx, d.b, d.from); relayoutShelf(); }
}
function endHold(x, y, v) {
  const d = R.drag; const b = d.b; const plan = d.plan; R.drag = null; b.thrown = R.tossed = R.time;
  // (wherever it ends up, it still has its place on the shelf)
  R.cb.onHold && R.cb.onHold(false);
  const speed = Math.hypot(v.vx, v.vy); if (speed > 650) R.cb.onThrow && R.cb.onThrow();
  // let go without moving, and it goes back where it was
  const still = d.x0 != null && Math.hypot(x - d.x0, y - d.y0) < 14 && speed < 400;
  const scale = R.wpp;
  if (R.view !== 'room' || Quake.wrecked(R)) {   // somewhere there's no shelf to put it on
    b.slot = d.from; const hard = speed > 500; setLoose(b, hard ? Things.aim(R, b.grp.position, x, y, v) : new CANNON.Vec3(0, -1, 0), hard ? Things.spin(R, Math.min(1.4, speed / 2200)) : null); b.fallen = Quake.wrecked(R); b.coverVel += hard ? .4 : .1;
    if (!Quake.wrecked(R)) { ensureRows(); emitOrder(); } wake(); return;
  }
  if (still) {
    placeOnShelf(b, d.wasShelf ? d.from : -1);
  } else if (speed > 650) {
    b.slot = d.from; throwLoose(b, v);
    b.coverVel += .4;
  } else if (plan) {
    for (const [bk, sl] of plan) bk.slot = sl;
    placeOnShelf(b, plan.get(b));
    if (R.group && R.groupEdit && !b.inG && d.insert < R.rest && !(d.from >= 0 && d.from < R.rest)) R.cb.onOffer && R.cb.onOffer(b.id);
  } else if (onTop(b.grp.position, b.h / 2)) { b.slot = d.from; setLoose(b, null, null);
  } else {
    b.slot = d.from; setLoose(b, new CANNON.Vec3(v.vx * scale * .5, -v.vy * scale * .5, -1), null);
  }
  ensureRows(); emitOrder(); wake();
}
// let go of just above the bookcase, it's set down on top
function onTop(p, half) { if (R.view !== 'room' || Quake.wrecked(R) || p.y < TOP_Y - .3 || Math.abs(p.x) > R.caseW / 2 + .05) return false; p.z = .08; p.y = Math.max(p.y, TOP_Y + half + .02); return true; }

/* ---------------- everything else you can hold ---------------- */
function startCarry(p) {
  const a = p.any, o = a.o; p.mode = 'hold'; const was = a.kind === 'thing' ? a.ref.state : a.kind === 'top' ? (a.ref.out ? 'loose' : 'home') : 'loose';
  if (a.kind === 'thing') Things.take(R, a.ref); else if (a.kind === 'top') Quake.takeTop(R, a.ref); else Quake.takePiece(R, a.ref); a.ref.fly = null; a.ref.lost = a.ref.pass = 0;
  // it's held upright and facing you. A board stays at the angle it was lying, and an open book is tipped up so you can see it
  const q0 = new THREE.Quaternion(); if (a.kind === 'board') q0.setFromEuler(eTmp.set(0, -R.camera.rotation.y, 0)).multiply(o.quaternion); else if (a.ref.kind === 'book') q0.setFromEuler(eTmp.set(.7, .3, 0)); else if (a.ref.kind === 'hammer') { q0.setFromEuler(eTmp.set(0, 1.05, 0)); a.ram = null; R.cb.onHammer && R.cb.onHammer(); }
  R.carry = { ...a, was, q0, goal: holdPoint(p.x, p.y), sx: p.x, sy: p.y, x0: p.sx, y0: p.sy, at0: o.position.clone() }; R.edge = { side: 0, t: 0, armed: false };
  R.cb.onHold && R.cb.onHold(true); navigator.vibrate && navigator.vibrate(8); Quake.notify(R); wake();
}
function endCarry(x, y, v) {
  const c = R.carry, t = c.ref; t.thrown = R.tossed = R.time; const pos = c.o.position, speed = Math.hypot(v.vx, v.vy), still = Math.hypot(x - c.x0, y - c.y0) < 14 && speed < 400 && Things.areaOf(c.at0) === R.view; R.carry = null; R.cb.onHold && R.cb.onHold(false); wake(2500);
  const half = c.kind === 'thing' ? t.half : t.half, go = (vel, ang) => { if (t.heavy) Hammer.lift(c.o, 0); if (c.kind === 'thing') { const b = Things.loosen(R, t, vel, ang); if (t.shelf && R.view === 'desk') { b.collisionFilterMask = R.aimed && speed > 500 ? Things.RACK : Things.SPILT; t.clear = R.aimed && speed > 500 ? .35 : 0; } }   /* (these are too big to fit between him and the edge of the picture, so one that's aimed at a shelf gets there) */ else if (c.kind === 'top') Quake.letTop(R, t, vel.toArray(), ang.toArray()); else Quake.letPiece(R, t, vel, ang); };
  if (t.heavy && R.w.nook) pos.sub(R.camera.position).multiplyScalar(1 + (15.5 / NEAR - 1) * R.w.nook).add(R.camera.position);   // (it was held closer than other things)
  if (still && c.was === 'home') { if (c.kind === 'top') Quake.setTop(R, t, t.x); else Things.sendHome(R, t); return; }
  if (speed > 500) {
    R.cb.onThrow && R.cb.onThrow(); if (R.view === 'room' && !Quake.wrecked(R)) { const f = flight(pos, v); if (t.heavy) { f.vel.z = -7 - Math.min(12, speed * .005); t.struck = -9; } go(f.vel, f.ang); if (!t.heavy) swingOut(t); } else go(Things.aim(R, pos, x, y, v), Things.spin(R, Math.min(1.4, speed / 2200)));
  } else if (onTop(pos, half.y)) { if (c.kind === 'top') Quake.setTop(R, t, pos.x); else go(new CANNON.Vec3(), new CANNON.Vec3()); }
  else go(new CANNON.Vec3(0, -1, 0), new CANNON.Vec3());
}
// Held against the side of the screen for a second, it takes you round to the next part of the room (user, Dec 24: the
// wait is there so it never happens by accident). You have to come away from the edge before it can turn you again
const EDGE = 34, EDGE_T = 1, NEAR = 7;   // (NEAR: how far away the hammer is held at Home, so it isn't tiny)
function tickEdge(dt) {
  const h = R.drag || R.carry, E = R.edge; if (!E) return; const i = Hall.LINE.indexOf(R.view), W = R.canvas.clientWidth; let side = h && !R.pan && i >= 0 ? (h.sx < EDGE ? -1 : h.sx > W - EDGE ? 1 : 0) : 0; if (side && !Hall.LINE[i + side]) side = 0;
  if (!side) { if (h && !R.pan && h.sx >= EDGE && h.sx <= W - EDGE) E.armed = true; E.t = 0; } else if (E.armed) { if (E.side !== side) E.t = 0; E.side = side; E.t += dt; }
  const k = side && E.armed ? Math.min(1, E.t / EDGE_T) : 0; if (k !== E.told) { E.told = k; R.cb.onEdge && R.cb.onEdge(side, k); }
  if (k >= 1) { E.armed = false; E.t = 0; E.told = 0; navigator.vibrate && navigator.vibrate(12); R.cb.onEdge && R.cb.onEdge(0, 0); R.cb.onTurn && R.cb.onTurn(side); } if (!h) R.edge = null;
}
// Something you threw has hit Cornelius. (Kept until the physics has finished its step, as he may be about to fall over)
function struck(o, e, v, part) {
  const D = R.desk; if (!D || Knock.knocked(D) || R.time - (o.thrown ?? -99) > 6) return;   // (only what you threw: not what happens to roll into him)
  if (D.job) { D.nk.jolt = Math.max(D.nk.jolt, .5); D.K.hx.d -= 3; RACKS.say('bonk', .5); R.cb.onDesk && R.cb.onDesk('nag'); return; } if (D.out) return; const c = e.contact, r = c.bi === e.body ? c.ri : c.rj, p = Things.local(R, 'desk', new THREE.Vector3(e.body.position.x + r.x, e.body.position.y + r.y, e.body.position.z + r.z)), d = new THREE.Vector3().copy(e.target.velocity).applyAxisAngle(R.camera.up, Math.PI / 2).divideScalar(Hall.K);
  const kind = o.info ? 'book' : o.soft ? 'pillow' : o.kind, at = e.body.userData.at, head = part === 'head' && p.y - at.y - D.man.position.y > -.15; R.blows.push({ kind, f: Knock.force(kind, (v + e.target.velocity.length()) / 2, head), v, head, x: p.x - at.x - D.man.position.x, y: p.y - at.y - D.man.position.y, d });
}
function blow(b) {
  const D = R.desk; if (Knock.knocked(D) || D.out) return; if (Rack.falling(D) && b.f < 1) { R.cb.onThump && R.cb.onThump('bonk', .4); return; }   // (he's got bigger things to worry about)
  const q = R.cb.onStruck ? R.cb.onStruck(b) || {} : {}; let how = q.how || 'knock'; if (how === 'fall' && R.calm) how = 'stagger'; R.lastBlow = { ...b, how }; Knock.hit(D, b, how, q); const say = (k, v) => R.cb.onThump && R.cb.onThump(k, v);
  if (how === 'soft') say('thump', .5); else { say(b.head ? 'bonk' : 'oof', clamp(b.f, .3, 1.5)); if (q.specs) say('specs', 1); navigator.vibrate && navigator.vibrate(how === 'fall' ? [18, 40, 30] : 12); } wake(2500);
}
// something has hit one of the shelves behind him
function hitRack(o, e, v, i) { if (!R.desk) return; if (o.clear > 0) o.clear = .001; const kind = o.info ? 'book' : o.soft ? 'pillow' : o.kind; R.blows.push({ rack: i, f: Knock.force(kind, (v + e.target.velocity.length()) / 2, true), y: Things.local(R, 'desk', tmpV.copy(e.target.position)).y }); }
const deskBusy = () => !!(R.desk.book || R.cb.deskBusy && R.cb.deskBusy());
// what rack.js needs from out here
const RACKS = {
  T: Things, K: Hall.K, say: (k, v = 1) => { const w = R.w ? Math.min(1, R.w.desk * 1.4) : 1; if (w > .04 && R.cb.onThump) R.cb.onThump(k, v * w); }, wake: ms => { R.moved = true; if (ms > 300) wake(ms); }, dir: v => v.applyAxisAngle(R.camera.up, Hall.TURN.desk).multiplyScalar(Hall.K),
  local: p => Things.local(R, 'desk', p), world: p => Hall.world(R, 'desk', p),
  // it's in pieces, and `Rack.save` says where they all lie
  broke: () => { if (R.cb.onRacks) R.cb.onRacks(Rack.save(R, R.desk, RACKS)); }, whole: () => { RACKS.say('thud', .8); RACKS.say('rattle', .4); },
  // (on: 1 when it's whole, .5 when only the bottom of it is left, 0 while that's falling back)
  moved: (k, p, q, on) => { const b = (R.rackBodies || [])[k.i]; if (!b) return; if (on < 1) Things.rouse(R, b, .02); b.collisionFilterGroup = on ? Things.RACK : 0; if (!on) return; if (on < 1) p.y -= 2.22; Hall.world(R, 'desk', p); b.position.copy(p); b.quaternion.copy(qTmp.setFromAxisAngle(R.camera.up, Hall.TURN.desk).multiply(q)); b.aabbNeedsUpdate = true; if (k.ph !== 'up') Things.rouse(R, b, .02); },
  creak: () => { RACKS.say('creak', 1); if (!Knock.knocked(R.desk) && !R.desk.out) { Desk.setMood(R.desk, 'dread'); R.cb.onDesk && R.cb.onDesk('creak'); } },
  // it has reached him. If he's already on the floor it lands on the counter above him, and he feels that too
  meet: k => { const D = R.desk; if (D.out) return; const lying = !!D.rag || D.up && D.up.ph === 'hand', b = { kind: 'case', crush: true, lying, f: 2.4, head: true, x: k.s * .03, y: .08, d: new THREE.Vector3(-k.s * 1.2, -2, 5), hold: .4 }; const q = R.cb.onStruck ? R.cb.onStruck(b) || {} : {}; if (lying) { if (D.rag) D.rag.hold += .9; return; } R.lastBlow = { ...b, how: 'fall' }; Knock.hit(D, b, 'fall', q); RACKS.say('bonk', 1.5); if (q.specs) RACKS.say('specs', 1); },
  boom: () => { R.ouch = R.time + 3; R.ouchSoft = false; RACKS.say('boom', 1); RACKS.say('crash', 1); R.desk.nk.jolt = 1.6; navigator.vibrate && navigator.vibrate([40, 30, 60]); for (const t of Things.list(R)) if (t.area === 'desk' && !t.shelf && t.body && Things.areaOf(t.grp.position) === 'desk') { t.body.wakeUp(); t.body.velocity.y += 3 + Math.random() * 3; t.body.velocity.z += Math.random() * 2 - 1; t.body.angularVelocity.set(Math.random() * 4 - 2, Math.random() * 4 - 2, Math.random() * 4 - 2); } R.cb.onDesk && R.cb.onDesk('crash'); wake(4000); },
};
// what lands on Cornelius's side of the room
function tickDesk(dt) {
  const at = R.view === 'desk' && !R.pan, up = R.desk && !R.desk.out && !Knock.knocked(R.desk) && !Rack.falling(R.desk);
  for (const o of [...R.books.values(), ...R.tops, ...Things.list(R)]) {
    if (!o.body || o.held || (o.state && o.state !== 'loose')) continue; if (o.pass > 0) { o.pass -= dt; if (o.pass <= 0) o.body.collisionFilterMask = -1; } if (o.clear > 0) { o.clear -= dt; if (o.clear <= 0) o.body.collisionFilterMask = Things.SPILT; } if (Things.areaOf(o.body.position) !== 'desk') continue;
    Things.fence(R, o.body, dt); Things.unstick(R, o.body, o, dt); if (up && !o.shelf && Things.tossBack(R, o.body, o, dt) || !at || !o.info || o.given) continue;
    // a book that has come to rest on his counter: he has a look at it
    o.restT = o.body.velocity.length() < .35 && Things.local(R, 'desk', tmpV.copy(o.body.position)).y > 1.05 ? (o.restT || 0) + dt : Math.min(0, o.restT || 0); if (o.restT > .45) { if (R.cb.onGive && R.cb.onGive(o.id) === false) o.restT = -1; else o.given = true; }
  }
}
function removeFromOrder(id) { const k = R.order.indexOf(id); if (k >= 0) R.order.splice(k, 1); }
function placeOnShelf(b, slot) {
  if (b.body) { R.world.removeBody(b.body); b.body = null; }
  b.state = 'shelf'; b.outside = b.thru = false; b.grp.visible = true;
  b.slot = slot != null && slot >= 0 && !occMap(b).has(slot) ? slot : firstFree(occMap(b));
  makeBody(b, 'kin');
}
function looseMap() {
  const m = {};
  for (const b of R.books.values()) if (b.state === 'loose' && b.body && !b.fallen && !b.outside && !b.thru) {
    const p = b.body.position, q = b.body.quaternion; m[b.id] = [p.x, p.y, p.z, q.x, q.y, q.z, q.w].map(v => +v.toFixed(3));
  }
  return m;
}
function ensureRows() { const need = neededRows(); if (need !== R.rows) { buildCase(need); relayoutShelf(); updateScrollRange(); } }

/* ---------------- camera ---------------- */
function updateScrollRange() {
  const vh = R.visH;
  if (!isFinite(R.scroll)) R.scroll = 0;
  if (!isFinite(vh)) return;   // camera not measured yet
  // world y of the top of the visible book area at scroll 0 = caseTop + crown
  R.scrollMin = 0;
  R.scrollMax = Math.max(0, (R.caseTop - R.floorY) + HEAD + .35 - (vh - R.insetTopW - R.insetBotW));
  R.scroll = clamp(R.scroll, R.scrollMin, R.scrollMax);
}
function fitCamera() {
  const w = R.canvas.clientWidth, h = R.canvas.clientHeight; if (!w || !h) return;
  const pr = R.renderer.getPixelRatio(), k = w + '/' + h + '/' + pr; if (R.sized !== k) { R.sized = k; R.renderer.setSize(w, h, false); }
  R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); fitRoom(w, h); Things.solids(R);           // (this keeps the bookcase's layout current in every view)
}
function fitRoom(w, h) {
  const tan = Math.tan(R.fov * Math.PI / 360), wantW = R.caseW + SIDE * 2 + .45;
  R.dist = wantW / (2 * tan * w / h); R.visH = 2 * R.dist * tan;
  R.wpp = R.visH / h;
  R.insetTopW = R.insetTop * R.wpp; R.insetBotW = R.insetBot * R.wpp;
  R.dust.material.uniforms.uPx.value = R.renderer.getPixelRatio() * h / 700;
  updateScrollRange(); wake();
}
function cameraPose(out) {
  // library pose: straight at the case, top of crown just under the header
  const yTopVisible = R.caseTop + HEAD - R.scroll;
  const cy = yTopVisible + R.insetTopW - R.visH / 2;
  out.p.set(0, cy + .12, FRONT_Z + R.dist); out.t.set(0, cy, 0);
  return out;
}

/* ---------------- a book taken off the shelf ---------------- */
// It pulls forward out of its place and floats to wherever the page wants it (`at`, in screen pixels), then hovers there.
const SHOW_DIM = .66, SHOW_YAW = .3;
const camF = new THREE.Vector3(), camR = new THREE.Vector3(), camU = new THREE.Vector3(), showP = new THREE.Vector3(), showM = new THREE.Vector3(), showQ = new THREE.Quaternion();
function tickShow(dt) {
  const s = R.show; if (!R.opening) { const to = s ? SHOW_DIM : 0; if (R.dim !== to) { R.dim += (to - R.dim) * (1 - Math.exp(-dt * 7)); if (Math.abs(R.dim - to) < .004) R.dim = to; R.moved = true; } }
  if (!s) return; s.t += dt;
  const c = R.camera, r = R.canvas.getBoundingClientRect(), T = Math.tan(c.fov * Math.PI / 360), b = s.b, w = b.wv || b.w, px = Math.min(s.at.h, s.at.w / (w * 1.04) * b.h);
  const d = s.d = R.dimD = b.h * r.height / (px * 2 * T); c.updateMatrixWorld(); c.matrixWorld.extractBasis(camR, camU, camF);
  const calm = R.calm ? 0 : 1, y = Math.sin(s.t * 1.5) * .016 * calm;
  showP.copy(c.position).addScaledVector(camF, -d).addScaledVector(camR, ((s.at.x - r.left) / r.width * 2 - 1) * T * c.aspect * d).addScaledVector(camU, (1 - (s.at.y - r.top) / r.height * 2) * T * d + y);
  // (Dec 30, user: tap the book while it's out and it spins. Each tap adds speed, it slows, then settles back face on,
  // always finishing the turn it's on)
  const sp = s.spin; if (sp) { if (Math.abs(sp.v) > 3.2) { sp.v -= Math.sign(sp.v) * dt * 3.5; sp.v *= Math.exp(-dt * .9); } else { const to = Math.ceil(sp.a / TAU - .04) * TAU, k = 26; sp.v += ((to - sp.a) * k - sp.v * 2 * Math.sqrt(k)) * dt; if (Math.abs(to - sp.a) < .003 && Math.abs(sp.v) < .02) { s.spin = null; } } if (s.spin) sp.a += sp.v * dt; R.moved = true; }
  eTmp.set(.03 + Math.sin(s.t * .9) * .012 * calm, SHOW_YAW + Math.sin(s.t * .75) * .05 * calm + (s.spin ? s.spin.a : 0), 0); showQ.copy(c.quaternion).multiply(qTmp.setFromEuler(eTmp));
  const k = calm ? clamp(s.t / .8, 0, 1) : 1, g = b.grp; if (k >= 1) { g.position.copy(showP); g.quaternion.copy(showQ); return; }
  const e = ease(k), q = 1 - e; showM.copy(s.p); showM.z += (showP.z - s.p.z) * .55; showM.y += .12;   // straight out first, then across
  g.position.set(0, 0, 0).addScaledVector(s.p, q * q).addScaledVector(showM, 2 * q * e).addScaledVector(showP, e * e); g.quaternion.slerpQuaternions(s.q, showQ, e);
}
export function show(id, at) {
  const b = R && R.books.get(id); if (!b || R.opening || R.drag || R.dash || b.outside || R.view !== 'room' || (Quake.wrecked(R) && !b.grp.visible)) return false; const heap = Quake.wrecked(R); if (heap) b.heapAt = b.grp.position.clone(); if (R.show) putBack(true);
  if (b.body) { R.world.removeBody(b.body); b.body = null; } b.fallen = false; b.back = null; b.fly = null; b.rest = null; b.state = 'show'; b.hp = b.hv = b.tv = b.zo = b.tw = 0; R.follow = null; R.scrollVel = 0; R.scrollTo = null;
  R.show = { b, at, t: 0, p: b.grp.position.clone(), q: b.grp.quaternion.clone() }; if (!R.calm && !b.ash && !b.ate) b.coverVel += .22; Quake.notify(R); wake(1600); return true;
}
// back onto the pile it came from
function toHeap(b, now) {
  const to = b.heapAt || new THREE.Vector3(0, R.floorY + 1, 3), W = R.q.wreck, off = W && W.hidden.includes(b); b.fallen = true; b.fresh = .3; b.rest = b.back = b.fly = null; if (off) { b.grp.visible = b.plate.visible = false; b.state = 'shelf'; return; }
  const T = .6, p = b.grp.position; if (now) { p.copy(to); p.y += .5; b.grp.quaternion.setFromEuler(eTmp.set(-1.4, Math.random(), 0)); } setLoose(b, now ? null : new CANNON.Vec3((to.x - p.x) / T, (to.y - p.y) / T + 13 * T, (to.z - p.z) / T), now ? null : new CANNON.Vec3(-3, 1.5, 1)); wake(2500);
}
export function spin() { const s = R && R.show; if (!s || s.t < .8 || R.calm) return false; const sp = s.spin || (s.spin = { a: 0, v: 0 }); sp.a %= TAU; sp.v = Math.min(sp.v + 9, 30); s.b.coverVel += .12; wake(4000); return true; }
export function showAt(at) { if (R && R.show) { R.show.at = at; wake(); } }
export function putBack(now) {
  const s = R && R.show; if (!s) return; R.show = null; const b = s.b, p = b.grp.position.clone(), q = b.grp.quaternion.clone();
  if (Quake.wrecked(R)) { toHeap(b, now || R.calm); R.dim = now ? 0 : R.dim; wake(1600); return; }
  placeOnShelf(b, b.slot); ensureRows(); relayoutShelf(); b.rest = null;
  if (now || R.calm) { b.grp.position.copy(b.target); R.dim = 0; } else b.back = { p, q, t: 0 };
  emitOrder(); wake(1600);
}

/* ---------------- opening animation ---------------- */
function startOpen(id) {
  if (R.dash) finishDash(); if (R.carry) letGo(); const pile = R.books.get(id); if (pile && Quake.wrecked(R)) { if (!pile.grp.visible) { pile.grp.visible = true; pile.grp.position.copy(R.camera.position).add(tmpV.set(0, -4, -6).applyQuaternion(R.camera.quaternion)); } else if (!R.show) pile.heapAt = pile.grp.position.clone(); } if (pile && pile.outside) { pile.outside = false; pile.grp.visible = true; pile.grp.position.copy(R.camera.position).add(tmpV.set(0, -4, -6).applyQuaternion(R.camera.quaternion)); }
  const b = R.books.get(id); if (!b || R.opening) return Promise.resolve(false);
  if (b.fallen) { b.fallen = false; Quake.notify(R); } b.back = null; b.rest = null;
  return new Promise(res => {
    if (R.show && R.show.b !== b) putBack(true); R.show = null;   // (it opens from where it's hovering)
    R.opening = { b, dim0: R.dim, t0: performance.now(), from: b.grp.position.clone(), fromQ: b.grp.quaternion.clone(), res, fired: false, sparks: [] };
    if (b.body) { R.world.removeBody(b.body); b.body = null; }
    b.state = 'opening'; wake();
    burstSparks();
  });
}
function burstSparks() {
  const n = 40, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ map: R.tex.dot, color: 0xffd890, size: .05, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; R.scene.add(pts);
  const vel = []; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = .4 + Math.random() * 1.2; vel.push(new THREE.Vector3(Math.cos(a) * s, Math.sin(a) * s + .6, (Math.random() - .2) * .6)); }
  R.sparks = { pts, vel, t: 0, started: false };
}
function tickOpen(now, dt) {
  const o = R.opening; if (!o) { tickSparks(dt); return; }
  const b = o.b, t = (now - o.t0) / 1000;
  const cam = R.camera, fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
  const right = new THREE.Vector3().crossVectors(fwd, cam.up).normalize();
  const fovT = Math.tan(cam.fov * Math.PI / 360);
  const od = Math.max(2.2, (2 * b.w) / (.88 * 2 * fovT * cam.aspect));
  o.od = od;
  const center = cam.position.clone().addScaledVector(fwd, od);
  const camQ = cam.quaternion.clone();
  const A = .5, B = 1.25, C = 1.75;
  if (t < A) {
    const k = easeOut(t / A);
    b.grp.position.lerpVectors(o.from, center, k); b.grp.position.y += Math.sin(k * Math.PI) * .25;
    b.grp.quaternion.slerpQuaternions(o.fromQ, camQ, k);
    b.grp.scale.setScalar(1 + k * .05);
    R.dim = lerp(o.dim0, .82, k);
  } else if (t < B) {
    const k = ease((t - A) / (B - A));
    b.grp.position.copy(center).addScaledVector(right, b.w / 2 * k);
    b.grp.quaternion.copy(camQ);
    b.coverAng = -Math.PI * .985 * k;
    b.glow.material.opacity = clamp((t - A - .25) / .4, 0, 1) * .95;
    if (!o.fired && t > A + .15) { o.fired = true; R.cb.onOpenStart && R.cb.onOpenStart(b.id); }
    if (R.sparks && !R.sparks.started && t > A + .3) {
      R.sparks.started = true; const p = b.grp.position.clone().addScaledVector(fwd, -.05);
      const a = R.sparks.pts.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, p.x + b.w / 2, p.y, p.z);
      R.sparks.pts.material.opacity = 1; a.needsUpdate = true;
    }
  } else if (t < C) {
    const k = ease((t - B) / (C - B));
    // dolly into the right-hand page (the page block is the book's body)
    const pagePos = center.clone().addScaledVector(right, b.w / 2);
    const target = cam.position.clone().addScaledVector(fwd, .3);
    b.grp.position.lerpVectors(pagePos, target, k);
    b.grp.quaternion.copy(camQ);
    R.fade = clamp((t - B - .22) / .28, 0, 1);
  } else {
    R.fade = 1;
    const res = o.res; R.opening = null; res(true);
  }
  tickSparks(dt);
}
// the sparks outlive the opening animation, so they're stepped (and cleared) on their own
function tickSparks(dt) {
  if (!R.sparks || !R.sparks.started) return;
  const s = R.sparks; s.t += dt; const a = s.pts.geometry.attributes.position;
  for (let i = 0; i < a.count; i++) { a.setXYZ(i, a.getX(i) + s.vel[i].x * dt, a.getY(i) + s.vel[i].y * dt, a.getZ(i) + s.vel[i].z * dt); s.vel[i].y -= .6 * dt; }
  a.needsUpdate = true; s.pts.material.opacity = Math.max(0, 1 - s.t / 1.1);
  if (s.t > 1.2) clearSparks();
}
function clearSparks() { if (!R.sparks) return; R.scene.remove(R.sparks.pts); R.sparks.pts.geometry.dispose(); R.sparks.pts.material.dispose(); R.sparks = null; }
function resetAfterOpen(id) {
  const b = R.books.get(id); if (!b) return;
  clearSparks();
  b.coverAng = 0; b.backAng = 0; b.frontV = b.backV = 0; b.glow.material.opacity = 0; b.grp.scale.setScalar(1);
  if (R.far.has('book:' + id)) { Things.goOut(R, b, true); R.dim = 0; R.fade = 0; wake(); return; }
  if (Quake.wrecked(R)) { if (b.state === 'opening') toHeap(b, true); R.dim = 0; R.fade = 0; wake(); return; }
  if (b.state === 'opening') { b.state = 'shelf'; if (b.slot < 0 || occMap(b).has(b.slot)) b.slot = firstFree(occMap(b)); makeBody(b, 'kin'); }
  relayoutShelf();
  const pos = b.target; b.grp.position.copy(pos);
  R.dim = 0; R.fade = 0; wake();
}

/* ---------------- hoop corner ---------------- */
// something changed: draw at full speed (and redraw the shadows) for a moment
function wake(ms = 900) { if (R) { R.wake = Math.max(R.wake || 0, performance.now() + ms); R.pace.poke(); } }
function ensureHoop() {
  if (R.hoop) return R.hoop;
  R.hoop = Hoop.createHoop(R, { glowTex: R.tex.glow, dotTex: R.tex.dot });
  if (R.hoopBest) R.hoop.best = R.hoopBest;
  Hoop.ensureReady(R.hoop); Hoop.show(R.hoop, R.view === 'hoops');
  return R.hoop;
}
// something else needs the stage: whatever you're holding just drops
function letGo() { const h = R.drag || R.carry; if (!h) return; if (R.ptr) { clearTimeout(R.ptr.timer); R.ptr = null; } (R.carry ? endCarry : endHold)(h.sx + 99, h.sy, { vx: 0, vy: 0 }); }
function ensureNook() {
  if (R.nook) return R.nook;
  R.nook = Nook.createNook(R, { glowTex: R.tex.glow, dotTex: R.tex.dot, scale: Hall.K }); Hall.fit(R, 'nook'); R.nook.props(); R.nook.win.load(R.panes); leaveOut(); wake();
  return R.nook;
}
// the repair desk and its librarian (librarian.js)
function ensureDesk() {
  if (R.desk) return R.desk;
  R.desk = Desk.createDesk(R, { woodMat, glowTex: R.tex.glow, dotTex: R.tex.dot, scale: Hall.K }); R.desk.onHit = () => R.cb.onDesk && R.cb.onDesk('hit'); Hall.fit(R, 'desk'); R.desk.onUp = () => R.cb.onDesk && R.cb.onDesk('up');
  R.desk.onSay = (k, v) => { const say = (a, b = 1) => { const w = R.w ? Math.min(1, R.w.desk * 1.4) : 1; if (w > .04 && R.cb.onThump) R.cb.onThump(a, b * w); }; if (k === 'shelf') { say('thud', .6 + v * .6); say('rattle', v); const x = R.desk.rag ? R.desk.rag.B.p.x : 0; for (const i of [0, 1]) if (i ? x > -.12 : x < .12) R.blows.push({ rack: i, f: .3 * v, y: 1.5, quiet: true }); } else if (k === 'floor') { say('thud', .5 + v * .7); if (v > .5) for (const t of Things.list(R)) if (t.area === 'desk' && !t.shelf && t.state === 'home') t.hop = { v: 1 + v * 1.6, y: 0, r: Math.random() - .5 }; } else say(k, v); };
  R.desk.props(); for (const k of R.desk.racks) k.was = -1; if (R.rackSave) { Things.solids(R); Rack.load(R, R.desk, R.rackSave, RACKS); R.rackSave = null; } leaveOut(); wake();
  return R.desk;
}
const ensure = v => { if (v === 'nook') ensureNook(); if (v === 'desk') ensureDesk(); if (v === 'hoops') ensureHoop(); };
const VIEW = { hoops: 'hoops', home: 'nook', repair: 'desk', library: 'room' };
function goTo(v) { ensure(v); Hall.jump(R, v); if (R.hoop) Hoop.show(R.hoop, v === 'hoops'); R.lit = null; wake(); }
// where the camera stands for each view, and what it's pointed at
const POSE = {
  room(o) { if (R.closeup) { const c = R.closeup.grp.position; o.t.copy(c); o.p.set(c.x - 1.5, c.y + .35, c.z + 2.4); return; } cameraPose(o); Quake.camera(R, o); },
  nook(o) { const q = ensureNook().pose; o.p.copy(q.p); o.t.copy(q.t); o.p.x += Math.sin(R.time * .11) * .08; o.p.y += Math.sin(R.time * .17) * .04; Hall.world(R, 'nook', o.p); Hall.world(R, 'nook', o.t); },
  desk(o) { const h = R.canvas.clientHeight || 1, q = Desk.deskPose(ensureDesk(), R.camera.aspect, R.deskIn[0] / h, R.deskIn[1] / h, 34); R.deskP = R.deskP || { p: q.p.clone(), t: q.t.clone() }; const k = 1 - Math.exp(-R.dt * 6); R.deskP.p.lerp(q.p, k); R.deskP.t.lerp(q.t, k); o.p.copy(R.deskP.p); o.t.copy(R.deskP.t); Hall.world(R, 'desk', o.p); Hall.world(R, 'desk', o.t); },
  hoops(o) { o.p.copy(R.hoop.cam.p); o.t.copy(R.hoop.cam.t); },
};
// Getting the other parts of the room ready while nothing is going on, one step at a time, so the camera doesn't stumble
// the first time it goes there: build it, compile its shaders, then draw it once in a corner nobody sees.
function warmUp(now) {
  if (R.warmed || now < (R.warmAt || 0) || document.hidden || !R.woodReady) return; if (!R.warmAt) { R.warmAt = now + 900; return; } R.warmAt = now + 160;
  const W = R.warm = R.warm || Hall.LINE.filter(v => v !== R.view).map(v => ({ v, n: 0 })), q = W[0]; if (!q) { R.warmed = true; return; }
  if (q.n === 0) { ensure(q.v); q.n = 1; }
  else if (q.n === 1) { q.n = 2; const G = q.v === 'room' ? R.caseGroup : R[q.v].G; R.renderer.compileAsync(G, R.camera, R.scene).then(() => { q.n = 3; }, () => { q.n = 3; }); }
  else if (q.n === 3) {
    const o = Hall.describe(R, q.v, POSE), c = R.warmCam = R.warmCam || R.camera.clone(), r = R.renderer; c.aspect = R.camera.aspect; c.fov = 50; c.updateProjectionMatrix(); c.position.copy(o.p); c.lookAt(o.t);
    if (R.nook) R.nook.G.visible = true; if (R.desk) R.desk.G.visible = true; R.caseGroup.visible = R.roomGroup.visible = true; const w = R.canvas.clientWidth, h = R.canvas.clientHeight; r.setViewport(0, 0, 2, 2); r.render(R.scene, c); r.setViewport(0, 0, w, h); W.shift(); if (q.v === 'room') R.keyY = null;
  }
}
function hoopEvt(ev) { R.cb.onHoop && R.cb.onHoop(ev, Hoop.hoopStats(R.hoop)); }

/* ---------------- main loop ---------------- */
const O3 = new THREE.Vector3();
const tmpV = new THREE.Vector3(), qTmp = new THREE.Quaternion(), qYaw = new THREE.Quaternion(), eTmp = new THREE.Euler();
function frame(now) {
  if (!R.active) { R.pace.stop(); return; }
  const wantView = VIEW[R.mode] || 'room', gap = now - (R.last || now - 260);
  let awake = false; for (const b of R.books.values()) if (b.state === 'loose' && b.body && b.body.sleepState !== CANNON.Body.SLEEPING) { awake = true; break; }
  if (Things.awake(R)) awake = true; if (R.dash) awake = true;
  // when nothing's happening but candle flicker and dust, half the frames are plenty (and the phone stays cool)
  const quake = Quake.busy(R), moving = awake || quake || !!(R.drag || R.carry || R.opening || R.follow) || now < (R.wake || 0) || R.moved || (R.view === 'hoops' && R.hoop && Hoop.busy(R.hoop)) || (R.view === 'desk' && R.desk && Desk.busy(R.desk));
  const busy = moving || !!(R.ptr || R.sparks || R.show) || wantView !== R.view || R.xf > 0 || R.pan || Math.abs(R.scrollVel) > .02 || R.scroll < R.scrollMin || R.scroll > R.scrollMax;
  // (v109) three seconds without a touch and the room rests: candles and dust at 15 a second (Cornelius breathes and blinks, so he gets a few more)
  if (busy) R.busyT = Math.max(R.busyT || 0, R.view === 'desk' && !(awake || quake || R.ptr || R.carry || R.drag || R.moved || now < (R.wake || 0)) ? now - 2500 : now); const calm = !busy && now - (R.busyT || now) > 3000, wait = busy ? 0 : calm ? 1000 / ((R.w.desk > .5 ? 22 : 15) * [1, .75, .55][R.strain.level]) : 33;
  if (!busy && gap < wait * .88) { R.pace.next(wait - gap); return; } R.pace.next(wait); if (!busy) warmUp(now);
  if (calm && !(R.strain.n++ % 4)) requestAnimationFrame(t => { if (R.active && !document.hidden) R.strain.note(t - now); });
  R.gov.tick(gap, busy && R.wasBusy); R.wasBusy = busy; R.moved = false;
  if (moving && !R.pan) R.renderer.shadowMap.needsUpdate = true;   // (on the way, hall.js redraws them once)
  const dt = R.dt = Math.max(0, Math.min(calm ? .13 : .05, gap / 1000)); R.last = now;
  const cw = R.canvas.clientWidth, ch = R.canvas.clientHeight;
  if (cw && ch && (cw !== R.lastW || ch !== R.lastH)) { R.lastW = cw; R.lastH = ch; fitCamera(); }
  R.time += dt;
  // Home, the shelf and the desk are one room, so the camera turns to face them. Hoops is somewhere else: a quick fade
  if (wantView !== R.view && (wantView === 'hoops' || R.view === 'hoops' || R.calm)) {
    R.xfading = true; R.xf = Math.min(1, R.xf + dt / .22); if (R.xf >= 1) goTo(wantView);
  } else {
    if (wantView !== R.view) { ensure(wantView); Hall.start(R, wantView, R.panMs); }
    if (R.xf > 0) { R.xf = Math.max(0, R.xf - dt / .3); if (R.xf === 0) R.xfading = false; }
  }
  Hall.step(R, gap);
  if (!isFinite(R.scroll)) R.scroll = 0; if (!isFinite(R.scrollVel)) R.scrollVel = 0;
  // scroll inertia + bounds
  if ((!R.ptr || R.ptr.mode !== 'scroll') && !R.follow) {
    R.scroll += R.scrollVel * dt; R.scrollVel *= Math.pow(.04, dt);
    if (R.scroll < R.scrollMin) { R.scroll = lerp(R.scroll, R.scrollMin, 1 - Math.pow(.0005, dt)); R.scrollVel = 0; }
    if (R.scroll > R.scrollMax) { R.scroll = lerp(R.scroll, R.scrollMax, 1 - Math.pow(.0005, dt)); R.scrollVel = 0; }
  }
  followBook(dt);
  if (R.scrollTo != null) { R.scroll = lerp(R.scroll, R.scrollTo, 1 - Math.exp(-dt * 7)); R.moved = true; if (Math.abs(R.scroll - R.scrollTo) < .004) { R.scroll = R.scrollTo; R.scrollTo = null; } }
  // auto-scroll while dragging near edges
  if ((R.drag || R.carry) && R.view === 'room' && !R.pan && !Quake.wrecked(R)) {
    const h = R.canvas.clientHeight, y = (R.drag || R.carry).sy;
    const edge = 90;
    if (y < R.insetTop + edge) R.scroll = clamp(R.scroll - (1 - (y - R.insetTop) / edge) * 3.5 * dt, R.scrollMin, R.scrollMax);
    else if (y > h - R.insetBot - edge) R.scroll = clamp(R.scroll + (1 - (h - R.insetBot - y) / edge) * 3.5 * dt, R.scrollMin, R.scrollMax);
  }
  // camera, lights, fog
  Hall.apply(R, POSE); const there = R.at.v; R.camera.updateMatrixWorld(); Hall.cull(R);
  // on phones with a notch the score sits lower, so tip the view up until the backboard clears it
  if (R.view === 'hoops' && R.hoop && R.insetHoop) { const y = (1 - tmpV.set(Hoop.HX, 4, -.38).applyMatrix4(R.camera.matrixWorldInverse.copy(R.camera.matrixWorld.compose(R.camera.position, R.camera.quaternion, R.camera.scale)).invert()).applyMatrix4(R.camera.projectionMatrix).y) / 2 * ch, d = R.insetHoop + 10 - y; if (d > 0) R.camera.rotateX(Math.min(d, 120) / ch * R.camera.fov * Math.PI / 180); }
  // knocked books
  while (R.knock.length) {
    const k = R.knock.shift(); if (k.soft) { Quake.shake(R, k.x, k.y, k.soft); continue; } if (k.p) { Quake.hit(R, k.x, k.y, k.p, k.heavy); continue; } if (k.b.state !== 'shelf') continue;
    if (k.fell) { Quake.nudge(R, k.b, clamp(Math.hypot(k.v.x, k.v.y, k.v.z) * .1, .3, 1)); continue; } const v = k.v;   // (one falling past only sets it teetering)
    setLoose(k.b, new CANNON.Vec3(v.x * .5, v.y * .3 + 1, v.z * .5), new CANNON.Vec3(Math.random() * 3, Math.random() * 3, Math.random() * 3));
    emitOrder();
  }
  // what you're holding follows your finger, and turns with you
  const hold = R.drag || R.carry;
  if (hold) {
    const b = R.drag && R.drag.b, g = b ? b.grp : hold.o, ham = !b && hold.ref.heavy; holdPoint(hold.sx, hold.sy, hold.goal, ham ? NEAR : 15.5);
    if (R.w.room < .5) hold.goal.y = Math.max(hold.goal.y, R.floorY + (b ? .56 : hold.ref.half.y) + .05 + (R.w.desk > .5 ? 1.07 * Hall.K : 0));   // (not down through the counter or the floor)
    updateDrop();
    if (ham) { Hammer.swing(R, hold, dt, Hall.K); g.position.copy(hold.goal); g.quaternion.copy(hold.q); } else {
    const prev = g.position.clone();
    g.position.lerp(hold.goal, 1 - Math.pow(R.pan ? 1e-7 : .0001, dt));
    const vel = g.position.clone().sub(prev).divideScalar(Math.max(dt, .001)), yaw = R.camera.rotation.y; if (R.pan) vel.multiplyScalar(.1); tmpV.copy(vel).applyAxisAngle(R.camera.up, -yaw);
    eTmp.set(clamp(-tmpV.y * .05, -.5, .5) + (R.carry ? 0 : .15), clamp(tmpV.x * .04, -.5, .5), clamp(-tmpV.x * .06, -.6, .6));
    qTmp.setFromEuler(eTmp).premultiply(qYaw.setFromAxisAngle(R.camera.up, yaw)); if (R.carry) qTmp.multiply(R.carry.q0); g.quaternion.slerp(qTmp, 1 - Math.pow(R.pan ? 1e-6 : .002, dt));
    if (b) {
      g.scale.setScalar(lerp(g.scale.x, 1.12, 1 - Math.pow(.001, dt)));
      if (b.body) { b.body.position.copy(g.position); b.body.quaternion.copy(g.quaternion); b.body.velocity.set(vel.x, vel.y, vel.z); }
      b.coverVel += clamp(vel.length() * .02, 0, .3) * dt * 8;
    } }
  }
  bringIn(); tickEdge(dt); tickDesk(dt); if (R.carry && R.carry.ref.heavy) Hammer.lift(R.carry.o, Math.round(R.w.nook * 20) / 20);
  // (just after a turn it's only being brought in from the edge, so nothing gets hit; and at Home everything is out of reach, so there you have to throw it)
  if (R.pan) R.turned = R.time; if (R.desk) watchHammer(dt); if (R.carry && R.carry.ref.heavy && R.time - (R.turned ?? -9) < .7) R.carry.ram = null; else if (R.carry && R.carry.ref.heavy && R.view !== 'nook') { const h = R.carry, up = tmpV.set(0, Hammer.TOPH * Hall.K, 0).applyQuaternion(h.o.quaternion).add(h.o.position).project(R.camera); const c = R.canvas.getBoundingClientRect(); Hammer.ram(h, dt, { x: (up.x + 1) / 2 * c.width + c.left, y: (1 - up.y) / 2 * c.height + c.top }, hammerHit, hammerBrush); } Dash.tick(R, dt, DASH);
  // physics
  const anyAwake = awake || (quake && (Quake.wrecked(R) || R.tops.some(t => t.body)));
  if (R.w.room || R.q.wreck || R.tops.some(t => t.body || t.back)) Quake.tick(R, dt); Things.tick(R, dt);
  if (anyAwake || R.drag) { if (R.seen.nook) Things.windowPane(R, [...R.books.values(), ...R.tops, ...Things.list(R), ...(R.q.wreck ? R.q.wreck.pieces : [])], dt); flyBooks(dt); if (Quake.wrecked(R) || R.desk && Rack.broken(R.desk)) R.world.step(1 / 90, dt, 4); else R.world.step(1 / 120, dt, 7); wake(); if (R.drag || [...R.books.values()].some(b => b.state === 'loose' && !b.fallen)) R.settled = false; }
  Quake.notify(R);
  if (!(anyAwake || R.drag) && !R.settled) { R.settled = true; if (!Quake.wrecked(R)) emitOrder(); }
  // books
  for (const b of R.books.values()) {
    if (b.state === 'shelf') {
      const g = b.grp;
      if (!b.rest) { b.rest = g.position.clone(); b.restQ = g.quaternion.clone(); } if (!b.restQ) b.restQ = g.quaternion.clone();
      const off = b.rest.distanceToSquared(b.target); if (off > 1e-6 || Math.abs(g.scale.x - 1) > .002) R.moved = true;
      b.rest.lerp(b.target, 1 - Math.pow(.00002, dt));
      eTmp.set(b.lean, b.yaw, 0); qTmp.setFromEuler(eTmp); b.restQ.slerp(qTmp, 1 - Math.pow(.0005, dt));
      Quake.place(R, b, dt);
      g.scale.setScalar(lerp(g.scale.x, 1, 1 - Math.pow(.001, dt)));
      if (b.body && b.state === 'shelf') { b.body.position.copy(b.target); b.body.quaternion.copy(qTmp); }
      b.plate.visible = g.visible && !b.back; b.plate.position.set(b.target.x, b.target.y - b.h / 2 - Case.LIP / 2 - .003, b.target.y - b.h / 2 < R.caseBottom + .05 ? D / 2 + .1 : D / 2 + .027);   // (on the bottom shelf, out on the plinth, which stands in front of that shelf's edge) if (!R.q.still) { b.plate.position.applyMatrix4(Quake.M); b.plate.quaternion.copy(Quake.MQ); } else b.plate.quaternion.identity();
    } else {
      b.rest = null; b.tp = b.tpv = 0;
      b.plate.visible = false;
      if (b.state === 'loose' && b.body) {
        b.grp.position.copy(b.body.position); b.grp.quaternion.copy(b.body.quaternion);
        b.grp.scale.setScalar(lerp(b.grp.scale.x, 1, .2));
        const av = b.body.angularVelocity.length(), lv = b.body.velocity.length();
        if (b.body.sleepState !== CANNON.Body.SLEEPING) b.coverVel += clamp((av * .05 + lv * .02), 0, .6) * dt * 10;
      }
    }
    if (b.state !== 'opening') {
      if (b.coverVel > .002 || b.coverAng || b.backAng) { BM.stepFlaps(b, dt, R.time); R.moved = true; if (b.coverVel < .01 && b.coverAng > -.002 && b.backAng < .002) b.coverVel = b.coverAng = b.backAng = b.frontV = b.backV = 0; }
    }
    poseCovers(b);
    // with a chip on, the books that aren't in it stand back a little
    const dt1 = b.state === 'show' ? -.8 : b.state === 'held' && R.view === 'nook' ? -1.2 : R.group && !b.inG && b.state === 'shelf' ? 1 : 0;   // (and one you've taken out gets more light)
    b.dimK = b.dimK || 0;
    if (b.dimK !== dt1) { b.dimK += (dt1 - b.dimK) * (1 - Math.exp(-dt * 7)); if (Math.abs(b.dimK - dt1) < .01) b.dimK = dt1; R.moved = true; }
    const dc = 1 - DIM * b.dimK; if (Math.abs(b.coverMat.color.r - dc) > .001) { b.coverMat.color.setScalar(dc); b.plate.material.opacity = Math.min(1, 1 - .6 * b.dimK); }
  }
  tickShow(dt); tickOpen(now, dt);
  if (R.view === 'hoops' && R.hoop) { Hoop.hoopTick(R.hoop, dt, R.camera, hoopEvt); flicker(R.hoop.lights, R.time); }
  while (R.blows.length) { const b = R.blows.shift(); b.rack != null ? Rack.hit(R, R.desk, b.rack, b.f, b.y, RACKS, R.calm || deskBusy() || !!R.desk.job, b.tap) && !b.quiet && !Knock.knocked(R.desk) && R.cb.onDesk && R.cb.onDesk(!b.tap ? 'shook' : R.desk.racks[b.rack].loose > .5 ? 'wobbly' : 'tapped') : blow(b); }
  if (R.seen.desk || R.view === 'desk' || R.dash) { const D = ensureDesk(); Rack.tick(R, D, dt, RACKS); Desk.deskTick(D, dt, R.time); Things.follow(R, D.man.position, !Knock.knocked(D) && (!D.out || D.job) && D.man.position.y > -.55, Knock.lying(D)); }
  if (R.seen.nook && Nook.nookTick(R.nook, R.time, dt)) R.moved = true;
  if (R.pan) flicker(R.hallLights, R.time);
  if (R.seen.room) { flicker(R.flames, R.time); if (Case.tellTime(R.tops, R.time)) R.moved = true; }
  // dust hangs in the air round the camera, at the size of whichever part of the room you're in
  const u = R.dust.material.uniforms, o = R.mid; R.dust.position.copy(R.place[there] || O3); R.dust.scale.setScalar(o.s); R.dust.rotation.y = R.dustY; u.uS.value = o.s; u.uBox.value.copy(o.box); u.uTime.value = R.time; tmpV.copy(R.camera.position).sub(R.dust.position).divideScalar(o.s).applyAxisAngle(R.camera.up, -R.dustY); u.uOrigin.value.set(tmpV.x, tmpV.y - .3, FRONT_Z + 1.2); u.uFocus.value = R.dist * .55; u.uAlpha.value = (there === 'desk' ? 1 : .8) * (1 - R.dim * .7) * R.at.c;
  R.dimPlane.material.opacity = R.dim; R.dimPlane.position.copy(R.camera.position).add(new THREE.Vector3(0, 0, -((R.opening && R.opening.od) || R.dimD || 3) - .5).applyQuaternion(R.camera.quaternion)); R.dimPlane.quaternion.copy(R.camera.quaternion);
  R.canvas.style.opacity = String(1 - Math.max(R.fade, R.xf));
  R.renderer.render(R.scene, R.camera);
}

/* ---------------- public API ---------------- */
export function init(canvas, cb) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.45;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.debug.checkShaderErrors = false;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0d0704);
  scene.fog = new THREE.Fog(0x0d0704, 12, 30);
  const camera = new THREE.PerspectiveCamera(44, 1, .08, 160);
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, GRAV, 0) });
  world.allowSleep = true; world.broadphase = new CANNON.SAPBroadphase(world);
  const physMat = new CANNON.Material('m'); world.addContactMaterial(new CANNON.ContactMaterial(physMat, physMat, { friction: .45, restitution: .22 }));
  world.defaultContactMaterial.friction = .45; const paneMat = new CANNON.Material('pane'); world.addContactMaterial(new CANNON.ContactMaterial(physMat, paneMat, { friction: 0, restitution: .3 }));   // (you can't lean on the edge of the picture)
  R = { far: new Set(), canvas, renderer, scene, camera, world, physMat, paneMat, hitRack, cb: cb || {}, books: new Map(), order: [], cols: 3, rows: 0, caseBodies: [], knock: [], blows: [], struck, scroll: 0, scrollVel: 0, scrollMin: 0, scrollMax: 0,
    insetTop: 120, insetBot: 100, deskIn: [70, 240], fov: 44, hoopX: Hoop.HX, mode: 'library', view: 'room', w: Hall.only('room'), dt: 0, xf: 0, xfading: false, time: 0, active: false, dim: 0, fade: 0, dirty: true, settled: true };
  R.pace = pacer(frame); R.strain = strain(); canvas.addEventListener('pointerdown', () => { R.busyT = performance.now(); R.pace.poke(); }, { capture: true, passive: true });
  R.gov = governor(() => R.renderer.getPixelRatio(), v => { R.renderer.setPixelRatio(v); fitCamera(); }, Math.min(devicePixelRatio || 1, 1.4));
  R.tex = { wood: loadTex(cb.assetBase + 'wood.jpg'), woodBump: loadTex(cb.assetBase + 'wood_bump.jpg', false), edge: BM.edgeTex(), leather: BM.leatherTex(), paper: paperTex(), dot: softDotTex(), glow: glowTex() };
  Things.watch(R); R.bookVisual = bookVisual; R.poseCovers = poseCovers;
  // lights
  R.hemi = new THREE.HemisphereLight(0xffe2b8, 0x2a1408, .75); scene.add(R.hemi);
  const key = new THREE.DirectionalLight(0xffd59a, 3.2); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); const sc = key.shadow.camera; sc.left = -3; sc.right = 3; sc.top = 4; sc.bottom = -4; sc.near = 1; sc.far = 14;
  key.shadow.bias = -.0008; key.shadow.normalBias = .02; key.shadow.radius = 4;
  scene.add(key); scene.add(key.target); R.key = key;
  R.lampL = new THREE.PointLight(0xff9a40, 2.3, 5.5, 1.6); scene.add(R.lampL);
  R.lampR = new THREE.PointLight(0xff8a30, 1.7, 5, 1.6); scene.add(R.lampR);
  R.dust = makeDust(120); scene.add(R.dust);
  R.dimPlane = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ color: 0x080402, transparent: true, opacity: 0, depthWrite: false }));
  R.dimPlane.renderOrder = 5; scene.add(R.dimPlane);
  Quake.init(R, { D, P, wake, setLoose, build: rows => { buildCase(rows); updateScrollRange(); }, fit: fitCamera, ALL: Things.ALL, bump: (t, e, snd) => Things.bump(R, t, e, snd), tidyThings: () => { if (!R.keep) { if (R.carry || R.drag) letGo(); } if (R.allBack) Things.tidy(R); if (R.q.wreck) homeFromAfar(); }, busy: () => {   // (a slow roll doesn't count)
      if (R.drag || R.carry || Things.list(R).some(t => t.state === 'back') || [...R.books.values(), ...R.tops, ...Things.list(R)].some(b => b.body && (b.out || b.state === 'loose') && b.body.sleepState !== CANNON.Body.SLEEPING && b.body.velocity.length() > .5)) R.busyAt = R.time; return R.time - (R.busyAt ?? -9) < .8; },
    // (what's his and still on his counter doesn't count: he sees to that himself)
    away: () => Things.list(R).filter(t => t.state === 'loose' && !t.outside && !(t.area === 'desk' && Things.areaOf(t.grp.position) === 'desk')).length + [...R.books.values()].filter(b => b.state === 'loose' && !b.outside && !b.fallen && Things.areaOf(b.grp.position) !== 'room').length,
    drop: () => { letGo(); if (R.ptr) { clearTimeout(R.ptr.timer); R.ptr = null; } R.follow = null; R.scrollVel = 0; }, toppers: () => Case.toppers(TOP_Y), settled: () => { R.settled = true; emitOrder(); },
    shelve: (b, slot) => { placeOnShelf(b, slot); ensureRows(); relayoutShelf(); } });
  R.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  Hall.setup(R); reflections(R.renderer); buildCase(4);
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
  addEventListener('resize', () => setTimeout(fitCamera, 50));
  fitCamera();
}
export function setBooks(list, opts = {}) {
  if (!R) return;
  const ids = new Set(list.map(b => b.id));
  // the layout: a spot for every book, and with a chip on, which ones are in it (`group`) and where the others start (`rest`)
  R.key3 = opts.key; R.group = opts.group || null; R.groupEdit = !!opts.edit; R.rest = opts.rest || 0;
  for (const b of R.books.values()) b.inG = !!(R.group && R.group.has(b.id));
  if (Quake.wrecked(R)) { heapBooks(list, ids, opts); return; }
  if (opts.cols && opts.cols !== R.cols) { R.cols = opts.cols; R.rows = 0; }
  wake();
  for (const [id, b] of R.books) if (!ids.has(id)) { if (R.show && R.show.b === b) R.show = null; disposeBook(b); R.books.delete(id); }
  const loose = { ...(opts.loose || {}) };
  for (const info of list) {
    let b = R.books.get(info.id);
    if (b && (b.state === 'shelf' || b.state === 'loose') && b.info.id && dmgKey(b.info) !== dmgKey(info)) {
      // something has happened to this copy: make it again, in the same place
      if (b.state === 'loose' && !loose[info.id]) { const p = b.grp.position, q = b.grp.quaternion; loose[info.id] = [p.x, p.y, p.z, q.x, q.y, q.z, q.w]; }
      const slot = b.slot; if (R.closeup === b) R.closeup = null; if (R.follow && R.follow.b === b) R.follow = null;
      disposeBook(b); R.books.delete(info.id); b = null; R.reslot = R.reslot || {}; R.reslot[info.id] = slot;
      if (R.hoop) Hoop.dropReady(R.hoop);
    }
    if (!b) {
      b = makeBook(info); R.books.set(info.id, b);
      if (R.reslot && R.reslot[info.id] != null) { b.slot = R.reslot[info.id]; delete R.reslot[info.id]; }
      const L = loose[info.id];
      if (L) { b.grp.position.set(L[0], L[1], L[2]); b.grp.quaternion.set(L[3], L[4], L[5], L[6]); setLoose(b); }
    } else updateBookInfo(b, info);
  }
  // everything goes to its spot. The ones that have to move fly there, the chip's books first
  const saved = opts.slots || {}, show = R.firstLayout && R.active && R.view === 'room' && !R.calm, movers = [];
  for (const info of list) {
    const b = R.books.get(info.id), sv = saved[info.id]; b.inG = !!(R.group && R.group.has(b.id)); if (b.state === 'held') continue;
    const to = Number.isInteger(sv) && sv >= 0 ? sv : b.slot; if (show && b.state === 'shelf' && b.slot >= 0 && to !== b.slot && b.grp.position.lengthSq()) movers.push(b); b.slot = to;
  }
  for (const info of list) { const b = R.books.get(info.id); if (b.state === 'shelf' && b.slot < 0) b.slot = firstFree(occMap(b)); }
  movers.sort((a, b) => a.slot - b.slot).forEach((b, i) => { b.back = { p: b.grp.position.clone(), q: b.grp.quaternion.clone(), t: -i * Math.min(.09, 1.3 / movers.length), hush: i > 8 }; b.hp = b.hv = b.tv = b.zo = b.tw = 0; });
  for (const b of R.books.values()) if (b.state === 'shelf' && !b.body) makeBody(b, 'kin');
  const fresh = !R.rows || R.firstLayout !== true;
  ensureRows(); relayoutShelf(); fitCamera();
  if (fresh) { for (const b of R.books.values()) if (b.state === 'shelf') { b.grp.position.copy(b.target); } R.firstLayout = true; }
  for (const b of R.books.values()) if (b.state === 'shelf' && b.grp.position.lengthSq() === 0) b.grp.position.copy(b.target);
  leaveOut(); wake();
  if (opts.wreck && !R.relaid && list.length) { R.relaid = true; Quake.load(R, opts.wreck); }   // (it was down when the app was last closed)
}
// what was thrown out of the window is still out there: books that have just been made, ornaments, and the rooms' own things
function leaveOut() {
  if (!R.far.size) return; for (const b of R.books.values()) if (R.far.has('book:' + b.id) && !b.outside && (b.state === 'shelf' || b.state === 'loose')) Things.goOut(R, b, true);
  for (const o of [...R.tops, ...Things.list(R)]) if (!o.outside && R.far.has(Things.keyOf(o)) && !o.held && o.state !== 'held') { if (o.key) { if (o.grp.parent !== R.scene) R.scene.attach(o.grp); } Things.goOut(R, o, true); }
}
// It all comes back once there's nothing left to mend: in through the window it goes, and home
function bringIn() {
  if (!R.far.size || R.dash || R.opening || Quake.wrecked(R) || R.panes) return; const L = Things.list(R).filter(t => t.outside), at = Hall.world(R, 'nook', new THREE.Vector3(0, 1.9, -.3)); R.far.clear();
  for (const b of R.books.values()) if (b.outside) { b.outside = false; b.grp.visible = true; b.grp.position.copy(at); } for (const t of L) { t.outside = false; t.grp.visible = true; t.grp.position.copy(at); Things.sendHome(R, t); } for (const t of R.tops) if (t.outside) t.outside = false;
  R.keep = R.allBack = true; Quake.tidy(R); R.keep = R.allBack = false; R.cb.onFar && R.cb.onFar([]); wake(3000);
}
export function setFar(list) { if (R) { R.far = new Set(list || []); leaveOut(); } }
export const far = () => R ? [...R.far] : [];
// The bookcase is in pieces: whatever has changed changes on the pile, and new books land on top of it
function heapBooks(list, ids, opts) {
  const W = R.q.wreck; if (opts.cols && opts.cols !== R.cols) R.wantCols = opts.cols; wake();
  for (const [id, b] of R.books) if (!ids.has(id)) { if (R.show && R.show.b === b) R.show = null; W.hidden = W.hidden.filter(q => q !== b); disposeBook(b); R.books.delete(id); W.moved = true; }
  for (const info of list) {
    let b = R.books.get(info.id); const at = b && (b.state === 'loose' || W.hidden.includes(b)) && dmgKey(b.info) !== dmgKey(info) ? { p: b.grp.position.clone(), q: b.grp.quaternion.clone(), slot: b.slot, hid: W.hidden.includes(b) } : null;
    if (at) { if (R.hoop) Hoop.dropReady(R.hoop); W.hidden = W.hidden.filter(q => q !== b); disposeBook(b); R.books.delete(info.id); b = null; }
    if (!b) { b = makeBook(info); R.books.set(info.id, b); b.fallen = true; b.slot = at ? at.slot : -1; if (at) { b.grp.position.copy(at.p); b.grp.quaternion.copy(at.q); } else b.grp.position.set((Math.random() - .5) * R.caseW * .8, R.floorY + 5, 3 + Math.random() * 2); if (at && at.hid) { b.state = 'shelf'; b.grp.visible = b.plate.visible = false; W.hidden.push(b); } else { setLoose(b); b.fresh = .3; W.moved = true; } }
    else updateBookInfo(b, info);
    b.inG = !!(R.group && R.group.has(b.id)); if (opts.slots && opts.slots[b.id] >= 0) b.slot = opts.slots[b.id];
  }
  leaveOut();
}
// (what's lying at Home or on the Desk joins the pile, as there's no shelf to go back to)
function homeFromAfar() { for (const b of R.books.values()) if (b.state === 'loose' && !b.outside && Things.areaOf(b.grp.position) !== 'room') { b.outside = b.thru = false; b.grp.visible = true; b.fallen = true; b.grp.position.set((Math.random() - .5) * R.caseW * .8, R.floorY + 5 + Math.random() * 2, 3 + Math.random() * 2); setLoose(b); } }

/* ---------------- Cornelius puts things right ---------------- */
const DASH = { px: () => R.renderer.domElement.height, say: k => R.cb.onDash && R.cb.onDash(k), ready: () => { if (R.dash.area === 'nook') { if (R.panes) mendWindow(); return !Things.list(R).some(t => t.state === 'back'); } if (Quake.wrecked(R)) { if (R.q.wreck.phase === 'heap') Quake.fix(R); return false; } return true; },
  // (it's timed so that the last board, or the last pane, goes in as he finishes)
  begin: secs => { R.dash.left = Math.ceil(secs * 5); if (R.dash.area === 'room') Quake.fix(R, Math.max(.8, secs - .3)); else { Things.tidy(R); if (R.nook.win.count()) R.nook.win.ready(); } },
  knock: (x, y) => { const d = R.dash; if (d.area === 'nook') { const w = R.nook.win, n = w.count(); d.left = Math.max(1, d.left - 1); if (n) { w.heal(Math.max(1, Math.ceil(n / d.left)), x, y); R.cb.onThump && R.cb.onThump('glass', .25); wake(); } } } };
function mendWindow() { if (R.nook) R.nook.win.mend(); R.panes = null; R.cb.onPanes && R.cb.onPanes(null, 0); wake(); }
export function dash(area) {
  if (!R || R.dash) return Promise.resolve(false); ensureDesk(); if (R.desk.job) racksWhole(); if (R.carry || R.drag) letGo(); if (area === 'nook') ensureNook();
  if (R.calm) { if (area === 'room') Quake.restore(R); else { Things.tidy(R); if (R.panes) mendWindow(); } return Promise.resolve(true); } wake(9000); return new Promise(res => Dash.start(R, R.desk, area, res, area === 'nook' ? R.nook.win.middle() : 0));
}
// (you looked away before he was done, so it's just done)
export function finishDash() { const d = R && R.dash; if (!d) return; const f = d.done, area = d.area; Dash.stop(R); if (area === 'room') { if (Quake.wrecked(R)) Quake.restore(R); } else { Things.tidy(R); if (R.panes || R.nook.win.count()) mendWindow(); } f && f(false); }
export const wrecked = () => !!(R && Quake.wrecked(R));
export const broken = () => R && R.nook ? R.nook.win.count() : 0;
export function setPanes(s) { if (!R) return; R.panes = s; if (R.nook) R.nook.win.load(s); }
// Cornelius wants his hammer back. Says whether you had it
export function hammerBack() { const t = R && Things.list(R).find(t => t.kind === 'hammer'); if (!t || t.state === 'home' || t.outside) return false; if (R.carry && R.carry.ref === t) letGo(); Things.sendHome(R, t); return true; }
export const _fix = () => R && Quake.fix(R);
// a chip was pressed: whatever is lying about goes home, and the view goes up to the top shelf to meet it
export function gather() {
  if (!R || R.drag || R.opening) return; R.scrollTo = 0; R.scrollVel = 0; R.follow = null; wake(2500); if (R.q.wreck) { homeFromAfar(); return; }
  if ([...R.books.values()].some(b => b.state === 'loose') || Things.out(R) || R.tops.some(t => t.out || t.gone)) Quake.tidy(R); else emitOrder();
}
// how much of the screen the controls cover, for whichever view is on
export function setInsets(top, bot, hoop) { if (!R) return; if (R.mode === 'repair') R.deskIn = [top, bot]; else if (R.mode === 'hoops') R.insetHoop = hoop || 0; else if (R.mode === 'library') { R.insetTop = top; R.insetBot = bot; } fitCamera(); }
// turn to another part of the room (in `ms`)
export function setMode(m, instant, ms) {
  if (!R) return; if (R.mode !== m) R.panMs = ms; R.mode = m; R.pace.poke();
  if (instant) goTo(VIEW[m] || 'room'); if (m === 'hoops') ensureHoop();
}
export function where() { return R ? { view: R.view, w: { ...R.w }, pan: !!R.pan, seen: { ...R.seen }, warmed: !!R.warmed } : null; }
export function hoopSpot(dir) { if (R && R.hoop) { Hoop.setSpot(R.hoop, R.hoop.spot + dir); hoopEvt({ type: 'spot' }); } }
export function hoopReset() { if (R && R.hoop) { Hoop.resetGame(R.hoop); hoopEvt({ type: 'reset' }); } }
export function hoopState() { return R && R.hoop ? Hoop.hoopStats(R.hoop) : null; }
export function setHoopBest(v) { if (!R) return; R.hoopBest = v; if (R.hoop) R.hoop.best = Math.max(R.hoop.best, v); }
export function _shoot(vx, vy) { if (R && R.hoop) { Hoop.ensureReady(R.hoop); R.hoop.ready.position.copy(R.camera.position).add(new THREE.Vector3(0, -.34, -.85).applyQuaternion(R.camera.quaternion)); Hoop.shoot(R.hoop, vx, vy, hoopEvt); } }
export function setActive(on) {
  if (!R) return; R.active = on;
  if (on) wake(); if (on && !R.pace.on) { R.last = 0; R.pace.next(0); } else if (!on) R.pace.stop();
}
export function open(id) { return startOpen(id); }
export function afterOpen(id) { resetAfterOpen(id); }
export function bookRect(id) {
  const b = R && R.books.get(id); if (!b) return null;
  const v = b.grp.position.clone().project(R.camera); const r = R.canvas.getBoundingClientRect();
  return { x: (v.x + 1) / 2 * r.width + r.left, y: (1 - v.y) / 2 * r.height + r.top };
}
// put everything back
export function tidy() { if (R) { letGo(); Quake.tidy(R); } }
// The pillows, the lamp, what's on his desk: once moved they stay where they are, whichever tab you go to, until Cornelius is
// asked to tidy up (user, Dec 24). `untidy` says how many there are, and whether any of it is over at Home
export function untidy() { const L = R ? Things.list(R).filter(t => t.state === 'loose' && !t.outside) : []; const W = R && R.desk ? R.desk.racks.filter(k => k.ph === 'broken' && !R.desk.job).length : R && R.rackSave ? (R.rackSave.r || []).filter(Boolean).length : 0, own = t => t.rack && t.rack.ph === 'broken', N = L.filter(t => !own(t)); return { n: N.length, racks: W, soft: L.some(t => t.soft), home: N.some(t => t.area === 'nook' || (t.shelf ? Things.areaOf(t.grp.position) === 'nook' : Things.areaOf(t.grp.position) !== 'desk')) }; }
export function tidyUp() { if (R) { Things.tidy(R); wake(1500); } }
export function mess() { return R ? R.q.told : ''; }
export function scrollToTop() { if (R) { R.scroll = 0; R.scrollVel = 0; } }
export function stats() { return R ? { calls: R.renderer.info.render.calls, tris: R.renderer.info.render.triangles, books: R.books.size, rows: R.rows, scroll: R.scroll, scrollMax: R.scrollMax, order: R.order.slice(), states: [...R.books.values()].map(b => b.state) } : null; }
// the repair desk. `info` is a book like the ones given to setBooks (it doesn't have to be on the shelf)
const cantHelp = D => Knock.knocked(D) || Rack.falling(D) || !!D.job;
export function deskReady() { return !!(R && R.desk && R.view === 'desk' && !R.xf && !R.pan && !cantHelp(R.desk)); }
export const deskDown = () => !!(R && R.desk && cantHelp(R.desk));
/* ---- the shelves behind him (rack.js) ---- */
// `d` is what onRacks last said: which of them are in pieces, and where the pieces lie
export function setRacks(d) { if (!R) return; if (R.desk) { if (d) Rack.load(R, R.desk, d, RACKS); } else R.rackSave = d || null; }
export const deskMending = () => !!(R && R.desk && R.desk.job);
// He puts them back together, and everything else goes home meanwhile. True once he's done, false if you didn't stay to watch
export function mendRacks() {
  if (!R || !R.desk || R.desk.job || !Rack.broken(R.desk) || cantHelp(R.desk)) return Promise.resolve(false); letGo(); Things.tidy(R, t => R.calm || t.area !== 'desk'); wake(9000); if (R.calm) { Rack.whole(R, R.desk, RACKS); return Promise.resolve(true); }
  return new Promise(res => Rack.work(R, R.desk, res));
}
export function racksWhole() { if (!R) return; R.rackSave = null; if (R.desk) { letGo(); Rack.whole(R, R.desk, RACKS); wake(); } }
export function deskTemper(v) { if (R && R.desk) R.desk.temper = v; }
// the state he's in (repair.js works it out)
export function deskHurt(h) { if (!R) return; Knock.setHurt(ensureDesk(), h); wake(1500); }
export function deskBook(info, where) {
  if (!R) return; const D = ensureDesk(); if (!info) { Desk.setBook(D, null); return; }
  const b = makeBook(info), heap = !!(b.ash || b.ate), sc = heap ? .4 : .27, hold = new THREE.Group(); R.scene.remove(b.plate); hold.add(b.grp); b.grp.position.set(0, heap ? b.h / 2 * sc : 0, 0); b.grp.quaternion.identity(); b.grp.scale.setScalar(sc);
  if (b.heap) b.heap.rotation.set(0, 0, 0); if (b.scraps) b.scraps.rotation.set(0, 0, 0); poseCovers(b);
  D.onCover = heap ? null : (o, dt) => { const t = o * -2.35; if (Math.abs(b.coverAng - t) < .002) return; b.coverAng += (t - b.coverAng) * (1 - Math.exp(-dt * 11)); if (!o && b.coverAng > -.01) b.coverAng = 0; poseCovers(b); };
  Desk.setBook(D, hold, heap, () => { hold.remove(b.grp); disposeBook(b); }); Desk.moveBook(D, where || 'drop', where !== 'drop'); wake();
}
// a book you put on his counter goes back to its place on the shelf (he has his own copy to work on), and the rest is cleared away
export function deskTake(id) {
  if (!R) return; const b = R.books.get(id); if (b && b.state === 'loose' && !b.outside) { placeOnShelf(b, b.slot); relayoutShelf(); b.rest = null; b.grp.position.copy(b.target); b.grp.quaternion.identity(); }
  Things.tidy(R, t => Things.areaOf(t.grp.position) === 'desk');
  // (what's left of his shelves has nowhere to go yet: he sweeps it off the counter)
  for (const t of Things.list(R)) if (t.rack && t.state === 'loose' && t.body && !t.outside && Things.areaOf(t.grp.position) === 'desk') { const l = Things.local(R, 'desk', tmpV.copy(t.body.position)); if (l.y > 1 && l.z > -.05) { t.body.collisionFilterMask = Things.SPILT; t.body.wakeUp(); const v = RACKS.dir(new THREE.Vector3(Math.sign(l.x || 1) * .5, .7, 1.7)); t.body.velocity.set(v.x, v.y, v.z); } }
  for (const o of R.books.values()) if (o.state === 'loose' && Things.areaOf(o.grp.position) === 'desk') { const p = o.grp.position.clone(), q = o.grp.quaternion.clone(); placeOnShelf(o, o.slot); o.back = { p, q, t: 0, hush: true }; }
  for (const t of R.tops) if (t.out && !t.gone && !t.held && Things.areaOf(t.grp.position) === 'desk') { const p = t.grp.position.clone(); if (t.body) { R.world.removeBody(t.body); t.body = null; } Quake.setTop(R, t, t.x); t.back = { p, t: 0 }; }
  relayoutShelf(); emitOrder(); wake(1500);
}
export function deskMove(where) { if (R && R.desk) { Desk.moveBook(R.desk, where); wake(); } }
export function deskMood(m, sev) { if (R && R.desk && !R.desk.job) { Desk.setMood(R.desk, m, sev); wake(); } }
export function deskTalk(on) { if (R && R.desk) { R.desk.talk = on; wake(); } }
export function deskWork(on, hunt) { if (R && R.desk) { Desk.setWork(R.desk, on, hunt); wake(); } }
export function deskDuck() { if (R && R.desk) { Desk.duck(R.desk); wake(); } }
export function deskSparkle() { if (R && R.desk) { Desk.sparkle(R.desk); wake(); } }
export function debug() { return R; }
export const _things = () => Things.list(R).map(t => ({ kind: t.kind, area: t.area, state: t.state, at: Things.areaOf(t.grp.getWorldPosition(new THREE.Vector3())), p: t.grp.getWorldPosition(new THREE.Vector3()).toArray() }));
export function _screenOf(p) { const v = new THREE.Vector3(...p).project(R.camera), r = R.canvas.getBoundingClientRect(); return { x: (v.x + 1) / 2 * r.width + r.left, y: (1 - v.y) / 2 * r.height + r.top }; }
// test hook: throw a book as if flicked at (vx, vy) screen px/s
export function _throw(id, vx, vy) {
  const b = R.books.get(id); if (!b) return;
  R.drag = { b, goal: b.grp.position.clone(), insert: null, sx: 0, sy: 0, wasShelf: true, from: b.slot };
  b.state = 'held'; b.grp.position.z = HOLD_Z; makeBody(b, 'kin');
  endHold(200, 400, { vx, vy });
}
// test hook: pick up a book and drop it on shelf spot `slot`
export function _dropAt(id, slot) {
  const b = R.books.get(id); if (!b) return;
  const from = b.state === 'shelf' ? b.slot : -1;
  b.state = 'held'; R.drag = { b, goal: b.grp.position.clone(), insert: slot, plan: planDrop(slot, b, from), from, sx: 0, sy: 0, wasShelf: from >= 0 };
  endHold(200, 400, { vx: 0, vy: 0 });
}
export function _bookCloseup(id) { const b = R.books.get(id); R.closeup = b; }
// test hook: knock on the bookcase
export function _hit(p, x = (Math.random() - .5) * 2, heavy = false) { Quake.hit(R, x, R.camera.position.y, p, heavy); }
