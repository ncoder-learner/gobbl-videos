"""Run first: python3 d1230-apple/voice.py && python3 d1230-apple/build.py && python3 d1230-apple/sfx.py. Free narrator, not Neal's voice."""
import sys,shutil;sys.path.insert(0,'kit')
from voice import narrate
L=[("Apple rejected my app on Christmas.",.12),("It was the third time.",.45),("One time they gave me five reasons.",.25),("November eighteenth, I sent it in.",.05),("Rejected the same day.",.2),("So I fixed it.",.08),("December eleventh, rejected.",.12),("Fixed it again.",.08),("December twenty fifth, rejected.",.2),("The next day I sent it back.",.3),("And it's still waiting for review.",.5),("I don't know, man.",.35),("It's an app where you rate your food.",.5)]
T,d=narrate('d1230-apple/',L,speed=1.12,gap=.06,tail=.5);shutil.copy('d1230-apple/timing.json','d1230-apple/say.json')
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
