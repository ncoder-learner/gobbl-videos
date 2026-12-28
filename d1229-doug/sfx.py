# film style sound: room tone, clock, foley. No cartoon pops
import json,numpy as np,soundfile as sf
D='d1229-doug/';T=json.load(open(D+'timing.json'));L=T['lines'];v,SR=sf.read(D+'voice.wav');N=len(v);S=np.zeros(N);rng=np.random.default_rng(5)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x));s=lambda i:L[i]['s'];w=lambda i,j:L[i]['words'][j]['s']
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
def verb(x,d=1.1,g=.25):
    n=int(d*SR);h=rng.normal(size=n)*np.exp(-np.arange(n)/SR*6/d);h=bp(h,150,4500);h/=np.sqrt((h**2).sum());m=len(x)+n;return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:len(x)]*g+x
def beep(at,g,f=1860,d=.1):x=tt(d);put((np.sin(2*np.pi*f*x)+.3*np.sin(2*np.pi*3*f*x))*np.minimum(1,x*900)*np.minimum(1,(d-x)*300),at,g)
def boom(at,g):x=tt(1.6);put((np.sin(2*np.pi*(38*x+5*(1-np.exp(-x*14))))*np.exp(-x*2.8)+bp(ns(x),50,500)*np.exp(-x*8)*.5),at,g)
def braam(at,g,d=1.5):x=tt(d);y=sum(np.sin(2*np.pi*55*h*x+h)/h for h in range(1,14));put(np.tanh(y*.9)*np.minimum(1,x*18)*np.exp(-x*1.7),at,g)
x=tt(N/SR);S+=bp(ns(x),40,240)[:N]*.012
# low string bed that climbs until the reveal, then stops dead
g7=s(7)
for f,a in((55,.030),(58.27,.018),(82.4,.018),(110,.010)):
    y=np.sin(2*np.pi*f*x+.6*np.sin(2*np.pi*5.1*x))+.4*np.sin(2*np.pi*2*f*x)+.2*np.sin(2*np.pi*3*f*x);env=np.clip(x/.4,.25,1)*(.6+.7*np.clip(x/g7,0,1))*(x<g7);S+=(y*env*a)[:N]
for k in range(int(s(4))+1):
    if k<s(4)-.1:beep(k+.0,.07)
    for h in(0,.5):
        q=tt(.05);put(bp(ns(q),1800,7000)*np.exp(-q*160),k+h,.10 if h==0 else .06)
boom(0,.55);braam(0,.05)
for i in(1,2,6):q=tt(.16);put(bp(ns(q),300,2600)*np.sin(np.pi*q/.16)**2,s(i)-.12,.05)
def chew(at,g,n=3):
    for j in range(n):q=tt(.11);put(bp(ns(q),700,4200)*(np.sin(np.pi*q/.11)**2)*(.5+.5*rng.random()),at+j*.24+.03*rng.random(),g)
chew(s(3)+.02,.24,4)
q=tt(.34);put(bp(ns(q),900,5200)*np.sin(np.pi*q/.34)*(.5+.5*np.sin(2*np.pi*38*q)),w(5,1)-.27,.13)
boom(w(7,1),.4)
for j in range(12):
    at=s(8)+.12+j*.46
    if at<L[10]['e']-.05:
        z=tt(.11);y=bp(np.sin(2*np.pi*1860*z)*np.minimum(1,(.11-z)*300),100,900);put(y,at,.30 if at<s(9) else .16);beep(at,.018)
chew(s(8)+.02,.16,2)
q=tt(.5);put(np.sin(2*np.pi*(240*q+1500*q**3))*(q/.5)**2,s(10)-.5,.05);boom(s(10)-.02,.3)
e_=L[10]['e']-.02;q=tt(.4);put(np.tanh(bp(ns(q),25,1500)*2.4)*np.exp(-q*4),e_,.75);boom(e_,.9)
e=np.abs(v);k=int(.06*SR);e=np.convolve(e,np.ones(k)/k,'same');S*=1-.45*np.clip(e/.05,0,1)
# close mic warmth and a small room on the voice
V=verb(v,.45,.10);o=np.tanh((V*1.9+S)*1.1);f=int(.02*SR);o[-f:]*=np.linspace(1,0,f);sf.write(D+'final.wav',o,SR)
