import json,numpy as np,soundfile as sf
T=json.load(open('v8/timing.json'));L=T['lines'];m,SR=sf.read('v8/mix.wav');v,_=sf.read('v8/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(2)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR
def put(x,at,g):
    i=int(at*SR);n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];ts=w(1,3)-.12;pk=w(1,7)-.02;bg=w(2,1)-.14;H=L[3]['s'];U=H+.62;F=L[4]['s'];G=L[5]['s']-.03;C=L[7]['s']-.05
for i in range(5):
    x=tt(.12);put(np.sin(2*np.pi*(300*x+1500*x*x))*np.exp(-x*30),ts+i*.11+(.3 if i>1 else 0)+.3,.28)
x=tt(.5);put(np.sin(2*np.pi*(220*x+55*np.sin(2*np.pi*9*x)/9*1.5+260*x*x))*np.exp(-x*6),pk,.3)         # boing
x=tt(.24);put(bp(rng.normal(size=len(x)),500,2500)*(x/.24)**2,bg,.3)
x=tt(.4);put(np.sin(2*np.pi*55*x)*np.exp(-x*12)+bp(rng.normal(size=len(x)),1500,7000)*np.exp(-x*22)*.5,bg+.24,.55);put(np.sin(2*np.pi*55*x)*np.exp(-x*12)+bp(rng.normal(size=len(x)),1500,7000)*np.exp(-x*22)*.5,.09,.6)
for k in range(8):                                                                                       # crunches
    x=tt(.075);z=bp(rng.normal(size=len(x)),900,6500)*np.exp(-x*45)*(rng.random(len(x))>.55);put(z,H+.0+k*.062,.75+.25*(k%2))
for c in [w(0,5)-.05,w(0,6)-.05,L[1]['s']-.03,w(1,3)-.05,L[2]['s']-.03,U-.02,F-.02]:
    x=tt(.16);put(bp(rng.normal(size=len(x)),700,5000)*np.sin(np.pi*x/.16)**2,c-.06,.26)
x=tt(.35);put(np.sin(2*np.pi*(70*x+3*np.sin(2*np.pi*4*x)))*np.exp(-x*8),U,.45)
x=tt(G-U-.1);k=x/x[-1];put(bp(rng.normal(size=len(x)),3500,9000)*k**1.3,U+.1,.26)                         # sizzle
put(np.sin(2*np.pi*np.cumsum(140+520*k**2)/SR)*(.35+.65*np.sin(2*np.pi*22*x)**2)*k**1.6,U+.1,.17)           # kettle
x=tt(.1);put(np.sin(2*np.pi*900*x)*np.exp(-x*50),U,.3)
x=tt(1.6);put(np.tanh(2.2*np.sin(2*np.pi*(38*x+5*(1-np.exp(-x*16)))))*np.exp(-x*2.6)+bp(rng.normal(size=len(x)),40,1400)*np.exp(-x*4.5)*1.4,G,.85)
x=tt(N/SR-G);n=rng.normal(size=len(x));mx=np.clip((x-.9)/.9,0,1);ro=bp(n,50,1800)*(1-mx)+bp(n,30,300)*1.6*mx;put(ro*np.minimum(1,x*8)*(.75*np.exp(-x*.55))*(.85+.15*np.sin(2*np.pi*17*x)),G,.4)
x=tt(.5);put(bp(rng.normal(size=len(x)),300,3500)*np.sin(np.pi*x/.5)**2,G+.05,.4)
x=tt(.9);put((np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x))*np.exp(-x*5),C+.45,.16);x=tt(.12);put(np.sin(2*np.pi*(400*x+1500*x*x))*np.exp(-x*30),C,.3)
e=np.abs(v);K=int(.05*SR);e=np.convolve(e,np.ones(K)/K,'same');S*=1-.45*np.clip(e/.05,0,1)
out=np.tanh((m+S)*1.05);f=int(.03*SR);out[-f:]*=np.linspace(1,0,f);sf.write('v8/final.wav',out,SR)
