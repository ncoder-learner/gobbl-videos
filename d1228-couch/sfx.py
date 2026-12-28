import json,numpy as np,soundfile as sf
L=json.load(open('d1228-couch/timing.json'))['lines'];m,SR=sf.read('d1228-couch/mix.wav');v,_=sf.read('d1228-couch/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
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
def noise(at,d,a,b,g,env=None):
    x=tt(d);put(bp(ns(x),a,b)*(np.sin(np.pi*x/d) if env is None else env(x)),at,g)
def siren(at,d,g):x=tt(d);f=620+260*np.sin(2*np.pi*2.4*x);put(np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR))*np.minimum(1,x*30)*np.minimum(1,(d-x)*8),at,g)
def chainsaw(at,d,g):
    x=tt(d);f=92+38*np.minimum(1,x*4)+9*np.sin(2*np.pi*6*x)+4*np.sin(2*np.pi*23*x);ph=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(h*ph+h)/h**.7 for h in range(1,12));put(np.tanh(y*.8+bp(ns(x),900,6000)*.7)*np.minimum(1,x*25)*np.minimum(1,(d-x)*10),at,g)
slam(.02,.8);pop(0,.45);bell(.03,66,.16);noise(0,.3,900,7000,.2)
for i in(2,3,6,7,8):wh(s(i)-.05,.26)
pop(w(0,1)-.04,.3);pop(w(0,3)-.04,.3)
for j in range(2):tick(L[0]['e']+j*.12,1100+j*200,.4)
q=s(2)-.05;buzz(q,.38,.45);slam(q,.55);q=s(3)-.05;pop(q,.35);bell(q,84,.14);bell(q+.08,88,.12);slam(s(4)-.05,.95)
x=tt(.42);f=260+900*(x/.42)**2;put(bp(ns(x),500,3800)*(.4+.6*np.sin(2*np.pi*31*x)**2)*np.minimum(1,x*20)*np.minimum(1,(.42-x)*40)+.25*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/.42),s(5),.55);pop(s(5)+.44,.6)
chainsaw(s(6)-.06,1.6,.13);q=w(6,7)-.05;slam(q,1.0);noise(q,.4,300,3000,.3,lambda x:np.exp(-x*9))
bell(s(7),67,.1);bell(s(7)+.1,71,.09)
for j,k in enumerate((60,64,67,72,76,79,84)):bell(s(8)+j*.055,k,.12)
bell(w(8,9)-.03,84,.2);slam(w(8,9)-.03,.3)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.68*np.clip(e/.04,0,1);m=m+.3*v
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1228-couch/final.wav',o,SR)
