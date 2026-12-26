"""acting pass: exaggerates pitch, stretches chosen words, adds shake, drive and echo"""
import numpy as np,pyworld
def act(a,SR,W,fx):
    a=np.ascontiguousarray(a,dtype=float);f0,t=pyworld.harvest(a,SR,f0_floor=60,f0_ceil=600);sp=pyworld.cheaptrick(a,f0,t,SR);ap=pyworld.d4c(a,f0,t,SR);n=len(f0)
    em={int(k):v for k,v in fx.get('emph',{}).items()};src=[];owner=[];b=[]
    if 'hold' in fx:
        c=0;parts=[]
        for x0,x1,d in fx['hold']:parts+=[(c,x0,(x0-c)*n),(x0,x1,d*200)];c=x1
        parts.append((c,1,(1-c)*n))
        for x0,x1,m in parts:
            if m>=1:src.append(np.linspace(x0,x1,int(m),endpoint=False)*(n-1))
        src=np.concatenate(src);owner=np.zeros(len(src),int);b=[(0,len(src))]
    else:
        for i,(s,e) in enumerate(W):
            nx=W[i+1][0] if i+1<len(W) else 1.0;m=max(2,int((nx-s)*n*em.get(i,(1,1,1))[0]));p0=sum(map(len,src));src.append(np.linspace(s,nx,m,endpoint=False)*(n-1));owner.append(np.full(m,i));b.append((p0,p0+int(m*(e-s)/max(1e-6,nx-s))))
        src=np.concatenate(src);owner=np.concatenate(owner)
    ix=np.clip(np.round(src).astype(int),0,n-1);F=f0[ix].copy();v=F>0;med=np.median(f0[f0>0]);u=np.linspace(0,1,len(F));tt=np.arange(len(F))*.005
    con=np.interp(u,*zip(*fx.get('contour',[(0,1),(1,1)])));pm=np.array([em.get(i,(1,1,1))[1] for i in owner],float);gm=np.array([em.get(i,(1,1,1))[2] for i in owner],float)
    k=np.ones(9)/9;pm=np.convolve(np.pad(pm,4,'edge'),k,'valid');gm=np.convolve(np.pad(gm,4,'edge'),k,'valid')
    F[v]=med*(F[v]/med)**fx.get('range',1.5)*fx.get('shift',1);F*=con*pm;vb=fx.get('vib');
    if vb:F*=1+vb[1]*np.sin(2*np.pi*vb[0]*tt)*np.minimum(1,tt/.15)
    F[v]=np.clip(F[v],70,620);y=pyworld.synthesize(F,np.ascontiguousarray(sp[ix]),np.ascontiguousarray(ap[ix]),SR)
    g=np.interp(np.arange(len(y))/SR,tt,gm);y*=g;y/=np.sqrt((y**2).mean())/.12
    y=y*(1+1.6*np.abs(np.fft.irfft(np.fft.rfft(y)*0,len(y))));d=fx.get('drive',0)
    X=np.fft.rfft(y);fr=np.fft.rfftfreq(len(y),1/SR);y=np.fft.irfft(X*(1+.6*np.clip((fr-1800)/2500,0,1)),len(y))      # presence
    if d:y=np.tanh(y*(1+d))/np.tanh(1+d)*.8;y/=np.sqrt((y**2).mean())/.14
    if fx.get('radio'):X=np.fft.rfft(y);y=np.fft.irfft(X*((fr>350)&(fr<3400)),len(y));y=np.tanh(y*4)*.25;y/=np.sqrt((y**2).mean())/.11
    if fx.get('fade'):y*=np.interp(np.linspace(0,1,len(y)),[0,.55,1],[1,1,fx['fade']])
    return y*fx.get('gain',1),[(s*.005,e*.005) for s,e in b]
