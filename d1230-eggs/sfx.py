import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1230-eggs/',21);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];w=lambda i,j:L[i]['words'][j]['s'];dur=T['dur']
C2=s(2)-.22;C3=s(4)-.2;OP1=w(1,2)+.12;STOP=w(2,1)+.1;LET=w(2,7)-.02;OP2=w(3,8)-.12
# egg on wood: a dry rolling hum, plus little knocks when it wobbles
def roll(a,b,f,g):q=tt(b-a);put(bp(ns(q),160,1500)*(.35+.65*np.abs(np.sin(np.pi*f*q)))*np.clip(q*40,0,1)*np.clip((b-a-q)*40,0,1),a,g)
def knock(at,g):q=tt(.07);put((np.sin(2*np.pi*620*q)+.6*np.sin(2*np.pi*1130*q))*np.exp(-q*95)+bp(ns(q),900,5000)*np.exp(-q*160)*.5,at,g)
def crack(at,g=1.):
    for d,a in((0,.5),(.022,.35),(.05,.42),(.09,.2),(.14,.14)):q=tt(.05);put(bp(ns(q),1200,9000)*np.exp(-q*130),at+d,a*g);knock(at+d,.16*g)
    q=tt(.45);put(bp(ns(q),120,900)*np.sin(np.pi*q/.45)**2*(.5+.5*np.sin(2*np.pi*(9*q+14*q*q))),at+.12,.42*g);thud(at+.2,.22*g)
roll(0,OP1,4.6,.13);t=.12
while t<OP1:knock(t,.14);t+=.155+.03*rng.random()
crack(OP1);whoosh(C2-.05,.2,.3,300,5000);roll(C2,STOP,4.6,.15)
for k in range(2):clunk(STOP+k*.03,.35);thud(STOP,.3)
t=LET+.12;roll(LET+.05,OP2,1.7,.10)
while t<OP2-.05:knock(t,.10);t+=.25+.05*rng.random()
bowed(311.1,.012,LET+.2,s(3)+.5,.5,.4);crack(OP2,.9)
whoosh(C3-.05,.18,.3,300,5000)
for h in(.33,.49):
    at=C3+h;boom(at,.22);q=tt(.5);put(bp(ns(q),300,5000)*np.exp(-q*9),at,.42);q=tt(.3);put(np.sin(2*np.pi*(180*q+500*q*q))*np.exp(-q*12),at+.03,.22)
for j in range(26):
    q=tt(.05);f=rng.uniform(420,1100);put(np.sin(2*np.pi*(f*q+f*2*q*q))*np.exp(-q*60),C3+.55+j*.05+(j*j)*.004,.06)
clunk(C3+1.25,.2)
j=0
while e(4)+j*.25<s(5):tick(e(4)+j*.25,.32);clunk(e(4)+j*.25,.10);j+=1
DK=e(4)+.12
boom(DK+.1,.16);q=tt(.35);put(bp(ns(q),300,3500)*np.exp(-q*11),DK+.05,.32);q=tt(.35);put(bp(ns(q),400,5000)*np.exp(-q*9),DK+.5,.34);q=tt(.25);put(np.sin(2*np.pi*(220*q+700*q*q))*np.exp(-q*13),DK+.45,.22)
# music: low muted bass and a shaker, E minor
b=.29;bs=[82.4,0,82.4,98,0,110,98,0]
for k in range(int(dur/b)):
    f=bs[k%8]*(1 if (k//16)%2==0 else .8909)
    if f:pluck(k*b,f,.20,.5)
    tick(k*b+b/2,.05)
    if k%4==2:pluck(k*b,[329.6,392,493.9,440][(k//4)%4],.035,.7)
finish()
