import re,os,json,zipfile,io,sys,html,base64
from lxml import etree
from PIL import Image
from playwright.sync_api import sync_playwright
from fixed import clean,CSS
O={'o':'http://www.idpf.org/2007/opf','dc':'http://purl.org/dc/elements/1.1/','h':'http://www.w3.org/1999/xhtml'}; EP='{http://www.idpf.org/2007/ops}type'
SKIP={'titlepage.xhtml','imprint.xhtml','colophon.xhtml','uncopyright.xhtml','halftitlepage.xhtml','loi.xhtml'}
# introductions by other people go to the back: the story comes first
BACK={'frankenstein':'introduction|preface','stories-poe':'edgar-allan-poe|the-(life|death)-of-edgar-allan-poe','baron-munchausen':'introduction','fables-aesop':'introduction','ethan-frome':'introduction','crime-and-punishment':'preface','don-quixote':'translators-preface','the-odyssey':'preface','tao-te-ching':'translators-(preface|intro-\\d)','the-prince':'introduction','autobiography':'introduction','up-from-slavery':'introduction','flatland':'preface'}
only=sys.argv[1:]; cat=[]; 
def slug(t,a): 
    import unicodedata; s=unicodedata.normalize('NFKD',(t+' '+a.split()[-1] if t in('Stories','Fables') else t)).encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9]+','-',s).strip('-')
picks=[l.rstrip('\n').split('|') for l in open('picks.txt',encoding='utf8') if l.strip() and l[0]!='#']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox']); pg=b.new_page()
    def ras(path,w,maxh=1500,bg='#fff'):
        d=open(path,'rb').read(); m=re.search(rb'viewBox="([^"]+)"',d); vb=[float(x) for x in m.group(1).split()] if m else [0,0,600,900]; h=round(w*vb[3]/vb[2])
        if h>maxh: w=round(w*maxh/h); h=maxh
        pg.set_viewport_size({'width':w,'height':h}); u='file://'+os.path.abspath(path)
        t='/tmp/r.html'; open(t,'w').write(f'<body style="margin:0;background:{bg}"><img src="{u}" style="display:block;width:{w}px;height:{h}px">'); pg.goto('file://'+t); pg.evaluate("async()=>{await document.images[0].decode()}")
        return Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
    def jpg(im,q): f=io.BytesIO(); im.save(f,'JPEG',quality=q,optimize=True,progressive=False); return f.getvalue()
    for g,repo,title,author,hook in picks:
        id=slug(title,author)
        if only and id not in only: continue
        R=f'src/{repo}/src/epub/'; opf=etree.parse(R+'content.opf'); man={i.get('id'):i.get('href') for i in opf.iterfind('.//o:item',O)}
        spine=[man[i.get('idref')] for i in opf.iterfind('.//o:itemref',O)]; keep=[s for s in spine if os.path.basename(s) not in SKIP]; late=[s for s in keep if id in BACK and re.fullmatch('text/('+BACK[id]+')\\.xhtml',s)]; keep=[s for s in keep if s not in late]+late
        lang=opf.findtext('.//dc:language',namespaces=O) or 'en'; words=0; files={}; imgs={}
        for s in keep:
            t=etree.parse(R+s); root=t.getroot()
            for im in root.iter('{http://www.w3.org/1999/xhtml}img'):
                src=os.path.normpath(os.path.join(os.path.dirname(s),im.get('src')))
                if src not in imgs: imgs[src]='images/'+re.sub(r'\.\w+$','',os.path.basename(src))+'.jpg'
                im.set('src','../'+imgs[src])
            if 'endnotes' not in s: words+=len(re.findall(r"\w[\w’'-]*",' '.join(root.find('h:body',O).itertext())))
            # links to pages we've left out become plain text
            for a in list(root.iter('{http://www.w3.org/1999/xhtml}a')):
                if os.path.basename((a.get('href') or '').split('#')[0]) in SKIP: del a.attrib['href']
            clean(root); files[s]=etree.tostring(t,encoding='utf-8',xml_declaration=True)
        cov=ras(R+'images/cover.svg',640); files['images/cover.jpg']=jpg(cov,80); th=cov.resize((200,round(200*cov.height/cov.width)),Image.LANCZOS); open(f'out/library/covers/{id}.jpg','wb').write(jpg(th,76))
        for src,dst in imgs.items():
            if src.endswith('.svg'): im=ras(R+src,900,1300)
            else: im=Image.open(R+src); im=(lambda i:(lambda bg:(bg.paste(i,mask=i.split()[-1]),bg)[1])(Image.new('RGB',i.size,'white')))(im.convert('RGBA')); im.thumbnail((900,1300),Image.LANCZOS)
            import PIL.ImageStat as IS, PIL.ImageChops as IC
            r,g_,b_=im.split(); grey=max(IS.Stat(IC.difference(r,g_)).mean[0],IS.Stat(IC.difference(g_,b_)).mean[0])<9
            if grey: im=im.convert('L')
            if len(imgs)>12: im.thumbnail((720,1000),Image.LANCZOS)
            files[dst]=jpg(im,52 if len(imgs)>12 else 66)
        files['css/book.css']=CSS
        nav=etree.parse(R+'toc.xhtml'); 
        for n in list(nav.getroot().iter('{http://www.w3.org/1999/xhtml}nav')):
            if n.get(EP)!='toc': n.getparent().remove(n)
        for li in list(nav.getroot().iter('{http://www.w3.org/1999/xhtml}li')):
            a=li.find('h:a',O)
            if a is not None and os.path.basename((a.get('href') or '').split('#')[0]) in SKIP:
                sub=li.find('h:ol',O); par=li.getparent(); k=par.index(li)
                if sub is not None:
                    for x in reversed(list(sub)): par.insert(k+1,x)
                par.remove(li)
        top=nav.getroot().find('.//h:nav/h:ol',O)
        for li in list(top):
            a=li.find('.//h:a',O)
            if a is not None and a.get('href').split('#')[0] in late: top.remove(li); top.append(li)
        files['toc.xhtml']=etree.tostring(nav,encoding='utf-8',xml_declaration=True)
        files={'cover.xhtml':b'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Cover</title></head><body><img src="images/cover.jpg" alt="Cover"/></body></html>',**files}; keep=['cover.xhtml']+keep
        full={'Stories':f'Stories by {author}','Short Works':'Short Works','Autobiography':'The Autobiography of Benjamin Franklin','Baron Munchausen':'The Surprising Adventures of Baron Munchausen','Dr. Jekyll and Mr. Hyde':'The Strange Case of Dr. Jekyll and Mr. Hyde','Narrative of the Life':'Narrative of the Life of Frederick Douglass','Fables':'Aesop’s Fables','Lord Arthur Savile’s Crime':'Lord Arthur Savile’s Crime and Other Stories'}.get(title,title)
        typ=lambda f:{'xhtml':'application/xhtml+xml','jpg':'image/jpeg','css':'text/css'}[f.rsplit('.',1)[1]]
        items=''.join(f'<item id="i{k}" href="{f}" media-type="{typ(f)}"{" properties=\"cover-image\"" if f=="images/cover.jpg" else " properties=\"nav\"" if f=="toc.xhtml" else ""}/>' for k,f in enumerate(files)); idx={f:k for k,f in enumerate(files)}
        E=html.escape
        P=f'''<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">badbooks:{id}</dc:identifier><dc:title>{E(full)}</dc:title><dc:creator>{E(author)}</dc:creator><dc:language>{lang}</dc:language><dc:rights>Public domain in the United States. Adapted from the Standard Ebooks edition (CC0): https://github.com/standardebooks/{repo}</dc:rights></metadata><manifest>{items}</manifest><spine>{''.join(f'<itemref idref="i{idx[s]}"/>' for s in keep)}</spine></package>'''
        out=f'out/library/{id}.epub'; z=zipfile.ZipFile(out,'w')
        def put(n,d,c=zipfile.ZIP_DEFLATED): zi=zipfile.ZipInfo(n,(2026,12,31,0,0,0)); zi.compress_type=c; zi.external_attr=0o644<<16; z.writestr(zi,d,compresslevel=9 if c else None)
        put('mimetype','application/epub+zip',zipfile.ZIP_STORED); put('META-INF/container.xml','<?xml version="1.0"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="epub/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'); put('epub/content.opf',P)
        for f,d in files.items(): put('epub/'+f,d,zipfile.ZIP_STORED if f.endswith('.jpg') else zipfile.ZIP_DEFLATED)
        z.close(); cat.append({'id':id,'g':g,'t':full,'a':author,'h':hook,'w':words,'kb':round(os.path.getsize(out)/1024)}); print(id,words,cat[-1]['kb'],len(imgs),len(keep),flush=True)
    b.close()
if not only: assert len({c['id'] for c in cat})==len(cat); json.dump(cat,open('out/library/catalog.json','w'),ensure_ascii=False,separators=(',',':'))
