import json
L=[]
def a(s,cap=None,gap=.07,speed=1.2,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx=fx))
a("Two friends drank the same poison. Only one died!","Two friends drank the SAME POISON. Only ONE died!",range=1.6,shift=1.06,emph={"5":[1.2,1.2,1.25],"7":[1.3,1.2,1.3]},drive=.3)
a("Burger chugged his in two seconds. He's fine!","Burger CHUGGED his in 2 seconds. He's FINE!",speed=1.26,range=1.55,shift=1.12,contour=[[0,1],[1,1.2]])
a("Taco sipped hers slowly. Dead!","Taco sipped hers SLOWLY. DEAD!",speed=1.14,gap=.1,range=1.35,shift=.96,emph={"4":[1.3,1.1,1.35]})
a("Same drink! Same glass! So how?!","Same drink! Same glass! So HOW?!",speed=1.22,gap=.12,range=1.7,shift=1.14,contour=[[0,1],[1,1.35]],drive=.3)
a("Detective Donut found one clue.",speed=1.2,gap=.1,range=1.2,shift=.92)
a("Her ice was gone!","Her ICE was GONE!",speed=1.1,gap=.1,range=1.4,shift=1.0,emph={"1":[1.25,1.2,1.25]})
a("The poison was frozen inside the ice!","The poison was frozen INSIDE the ICE!",speed=1.2,gap=.08,range=1.7,shift=1.18,emph={"6":[1.35,1.2,1.35]},drive=.6)
a("Burger finished before it melted!","Burger finished BEFORE it melted!",speed=1.24,gap=.12,range=1.5,shift=1.1)
a("Taco's last post? Nine point two. To die for.","Taco's last post? 9.2. TO DIE FOR.",speed=1.16,gap=.14,range=1.15,shift=.94)
a("But wait! Who made the ice?!","But wait! Who MADE the ICE?!",speed=1.18,gap=0,range=1.75,shift=1.2,contour=[[0,1],[1,1.35]],drive=.5)
json.dump(dict(voice="am_fenrir",speed=1.2,lead=0.0,tail=.55,lines=L,music=dict(kind="pizz",bpm=116,gain=.5,chords=[[50,53,57],[50,53,56],[46,50,53],[45,49,52]],mute=[[5,5],[9,9]]),
sfx=[["thud",0,0,1.0],["pop",0,.25,.9],["pop",0,.6,.9],["whoosh",0,1.45,1],["thud",0,1.75,1.3],["buzz",0,1.8,.6],["whoosh",1,-.08,.9],["rise",1,.15,.6],["ding",1,1.5,1],["whoosh",2,-.08,.9]]+[["tick",2,x,1.1] for x in(.1,.35,.6,.85,1.1)]+[["thud",2,1.35,1.3],["whoosh",3,-.08,.9]]+[["tick",3,x,1.2] for x in(.2,.5,.8,1.1,1.4,1.7)]+[["thud",4,0,1.0],["whoosh",4,.1,.8],["pop",5,.1,.9],["pop",5,.5,.9],["thud",6,0,.9],["shutter",6,.9,1.2],["shutter",6,1.15,1.2],["whoosh",7,-.08,.9],["pop",7,.2,.8],["shutter",8,.0,1.2],["ding",8,.95,1],["thud",9,0,1.1],["whoosh",9,.45,1],["rise",9,.6,.9],["thud",9,1.45,1.3]]),open('d1227-mystery/spec.json','w'))
