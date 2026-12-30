import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def clap1(k=0):x=tt(.06);n=R.normal(size=len(x));return (lp(n,3)-lp(n,14+k))*np.exp(-x*(70+k*6))*np.minimum(1,x*900)
def claps(d,rate,seed=1,swell=0):
    q=np.random.default_rng(seed);o=np.zeros(int((d+.2)*SR))
    for _ in range(int(d*rate)):
        t=q.random()*d
        if swell and q.random()>(.25+.75*t/d):continue
        c=clap1(int(q.integers(0,9)));i=int(t*SR);o[i:i+len(c)]+=c*(.3+.7*q.random())
    return o
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,5))*np.sin(np.pi*x/d)*(.45+.55*np.abs(np.sin(2*np.pi*9*x)))
def creak(d=.4,f=190):x=tt(d);return np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.5*x/d+.05*np.sin(60*x)))/SR))*np.sin(np.pi*x/d)*.3
def flap():x=tt(.05);return lp(R.normal(size=len(x)),9)*np.sin(np.pi*x/.05)*2
def cluck(f=520):x=tt(.09);return np.sin(2*np.pi*np.cumsum(f*(1+.6*np.sin(np.pi*x/.09)))/SR)*np.sin(np.pi*x/.09)
def sigh(d=1.6):
    x=tt(d);o=np.zeros(len(x));e=np.minimum(1,x*9)*np.exp(-x*1.7)
    for k in range(12):
        f=(135+k*24)*(1-.28*x/d)*(1+.01*np.sin(2*np.pi*(4+k*.3)*x+k));ph=2*np.pi*np.cumsum(f)/SR
        for h in range(1,9):
            F=f.mean()*h;a=np.exp(-((F-760)/260)**2)+.7*np.exp(-((F-1180)/240)**2)+.12
            o+=np.sin(ph*h+k)*a/h**.4
    n=R.normal(size=len(x));o=o/abs(o).max()+.35*(lp(n,4)-lp(n,16));return o*e
for i in('p1','p2','p3','s0','n1','n2','a1','a2','a3','t0','b1','b2','b7','b8','b9','q1','q2','q3','z1','z2'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c3','c5'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.6,1.9,S('p1')+.5,S('s0')+.6,S('n2')+.4,S('n3')+1.3,S('q1')+.4,S('z1')+.4):add(fx,t,bird(3000+R.random()*500),.05)
# the clue: somebody is always clapping, faintly
add(fx,.1,claps(2.2,9,2),.22);add(fx,E('p3b')+.2,claps(3.2,13,3),.32);add(fx,S('n3')+.5,claps(2.3,9,4),.34)
for j in range(6):add(fx,S('p1')+j*.27,bonk()[:6000],.1);add(fx,S('p1')+.13+j*.27,step(),.2)
add(fx,E('p2')-.5,slide(260,560,.45),.08);add(fx,S('p2b')-.05,bonk(),.25)
for a,b in((S('p3')-.1,E('p3b')+.25),):
    t=a
    while t<b:add(fx,t,flap(),.45);t+=.075
add(fx,S('p3')+.4,cluck(),.14);add(fx,S('p3b')-.12,cluck(600),.16);add(fx,E('p3b')+.0,cluck(470),.14)
add(fx,S('n2')+.35,ding(1568),.12);add(fx,S('n2')+.5,ding(1976),.1)
for j in range(3):add(fx,S('a1')+.47+j*.62,creak(.22,150+j*30),.3);add(fx,S('a1')+.6+j*.62,step(),.35)
add(fx,S('a1b')-.25,pop(260),.35)
add(fx,S('a2')+.6,slide(240,760,1.0),.07);add(fx,E('a2')-.05,ding(1319),.1)
for j in range(4):add(fx,S('a2b')+.75+j*.12,step(),.3)
g=S('a2b')+2.0;add(fx,g+.75,creak(.5,130),.5);add(fx,g+.8,slide(700,190,.65),.13);add(fx,g+1.4,bonk(),.6);add(fx,g+1.45,rustle(.3),.35)
for j in range(6):add(fx,S('a3')+.05+j*.32,step(),.3)
f=E('a3b')+.55;add(fx,f,pop(240),.6);add(fx,f,slide(300,1300,.35),.18);add(fx,f+.35,slide(1300,420,.6),.07);add(fx,E('a3c')+.1,bonk(),.35)
add(fx,S('a3d')-.02,tuba(36,.35),.3)
for j in range(5):add(fx,S('t0')-.1+j*.42,step(),.24)
t=S('t0')
while t<S('b12')-.5:
    if not(S('b1')+1.6<t<E('b3')+.2 or S('b8')-.2<t<E('b9b')+.3 or S('b11b')-.2<t<E('b11b')):add(fx,t,cricket(),.022)
    t+=1.3
for j in range(4):add(fx,S('t1')+j*.62,rustle(.35),.13)
add(fx,S('b2')+.35,claps(S('b4')-S('b2')-.95,60,5),.42);add(fx,S('b2')+.5,crowdm(1.6),.22)
add(fx,S('b8')+.72,pop(300),.6);add(fx,S('b8')+.75,slide(900,260,.4),.13)
for t in(S('b8')+1.2,S('b8')+2.1,S('b8')+2.8,S('b8')+3.7):add(fx,t,creak(.45,105),.35)
add(fx,S('b9')+1.05,slide(420,140,.6),.12);add(fx,S('b9')+1.68,boom(.9),.6);add(fx,S('b9b')+.25,claps(1.45,60,6,1),.45);add(fx,S('b9b')+.3,crowdm(1.3),.25)
add(fx,S('b11b')-.1,claps(.75,50,7),.2);add(fx,S('b11b')+.72,clang(180)[:14000],.3)
LT=E('b12')+.12;add(fx,LT-.02,clang(150),.45);add(fx,LT,boom(.6),.35)
add(fx,LT+.15,claps(1.95,55,8,1),.5)
ST=E('b13')+.75
for j in range(22):add(fx,ST+.22+R.random()*.28,bonk(),.09);add(fx,ST+.2+R.random()*.3,creak(.18,120+R.random()*120),.08)
add(fx,ST+.42,sigh(1.7),.62)
g=ST+1.52;add(fx,g,boom(.8),.35);[add(fx,g+i*.07,ding(q),.15) for i,q in enumerate((784,988,1175,1568,1976))]
for j in range(9):add(fx,S('q1')+1.4+j*.08,tick(),.22)
add(fx,S('q1')+1.35,cluck(300),.12)
add(fx,S('q2')+.95,slide(520,130,.65),.16);add(fx,S('q2')+1.62,pop(200),.6);add(fx,E('q2')-.1,rustle(.4),.15)
for j in range(5):add(fx,S('q3')+j*.075,flap(),.45)
add(fx,S('q3')+.45,bonk(),.35);add(fx,S('q3')+.55,cluck(),.15);add(fx,S('q3')+1.25,pop(700),.4);add(fx,E('q3')-.1,tuba(36,.35),.3)
add(fx,S('z1')+.8,ding(1568),.1)
r=S('z3')+.55;add(fx,r,pop(520),.35);add(fx,r,whoosh(.5,8),.4)
MF=E('z3')+.12;TD=MF+1.05;add(fx,MF+.05,slide(1500,170,.9),.17);add(fx,TD-.12,boom(2.4),1.15);add(fx,TD-.1,bonk(),.6);add(fx,TD+.0,clang(140),.25)
# music: a waltz that keeps starting to sit down on the low C and gets up again
TU=((72,.5),(71,.5),(69,.5),(67,.5),(65,.5),(64,.5),(62,.5),(None,.5),(79,1),(76,.5),(74,.5),(71,1),(None,1),(67,.5),(69,.5),(71,.5),(74,.5),(77,1),(76,.5),(74,.5),(79,1),(None,1))
B=lambda a,b,v=.95,q=126:bounce(a,b,v,q,TU)
B(0,E('p1')+.05);B(S('p2')-.05,E('p2b')-.2);B(S('p3')-.05,E('p3b')-.1);B(S('s0')-.05,E('s0'),.75,104);B(S('n1')-.05,E('n3')+.05)
B(S('a1')-.05,E('a1')+.1);B(S('a2')-.05,S('a2b')+2.6);B(S('a3')-.05,E('a3')+.1,.9,112)
for j in range(4):add(mu,S('a3b')+j*.27,pizz(48+j*3),.2)
def slow(a,b,g=1,q=(((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74))):
    t=a;k=0
    while t<b-1.2:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.25,piano(h),.12*g);add(mu,t+1.9,piano(h+(-2 if k%2 else 3)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.7),.035*g)
        k+=1;t+=2.6
def chord(t,c,h,g=1):
    for i,n in enumerate(c):add(mu,t+i*.05,piano(n,3),.17*g);add(mu,t,pad(n,2.6),.045*g)
    for i,n in enumerate(h):add(mu,t+.5+i*.3,piano(n,2.4),.12*g)
WZ=(((48,55,64),76),((53,57,60),77),((55,59,62),79),((48,55,64),72))
slow(S('t0')-.2,E('b1')+.1,.85);slow(S('b2')-.1,E('b3')+.1,.95,WZ)
chord(S('b4')-.1,(45,52,57),(76,),.8);chord(S('b6')-.05,(53,57,60),(72,),.8)
slow(S('b7')-.1,E('b9')+.1,.95);chord(S('b9b')-.05,(53,57,60,65),(77,81),1.05)
chord(S('b10')-.05,(45,52,57,60),(76,),.8);chord(S('b11')-.05,(41,53,57),(72,),.75);chord(S('b11b')-.05,(43,55,59),(74,),.7)
for i,n in enumerate((48,55,60,64,67,72)):add(mu,LT+.05+i*.11,piano(n,3),.15)
for n in(48,55,60,64):add(mu,LT+.05,pad(n,2.8),.05)
chord(ST+.4,(36,48,55,60,64),(79,84),1.0)
B(g,E('q1')+.05,1,128);B(S('q2')-.05,S('q2')+1.0,1,128);B(S('q3')-.05,E('q3')-.1,1,128);B(S('z1')-.05,E('z1')+.1,.9,112)
slow(S('z2')-.05,E('z2')+.45,.8,WZ);chord(S('z3')-.05,(48,55,60),(76,),.7)
for j,n in enumerate((60,62,64,65,67,69,71,72)):add(mu,E('c5')+.2+j*.08,pizz(n),.28)
finish()
