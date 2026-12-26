import json
R=[l.split('|') for l in '''rule|PAULA|In this town, nobody can ask a question.|.05
da1|TOWN|Don't ask!|.12
wai|PAULA|My waiter can't ask what I want.|.2
cha|PAULA|Today I got a chair.|.45
det|PAULA|Our detective just arrests people alphabetically.|.35
dou|PAULA|He's up to Doug.|.2
trip|PAULA|On road trips, the kids just say:|.35
not|KID|We're not there yet.|.25
nine|PAULA|It's been nine years.|.35
im|PAULA|I'm Paula. I'm 34. I host the quiz show.|.45
ans|PAULA|I just read the answers.|.2
mar|PAULA|I've been married for six years.|.4
nam|PAULA|I don't know his name.|.45
da2|TOWN|Don't ask!|.4
lic|PAULA|So I checked his driver's license.|.35
dav|PAULA|It says, probably Dave.|.4
nig|PAULA|So one night, I said every name there is.|.4
frk|PAULA|Frank. Fred. Greg.|.35
grg|PAULA|Four Gregs came over.|.75
hon|PAULA|So I just said, honey, your name is...|.45
voi|PAULA|And my voice went up at the end.|.3
da3|TOWN|Don't ask!|.75
one|PAULA|They let me go at midnight. There was one light on.|.7
boo|PAULA|The information booth. Mabel's worked there forty years.|.3
fou|MABEL|I used to get four hundred questions a day.|.6
loved|MABEL|I loved it.|.35
sai|PAULA|So that's why you made the rule.|.35
nev|MABEL|I never made a rule.|.5
wor|MABEL|Then I had the worst morning of my life.|.75
cam|MABEL|And I came to work.|.5
hun|MABEL|Four hundred questions.|.6
ok|MABEL|Not one of them was, are you okay?|.5
car|MABEL|So I made a little sign.|.6
da4|MABEL|Don't ask.|.6
did|PAULA|And nobody did.|.8
hop|MABEL|I was hoping somebody would.|1.0
sat|PAULA|So I sat down.|1.2
how|PAULA|Mabel. How are you?|.8
lon|MABEL|How long have you got?|1.9
hrs|PAULA|It took nine hours.|.8
sig|PAULA|Then we fixed the sign.|.25
wa2|PAULA|The waiter asked me what I wanted.|.7
pan|PAULA|I panicked. I said, a chair.|.35
do1|COP|Did you do it?|.65
do2|ZACH|Yes.|.3
ki2|TEEN|Are we there yet?|.45
mrc|DAD|We passed it in March.|.4
hom|PAULA|Then I asked my husband his name.|.45
gr1|GREG|Greg.|.5
gr2|PAULA|I said Greg!|.35
gr3|GREG|I thought you meant them.|.3
you|GREG|What's yours?|.9
lin|PAULA|Now Mabel has a line every morning.|.7
all|TOWN|How are you?|.3
end|MABEL|Oh, don't ask.|.7'''.split('\n')]
o=[]
for i,w,x,g in R:
    d=dict(id=i,who=w,text=x,gap=float(g))
    if w=='TOWN':d['crowd']=1;d['shout']=1
    if i=='da4':d['shout']=0
    if i=='end':d['tail']=2.3
    if i=='frk':d['sp']=.72
    if i=='how':d['sp']=.88
    o.append(d)
json.dump(o,open('ep31/script.json','w'),indent=1,ensure_ascii=False)
