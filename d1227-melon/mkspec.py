import json
L=[]
def a(s,cap=None,gap=.08,speed=1.2,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx={**dict(range=1.55,shift=1.08,contour=[[0,1.08],[1,1.15]]),**fx}))
a("One big watermelon, or seven small ones?","1 BIG watermelon, or 7 SMALL ones?",speed=1.26,gap=.06)
a("Same price. Pick!","SAME PRICE. PICK!",gap=.3)
a("You took seven?!","You took SEVEN?!",gap=.05,shift=1.16,contour=[[0,1],[1,1.3]])
a("You just got robbed!","You just got ROBBED!",gap=.12,drive=.7,emph={"3":[1.25,1.2,1.3]})
a("The big one is only twice as wide. Watch.","The big one is only TWICE as wide. WATCH.",gap=.02,range=1.25,shift=.98)
L.append(dict(hold=1.75))
a("Seven poured in, and it's still not full!","SEVEN poured in, and it's STILL not full!",gap=.08,shift=1.14,drive=.4)
a("It holds eight!","It holds EIGHT!",gap=.14,shift=1.2,drive=.5)
a("Now make it three times as wide.","Now make it THREE times as wide.",gap=.06,shift=.98)
a("How many small ones fit in that?","How many small ones fit in THAT?",gap=0,contour=[[0,1],[1,1.3]])
sfx=[["thud",0,0,1.1],["pop",0,.35,.8],["pop",0,.6,.8],["pop",0,.85,.8],["ding",1,0,.7],["tick",1,.5,1.2],["tick",1,.8,1.2],["tick",1,1.05,1.2],["whoosh",2,-.08,1],["buzz",3,0,1],["thud",3,.6,1.2],["whoosh",4,-.1,.9]]
sfx+=[["pop",5,.05+i*.235,1.2] for i in range(7)]+[["whoosh",5,i*.47,.5] for i in range(4)]+[["buzz",6,1.2,.7],["whoosh",7,-.1,1],["ding",7,.35,1.1],["thud",7,.35,1],["whoosh",8,-.1,1],["thud",8,.55,1.2],["rise",9,.2,.8],["ding",9,1.0,.7]]
json.dump(dict(voice="am_fenrir",speed=1.2,lead=0.0,tail=.2,lines=L,music=dict(kind="pizz",bpm=138,gain=.46,chords=[[60,64,67],[65,69,72],[62,65,69],[55,59,62]],mute=[[3,3]]),sfx=sfx),open('d1227-melon/spec.json','w'))
