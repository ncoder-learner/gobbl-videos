import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1230-steaks/',[("Cook three steaks in three minutes.",.12),("The pan fits two, and every side needs one minute.",.3),("Okay so two first, then the last one. That's four. Nope.",.25),("Wait. Flip one, pull the other, and sneak the third one in.",.35),("Now finish the two half done ones.",.3),("Three minutes!",.4),("So how long for five steaks?",.6)],tail=.5)
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
