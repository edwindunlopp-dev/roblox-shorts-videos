import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def flop():x=tt(.22);n=lp(R.normal(size=len(x)),30);return n/abs(n).max()*np.exp(-x*16)*np.minimum(1,x*200)
def snore(d=1.1,f=62):
    x=tt(d);e=np.sin(np.pi*x/d)**1.4;n=lp(R.normal(size=len(x)),10);n/=abs(n).max()
    return e*(.7*np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.25*x/d))/SR))*lp(np.ones(len(x)),1)*.35+n*.6*(.5+.5*np.sin(2*np.pi*31*x)))
snore_=lambda d=1.1,f=62:lp(snore(d,f),14)
def bell():return np.concatenate([ding(1319)[:14000]*np.linspace(1,.2,14000),ding(1047)])
def hiss(d=.6):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,4))*np.minimum(1,x*30)*np.exp(-x*5)
def busb(a,b,g=.16):
    d=b-a
    if d>.3:add(fx,a,engine(d,38),g)
for i in('p1','p2','p3','n1','n2','a1','a2','a3','q1','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c3'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.6,1.7):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,.95,slide(300,620,.5),.05)
# green light
add(fx,S('p1')+.2,snore_(1.2),.55);add(fx,S('p1'),engine(1.7,44),.1);add(fx,S('p1b')-.05,whoosh(.8,9),.3);add(fx,S('p1b')-.05,engine(1.5,56),.18);add(fx,E('p1b')-.25,ding(1568),.1)
# court
add(fx,S('j1')+.15,wood(),.5);add(fx,S('j1')+.4,wood(),.4);e=E('j1');add(fx,e+.08,flop(),.8);add(fx,e+.12,bonk(),.5);add(fx,e+.18,wood(),.5);add(fx,e+.35,snore_(1.0,70),.5)
add(fx,E('p2b')-.02,tuba(36,.35),.22)
add(fx,S('p3')+1.1,snore_(1.1,55),.45)
for j in range(4):add(fx,S('p3b')+j*.42,lp(np.sign(np.sin(2*np.pi*210*tt(.3)))*np.hanning(int(.3*SR)),9),.03)
add(fx,S('p3b')+.1,snore_(1.2,55),.35)
# Perry
b=S('n1')+1.75;busb(b,S('n1b')-.1);add(fx,b+.42,flop(),1.0);add(fx,b+.5,pop(260),.35);add(fx,S('n1b')-.08,tick(),.3)
add(fx,S('n2')+1.05,pop(500),.35);[add(fx,S('n2')+1.08+j*.07,ding(q),.13) for j,q in enumerate((784,988,1175,1568))]
add(fx,S('a1')+.3,slide(420,600,.4),.06);add(fx,E('a1b'),tuba(36,.35),.2)
for j in range(9):add(fx,S('a1c')-.05+j*.14,tick(),.22)
x=tt(1.5);add(fx,S('a1c')-.05,np.sin(2*np.pi*(88+4*np.sin(2*np.pi*12*x))*x)*np.hanning(len(x)),.12)
for j in range(int((S('a2b')-.4-S('a2'))/.13)):add(fx,S('a2')+j*.13,wood(),.13)
w=S('a2b')-.4;add(fx,w,whoosh(2.0,16),.5);add(fx,w,rumble(2.0),.35)
# the quiet scream: only breath
d=E('a2b')-w;x=tt(d);n=R.normal(size=len(x));n=lp(n,5)-lp(n,26);add(fx,w,n/abs(n).max()*np.minimum(1,x*5)*np.minimum(1,(d-x)*3)*(.8+.2*np.sin(2*np.pi*6*x)),.4)
busb(S('a3'),S('b1')-.3)
add(fx,S('a3')+.5,flop(),.6)
for j in range(4):add(fx,S('a3')+1.3+j*.22,step(),.3)
b=E('a3')+.02;add(fx,b+.48,flop(),1.0);add(fx,b+.52,bonk(),.35);add(fx,b+.8,slide(520,200,.45),.12);add(fx,b+1.22,flop(),1.0);add(fx,b+1.26,bonk(),.35);add(fx,S('a3b')+.2,snore_(1.1,66),.4)
# night bus
busb(S('b1')-.25,S('h6'),.11);busb(E('h9')+.1,S('d1')-.1,.11);busb(S('z1')-.1,S('c3')-.05,.12)
for t in(S('b1')+.4,S('b2'),S('b3')+.6):add(fx,t,snore_(1.2,58),.13)
add(fx,E('b3')-.6,ding(1319),.06)
add(fx,S('h2')-.2,tick(),.2)
for j in range(3):
    q=S('h4b')-.08+j*.86;[add(fx,q+.34+k*.14,step(),.22) for k in range(3)];add(fx,q+.6,flop(),.45)
add(fx,S('h6')-.1,hiss(),.12)
for t in(E('h6')+.2,E('h6')+1.2,S('h7')+.5,E('h7')+.3):add(fx,t,cricket(),.04)
add(fx,S('h8')-.35,bell(),.16);add(fx,S('h8')+.1,hiss(.7),.12);add(fx,S('h8')+1.2,hiss(.5),.1);add(fx,S('h8b')+.65,bell(),.1);add(fx,S('h8b')+1.45,bell(),.13);busb(S('h8b')-.1,S('h8b')+1.6,.12)
add(fx,S('h9')+.55,clunk(),.6);add(fx,S('h9')+.65,crowdm(1.0),.4);[add(fx,S('h9')+.65+i*.07,ding(q),.11) for i,q in enumerate((784,988,1175))]
b=E('h10')+.15;add(fx,b+1.0,flop(),.75)
add(fx,S('b12')-.05,bell(),.16);add(fx,S('b12')+.9,whoosh(.8,14),.2);add(fx,S('d1')-.15,hiss(.8),.13);add(fx,S('d1')-.2,bell(),.12)
# morning
g=S('s1');add(fx,g,boom(1.0),.4);add(fx,g+.05,crowdm(1.4),.5);[add(fx,g+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
for t in(g+.5,g+1.5):add(fx,t,bird(3200),.05)
add(fx,S('q1')+.4,pop(500),.35);add(fx,S('q1b')-.5,tick(),.4);add(fx,S('q1b')-.22,tick(),.5);add(fx,S('q1b')-.2,bonk(),.35);add(fx,S('q1b')+.55,flop(),.6);add(fx,E('q1b'),tuba(36,.35),.25)
add(fx,S('q2')+.55,pop(480),.35);add(fx,S('j2')+.42,wood(),.8);add(fx,S('j2')+.44,boom(.5),.3);add(fx,E('j2')+.35,tuba(34,.45),.3)
add(fx,S('q3')+.5,pop(480),.35);b=E('g1');add(fx,b+.04,crowdm(1.4),.65)
for j in range(16):add(fx,b+.05+j*.08,[wood,tick,lambda:clang(2300)[:5000]*np.linspace(1,0,5000)][j%3](),.2)
for j in range(5):add(fx,b+.1+j*.22,splash(.3),.2)
add(fx,S('z1')+1.9,flop(),.6)
for t in(S('z1')+.3,S('z2')+.4,S('z2')+1.5):add(fx,t,snore_(1.0,60),.28)
add(fx,E('t1')+.15,pop(700),.4)
# music
TU=((72,1),(76,.5),(74,.5),(72,.5),(69,.5),(67,1),(None,.5),(69,.5),(72,.5),(74,.5),(76,1),(None,1),(77,.5),(76,.5),(74,1),(72,.5),(71,.5),(74,1),(None,.5),(67,.5),(71,.5),(74,.5),(72,1),(None,1))
bounce(0,E('j1')-.1,.95,122,TU);bounce(S('p2b')-.1,S('n1')+1.7,.95,122,TU);bounce(S('n1b')-.1,S('a1b')-.1,.95,122,TU);bounce(S('a1c')-.1,S('a2')-.1,1,170,TU);bounce(S('a2')-.05,S('a2b')-.45,.9,140,TU);bounce(S('a3')-.1,E('a3')+.4,.95,116,TU);bounce(S('a3b')-.1,E('c2'),.95,122,TU)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def slow(a,b,g=1):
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
slow(S('b1')-.2,E('b3')+.4);slow(S('h4')-.3,S('h5')+.2)
chord(S('h5')+.1,(45,52,57,60),(76,79));chord(S('h6')+.2,(41,53,57,60),(72,))
# silence, then March eighth opens it up
chord(E('b10')+.05,(48,55,60,64),(79,84));chord(S('h8')+1.2,(43,55,59,62),(74,79));chord(S('h8b')+.3,(45,52,60,64),(76,81));chord(S('h8b')+1.7,(41,53,57,60),(72,77));chord(S('h9')+.55,(48,55,60,64),(76,79,84))
chord(S('b11'),(45,52,57,60),(76,));chord(S('h10')+.1,(41,53,57,60),(72,77));chord(E('h10')+1.15,(48,55,60,64),(76,79,84));chord(S('b12')+.95,(43,55,59,62),(74,79));chord(S('h11')-.1,(48,55,60,64),(76,79,84,88))
bounce(g+.1,S('q1b')-.5,1,126,TU);bounce(S('q2')-.1,S('j2')-.2,.95,126,TU);bounce(E('g1')+.05,S('z1')-.2,1,160,TU);bounce(S('z1')-.1,E('c3'),.95,120,TU)
for j,n in enumerate((67,72,76)):add(mu,E('t1')+.35+j*.1,pizz(n),.3)
add(mu,E('t1')+.65,tuba(36,.35),.4)
finish()
