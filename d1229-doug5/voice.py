import sys,json,numpy as np,soundfile as sf,scipy.signal as ss
sys.path.insert(0,'kit')
from st import say
D='d1229-doug5/';SR=48000;C=[0,.55,1.3,1.74,2.14,2.5,2.98,3.72,4.06];DUR=5.1
def one(x,v,sp):
    a,r=say(x,v,sp,24);a=ss.resample_poly(a,160,147);e=np.abs(a)>.015;i=e.argmax();j=len(a)-e[::-1].argmax();a=a[max(0,i-200):j+900];return a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13
L=[(7,"Bomb!",1.15,0.0,.52),(1,"Which wire?!",1.35,.57,.72),((7,1),"Doug!",1.1,1.74,.42),(6,"Needs salt.",1.15,3.0,.72),(6,"Seven.",1.05,4.52,.5)]
V=np.zeros(int(DUR*SR));T=[]
for v,x,sp,at,mxd in L:
    A=[]
    for k in (v if isinstance(v,tuple) else (v,)):
        q=sp
        for _ in range(4):
            a=one(x,k,q)
            if len(a)/SR<=mxd:break
            q*=len(a)/SR/mxd*1.03
        A.append(a)
    n=max(map(len,A));a=np.zeros(n)
    for z in A:a[:len(z)]+=z
    a=np.tanh(a*(3 if '!' in x else 1.6))/(1.6 if '!' in x else 1.6);i=int(at*SR);n=min(n,len(V)-i);V[i:i+n]+=a[:n];d=n/SR;w=x.split();T.append(dict(s=at,e=round(at+d,3),words=[dict(w=z,s=round(at+d*j/len(w),3),e=round(at+d*(j+1)/len(w),3)) for j,z in enumerate(w)]));print(x,round(d,2),round(q,2))
sf.write(D+'voice.wav',V,SR);json.dump(dict(dur=DUR,cuts=C,lines=T),open(D+'timing.json','w'))
