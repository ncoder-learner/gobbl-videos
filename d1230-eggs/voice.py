import sys;sys.path.insert(0,'kit')
from voice import narrate
T,d=narrate('d1230-eggs/',[("Which egg is raw?",.12),("The wobbly one, it's all soup in there.",.25),("Okay, stop both of them. Now let go.",.55),("See that? It started again, so that one's raw.",.3),("Last one. Which egg is older?",.8),("Comment it, I'm not telling you.",.1)],tail=.5)
for l in T:print(l['s'],l['e'],' '.join(w['w'] for w in l['words']))
print(d)
