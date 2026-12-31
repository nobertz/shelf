from al import *
import time,base64,numpy as np
ok=0
if __name__=='__main__':
    with app(init="localStorage.x=1;") as pg:
        ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub']); ev("()=>{delete SET.voiceAsked;delete SET.voice}")
        opn(pg,'dr-jekyll-and-mr-hyde.epub',1)
        pg.click('[data-r=aloud]'); W(500); chk('asks first',ev("document.querySelector('.dlg')?.innerText||''").count('32 MB')==1); pg.screenshot(path='v1.png'); t0=time.time(); pg.click('.dlg .bb button.b'); W(250); pg.screenshot(path='v2.png'); print(ev("document.querySelector('.toast')?.textContent"))
        pg.wait_for_function("Aloud._().word>=0",timeout=60000); print('first word after',round(time.time()-t0,1),'s, download and all'); pg.screenshot(path='v3.png'); print(ev("Aloud._().cur.text"),ev("Aloud._().who"),pg.errs[:3])
        log=ev("""async()=>{const o=[];const t0=performance.now();let a='',wait=0;while(performance.now()-t0<45000){const s=Aloud._(),k=s.cur;if(s.waiting)wait+=30;const x=k?k.text.slice(0,30)+'|'+s.word:'';if(x!==a){a=x;o.push([Math.round(performance.now()-t0),s.at,s.page,s.word,k&&k.ws.length,R.cur])}await new Promise(r=>setTimeout(r,30))}return{o,wait}}"""); print('waited',log['wait'],'ms; slow',ev("Light.slow"),'raw',ev("Light._().slow")); o=log['o']; print(o[:12],o[-3:])
        steps=[b[3]-a[3] for a,b in zip(o,o[1:]) if a[1:3]==b[1:3]]; chk('every word lights up in turn',sum(x==1 for x in steps)/len(steps)>.9,steps)
        print('sentences',len({(x[1],x[2]) for x in o}),'pages',{x[2] for x in o},{x[5] for x in o})
        ev("setChrome(true)"); pg.click('[data-al=play]'); W(300); chk('pause is quiet',ev("!Light._().cur&&Light._().ctx.state!=='running'"),ev("Light._().ctx.state")); pg.click('[data-al=play]'); t=time.time(); pg.wait_for_function("Aloud._().word>=0"); print('resume',round(time.time()-t,2)); chk('plays again',ev("Light._().ctx.state")=='running')
        for b in('next','next','prev'): ev("setChrome(true)"); pg.click(f'[data-al={b}]'); t=time.time(); pg.wait_for_function("Aloud._().word>=0"); print(b,round(time.time()-t,2))
        ev("setChrome(true)"); pg.click('[data-al=voice]'); W(300); print(repr(ev("document.querySelector('.menu').innerText"))); pg.screenshot(path='v4.png'); ev("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/Bruno/.test(b.textContent)).click()"); W(200); t=time.time(); pg.wait_for_function("Aloud._().word>=0"); print('Bruno',ev("Aloud._().who"),round(time.time()-t,2))
        ev("setChrome(true)"); W(200); pg.click('[data-al=rate]'); W(300); ev("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/1.5/.test(b.textContent)).click()"); W(300); pg.wait_for_function("Aloud._().word>=0"); W(6000)
        c=ev("""()=>[...Light._().clips].filter(x=>x[1].done).map(([k,c])=>[k,c.parts.map(p=>{const u=new Uint8Array(p.pcm.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)})])"""); import pickle; pickle.dump([(k,np.concatenate([np.frombuffer(base64.b64decode(x),'<f4') for x in p])) for k,p in c],open('clips.pkl','wb')); print('clips',len(c))
        ev("goTo(12)"); W(3500); chk('turning the page yourself moves it',ev("Aloud._().page")==12,ev("Aloud._().page")); ev("setChrome(true)"); ev("()=>[1].forEach(()=>document.querySelector('[data-al=voice]').click())"); W(300); ev("()=>[...document.querySelectorAll('.menu .mi')].find(b=>/Samantha/.test(b.textContent)).click()"); W(900); chk('phone voice still works',ev("__said.length")>0 and ev("Aloud._().who")==-1,ev("__said"))
        ev("setChrome(true)"); pg.click('[data-al=x]'); W(300); chk('stop',not ev("Aloud.on()")); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
    print('bad',bad)
