// Sharp words, softer scenery (v109). While you're just reading, the room behind the book is drawn small, copied, and stretched over the
// screen; then the book and blanket are drawn on top at full sharpness. It uses the screen itself for the small picture, so the colours,
// glows and see-through things come out exactly as they do the normal way.
import * as THREE from 'three';
const SOFT = { value: 1 };
const FRONT = 1;   // (the layer for what's drawn sharp)
let S = null;
function make() {
  const mat = new THREE.ShaderMaterial({ uniforms: { tex: { value: null }, k: { value: new THREE.Vector2(1, 1) }, m: { value: new THREE.Vector2(1, 1) } }, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D tex;uniform vec2 k,m;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(tex,min(v*k,m)).rgb,1.);}' });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); q.frustumCulled = false; const scene = new THREE.Scene(); scene.add(q);
  S = { mat, scene, cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), size: new THREE.Vector2(), zero: new THREE.Vector2(), tex: null, W: 0, H: 0 };
}
// dots (embers, snow, mist) are sized in screen pixels, so they have to shrink with the picture. Call before the room is first drawn
export function dots(root) {
  root.traverse(o => {
    if (!o.isPoints || o.userData.soft) return; const m = o.material; o.userData.soft = true;
    if (m.isShaderMaterial) { const i = m.vertexShader.lastIndexOf('}'); m.uniforms.SOFT = SOFT; m.vertexShader = 'uniform float SOFT;' + m.vertexShader.slice(0, i) + ';gl_PointSize*=SOFT;' + m.vertexShader.slice(i); m.needsUpdate = true; }
    else if (m.isPointsMaterial) { const was = o.onBeforeRender; o.onBeforeRender = function (...a) { if (m.userData.size == null) m.userData.size = m.size; m.size = m.userData.size * SOFT.value; was.apply(this, a); }; }
  });
}
export function drawSoft(r, scene, camera, front, k) {
  if (!S) make(); const pr = r.getPixelRatio(); r.getDrawingBufferSize(S.size); const W = S.size.x, H = S.size.y, w = Math.round(W * k), h = Math.round(H * k);
  if (!S.tex || S.W !== W || S.H !== H) { if (S.tex) S.tex.dispose(); S.tex = new THREE.FramebufferTexture(W, H); S.tex.minFilter = S.tex.magFilter = THREE.LinearFilter; S.tex.generateMipmaps = false; S.W = W; S.H = H; r.initTexture(S.tex); S.mat.uniforms.tex.value = S.tex; }
  const shown = front.map(o => o.visible), bg = scene.background, auto = scene.matrixWorldAutoUpdate;
  try {
    SOFT.value = w / W; front.forEach(o => { o.visible = false; });
    r.setViewport(0, 0, w / pr, h / pr); r.render(scene, camera);
    S.tex.image.width = w; S.tex.image.height = h; r.copyFramebufferToTexture(S.tex, S.zero);
    S.mat.uniforms.k.value.set(w / W, h / H); S.mat.uniforms.m.value.set((w - .5) / W, (h - .5) / H);
    r.setViewport(0, 0, W / pr, H / pr); r.autoClear = false; r.render(S.scene, S.cam); r.clearDepth();
    front.forEach((o, i) => { o.visible = shown[i]; if (shown[i]) o.updateMatrixWorld(); });
    SOFT.value = 1; scene.background = null; scene.matrixWorldAutoUpdate = false; camera.layers.set(FRONT); r.render(scene, camera);
  } finally {
    SOFT.value = 1; front.forEach((o, i) => { o.visible = shown[i]; }); scene.background = bg; scene.matrixWorldAutoUpdate = auto; camera.layers.set(0); r.autoClear = true; r.setViewport(0, 0, W / pr, H / pr);
  }
}
// what's in front, and every lamp, so both pictures are lit the same
export function mark(scene, front) { scene.traverse(o => { if (o.isLight) o.layers.enable(FRONT); }); front.forEach(o => o.traverse(c => c.layers.enable(FRONT))); }
// the graphics were taken away and given back: start the small picture afresh
export function forget() { for (const o of [S, L]) if (o && o.tex) { o.tex.dispose(); o.tex = null; } }

/* Rain that keeps falling (v110, user: sitting back, you could see the scenery go soft and the rain slow down). At rest the scenery itself
   barely changes, but rain and flames give away every missed frame. So the picture of everything else is kept and only drawn again now and
   then, and what's falling or flickering is drawn on top of it every time, behind whatever stands in front of it. That costs very little. */
const LIVE = 2, OCC = 3;
let L = null;
export function markLive(scene, live, front) {
  const near = new Set(); front.forEach(o => o && o.traverse(c => near.add(c))); const lit = new Set(); live.forEach(o => o.traverse(c => { lit.add(c); c.layers.enable(LIVE); }));
  scene.traverse(o => {
    o.layers.disable(OCC);   // (leaves that place themselves in their own shader are left out: rain falls in front of them)
    if (!o.isMesh || lit.has(o)) return; const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (m && !m.isShaderMaterial && !m.transparent && m.depthWrite && m.colorWrite && (near.has(o) || !m.alphaTest)) o.layers.enable(OCC);
  });
}
export function drawLive(r, scene, camera, live, fresh, base) {
  if (!S) make(); if (!L) L = { tex: null, W: 0, H: 0, size: new THREE.Vector2(), solid: new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide, fog: false }) };
  const pr = r.getPixelRatio(); r.getDrawingBufferSize(L.size); const W = L.size.x, H = L.size.y;
  if (!L.tex || L.W !== W || L.H !== H) { if (L.tex) L.tex.dispose(); L.tex = new THREE.FramebufferTexture(W, H); L.tex.minFilter = L.tex.magFilter = THREE.NearestFilter; L.tex.generateMipmaps = false; L.W = W; L.H = H; r.initTexture(L.tex); fresh = true; }
  if (fresh) {
    const shown = live.map(o => o.visible); live.forEach(o => { o.visible = false; });
    try { base(); } finally { live.forEach((o, i) => { o.visible = shown[i]; }); }
    r.copyFramebufferToTexture(L.tex, S.zero);
  }
  const bg = scene.background, auto = scene.matrixWorldAutoUpdate, over = scene.overrideMaterial, u = S.mat.uniforms, t0 = u.tex.value;
  try {
    r.autoClear = false;
    if (!fresh) { r.clear(); u.tex.value = L.tex; u.k.value.set(1, 1); u.m.value.set(1, 1); r.render(S.scene, S.cam); } else r.clearDepth();
    scene.background = null; scene.matrixWorldAutoUpdate = false; live.forEach(o => { if (o.visible) o.updateWorldMatrix(false, true); });
    scene.overrideMaterial = L.solid; camera.layers.set(OCC); r.render(scene, camera);
    scene.overrideMaterial = over; camera.layers.set(LIVE); r.render(scene, camera);
  } finally { u.tex.value = t0; r.autoClear = true; scene.background = bg; scene.matrixWorldAutoUpdate = auto; scene.overrideMaterial = over; camera.layers.set(0); r.setViewport(0, 0, W / pr, H / pr); }
}
