import pickle,sys,numpy as np,sherpa_onnx as so,soundfile as sf; from scipy.signal import resample_poly
D='/home/claude/tts/sherpa-onnx-whisper-base.en/'; r=so.OfflineRecognizer.from_whisper(encoder=D+'base.en-encoder.int8.onnx',decoder=D+'base.en-decoder.int8.onnx',tokens=D+'base.en-tokens.txt',num_threads=2)
for i,(k,x) in enumerate(pickle.load(open('/home/claude/t/clips.pkl','rb'))):
    y=np.pad(resample_poly(x,2,3).astype('float32'),4000); st=r.create_stream(); st.accept_waveform(16000,y); r.decode_stream(st); print(k,'\n    heard:',st.result.text,f'({len(x)/24000:.1f}s peak {abs(x).max():.2f})'); sf.write(f'/tmp/clip{i}.wav',x,24000)
