"""Film style sound kit. from foley import *; start('d1229-name/') then put sounds, then finish(). No cartoon pops"""
import json,numpy as np,soundfile as sf
def start(d,seed=5,pre=0.):
    global D,T,L,v,SR,N,S,rng
    D=d;T=json.load(open(D+'timing.json'));L=T['lines'];v,SR=sf.read(D+'voice.wav');N=int(T['dur']*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N];S=np.zeros(N);rng=np.random.default_rng(seed);S+=bp(ns(tt(N/SR+.1)),40,240)[:N]*.012;return T,L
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


def whoosh(at,g=.12,d=.3,a=400,b=5000):q=tt(d);put(bp(ns(q),a,b)*np.sin(np.pi*q/d)**2,at,g)
def thud(at,g=.5):q=tt(.25);put(np.sin(2*np.pi*(70*q+3*(1-np.exp(-q*40))))*np.exp(-q*16)+bp(ns(q),80,1200)*np.exp(-q*45)*.7,at,g)
def clunk(at,g=.3):q=tt(.12);put(bp(ns(q),300,3500)*np.exp(-q*70)+.6*np.sin(2*np.pi*140*q)*np.exp(-q*40),at,g)
def tick(at,g=.1):q=tt(.05);put(bp(ns(q),1800,7000)*np.exp(-q*160),at,g)
def bell(at,g=.2,f=196,d=2.4):q=tt(d);put(sum(a*np.sin(2*np.pi*f*r*q)*np.exp(-q*k) for r,a,k in((.5,.5,1.2),(1,1,1.6),(1.19,.5,2.4),(1.5,.35,3),(2,.6,3),(2.74,.3,5),(4.1,.2,8))),at,g*.5)
def bowed(f,a,t0,t1,at=.4,rel=.3,vib=5.1):
    x=tt(N/SR);y=np.sin(2*np.pi*f*x+.5*np.sin(2*np.pi*vib*x))+.45*np.sin(4*np.pi*f*x)+.22*np.sin(6*np.pi*f*x);S[:]+=(y*np.clip((x-t0)/at,0,1)*np.clip((t1-x)/rel,0,1)*a)[:N]
def pluck(at,f,g=.1,d=.9):q=tt(d);put(sum(np.sin(2*np.pi*f*h*q)*np.exp(-q*(4+3*h))/h for h in range(1,7)),at,g)
def finish():
    global S
    e=np.abs(v);k=int(.06*SR);e=np.convolve(e,np.ones(k)/k,'same');S=S*(1-.5*np.clip(e/.05,0,1));g=.13/np.sqrt((v[np.abs(v)>.02]**2).mean());V=verb(v*g,.45,.08);o=np.tanh((V*1.9+S)*1.1);f=int(.02*SR);o[-f:]*=np.linspace(1,0,f);sf.write(D+'final.wav',o,SR)
