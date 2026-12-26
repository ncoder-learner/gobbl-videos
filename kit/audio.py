"""usage: audio.py spec.json kokoro_dir outdir -> voice+music+sfx wav and timing.json"""
import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
spec=json.load(open(sys.argv[1]));K=sys.argv[2];O=sys.argv[3];SR=24000
k=Kokoro(K+'/kokoro-v1.0.onnx',K+'/voices-v1.0.bin')
t=spec.get('lead',0.12);clips=[];T=[]
for L in spec['lines']:
    if 'hold' in L:
        T.append(dict(s=t,e=t+L['hold'],words=[]));t+=L['hold'];continue
    a,_=k.create(L['say'],voice=L.get('voice',spec['voice']),speed=L.get('speed',spec.get('speed',1.12)),lang='en-us')
    a=np.asarray(a,float);th=0.012*np.abs(a).max();ix=np.where(np.abs(a)>th)[0];a=a[max(0,ix[0]-300):ix[-1]+900]
    a/=np.sqrt((a**2).mean())/0.11
    d=len(a)/SR;ws=L.get('cap',L['say']).split();sw=L['say'].split()
    if len(ws)!=len(sw): sw=ws
    w=[len(k.tokenizer.phonemize(x,'en-us').replace('ˈ',''))+1.0 for x in sw]
    p=[(5 if x[-1] in '.?!' else 3 if x[-1]==',' else 0) for x in sw];p[-1]=0
    tot=sum(w)+sum(p);c=t;W=[]
    for x,ww,pp in zip(ws,w,p):
        e=c+ww/tot*d;W.append(dict(w=x,s=round(c,3),e=round(e,3)));c=e+pp/tot*d
    if 'fx' in L:
        from act import act
        rel=[((x['s']-t)/d,(x['e']-t)/d) for x in W];a,nb=act(a,SR,rel,L['fx']);d=len(a)/SR
        W=[dict(w=x['w'],s=round(t+q[0],3),e=round(t+q[1],3)) for x,q in zip(W,nb)]
    T.append(dict(s=round(t,3),e=round(t+d,3),words=W));clips.append((t,a));t+=d+L.get('gap',0.12)
D=round((t+spec.get('tail',0.2))*30)/30;N=int(D*SR)
V=np.zeros(N+SR)
for s,a in clips: i=int(s*SR);V[i:i+len(a)]+=a[:len(V)-i]
V=V[:N]
rng=np.random.default_rng(4)
def tt(d):return np.arange(int(d*SR))/SR
def hz(m):return 440*2**((m-69)/12)
def lp(x,c):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/c)**4)**.5,len(x))
def hp(x,c): return x-lp(x,c)
def kick():x=tt(.3);return np.sin(2*np.pi*(48*x+ 28*(1-np.exp(-x*28))/7))*np.exp(-x*11)
def snare():x=tt(.2);return hp(rng.normal(size=len(x)),1200)*np.exp(-x*24)*.35+np.sin(2*np.pi*190*x)*np.exp(-x*30)*.4
def hat():x=tt(.06);return hp(rng.normal(size=len(x)),6500)*np.exp(-x*75)*.4
def keys(m,d):x=tt(d);f=hz(m);return (np.sin(2*np.pi*f*x+.9*np.exp(-x*5)*np.sin(4*np.pi*f*x)))*np.exp(-x*2.2)*np.minimum(1,x*200)
def pluck(m,d=.35):x=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*x)*np.exp(-x*(9+5*h))/h for h in (1,2,3,4))*np.minimum(1,x*400)
def bass(m,d):x=tt(d);f=hz(m);return np.tanh(1.6*np.sin(2*np.pi*f*x))*np.minimum(1,x*150)*np.minimum(1,(d-x)*60)
def put(B,x,at,g):
    i=int(at*SR)
    if i>=N:return
    n=min(len(x),N-i);B[i:i+n]+=x[:n]*g
M=np.zeros(N);m=spec['music'];b=60/m['bpm'];off=set()
drops=[(T[a]['s'],T[z]['e']) for a,z in m.get('mute',[])]
q=lambda x:any(a<=x<z for a,z in drops)
ch=m['chords'];n=int(D/b)+1;sw=.06*b
for i in range(n):
    at=i*b;c=ch[(i//4)%len(ch)]
    if m['kind']=='lofi':
        if i%4==0:
            for y in c:put(M,keys(y,b*3.8),at,.11)
        if q(at):continue
        if i%4==0 or i%8==6:put(M,kick(),at,.55)
        if i%8==2: put(M,kick(),at+b/2+sw,.4)
        if i%4==2 or i%4==0 and False:put(M,snare(),at,.5)
        put(M,hat(),at,.22);put(M,hat(),at+b/2+sw,.34)
        if i%2==0:put(M,bass(c[0]-24,b*1.5),at,.2)
    else:
        pat=[0,2,1,2]
        for h in range(2):
            put(M,pluck(c[pat[(i*2+h)%4]]+12),at+h*b/2,.2)
        if q(at):continue
        put(M,kick(),at,.45);put(M,hat(),at+b/2,.4)
        if i%2:put(M,snare(),at,.35)
        put(M,bass(c[0]-24,b*.45),at,.2)
        put(M,bass(c[0]-12,b*.3),at+b/2,.12)
def pop():x=tt(.13);return np.sin(2*np.pi*(420*x+1500*x*x))*np.exp(-x*32)
def ding():x=tt(.7);return (np.sin(2*np.pi*1175*x)+.6*np.sin(2*np.pi*1760*np.maximum(0,x-.09))*(x>.09))*np.exp(-x*7)*.5
def whoosh():x=tt(.32);z=rng.normal(size=len(x));return (lp(z,2600)-lp(z,500))*np.sin(np.pi*x/.32)**2*.9
def thud():x=tt(.5);return np.sin(2*np.pi*(50*x+4*(1-np.exp(-x*30))))*np.exp(-x*7)+lp(rng.normal(size=len(x)),900)*np.exp(-x*28)*.8
def tick():x=tt(.05);return np.sin(2*np.pi*1900*x)*np.exp(-x*110)
def buzz():x=tt(.45);return np.sign(np.sin(2*np.pi*140*x))*.35*np.minimum(1,(.45-x)*20)
def shutter():
    x=tt(.2);z=hp(rng.normal(size=len(x)),1800);return z*(np.exp(-x*110)+(x>.07)*np.exp(-np.maximum(0,x-.07)*70)*.8)*.6
def rise():x=tt(.6);return np.sin(2*np.pi*(300*x+600*x*x))*(x/.6)**2*.4
fx=dict(pop=pop,ding=ding,whoosh=whoosh,thud=thud,tick=tick,buzz=buzz,shutter=shutter,rise=rise)
S=np.zeros(N)
for e in spec['sfx']:put(S,fx[e[0]](),max(0,T[e[1]][e[4] if len(e)>4 else 's']+e[2]),e[3])
env=lp(np.abs(V),6);duck=1-.5*np.clip(env/.05,0,1)
mix=V+M*m.get('gain',.3)*duck+S*.3
f=int(.02*SR);mix[-f:]*=np.linspace(1,0,f)
mix=np.tanh(mix*1.1)
sf.write(O+'/mix.wav',mix,SR);sf.write(O+'/voice.wav',V,SR)
json.dump(dict(dur=D,lines=T),open(O+'/timing.json','w'))
print('dur',D);[print(i,round(x['s'],2),round(x['e'],2),' '.join(w['w'] for w in x['words'])) for i,x in enumerate(T)]
