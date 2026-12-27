import json,numpy as np,soundfile as sf
L=json.load(open('d1227-match/timing.json'))['lines'];m,SR=sf.read('d1227-match/mix.wav');v,_=sf.read('d1227-match/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)

def bell(at,k,g,d=.6):x=tt(d);f=440*2**((k-69)/12);put((np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*2.01*f*x)+.25*np.sin(2*np.pi*3.0*f*x))*np.exp(-x*7),at,g)
def pop(at,g):x=tt(.13);put(np.sin(2*np.pi*(420*x+1700*x*x))*np.exp(-x*30),at,g)
def buzz(at,g,d=.55):x=tt(d);put((np.sign(np.sin(2*np.pi*116*x))+np.sign(np.sin(2*np.pi*123*x)))*.3*np.minimum(1,(d-x)*18),at,g)
def tick(at,f,g):x=tt(.09);put(np.sin(2*np.pi*f*x)*np.exp(-x*34),at,g)
def flip(at,g):
    for j in range(5):x=tt(.03);put(bp(ns(x),900,6000)*np.exp(-x*120),at+j*.035,g)
for j,k in enumerate((67,72,76,79)):bell(.02+j*.07,k,.13)
F=w(0,6)-.05;buzz(F,.34,.4);slam(F,.5)
for i in(1,3,4,5,7,8,9,10):wh(s(i)-.05,.26)
for i in range(4):pop(s(1)+.08+i*.13,.32)
for i,j in enumerate((0,1,2,4)):q=w(2,j)-.05;bell(q,(72,76,79,84)[i],.17);slam(q,.28)
x=tt(.5);put(bp(ns(x),2500,8000)*np.sin(np.pi*x/.5)**2,s(3)+.05,.07)
q=s(4);k=0
while q<s(6)-.05:tick(q,900 if k%2 else 1150,.13);q+=.24;k+=1
for j in range(3):tick(s(6)+j*.27,1320,.42)
x=tt(.8);k=x/.8;put(bp(ns(x),120,1500)*(.35+.65*k)*(.5+.5*np.sin(2*np.pi*22*x)**2),s(6),.2)
R1=w(7,2)-.06;R2=w(8,2)-.08;flip(R1,.35);bell(R1+.18,74,.14);flip(R2,.35);slam(R2,.85);buzz(R2+.16,.42,.7)
for j,(k,d) in enumerate(((62,.34),(61,.34),(60,.34),(59,1.0))):
    x=tt(d);f=440*2**((k-69)/12);put(sum(np.sin(2*np.pi*f*h*x+.5*np.sin(2*np.pi*5.5*x)*(d>.5))/h for h in range(1,8))*np.minimum(1,x*20)*np.minimum(1,(d-x)*8),s(9)+.05+j*.36,.055)
for j in range(5):x=tt(.05);put(bp(ns(x),500,3500)*np.exp(-x*70),s(9)+.25+j*.27,.22)
G=w(9,4)-.05;slam(G,.5);x=tt(.5);put(np.sin(2*np.pi*(420*x-340*x*x))*np.exp(-x*5),G,.16)
for j,k in enumerate((60,64,67,72,76,79,84)):bell(s(10)+j*.055,k,.12)
bell(w(10,9)-.03,84,.2);bell(w(10,9)+.03,88,.16);slam(w(10,9)-.03,.35)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.68*np.clip(e/.04,0,1);m=m+.3*v
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1227-match/final.wav',o,SR)
