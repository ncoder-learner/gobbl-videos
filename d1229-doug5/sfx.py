import re
D='d1229-doug5/'
src=open('d1229-doug/sfx.py').read().replace('d1229-doug/',D);H=src[:src.index('# low string bed')];TL=src[src.index("e=np.abs(v);k=int(.06*SR)"):]
B='''
C=T['cuts']
# driving low pulse, one hit per beat, stops dead before the bang
for k in range(40):
    at=k*.125
    if at<C[7]+.1:q=tt(.12);put(np.sin(2*np.pi*(52*q+2*(1-np.exp(-q*40))))*np.exp(-q*22),at,.20 if k%2==0 else .10)
for c in C[1:8]:boom(c-.01,.16);q=tt(.12);put(bp(ns(q),400,6000)*np.sin(np.pi*q/.12)**2,c-.10,.10)
boom(0,.7);braam(0,.09,.8)
for k in range(8):
    if k*.26<C[4]:beep(k*.26,.07,1860,.07)
q=tt(.4);put(bp(ns(q),900,5600)*(q/.4)*(.45+.55*np.sin(2*np.pi*44*q)),C[2]+.0,.34);q=tt(.05);put(bp(ns(q),300,2500)*np.exp(-q*70),C[2]+.4,.6)
def crunch(at,g):
    for j in range(5):q=tt(.05);put(bp(ns(q),500,6500)*np.exp(-q*75)*(.5+rng.random()),at+j*.034,g)
beep(C[4],.10,1860,.2);crunch(C[4]+.2,.55);q=tt(.12);put(np.sin(2*np.pi*(190*q-420*q*q))*np.sin(np.pi*q/.12),C[4]+.30,.30)
for j in range(9):
    at=C[5]+j*.17
    if at<C[7]+.05:z=tt(.085);put(bp(np.sin(2*np.pi*1860*z),100,900),at,.40 if j<3 else .16);beep(at,.03,1860,.085)
q=tt(.34);put(np.sin(2*np.pi*(300*q+2600*q*q))*(q/.34)**2,C[7],.13)
q=tt(.7);put(np.tanh(bp(ns(q),25,2200)*3)*np.exp(-q*5),C[8]-.05,.95);boom(C[8]-.05,1.2)
q=tt(.5);put(np.sin(2*np.pi*4200*q)*np.exp(-q*5),C[8]+.05,.018)
for j,a in enumerate((.2,.29,.36)):q=tt(.07);put(bp(ns(q),150,1500)*np.exp(-q*50),C[8]+a,.35)
crunch(C[8]+.43,.10)
'''
exec(H+B+TL)
