import json
L=[]
def a(s,cap=None,gap=.08,speed=1.2,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx=fx))
a("This chocolate bar breaks everyone's brain!","This chocolate bar BREAKS everyone's brain!",gap=.06,range=1.6,shift=1.1,emph={"3":[1.25,1.2,1.3]},contour=[[0,1.1],[1,1.15]],drive=.25)
a("Snap it into twenty four squares. What's the fewest snaps?","Snap it into 24 squares. What's the FEWEST snaps?",range=1.5,shift=1.05,contour=[[0,1],[1,1.25]])
a("Everyone says eight.","Everyone says 8.",gap=.1,range=1.2,shift=.98)
a("Wrong!","WRONG!",gap=.1,range=1.5,shift=1.15,drive=.7,gain=1.1)
a("One snap only ever adds one piece.","1 snap only ever adds 1 PIECE.",gap=.1,range=1.45,shift=1.03)
a("So it's always twenty three!","So it's ALWAYS 23!",gap=.1,speed=1.15,range=1.6,shift=1.16,emph={"2":[1.2,1.15,1.2]},drive=.4)
a("Long way, short way, doesn't matter.",gap=.12,range=1.3,shift=.96)
a("But what if you use a knife, and stack the pieces?","But what if you use a KNIFE, and STACK the pieces?",gap=.1,speed=1.22,range=1.5,shift=1.05,contour=[[0,1],[1,1.2]])
a("Now what's the fewest?","Now what's the FEWEST?",gap=0,range=1.55,shift=1.1,contour=[[0,1],[1,1.25]])
a("Comment it!","COMMENT IT!",gap=0,range=1.5,shift=1.12)
json.dump(dict(voice="am_fenrir",speed=1.2,lead=0.0,tail=.35,lines=L,music=dict(kind="lofi",bpm=112,gain=.55,chords=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]],mute=[[3,3],[7,7]]),
sfx=[["thud",0,.0,.9],["shutter",0,.0,1.0],["whoosh",1,-.08,.8]]+[["tick",1,x,1.2] for x in(.4,.8,1.2,1.6,2.0,2.3,2.6)]+[["whoosh",2,-.1,.9]]+[["shutter",2,.05+i*.09,1.1] for i in range(8)]+[["buzz",3,0,1.1],["whoosh",4,-.1,.9]]+[["shutter",4,x,1.3] for x in(.12,.62,1.12)]+[["pop",4,x,.9] for x in(.2,.7,1.2)]+[["whoosh",5,-.1,1]]+[["shutter",5,.05+i*.04,.8] for i in range(23)]+[["thud",5,1.0,1.1],["ding",5,1.05,1],["shutter",6,.1,1],["shutter",6,.55,1],["pop",6,1.0,.8],["whoosh",7,-.05,.9],["thud",7,.7,.9],["thud",7,1.3,.8],["thud",7,1.6,.8],["thud",7,1.85,.8],["pop",8,0,.9],["tick",8,.3,1.2],["tick",8,.6,1.2],["tick",8,.9,1.2],["pop",9,0,1],["rise",9,.1,.7]]),open('d1227-choco/spec.json','w'))
