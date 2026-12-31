from al import *
import re
with app(init=SKIP) as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; pg.wait_for_function("SET.starter===1&&BOOKS.length===3"); W(1500)
    # a backup from a full library comes back onto a new shelf, settings too
    r=ev("""async()=>{const d={app:'shelf',v:2,books:[],collections:[],annots:[],sessions:[],settings:{rfs:1.4,goalMin:25}};await Backup.restore(new File([JSON.stringify(d)],'b.json'));return[SET.rfs,SET.goalMin,BOOKS.length]}"""); chk('a backup still counts this as a new shelf',r==[1.4,25,3],r); ev("SET.rfs=1")
    # check out by hand
    ev("goTab('repair')"); W(2000); pg.click('[data-rp=free]'); pg.wait_for_selector('[data-lb=guide]'); W(500)
    pg.fill('#lq','wells war'); W(200); chk('search',ev("[...document.querySelectorAll('.lgrid [data-lb]')].map(b=>b.dataset.lb)")==['the-war-of-the-worlds'] or 'the-war-of-the-worlds' in ev("[...document.querySelectorAll('.lgrid [data-lb]')].map(b=>b.dataset.lb)"),ev("[...document.querySelectorAll('.lgrid [data-lb]')].map(b=>b.dataset.lb)"))
    pg.fill('#lq','bronte'); W(200); chk('accents don’t matter',len(ev("[...document.querySelectorAll('.lgrid [data-lb]')]"))==2); pg.screenshot(path='q1.png'); pg.fill('#lq','zzz'); W(150); chk('nothing found says so','New Book' in ev("document.querySelector('#lr').innerText")); pg.fill('#lq',''); W(300)
    pg.click('[data-lb=the-time-machine]'); W(500); pg.click('[data-go]'); pg.wait_for_function("BOOKS.some(b=>b.lib==='the-time-machine')",timeout=60000); said=set()
    for i in range(60):
        W(300); said.add(ev("document.querySelector('#rpTxt')?.textContent||''")); 
        if ev("!Repair.busy()"): break
    chk('Cornelius fetches it',any('Time Machine' in x for x in said),said); print(max(said,key=len)); chk('only one copy downloaded',ev("BOOKS.length")==4)
    W(800); pg.click('[data-rp=free]'); pg.wait_for_selector('[data-lb=the-time-machine]'); W(400); chk('ticked in the catalogue',ev("!!document.querySelector('[data-lb=the-time-machine] .lc i')")); pg.click('[data-lb=the-time-machine]'); W(400); chk('and can be read from there',ev("document.querySelector('[data-go]').textContent")=='Read It'); ev("closeOverlays()")
    # no internet
    pg.context.set_offline(True); pg.route('**/library/*.epub',lambda r:r.abort()); r=ev("async()=>{const c=await Library.list();const x=c.find(x=>x.id==='flatland');return (await importFiles([Library.file(x)],{quiet:true})).bad}"); chk('offline says so',r and r[0]['offline'],r); pg.context.set_offline(False); pg.unroute('**/library/*.epub')
    # the guide
    ev("goTab('library')"); W(1500); ev("()=>libMoreMenu(document.querySelector('[data-a=libmore]'))"); W(300); pg.screenshot(path='q2.png'); ev("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/How It All/.test(b.textContent)).click()"); W(1800); chk('the guide comes off the shelf',ev("upId&&book(upId).lib")=='guide'); ev("putBack(true)"); W(500)
    gid=ev("BOOKS.find(b=>b.lib==='guide').id"); ev("i=>{removeBooks([i])}",gid); W(600); ev("()=>{const y=[...document.querySelectorAll('.dlg button')].find(b=>/Remove/.test(b.textContent));y&&y.click()}"); W(900); n=ev("BOOKS.filter(b=>b.lib==='guide').length"); ev("Library.guide()"); pg.wait_for_function("BOOKS.some(b=>b.lib==='guide'&&b.hasFile)"); chk('and comes back if you removed it',n==0,n)
    ev("()=>{SET.scene='fire';SET.tipHit=1}"); ev("()=>{openBook(BOOKS.find(b=>b.lib==='guide').id,1)}"); pg.wait_for_function("R.open&&R.doc&&document.querySelector('#rload').hidden",timeout=60000); W(3500); snap(pg,'q3.png'); print(ev("async()=>(await Aloud._load(1)).map(k=>k.text)")); chk('the guide has contents',len(ev("async()=>await R.doc.getOutline()"))==17); ev("closeReader()"); W(1500)
    chk('no page errors',not [e for e in pg.errs if '404' not in e and 'ERR_' not in e and 'offline' not in e],pg.errs[:6])
with app(w=320,h=568,init=SKIP) as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; pg.wait_for_function("SET.starter===1&&BOOKS.length===3"); ev("SET.scene=''"); ev("()=>{openBook(BOOKS.find(b=>/jekyll/.test(b.lib)).id,1)}"); pg.wait_for_function("R.open&&R.doc&&document.querySelector('#rload').hidden",timeout=60000); W(600); ev("setChrome(true)"); pg.click('[data-r=aloud]'); W(500); pg.screenshot(path='q4.png'); r=ev("[...document.querySelectorAll('.rtop .pill,#aloudbar')].map(e=>{const r=e.getBoundingClientRect();return[r.left,r.right]})"); chk('fits a small phone',all(a>=0 and b<=320 for a,b in r) and r[0][1]<=r[1][0],r)
print(ok,'ok',bad)
