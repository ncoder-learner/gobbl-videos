import json,numpy as np,soundfile as sf,os
D='d1229-kevin/'
if not os.path.exists(D+'raw.json'):os.rename(D+'timing.json',D+'raw.json');os.rename(D+'voice.wav',D+'rawv.wav')
T=json.load(open(D+'raw.json'));v,R=sf.read(D+'rawv.wav');L=T['lines'];want={0:.30,1:.55,2:.62,3:.50,4:.55,7:.62};cut=[]
for i,g in want.items():
    a,b=L[i]['e'],L[i+1]['s']+.05;x=(b-a)-g
    if x>.02:cut.append((b-x-.03,b-.03))
m=lambda t:t-sum(min(max(t-a,0),b-a) for a,b in cut)
keep=np.ones(len(v),bool)
for a,b in cut:keep[int(a*R):int(b*R)]=False
v=v[keep]
for l in L:
    l['s']=round(m(l['s']),3);l['e']=round(m(l['e']),3)
    for w in l['words']:w['s']=round(m(w['s']),3);w['e']=round(m(w['e']),3)
dur=round(m(T['dur'])*30)/30;v=np.pad(v,(0,R))[:int(dur*R)];sf.write(D+'voice.wav',v,R);json.dump(dict(dur=dur,lines=L),open(D+'timing.json','w'));print(dur,[l['s'] for l in L])
