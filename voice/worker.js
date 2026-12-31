/* The light reading voices, at work. This runs apart from the page so nothing on screen stutters while it thinks.
   The voices are KittenTTS nano 0.8 (Apache 2.0), run by onnxruntime (MIT). Sounds for the words come from g2p.js.
   Messages in: {t:'get'} download what's missing · {t:'say',id,text,who,speed,quick} · {t:'drop',id}: everything asked for before id isn't wanted.
   Messages out: {t:'got',f} how far the download is · {t:'ready'} · {t:'part',id,pcm,at,last} a stretch of speech · {t:'bad',why,id} */
import * as ort from './ort.mjs?v=1';
import { loadWords, sounds } from './g2p.js?v=1';
const KEEP = 'bad-books-voices-1', RATE = 24000, HOP = 600, FILES = [['voice.onnx.gz', 25982285], ['ort.wasm.gz', 3050474], ['words.gz', 1894147], ['styles.bin.gz', 754564]], ALL = FILES.reduce((n, f) => n + f[1], 0);
const CH = " !,.:;?abdefhijklmnopstuvwzæðŋɐɑɔəɚɛɜɡɪɹɾʃʊʌʒʔˈˌːθᵻ—…", ID = [16, 5, 3, 4, 2, 1, 6, 43, 44, 46, 47, 48, 50, 51, 52, 53, 54, 55, 56, 57, 58, 61, 62, 63, 64, 65, 68, 72, 81, 112, 70, 69, 76, 83, 85, 86, 87, 92, 102, 123, 125, 131, 135, 138, 147, 148, 156, 157, 158, 119, 177, 9, 10], TOK = new Map([...CH].map((c, i) => [c, ID[i]]));
const BASE = [1.05, .84], TOP = [1.2, .96];   // each voice's own pace at "normal speed", and the quickest it can go before it mumbles. Past that the sound itself is sped up
let run = null, styles = null, busy = false, dropped = 0; const jobs = [];
const url = n => new URL('./' + n, import.meta.url).href;

async function get() {
  const box = await caches.open(KEEP); let done = 0, told = 0;
  for (const [n, size] of FILES) {
    if (await box.match(url(n))) { done += size; postMessage({ t: 'got', f: done / ALL }); continue; }
    const res = await fetch(url(n), { cache: 'no-store' }); if (!res.ok) throw Error('download ' + res.status);
    const bits = []; let got = 0; const r = res.body.getReader();
    for (;;) { const { done: end, value } = await r.read(); if (end) break; bits.push(value); got += value.length; const now = performance.now(); if (now - told > 120) { told = now; postMessage({ t: 'got', f: Math.min(1, (done + got) / ALL) }); } }
    if (got !== size) throw Error('download cut short');   // (never keep half a file)
    await box.put(url(n), new Response(new Blob(bits), { headers: { 'content-type': 'application/octet-stream', 'content-length': String(size) } })); done += size;
  }
  postMessage({ t: 'got', f: 1 });
}
async function open(n) { const r = await (await caches.open(KEEP)).match(url(n)); if (!r) throw Error('missing ' + n); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
async function ready() {
  if (run) return; await get();
  loadWords(await new Response(await open('words.gz')).text()); styles = new Float32Array(await open('styles.bin.gz'));
  ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmBinary = await open('ort.wasm.gz'); ort.env.logLevel = 'error';
  let m = new Uint8Array(await open('voice.onnx.gz')); run = await ort.InferenceSession.create(m, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' }); m = null; ort.env.wasm.wasmBinary = undefined;
}
// one stretch of sounds -> speech, with when each sound starts (in samples)
async function speak(ph, who, speed) {
  const ids = [0], pos = []; for (let i = 0; i < ph.length; i++) { const k = TOK.get(ph[i]); pos.push(ids.length); if (k !== undefined) ids.push(k); } ids.push(10, 0);
  const row = who * 400 * 256 + Math.min(ph.length, 399) * 256;
  const out = await run.run({ input_ids: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), style: new ort.Tensor('float32', styles.slice(row, row + 256), [1, 256]), speed: new ort.Tensor('float32', [speed], [1]) });
  const w = out.waveform.data, d = out.duration.data, sum = [0]; for (let i = 0; i < d.length; i++) sum.push(sum[i] + Number(d[i]) * HOP);
  return { w, when: i => sum[pos[i]] || 0 };
}
// speech played quicker without going squeaky: short overlapping slices, each picked from where it best lines up with the last (WSOLA)
function quicken(x, by) {
  if (by < 1.02 || x.length < 3000) return x; const H = 360, S = 200, win = Float32Array.from({ length: H * 2 }, (_, i) => .5 - .5 * Math.cos(Math.PI * i / H)), N = Math.floor((x.length - H * 3 - S * 2) / (H * by)); if (N < 2) return x;
  const y = new Float32Array((N + 1) * H + H); let at = 0; for (let i = 0; i < H; i++) y[i] = x[i];
  for (let n = 0; n <= N; n++) {
    let best = at; if (n) { const want = at + H, mid = Math.round(n * H * by); let top = -1e9; for (let c = Math.max(0, mid - S); c <= mid + S; c += 2) { if (c + H * 2 > x.length) break; let q = 0, e = 1e-6; for (let i = 0; i < H; i += 3) { q += x[c + i] * x[want + i]; e += x[c + i] * x[c + i]; } q /= Math.sqrt(e); if (q > top) { top = q; best = c; } } }
    for (let i = 0; i < H * 2; i++) { const o = n * H + i; if (o < y.length) y[o] = n || i >= H ? y[o] + (x[best + i] || 0) * win[i] : x[best + i]; } at = best;
  }
  return y;
}
// a long sentence is made in stretches, broken at its own pauses, so the first of it is ready sooner
function cut(ph, most) {
  const out = []; let a = 0;
  while (ph.length - a > most) {
    let b = -1; for (let i = a + Math.min(28, most >> 1); i < Math.min(ph.length - 14, a + most); i++) if (/[,;:—…]/.test(ph[i]) && ph[i + 1] === ' ') { b = i + 2; if (out.length === 0 && i - a > most * .55) break; }
    if (b < 0 && ph.length - a > 330) { b = ph.lastIndexOf(' ', a + 300) + 1; if (b <= a) b = a + 300; }
    if (b < 0) { const i = ph.slice(a + most).search(/[,;:—…] /); if (i < 0 || ph.length - (a + most + i) < 16) break; b = a + most + i + 2; if (b - a > 330) b = ph.lastIndexOf(' ', a + 300) + 1; }
    out.push([a, b]); a = b;
  }
  out.push([a, ph.length]); return out;
}
async function say(j) {
  const { ph, at } = sounds(j.text); if (!/[a-zɑɔæɛɪʊʌɜəɐɚᵻ]/.test(ph)) { postMessage({ t: 'part', id: j.id, pcm: new Float32Array(0), at: [], last: true, took: 0 }); return; }
  const bits = cut(ph, j.quick ? 70 : 130), tiny = at.length < 3;
  for (let n = 0; n < bits.length; n++) {
    if (j.id < dropped) return; const [a, b] = bits[n], t0 = performance.now(), last = n === bits.length - 1;
    const pace = BASE[j.who] * j.speed * (tiny ? .86 : 1), own = Math.min(pace, TOP[j.who]), { w, when } = await speak(ph.slice(a, b).trimEnd(), j.who, own);
    // the quiet at each end goes; what comes between sentences is up to the player
    let s = 0, e = w.length - 1, top = 0; while (s < e && Math.abs(w[s]) < .008) s++; while (e > s && Math.abs(w[e]) < .006) e--;
    s = Math.max(0, s - 480); e = Math.min(w.length, e + (last ? 960 : 2200)); const cutout = w.slice(s, e), pcm = quicken(cutout, pace / own), by = cutout.length / pcm.length; for (let i = 0; i < pcm.length; i++) { const v = Math.abs(pcm[i]); if (v > top) top = v; }
    const gain = top > .95 ? .95 / top : tiny && top > .02 && top < .6 ? Math.min(2.2, .6 / top) : 1; if (gain !== 1) for (let i = 0; i < pcm.length; i++) pcm[i] *= gain;
    for (let i = 0; i < 120 && i < pcm.length; i++) { pcm[i] *= i / 120; pcm[pcm.length - 1 - i] *= i / 120; }
    const marks = at.filter(x => x[1] >= a && x[1] < b).map(([c, p]) => [c, Math.max(0, (when(p - a) - s) / by / RATE)]);
    postMessage({ t: 'part', id: j.id, pcm, at: marks, last, took: (performance.now() - t0) / 1000 }, [pcm.buffer]);
    await new Promise(r => setTimeout(r));   // (let a "never mind" in)
  }
}
async function work() {
  if (busy) return; busy = true;
  while (jobs.length) { const j = jobs.shift(); if (j.id < dropped) continue; try { await ready(); await say(j); } catch (e) { postMessage({ t: 'bad', id: j.id, why: String(e && e.message || e) }); } }
  busy = false;
}
onmessage = async ({ data: m }) => {
  if (m.t === 'get') { try { await ready(); postMessage({ t: 'ready' }); } catch (e) { postMessage({ t: 'bad', why: String(e && e.message || e) }); } }
  else if (m.t === 'say') { jobs.push(m); work(); }
  else if (m.t === 'drop') dropped = m.id;
};
