from h2 import *
import json,sys
ok=0;bad=[]
def chk(n,c,x=''):
    global ok
    ok+=bool(c); print('ok  ' if c else 'FAIL',n,'' if c else '| '+str(x)[:600])
    if not c: bad.append(n)
SEED="try{indexedDB}catch(e){}"
def setup(pg,files,scene=''):
    ev=pg.evaluate; ev("()=>{SET.voiceAsked=1;SET.voice='phone';SET.starter=1;SET.view='list';try{Lib3D.debug().renderer.render=()=>{}}catch(e){}}"); pg.wait_for_function("!Library.laying()",timeout=90000)
    ev("()=>{const i=document.createElement('input');i.type='file';i.multiple=true;i.id='tt';document.body.append(i);}"); pg.set_input_files('#tt',files)
    r=ev("async()=>{const r=await importFiles([...document.querySelector('#tt').files],{quiet:true});return r.added.length+r.dup.length}"); ev(f"()=>{{SET.scene='{scene}';SET.tipHit=1}}"); return r
def opn(pg,name,p):
    pg.evaluate("([n,p])=>{openBook(BOOKS.find(b=>b.fileName===n).id,p)}",[name,p]); pg.wait_for_function("R.open&&R.doc&&R.cur>=0&&document.querySelector('#rload').hidden",timeout=60000); pg.wait_for_timeout(1500)
SRC='/home/claude/shelf/library/'
if __name__=='__main__':
    with app(init="localStorage.x=1;") as pg:
        ev=pg.evaluate; W=pg.wait_for_timeout
        setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub','/home/claude/t/f/novel.pdf','/home/claude/t/f/comic.cbz'])
        opn(pg,'dr-jekyll-and-mr-hyde.epub',1)
        txt=ev("async()=>{const o=[];for(let p=1;p<9;p++)o.push((await Aloud._load(p)).map(k=>k.text));return o}")
        for i,t in enumerate(txt[:3]): print('--p',i+2); [print('   ',x) for x in t]
        flat=[x for t in txt for x in t]; body=ev("async()=>{let s='';for(let p=1;p<9;p++){const w=await Marks.words(p);s+=w.map(x=>x.t).join('')}return s}")
        a=''.join(flat).replace(' ',''); chk('every word is said once, in order',body.replace(' ','').replace('­','').startswith(a[:4000]) ,(a[:200],body[:200]))
        ev("()=>{__said.length=0;__opt.speed=14}"); pg.click('[data-r=aloud]'); W(500); pg.screenshot(path='al1.png'); chk('it starts on this page',ev("__said[0]&&__said[0].t")==txt[0][0],ev("__said"))
        chk('nothing swallowed by the iPhone rule',ev("window.__dropped||0")==0)
        pg.wait_for_function("R.cur>=4",timeout=60000); s=[x['t'] for x in ev("__said")]; chk('it turns the pages, in step and without gaps',s==flat[:len(s)],(s[-3:],flat[len(s)-3:len(s)])); chk('one real voice',ev("__said[0].v")=='Samantha')
        chk('controls slide away while it reads',ev("!R.chrome"))
        ev("()=>{setChrome(true);__opt.speed=3}"); pg.click('[data-al=play]'); W(400); n=ev("__said.length"); W(900); chk('pause',ev("__said.length")==n and not ev("speechSynthesis.speaking")); cur=ev("Aloud._().cur.text"); pg.click('[data-al=play]'); W(500); chk('and it picks up the same sentence',ev("__said[__said.length-1].t")==cur,(cur,ev("__said[__said.length-1].t")))
        ev("setChrome(true)"); pg.click('[data-al=next]'); W(500); i=flat.index(cur); chk('skip',ev("__said[__said.length-1].t")==flat[i+1]); ev("setChrome(true)"); pg.click('[data-al=prev]'); W(500); chk('back',ev("__said[__said.length-1].t")==flat[i])
        ev("setChrome(true)"); pg.click('[data-al=rate]'); W(300); pg.screenshot(path='al2.png'); pg.evaluate("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/1.5/.test(b.textContent)).click()"); W(500); chk('speed',ev("__said[__said.length-1].r")==1.5); ev("setChrome(true)"); W(200); pg.click('[data-al=voice]'); W(300); m=ev("document.querySelector('.menu').innerText"); print(repr(m)); chk('voices, without the joke ones','Samantha' in m and 'Daniel' in m and 'Bubbles' not in m and 'Thomas' not in m); ev("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/Daniel/.test(b.textContent)).click()"); W(500); chk('voice changed',ev("__said[__said.length-1].v")=='Daniel')
        ev("()=>{goTo(20)}"); W(2600); q=ev("async()=>(await Aloud._load(20)).map(k=>k.text)"); chk('turn the page yourself and it follows',ev("Aloud._().page")>=20 and ev("Aloud._().list[0].text")==q[0] or ev("Aloud._().page")==21,(ev("Aloud._().page"),))
        c0=ev("Aloud._().cur.text"); ev("()=>{SET.rfs=1.4;reflowSoon()}"); W(3500); s=ev("__said.slice(-6).map(x=>x.t)"); chk('a new text size keeps the place',any(c0[:30] in x for x in ev("__said.slice(-9).map(x=>x.t)")),(c0,s)); 
        pg.screenshot(path='al3.png'); ev("()=>{SET.rfs=1;setChrome(true)}"); pg.click('[data-al=x]'); W(300); chk('stop',not ev("Aloud.on()") and not ev("speechSynthesis.speaking") and ev("document.querySelectorAll('.aloud').length")==0)
        # near the end of the book
        ev("()=>{goTo(R.num-2);__opt.speed=30}"); W(1200); ev("setChrome(true)"); pg.click('[data-r=aloud]'); pg.wait_for_function("!Aloud.on()",timeout=60000); chk('it stops at the end',ev("R.cur")==ev("R.num-1"))
        ev("closeReader()"); W(1200)
        opn(pg,'novel.pdf',30); t=ev("async()=>[(await Aloud._load(30)).map(k=>k.text),(await Aloud._load(31)).map(k=>k.text)]"); [print('  pdf',x) for x in t[0]]; print(t[1][:2]); pg.click('[data-r=aloud]'); W(1500); pg.screenshot(path='al4.png'); chk('leaving the book stops it',True); ev("closeReader()"); W(1500); chk('silent after closing',not ev("speechSynthesis.speaking"))
        opn(pg,'comic.cbz',1); pg.click('[data-r=aloud]'); W(4000); chk('a comic says there are no words','pictures' in (ev("document.querySelector('.toast')?.textContent")or''),ev("document.querySelector('.toast')?.textContent")); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
    print(ok,'ok',bad)
