from al import *
with app(init="localStorage.x=1;"+SKIP) as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub'],'fire'); ev("()=>{SET.voiceAsked=1;SET.voice='light:0'}"); opn(pg,'dr-jekyll-and-mr-hyde.epub',1); W(4000); pg.click('[data-r=aloud]'); pg.wait_for_function("Aloud._().word>=0",timeout=90000)
    print(ev("""async()=>{let n=0,lit=0,wait=0,off=0;const t0=performance.now();while(performance.now()-t0<30000){await new Promise(r=>setTimeout(r,100));const s=Aloud._();n++;if(s.waiting)wait++;if(s.word>=0&&!s.waiting){const l=document.querySelectorAll('#aloudmk .w').length;l?lit++:off++;}}return{n,lit,off,wait,slow:Light.slow}}"""))
