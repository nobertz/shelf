// Shared decor: instanced ivy leaves, stained glass, book spines.
import * as THREE from 'three';

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

let leafTexCache = null;
export function leafTex() {
  if (leafTexCache) return leafTexCache;
  leafTexCache = canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    // ivy-like leaf: pointed heart shape
    g.beginPath();
    g.moveTo(64, 120);
    g.bezierCurveTo(20, 96, 6, 60, 22, 34);
    g.bezierCurveTo(30, 22, 46, 26, 52, 32);
    g.bezierCurveTo(54, 18, 60, 8, 64, 4);
    g.bezierCurveTo(68, 8, 74, 18, 76, 32);
    g.bezierCurveTo(82, 26, 98, 22, 106, 34);
    g.bezierCurveTo(122, 60, 108, 96, 64, 120);
    const gr = g.createRadialGradient(64, 70, 4, 64, 70, 70);
    gr.addColorStop(0, '#8fc25a'); gr.addColorStop(.6, '#4f8a32'); gr.addColorStop(1, '#2c5a1e');
    g.fillStyle = gr; g.fill();
    g.strokeStyle = 'rgba(210,240,170,.55)'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(64, 116); g.lineTo(64, 14); g.stroke();
    g.lineWidth = 1.4;
    for (const [x, y] of [[30, 48], [98, 48], [40, 84], [88, 84]]) { g.beginPath(); g.moveTo(64, y + 22); g.quadraticCurveTo((64 + x) / 2, y + 6, x, y); g.stroke(); }
  });
  return leafTexCache;
}

// Build one InstancedMesh of leaves from a list of {p:Vector3, n:Vector3 (facing), s:size, tint:0..1}
export function leafMesh(list, opts = {}) {
  const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, .5, 0);
  const mat = new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: .45, side: THREE.DoubleSide, roughness: .6, metalness: 0, emissive: 0x0c1a06 });
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), col = new THREE.Color();
  list.forEach((L, i) => {
    e.set(L.rx ?? (Math.random() - .5) * 1.2, L.ry ?? (Math.random() - .5) * 2.4, L.rz ?? (Math.PI + (Math.random() - .5) * 1.6));
    q.setFromEuler(e); sc.setScalar(L.s);
    m.compose(L.p, q, sc); mesh.setMatrixAt(i, m);
    const t = L.tint ?? Math.random();
    col.setHSL(.22 + t * .09, .5 + t * .2, .5 + t * .28); mesh.setColorAt(i, col);
  });
  mesh.castShadow = !!opts.shadow; mesh.receiveShadow = true;
  mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return mesh;
}

// A drooping vine strand from `start`, hanging `len` downward with sway; pushes leaves into `out`.
export function vineStrand(out, start, len, size = .1, density = 9, drift = .25) {
  const n = Math.max(3, Math.round(len * density));
  let x = start.x, z = start.z; const ph = Math.random() * 6;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    x = start.x + Math.sin(k * 5 + ph) * drift * k;
    const y = start.y - k * len;
    out.push({ p: new THREE.Vector3(x + (Math.random() - .5) * size * .8, y, z + (Math.random() - .2) * size * .8), s: size * (1.05 - k * .45) * (.8 + Math.random() * .4) });
  }
}
// Leaves scattered along a polyline (for draping over arches and tops)
export function vineAlong(out, pts, perUnit = 14, size = .1, spread = .08) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], d = a.distanceTo(b), n = Math.max(1, Math.round(d * perUnit));
    for (let j = 0; j < n; j++) {
      const p = a.clone().lerp(b, j / n);
      p.x += (Math.random() - .5) * spread; p.y += (Math.random() - .5) * spread; p.z += Math.random() * spread * .6;
      out.push({ p, s: size * (.7 + Math.random() * .6) });
    }
  }
}

export function stainedGlassTex() {
  return canvasTex(384, 768, (g, w, h) => {
    const W = 168, H = 336; // compute cells at reduced res, upscale
    const pts = [];
    const pal = ['#f4b841', '#e89a2c', '#f6d37a', '#7fb04a', '#4c8a3a', '#2f6b3a', '#b8452f', '#d06a2a', '#3f6fa8', '#f2e4b0', '#9fc75a', '#c98a2e'];
    for (let i = 0; i < 70; i++) pts.push([Math.random() * W, Math.random() * H, pal[Math.random() * pal.length | 0]]);
    // a central rose medallion
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([W / 2 + Math.cos(a) * W * .19, H * .27 + Math.sin(a) * W * .19, i % 2 ? '#b8452f' : '#f4b841']); }
    pts.push([W / 2, H * .27, '#3f6fa8']);
    const img = g.createImageData(W, H), d = img.data;
    const cs = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let b1 = 1e9, b2 = 1e9, bc = null;
      for (const p of pts) { const dd = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (dd < b1) { b2 = b1; b1 = dd; bc = p[2]; } else if (dd < b2) b2 = dd; }
      const i = (y * W + x) * 4; const edge = Math.sqrt(b2) - Math.sqrt(b1) < 2.1;
      if (edge) { d[i] = 30; d[i + 1] = 22; d[i + 2] = 14; d[i + 3] = 255; continue; }
      const c = cs(bc); const n = (Math.random() - .5) * 18 + (1 - Math.sqrt(b1) / 24) * 22;
      d[i] = Math.min(255, c[0] + n); d[i + 1] = Math.min(255, c[1] + n); d[i + 2] = Math.min(255, c[2] + n); d[i + 3] = 255;
    }
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; tmp.getContext('2d').putImageData(img, 0, 0);
    g.imageSmoothingEnabled = true; g.drawImage(tmp, 0, 0, w, h);
    // lead frame: arch outline, mullions and transoms
    g.strokeStyle = '#1e160e'; g.lineWidth = 14;
    g.beginPath(); g.moveTo(7, h); g.lineTo(7, w / 2); g.arc(w / 2, w / 2, w / 2 - 7, Math.PI, 0); g.lineTo(w - 7, h); g.closePath(); g.stroke();
    g.lineWidth = 9;
    g.beginPath(); g.moveTo(w / 2, w * .55); g.lineTo(w / 2, h); g.stroke();
    for (const y of [h * .48, h * .74]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.beginPath(); g.arc(w / 2, w * .54, w * .22, 0, Math.PI * 2); g.stroke();
    // soft daylight bloom in the middle
    const gr = g.createRadialGradient(w / 2, h * .42, 10, w / 2, h * .42, h * .6);
    gr.addColorStop(0, 'rgba(255,250,220,.22)'); gr.addColorStop(1, 'rgba(255,250,220,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // arch mask
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, w / 2); g.arc(w / 2, w / 2, w / 2, Math.PI, 0); g.lineTo(w, h); g.closePath(); g.fill();
  });
}

export function spinesTex() {
  return canvasTex(512, 1024, (g, w, h) => {
    g.fillStyle = '#1e1008'; g.fillRect(0, 0, w, h);
    const rows = 7, rh = h / rows;
    const cols = ['#5a1d14', '#2c3d2a', '#6b4a1e', '#1f2a3d', '#7a2f1c', '#3d2a14', '#4a3a24', '#26322a', '#5e3b1c', '#2e1f33', '#3a4a2a'];
    for (let r = 0; r < rows; r++) {
      let x = 6; const by = (r + 1) * rh - 14;
      while (x < w - 10) {
        if (Math.random() < .04) { // a leaning book
          const bw = 16, bh = rh * .7; g.save(); g.translate(x, by); g.rotate(-.25); g.fillStyle = cols[Math.random() * cols.length | 0]; g.fillRect(0, -bh, bw, bh); g.restore(); x += 30; continue;
        }
        const bw = 12 + Math.random() * 22, bh = rh * (.62 + Math.random() * .3);
        g.fillStyle = cols[Math.random() * cols.length | 0]; g.fillRect(x, by - bh, bw, bh);
        g.fillStyle = 'rgba(220,170,80,.55)'; g.fillRect(x + 2, by - bh + 10, bw - 4, 3); g.fillRect(x + 2, by - 18, bw - 4, 3);
        if (bw > 22) { g.fillStyle = 'rgba(220,170,80,.4)'; g.fillRect(x + bw / 2 - 1, by - bh * .7, 2, bh * .35); }
        g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 2, by - bh, 3, bh);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + bw - 3, by - bh, 3, bh);
        x += bw + (Math.random() < .1 ? 14 : 1);
      }
      g.fillStyle = '#4a2c16'; g.fillRect(0, by, w, 14); g.fillStyle = 'rgba(255,200,120,.15)'; g.fillRect(0, by, w, 2);
    }
  });
}
