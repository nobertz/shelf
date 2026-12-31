import re,copy
from lxml import etree
H='{http://www.w3.org/1999/xhtml}'; EP='{http://www.idpf.org/2007/ops}type'
CSS=b'''.sc{font-variant:small-caps}.c{text-align:center;text-indent:0}.r{text-align:right;text-indent:0}.v{text-align:left;text-indent:0;margin-left:1.4em}.d{text-align:left;text-indent:0;margin-top:.4em}.h{text-align:center}.n{text-indent:0}
'''
def cls(e,c): e.set('class',((e.get('class') or '')+' '+c).strip())
def types(e): return set((e.get(EP) or '').split())
def up(e):
    a=e.getparent()
    while a is not None: yield a; a=a.getparent()
def clean(root):
    body=root.find(H+'body')
    for e in body.iter(): 
        if isinstance(e.tag,str) and e.get('class') and not re.search(r'\bi\d\b',e.get('class')): del e.attrib['class']
    # plays set as tables: a line of speech is a paragraph with the speaker's name in front
    for t in list(body.iter(H+'table')):
        rows=list(t.iter(H+'tr')); drama=[r for r in rows if any('z3998:persona' in types(c) for c in r)]
        if len(drama)<len(rows)*.3: continue
        div=etree.Element(H+'div'); div.tail=t.tail
        for r in rows:
            cells=[c for c in r if c.tag in(H+'td',H+'th')]; who=[c for c in cells if 'z3998:persona' in types(c)]; rest=[c for c in cells if c not in who]
            for k,c in enumerate(rest):
                blocks=[x for x in c if x.tag in(H+'p',H+'blockquote',H+'div')]; first=True
                for b in blocks or [c]:
                    p=etree.SubElement(div,H+'p'); cls(p,'d'); src=b
                    if first and k==0 and who and ''.join(who[0].itertext()).strip():
                        s=etree.SubElement(p,H+'span'); cls(s,'sc'); s.text=re.sub(r'\s+',' ',''.join(who[0].itertext())).strip(); s.tail=' \u2002'+(src.text or '').lstrip()
                    else: p.text=src.text
                    for x in list(src): p.append(x)
                    first=False
        t.getparent().replace(t,div)
    for e in list(body.iter()):
        if not isinstance(e.tag,str): continue
        t=e.tag.replace(H,''); T=types(e); anc=set(); [anc.update(types(a)) for a in up(e)]; par=[a.tag.replace(H,'') for a in up(e) if isinstance(a.tag,str)]
        if t in('b','strong'): e.tag=H+'span'; cls(e,'sc')
        elif t=='a' and 'noteref' in T:
            s=etree.Element(H+'sup'); s.tail=e.tail; e.tail=None; e.getparent().replace(e,s); s.append(e)
        elif t in('p','cite','h2','h3','h4','h5'):
            if t=='p' and par and par[0]=='hgroup': e.tag=H+'h3'; cls(e,'h')
            elif t in('h3','h4','h5'): cls(e,'h')
            elif t=='p':
                verse=anc&{'z3998:verse','z3998:poem','z3998:song','z3998:hymn'}
                if T&{'z3998:signature','z3998:valediction','se:letter.dateline','se:diary.dateline'} or 'footer' in par[:2]: cls(e,'r')
                elif verse and not 'header' in par[:2]: cls(e,'v')
                elif anc&{'dedication'} or 'header' in par[:2]: cls(e,'c'); cls(e,'sc')
                elif 'epigraph' in anc: cls(e,'c')
                elif T&{'z3998:salutation'}: cls(e,'n')
                elif 'z3998:stage-direction' in T: cls(e,'n')
        m=re.search(r'\bi(\d)\b',e.get('class') or '')
        if m: e.text='\u00a0'*(2*int(m.group(1)))+(e.text or '').lstrip()
        if 'z3998:signature' in T and t=='span': cls(e,'sc')
        if 'z3998:persona' in T and t in('span','i') and 'z3998:drama' in anc: cls(e,'sc')
    for e in root.iter():
        if isinstance(e.tag,str) and EP in e.attrib: del e.attrib[EP]
    hd=root.find(H+'head')
    for l in hd.findall(H+'link'): hd.remove(l)
    l=etree.SubElement(hd,H+'link'); l.set('href','../css/book.css'); l.set('rel','stylesheet'); l.set('type','text/css')
