import json
L=[]
def say(s,cap=None,gap=.05,speed=None,**fx):
    d=dict(say=s,gap=gap,fx=fx)
    if cap:d['cap']=cap
    if speed:d['speed']=speed
    L.append(d)
say("What if a poodle ate only instant ramen?!","What if a poodle ate ONLY instant RAMEN?!",gap=.08,range=1.7,shift=1.12,contour=[[0,1.12],[.45,1.0],[1,1.4]],emph={"3":[1.05,1.1,1.1],"5":[1.4,1.35,1.4],"7":[1.2,1.22,1.3]})
say("A poodle's hair never stops growing!","A poodle's hair NEVER stops growing!",gap=.06,range=1.5,shift=1.05,contour=[[0,.95],[1,1.1]],emph={"3":[1.25,1.25,1.3]})
say("So all that ramen has to go somewhere!","So all that ramen has to go SOMEWHERE!",gap=.04,range=1.6,shift=1.12,contour=[[0,1],[1,1.25]],emph={"7":[1.25,1.25,1.35]})
say("It's in the ears!","It's in the EARS!",gap=.02,range=1.6,shift=1.2,contour=[[0,1],[1,1.25]],emph={"3":[1.25,1.25,1.35]},drive=.3)
say("It's in the tail!","It's in the TAIL!",gap=.02,range=1.6,shift=1.3,contour=[[0,1],[1,1.3]],emph={"3":[1.25,1.25,1.35]},drive=.6)
say("It won't stop! It's in the kitchen! Somebody get chopsticks!","It WON'T STOP! It's in the KITCHEN! SOMEBODY GET CHOPSTICKS!",gap=0,range=1.5,shift=1.36,contour=[[0,.95],[.5,1.1],[1,1.38]],emph={"1":[1.1,1.15,1.2],"2":[1.1,1.15,1.2],"6":[1.05,1.2,1.3],"9":[1.1,1.15,1.3]},drive=1.0,gain=1.08)
L.append(dict(hold=1.0))
say("He's a noodle!","He's a NOODLE!",gap=.05,speed=.85,range=1.2,shift=1.05,contour=[[0,.95],[.5,1.3],[1,1.2]],hold=[[.3,.5,.4]],drive=1.2,gain=1.2)
L.append(dict(hold=.95))
say("Ten out of ten.","10 out of 10.",gap=0,speed=1.15,range=.75,shift=.9)
L.append(dict(hold=.45))
json.dump(dict(voice="am_fenrir",speed=1.32,lead=0.0,tail=.05,lines=L,music=dict(kind="pizz",bpm=160,gain=.48,chords=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],mute=[[6,8]]),sfx=[["pop",0,0,.01]]),open('v10/spec.json','w'))
