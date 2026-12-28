import json,numpy as np,soundfile as sf
D='d1228-dragon/';L=json.load(open(D+'timing.json'))['lines'];m,SR=sf.read(D+'mix.wav');v,_=sf.read(D+'voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(8)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def wh(at,g=.2):x=tt(.18);put(bp(ns(x),500,4200)*np.sin(np.pi*x/.18)**2,at-.07,g)
def pop(at,g):x=tt(.13);put(np.sin(2*np.pi*(420*x+1700*x*x))*np.exp(-x*30),at,g)
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def bell(at,k,g):x=tt(.6);f=440*2**((k-69)/12);put((np.sin(2*np.pi*f*x)+.5*np.sin(4.02*np.pi*f*x))*np.exp(-x*7),at,g)
def crack(at,g,n=9,d=.32):
    for q in np.sort(rng.random(n))*d:x=tt(.045);put(bp(ns(x),1100,8000)*np.exp(-x*110),at+q,g*(.5+rng.random()))
def crinkle(a,b,g0,g1):
    q=a
    while q<b:x=tt(.02+.03*rng.random());k=(q-a)/(b-a);put(bp(ns(x),2400,9500)*np.exp(-x*90),q,(g0+(g1-g0)*k)*(.4+rng.random()));q+=.012+.03*rng.random()
def squish(at,g):x=tt(.22);put(bp(ns(x),150,900)*np.sin(np.pi*x/.22)**2+.4*np.sin(2*np.pi*(190*x-260*x*x))*np.sin(np.pi*x/.22),at,g)
X=dict(yell=s(9)-.03,snap=s(10)-.32,fire=s(11)-.05,eat=s(12)-.05)
q=.1                                                     # snore, in time with the bubble
while q<X['yell']-.6:
    if not(s(5)-.1<q<s(6)):x=tt(1.0);put(bp(np.sin(2*np.pi*62*x+6*np.sin(2*np.pi*23*x))+.5*ns(x),60,420)*np.sin(np.pi*x)**2,q,.13)
    q+=2.42
for i in(1,3,4,6,7,8,13):wh(s(i)-.04,.22)
pop(.02,.2);pop(.6,.4);pop(w(2,1)-.05,.4);pop(w(2,4)-.05,.4);pop(w(4,1)-.05,.4);pop(w(4,4)-.05,.4);pop(w(0,3)-.05,.2)
squish(w(3,2)-.1,.5);squish(w(3,2)+.25,.35);squish(w(6,1)-.1,.4);squish(w(6,1)+.2,.3)
crack(s(5)-.03,1.5,14,.3);slam(s(5)-.03,.35)
x=tt(.7);put(bp(np.sign(np.sin(2*np.pi*(70+8*np.sin(12*x))*x)),50,350)*np.sin(np.pi*x/.7),w(5,3)-.04,.35)
crinkle(s(7)-.02,s(7)+.4,.6,.2);slam(s(7)+.12,.3);crinkle(s(8),L[8]['e']+.12,.12,.6)
for j,k in enumerate((60,64,67,72,76,79,84)):bell(X['yell']+j*.05,k,.16)
slam(X['yell'],.5);x=tt(.9);put(bp(ns(x),900,5000)*np.exp(-x*2.6),X['yell']+.1,.09)
slam(X['snap'],1.0);x=tt(1.2);f=440*2**((44-69)/12);put(sum(np.sin(2*np.pi*f*h*x*(1-.03*x))/h for h in(1,2,3,4.2))*np.exp(-x*2.2),X['snap'],.22)
x=tt(1.25);en=np.minimum(1,x*9)*np.minimum(1,(1.25-x)*4);put((bp(ns(x),70,1800)*1.0+.7*np.tanh(3*np.sin(2*np.pi*(74*x-12*x*x)+5*np.sin(2*np.pi*31*x))))*en,X['fire']+.02,.6)
x=tt(.35);put(bp(ns(x),1500,7000)*np.exp(-x*7),X['eat'],.18)
for j in range(6):squish(X['eat']+.15+j*.35,.28)
pop(w(12,2)-.05,.35);bell(w(12,2)+.05,84,.16);bell(w(12,2)+.13,88,.14);crack(s(13)+.05,.25,4,.4)
e=np.abs(v);k=int(.05*SR);e=np.convolve(e,np.ones(k)/k,'same');S*=1-.66*np.clip(e/.04,0,1);o=np.tanh((m+.3*v+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write(D+'final.wav',o,SR)
