"""MAIN NARRATOR. Free, offline, no tokens: Supertonic 3, voice 7. Writes <D>voice.wav (48 kHz) and <D>timing.json.
from voice import narrate;  T,d = narrate(D, [("line text", extra_pause_after), (None, hold_seconds), ...])
Options per call: sid (0-4 women, 5-9 men), speed, takes, gap (seconds between lines), pause (longest pause inside a line), tail.
A line can carry <laugh>, <breath> or <sigh>. They are performed, never shown in captions.
Needs the models below. They download themselves from GitHub the first time."""
import json,os,re,subprocess,difflib,numpy as np,soundfile as sf,sherpa_onnx as so
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));R0=os.path.join(H,'..');REL='https://github.com/k2-fsa/sherpa-onnx/releases/download/'
def _get(url,parent,name):
    p=os.path.join(R0,parent,name)
    if not os.path.isdir(p):
        t=os.path.join(R0,parent);n=url.split('/')[-1][:-8];subprocess.run(f'curl -fsSL --retry 3 "{REL+url}" | tar xj -C "{t}"',shell=True,check=True)
        if n!=name:os.rename(os.path.join(t,n),p)
    return p+'/'
_T=_A=None
def _tts():
    global _T
    if _T is None:
        D=_get('tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2','tts','sherpa-onnx-supertonic-3-tts-int8-2026-05-11')
        _T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2)))
    return _T
def _asr():
    global _A
    if _A is None:
        D=_get('asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2','asr','parakeet')
        _A=so.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',joiner=D+'joiner.int8.onnx',tokens=D+'tokens.txt',num_threads=2,model_type='nemo_transducer')
    return _A
SAY={'gobbl':'gobble'}   # how to say it, when that is not how it is spelled
TAG=re.compile(r'\s*<(laugh|breath|sigh)>\s*')
clean=lambda t:TAG.sub(' ',t).strip()
_n=lambda x:re.sub('[^a-z0-9]','',x.lower())
def say(t,sid=7,speed=1.12,steps=20):
    """One raw line at 48 kHz, ends trimmed."""
    t=re.sub(r"[A-Za-z']+",lambda m:SAY.get(m[0].lower(),m[0]),t);g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'en'}
    a=_tts().generate(t,g);a=resample_poly(np.array(a.samples,dtype=np.float32),160,147);k=np.abs(a)>.012
    return a[max(0,k.argmax()-300):len(a)-k[::-1].argmax()+1500]
def hear(a):
    s=_asr().create_stream();s.accept_waveform(16000,np.pad(resample_poly(a,1,3).astype(np.float32),4000));_asr().decode_stream(s);W=[]
    for k,t in zip(s.result.tokens,s.result.timestamps):
        if k.startswith(' ') or not W:W.append([k.strip(),max(0,float(t)-.25)])
        else:W[-1][0]+=k
    return s.result.text,[w for w in W if w[0]]
def _tight(a,most):
    h=480;n=len(a)//h;q=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))<.010;out=[];p=i=0
    while i<n:
        j=i
        while j<n and q[j]:j+=1
        if j-i>int(most*100) and i>0 and j<n:
            c=i*h+int(most*.55*48000);e=j*h-int(most*.45*48000);out.append(a[p:c]);p=e
        i=max(j,i+1)
    return np.concatenate(out+[a[p:]])
_num={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','20':'twenty','29':'twentynine','30':'thirty','100':'ahundred'}
def _plain(t):return ''.join(_n(_num.get(_n(w),w)) for w in re.split(r'[\s-]+',t))
def narrate(D,items,sid=7,speed=1.06,takes=4,gap=.22,pause=.34,tail=.35,force=False,**_):
    import sys;sys.path.insert(0,H);from human import check
    bad=check([clean(x) for x,_ in items if x])
    if bad and not force:raise SystemExit('Script sounds like AI, rewrite it:\n- '+'\n- '.join(bad))
    out=[];T=[];at=0.;prev=False
    for x,g in items:
        if x is None:T.append(dict(s=round(at,3),e=round(at+g,3),words=[]));out.append(np.zeros(int(g*48000)));at+=int(g*48000)/48000;prev=False;continue
        if prev:z=np.zeros(int(gap*48000));out.append(z);at+=len(z)/48000
        want=_plain(re.sub(r"[A-Za-z']+",lambda m:SAY.get(m[0].lower(),m[0]),clean(x)));best=None
        for k in range(takes):
            a=_tight(say(x,sid,speed),pause);txt,W=hear(a);r=difflib.SequenceMatcher(None,want,_plain(txt),autojunk=False).ratio()
            if best is None or r>best[0]:best=(r,a,txt,W)
            if r>.985 and k>=1:break
        r,a,txt,W=best;a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13;a=np.tanh(a*1.05);print(f'{r:.0%} {len(a)/48000:.2f}s  {txt}'+('   CHECK THIS LINE' if r<.9 else ''))
        w=clean(x).split();n=len(a)/48000;st=[None]*len(w)
        for i,j,c in difflib.SequenceMatcher(None,[_n(SAY.get(_n(q),q)) for q in w],[_n(q[0]) for q in W],autojunk=False).get_matching_blocks():
            for q in range(c):st[i+q]=W[j+q][1]
        st[0]=0.;ix=[i for i,v in enumerate(st) if v is not None];st=list(np.interp(range(len(w)),ix+[len(w)],[st[i] for i in ix]+[n]))
        T.append(dict(s=round(at,3),e=round(at+n,3),words=[dict(w=q,s=round(at+s,3),e=round(at+(st[i+1] if i+1<len(w) else n),3)) for i,(q,s) in enumerate(zip(w,st))]))
        out+=[a,np.zeros(int(g*48000))];at+=n+int(g*48000)/48000;prev=True
    dur=float(np.ceil((at+tail)*30)/30);v=np.concatenate(out);v=np.pad(v,(0,max(0,int(dur*48000)-len(v))))[:int(dur*48000)]
    sf.write(D+'voice.wav',v,48000);json.dump(dict(dur=dur,lines=T),open(D+'timing.json','w'));return T,dur
if __name__=='__main__':
    for i,t in enumerate(["Okay, that one's actually wild.","Wait, a raccoon? <laugh> No way."]):a=say(t);sf.write(f'/tmp/v{i}.wav',a,48000);print(hear(a))
