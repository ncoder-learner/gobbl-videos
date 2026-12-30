import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1230-crab/',[("Find the crab.",.12),("That's cream cheese. Green onion. Nope.",.15),("Okay wait, this pink stuff's gotta be it.",.2),("Nah, that's fish. Most places use fish dyed to look like crab.",.2),("So where's the crab?",.6)],tail=.4)
import json,numpy as np,soundfile as sf,scipy.signal as ss
from st import say
D='d1230-crab/';v,SR=sf.read(D+'voice.wav');T=json.load(open(D+'timing.json'));L=T['lines'];rms=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean());R=rms(v)
a,r=say("Relax. There's no crab in it.",6,1.02,32);a=ss.resample_poly(a,160,147);k=np.abs(a)>.015;a=a[max(0,k.argmax()-200):len(a)-k[::-1].argmax()+900];from voice import _tight;a=_tight(a,.36);a=a/rms(a)*R*1.05;at=L[-1]['e']+.95;d=len(a)/SR;dur=float(np.ceil((at+d+.75)*30)/30);v=np.pad(v,(0,max(0,int(dur*SR)-len(v))))[:int(dur*SR)];i=int(at*SR);v[i:i+len(a)]+=a
from voice import hear
txt,W=hear(a);print('crab says',txt,W);ws="Relax. There's no crab in it.".split();st=[w[1] for w in W] if len(W)==len(ws) else list(np.linspace(0,d,len(ws)+1)[:-1])
L.append(dict(s=round(at,3),e=round(at+d,3),words=[dict(w=x,s=round(at+st[j],3),e=round(at+(st[j+1] if j+1<len(ws) else d),3)) for j,x in enumerate(ws)]));T['dur']=dur;sf.write(D+'voice.wav',v,SR);json.dump(T,open(D+'timing.json','w'))
for l in L:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(dur)
