import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1229-older/',[("Which one's older?",.12),("Nah, it's the cheese stick.",.1),("Popcorn, or the pyramids?",.45),("Popcorn. By like two thousand years, I'm serious.",.15),("Okay last one, chocolate or coffee?",.9),("I'm not telling you.",.1)],tail=.5)
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
