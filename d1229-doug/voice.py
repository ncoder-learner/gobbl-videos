# natural voices: Supertonic through sherpa-onnx, no pitch changes. Also writes timing.json
import sys,json,re,numpy as np,soundfile as sf
sys.path.insert(0,'kit')
from st import say
D='d1229-doug/';SR=48000
N,G,Q=7,1,6  # Neal's picks: 7 everyday (voice 3), 6 serious (voice 2)
L=[(N,"There's a bomb in my cake.",1.2,.12),(G,"Red wire, or blue wire?",1.2,.08),(N,"Nobody touch anything.",1.12,0),(None,.85),(N,"Doug.",.95,.18),(Q,"What? It's licorice.",1.02,.12),(G,"That's the wire, Doug!",1.18,.14),(N,"Wait. Where's the timer?",1.08,0),(None,1.15),(Q,"Crunchy. Seven out of ten.",1.0,.12),((N,G),"Doug!",.85,.0)]
# FIT=1 keeps the old timing so the finished picture can be reused: lines are respoken at the speed that fits
import os;OLD=json.load(open(D+'timing.json')) if os.environ.get('FIT') else None
t=0.0;V=np.zeros(SR*40);T=[]
def trim(a):
    e=np.abs(a)>.012;i=np.argmax(e);j=len(a)-np.argmax(e[::-1]);return a[max(0,i-300):j+1500]
def syn(x,v,sp):
    import scipy.signal as ss
    best=None
    a,r=say(x,v,sp,20);a=trim(ss.resample_poly(a,160,147));return a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.12
for l in L:
    if l[0] is None:T.append(dict(s=round(t,3),e=round(t+l[1],3),words=[]));t+=l[1];continue
    v,x,sp,gap=l
    if OLD:
        o=OLD['lines'][len(T)];want=o['e']-o['s'];t=o['s']
        for _ in range(4):
            k=max(len(syn(x,q,sp)) for q in (v if isinstance(v,tuple) else (v,)))/SR;sp=float(np.clip(sp*k/want,.75,1.5))
        print(x,'want',round(want,2),'got',round(k,2),'speed',round(sp,2))
    if isinstance(v,tuple):
        A=[syn(x,k,sp) for k in v];n=max(map(len,A));a=np.zeros(n)
        for q in A:a[:len(q)]+=q*1.1
        a=np.tanh(a*2.2)*.5
    else:a=syn(x,v,sp)
    a=np.tanh(a*1.5)/1.5
    i=int(t*SR);V[i:i+len(a)]+=a;d=len(a)/SR;w=x.split();c=np.array([len(q)+(3 if q[-1] in '.?,!' else 0)+1 for q in w],float);c=np.concatenate([[0],np.cumsum(c)/c.sum()])*d
    T.append(dict(s=round(t,3),e=round(t+d,3),words=[dict(w=q,s=round(t+c[k],3),e=round(t+c[k+1],3)) for k,q in enumerate(w)]));t+=d+gap
dur=OLD['dur'] if OLD else round((t+.35)*30)/30;V=V[:int(dur*SR)];sf.write(D+'voice.wav',V,SR)
if OLD:sys.exit()
json.dump(dict(dur=dur,lines=T),open(D+'timing.json','w'))
print(dur)
for i,l in enumerate(T):print(i,l['s'],l['e'],' '.join(q['w'] for q in l['words']))
