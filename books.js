/* Shelf: books that aren't PDFs (EPUB, plain text, Markdown, HTML, CBZ comics).
   Each format is parsed into simple blocks, typeset into real pages on a canvas, and handed to the app
   as a document that behaves like a pdf.js one (numPages, getPage, render, getTextContent, getOutline),
   so the reader, search, highlights, thumbnails and the 3D rooms all work unchanged.
   Reflowable books also map between pages and character positions, so highlights, bookmarks, your place
   and torn-out pages survive a change of text size. */
(function () {
  'use strict';
  const PAGE_W = 360, PAGE_H = 576, M_L = 30, M_R = 30, M_T = 40, M_B = 46, CW = PAGE_W - M_L - M_R, CH = PAGE_H - M_T - M_B;
  const FONTS = {
    serif: '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif',
    sans: 'system-ui,-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif',
    mono: 'ui-monospace,Menlo,Consolas,"Courier New",monospace',
  };
  const INK = '#1b1a18';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------------- formats ---------------- */
  const EXT = {
    epub: 'epub', txt: 'txt', text: 'txt', md: 'md', markdown: 'md', html: 'html', htm: 'html', xhtml: 'html', pdf: 'pdf',
    mobi: 'mobi', azw: 'mobi', azw3: 'mobi', azw4: 'mobi', kf8: 'mobi', prc: 'mobi', pdb: 'mobi',
    docx: 'docx', docm: 'docx', dotx: 'docx', odt: 'odt', rtf: 'rtf', fb2: 'fb2',
    cbz: 'cbz', cbr: 'cbr', cbt: 'cbt', zip: 'cbz', rar: 'cbr', tar: 'cbt',
  };
  const MIME = {
    epub: 'application/epub+zip', txt: 'text/plain', md: 'text/markdown', html: 'text/html', pdf: 'application/pdf',
    mobi: 'application/x-mobipocket-ebook', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    odt: 'application/vnd.oasis.opendocument.text', rtf: 'application/rtf', fb2: 'application/x-fictionbook+xml',
    cbz: 'application/vnd.comicbook+zip', cbr: 'application/vnd.comicbook-rar', cbt: 'application/x-cbt',
  };
  const FILE_EXT = { epub: 'epub', txt: 'txt', md: 'md', html: 'html', pdf: 'pdf', mobi: 'mobi', docx: 'docx', odt: 'odt', rtf: 'rtf', fb2: 'fb2', cbz: 'cbz', cbr: 'cbr', cbt: 'cbt' };
  function formatOf(name, type) {
    if (/\.fb2\.zip$/i.test(name || '')) return 'fb2';
    const e = ((name || '').match(/\.([a-z0-9]+)$/i) || [])[1];
    if (e && EXT[e.toLowerCase()]) return EXT[e.toLowerCase()];
    type = type || '';
    if (/pdf/i.test(type)) return 'pdf'; if (/epub/i.test(type)) return 'epub'; if (/markdown/i.test(type)) return 'md';
    if (/wordprocessingml/i.test(type)) return 'docx'; if (/opendocument\.text/i.test(type)) return 'odt'; if (/rtf/i.test(type)) return 'rtf';
    if (/mobipocket|kindle|azw/i.test(type)) return 'mobi'; if (/fictionbook/i.test(type)) return 'fb2';
    if (/comicbook-rar|x-rar|vnd\.rar/i.test(type)) return 'cbr'; if (/comicbook|cbz/i.test(type)) return 'cbz';
    if (/html/i.test(type)) return 'html'; if (/^text\//i.test(type)) return 'txt';
    return null;
  }

  /* ---------------- zip ---------------- */
  async function inflate(u8) {
    const ds = new DecompressionStream('deflate-raw');
    const out = new Blob([u8]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(out).arrayBuffer());
  }
  function openZip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let eocd = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw Object.assign(new Error('not a zip'), { broken: true });
    const n = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
    const files = new Map(), dec = new TextDecoder();
    for (let k = 0; k < n && dv.getUint32(p, true) === 0x02014b50; k++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), size = dv.getUint32(p + 24, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      if (!name.endsWith('/')) files.set(name, { method, csize, size, off });
      p += 46 + nl + xl + cl;
    }
    async function read(name) {
      const f = files.get(name); if (!f) return null;
      const nl = dv.getUint16(f.off + 26, true), xl = dv.getUint16(f.off + 28, true), s = f.off + 30 + nl + xl;
      const raw = u8.subarray(s, s + f.csize);
      return f.method === 0 ? raw : inflate(raw);
    }
    // case-insensitive lookup (EPUBs are sloppy about this)
    const lower = new Map(); for (const k of files.keys()) lower.set(k.toLowerCase(), k);
    const find = name => files.has(name) ? name : lower.get((name || '').toLowerCase()) || null;
    return { names: [...files.keys()], read: async name => { const k = find(name); return k ? read(k) : null; }, has: name => !!find(name), text: async name => { const b = await read(find(name)); return b ? decodeMarkup(b) : null; } };
  }
  // text in the encoding it says it's in (older ebooks aren't all UTF-8)
  function decodeMarkup(u8) {
    const two = u8[0] === 0xff && u8[1] === 0xfe ? 'utf-16le' : u8[0] === 0xfe && u8[1] === 0xff ? 'utf-16be' : ''; if (two) return new TextDecoder(two).decode(u8);
    let top = ''; for (let i = 0; i < Math.min(u8.length, 200); i++) top += String.fromCharCode(u8[i]);
    const m = /^\s*<\?xml[^>]*encoding=["']([\w-]+)["']/i.exec(top);
    if (m && !/^utf-?(8|16)$/i.test(m[1])) try { return new TextDecoder(m[1]).decode(u8); } catch (e) { }
    return new TextDecoder().decode(u8);
  }
  // does a job for each thing, a few at a time, so a book with hundreds of pictures doesn't unpack them all at once
  async function few(list, n, f) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) { const k = i++; await f(list[k], k); } })); }
  async function sizeUp(images, z, dropBad) { await few([...images], 6, async ([k, v]) => { const b = await z.read(k).catch(() => null), s = b && imgSize(b); v.w = s && s.w || 600; v.h = s && s.h || 800; if (dropBad) v.bad = !s; }); }

  /* ---------------- images ---------------- */
  function imgSize(b) {
    try {
      if (b[0] === 0x89 && b[1] === 0x50) return { w: (b[16] << 24 | b[17] << 16 | b[18] << 8 | b[19]) >>> 0, h: (b[20] << 24 | b[21] << 16 | b[22] << 8 | b[23]) >>> 0 };
      if (b[0] === 0x47 && b[1] === 0x49) return { w: b[6] | b[7] << 8, h: b[8] | b[9] << 8 };
      if (b[0] === 0xff && b[1] === 0xd8) {
        let i = 2;
        while (i < b.length) {
          if (b[i] !== 0xff) { i++; continue; }
          const m = b[i + 1]; if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
          const len = b[i + 2] << 8 | b[i + 3];
          if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b[i + 5] << 8 | b[i + 6], w: b[i + 7] << 8 | b[i + 8] };
          i += 2 + len;
        }
      }
      if (b[0] === 0x52 && b[8] === 0x57) { // WEBP
        const t = String.fromCharCode(b[12], b[13], b[14], b[15]);
        if (t === 'VP8 ') return { w: (b[26] | b[27] << 8) & 0x3fff, h: (b[28] | b[29] << 8) & 0x3fff };
        if (t === 'VP8L') { const v = b[21] | b[22] << 8 | b[23] << 16 | b[24] << 24; return { w: (v & 0x3fff) + 1, h: (v >> 14 & 0x3fff) + 1 }; }
        if (t === 'VP8X') return { w: 1 + (b[24] | b[25] << 8 | b[26] << 16), h: 1 + (b[27] | b[28] << 8 | b[29] << 16) };
      }
    } catch (e) { }
    return null;
  }
  const mimeOf = n => /\.png$/i.test(n) ? 'image/png' : /\.gif$/i.test(n) ? 'image/gif' : /\.webp$/i.test(n) ? 'image/webp' : /\.svg$/i.test(n) ? 'image/svg+xml' : 'image/jpeg';
  async function decodeImage(bytes, name) {
    const blob = new Blob([bytes], { type: mimeOf(name || '') });
    try { if (!/svg/.test(blob.type) && window.createImageBitmap) return await createImageBitmap(blob); } catch (e) { }
    const url = URL.createObjectURL(blob);
    try { return await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; }); }
    finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }

  /* ---------------- HTML → blocks ---------------- */
  // A tiny stylesheet reader: enough to catch centered titles, italic/bold classes, hidden things, indents and page breaks.
  // (v108) A rule like `header p {text-align: center}` used to go by its last part only, so it centered every paragraph in the
  // book. Now the whole selector has to match. `old` still answers the old way: books laid out before v108 need it once, to
  // carry your place, highlights and bookmarks over to the new pages. `changed` says whether the two ever disagree.
  const LOOKS = ['display', 'visibility', 'font-weight', 'font-style', 'font-variant', 'page-break-before', 'break-before', 'text-align', 'text-indent', 'margin-left', 'padding-left'];
  function Styles(legacy) { return { old: new Map(), by: new Map(), n: 0, legacy: !!legacy, changed: false, memo: new Map() }; }
  const propsOf = t => { const o = {}; for (const d of t.split(';')) { const i = d.indexOf(':'); if (i > 0) o[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).replace(/!\s*important/i, '').trim().toLowerCase(); } return o; };
  // leaves out rules that aren't for a screen: @media print, or a particular Kindle
  function forScreen(t) {
    let out = '', i = 0; const re = /@media\b([^{]*)\{/gi; let m;
    while ((re.lastIndex = i, m = re.exec(t))) { out += t.slice(i, m.index); let d = 1, j = re.lastIndex; while (j < t.length && d) { const c = t.charCodeAt(j++); if (c === 123) d++; else if (c === 125) d--; } if (!/\bprint\b|amzn-|\bspeech\b|prefers-color-scheme\s*:\s*dark/i.test(m[1]) || /\bnot\s+(print|amzn)/i.test(m[1])) out += t.slice(re.lastIndex, j - 1); i = j; }
    return out + t.slice(i);
  }
  function parseCSS(text, R) {
    text = (text || '').replace(/\/\*[\s\S]*?\*\//g, ''); let m; R.memo.clear();
    const re = /([^{}@]+)\{([^{}]*)\}/g;
    while ((m = re.exec(text))) {
      const props = {}; for (const d of m[2].split(';')) { const i = d.indexOf(':'); if (i > 0) props[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim().toLowerCase(); }
      for (let sel of m[1].split(',')) {
        sel = sel.trim().split(/\s+/).pop(); const mm = sel.match(/^([a-z0-9]*)((?:\.[\w-]+)*)$/i); if (!mm) continue;
        const key = (mm[1] || '').toLowerCase() + (mm[2] || '');
        R.old.set(key, Object.assign(R.old.get(key) || {}, props));
      }
    }
    if (R.legacy) return;
    const now = forScreen(text); re.lastIndex = 0;
    while ((m = re.exec(now))) {
      const props = propsOf(m[2]); if (!LOOKS.some(k => k in props)) continue;
      for (const raw of m[1].split(',')) {
        const sel = raw.trim().replace(/\s+/g, ' '); if (!sel || /::|:(hover|active|focus|visited|link|before|after|first-letter|first-line)/i.test(sel)) continue;
        const last = sel.split(/[\s>+~]+/).pop(), c = /\.([\w-]+)/.exec(last), id = /#([\w-]+)/.exec(last), t = /^[a-z][a-z0-9]*/i.exec(last); if (!c && !id && !t) continue;
        const key = c ? '.' + c[1] : id ? '#' + id[1] : t[0].toLowerCase();
        const r = { sel: /^[a-z][a-z0-9]*$|^\.[\w-]+$/i.test(sel) ? null : sel, w: (sel.match(/#/g) || []).length * 1e4 + (sel.match(/[.:[]/g) || []).length * 100 + sel.split(/[\s>+~]+/).filter(x => /^[a-z]/i.test(x)).length, n: R.n++, props };
        if (!R.by.has(key)) R.by.set(key, []); R.by.get(key).push(r);
      }
    }
  }
  const inlineStyle = (el, out) => { const st = el.getAttribute('style'); if (st) Object.assign(out, propsOf(st)); return out; };
  function oldStyleOf(el, R) {
    const tag = el.tagName.toLowerCase(), out = {}, add = k => { const r = R.old.get(k); if (r) Object.assign(out, r); };
    add(tag); for (const c of (el.getAttribute('class') || '').split(/\s+/)) if (c) { add('.' + c); add(tag + '.' + c); }
    const st = el.getAttribute('style'); if (st) for (const d of st.split(';')) { const i = d.indexOf(':'); if (i > 0) out[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim().toLowerCase(); }
    return out;
  }
  function styleOf(el, R) {
    if (!R.old.size && !R.by.size) return inlineStyle(el, {});
    if (R.legacy) return oldStyleOf(el, R);
    const tag = el.tagName.toLowerCase(), cls = el.getAttribute('class') || '', id = el.id, memo = tag + '|' + cls + '|' + id; let got = R.memo.get(memo);
    if (!got) { const l = [...(R.by.get(tag) || [])]; for (const c of new Set(cls.split(/\s+/))) if (c) l.push(...(R.by.get('.' + c) || [])); if (id) l.push(...(R.by.get('#' + id) || [])); l.sort((a, b) => a.w - b.w || a.n - b.n); R.memo.set(memo, got = { l, plain: l.every(r => !r.sel), one: null }); }
    let out; if (got.plain && got.one) out = { ...got.one };
    else {
      out = {}; for (const r of got.l) { if (r.sel) { if (r.dead) continue; let y = false; try { y = el.matches(r.sel); } catch (e) { r.dead = true; } if (!y) continue; } Object.assign(out, r.props); }
      if (got.plain) got.one = { ...out };
    }
    inlineStyle(el, out);
    if (!R.changed) { const o = oldStyleOf(el, R); for (const k of LOOKS) if ((o[k] || '').replace(/\s*!important/, '') !== (out[k] || '')) { R.changed = true; break; } }
    return out;
  }
  const BLOCK = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'aside', 'nav', 'main', 'body', 'blockquote', 'li', 'ul', 'ol', 'dl', 'dt', 'dd', 'pre', 'table', 'tbody', 'thead', 'tfoot', 'tr', 'figure', 'figcaption', 'center', 'hgroup', 'address', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'caption']);
  const SKIP = new Set(['script', 'style', 'head', 'title', 'noscript', 'iframe', 'object', 'audio', 'video', 'button', 'input', 'select', 'textarea', 'math', 'rp', 'rt']);
  const HEAD = { h1: 1.55, h2: 1.35, h3: 1.18, h4: 1.06, h5: 1, h6: 1 };

  // Walks a parsed document and appends blocks. `img(src)` resolves an image reference to a key.
  function htmlBlocks(doc, out, opts) {
    const rules = opts.rules || Styles(), anchors = opts.anchors, path = opts.path || '';
    let para = null;
    const flush = () => {
      if (para && para.runs.some(r => r.br || /\S/.test(r.s))) {
        trimRuns(para.runs);
        // a short line in big type (old Kindle books, some web pages) is really a heading
        if (!para.head) { const txt = para.runs.map(r => r.s || '').join('').trim(); if (txt.length && txt.length < 90 && para.runs.every(r => r.br || !/\S/.test(r.s) || (r.sz || 1) >= 1.2)) { para.head = 'h2'; para.b = true; para.al = para.al || 'c'; } }
        out.push(para);
      }
      para = null;
    };
    const ensure = st => { if (!para) para = { t: 'p', runs: [], al: st.al, ind: st.ind, ml: st.ml, sz: st.sz, b: st.b, i: st.i, pre: st.pre, head: st.head, list: st.list, ids: [] }; return para; };
    const mark = id => { if (!id || !anchors) return; anchors.set(path + '#' + id, { block: out.length + (para ? 0 : 0), pending: true, para: !!para, ref: para }); };
    const pendingIds = [];
    function walk(node, st) {
      if (node.nodeType === 3) {
        let s = node.nodeValue; if (!s) return;
        if (!st.pre) s = s.replace(/[\s\u00a0]+/g, m => /\u00a0/.test(m) && !/[\n\t ]/.test(m) ? '\u00a0' : ' ');
        if (!para && !/\S/.test(s)) return;
        const p = ensure(st);
        if (pendingIds.length) { p.ids.push(...pendingIds.splice(0)); }
        p.runs.push({ s, b: st.b, i: st.i, m: st.m, sup: st.sup, sub: st.sub, sz: st.isz || 1, caps: st.caps });
        return;
      }
      if (node.nodeType !== 1) return;
      const el = node, tag = el.tagName.toLowerCase().replace(/^.*:/, '');
      if (SKIP.has(tag)) return;
      const css = styleOf(el, rules);
      if (css.display === 'none' || css.visibility === 'hidden') return;
      if (el.getAttribute('epub:type') === 'pagebreak' || el.getAttribute('role') === 'doc-pagebreak') return;
      // <mbp:pagebreak/> in Kindle books: a browser treats it as a tag that wraps everything after it, so keep walking inside
      if (tag === 'pagebreak') { flush(); out.push({ t: 'pb' }); for (let c = el.firstChild; c; c = c.nextSibling) walk(c, st); return; }
      const id0 = el.getAttribute('id') || (tag === 'a' && el.getAttribute('name')), id = id0 && (path ? path + '#' + id0 : id0);
      if (id && anchors) { if (para) para.ids.push(id); else pendingIds.push(id); }
      const s2 = Object.assign({}, st);
      if (/bold|[6-9]00/.test(css['font-weight'] || '')) s2.b = true; else if (/normal|[1-4]00/.test(css['font-weight'] || '')) s2.b = false;
      if (/italic|oblique/.test(css['font-style'] || '')) s2.i = true; else if (css['font-style'] === 'normal') s2.i = false;
      if (css['font-variant'] === 'small-caps') s2.caps = true;
      if (tag === 'b' || tag === 'strong') s2.b = true;
      if (tag === 'i' || tag === 'em' || tag === 'cite' || tag === 'var' || tag === 'dfn') s2.i = !st.i || tag !== 'em' ? true : false;
      if (tag === 'code' || tag === 'tt' || tag === 'kbd' || tag === 'samp') s2.m = true;
      if (tag === 'sup') s2.sup = true; if (tag === 'sub') s2.sub = true;
      if (tag === 'small') s2.isz = (st.isz || 1) * .85;
      if (tag === 'big') s2.isz = (st.isz || 1) * 1.2;
      if (tag === 'font' && el.getAttribute('size')) { const v = el.getAttribute('size'), n = /^[+-]/.test(v) ? 3 + +v : +v; s2.isz = ({ 1: .8, 2: .9, 3: 1, 4: 1.12, 5: 1.28, 6: 1.5, 7: 1.75 })[clamp(n | 0, 1, 7)] || 1; }
      if (tag === 'br') { const p = ensure(st); p.runs.push({ br: true, s: '' }); return; }
      if (tag === 'hr') { flush(); out.push({ t: 'hr' }); return; }
      if (tag === 'img' || tag === 'image') {
        const src = el.getAttribute('src') || el.getAttribute('xlink:href') || el.getAttribute('href') || (el.getAttribute('recindex') ? 'recindex:' + el.getAttribute('recindex') : null);
        const key = src && opts.img ? opts.img(src) : null;
        if (key) { flush(); out.push({ t: 'img', key, alt: el.getAttribute('alt') || '', ids: pendingIds.splice(0) }); }
        return;
      }
      if (tag === 'svg') { // cover pages are often an <svg> wrapping one <image>
        const im = el.querySelector('image'); if (im) walk(im, st); return;
      }
      const block = BLOCK.has(tag) || /^(block|list-item|table)/.test(css.display || '');
      if (block) {
        flush();
        if (/always|page|left|right/.test(css['page-break-before'] || css['break-before'] || '')) out.push({ t: 'pb' });
        const aa = (el.getAttribute('align') || '').toLowerCase(); if (aa && !css['text-align']) css['text-align'] = aa;
        const al = /center/.test(css['text-align'] || '') || tag === 'center' ? 'c' : /right/.test(css['text-align'] || '') ? 'r' : /left|start/.test(css['text-align'] || '') ? 'l' : /justify/.test(css['text-align'] || '') ? 'j' : null;
        if (al) s2.al = al;
        if (HEAD[tag]) { s2.head = tag; s2.sz = HEAD[tag]; s2.b = true; s2.al = al || (+tag[1] <= 2 ? 'c' : 'l'); }
        if (tag === 'blockquote') s2.ml = (st.ml || 0) + 1.4;
        if (tag === 'ul' || tag === 'ol') { s2.ml = (st.ml || 0) + 1.3; s2.list = { type: tag, n: +(el.getAttribute('start') || 1) }; }
        if (tag === 'dd') s2.ml = (st.ml || 0) + 1.3;
        if (tag === 'pre') { s2.pre = true; s2.m = true; }
        if (tag === 'figcaption' || tag === 'caption') { s2.al = 'c'; s2.isz = .88; }
        const ti = css['text-indent']; if (ti != null) s2.ind = /^-?0/.test(ti) && !/^0?\.\d/.test(ti) ? 0 : parseFloat(ti) > 0 ? 1.2 : 0;
        const ml = css['margin-left'] || css['padding-left']; if (ml && /em/.test(ml) && tag !== 'ul' && tag !== 'ol' && tag !== 'blockquote') s2.ml = (st.ml || 0) + clamp(parseFloat(ml) || 0, 0, 4);
        if (tag === 'li' && st.list) {
          const L = st.list, p = ensure(s2); p.bullet = L.type === 'ol' ? (L.n++) + '.' : '•';
        }
      }
      for (let c = el.firstChild; c; c = c.nextSibling) walk(c, s2);
      if (block) flush();
    }
    walk(doc.body || doc.documentElement, { al: null, ind: null, ml: 0, sz: 1 });
    flush();
  }
  function trimRuns(runs) {
    while (runs.length && !runs[0].br && !/\S/.test(runs[0].s)) runs.shift();
    while (runs.length && !runs[runs.length - 1].br && !/\S/.test(runs[runs.length - 1].s)) runs.pop();
    if (runs.length && !runs[0].br) runs[0].s = runs[0].s.replace(/^\s+/, '');
    if (runs.length && !runs[runs.length - 1].br) runs[runs.length - 1].s = runs[runs.length - 1].s.replace(/\s+$/, '');
  }
  function parseHTML(text) { return new DOMParser().parseFromString(text, 'text/html'); }

  /* ---------------- EPUB ---------------- */
  const dirOf = p => p.includes('/') ? p.slice(0, p.lastIndexOf('/') + 1) : '';
  function resolve(base, href) {
    href = (href || '').split('#')[0]; try { href = decodeURIComponent(href); } catch (e) { }
    if (/^[a-z]+:/i.test(href)) return null;
    const parts = (dirOf(base) + href).split('/'), out = [];
    for (const p of parts) { if (p === '..') out.pop(); else if (p !== '.' && p !== '') out.push(p); }
    return out.join('/');
  }
  // a stray & or a blank line at the top makes strict XML readers give up on the whole file, so tidy up and try again, then read it loosely
  function xmlText(t) {
    if (t == null) throw new Error('missing part of the file');
    const go = (x, as) => new DOMParser().parseFromString(x, as), broke = d => d.getElementsByTagName('parsererror').length > 0; let d = go(t, 'application/xml'); if (!broke(d)) return d;
    t = t.replace(/^[^<]+/, '').replace(/<!DOCTYPE[^>[]*(\[[^\]]*\])?[^>]*>/i, '').replace(/&(#\d+;|#x[\da-f]+;|[a-z][a-z0-9]*;)?/gi, (m, e) => { if (!e) return '&amp;'; if (/^(#|(amp|lt|gt|quot|apos);)/.test(e)) return m; const v = go(m, 'text/html').body.textContent; return v && v !== m ? '&#' + v.codePointAt(0) + ';' : '&amp;' + e; }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
    d = go(t, 'application/xml'); return broke(d) ? go(closed(t).text, 'text/html') : d;
  }
  // (read loosely, a name keeps its prefix: "dc:title")
  const byTag = (d, name) => { const low = name.toLowerCase(); return [...d.getElementsByTagName('*')].filter(e => e.localName === name || (e.ownerDocument.contentType === 'text/html' && e.localName.replace(/^.*:/, '') === low)); };
  // XHTML may close an empty tag inside itself: <title/>, <script src=".."/>, <i/>. Read as a web page, it stays open and swallows
  // the rest of the chapter, so write the closing tag out
  const VOID = /^(?:area|base|br|col|embed|hr|img|image|input|link|meta|param|source|track|wbr)$/i;
  function closed(t) { let odd = false; const text = t.replace(/<([a-z][\w:-]*)((?:\s+[^<>"']*(?:"[^"]*"|'[^']*'))*\s*)\/>/gi, (m, tag, at) => { if (VOID.test(tag) || /^(svg|path|rect|circle|use|g|line|polygon|polyline|ellipse|stop)$/i.test(tag)) return m; if (!/^a$/i.test(tag)) odd = true; return `<${tag}${at}></${tag}>`; }); return { text, odd }; }
  async function parseEPUB(buf, legacy) {
    const z = openZip(buf);
    // bought from a store that locks its books: the chapters are scrambled, so say so instead of showing nonsense. (Scrambled fonts are harmless)
    const enc = z.has('META-INF/encryption.xml') ? await z.text('META-INF/encryption.xml').catch(() => '') : '';
    if (z.has('META-INF/rights.xml') && /adept|adobe/i.test(await z.text('META-INF/rights.xml').catch(() => '') || '') || z.has('META-INF/sinf.xml') || z.has('META-INF/license.lcpl') || [...(enc || '').matchAll(/<(?:\w+:)?CipherReference[^>]*URI=["']([^"']+)["']/gi)].some(m => /\.(x?html?|xml|opf|css)$/i.test(m[1]))) throw Object.assign(new Error('drm'), { drm: true });
    const cont = await z.text('META-INF/container.xml') || (z.names.some(n => /\.opf$/i.test(n)) ? '<container/>' : ''); if (!cont) throw new Error('not an epub');
    let opfPath = byTag(xmlText(cont), 'rootfile')[0]?.getAttribute('full-path') || ''; try { opfPath = z.has(opfPath) ? opfPath : decodeURIComponent(opfPath); } catch (e) { } if (!z.has(opfPath)) opfPath = z.names.find(n => /\.opf$/i.test(n)); if (!opfPath) throw new Error('no opf');
    const opf = xmlText(await z.text(opfPath));
    const meta = n => byTag(opf, n)[0]?.textContent?.trim() || '';
    const title = meta('title'), author = byTag(opf, 'creator').map(e => e.textContent.trim()).filter(Boolean).join(', ');
    const manifest = new Map(); for (const it of byTag(opf, 'item')) manifest.set(it.getAttribute('id'), { href: resolve(opfPath, it.getAttribute('href')), type: it.getAttribute('media-type') || '', props: it.getAttribute('properties') || '' });
    const spineEl = byTag(opf, 'spine')[0];
    let spine = byTag(opf, 'itemref').filter(r => r.getAttribute('linear') !== 'no').map(r => manifest.get(r.getAttribute('idref'))).filter(x => x && x.href && /html|xml/.test(x.type || 'html'));
    // the list of chapters is missing or points at nothing: read the pages in the order they come
    if (!spine.some(x => z.has(x.href))) spine = [...manifest.values()].filter(x => x.href && /html/.test(x.type) && z.has(x.href) && !/\bnav\b/.test(x.props));
    if (!spine.length) spine = z.names.filter(n => /\.x?html?$/i.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(href => ({ href, type: 'text/html', props: '' }));
    // cover image
    let coverHref = null;
    for (const v of manifest.values()) if (/cover-image/.test(v.props)) coverHref = v.href;
    if (!coverHref) { const id = byTag(opf, 'meta').find(m => m.getAttribute('name') === 'cover')?.getAttribute('content'); const it = id && (manifest.get(id) || [...manifest.values()].find(v => v.href && v.href.endsWith(id))); if (it && /image/.test(it.type)) coverHref = it.href; }
    if (!coverHref) for (const [id, v] of manifest) if (/image/.test(v.type) && /cover/i.test(id + v.href)) { coverHref = v.href; break; }
    // stylesheets
    const rules = Styles(legacy);
    // read everything at once: each wait can cost a frame, so one at a time adds up on long books
    const cssTexts = await Promise.all([...manifest.values()].filter(v => /css/.test(v.type) && v.href).map(v => z.text(v.href).catch(() => null)));
    for (const t of cssTexts) if (t) try { parseCSS(t, rules); } catch (e) { }
    const spineTexts = await Promise.all(spine.map(it => z.text(it.href).catch(() => null)));
    const images = new Map(); // key -> {name}
    const blocks = [], anchors = new Map(), fileStart = new Map();
    const imgKey = base => src => { const p = resolve(base, src); if (!p || !z.has(p)) return null; images.set(p, { name: p }); return p; };
    let coverDone = false;
    for (let si = 0; si < spine.length; si++) {
      const item = spine[si]; let text = spineTexts[si]; spineTexts[si] = null;
      if (text == null) { if (z.has(item.href)) blocks.push({ t: 'pb' }, { t: 'p', al: 'c', i: true, runs: [run('This part of the book’s file is damaged, so it can’t be shown.')] }); continue; }
      if (!legacy) { const c = closed(text); text = c.text; if (c.odd) rules.changed = true; }
      const doc = parseHTML(text); text = null;
      for (const st of doc.querySelectorAll('style')) parseCSS(st.textContent, rules);
      const part = [];
      htmlBlocks(doc, part, { rules, anchors, path: item.href, img: imgKey(item.href) });
      // the first spine item is often just the cover picture: make it the full-page cover
      const textLen = part.reduce((n, b) => n + (b.runs ? b.runs.reduce((m, r) => m + r.s.trim().length, 0) : 0), 0);
      const imgs = part.filter(b => b.t === 'img');
      if (!coverDone && si < 2 && imgs.length === 1 && textLen < 40) { imgs[0].full = true; coverDone = true; coverHref = coverHref || imgs[0].key; blocks.push({ t: 'pb' }, imgs[0], { t: 'pb' }); fileStart.set(item.href, blocks.length - 2); continue; }
      blocks.push({ t: 'pb' }); fileStart.set(item.href, blocks.length);
      for (const b of part) blocks.push(b);
    }
    if (!coverDone && coverHref && z.has(coverHref)) { images.set(coverHref, { name: coverHref }); blocks.unshift({ t: 'img', key: coverHref, full: true }, { t: 'pb' }); for (const [k, v] of fileStart) fileStart.set(k, v + 2); }
    // table of contents
    const toc = [];
    const navItem = [...manifest.values()].find(v => /\bnav\b/.test(v.props));
    if (navItem) {
      try {
        const nd = parseHTML(await z.text(navItem.href));
        const nav = [...nd.querySelectorAll('nav')].find(n => /toc/.test(n.getAttribute('epub:type') || n.getAttribute('role') || '')) || nd.querySelector('nav');
        const walkOl = (ol, d) => { for (const li of ol?.children || []) { if (li.tagName.toLowerCase() !== 'li') continue; const a = li.querySelector(':scope > a, :scope > span'); if (a) toc.push({ title: a.textContent.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') ? resolve(navItem.href, a.getAttribute('href')) + (a.getAttribute('href').includes('#') ? '#' + a.getAttribute('href').split('#')[1] : '') : null, d }); walkOl(li.querySelector(':scope > ol'), d + 1); } };
        walkOl(nav && nav.querySelector('ol'), 0);
      } catch (e) { }
    }
    if (!toc.length) {
      const ncxId = spineEl && spineEl.getAttribute('toc'); const ncx = (ncxId && manifest.get(ncxId)) || [...manifest.values()].find(v => /ncx/.test(v.type));
      if (ncx) try {
        const nd = xmlText(await z.text(ncx.href));
        const walkNP = (el, d) => { for (const np of [...el.children].filter(c => c.localName === 'navPoint')) { const lab = byTag(np, 'text')[0]?.textContent?.trim(); const src = byTag(np, 'content')[0]?.getAttribute('src'); if (lab) toc.push({ title: lab, href: src ? resolve(ncx.href, src) + (src.includes('#') ? '#' + src.split('#')[1] : '') : null, d }); walkNP(np, d + 1); } };
        const nm = byTag(nd, 'navMap')[0]; if (nm) walkNP(nm, 0);
      } catch (e) { }
    }
    // image sizes (read from the file headers, so nothing big is decoded yet)
    await sizeUp(images, z);
    return { title, author, blocks, toc, anchors, fileStart, images, readImage: k => z.read(k), cover: coverHref, ...(rules.changed ? { v: 3, older: () => parseEPUB(buf, true) } : {}) };
  }

  /* ---------------- plain text, Markdown, HTML ---------------- */
  function decodeText(buf) {
    const u8 = new Uint8Array(buf);
    if (u8[0] === 0xff && u8[1] === 0xfe) return new TextDecoder('utf-16le').decode(u8);
    if (u8[0] === 0xfe && u8[1] === 0xff) return new TextDecoder('utf-16be').decode(u8);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch (e) { return new TextDecoder('windows-1252').decode(u8); }
  }
  const run = (s, o) => Object.assign({ s, sz: 1 }, o);
  function parseTXT(buf, name) {
    let t = decodeText(buf).replace(/\r\n?/g, '\n').replace(/^\ufeff/, '');
    let title = '', author = '';
    // Project Gutenberg: use its title/author and drop the licence header and footer
    const gt = t.match(/^Title:\s*(.+)$/m), ga = t.match(/^Author:\s*(.+)$/m);
    const st = t.search(/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG[^\n]*\n/i);
    if (st >= 0) { if (gt) title = gt[1].trim(); if (ga) author = ga[1].trim(); t = t.slice(t.indexOf('\n', st) + 1); const en = t.search(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG/i); if (en >= 0) t = t.slice(0, en); }
    const paras = /\n[ \t]*\n/.test(t) ? t.split(/\n[ \t]*\n+/) : t.split('\n');
    const blocks = [], toc = [], anchors = new Map();
    for (let raw of paras) {
      const lines = raw.split('\n'); const s = raw.replace(/\s*\n\s*/g, ' ').trim(); if (!s) continue;
      const poem = lines.length > 1 && lines.every(l => l.length < 60) && lines.filter(l => /^\s{2,}/.test(l)).length > lines.length / 2;
      const isHead = s.length < 70 && lines.length <= 2 && (/^(chapter|book|part|prologue|epilogue|act|letter|section)\b/i.test(s) || (/^[^a-z]*[A-Z][^a-z]*$/.test(s) && /[A-Z]{3}/.test(s)) || /^([IVXLC]+|\d+)\.?$/.test(s));
      if (isHead) {
        const big = /^(chapter|book|part|prologue|epilogue|act)\b/i.test(s) || /^([IVXLC]+|\d+)\.?$/.test(s);
        if (big) { blocks.push({ t: 'pb' }); const id = 'h' + toc.length; toc.push({ title: s, href: '#' + id, d: 0 }); anchors.set('#' + id, null); blocks.push({ t: 'p', head: 'h2', sz: 1.3, b: true, al: 'c', runs: [run(s)], ids: [id] }); }
        else blocks.push({ t: 'p', head: 'h3', sz: 1.1, b: true, al: 'c', runs: [run(s)] });
        continue;
      }
      if (poem) { const runs = []; lines.forEach((l, k) => { if (k) runs.push({ br: true, s: '' }); runs.push(run(l.trim())); }); blocks.push({ t: 'p', al: 'l', ml: 1, ind: 0, runs }); continue; }
      blocks.push({ t: 'p', runs: [run(s)] });
    }
    return { title: title || cleanName(name), author, blocks, toc, anchors, images: new Map() };
  }
  function mdInline(s, base) {
    const runs = []; const re = /(\*\*|__)(.+?)\1|(\*|_)(?=\S)(.+?)\3|`([^`]+)`|!\[[^\]]*\]\([^)]*\)|\[([^\]]+)\]\([^)]*\)/g; let last = 0, m;
    s = s.replace(/<[^>]+>/g, '');
    while ((m = re.exec(s))) {
      if (m.index > last) runs.push(run(s.slice(last, m.index), base));
      if (m[2]) runs.push(run(m[2], Object.assign({}, base, { b: true }))); else if (m[4]) runs.push(run(m[4], Object.assign({}, base, { i: true }))); else if (m[5]) runs.push(run(m[5], Object.assign({}, base, { m: true }))); else if (m[6]) runs.push(run(m[6], base));
      last = re.lastIndex;
    }
    if (last < s.length) runs.push(run(s.slice(last), base));
    return runs;
  }
  function parseMD(buf, name) {
    const lines = decodeText(buf).replace(/\r\n?/g, '\n').split('\n');
    const blocks = [], toc = [], anchors = new Map(); let title = '', para = [], i = 0;
    const flush = () => { if (para.length) { blocks.push({ t: 'p', runs: mdInline(para.join(' ')) }); para = []; } };
    while (i < lines.length) {
      const l = lines[i];
      if (/^\s*```/.test(l)) { flush(); const code = []; i++; while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]); i++; const runs = []; code.forEach((c, k) => { if (k) runs.push({ br: true, s: '' }); runs.push(run(c, { m: true })); }); blocks.push({ t: 'p', al: 'l', ind: 0, ml: .6, pre: true, sz: .9, runs }); continue; }
      let m;
      if ((m = l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/))) { flush(); const lv = m[1].length; if (lv <= 2 && blocks.length) blocks.push({ t: 'pb' }); const id = 'h' + toc.length; if (lv <= 3) { toc.push({ title: m[2], href: '#' + id, d: lv - 1 }); anchors.set('#' + id, null); } if (!title && lv === 1) title = m[2]; blocks.push({ t: 'p', head: 'h' + lv, sz: HEAD['h' + lv], b: true, al: lv <= 2 ? 'c' : 'l', runs: mdInline(m[2]), ids: [id] }); i++; continue; }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { flush(); blocks.push({ t: 'hr' }); i++; continue; }
      if ((m = l.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/))) { flush(); blocks.push({ t: 'p', ml: 1.3, ind: 0, al: 'l', bullet: /\d/.test(m[1]) ? m[1].replace(')', '.') : '•', runs: mdInline(m[2]) }); i++; continue; }
      if ((m = l.match(/^\s*>\s?(.*)$/))) { flush(); blocks.push({ t: 'p', ml: 1.4, i: true, runs: mdInline(m[1], { i: true }) }); i++; continue; }
      if (!l.trim()) { flush(); i++; continue; }
      para.push(l.trim()); i++;
    }
    flush();
    return { title: title || cleanName(name), author: '', blocks, toc, anchors, images: new Map() };
  }
  async function parseHTMLFile(buf, name) {
    const doc = parseHTML(decodeText(buf)); const rules = Styles();
    for (const st of doc.querySelectorAll('style')) parseCSS(st.textContent, rules);
    const images = new Map(), datas = new Map(); let n = 0;
    const blocks = [], anchors = new Map();
    htmlBlocks(doc, blocks, {
      rules, anchors, path: '', img: src => {
        const m = /^data:(image\/[\w+.-]+);base64,(.*)$/i.exec(src || ''); if (!m) return null;
        const bin = atob(m[2]); const u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
        const key = 'img' + (n++) + (m[1].includes('png') ? '.png' : '.jpg'); const s = imgSize(u8) || { w: 600, h: 800 }; images.set(key, { name: key, w: s.w, h: s.h }); datas.set(key, u8); return key;
      }
    });
    const toc = []; for (const b of blocks) if (b.head && (b.head === 'h1' || b.head === 'h2') && b.ids && b.ids.length) toc.push({ title: b.runs.map(r => r.s).join('').trim(), href: '#' + b.ids[0], d: b.head === 'h1' ? 0 : 1 });
    return { title: doc.title || cleanName(name), author: doc.querySelector('meta[name=author]')?.content || '', blocks, toc, anchors, images, readImage: async k => datas.get(k) };
  }
  const cleanName = n => (n || 'Untitled').replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();


  /* ---------------- Kindle: MOBI, AZW, AZW3, PRC ---------------- */
  function palmdoc(src) {
    const out = new Uint8Array(src.length * 8); let o = 0;
    for (let i = 0; i < src.length;) {
      const c = src[i++];
      if (c >= 1 && c <= 8) { for (let k = 0; k < c && i < src.length; k++) out[o++] = src[i++]; }
      else if (c < 0x80) out[o++] = c;
      else if (c >= 0xc0) { out[o++] = 32; out[o++] = c ^ 0x80; }
      else { const v = (c << 8) | src[i++], dist = (v >> 3) & 0x7ff, len = (v & 7) + 3; for (let k = 0; k < len; k++) { out[o] = out[o - dist]; o++; } }
    }
    return out.subarray(0, o);
  }
  // HUFF/CDIC compression (older Kindle books)
  function huffReader(huff, cdics) {
    const hd = new DataView(huff.buffer, huff.byteOffset, huff.byteLength);
    const o1 = hd.getUint32(8), o2 = hd.getUint32(12), dict1 = [], minc = [0], maxc = [0];
    for (let i = 0; i < 256; i++) {
      const v = hd.getUint32(o1 + i * 4), len = v & 0x1f, term = v & 0x80; let max = v >>> 8;
      if (len <= 8 || term) max = (((max + 1) * 2 ** (32 - len)) - 1) >>> 0;
      dict1.push([len, !!term, max]);
    }
    for (let i = 0; i < 32; i++) { const mn = hd.getUint32(o2 + i * 8), mx = hd.getUint32(o2 + i * 8 + 4), len = i + 1; minc.push((mn * 2 ** (32 - len)) >>> 0); maxc.push((((mx + 1) * 2 ** (32 - len)) - 1) >>> 0); }
    const dict = [];
    for (const c of cdics) {
      const d = new DataView(c.buffer, c.byteOffset, c.byteLength), phrases = d.getUint32(8), bits = d.getUint32(12), n = Math.min(1 << bits, phrases - dict.length);
      for (let i = 0; i < n; i++) { const off = d.getUint16(16 + i * 2), bl = d.getUint16(16 + off); dict.push([c.subarray(18 + off, 18 + off + (bl & 0x7fff)), !!(bl & 0x8000)]); }
    }
    function unpack(data) {
      const pad = new Uint8Array(data.length + 8); pad.set(data); const dv = new DataView(pad.buffer);
      let bitsleft = data.length * 8, pos = 0, n = 32; const parts = [];
      while (true) {
        if (n <= 0) { pos += 4; n += 32; }
        const hi = dv.getUint32(pos), lo = dv.getUint32(pos + 4);
        const code = n >= 32 ? hi : ((hi * 2 ** (32 - n)) + (lo >>> n)) >>> 0;
        let [len, term, max] = dict1[code >>> 24];
        if (!term) { while (code < minc[len]) len++; max = maxc[len]; }
        n -= len; bitsleft -= len; if (bitsleft < 0) break;
        const r = Math.floor((max - code) / 2 ** (32 - len));
        let [slice, flag] = dict[r];
        if (!flag) { dict[r] = [new Uint8Array(0), true]; slice = unpack(slice); dict[r] = [slice, true]; }
        parts.push(slice);
      }
      let total = 0; for (const p of parts) total += p.length; const out = new Uint8Array(total); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
      return out;
    }
    return unpack;
  }
  function trailing(data, flags) {
    let size = data.length, num = 0;
    const entry = sz => { let bit = 0, res = 0; while (sz > 0) { const v = data[sz - 1]; res |= (v & 0x7f) << bit; bit += 7; sz--; if ((v & 0x80) || bit >= 28 || sz === 0) break; } return res; };
    for (let f = flags >> 1; f; f >>= 1) if (f & 1) num += entry(size - num);
    if (flags & 1) num += (data[size - num - 1] & 3) + 1;
    return Math.min(num, size);
  }
  function decodeCP(bytes, cp) { try { return new TextDecoder(cp === 65001 ? 'utf-8' : cp === 1252 ? 'windows-1252' : 'utf-8').decode(bytes); } catch (e) { return new TextDecoder('windows-1252').decode(bytes); } }
  // the header and the unpacked text of a Kindle file; `peek` stops after the first piece
  function mobiText(buf, peek) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    const n = dv.getUint16(76), offs = []; for (let i = 0; i < n; i++) offs.push(dv.getUint32(78 + i * 8)); offs.push(u8.length);
    const rec = i => u8.subarray(offs[i], offs[i + 1]);
    const ident = String.fromCharCode(...u8.subarray(60, 68));
    const head = r0 => {
      const r = rec(r0), d = new DataView(r.buffer, r.byteOffset, r.byteLength);
      const h = { r0, comp: d.getUint16(0), textLen: d.getUint32(4), nText: d.getUint16(8), enc: d.getUint16(12), exth: {} };
      if (r.length > 24 && String.fromCharCode(...r.subarray(16, 20)) === 'MOBI') {
        const hl = d.getUint32(20); h.mobi = true; h.cp = d.getUint32(28); h.version = d.getUint32(36);
        h.firstImg = d.getUint32(108); h.huffOff = d.getUint32(112); h.huffCnt = d.getUint32(116);
        h.extra = hl >= 0xe4 && r.length > 0xf4 ? d.getUint16(0xf2) : 0;
        const no = d.getUint32(84), nl = d.getUint32(88); h.title = no + nl <= r.length ? decodeCP(r.subarray(no, no + nl), h.cp) : '';
        if (d.getUint32(128) & 0x40) {
          let p = 16 + hl; if (String.fromCharCode(...r.subarray(p, p + 4)) === 'EXTH') {
            const cnt = d.getUint32(p + 8); p += 12;
            for (let k = 0; k < cnt && p + 8 <= r.length; k++) { const t = d.getUint32(p), l = d.getUint32(p + 4); const v = r.subarray(p + 8, p + l); (h.exth[t] = h.exth[t] || []).push(v); p += l; }
          }
        }
      }
      return h;
    };
    let H = head(0);
    if (H.enc && H.enc !== 0) throw Object.assign(new Error('drm'), { drm: true });
    // a combined MOBI + KF8 file: the old MOBI part is simplest to read, so use it unless it's KF8 only
    const exNum = (h, t) => { const v = h.exth[t] && h.exth[t][0]; return v && v.length >= 4 ? new DataView(v.buffer, v.byteOffset, 4).getUint32(0) : null; };
    const exStr = (h, t) => h.exth[t] ? h.exth[t].map(v => decodeCP(v, h.cp)).join(', ') : '';
    let kf8 = H.version >= 8;
    if (!kf8 && H.version < 8 && H.nText === 0) { const b = exNum(H, 121); if (b != null) { H = head(b); kf8 = true; } }
    const unpack = H.comp === 17480 ? huffReader(rec(H.r0 + H.huffOff), Array.from({ length: H.huffCnt - 1 }, (_, k) => rec(H.r0 + H.huffOff + 1 + k))) : null;
    const chunks = []; let total = 0;
    for (let i = 1; i <= (peek ? Math.min(1, H.nText) : H.nText); i++) {
      let r = rec(H.r0 + i); if (H.extra) r = r.subarray(0, r.length - trailing(r, H.extra));
      const out = H.comp === 2 ? palmdoc(r) : H.comp === 17480 ? unpack(r) : r;
      chunks.push(out); total += out.length;
    }
    const all = new Uint8Array(total); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
    return { n, rec, ident, H, kf8, exNum, exStr, all };
  }
  // AZW4 (Print Replica) is a PDF in a Kindle wrapper: '%MOP', how many tables, how many parts in each, then where each part
  // is. The first part is the PDF. Answers null for any other Kindle book
  function replica(buf) {
    const mop = u => u.length > 16 && u[0] === 0x25 && u[1] === 0x4d && u[2] === 0x4f && u[3] === 0x50;
    if (buf.byteLength < 100 || !mop(mobiText(buf, true).all)) return null;
    const { all, H, exStr } = mobiText(buf), d = new DataView(all.buffer), t = d.getUint32(4), at = 8 + 4 * t;
    const off = d.getUint32(at), len = d.getUint32(at + 4), pdf = all.slice(off, off + len);
    if (pdf.length < len || String.fromCharCode(...pdf.subarray(0, 4)) !== '%PDF') throw new Error('no PDF in this Print Replica');
    return { pdf: pdf.buffer, title: exStr(H, 503) || H.title || '', author: exStr(H, 100) };
  }
  async function parseMOBI(buf, name) {
    const { n, rec, ident, H, kf8, exNum, exStr, all } = mobiText(buf);
    const raw = all.subarray(0, Math.min(all.length, H.textLen || all.length));
    const title = exStr(H, 503) || H.title || cleanName(name), author = exStr(H, 100);
    if (ident === 'TEXtREAd' || !H.mobi) { const m = parseTXT(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength), name); m.title = title || m.title; return m; }
    let html = decodeCP(raw, H.cp);
    const first = H.firstImg >= n ? 0 : H.firstImg, base = kf8 && H.r0 ? H.r0 : 0;
    const images = new Map();
    const imgRec = k => { const i = base + first + k; if (i <= 0 || i >= n) return null; const key = 'rec' + i; if (!images.has(key)) images.set(key, { name: key, i }); return key; };
    const blocks = [], anchors = new Map();
    const doc = parseHTML(html);
    htmlBlocks(doc, blocks, {
      rules: Styles(), anchors, path: '', img: src => {
        let m = /^recindex:(\d+)/.exec(src || ''); if (m) return imgRec(+m[1] - 1);
        m = /kindle:embed:([0-9A-V]+)/i.exec(src || ''); if (m) return imgRec(parseInt(m[1], 32) - 1);
        return null;
      }
    });
    // the cover picture
    const cv = exNum(H, 201);
    let cover = cv != null && cv !== 0xffffffff ? imgRec(cv) : null;
    if (cover) blocks.unshift({ t: 'img', key: cover, full: true }, { t: 'pb' });
    for (const [k, v] of images) { const s = imgSize(rec(v.i)); v.w = s ? s.w : 600; v.h = s ? s.h : 800; if (!s && k !== cover) v.bad = true; }
    const clean = blocks.filter(b => b.t !== 'img' || !images.get(b.key)?.bad);
    return { title, author, blocks: clean, toc: [], anchors, images, readImage: async k => { const v = images.get(k); return v ? rec(v.i) : null; } };
  }

  /* ---------------- Word (DOCX), OpenDocument (ODT), RTF ---------------- */
  const kids = (el, ln) => el ? [...el.children].filter(c => !ln || c.localName === ln) : [];
  const kid = (el, ln) => kids(el, ln)[0] || null;
  const on = el => el && !/^(false|0|none)$/i.test(el.getAttribute('w:val') || '');
  async function parseDOCX(buf, name) {
    const z = openZip(buf);
    const xml = await z.text('word/document.xml'); if (!xml) throw new Error('not a docx');
    const doc = xmlText(xml);
    const rels = new Map();
    try { for (const r of byTag(xmlText(await z.text('word/_rels/document.xml.rels')), 'Relationship')) rels.set(r.getAttribute('Id'), resolve('word/x', r.getAttribute('Target'))); } catch (e) { }
    const styles = new Map();
    try {
      for (const st of byTag(xmlText(await z.text('word/styles.xml')), 'style')) {
        const id = st.getAttribute('w:styleId'), nm = (kid(st, 'name')?.getAttribute('w:val') || '').toLowerCase();
        const ol = byTag(st, 'outlineLvl')[0]?.getAttribute('w:val');
        let h = null; const m = nm.match(/^heading\s*(\d)/); if (m) h = +m[1]; else if (nm === 'title') h = 1; else if (nm === 'subtitle') h = 3; else if (ol != null && +ol < 6) h = +ol + 1;
        styles.set(id, { h, quote: /quote/.test(nm), list: /list/.test(nm) });
      }
    } catch (e) { }
    let title = '', author = '';
    try { const core = xmlText(await z.text('docProps/core.xml')); title = byTag(core, 'title')[0]?.textContent || ''; author = byTag(core, 'creator')[0]?.textContent || ''; } catch (e) { }
    const images = new Map(), blocks = [];
    const addImg = rid => { const p = rels.get(rid); if (!p || !z.has(p)) return null; images.set(p, { name: p }); return p; };
    function para(p) {
      const pPr = kid(p, 'pPr'), sid = kid(pPr, 'pStyle')?.getAttribute('w:val'), st = styles.get(sid) || {};
      const jc = kid(pPr, 'jc')?.getAttribute('w:val');
      if (kid(pPr, 'pageBreakBefore') && on(kid(pPr, 'pageBreakBefore'))) blocks.push({ t: 'pb' });
      const blk = { t: 'p', runs: [], gap: .55, al: jc === 'center' ? 'c' : jc === 'right' || jc === 'end' ? 'r' : jc === 'both' || jc === 'distribute' ? 'j' : 'l' };
      if (st.h) Object.assign(blk, { head: 'h' + Math.min(st.h + (st.h === 1 ? 0 : 0), 6), sz: HEAD['h' + Math.min(st.h, 6)], b: true, gap: null, al: jc === 'center' ? 'c' : 'l' });
      if (st.quote) { blk.ml = 1.4; blk.i = true; }
      if (kid(pPr, 'numPr') || st.list) { blk.bullet = '•'; blk.ml = 1.3; blk.gap = .2; }
      const ind = kid(pPr, 'ind'); if (ind && !blk.bullet) { const l = +(ind.getAttribute('w:left') || ind.getAttribute('w:start') || 0); if (l > 0) blk.ml = clamp(l / 300, 0, 4); }
      const after = [], imgs = [];
      const walk = el => {
        for (const c of kids(el)) {
          const ln = c.localName;
          if (ln === 'r') {
            const rPr = kid(c, 'rPr'); const va = kid(rPr, 'vertAlign')?.getAttribute('w:val');
            const f = { b: on(kid(rPr, 'b')), i: on(kid(rPr, 'i')), caps: on(kid(rPr, 'caps')) || on(kid(rPr, 'smallCaps')), sup: va === 'superscript', sub: va === 'subscript', sz: 1 };
            for (const x of kids(c)) {
              const xl = x.localName;
              if (xl === 't') blk.runs.push(Object.assign({ s: x.textContent }, f));
              else if (xl === 'tab') blk.runs.push(Object.assign({ s: '  ' }, f));
              else if (xl === 'br' || xl === 'cr') { if (x.getAttribute('w:type') === 'page') after.push({ t: 'pb' }); else blk.runs.push({ br: true, s: '' }); }
              else if (xl === 'drawing' || xl === 'pict' || xl === 'object') { for (const bl of [...byTag(x, 'blip'), ...byTag(x, 'imagedata')]) { const k = addImg(bl.getAttribute('r:embed') || bl.getAttribute('r:id')); if (k) imgs.push(k); } }
              else if (xl === 'noBreakHyphen') blk.runs.push(Object.assign({ s: '-' }, f));
              else if (xl === 'sym') blk.runs.push(Object.assign({ s: '•' }, f));
            }
          } else if (ln === 'hyperlink' || ln === 'ins' || ln === 'smartTag' || ln === 'fldSimple' || ln === 'sdt' || ln === 'sdtContent' || ln === 'customXml') walk(c);
        }
      };
      walk(p);
      for (const k of imgs) blocks.push({ t: 'img', key: k });
      if (blk.runs.some(r => r.br || /\S/.test(r.s))) { trimRuns(blk.runs); blocks.push(blk); }
      blocks.push(...after);
    }
    const body = byTag(doc, 'body')[0];
    const walkBody = el => {
      for (const c of kids(el)) {
        if (c.localName === 'p') para(c);
        else if (c.localName === 'tbl') { for (const tr of kids(c, 'tr')) for (const tc of kids(tr, 'tc')) walkBody(tc); }
        else if (c.localName === 'sdt') walkBody(kid(c, 'sdtContent'));
        else if (c.localName === 'customXml') walkBody(c);
      }
    };
    walkBody(body);
    await sizeUp(images, z, true);
    return { title: title || cleanName(name), author, blocks: blocks.filter(b => b.t !== 'img' || !images.get(b.key).bad), toc: [], anchors: new Map(), images, readImage: k => z.read(k) };
  }
  async function parseODT(buf, name) {
    const z = openZip(buf);
    const doc = xmlText(await z.text('content.xml'));
    const props = new Map();
    for (const st of byTag(doc, 'style')) {
      const tp = byTag(st, 'text-properties')[0], pp = byTag(st, 'paragraph-properties')[0];
      props.set(st.getAttribute('style:name'), { b: /bold/.test(tp?.getAttribute('fo:font-weight') || ''), i: /italic/.test(tp?.getAttribute('fo:font-style') || ''), al: pp?.getAttribute('fo:text-align') || '', brk: /page/.test(pp?.getAttribute('fo:break-before') || '') });
    }
    let title = '', author = '';
    try { const m = xmlText(await z.text('meta.xml')); title = byTag(m, 'title')[0]?.textContent || ''; author = (byTag(m, 'creator')[0] || byTag(m, 'initial-creator')[0])?.textContent || ''; } catch (e) { }
    const images = new Map(), blocks = [];
    function inline(el, f, blk) {
      for (let c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { blk.runs.push(Object.assign({ s: c.nodeValue.replace(/\s+/g, ' ') }, f)); continue; }
        if (c.nodeType !== 1) continue;
        const ln = c.localName;
        if (ln === 's') blk.runs.push({ s: ' '.repeat(+(c.getAttribute('text:c') || 1)), sz: 1 });
        else if (ln === 'tab') blk.runs.push({ s: '  ', sz: 1 });
        else if (ln === 'line-break') blk.runs.push({ br: true, s: '' });
        else if (ln === 'frame') { const im = byTag(c, 'image')[0]; const p = im && im.getAttribute('xlink:href'); if (p && z.has(p)) { images.set(p, { name: p }); blk.imgs.push(p); } }
        else if (ln === 'note' || ln === 'annotation') continue;
        else { const sp = props.get(c.getAttribute('text:style-name')) || {}; inline(c, Object.assign({}, f, sp.b ? { b: true } : {}, sp.i ? { i: true } : {}), blk); }
      }
    }
    function walk(el, depth) {
      for (const c of kids(el)) {
        const ln = c.localName;
        if (ln === 'p' || ln === 'h') {
          const sp = props.get(c.getAttribute('text:style-name')) || {};
          if (sp.brk) blocks.push({ t: 'pb' });
          const blk = { t: 'p', runs: [], imgs: [], gap: .55, al: sp.al === 'center' ? 'c' : sp.al === 'end' || sp.al === 'right' ? 'r' : sp.al === 'justify' ? 'j' : 'l' };
          if (ln === 'h') { const lv = clamp(+(c.getAttribute('text:outline-level') || 1), 1, 6); Object.assign(blk, { head: 'h' + lv, sz: HEAD['h' + lv], b: true, gap: null }); }
          if (depth) { blk.bullet = '•'; blk.ml = 1.3 * depth; blk.gap = .2; }
          inline(c, { sz: 1, b: !!sp.b, i: !!sp.i }, blk);
          for (const k of blk.imgs) blocks.push({ t: 'img', key: k });
          delete blk.imgs;
          if (blk.runs.some(r => r.br || /\S/.test(r.s))) { trimRuns(blk.runs); blocks.push(blk); }
        } else if (ln === 'list') { for (const li of kids(c)) walk(li, depth + 1); }
        else if (ln === 'list-item' || ln === 'list-header' || ln === 'section' || ln === 'table-cell' || ln === 'table-row' || ln === 'table' || ln === 'table-rows' || ln === 'table-header-rows') walk(c, ln === 'list-item' ? depth : depth);
      }
    }
    walk(byTag(doc, 'text')[0] || doc.documentElement, 0);
    await sizeUp(images, z, true);
    return { title: title || cleanName(name), author, blocks: blocks.filter(b => b.t !== 'img' || !images.get(b.key).bad), toc: [], anchors: new Map(), images, readImage: k => z.read(k) };
  }
  function parseRTF(buf, name) {
    const s = new TextDecoder('latin1').decode(new Uint8Array(buf));
    const cp = new TextDecoder('windows-1252');
    const blocks = []; let title = '', author = '';
    let st = { b: false, i: false, skip: false, uc: 1, dest: null }, stack = [], blk = null, al = 'j', pend = 0;
    const cur = () => blk || (blk = { t: 'p', runs: [], gap: .45, al });
    const put = t => { if (st.skip) return; if (st.dest === 'title') { title += t; return; } if (st.dest === 'author') { author += t; return; } if (st.dest) return; const r = cur().runs, last = r[r.length - 1]; if (last && !last.br && last.b === st.b && last.i === st.i) last.s += t; else r.push({ s: t, b: st.b, i: st.i, sz: 1 }); };
    const endPara = () => { if (blk && blk.runs.some(r => r.br || /\S/.test(r.s))) { trimRuns(blk.runs); blk.al = al; blocks.push(blk); } blk = null; };
    const SKIPS = new Set(['fonttbl', 'colortbl', 'stylesheet', 'pict', 'header', 'footer', 'headerl', 'headerr', 'footerl', 'footerr', 'footnote', 'fldinst', 'object', 'listtable', 'listoverridetable', 'rsidtbl', 'generator', 'xmlnstbl', 'mmathPr', 'themedata', 'colorschememapping', 'datastore', 'latentstyles', 'info', 'pgdsctbl', 'revtbl', 'shppict', 'nonshppict', 'bkmkstart', 'bkmkend']);
    const SYM = { emdash: '—', endash: '–', lquote: '‘', rquote: '’', ldblquote: '“', rdblquote: '”', bullet: '•', tab: '  ', emspace: ' ', enspace: ' ', qmspace: ' ' };
    for (let i = 0; i < s.length;) {
      const c = s[i];
      if (c === '{') { stack.push(st); st = Object.assign({}, st); i++; continue; }
      if (c === '}') { st = stack.pop() || st; i++; continue; }
      if (c === '\\') {
        const n = s[i + 1];
        if (n === '\'') { const h = parseInt(s.substr(i + 2, 2), 16); i += 4; if (pend > 0) { pend--; continue; } put(cp.decode(new Uint8Array([h]))); continue; }
        if (n === '*') { st.skip = true; i += 2; continue; }
        if (n === '\\' || n === '{' || n === '}') { put(n); i += 2; continue; }
        if (n === '~') { put('\u00a0'); i += 2; continue; } if (n === '-') { i += 2; continue; } if (n === '_') { put('-'); i += 2; continue; }
        if (n === '\n' || n === '\r') { endPara(); i += 2; continue; }
        const m = /^\\([a-zA-Z]+)(-?\d+)? ?/.exec(s.slice(i, i + 40));
        if (!m) { i += 2; continue; }
        i += m[0].length; const w = m[1], arg = m[2] != null ? +m[2] : null;
        if (SKIPS.has(w)) { if (w === 'info') st.dest = 'info'; else st.skip = true; continue; }
        if (w === 'title' && st.dest === 'info') { st.dest = 'title'; continue; }
        if (w === 'author' && st.dest === 'info') { st.dest = 'author'; continue; }
        if (w === 'par' || w === 'sect') { endPara(); if (w === 'sect') blocks.push({ t: 'pb' }); continue; }
        if (w === 'page') { endPara(); blocks.push({ t: 'pb' }); continue; }
        if (w === 'line') { cur().runs.push({ br: true, s: '' }); continue; }
        if (w === 'b') { st.b = arg !== 0; continue; } if (w === 'i') { st.i = arg !== 0; continue; }
        if (w === 'plain') { st.b = st.i = false; continue; }
        if (w === 'pard') { al = 'j'; continue; }
        if (w === 'qc') { al = 'c'; continue; } if (w === 'qr') { al = 'r'; continue; } if (w === 'ql') { al = 'l'; continue; } if (w === 'qj') { al = 'j'; continue; }
        if (w === 'uc') { st.uc = arg || 0; continue; }
        if (w === 'u') { put(String.fromCharCode(arg < 0 ? arg + 65536 : arg)); pend = st.uc; continue; }
        if (SYM[w]) { put(SYM[w]); continue; }
        continue;
      }
      if (c === '\r' || c === '\n') { i++; continue; }
      if (pend > 0) { pend--; i++; continue; }
      let j = i; while (j < s.length && !'\\{}\r\n'.includes(s[j])) j++;
      put(s.slice(i, j)); i = j;
    }
    endPara();
    return { title: title.trim() || cleanName(name), author: author.trim(), blocks, toc: [], anchors: new Map(), images: new Map() };
  }

  /* ---------------- FictionBook (FB2) ---------------- */
  async function parseFB2(buf, name) {
    let bytes = new Uint8Array(buf);
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) { const z = openZip(buf); const f = z.names.find(n => /\.fb2$/i.test(n)); if (!f) throw new Error('no fb2'); bytes = await z.read(f); }
    const head = new TextDecoder('latin1').decode(bytes.subarray(0, 200)); const enc = (/encoding=["']([\w-]+)["']/i.exec(head) || [])[1] || 'utf-8';
    let text; try { text = new TextDecoder(enc).decode(bytes); } catch (e) { text = new TextDecoder().decode(bytes); }
    const doc = xmlText(text);
    const ti = byTag(doc, 'title-info')[0];
    const title = ti ? (byTag(ti, 'book-title')[0]?.textContent || '').trim() : '';
    const au = ti && byTag(ti, 'author')[0];
    const author = au ? ['first-name', 'middle-name', 'last-name'].map(k => byTag(au, k)[0]?.textContent?.trim()).filter(Boolean).join(' ') : '';
    const images = new Map(), datas = new Map();
    for (const bin of byTag(doc, 'binary')) {
      const id = bin.getAttribute('id'); if (!id) continue;
      try { const b = atob(bin.textContent.replace(/\s+/g, '')); const u = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k); const s = imgSize(u); if (!s) continue; images.set(id, { name: id + (/png/.test(bin.getAttribute('content-type') || '') ? '.png' : '.jpg'), w: s.w, h: s.h }); datas.set(id, u); } catch (e) { }
    }
    const href = el => (el.getAttribute('l:href') || el.getAttribute('xlink:href') || el.getAttribute('href') || '').replace(/^#/, '');
    const blocks = [], toc = [], anchors = new Map();
    const cimg = ti && byTag(ti, 'coverpage')[0] && byTag(byTag(ti, 'coverpage')[0], 'image')[0];
    if (cimg && images.has(href(cimg))) blocks.push({ t: 'img', key: href(cimg), full: true }, { t: 'pb' });
    function inl(el, f, runs) {
      for (let c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { runs.push(Object.assign({ s: c.nodeValue.replace(/\s+/g, ' ') }, f)); continue; }
        if (c.nodeType !== 1) continue;
        const ln = c.localName, g = Object.assign({}, f);
        if (ln === 'emphasis') g.i = true; if (ln === 'strong') g.b = true; if (ln === 'sup') g.sup = true; if (ln === 'sub') g.sub = true; if (ln === 'code') g.m = true;
        inl(c, g, runs);
      }
    }
    function para(el, o) { const runs = []; inl(el, { sz: 1 }, runs); trimRuns(runs); if (runs.some(r => /\S/.test(r.s))) blocks.push(Object.assign({ t: 'p', runs }, o)); }
    function section(el, depth) {
      for (const c of kids(el)) {
        const ln = c.localName;
        if (ln === 'title') {
          const lv = clamp(depth + 1, 1, 4), txt = c.textContent.replace(/\s+/g, ' ').trim();
          if (depth <= 1 && blocks.length) blocks.push({ t: 'pb' });
          const id = 's' + toc.length; if (depth <= 2) { toc.push({ title: txt, href: '#' + id, d: Math.max(0, depth - 1) }); }
          const ps = kids(c, 'p'); if (!ps.length) para(c, { head: 'h' + lv, sz: HEAD['h' + lv], b: true, al: 'c', ids: [id] });
          ps.forEach((p, k) => para(p, { head: 'h' + lv, sz: HEAD['h' + lv], b: true, al: 'c', ids: k ? [] : [id] }));
        } else if (ln === 'section') section(c, depth + 1);
        else if (ln === 'p') para(c, {});
        else if (ln === 'subtitle') para(c, { al: 'c', b: true });
        else if (ln === 'epigraph' || ln === 'cite' || ln === 'annotation') { for (const p of kids(c)) { if (p.localName === 'text-author') para(p, { al: 'r', i: true, ml: 1.4 }); else if (p.localName === 'poem') section(p, depth); else para(p, { ml: 1.4, i: ln === 'epigraph' }); } }
        else if (ln === 'poem' || ln === 'stanza') { if (ln === 'stanza') { const runs = []; kids(c, 'v').forEach((v, k) => { if (k) runs.push({ br: true, s: '' }); inl(v, { sz: 1 }, runs); }); if (runs.length) blocks.push({ t: 'p', runs, al: 'l', ml: 1.6, ind: 0 }); } else section(c, depth); }
        else if (ln === 'image') { const k = href(c); if (images.has(k)) blocks.push({ t: 'img', key: k }); }
        else if (ln === 'table') { for (const tr of kids(c, 'tr')) for (const td of kids(tr)) para(td, { al: 'l', ind: 0 }); }
      }
    }
    const bodies = byTag(doc, 'body'); const main = bodies.find(b => !b.getAttribute('name')) || bodies[0];
    if (main) section(main, 0);
    return { title: title || cleanName(name), author, blocks, toc, anchors, images, readImage: async k => datas.get(k) };
  }

  /* ---------------- comic archives: tar and rar ---------------- */
  function openTar(buf) {
    const u8 = new Uint8Array(buf), dec = new TextDecoder(), files = new Map(); let p = 0;
    const str = (a, b) => { const s = u8.subarray(a, b); const z = s.indexOf(0); return dec.decode(z >= 0 ? s.subarray(0, z) : s); };
    while (p + 512 <= u8.length) {
      const name = str(p, p + 100); if (!name) break;
      const size = parseInt(str(p + 124, p + 136).trim() || '0', 8) || 0, type = String.fromCharCode(u8[p + 156] || 48), prefix = str(p + 345, p + 500);
      if (type === '0' || type === '\0') files.set((prefix ? prefix + '/' : '') + name, { off: p + 512, size });
      p += 512 + Math.ceil(size / 512) * 512;
    }
    return { names: [...files.keys()], read: async n => { const f = files.get(n); return f ? u8.subarray(f.off, f.off + f.size) : null; }, text: async n => { const f = files.get(n); return f ? dec.decode(u8.subarray(f.off, f.off + f.size)) : null; } };
  }
  let unrarLoad = null;
  function loadUnrar() {
    if (!unrarLoad) unrarLoad = (async () => {
      if (!window.Unrar) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'unrar.js'; s.onload = res; s.onerror = () => rej(new Error('could not load the RAR reader')); document.head.append(s); });
      const wasm = await (await fetch('unrar.wasm')).arrayBuffer();
      return { wasm };
    })().catch(e => { unrarLoad = null; throw e; });
    return unrarLoad;
  }
  async function openRar(buf) {
    const { wasm } = await loadUnrar();
    const mk = () => window.Unrar.createExtractorFromData({ wasmBinary: wasm, data: buf });
    const ex = await mk();
    const names = [...ex.getFileList().fileHeaders].filter(h => !h.flags.directory).map(h => h.name);
    let chain = Promise.resolve();
    const read = n => (chain = chain.then(async () => { const e = await mk(); const { files } = e.extract({ files: [n] }); for (const f of files) return f.extraction || null; return null; }).catch(() => null));
    // every file once, in one go through the archive (opening it again for each page is slow, and much slower for a "solid" one)
    const each = async f => { const e = await mk(); let k = 0; for (const x of e.extract({ files: names }).files) { if (f(x.fileHeader.name, x.extraction) === false) return; if (++k % 4 === 0) await new Promise(r => setTimeout(r)); } };
    return { names, read, each, text: async n => { const b = await read(n); return b ? new TextDecoder().decode(b) : null; } };
  }

  /* ---------------- archives with books in them ---------------- */
  // A .zip, .rar or .tar can be a comic (a pile of pictures) or somebody's folder of books. .gz holds one file; .tgz is a .tar in one.
  const packed = (name, type) => !/\.fb2\.zip$/i.test(name || '') && (/\.(zip|rar|tar|tgz|gz)$/i.test(name || '') || (!formatOf(name, type) && /gzip|x-tar/i.test(type || '')));
  const PIC = /\.(jpe?g|png|gif|webp)$/i, ASIDE = /^(read[ _-]?me|licen[cs]e|copying|credits?|change[ _-]?log)\b/i;
  const BEST = ['epub', 'mobi', 'fb2', 'docx', 'odt', 'rtf', 'pdf', 'html', 'md', 'txt'];
  const leaf = n => n.split('/').pop(), stem = n => n.replace(/\.[a-z0-9]+$/i, '');
  // which files in an archive are books to put on the shelf. Nothing back means it's a comic (or nothing we can read)
  function booksIn(names) {
    names = names.filter(n => !/(^|\/)(__MACOSX\/|\.)/.test(n));
    const pics = names.filter(n => PIC.test(n)).length, of = names.map(n => ({ n, fmt: packed(n) ? 'box' : formatOf(n) })).filter(x => x.fmt);
    const plain = f => f === 'txt' || f === 'md' || f === 'html', strong = of.filter(x => !plain(x.fmt)), web = of.filter(x => x.fmt === 'html').length;
    let weak = of.filter(x => plain(x.fmt) && !ASIDE.test(leaf(x.n)) && (x.fmt !== 'html' || web <= 10));   // (more web pages than that is a website)
    if (!strong.length && pics > 3 && !(web && web <= 10)) return [];   // pictures and a note about them: a comic
    // the same book in several formats, side by side (Calibre does this): keep the one that reads best
    const kept = new Map();
    for (const x of strong.concat(weak)) {
      const r = BEST.indexOf(x.fmt), k = r < 0 ? x.n : stem(x.n).toLowerCase(), had = kept.get(k);
      if (!had || r < BEST.indexOf(had.fmt)) kept.set(k, x);
    }
    return [...kept.values()].map(x => x.n).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  }
  // a web page's pictures sit beside it in the archive: put them inside the page (byte for byte, so its own encoding still holds)
  async function withPictures(buf, page, box) {
    const bin = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return s; };
    const src = bin(new Uint8Array(buf)), re = /(<img\b[^>]*?\bsrc\s*=\s*)(["'])([^"']+)\2/gi, got = new Map(), dir = page.split('/').slice(0, -1);
    for (const m of src.matchAll(re)) {
      if (got.has(m[3]) || /^[a-z]+:/i.test(m[3])) continue;
      const at = dir.slice(); let ref = m[3].replace(/[?#].*$/, ''); try { ref = decodeURIComponent(ref); } catch (e) { }
      for (const q of ref.split('/')) { if (q === '..') at.pop(); else if (q && q !== '.') at.push(q); }
      const n = at.join('/'); if (!PIC.test(n) || !box.names.includes(n)) continue;
      const u = await box.read(n); if (u) got.set(m[3], `data:image/${/png$/i.test(n) ? 'png' : 'jpeg'};base64,${btoa(bin(u))}`);
    }
    if (!got.size) return buf;
    const out = src.replace(re, (all, a, q, u) => got.has(u) ? a + q + got.get(u) + q : all), u8 = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) u8[i] = out.charCodeAt(i);
    return u8.buffer;
  }
  // What to import for a file you picked: itself, or the books inside it. Books in a zip are only unpacked when they're asked for
  async function unbox(f, deep = 0) {
    const name = f.name || '';
    if (!packed(name, f.type) || deep > 2) return [f];
    const start = new Uint8Array(await f.slice(0, 512).arrayBuffer());
    if (start[0] === 0x1f && start[1] === 0x8b) {
      const blob = await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
      let to = /\.tgz$/i.test(name) ? stem(name) + '.tar' : name.replace(/\.gz$/i, '');
      if (!formatOf(to) && start[3] & 8) { let p = 10 + (start[3] & 4 ? 2 + (start[10] | start[11] << 8) : 0), s = ''; while (p < start.length && start[p]) s += String.fromCharCode(start[p++]); if (formatOf(s)) to = leaf(s); }   // (its own name is kept inside)
      if (!formatOf(to)) throw new Error('not a book');
      return unbox(new File([blob], to), deep + 1);
    }
    let box;
    if (isRar(start.buffer)) box = await openRar(await f.arrayBuffer());
    else if (start[0] === 0x50 && start[1] === 0x4b) {
      const list = await Zip.list(f), by = new Map(list.filter(x => !x.name.endsWith('/')).map(x => [x.name, x])), has = n => by.has(n);
      // an ebook that lost its own ending on the way (some browsers save .epub as .zip)
      const was = has('META-INF/container.xml') ? '.epub' : has('word/document.xml') ? '.docx' : has('content.xml') && has('META-INF/manifest.xml') ? '.odt' : '';
      if (was) return [new File([f], stem(name) + was)];
      if (list.some(x => /(^|\/)backup\.json$/.test(x.name)) && list.some(x => /(^|\/)books\//.test(x.name))) throw Object.assign(new Error('a backup'), { backup: true });
      box = {
        names: [...by.keys()], size: n => by.get(n).size,
        read: async n => { const x = by.get(n), h = new Uint8Array(await f.slice(x.at, x.at + 30).arrayBuffer()); if (h[6] & 1) throw Object.assign(new Error('locked'), { pass: true }); return new Uint8Array(await Zip.get(f, x)); },
      };
    } else { const buf = await f.arrayBuffer(); if (!isTar(buf)) return [f]; box = openTar(buf); }
    const out = [];
    for (const n of booksIn(box.names)) {
      const read = async () => { const u = await box.read(n); if (!u) throw new Error('could not unpack'); const b = u.byteLength === u.buffer.byteLength ? u.buffer : u.slice().buffer; return formatOf(n) === 'html' ? withPictures(b, n, box) : b; };
      if (packed(n)) { try { out.push(...await unbox(new File([await read()], leaf(n)), deep + 1)); } catch (e) { out.push({ name: leaf(n), type: '', size: 0, arrayBuffer: async () => { throw e; } }); } }
      else out.push({ name: leaf(n), type: '', size: box.size ? box.size(n) : 0, arrayBuffer: read });
    }
    return out.length ? out : [f];
  }

  /* ---------------- typesetting ---------------- */
  const mctx = document.createElement('canvas').getContext('2d');
  // how wide a word is, remembered per font (v108: the key used to be the whole font name glued to the word, for every word of a long book)
  const wcache = new Map(); let wfont = '', wsize = 0;
  const widths = font => { let m = wcache.get(font); if (!m) { if (wsize > 90000 || wcache.size > 200) { wcache.clear(); wsize = 0; } wcache.set(font, m = new Map()); } return m; };
  function measureIn(m, font, s) { let w = m.get(s); if (w === undefined) { if (wfont !== font) { mctx.font = font; wfont = font; } w = mctx.measureText(s).width; m.set(s, w); wsize++; } return w; }
  const measure = (font, s) => measureIn(widths(font), font, s);
  function fontFor(r, fs, family, blk) {
    const b = r.b || blk.b, i = r.i || blk.i, fam = r.m ? FONTS.mono : family;
    const size = fs * (r.sup || r.sub ? .7 : 1) * (r.m ? .9 : 1) * (r.sz || 1) * (r.caps ? .82 : 1);
    return { css: `${i ? 'italic ' : ''}${b ? 'bold ' : ''}${size.toFixed(2)}px ${fam}`, size, fam, rise: r.sup ? -fs * .35 : r.sub ? fs * .18 : 0 };
  }
  // Breaks a paragraph into words (each word keeps its style and its character range in the book)
  function tokens(blk, fs, family, base) {
    const out = []; let off = base;
    for (const r of blk.runs) {
      if (r.br) { out.push({ br: true, cs: off, ce: off, ind: r.ind || 0 }); continue; }
      let s = r.caps ? r.s.toUpperCase() : r.s;
      const f = fontFor(r, fs, family, blk), W = widths(f.css), spw = measureIn(W, f.css, ' ');
      const parts = blk.pre ? s.split(/( )/) : s.split(/(\s+)/);
      for (const p of parts) {
        if (!p) continue;
        if (/^\s+$/.test(p) && !blk.pre) { if (out.length) out[out.length - 1].sp = true; off += p.length; continue; }
        // allow breaks after hyphens and dashes inside long words
        const sub = p.length > 12 ? p.split(/(?<=[-–—\/])(?=.)/) : [p];
        for (const q of sub) {
          const clean = q.replace(/\u00ad/g, '');
          out.push({ s: clean, raw: q, f, w: measureIn(W, f.css, clean), cs: off, ce: off + q.length, sp: false, spw });
          off += q.length;
        }
      }
    }
    return { toks: out, end: off };
  }
  function blockLen(b) { return b.t === 'p' ? b.runs.reduce((n, r) => n + (r.br ? 0 : r.s.length), 0) : 1; }

  /* Lays a whole book out, but only remembers where each page starts (v108). Les Misérables at the biggest text size is 18,000 pages:
     keeping every word's place on all of them took more memory than a phone gives an app. Now the first pass only finds the page
     breaks. `at(i)` sets page i again when it's wanted, from the paragraph that was under way when it began, through the same
     code, so it always comes out the same. The last few pages are kept. */
  function typeset(model, opt) {
    const fs = (opt.v === 1 ? 15.5 : 14.5) * (opt.size || 1), family = FONTS[opt.font] || FONTS.serif, lh = opt.lh || 1.42;
    // (v98) line spacing (opt.lh) and margins (opt.mg, a scale of the usual ones), both part of the layout key
    const mg = opt.mg || 1, M_L = Math.round(30 * mg), M_R = M_L, M_T = Math.round(40 * Math.sqrt(mg)), M_B = Math.round(46 * Math.sqrt(mg)), CW = PAGE_W - M_L - M_R, CH = PAGE_H - M_T - M_B;
    const starts = [], marks = [], n = model.blocks.length;   // (starts: each page's first character; marks: where to begin to set it again)
    let page = null, pi = -1, y = 0, off = 0, prevType = 'start', want = -1, stop = false, mark = null;   // (want: the page being set again, or -1 for the first pass)
    const newPage = () => {
      if (want >= 0 && pi === want) { stop = true; return; }
      pi++; page = { words: [], lines: [], imgs: [], rules: [], cs: off, ce: off, fill: null, nw: 0, nl: 0 }; y = M_T; if (want < 0) { starts.push(off); marks.push(mark); }
    };
    const blank = () => !page || (!page.nw && !page.imgs.length && !page.rules.length && !page.title);
    const anchorOff = new Map(); // block index -> char offset
    let broken = null;   // (a very long paragraph's lines, so its pages don't each break it again)
    function set(from) {
    for (let bi = from; bi < n && !stop; bi++) {
      const b = model.blocks[bi];
      if (want < 0) { anchorOff.set(bi, off); mark = { bi, pi, y, off, prevType, cs: page ? page.cs : 0, nw: page ? page.nw : 0, nl: page ? page.nl : 0, ni: page ? page.imgs.length : 0, nr: page ? page.rules.length : 0, title: page && page.title || null }; }
      if (b.t === 'pb') { if (!blank()) newPage(); if (stop) return; prevType = 'pb'; continue; }
      if (!page) newPage();
      if (b.t === 'hr') {
        if (y + fs * 2 > M_T + CH) newPage(); if (stop) return;
        y += fs * .9; page.rules.push({ x: PAGE_W / 2 - 40, y, w: 80 }); y += fs * .9; prevType = 'hr'; off += 1; page.ce = off; continue;
      }
      if (b.t === 'img') {
        const im = model.images.get(b.key) || { w: 600, h: 800 };
        if (b.full) {
          if (!blank()) newPage(); if (stop) return;
          const s = Math.min(PAGE_W / im.w, PAGE_H / im.h), w = im.w * s, h = im.h * s;
          page.imgs.push({ key: b.key, x: (PAGE_W - w) / 2, y: (PAGE_H - h) / 2, w, h, cs: off }); page.full = true;
          off += 1; page.ce = off; newPage(); prevType = 'pb'; continue;
        }
        let w = im.f ? CW * im.f : Math.min(CW, im.w * .75), h = im.h * w / im.w; const under = b.cap ? fs * 2.6 : 0;   // (room for the start of its caption)
        if (h > CH - under) { h = CH - under; w = im.w * h / im.h; }
        if (y + h + under > M_T + CH && !blank()) newPage(); if (stop) return;
        if (prevType !== 'pb' && !blank()) y += fs * .4;
        page.imgs.push({ key: b.key, x: M_L + (CW - w) / 2, y, w, h, cs: off });
        y += h + fs * .4; off += 1; page.ce = off; prevType = 'img'; continue;
      }
      // a paragraph
      const sz = b.sz || 1, bfs = fs * sz, lineH = bfs * lh * (b.head ? 1.05 : 1);
      const ml = (b.ml || 0) * fs, width = CW - ml - (b.mr || 0) * fs;
      const ind = b.head || b.bullet || b.al === 'c' ? 0 : b.ind != null ? b.ind * fs : b.gap != null ? 0 : (prevType === 'p' ? fs * 1.2 : 0);
      const kept = broken && broken.bi === bi ? broken : null, { toks, end } = kept || tokens(b, bfs, family, off);
      if (b.head) {
        if (prevType === 'pb' || blank()) y += fs * (+b.head[1] <= 2 ? 3 : 1.2); else y += fs * 1.3;
      } else if (b.gap != null) { if (prevType !== 'pb' && !blank()) y += fs * b.gap; }
      else if (b.bullet || b.ml) y += fs * .15; else if (prevType !== 'p' && prevType !== 'pb' && prevType !== 'start') y += fs * .35;
      // break into lines
      const lines = kept ? kept.lines : []; let cur = [], lw = 0, first = true, lead = 0, hang = 0;   // (lead: how far a verse line is set in; hang: the rest of one too long for the page)
      const inset = () => (first ? ind : lead) + hang, avail = () => width - inset();
      const pushLine = (last) => { lines.push({ toks: cur, last, first, inset: inset() }); cur = []; lw = 0; if (b.verse && !last && !hang) { if (first) lead = ind; hang = fs * 1.4; } first = false; };
      if (!kept) for (let k = 0; k < toks.length; k++) {
        const t = toks[k];
        if (t.br) { pushLine(true); lead = (t.ind || 0) * fs; hang = 0; continue; }
        const gap = cur.length && cur[cur.length - 1].sp ? cur[cur.length - 1].spw : 0;
        if (lw + gap + t.w > avail()) {
          // try a soft hyphen
          if (t.raw.includes('\u00ad')) {
            const segs = t.raw.split('\u00ad'); let best = -1;
            for (let j = segs.length - 1; j >= 1; j--) { const head = segs.slice(0, j).join('') + '-'; if (lw + gap + measure(t.f.css, head) <= avail()) { best = j; break; } }
            if (best > 0) {
              const head = segs.slice(0, best).join(''), tail = segs.slice(best).join('\u00ad'), hl = segs.slice(0, best).join('\u00ad').length + 1;
              cur.push({ s: head + '-', raw: head, f: t.f, w: measure(t.f.css, head + '-'), cs: t.cs, ce: t.cs + hl, sp: false, spw: t.spw }); pushLine(false);
              toks.splice(k + 1, 0, { s: tail.replace(/\u00ad/g, ''), raw: tail, f: t.f, w: measure(t.f.css, tail.replace(/\u00ad/g, '')), cs: t.cs + hl, ce: t.ce, sp: t.sp, spw: t.spw }); continue;
            }
          }
          // (Text View) a word that's part italic goes to the next line whole, with the comma or quote mark after it
          if (model.whole && cur.length) { let q = cur.length; while (q > 0 && !cur[q - 1].sp && !/[-–—\/]$/.test(cur[q - 1].s)) q--; if (q > 0 && q < cur.length) { k -= cur.length - q; cur.length = q; } }
          if (cur.length) { pushLine(false); k--; continue; } // try this word again on a fresh line
        }
        if (!cur.length && t.w > avail()) { // one huge word: split it by characters
          let s = t.s, cs = t.cs;
          while (measure(t.f.css, s) > avail() && s.length > 1) {
            let n = s.length; while (n > 1 && measure(t.f.css, s.slice(0, n)) > avail()) n = Math.floor(n * .85);
            n = Math.max(1, n - 1); const piece = s.slice(0, n) + (/\w/.test(s[n - 1]) && /\w/.test(s[n] || '') ? '-' : '');
            cur.push({ s: piece, f: t.f, w: measure(t.f.css, piece), cs, ce: cs + n, sp: false, spw: t.spw }); pushLine(false); s = s.slice(n); cs += n;
          }
          t.s = s; t.w = measure(t.f.css, s); t.cs = cs;
        }
        lw += (cur.length ? gap : 0) + t.w; cur.push(t);
      }
      if (!kept && (cur.length || !lines.length)) pushLine(true);
      if (!kept && lines.length > 120) broken = { bi, toks, end, lines };
      // keep a heading with the next couple of lines
      if (b.head && y + lineH * 3 > M_T + CH && !blank()) { newPage(); if (stop) return; y += fs * (+b.head[1] <= 2 ? 3 : 1); }
      for (let li = 0; li < lines.length; li++) {
        const L = lines[li];
        if (y + lineH > M_T + CH + 1) { newPage(); if (stop) return; }
        // a page that starts mid-paragraph starts at its first word, not at the paragraph
        if (!page.nl && !page.imgs.length && L.toks.length) { page.cs = Math.max(page.cs, L.toks[0].cs); if (want < 0) starts[pi] = page.cs; }
        page.nl++; page.nw += L.toks.length + (L.first && b.bullet ? 1 : 0);
        if (pi !== want) { y += lineH; if (L.toks.length) page.ce = L.toks[L.toks.length - 1].ce; continue; }   // (finding the breaks, or not at the page that's wanted yet)
        const base = y + bfs * .95 + (lineH - bfs * lh) / 2 + (lineH - bfs) * .22;
        const x0 = M_L + ml + L.inset, av = width - L.inset;
        let natural = 0; L.toks.forEach((t, j) => { natural += t.w + (j < L.toks.length - 1 && t.sp ? t.spw : 0); });
        const gaps = L.toks.filter((t, j) => j < L.toks.length - 1 && t.sp).length;
        const al = b.al || (b.head ? 'l' : 'j');
        let x = x0, extra = 0;
        if (al === 'c') x = x0 + (av - natural) / 2; else if (al === 'r') x = x0 + av - natural;
        else if (al === 'j' && !L.last && gaps) { extra = (av - natural) / gaps; if (extra > bfs * 1.2) extra = 0; }
        if (L.first && b.bullet) page.words.push({ s: b.bullet, x: x0 - Math.max(fs * 1.1, measure(fontFor({}, bfs, family, b).css, b.bullet) + fs * .35), y: base, w: measure(fontFor({}, bfs, family, b).css, b.bullet), f: fontFor({}, bfs, family, b), cs: L.toks[0] ? L.toks[0].cs : off, ce: L.toks[0] ? L.toks[0].cs : off, deco: true, top: y, h: lineH });
        const line = { top: y, h: lineH, words: [] };
        L.toks.forEach((t, j) => {
          const sp = j < L.toks.length - 1 && t.sp ? t.spw + extra : 0;
          const w = { s: t.s, x, y: base + t.f.rise, w: t.w, sw: sp, f: t.f, cs: t.cs, ce: t.ce, top: y, h: lineH, end: j === L.toks.length - 1 && !!(t.sp || L.last) };   // (`end`: a space or a new paragraph follows, but not half a word)
          page.words.push(w); line.words.push(w); x += t.w + sp;
        });
        page.lines.push(line);
        y += lineH;
        if (L.toks.length) page.ce = L.toks[L.toks.length - 1].ce;
      }
      off = end + 1; page.ce = Math.max(page.ce, off); prevType = b.head ? 'head' : 'p';
      if (b.head) y += fs * .5;
    }
    }
    // title page when there's no cover picture
    const cloth = !model.blocks.some(b => b.t === 'img' && b.full);
    if (cloth) { newPage(); page.title = { title: model.title || 'Untitled', author: model.author || '', hue: hashHue(model.title || '') }; page.fill = true; newPage(); }   // (the text always starts on the next page)
    set(0); if (pi < 0) newPage(); page = null; broken = null;
    const near = new Map();
    function at(i) {
      let P = near.get(i); if (P) { near.delete(i); near.set(i, P); return P; }
      if (!(i >= 0 && i < starts.length)) return null;
      if (cloth && i === 0) P = { words: [], lines: [], imgs: [], rules: [], cs: 0, ce: 0, fill: true, title: { title: model.title || 'Untitled', author: model.author || '', hue: hashHue(model.title || '') } };
      else {
        const m = marks[i]; want = i; stop = false;
        if (m) { ({ pi, y, off, prevType } = m); page = pi < 0 ? null : { words: [], lines: [], imgs: new Array(m.ni).fill(0), rules: new Array(m.nr).fill(0), cs: m.cs, ce: m.off, fill: null, title: m.title, nw: m.nw, nl: m.nl }; set(m.bi); }
        else { pi = i - 1; off = 0; prevType = 'start'; page = null; newPage(); set(0); }   // (the page after the cloth title page, or a book with nothing in it)
        P = page || { words: [], lines: [], imgs: [], rules: [], cs: starts[i], ce: starts[i], fill: null }; want = -1; page = null;
      }
      near.set(i, P); while (near.size > 24) near.delete(near.keys().next().value);
      return P;
    }
    const pages = { length: starts.length, at, cs: i => starts[i] };
    // where each anchor and chapter starts
    const anchorAt = new Map();
    model.blocks.forEach((b, bi) => { if (b.ids) for (const id of b.ids) anchorAt.set(id, anchorOff.get(bi)); });
    return { pages, fs, family, anchorAt, anchorOff };
  }
  function hashHue(s) { let h = 0; for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) | 0; return Math.abs(h) % 360; }

  /* ---------------- drawing ---------------- */
  function drawTitle(g, T) {
    const h = T.hue;
    const gr = g.createLinearGradient(0, 0, PAGE_W, PAGE_H); gr.addColorStop(0, `hsl(${h},32%,30%)`); gr.addColorStop(1, `hsl(${h},36%,20%)`);
    g.fillStyle = gr; g.fillRect(0, 0, PAGE_W, PAGE_H);
    g.strokeStyle = `hsla(${h + 30},60%,78%,.75)`; g.lineWidth = 1.4; g.strokeRect(18, 18, PAGE_W - 36, PAGE_H - 36); g.lineWidth = .7; g.strokeRect(24, 24, PAGE_W - 48, PAGE_H - 48);
    g.fillStyle = '#f3e6c6'; g.textAlign = 'center';
    let size = 30; const words = T.title.split(/\s+/); let lines;
    for (; size > 14; size -= 2) { g.font = `bold ${size}px ${FONTS.serif}`; lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > PAGE_W - 80 && cur) { lines.push(cur); cur = w; } else cur = t; } lines.push(cur); if (lines.length <= 5) break; }
    let y = PAGE_H * .38 - (lines.length - 1) * size * .6;
    for (const l of lines) { g.fillText(l, PAGE_W / 2, y); y += size * 1.2; }
    g.fillRect(PAGE_W / 2 - 24, y, 48, 1.2);
    if (T.author) { g.font = `italic 15px ${FONTS.serif}`; g.fillText(T.author, PAGE_W / 2, y + 30); }
    g.textAlign = 'left';
  }

  /* ---------------- documents ---------------- */
  function pageViewport(w, h, scale) {
    const L = window.pdfjsLib;
    if (L && L.PageViewport) return new L.PageViewport({ viewBox: [0, 0, w, h], scale, rotation: 0 });
    return { width: w * scale, height: h * scale, scale, rotation: 0, transform: [scale, 0, 0, -scale, 0, h * scale], rawDims: { pageWidth: w, pageHeight: h, pageX: 0, pageY: 0 }, viewBox: [0, 0, w, h] };
  }
  function makeImageCache(read, max = 10) {
    const cache = new Map();
    return {
      async get(key) {
        if (cache.has(key)) { const v = cache.get(key); cache.delete(key); cache.set(key, v); return v; }
        const p = (async () => { const bytes = await read(key); return bytes ? bytes instanceof Uint8Array || bytes instanceof ArrayBuffer ? decodeImage(bytes, key) : bytes : null; })();
        p.catch(() => { if (cache.get(key) === p) cache.delete(key); });   // (try again next time)
        cache.set(key, p);
        while (cache.size > max) { const [k, v] = cache.entries().next().value; cache.delete(k); Promise.resolve(v).then(b => b && b.close && b.close()).catch(() => { }); }
        return p;
      },
      clear() { for (const v of cache.values()) Promise.resolve(v).then(b => b && b.close && b.close()).catch(() => { }); cache.clear(); },
    };
  }

  // a patch of a PDF page as a picture, drawn when it's needed, sharp enough to fill the page (`wide`: how many dots across)
  async function pdfPic(pdf, q, wide, raw) {
    const pg = await pdf.getPage(q.p + 1), s = Math.min((wide || 1400) / q.w, 2000 / q.h, 6), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(q.w * s)); c.height = Math.max(1, Math.round(q.h * s));
    await pg.render({ canvasContext: c.getContext('2d', { willReadFrequently: !!raw }), viewport: pg.getViewport({ scale: s, offsetX: -q.x * s, offsetY: -q.y * s }) }).promise; try { pg.cleanup(); } catch (e) { }
    if (raw || !window.createImageBitmap) return c; const b = await createImageBitmap(c); c.width = c.height = 0; return b;
  }

  function reflowDoc(model, opt) {
    const T = typeset(model, opt), pages = T.pages, imgs = makeImageCache(model.readImage || (async () => null));
    const key = layoutKey(!opt.v && model.v ? { ...opt, v: model.v } : opt);
    function pageOf(cs) { let lo = 0, hi = pages.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (pages.cs(m) <= cs) lo = m; else hi = m - 1; } return lo; }
    const pdfStart = i => (T.anchorOff.get(model.pageBlock[i]) || 0) + (model.pageOff ? model.pageOff[i] || 0 : 0);   // where PDF page i starts (Text View)
    const styleKey = f => f.fam === FONTS.mono ? 'mono' : f.fam === FONTS.sans ? 'sans' : 'serif';
    let _chars = null;
    const doc = {
      numPages: pages.length, reflow: true, key, model,
      // all the words in one string, each at its own character position (to find a marked passage again)
      chars() { if (_chars != null) return _chars; const out = []; let len = 0; model.blocks.forEach((b, bi) => { const o = T.anchorOff.get(bi) || 0; if (o > len) { out.push('\n'.repeat(o - len)); len = o; } if (b.runs) for (const r of b.runs) if (!r.br && r.s) { out.push(r.s); len += r.s.length; } }); return _chars = out.join(''); },
      pdfPageOff: model.pageBlock ? i => { i = Math.max(0, Math.min(model.pageBlock.length - 1, i)); return pdfStart(i); } : null,
      pdfPageAt: model.pageBlock ? off => { const pb = model.pageBlock; let lo = 0, hi = pb.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (pdfStart(m) <= off) lo = m; else hi = m - 1; } return lo; } : null,
      async getPage(n) {
        const P = pages.at(n - 1); if (!P) throw new Error('no page ' + n);
        return {
          pageNumber: n, picture: P.full ? P.imgs[0] : null,
          getViewport: ({ scale = 1 } = {}) => pageViewport(PAGE_W, PAGE_H, scale),
          render({ canvasContext: g, viewport }) {
            let cancelled = false;
            const promise = (async () => {
              const s = viewport.scale; g.save(); g.scale(s, s);
              if (P.title) drawTitle(g, P.title);
              for (const im of P.imgs) { try { const bm = await imgs.get(im.key); if (cancelled) break; if (bm) g.drawImage(bm, im.x, im.y, im.w, im.h); } catch (e) { } }
              g.fillStyle = INK; g.textBaseline = 'alphabetic';
              let lastFont = '';
              for (const w of P.words) { if (w.f.css !== lastFont) { g.font = w.f.css; lastFont = w.f.css; } g.fillText(w.s, w.x, w.y); }
              g.strokeStyle = '#8a8378'; g.lineWidth = .8; for (const r of P.rules) { g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x + r.w, r.y); g.stroke(); }
              g.restore();
              if (cancelled) { const e = new Error('cancelled'); e.name = 'RenderingCancelledException'; throw e; }
            })();
            return { promise, cancel() { cancelled = true; } };
          },
          async getTextContent() {
            const items = [], styles = {};
            for (const w of P.words) {
              if (w.deco) continue;
              const fn = 'f_' + styleKey(w.f); styles[fn] = styles[fn] || { fontFamily: w.f.fam, ascent: .8, descent: -.2, vertical: false };
              const str = w.s + (w.sw ? ' ' : '');
              items.push({ str, dir: 'ltr', width: w.w + (w.sw || 0), height: w.f.size, transform: [w.f.size, 0, 0, w.f.size, w.x, PAGE_H - w.y], fontName: fn, hasEOL: !!w.end });
            }
            return { items, styles, lang: null };
          },
          cleanup() { },
        };
      },
      async getMetadata() { return { info: { Title: model.title || '', Author: model.author || '' } }; },
      async getOutline() {
        const out = [], stack = [{ d: -1, items: out }];
        for (const t of model.toc || []) {
          let cs = null;
          if (t.href) {
            const [file, frag] = t.href.split('#');
            if (frag && T.anchorAt.has(t.href)) cs = T.anchorAt.get(t.href); else if (frag && T.anchorAt.has(frag)) cs = T.anchorAt.get(frag);
            else if (model.fileStart && model.fileStart.has(file)) cs = T.anchorOff.get(model.fileStart.get(file));
          }
          const it = { title: t.title, dest: cs == null ? null : [pageOf(cs)], items: [] };
          while (stack.length > 1 && stack[stack.length - 1].d >= t.d) stack.pop();
          stack[stack.length - 1].items.push(it); stack.push({ d: t.d, items: it.items });
        }
        return out;
      },
      async getDestination(d) { return d; }, async getPageIndex(r) { return r; },
      destroy() { imgs.clear(); return Promise.resolve(); },
      // character positions: what lets highlights and your place survive a text-size change
      pageStart: i => pages.cs(clamp(i, 0, pages.length - 1)),
      pageOf,
      rangeOfRects(rects) {
        let cs = Infinity, ce = -Infinity;
        for (const r of rects) {
          const P = pages.at(r.p); if (!P) continue;
          const x0 = r.x * PAGE_W, x1 = (r.x + r.w) * PAGE_W, y0 = r.y * PAGE_H, y1 = (r.y + r.h) * PAGE_H;
          for (const w of P.words) { if (w.deco) continue; const cy = w.top + w.h / 2, cx = w.x + w.w / 2; if (cy >= y0 && cy <= y1 && cx >= x0 && cx <= x1) { cs = Math.min(cs, w.cs); ce = Math.max(ce, w.ce); } }
        }
        return cs <= ce ? [cs, ce] : null;
      },
      rectsFor(cs, ce) {
        const out = [];
        for (let p = pageOf(cs); p < pages.length && pages.cs(p) <= ce; p++) {
          for (const L of pages.at(p).lines) {
            const ws = L.words.filter(w => w.ce > cs && w.cs < ce); if (!ws.length) continue;
            const a = ws[0], z = ws[ws.length - 1];
            out.push({ p, x: +(a.x / PAGE_W).toFixed(5), y: +((L.top + L.h * .08) / PAGE_H).toFixed(5), w: +((z.x + z.w - a.x) / PAGE_W).toFixed(5), h: +((L.h * .86) / PAGE_H).toFixed(5) });
          }
        }
        return out;
      },
    };
    return doc;
  }

  // comics (CBZ, CBR, CBT): every picture is a page, at its own size
  async function cbzDoc(buf, name, fmt) {
    const z = fmt === 'cbr' || isRar(buf) ? await openRar(buf) : fmt === 'cbt' || isTar(buf) ? openTar(buf) : openZip(buf);
    const nat = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
    const names = z.names.filter(n => /\.(jpe?g|png|gif|webp)$/i.test(n) && !/(^|\/)(__MACOSX|\.)/.test(n)).sort(nat);
    if (!names.length) throw new Error('no pictures');
    const sizes = new Array(names.length).fill(null);
    const sizeOf = async i => { if (!sizes[i]) { const b = await z.read(names[i]); const s = b && imgSize(b) || { w: 1000, h: 1500 }; sizes[i] = { w: s.w * .75, h: s.h * .75 }; } return sizes[i]; };
    await sizeOf(0);
    const imgs = makeImageCache(k => z.read(k), 6);
    let title = cleanName(name);
    const ci = z.names.find(n => /comicinfo\.xml$/i.test(n));
    let author = '';
    if (ci) try { const x = xmlText(await z.text(ci)); title = byTag(x, 'Title')[0]?.textContent || byTag(x, 'Series')[0]?.textContent || title; author = byTag(x, 'Writer')[0]?.textContent || ''; } catch (e) { }
    return {
      numPages: names.length, fixed: true,
      // every page's size at once, where that's quicker than one by one
      measure: z.each ? async on => { const at = new Map(names.map((n, i) => [n, i])); await z.each((n, b) => { const i = at.get(n), s = i != null && b && imgSize(b); if (i != null && !sizes[i]) sizes[i] = { w: (s ? s.w : 1000) * .75, h: (s ? s.h : 1500) * .75 }; return on(); }); } : null,
      async getPage(n) {
        const i = n - 1, s = await sizeOf(i);
        return {
          pageNumber: n,
          getViewport: ({ scale = 1 } = {}) => pageViewport(s.w, s.h, scale),
          render({ canvasContext: g, viewport }) { let c = false; const promise = (async () => { const bm = await imgs.get(names[i]); if (!c && bm) g.drawImage(bm, 0, 0, s.w * viewport.scale, s.h * viewport.scale); })(); return { promise, cancel() { c = true; } }; },
          async getTextContent() { return { items: [], styles: {} }; }, cleanup() { },
        };
      },
      async getMetadata() { return { info: { Title: title, Author: author } }; },
      async getOutline() { return []; }, async getDestination(d) { return d; }, async getPageIndex(r) { return r; },
      destroy() { imgs.clear(); return Promise.resolve(); },
    };
  }

  const isRar = buf => { const u = new Uint8Array(buf, 0, 4); return u[0] === 0x52 && u[1] === 0x61 && u[2] === 0x72 && u[3] === 0x21; };
  const isTar = buf => buf.byteLength > 262 && String.fromCharCode(...new Uint8Array(buf, 257, 5)) === 'ustar';
  // a contents list from the headings, for books that don't come with one
  function headingsToc(model) {
    if (model.toc && model.toc.length) return;
    const toc = []; let n = 0;
    for (const b of model.blocks) if (b.t === 'p' && b.head && +b.head[1] <= 3) { const id = 'auto' + (n++); b.ids = (b.ids || []).concat(id); toc.push({ title: b.runs.map(r => r.s || '').join('').replace(/\s+/g, ' ').trim().slice(0, 80), href: '#' + id, d: +b.head[1] - 1 }); }
    if (toc.length >= 2 && toc.length < 1500) { const minD = Math.min(...toc.map(t => t.d)); toc.forEach(t => t.d -= minD); model.toc = toc; }
  }

  /* ---------------- entry points ---------------- */
  const layoutKey = opt => `${(opt.size || 1).toFixed(2)}|${opt.font || 'serif'}|${opt.v || 2}` + ((opt.lh && opt.lh !== 1.42) || (opt.mg && opt.mg !== 1) ? `|${(opt.lh || 1.42).toFixed(2)}|${(opt.mg || 1).toFixed(2)}` : '');
  const parseKey = k => { const p = (k || '').split('|'); return { size: +p[0] || 1, font: p[1] || 'serif', v: +p[2] || 1, lh: +p[3] || 1.42, mg: +p[4] || 1 }; };
  const models = new WeakMap();
  async function parse(buf, fmt, name) {
    if (fmt === 'epub') return parseEPUB(buf);
    if (fmt === 'txt') return parseTXT(buf, name);
    if (fmt === 'md') return parseMD(buf, name);
    if (fmt === 'html') return parseHTMLFile(buf, name);
    if (fmt === 'mobi') return parseMOBI(buf, name);
    if (fmt === 'docx') return parseDOCX(buf, name);
    if (fmt === 'odt') return parseODT(buf, name);
    if (fmt === 'rtf') return parseRTF(buf, name);
    if (fmt === 'fb2') return parseFB2(buf, name);
    throw new Error('unsupported format ' + fmt);
  }

  // ---- Text View for PDFs (v99, rebuilt in v101): the PDF's words, read with pdf.js and set again as a flowing book, so
  // text size, font, line spacing and margins all work. A PDF only knows where each piece of text sits, so the book's shape
  // is worked out from the layout, in this order:
  //   1. read    every page's pieces: place, size, italic, bold, fixed-width (from the font's own name)
  //   2. rows    pieces on one line, with drop caps and raised note numbers put back where they belong
  //   3. edges   page numbers and running heads go (numbers that count up with the pages; words that come back at the same
  //              height; anything else standing apart in that same strip)
  //   4. shape   each line is plain, a quote or verse, centered, on the right, a list item, a heading or a footnote
  //   5. join    lines into paragraphs: a line that stopped although the next word would have fitted is a real line end
  // model.pageBlock[i] and pageOff[i] say where PDF page i starts (block, characters into it), to go between the two views.
  // what a page draws besides words: pictures, and lines and shapes that sit close enough together to be one drawing. Works from
  // pdf.js's drawing list, following where each thing lands, then marks it all on a coarse grid and takes the patches that touch
  const CELL = 4;
  function drawn(ol, V, W, H) {
    const O = window.pdfjsLib.OPS, mul = (m, t) => [m[0] * t[0] + m[2] * t[1], m[1] * t[0] + m[3] * t[1], m[0] * t[2] + m[2] * t[3], m[1] * t[2] + m[3] * t[3], m[0] * t[4] + m[2] * t[5] + m[4], m[1] * t[4] + m[3] * t[5] + m[5]];
    const boxOf = (m, x0, y0, x1, y1) => { const xs = [], ys = []; for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { xs.push(m[0] * x + m[2] * y + m[4]); ys.push(m[1] * x + m[3] * y + m[5]); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
    const cut = (a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
    let S = { m: V, clip: [0, 0, W, H], white: false }, path = null, mask = 0; const st = [], groups = [], all = [];
    const add = (b, img) => { if (mask) return; b = cut(b, S.clip); if (b[2] - b[0] < -.01 || b[3] - b[1] < -.01) return; all.push({ b, img }); };
    const unit = (m, img = true) => add(boxOf(m, 0, 0, 1, 1), img);
    ol.fnArray.forEach((f, i) => {
      const a = ol.argsArray[i];
      switch (f) {
        case O.save: st.push({ ...S }); break;
        case O.restore: if (st.length) S = st.pop(); break;
        case O.transform: S.m = mul(S.m, a); break;
        case O.paintFormXObjectBegin: st.push({ ...S }); if (a[0]) S.m = mul(S.m, a[0]); if (a[1]) S.clip = cut(S.clip, boxOf(S.m, ...a[1])); break;
        case O.paintFormXObjectEnd: if (st.length) S = st.pop(); break;
        case O.beginGroup: { const k = !!(a[0] && a[0].smask); groups.push(k); if (k) mask++; break; }
        case O.endGroup: if (groups.pop()) mask--; break;
        case O.setFillRGBColor: S.white = Math.min(a[0], a[1], a[2]) > 250; break;
        case O.setFillColorN: S.white = false; break;
        case O.constructPath: { const q = a[2]; path = q && isFinite(q[0]) && isFinite(q[2]) ? { b: boxOf(S.m, q[0], q[2], q[1], q[3]) } : null; break; }
        case O.clip: case O.eoClip: if (path) S.clip = cut(S.clip, path.b); break;
        case O.endPath: path = null; break;
        case O.fill: case O.eoFill: if (path && !S.white) add(path.b); path = null; break;
        case O.stroke: case O.closeStroke: case O.fillStroke: case O.eoFillStroke: case O.closeFillStroke: case O.closeEOFillStroke: if (path) add(path.b); path = null; break;
        case O.shadingFill: add(S.clip); break;
        case O.paintImageXObject: case O.paintInlineImageXObject: case O.paintImageMaskXObject: case O.paintSolidColorImageMask: unit(S.m); break;
        case O.paintImageXObjectRepeat: case O.paintImageMaskXObjectRepeat: { const mk = f === O.paintImageMaskXObjectRepeat, sx = a[1], sy = mk ? a[4] : a[2], pos = mk ? a[5] : a[3]; for (let k = 0; pos && k < pos.length; k += 2) unit(mul(S.m, [sx, mk ? a[2] || 0 : 0, mk ? a[3] || 0 : 0, sy, pos[k], pos[k + 1]])); break; }
        case O.paintInlineImageXObjectGroup: for (const x of a[1] || []) if (x.transform) unit(mul(S.m, x.transform)); break;
        case O.paintImageMaskXObjectGroup: for (const x of a[0] || []) if (x.transform) unit(mul(S.m, x.transform)); break;
      }
    });
    const area = W * H, out = [], size = b => Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]);
    const bg = all.filter(q => q.img && size(q.b) > area * .8), rest = all.filter(q => !(size(q.b) > area * (q.img ? .8 : .6))); if (bg.length) out.push({ b: bg[0].b, page: true, img: 1, n: 1, odd: 0 });
    if (!rest.length) return out;
    const gw = Math.ceil(W / CELL) + 1, gh = Math.ceil(H / CELL) + 1, grid = new Int32Array(gw * gh), P = all.length, up = Array.from({ length: rest.length + 1 }, (_, k) => k), root = k => { while (up[k] !== k) k = up[k] = up[up[k]]; return k; };
    rest.forEach((q, k) => {
      const id = k + 1, x0 = Math.max(0, Math.floor((q.b[0] - 1) / CELL)), x1 = Math.min(gw - 1, Math.floor((q.b[2] + 1) / CELL)), y0 = Math.max(0, Math.floor((q.b[1] - 1) / CELL)), y1 = Math.min(gh - 1, Math.floor((q.b[3] + 1) / CELL));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const o = grid[y * gw + x]; if (o) up[root(o)] = root(id); grid[y * gw + x] = id; }
    });
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const o = grid[y * gw + x]; if (!o) continue; for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || xx >= gw || yy >= gh) continue; const q = grid[yy * gw + xx]; if (q) up[root(o)] = root(q); } }
    const by = new Map(); void P;
    rest.forEach((q, k) => { const r = root(k + 1), w = q.b[2] - q.b[0], h = q.b[3] - q.b[1]; let c = by.get(r); if (!c) by.set(r, c = { b: [...q.b], img: 0, n: 0, odd: 0 }); c.b = [Math.min(c.b[0], q.b[0]), Math.min(c.b[1], q.b[1]), Math.max(c.b[2], q.b[2]), Math.max(c.b[3], q.b[3])]; c.n++; if (q.img) c.img = Math.max(c.img, size(q.b)); else if (w > 3 && h > 3) c.odd++; });
    out.push(...by.values()); return out;
  }
  const TV_VER = 3;   // (raise it whenever the result changes: the app keeps the finished model, and moves marks across)
  const CAPTION = /^(?:fig(?:ure|\.)?|table|plate|map|photo(?:graph)?|illustration|image|chart|diagram|exhibit|listing)\b\.?\s*(?:[\divxlc]+|[:.—–-])/i;
  const HEADWORD = /^(chapter|part|book|section|act|scene|canto|letter|volume|lesson|step|prologue|epilogue|introduction|preface|foreword|afterword|appendix|contents|table of contents|acknowledge?ments?|dedication|interlude|conclusion|author.s note|about the author|also by|index|glossary|bibliography|notes|the end)\b/i;
  const ORDINAL = /^(?:[ivxlc]+|\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty)(?:[- ]\w+)?)[.:]?$/i;
  const BULLET = /^[•◦▪●■□‣⁃➢➤✓✔★·o\uf0b7\uf0a7\uf076]$/, MARK = /^(?:\(?\d{1,3}[.)]|\(?[a-zA-Z][.)])$/;
  function fontStyle(f) {
    const nm = String(f && (f.name || f.loadedName) || '').replace(/^[A-Z]{6}\+/, '');
    return {
      i: !!(f && f.italic) || /ital|obli|slant|kursiv|[-,]it\b|(?:bold|medium|light|semi|black|book)it\b|It$|^CM(?:TI|SL|BXTI|MI)\d|^SF(?:TI|SL|BI)/i.test(nm) && !/capital|digital|orbital/i.test(nm),
      b: !!(f && (f.bold || f.black)) || /bold|black|heavy|demi|[-,]medi?\b|-bd\b|^CMBX|^SFBX/i.test(nm),
      m: !!(f && f.isMonospace) || /mono|courier|consol|typewriter|menlo|1mn|fixed|sourcecode|firacode|inconsolata|andale|terminal|^CMTT|^SFTT|^LMTT/i.test(nm),
    };
  }
  const median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
  // the commonest value, counting near misses as the same (scanned books wobble)
  function peak(map, near) { let best = 0, at = 0; for (const k of map.keys()) { let s = 0; for (const [q, v] of map) if (Math.abs(q - k) <= near(k)) s += v; s += map.get(k) * .01; if (s > best) { best = s; at = k; } } return at; }
  const ROMAN = { i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000 };
  function roman(s) { s = s.toLowerCase(); if (!/^m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/.test(s) || !s) return 0; let n = 0; for (let i = 0; i < s.length; i++) { const a = ROMAN[s[i]], b = ROMAN[s[i + 1]] || 0; n += a < b ? -a : a; } return n; }
  // a page number on its own ("12", "- 12 -", "Page 12 of 300", "xiv"), or at either end of a running head
  function pageNums(t) {
    const out = [], one = (s, alone) => {
      let q = s.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, ''); if (/^[\dlIOoS]{1,4}$/.test(q) && /\d/.test(q)) q = q.replace(/[lI]/g, '1').replace(/[Oo]/g, '0').replace(/S/g, '5');
      if (/^\d{1,4}$/.test(q)) out.push({ k: 'a', n: +q, alone }); else if (/^[ivxlc]+$/i.test(q) && roman(q)) out.push({ k: 'r', n: roman(q), alone });
    };
    const w = t.replace(/^(?:page|pg\.?|p\.)\s+/i, '').replace(/\s*(?:of|\/)\s*\d+\W*$/i, '').trim().split(/\s+/).filter(x => /[\p{L}\d]/u.test(x));
    if (w.length === 1) one(w[0], true); else if (w.length > 1) { one(w[0], false); one(w[w.length - 1], false); }
    return out;
  }
  const JOINS = /^(?:under|over|some|every|after|with|where|when|what|thing|things|body|time|times|self|selves|ship|less|ness|ward|wards|ever|fore|stand|stood|standing|here|there|hood|work|house|side|line|light|sight|come|back|down|town|land)$/;   // (words that make one word with another: understand, somewhere)
  const headKey = t => t.toLowerCase().split(/\s+/).filter(w => !/\d/.test(w) && !(roman(w.replace(/\W/g, '')) && w.replace(/\W/g, '').length < 8)).join('').replace(/[^\p{L}]/gu, '');
  function alike(a, b) { if (a === b) return true; const n = Math.max(a.length, b.length); if (n < 6 || Math.abs(a.length - b.length) > n * .25) return false; const g = s => { const m = new Map(); for (let i = 0; i < s.length - 1; i++) { const k = s.slice(i, i + 2); m.set(k, (m.get(k) || 0) + 1); } return m; }, A = g(a), B = g(b); let c = 0; for (const [k, v] of A) c += Math.min(v, B.get(k) || 0); return 2 * c / (a.length + b.length - 2) > .68; }
  const bare = s => s.toLowerCase().replace(/[^\p{L}\d]/gu, '');

  async function pdfModel(pdf, opt = {}) {
    const n = pdf.numPages, pages = new Array(n), stop = () => opt.stop && opt.stop(); let done = 0;
    /* ---- 1. read ---- */
    // Fonts are shared by the pages, so a page's drawing list is only read when it has a font not seen before (that's what
    // loads the fonts). They arrive a moment later than the list does, so wait for each one: v100 asked too early and lost italics
    const fonts = new Map(), PLAIN = { i: false, b: false, m: false };
    const fontOf = (pg, fn) => { if (!fonts.has(fn)) fonts.set(fn, new Promise(ok => { const t = setTimeout(() => ok(PLAIN), 5000); try { pg.commonObjs.get(fn, f => { clearTimeout(t); ok(fontStyle(f)); }); } catch (e) { clearTimeout(t); ok(PLAIN); } })); return fonts.get(fn); };
    const read = async i => {
      const P = pages[i] = { its: [], caps: [], W: 0, H: 0, art: null };
      try {
        const pg = await pdf.getPage(i + 1), vp = pg.getViewport({ scale: 1 }), V = vp.transform, tc = await pg.getTextContent(); P.W = vp.width; P.H = vp.height;
        const fns = [...new Set(tc.items.filter(it => it.str && it.str.trim()).map(it => it.fontName).filter(Boolean))];
        let drew = false; if (fns.some(fn => !fonts.has(fn))) { try { P.art = drawn(await pg.getOperatorList(), V, P.W, P.H); drew = true; } catch (e) { } }
        const st = new Map(); for (const fn of fns) st.set(fn, await fontOf(pg, fn));
        for (const it of tc.items) {
          if (!it.str || !it.transform) continue; const t = it.transform;
          const a = V[0] * t[0] + V[2] * t[1], b = V[1] * t[0] + V[3] * t[1], c = V[0] * t[2] + V[2] * t[3], d = V[1] * t[2] + V[3] * t[3], x = V[0] * t[4] + V[2] * t[5] + V[4], y = V[1] * t[4] + V[3] * t[5] + V[5];
          if (Math.abs(b) > Math.abs(a) * .2 || a < 0) continue;   // sideways text (watermarks, spines) isn't part of the reading
          const h = Math.hypot(c, d) || it.height || 10, s = it.str.replace(/[\u0000-\u0008\u000b-\u001f\ufffd]|[\uf000-\uf8ff](?<![\uf0b7\uf0a7\uf076])/g, '').replace(/\t/g, ' ');
          if (!s.trim()) { if (it.width > 0 && s) P.its.push({ sp: true, x, y, w: it.width, h }); continue; }
          const f = st.get(it.fontName) || PLAIN;
          P.its.push({ s, x, y, w: it.width || 0, h, i: f.i || Math.abs(c) > h * .1, b: f.b, m: f.m });
        }
        if (drew) try { pg.cleanup(); } catch (e) { }   // (its pictures came along with the drawing list)
      } catch (e) { if (stop()) return; console.warn('Text View: page ' + (i + 1), e); }
      done++; opt.onProgress && opt.onProgress(done, n * 2);
    };
    // the pictures: every page's drawing list, two at a time (they can be big). A scanned book is one big picture per page with
    // the words hidden on top: its pages are only looked at when they've hardly any words
    const look = async i => { const P = pages[i]; if (!P.art && P.W) { try { const pg = await pdf.getPage(i + 1); P.art = drawn(await pg.getOperatorList(), pg.getViewport({ scale: 1 }).transform, P.W, P.H); pg.cleanup(); } catch (e) { } } done++; opt.onProgress && opt.onProgress(done, n * 2); };
    const wordy = i => pages[i].its.reduce((s, t) => s + (t.sp ? 0 : t.s.trim().length), 0), quit = () => { if (stop()) throw Object.assign(new Error('stopped'), { stopped: true }); };
    for (let i = 0; i < n; i += 6) { if (stop()) throw Object.assign(new Error('stopped'), { stopped: true }); await Promise.all(Array.from({ length: Math.min(6, n - i) }, (_, k) => read(i + k))); }
    quit(); if (!pages.some((_, i) => wordy(i))) throw Object.assign(new Error('no text in this PDF'), { notext: true });
    const texty = pages.map((_, i) => i).filter(i => wordy(i) > 200), some = [...new Set([.1, .3, .5, .7, .9].map(k => texty[Math.floor(texty.length * k)]).filter(i => i != null))]; for (const i of some) await look(i);
    const scan = some.length > 0 && some.filter(i => (pages[i].art || []).some(a => a.page)).length >= some.length * .8, todo = pages.map((_, i) => i).filter(i => !some.includes(i) && (!scan || wordy(i) < 60));
    for (let i = 0; i < todo.length; i += 2) { quit(); await Promise.all(todo.slice(i, i + 2).map(look)); }
    // the body text's size; and if nearly all of the book is bold or slanted, that's just its look
    const hs = new Map(); let chars = 0, bc = 0, ic = 0;
    for (const P of pages) for (const t of P.its) if (!t.sp) { const k = Math.round(t.h * 4) / 4, l = t.s.length; hs.set(k, (hs.get(k) || 0) + l); chars += l; if (t.b) bc += l; if (t.i) ic += l; }
    if (!chars) throw Object.assign(new Error('no text in this PDF'), { notext: true });
    const body = peak(hs, k => k * .06) || 10, em = body, tight = [...hs].reduce((s, [k, v]) => s + (Math.abs(k - body) <= .26 ? v : 0), 0) / [...hs].reduce((s, [k, v]) => s + (Math.abs(k - body) < body * .12 ? v : 0), 0);
    const noisy = tight < .75, allB = bc > chars * .7, allI = ic > chars * .7;

    /* ---- pictures ---- */
    // which of the drawn patches are pictures, not logos, page backgrounds, or lines and boxes around ordinary text
    const place = b => b.map(v => Math.round(v / 3)).join(), sizeK = b => Math.round((b[2] - b[0]) / 2) + 'x' + Math.round((b[3] - b[1]) / 2), sameAt = new Map(), sameSz = new Map(), pics = {};
    for (const P of pages) for (const k of new Set((P.art || []).map(a => place(a.b)))) sameAt.set(k, (sameAt.get(k) || 0) + 1);
    for (const P of pages) for (const k of new Set((P.art || []).map(a => sizeK(a.b)))) sameSz.set(k, (sameSz.get(k) || 0) + 1);
    // is there anything on it? (a scanned blank page is a picture too)
    const inked = async (i, b) => { try { const c = await Books.pdfPic(pdf, { p: i, x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1] }, 90, true), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lo = 255, hi = 0, dark = 0; const g = []; for (let k = 0; k < d.length; k += 4) { const v = d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11; g.push(v); if (v < lo) lo = v; if (v > hi) hi = v; } const paper = [...g].sort((a, b) => a - b)[Math.floor(g.length * .9)]; for (const v of g) if (v < paper - 26) dark++; return hi - lo < 30 ? 0 : dark / g.length; } catch (e) { return 0; } };
    for (let i = 0; i < n; i++) {
      const P = pages[i], area = P.W * P.H, inB = (t, b, m = 0) => { const x = t.x + t.w / 2, y = t.y - t.h * .3; return x > b[0] - m && x < b[2] + m && y > b[1] - m && y < b[3] + m; }, got = [];
      for (const a of P.art || []) {
        let b = [Math.max(0, a.b[0]), Math.max(0, a.b[1]), Math.min(P.W, a.b[2]), Math.min(P.H, a.b[3])]; const w = b[2] - b[0], h = b[3] - b[1], A = w * h, inside = P.its.filter(t => !t.sp && inB(t, b)), letters = inside.reduce((s, t) => s + t.s.trim().length, 0);
        if (a.page) { if (letters > 60 || (i === 0 && opt.cover)) continue; const k = await inked(i, b); if (k < (letters > 12 ? .12 : .012)) continue; got.push({ b, whole: true }); continue; }
        if (w < body * 1.6 || h < body * 1.6 || (w < body * 3 && h < body * 3 && !a.img)) continue;
        if (A < area * .08 && (sameAt.get(place(a.b)) || 0) >= Math.max(3, n * .04)) continue; if (A < area * .012 && (sameSz.get(sizeK(a.b)) || 0) >= 4) continue;
        // words inside: labels go with the picture, but a page of prose on a tinted panel, or code in a box, stays text
        const lines = new Map(); for (const t of inside) { const k = Math.round(t.y / 3); lines.set(k, (lines.get(k) || '') + ' ' + t.s); } const ls = [...lines.values()].map(s => s.trim().split(/\s+/).length), prose = ls.filter(k => k > 6).length, mono = inside.reduce((s, t) => s + (t.m ? t.s.length : 0), 0) > letters * .6;
        if (a.img < A * .3) { if (h < body * 2.6 || w < body * 5 || (a.odd < 3 && a.n < 8) || (letters && mono && a.odd < 6) || prose > Math.max(1, ls.length * .34)) continue; } else if (letters > 160 && prose > ls.length * .4) continue;
        // labels just outside a drawing belong to it (the numbers along a chart's axes)
        if (a.img < A * .5) for (let r = 0; r < 2; r++) for (const t of P.its) if (!t.sp && !inB(t, b) && t.s.trim().length < 26 && (t.h < body * .93 || (t.y - t.h * .3 > b[1] && t.y - t.h * .3 < b[3] && t.w < body * 7)) && t.x + t.w > b[0] - body && t.x < b[2] + body && t.y > b[1] - body * .5 && t.y - t.h < b[3] + body * .8 && !CAPTION.test(t.s.trim())) b = [Math.min(b[0], t.x), Math.min(b[1], t.y - t.h), Math.max(b[2], t.x + t.w), Math.max(b[3], t.y + t.h * .25)];
        for (const t of inside) if (t.s.trim().length < 40) b = [Math.min(b[0], t.x), Math.min(b[1], t.y - t.h * .9), Math.max(b[2], t.x + t.w), Math.max(b[3], t.y + t.h * .25)];   // (never cut through a label)
        got.push({ b, art: a.img < A * .5 });
      }
      // patches that overlap, or strips of one picture, are one
      for (let m = true; m;) { m = false; for (let a = 0; a < got.length && !m; a++) for (let c = a + 1; c < got.length; c++) { const p = got[a].b, q = got[c].b, ox = Math.min(p[2], q[2]) - Math.max(p[0], q[0]), oy = Math.min(p[3], q[3]) - Math.max(p[1], q[1]), g = got[a].art && got[c].art ? body * 2 : 2, lap = (o, k) => o > Math.min(p[k + 2] - p[k], q[k + 2] - q[k]) * .5; if ((ox > -2 && oy > -2) || (g > 2 && ((ox > -g && lap(oy, 1)) || (oy > -g && lap(ox, 0)) || (ox > -g && oy > -g)))) { got[a].b = [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])]; got[a].whole = got[a].whole || got[c].whole; got.splice(c, 1); m = true; break; } } }
      P.pics = got.map((g, k) => { const e = g.whole ? 0 : 1.5, b = [Math.max(0, g.b[0] - e), Math.max(0, g.b[1] - e), Math.min(P.W, g.b[2] + e), Math.min(P.H, g.b[3] + e)], key = 'p' + i + '-' + k; P.its = P.its.filter(t => t.sp || !inB(t, b)); pics[key] = { p: i, x: +b[0].toFixed(1), y: +b[1].toFixed(1), w: +(b[2] - b[0]).toFixed(1), h: +(b[3] - b[1]).toFixed(1) }; return { key, b }; }).sort((a, c) => a.b[1] - c.b[1]);
      P.art = null;
    }

    /* ---- 2. rows ---- */
    const words = new Map(), learn = t => { for (const w of t.toLowerCase().match(/[\p{L}][\p{L}’'-]*/gu) || []) words.set(w, (words.get(w) || 0) + 1); };
    const finish = L => {
      L.its.sort((a, b) => a.x - b.x); let t = '', end = null, gapMax = 0, gapAt = 0; const rs = [], xs = [], big = median(L.its.filter(q => !q.sup).map(q => q.h)) || L.h;
      const solo = L.its.length > 4 && L.its.filter(q => q.s.trim().length === 1).length > L.its.length * .8, gs = solo ? L.its.slice(1).map((q, k) => q.x - L.its[k].x - L.its[k].w).filter(g => g > 0) : [], wide = solo ? Math.max(big * .12, median(gs) * 1.7) : big * .12;
      for (const it of L.its) {
        const g = end == null ? 0 : it.x - end; if (g > gapMax) { gapMax = g; gapAt = t.length; }
        let s = it.s; if (end != null && !/\s$/.test(t) && !/^\s/.test(s) && (g > wide || (it.sb && g > big * .02))) s = ' ' + s;
        xs.push([t.length + (s.length - it.s.length), it.x, it.w / Math.max(1, it.s.length)]); t += s; end = Math.max(end == null ? -1e9 : end, it.x + it.w);
        const r = { s, i: it.i && !allI, b: it.b && !allB, m: it.m, sup: !!it.sup }, z = rs[rs.length - 1];
        if (z && z.i === r.i && z.b === r.b && z.m === r.m && z.sup === r.sup) z.s += s; else rs.push(r);
      }
      // s p a c e d   o u t capitals
      if (/^(?:\S ){4,}\S$|^(?:\S )+ (?:\S )*/.test(t.trim()) && t.trim().split(/\s+/).every(w => w.length < 2)) { const q = t.trim().split(/\s{2,}/).map(w => w.replace(/\s/g, '')).join(' '); if (q.length > 3) { rs.splice(0, rs.length, { ...rs[0], s: q }); t = q; } }
      Object.assign(L, { t: t.replace(/\s+/g, ' ').trim(), rs, xs, x0: L.its[0].x, x1: end, h: big, gapMax, gapAt });
      const vis = L.its.filter(q => !q.sup), len = vis.reduce((s, q) => s + q.s.trim().length, 0) || 1; L.bold = !allB && vis.reduce((s, q) => s + (q.b ? q.s.trim().length : 0), 0) > len * .85; L.ital = !allI && vis.reduce((s, q) => s + (q.i ? q.s.trim().length : 0), 0) > len * .85; L.mono = vis.reduce((s, q) => s + (q.m ? q.s.trim().length : 0), 0) > len * .7;
      return L;
    };
    const group = its => {   // pieces → lines, big pieces first so small raised ones join the line they stand in
      const rows = [], main = its.filter(t => !t.sp && t.h > body * .82), small = its.filter(t => !t.sp && t.h <= body * .82).sort((a, b) => a.y - b.y || a.x - b.x);
      main.sort((a, b) => a.y - b.y || a.x - b.x);
      const put = (it, k) => { for (let j = rows.length - 1; j >= 0 && j > rows.length - 40; j--) { const L = rows[j]; if (Math.abs(L.y - it.y) < Math.min(L.h, it.h) * k) { L.its.push(it); return true; } } return false; };
      for (const it of main) if (!put(it, .5)) rows.push({ y: it.y, h: it.h, its: [it] });
      for (const it of small) {
        const L = rows.find(l => l.h > it.h * 1.15 && it.y > l.y - l.h * .8 && it.y < l.y + l.h * .3 && l.its.some(q => Math.abs(it.x - q.x - q.w) < l.h * .5 || Math.abs(q.x - it.x - it.w) < l.h * .5));
        if (L) { if (it.y < L.y - L.h * .15 && it.s.trim().length < 5) it.sup = true; L.its.push(it); } else if (!put(it, .5)) rows.push({ y: it.y, h: it.h, its: [it] });
      }
      for (const s of its) if (s.sp) { const L = rows.find(l => Math.abs(l.y - s.y) < l.h * .3); if (L) { const nx = L.its.filter(q => q.x >= s.x + s.w * .3).sort((a, b) => a.x - b.x)[0]; if (nx) nx.sb = true; } }
      return rows.map(finish).filter(l => l.t).sort((a, b) => a.y - b.y);
    };
    for (const P of pages) {
      // bold faked by printing a word twice
      const at = new Map(); P.its = P.its.filter(t => { if (t.sp) return true; const k = t.s + '|' + Math.round(t.y); const o = at.get(k); if (o && Math.abs(o.x - t.x) < t.h * .12) { o.b = true; return false; } at.set(k, t); return true; });
      // a drop cap: one big letter with ordinary lines beside it
      const isCap = t => !t.sp && t.h > body * 1.65 && /^[“"‘'«]?\p{L}$/u.test(t.s.trim()), caps = P.its.filter(isCap), rest = P.its.filter(t => !caps.includes(t));
      P.rows = group(rest);
      for (const c of caps) {
        const by = P.rows.filter(l => l.h < c.h * .7 && l.y > c.y - c.h * .95 && l.y < c.y + body * .4 && l.x0 > c.x + c.w * .5 && l.x0 < c.x + c.w + body * 1.6);
        if (by.length) { by.forEach(l => { l.beside = true; l.x0 = Math.min(l.x0, c.x); }); by[0].cap = c.s.trim(); } else P.its.big = P.rows.push(finish({ y: c.y, h: c.h, its: [c] }));
      }
      P.rows.sort((a, b) => a.y - b.y); for (const l of P.rows) learn(l.t.replace(/[-\u00ad]$/, ' ').replace(/\S+\s*$/, m => /[-\u00ad]$/.test(l.t) ? '' : m));
    }
    for (const P of pages) for (const l of P.rows) if (l.cap) {
      const w = (l.t.match(/^[\p{L}’']+/u) || [''])[0], L = l.cap.replace(/[^\p{L}]/gu, ''), joined = words.get((L + w).toLowerCase()) || 0, split = /^[AIO]$/.test(L) && (words.get(w.toLowerCase()) || 0) > 0 && !joined;
      const pre = l.cap + (split ? ' ' : ''); l.t = pre + l.t; l.rs[0].s = pre + l.rs[0].s.replace(/^\s+/, ''); l.xs.forEach(q => { q[0] += pre.length; });
    }
    // the commonest step from line to line
    const steps = new Map();
    for (const P of pages) P.rows.forEach((l, j) => { const p = P.rows[j - 1]; if (p && Math.abs(l.h - body) < body * .12 && Math.abs(p.h - body) < body * .12) { const d = Math.round((l.y - p.y) * 4) / 4; if (d > body * .85 && d < body * 3.2) steps.set(d, (steps.get(d) || 0) + 1); } });
    const step = peak(steps, () => noisy ? .9 : .3) || body * 1.25;

    /* ---- 3. edges: page numbers and running heads ---- */
    const votes = new Map(), zone = { top: [], foot: [] };
    pages.forEach((P, i) => {
      for (const z of ['top', 'foot']) {
        const R = z === 'top' ? P.rows : [...P.rows].reverse(), seen = zone[z][i] = [];
        for (let j = 0; j < Math.min(4, R.length); j++) {
          const l = R[j], nx = R[j + 1], away = z === 'top' ? l.y : P.H - l.y; if (away > P.H * .24) break;
          const c = { l, at: away, key: headKey(l.t), nums: l.t.length < 110 ? pageNums(l.t) : [], gap: nx ? Math.abs(nx.y - l.y) : 1e3 };
          c.apart = c.gap > step * 1.3 || l.h < body * .93 || (l.t.length > 3 && l.t === l.t.toUpperCase() && /\p{L}{3}/u.test(l.t)); seen.push(c);
          for (const q of c.nums) { const k = q.k + (q.n - i); votes.set(k, (votes.get(k) || 0) + 1); }
        }
      }
    });
    const need = n < 6 ? 2 : 3, counts = (c, i) => c.nums.some(q => (votes.get(q.k + (q.n - i)) || 0) >= need);
    for (const z of ['top', 'foot']) {
      const Z = zone[z], same = noisy ? em * .8 : em * .45, bands = [];
      const keys = new Map(); Z.forEach((cs, i) => cs.forEach(c => { if (c.key.length > 2) { let a = keys.get(c.key); if (!a) keys.set(c.key, a = []); a.push([i, c]); } }));
      // the same words, at the same height, on several pages (a misread letter doesn't matter)
      const often = [...keys].filter(([, a]) => a.length >= need);
      const kinM = new Map(), kin = k => { let r = kinM.get(k); if (!r) kinM.set(k, r = often.filter(([q]) => q !== k && alike(q, k)).map(q => q[1])); return r; };
      const like = (c, i) => { let near = 0, far = 0; const add = a => { for (const [p, o] of a) if (p !== i && Math.abs(o.at - c.at) < same) { far++; if (Math.abs(p - i) <= 14) near++; } }; const own = keys.get(c.key); if (own) add(own); if (c.key.length > 5) for (const a of kin(c.key)) add(a); return { near, far }; };
      Z.forEach((cs, i) => cs.forEach(c => {
        const alone = c.nums.some(q => q.alone); c.num = counts(c, i) && (alone || c.apart);
        // "Chapter II" at the same height in every chapter isn't a running head, unless the pages around it say the very same
        if (HEADWORD.test(c.l.t) && ORDINAL.test(c.l.t.replace(/^\w+\s*/, '')) || HEADWORD.test(c.l.t) && c.l.h > body * 1.1) c.run = (keys.get(c.key) || []).filter(([p, o]) => p !== i && Math.abs(p - i) < 4 && o.l.t === c.l.t && Math.abs(o.at - c.at) < same).length >= (n < 6 ? 1 : 2), c.num = c.num && c.run;
        else if (c.key.length > 2 && c.l.t.length < 110) { const q = like(c, i); c.run = c.apart ? q.near + q.far >= need : q.near >= 5; } else c.run = false;
        if ((c.num || c.run) && (c.apart || c.run)) bands.push([c.at, i]);
      }));
      // the strip where they sit: a chapter's name that only comes up once or twice is a running head too
      const strip = c => { const p = new Set(); for (const [a, i] of bands) if (Math.abs(a - c.at) < same) p.add(i); return p.size; }, memo = new Map(), inStrip = c => { const k = Math.round(c.at * 2); if (!memo.has(k)) memo.set(k, strip(c)); return memo.get(k) >= Math.max(3, n * .12); };
      Z.forEach((cs, i) => {
        for (const c of cs) {   // from the edge inwards, stopping at the first line of the text itself
          const l = c.l, title = l.h > body * 1.3 && !c.run, own = (c.num && !title) || c.run || (!title && c.apart && l.t.length < 110 && inStrip(c) && (c.gap > step * 1.3 || l.h < body * .93));
          const lostNum = !own && inStrip(c) && l.t.length < 7 && c.gap > step * 1.15 && !/\p{L}{3}/u.test(l.t);
          if (!own && !lostNum) break; l.edge = z;
        }
      });
    }
    for (const P of pages) P.rows = P.rows.filter(l => !l.edge);

    /* ---- 4. shape ---- */
    // two columns: a clear gutter down the middle with full lines on both sides
    const columns = P => {
      const rows = P.rows.filter(l => l.h < body * 1.2), none = P.rows.map(l => Object.assign(l, { col: 0 })); if (rows.length < 14) return none;
      const x0 = Math.min(...rows.map(l => l.x0)), x1 = Math.max(...rows.map(l => l.x1)), w = x1 - x0; let best = null;
      for (let g = x0 + w * .35; g < x0 + w * .65; g += 2) {
        let L = 0, R = 0, cross = 0, lw = 0, rw = 0, a = x0, b = x1;
        for (const l of rows) { const li = l.its.filter(t => t.x + t.w <= g + 1), ri = l.its.filter(t => t.x >= g - 1); if (li.length + ri.length < l.its.length) { cross++; continue; } const le = li.length ? Math.max(...li.map(t => t.x + t.w)) : null, rs = ri.length ? Math.min(...ri.map(t => t.x)) : null; if (le != null && rs != null && rs - le < body * .7) { cross++; continue; } if (le != null) { L++; lw += le - li[0].x; } if (rs != null) { R++; rw += Math.max(...ri.map(t => t.x + t.w)) - rs; } }
        if (L > 8 && R > 8 && cross < (L + R) * .12 && lw / L > w * .28 && rw / R > w * .28 && (!best || cross < best.cross)) best = { g, cross };
      }
      if (!best) return none;
      const out = [], g = best.g; let l1 = [], r1 = []; const flush = () => { out.push(...l1, ...r1); l1 = []; r1 = []; };
      for (const l of P.rows) {
        const li = l.its.filter(t => t.x + t.w <= g + 1), ri = l.its.filter(t => t.x >= g - 1), le = li.length ? Math.max(...li.map(t => t.x + t.w)) : null, rs = ri.length ? Math.min(...ri.map(t => t.x)) : null;
        if (li.length + ri.length < l.its.length || (le != null && rs != null && rs - le < body * .7)) { flush(); l.col = 0; l.wide = true; out.push(l); continue; }
        if (li.length) l1.push(Object.assign(ri.length ? finish({ y: l.y, h: l.h, its: li }) : l, { col: 1 })); if (ri.length) r1.push(Object.assign(li.length ? finish({ y: l.y, h: l.h, its: ri }) : l, { col: 2 }));
      }
      flush(); return out;
    };
    for (const P of pages) P.rows = columns(P);
    // each page's text edges, checked against the pages like it (left and right pages can differ)
    const frames = [], fit = (P, i) => {
      const F = {}; for (const c of [0, 1, 2]) {
        const rs = P.rows.filter(l => l.col === c && Math.abs(l.h - body) < body * .15); if (!rs.length) continue;
        const tol = noisy ? 2.5 : 1.5, sup = Math.max(2, rs.length * .08), xs = rs.map(l => l.x0).sort((a, b) => a - b), xe = rs.map(l => l.x1).sort((a, b) => b - a);
        const L = xs.find(x => xs.filter(q => q >= x - .1 && q <= x + tol * 2).length >= sup), R = xe.find(x => xe.filter(q => q <= x + .1 && q >= x - tol * 2).length >= Math.min(3, sup));
        F[c] = { L: L == null ? null : median(xs.filter(q => q >= L - .1 && q < L + em * .35)), R: R == null ? xe[0] : median(xe.filter(q => q <= R + .1 && q > R - em * .35)), n: rs.length, x0: xs[0] };
      }
      return F;
    };
    pages.forEach((P, i) => { frames[i] = fit(P, i); });
    const usual = {}; for (const c of [0, 1, 2]) for (const side of [0, 1]) { const fs = frames.filter((F, i) => i % 2 === side && F[c] && F[c].L != null && F[c].n > 7).map(F => F[c]); usual[c + '' + side] = fs.length ? { L: median(fs.map(f => f.L)), W: median(fs.map(f => f.R - f.L)) } : null; }
    pages.forEach((P, i) => { for (const c of [0, 1, 2]) { const u = usual[c + '' + i % 2] || usual[c + '' + (1 - i % 2)], F = frames[i][c]; if (!u) continue; if (!F) { frames[i][c] = { L: u.L, R: u.L + u.W, n: 0 }; continue; } const same = F.L != null && Math.abs(F.L - u.L) < em * .8, moved = F.L != null && F.n > 5 && Math.abs(F.R - F.L - u.W) < em; if (!same && !moved && !(F.L != null && F.x0 < u.L - em * 1.5)) F.L = u.L; if (F.L == null) F.L = u.L; if (F.R < F.L + u.W * .96 || F.n < 4) F.R = F.L + u.W; } });
    for (const F of frames) for (const c of [0, 1, 2]) if (F[c] && F[c].L == null) F[c].L = F[c].R - 200;
    frames.forEach((F, i) => { if (F[1] && F[2] && pages[i].rows.some(l => l.col === 2)) F[0] = { L: F[1].L, R: F[2].R, n: 9 }; });   // (a line across both columns)
    // how this book marks a new paragraph: how far it indents, or how much space it leaves
    const inds = new Map(), gapsM = new Map(); let full = 0, all = 0, blankN = 0, paraN = 0;
    pages.forEach((P, i) => P.rows.forEach((l, j) => {
      const F = l.F = frames[i][l.col] || frames[i][0] || { L: l.x0, R: l.x1 }; l.pg = i; l.d = l.beside ? 0 : l.x0 - F.L; const p = P.rows[j - 1]; l.up = p && p.col === l.col ? l.y - p.y : null;
      if (Math.abs(l.h - body) > body * .12) return; all++; if (F.R - l.x1 < em * (noisy ? .5 : .25)) full++;
      const nx = P.rows[j + 1]; if (l.d > em * .5 && l.d < em * 4.5 && nx && nx.col === l.col && !nx.beside && nx.y - l.y < step * 1.2 && Math.abs(nx.x0 - F.L) < em * .4) { const k = Math.round(l.d * 2) / 2; inds.set(k, (inds.get(k) || 0) + 1); }
      if (l.up != null) { paraN++; if (l.up > step * 1.2 && l.up < step * 2.6) { blankN++; const k = Math.round(l.up * 2) / 2; gapsM.set(k, (gapsM.get(k) || 0) + 1); } }
    }));
    const indN = [...inds.values()].reduce((a, b) => a + b, 0), PI = indN > Math.max(3, all * .03) ? peak(inds, () => noisy ? 2 : 1) : 0, just = full > all * .5, spaced = blankN > paraN * .07 && blankN > indN * .5 ? peak(gapsM, () => 1) : 0;
    const eq = noisy ? em * .45 : em * .22;
    pages.forEach((P, i) => {
      P.tail = []; for (const c of P.pics || []) {
        const F = frames[i][0] || frames[i][1], col = F ? F.R - F.L : P.W * .75, one = frames[i][1] && P.rows.some(l => l.col === 2) && c.b[2] - c.b[0] < (frames[i][1].R - frames[i][1].L) * 1.15 ? (c.b[0] + c.b[2]) / 2 < frames[i][1].R + em ? 1 : 2 : 0;
        pics[c.key].f = +Math.min(1, (c.b[2] - c.b[0]) / (one ? frames[i][one].R - frames[i][one].L : col) * 1.25).toFixed(3);
        const mid = (c.b[1] + c.b[3]) / 2; let k = P.rows.findIndex(l => (!one || l.col === one || (l.col > one)) && (l.col > one && one || l.y > mid)); if (k < 0) { P.tail.push(c); continue; }
        const l = P.rows[k]; (l.before = l.before || []).push(c);
        // its caption: "Figure 3…", or small print right under it
        const near = l.y - l.h * .8 - c.b[3]; if (near < step * 2.2 && l.y > c.b[3] - 2 && (CAPTION.test(l.t) || (!noisy && l.h < body * .93 && near < step * 1.6 && l.t.length > 3))) { c.cap = true; for (let q = k; q < P.rows.length; q++) { const x = P.rows[q]; if (q > k && (x.col !== l.col || x.up > step * 1.3 || Math.abs(x.h - l.h) > body * .06 || CAPTION.test(x.t) || q - k > 11)) break; x.capn = true; } }
      }
    });
    // the PDF's own contents list, when it has one: the surest way to know a chapter's name
    const marks = []; try {
      const dig = async (its, d) => { for (const it of its || []) { if (marks.length > 600) return; let p = null; try { const ds = typeof it.dest === 'string' ? await pdf.getDestination(it.dest) : it.dest; if (ds && ds[0]) p = typeof ds[0] === 'object' ? await pdf.getPageIndex(ds[0]) : ds[0]; } catch (e) { } const title = String(it.title || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim(); if (p != null && p >= 0 && p < n && title) marks.push({ title, p, d, k: bare(title) }); if (d < 2) await dig(it.items, d + 1); } };
      await dig(await pdf.getOutline(), 0);
    } catch (e) { }
    const markAt = new Map(); for (const m of marks) { if (!markAt.has(m.p)) markAt.set(m.p, []); markAt.get(m.p).push(m); }
    const wordW = (l, one) => { const w = (l.t.match(/^\S+/) || [''])[0].length; return (l.x1 - l.x0) / Math.max(1, l.t.length) * (w + 1); };
    const ends = (a, c, R) => R - a.x1 > wordW(c) + (just ? em * .55 : Math.max(em * 1.4, (R - a.F.L) * .1));   // it stopped although the next word would have fitted
    const dots = /(?:\s?[.·…_]){4,}\s*(?:\d+|[ivxlc]+)?\s*$/i;
    // a size of heading that nearly always comes first on its page is the chapters', however small
    const hc = new Map(); for (const P of pages) P.rows.forEach((l, j) => { if (l.h > body * 1.18 && l.t.length < 130 && !noisy) { const k = Math.round(l.h * 2), a = hc.get(k) || [0, 0]; a[0]++; if (!j || P.rows[j - 1].h > body * 1.18) a[1]++; hc.set(k, a); } });
    const chapH = new Set([...hc].filter(([, a]) => a[0] > 2 && a[1] > a[0] * .75).map(([k]) => k));
    pages.forEach((P, i) => {
      const rows = P.rows, tops = rows[0] ? rows[0].y : 0, here = markAt.get(i) || [];
      // footnotes: small lines at the bottom, starting with a mark
      let k = rows.length; while (k > 0 && rows[k - 1].h < body * .93 && !rows[k - 1].mono && !rows[k - 1].capn) k--;
      if (k > 0 && k < rows.length && !noisy) { while (k < rows.length && !/^(?:[*†‡§¶]|\d{1,3}\b|[a-z]\b)/.test(rows[k].t)) k++; if (k < rows.length && rows[k].y > P.H * .4) for (let j = k; j < rows.length; j++) { rows[j].note = true; rows[j].noteNew = j === k || /^(?:[*†‡§¶]|\d{1,3}[^\d,])/.test(rows[j].t) && (rows[j].rs[0].sup || rows[j].its[0].h < rows[j].h * .85 || /^[*†‡§¶]/.test(rows[j].t) || /^\d/.test(rows[j].t) && rows[j].x0 > rows[k].x0 - 1); } }
      // a printed contents page: its page numbers mean nothing here, so only the names stay
      const lead = rows.filter(l => !l.note && (dots.test(l.t) || (/\s(?:\d+|[ivxlc]+)$/.test(l.t) && l.gapMax > em * 2.2 && l.F.R - l.x1 < em)));
      if (lead.length >= 4 || (lead.length >= 2 && rows.length <= lead.length + 3)) for (const l of lead) { l.entry = true; const cut = l.t.replace(dots, '').replace(l.gapMax > em * 2.2 && !dots.test(l.t) ? /\s+(?:\d+|[ivxlc]+)$/ : /$^/, '').trim(); if (cut) { const nm = cut.match(/^([IVXL]+|\d+)(?=\p{Lu}\p{Ll}|A )/u); if (nm && l.rs[0].s.startsWith(nm[1])) l.rs[0].s = nm[1] + ' ' + l.rs[0].s.slice(nm[1].length); let left = cut.replace(/\s/g, '').length; const rs = []; for (const r of l.rs) { let o = ''; for (const ch of r.s) { if (left <= 0) break; o += ch; if (!/\s/.test(ch)) left--; } if (o) rs.push({ ...r, s: o }); } l.rs = rs; l.t = cut; } }
      // headings
      rows.forEach((l, j) => {
        if (l.note || l.entry || l.mono || l.cap || l.capn) return; const p = rows[j - 1], q = rows[j + 1], up = l.up == null ? 1e3 : l.up, dn = q && q.col === l.col ? q.y - l.y : 1e3, len = l.t.length, sep = !/[\p{L}\d]/u.test(l.t); if (sep) return;
        const mid = Math.abs((l.x0 - l.F.L) - (l.F.R - l.x1)) < em * 1.1 && l.d > em * 1.5, air = up > step * 1.25, airy = air && dn > step * 1.25, first = !p || (p.head && up < step * 5);
        const k = bare(l.t), named = here.find(m => m.k === k || (k.length > 3 && m.k.includes(k) && (l.h > body * 1.08 || l.bold || air || mid) && k.length > m.k.length * .3) || (m.k.length > 5 && k.includes(m.k) && k.length < m.k.length + 14));
        const big = l.h > body * (noisy ? 1.4 : 1.18) && len < 130 && (l.h > body * 1.35 || air || first || p.head), word = HEADWORD.test(l.t) && len < 70 && !/[,;]$/.test(l.t) && (mid || first || airy) && (l.t.split(' ').length < 9) && (l.F.R - l.x1 > em * 2) && (ORDINAL.test(l.t.replace(/^\w+[\s.:–—-]*/, '').split(/[\s:.–—-]/)[0] || '') || l.t.split(' ').length < 4 || l.bold || l.t === l.t.toUpperCase());
        const strong = l.bold && len < 90 && l.gapMax < em * 2.5 && (air || first) && !/[,;]$/.test(l.t) && (l.F.R - l.x1 > em * 1.5) && !(q && Math.abs(q.h - l.h) < .5 && q.bold !== l.bold && dn <= step * 1.05 && !PI && !spaced);
        const named2 = p && p.head && up < step * 3.5 && (ORDINAL.test(p.t) || (HEADWORD.test(p.t) && ORDINAL.test(p.t.split(' ').pop()))) && len < 80 && dn > step * 1.25 && (mid || Math.abs(l.x0 - p.x0) < em) && l.F.R - l.x1 > em * 1.5;   // (the chapter's name under its number)
        const lone = ORDINAL.test(l.t) && mid && (first || airy) && l.t.length < 16, capsLine = len > 3 && len < 60 && l.t === l.t.toUpperCase() && /\p{Lu}{3}/u.test(l.t) && mid && (first || airy);
        if (!(named || big || word || strong || lone || capsLine || named2)) return;
        if (/^[*•\s]+$/.test(l.t)) return;
        l.head = true; l.lvl = (named && named.d === 0) || l.h > body * 1.55 || word || named2 && p.lvl === 0 || big && chapH.has(Math.round(l.h * 2)) || ((lone || capsLine) && first) ? 0 : 1; l.mark = named || null; l.first = first && (j === 0 || rows[0].head);
      });
      void tops;
      // lists
      rows.forEach((l, j) => {
        if (l.head || l.note || l.entry || l.mono || l.capn) return; const m = l.t.match(/^(\S{1,5})\s+\S/); if (!m) return;
        const dot = BULLET.test(m[1]) && m[1] !== 'o' || (m[1] === 'o' && l.gapMax > em * .5 && l.gapAt < 3), num = MARK.test(m[1]); if (!dot && !num) return;
        const at = l.t.indexOf(' ') + 1, g = [...l.xs].reverse().find(q => q[0] <= at) || l.xs[0], tx = g[1] + (at - g[0]) * g[2], q = rows[j + 1], p = rows[j - 1];
        const hang = q && q.col === l.col && !q.head && q.x0 > l.x0 + em * .55 && Math.abs(q.x0 - tx) < em * .8, sib = x => x && x.col === l.col && Math.abs(x.x0 - l.x0) < em * .9 && (BULLET.test(x.t.split(' ')[0]) || MARK.test(x.t.split(' ')[0]));
        if (dot || hang || sib(q) || sib(p) || (p && p.itemX && Math.abs(p.itemX - tx) < em * .8)) { l.item = dot ? '•' : m[1]; l.itemX = tx; l.cutN = m[1].length; l.kind = null; }
      });
      // the last item of a numbered list has nothing after it to go by
      let li = null; rows.forEach(l => { if (l.item) li = l; else if (li && !l.head && l.col === li.col && Math.abs(l.x0 - li.x0) < em * .9) { const a = (li.t.match(/^\(?(\d+)[.)]/) || [])[1], m = l.t.match(/^(\(?(\d+)[.)])\s+\S/); if (a && m && +m[2] === +a + 1) { l.item = m[1]; l.itemX = li.itemX; l.cutN = m[1].length; l.kind = null; li = l; } } });
      let ix = null; rows.forEach(l => { if (l.item) { ix = l; l.its0 = l; } else if (ix && !l.head && !l.note && Math.abs(l.x0 - ix.itemX) < em * .8 && l.up != null && l.up < step * 1.35) { l.kind = null; l.under = ix; } else ix = null; });
      // runs of lines set in from the edge: a quote, verse, or something centered or on the right
      for (let j = 0; j < rows.length;) {
        const l = rows[j], F = l.F, plain = x => !x.head && !x.note && !x.entry && !x.mono && !x.item && !x.under && !x.capn; if (!plain(l) || l.d < em * .75) { j++; continue; }
        let e = j + 1; while (e < rows.length && plain(rows[e]) && rows[e].col === l.col && rows[e].d >= em * .75 && rows[e].up < step * 1.35) e++;
        const run = rows.slice(j, e), W = F.R - F.L, off = x => (x.x0 - F.L) - (F.R - x.x1), x0s = run.map(x => x.x0), spread = Math.max(...x0s) - Math.min(...x0s), xR = Math.max(...run.map(x => x.x1)), dmin = Math.min(...run.map(x => x.d));
        const midAll = run.every(x => Math.abs(off(x)) < em * .7 + (noisy ? 2 : 0)), deep = PI ? Math.abs(dmin - PI) > Math.max(eq, em * .3) : true;
        if (midAll && (run.length > 1 ? spread > em * .4 || run.every(x => x.x1 - x.x0 < W * .5) && dmin > em * 4 : (l.d > Math.max(PI + em * 1.8, em * 3) || !/[\p{L}\d]/u.test(l.t) || (l.d > Math.max(PI + em * .6, em * 2) && Math.abs(off(l)) < em * .3 && j > 0 && j < rows.length - 1)))) run.forEach(x => { x.kind = 'c'; });
        else if (run.every(x => F.R - x.x1 < em * .4 && x.d > W * .35)) run.forEach(x => { x.kind = 'r'; });
        else {
          // the same indent as any paragraph, reaching the right edge: just short paragraphs one after another (talk)
          const ruled = run.filter(x => xR - x.x1 < eq).length, narrow = F.R - xR > em * .75, apart = (run[0].up == null || run[0].up > step * 1.12) && (e >= rows.length || rows[e].up == null || rows[e].up > step * 1.12);
          let brk = 0; for (let q = 1; q < run.length; q++) if (ends(run[q - 1], run[q], F.R)) brk++;
          const talk = run.filter(x => /[.!?”’"')\]]$/.test(x.t)).length > run.length * .6;
          const caps = run.filter(x => /^[^\p{L}\d]*\p{Lu}/u.test(x.t)).length, turned = (x, k) => k > 0 && /^\p{Ll}/u.test(x.t) && xR - run[k - 1].x1 < em * 1.6 && x.x1 - x.x0 < W * .45, sung = run.length > 2 && run.every((x, k) => /^[^\p{L}\d]*\p{Lu}/u.test(x.t) || turned(x, k)) && caps > run.length * .6 && !talk && brk >= Math.max(1, (run.length - 1) * .3) && (deep || apart);
          const verse = sung || run.length > 2 && brk >= (run.length - 1) * .75 && (deep || (apart && !talk)) && run.every(x => x.x1 - x.x0 < W * .88);
          // one odd line set in between plain ones isn't a quote
          const quote = run.length > 1 && (verse || (narrow && (deep || (ruled > 1 && !talk)) && (ruled > 1 || apart || !just) && (deep || apart)) || (deep && dmin > em * .9 && run.filter(x => Math.abs(x.d - dmin) < eq).length >= Math.max(2, run.length * .4) && !(PI && run.every(x => x.d > PI - eq && x.d < PI + eq))));
          if (quote || (run.length === 1 && l.d > Math.max(em * 2.6, PI + em * 1.2))) run.forEach(x => { x.kind = 'q'; x.QL = F.L + dmin; x.QR = narrow ? Math.max(xR, F.R - dmin * 1.05) : F.R; x.verse = verse; x.turned = verse && turned(x, run.indexOf(x)); });
        }
        j = e;
      }
    });

    // a line of verse or a quote cut off from the rest by the page's edge; and a line of code that's just the end of a sentence
    const qd = new Map(); for (const P of pages) for (const l of P.rows) if (l.kind === 'q') { const k = Math.round(l.d * 2) / 2; qd.set(k, (qd.get(k) || 0) + 1); }
    const QI = qd.size ? peak(qd, () => 1) : 0;
    pages.forEach((P, i) => P.rows.forEach((l, j) => {
      const p = P.rows[j - 1], q = P.rows[j + 1];
      if (l.mono && p && !p.mono && !p.head && l.up != null && l.up < step * 1.2 && l.d < em * .4 && !ends(p, l, l.F.R) && !(q && q.mono && q.up < step * 1.2)) l.mono = false;
      if (l.kind || l.capn || l.head || l.note || l.item || l.under || l.entry || l.mono || !QI || Math.abs(l.d - QI) > eq * 1.5 || Math.abs(QI - PI) < em * .3) return;
      const o = !p ? (pages[i - 1] || { rows: [] }).rows.filter(x => !x.note).pop() : !q || q.note ? (pages[i + 1] || { rows: [] }).rows[0] : null; if (!o || (o.kind !== 'q' && Math.abs(o.d - QI) > eq * 1.5)) return;
      l.kind = 'q'; l.QL = l.F.L + QI; l.QR = o.QR ? o.QR - o.F.R + l.F.R : l.F.R; l.verse = !!o.verse || l.F.R - l.x1 > em * 2;
    }));

    /* ---- 5. join ---- */
    const blocks = [], toc = [], anchors = new Map(), pageBlock = new Array(n).fill(0), pageOff = new Array(n).fill(0), started = new Array(n).fill(null); let cur = null, notes = [], waiting = [], after = false;
    const put = (b, pg) => { if (started[pg] == null) started[pg] = blocks.length; b.pg = pg; blocks.push(b); };
    const clean = rs => {
      const out = []; for (const r of rs) { if (r.br) { while (out.length && !out[out.length - 1].br && !(out[out.length - 1].s = out[out.length - 1].s.replace(/\s+$/, ''))) out.pop(); out.push({ br: true, s: '', ...(r.ind ? { ind: r.ind } : {}) }); continue; } let s = r.s.replace(/\s+/g, ' '); const z = out[out.length - 1]; if ((!z || z.br || /\s$/.test(z.s)) && /^\s/.test(s)) s = s.slice(1); if (!s) continue; const o = run(s); if (r.i) o.i = true; if (r.b) o.b = true; if (r.m) o.m = true; if (r.sup) o.sup = true; if (r.sz) o.sz = r.sz; out.push(o); }
      // a space beside fixed-width words belongs to the ordinary ones (its own is too wide)
      for (let k = 0; k < out.length; k++) if (out[k].m) { const p = out[k - 1], q = out[k + 1]; if (p && !p.br && !p.m && /^\s/.test(out[k].s)) { out[k].s = out[k].s.slice(1); if (!/\s$/.test(p.s)) p.s += ' '; } if (q && !q.br && !q.m && /\s$/.test(out[k].s)) { out[k].s = out[k].s.replace(/\s+$/, ''); if (!/^\s/.test(q.s)) q.s = ' ' + q.s; } }
      while (out.length && (out[out.length - 1].br || !out[out.length - 1].s.trim())) out.pop(); if (out.length) { const z = out[out.length - 1]; z.s = z.s.replace(/\s+$/, ''); } return out;
    };
    const flush = () => {
      if (cur) { const { rs, pg, last, ...b } = cur; b.t = 'p'; b.runs = clean(rs); void last; if (b.runs.length) put(b, pg); cur = null; }
      if (waiting.length) { const ws = waiting; waiting = []; for (const [c, pg] of ws) put({ t: 'img', key: c.key, cap: !!c.cap }, pg); after = true; }
      if (notes.length) { const ns = notes; notes = []; ns.forEach((x, k) => { const r = clean(x.rs); if (r.length) put({ t: 'p', sz: .82, ml: .9, ind: 0, gap: k ? .2 : .55, note: true, runs: r }, x.pg); }); after = true; }
    };
    const strip = (rs, k) => rs.map(r => { if (k <= 0) return r; const c = Math.min(k, r.s.length); k -= c; return { ...r, s: r.s.slice(c) }; }).filter(r => r.s);
    // words split at a line's end: "won-/derful" is mended, "well-/known" keeps its hyphen if the book writes it that way elsewhere
    const glue = (rs, l, src) => {
      const z = rs[rs.length - 1], more = (src || l.rs).map(r => ({ ...r })); if (!z || z.br) { rs.push(...more); return; } more[0].s = more[0].s.replace(/^\s+/, '');
      const tail = rs.map(r => r.br ? ' ' : r.s).join('').slice(-60), a = tail.match(/([\p{L}’']+(?:-[\p{L}’']+)*)([-\u00ad‐])\s*$/u), b = more.map(r => r.s).join('').match(/^[\p{L}’']+/u);
      if (a && b) {
        const w1 = a[1].toLowerCase(), w2 = b[0].toLowerCase(), one = words.get((w1 + w2)) || 0, two = words.get(w1 + '-' + w2) || 0, name = /^\p{Lu}/u.test(b[0]) && !/^\p{Lu}+$/u.test(a[1]);
        const keep = a[2] !== '\u00ad' && (two > one || name || (!one && !two && (a[1].includes('-') && (words.get(w2) || 0) > 1 || (Math.min(w1.length, w2.length) > 2 && w1.length + w2.length > 7 && (words.get(w1) || 0) > 1 && (words.get(w2) || 0) > 1 && !JOINS.test(w1) && !JOINS.test(w2))))); z.s = z.s.replace(/[-\u00ad‐]\s*$/, keep ? '-' : '');
      } else if (!/[—–\/]\s*$/.test(z.s) || !/^\p{Ll}/u.test(more[0].s)) more[0].s = ' ' + more[0].s;
      const f = more[0]; if (z.i === f.i && z.b === f.b && z.m === f.m && z.sup === f.sup) { z.s += f.s; more.shift(); } rs.push(...more);
    };
    const sizeOf = l => { const k = l.h / body; return noisy || Math.abs(k - 1) < .07 ? 1 : k < 1 ? Math.max(.8, Math.round(k * 20) / 20) : Math.min(1.12, Math.round(k * 20) / 20); };
    let lastHead = null;
    for (let i = 0; i < n; i++) {
      pageBlock[i] = blocks.length; pageOff[i] = cur ? clean(cur.rs).reduce((s, r) => s + (r.s || '').length, 0) + 1 : 0;
      const rows = pages[i].rows; let prev = null;
      for (let j = 0; j < rows.length; j++) {
        const l = rows[j]; let up = l.up;
        if (l.before) {   // a picture above this line: if the sentence just runs on past it, the picture waits for the paragraph's end
          const a = cur && cur.last, on = a && cur.k === 'p' && !l.head && !l.kind && !l.item && !l.note && !l.capn && l.d < (PI ? Math.min(PI * .6, em * .9) : em * .8) && !ends(a, l, a.F.R) && !(/[.!?…:][\"”’')\]]*$/.test(a.t) && /^[^\p{L}]*\p{Lu}/u.test(l.t));
          if (!on) flush(); waiting.push(...l.before.map(c => [c, i])); if (!on) { flush(); lastHead = null; } up = null;
        }
        if (l.note) { const z = notes[notes.length - 1]; if (l.noteNew || !z || z.pg !== i) { const rs = l.rs.map(r => ({ ...r })); if (rs[0].sup && rs[1]) rs[1].s = ' ' + rs[1].s; notes.push({ rs, pg: i }); } else glue(z.rs, l); continue; }
        if (l.head) {
          const near = lastHead && lastHead.pg === i && prev === lastHead.l && (up == null || up < Math.max(step, l.h * 1.3) * 3.4);
          if (near && lastHead.b.runs.length < 9 && !(ORDINAL.test(l.t) && !HEADWORD.test(lastHead.title)) && !(lastHead.lvl === 1 && l.lvl === 0)) {   // a title over two lines, or a number and then a name
            const H = lastHead, wrap = Math.abs(l.h - H.l.h) < H.l.h * .06 && l.bold === H.l.bold && l.ital === H.l.ital && !ORDINAL.test(H.l.t) && !(HEADWORD.test(H.l.t) && ORDINAL.test(H.l.t.split(' ').pop()));
            const top = Math.max(H.h, l.h); if (wrap) glue(H.rs, l); else H.rs.push({ br: true }, ...l.rs.map(r => ({ ...r })));
            H.parts.push([l.h, wrap]); H.h = top; H.title += (wrap ? (/-$/.test(H.title) ? '' : ' ') : ORDINAL.test(H.title) || /\b(?:[ivxlc]+|\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)[.:]?$/i.test(H.title) ? ': ' : ' ') + l.t; H.title = H.title.replace(/[.:]:/, ':'); H.l = l; H.lvl = Math.min(H.lvl, l.lvl);
            // smaller lines of a title stay smaller
            if (H.b.b && !l.bold && (H.l0.bold || l.h > H.h0 * 1.15 && l.h > body * 1.25)) delete H.b.b;   // (as bold as its main line)
            let m = 0; const sizes = H.lineH = (H.lineH || [H.h0]); if (!wrap) sizes.push(l.h); const rr = H.rs.map(r => { if (r.br) { m++; return r; } return { ...r, sz: Math.max(.66, Math.min(1, (sizes[m] || top) / top)) }; }); H.b.runs = clean(rr); H.b.sz = H.lvl ? 1.12 : top > body * 1.3 ? 1.36 : 1.2; if (H.t) H.t.title = H.title; prev = l; continue;
          }
          flush(); const H = { l, l0: l, pg: i, h: l.h, h0: l.h, lvl: l.lvl, rs: l.rs.map(r => ({ ...r })), title: l.t, parts: [[l.h]] };
          if (l.first && blocks.length && l.lvl === 0 && blocks[blocks.length - 1].t !== 'pb') put({ t: 'pb' }, i);
          const mid = l.d > em * 1.2 && Math.abs((l.x0 - l.F.L) - (l.F.R - l.x1)) < em * 1.6, right = !mid && l.d > em * 4 && l.F.R - l.x1 < em;
          const id = 'tv' + blocks.length; H.b = { t: 'p', head: l.lvl ? 'h3' : 'h2', sz: l.lvl ? 1.12 : l.h > body * 1.3 ? 1.36 : 1.2, al: mid ? 'c' : right ? 'r' : 'l', runs: clean(H.rs), ids: [id] }; if (l.bold || (!l.ital && l.h < body * 1.25) || l.lvl) H.b.b = true;
          put(H.b, i); H.t = { title: l.t, href: '#' + id, d: l.lvl ? 1 : 0, p: i }; toc.push(H.t); lastHead = H; prev = l; after = true; continue;
        }
        lastHead = null;
        const gap = up != null && prev ? up : null, blank = gap != null && gap > (spaced ? Math.min(spaced * .93, step * 1.4) : step * 1.4), sz = sizeOf(l), a = cur && cur.last; let kind = l.item ? 'li' : l.under ? 'li' : l.kind || (l.mono ? 'm' : l.entry ? 'e' : 'p'); if (l.capn) kind = 'k';
        const room = (x, R) => a && ends(x, l, R);
        if (cur) {
          let same = cur.k === kind && !l.item && (!blank || (kind === 'm' && gap < step * 2.6)) && !l.cap && Math.abs(cur.z - sz) < .08, brk = false;
          if (same) {
            if (kind === 'p') {
              const ind = l.d > (PI ? Math.min(PI * .6, em * .9) : em * .8) && !(a.beside && !l.beside), short = room(a, a.F.R);
              if (ind) same = false; else if (short) { if (PI || spaced) { if (/[.!?:;"”’»…)]$/.test(a.t) && !(cur.lines > 0)) same = false; else { brk = true; cur.lines = (cur.lines || 0) + 1; } } else same = false; }
              if (same && a.bold !== l.bold && a.bold && short) same = false;
              if (same && (a.gapMax > em * 2.5 && l.gapMax > em * 2.5)) brk = true;
            } else if (kind === 'q') {
              if (Math.abs(cur.QL - l.QL + a.F.L - l.F.L) > em * .9 && a.pg === l.pg) same = false;
              else if (l.verse || cur.vs) brk = !l.turned; else if (l.x0 - l.QL > em * .8) same = false; else if (room(a, a.QR)) brk = true;
            } else if (kind === 'c' || kind === 'r') { if (a.pg !== l.pg) same = false; else brk = !(a.x1 - a.x0 > (a.F.R - a.F.L) * .86); }
            else if (kind === 'm') brk = true; else if (kind === 'e') same = false; else if (kind === 'li') same = !!l.under && l.under === cur.item;
          }
          // a paragraph that runs on over the page
          if (!same && !blank && cur.k === 'li' && !l.item && prev == null && Math.abs(l.x0 - l.F.L - cur.ix) < em * .8 && !room(a, a.F.R)) same = true;
          if (same) { const lead = kind === 'q' ? l.x0 - l.QL : kind === 'm' ? l.x0 - cur.mx : 0; if (brk) { cur.rs.push({ br: true, ind: lead > em * .3 ? Math.min(8, Math.round(lead / em * 10) / 10) : 0 }, ...l.rs.map(r => ({ ...r }))); if (kind === 'p') cur.al = 'l'; } else glue(cur.rs, l); cur.last = l; prev = l; continue; }
        }
        const was = cur && cur.k, block = kind !== was; flush();
        const more = gap != null && gap > (spaced || step) * 1.55, ind = kind === 'p' && !l.cap && l.d > em * .45;
        cur = { k: kind, pg: i, last: l, rs: l.rs.map(r => ({ ...r })), z: sz }; if (sz !== 1) cur.sz = sz;
        if (kind === 'p') { cur.ind = ind ? 1.3 : 0; if (spaced && !ind) cur.gap = more ? 1.2 : .6; else if (more) cur.gap = 1.1; else if (after === 'set') cur.gap = .55; }
        else if (kind === 'q') { cur.QL = l.QL; cur.vs = l.verse; cur.ml = Math.max(1, Math.min(3.2, (l.QL - l.F.L) / em)); cur.ind = l.x0 - l.QL > em * .4 && !l.verse ? 1.2 : 0; cur.gap = was === 'q' && !blank ? 0 : .6; if (l.verse) { cur.al = 'l'; cur.verse = true; if (l.x0 - l.QL > em * .3) cur.ind = Math.min(6, (l.x0 - l.QL) / em); } else cur.mr = l.F.R - l.QR > em * .7 ? Math.min(2.4, (l.F.R - l.QR) / em) : 0; }
        else if (kind === 'c' || kind === 'r') { cur.al = kind; cur.gap = !/[\p{L}\d]/u.test(l.t) ? .8 : was === kind && !blank ? 0 : .6; cur.ind = 0; }
        else if (kind === 'm') { cur.al = 'l'; cur.gap = .6; cur.ind = 0; cur.mx = Math.min(l.x0, ...rows.slice(j, j + 12).filter(x => x.mono).map(x => x.x0)); cur.verse = true; const ld = l.x0 - cur.mx; if (ld > em * .3) cur.ind = Math.min(8, ld / em); cur.sz = .86; }
        else if (kind === 'k') { cur.al = 'c'; cur.sz = .84; cur.ind = 0; cur.gap = .15; }
        else if (kind === 'e') { cur.al = 'l'; cur.gap = .25; cur.ind = 0; if (l.d > em * .6) cur.ml = Math.min(4, l.d / em); }
        else if (l.item) { cur.item = l; cur.ix = l.itemX - l.F.L; cur.bullet = l.item; cur.ml = Math.max(1.7, Math.min(5, (l.itemX - l.F.L) / em)) + (l.item.length > 3 ? .5 : 0); cur.gap = was === 'li' ? .25 : .5; cur.rs = strip(cur.rs.map((r, q) => q ? r : { ...r, s: r.s.replace(/^\s+/, '') }), l.cutN); }
        else { cur.ind = 0; cur.gap = .3; }
        if (!cur.al && (!just || (cur.ml || 0) + (cur.mr || 0) > 3)) cur.al = 'l';   // (an even right edge only if the book has one, and not in narrow quotes)
        after = kind === 'p' ? false : 'set'; void block; prev = l;
      }
      if (pages[i].tail) waiting.push(...pages[i].tail.map(c => [c, i])); if (waiting.length && !cur) flush();
      // over the page: does the paragraph run on?
      if (cur) {
        const a = cur.last; let q = null; for (let k = i + 1; k < n && !q; k++) q = pages[k].rows.find(x => !x.note); if (!q || q.head || q.item || q.cap || q.entry) flush();
        else if (cur.k === 'p') { const ind = q.d > (PI ? Math.min(PI * .6, em * .9) : em * .8); const stop = /[.!?…]["”’')\]]*$/.test(a.t), fresh = stop && /^[\p{Lu}\d“"‘']/u.test(q.t) && (a.F.R - a.x1 > wordW(q) + em * .3 || (!PI && spaced && /^[“"‘]/.test(q.t))); if (ind || q.kind || q.mono || fresh || ends(a, q, a.F.R)) { if (cur && !(notes.length && !1)) flush(); } }
      }
    }
    flush();
    // the contents list: the PDF's own if it has one, otherwise the headings
    let list = toc.filter((t, k) => !(t.p === 0 && bare(t.title) === bare(opt.title || '')));
    if (marks.length > 1) {
      list = marks.map((m, k) => { const from = started[m.p] != null ? started[m.p] : pageBlock[m.p]; let at = -1; for (let b = from; b < blocks.length && blocks[b].pg <= m.p; b++) { const B = blocks[b]; if (!B.head) continue; const t = bare(B.runs.map(r => r.s || '').join('')); if (t && (t === m.k || t.includes(m.k) || m.k.includes(t) && t.length > m.k.length * .3)) { at = b; break; } } if (at < 0) at = Math.min(from, blocks.length - 1); const B = blocks[at], id = 'tm' + k; (B.ids = B.ids || []).push(id); return { title: m.title, href: '#' + id, d: m.d }; });
    }
    for (const b of blocks) { for (const k of ['k', 'z', 'QL', 'vs', 'item', 'ix', 'lines', 'mx', 'pg', 'note']) delete b[k]; if (b.ids) b.ids.forEach(id => anchors.set('#' + id, null)); }
    for (let i = 0; i < n; i++) if (pageBlock[i] > blocks.length - 1) { pageBlock[i] = Math.max(0, blocks.length - 1); pageOff[i] = 0; }
    if (!blocks.some(b => b.runs && b.runs.some(r => /\S/.test(r.s)))) throw Object.assign(new Error('no text in this PDF'), { notext: true });
    return { title: opt.title || 'Untitled', author: opt.author || '', blocks, toc: list.map(t => ({ title: t.title, href: t.href, d: t.d })), anchors, images: new Map(), pageBlock, pageOff, pics, whole: true, ver: TV_VER };
  }
  // finds a passage again in other text, going by letters and digits only (line breaks, hyphens and spaces differ between a
  // PDF page and Text View). Returns [start, end] in `text`, the place nearest to `near`; a long one is found by its two ends
  const LET = /[\p{L}\d]/u, squash = s => { const out = [], at = []; s = s.toLowerCase(); for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if ((c > 96 && c < 123) || (c > 47 && c < 58) || (c > 127 && LET.test(s[i]))) { out.push(s[i]); at.push(i); } } return { s: out.join(''), at }; };
  let sqT = null, sqV = null;
  function find(text, what, near = 0) {
    const q = squash(what || '').s; if (q.length < 2) return null; if (sqT !== text) { sqV = squash(text); sqT = text; } const S = sqV;
    let lo = 0, hi = S.at.length; while (lo < hi) { const m = (lo + hi) >> 1; if (S.at[m] < near) lo = m + 1; else hi = m; }
    const close = (w, from) => { const a = S.s.indexOf(w, from), b = S.s.lastIndexOf(w, from); return a < 0 ? b : b < 0 ? a : a - from <= from - b ? a : b; };
    let a = close(q, lo), z = a + q.length - 1;
    if (a < 0) { if (q.length < 24) return null; a = close(q.slice(0, 16), lo); if (a < 0) return null; const e = S.s.indexOf(q.slice(-16), a); if (e < 0 || e - a > q.length * 1.6 + 60) return null; z = e + 15; }
    return [S.at[a], S.at[z] + 1];
  }
  function fromModel(model, opt) { return reflowDoc(model, opt); }
  async function open(buf, fmt, opt = {}) {
    if (fmt === 'cbz' || fmt === 'cbr' || fmt === 'cbt') return cbzDoc(buf, opt.name, fmt);
    let model = models.get(buf); if (!model) { model = await parse(buf, fmt, opt.name); if (!model.blocks.some(b => b.t === 'img' || b.runs && b.runs.some(r => /\S/.test(r.s || '')))) throw Object.assign(new Error('nothing in it'), { empty: true }); headingsToc(model); models.set(buf, model); }
    return reflowDoc(model, opt);
  }
  // A second layout of the same book with older settings, to carry positions across a text-size change
  function relayout(doc, opt) { return reflowDoc(doc.model, opt); }
  // the same, for a layout saved by an older version, which may have read the book's styles differently. `to` turns a place in it into a place in `doc`
  async function asBefore(doc, key) {
    const o = parseKey(key), m = doc.model; if (o.v >= 3 || !m.older) return { doc: reflowDoc(m, o), to: null };
    const was = await m.older(); headingsToc(was); const d = reflowDoc(was, o), A = d.chars(), B = doc.chars(); if (A === B) return { doc: d, to: null };
    return { doc: d, to: c => { const bit = A.substr(c, 48); if (bit.length > 20) for (const far of [400, 20000]) { const i = B.indexOf(bit, Math.max(0, c - far)); if (i >= 0 && i <= c + far) return i; } const f = find(B, A.slice(c, c + 60), c / Math.max(1, A.length) * B.length); return f ? f[0] : Math.min(B.length, Math.round(c / Math.max(1, A.length) * B.length)); } };
  }

  window.Books = { TV_VER, find, pdfPic, formatOf, packed, unbox, replica, MIME, FILE_EXT, open, relayout, asBefore, pdfModel, fromModel, layoutKey, parseKey, comic: f => f === 'cbz' || f === 'cbr' || f === 'cbt', PAGE_W, PAGE_H, reflowable: fmt => fmt && fmt !== 'pdf' && !/^cb[zrt]$/.test(fmt) };
})();
