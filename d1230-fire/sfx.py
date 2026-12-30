import sys;sys.path.insert(0,'kit')
import foley as K
from foley import *
T,L=start('d1230-fire/',17);SR=K.SR;rng=K.rng;C=T['cuts'];dur=T['dur']
def crunch(at,g):
    for j in range(6):q=tt(.05);put(bp(ns(q),700,8000)*np.exp(-q*75)*(.5+rng.random()),at+j*.036,g)
# fire: low roar plus crackle, louder until the blast, quiet when we are on Doug drinking
def roar(a,b,g):
    q=tt(b-a);put(bp(ns(q),50,700)*(.75+.25*np.sin(2*np.pi*7*q+np.sin(q*19)))*np.clip(q*60,0,1)*np.clip((b-a-q)*60,0,1),a,g)
    for _ in range(int((b-a)*34)):z=tt(.018);put(bp(ns(z),1500,9000)*np.exp(-z*260),a+rng.random()*(b-a),.5*rng.random()*g/.4)
roar(0,C[2],.42);roar(C[2],C[3],.13);roar(C[3],C[5],.42);roar(C[5],C[6],.2)
q=tt(C[7]-C[6]);put(bp(ns(q),40,2200)*(.2+(q/q[-1])**2),C[6],.8);put(np.sin(2*np.pi*(60*q+260*q*q))*(q/q[-1])**2,C[6],.25)
boom(0,.6);braam(0,.10,.9)
for c in C[1:7]:whoosh(c-.08,.12,.14,400,6000);boom(c-.01,.16)
# the straw
d=C[3]-C[2]-.04;q=tt(d);put(bp(ns(q),700,4200)*(.35+.65*(np.sin(2*np.pi*31*q+6*q*q)>0))*np.clip(q*20,0,1),C[2]+.02,.42);put(np.sin(2*np.pi*(190*q+110*q*q))*(np.sin(2*np.pi*31*q)>0),C[2]+.02,.07)
clunk(C[4]+.02,.35);q=tt(.25);put(np.sin(2*np.pi*410*q)*np.exp(-q*14)+.6*np.sin(2*np.pi*987*q)*np.exp(-q*18),C[4]+.02,.10);q=tt(.16);put(bp(ns(q),2500,9000)*np.exp(-q*18),C[4]+.38,.35)
# pulse, sixteenth notes, stops at the blast
k=0
while k*.13<C[6]:q=tt(.12);put(np.sin(2*np.pi*(55*q+2*(1-np.exp(-q*40))))*np.exp(-q*22),k*.13,.17 if k%2==0 else .08);k+=1
q=tt(.8);put(np.tanh(bp(ns(q),25,2400)*3)*np.exp(-q*5),C[7]-.05,.95);boom(C[7]-.05,1.2)
q=tt(.9);put(bp(ns(q),1200,6000)*np.exp(-q*3),C[7]+.15,.05)
crunch(C[7]+.60,.55);clunk(C[7]+.9,.12)
# the fire steps back while anyone talks, or the words get lost
g=np.ones(len(K.S))
for l in L:
    a,b=int((l['s']-.03)*SR),int((l['e']+.04)*SR);g[max(0,a):b]=.34
n=int(.03*SR);g=np.convolve(g,np.ones(n)/n,'same');K.S[:]=K.S*g
finish()
