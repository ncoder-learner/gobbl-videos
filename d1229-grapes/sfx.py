import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1229-grapes/',13);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];dur=T['dur']
F0=L[4]['words'][2]['s']-.25;E0=s(5)-.05;EW=e(5)+.02
whoosh(0,.3,.55,150,2500);thud(.42,.4)
# party behind a wall, murmuring, cut dead when the grapes are gone
x=tt(E0);put(bp(ns(x),200,700)*(.6+.4*np.sin(2*np.pi*2.7*x+np.sin(x*3)))*.5,0,.05)
for k in range(int(E0)):tick(k,.30);clunk(k,.05);tick(k+.5,.14) if k+.5<E0 else None
for f,a in((110,.016),(130.8,.012),(164.8,.010)):bowed(f,a,.2,F0,.6,.1)
for j in range(2):bell(s(2)+j*.8,.42,174.6)
end=F0-.25;a0=.55
for i in range(8):
    a=a0+(end-a0)*i/7.6;whoosh(a-.16,.07,.2,600,4000);q=tt(.06);put(np.sin(2*np.pi*(260*q+900*q*q))*np.exp(-q*50),a,.16)
boom(F0,.8);n=int((E0-F0)*46)
for j in range(n):
    q=tt(.09);f=rng.uniform(110,260);put((np.sin(2*np.pi*f*q)*np.exp(-q*45)+.5*bp(ns(q),200,1500)*np.exp(-q*70)),F0+.05+j/46+.01*rng.random(),.16*rng.uniform(.5,1))
q=tt(E0-F0);put(bp(ns(q),60,900)*np.clip(q*4,0,1),F0,.10)
clunk(E0+.02,.25);whoosh(EW-.22,.22,.35,300,5000)
def chew(at,g,n=3):
    for j in range(n):q=tt(.12);put(bp(ns(q),500,3600)*np.sin(np.pi*q/.12)**2*(.5+.5*rng.random()),at+j*.22,g)
chew(EW+.12,.34,int(max(1,(s(6)-EW-.3)/.22)))
t1=e(6)+.08;q=tt(.12);put(np.sin(2*np.pi*150*q)*np.exp(-q*40),t1+.62,.5);thud(t1+.62,.3);thud(t1+.8,.15)
for k in range(int(E0)+1,int(dur)+1):tick(k,.26)
finish()
