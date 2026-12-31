import sys; sys.path.insert(0,'/home/claude/t'); from h2 import *; import base64,numpy as np
S=["The door flew open, and there stood the Count.","“Welcome to my house,” he said.","“Come in freely.","Go safely; and leave something of the happiness you bring!”","Then, from far below in the valley, came the howling of many wolves.","His eyes gleamed.","“Listen to them, the children of the night.","What music they make!”"]
J=[dict(text=t,who=w,speed=1) for w in(0,1) for t in S]
with app() as pg:
    u=pg.url.rsplit('/',1)[0]; html=open('vo/spd.html').read(); pg.route('**/spd.html',lambda x:x.fulfill(body=html,content_type='text/html')); pg.goto(u+'/spd.html'); o=pg.evaluate("j=>go(j)",J)
import soundfile as sf
for w,f in((0,'light-1'),(1,'light-2')):
    L=[sum(p['s'] for p in o[str(w*8+i+1)])/24000 for i in range(8)]; x,s=sf.read(f'out/{f}.wav'); n=sum(len(t.split()) for t in S)
    e=np.abs(x)>.01; idx=np.flatnonzero(e); gaps=np.diff(idx)/s; g=gaps[gaps>.18]; print(f,'app talking',round(sum(L),1),'with gaps',round(sum(L)+7*.26,1),'| sample',round(len(x)/s,1),'silence in it',round(g.sum(),1),np.round(g,2),'words',n, 'app wpm',round(n/(sum(L)+7*.26)*60))
