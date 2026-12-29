import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1229-grapes/',[("Get under the table.",.1),("It's almost midnight, and you've got twelve grapes.",.1),("Every time the clock goes, you eat one. That's the luck.",.15),("You know who made this huge? Grape farmers.",.15),("It was nineteen oh nine, and they had way too many grapes.",.3),("Wait, where'd mine go?",.9)],tail=.9)
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
# written out so the voice says it right, shown as 1909
import json;T=json.load(open('d1229-grapes/timing.json'));W=T['lines'][4]['words'];W[2:5]=[dict(w='1909,',s=W[2]['s'],e=W[4]['e'])];json.dump(T,open('d1229-grapes/timing.json','w'))
# Doug's line, his own voice, sid 6
import json,numpy as np,soundfile as sf,scipy.signal as ss
from st import say
D='d1229-grapes/';v,SR=sf.read(D+'voice.wav');T=json.load(open(D+'timing.json'));L=T['lines'];a,r=say("What grapes.",6,1.1,32);a=ss.resample_poly(a,160,147);k=np.abs(a)>.015;a=a[max(0,k.argmax()-200):len(a)-k[::-1].argmax()+900]
rms=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean());a=a/rms(a)*rms(v)*1.05;at=L[-1]['e']+.95;d=len(a)/SR;dur=np.ceil((at+d+1.0)*30)/30;v=np.pad(v,(0,max(0,int(dur*SR)-len(v))))[:int(dur*SR)];i=int(at*SR);v[i:i+len(a)]+=a
L.append(dict(s=round(at,3),e=round(at+d,3),words=[dict(w='What',s=round(at,3),e=round(at+d*.4,3)),dict(w='grapes.',s=round(at+d*.4,3),e=round(at+d,3))]));T['dur']=float(dur);sf.write(D+'voice.wav',v,SR);json.dump(T,open(D+'timing.json','w'));print('Doug',at,d,dur)
