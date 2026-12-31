import sys,http.server,threading,functools
from playwright.sync_api import sync_playwright
root=sys.argv[1]; F='/home/claude/t/f/'; new=len(sys.argv)<3; ok=0;bad=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root)); threading.Thread(target=srv.serve_forever,daemon=True).start()
def chk(n,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append(n)
    print('ok  ' if c else 'FAIL',n,'' if c else '| '+str(x)[:400])
with sync_playwright() as p:
    print('start',flush=True); b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-gl=angle','--use-angle=swiftshader','--no-sandbox'])
    cx=b.new_context(viewport={'width':390,'height':844},service_workers='block'); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); pg.wait_for_function('typeof importFiles==="function"&&typeof BOOKS!=="undefined"'); pg.wait_for_timeout(5000)
    pg.set_default_timeout(60000); pg.evaluate("()=>{SET.view='list';try{Lib3D.debug().renderer.render=()=>{}}catch(e){console.log(e)}}")
    pg.evaluate("()=>{const i=document.createElement('input');i.type='file';i.multiple=true;i.id='tt';document.body.append(i);}")
    def imp(*n):
        pg.set_input_files('#tt',[F+x for x in n])
        return pg.evaluate("""async()=>{const r=await importFiles([...document.querySelector('#tt').files],{quiet:true});const q=i=>{const b=book(i);return{t:b.title,a:b.author,f:b.fmt,p:b.pages,n:b.fileName,s:b.size,c:!!b.cover}};return{added:r.added.map(q),dup:r.dup.length,bad:r.bad,none:r.none}}""")
    T=lambda r:[x['t'] for x in r['added']]
    r=imp('plain.epub','plain.pdf','plain.txt','comic.cbz'); chk('ordinary files as before',len(r['added'])==4 and not r['bad'],r); print(r['added'])
    r=imp('comic.zip'); chk('a zip of pictures is still one comic',len(r['added'])==1 and r['added'][0]['p']==8 and r['added'][0]['f']=='cbz',r)
    r=imp('textbook.azw4'); a=(r['added'] or [{}])[0]; chk('azw4 opens as its PDF',a.get('f')=='pdf' and a.get('p')==7 and a.get('t')=='Campbell Test Biology' and a.get('a')=='Jane Prof' and a.get('n')=='textbook.pdf',r)
    r=pg.evaluate("""async()=>{const b=BOOKS.find(b=>b.fileName==='textbook.pdf');const f=await DB.get('files',b.id);return[f.blob.size,f.blob.type,b.size]}"""); import os; sz=os.path.getsize(F+'inner.pdf'); chk('the stored PDF is byte-for-byte as long',r==[sz,'application/pdf',sz],(r,sz))
    r=imp('inner.pdf'); chk('and is the same book as the bare PDF',r['dup']==1,r)
    r=imp('textbook.azw4'); chk('importing it again is a duplicate',r['dup']==1 and not r['added'],r)
    r=imp('packed.azw4','disguised.azw'); chk('compressed, and named .azw',T(r)==['Packed Replica','Disguised Replica'] and [x['p'] for x in r['added']]==[3,4],r)
    r=imp('locked.azw4'); chk('copy-protected azw4 says so',len(r['bad'])==1 and r['bad'][0]['drm'],r)
    r=imp('novel.txt.gz'); chk('txt.gz',len(r['added'])==1 and r['added'][0]['f']=='txt' and r['added'][0]['n']=='novel.txt',r)
    r=imp('mystery.gz'); chk('gz named inside',T(r)==['Hidden Name'],r)
    r=imp('picture.png.gz'); chk('gz of something else is refused',len(r['bad'])==1 and not r['added'],r)
    r=imp('calibre.zip'); chk('zip of books',sorted(T(r))==sorted(['Lib One','Lib Two','Three','Lib Four','Five','Nested A','Nested B']) and [x['name'] for x in r['bad']]==['bad.epub'],(T(r),r['bad']))
    chk('one copy per book, epub first',[x['f'] for x in r['added'] if x['t']=='Lib One']==['epub'],r)
    r=imp('gutenberg.zip'); chk('web page with pictures',len(r['added'])==1 and r['added'][0]['f']=='html' and r['added'][0]['t']=='Café Book',r)
    r=pg.evaluate("""async()=>{const b=BOOKS.find(b=>b.fmt==='html');const f=await DB.get('files',b.id);const d=await Books.open(await f.blob.arrayBuffer(),'html',{name:b.fileName});return d.model.images.size}"""); chk('its five pictures come too',r==5,r)
    r=imp('really.zip'); chk('an epub saved as .zip',T(r)==['Really An Epub'] and r['added'][0]['f']=='epub',r)
    r=imp('novelcover.zip'); chk('a story with a cover beside it',len(r['added'])==1 and r['added'][0]['f']=='txt',r)
    for n in('shelf.tar','shelf2.tgz','shelf3.tar.gz'): r=imp(n); chk(n,len(r['added'])==2,r)
    r=imp('secret.zip'); chk('password',r['bad'] and r['bad'][0]['pass'],r)
    r=imp('fakebackup.zip'); chk('backup',r['bad'] and r['bad'][0]['backup'],r)
    r=imp('nothing.zip'); chk('nothing readable',len(r['bad'])==1,r)
    r=imp('cut.zip'); chk('damaged zip',len(r['bad'])==1 and not r['added'],r)
    # as a person: the picker, the messages, and opening the AZW4
    n0=pg.evaluate('BOOKS.length'); pg.evaluate("SET.scene='';SET.tipHit=1;void 0")
    with pg.expect_file_chooser() as fc: pg.evaluate('()=>{doImport()}')
    fc.value.set_files([F+'secret.zip']); pg.wait_for_timeout(900); t=pg.evaluate("[...document.querySelectorAll('.toast')].map(t=>t.textContent).join('|')"); chk('the message for a locked zip','locked with a password' in t,t)
    pg.wait_for_timeout(2500)
    pg.evaluate("()=>{openBook(BOOKS.find(b=>b.fileName==='textbook.pdf').id,2)}"); pg.wait_for_function("R.open&&R.doc&&R.cur>=0&&document.querySelector('#rload').hidden",timeout=60000); pg.wait_for_timeout(1500)
    chk('the AZW4 opens and reads',pg.evaluate('R.num')==7,pg.evaluate('R.num')); pg.screenshot(path='/home/claude/t/azw4.png')
    pg.evaluate('closeReader()'); pg.wait_for_timeout(800)
    r=pg.evaluate("""async()=>{const out=[];for(const b of [...BOOKS]){try{const f=await DB.get('files',b.id);const d=await openDocument(await f.blob.arrayBuffer(),bookFmt(b),readOpts(b));if(d.numPages!==b.pages)out.push(b.title);}catch(e){out.push(b.title+e)}}return[BOOKS.length,out]}"""); chk('every stored book opens again',not r[1],r)
    pg.evaluate("goTab('library')"); pg.wait_for_timeout(1500); pg.screenshot(path='/home/claude/t/list.png')
    chk('no page errors',not errs,errs); b.close()
print(ok,'ok,',len(bad),'failed',bad)
