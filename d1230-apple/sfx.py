import json,numpy as np,soundfile as sf
D='d1230-apple/';T=json.load(open(D+'timing.json'));C=T['cues'];SR=48000;N=int(T['dur']*SR);S=np.zeros(N);rng=np.random.default_rng(5)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
def verb(x,d=1.2,g=.22):
    n=int(d*SR);h=bp(rng.normal(size=n)*np.exp(-np.arange(n)/SR*6/d),150,4500);h/=np.sqrt((h**2).sum());m=len(x)+n;return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:len(x)]*g+x
def buzz(at,d,g):   # phone motor against a wooden desk
    q=tt(d);m=np.tanh(2.2*np.sin(2*np.pi*158*q)+.8*np.sin(2*np.pi*316*q));r=bp(ns(q),700,3800)*(np.sin(2*np.pi*158*q)>.55);put((bp(m,90,1500)*.8+r*.5)*np.minimum(1,q*70)*np.minimum(1,(d-q)*45),at,g)
def hit(at,g):q=tt(.9);put(np.sin(2*np.pi*(44*q+7*(1-np.exp(-q*26))))*np.exp(-q*5)+bp(ns(q),60,900)*np.exp(-q*28)*.7,at,g)
def key(at,g):q=tt(.05);put(bp(ns(q),900,6500)*np.exp(-q*170)+np.sin(2*np.pi*210*q)*np.exp(-q*110)*.5,at,g)
def whoosh(at,g,d=.3):q=tt(d);put(bp(ns(q),400,3600)*np.sin(np.pi*q/d)**2*(.4+.6*q/d),at,g)
x=tt(N/SR);S+=bp(ns(x),40,260)[:N]*.010
xm=next(c['t'] for c in C if c['cap'].startswith('dec 26'))
# pulse that speeds up with the rejections and dies the second it goes quiet
at=0;st=.5
while at<xm-.15:
    q=tt(.2);put(np.sin(2*np.pi*(52*q+3*(1-np.exp(-q*50))))*np.exp(-q*17),at,.34);q=tt(.04);put(bp(ns(q),6000,14000)*np.exp(-q*120),at+st/2,.05);st=.5-.24*min(1,at/10);at+=st
n=0
for i,c in enumerate(C):
    t=c['t'];e=C[i+1]['t'] if i+1<len(C) else T['dur'];k=c['k']
    if c['s']=='rej':hit(t,.42+.04*n);buzz(t+.02,min(.42,e-t-.06),.22);n+=1
    if c['s']=='send':
        for j in range(int((min(e,t+1.0)-t-.2)/.075)):key(t+.02+j*.075+rng.uniform(-.015,.015),rng.uniform(.10,.2))
        whoosh(min(e,t+1.1)-.22,.10)
    if k=='scroll':
        for j in range(26):z=j/26;key(t+.1+1.35*z,.07+.05*np.sin(np.pi*z))
        for z in(.12,.62,1.05):hit(t+z,.22)
    if k=='why':
        for j in range(5):hit(t+.12+j*.3,.24+.04*j);q=tt(.09);put(np.sin(2*np.pi*(520+40*j)*q)*np.exp(-q*45),t+.12+j*.3,.10)
    if k=='off':
        for j in range(2):q=tt(.03);put(bp(ns(q),1500,6000)*np.exp(-q*200),t+.25+j*.5,.09)
    if k=='buzz':buzz(t,.34,.30);buzz(t+.46,.30,.30)
    if k=='yes':
        for f,g in((130.8,.5),(196,.4),(261.6,.35),(329.6,.32),(392,.2)):q=tt(2.6);put(np.sin(2*np.pi*f*q+.3*np.sin(2*np.pi*f*2*q))*np.minimum(1,q*14)*np.exp(-q*1.1),t,g*.17)
        hit(t,.45)
    if k=='icon':q=tt(.5);put(np.sin(2*np.pi*784*q)*np.exp(-q*8)+.6*np.sin(2*np.pi*1175*q)*np.exp(-q*7),t,.08)
v,_=sf.read(D+'voice.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N]
w=np.convolve(np.abs(v),np.ones(9600)/9600,'same');duck=1-.55*np.clip(w/.03,0,1)   # effects drop under the voice
o=np.tanh(verb(S)*.62*duck+v*1.5);f=int(.12*SR);o[-f:]*=np.linspace(1,0,f);sf.write(D+'final.wav',o,SR);print('ok',np.abs(o).max())
