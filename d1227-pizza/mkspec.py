import json
L=[]
def a(s,cap=None,gap=.08,speed=1.2,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx=fx))
a("You've been cutting pizza wrong!","You've been cutting pizza WRONG!",gap=.06,range=1.65,shift=1.12,emph={"4":[1.25,1.25,1.3]},contour=[[0,1.1],[1,1.2]],drive=.3)
a("With four cuts, what's the most slices you can get?","With 4 CUTS, what's the most slices you can get?",range=1.5,shift=1.05,contour=[[0,1],[1,1.25]])
a("Everyone says eight.","Everyone says 8.",gap=.1,range=1.2,shift=.98)
a("Nope!","NOPE!",gap=.1,range=1.5,shift=1.15,drive=.7,gain=1.1)
a("Never cut through the same spot twice.","Never cut through the same spot TWICE.",gap=.1,range=1.45,shift=1.03)
a("With three cuts, you get seven!","With 3 cuts, you get 7!",gap=.08,speed=1.15,range=1.5,shift=1.1,emph={"1":[1.2,1.1,1.2]},drive=.2)
a("And with four, you get eleven!","And with 4, you get 11!",gap=.12,speed=1.12,range=1.65,shift=1.18,emph={"2":[1.15,1.1,1.2],"5":[1.25,1.2,1.25]},drive=.35)
a("Nobody said they had to be equal.",gap=.12,range=1.2,shift=.92)
a("So what about five cuts?","So what about 5 CUTS?",gap=.08,range=1.45,shift=1.02,contour=[[0,1],[1,1.25]])
a("Comment your number!","Comment your NUMBER!",gap=0,range=1.5,shift=1.1)
json.dump(dict(voice="am_fenrir",speed=1.2,lead=0.0,tail=.35,lines=L,music=dict(kind="pizz",bpm=132,gain=.5,chords=[[60,64,67],[57,60,64],[62,65,69],[55,59,62]],mute=[[3,3],[7,7]]),
sfx=[["thud",0,.0,.9],["whoosh",0,.0,.9],["whoosh",1,-.08,.8]]+[["tick",1,x,1.2] for x in(.4,.8,1.2,1.6,2.0,2.3)]+[["whoosh",2,-.1,.9]]+[["thud",2,x,.6] for x in(.1,.25,.4,.55)]+[["buzz",3,0,1.1],["whoosh",4,-.1,.9],["pop",4,.5,.8],["pop",4,1.0,.8]]+[z for i in(5,6) for z in(["whoosh",i,-.12,1.1],["thud",i,.12,1.1],["pop",i,.62,1.0])]+[["ding",6,.7,1],["whoosh",7,-.05,.8],["pop",7,.9,.8],["whoosh",8,-.05,.9],["thud",8,.75,1],["pop",9,0,.9],["tick",9,.3,1.2],["tick",9,.6,1.2],["tick",9,.9,1.2],["rise",9,.4,.7]]),open('d1227-pizza/spec.json','w'))
