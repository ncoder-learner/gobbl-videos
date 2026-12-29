import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1229-bagel/',[("Cut this bagel into a chain.",.1),("One cut, that's all you get.",.9),("Nope, two halves isn't a chain.",.12),("Okay so, twist the knife while you go around, one full twist.",.35),("Now pull.",.5),("It's linked, and I didn't glue anything.",.2),("So what if you only twist it halfway? How many pieces is that?",.5)],tail=.4)
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
