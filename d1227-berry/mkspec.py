import json
L=[]
def a(s,cap=None,gap=.07,speed=1.24,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx={**dict(range=1.6,shift=1.08,contour=[[0,1.02],[1,1.18]]),**fx}))
def hold(x):L.append(dict(hold=x))
a("Which one is a berry?","Which one is a BERRY?",gap=.0);hold(.3)               #0 1
a("Wrong! It's the banana!","WRONG! It's the BANANA!",drive=.7,shift=1.16,gap=.1)  #2
a("Strawberries lied to you!","Strawberries LIED to you!",gap=.1,drive=.4)         #3
a("Raspberry, or pumpkin?","Raspberry, or PUMPKIN?",gap=0);hold(.42)       #4 5
a("Pumpkin!","PUMPKIN!",gap=.12,shift=1.2,drive=.5)                                #6
a("Blackberry or eggplant?","Blackberry or EGGPLANT?",gap=0);hold(.42)               #7 8
a("Eggplant!","EGGPLANT!",gap=.1,shift=1.24,drive=.6)                              #9
a("Who named these things?!","WHO NAMED THESE THINGS?!",gap=.12,speed=1.1,range=1.6,shift=1.14,drive=.25) #10
a("Last one. Cherry or watermelon?","LAST ONE. Cherry or WATERMELON?",gap=.05,shift=1.05) #11
a("Don't cheat. Comment it!","Don't cheat. COMMENT IT!",gap=0,shift=1.0)              #12
sf=[["thud",0,0,1.1],["whoosh",0,0,.9],["pop",0,.25,.8],["tick",1,.0,1.2],["tick",1,.15,1.2],["buzz",2,0,1.1],["thud",2,.05,1.2],["ding",2,.5,.9],["whoosh",3,-.05,.8]]
for q,r in((4,6),(7,9)):sf+=[["whoosh",q,-.08,1],["thud",q,.05,.9],["tick",q+1,0,1.2],["tick",q+1,.14,1.2],["tick",q+1,.28,1.2],["thud",r,-.03,1.2],["ding",r,.05,1],["shutter",r,0,1]]
sf+=[["buzz",10,0,.6],["whoosh",11,-.08,1],["thud",11,.05,1],["pop",12,0,1],["tick",12,.3,1.2],["tick",12,.6,1.2],["tick",12,.9,1.2]]
json.dump(dict(voice="am_fenrir",speed=1.24,lead=0.0,tail=.3,lines=L,music=dict(kind="pizz",bpm=140,gain=.45,chords=[[60,64,67],[60,65,69],[59,62,67],[55,59,65]],mute=[[2,2],[10,10]]),sfx=sf),open('d1227-berry/spec.json','w'))
