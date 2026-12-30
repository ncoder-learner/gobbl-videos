import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1230-steaks/',31);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];w=lambda i,j:L[i]['words'][j]['s'];dur=T['dur']
RW=w(2,10)+.34;RE=RW+.42;Q=s(6)-.16;f1=w(3,1);pl=w(3,3);sn=w(3,7);f5=s(5)-.16
def siz(at,g,d=1.1):
    q=tt(d);x=bp(ns(q),2600,11000)*(.55+.45*np.clip(bp(ns(q),2,30)*6,-1,1));put(x*(np.exp(-q*3.2)+.10)*np.clip(q*60,0,1)*np.clip((d-q)*6,0,1),at,g);thud(at,.5*min(1,g*3))
def bed(a,b,g):
    q=tt(b-a);put(bp(ns(q),2200,10000)*np.clip(q*8,0,1)*np.clip((b-a-q)*12,0,1),a,g)
    for _ in range(int((b-a)*16)):z=tt(.03);put(bp(ns(z),1500,8000)*np.exp(-z*190),a+rng.random()*(b-a),.25*rng.random())
bed(0,RW,.030);bed(RE,f5,.030);bed(Q+.2,dur,.034)
siz(0,.3);siz(.37,.34);clunk(.87,.3);thud(.87,.5)                       # two in, one on the board
whoosh(1.30,.10);thud(2.2,.35);clunk(2.3,.35);thud(2.74,.35)
for a in(3.05,3.24):whoosh(a,.12);siz(a+.42,.26,.8)
for a in(4.62,4.80):whoosh(a,.12);thud(a+.42,.35)
siz(5.64,.3,.8);whoosh(5.92,.12);siz(6.30,.24,.6)
a=w(2,10);braam(a,.16,.6);boom(a,.45)
q=tt(RE-RW);put(bp(ns(q),400,5000)*(q/q[-1])**1.5*(.6+.4*np.sin(2*np.pi*(18*q+40*q*q))),RW,.35);put(np.sin(2*np.pi*(700*q-600*q*q))*np.sin(np.pi*q/q[-1]),RW,.05);thud(RE,.5);siz(RE+.02,.22,.7)
whoosh(f1-.05,.14);siz(f1+.40,.3);whoosh(pl,.14);thud(pl+.45,.4);whoosh(sn-.05,.14);siz(sn+.40,.34)
whoosh(s(4)-.16,.12);thud(s(4)+.26,.4);siz(w(4,3)+.32,.32);whoosh(w(4,5)-.02,.12);siz(w(4,5)+.4,.3)
for a in(f5,s(5)-.04):whoosh(a,.12);thud(a+.36,.4)
for a in(s(5)+.42,):boom(a,.35)
for i in range(5):
    a=Q+.26+i*.13;(siz(a,.28,.8) if i<2 else (clunk(a,.3),thud(a,.4)))
for a in(2.95,4.35,5.85,6.38,f1-.1,s(4)-.16,f5):beep(a,.045,1320,.06)
# music: dusty desert guitar figure, A minor, one long bowed note under it
b=.245;fg=[110,164.8,220,261.6,220,164.8,98,146.8,196,246.9,196,146.8]
for k in range(int(dur/b)):
    if RW<k*b<RE:continue
    pluck(k*b,fg[k%12],.10 if k%6==0 else .05,.8)
bowed(55,.03,0,RW,.3,.1);bowed(55,.03,RE,dur,.2,.4)
if 1:
    t0=e(6)+.1;j=0
    while t0+j*.25<dur-.15:tick(t0+j*.25,.34);clunk(t0+j*.25,.10);j+=1
finish()
