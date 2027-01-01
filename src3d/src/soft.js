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
export function forget() { if (S && S.tex) { S.tex.dispose(); S.tex = null; } }
