import json,numpy as np,soundfile as sf
L=json.load(open('d1226-octopus/timing.json'))['lines'];m,SR=sf.read('d1226-octopus/mix.wav');v,_=sf.read('d1226-octopus/voice.wav');N=len(m);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)

def spring(at,g,f=240):x=tt(.5);put(np.sin(2*np.pi*(f*x+260*x*x+9*np.sin(2*np.pi*13*x)/6))*np.exp(-x*6),at,g)
def gulp(at,g):x=tt(.13);put(np.sin(2*np.pi*(190*x-420*x*x))*np.exp(-x*20)+.3*bp(ns(x),150,900)*np.exp(-x*35),at,g)
def beat(at,g):
    for o,k in((0,1),(.12,.7)):x=tt(.2);put(np.sin(2*np.pi*(52*x+3*(1-np.exp(-x*40))))*np.exp(-x*20),at+o,g*k)
E=[l['s'] for l in L]
slam(0,.5);x=tt(E[1]);put(bp(ns(x),500,3200)*(.5+.5*np.sin(2*np.pi*11*x)**2)*np.minimum(1,(x[-1]-x)*20),0,.22)
q=.1
while q<E[1]-.1:gulp(q,.5);q+=.242
for i in(1,2,3,4,5,6):wh(E[i]-.03,.35);slam(E[i]-.02,.35+.08*i)
for k in range(3):beat(E[1]+.1+k*.42,1.0)
q=E[2];d=.3
while q<E[3]-.05:beat(q,.9);q+=d;d=max(.15,d*.86)
q=E[3]
while q<E[4]-.03:
    x=tt(.03);put(bp(ns(x),1500,7000)*np.exp(-x*130),q,.45);q+=.031
for i in range(8):x=tt(.16);put((np.sin(2*np.pi*1318*x)+.5*np.sin(2*np.pi*1976*x))*np.exp(-x*22),E[3]+i*.13,.13)
x=tt(E[5]-E[4]);put(np.sign(np.sin(2*np.pi*(72+30*x)*x))*.35+bp(ns(x),200,2500)*.3,E[4],.3);
for i in range(9):x=tt(.06);put(np.sin(2*np.pi*(2300+170*(i%4))*x)*np.exp(-x*60),E[4]+.05+i*.09,.16)
spring(E[5],.35,300);slam(E[5]+.14,.8)
x=tt(E[7]-E[6]);k=x/x[-1];put(sum(np.sin(2*np.pi*np.cumsum(f*(1+.5*k+.06*np.sin(2*np.pi*7*x)))/SR) for f in(330,415,494,660))*.25*np.minimum(1,x*20),E[6],.4)
x=tt(.3);put(np.sin(2*np.pi*(900*x-1350*x*x))*np.exp(-x*5),E[7]-.01,.4);slam(E[7],.6)
for i in range(2):x=tt(.05);put(np.sin(2*np.pi*(3100-500*i)*x)*np.exp(-x*70),E[7]+.2+i*.16,.06)
x=tt(.14);put(np.sin(2*np.pi*(700*x+2200*x*x))*np.exp(-x*30),E[8]+.8,.3)
D=E[9]-.08
for i,n in enumerate((55,51,48,43)):
    x=tt(1.3);f=440*2**((n-69)/12);put(sum(np.sin(2*np.pi*f*h*x+.3*np.sin(2*np.pi*5*x))/h for h in range(1,7))*np.minimum(1,x*14)*np.exp(-x*1.6),D+i*.02,.045)
x=tt(E[10]+.72-D);put(bp(ns(x),1800,7000)*.35*np.minimum(1,x*6)*np.minimum(1,(x[-1]-x)*12),D,.12);slam(D,.4)
x=tt(.4);k=x/.4;put(np.sin(2*np.pi*.5)+np.sin(2*np.pi*(400*D*0+500*x+0*x)),0,0)
P=E[9]+.62;x=tt(.1);put(np.sin(2*np.pi*(420*x+1500*x*x))*np.exp(-x*30),P,.25)
Z=E[10]+.72+.32;x=tt(.15);put(np.sin(2*np.pi*(600*x+2600*x*x))*np.exp(-x*26),Z,.6);slam(Z,.6);x=tt(.2);put(np.sin(2*np.pi*(300*x+1800*x*x))*(x/.2),Z+.02,.35)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.5*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f);sf.write('d1226-octopus/final.wav',o,SR)
