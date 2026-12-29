import json,numpy as np,soundfile as sf,os,subprocess
D='d1229-kevin2/'
if not os.path.exists(D+'raw.json'):os.rename(D+'timing.json',D+'raw.json');os.rename(D+'voice.wav',D+'rawv.wav')
T=json.load(open(D+'raw.json'));v,R=sf.read(D+'rawv.wav');L=T['lines'];F=1.07
h=int(.01*R);n=len(v)//h;q=np.sqrt((v[:n*h].reshape(n,h)**2).mean(1))<.012
hold=[(l['s'],l['e']) for l in L if not l['words']];cut=[];i=0
while i<n:
    if not q[i]:i+=1;continue
    j=i
    while j<n and q[j]:j+=1
    a,b=i*.01,j*.01;keep=.2
    for s,e in hold:
        if b>s+.1 and a<e:keep=(e-s)+.12
    # the raccoon and the bug need a beat to be seen
    if abs(b-L[7]['s'])<.4:keep=.62
    if abs(b-L[6]['s'])<.4:keep=.34
    if b-a>keep+.02 and j<n:cut.append((a+keep*.55,b-keep*.45))
    i=j
m=lambda t:(t-sum(min(max(t-a,0),b-a) for a,b in cut))/F
k=np.ones(len(v),bool)
for a,b in cut:k[int(a*R):int(b*R)]=False
sf.write('/tmp/c.wav',v[k],R);subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/c.wav','-af',f'atempo={F}','-ar',str(R),'/tmp/d.wav'],check=True);v=sf.read('/tmp/d.wav')[0]
for l in L:
    l['s']=round(m(l['s']),3);l['e']=round(m(l['e']),3)
    for w in l['words']:w['s']=round(m(w['s']),3);w['e']=round(m(w['e']),3)
dur=round((L[-1]['s']+1.55)*30)/30;v=np.pad(v,(0,3*R))[:int(dur*R)];sf.write(D+'voice.wav',v,R);json.dump(dict(dur=dur,lines=L),open(D+'timing.json','w'));print(dur)
for i,l in enumerate(L):print(i,l['s'],l['e'],' '.join(f"{w['w']}@{w['s']}" for w in l['words']))
