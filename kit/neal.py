"""Narration in Neal's own voice through his neal-voice skill. Writes <D>voice.wav (48 kHz) and <D>timing.json.
from neal import narrate;  narrate(D, [("line text", extra_pause_after), (None, hold_seconds), ...], tone=1)
Every script must pass human.py first. The whole script is said in one go in one tone, then paused the way Neal pauses.
wpm is his speed while talking, pauses come on top. About 70 seconds a take for 10 seconds of speech.
The skill and its recordings live outside this repo. This repo is public: never copy them in here."""
import glob,json,os,subprocess,tempfile
import numpy as np,soundfile as sf
def narrate(D,items,tone=1,wpm=275,takes=3,tail=.35,force=False):
    import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from human import check
    bad=check([x for x,_ in items if x])
    if bad and not force:raise SystemExit('Script sounds like AI, rewrite it:\n- '+'\n- '.join(bad))
    c=glob.glob('/root/.claude/skills/**/neal-voice/scripts/speak.py',recursive=True)
    if not c:raise SystemExit('neal-voice skill not found. Load the skill neal-voice first, then try again.')
    B=os.path.dirname(os.path.dirname(c[0]));H=os.path.expanduser('~/.neal-voice/')
    if not os.path.exists(H+'env/bin/python') or not os.path.exists(H+'models/full'):subprocess.run(['bash',B+'/scripts/setup.sh','--best'],check=True)
    t=tempfile.mkdtemp();open(t+'/s.txt','w').write('\n'.join(x for x,_ in items if x)+'\n')
    r=subprocess.run([H+'env/bin/python',os.path.join(os.path.dirname(os.path.abspath(__file__)),'neal_say.py'),B,t+'/s.txt',t+'/o',str(tone),str(wpm),str(takes)],capture_output=True,text=True);print(r.stdout[-900:])
    if r.returncode:raise SystemExit(r.stderr[-900:])
    j=json.load(open(t+'/o.json'));a,SR=sf.read(t+'/o.wav');at=0.;out=[];T=[];k=0
    for x,g in items:
        z=np.zeros(int(g*SR))
        if x is None:T.append(dict(s=round(at,3),e=round(at+g,3),words=[]));out.append(z);at+=len(z)/SR;continue
        l=j['lines'][k];s=l['start'];q=a[int(s*SR):int(l['finish']*SR)].copy();f=int(.004*SR);q[:f]*=np.linspace(0,1,f);q[-f:]*=np.linspace(1,0,f)
        T.append(dict(s=round(at,3),e=round(at+l['said']-s,3),words=[dict(w=w['word'],s=round(at+w['start']-s,3),e=round(at+w['finish']-s,3)) for w in j['words'] if w['line']==k]));k+=1;out+=[q,z];at+=(len(q)+len(z))/SR
    dur=np.ceil((at+tail)*30)/30;v=np.concatenate(out);v=np.concatenate([v,np.zeros(max(0,int(dur*SR)-len(v)))])
    sf.write(D+'voice.wav',v,SR);json.dump(dict(dur=float(dur),lines=T),open(D+'timing.json','w'));return T,float(dur)
