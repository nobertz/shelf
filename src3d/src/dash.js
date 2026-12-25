// Cornelius to the rescue: out from behind his counter and across the floor, then he turns his back on you and gets to work,
// hammering, reaching up and crouching down, while it goes back together piece by piece (user, Dec 24). `area` is 'room' (the bookcase) or 'nook' (the window).
import * as THREE from 'three';
import * as Hall from './hall.js';
import * as Desk from './librarian.js';

const K = Hall.K, V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a = -1, b = 1) => a + Math.random() * (b - a), sm = t => t * t * (3 - 2 * t);
// in metres from the foot of the wall you're looking at. `near`: he stays on your side of whatever he's mending
// spots: where he works, in turn: [across, how high he reaches (-1 to 1), how low he crouches, seconds]
const PLAN = {
  room: { in: [1.75, 1.35], z: .88, y: 0, spots: [[.5, -.2, 1, 1.35], [-.5, .1, .35, 1.35], [.46, .75, 0, 1.3], [-.44, 1, 0, 1.2]], cloud: [0, .3, .6], size: [.75, .3, .35] },
  nook: { in: [2.1, 1.95], z: -.02, y: .69, spots: [[.34, .1, 0, 1.15], [-.3, .8, 0, 1.25], [.1, .3, 0, 1.15]], cloud: [0, .95, .2], size: [.7, .25, .3] },
};
const put = (R, area, x, y, z, o) => area === 'room' ? o.set(x * K, R.floorY + y * K, z * K) : Hall.world(R, area, o.set(x, y, z));

function cloud(R, P, area) {
  const n = 34, a = new Float32Array(n * 3), s = new Float32Array(n), ph = new Float32Array(n), v = V(0, 0, 0); for (let i = 0; i < n; i++) { const th = Math.random() * 6.283, r = Math.sqrt(Math.random()); put(R, area, P.cloud[0] + Math.cos(th) * r * P.size[0], Math.max(.1, P.cloud[1] + Math.sin(th) * r * P.size[1]), P.cloud[2] + rnd() * P.size[2], v); a.set([v.x, v.y, v.z], i * 3); s[i] = rnd(.5, .95) * K; ph[i] = Math.random() * 6.283; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 0 }, h: { value: 800 }, map: { value: R.tex.dot } }, vertexShader: 'attribute float s, ph; uniform float t, k, h; varying float a, b; void main(){ vec3 p = position + vec3(sin(t * 2.1 + ph), cos(t * 1.7 + ph * 2.), sin(t * 1.3 + ph * 3.)) * s * .16; vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; float g = clamp(k * 1.7 - fract(ph * 1.7) * .7, 0., 1.); a = g * .8; b = .72 + .28 * sin(ph * 5.); gl_PointSize = s * (.55 + .45 * g + .1 * sin(t * 6. + ph)) * projectionMatrix[1][1] * h / -q.z; }',
    fragmentShader: 'uniform sampler2D map; varying float a, b; void main(){ vec2 u = gl_PointCoord - .5; float r = length(u) * 2., f = smoothstep(1., .25, r) * a * .62; gl_FragColor = vec4(mix(vec3(.50,.40,.29), vec3(.86,.77,.62), clamp(b - u.y * .8, 0., 1.)), f); }' });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 4; R.scene.add(pts); return pts;
}
export function start(R, D, area, done, middle = 0) {
  const P = PLAN[area]; stop(R); Desk.comeOut(D, R.scene, K); const spots = P.spots.map(q => [Math.max(-.62, Math.min(.62, q[0] + middle * .8)), ...q.slice(1)]);
  R.dash = { area, P, D, done, spots, i: 0, t: 0, phase: 'in', pts: null, bits: [], x: P.in[0], snd: 0, y: 0 }; const h = (R.things || []).find(t => t.kind === 'hammer'); if (h) h.grp.visible = false; Desk.setMood(D, 'dash'); place(R, 0);
}
const w3 = V(0, 0, 0);
function place(R, moving, face = 0) { const d = R.dash, o = d.D.out, P = d.P, k = d.k || 0; put(R, d.area, d.x, d.y || 0, d.z ?? P.in[1], o.p); o.k = moving; o.yaw = Hall.TURN[d.area] + face; }
// one of his tools, a board or a sheet of paper, thrown out of the cloud
function toss(R, d) {
  if (d.bits.length < 16) { const T = d.D.tools, k = d.bits.length % 5, m = k < 3 ? T[Math.random() * T.length | 0].m.clone() : new THREE.Mesh(new THREE.BoxGeometry(k === 3 ? .26 : .09, .006, k === 3 ? .05 : .12), new THREE.MeshStandardMaterial({ color: k === 3 ? 0x7a4526 : 0xf2ead6, roughness: .8 })); m.visible = true; m.scale.setScalar(K * (k < 3 ? 1.5 : 1)); R.scene.add(m); d.bits.push({ m, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }); }
  const b = d.bits.find(q => q.t > 1.1); if (!b) return; const P = d.P, s = Math.random() < .5 ? -1 : 1; b.t = 0; b.m.visible = true; put(R, d.area, d.x + s * .2, d.y + 1.1, d.z + .1, b.m.position); put(R, d.area, s * rnd(.2, 1.1), rnd(1.8, 2.9), rnd(.4, 1.5), b.v).sub(put(R, d.area, 0, 0, 0, w3)); b.w.set(rnd() * 12, rnd() * 12, rnd() * 12);
}
// `hook` says what to do: begin(seconds) gets it going, knock(x, y) is one blow of his hammer, ready() is true once it's mended
export function tick(R, dt, hook) {
  const d = R.dash; if (!d) return; const P = d.P, D = d.D, o = D.out; if (!o) return stop(R); d.t += dt; R.moved = true; const to = (v, w, k) => v + (w - v) * (1 - Math.exp(-dt * k));
  if (d.phase === 'in') {   // arms up, legs going like anything
    if (R.pan) d.t = 0; const T = 1.15, k = clamp(d.t / T, 0, 1), x1 = d.spots[0][0]; d.x = P.in[0] + (x1 - P.in[0]) * k; d.z = P.in[1] + (P.z + .35 - P.in[1]) * sm(k); o.stride += dt * 15; place(R, 1, -1.15 + .3 * k); if ((d.snd -= dt) < 0) { d.snd = .21; hook.say('step'); }
    if (k >= 1) { d.phase = 'work'; d.t = 0; d.face = -.85; d.beat = 0; Desk.setMood(D, 'tinker'); hook.begin(d.spots.reduce((a, q) => a + q[3], 0)); hook.say('poof'); d.pts = cloud(R, P, d.area); }
  } else if (d.phase === 'work') {   // his back's to you now: he hammers at one spot, shuffles along to the next, and once looks round to see if you're watching
    const q = d.spots[Math.min(d.i, d.spots.length - 1)], away = Math.abs(q[0] - d.x), walk = away > .06; const was = d.x; d.x += clamp(q[0] - d.x, -dt * 1.5, dt * 1.5); d.z = to(d.z, P.z, 6); d.y = to(d.y, P.y, 9); if (walk) o.stride += dt * 13;
    const peek = d.i === 1 && d.t > q[3] - .62 || (d.i >= d.spots.length), turn = peek ? Math.PI * .3 : Math.PI + (walk ? -Math.sign(q[0] - was) * .55 : -q[0] * .35); d.face = to(d.face < 0 ? d.face + Math.PI * 2 : d.face, turn, 11); if (peek !== d.peek) { d.peek = peek; Desk.setMood(D, peek ? 'grimace' : 'tinker'); }
    o.low = to(o.low, walk || peek ? 0 : q[2], 9); o.reach = to(o.reach, walk ? 0 : q[1], 8); place(R, walk ? .75 : 0, d.face); if (q[1] > .5 && !walk) o.p.y += .05 * K;   // (on tiptoe)
    // up slowly, down hard
    if (walk || peek) o.beat = to(o.beat, 0, 10); else { const f = d.beat += dt * 2.9, c = f % 1, b = c < .55 ? 1 - sm(c / .55) : c < .7 ? Math.pow((c - .55) / .15, 2) : 1; if (o.beat < .8 && b >= .8 && c > .5) { hook.knock(d.x - q[0] * .5, 1.45 + q[1] * .4 - q[2] * .35 + d.y); hook.say(d.i % 2 && Math.random() < .3 ? 'saw' : 'tap'); if (Math.random() < .5) toss(R, d); } o.beat = b; }
    if (!walk && d.t > q[3] && d.i < d.spots.length) { d.i++; d.t = 0; } if (d.i >= d.spots.length && d.t > .25 && hook.ready()) { d.phase = 'done'; d.t = 0; Desk.setMood(D, 'thumb'); hook.say('done'); }
  } else if (d.phase === 'done') { o.beat = 0; o.low = to(o.low, 0, 9); o.reach = 0; d.y = to(d.y, 0, 8); d.z = to(d.z, Math.max(P.z, .75) + .35, 6); d.face = to(d.face, 0, 9); place(R, 0, d.face); if (d.t > 1.35) { d.phase = 'out'; d.t = 0; d.x0 = d.x; d.z0 = d.z; d.y = 0; Desk.setMood(D, 'jog'); } }
  else { const T = .55 + (P.in[0] - d.x0) * .33, k = clamp(d.t / T, 0, 1); d.x = d.x0 + (P.in[0] + .3 - d.x0) * k; d.z = d.z0 + (P.in[1] - d.z0) * sm(k); o.stride += dt * 11; place(R, 1, 1.25); if ((d.snd -= dt) < 0) { d.snd = .29; hook.say('step'); } if (k >= 1) { const f = d.done; stop(R); f && f(true); return; } }
  if (d.pts) { const u = d.pts.material.uniforms, w = d.phase === 'work' ? .8 : 0; u.t.value += dt; u.h.value = hook.px() / 2; u.k.value += (w - u.k.value) * (1 - Math.exp(-dt * (w ? 7 : 2.6))); }
  for (const b of d.bits) { b.t += dt; if (b.t > 1.1) { b.m.visible = false; continue; } b.v.y -= 8 * K * dt * .8; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.w.x * dt; b.m.rotation.y += b.w.y * dt; b.m.rotation.z += b.w.z * dt; if (b.m.position.y < R.floorY + .1) b.t = 9; }
}
export function stop(R) { const d = R.dash; if (!d) return; R.dash = null; if (d.pts) { R.scene.remove(d.pts); d.pts.geometry.dispose(); d.pts.material.dispose(); } for (const b of d.bits) { R.scene.remove(b.m); if (b.m.isMesh) { b.m.geometry.dispose(); b.m.material.dispose(); } } { const h = (R.things || []).find(t => t.kind === 'hammer'); if (h) h.grp.visible = true; } Desk.goBack(d.D); Desk.setMood(d.D, 'rest', d.D.nerve); }
