import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def paper():x=tt(.18);n=R.normal(size=len(x));return (n-lp(n,6))*np.hanning(len(x))
def hiss(d):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def dig():return lp(R.normal(size=9000),16)*np.exp(-tt(9000/SR)*18)
def clop():x=tt(.09);return np.sin(2*np.pi*(620*np.exp(-x*20)+300)*x)*np.exp(-x*55)
def neigh():
    x=tt(1.0);f=np.interp(x,[0,.12,.35,1],[700,1250,1050,520])*(1+.09*np.sin(2*np.pi*13*x));p=np.cumsum(f)/SR*2*np.pi
    return lp(np.tanh(2*(np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))),4)*(.65+.35*np.sin(2*np.pi*13*x))*np.minimum(1,x*20)*np.exp(-x*1.8)*np.minimum(1,(1-x)*8)
for i in('p1','p2','p3','n1','a1','a2','a3','q1','q2','q3'):add(fx,max(0,S(i)-.18),whoosh(.24,12),.15)
for i in('c1','c3'):add(fx,S(i)+.2,crowdm(.9),.3);add(fx,S(i)-.05,pop(420),.25)
for t in(.5,1.5,E('s1')-.6):add(fx,t,bird(3000+R.random()*500),.05)
# lake
def lake(S0,H):add(fx,S0,engine(H+.25,54),.3);add(fx,S0+H,splash(1.2),.95);add(fx,S0+H,boom(.7),.35);[add(fx,S0+H+.55+j*.16,pop(260+j*50),.13) for j in range(4)]
lake(S('p1')-.1,E('p1')-S('p1')+.15);lake(S('q1')-.1,1.55);add(fx,S('q1')+1.85,ding(1568),.12)
add(fx,S('p2')+.78,wood(),.45);add(fx,S('p2')+.82,paper(),.3);add(fx,S('p2b')-.1,tuba(36,.35),.25)
add(fx,S('p3'),crowdm(E('p3b')-S('p3')+.2),.32)
for j in range(7):add(fx,S('p3')+j*.55,pop(400+j*45),.12)
add(fx,E('p3b')-.2,tuba(31,.5),.22)
[add(fx,S('n1b')+j*.22,paper(),.12) for j in range(4)]
# psychic
for j,n in enumerate((62,65,68,74)):add(fx,S('a1')+j*.12,piano(n,1.5),.12)
g=E('a1');add(fx,g+.22,slide(300,1100,.22),.12);add(fx,g+.25,whoosh(.3,5),.3);add(fx,g+.72,whoosh(.2,14),.3);add(fx,g+.9,clunk(),.45)
add(fx,S('a1b')+.4,paper(),.25);add(fx,S('a1c')+.05,lp(R.normal(size=9000),25)*np.hanning(9000),.9)
add(fx,S('a2')-.1,hiss(E('a2b')-S('a2')+.2),.03);add(fx,S('a2b')+.05,pop(500),.25)
add(fx,S('c2')+.05,whoosh(.25,12),.3);add(fx,S('c2')+.2,bonk(),.35)
for j in range(24):add(fx,S('a2c')-.05+j*.07,clang(2300)[:5000]*np.linspace(1,0,5000),.035);add(fx,S('a2c')-.05+j*.07,wood(),.1)
# dryer
b=S('a3')-.1;add(fx,b,rumble(1.35),.5)
for j in range(7):add(fx,b+.05+j*.18,clunk(),.4)
add(fx,b+.7,slide(300,1500,.6),.08);add(fx,b+1.3,boom(.9),.5);add(fx,b+1.32,ding(1319),.18)
for j in range(6):add(fx,E('o2')+.06+j*.15,slide(620-j*20,420-j*14,.1),.06)
# night
for j in range(3):add(fx,S('b1')-.1+j*1.2,dig(),1.1)
for t in np.arange(S('b1'),S('r3')-.4,1.2):add(fx,t,cricket(),.035)
for t in np.arange(S('r4'),S('r5')-.3,1.2):add(fx,t,cricket(),.035)
for t in np.arange(S('r6'),S('k1')-.4,1.25):add(fx,t,cricket(),.03)
add(fx,S('r1')-.12,clang(700),.12);add(fx,S('r1')-.1,clunk(),.4)
for j in range(9):add(fx,S('r5')+1.85+j*.14,slide(1250-j*25,820-j*20,.09),.05)
add(fx,S('r8')+.45,paper(),.3);add(fx,S('g3')-.05,paper(),.2);add(fx,S('g3')+.92,paper(),.35)
add(fx,S('k1')-.2,ding(1976),.07);add(fx,S('g6')-.5,crowdm(.6),.1);add(fx,S('g6')-.35,pop(420),.12)
# morning
g=S('s1')-.1;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.6),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('q2')+.05,paper(),.25);h=S('q2b')-.1+1.35;add(fx,h,whoosh(.15,10),.2);add(fx,h+.1,splash(.6),.5);add(fx,h+.12,clang(900),.18)
add(fx,E('q3')-.2,tuba(31,.6),.25);add(fx,E('q3')+.1,cricket(),.05);add(fx,E('q3b')+.05,tuba(36,.3),.2)
add(fx,S('k6')-.25,paper(),.3)
for j in range(6):add(fx,S('z1')+.1+j*.17,clop(),.35)
add(fx,E('z2')-.05,lp(R.normal(size=16000),7)*np.hanning(16000)*(1+.6*np.sin(2*np.pi*24*tt(16000/SR))),.35)
add(fx,E('c3')+.1,neigh(),.3)
TU=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(None,.5),(71,.5),(74,.5),(77,.5),(76,1),(None,1),(81,.5),(79,.5),(76,.5),(72,.5),(74,1),(79,.5),(None,.5),(77,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
bounce(0,S('p2b')-.2,.95,124,TU);bounce(S('p3')-.1,E('p3b')-.15,.95,132,TU);bounce(S('n1')-.1,E('w')+.1,.85,118,TU)
bounce(S('a2')-.1,S('c2')-.1,.95,124,TU);bounce(b+1.4,S('o1')-.2,.9,128,TU)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b-1.2:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.25,piano(h),.12*g);add(mu,t+1.9,piano(h+(-2 if k%2 else 3)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.7),.035*g)
        k+=1;t+=2.6
slow(S('g1')-.2,S('r8')-.1)
# the letter: a music box, then silence before the answer, then warm chords
MB=((72,79,76,84),(69,76,72,81),(65,72,69,77),(67,74,71,79));t=S('g3');k=0
while t<S('k5')-.4:
    for j,n in enumerate(MB[k%4]):add(mu,t+j*.42,ding(m(n+12))[:40000]*np.linspace(1,0,40000),.045)
    for n in ((48,55,64),(45,52,60),(41,53,57),(43,50,59))[k%4]:add(mu,t,pad(n,1.9),.035)
    k+=1;t+=1.68
for j,(c,h) in enumerate((((41,53,57,60),(72,)),((48,55,60,64),(76,79,84)))):
    t=(S('g7')-.1,S('g8')-.05)[j]
    for i,n in enumerate(c):add(mu,t+i*.05,piano(n,3),.17);add(mu,t,pad(n,2.4),.045)
    for i,n in enumerate(h):add(mu,t+.6+i*.32,piano(n,2.4),.13)
bounce(S('s1')-.1,S('q2b')+.9,1,128,TU);bounce(S('z1')-.1,S('c3')-.1,.9,124,TU)
for j,n in enumerate((67,72,76)):add(mu,E('c3')+.75+j*.1,pizz(n),.3)
add(mu,E('c3')+1.05,tuba(36,.35),.4)
finish()
