import json
L=[]
def a(s,cap=None,gap=.08,speed=1.24,**fx):L.append(dict(say=s,cap=cap or s,gap=gap,speed=speed,fx={**dict(range=1.6,shift=1.1,contour=[[0,1.05],[1,1.12]]),**fx}))
def hold(x):L.append(dict(hold=x))
a("Don't lose the meatball!","DON'T lose the MEATBALL!",drive=.6,gap=.15)
a("Too easy? Faster!","Too easy? FASTER!",gap=.2,shift=1.12)
a("Okay, now you're gonna lose it!","Okay, NOW you're gonna LOSE IT!",gap=.05,shift=1.18,drive=.5)
hold(.95)
a("Stop! One, two, or three?","STOP! ONE, TWO, or THREE?",gap=0,speed=1.12,drive=.5);hold(.6)
a("It's under three!","It's under THREE!",gap=.1,shift=1.12)
a("But did you see the cat?","But did you see THE CAT?",gap=.12,speed=1.1,range=1.2,shift=.94,contour=[[0,1],[1,1.2]])
a("It stole three foods while you were staring!","It STOLE three foods while you were staring!",gap=.08,shift=1.14)
a("Go back and name all three!","GO BACK and name ALL THREE!",gap=0,shift=1.1)
json.dump(dict(voice="am_fenrir",speed=1.24,lead=0.0,tail=.15,lines=L,music=dict(kind="pizz",bpm=150,gain=.42,chords=[[57,60,64],[57,60,65],[55,59,62],[56,59,64]],mute=[[4,5],[7,7]]),sfx=[["pop",0,0,.01]]),open('d1227-meatball/spec.json','w'))
