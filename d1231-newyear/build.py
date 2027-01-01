"""python3 d1231-newyear/build.py && bash finish.sh d1231-newyear "Gobbl new year". Resolutions typed in a note, each one fixed into food."""
import sys,json,re,numpy as np,soundfile as sf;sys.path.insert(0,'kit')
from voice import narrate
D='d1231-newyear/'
# typed, how many letters get deleted, what replaces them
I=[("eat healthy",4,"vy"),("go to the gym",1,"ro place"),("stop eating out",0,"side"),("save money",0,"for tacos"),("get approved by apple",0,"pls")]
I[3]=("save money",0," for tacos");I[4]=("get approved by apple",0," pls")
L=[("This year, I'm eating healthy.",.05),("Heavy. Eating heavy.",.18),("I'm going to the gym.",.05),("The gyro place.",.18),("I'm done eating out.",.05),("Side. It's cold.",.18),("And I'm saving money.",.05),("For tacos.",.2),("Last one. Get approved by Apple.",.1),("Please.",.4),("It's an app where you rate your food.",.45)]
T,d=narrate(D,L,speed=1.12,gap=.06,tail=.4,force=True)
K=[];P=[]
for i,(a,n,b) in enumerate(I):
    s,e=T[2*i]['s'],T[2*i]['e'];f=T[2*i+1]['s'];x=dict(a=a,n=n,b=b,t0=max(0,s-.3) if i else -.25,t1=e-.12,t2=f-.08,t3=f+.1,t4=f+.55);P.append(x)
    K+=list(np.linspace(max(0,x['t0']),x['t1'],len(a)))+list(np.linspace(x['t3'],x['t4'],len(b)))
ic=T[10]['s']-.1
json.dump(dict(dur=d,lines=T,items=P,cues=[dict(t=0,k='note',y=0,cap='',bg='xmas',s=''),dict(t=ic,k='icon',y=0,cap="it's an app where you\nrate your food",bg='xmas',s='')]),open(D+'timing.json','w'))
src=open('d1230-apple/sfx.py').read().replace("d1230-apple/",D);exec(src[:src.index("xm=next")])
for t in K:key(t,rng.uniform(.14,.24))
for x in P:hit(x['t3'],.5);q=tt(.14);put(np.sin(2*np.pi*(620+900*q)*q)*np.exp(-q*22),x['t3'],.2)
at=0;j=0
while at<ic-.1:
    q=tt(.2);put(np.sin(2*np.pi*(55*q+3*(1-np.exp(-q*50))))*np.exp(-q*16),at,.34);q=tt(.05);put(bp(ns(q),5000,13000)*np.exp(-q*90),at+.25,.10);at+=.5
for f in(523,659,784):q=tt(1.4);put(np.sin(2*np.pi*f*q)*np.exp(-q*4),ic,.09)
v,_=sf.read(D+'voice.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N];w=np.convolve(np.abs(v),np.ones(9600)/9600,'same')
o=np.tanh(verb(S)*.62*(1-.5*np.clip(w/.03,0,1))+v*1.5);sf.write(D+'final.wav',o,SR)
