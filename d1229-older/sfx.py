import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1229-older/',7);SR=K.SR;rng=K.rng;s=lambda i:L[i]['s'];e=lambda i:L[i]['e'];dur=T['dur']
A1=s(1)+.12;A2=s(3)-.02;Q1=s(2)-.6;Q2=s(4)-.32
# quiet plucked figure in D minor, like a museum after hours
seq=[146.8,220,293.7,349.2,293.7,220];b=.25
for k in range(int(dur/b)):
    f=seq[k%6]*(1 if (k//12)%2==0 else .8909);pluck(k*b,f,.055 if k%3 else .085)
for f,a in((73.4,.02),(110,.012)):bowed(f,a,0,dur,.2,.1)
q=tt(.8);put(bp(ns(q),500,2600)*np.exp(-q*3)*(.5+.5*np.sin(2*np.pi*23*q)),0,.10);thud(0,.45)   # crust tearing
for a in(A1,A2):
    for d,g in((0,.35),(.05,.28),(.09,.4)):clunk(a+d,g)
    boom(a+.05,.5);clunk(a+.18,.22);whoosh(a-.02,.12)
for a in(Q1,Q2):whoosh(a-.03,.2,.45,150,2600);thud(a+.38,.5)
for j in range(9):clunk(s(2)+.1+j*.17+.05*rng.random(),.07)                     # popcorn
t0=e(4)-.05;j=0
while t0+j*.25<s(5)-.05:tick(t0+j*.25,.35);clunk(t0+j*.25,.12);j+=1
boom(s(5)-.05,.35);boom(dur-.35,.0)
finish()
