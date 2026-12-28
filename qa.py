"""qa.py DIR video.mp4  -> prints PASS or FAIL with reasons, writes DIR/sheet.jpg. A FAIL must be fixed, never posted."""
import sys,json,re,subprocess as sp,difflib,cv2,numpy as np
D,F=sys.argv[1:3];bad=[];warn=[]
pr=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',F],capture_output=True,text=True).stdout)
v=[s for s in pr['streams'] if s['codec_type']=='video'][0];a=[s for s in pr['streams'] if s['codec_type']=='audio'];dur=float(pr['format']['duration']);mb=int(pr['format']['size'])/1e6
if (v['width'],v['height'])!=(1080,1920):bad.append('size is not 1080x1920')
if not a:bad.append('no sound')
if not 4<=dur<=35:bad.append(f'length {dur:.1f}s is outside 4 to 35')
if mb>90:bad.append(f'{mb:.0f} MB is too big')
e=sp.run(['ffmpeg','-i',F,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]);P=float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1])
if not -17<=I<=-11:bad.append(f'loudness {I} LUFS')
if P>-.3:bad.append(f'peak {P} dB')
c=cv2.VideoCapture(F);G=[];sh=[];n=0
while True:
    ok,f=c.read()
    if not ok:break
    if n%6==0:G.append(cv2.resize(f,(90,160)).astype(float))
    if n%20==0:sh.append(cv2.resize(f,(180,320)))
    n+=1
run=0;worst=0
for i,g in enumerate(G):
    if g.std()<7 and i and G[i-1].std()<7:bad.append(f'blank picture near {i*.2:.1f}s')
    if i:
        run=run+1 if np.abs(g-G[i-1]).mean()<.35 else 0;worst=max(worst,run)
if worst>=8:bad.append(f'picture frozen for {worst*.2:.1f}s')
elif worst>=5:warn.append(f'picture nearly still for {worst*.2:.1f}s')
w=9;sh+= [np.zeros_like(sh[0])]*((-len(sh))%w);cv2.imwrite(D+'/sheet.jpg',np.vstack([np.hstack(sh[i:i+w]) for i in range(0,len(sh),w)]))
T=json.load(open(D+'/timing.json'));L=T['lines'];say=[l for l in L if l['words']]
if say[0]['s']>.35:bad.append('voice starts late')
for x,y in zip(L,L[1:]):
    if not y['words'] and y['s']<5 and y['e']-y['s']>1.05:bad.append('silent wait inside the first 5 seconds')
sp.run(['ffmpeg','-y','-v','error','-i',F,'-ar','16000','-ac','1','/tmp/qa.wav'],check=True)
h=sp.run(['python3','asr/chk.py','/tmp/qa.wav'],capture_output=True,text=True).stdout.split('FULL:')[-1]
NW={w:str(i) for i,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split())}
nz=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ')).split()
want=[NW.get(q,q) for q in nz(' '.join(z['w'] for l in say for z in l['words']))];got=[NW.get(q,q) for q in nz(h)];r=difflib.SequenceMatcher(None,want,got).ratio()
print('heard:',h.strip());print(f'{dur:.1f}s {mb:.0f}MB {I}LUFS peak {P} speech match {r:.2f}')
if r<.72:bad.append(f'speech match only {r:.2f}, voice is not clear over the music')
elif r<.88:warn.append('some words misheard, check them against the captions')
for x in warn:print('WARN',x)
print('PASS' if not bad else 'FAIL: '+'; '.join(bad));sys.exit(bool(bad))
