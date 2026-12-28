import json
L=[]
def a(s,cap=None,gap=.08,speed=1.2,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx={**dict(range=1.55,shift=1.06,contour=[[0,1.05],[1,1.12]]),**fx}))
def hold(x):L.append(dict(hold=x))
a("Mushrooms!","MUSHROOMS!",gap=.06,shift=1.12,speed=1.08,range=1.6,drive=.4)
a("Nope, meh, good, or love?","Nope, meh, good, or love?",gap=.28,speed=1.2,range=1.4)
a("Dark chocolate!","DARK CHOCOLATE!",gap=0,shift=1.08);hold(.6)
a("Ramen!","RAMEN!",gap=0,shift=1.12);hold(.6)
a("Now, the one that ends friendships.","Now, the one that ENDS FRIENDSHIPS.",gap=.18,speed=1.05,range=1.15,shift=.92)
a("Oysters!","OYSTERS!",gap=0,speed=1.0,range=1.8,shift=1.2,drive=.7);hold(.85)
a("If you said love, somebody you know just said nope!","If you said LOVE, somebody you know just said NOPE!",range=1.6,shift=1.08,emph={"8":[1.3,1.15,1.3]})
a("So who is it?","So WHO is it?",gap=.14,range=1.2,shift=.95,contour=[[0,1],[1,1.25]])
a("Send this to a friend and see if you match!","SEND THIS to a friend and see if you MATCH!",gap=0,shift=1.12)
json.dump(dict(voice="am_fenrir",speed=1.2,lead=0.0,tail=.25,lines=L,music=dict(kind="pizz",bpm=132,gain=.4,chords=[[52,55,59],[52,55,60],[50,54,57],[47,51,54]],mute=[[6,7],[10,10]]),sfx=[["pop",0,0,.01]]),open('d1228-ends/spec.json','w'))
