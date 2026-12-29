D='d1229-kevin2/'
src=open('d1229-doug/sfx.py').read().replace('d1229-doug/',D);H=src[:src.index('# low string bed')].replace("*.012","*.006");TL=src[src.index("e=np.abs(v);k=int(.06*SR)"):]
B='''
e=lambda i:L[i]['e'];rd=lambda f:sf.read(D+f)[0]
def thump(at,g):q=tt(.22);put(np.sin(2*np.pi*(95*q+3*(1-np.exp(-q*50))))*np.exp(-q*24)+bp(ns(q),200,1800)*np.exp(-q*70)*.35,at,g)
def squeak(at,g,f=2300):q=tt(.10);put(np.sin(2*np.pi*(f*q+2600*q*q))*np.sin(np.pi*q/.1)+.0,at,g)
def step(at,g):q=tt(.09);put(bp(ns(q),60,900)*np.exp(-q*45),at,g)
def clang(at,g):q=tt(.8);put(sum(np.sin(2*np.pi*f*q)*np.exp(-q*a) for f,a in((412,6),(655,8),(1130,11),(1790,15)))*.4+bp(ns(q),300,3000)*np.exp(-q*30),at,g)
def buzz(at,d,g):q=tt(d);put(np.tanh(3*np.sin(2*np.pi*196*q)+2*np.sin(2*np.pi*247*q))*np.minimum(1,q*60)*np.minimum(1,(d-q)*30),at,g)
def bass(notes,a,b,st,g):
    at=a;i=0
    while at<b:q=tt(st*.9);f=55*2**(notes[i%len(notes)]/12);put((np.sin(2*np.pi*f*q)+.4*np.sin(4*np.pi*f*q))*np.exp(-q*5)*np.minimum(1,q*200),at,g);at+=st;i+=1
# funky walking bass under the attempts, dead stop when Lily shows up
bass([0,0,7,5,0,0,10,7],0,s(7)-.12,.25,.085)
at=0
while at<s(7)-.12:q=tt(.05);put(bp(ns(q),5000,12000)*np.exp(-q*80),at+.125,.07);at+=.25
for k in range(8):
    x_=.436*k+.436/2
    if x_<s(1)-.1:thump(x_,.42)
for k in range(6):squeak(.35+k*.57,.035,2100+130*(k%3))
boom(s(1)-.07,.35)
d1=s(2)-s(1)
for k in range(5):step(s(1)+k*.16,.5)
squeak(s(1)+d1*.33,.06);clang(s(1)-.07+d1*.76,.32);boom(s(1)-.07+d1*.76,.25)
boom(s(2)-.07,.35);d2=s(3)-s(2);Yl=rd('yell.wav')
def yell(at,d,g,o=0):
    y=Yl[int(o*SR):int((o+d)*SR)].copy();n=len(y);y*=np.minimum(1,np.arange(n)/900)*np.minimum(1,np.arange(n)[::-1]/3000);put(y,at,g)
yell(s(1)+.1,1.1,.10,2.2);yell(s(2)-.05,d2,.22,.4)
for k in range(6):step(s(2)+k*.3,.7)
clang(s(2)-.07+d2*.88,.36);boom(s(2)-.07+d2*.88,.3)

for k_ in(4,10):boom(w(0,k_)-.05,.32)
# the bite, the review, the ego
boom(s(3)-.07,.35);cb=w(3,3)-.05;yell(s(3)-.07,cb-s(3)+.07,.26,1.2)
for k in range(3):q=tt(.11);put(bp(ns(q),700,5200)*np.exp(-q*38)+np.sin(2*np.pi*150*q)*np.exp(-q*40)*.6,cb+k*.13,.34-.07*k)
yell(cb+.4,w(3,5)-cb-.4,.10,2.0) if w(3,5)-cb>.5 else None
def ding(at,g,a=1318.5,b=1975.5):
    for j,f in enumerate((a,b)):q=tt(.5);put(np.sin(2*np.pi*f*q)*np.exp(-q*9),at+j*.075,g)
for k in range(5):q=tt(.05);put(bp(ns(q),900,3800)*np.exp(-q*60),w(3,5)+k*.13,.09)
ding(w(3,9)-.06,.10);put(rd('two.wav'),s(4)+.02,.5)
ding(w(6,6)+.30,.10,1046.5,2093)
c3=w(5,2)-.1+.55;boom(s(5)-.07,.35);yell(s(5)-.07,c3-s(5)+.07,.42,.2)
for k in range(26):step(s(5)-.05+k*(c3-s(5))/26,.35)
q=tt(.09);put(np.sin(2*np.pi*(1500*q-7000*q*q))*np.exp(-q*30),c3,.05)
yell(c3,s(6)-c3,.05,1.0)
for k in range(5):q=tt(.05);put(np.sin(2*np.pi*5200*q)*np.sin(np.pi*q/.05)*(1+np.sin(2*np.pi*90*q)),c3+.15+k*.23,.02)
r4=w(6,6)-.12;boom(s(6)-.07,.4);yell(s(6)-.07,r4-s(6)+.07,.42,.8);q=tt(.6);put(np.sin(2*np.pi*110*q)*np.exp(-q*5)+np.sin(2*np.pi*116.5*q)*np.exp(-q*5),r4,.12);boom(r4,.35)
# Lily: silence, tiny shoes, one ball that gives up
for k in range(6):q=tt(.05);put(np.sin(2*np.pi*(1250*q+1400*q*q))*np.sin(np.pi*q/.05),s(7)+.05+k*.25,.045)
for k in range(5):thump(s(7)+.1+k*.628,.22)
Wy=rd('why.wav');put(Wy,s(8)-.02,.42)
a=s(8)+.45
for j,(dt,g) in enumerate(((.35,.5),(.62,.32),(.8,.2),(.92,.13),(1.0,.08))):thump(a+dt*.9,g*.8)
q=tt(.7);put(np.sin(2*np.pi*(196*q-45*q*q))*np.exp(-q*2)*np.minimum(1,q*20),s(8)+.5,.05)
# night
for k in range(9):
    at=s(9)+k*.24
    if at<s(10):q=tt(.12);put(np.sin(2*np.pi*4300*q)*(.5+.5*np.sign(np.sin(2*np.pi*42*q)))*np.sin(np.pi*q/.12),at,.022)
for k in range(4):q=tt(.09);put(np.sin(2*np.pi*(2600*q+500*q*q))*np.sin(np.pi*q/.09)*.6+bp(ns(q),2000,6000)*.3*np.sin(np.pi*q/.09),s(9)+.3+k*.42,.03)
def slurp(at,d,g):q=tt(d);put(bp(ns(q),500,3400)*(.35+.65*np.sin(2*np.pi*27*q)**2)*np.minimum(1,q*25)*np.minimum(1,(d-q)*25),at,g)
slurp(e(10)+.0,s(11)-e(10)-.03,.30) if s(11)-e(10)>.12 else slurp(s(11)-.32,.3,.26)
put(rd('butwhy.wav'),s(11)+.05,.46)
q=tt(.95);f0=165+60*np.minimum(1,q*3)+9*np.sin(2*np.pi*6.5*q);ph=2*np.pi*np.cumsum(f0)/SR;vz=sum(np.sin(h*ph)/h for h in range(1,24));scr=(bp(vz,600,900)*1.4+bp(vz,1000,1500)+bp(vz,2300,2900)*.6+bp(vz,100,400)*.5)*np.minimum(1,q*18)*np.minimum(1,(.95-q)*8);put(np.tanh(scr*1.4),s(11)+.64,.24)
'''
exec(H+B+TL)
