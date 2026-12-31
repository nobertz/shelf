import onnxruntime as o,numpy as np,re,soundfile as sf
N='/home/claude/tts/kitten-nano-en-v0_8-fp32/'
TOK={}
for l in open(N+'tokens.txt',encoding='utf8'):
    l=l.rstrip('\n'); s,i=l.rsplit(' ',1); TOK[s if s else ' ']=int(i)
V=np.fromfile(N+'voices.bin',dtype='float32').reshape(8,400,256); S=o.InferenceSession(N+'model.fp32.onnx')
def synth(ph,sid,speed,ref=None):
    ids=[TOK[c] for c in ph if c in TOK]; miss={c for c in ph if c not in TOK}
    if miss: print('missing',miss)
    x=np.array([[0]+ids+[10,0]],'int64'); w,d=S.run(None,{'input_ids':x,'style':V[sid][min(ref if ref is not None else len(ph),399)][None],'speed':np.array([speed],'float32')}); return w,d,x
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper
import espeakng_loader
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
B=EspeakBackend('en-us',preserve_punctuation=True,with_stress=True)
def esp(t):
    p=B.phonemize([t])[0].strip(); return ' '.join(re.findall(r"\w+|[^\w\s]",p))
def esp_raw(t): return B.phonemize([t])[0].strip()
