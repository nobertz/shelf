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
    mobi: 'mobi', azw: 'mobi', azw3: 'mobi', kf8: 'mobi', prc: 'mobi', pdb: 'mobi',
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
    if (eocd < 0) throw new Error('not a zip');
    const n = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
    const files = new Map(), dec = new TextDecoder();
    for (let k = 0; k < n && dv.getUint32(p, true) === 0x02014b50; k++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), size = dv.getUint32(p + 24, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      if (!name.endsWith('/')) files.set(name, { method, csize, size, off });
      p += 46 + nl + xl + cl;
    }
    const cache = new Map();
    async function read(name) {
      const f = files.get(name); if (!f) return null;
      if (cache.has(name)) return cache.get(name);
      const nl = dv.getUint16(f.off + 26, true), xl = dv.getUint16(f.off + 28, true), s = f.off + 30 + nl + xl;
      const raw = u8.subarray(s, s + f.csize);
      const out = f.method === 0 ? raw : await inflate(raw);
      if (out.length < 2e6) cache.set(name, out);
      return out;
    }
    // case-insensitive lookup (EPUBs are sloppy about this)
    const lower = new Map(); for (const k of files.keys()) lower.set(k.toLowerCase(), k);
    const find = name => files.has(name) ? name : lower.get((name || '').toLowerCase()) || null;
    return { names: [...files.keys()], read: async name => { const k = find(name); return k ? read(k) : null; }, has: name => !!find(name), text: async name => { const b = await read(find(name)); return b ? new TextDecoder().decode(b) : null; } };
  }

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
  function parseCSS(text, rules) {
    text = (text || '').replace(/\/\*[\s\S]*?\*\//g, '');
    const re = /([^{}@]+)\{([^{}]*)\}/g; let m;
    while ((m = re.exec(text))) {
      const props = {}; for (const d of m[2].split(';')) { const i = d.indexOf(':'); if (i > 0) props[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim().toLowerCase(); }
      for (let sel of m[1].split(',')) {
        sel = sel.trim().split(/\s+/).pop(); const mm = sel.match(/^([a-z0-9]*)((?:\.[\w-]+)*)$/i); if (!mm) continue;
        const key = (mm[1] || '').toLowerCase() + (mm[2] || '');
        rules.set(key, Object.assign(rules.get(key) || {}, props));
      }
    }
  }
  function styleOf(el, rules) {
    const tag = el.tagName.toLowerCase(), out = {};
    const add = k => { const r = rules.get(k); if (r) Object.assign(out, r); };
    add(tag);
    for (const c of (el.getAttribute('class') || '').split(/\s+/)) if (c) { add('.' + c); add(tag + '.' + c); }
    const st = el.getAttribute('style'); if (st) for (const d of st.split(';')) { const i = d.indexOf(':'); if (i > 0) out[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim().toLowerCase(); }
    return out;
  }
  const BLOCK = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'aside', 'nav', 'main', 'body', 'blockquote', 'li', 'ul', 'ol', 'dl', 'dt', 'dd', 'pre', 'table', 'tbody', 'thead', 'tfoot', 'tr', 'figure', 'figcaption', 'center', 'hgroup', 'address', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'caption']);
  const SKIP = new Set(['script', 'style', 'head', 'title', 'noscript', 'iframe', 'object', 'audio', 'video', 'button', 'input', 'select', 'textarea', 'math', 'rp', 'rt']);
  const HEAD = { h1: 1.55, h2: 1.35, h3: 1.18, h4: 1.06, h5: 1, h6: 1 };

  // Walks a parsed document and appends blocks. `img(src)` resolves an image reference to a key.
  function htmlBlocks(doc, out, opts) {
    const rules = opts.rules || new Map(), anchors = opts.anchors, path = opts.path || '';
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
      const id = el.getAttribute('id') || (tag === 'a' && el.getAttribute('name'));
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
  const xmlText = t => new DOMParser().parseFromString(t, 'application/xml');
  const byTag = (d, name) => [...d.getElementsByTagName('*')].filter(e => e.localName === name);
  async function parseEPUB(buf) {
    const z = openZip(buf);
    const cont = await z.text('META-INF/container.xml'); if (!cont) throw new Error('not an epub');
    const opfPath = byTag(xmlText(cont), 'rootfile')[0]?.getAttribute('full-path'); if (!opfPath) throw new Error('no opf');
    const opf = xmlText(await z.text(opfPath));
    const meta = n => byTag(opf, n)[0]?.textContent?.trim() || '';
    const title = meta('title'), author = byTag(opf, 'creator').map(e => e.textContent.trim()).filter(Boolean).join(', ');
    const manifest = new Map(); for (const it of byTag(opf, 'item')) manifest.set(it.getAttribute('id'), { href: resolve(opfPath, it.getAttribute('href')), type: it.getAttribute('media-type') || '', props: it.getAttribute('properties') || '' });
    const spineEl = byTag(opf, 'spine')[0];
    const spine = byTag(opf, 'itemref').filter(r => r.getAttribute('linear') !== 'no').map(r => manifest.get(r.getAttribute('idref'))).filter(x => x && /html|xml/.test(x.type || 'html'));
    // cover image
    let coverHref = null;
    for (const v of manifest.values()) if (/cover-image/.test(v.props)) coverHref = v.href;
    if (!coverHref) { const id = byTag(opf, 'meta').find(m => m.getAttribute('name') === 'cover')?.getAttribute('content'); const it = id && (manifest.get(id) || [...manifest.values()].find(v => v.href && v.href.endsWith(id))); if (it && /image/.test(it.type)) coverHref = it.href; }
    if (!coverHref) for (const [id, v] of manifest) if (/image/.test(v.type) && /cover/i.test(id + v.href)) { coverHref = v.href; break; }
    // stylesheets
    const rules = new Map();
    // read everything at once: each wait can cost a frame, so one at a time adds up on long books
    const cssTexts = await Promise.all([...manifest.values()].filter(v => /css/.test(v.type)).map(v => z.text(v.href).catch(() => null)));
    for (const t of cssTexts) if (t) try { parseCSS(t, rules); } catch (e) { }
    const spineTexts = await Promise.all(spine.map(it => z.text(it.href).catch(() => null)));
    const images = new Map(); // key -> {name}
    const blocks = [], anchors = new Map(), fileStart = new Map();
    const imgKey = base => src => { const p = resolve(base, src); if (!p || !z.has(p)) return null; images.set(p, { name: p }); return p; };
    let coverDone = false;
    for (let si = 0; si < spine.length; si++) {
      const item = spine[si]; const text = spineTexts[si]; if (text == null) continue;
      const doc = parseHTML(text);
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
    await Promise.all([...images].map(async ([k, v]) => { const bytes = await z.read(k).catch(() => null); const s = bytes && imgSize(bytes); v.w = s ? s.w : 600; v.h = s ? s.h : 800; }));
    return { title, author, blocks, toc, anchors, fileStart, images, readImage: k => z.read(k), cover: coverHref };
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
    const doc = parseHTML(decodeText(buf)); const rules = new Map();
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
  async function parseMOBI(buf, name) {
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
    for (let i = 1; i <= H.nText; i++) {
      let r = rec(H.r0 + i); if (H.extra) r = r.subarray(0, r.length - trailing(r, H.extra));
      const out = H.comp === 2 ? palmdoc(r) : H.comp === 17480 ? unpack(r) : r;
      chunks.push(out); total += out.length;
    }
    const all = new Uint8Array(total); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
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
      rules: new Map(), anchors, path: '', img: src => {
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
    await Promise.all([...images].map(async ([k, v]) => { const b = await z.read(k).catch(() => null); const s = b && imgSize(b); v.w = s ? s.w : 600; v.h = s ? s.h : 800; v.bad = !s; }));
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
    await Promise.all([...images].map(async ([k, v]) => { const b = await z.read(k).catch(() => null); const s = b && imgSize(b); v.w = s ? s.w : 600; v.h = s ? s.h : 800; v.bad = !s; }));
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
    return { names, read, text: async n => { const b = await read(n); return b ? new TextDecoder().decode(b) : null; } };
  }

  /* ---------------- typesetting ---------------- */
  const mctx = document.createElement('canvas').getContext('2d');
  const wcache = new Map();
  function measure(font, s) {
    const k = font + '\u0000' + s; let w = wcache.get(k);
    if (w == null) { mctx.font = font; w = mctx.measureText(s).width; if (wcache.size > 60000) wcache.clear(); wcache.set(k, w); }
    return w;
  }
  function fontFor(r, fs, family, blk) {
    const b = r.b || blk.b, i = r.i || blk.i, fam = r.m ? FONTS.mono : family;
    const size = fs * (r.sup || r.sub ? .7 : 1) * (r.m ? .9 : 1) * (r.sz || 1) * (r.caps ? .82 : 1);
    return { css: `${i ? 'italic ' : ''}${b ? 'bold ' : ''}${size.toFixed(2)}px ${fam}`, size, fam, rise: r.sup ? -fs * .35 : r.sub ? fs * .18 : 0 };
  }
  // Breaks a paragraph into words (each word keeps its style and its character range in the book)
  function tokens(blk, fs, family, base) {
    const out = []; let off = base;
    for (const r of blk.runs) {
      if (r.br) { out.push({ br: true, cs: off, ce: off }); continue; }
      let s = r.caps ? r.s.toUpperCase() : r.s;
      const f = fontFor(r, fs, family, blk);
      const parts = blk.pre ? s.split(/( )/) : s.split(/(\s+)/);
      for (const p of parts) {
        if (!p) continue;
        if (/^\s+$/.test(p) && !blk.pre) { if (out.length) out[out.length - 1].sp = true; off += p.length; continue; }
        // allow breaks after hyphens and dashes inside long words
        const sub = p.length > 12 ? p.split(/(?<=[-–—\/])(?=.)/) : [p];
        for (const q of sub) {
          const clean = q.replace(/\u00ad/g, '');
          out.push({ s: clean, raw: q, f, w: measure(f.css, clean), cs: off, ce: off + q.length, sp: false, spw: measure(f.css, ' ') });
          off += q.length;
        }
      }
    }
    return { toks: out, end: off };
  }
  function blockLen(b) { return b.t === 'p' ? b.runs.reduce((n, r) => n + (r.br ? 0 : r.s.length), 0) : 1; }

  function typeset(model, opt) {
    const fs = (opt.v === 1 ? 15.5 : 14.5) * (opt.size || 1), family = FONTS[opt.font] || FONTS.serif, lh = opt.lh || 1.42;
    // (v98) line spacing (opt.lh) and margins (opt.mg, a scale of the usual ones), both part of the layout key
    const mg = opt.mg || 1, M_L = Math.round(30 * mg), M_R = M_L, M_T = Math.round(40 * Math.sqrt(mg)), M_B = Math.round(46 * Math.sqrt(mg)), CW = PAGE_W - M_L - M_R, CH = PAGE_H - M_T - M_B;
    const pages = []; let page = null, y = 0, off = 0, prevType = 'start';
    const newPage = () => { page = { words: [], lines: [], imgs: [], rules: [], cs: off, ce: off, fill: null }; pages.push(page); y = M_T; };
    const blank = () => !page || (!page.words.length && !page.imgs.length && !page.rules.length && !page.title);
    const anchorOff = new Map(); // block index -> char offset
    // title page when there's no cover picture
    if (!model.blocks.some(b => b.t === 'img' && b.full)) {
      newPage(); page.title = { title: model.title || 'Untitled', author: model.author || '', hue: hashHue(model.title || '') }; page.fill = true;
      newPage(); // the text always starts on the next page
    }
    for (let bi = 0; bi < model.blocks.length; bi++) {
      const b = model.blocks[bi];
      anchorOff.set(bi, off);
      if (b.t === 'pb') { if (!blank()) newPage(); prevType = 'pb'; continue; }
      if (!page) newPage();
      if (b.t === 'hr') {
        if (y + fs * 2 > M_T + CH) newPage();
        y += fs * .9; page.rules.push({ x: PAGE_W / 2 - 40, y, w: 80 }); y += fs * .9; prevType = 'hr'; off += 1; page.ce = off; continue;
      }
      if (b.t === 'img') {
        const im = model.images.get(b.key) || { w: 600, h: 800 };
        if (b.full) {
          if (!blank()) newPage();
          const s = Math.min(PAGE_W / im.w, PAGE_H / im.h), w = im.w * s, h = im.h * s;
          page.imgs.push({ key: b.key, x: (PAGE_W - w) / 2, y: (PAGE_H - h) / 2, w, h, cs: off }); page.full = true;
          off += 1; page.ce = off; newPage(); prevType = 'pb'; continue;
        }
        let w = Math.min(CW, im.w * .75), h = im.h * w / im.w;
        if (h > CH) { h = CH; w = im.w * h / im.h; }
        if (y + h > M_T + CH && !blank()) newPage();
        if (prevType !== 'pb' && !blank()) y += fs * .4;
        page.imgs.push({ key: b.key, x: M_L + (CW - w) / 2, y, w, h, cs: off });
        y += h + fs * .4; off += 1; page.ce = off; prevType = 'img'; continue;
      }
      // a paragraph
      const sz = b.sz || 1, bfs = fs * sz, lineH = bfs * lh * (b.head ? 1.05 : 1);
      const ml = (b.ml || 0) * fs, width = CW - ml;
      const ind = b.head || b.bullet || b.al === 'c' ? 0 : b.ind != null ? b.ind * fs : b.gap != null ? 0 : (prevType === 'p' ? fs * 1.2 : 0);
      const { toks, end } = tokens(b, bfs, family, off);
      if (b.head) {
        if (prevType === 'pb' || blank()) y += fs * (+b.head[1] <= 2 ? 3 : 1.2); else y += fs * 1.3;
      } else if (b.gap != null) { if (prevType !== 'pb' && !blank()) y += fs * b.gap; }
      else if (b.bullet || b.ml) y += fs * .15; else if (prevType !== 'p' && prevType !== 'pb' && prevType !== 'start') y += fs * .35;
      // break into lines
      const lines = []; let cur = [], lw = 0, first = true;
      const avail = () => width - (first ? ind : 0);
      const pushLine = (last) => { lines.push({ toks: cur, last, first }); cur = []; lw = 0; first = false; };
      for (let k = 0; k < toks.length; k++) {
        const t = toks[k];
        if (t.br) { pushLine(true); continue; }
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
      if (cur.length || !lines.length) pushLine(true);
      // keep a heading with the next couple of lines
      if (b.head && y + lineH * 3 > M_T + CH && !blank()) { newPage(); y += fs * (+b.head[1] <= 2 ? 3 : 1); }
      for (let li = 0; li < lines.length; li++) {
        const L = lines[li];
        if (y + lineH > M_T + CH + 1) newPage();
        // a page that starts mid-paragraph starts at its first word, not at the paragraph
        if (!page.lines.length && !page.imgs.length && L.toks.length) page.cs = Math.max(page.cs, L.toks[0].cs);
        const base = y + bfs * .95 + (lineH - bfs * lh) / 2 + (lineH - bfs) * .22;
        const x0 = M_L + ml + (L.first ? ind : 0), av = width - (L.first ? ind : 0);
        let natural = 0; L.toks.forEach((t, j) => { natural += t.w + (j < L.toks.length - 1 && t.sp ? t.spw : 0); });
        const gaps = L.toks.filter((t, j) => j < L.toks.length - 1 && t.sp).length;
        const al = b.al || (b.head ? 'l' : 'j');
        let x = x0, extra = 0;
        if (al === 'c') x = x0 + (av - natural) / 2; else if (al === 'r') x = x0 + av - natural;
        else if (al === 'j' && !L.last && gaps) { extra = (av - natural) / gaps; if (extra > bfs * 1.2) extra = 0; }
        if (L.first && b.bullet) page.words.push({ s: b.bullet, x: x0 - fs * 1.1, y: base, w: measure(fontFor({}, bfs, family, b).css, b.bullet), f: fontFor({}, bfs, family, b), cs: L.toks[0] ? L.toks[0].cs : off, ce: L.toks[0] ? L.toks[0].cs : off, deco: true, top: y, h: lineH });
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
    if (!pages.length) newPage();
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
        const p = (async () => { const bytes = await read(key); return bytes ? decodeImage(bytes, key) : null; })();
        cache.set(key, p);
        while (cache.size > max) { const [k, v] = cache.entries().next().value; cache.delete(k); Promise.resolve(v).then(b => b && b.close && b.close()).catch(() => { }); }
        return p;
      },
      clear() { for (const v of cache.values()) Promise.resolve(v).then(b => b && b.close && b.close()).catch(() => { }); cache.clear(); },
    };
  }

  function reflowDoc(model, opt) {
    const T = typeset(model, opt), pages = T.pages, imgs = makeImageCache(model.readImage || (async () => null));
    const key = layoutKey(opt);
    function pageOf(cs) { let lo = 0, hi = pages.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (pages[m].cs <= cs) lo = m; else hi = m - 1; } return lo; }
    const styleKey = f => f.fam === FONTS.mono ? 'mono' : f.fam === FONTS.sans ? 'sans' : 'serif';
    const doc = {
      numPages: pages.length, reflow: true, key, model,
      pdfPageOff: model.pageBlock ? i => T.anchorOff.get(model.pageBlock[Math.max(0, Math.min(model.pageBlock.length - 1, i))]) || 0 : null,
      pdfPageAt: model.pageBlock ? off => { const pb = model.pageBlock; let lo = 0, hi = pb.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if ((T.anchorOff.get(pb[m]) || 0) <= off) lo = m; else hi = m - 1; } return lo; } : null,
      async getPage(n) {
        const P = pages[n - 1]; if (!P) throw new Error('no page ' + n);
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
            if (frag && T.anchorAt.has(frag)) cs = T.anchorAt.get(frag);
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
      pageStart: i => pages[clamp(i, 0, pages.length - 1)].cs,
      pageOf,
      rangeOfRects(rects) {
        let cs = Infinity, ce = -Infinity;
        for (const r of rects) {
          const P = pages[r.p]; if (!P) continue;
          const x0 = r.x * PAGE_W, x1 = (r.x + r.w) * PAGE_W, y0 = r.y * PAGE_H, y1 = (r.y + r.h) * PAGE_H;
          for (const w of P.words) { if (w.deco) continue; const cy = w.top + w.h / 2, cx = w.x + w.w / 2; if (cy >= y0 && cy <= y1 && cx >= x0 && cx <= x1) { cs = Math.min(cs, w.cs); ce = Math.max(ce, w.ce); } }
        }
        return cs <= ce ? [cs, ce] : null;
      },
      rectsFor(cs, ce) {
        const out = [];
        for (let p = pageOf(cs); p < pages.length && pages[p].cs <= ce; p++) {
          for (const L of pages[p].lines) {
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
    if (toc.length >= 2 && toc.length < 400) { const minD = Math.min(...toc.map(t => t.d)); toc.forEach(t => t.d -= minD); model.toc = toc; }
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

  // ---- Text View for PDFs (v99): the PDF's words, read with pdf.js and set again as a flowing book, so text size, font,
  // line spacing and margins all work. Lines are joined into paragraphs (by gaps, indents and short last lines), words
  // split across lines are mended, page numbers and running heads (the same line at the top or foot of many pages) are
  // dropped, and big lines become headings. model.pageBlock[i] is the first block of PDF page i, to go between the two.
  async function pdfModel(pdf, opt = {}) {
    const n = pdf.numPages, pages = new Array(n); let done = 0;
    // (v100, user: italics didn't come across) each font's real name says whether it's italic or bold. Fonts are shared by
    // the pages, so a page's drawing list is only read for fonts not seen before (that's what loads their names)
    const fonts = new Map();
    const styleOf = (pg, fn) => { if (!fonts.has(fn)) { let nm = ''; try { const f = pg.commonObjs.get(fn); nm = (f && (f.name || f.loadedName)) || ''; } catch (e) { return null; } fonts.set(fn, { i: /italic|oblique|-it\b|\bit$|ital/i.test(nm), b: /bold|black|heavy|semibold|demi/i.test(nm) }); } return fonts.get(fn); };
    const one = async i => {
      try {
        const pg = await pdf.getPage(i + 1), tc = await pg.getTextContent(), its = [];
        const fns = [...new Set(tc.items.map(it => it.fontName).filter(Boolean))];
        if (fns.some(fn => !fonts.has(fn))) { try { await pg.getOperatorList(); } catch (e) { } }
        for (const it of tc.items) { if (!it.str || !it.transform) continue; const t = it.transform, h = Math.hypot(t[2], t[3]) || it.height || 10; if (!it.str.trim() && !(it.width > h * .2)) continue; const st = (it.fontName && styleOf(pg, it.fontName)) || { i: false, b: false }; its.push({ s: it.str, x: t[4], y: t[5], w: it.width || 0, h, i: st.i || (Math.abs(t[2]) > h * .1 && Math.abs(t[1]) < h * .05), b: st.b }); }
        its.sort((a, b) => b.y - a.y || a.x - b.x);
        const lines = [];
        for (const it of its) {
          const L = lines.find(l => Math.abs(l.y - it.y) < Math.min(l.h, it.h) * .5);
          if (L) L.its.push(it); else lines.push({ y: it.y, h: it.h, its: [it] });
        }
        for (const L of lines) {
          L.its.sort((a, b) => a.x - b.x); let t = '', end = null; const rs = [];
          for (const it of L.its) { let piece = it.s; if (end != null && it.x - end > L.h * .12 && !/\s$/.test(t) && !/^\s/.test(it.s)) piece = ' ' + piece; t += piece; end = it.x + it.w; const last = rs[rs.length - 1]; if (last && last.i === it.i && last.b === it.b) last.s += piece; else rs.push({ s: piece, i: it.i, b: it.b }); }
          L.t = t.replace(/\s+/g, ' ').trim(); L.rs = rs; L.x0 = L.its[0].x; L.x1 = end; L.h = Math.max(...L.its.map(q => q.h));
        }
        pages[i] = lines.filter(l => l.t).sort((a, b) => b.y - a.y);
      } catch (e) { pages[i] = []; }
      done++; opt.onProgress && opt.onProgress(done, n);
    };
    for (let i = 0; i < n; i += 6) await Promise.all(Array.from({ length: Math.min(6, n - i) }, (_, k) => one(i + k)));
    // running heads and page numbers
    const norm = t => t.toLowerCase().replace(/\d+/g, '#').replace(/\s+/g, ' ').trim(), seen = new Map();
    for (const ls of pages) for (const l of [ls[0], ls[1], ls[ls.length - 1], ls[ls.length - 2]]) if (l) { const k = norm(l.t); seen.set(k, (seen.get(k) || 0) + 1); }
    const runningHead = t => { const k = norm(t); return /^[#ivxlc.\s\-–—]*$/i.test(k) || (n > 6 && (seen.get(k) || 0) > n * .25); };
    for (let i = 0; i < n; i++) { const ls = pages[i]; while (ls.length && runningHead(ls[0].t) && ls[0].t.length < 90) ls.shift(); while (ls.length && runningHead(ls[ls.length - 1].t) && ls[ls.length - 1].t.length < 90) ls.pop(); }
    // the body text size and line step: the commonest
    const hs = new Map(), steps = new Map();
    for (const ls of pages) ls.forEach((l, j) => { const k = Math.round(l.h * 2) / 2; hs.set(k, (hs.get(k) || 0) + l.t.length); if (j) { const d = Math.round((ls[j - 1].y - l.y) * 2) / 2; if (d > 0) steps.set(d, (steps.get(d) || 0) + 1); } });
    const body = [...hs].sort((a, b) => b[1] - a[1])[0]?.[0] || 10, step = [...steps].filter(([d]) => d >= body * .9).sort((a, b) => b[1] - a[1])[0]?.[0] || body * 1.25;
    const blocks = [], toc = [], anchors = new Map(), pageBlock = new Array(n).fill(0);
    let para = null, pruns = null;
    const flush = () => { if (para) { const rs = pruns.map(r => Object.assign(run(r.s.replace(/\s+/g, ' ')), r.i ? { i: true } : {}, r.b ? { b: true } : {})).filter(r => r.s); if (rs.length) { rs[0].s = rs[0].s.replace(/^\s+/, ''); rs[rs.length - 1].s = rs[rs.length - 1].s.replace(/\s+$/, ''); } blocks.push({ t: 'p', runs: rs }); para = null; pruns = null; } };
    const addRuns = (rs, glue) => { rs.forEach((r, k) => { const s2 = (k === 0 ? glue : '') + r.s, last = pruns[pruns.length - 1]; if (last && last.i === r.i && last.b === r.b) last.s += s2; else pruns.push({ s: s2, i: r.i, b: r.b }); }); };
    for (let i = 0; i < n; i++) {
      const ls = pages[i]; pageBlock[i] = blocks.length + (para ? 0 : 0);
      if (para) pageBlock[i] = blocks.length;   // (a paragraph running on from the last page starts with it)
      const left = Math.min(...ls.filter(l => Math.abs(l.h - body) < body * .2).map(l => l.x0), Infinity), right = Math.max(...ls.map(l => l.x1), -Infinity);
      ls.forEach((l, j) => {
        const big = l.h >= body * 1.25 && l.t.length < 90;
        if (big) {
          flush(); const prev = blocks[blocks.length - 1];
          if (prev && prev.head && prev.near === i) { prev.runs[0].s += ' ' + l.t; return; }
          const id = 'tv' + toc.length, huge = l.h >= body * 1.6;
          if (huge && blocks.length) blocks.push({ t: 'pb' });
          toc.push({ title: l.t, href: '#' + id, d: huge ? 0 : 1 }); anchors.set('#' + id, null);
          blocks.push({ t: 'p', head: huge ? 'h2' : 'h3', sz: huge ? 1.3 : 1.1, b: true, al: 'c', runs: [run(l.t)], ids: [id], near: i }); return;
        }
        const p = j ? ls[j - 1] : null, gap = p ? p.y - l.y : 0;
        const indent = isFinite(left) && l.x0 > left + body * .9, after = p && (gap > step * 1.45 || (p.x1 < right - body * 2.5 && /[.!?:"”’)]$/.test(p.t)));
        if (para && (indent || after)) flush();
        if (!para) { para = l.t; pruns = []; addRuns(l.rs, ''); return; }
        if (/[A-Za-z]-$/.test(para) && /^[a-z]/.test(l.t)) { para = para.slice(0, -1) + l.t; const last = pruns[pruns.length - 1]; last.s = last.s.replace(/-\s*$/, ''); addRuns(l.rs.map((r, k) => k ? r : { ...r, s: r.s.replace(/^\s+/, '') }), ''); }
        else { para += ' ' + l.t; addRuns(l.rs, ' '); }
      });
      // a paragraph only runs on to the next page if it hadn't finished a sentence
      if (para && /[.!?"”’]$/.test(para)) { const nx = pages[i + 1] && pages[i + 1][0]; if (!nx || nx.x0 > left + body * .9 || !isFinite(left)) flush(); }
    }
    flush();
    for (const b of blocks) delete b.near;
    for (let i = 0; i < n; i++) pageBlock[i] = Math.min(pageBlock[i], Math.max(0, blocks.length - 1));
    if (!blocks.some(b => b.runs && b.runs.some(r => /\S/.test(r.s)))) throw Object.assign(new Error('no text in this PDF'), { notext: true });
    return { title: opt.title || 'Untitled', author: opt.author || '', blocks, toc, anchors, images: new Map(), pageBlock };
  }
  function fromModel(model, opt) { return reflowDoc(model, opt); }
  async function open(buf, fmt, opt = {}) {
    if (fmt === 'cbz' || fmt === 'cbr' || fmt === 'cbt') return cbzDoc(buf, opt.name, fmt);
    let model = models.get(buf); if (!model) { model = await parse(buf, fmt, opt.name); if (!model.blocks.some(b => b.t === 'img' || b.runs && b.runs.some(r => /\S/.test(r.s || '')))) throw Object.assign(new Error('nothing in it'), { empty: true }); headingsToc(model); models.set(buf, model); }
    return reflowDoc(model, opt);
  }
  // A second layout of the same book with older settings, to carry positions across a text-size change
  function relayout(doc, opt) { return reflowDoc(doc.model, opt); }

  window.Books = { formatOf, MIME, FILE_EXT, open, relayout, pdfModel, fromModel, layoutKey, parseKey, comic: f => f === 'cbz' || f === 'cbr' || f === 'cbt', PAGE_W, PAGE_H, reflowable: fmt => fmt && fmt !== 'pdf' && !/^cb[zrt]$/.test(fmt) };
})();
