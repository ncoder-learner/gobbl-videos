import json
L=[]
def say(s,cap=None,gap=.05,speed=None,**fx):
    d=dict(say=s,gap=gap,fx=fx)
    if cap:d['cap']=cap
    if speed:d['speed']=speed
    L.append(d)
say("How many donuts of sugar are in this one coffee?!","How many DONUTS of sugar are in this ONE coffee?!",gap=.1,range=1.7,shift=1.12,contour=[[0,1.1],[.45,1.0],[1,1.4]],emph={"2":[1.15,1.2,1.25],"8":[1.35,1.3,1.35],"9":[1.15,1.2,1.25]})
say("Guess! Now!","GUESS! NOW!",gap=.12,range=1.5,shift=1.2,contour=[[0,1.15],[1,1.2]],emph={"1":[1.1,1.15,1.25]},drive=.3)
N="One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen".split()
def num(a,b,sp,sh0,sh1,dr):
    for i in range(a,b+1):
        k=(i-a)/max(1,b-a);say(N[i-1]+"!",gap=.02,speed=sp,range=1.3,shift=sh0+(sh1-sh0)*k,contour=[[0,1.15],[1,.95]],drive=dr)
num(1,5,1.45,.98,1.12,0)
say("Okay, that's breakfast.",gap=.06,speed=1.4,range=1.1,shift=.95,contour=[[0,1],[1,.85]])
num(6,10,1.55,1.05,1.22,.2)
say("Why is it still going?!","WHY is it STILL GOING?!",gap=.05,speed=1.35,range=1.6,shift=1.3,contour=[[0,1.1],[1,1.35]],emph={"0":[1.1,1.15,1.2],"3":[1.2,1.2,1.3]},drive=.7)
num(11,16,1.7,1.12,1.38,.7)
L.append(dict(hold=.4))
say("Seventeen!","SEVENTEEN!!",gap=.12,speed=1.0,range=1.3,shift=1.3,contour=[[0,1],[.5,1.3],[1,1.2]],hold=[[.45,.8,.55]],vib=[8,.04],drive=1.3,gain=1.2)
say("Seventeen donuts! With a straw!","17 donuts! With a STRAW!",gap=.1,range=1.6,shift=1.2,contour=[[0,1.05],[1,1.25]],emph={"4":[1.3,1.3,1.35]},drive=.5)
say("Nine out of ten.","9 out of 10.",gap=0,speed=1.15,range=.75,shift=.9)
L.append(dict(hold=.35))
json.dump(dict(voice="am_fenrir",speed=1.3,lead=0.0,tail=.05,lines=L,music=dict(kind="pizz",bpm=164,gain=.42,chords=[[57,60,64],[60,64,67],[53,57,60],[55,59,62]],mute=[[21,22]]),sfx=[["pop",0,0,.01]]),open('v11/spec.json','w'))
