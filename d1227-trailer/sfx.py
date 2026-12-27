import json,numpy as np,soundfile as sf
L=json.load(open('d1227-trailer/timing.json'))['lines'];m,SR=sf.read('d1227-trailer/mix.wav');v,_=sf.read('d1227-trailer/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)

from scipy.signal import fftconvolve
# trailer voice: natural take plus a low body boost, a quiet octave under it, and a hall
import pyworld
v1=v.copy();E9=int((L[9]['e']+.2)*SR);nar=v[:E9].copy()
f0,tp=pyworld.harvest(nar,SR,f0_floor=55,f0_ceil=400);sp_=pyworld.cheaptrick(nar,f0,tp,SR);ap=pyworld.d4c(nar,f0,tp,SR);lo=pyworld.synthesize(f0*.5,sp_,ap,SR)[:len(nar)];lo=np.pad(lo,(0,len(nar)-len(lo)))
nar=nar+.55*bp(nar,70,260)+.30*bp(lo,40,900)
x=tt(1.6);ir=rng.normal(size=len(x))*np.exp(-x*3.6);ir=bp(ir,150,3800);ir/=np.sqrt((ir**2).sum());wet=fftconvolve(nar,ir)[:len(nar)]
V_=np.zeros(N);V_[:E9]=np.tanh((nar+.16*wet)*1.3)/1.15;V_[E9:]=v1[E9:N]
hz=lambda k:440*2**((k-69)/12)
def saw(f,d,n=9,cut=900):x=tt(d);return bp(sum(np.sin(2*np.pi*f*h*x*(1+.002*h%3))/h for h in range(1,n+1)),20,cut)
def braam(at,k,g,d=1.8):x=tt(d);y=sum(saw(hz(k)*q,d,14,1100) for q in(1,1.006,.994,2.003))/3;put(np.tanh(y*1.6)*np.minimum(1,x*18)*np.exp(-x*1.7),at,g)
def boom(at,g):x=tt(1.9);put(np.sin(2*np.pi*(34*x+9*(1-np.exp(-x*9))))*np.exp(-x*2.6)+bp(ns(x),30,420)*np.exp(-x*7)*.8+bp(ns(x),1500,7000)*np.exp(-x*22)*.18,at,g)
def taiko(at,g):x=tt(.55);put(np.sin(2*np.pi*(62*x+3.2*(1-np.exp(-x*26))))*np.exp(-x*8)+bp(ns(x),120,1400)*np.exp(-x*32)*.6,at,g)
def strg(at,k,g,d=.16):x=tt(d);y=sum(np.sin(2*np.pi*hz(k)*h*x*q)/h for h in range(1,9) for q in(1,1.004));put(bp(y,150,3600)*np.minimum(1,x*90)*np.exp(-x*11),at,g)
def riser(at,d,g):x=tt(d);k=x/d;put(bp(ns(x),500,7000)*k**3+np.sin(2*np.pi*np.cumsum(120+900*k**2)/SR)*k**2*.35,at,g)
def choir(at,ks,d,g):
    x=tt(d);y=0
    for k in ks:y=y+sum(np.sin(2*np.pi*hz(k)*h*x+.35*np.sin(2*np.pi*5.1*x+h))*a for h,a in((1,1),(2,.5),(3,.42),(4,.12),(5,.1)))
    put(y*np.minimum(1,x*4)*np.minimum(1,(d-x)*2.2)/len(ks),at,g)
def heart(at,g):
    for o,q in((0,1),(.16,.7)):x=tt(.22);put(np.sin(2*np.pi*(46*x+2*(1-np.exp(-x*30))))*np.exp(-x*16),at+o,g*q)
ZD=s(8)-.12;RT=s(9)-.1;ST=s(10)-.1
x=tt(RT);put(sum(np.sin(2*np.pi*hz(k)*x*q)*(.6+.4*np.sin(2*np.pi*.23*x+k)) for k in(26,38) for q in(1,1.005))*.5+bp(ns(x),60,240)*.25,0,.17)
boom(0,.95);braam(0,26,.5);braam(s(1)-.02,29,.42);boom(s(1)-.02,.6);braam(s(2)-.02,31,.42);taiko(s(2),.7);taiko(s(2)+.42,.7)
for q in np.arange(s(3),s(4)-.2,.62):heart(q,.75)
riser(s(3)+.3,s(4)-s(3)-.36,.32);boom(s(4)-.05,1.0);braam(s(4)-.05,25,.55)
MC=[s(5)+q for q in(0,.44,.86,1.28)]
q=s(5)-.1;i=0;P=[62,65,69,65,62,65,70,65]
while q<s(6)-.2:strg(q,P[i%8],.16);strg(q,P[i%8]-12,.14);q+=.106;i+=1
for q in MC:boom(q,.62);wh(q,.3)
for q in np.arange(s(5),s(6)-.15,.212):taiko(q,.42)
riser(MC[2],.85,.22)
for q in(s(6)+.1,s(6)+.75):heart(q,.8)
for j in range(3):x=tt(.05);put(np.sin(2*np.pi*2300*x)*np.exp(-x*80),s(6)+.45+j*.07,.05)
G=w(7,2)-.05;riser(s(7)-.1,G-s(7)+.1,.3);boom(G,1.0);braam(G,24,.5);x=tt(.9);put((np.sin(2*np.pi*3120*x)+.6*np.sin(2*np.pi*4650*x))*np.exp(-x*6),G+.03,.1)
boom(ZD+.1,.8);choir(ZD+.05,(50,57,62,65,69),RT-ZD+.1,.2);braam(ZD+.1,26,.4,2.2);boom(w(8,2)-.04,1.0);braam(w(8,2)-.04,26,.5)
x=tt(.03);put(bp(ns(x),800,6000)*np.exp(-x*90),RT,.5);x=tt(.6);put((np.sin(2*np.pi*988*x)+.6*np.sin(2*np.pi*1319*x))*np.exp(-x*6),w(9,1),.13);taiko(w(9,1)-.02,.45)
x=tt(.4);put(bp(ns(x),700,6500)*(1-x/.4)**.5*np.minimum(1,x*60),ST-.02,.22)
for j,k in enumerate((62,61,60,57)):strg(w(10,2)+.02+j*.15,k,.22,.26)
Q=w(10,2)+.62;x=tt(.5);put(np.sin(2*np.pi*(620*x-420*x*x))*np.exp(-x*5),Q,.14)
for j in range(4):x=tt(.045);put(bp(ns(x),900,5000)*np.exp(-x*80),L[10]['e']+.08+j*.09,.35)
e=np.abs(V_);q=int(.06*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.62*np.clip(e/.05,0,1)
o=np.tanh((V_*1.12+S*.9)*1.02);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1227-trailer/final.wav',o,SR)
