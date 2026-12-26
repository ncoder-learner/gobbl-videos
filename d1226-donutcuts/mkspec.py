import json
L=[]
def a(s,cap=None,gap=.08,speed=1.18,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx=fx))
a("Cut this donut with only three cuts!","Cut this donut with only 3 cuts!",range=1.55,shift=1.08,emph={"5":[1.25,1.2,1.25]},contour=[[0,1.1],[1,1.15]])
a("How many pieces can you get?",range=1.5,shift=1.06,contour=[[0,1],[1,1.25]])
a("Everyone says six.","Everyone says 6.",gap=.1,range=1.2,shift=.98)
a("Nope!","NOPE!",gap=.1,range=1.5,shift=1.15,drive=.7,gain=1.1)
a("Stop cutting through the middle.",gap=.1,range=1.4,shift=1.03)
a("One cut, two pieces.","1 cut, 2 pieces.",gap=.06,range=1.4,shift=1.04)
a("Two cuts, five pieces.","2 cuts, 5 pieces.",gap=.06,range=1.5,shift=1.1)
a("Three cuts, nine pieces!","3 cuts, 9 PIECES!",gap=.16,range=1.6,shift=1.2,drive=.5)
a("But that's not the record.",gap=.1,range=1.25,shift=.94)
a("Tilt the knife, and you can get thirteen!","Tilt the knife, and you can get 13!",gap=.14,range=1.6,shift=1.12,emph={"7":[1.25,1.2,1.3]},drive=.5)
a("How? Ask your smartest friend.","How? Ask your smartest friend.",gap=.0,range=1.3,shift=1.0)
json.dump(dict(voice="am_fenrir",speed=1.18,lead=0.0,tail=.25,lines=L,music=dict(kind="pizz",bpm=124,gain=.5,chords=[[57,60,64],[62,65,69],[55,59,62],[60,64,67]],mute=[[3,3],[8,8]]),
sfx=[["thud",0,.0,.9],["whoosh",1,-.08,.8]]+[["tick",1,x,1.2] for x in(.2,.6,1.0,1.4)]+[["whoosh",2,-.1,.9]]+[["thud",2,x,.7] for x in(.1,.35,.6)]+[["buzz",3,0,1.1],["whoosh",4,-.1,.9]]+[z for i in(5,6,7) for z in(["whoosh",i,-.12,1.1],["thud",i,.12,1.1],["pop",i,.62,1.0])]+[["ding",7,.7,1],["whoosh",9,.1,1.1],["thud",9,1.35,1.2],["ding",9,1.4,1],["pop",10,0,.9],["rise",10,.5,.7]]),open('d1226-donutcuts/spec.json','w'))
