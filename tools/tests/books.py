from al import *
import json
with app(init=SKIP) as pg:
    ev=pg.evaluate; cat=json.load(open(SRC+'catalog.json')); ev("SET.starter=1"); rows=[]
    ev("ensurePdfjs()")
    for c in cat:
        r=ev("""async id=>{const buf=await (await fetch('library/'+id+'.epub')).arrayBuffer();const d=await Books.open(buf,'epub',{size:1,name:id});const B=d.model.blocks,P=B.filter(b=>b.t==='p'),len=b=>b.runs.reduce((n,r)=>n+(r.s||'').length,0),tot=P.reduce((n,b)=>n+len(b),0)||1;
          const caps=P.reduce((n,b)=>n+b.runs.reduce((m,r)=>m+(r.caps?(r.s||'').length:0),0),0),cen=P.reduce((n,b)=>n+(b.al==='c'||b.al==='r'?len(b):0),0),bold=P.reduce((n,b)=>n+(b.b?len(b):0),0),ital=P.reduce((n,b)=>n+b.runs.reduce((m,r)=>m+(r.i?(r.s||'').length:0),0),0);
          const o=await d.getOutline();const m=(await d.getMetadata()).info;return{n:d.numPages,caps:+(caps/tot*100).toFixed(1),cen:+(cen/tot*100).toFixed(1),bold:+(bold/tot*100).toFixed(1),it:+(ital/tot*100).toFixed(1),toc:o?o.length:0,im:d.model.images.size,t:m.Title,a:m.Author,h1:P.filter(b=>b.head).length}}""",c['id']); rows.append((c['id'],r))
    for i,r in rows:
        if r['caps']>2 or r['cen']>4 or r['bold']>3 or r['it']>8 or r['toc']<3: print(i,r)
    print('pages',sorted((r['n'],i) for i,r in rows)[-4:]); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:4])
