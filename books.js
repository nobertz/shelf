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
  const EXT = { epub: 'epub', txt: 'txt', text: 'txt', md: 'md', markdown: 'md', html: 'html', htm: 'html', xhtml: 'html', cbz: 'cbz', pdf: 'pdf' };
  const MIME = { epub: 'application/epub+zip', txt: 'text/plain', md: 'text/markdown', html: 'text/html', cbz: 'application/vnd.comicbook+zip', pdf: 'application/pdf' };
  function formatOf(name, type) {
    const e = ((name || '').match(/\.([a-z0-9]+)$/i) || [])[1];
    if (e && EXT[e.toLowerCase()]) return EXT[e.toLowerCase()];
    type = type || '';
    if (/pdf/i.test(type)) return 'pdf'; if (/epub/i.test(type)) return 'epub'; if (/markdown/i.test(type)) return 'md';
    if (/html/i.test(type)) return 'html'; if (/^text\//i.test(type)) return 'txt'; if (/comicbook|cbz/i.test(type)) return 'cbz';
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
    const flush = () => { if (para && para.runs.some(r => r.br || /\S/.test(r.s))) { trimRuns(para.runs); out.push(para); } para = null; };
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
      if (tag === 'br') { const p = ensure(st); p.runs.push({ br: true, s: '' }); return; }
      if (tag === 'hr') { flush(); out.push({ t: 'hr' }); return; }
      if (tag === 'img' || tag === 'image') {
        const src = el.getAttribute('src') || el.getAttribute('xlink:href') || el.getAttribute('href');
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
    const fs = 15.5 * (opt.size || 1), family = FONTS[opt.font] || FONTS.serif, lh = 1.42;
    const pages = []; let page = null, y = 0, off = 0, prevType = 'start';
    const newPage = () => { page = { words: [], lines: [], imgs: [], rules: [], cs: off, ce: off, fill: null }; pages.push(page); y = M_T; };
    const blank = () => !page || (!page.words.length && !page.imgs.length && !page.rules.length && !page.title);
    const anchorOff = new Map(); // block index -> char offset
    // title page when there's no cover picture
    if (!model.blocks.some(b => b.t === 'img' && b.full)) {
      newPage(); page.title = { title: model.title || 'Untitled', author: model.author || '', hue: hashHue(model.title || '') }; page.fill = true;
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
      const ind = b.head || b.bullet || b.al === 'c' ? 0 : b.ind != null ? b.ind * fs : (prevType === 'p' ? fs * 1.2 : 0);
      const { toks, end } = tokens(b, bfs, family, off);
      if (b.head) {
        if (prevType === 'pb' || blank()) y += fs * (+b.head[1] <= 2 ? 3 : 1.2); else y += fs * 1.3;
      } else if (b.bullet || b.ml) y += fs * .15; else if (prevType !== 'p' && prevType !== 'pb' && prevType !== 'start') y += fs * .35;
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
          const w = { s: t.s, x, y: base + t.f.rise, w: t.w, sw: sp, f: t.f, cs: t.cs, ce: t.ce, top: y, h: lineH };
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
      async getPage(n) {
        const P = pages[n - 1]; if (!P) throw new Error('no page ' + n);
        return {
          pageNumber: n,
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
              items.push({ str, dir: 'ltr', width: w.w + (w.sw || 0), height: w.f.size, transform: [w.f.size, 0, 0, w.f.size, w.x, PAGE_H - w.y], fontName: fn, hasEOL: false });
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

  // CBZ comics: every picture is a page, at its own size
  async function cbzDoc(buf, name) {
    const z = openZip(buf);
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

  /* ---------------- entry points ---------------- */
  const layoutKey = opt => `${(opt.size || 1).toFixed(2)}|${opt.font || 'serif'}|1`;
  const models = new WeakMap();
  async function parse(buf, fmt, name) {
    if (fmt === 'epub') return parseEPUB(buf);
    if (fmt === 'txt') return parseTXT(buf, name);
    if (fmt === 'md') return parseMD(buf, name);
    if (fmt === 'html') return parseHTMLFile(buf, name);
    throw new Error('unsupported format ' + fmt);
  }
  async function open(buf, fmt, opt = {}) {
    if (fmt === 'cbz') return cbzDoc(buf, opt.name);
    let model = models.get(buf); if (!model) { model = await parse(buf, fmt, opt.name); models.set(buf, model); }
    return reflowDoc(model, opt);
  }
  // A second layout of the same book with older settings, to carry positions across a text-size change
  function relayout(doc, opt) { return reflowDoc(doc.model, opt); }

  window.Books = { formatOf, MIME, open, relayout, layoutKey, PAGE_W, PAGE_H, reflowable: fmt => fmt && fmt !== 'pdf' && fmt !== 'cbz' };
})();
