import json,numpy as np,soundfile as sf
L=json.load(open('d1227-meatball/timing.json'))['lines'];m,SR=sf.read('d1227-meatball/mix.wav');v,_=sf.read('d1227-meatball/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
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
slam(.2,.9);bell(.03,79,.14);STOP=s(4)-.05
q=.5;n=0
while 1:
    d=.36 if q<s(1) else .29 if q<s(2) else .215
    if q+d>STOP-.03:break
    noise(q,d*.95,500+n*40,3800+n*160,.3);tick(q+d*.9,300+n*22,.34);q+=d+(.05 if d>.3 else .025);n+=1
x=tt(STOP-s(2));put(np.sin(2*np.pi*(180*x+90*x*x))*.5*(x/x[-1])**2,s(2),.13)
slam(STOP,1.0)
for j,c in enumerate((1,2,4)):pop(w(4,c)-.04,.4);tick(w(4,c)-.03,900+j*160,.3)
for j in range(3):tick(s(5)+j*.2,1300,.3)
q=w(6,2)-.08;pop(q,.45)
for j,c in enumerate((72,76,79,84)):bell(q+j*.05,c,.13)
for j,c in enumerate((52,55,58)):bell(s(7)+.02+j*.01,c,.2,1.0)
q=s(7)+.25;slam(q,.5);noise(q,.3,600,5000,.25)
q=s(8)-.05;slam(q,.4)
for j in range(6):noise(s(8)+.1+j*.37,.09,900,6500,.3,lambda x:np.exp(-x*45))
wh(s(9)-.05,.3);x=tt(.4);put(np.sin(2*np.pi*(900*x-800*x*x))*np.sin(np.pi*x/.4)*.5,s(9)-.05,.16)
bell(w(9,5)-.03,84,.18);slam(w(9,5)-.03,.35)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.68*np.clip(e/.04,0,1);m=m+.3*v
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1227-meatball/final.wav',o,SR)
