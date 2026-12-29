"""Flags lines that read like AI wrote them. python3 kit/human.py script.txt, or check([lines]) -> list of problems."""
import re,sys
AI=["here's the thing","let's dive","dive in","buckle up","but wait, there's more","you won't believe","little did","the truth is","in a world","game changer","mind-blowing","mind blowing","breaks your brain","blow your mind","secret","unlock","elevate","delve","journey","ultimate","literally insane","did you know","fun fact","in fact","moreover","however","therefore","additionally","furthermore","turns out","think again","plot twist","the best part","that's right","not just","isn't just","whether you're","from the moment","so next time","actually a masterpiece","somebody you know","the answer will shock"]
STIFF={r"\bit is\b":"it's",r"\bdo not\b":"don't",r"\bdoes not\b":"doesn't",r"\bcannot\b":"can't",r"\byou are\b":"you're",r"\bthey are\b":"they're",r"\bthat is\b":"that's",r"\bI am\b":"I'm",r"\bis not\b":"isn't",r"\bgoing to\b":"gonna",r"\bwant to\b":"wanna",r"\bwill not\b":"won't",r"\bwe are\b":"we're",r"\bI have\b":"I've"}
HUMAN=r"\b(okay|ok|so|wait|like|honestly|nah|yeah|bro|dude|i mean|no way|hold on|wanna|gonna|kinda|dunno|swear|serious|nope|huh|man|look|alright|well)\b"
def check(lines):
    t=' '.join(lines).replace('\u2019',"'");lo=t.lower();S=[x.strip() for x in re.split(r'(?<=[.?!])\s+',t) if x.strip()];n=[len(x.split()) for x in S];b=[]
    for p in AI:
        if p in lo:b.append(f'"{p}" is a stock AI phrase')
    for p,q in STIFF.items():
        m=re.search(p+r"(?!\s*[.?!])",t,re.I)
        if m:b.append(f'say "{q}", not "{m[0]}"')
    if re.search('[\u2014\u2013;]',t):b.append('no dashes or semicolons, nobody says those')
    if len(S)>=4 and max(n)-min(n)<5:b.append('every sentence is about the same length, mix a 2 word one with a 10 word one')
    if len(S)>=4 and min(n)>4:b.append('no short reaction anywhere, add one like "Nope." or "I\'m serious."')
    if max(n)>18:b.append('a sentence is over 18 words, nobody talks that long in one breath')
    if len(t.split())>12 and not re.search(HUMAN,lo):b.append('nothing in it sounds like a person talking, add one natural word like so, wait, nah or honestly')
    if len(re.findall(HUMAN,lo))>max(3,len(S)):b.append('too many filler words, now it sounds like a fake teenager')
    if t.count('!')>2:b.append('too many exclamation marks')
    f=[x.split()[0].lower().strip(',') for x in S]
    for a,c in zip(f,f[1:]):
        if a==c and len(S)>3:b.append(f'two sentences in a row start with "{a}"');break
    if re.search(r"\b(\w+), (\w+),? and (\w+)\b",lo):b.append('a neat list of three is an AI habit, use two or four')
    if re.search(r"\bnot (a|an|the|about|because)\b[^.?!]*,? (but|it's|it is)\b",lo):b.append('"not this, it\'s that" is an AI pattern')
    return b
if __name__=='__main__':
    p=check([x for x in open(sys.argv[1]).read().split('\n') if x.strip()]);print('\n'.join('- '+x for x in p) or 'PASS, sounds like a person');sys.exit(bool(p))
