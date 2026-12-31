import sys; sys.path.insert(0,'/home/claude/t'); from h2 import *; import base64,numpy as np,pickle,shutil,os,re
import sherpa_onnx as so; from scipy.signal import resample_poly
D='/home/claude/tts/sherpa-onnx-whisper-base.en/'; r=so.OfflineRecognizer.from_whisper(encoder=D+'base.en-encoder.int8.onnx',decoder=D+'base.en-decoder.int8.onnx',tokens=D+'base.en-tokens.txt',num_threads=2)
T=[t for t in open('/home/claude/tts/vo/s.txt').read().split('\n') if t][:14]; J=[dict(text=t,who=w,speed=s) for w in(0,1) for s in(.8,1,1.3,1.5,2) for t in T]
n=lambda s:re.findall(r"[a-z]+",re.sub("['’-]",'',s.lower()))
def wer(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p=d; d=[i]
        for j,y in enumerate(b,1): d.append(min(p[j]+1,d[-1]+1,p[j-1]+(x!=y)))
    return d[-1]
with app() as pg:
    u=pg.url.rsplit('/',1)[0]; html=open('/home/claude/tts/vo/spd.html').read(); pg.route('**/spd.html',lambda x:x.fulfill(body=html,content_type='text/html')); pg.goto(u+'/spd.html'); o=pg.evaluate("j=>go(j)",J)
if isinstance(o,str): print(o); sys.exit()
tot={}; keep=[]
for i,j in enumerate(J):
    x=np.concatenate([np.frombuffer(base64.b64decode(p['b']),'<f4') for p in o[str(i+1)]]); st=r.create_stream(); st.accept_waveform(16000,np.pad(resample_poly(x,2,3).astype('float32'),4000)); r.decode_stream(st); k=(j['who'],j['speed']); a=tot.setdefault(k,[0,0,0]); a[0]+=wer(n(j['text']),n(st.result.text)); a[1]+=len(n(j['text'])); a[2]+=len(x)/24000; keep.append((k,j['text'],x,st.result.text))
pickle.dump(keep,open('/tmp/spd.pkl','wb'))
for k,(e,w,s) in tot.items(): print(k,f'wrong {e/w*100:.1f}%  {w/s*60:.0f} words a minute')
