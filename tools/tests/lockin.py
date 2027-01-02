from lk import *
ok=0;bad=[]
def chk(n,c,x=''):
    global ok
    ok+=bool(c); print('ok  ' if c else 'FAIL',n,'' if c else '| '+str(x)[:500],flush=True)
    if not c: bad.append(n)
DRAG="""async([x0,y0,x1,y1,n,hold,ms])=>{const c=document.querySelector('canvas.fside'),e=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{pointerId:7,clientX:x,clientY:y,bubbles:true,isPrimary:true,pointerType:'touch'}));const spin=t=>{const a=Date.now();while(Date.now()-a<t);};e('pointerdown',x0,y0);if(hold)await new Promise(r=>setTimeout(r,hold));else spin(12);for(let i=1;i<=n;i++){e('pointermove',x0+(x1-x0)*i/n,y0+(y1-y0)*i/n);spin(ms||12);}e('pointerup',x1,y1);}"""
with app(init="const _n=navigator;try{Object.defineProperty(_n,'wakeLock',{value:{request:async()=>{window.__wl=(window.__wl||0)+1;const o={release:async()=>{window.__wl--;},addEventListener(){}};return o;}}})}catch(e){}") as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub']); ev("()=>{const r=Lib3D.debug().renderer;r.render=r.__r}")
    run=lambda: pg.wait_for_function("LockIn._()&&LockIn._().run",timeout=90000); out=lambda: pg.wait_for_function("!LockIn.on",timeout=90000)
    opn(pg,'dr-jekyll-and-mr-hyde.epub',7); ev("closeReader()"); W(2000); ev("goTab('home')"); W(4000); pg.screenshot(path='h0.png')
    chk('the button is on Home',ev("document.querySelector('.hlock').innerText.replace(/\\s+/g,' ')")=='Lock In 5 min',ev("document.querySelector('.hlock')?.innerText"))
    pg.click('.hlock'); W(900); pg.screenshot(path='h1.png'); pg.wait_for_function("Fireside.state()&&Fireside.state().transit",timeout=90000); W(500); pg.screenshot(path='h2.png'); run(); W(500); pg.screenshot(path='h3.png')
    chk('from Home, straight into space on your page',ev("[SET.scene,Fireside.state().env,R.cur,!!document.querySelector('.lkshot')]")==['space','space',7,False],ev("[SET.scene,Fireside.state().env,R.cur]"))
    chk('screen kept awake',ev("window.__wl")==1,ev("window.__wl")); chk('sound is the space one',ev("[Hearth.on,Hearth.snd.kind,Hearth.snd.fire&&Hearth.snd.fire.kind]")==[True,'space','space'],ev("[Hearth.on,Hearth.snd.kind,Hearth.snd.fire&&Hearth.snd.fire.kind]"))
    ev("saveSettings()"); W(200); chk('a closed app would not reopen in space',ev("async()=>(await DB.get('kv','settings')).v.scene")=='')
    # no tearing
    ev("setChrome(false)"); pg.evaluate(DRAG,[200,400,205,700,10,700,20]); W(600); chk('holding and pulling tears nothing',ev("!Fireside.state().rip&&!Object.keys(R.book.damage?.torn||{}).length"))
    ev("Fireside.setView(1)"); W(1500)
    # turning
    p=ev("R.cur"); pg.mouse.click(370,450); W(3000); chk('tap the edge: next page',ev("R.cur")==p+1,(p,ev("R.cur")))
    # the menu
    ev("setChrome(true)"); pg.click('#lkpill'); W(600); pg.screenshot(path='m1.png'); pg.click('[data-lt="10"]'); chk('ten minutes, keeping what has passed',ev("[LockIn._().min,LockIn._().ms>0,SET.lockMin]")==[10,True,10]); chk('the pill says so',ev("document.querySelector('#lkpill').innerText.trim()")=='10 min left',ev("document.querySelector('#lkpill').innerText"))
    pg.click('[data-ls="noise"]'); W(300); chk('white noise',ev("Hearth.snd.fire.kind")=='noise'); pg.click('[data-ls="off"]'); W(300); chk('off is silent',ev("[Hearth.snd.fire,Hearth.snd.on]")==[None,False]); pg.click('[data-ls="space"]'); W(300); chk('and back',ev("Hearth.snd.fire.kind")=='space')
    pg.click('[data-ll]'); W(1200); ev("closeOverlays()"); W(1500); L=ev("Fireside.state().line"); pg.screenshot(path='f1.png'); chk('the focus line starts at the top lines',L and L<.25,L)
    ev("setChrome(false)"); pg.evaluate(DRAG,[200,300,203,420,10,0,14]); W(1500); L2=ev("Fireside.state().line"); pg.screenshot(path='f2.png'); chk('a finger moves it down',L2>L+.1 and L2<L+.35,(L,L2)); chk('the page did not slide',abs(ev("Fireside.state().pan.y"))<.001)
    pg.mouse.click(370,450); W(3000); chk('a new page starts at its top again',ev("Fireside.state().line")<.25,ev("Fireside.state().line")); pg.screenshot(path='f3.png')
    ev("Fireside.line({y:.9})"); W(900); chk('it stays on real lines',.7<ev("Fireside.state().line")<=.95,ev("Fireside.state().line"))
    ev("async()=>{const w=await Marks.words(R.cur);LockIn.at(w[Math.floor(w.length/2)])}"); W(900); chk('it follows a voice',.3<ev("Fireside.state().line")<.7,ev("Fireside.state().line"))
    ev("setChrome(true)"); pg.click('[data-r=lkline]'); W(900); chk('and off again',ev("Fireside.state().line") is None and not ev("SET.lockLine"))
    # throwing, with a finger
    ev("setChrome(false);Fireside.setView(0)"); W(2500); pg.evaluate(DRAG,[260,420,300,200,8,0,10]); W(200); chk('a flick throws it into the void',ev("Fireside.state().boom"),ev("Fireside.state()")); p=ev("R.cur"); dm=ev("JSON.stringify(R.book.damage||{})")
    pg.wait_for_function("!Fireside.state().boom",timeout=90000); W(300); pg.screenshot(path='w1.png'); chk('it comes back, open, same page, unhurt',ev("[R.cur,Fireside.state().closed,Fireside.state().cover>3.1]")==[p,False,True] and ev("JSON.stringify(R.book.damage||{})")==dm)
    pg.evaluate(DRAG,[260,420,262,380,8,0,30]); W(900); chk('a gentle nudge does not',not ev("Fireside.state().boom"))
    ev("Fireside._close()"); W(3000); chk('it can be shut',ev("Fireside.state().closed")); pg.evaluate(DRAG,[195,420,160,200,8,0,10]); W(200); chk('and thrown shut',ev("Fireside.state().boom")); pg.wait_for_function("!Fireside.state().boom",timeout=90000); W(300); chk('still shut when it lands',ev("Fireside.state().closed")); ev("Fireside._open()"); W(3000)
    # the clock
    ev("Object.defineProperty(document,'hidden',{value:true,configurable:true})"); a=ev("LockIn._().ms"); W(1500); b=ev("LockIn._().ms"); ev("delete document.hidden"); chk('the clock waits while the app is away',abs(a-b)<400,(a,b))
    ev("Fireside.setView(1);setChrome(false);LockIn._skip(9.95*60e3)"); W(5000); pg.screenshot(path='t1.png'); chk("time's up: a word, and you stay",ev("[LockIn._().over,document.querySelector('#lkcard').hidden,document.querySelector('#lkcard').innerText.includes('10 minutes done'),Fireside.state().env]")==[True,False,True,'space'],ev("document.querySelector('#lkcard').innerText"))
    pg.click('[data-r=lkkeep]'); W(400); chk('keep going: no more ring, still there',ev("[document.querySelector('#lkcard').hidden,Fireside.state().ring,LockIn.on]")==[True,None,True],ev("Fireside.state().ring"))
    ev("setChrome(true)"); pg.screenshot(path='t2.png'); pg.click('#lkpill'); W(600); pg.click('[data-lt="5"]'); W(200); chk('another five starts over',ev("LockIn._().ms<2000&&!LockIn._().over")); ev("closeOverlays()")
    # leaving to the plain page
    ev("setChrome(true)"); p=ev("R.cur"); pg.click('[data-r=unlock]'); pg.wait_for_function("Fireside.state().transit",timeout=60000); W(1200); pg.screenshot(path='l1.png'); out(); W(2500); pg.screenshot(path='l2.png')
    chk('out to the plain page you came from',ev("[SET.scene,Fireside.active(),R.cur,document.querySelector('#reader').classList.contains('scene'),document.querySelector('#reader').classList.contains('space')]")==['',False,p,False,False],ev("[SET.scene,Fireside.active(),R.cur,document.querySelector('#reader').className]")); chk('quiet, and the screen may sleep',ev("[Hearth.on,window.__wl]")==[False,0],ev("[Hearth.on,window.__wl]")); chk('the page is drawn',ev("!!R.pgs[R.cur].querySelector('canvas')&&R.rendered.size>0"))
    # skipping, and closing the book from inside
    pg.keyboard.press('Shift'); ev("LockIn.start()"); pg.wait_for_function("Fireside.state().transit",timeout=60000); W(2500); pg.mouse.click(200,300); W(1200); chk('a tap skips the change',ev("!Fireside.state().transit&&LockIn._().run")); W(300); ev("Hearth.snd.chime()"); ev("closeReader()"); W(2500); chk('closing the book from inside leaves nothing behind',ev("[LockIn.on,SET.scene,R.open,window.__wl]")==[False,'',False,0],ev("[LockIn.on,SET.scene,R.open,window.__wl]"))
    # a hurt copy, from a room
    ev("async()=>{const b=BOOKS.find(b=>/jekyll/.test(b.fileName));const d=dmgOf(b);d.burn=.35;d.crinkle=.5;for(const q of [9,10])d.torn[q]={fate:'torn',leaf:[9,10],at:1};b.coverDmg=null;await saveBook(b);SET.scene='rain'}"); opn(pg,'dr-jekyll-and-mr-hyde.epub',8); W(3000); pg.screenshot(path='d0.png'); ev("LockIn.start()"); run(); W(3000); pg.screenshot(path='d1.png')
    s=ev("Fireside.state()"); chk('in space it is whole and clean',s['burn']==0 and s['crinkle']==0,(s['burn'],s['crinkle'])); chk('same page',ev("R.cur")==8,ev("R.cur")); n=[]
    for i in range(3): pg.mouse.click(370,450); W(3500); n.append(ev("R.cur"))
    chk('the torn pages can be read',n==[9,10,11],n); ev("LockIn.leave()"); out(); W(3500); s=ev("Fireside.state()"); pg.screenshot(path='d2.png'); chk('and the damage is back outside',s['env']=='rain' and s['burn']==.35 and s['crinkle']==.5,(s['env'],s['burn'],s['crinkle'])); chk('nothing was lost from the record',ev("Object.keys(R.book.damage.torn).length")==2)
    # a new text size while inside
    ev("LockIn.start()"); run(); ev("()=>{SET.rfs=1.25;reflowSoon()}"); W(5000); chk('a new text size works in there',ev("[Fireside.state().env,Fireside.active(),LockIn.on,SET.scene]")==['space',True,True,'space'],ev("[Fireside.state().env,LockIn.on]")); W(800); chk('and the ring carries on',(ev("Fireside.state().ring")or 0)>0); pg.screenshot(path='r1.png')
    ev("LockIn.leave()"); out(); W(1500); chk('back in the garden',ev("[Fireside.state().env,Hearth.snd.kind]")==['rain','rain'],ev("[Fireside.state().env,Hearth.snd.kind]")); ev("()=>{SET.rfs=1}"); ev("closeReader()"); W(2000)
    chk('no page errors',not [e for e in pg.errs if not e.startswith('C:')],[e for e in pg.errs if not e.startswith('C:')]); print([e for e in pg.errs if 'GPU' not in e and '404' not in e][1:6])
print(ok,'ok',bad)
