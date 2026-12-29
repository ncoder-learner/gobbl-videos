import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1229-bagel/',9);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];dur=T['dur']
CH=s(2)-.05;TW0=s(3)+.35;TW1=e(3)+.3;PL=s(4)-.02;Q=s(6)-.05
def saw(a,b,g,r=5.2):
    n=int((b-a)*r)
    for i in range(n):d=.9/r;q=tt(d);put(bp(ns(q),700,4200)*np.sin(np.pi*q/d)**1.5*(.6+.4*np.sin(2*np.pi*70*q)),a+i/r,g*(1 if i%2 else .75))
saw(0,e(1),.16);saw(TW0,TW1,.17);saw(Q+.6,dur-.6,.12);thud(0,.35)
# soft upright bass walk, sleepy bakery
bs=[98,116.5,130.8,146.8,130.8,116.5,98,87.3];b=.42
for k in range(int(dur/b)):pluck(k*b,bs[k%8],.17,.8);(tick(k*b+b/2,.04))
for f,a in((196,.006),(233.1,.005),(293.7,.005)):bowed(f,a,0,PL,.6,.1)
for f,a in((196,.012),(246.9,.010),(293.7,.010),(392,.006)):bowed(f,a,PL+.1,dur,.15,.5)
for j in range(3):tick(e(1)+j*(CH-e(1))/3,.4);clunk(e(1)+j*(CH-e(1))/3,.13)
whoosh(CH-.02,.2,.2,900,8000);clunk(CH+.16,.6);thud(CH+.17,.6)
q=tt(.6);put(bp(ns(q),300,2600)*(q/.6)*np.exp(-q*2)*(.5+.5*np.sin(2*np.pi*31*q)),PL,.35);boom(PL+.12,.55);whoosh(PL+.1,.2,.7,200,2500)
for a in(s(5)+.05,):boom(a,.3)
whoosh(Q,.2,.5,200,3000);thud(Q+.5,.5)
finish()
