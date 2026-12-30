import sys,json,numpy as np,soundfile as sf,scipy.signal as ss
sys.path.insert(0,'kit')
from st import say
from voice import hear,_plain
D='d1230-fire/';SR=48000;C=[0,.52,1.12,1.74,2.18,2.68,3.36,3.74];DUR=5.3
def one(x,v,sp):
    a,r=say(x,v,sp,24);a=ss.resample_poly(a,160,147);e=np.abs(a)>.015;i=e.argmax();j=len(a)-e[::-1].argmax();a=a[max(0,i-200):j+900];return a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13
L=[(7,"Fire!",1.15,0.0,.5),(1,"Get water!",1.1,.54,.60),((7,1),"Doug!",1.1,1.74,.42),(6,"Needs ice.",1.1,2.70,.72),(6,"Crispy.",1.0,4.52,.6)]
V=np.zeros(int(DUR*SR));T=[]
for v,x,sp,at,mxd in L:
    A=[]
    for k in (v if isinstance(v,tuple) else (v,)):
        # try takes until one is heard right and fits. Rushed takes get misheard over the fire
        q=sp;a=None
        for n in range(16):
            z=one(x,k,q);h=hear(np.concatenate([z*1.5,np.zeros(9000)]).astype(np.float32))[0]
            if len(z)/SR<=mxd and (_plain(h)==_plain(x) or n>11):a=z;break
            if n%4==3:q*=1.1
        if a is None:raise SystemExit('no good take for '+x)
        A.append(a)
    n=max(map(len,A));a=np.zeros(n)
    for z in A:a[:len(z)]+=z
    a=np.tanh(a*(3 if '!' in x else 1.6))/(1.6 if '!' in x else 1.6);i=int(at*SR);n=min(n,len(V)-i);V[i:i+n]+=a[:n];d=n/SR;w=x.split();T.append(dict(s=at,e=round(at+d,3),words=[dict(w=z,s=round(at+d*j/len(w),3),e=round(at+d*(j+1)/len(w),3)) for j,z in enumerate(w)]));print(x,round(d,2),round(q,2))
sf.write(D+'voice.wav',V,SR);json.dump(dict(dur=DUR,cuts=C,lines=T),open(D+'timing.json','w'))
