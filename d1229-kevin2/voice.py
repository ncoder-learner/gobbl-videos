import sys;sys.path.insert(0,'kit')
from neal import narrate
T,d=narrate('d1229-kevin2/',[("How many five year olds does it take to stop a seven foot basketball player?",0),
("One. He thinks it's a shoe.",0),("Ten. Cool, now he's wearing them.",0),
("Twenty. That one bit him, and gave him a two on Gobbl.",0),(None,.75),
("Thirty. Well, twenty nine. That one found a bug.",0),("A hundred. Pretty sure that's a raccoon.",.5),
("Then Lily asks him why he bounces it.",0),(None,.9),("It's been three hours.",.1),("So it's one. You just need Lily.",0),(None,1.6)],wpm=285,takes=3,tail=0)
print(d)
for i,l in enumerate(T):print(i,l['s'],l['e'],' '.join(f"{w['w']}@{w['s']}" for w in l['words']))
