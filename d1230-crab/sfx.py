import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1230-crab/',41);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];w=lambda i,j:L[i]['words'][j]['s'];dur=T['dur']
C1=s(1)-.10;GO=w(1,3)-.08;NO=w(1,5)-.04;C2=s(2)-.06;PK=w(2,3)-.05;C3=s(3)-.08;FS=w(3,2)-.12;DYE=w(3,6)+.04;C4=s(4)-.06;C5=e(4)+.22;TK=s(5)
def crunch(at,g,n=6):
    for j in range(n):q=tt(.05);put(bp(ns(q),700,8500)*np.exp(-q*75)*(.5+rng.random()),at+j*.034,g)
def squish(at,g,d=.35):q=tt(d);put(bp(ns(q),180,1900)*np.sin(np.pi*q/d)**2*(.5+.5*np.sin(2*np.pi*(24*q+20*q*q))),at,g)
crunch(0,.55,9);crunch(.3,.25,5);squish(.12,.5,.6);thud(0,.3);whoosh(.68,.2,.4,200,4000)
for a in(C1,GO):squish(a,.55);clunk(a+.05,.16)
whoosh(NO,.22,.22,500,6000)
squish(C2,.35,PK-C2);squish(PK,.7,.4);q=tt(.12);put(np.sin(2*np.pi*(150*q+900*q*q))*np.exp(-q*22),PK+.32,.22);whoosh(PK,.12)
thud(C3+.18,.5);whoosh(C3-.03,.12)
thud(FS,.9);boom(FS,.3)
for j,a in enumerate((.0,.24,.48,.7)):q=tt(.07);put(bp(ns(q),200,2600)*np.exp(-q*42),FS+a,.55*(.6**j))   # flop
for j in range(4):q=tt(.07);put(bp(ns(q),200,2600)*np.exp(-q*42),FS+.62+.35*(j+1),.5*(.55**j))
q=tt(1.35);put(bp(ns(q),250,2600)*(.6+.4*np.sin(2*np.pi*(9*q+4*np.sin(q*7))))*np.clip(q*12,0,1)*np.clip((1.35-q)*10,0,1),DYE,.26)
for j in range(16):q=tt(.05);f=rng.uniform(300,800);put(np.sin(2*np.pi*(f*q+f*2.5*q*q))*np.exp(-q*55),DYE+.05+rng.random()*1.2,.07)
whoosh(C4-.05,.18,.6,120,1600)
clunk(C5,.5);tick(C5+.02,.6);q=tt(dur-C5);put(np.sin(2*np.pi*120*q)*np.exp(-q*1.2),C5,.018)
a=C4+.35
while a<TK-.2:crunch(a,.16 if a<C5 else .34,4);a+=.30
a=e(5)+.16
while a<dur-.12:crunch(a,.42,5);a+=.27
for j in range(5):clunk(TK+.1+j*.42,.05)
# music: late night detective guitar with a slow wobble, finger snaps on two and four
def gtr(at,f,g,d=1.3):q=tt(d);put((np.sin(2*np.pi*f*q)+.5*np.sin(4*np.pi*f*q)+.25*np.sin(6*np.pi*f*q))*np.exp(-q*2.6)*np.minimum(1,q*300)*(.72+.28*np.sin(2*np.pi*6.2*q)),at,g)
def snap(at,g):q=tt(.05);put(bp(ns(q),1500,5200)*np.exp(-q*130),at,g)
b=.40;ph=[(0,110),(1,130.8),(2,164.8),(2.5,155.6),(3,146.8),(4,110),(5,103.8),(6,98),(7,103.8)]
for bar in range(int(dur/(8*b))+1):
    for k,f in ph:
        at=(bar*8+k)*b
        if at<dur-.2 and not(C4-.1<at<C5):gtr(at,f,.075)
    for k in range(1,8,2):
        at=(bar*8+k)*b
        if at<dur-.1 and not(C4-.1<at<C5):snap(at,.16)
bowed(220,.010,C4,C5,.3,.05,6.5);bowed(233.1,.010,C4,C5,.3,.05,6.1)
finish()
