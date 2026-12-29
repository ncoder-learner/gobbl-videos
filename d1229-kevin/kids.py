import sys;sys.path.insert(0,'kit')
from st import say
import numpy as np,soundfile as sf,scipy.signal as ss
def k(x,sid,sp,up):
    a,r=say(x,sid,sp,20);e=np.abs(a)>.012;i=e.argmax();j=len(a)-e[::-1].argmax();a=a[max(0,i-200):j+1200];return ss.resample_poly(a,int(48000*100/r),int(100*up))/np.abs(a).max()*.8
sf.write('d1229-kevin/why.wav',k('Why?',1,.95,1.2),48000);sf.write('d1229-kevin/butwhy.wav',k('But, why?',1,.9,1.2),48000)
rg=np.random.default_rng(3);Y=np.zeros(48000*4)
for n in range(16):
    a=k(rg.choice(['Get him!','Yeah!','Woah!','Aah!','Go, go, go!','I got his leg!','Hey!']),int(rg.integers(0,5)),1.2,rg.uniform(1.18,1.42));i=int(rg.uniform(0,3)*48000);a=a[:len(Y)-i];Y[i:i+len(a)]+=a*rg.uniform(.3,.8)
sf.write('d1229-kevin/yell.wav',Y/np.abs(Y).max()*.8,48000)
for f in('why','butwhy'):print(f,len(sf.read(f'd1229-kevin/{f}.wav')[0])/48000)
