from al import *
import glob,time
BK=['dracula','treasure-island','the-call-of-the-wild','frankenstein','the-great-gatsby','moby-dick','the-hound-of-the-baskervilles','the-jungle-book','the-lost-world','alices-adventures-in-wonderland','dr-jekyll-and-mr-hyde','the-wind-in-the-willows']
with app(scale=2) as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; pg.wait_for_function("!Library.laying()"); ev("()=>{SET.starter=1;window.__r=Lib3D.debug().renderer.render;Lib3D.debug().renderer.render=()=>{}}")
    ev("()=>{const i=document.createElement('input');i.type='file';i.multiple=true;i.id='tt';document.body.append(i);}"); pg.set_input_files('#tt',[SRC+b+'.epub' for b in BK]); ev("async()=>{await importFiles([...document.querySelector('#tt').files],{quiet:true})}")
    ev("async()=>{let k=0;for(const b of BOOKS){if(k<3){b.progress=[.32,.68,.1][k];b.lastOpenedAt=Date.now()-k*1e6;b.lastPage=40}k++;await DB.put('books',b)}await reloadBooks();Lib3D.debug().renderer.render=window.__r;goTab('library')}"); W(9000); pg.screenshot(path='g2/shelf.png'); print('shelf',flush=True)
    ev("()=>takeOut(BOOKS.find(b=>b.fileName.startsWith('dracula')).id)"); W(9000); pg.screenshot(path='g2/book.png'); print('book',flush=True)
    ev("()=>pickScene(BOOKS.find(b=>b.fileName.startsWith('dracula')).id)"); W(1500); pg.screenshot(path='g2/scenes.png'); ev("()=>{closePicker();putBack(true)}"); W(1500)
    ev("goTab('home')"); W(7000); pg.screenshot(path='g2/home.png'); print('home',flush=True)
    ev("goTab('repair')"); W(8000); pg.screenshot(path='g2/service.png'); ev("Library.open()"); W(2500); pg.screenshot(path='g2/free.png'); ev("closeOverlays()"); print('service',flush=True)
    ev("goTab('hoops')"); W(8000); pg.screenshot(path='g2/hoops.png'); print('hoops',flush=True)
    ev("()=>{SET.scene='';SET.tipHit=1}"); opn(pg,'dracula.epub',9); ev("setChrome(true)"); W(300); pg.screenshot(path='g2/reader.png'); pg.click('[data-r=aa]'); W(600); pg.screenshot(path='g2/aa.png'); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:4])
