import onnx,numpy as np,gzip
from onnx import numpy_helper as nh,helper as h,TensorProto as T
m=onnx.load('kitten-nano-en-v0_8-fp32/model.fp32.onnx'); g=m.graph; new=[];casts=[];n=0;k=0
for t in g.initializer:
    if t.data_type==T.FLOAT and np.prod(t.dims)>=256:
        a=nh.to_array(t); b=a.astype('float16'); assert np.isfinite(b).all(); u=nh.from_array(b,t.name+'__h'); new.append(u); casts.append(h.make_node('Cast',[t.name+'__h'],[t.name],to=T.FLOAT,name='c_'+t.name)); n+=a.size
    else: new.append(t);k+=1
C=0
for nd in g.node:
    if nd.op_type=='Constant':
        for a in nd.attribute:
            if a.name=='value' and a.t.data_type==T.FLOAT and np.prod(a.t.dims)>=256: C+=1
del g.initializer[:]; g.initializer.extend(new); nodes=list(g.node); del g.node[:]; g.node.extend(casts+nodes)
onnx.save(m,'vo/voice.onnx'); print(len(casts),n,k,'bigconst',C)
V=np.fromfile('kitten-nano-en-v0_8-fp32/voices.bin',dtype='float32').reshape(8,400,256); V[[1,2]].astype('float32').tofile('vo/styles.bin')
import os; print(os.path.getsize('vo/voice.onnx')/1e6, len(gzip.compress(open('vo/voice.onnx','rb').read(),6))/1e6, os.path.getsize('vo/styles.bin')/1e6, [i.name+str(i.type.tensor_type.elem_type) for i in g.input])
import kt,onnxruntime as o; S2=o.InferenceSession('vo/voice.onnx'); ph=open('vo/o.txt',encoding='utf8').read().split('\n')[0]
ids=np.array([[0]+[kt.TOK[c] for c in ph if c in kt.TOK]+[10,0]],'int64')
for s in(1,2):
    f={'input_ids':ids,'style':V[s][min(len(ph),399)][None],'speed':np.array([1.],'float32')}; a,d=kt.S.run(None,f); b,e=S2.run(None,f); print(a.shape,b.shape,(d==e).all(), np.corrcoef(a.ravel()[:b.size],b.ravel()[:a.size])[0,1], 'speech/dur',a.size, d.sum()*600)
