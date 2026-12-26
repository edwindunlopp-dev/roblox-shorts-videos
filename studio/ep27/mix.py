import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('mag','sup','spy','arlo','one','once','cave','baby','space','paint','winter','back','now','rab','face','gone','tat'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('k1','k2','k5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
add(fx,S('k2')-.05,pop(300),.4)
for t in (.6,1.7,S('arlo')+.4,S('easy')+1.2,S('no')+.4,S('back')+.2,S('back')+1.2,S('hi')-.5):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def paper():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,4))*np.sin(np.pi*x/.16)*.5
def scrib():x=tt(.13);n=R.normal(size=len(x));return (n-lp(n,9))*np.sin(np.pi*x/.13)*.4
def beepy(f,d=.12):x=tt(d);return np.sin(2*np.pi*f*x)*np.sin(np.pi*x/d)
def ufo(d):x=tt(d);f=420+130*np.sin(2*np.pi*5.5*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def claps(d):
    o=np.zeros(int(d*SR)+9000)
    for _ in range(int(d*55)):
        i=int(R.random()*(d-.05)*SR);n=lp(R.normal(size=1400),3)*np.exp(-np.arange(1400)/260);o[i:i+1400]+=n*R.random()
    return o*.5
# proofs
add(fx,S('mag')+.5,ding(1568),.12);add(fx,S('mag')+.6,ding(1976),.1);add(fx,S('mag2')+.75,pop(500),.4)
add(fx,S('sup')+.9,paper(),.4);add(fx,S('sup')+1.05,ding(1319),.08)
for i in range(5):add(fx,S('sup2')-.05+i*.42,pop(340+90*(i%2)),.3)
add(fx,S('spy')-.05,crowdm(2.0),.5);add(fx,S('spy')+.85,paper(),.5)
# street
for i in range(7):add(fx,S('easy')+.05+i*.36,step(),.3)
add(fx,S('easy')+1.25,paper(),.3);add(fx,E('no')+.02,tick(),.4)
# attempts
for t in (.4,1.1,1.8):add(fx,S('cave')+t,slide(1100,700,.09),.1);add(fx,S('cave')+t+.22,slide(1100,700,.09),.04)
add(fx,S('cave')-.1,rumble(E('k3')-S('cave')+.2),.12);add(fx,S('k3'),crowdm(1.0),.45);add(fx,S('k3'),boom(.8),.3)
add(fx,E('baby')+.1,tick(),.3);add(fx,E('baby')+.4,tick(),.3)
add(fx,S('word')-.1,crowdm(1.6),.55);add(fx,S('word')-.05,claps(1.5),.25);add(fx,S('word')-.05,pop(700),.4)
for i,f in enumerate((880,1175,880,1397)):add(fx,S('space')+.1+i*.3,beepy(f),.09)
for t in (1.7,2.1,2.5):add(fx,S('space')+t,tick(),.3)
add(fx,S('ali')-.75,ufo(E('ali')-S('ali')+1.0),.1);add(fx,S('ali')-.2,ding(1760),.1)
# night
for t in np.arange(S('night')-.2,S('book')-.2,1.37):add(fx,t,cricket(),.045)
for i in range(6):add(fx,S('night')+i*.48,step(),.25)
for i in range(9):add(fx,S('mail')+1.35+i*.17,scrib(),.35)
add(fx,E('mail')+.05,ding(1319),.12)
for i in range(6):add(fx,S('every')-.05+i*.1,paper(),.2)
add(fx,S('book')+.95,whoosh(.3,14),.25);add(fx,S('book')+1.0,ding(1047),.08)
for i in range(4):add(fx,S('paint')+.1+i*.55,lp(whoosh(.4,8),4),.22)
for i in range(3):add(fx,S('desk')+.0+i*.3,rumble(.28),.25)
add(fx,S('desk')+.95,bonk(),.25)
for t in (S('back')+.55,S('back')+1.5):add(fx,t,pop(520),.5);add(fx,t+.03,ding(1568),.16);add(fx,t+.1,ding(1976),.1);add(fx,t+.1,crowdm(.8),.35)
f=E('hi2')+.1;[add(fx,f+i*.07,ding(q),.17) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,crowdm(1.5),.6);add(fx,f,claps(1.6),.3)
# payoffs
add(fx,S('rab')+.85,slide(300,700,.2),.12);add(fx,S('rab')+1.2,pop(640),.45)
add(fx,S('face')+.0,crowdm(1.0),.6);add(fx,S('face')+.05,pop(700),.5);add(fx,S('face')+.75,slide(700,200,.35),.1);add(fx,S('face')+1.12,boom(.7),.6)
add(fx,S('gone')+1.15,crowdm(1.6),.45);add(fx,S('gone')+1.2,paper(),.4);add(fx,S('gone')+1.55,paper(),.4)
add(fx,S('tat')+.55,slide(300,480,.4),.08);add(fx,S('brave')+.85,bonk(),.4)
# music
tuneA=((72,.5),(76,.5),(79,1),(76,.5),(74,.5),(77,1),(74,.5),(71,.5),(74,.5),(77,.5),(76,1),(None,1),(79,.5),(81,.5),(79,.5),(76,.5),(72,1),(76,1),(77,.5),(74,.5),(71,.5),(74,.5),(72,1.5),(None,.5))
bounce(0,E('k1')+.05,1,122,tuneA);bounce(S('mag')-.1,S('one')-.1,1,122,tuneA);bounce(S('k2')-.02,E('k2')+.1,1,122,tuneA)
for a,b in (('cave','k3'),('baby','bab'),('space','ali')):
    t=S(a);i=0
    while t<E(a)-.1:add(mu,t,pizz((48,51,55,51)[i%4]),.24);t+=.245;i+=1
def notes(a,b,q,step=2.4,v=1):
    t=a;k=0
    while t<b-.4:
        c,h=q[k%len(q)]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*v)
        add(mu,t+1.2,piano(h),.13*v);add(mu,t+1.8,piano(h-5),.08*v)
        for n in c:add(mu,t,pad(n-12,step+.3),.035*v)
        k+=1;t+=step
q1=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
q2=[((53,57,60),77),((55,59,62),79),((52,55,60),76),((57,60,64),81)]
notes(S('once')-.1,E('once')+.2,q1,2.4,.7)
notes(S('night')-.15,E('every')+.3,q1)
notes(S('book')-.1,E('book')+.2,q1[2:],2.4,.8)
# silence for "I can't read." then the town
for j,n in enumerate((48,55,60,64,67)):add(mu,S('k4')+.1+j*.12,piano(n,3),.17)
for n in (48,55,60,64):add(mu,S('k4'),pad(n,2.2),.06)
notes(S('look')-.15,E('desk')+.2,q2,2.4,1.1)
notes(S('winter')-.05,S('back')-.05,q2,2.0,1)
bounce(S('back')-.02,S('back')+2.3,.8,132,tuneA)
bounce(f,S('tat')-.1,1,132,tuneA);bounce(S('k5')-.02,E('k5')+.75,1,132,tuneA)
for j,n in enumerate((60,64,67,72)):add(mu,E('k5')+.85+j*.09,pizz(n),.3)
add(mu,E('k5')+1.3,tuba(36,.35),.4)
finish()
