// The park dog: a scruffy black Scottish terrier. Long low body with a fur skirt that nearly sweeps the grass,
// a long head with bushy eyebrows and a beard, prick ears, and a carrot tail that never stops.
// Everything here is the body and how it moves; what he decides to do lives in fireside.js.
// He faces +z in his own frame; his mouth is an anchor that things he carries hang from.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function angDiff(a, b) { let d = b - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d; }

// wiry black coat: near-black with grizzled grey hairs running along the body
function furTex() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rng(12);
  g.fillStyle = '#111113'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) {
    const x = r() * N, y = r() * N, l = 6 + r() * 16, a = PI / 2 + (r() - .5) * .9, k = r();
    g.strokeStyle = k < .7 ? `rgba(0,0,0,${.4 + r() * .5})` : `rgba(${70 + r() * 50 | 0},${72 + r() * 50 | 0},${80 + r() * 55 | 0},${.25 + r() * .35})`;
    g.lineWidth = .7 + r() * 1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + (r() - .5) * 4, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
// a rounded, boxy, shaggy lump: a sphere pushed out toward a box shape, with tufts in its surface
function lump(sx, sy, sz, e = .65, shag = .07, seed = 1, det = 3) {
  let g = new THREE.IcosahedronGeometry(1, det); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g);
  const p = g.attributes.position, s = seed * 1.71;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const bx = Math.sign(x) * Math.pow(Math.abs(x), e), by = Math.sign(y) * Math.pow(Math.abs(y), e), bz = Math.sign(z) * Math.pow(Math.abs(z), e), L = Math.hypot(bx, by, bz) || 1;
    const n = 1 + shag * (Math.sin(x * 17 + s) * Math.sin(y * 13 - s) * Math.sin(z * 19 + s * 2) + .5 * Math.sin(x * 41 + z * 37 + s));
    p.setXYZ(i, bx / L * sx * n, by / L * sy * n, bz / L * sz * n);
  }
  const uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = Math.atan2(p.getX(i), p.getZ(i)) / (2 * PI) + .5; uv[i * 2 + 1] = p.getY(i) / sy * .5 + .5; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
// a hanging fringe of long hair: an open tube, ragged along its bottom edge
function fringe(rTop, rBot, h, seg, jag, seed) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 3, true), p = g.attributes.position, r = rng(seed), cut = new Map();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), k = (h / 2 - y) / h; if (k < .02) continue;
    const key = Math.round(Math.atan2(p.getX(i), p.getZ(i)) * 100); if (!cut.has(key)) cut.set(key, r() * r());
    p.setY(i, y - k * k * jag * (cut.get(key) - .25) * h);
    // hair hangs in clumps, pinched in a little at the tips
    if (k > .9) { p.setX(i, p.getX(i) * (.96 + .04 * Math.sin(key))); p.setZ(i, p.getZ(i) * (.96 + .04 * Math.cos(key * 1.3))); }
  }
  g.computeVertexNormals(); return g;
}

export function buildDog(scene) {
  const fur = furTex(); fur.repeat.set(2, 2);
  const coat = new THREE.MeshPhysicalMaterial({ map: fur, color: 0x4a4a50, roughness: .74, sheen: .45, sheenColor: new THREE.Color(0x6a7280), sheenRoughness: .55 });
  const coat2 = coat.clone(); coat2.side = THREE.DoubleSide;
  const shiny = new THREE.MeshPhysicalMaterial({ color: 0x050505, roughness: .18, clearcoat: 1, clearcoatRoughness: .1 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xd8606a, roughness: .35 });
  const pad = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: .7 });

  const root = new THREE.Group(); scene.add(root);
  const torso = new THREE.Group(); root.add(torso);
  // the barrel of the body, the skirt hanging off it, a shaggy bib on the chest
  const barrel = new THREE.Mesh(lump(.072, .075, .19, .6, .06, 3), coat); torso.add(barrel);
  const skirt = new THREE.Mesh(fringe(1, 1.1, 1, 56, .5, 5), coat2); skirt.scale.set(.07, .085, .175); skirt.position.y = -.055; torso.add(skirt);
  const bib = new THREE.Mesh(fringe(.045, .052, .07, 16, .7, 9), coat2); bib.position.set(0, -.04, .135); bib.rotation.x = .25; torso.add(bib);
  const rump = new THREE.Mesh(lump(.066, .07, .06, .7, .08, 7), coat); rump.position.set(0, .012, -.16); torso.add(rump);

  // legs: short and sturdy, mostly hidden under the skirt
  const legG = new THREE.CylinderGeometry(.021, .018, .12, 8); legG.translate(0, -.06, 0);
  const pawG = new THREE.SphereGeometry(1, 10, 6);
  const legs = [[.042, .11, 1], [-.042, .11, 1], [.042, -.125, 0], [-.042, -.125, 0]].map(([x, z, front], i) => {
    const g = new THREE.Group(); g.position.set(x, -.03, z); torso.add(g);
    const leg = new THREE.Mesh(legG, coat); g.add(leg);
    const fuzz = new THREE.Mesh(fringe(.026, .03, .07, 10, .5, 20 + i), coat2); fuzz.position.y = -.05; g.add(fuzz);
    const paw = new THREE.Mesh(pawG, pad); paw.scale.set(.024, .014, .031); paw.position.set(0, -.124, .008); g.add(paw);
    return { g, front: !!front, side: x > 0 ? 1 : -1, i, base: new THREE.Vector3(x, -.03, z) };
  });

  // neck and head
  const neck = new THREE.Group(); neck.position.set(0, .03, .16); torso.add(neck);
  const neckM = new THREE.Mesh(lump(.05, .06, .055, .7, .08, 11), coat); neckM.position.set(0, .03, .015); neckM.rotation.x = -.5; neck.add(neckM);
  const head = new THREE.Group(); head.position.set(0, .062, .06); neck.add(head);
  const skull = new THREE.Mesh(lump(.044, .044, .056, .55, .05, 13), coat); head.add(skull);
  const muzzle = new THREE.Mesh(lump(.03, .029, .055, .55, .05, 15), coat); muzzle.position.set(0, -.012, .068); head.add(muzzle);
  const beard = new THREE.Mesh(fringe(.032, .022, .07, 14, .8, 17), coat2); beard.position.set(0, -.058, .075); beard.scale.set(1, 1, .85); head.add(beard);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.0135, 12, 8), shiny); nose.scale.set(1.15, .85, .9); nose.position.set(0, -.002, .122); head.add(nose);
  const eyes = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(.0072, 10, 8), shiny); e.position.set(s * .02, .016, .047); head.add(e); return e; });
  // the famous eyebrows: shaggy tufts jutting out over the eyes
  const brows = [-1, 1].map(s => { const b = new THREE.Mesh(lump(.016, .006, .026, .6, .3, 19 + s), coat); b.position.set(s * .018, .026, .06); b.rotation.set(-.5, s * .25, s * .15); head.add(b); return b; });
  // prick ears, pointing up
  const earG = new THREE.ConeGeometry(.021, .046, 4); earG.translate(0, .023, 0);
  const ears = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .026, .036, -.014); head.add(g); const e = new THREE.Mesh(earG, coat); e.scale.set(1, 1, .45); e.rotation.y = PI / 4; g.add(e); g.userData.s = s; return g; });
  // lower jaw (opens to grab and chew) with a tongue for panting
  const jaw = new THREE.Group(); jaw.position.set(0, -.034, .03); head.add(jaw);
  const jawM = new THREE.Mesh(lump(.024, .011, .045, .6, .04, 23), coat); jawM.position.set(0, -.004, .04); jaw.add(jawM);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6), pink); tongue.scale.set(.012, .003, .026); tongue.position.set(0, .004, .06); jaw.add(tongue);
  // where things he carries are held: between the jaws, just behind the nose
  const mouth = new THREE.Object3D(); mouth.position.set(0, -.04, .095); head.add(mouth);
  // tail: a stiff carrot, carried up
  const tail = new THREE.Group(); tail.position.set(0, .05, -.19); torso.add(tail);
  const tailG = new THREE.ConeGeometry(.02, .1, 8); tailG.translate(0, .05, 0);
  const tailM = new THREE.Mesh(tailG, coat); tail.add(tailM);
  const tailFuzz = new THREE.Mesh(fringe(.02, .024, .06, 8, .5, 29), coat2); tailFuzz.position.y = .03; tailFuzz.rotation.x = PI; tail.add(tailFuzz);

  const D = {
    root, torso, neck, head, jaw, tongue, tail, ears, legs, mouth, brows,
    pos: new THREE.Vector3(1.4, 0, -5), yaw: PI, speed: 0, gait: 0,
    sitK: 0, lieK: 0, begK: 0, hy: 0, hp: 0, hr: 0, jawK: 0, tongueK: 0, earK: 0, wagK: .3, twitch: 0, shakeK: 0, gnawK: 0, chompAt: 0,
    onStep: null, onChomp: null,
  };
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();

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
          tmp2.set(D.pos.x - o.x, 0, D.pos.z - o.z); const d = tmp2.length() - o.r;
          if (d < .7) { tmp2.normalize(); const side = new THREE.Vector3(-tmp.z, 0, tmp.x); const s = Math.sign(side.dot(tmp2)) || 1; tmp.addScaledVector(side, s * (.7 - d) * 2.2).addScaledVector(tmp2, Math.max(0, .25 - d) * 4); }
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
    if (D.sitK > .4 || D.lieK > .4 || D.begK > .3) want = 0; // gets up first
    D.speed = damp(D.speed, want, want > D.speed ? 5 : 7, dt);
    D.pos.x += Math.sin(D.yaw) * D.speed * dt; D.pos.z += Math.cos(D.yaw) * D.speed * dt;
    for (const o of ctl.obst || []) { tmp2.set(D.pos.x - o.x, 0, D.pos.z - o.z); const d = tmp2.length(); if (d < o.r * .8) { tmp2.multiplyScalar((o.r * .8 - d) / Math.max(d, .001)); D.pos.add(tmp2); } }
    if (ctl.bounds) { const B = ctl.bounds; D.pos.x = clamp(D.pos.x, B.x0, B.x1); D.pos.z = clamp(D.pos.z, B.z0, B.z1); }

    // --- posture ---
    const pose = D.speed > .08 || want > .02 ? 'stand' : (ctl.pose || 'stand');
    D.sitK = damp(D.sitK, pose === 'sit' ? 1 : 0, 6, dt); D.lieK = damp(D.lieK, pose === 'lie' ? 1 : 0, pose === 'lie' ? 3.5 : 7, dt); D.begK = damp(D.begK, pose === 'beg' ? 1 : 0, 5, dt);
    const sk = D.sitK, lk = D.lieK, bk = D.begK, run = clamp(D.speed / 3, 0, 1);
    // trot: diagonal pairs together; a run turns into a bounding gallop
    D.gait += dt * (D.speed * 15 + (D.turning ? 7 : 0)); const ph = D.gait;
    const stride = clamp(D.speed * .55, 0, .8) + (D.turning ? .25 : 0);
    const bob = Math.abs(Math.sin(ph)) * clamp(D.speed * .012, 0, .02);
    const breathe = Math.sin(t * (ctl.act === 'pant' ? 13 : 3.2)) * (ctl.act === 'pant' ? .0035 : .0015);
    let ty = .165 + bob + breathe, tz = 0, pitch = -run * .06 * Math.sin(ph * 2);
    ty = lerp(ty, .135, sk); tz = lerp(tz, -.03, sk); pitch = lerp(pitch, -.45, sk);
    ty = lerp(ty, .09, lk); pitch = lerp(pitch, 0, lk);
    ty = lerp(ty, .17, bk); tz = lerp(tz, -.06, bk); pitch = lerp(pitch, -1.12, bk);
    torso.position.set(0, ty, tz); torso.rotation.x = pitch;
    // body twists against the head when he shakes something
    torso.rotation.y = -Math.sin(t * 38) * .12 * D.shakeK;
    for (const L of legs) {
      const off = L.front ? 0 : PI, opp = L.side > 0 ? 0 : PI, gallop = L.front ? 0 : .6;
      const swing = Math.sin(ph + (run > .6 ? gallop : off + opp)) * stride;
      let rx = swing - pitch, rz = 0, sy = 1;
      if (L.front) { rx = lerp(rx, -pitch, sk); sy = lerp(1, 1.22, sk); rx = lerp(rx, -1.45, lk); rx = lerp(rx, -.55, bk); }
      else { rx = lerp(rx, -1.25, sk); rx = lerp(rx, -.9, lk); rz = lerp(0, L.side * .9, lk); rx = lerp(rx, -.3 - pitch * .2, bk); }
      L.g.rotation.set(rx, 0, rz); L.g.scale.y = sy;
    }

    // --- head, jaw, ears, tail ---
    let hy = 0, hp = 0, hr = 0, jawT = .02, tongueT = 0, earT = 0;
    if (ctl.face) {
      root.updateMatrixWorld(); tmp.copy(ctl.face); neck.parent.worldToLocal(tmp); tmp.sub(neck.position);
      hy = clamp(Math.atan2(tmp.x, tmp.z), -1.1, 1.1); hp = clamp(-Math.atan2(tmp.y - .08, Math.hypot(tmp.x, tmp.z)), -.5, .9);
    }
    const act = ctl.act;
    if (act === 'sniff') { hp = .95 + Math.sin(t * 17) * .05; hy += Math.sin(t * 1.3) * .3; }
    if (act === 'grab') { hp = 1.05; jawT = .45; }
    if (act === 'carry') { hp = -.12 + Math.sin(ph) * .04; jawT = .16; }
    if (act === 'pant') { jawT = .26 + Math.sin(t * 13) * .05; tongueT = 1; }
    if (act === 'perk') { earT = 1; hr = .28 * Math.sin(t * 1.5 + .4); }
    if (act === 'lick') { jawT = .14; tongueT = Math.sin(t * 9) > 0 ? 1.2 : .2; }
    if (act === 'gnaw') { hp = .62; hr = .5; hy = .3; jawT = Math.sin(t * 8.5) > -.1 ? .32 : .02; }
    if (act === 'present') { jawT = .14; hp = lerp(-.25, .25, bk); }
    if (act === 'gulp') { hp = -.35 + Math.sin(t * 7) * .15; jawT = Math.sin(t * 7) > 0 ? .3 : 0; }
    D.shakeK = damp(D.shakeK, act === 'shake' ? 1 : 0, 9, dt); D.gnawK = damp(D.gnawK, act === 'gnaw' ? 1 : 0, 6, dt);
    if (D.shakeK > .01) { hp = lerp(hp, .3, D.shakeK); jawT = lerp(jawT, .16, D.shakeK); }
    D.hy = damp(D.hy, hy, 7, dt); D.hp = damp(D.hp, hp, 7, dt); D.hr = damp(D.hr, hr, 6, dt);
    neck.rotation.set(D.hp * .45, D.hy * .4, 0);
    head.rotation.set(D.hp * .6, D.hy * .6 + Math.sin(t * 40) * .72 * D.shakeK, D.hr + Math.sin(t * 40 + 1.1) * .3 * D.shakeK);
    // chewing tugs the head back each time the jaws close
    if (D.gnawK > .1) neck.position.z = .15 - (Math.sin(t * 8.5) > -.1 ? 0 : .012) * D.gnawK; else neck.position.z = .15;
    const wasOpen = D.jawK > .2; D.jawK = damp(D.jawK, jawT, 22, dt); jaw.rotation.x = D.jawK;
    if (wasOpen && D.jawK <= .2 && (act === 'gnaw') && D.onChomp) D.onChomp();
    D.tongueK = damp(D.tongueK, tongueT, 10, dt); D.tongue.visible = D.tongueK > .05;
    D.tongue.position.set(0, .004 - D.tongueK * .006, .05 + D.tongueK * .03); D.tongue.rotation.x = D.tongueK * .5;
    D.earK = damp(D.earK, earT - D.shakeK * .8, 8, dt);
    D.twitch -= dt; if (D.twitch < -3 - Math.random() * 4) D.twitch = .25;
    for (const e of ears) e.rotation.set(-.12 - D.earK * .12 + (D.twitch > 0 && e.userData.s > 0 ? Math.sin(t * 50) * .25 : 0), 0, e.userData.s * (.18 - D.earK * .12));
    D.wagK = damp(D.wagK, ctl.wag == null ? .3 : ctl.wag, 3, dt);
    const wf = 7 + D.wagK * 11, wa = .12 + D.wagK * .5;
    tail.rotation.set(-.3 + lk * .9 + sk * .5, 0, Math.sin(t * wf) * wa);

    root.position.copy(D.pos); root.rotation.y = D.yaw;
    if (D.speed > .3 && D.onStep && Math.floor(ph / PI) !== D.lastStep) { D.lastStep = Math.floor(ph / PI); D.onStep(D.speed); }
  };
  D.mouthPose = (p, q) => { root.updateMatrixWorld(true); mouth.getWorldPosition(p); mouth.getWorldQuaternion(q); };
  D.headPos = p => { head.getWorldPosition(p); return p; };
  root.position.copy(D.pos); root.rotation.y = D.yaw;
  return D;
}
