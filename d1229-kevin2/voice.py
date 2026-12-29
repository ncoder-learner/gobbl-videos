import sys;sys.path.insert(0,'kit')
from voice import narrate
D='d1229-kevin2/'
T,d=narrate(D,[("How many five year olds does it take to stop a seven foot basketball player?",0),
("One. He thinks it's a shoe.",0),("Ten. Cool, now he's wearing them.",0),
("Twenty. That one bit him, and gave him a two on Gobbl.",.05),(None,.68),
("Thirty. Well, twenty nine. That one found a bug.",.08),("One hundred. Pretty sure that's a raccoon.",.45),
("Then Lily asks him why he bounces it.",.05),(None,.66),("It's been three hours.",.05),("So it's one. You just need Lily.",.1),(None,1.5)],speed=1.08,tail=0)
print(d)
for i,l in enumerate(T):print(i,l['s'],l['e'],' '.join(f"{w['w']}@{w['s']}" for w in l['words']))
