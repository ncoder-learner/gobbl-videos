import json,numpy as np,soundfile as sf
D='d1227-hamster/';L=json.load(open(D+'timing.json'))['lines'];m,SR=sf.read(D+'mix.wav');v,_=sf.read(D+'voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(12)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)
def popc(at,g):f=rng.uniform(500,1100);x=tt(.07);put(np.sin(2*np.pi*(f*x+f*4*x*x))*np.exp(-x*70)+.6*bp(ns(x),900,6000)*np.exp(-x*160),at,g)
def crunch(at,g):x=tt(.09);put(bp(ns(x),900,6500)*np.exp(-x*45)*(rng.random(len(x))>.4),at,g)
slam(0,.5);q=.05
while q<s(1)-.05:crunch(q,.35);q+=.12
for k in range(40):x=tt(.03);put(bp(ns(x),2000,8000)*np.exp(-x*130),k*.045,.14)
for i in(1,2,4,5,6,7):wh(s(i)-.03,.35);slam(s(i)-.02,.3+.05*i)
x=tt(1.1);put(np.sin(2*np.pi*(160*x+130*x*x+4*np.sin(2*np.pi*9*x)/9))*np.minimum(1,x*8)*np.exp(-x*.8),s(1)+.05,.22)   # stretch
x=tt(1.0);put(bp(ns(x),300,2600)*(x/1.0)**1.5,s(2)+.05,.3);slam(s(2)+1.05,.7);x=tt(.2);put(np.sin(2*np.pi*(190*x-420*x*x))*np.exp(-x*14),s(2)+1.05,.7)
x=tt(s(4)-s(3));put(np.sin(2*np.pi*(38*x))*.8*(.6+.4*np.sin(2*np.pi*6*x))+bp(ns(x),60,240)*.5,s(3)-.05,.3)                 # rumble
for k in range(7):x=tt(.05);put(np.sin(2*np.pi*(2300+200*(k%3))*x)*np.exp(-x*80),s(3)+.12+k*.2,.12)
x=tt(s(5)-s(4));k=x/x[-1];put(bp(ns(x),2500,8000)*k*.6+np.sin(2*np.pi*(300*x+500*x*x))*k*.25,s(4),.32)                    # sizzle rising
q=s(5)
while q<s(7)-.02:popc(q,.42);q+=rng.uniform(.018,.05)
x=tt(s(8)-s(6));put(bp(ns(x),120,1600)*np.minimum(1,x*8)*(1-.3*np.sin(2*np.pi*9*x)),s(6),.33)                              # rocket
x=tt(.6);put(np.sin(2*np.pi*(350*x+900*x*x))*np.exp(-x*3),s(6),.2)
q=s(7)
while q<s(8):popc(q,.22);q+=rng.uniform(.03,.08)
x=tt(.35);put(np.sin(2*np.pi*(900*x-1250*x*x))*np.exp(-x*5),s(8)-.02,.4);slam(s(8),.55)
Z=s(10)-.04;slam(Z-.1,.3);C=L[10]['e']+.03;slam(C,.5)
for j,ns_ in enumerate(((60,64,67,72),(65,69,72,77),(67,71,74,79))):
    at=C+[0,.42,.84][j]
    for n in ns_:x=tt(.5 if j<2 else 1.0);f=440*2**((n-69)/12);put((np.sign(np.sin(2*np.pi*f*x))*.35+np.sin(2*np.pi*f*x))*np.exp(-x*4)*np.minimum(1,x*200),at,.085)
for k in range(12):
    x=tt(.2);put(np.sin(2*np.pi*(48*x+4*(1-np.exp(-x*30))))*np.exp(-x*14),C+k*.21,.5 if k%2==0 else .0);x=tt(.12);put(bp(ns(x),1500,7000)*np.exp(-x*30),C+k*.21,.3 if k%2 else .06)
x=tt(N/SR-Z);put(bp(ns(x),700,4200)*(.6+.4*np.sin(2*np.pi*.9*x))*np.minimum(1,x*6),Z,.13)                                  # crowd
P=s(10)+.75;x=tt(.1);put(np.sin(2*np.pi*(420*x+1500*x*x))*np.exp(-x*30),P,.3)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.55*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write(D+'final.wav',o,SR)
