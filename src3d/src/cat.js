// The cat on the window seat: a ginger tabby who mostly sleeps. Stroke her and she purrs and pushes into your finger. Bump the
// window and she glares at you. Drop a ball of paper near her and she pounces on it. Leave your book on the sill and she'll
// push it off, slowly, looking at you the whole time. She's built here and decides for herself; fireside.js tells her what's going on.
// Her own coordinates: +z is where she's facing, y is up from what she's lying on.
import * as THREE from 'three';
import { sculpt } from './sculpt.js';
import { limb, mergeAll } from './foliage.js';
import { YD } from './yard.js';

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), angTo = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
const GINGER = [.60, .235, .055], DARK = [.33, .095, .016], CREAM = [.80, .66, .48], mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const LEGUP = .088;   // how much higher she is standing than lying down

export function buildCat(parent, std, hooks) {
  const root = new THREE.Group(), rig = new THREE.Group(); parent.add(root); root.add(rig);
  const fur = std({ vertexColors: true, roughness: .95, envMapIntensity: .15 }), sfx = (...a) => hooks.sfx && hooks.sfx(...a);
  /* ---------- her body ---------- */
  const stripes = (x, y, z, ny) => { const k = Math.sin(z * 118 + Math.abs(x) * 34 + Math.sin(x * 60) * .5), b = sm(.25, .75, k) * sm(-.35, .25, ny), spine = Math.exp(-x * x * 9000) * sm(.3, .8, ny); return Math.max(b * .85, spine * .8); };
  const bodyG = sculpt([['e', 0, .078, -.005, .079, .07, .118], ['e', .045, .062, -.07, .05, .06, .062], ['e', -.045, .062, -.07, .05, .06, .062], ['e', 0, .082, .085, .056, .063, .052], ['e', .036, .06, .07, .032, .046, .04], ['e', -.036, .06, .07, .032, .046, .04]], { k: .035, cell: .0055, rough: .0011, paint: (x, y, z, nx, ny, nz) => { const c = mix(GINGER, DARK, stripes(x, y, z, ny)), under = Math.max(sm(.035, .012, y), sm(.1, .135, z) * sm(.11, .06, y)); return mix(c, CREAM, under * .9); } });
  const body = new THREE.Mesh(bodyG, fur); rig.add(body);
  /* ---------- her head ---------- */
  const head = new THREE.Group(); rig.add(head);
  const headG = sculpt([['e', 0, .002, -.002, .052, .045, .045], ['e', .027, -.013, .016, .026, .021, .024], ['e', -.027, -.013, .016, .026, .021, .024], ['e', .0105, -.0165, .0425, .0145, .0115, .0125, { k: .009 }], ['e', -.0105, -.0165, .0425, .0145, .0115, .0125, { k: .009 }], ['e', 0, -.0285, .034, .0125, .008, .012, { k: .007 }], ['e', 0, .0, .041, .0095, .013, .0115]], { k: .016, cell: .0028, rough: .0005, paint: (x, y, z, nx, ny) => {
    const m = Math.max(0, Math.sin(Math.abs(x) * 330 + 1.4)) * sm(.01, .024, y) * sm(-.045, .0, z), cheek = Math.max(0, Math.sin(y * 260 + Math.abs(x) * 90)) * sm(.03, .044, Math.abs(x)) * sm(.02, -.01, z); let c = mix(GINGER, DARK, Math.max(m, cheek * .9) * .85);
    return mix(c, CREAM, Math.max(sm(.0, -.012, y) * sm(.028, .042, z) * sm(.03, .02, Math.abs(x)), sm(-.02, -.032, y)) * .95); } });
  head.add(new THREE.Mesh(headG, fur));
  const ears = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .031, .03, -.006); const mk = (w, h, d, hex, z) => { const g = new THREE.ConeGeometry(w, h, 14, 4, false); g.translate(0, h / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getY(i) / h; p.setXYZ(i, p.getX(i) * (1 + .25 * Math.sin(k * PI)), p.getY(i), p.getZ(i) * d + z + .004 * Math.sin(k * PI)); } g.computeVertexNormals(); const n = p.count, c = new Float32Array(n * 3), k = new THREE.Color(hex); for (let i = 0; i < n; i++) c.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }; e.add(new THREE.Mesh(mergeAll([mk(.022, .045, .4, 0xc0691f, 0), mk(.0145, .033, .2, 0xd98f7c, .0068)]), fur)); head.add(e); return e; });
  const eyeM = new THREE.MeshStandardMaterial({ roughness: .12, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 4, 32, 32, 32); q.addColorStop(0, '#e6e07a'); q.addColorStop(.6, '#9db23e'); q.addColorStop(1, '#3f4a1a'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); g.fillStyle = '#0c0a08'; g.beginPath(); g.ellipse(32, 32, 7.5, 21, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(39, 21, 4.5, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() });
  const eyes = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .0205, .0055, .0375); e.rotation.y = s * .36; const g = new THREE.SphereGeometry(.0112, 18, 12, 0, PI, 0, PI), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / .0224 + .5, p.getY(i) / .0224 + .5); const ball = new THREE.Mesh(g, eyeM); ball.scale.z = .55; e.add(ball); const ln = new THREE.TorusGeometry(.0105, .0014, 5, 14, PI * .8); ln.rotateZ(PI + PI * .1); ln.scale(1, .5, 1); ln.translate(0, .0025, .0052); const shut = new THREE.Mesh(ln, new THREE.MeshBasicMaterial({ color: 0x2a1008 })); e.add(shut); head.add(e); return { e, ball, shut }; });
  { const g = [], tint = (q, h) => { const k = new THREE.Color(h), n = q.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set([k.r, k.g, k.b], i * 3); q.setAttribute('color', new THREE.BufferAttribute(c, 3)); return q; }; const no = new THREE.SphereGeometry(.0058, 12, 8); no.scale(1.3, .85, .7); g.push(tint(no.translate(0, -.0068, .0545), 0xb04f42)); for (const s of [-1, 1]) { const t = new THREE.TorusGeometry(.0062, .0009, 4, 10, PI * .9); t.rotateZ(PI); g.push(tint(t.translate(s * .0062, -.0175, .0553), 0x3a160c)); for (const [y, r] of [[-.009, .12], [-.0135, 0], [-.018, -.14]]) { const w = new THREE.CylinderGeometry(.00022, .0005, .05, 4); w.rotateZ(-s * PI / 2 + s * r); g.push(tint(w.translate(s * .039, y + r * .025, .042), 0xf8f0e0)); } } head.add(new THREE.Mesh(mergeAll(g), std({ vertexColors: true, roughness: .5 }))); }
  /* ---------- legs and tail ---------- */
  const legG = (() => { const g = limb([V3(0, .012, 0), V3(0, -.03, .003), V3(0, -.07, 0), V3(0, -.1, 0)], .021, .0135, 8, 10), p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const y = p.getY(i); c.set(mix(mix(GINGER, DARK, sm(.3, .8, Math.sin(y * 330)) * .7), CREAM, sm(-.075, -.09, y)), i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; })();
  const pawG = (() => { const g = new THREE.SphereGeometry(.0165, 14, 10), p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setXYZ(i, x, p.getY(i) * .74, z * 1.3 + .005 + (z > 0 ? .0016 * Math.cos(x * 420) : 0)); c.set(CREAM, i * 3); } g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; })();
  const legs = [[-.034, .08, 1], [.034, .08, 1], [-.05, -.085, 0], [.05, -.085, 0]].map(([x, z, f]) => { const g = new THREE.Group(), m = new THREE.Mesh(legG, fur), p = new THREE.Mesh(pawG, fur); g.add(m, p); rig.add(g); return { g, m, p, x, z, f, a: 0, l: 0 }; });
  const TN = 16, TS = 8, tp = new Float32Array((TN + 1) * (TS + 1) * 3), tc = new Float32Array(tp.length), tailG = new THREE.BufferGeometry(); { const I = []; for (let i = 0; i < TN; i++) for (let j = 0; j < TS; j++) { const a = i * (TS + 1) + j, b = a + TS + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } tailG.setIndex(I); for (let i = 0; i <= TN; i++) for (let j = 0; j <= TS; j++) tc.set(mix(GINGER, i > TN - 3 ? CREAM : DARK, i > TN - 3 ? .9 : (i % 3 === 1 ? .8 : 0)), (i * (TS + 1) + j) * 3); tailG.setAttribute('position', new THREE.BufferAttribute(tp, 3)); tailG.setAttribute('color', new THREE.BufferAttribute(tc, 3)); tailG.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(tp.length), 3)); }
  const tail = new THREE.Mesh(tailG, fur); tail.frustumCulled = false; rig.add(tail);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(.44, .5).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x20160c, transparent: true, depthWrite: false, opacity: .5, alphaMap: (() => { const N = 64, d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = Math.hypot(x - 31.5, y - 31.5) / 32, v = 255 * Math.pow(Math.max(0, 1 - q), 1.4); d.set([v, v, v, 255], (y * N + x) * 4); } const t = new THREE.DataTexture(d, N, N); t.needsUpdate = true; return t; })() })); shadow.renderOrder = 1; parent.add(shadow);

  /* ---------- how she's sitting, as numbers that ease toward where they should be ---------- */
  const P = { up: 0, hh: 0, yaw: 0, pitch: 0, roll: 0, eye: 0, ear: 1, curl: 1, tip: 0, lean: 0, crouch: 0, bat: 0, knead: 0 }, G = { ...P };
  const A = { mode: 'nap', t: 0, next: 9, pos: V3(0, 0, 0), yaw: 0, hop: null, joy: 0, rub: 0, idle: 9, purr: 0, seed: 2, look: null, gait: 0 };
  const HOME = V3(YD.cat.x, YD.pillow - .006, YD.cat.z), HYAW = -.5; A.pos.copy(HOME); A.yaw = HYAW;
  const floorAt = (x, z) => Math.hypot(x - HOME.x, z - HOME.z) < .11 ? HOME.y : z < YD.win.z + .22 ? YD.sill : YD.seat + .04;
  const go = (m, o = {}) => { A.mode = m; A.t = 0; Object.assign(A, o); };
  function hopTo(x, z, yaw, dur = .42, arc = .09) { A.hop = { a: A.pos.clone(), b: V3(x, floorAt(x, z), z), y0: A.yaw, y1: A.yaw + angTo(A.yaw, yaw == null ? Math.atan2(x - A.pos.x, z - A.pos.z) : yaw), t: 0, d: dur, arc }; sfx('paws', .5); }
  const home = () => { if (A.pos.distanceTo(HOME) > .03) { hopTo(HOME.x, HOME.z, HYAW, .5, .12); go('home'); } else { A.yaw = HYAW; go('nap', { next: 10 + Math.random() * 20 }); } };
  // the head's way of looking at something: how far to turn and tip it
  const _v = V3(0, 0, 0), _h = V3(0, 0, 0), _c = V3(0, 0, 0);
  function lookAt(p) { head.getWorldPosition(_h); _v.copy(p).sub(_h); const y = angTo(A.yaw, Math.atan2(_v.x, _v.z)); G.yaw = clamp(y, -1.5, 1.5); G.pitch = clamp(-Math.atan2(_v.y, Math.hypot(_v.x, _v.z)), -.9, .9); }

  const cat = {
    root, A, P,
    busy: () => A.mode !== 'nap' || !!A.hop || Math.abs(P.up) > .02,
    mode: () => A.mode,
    headPos: (o = V3(0, 0, 0)) => head.getWorldPosition(o),
    // is a finger on her? Her head counts first
    hit(ray, slack = .02) { head.getWorldPosition(_h); if (ray.distanceSqToPoint(_h) < (.052 + slack) ** 2) return 'head'; body.getWorldPosition(_c); _c.y += .075; return ray.distanceSqToPoint(_c) < (.115 + slack) ** 2 ? 'body' : null; },
    // stroked: how far the finger moved, which way, and where it was compared with the middle of her head (-1 to 1)
    stroke(d, at, where) { if (A.mode === 'play' || A.mode === 'sill' || A.hop) return; if (A.mode !== 'pet') { go('pet'); A.joy = Math.max(A.joy, .1); sfx('mrrp', .5); } A.rub = Math.min(1, A.rub + d / 70); A.at = clamp(at, -1, 1); A.idle = 0; A.where = where; },
    glare(why) { if (A.mode === 'play' || A.mode === 'sill') return; if (A.pos.distanceTo(HOME) > .05) return; go('glare', { jump: why === 'bang' ? 1 : .5, dur: 3.4 }); if (Math.random() < .6) setTimeout(() => sfx('meow', .6), 260); },
    play(b) { if (A.mode === 'play' || A.mode === 'sill' || A.hop) return false; go('play', { ball: b, step: 'spot', n: 0, max: 3 + (Math.random() * 3 | 0) }); sfx('mrrp', .4); return true; },
    playing: () => A.mode === 'play' ? A.ball : null,
    // your book's on the sill. book: where it is now; she moves it with hooks.push
    sill(at) { if (A.mode === 'sill') return; go('sill', { book: at, step: 'wait', n: 0 }); },
    leaveIt() { if (A.mode === 'sill') { A.hop = null; home(); } },
    reset() { A.hop = null; A.pos.copy(HOME); A.yaw = HYAW; A.joy = A.rub = 0; A.ball = null; go('nap', { next: 12 + Math.random() * 20 }); Object.assign(P, { up: 0, hh: 0, yaw: 0, pitch: 0, roll: 0, eye: 0, ear: 1, curl: 1, tip: 0, lean: 0, crouch: 0, bat: 0, knead: 0 }); cat.update(.001, 0, { viewer: V3(0, .9, 0) }); },
    update(dt, t, o) {
      A.t += dt; A.rub = Math.max(0, A.rub - dt * .8); A.idle += dt;
      Object.assign(G, { up: 0, hh: 0, yaw: -.35, pitch: .25, roll: .12, eye: 0, ear: .8, curl: 1, tip: .15, lean: 0, crouch: 0, bat: 0, knead: 0 });
      if (A.mode === 'nap' && !A.hop && A.pos.distanceTo(HOME) > .05) home();
      if (A.mode === 'nap') { // asleep, chin on her paws. Now and then an ear flicks, or she looks up at the leaves for a bit
        const fl = Math.sin(t * .37 + 1) > .985 ? 1 : 0; G.ear = .8 - fl * .9; A.next -= dt; if (A.next < 0) go('watch', { dur: 5 + Math.random() * 7 });
      } else if (A.mode === 'watch') { G.hh = .85; G.roll = 0; G.eye = .62; G.ear = 1; G.tip = .5; _c.set(Math.sin(t * .31) * 2.2, .9 + Math.sin(t * .53) * .5, -6); lookAt(_c); G.yaw = clamp(G.yaw, -1.5, 1.5); if (Math.sin(t * 1.1) > .97) G.eye = 0; if (A.t > A.dur) go('nap', { next: 24 + Math.random() * 40 }); }
      else if (A.mode === 'pet') {
        const on = A.rub > .1; A.joy = clamp(A.joy + (on ? dt * .2 : -dt * .05), 0, 1); G.hh = .8 + .2 * A.joy; G.eye = on ? .0 : .4; G.ear = on ? .35 : .9; G.curl = .6; G.tip = .4; lookAt(o.viewer); G.yaw += on ? (A.at || 0) * .45 : 0; G.pitch = on ? -.28 - .1 * Math.sin(t * 3) : G.pitch * .4; G.roll = on ? -(A.at || 0) * .5 + .14 * Math.sin(t * 2.1) : .1; G.lean = on ? (A.at || 0) * (A.where === 'body' ? .4 : 1) : 0;
        if (A.joy > .55) { G.knead = on ? 1 : .4; if (!A.told) { A.told = true; hooks.onBliss && hooks.onBliss(); } }
        if (on || A.joy > .3) { A.purr -= dt; if (A.purr < 0) { A.purr = 1.5; sfx('purr', .35 + .65 * A.joy); } }
        if (A.idle > 7) { A.told = false; go('nap', { next: 20 + Math.random() * 20 }); }
      } else if (A.mode === 'glare') { const j = Math.exp(-A.t * 5) * A.jump; G.hh = 1.05; G.eye = A.t < .35 ? 1 : .5; G.ear = -.9; G.tip = 1; G.curl = .45; G.up = j * .7; lookAt(o.viewer); G.roll = 0; if (A.t > A.dur) go('nap', { next: 15 }); }
      else if (A.mode === 'play') play(dt, t, o); else if (A.mode === 'sill') sill(dt, t, o); else if (A.mode === 'home') { G.up = .6; G.hh = .7; G.eye = .6; G.curl = .2; G.pitch = 0; G.roll = 0; if (!A.hop) { A.yaw = HYAW; go('nap', { next: 14 + Math.random() * 20 }); } }
      if (A.hop) { const H = A.hop; H.t = Math.min(1, H.t + dt / H.d); const e = H.t * H.t * (3 - 2 * H.t); A.pos.lerpVectors(H.a, H.b, e); A.pos.y += H.arc * 4 * H.t * (1 - H.t); A.yaw = H.y0 + (H.y1 - H.y0) * Math.min(1, e * 1.3); G.up = Math.max(G.up, .9); G.curl = 0; if (H.t >= 1) { A.hop = null; A.yaw = H.y1; } }
      for (const k in P) { const q = k === 'bat' ? 30 : k === 'eye' ? 12 : k === 'up' ? 9 : k === 'ear' ? 14 : 6; P[k] += (G[k] - P[k]) * (1 - Math.exp(-dt * q)); }
      draw(t);
    },
  };
  // a ball of paper: she stares at it, wiggles, pounces and bats it about, until it's gone out of the window or she's bored
  function play(dt, t, o) {
    const b = A.ball, at = b && b.m.position; G.hh = .9; G.eye = 1; G.ear = 1; G.roll = 0; G.tip = 1; G.curl = .15; if (!b || !o.balls.includes(b) || b.held || at.z < YD.win.z + .05) { if (A.t > .5) { if (b && A.n) hooks.onLost && hooks.onLost(at && at.z < YD.win.z + .05); A.ball = null; home(); } else A.ball = null, go('watch', { dur: 2 }); return; }
    lookAt(at); const d = Math.hypot(at.x - A.pos.x, at.z - A.pos.z), face = Math.atan2(at.x - A.pos.x, at.z - A.pos.z), k = Math.min(1, dt * 9);
    if (A.step === 'spot') { G.up = .15; A.yaw += angTo(A.yaw, face) * k; if (A.t > .55) go('play', { step: 'wiggle' }); }
    else if (A.step === 'wiggle') { G.up = .3; G.crouch = 1; G.hh = .35; A.yaw += angTo(A.yaw, face) * k; if (A.t > (A.n ? .32 : .85)) { const r = .15, x = clamp(at.x - Math.sin(face) * r, -.36, .36), z = clamp(at.z - Math.cos(face) * r, -1.62, -1.02); if (d > .24) hopTo(x, z, Math.atan2(at.x - x, at.z - z), .34, .07 + d * .1); go('play', { step: 'bat' }); } }
    else if (A.step === 'bat') { G.up = .55; if (A.hop) { A.t = 0; return; } A.yaw += angTo(A.yaw, face) * k; if (d > .27 && A.t > .3) { go('play', { step: 'wiggle' }); return; } G.bat = A.t > .12 && A.t < .34 ? 1 : 0; if (A.t > .2 && !A.did) { A.did = true; A.n++; sfx('tap'); const last = A.n >= A.max, out = last && YD.open > .5, a = face + (Math.random() - .5) * 1.5; b.v = out ? V3((0 - at.x) * .8, 1.55, -2.9) : V3(Math.sin(a) * .8 - at.x * .9, .75 + Math.random() * .5, Math.cos(a) * .55 - (at.z + 1.25) * .8); b.w.set(6, 4, -5); b.still = 0; b.cat = true; } if (A.t > .6) { A.did = false; if (A.n > A.max) { hooks.onLost && hooks.onLost(false); A.ball = null; home(); } else go('play', { step: 'wiggle' }); } }
  }
  // and the book. She looks at it, she looks at you, and she puts a paw on it
  function sill(dt, t, o) {
    const at = A.book; G.hh = .95; G.eye = .8; G.ear = .9; G.roll = 0; G.tip = .9; G.curl = .2; const spot = V3(clamp(at.x + .16, -.3, .33), 0, -1.5), yaw = Math.atan2(at.x - spot.x, at.z - spot.z);
    if (A.step === 'wait') { lookAt(at); if (A.t > 2.6) { hopTo(spot.x, spot.z, yaw, .55, .1); go('sill', { step: 'sit' }); hooks.onSill && hooks.onSill('near'); } }
    else if (A.step === 'sit') { G.up = .5; if (A.hop) { A.t = 0; return; } lookAt(A.t < 1.3 ? at : o.viewer); if (A.t > 2.6) go('sill', { step: 'push' }); }
    else if (A.step === 'push') { G.up = .55; if (A.t < .75) { lookAt(at); G.bat = .75; if (A.t > .2 && A.t < .62) { const k = dt / .42; hooks.onPush(k, A.n); if (!A.did) { A.did = true; sfx('tap'); } } } else { lookAt(o.viewer); G.eye = .55; if (A.t > 2.1) { A.did = false; A.n++; go('sill', { step: 'push' }); } } }
  }

  /* ---------- putting the pose on ---------- */
  const _a = V3(0, 0, 0), _b = V3(0, 0, 0), _n = V3(0, 0, 0), _u = V3(0, 0, 0), _s = V3(0, 0, 0), tpnt = Array.from({ length: TN + 1 }, () => V3(0, 0, 0));
  function draw(t) {
    root.position.copy(A.pos); root.rotation.y = A.yaw; const br = Math.sin(t * 1.7) * .018 * (1 - P.up), wig = P.crouch * Math.sin(t * 17) * .012, h = P.up * LEGUP * (1 - P.crouch * .55), air = A.hop ? Math.sin(A.hop.t * PI) : 0;
    rig.position.set(wig * .4, 0, 0); body.position.set(wig, h, 0); body.scale.set(1 + br * .5 - P.up * .06, 1 + br, 1 + .12 * P.up + .1 * air); body.rotation.set((A.hop ? (.5 - A.hop.t) * -.7 : 0) + P.crouch * .16, 0, P.lean * .06);
    const hz = lerp(.142, .125, P.hh) + .016 * P.up, hy = lerp(.052, .158, P.hh) + h; head.position.set(P.lean * .022 + wig * .3, hy, hz); head.rotation.set(0, 0, 0); head.rotation.order = 'YXZ'; head.rotation.y = P.yaw; head.rotation.x = P.pitch; head.rotation.z = P.roll;
    ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.set(lerp(-.85, .05, (P.ear + 1) / 2), s * lerp(.9, .25, (P.ear + 1) / 2), -s * lerp(1.15, .32, (P.ear + 1) / 2)); });
    for (const q of eyes) { const k = clamp(P.eye, 0, 1); q.ball.visible = k > .12; q.ball.scale.y = Math.max(.05, k); q.shut.visible = k <= .22; }
    legs.forEach((l, i) => { const f = l.f, kn = P.knead * f * Math.max(0, Math.sin(t * 4.2 + i * PI)), bat = i === 1 ? P.bat : 0, len = lerp(.62, 1.45, P.up) * (1 - P.crouch * .35) + bat * .35 + kn * .12; const run = A.hop ? (f ? -1 : 1) * Math.cos(A.hop.t * PI) * 1.1 : 0; const a = (f ? lerp(-1.36, 0, sm(0, .5, P.up)) : lerp(-1.2, 0, sm(0, .5, P.up))) + run - bat * 1.5 - kn * .1; l.g.position.set(l.x + wig, .058 + h - kn * .0, l.z); l.g.rotation.set(a, 0, 0); l.m.scale.y = len; l.p.position.set(0, -.1 * len + .002, .004); l.p.rotation.x = -a; l.g.visible = f || P.up > .06; });
    // the tail: wrapped round her while she's asleep, or out behind, with the tip always doing something
    const sw = Math.sin(t * (1.4 + P.tip * 2.6)) * P.tip; for (let i = 0; i <= TN; i++) { const k = i / TN, an = -PI / 2 - .25 - k * 2.35, R = .118 + .018 * Math.sin(k * 3); _a.set(Math.cos(an) * R * -1, .022 + .012 * Math.sin(k * PI) + Math.max(0, k - .7) * .09 * P.tip * (.5 + .5 * sw), Math.sin(an) * (R + .012)); _b.set(Math.sin(k * 2 + t * 1.6) * .05 * k + sw * .09 * k * k, .085 + h * 1.05 + k * (.1 + P.up * .12) + .05 * Math.sin(k * PI), -.115 - .15 * Math.sin(k * 1.9) * (1 - .25 * k)); tpnt[i].copy(_b).lerp(_a, sm(0, 1, P.curl)); }
    const N = tailG.attributes.normal.array; for (let i = 0; i <= TN; i++) { const k = i / TN, r = .0155 * (1 - .28 * k) * (i === TN ? .35 : 1) * Math.min(1, .55 + k * 4); _n.copy(tpnt[Math.min(TN, i + 1)]).sub(tpnt[Math.max(0, i - 1)]).normalize(); _u.set(0, 1, 0).cross(_n); if (_u.lengthSq() < 1e-4) _u.set(1, 0, 0); _u.normalize(); _s.copy(_n).cross(_u); for (let j = 0; j <= TS; j++) { const a = j / TS * PI * 2, c = Math.cos(a), s = Math.sin(a), q = (i * (TS + 1) + j) * 3, nx = _u.x * c + _s.x * s, ny = _u.y * c + _s.y * s, nz = _u.z * c + _s.z * s; tp[q] = tpnt[i].x + nx * r; tp[q + 1] = tpnt[i].y + ny * r; tp[q + 2] = tpnt[i].z + nz * r; N[q] = nx; N[q + 1] = ny; N[q + 2] = nz; } } tailG.attributes.position.needsUpdate = tailG.attributes.normal.needsUpdate = true;
    shadow.position.set(A.pos.x, floorAt(A.pos.x, A.pos.z) + .006, A.pos.z); shadow.rotation.y = A.yaw; shadow.material.opacity = .55 * (1 - .6 * air);
  }
  cat.reset(); return cat;
}
