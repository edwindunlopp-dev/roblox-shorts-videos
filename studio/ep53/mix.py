import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def paper():x=tt(.18);n=R.normal(size=len(x));return (n-lp(n,6))*np.hanning(len(x))
def ripp():x=tt(.42);n=R.normal(size=len(x));return (n-lp(n,5))*(.4+.6*(np.sin(2*np.pi*38*x)>0))*np.minimum(1,x*30)*np.exp(-x*4)
def register():return np.concatenate([clang(1900)[:9000]*np.linspace(1,0,9000)*.6,clunk()*.5])
def creak():x=tt(.5);f=260+60*np.sin(2*np.pi*2*x);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(2*np.pi*31*x)*np.hanning(len(x))
def siren(d):x=tt(d);f=np.where((x*1.7)%1<.5,960,720);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
for i in('p1','p2','p3','n1','a1','a2','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c3','c5'):add(fx,S(i),crowdm(1.0),.45);add(fx,S(i)-.05,pop(420),.3);[add(fx,S(i)+.05+j*.09,paper(),.18) for j in range(5)]
for t in(.6,1.7):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,.38,paper(),.4);add(fx,.45,wood(),.3)
for j in range(4):add(fx,S('p1')+.2+j*1.0,creak(),.05);add(fx,S('p1')+.5+j*1.0,paper(),.12)
add(fx,S('p1b')-.05,ding(1568),.12)
add(fx,E('p2')+.1,tuba(36,.35),.25)
for j in range(9):add(fx,S('p2b')-.1+j*.17,paper(),.22);add(fx,S('p2b')-.1+j*.17,pop(300+j*45),.1)
add(fx,S('p3')+1.6,paper(),.25);add(fx,S('p3b')-.1,boom(.7),.5);add(fx,S('p3b')-.08,clunk(),.6);add(fx,S('p3b')+.35,ding(988),.15)
add(fx,S('n1b')-.1,wood(),.2);add(fx,S('c2')-.1,whoosh(.16,6),.6);add(fx,S('c2')-.02,bonk(),.4);add(fx,S('c2')+.02,register(),.25)
add(fx,S('a1')+.45,paper(),.25);add(fx,S('a1b')+.3,whoosh(.35,10),.25);add(fx,S('a1b')+.72,ding(1976),.16);add(fx,E('a1b')+.02,tuba(36,.4),.25)
add(fx,S('a2b')-.08,clunk(),.3);[add(fx,S('a2b')-.05+j*.07,ding(q),.13) for j,q in enumerate((784,988,1175,1568))]
b=S('a3')-.35;add(fx,b+.1,paper(),.35);[add(fx,b+.75+j*.2,lp(R.normal(size=3500),9)*np.hanning(3500),.8) for j in range(5)];add(fx,E('a3')+.02,slide(420,170,.25),.2)
b=S('a3b')-.4;add(fx,b,siren(E('c3')-b),.05);add(fx,b,engine(S('c3')-b,58),.25)
# night
for t in np.arange(S('b1')-.2,S('d2')-.4,1.25):add(fx,t,cricket(),.03)
for t in np.arange(S('b3')-.2,S('s1')-.5,1.3):add(fx,t,cricket(),.03)
for t in np.arange(S('d3'),S('d5')-.3,.5):add(fx,t,tick(),.12)
add(fx,S('d3')+.2,clang(2100)[:9000]*np.linspace(1,0,9000),.05)
add(fx,S('d5')+.35,wood(),.4);add(fx,S('d5')+.65,wood(),.3)
add(fx,S('kid')-.05,paper(),.35);add(fx,E('kid')+.35,ding(1568),.1);add(fx,E('kid')+.3,paper(),.3)
for j in range(9):add(fx,S('d7')+.1+j*.15,wood(),.22)
add(fx,S('c4')-.02,crowdm(1.1),.5);add(fx,S('c4'),boom(.8),.2)
add(fx,E('d8')+.55,creak(),.035);add(fx,E('d8')+.75,paper(),.08)
for j in range(5):add(fx,S('d10')+.05+j*.17,slide(2100,2060,.09),.018)
add(fx,S('d10')+.95,clang(2400)[:14000]*np.linspace(1,0,14000),.09)
# next day
add(fx,S('s1')+.65,paper(),.3);add(fx,S('s1')+1.05,crowdm(.25),.3)
for t in np.arange(E('s1')-.6,S('s3')-.3,.5):add(fx,t,heart(),.35)
g=E('s3')+.4;add(fx,g,boom(1.2),.5);add(fx,g+.05,crowdm(1.6),.6);[add(fx,g+i*.08,ding(q),.17) for i,q in enumerate((784,988,1175,1568,1976))]
r_=E('q1')-.28
for j in range(4):add(fx,S('q1')+j*.42,creak(),.06+.02*j)
add(fx,r_,ripp(),.6);add(fx,r_+.05,whoosh(.3,8),.3);add(fx,r_+.42,bonk(),.55);add(fx,r_+.5,bonk(),.35);add(fx,E('q1b')+.02,ding(1319),.14)
add(fx,S('q2')+.1,engine(.9,70),.1);add(fx,S('q2')+1.6,paper(),.25);add(fx,S('q2')+1.72,register(),.3)
for j in range(12):add(fx,S('q3')+j*.15,paper(),.2)
add(fx,S('q3b')-.2,pop(330),.6);add(fx,S('q3b')-.12,ding(1568),.12);add(fx,E('q3b')+.03,laugh(400,4,1),.12)
add(fx,S('z2')-.2,whoosh(.9,14),.3);[add(fx,S('z2')-.1+j*.11,paper(),.16) for j in range(15)]
TU=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(69,1),(None,.5),(69,.5),(72,.5),(77,.5),(76,1),(None,1),(79,.5),(76,.5),(72,.5),(76,.5),(74,1),(71,.5),(None,.5),(74,.5),(77,.5),(76,.5),(74,.5),(72,1),(None,1))
bounce(0,E('p2')+.1,.95,130,TU);bounce(S('p2b')-.1,S('p3b')-.15,.95,130,TU);bounce(S('n1')-.1,S('c2')-.25,.9,120,TU)
bounce(S('a1')-.1,S('a1b')-.1,.95,130,TU);bounce(S('a2')-.1,S('a2b')-.4,.9,116,TU);bounce(S('a3b')-.4,E('c3'),1,152,TU)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b-1.2:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.25,piano(h),.12*g);add(mu,t+1.9,piano(h+(-2 if k%2 else 3)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.7),.035*g)
        k+=1;t+=2.6
slow(S('b1')-.2,S('d5')-.2)
def chord(t,c,h):
    for i,n in enumerate(c):add(mu,t+i*.05,piano(n,3),.17);add(mu,t,pad(n,2.6),.045)
    for i,n in enumerate(h):add(mu,t+.5+i*.3,piano(n,2.4),.12)
chord(E('kid')+.3,(48,55,60,64),(79,84,88));chord(S('d6'),(45,52,57,60),(76,));chord(S('d7')-.1,(41,53,57,60),(72,77));chord(S('c4')+.1,(48,55,60,64),(76,79,84))
# silence before Ours, then it opens up
chord(E('d8')+.35,(41,53,57,60),(76,));chord(S('b4')+.6,(43,55,59,62),(74,));chord(S('d9')+.1,(45,52,60,64),(76,81));chord(S('d10')+.1,(41,53,57,60),(72,));chord(E('d10')+.1,(48,55,60,64),(76,79))
bounce(g+.1,r_-.1,1,130,TU);bounce(S('q2')-.1,S('q3b')-.35,.95,130,TU);bounce(S('z1')-.1,E('z2')+.1,.95,124,TU)
for j,n in enumerate((67,72,76)):add(mu,E('c5')+.45+j*.1,pizz(n),.3)
add(mu,E('c5')+.75,tuba(36,.35),.4)
finish()
