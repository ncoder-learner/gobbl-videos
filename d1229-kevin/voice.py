import sys;sys.path.insert(0,'kit')
from neal import narrate
T,d=narrate('d1229-kevin/',[("Okay, how many five year olds does it take to stop a seven foot basketball player?",0),
("One. Nope, he didn't even notice.",.35),("Ten. Cool, now he's wearing them.",.45),("Thirty. Well, twenty nine. That one found a bug.",.4),
("A hundred. And I'm pretty sure that's a raccoon.",.45),("Then Lily walks up and asks him why he bounces it.",0),(None,.95),
("He's been explaining it for three hours.",.35),("So it's one. You just need Lily.",0),(None,1.7)],takes=3,tail=0)
print(d)
for i,l in enumerate(T):print(i,l['s'],l['e'],' '.join(f"{w['w']}@{w['s']}" for w in l['words']))
