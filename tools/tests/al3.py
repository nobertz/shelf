from al import *
import sys
for scene in sys.argv[1:]:
  with app() as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub'],scene)
    opn(pg,'dr-jekyll-and-mr-hyde.epub',1); print(ev("async()=>(await Aloud._load(1)).slice(0,2).map(k=>k.text)")); W(9000); print(scene,ev("in3d()"),{k:v for k,v in ev("Fireside.state()").items() if k in('spread','page','side','closed','turning')})
    ev("setChrome(true)"); ev("__opt.speed=1.2"); pg.click('[data-r=aloud]'); W(4500); chk('the sentence is lit on the paper',ev("document.querySelectorAll('#aloudmk .s').length")>0 and ev("document.querySelectorAll('#aloudmk .w').length")==1,ev("document.querySelector('#aloudmk').innerHTML.slice(0,200)")); pg.screenshot(path=f'r-{scene}1.png')
    ev("setChrome(false)"); ev("Object.assign(__opt,{speed:80,hop:12})"); p0=ev("R.cur"); seen=[]
    for i in range(260):
        W(400); q=ev("[R.cur,Aloud._().cur&&Aloud._().cur.p,Fireside.state().side,Fireside.state().turning,Aloud._().playing,__said.length]"); 
        if not seen or seen[-1][:2]!=q[:2]: seen.append(q)
        if q[0]>=p0+4: break
    print(seen); chk('it turns the leaves by itself',q[0]>=p0+4 and q[4]); ev("Object.assign(__opt,{speed:.5,hop:1})"); W(5000); chk('still lit',ev("document.querySelectorAll('#aloudmk .s').length")>0); pg.screenshot(path=f'r-{scene}2.png')
    s=[x['t'] for x in ev("__said")]; al=[x for p in range(1,8) for x in ev("async p=>(await Aloud._load(p)).map(k=>k.text)",p)] ; print(len(s)); chk('nothing skipped or said twice',len(set(s))==len(s),s[-4:])
    ev("closeReader()"); W(1500); chk('closed',not ev("speechSynthesis.speaking")); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
print(ok,'ok',bad)
