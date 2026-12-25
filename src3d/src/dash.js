// Cornelius to the rescue (v60): out from behind his counter, across the floor, into a cloud of dust, hammering and flying
// tools, and whatever was broken stands there mended. `area` is 'room' (the bookcase) or 'nook' (the window).
import * as THREE from 'three';
import * as Hall from './hall.js';
import * as Desk from './librarian.js';

const K = Hall.K, V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a = -1, b = 1) => a + Math.random() * (b - a), sm = t => t * t * (3 - 2 * t);
// in metres from the foot of the wall you're looking at. `near`: he stays on your side of whatever he's mending
const PLAN = { room: { in: [1.75, 1.35], at: [.42, 1.15], half: .62, cloud: [0, .72, .85], size: [1.05, .85, .5], work: 2.5 }, nook: { in: [2.1, 1.95], at: [.35, 1.05], half: .55, cloud: [0, 1.75, .35], size: [1.0, 1.25, .4], work: 2.3 } };
const put = (R, area, x, y, z, o) => area === 'room' ? o.set(x * K, R.floorY + y * K, z * K) : Hall.world(R, area, o.set(x, y, z));

function cloud(R, P, area) {
  const n = 64, a = new Float32Array(n * 3), s = new Float32Array(n), ph = new Float32Array(n), v = V(0, 0, 0); for (let i = 0; i < n; i++) { const th = Math.random() * 6.283, r = Math.sqrt(Math.random()); put(R, area, P.cloud[0] + Math.cos(th) * r * P.size[0], Math.max(.1, P.cloud[1] + Math.sin(th) * r * P.size[1]), P.cloud[2] + rnd() * P.size[2], v); a.set([v.x, v.y, v.z], i * 3); s[i] = rnd(.5, .95) * K; ph[i] = Math.random() * 6.283; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 0 }, h: { value: 800 }, map: { value: R.tex.dot } }, vertexShader: 'attribute float s, ph; uniform float t, k, h; varying float a, b; void main(){ vec3 p = position + vec3(sin(t * 2.1 + ph), cos(t * 1.7 + ph * 2.), sin(t * 1.3 + ph * 3.)) * s * .16; vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; float g = clamp(k * 1.7 - fract(ph * 1.7) * .7, 0., 1.); a = g; b = .72 + .28 * sin(ph * 5.); gl_PointSize = s * (.55 + .45 * g + .1 * sin(t * 6. + ph)) * projectionMatrix[1][1] * h / -q.z; }',
    fragmentShader: 'uniform sampler2D map; varying float a, b; void main(){ vec2 u = gl_PointCoord - .5; float r = length(u) * 2., f = smoothstep(1., .25, r) * a * .62; gl_FragColor = vec4(mix(vec3(.50,.40,.29), vec3(.86,.77,.62), clamp(b - u.y * .8, 0., 1.)), f); }' });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 4; R.scene.add(pts); return pts;
}
export function start(R, D, area, done) {
  const P = PLAN[area]; stop(R); Desk.comeOut(D, R.scene, K); R.dash = { area, P, D, done, t: 0, phase: 'in', pts: null, bits: [], x: P.in[0], snd: 0, fixed: false }; Desk.setMood(D, 'dash'); place(R, 0);
}
const w3 = V(0, 0, 0);
function place(R, moving, face = 0) { const d = R.dash, o = d.D.out, P = d.P, k = d.k || 0; put(R, d.area, d.x, 0, d.z ?? P.in[1], o.p); o.k = moving; o.yaw = Hall.TURN[d.area] + face; }
// one of his tools, a board or a sheet of paper, thrown out of the cloud
function toss(R, d) {
  if (d.bits.length < 16) { const T = d.D.tools, k = d.bits.length % 5, m = k < 3 ? T[Math.random() * T.length | 0].m.clone() : new THREE.Mesh(new THREE.BoxGeometry(k === 3 ? .26 : .09, .006, k === 3 ? .05 : .12), new THREE.MeshStandardMaterial({ color: k === 3 ? 0x7a4526 : 0xf2ead6, roughness: .8 })); m.visible = true; m.scale.setScalar(K * (k < 3 ? 1.5 : 1)); R.scene.add(m); d.bits.push({ m, v: V(0, 0, 0), w: V(0, 0, 0), t: 9 }); }
  const b = d.bits.find(q => q.t > 1.1); if (!b) return; const P = d.P, s = Math.random() < .5 ? -1 : 1; b.t = 0; b.m.visible = true; put(R, d.area, P.cloud[0] + rnd() * P.size[0] * .6, P.cloud[1] + rnd(-.3, .5) * P.size[1], P.cloud[2] + P.size[2], b.m.position); put(R, d.area, s * rnd(.3, 1.5), rnd(1.6, 3.2), rnd(.3, 1.6), b.v).sub(put(R, d.area, 0, 0, 0, w3)); b.w.set(rnd() * 12, rnd() * 12, rnd() * 12);
}
// `hook` says what to do: fix() puts it right, say(sound), wide() is the height of the picture in pixels
export function tick(R, dt, hook) {
  const d = R.dash; if (!d) return; const P = d.P, D = d.D, o = D.out; if (!o) return stop(R); d.t += dt; R.moved = true;
  if (d.phase === 'in') {   // arms up, legs going like anything
    if (R.pan) { d.t = 0; } const T = 1.25, k = clamp(d.t / T, 0, 1), e = k; d.x = P.in[0] + (P.at[0] - P.in[0]) * e; d.z = P.in[1] + (P.at[1] - P.in[1]) * sm(k); o.stride += dt * 15; place(R, 1, -1.15 + .5 * k); if ((d.snd -= dt) < 0) { d.snd = .21; hook.say('step'); }
    if (k > .72 && !d.pts) { d.pts = cloud(R, P, d.area); hook.say('poof'); } if (k >= 1) { d.phase = 'work'; d.t = 0; Desk.setMood(D, 'scream'); }
  } else if (d.phase === 'work') {   // somewhere in there he's everywhere at once
    const t = d.t; if (t > .45 && !d.fixed) d.fixed = hook.fix() !== false; d.x = Math.sin(t * 4.3 + .5) * P.half; const zf = Math.sin(t * 6.1); d.z = P.cloud[2] + (zf > .2 ? P.size[2] + .1 : -.1); o.stride += dt * 19; place(R, 1, Math.cos(t * 4.3 + .5) * 1.1); o.p.y += Math.max(0, Math.sin(t * 9)) * .16 * K; if ((d.snd -= dt) < 0) { d.snd = .13 + Math.random() * .12; toss(R, d); if (Math.random() < .55) hook.say(['tap', 'tap', 'saw', 'tock'][Math.random() * 4 | 0]); }
    if (Math.floor(t * 1.6) !== d.face) { d.face = Math.floor(t * 1.6); Desk.setMood(D, ['scream', 'nails', 'grimace', 'wobble', 'dash'][d.face % 5]); } if (t > P.work && hook.ready()) { d.phase = 'done'; d.t = 0; Desk.setMood(D, 'thumb'); hook.say('done'); d.x0 = d.x; }
  } else if (d.phase === 'done') { const k = sm(clamp(d.t / .35, 0, 1)); d.x = d.x0 + (P.at[0] + .25 - d.x0) * k; d.z = P.at[1] + .1; o.stride += dt * 10 * (1 - k); place(R, 1 - k, 0); if (d.t > 1.25) { d.phase = 'out'; d.t = 0; d.x0 = d.x; Desk.setMood(D, 'jog'); } }
  else { const k = clamp(d.t / .95, 0, 1); d.x = d.x0 + (P.in[0] + .5 - d.x0) * k; d.z = P.at[1] + (P.in[1] - P.at[1]) * sm(k); o.stride += dt * 11; place(R, 1, 1.25); if ((d.snd -= dt) < 0) { d.snd = .29; hook.say('step'); } if (k >= 1) { const f = d.done; stop(R); f && f(true); return; } }
  if (d.pts) { const u = d.pts.material.uniforms, w = d.phase === 'in' || d.phase === 'work' ? 1 : 0; u.t.value += dt; u.h.value = hook.px() / 2; u.k.value += (w - u.k.value) * (1 - Math.exp(-dt * (w ? 7 : 2.6))); }
  for (const b of d.bits) { b.t += dt; if (b.t > 1.1) { b.m.visible = false; continue; } b.v.y -= 8 * K * dt * .8; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.w.x * dt; b.m.rotation.y += b.w.y * dt; b.m.rotation.z += b.w.z * dt; if (b.m.position.y < R.floorY + .1) b.t = 9; }
}
export function stop(R) { const d = R.dash; if (!d) return; R.dash = null; if (d.pts) { R.scene.remove(d.pts); d.pts.geometry.dispose(); d.pts.material.dispose(); } for (const b of d.bits) { R.scene.remove(b.m); if (b.m.isMesh) { b.m.geometry.dispose(); b.m.material.dispose(); } } Desk.goBack(d.D); Desk.setMood(d.D, 'rest', d.D.nerve); }
