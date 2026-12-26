import json,numpy as np,soundfile as sf
L=json.load(open('v14/timing.json'))['lines'];v,SR=sf.read('v14/voice2.wav');N=len(v);m=v*1.0;Q=json.load(open('v14/timing.json'));D,B=Q['D'],Q['B'];MU=np.zeros(N);S=np.zeros(N);rng=np.random.default_rng(3)
def bp(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f>a)*1/(1+(f/b)**4)**.5,len(x))
tt=lambda d:np.arange(int(d*SR))/SR;ns=lambda x:rng.normal(size=len(x))
def put(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:S[i:i+n]+=x[:n]*g
w=lambda i,j:L[i]['words'][j]['s'];s=lambda i:L[i]['s']
def slam(at,g):x=tt(.6);put(np.sin(2*np.pi*(46*x+3*(1-np.exp(-x*25))))*np.exp(-x*9)+bp(ns(x),200,3500)*np.exp(-x*26)*.7,at,g)
def wh(at,g=.24):x=tt(.16);put(bp(ns(x),700,5000)*np.sin(np.pi*x/.16)**2,at-.06,g)


def mu(x,at,g):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:MU[i:i+n]+=x[:n]*g
hz=lambda n:440*2**((n-69)/12)
def env(x,d,a=.01,r=.05):return np.minimum(1,x/a)*np.minimum(1,np.maximum(0,d-x)/r)
ding=L[3]['e']+.12
# falling: wind that rises, sub drone, alarm, rattles
x=tt(ding);k=x/ding;W=bp(ns(x),180,700)*(.5+.6*k)+bp(ns(x),900,4200)*(.12+.5*k);put(W*(.75+.25*np.sin(2*np.pi*3.1*x))*env(x,ding,.02,.03),0,.55)
fd=38+10*k;put(np.tanh(2*np.sin(2*np.pi*np.cumsum(fd)/SR))*env(x,ding,.02,.03),0,.2)
f=150+520*k**1.5;put((np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.06)/SR))*env(x,ding,.3,.03)*k,0,.09)
for t0 in np.arange(0,ding-.2,.483):
    x=tt(.2);put(np.sign(np.sin(2*np.pi*(620 if int(t0/.483)%2 else 780)*x))*env(x,.2),t0,.05)
for t0 in np.arange(.05,ding-.05,.137):x=tt(.05);put(bp(ns(x),300,2400)*np.exp(-x*70),t0+rng.uniform(0,.03),.3)
slam(0,.4);x=tt(.5);put(np.sin(2*np.pi*(1900*x-1500*x*x))*np.exp(-x*7)*np.sign(np.sin(2*np.pi*55*x)),0,.12)
J=w(1,2);slam(J+.02,1.0);x=tt(.5);put((np.sin(2*np.pi*310*x)+.6*np.sin(2*np.pi*842*x)+.4*np.sin(2*np.pi*1390*x))*np.exp(-x*11),J+.02,.45)
slam(s(2)+.08,.85);wh(w(2,4),.4);wh(s(3),.5)
# ding, silence
slam(ding,.35)
for f0,g in((1318,.4),(2637,.18),(3951,.08)):x=tt(1.4);put(np.sin(2*np.pi*f0*x)*np.exp(-x*3.6),ding+.18,g*.8)
for i in range(6):x=tt(.05);put(bp(ns(x),500,3000)*np.exp(-x*60),ding+.02+i*.06,.25)
# doors + heavenly pad
do=w(5,2);x=tt(.55);put(bp(ns(x),200,1200)*np.sin(np.pi*x/.55),do,.3);slam(do+.52,.25)
pe=D-do;x=tt(pe)
for n in(60,64,67,72,76,79):
    for dt in(-.12,0,.12):mu(np.sin(2*np.pi*hz(n+dt*.6)*x+.6*np.sin(2*np.pi*5*x)*.3)*np.minimum(1,x/.35)*np.minimum(1,(pe-x)/.08),do,.022)
for i,n in enumerate((84,88,91,96,100)):x=tt(.9);mu(np.sin(2*np.pi*hz(n)*x)*np.exp(-x*5),do+.1+i*.07,.06)
for i in range(4):x=tt(.07);put(bp(ns(x),120,900)*np.exp(-x*45),s(6)+.1+i*.21,.5)
sn=w(7,2)
for o,g in((0,.7),(.07,.5)):x=tt(.05);put(bp(ns(x),1200,7000)*np.exp(-x*75),sn+.02+o,g)
x=tt(.5);put(np.sin(2*np.pi*(880*x+240*x*x))*np.exp(-x*8),w(8,4),.22);put(np.sin(2*np.pi*(1320*x))*np.exp(-x*8),w(8,4)+.07,.18)
rs=D-s(8);x=tt(rs);kk=x/rs;put(bp(ns(x),600,7000)*kk**2.2*(x<rs-.09),s(8),.55);put(np.sin(2*np.pi*(180*x+520*x*x/rs))*kk**2*(x<rs-.09),s(8),.14)
# the drop: 132 bpm
AE=17.0;seq=[45,45,45,57,45,45,48,50];CH=[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]]
def kick():x=tt(.28);return np.sin(2*np.pi*(47*x+5.2*(1-np.exp(-x*32))))*np.exp(-x*10)
def clap():x=tt(.18);return bp(ns(x),900,6000)*(np.exp(-x*28)+.6*np.exp(-((x-.012)%.02)*200)*(x<.04))
duck=np.ones(N);BA=np.zeros(N)
for q in range(int(AE)):
    t0=D+q*B;br=q in(11,)
    if not br:mu(kick(),t0,.95);i=int(t0*SR);n=int(.2*SR);duck[i:i+n]=np.minimum(duck[i:i+n],np.linspace(.15,1,len(duck[i:i+n])))
    if q%2:mu(clap(),t0,.5)
    for h in(.5,)+((.25,.75) if q%4>1 else ()):x=tt(.05);mu(bp(ns(x),6500,11500)*np.exp(-x*70),t0+h*B,.42)
root=[33,29,36,31]
for q in range(int(AE*2)):
    b_=q/2;c=int(b_//4)%4;d=B*.42;x=tt(d);f=hz(root[c]+(12 if q%4==3 else 0));y=np.tanh(2.2*(np.sin(2*np.pi*f*x)+.5*np.sin(4*np.pi*f*x)))*env(x,d,.004,.02);i=int((D+b_*B)*SR);n=min(len(y),N-i);BA[i:i+n]+=y[:n]*.34
for q in range(int(AE/4)+1):
    for o in(0,.75,1.5,2.5,3.25):
        if q*4+o>=AE:continue
        d=.24;x=tt(d);y=sum(sum(np.sin(2*np.pi*hz(n+12)*h*x*(1+dt))/h for h in range(1,7)) for n in CH[q%4] for dt in(-.003,.003));y=y*np.exp(-x*9)*env(x,d,.003,.03);i=int((D+(q*4+o)*B)*SR);n=min(len(y),N-i);BA[i:i+n]+=y[:n]*.034
MU+=BA*duck
for b0 in(0,2,4,9.5,12):wh(D+b0*B,.55)
slam(D,1.0);slam(D+7.7*B,1.1);slam(D+12*B,.8)
for b0 in(.95,1.15,1.35):x=tt(.1);put(np.sin(2*np.pi*(500*x+1800*x*x))*np.exp(-x*32),D+b0*B,.35)
for i in range(16):x=tt(.03);put(np.sin(2*np.pi*(900+70*i)*x)*np.exp(-x*110),D+(2.45+.95*(i/16)**1.4)*B,.22)
x=tt(.5);put((np.sin(2*np.pi*1568*x)+.6*np.sin(2*np.pi*2093*x))*np.exp(-x*8),D+3.42*B,.25)
for i in range(5):x=tt(.1);put(np.sin(2*np.pi*(420+90*i)*x)*np.exp(-x*30),D+(4.45+i*.24)*B,.4);wh(D+(4.5+i*.24)*B,.18)
for b0 in(10.0,10.75):wh(D+b0*B,.5)
i0=int((D+AE*B)*SR);x=np.arange(N-i0)/SR
for i,n in enumerate((69,72,76,81)):y=tt(1.0);mu(sum(np.sin(2*np.pi*hz(n)*h*y)/h for h in(1,2,3))*np.exp(-y*4),D+AE*B,.06)
# elevator music, then uh oh
E0=s(16)-.1;fn=L[16]['words'][-1]['s']+.3
for i,n in enumerate((67,71,74,76,74,71,69,72)):
    t0=E0+i*.23
    if t0<fn-.05:y=tt(.4);mu((np.sin(2*np.pi*hz(n)*y+1.2*np.exp(-y*8)*np.sin(2*np.pi*hz(n)*2*y)))*np.exp(-y*7),t0,.15);y=tt(.05);mu(bp(ns(y),5000,10000)*np.exp(-y*60),t0+.115,.2)
slam(fn,1.1);x=tt(.4);put(np.sin(2*np.pi*(1700*x-1300*x*x))*np.sign(np.sin(2*np.pi*48*x))*np.exp(-x*6),fn,.22);x=tt(N/SR-fn);put(bp(ns(x),200,3000)*(x/x[-1]),fn,.6)
ev=np.abs(v);qq=int(.06*SR);ev=np.clip(np.convolve(ev,np.ones(qq)/qq,'same')/.05,0,1);m=m*1.3+MU*.58*(1-.35*ev);S*=1-.5*ev*(np.arange(N)/SR<ding)
e=np.abs(v);q=int(.05*SR);e=np.convolve(e,np.ones(q)/q,'same');S*=1-.5*np.clip(e/.05,0,1)
o=np.tanh((m+S)*1.05);f=int(.006*SR);o[-f:]*=np.linspace(1,0,f);sf.write('v14/final.wav',o,SR)
