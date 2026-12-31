import zipfile,tarfile,gzip,io,struct,os,random
from PIL import Image,ImageDraw
from reportlab.pdfgen import canvas
F='f/'; W='It was a bright cold day and the clocks were striking as the reader turned another page. '
def pdf(t,n=5,meta=True):
    b=io.BytesIO(); c=canvas.Canvas(b,pagesize=(400,600))
    if meta: c.setTitle(t); c.setAuthor('Pat Writer')
    for i in range(n):
        c.setFont('Times-Roman',20); c.drawString(40,540,f'{t} page {i+1}'); c.setFont('Times-Roman',11)
        for k in range(30): c.drawString(40,500-k*15,W[:70])
        c.showPage()
    c.save(); return b.getvalue()
def epub(t):
    b=io.BytesIO(); z=zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED); z.writestr('mimetype','application/epub+zip',zipfile.ZIP_STORED)
    z.writestr('META-INF/container.xml','<container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="o.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
    z.writestr('o.opf',f'<package xmlns="http://www.idpf.org/2007/opf" version="3.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>{t}</dc:title><dc:creator>Ann Author</dc:creator></metadata><manifest><item id="c" href="c.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c"/></spine></package>')
    z.writestr('c.xhtml',f'<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>{t}</h1>'+f'<p>{W*6}</p>'*20+'</body></html>'); z.close(); return b.getvalue()
def pic(c,f='PNG',s=(300,450)):
    b=io.BytesIO(); im=Image.new('RGB',s,c); ImageDraw.Draw(im).rectangle((40,40,200,200),fill='white'); im.save(b,f); return b.getvalue()
def zp(n,items,comp=zipfile.ZIP_DEFLATED):
    b=io.BytesIO(); z=zipfile.ZipFile(b,'w',comp)
    for k,v in items: z.writestr(k,v)
    z.close(); d=b.getvalue()
    if n: open(F+n,'wb').write(d)
    return d
# AZW4 to the documented layout (KindleUnpack's processPrintReplica): PalmDB, text records of 4096, '%MOP' + tables
def azw4(p,title,author,enc=0,comp=1,mop=True):
    extra_parts=[b'HTMLCSSJUNK'*20,b'x'*100]; parts=[p]+extra_parts; head=8+4+8*len(parts); offs=[];o=head
    for q in parts: offs.append((o,len(q))); o+=len(q)
    raw=(b'%MOP' if mop else b'<htm')+struct.pack('>L',1)+struct.pack('>L',len(parts))+b''.join(struct.pack('>LL',*x) for x in offs)+b''.join(parts)
    recs=[raw[i:i+4096] for i in range(0,len(raw),4096)]
    if comp==2: # PalmDOC: literals only, as type-A runs of up to 8
        def pk(r): return b''.join(bytes([len(r[i:i+8])])+r[i:i+8] for i in range(0,len(r),8))
        recs=[pk(r) for r in recs]
    ex=lambda t,v: struct.pack('>LL',t,8+len(v))+v
    e=ex(100,author.encode())+ex(503,title.encode()); exth=b'EXTH'+struct.pack('>LL',12+len(e),2)+e; exth+=b'\0'*(-len(exth)%4)
    hl=232; m=bytearray(16+hl); struct.pack_into('>HHLHHHH',m,0,comp,0,len(raw),len(recs),4096,enc,0); m[16:20]=b'MOBI'
    struct.pack_into('>LLLLL',m,20,hl,2,65001,1,8); full=title.encode(); struct.pack_into('>LL',m,84,16+hl+len(exth),len(full)); struct.pack_into('>L',m,108,0xffffffff); struct.pack_into('>L',m,128,0x40)
    r0=bytes(m)+exth+full+b'\0'*64; recs=[r0]+recs+[b'\xe9\x8e\r\n']
    n=len(recs); hd=bytearray(78); hd[0:4]=b'Test'; hd[60:68]=b'BOOKMOBI'; struct.pack_into('>H',hd,76,n); at=78+8*n+2; tab=b''
    for i,r in enumerate(recs): tab+=struct.pack('>LL',at,i); at+=len(r)
    return bytes(hd)+tab+b'\0\0'+b''.join(recs)
P=pdf('Inner Name',7,meta=False); open(F+'inner.pdf','wb').write(P)
open(F+'textbook.azw4','wb').write(azw4(P,'Campbell Test Biology','Jane Prof')); open(F+'packed.azw4','wb').write(azw4(pdf('Second',3),'Packed Replica','P. Q.',comp=2)); open(F+'disguised.azw','wb').write(azw4(pdf('Third',4),'Disguised Replica','R. S.'))
open(F+'locked.azw4','wb').write(azw4(P,'Locked','X',enc=2))
T=('Chapter 1\n\n'+(W*6+'\n\n')*20).encode()
open(F+'novel.txt.gz','wb').write(gzip.compress(T)); open(F+'mystery.gz','wb').write(b'\x1f\x8b\x08\x08\0\0\0\0\0\x03hidden.epub\0'+gzip.compress(epub('Hidden Name'),mtime=0)[10:]); open(F+'picture.png.gz','wb').write(gzip.compress(pic('red')))
open(F+'plain.epub','wb').write(epub('Plain One')); open(F+'plain.pdf','wb').write(pdf('Plain PDF')); open(F+'plain.txt','wb').write(T+b'More.')
comic=[(f'c/{i+1}.png',pic((40+i*20,60,120))) for i in range(8)]
zp('comic.zip',comic+[('c/credits.txt','scanned by me'),('c/notes.txt','hello')]); zp('comic.cbz',comic[:5])
zp('calibre.zip',[('Ann/One/One.epub',epub('Lib One')),('Ann/One/One.pdf',pdf('Lib One')),('Ann/One/One.azw4',azw4(pdf('dup',2),'dup','d')),('Ann/One/cover.jpg',pic('blue','JPEG')),('Ann/One/metadata.opf','<x/>'),('Bob/Two/Two.pdf',pdf('Lib Two')),('Bob/Two/cover.jpg',pic('red','JPEG')),('Cy/Three/Three.txt',T+b'3'),('README.txt','read me'),('__MACOSX/Ann/One/._One.epub','x'),('Cy/Four.azw4',azw4(pdf('four',4),'Lib Four','F')),('Cy/Five.cbz',zp(None,comic[:4])),('Cy/nested.zip',zp(None,[('a.epub',epub('Nested A')),('b.epub',epub('Nested B'))])),('Cy/bad.epub','nonsense')])
zp('gutenberg.zip',[('11-h/11-h.htm','<html><head><meta charset="iso-8859-1"><title>Caf\u00e9 Book</title></head><body><h1>Caf\u00e9</h1><p>'.encode('latin-1')+W.encode()*9+b'</p>'+b''.join(b'<img alt="" src="images/p%d.jpg"/><p>'%i+W.encode()*9+b'</p>' for i in range(5))+b'</body></html>')]+[(f'11-h/images/p{i}.jpg',pic((200,40*i,0),'JPEG')) for i in range(5)])
open(F+'really.zip','wb').write(epub('Really An Epub')); zp('nothing.zip',[('a.exe','x')]); zp('fakebackup.zip',[('backup.json','{}'),('books/a.epub',epub('A'))])
zp('novelcover.zip',[('n/story.txt',T+b'story'),('n/cover.jpg',pic('green','JPEG'))])
for n,m in (('shelf.tar','w'),('shelf2.tgz','w:gz'),('shelf3.tar.gz','w:gz')):
    t=tarfile.open(F+n,m,format=tarfile.USTAR_FORMAT)
    for k,v in ((n[:6]+'a.epub',epub('Tar A '+n)),('d/b.pdf',pdf('Tar B '+n))): i=tarfile.TarInfo(k); i.size=len(v); t.addfile(i,io.BytesIO(v))
    t.close()
# locked zip: set the flag bit by hand
d=bytearray(zp(None,[('x.epub',epub('X'))])); d[6]|=1; c=d.find(b'PK\x01\x02'); d[c+8]|=1; open(F+'secret.zip','wb').write(d)
open(F+'cut.zip','wb').write(open(F+'calibre.zip','rb').read()[:5000])
print(sorted(os.listdir(F)))
