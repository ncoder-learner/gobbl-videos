import re
src=open('v11/sfx.py').read().replace('v11/','v10/');head=src[:src.index('def plop')];tail=src[src.index("e=np.abs(v)"):]
exec(head)
def chomp(at,g):x=tt(.085);put(bp(ns(x),900,8000)*np.exp(-x*40)*(rng.random(len(x))>.5)+.4*np.sin(2*np.pi*(170*x-500*x*x))*np.exp(-x*35),at,g)
def spring(at,g,f=240):x=tt(.5);put(np.sin(2*np.pi*(f*x+260*x*x+9*np.sin(2*np.pi*13*x)/6))*np.exp(-x*6),at,g)
def squish(at,d,g):x=tt(d);put(bp(ns(x),200,2200)*(.35+.65*np.sin(2*np.pi*17*x)**2)*np.sin(np.pi*x/d)**.6,at,g)
slam(.09,.6);x=tt(.4);put(bp(ns(x),2500,9500)*(rng.random(len(x))>.75)*np.exp(-x*9),.09,.35)
t2,t3,t4,t5=s(2)-.03,s(3)-.03,s(4)-.03,s(5)-.03;tU=s(6)+.42;tR=s(7)-.06;tN=s(7)+.38;tS=s(8);tC=s(9)-.05
for c in[w(0,5)-.05,s(1)-.03,t2,w(2,7)-.04,t3,t4,t5,w(5,3)-.04,w(5,7)-.04,s(6)]:wh(c)
spring(w(1,3)-.04,.22,200)
q=t2+.28
while q<w(2,7)-.05:chomp(q,.6);q+=.1
x=tt(.5);put(np.sin(2*np.pi*(180*x+140*x*x))*np.sin(2*np.pi*22*x)**2*.7,w(2,7)-.02,.2)
spring(w(3,3)-.06,.26,260);squish(w(3,3)-.06,.45,.3);spring(w(4,3)-.06,.28,330);squish(w(4,3)-.06,.45,.34)
squish(t5+.05,s(6)-t5,.3);x=tt(s(6)-t5);k=x/x[-1];put(np.sin(2*np.pi*np.cumsum(110+240*k+10*np.sin(2*np.pi*9*x))/SR)*.5*k,t5,.18)
slam(s(6)+.34,.75);x=tt(.07);put(np.sin(2*np.pi*1500*x)*np.exp(-x*90),s(6)+.35,.5);x=tt(.4);put(np.sin(2*np.pi*(300*x+1700*x*x))*np.minimum(1,x*20)*(1-x/.4),tU,.24);wh(tU+.06,.6)
slam(tR,.95);x=tt(.8);put(bp(ns(x),300,5000)*np.exp(-x*6)*(.6+.4*rng.random(len(x))),tR,.5)
x=tt(1.0)
for i,h in enumerate([523,659,784,1047]):put(np.sin(2*np.pi*h*x)*np.exp(-x*5),tN+i*.045,.1)
x=tt(.85);k=x/.85;put((bp(ns(x),500,4200)*(.45+.55*np.sin(2*np.pi*(19+16*k)*x)**2)+.5*np.sin(2*np.pi*np.cumsum(260+900*k*k)/SR))*np.minimum(1,x*14)*np.minimum(1,(.85-x)*22),tS+.06,.42);x=tt(.12);put(np.sin(2*np.pi*(500*x+2600*x*x))*np.exp(-x*28),tS+.9,.45)
x=tt(.12);put(np.sin(2*np.pi*(400*x+1500*x*x))*np.exp(-x*30),tC,.3);x=tt(.9);put((np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x))*np.exp(-x*5),tC+.4,.16)
exec(tail)
