import json
L=[]
def a(s,cap=None,gap=.08,speed=1.18,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx=fx))
a("Cut this croissant only one time!","Cut this croissant only 1 TIME!",range=1.55,shift=1.08,emph={"4":[1.25,1.2,1.25]},contour=[[0,1.1],[1,1.15]])
a("How many pieces can you get?",range=1.5,shift=1.06,contour=[[0,1],[1,1.25]])
a("Everyone says two.","Everyone says 2.",gap=.1,range=1.2,shift=.98)
a("Nope!","NOPE!",gap=.1,range=1.5,shift=1.15,drive=.7,gain=1.1)
a("Look at the shape.",gap=.1,range=1.4,shift=1.03)
a("One cut, three pieces!","1 cut, 3 PIECES!",gap=.08,range=1.5,shift=1.12,drive=.3)
a("Two cuts, six pieces!","2 cuts, 6 PIECES!",gap=.14,range=1.6,shift=1.2,drive=.5)
a("So what about three cuts?","So what about 3 CUTS?",gap=.1,range=1.4,shift=1.0,contour=[[0,1],[1,1.25]])
a("Comment your number!","Comment your NUMBER!",gap=.0,range=1.5,shift=1.1)
json.dump(dict(voice="am_fenrir",speed=1.18,lead=0.0,tail=.3,lines=L,music=dict(kind="pizz",bpm=124,gain=.5,chords=[[57,60,64],[62,65,69],[55,59,62],[60,64,67]],mute=[[3,3],[7,7]]),
sfx=[["thud",0,.0,.9],["whoosh",1,-.08,.8]]+[["tick",1,x,1.2] for x in(.2,.6,1.0,1.4)]+[["whoosh",2,-.1,.9],["thud",2,.1,.9],["buzz",3,0,1.1],["whoosh",4,-.1,.9]]+[z for i in(5,6) for z in(["whoosh",i,-.12,1.1],["thud",i,.12,1.1],["pop",i,.62,1.0])]+[["ding",6,.7,1],["whoosh",7,-.05,.9],["thud",7,.75,1],["pop",8,0,.9],["tick",8,.3,1.2],["tick",8,.6,1.2],["tick",8,.9,1.2],["rise",8,.4,.7]]),open('d1226-croissant/spec.json','w'))
