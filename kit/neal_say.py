# Runs inside ~/.neal-voice/env. One tone, whole script in one go, full model. Args: skill_dir lines.txt out_prefix tone wpm takes
import sys,json,re,difflib,numpy as np
from pathlib import Path
B,src,out,tone,wpm,takes=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),float(sys.argv[5]),int(sys.argv[6])
sys.path.insert(0,B+'/scripts')
import speak as K,audio as A
from scipy.signal import resample_poly
L=[x.strip() for x in open(src) if x.strip()];say=K.spoken(' '.join(L));want=K.plain(' '.join(L))
tts,rec,match=K.voice_model('best'),K.asr(),K.Match();p=K.VOICE['prompts'][tone-1];w=A.load(K.HERE/'voice'/p['file'],24000);best=None;k=0
while k<takes or (best[1]<.93 and k<takes+3):
    k+=1;g=tts.generate(say,p['text'],w.tolist(),24000,speed=1.0,num_steps=16);y=A.trim(np.array(g.samples,dtype=np.float32),g.sample_rate);y16=resample_poly(y,2,3).astype(np.float32)
    r=difflib.SequenceMatcher(None,want.replace(' ',''),K.plain(K.hear(rec,np.pad(y16,4000)).text).replace(' ',''),autojunk=False).ratio();m=match(y16);print(f'take {k} words {r:.0%} match {m:.2f}',flush=True)
    if best is None or m+2.5*min(r,.98)>best[0]:best=(m+2.5*min(r,.98),r,m,y)
s_,r,m,y=best
if r<.93 or m<.6:raise SystemExit(f'CHECK THIS LINE words {r:.0%} match {m:.2f}: reword the script')
n=sum(len(x.split()) for x in L);pace=float(np.clip(wpm/(n/(len(y)/24000)*60),.82,1.2));f=A.polish(y,24000,pace);f=np.asarray(f,dtype=np.float32)
h=K.hear(rec,resample_poly(f,1,3).astype(np.float32));W=[]
for tok,t in zip(h.tokens,h.timestamps):
    if tok.startswith(' ') or not W:W.append([tok.strip(),float(t)])
    else:W[-1][0]+=tok
W=[x for x in W if x[0]];N=len(f)/A.SR;c=lambda x:re.sub('[^a-z0-9]','',x.lower());S=[(x,i) for i,l in enumerate(L) for x in l.split()]
st=[None]*len(S)
for a,b,q in difflib.SequenceMatcher(None,[c(x) for x,_ in S],[c(x[0]) for x in W],autojunk=False).get_matching_blocks():
    for j in range(q):st[a+j]=W[b+j][1]
if st[0] is None:st[0]=0.
idx=[i for i,v in enumerate(st) if v is not None];st=list(np.interp(range(len(S)),idx+[len(S)],[st[i] for i in idx]+[N]))
db=A.frame_db(f,ms=10)
words=[];lines=[]
for i,l in enumerate(L):
    I=[j for j,(x,q) in enumerate(S) if q==i];a=0. if i==0 else lines[-1]['cut'];last=I[-1]
    if last+1<len(S):
        lo,hi=max(st[last]+.08,st[last+1]-.35),st[last+1]+.06;u=int(lo*100);v=max(u+1,int(hi*100));cut=(u+int(np.argmin(db[u:v])))/100
    else:cut=N
    lines.append(dict(text=l,start=a,finish=cut,cut=cut))
    for j in I:words.append(dict(word=S[j][0],line=i,start=round(max(a,st[j]),3),finish=round(min(cut,st[j+1] if j+1<len(S) else N),3)))
A.save_wav(Path(out+'.wav'),f);json.dump(dict(lines=lines,words=words,words_ok=r,match=m,pace=pace),open(out+'.json','w'));print(f'ok words {r:.0%} match {m:.2f} {N:.1f}s {n/N*60:.0f} wpm')
