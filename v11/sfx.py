import json,numpy as np,soundfile as sf
L=json.load(open('v11/timing.json'))['lines'];m,SR=sf.read('v11/mix.wav');v,_=sf.read('v11/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)
def plop(at,k,g):x=tt(.16);f=150+k*13;put(np.sin(2*np.pi*(f*x+f*.9*(1-np.exp(-x*30))/30))*np.exp(-x*24)+.35*bp(ns(x),200,1800)*np.exp(-x*60),at,g);x=tt(.22);n=[0,2,4,5,7,9,11,12,14,16,17,19,21,23,24,26,28][k];h=392*2**(n/12);put(np.sin(2*np.pi*h*x)*np.exp(-x*17),at,.16)
NUM=[2,3,4,5,6,8,9,10,11,12,14,15,16,17,18,19]
for k,i in enumerate(NUM):plop(s(i)+.05,k,.5)
for c in[w(0,7)-.05,s(1)-.03,w(1,1)-.03,s(7)-.03,s(8)-.05,s(13)-.03,s(14)-.05,s(20)-.03,s(22)-.03,w(22,2)-.05,s(23)-.05]:wh(c)
x=tt(.3);put(np.sin(2*np.pi*(300*x+500*x*x))*(x/.3)*.6,0,.12)
# silence, falling whistle, impact
x=tt(.38);put(np.sin(2*np.pi*(1500*x-1300*x*x))*np.minimum(1,x*30),s(20)+.0,.13)
Z=s(21);slam(Z,1.0);x=tt(1.2);put(bp(ns(x),40,600)*np.exp(-x*4)+np.sin(2*np.pi*(38*x+5*(1-np.exp(-x*18))))*np.exp(-x*3.5),Z,.7)
for i,h in enumerate([1047,1319,1568,2093]):x=tt(.7);put(np.sin(2*np.pi*h*x)*np.exp(-x*6),Z+.1+i*.05,.09)
K=s(23)-.05;x=tt(.12);put(np.sin(2*np.pi*(400*x+1500*x*x))*np.exp(-x*30),K,.3)
x=tt(.9);k=x/.9;put(np.sin(2*np.pi*np.cumsum(260-120*k+18*np.sin(2*np.pi*6*x))/SR)*(.4+.6*np.sin(2*np.pi*9*x)**2)*k,w(23,1),.16);wh(L[24]['e']-.1,.5);slam(L[24]['e']-.02,.7)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.5*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('v11/final.wav',o,SR)
