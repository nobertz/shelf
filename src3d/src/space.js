// Lock In (v111): black, quiet space with the book in the middle of it. A galaxy turns very slowly behind the book, a thin ring of light
// around it fills as your time passes, and the room you came from comes apart into the stars. Everything here is computed, never drawn on
// a canvas with soft edges (iPhones add colored noise to those), and a little grain keeps the dark fades from showing bands.
// The group's own axes are the book's: x across the spread, y up the page, z toward you, with the book at the origin.
import * as THREE from 'three';

const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(.8,.6,-.6,.8)*p*2.03+17.;a*=.5;}return s;}`;

// The galaxy, seen from straight above, is worked out once and kept as a picture (rgb: its light, a: thin cloud for the sky around it).
// Kept as square roots, so the darkest parts get most of the steps.
function bake(renderer) {
  const half = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  const rt = new THREE.WebGLRenderTarget(1024, 1024, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  rt.texture.wrapS = rt.texture.wrapT = THREE.ClampToEdgeWrapping;
  const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `precision highp float;varying vec2 v;${NOISE}
void main(){
  vec2 p=v;float r=length(p),a=atan(p.y,p.x),n=fbm(p*3.1+5.),m=fbm(p*8.+n*3.+40.),f=fbm(p*21.+m*2.+90.);
  float w=a*2.+5.2*log(r+.045)+(n-.5)*3.2,arm=pow(.5+.5*cos(w),1.5),lane=pow(.5+.5*cos(w-1.15),5.);
  float fall=exp(-r*3.6)*smoothstep(1.,.6,r),d=fall*(.16+1.15*arm)*(.35+1.15*m);
  d*=1.-.72*lane*smoothstep(.06,.22,r)*smoothstep(.32,.6,f+.12);
  vec3 cold=mix(vec3(.30,.36,1.),vec3(.62,.38,.95),smoothstep(.35,.68,n)),warm=vec3(1.,.78,.56);
  vec3 c=d*mix(cold,warm,exp(-r*7.5))*1.5;
  float knot=smoothstep(.60,.80,fbm(p*15.+200.))*arm*fall;c+=knot*vec3(1.,.34,.62)*.9;
  float dust=smoothstep(.86,1.,vn(p*190.))*fall*(.25+arm);c+=dust*vec3(.8,.87,1.)*.5;
  c+=vec3(1.,.86,.68)*(exp(-r*r*210.)*.75+exp(-r*13.)*.32);
  float cloud=smoothstep(.36,.9,fbm(p*2.3+300.))*(.4+.6*fbm(p*6.+310.));
  gl_FragColor=vec4(sqrt(max(c,0.)),sqrt(cloud));
}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), s = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); q.frustumCulled = false; s.add(q);
  const draw = () => { const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(s, cam); renderer.setRenderTarget(was); };
  draw(); return { tex: rt.texture, draw };
}

function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const STARS = 620, FAR = -14;

export function buildSpace(scene, renderer, at, quat) {
  const grp = new THREE.Group(); grp.position.copy(at); grp.quaternion.copy(quat); scene.add(grp);
  const pic = bake(renderer), U = { T: { value: 0 }, B: { value: 1 }, PX: { value: 2 }, K: { value: 1 } };
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(56, 56), new THREE.ShaderMaterial({ depthWrite: false, toneMapped: false, fog: false, uniforms: { tex: { value: pic.tex }, T: U.T, B: U.B },
    vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    // tipped over and leaning, so it sweeps from one corner of a phone to the other. It turns once in about forty minutes
    fragmentShader: `precision highp float;uniform sampler2D tex;uniform float T,B;varying vec2 v;
float g(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
  float a=.96,t=T*.0026;vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*(v-vec2(.3,.9))/12.5;p.y*=2.05;
  float r=length(p);p=mat2(cos(t),sin(t),-sin(t),cos(t))*p;
  vec3 c=vec3(0.);if(r<1.){c=texture2D(tex,p*.5+.5).rgb;c*=c;}
  float n=texture2D(tex,v*.021+.5+vec2(T*.00006,0.)).a,m=texture2D(tex,v.yx*.017+.47).a;n*=n;m*=m;
  c+=(vec3(.055,.045,.16)*n+vec3(.10,.03,.10)*m*n)*smoothstep(27.,9.,length(v));
  c*=B;c=c/(1.+c*.55);c=pow(c,vec3(.72));
  gl_FragColor=vec4(c+vec3(.006,.006,.012)+(g(gl_FragCoord.xy)-.5)/190.,1.);
}` })); sky.position.z = FAR; sky.renderOrder = -10; sky.frustumCulled = false; grp.add(sky);

  // the stars. Each one can also start out as a spark somewhere in the room that's coming apart (`from`, `tint`), on its way to its place
  const r = rng(77), pos = new Float32Array(STARS * 3), from = new Float32Array(STARS * 3), tint = new Float32Array(STARS * 3), col = new Float32Array(STARS * 3), dat = new Float32Array(STARS * 3), lag = new Float32Array(STARS);
  for (let i = 0; i < STARS; i++) {
    const z = -6 - r() * 7.5, k = (1 - z) / 14; pos.set([(r() - .5) * 26 * k, (r() - .5) * 27 * k, z], i * 3);
    const big = r(), c = r(); dat.set([big > .985 ? 3.1 + r() : big > .88 ? 1.7 + r() * .7 : .8 + r() * .7, r() * 6.28, .25 + r() * .6], i * 3);
    col.set(c < .6 ? [.86, .9, 1] : c < .82 ? [.66, .76, 1] : c < .94 ? [1, .9, .76] : [1, .76, .7], i * 3);
  }
  const sg = new THREE.BufferGeometry(), A = (n, a, s) => sg.setAttribute(n, new THREE.BufferAttribute(a, s)); A('position', pos, 3); A('from', from, 3); A('tint', tint, 3); A('col', col, 3); A('dat', dat, 3); A('lag', lag, 1);
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, fog: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec3 from,tint,col,dat;attribute float lag;uniform float T,B,PX,K;varying vec4 c;
void main(){
  float k=clamp((K-lag)/.5,0.,1.),e=1.-pow(1.-k,3.),fly=k*(1.-k)*4.;vec3 p=mix(from,position,e);p.xy+=vec2(p.y,-p.x)*fly*.05;
  float tw=1.-.28*(.5+.5*sin(T*dat.z+dat.y));
  c=vec4(mix(tint,col,smoothstep(.1,.8,k)),smoothstep(0.,.06,k)*mix(tw*(.42+.5*min(B,1.))*min(1.,dat.x*.75),1.,fly*.8));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=PX*(dat.x*1.9+fly*3.4);
}`, fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)*(1.-smoothstep(.75,1.,d));gl_FragColor=vec4(c.rgb*c.a*a*1.25,1.);}' }));
  stars.frustumCulled = false; stars.renderOrder = -9; grp.add(stars);

  // the ring: how much of your time has gone. Only the part you can see counts (the book hides the rest), so half the light is always half the time
  const ru = { A: { value: 0 }, R: { value: .2 }, V: { value: 0 }, G: { value: 0 }, W: { value: .0011 } };
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, fog: false, blending: THREE.AdditiveBlending, uniforms: ru,
    vertexShader: 'uniform float R;varying vec2 v;void main(){v=position.xy*R*2.7;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,0.,1.);}',
    fragmentShader: `precision highp float;uniform float A,R,V,G,W;varying vec2 v;
void main(){
  float l=length(v),d=abs(l-R),a=atan(v.x,v.y);if(a<0.)a+=6.2831853;
  vec2 tip=R*vec2(sin(A),cos(A));float q=length(v-tip),q0=length(v-vec2(0.,R)),full=step(6.283,A),n=max(full,step(a,A)),dl=mix(min(q,q0),d,n),s=R*.045;
  float core=smoothstep(W,W*.35,d),lit=smoothstep(W,W*.35,dl),halo=exp(-dl*dl/(s*s))*.20+exp(-dl/(R*.13))*.10,go=smoothstep(0.,.02,A);
  float end=(1.-full)*go*(exp(-q*q/(W*W*7.))*.8+exp(-q/(R*.04))*.16);
  vec3 gold=vec3(1.,.87,.66),c=gold*(lit*.8+halo)*go*(1.+G*.9)+vec3(.5,.55,.8)*core*.17*(1.-lit*go)+gold*end;
  c+=gold*G*exp(-d/(R*.28))*.28;gl_FragColor=vec4(c*V*smoothstep(1.35,1.15,l/R),1.);
}` })); ring.position.z = -.024; ring.renderOrder = -8; ring.frustumCulled = false; ring.visible = false; grp.add(ring);

  const fill = new THREE.HemisphereLight(0xaab4e8, 0x2a2230, .55); fill.position.set(.2, 1, .6); grp.add(fill);

  const S = { grp, U, ring, ru, stars, pic, want: .42, f: null, vis: 0, flash: 0, at: { x: 0, y: 0, r: .2 }, cum: new Float32Array(145), total: 0, ang: 0, chk: 0 };
  // where the ring goes and how much of it can be seen: `book` is {x0, x1, h, z}, the outline that hides it
  S.ringAt = (x, y, rad, dt) => { const k = dt ? 1 - Math.exp(-dt * 7) : 1, a = S.at; a.x += (x - a.x) * k; a.y += (y - a.y) * k; a.r += (rad - a.r) * k; ring.position.x = a.x; ring.position.y = a.y; ru.R.value = a.r; };
  const _m = new THREE.Matrix4(), _c = new THREE.Vector3(), _p = new THREE.Vector3();
  S.measure = (camera, book) => {
    grp.updateMatrixWorld(); camera.updateMatrixWorld(); _m.copy(grp.matrixWorld).invert(); _c.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(_m); const N = 144, z = ring.position.z; S.total = 0; S.cum[0] = 0;
    for (let i = 0; i < N; i++) {
      const a = (i + .5) / N * 6.2831853, x = S.at.x + S.at.r * Math.sin(a), y = S.at.y + S.at.r * Math.cos(a), t = (_c.z - book.z) / (_c.z - z), bx = _c.x + (x - _c.x) * t, by = _c.y + (y - _c.y) * t;
      let see = !(bx > book.x0 && bx < book.x1 && Math.abs(by) < book.h);
      if (see) { _p.set(x, y, z).applyMatrix4(grp.matrixWorld).project(camera); see = Math.abs(_p.x) < 1 && Math.abs(_p.y) < 1; }
      if (see) S.total++; S.cum[i + 1] = S.total;
    }
  };
  const angle = f => {
    if (f >= 1) return 6.3; if (f <= 0) return 0; if (S.total < 6) return f * 6.2831853;
    const g = f * S.total; let i = 0; while (i < 144 && S.cum[i + 1] < g) i++; const d = S.cum[i + 1] - S.cum[i]; return (i + (d ? (g - S.cum[i]) / d : 0)) / 144 * 6.2831853;
  };
  S.update = (t, dt, px) => {
    U.T.value = t; U.PX.value = px; U.B.value += (S.want - U.B.value) * (1 - Math.exp(-dt * .9));
    const show = S.f != null ? 1 : 0; S.vis += (show - S.vis) * (1 - Math.exp(-dt * 2.2)); S.flash = Math.max(0, S.flash - dt / 4);
    ring.visible = S.vis > .01; ru.V.value = S.vis; ru.G.value = S.flash * S.flash; if (S.f != null) ru.A.value = angle(S.f);
  };
  return S;
}

/* ---------------- a picture of the room, coming apart ---------------- */
// What was on the screen becomes a sheet of glass a few metres off, cut into uneven pieces that let go one after another, turn as they
// drift away, and shrink down to sparks. Run backwards, the room puts itself together again. `over`: in front of the book as well (the plain
// page has nothing in 3D, so the whole of it breaks open and the book is found underneath).
export function buildShards() {
  const NX = 9, NY = 17, r = rng(1234), px = [], P = [], C = [], UV = [], R = [], L = [];
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) px.push([(i + (i && i < NX ? (r() - .5) * .78 : 0)) / NX, (j + (j && j < NY ? (r() - .5) * .78 : 0)) / NY]);
  const tri = (a, b, c) => {
    const q = [px[a], px[b], px[c]], cx = (q[0][0] + q[1][0] + q[2][0]) / 3, cy = (q[0][1] + q[1][1] + q[2][1]) / 3, d = Math.hypot(cx - .5, (cy - .46) * 1.5), s = [r(), r(), r(), r()];
    for (const v of q) { P.push(v[0] - cx, v[1] - cy, 0); C.push(cx, cy); UV.push(v[0], v[1]); R.push(...s); L.push(d); }
  };
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; if (r() < .5) { tri(a, b, d); tri(a, d, c); } else { tri(a, b, c); tri(b, d, c); } }
  const g = new THREE.BufferGeometry(), A = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); A('position', P, 3); A('mid', C, 2); A('uv', UV, 2); A('rnd', R, 4); A('dist', L, 1);
  const U = { tex: { value: null }, K: { value: 0 }, S: { value: new THREE.Vector2(1, 1) }, O: { value: 0 }, D: { value: 5 }, Q: { value: 1 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, side: THREE.DoubleSide, toneMapped: false, fog: false,
    vertexShader: `attribute vec2 mid;attribute vec4 rnd;attribute float dist;uniform vec2 S;uniform float K,O,D;varying vec2 v;varying float e,a;
mat3 rot(vec3 x,float t){float c=cos(t),s=sin(t),i=1.-c;return mat3(c+x.x*x.x*i,x.x*x.y*i+x.z*s,x.x*x.z*i-x.y*s,x.y*x.x*i-x.z*s,c+x.y*x.y*i,x.y*x.z*i+x.x*s,x.z*x.x*i+x.y*s,x.z*x.y*i-x.x*s,c+x.z*x.z*i);}
void main(){
  v=uv;float far=clamp(dist/1.05,0.,1.),lag=mix(1.-far,far,O)*.34+rnd.x*.14,k=clamp((K-lag)/.52,0.,1.);e=k;
  float go=k*k*(1.6-.6*k),size=(1.-smoothstep(.25,1.,k)*.97)*(1.-smoothstep(0.,.03,k)*.012);
  vec3 p=vec3(position.xy*S,0.)*size;vec3 ax=normalize(vec3(rnd.y-.5,rnd.z-.5,(rnd.w-.5)*.6)+.001);p=rot(ax,go*(2.2+rnd.w*3.))*p;
  vec2 c=(mid-.5)*S,dir=normalize(c+(rnd.yz-.5)*S*.35+.0001);c+=dir*go*(.5+rnd.w*1.1)*mix(1.,.8,O)+vec2(0.,go*.35);
  vec4 q=vec4(c+p.xy,-D+p.z-go*(1.5+rnd.z*4.5)*(1.-O)+go*O*(rnd.z-.35)*1.6,1.);a=1.-smoothstep(.82,1.,k);
  gl_Position=projectionMatrix*q;
}`, fragmentShader: `uniform sampler2D tex;uniform float Q;varying vec2 v;varying float e,a;
void main(){vec3 c=texture2D(tex,v).rgb;float l=dot(c,vec3(.3,.6,.1));c=mix(c,c*vec3(.50,.50,.62),smoothstep(.02,.4,e));c+=vec3(1.,.86,.66)*(l*.45+.10)*smoothstep(.5,.95,e);gl_FragColor=vec4(c,a*Q);}` }));
  m.frustumCulled = false; m.visible = false; m.renderOrder = 5;
  return { mesh: m, U };
}
// every star starts at a spot on that sheet, lit in that spot's color when it's known
export function sparkFrom(S, camera, D, over) {
  const r = rng(Math.random() * 1e9 | 0), g = S.stars.geometry, from = g.attributes.from, tint = g.attributes.tint, lag = g.attributes.lag, hf = Math.tan(camera.fov * Math.PI / 360) * D, wf = hf * camera.aspect, p = new THREE.Vector3(), m = new THREE.Matrix4();
  S.grp.updateMatrixWorld(); camera.updateMatrixWorld(); m.copy(S.grp.matrixWorld).invert().multiply(camera.matrixWorld);
  for (let i = 0; i < STARS; i++) { const x = r() * 2 - 1, y = r() * 2 - 1, d = Math.min(1, Math.hypot(x * .5, (y * .5 + .04) * 1.5) / 1.05); p.set(x * wf * 1.15, y * hf * 1.1 + .25, -D - 2).applyMatrix4(m); from.setXYZ(i, p.x, p.y, p.z); const w = r(); tint.setXYZ(i, 1, .72 + w * .2, .42 + w * .4); lag.setX(i, (over ? d : 1 - d) * .34 + r() * .14 + .2 - .18 * r()); }
  from.needsUpdate = tint.needsUpdate = lag.needsUpdate = true;
}

/* ---------------- the words that come back with the book ---------------- */
export function buildWords(text) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 96; const g = c.getContext('2d'); g.font = '600 52px -apple-system,system-ui,"Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(text, 384, 50, 740);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.24, .03), new THREE.MeshBasicMaterial({ map: t, color: 0xf3dfba, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false, fog: false })); m.visible = false; m.renderOrder = 20; return m;
}
