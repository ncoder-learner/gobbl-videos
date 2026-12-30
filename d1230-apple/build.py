"""Edit THIS table, then: python3 d1230-apple/build.py && python3 d1230-apple/sfx.py && bash finish.sh d1230-apple "Apple rejected my app"
kind: rej = rejection screenshot, wait = waiting screen, words = Neal's own words, buzz = black phone lights up, yes = approval, icon = Gobbl.
shot = file in d1230-apple/shots/. If the file is missing a marked placeholder is drawn. shots/ never goes to GitHub."""
import json
C=[(0,'rej','1.png','apple rejected my app','night'),(1.55,'wait','','so i fixed it','night'),(2.25,'rej','2.png','rejected again','day'),(3.35,'wait','','fixed that too','day'),(3.95,'rej','3.png','again','dusk'),
(4.75,'rej','4.png','again','night'),(5.2,'rej','5.png','again','day'),(5.6,'rej','6.png','again','night'),(6.1,'words','words.png','[YOUR WORDS]','night'),(7.7,'wait','','dec 26. one more try','xmas'),(9.7,'off','','','xmas'),(10.75,'buzz','','','xmas'),(11.7,'yes','yes.png','','xmas'),(13.0,'icon','','','xmas')]
json.dump(dict(dur=14.4,lines=[],cues=[dict(t=a,k=b,f=c,cap=d,bg=e) for a,b,c,d,e in C]),open('d1230-apple/timing.json','w'))
