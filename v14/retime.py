# lay the product lines on the beat (132 bpm) and write final timing
import json,numpy as np,soundfile as sf
T=json.load(open('v14/timing.json'));L=T['lines'];v,SR=sf.read('v14/voice.wav');v=v if v.ndim==1 else v.mean(1)
B=60/132;D=round((L[8]['e']+.2)*30)/30;at={9:0,10:2,11:4,12:6,13:9.5,14:12,15:13.2,16:17.3}
end=D+17.3*B+(L[16]['e']-L[16]['s'])+.35;o=np.zeros(int(end*SR)+1)
O=json.loads(json.dumps(L));c=int((L[8]['e']+.08)*SR);o[:c]=v[:c]
for i,b in at.items():
    a=max(O[i-1]['e'],L[i]['s']-.04);z=min(len(v)/SR,L[i]['e']+.09,O[i+1]['s'] if i<16 else 99);x=v[int(a*SR):int(z*SR)].copy();n=int(.008*SR);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    p=D+b*B;k=int((p-(L[i]['s']-a))*SR);o[k:k+len(x)]+=x[:len(o)-k];d=p-L[i]['s']
    L[i]['s']+=d;L[i]['e']+=d
    for w in L[i]['words']:w['s']+=d;w['e']+=d
T['dur']=round(end*30)/30;T['D']=D;T['B']=B;json.dump(T,open('v14/timing.json','w'));sf.write('v14/voice2.wav',o,SR)
print(D,T['dur']);[print(i,round(l['s'],2),round(l['e'],2)) for i,l in enumerate(L)]
