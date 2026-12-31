import sys,random,re,subprocess,zipfile,glob,html,numpy as np
sys.path.insert(0,'/home/claude/tts'); import os; os.chdir('/home/claude/tts')
import kt,sherpa_onnx as so
from scipy.signal import resample_poly
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 1); S=[]
for f in random.sample(sorted(glob.glob('/home/claude/shelf/library/*.epub')),45):
    z=zipfile.ZipFile(f); ns=[n for n in z.namelist() if re.search(r'\.x?html?$',n)]; 
    c=[]
    for n in random.sample(ns,min(3,len(ns))):
        t=z.read(n).decode('utf8','ignore'); ps=[re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',p))).strip() for p in re.findall(r'<p[^>]*>(.*?)</p>',t,re.S)]
        for p in ps: c+= [s for s in re.split(r'(?<=[.!?][”’"]) |(?<=[^r.][.!?]) ',p) if 50<len(s)<170]
    if c: S+=random.sample(c,min(1,len(c)))
open('vo/s.txt','w').write('\n'.join(S)); subprocess.run(['node','tn.mjs','o.txt'],cwd='vo',stdin=open('vo/s.txt'),check=True)
O=open('vo/o.txt').read().split('\n'); D='sherpa-onnx-whisper-base.en/'; r=so.OfflineRecognizer.from_whisper(encoder=D+'base.en-encoder.int8.onnx',decoder=D+'base.en-decoder.int8.onnx',tokens=D+'base.en-tokens.txt',num_threads=2)
n=lambda s:re.findall(r"[a-z]+",re.sub("['’-]",'',s.lower()))
def wer(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p=d; d=[i]
        for j,y in enumerate(b,1): d.append(min(p[j]+1,d[-1]+1,p[j-1]+(x!=y)))
    return d[-1]
tot={}
for s,o in zip(S,O):
    row=[]
    for nm,ph in(('esp',kt.esp_raw(s)),('mine',o)):
        for sid,sp in((1,1.16),(2,.96)):
            w,d,_=kt.synth(ph,sid,sp); x=resample_poly(w.squeeze(),2,3).astype('float32'); st=r.create_stream(); st.accept_waveform(16000,x); r.decode_stream(st); h=st.result.text; e=wer(n(s),n(h)); tot[nm,sid]=tot.get((nm,sid),0)+e; row.append((nm,sid,e,h))
    if row[2][2]+row[3][2]>row[0][2]+row[1][2]: print(s,'\n  E',kt.esp_raw(s),'\n  M',o,'\n   ',row[2][3],'|',row[3][3])
N=sum(len(n(s)) for s in S); print({k:round(v/N*100,1) for k,v in tot.items()},N)
