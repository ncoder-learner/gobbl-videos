import json,numpy as np,soundfile as sf
L=json.load(open('d1226-purple/timing.json'))['lines'];m,SR=sf.read('d1226-purple/mix.wav');v,_=sf.read('d1226-purple/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)


def gulp(at,g):x=tt(.2);put(np.sin(2*np.pi*(230*x-480*x*x))*np.exp(-x*14),at,g);put(np.sin(2*np.pi*(80*x))*np.exp(-x*20),at+.1,g)
LA=s(7)-.02;HIT=LA+.4;GU=HIT+.2
x=tt(LA);k=x/LA;f=70+90*k**2;ph=np.cumsum(f)/SR;put((np.sin(2*np.pi*ph)+.5*np.sin(2*np.pi*ph*2.01)+.35*np.sin(2*np.pi*ph*3.02))*(.55+.45*np.sin(2*np.pi*(9+5*k)*x))*(.12+.16*k)+bp(ns(x),400,3000)*.05*(1+k),0,.34)
slam(0,.45)
for i in range(1,7):wh(s(i)-.03,.24 if i%2==0 else .12)
for k,i in enumerate((2,4,6)):slam(s(i)-.02,.25+.08*k)
x=tt(.6);k=x/.6;put(np.sin(2*np.pi*np.cumsum(1500-1250*k)/SR)*(1-k)*.45+bp(ns(x),300,6000)*np.sin(np.pi*k)*.6,LA,.7);slam(LA,.9)
gulp(GU-.04,1.0);x=tt(1.0);put(np.sin(2*np.pi*(38*x+4*(1-np.exp(-x*18))))*np.exp(-x*4)+bp(ns(x),60,900)*np.exp(-x*7)*.7,GU+.06,.75)
for q in(GU+.55,GU+.68):x=tt(.05);put(np.sin(2*np.pi*3000*x)*np.exp(-x*70),q,.06)
B=s(9)+.12;x=tt(.38);put(np.sign(np.sin(2*np.pi*(120*x-60*x*x)+2*np.sin(2*np.pi*23*x)))*np.sin(np.pi*x/.38)**.6*.35,B,.55)
x=tt(.7);put((np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x))*np.exp(-x*7),s(9)+.3,.13)
for i in(8,10):wh(s(i)-.03,.12)
x=tt(.3);k=x/.3;put(np.sin(2*np.pi*np.cumsum(90+200*k)/SR)*k*.4,N/SR-.33,.5)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.8*np.clip(e/.03,0,1);m=m+.45*v
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1226-purple/final.wav',o,SR)
