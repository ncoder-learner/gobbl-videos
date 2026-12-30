"""Edit THIS table, then: python3 d1230-apple/build.py && python3 d1230-apple/sfx.py && bash finish.sh d1230-apple "Apple rejected my app"
All dates are real, from Neal's App Store Connect status history, sent Dec 30: submitted Nov 18, rejected Nov 18, back in Nov 28, rejected Dec 11, back in Dec 12, rejected Fri Dec 25, back in Sat Dec 26.
kind: row = one line of the real history (y = line in shots/hist.png), scroll = whole history, why = the real 5 reasons, off = black phone, buzz = drawn notification, yes = approval (shots/yes.png, placeholder until it is real), icon = Gobbl.
shots/ never goes to GitHub."""
import json
R=lambda n:357+227*n-13
C=[(0,'row',3,'apple rejected my app\non christmas','xmas','rej'),(1.9,'scroll',0,'it was the third time','night',''),(3.7,'row',14,'nov 18. sent it in','day','send'),(4.6,'row',12,'nov 18. rejected\nthe same day','dusk','rej'),(6.1,'why',0,'they had 5 reasons','night',''),(8.1,'row',10,'fixed it','day','send'),(8.8,'row',8,'dec 11. rejected','night','rej'),(9.6,'row',5,'fixed it again','day','send'),(10.3,'row',3,'dec 25. rejected','xmas','rej'),(11.5,'row',0,'dec 26. sent it back','xmas','send'),(12.9,'off',0,'','xmas',''),(13.8,'buzz',0,'','xmas',''),(14.7,'yes',0,'','xmas',''),(16.0,'icon',0,'','xmas','')]
json.dump(dict(dur=17.3,lines=[],cues=[dict(t=a,k=b,y=R(c),cap=d,bg=e,s=f) for a,b,c,d,e,f in C]),open('d1230-apple/timing.json','w'))
