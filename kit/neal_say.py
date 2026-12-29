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
    if best is None or m+8*r>best[0]:best=(m+8*r,r,m,y)
s_,r,m,y=best
raw=K.hear(rec,np.pad(resample_poly(y,2,3).astype(np.float32),4000)).text;print('voice said:',raw)
if r<.93 or m<.6:raise SystemExit(f'CHECK THIS LINE words {r:.0%} match {m:.2f}: reword the script')
n=sum(len(x.split()) for x in L)
def quiet(f,th=24):
    d=A.frame_db(f,ms=10);return d,d<np.percentile(d,90)-th
f=np.asarray(A.polish(y,24000,1.0),dtype=np.float32);_,q0=quiet(f);talk=(~q0).mean()*len(f)/A.SR
pace=float(np.clip(wpm/(n/talk*60),.85,1.2));f=np.asarray(A.polish(y,24000,pace),dtype=np.float32)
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
# ---------- pauses. Numbers are measured from Neal's own recording: about 22 percent silence, 0.27 to 0.63 s between
# sentences, the longest ones before a punchline, and most commas run straight through with no pause at all.
import zlib
rg=np.random.default_rng(zlib.crc32(' '.join(L).encode()));db,qt=quiet(f);R=A.SR;txt=[x for x,_ in S]
ends=[i for i,x in enumerate(txt) if re.search(r'[.?!]["\']?$',x)];slen={}
p0=0
for e_ in ends:slen[p0]=e_-p0+1;p0=e_+1
def want_pause(i):
    x=txt[i]
    if re.search(r'[.?!]["\']?$',x):
        nx=slen.get(i+1,9);pv=[v for a,v in slen.items() if a<=i<a+v];pv=pv[0] if pv else 9
        if pv<=2 and nx<=4:return rg.uniform(.10,.24)   # 'Nope. It's not.' runs together
        if nx<=3:return rg.uniform(.40,.56)           # let the punchline land
        if pv<=3:return rg.uniform(.34,.48)
        return rg.uniform(.40,.55) if x.rstrip('"\'').endswith('?') else rg.uniform(.27,.46)
    if x.endswith((',',';',':')):
        a=i
        while a>0 and not re.search(r'[.?!,;:]$',txt[a-1]):a-=1
        c_=i-a+1
        return rg.uniform(.10,.20) if c_>=6 else 0.    # only after a long clause
    return 0.
st0=[float(x) for x in st];cuts=[];lastp=0.
seg=[];pos=0;shift=[0.]*len(S);add=0.;send=[0.]*len(S);fade=int(.005*R)
def piece(a,b):
    z=f[a:b].copy();m=min(fade,len(z)//2)
    if m:z[:m]*=np.linspace(0,1,m);z[-m:]*=np.linspace(1,0,m)
    return z
for i in range(len(S)-1):
    w_=want_pause(i)
    for _ in range(9):                                 # never two pauses in a row of the same length
        if w_<.2 or abs(w_-lastp)>=.07:break
        w_=want_pause(i)
    if w_:lastp=w_
    lo=int(max(st[i]+.06,st[i+1]-.45)*100);hi=min(len(db)-1,int((st[i+1]+.07)*100));bestrun=(0,0);u=lo
    while u<hi:
        if qt[u]:
            v=u
            while v<len(qt)-1 and qt[v]:v+=1
            if v-u>bestrun[1]-bestrun[0]:bestrun=(u,v)
            u=v
        else:u+=1
    a,b=bestrun;have=(b-a)/100
    cuts.append((round(w_,2),a/100,b/100))
    if w_==0:
        if have>.07:                                   # a gap in the middle of a phrase: close it
            A0=int((a+2)*.01*R);B0=int((b-2)*.01*R);seg.append(piece(pos,A0));pos=B0;add-=(B0-A0)/R
        send[i]=None
    else:
        if have>=.04:A0=int((a+1.5)*.01*R);B0=int((b-1.5)*.01*R)
        else:
            m_=lo+int(np.argmin(db[lo:hi]));A0=B0=int((m_+.5)*.01*R)
        g_=max(0.,w_-.03);seg.append(piece(pos,A0));send[i]=A0/R+add;seg.append(np.zeros(int(g_*R),np.float32));add+=int(g_*R)/R-(B0-A0)/R;pos=B0
        st[i+1]=max(st[i+1],B0/R)
    shift[i+1]=add
seg.append(piece(pos,len(f)));f=np.concatenate(seg);N=len(f)/R;st=[x+d for x,d in zip(st,shift)]
fin=[(send[i] if send[i] else (st[i+1] if i+1<len(S) else N)) for i in range(len(S))]
words=[];lines=[];cur=0.
for i,l in enumerate(L):
    I=[j for j,(x,q) in enumerate(S) if q==i];last=I[-1]
    cut=N if last+1>=len(S) else max(fin[last],st[last+1]-.05)
    lines.append(dict(text=l,start=cur,finish=cut,said=fin[last]));cur=cut
    for j in I:words.append(dict(word=S[j][0],line=i,start=round(st[j],3),finish=round(fin[j],3)))
aft=K.hear(rec,np.pad(resample_poly(f,1,3).astype(np.float32),4000)).text;print('after pauses:',aft)
r2=difflib.SequenceMatcher(None,want.replace(' ',''),K.plain(aft).replace(' ',''),autojunk=False).ratio()
if r2<r-.03:print(f'NOTE the pause edit may have clipped a word: {r:.0%} before, {r2:.0%} after')
_,qz=quiet(f);A.save_wav(Path(out+'.wav'),f);A.save_wav(Path(out+'_raw.wav'),np.asarray(A.polish(y,24000,pace),dtype=np.float32));json.dump([(t_,o,a_) for (t_,_),o,a_ in zip(S,st0,cuts+[None])],open(out+'_dbg.json','w'));json.dump(dict(lines=lines,words=words,words_ok=r,match=m,pace=pace),open(out+'.json','w'));print(f'ok words {r:.0%} match {m:.2f} {N:.1f}s {n/N*60:.0f} wpm with pauses, silence {qz.mean():.0%}, Neal himself is 230 and 22%')
