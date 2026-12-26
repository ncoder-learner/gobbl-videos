import json,numpy as np,soundfile as sf
L=json.load(open('v13/timing.json'))['lines'];m,SR=sf.read('v13/mix.wav');v,_=sf.read('v13/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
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
SW=[w(3,0)+.1,w(5,3)+.05,w(8,1)+.05,w(11,0)+.36];DU=[.34,.2,.42,.26]
for k,i in enumerate([2,4,7,10]):wh(s(i)-.05);slam(s(i)+.1,.42);scr(SW[k],DU[k],.3);splat(SW[k]+DU[k]+.3,.5)
for i in[1,14,16,18]:wh(s(i)-.03,.14)
for k,i in enumerate([6,9,12,15]):
    slam(s(i),.7+.08*k);x=tt(.6)
    for j in range(5):y=tt(.04);put(np.sin(2*np.pi*(1700 if j%2 else 1300)*y)*np.exp(-y*110),s(i)+.08+j*.1,.28)
    put(np.sin(2*np.pi*(90-14*k)*x)*np.exp(-x*5),s(i),.35)
wh(s(13)-.03,.3);x=tt(.95);put(bp(ns(x),250,900)*np.sin(np.pi*x/.95)*(.7+.3*np.sin(2*np.pi*1.7*x)),s(15),.22)
E16=L[16]['e'];slam(E16+.02,.5);x=tt(.1);put(np.sin(2*np.pi*900*x)*np.exp(-x*50),E16+.02,.4);hf=E16+.4
clat(hf+.05,26,.16);slam(hf+.3,.8);slam(hf+.5,.35)
x=tt(.12);put(np.sin(2*np.pi*(400*x+1500*x*x))*np.exp(-x*30),hf+.42,.3);x=tt(.8);put((np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x))*np.exp(-x*6),hf+.62,.16)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.5*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('v13/final.wav',o,SR)
