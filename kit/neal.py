"""Narration in Neal's own voice through his neal-voice skill. Writes <D>voice.wav (48 kHz) and <D>timing.json.
from neal import narrate;  narrate(D, [("line text", gap_after), (None, hold_seconds), ...], pace=1.1, takes=4)
The skill and its recordings live outside this repo. This repo is public: never copy them in here."""
import glob,json,os,subprocess,sys,tempfile
import numpy as np,soundfile as sf,scipy.signal as ss
def narrate(D,items,pace=1.1,takes=4,tail=.35):
    c=glob.glob('/root/.claude/skills/**/neal-voice/scripts/speak.py',recursive=True)
    if not c:raise SystemExit('neal-voice skill not found. Load the skill neal-voice first, then try again.')
    py=os.path.expanduser('~/.neal-voice/env/bin/python')
    if not os.path.exists(py):subprocess.run(['bash',os.path.join(os.path.dirname(c[0]),'setup.sh')],check=True)
    t=tempfile.mkdtemp();txt=[x for x,_ in items if x];open(t+'/s.txt','w').write('\n'.join(txt)+'\n')
    r=subprocess.run([py,c[0],t+'/s.txt','-o',t+'/o','--pace',str(pace),'--takes',str(takes)],capture_output=True,text=True);print(r.stdout[-1500:])
    if r.returncode:raise SystemExit(r.stderr[-1500:])
    if 'CHECK THIS LINE' in r.stdout:raise SystemExit('A line came out wrong. Reword it or raise takes.')
    j=json.load(open(t+'/o.json'));a,sr=sf.read(t+'/o.wav');a=a if a.ndim==1 else a.mean(1)
    if len(j['lines'])!=len(txt):raise SystemExit('Lines were joined because one is too short. Use 6 to 18 words a line.')
    SR=48000;a=ss.resample_poly(a,SR,sr);at=0.;out=[];T=[];k=0
    for x,g in items:
        if x is None:T.append(dict(s=round(at,3),e=round(at+g,3),words=[]));out.append(np.zeros(int(g*SR)));at+=int(g*SR)/SR;continue
        l=j['lines'][k];k+=1;s,e=l['start'],l['finish'];q=a[int(s*SR):int(e*SR)].copy();f=int(.006*SR);q[:f]*=np.linspace(0,1,f);q[-f:]*=np.linspace(1,0,f)
        # a word belongs to the line its middle falls in; spelling comes from the script when the counts agree
        lo=(j['lines'][k-2]['finish']+s)/2 if k>1 else -1;hi=(e+j['lines'][k]['start'])/2 if k<len(j['lines']) else 1e9
        W=[dict(w,start=max(s,w['start'])) for w in j['words'] if lo<=(w['start']+w['finish'])/2<hi]
        if len(W)!=len(x.split()):print('NOTE caption words',len(W),'of',len(x.split()),'in:',x)
        if len(W)==len(x.split()):W=[dict(w,word=y) for w,y in zip(W,x.split())]
        T.append(dict(s=round(at,3),e=round(at+len(q)/SR,3),words=[dict(w=w['word'],s=round(at+w['start']-s,3),e=round(at+min(w['finish'],e)-s,3)) for w in W]))
        z=np.zeros(int(g*SR));out+=[q,z];at+=(len(q)+len(z))/SR
    dur=np.ceil((at+tail)*30)/30;v=np.concatenate(out);v=np.concatenate([v,np.zeros(max(0,int(dur*SR)-len(v)))])
    sf.write(D+'voice.wav',v,SR);json.dump(dict(dur=float(dur),lines=T),open(D+'timing.json','w'));return T,dur
