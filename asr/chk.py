import sherpa_onnx,soundfile as sf,sys,json,numpy as np
d='asr/sherpa-onnx-whisper-base.en/base.en-';r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt')
def rec(a,sr):s=r.create_stream();s.accept_waveform(sr,a.astype('float32'));r.decode_stream(s);return s.result.text
for f in sys.argv[1:]:
    a,sr=sf.read(f);a=a if a.ndim==1 else a.mean(1);print(f,'FULL:',rec(np.pad(a,(sr//4,sr//2)),sr))
    if 'voice' in f:
        for i,l in enumerate(json.load(open(f.split('/')[0]+'/timing.json'))['lines']):
            if l['words']:print('  ',i,' '.join(w['w'] for w in l['words']),'=>',rec(np.pad(a[int(l['s']*sr):int(l['e']*sr)],(sr//3,sr//2)),sr))
