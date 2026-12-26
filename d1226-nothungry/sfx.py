import json,numpy as np,soundfile as sf
L=json.load(open('d1226-nothungry/timing.json'))['lines'];m,SR=sf.read('d1226-nothungry/mix.wav');v,_=sf.read('d1226-nothungry/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)

def scr(at,d,g):x=tt(d);put(bp(ns(x),300,2600)*(.6+.4*np.sin(2*np.pi*31*x))*np.sin(np.pi*x/d)**.5,at,g)
def clat(at,k,g):
    for j in range(k):x=tt(.09);f=rng.uniform(700,1900);put((np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.7*x))*np.exp(-x*60),at+rng.uniform(0,.42),g)
def splat(at,g):x=tt(.25);put(bp(ns(x),90,1300)*np.exp(-x*20)+np.sin(2*np.pi*(120*x-120*x*x))*np.exp(-x*18),at,g)

# the dog is inside the cat: muffle that line
a0,a1=int((s(19)-.03)*SR),int((L[19]['e']+.12)*SR);seg=v[a0:a1].copy();mf=bp(seg,60,420)*2.3+.32*bp(seg,420,1500);m[a0:a1]+=mf-seg;v[a0:a1]=mf
def suck(at,d,g):x=tt(d);k=x/d;put(bp(ns(x),300,4200)*k**1.5,at,g);put(np.sin(2*np.pi*np.cumsum(260+700*k*k)/SR)*k*.35,at,g)
def gulp(at,g):x=tt(.17);put(np.sin(2*np.pi*(230*x-520*x*x))*np.exp(-x*16),at,g);put(np.sin(2*np.pi*(90*x))*np.exp(-x*22),at+.09,g*.8)
def grow(at,g,f):x=tt(.4);put(np.sin(2*np.pi*(f*x+190*x*x)+3*np.sin(2*np.pi*11*x)*np.exp(-x*5))*np.exp(-x*6),at,g)
def crunch(at,g):
    for j in range(5):x=tt(.05);put(bp(ns(x),1200,7500)*np.exp(-x*70),at+j*.06+rng.uniform(0,.02),g)
slam(.08,.55);wh(.03,.2)
for i in(1,2,3,4,8,11,14,20):wh(s(i)-.03,.13)
for k,i in enumerate((7,9,12,15,17)):wh(s(i)-.03,.25);slam(s(i)-.02,.28+.07*k)
EA=[s(6)-.02,s(10)-.04,s(13)-.02,s(16)-.02,s(18)-.05];DU=[.5,.26,.26,.36,.34]
for k,(q,d) in enumerate(zip(EA,DU)):suck(q-.06,d+.04,.34+.04*k);gulp(q+d-.02,.75);grow(q+d+.02,.22+.04*k,190-22*k)
for j in range(12):x=tt(.05);put(np.sin(2*np.pi*(700+45*j)*x+2200*x*x)*np.exp(-x*60),EA[0]+.03+j*.036,.2)
crunch(EA[2]+DU[2]-.02,.55);clat(EA[2]+.05,5,.1);crunch(EA[3]+DU[3]-.02,.7);slam(EA[3]+DU[3],.7);slam(EA[4]+DU[4],.8)
x=tt(.3);put(np.sin(2*np.pi*(500*x+900*x*x))*np.exp(-x*7),EA[4]+DU[4]+.12,.22)
q=EA[4]+DU[4]+.47;clat(q,2,.14);x=tt(.7);put((np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x))*np.exp(-x*7),EA[4]+.6,.14)
q=EA[4]+.7
while q<L[19]['e']:x=tt(.12);put(np.sin(2*np.pi*(95*x-120*x*x))*np.exp(-x*24),q,.5);q+=.238
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.5*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1226-nothungry/final.wav',o,SR)
