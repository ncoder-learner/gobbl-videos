import json
L=[dict(say="Hit pause! That's your dinner tonight!",cap="Hit pause! That's your dinner tonight!",gap=0,speed=1.12,fx=dict(range=1.55,shift=1.12,contour=[[0,1.1],[1,1.2]],emph={"0":[1.2,1.25,1.3]},drive=.5))]
json.dump(dict(voice="am_fenrir",speed=1.3,lead=0.0,tail=1.583,lines=L,music=dict(kind="pizz",bpm=160,gain=.4,chords=[[60,64,67],[65,69,72]],mute=[]),sfx=[["tick",0,round(i*.1,2),.7] for i in range(29)]+[["thud",0,0,.7]]),open('d1226-pause/spec.json','w'))
