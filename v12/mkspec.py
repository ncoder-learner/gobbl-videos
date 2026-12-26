import json
m=dict(range=1.45,shift=1.05,contour=[[0,1.03],[1,1.08]])
def s(t,gap,cap=None,**k):
    d=dict(say=t,gap=gap,fx={**m,**k})
    if cap:d['cap']=cap
    return d
L=[s("Which slice is bigger? Keep score.",.1,contour=[[0,1.1],[1,1.15]]),dict(hold=1.7),
s("The eighth! Because an eighteen inch pizza is huge.",.28,"The eighth! Because an 18 inch pizza is HUGE."),
s("Round two. Two small cookies, or one big one?",.1,contour=[[0,1],[1,1.25]]),dict(hold=1.7),
s("The two small ones. Finally!",.28,emph={"4":[1.2,1.25,1.25]}),
s("Last one. Cut this cake into eight equal pieces, with only three cuts.",.12,"Last one. Cut this cake into 8 equal pieces, with only 3 cuts."),
s("Comment how before the timer ends.",.05),dict(hold=2.6),
s("Two cuts on top.",.3,"2 cuts on top."),s("Then one through the side!",.3,"Then 1 through the SIDE!",emph={"4":[1.2,1.2,1.25]}),
s("So four people get stuck with the bottom.",.3,"So 4 people get stuck with the BOTTOM."),
s("Did you get all three? Prove it.",.15,"Did you get all 3? Prove it.")]
json.dump(dict(voice="am_puck",speed=1.14,lead=.05,tail=.1,lines=L,music=dict(kind="pizz",bpm=118,gain=.45,chords=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],mute=[[1,1],[4,4],[8,8]]),
sfx=[["pop",0,0,.8]]+[["tick",1,x,1.5] for x in(0,.57,1.13)]+[["ding",2,0,1],["whoosh",3,-.1,.9],["pop",3,.9,.9],["pop",3,1.6,.8]]+[["tick",4,x,1.5] for x in(0,.57,1.13)]+[["ding",5,0,1],["whoosh",6,-.1,.9]]+[["tick",8,x,1.5] for x in(0,.65,1.3,1.95)]+[["whoosh",9,.05,1],["whoosh",9,.45,1],["whoosh",10,.45,1.1],["ding",10,.95,.9],["thud",11,.1,.8],["whoosh",12,-.1,.8]]),open('v12/spec.json','w'))
