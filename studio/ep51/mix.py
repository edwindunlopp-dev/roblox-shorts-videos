import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def paper():x=tt(.18);n=R.normal(size=len(x));return (n-lp(n,6))*np.hanning(len(x))
def horn(d=.16):x=tt(d);return np.tanh(2*(np.sin(2*np.pi*392*x)+np.sin(2*np.pi*494*x)))*np.minimum(1,x*80)*np.minimum(1,(d-x)*60)
def hiss(d,g=1):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)*g
def fridge(d):x=tt(d);return (np.sin(2*np.pi*58*x)+.6*np.sin(2*np.pi*116*x)+.35*np.sin(2*np.pi*174*x))*(1+.15*np.sin(2*np.pi*7*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*4)
for i in('p1','p2','p3','n1','n2','a1','a2','a3','s1','q2','q3','z1'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c2','c3'):add(fx,S(i)+.2,crowdm(.9),.3);add(fx,S(i)-.05,pop(420),.25)
for t in(.5,1.5,22.2,25.9):add(fx,t,bird(3000+R.random()*500),.05)
# proofs
[add(fx,S('p1')+.05+j*.0,piano(n,1.6),.13) for j,n in enumerate((60,64,67,72))]
for j in range(5):add(fx,S('p1b')+1.05+j*.24,wood(),.12)
add(fx,S('p2')+2.9,slide(500,1300,.35),.07);add(fx,S('p2b')+.25,clunk(),.7);add(fx,S('p2b')+.3,wood(),.4)
add(fx,S('p3')+1.85,ding(1319),.14);[add(fx,S('p3b')+.1+j*.1,wood(),.3) for j in range(4)];add(fx,S('p3b')+.75,ding(1568),.12)
add(fx,E('n1')-.62,paper(),.35);add(fx,E('n1')-.5,pop(380),.25);add(fx,S('n1b')-.02,paper(),.35);add(fx,S('n1b')+.08,pop(420),.25)
steps(S('n2')-.1,E('n2')+.1,2.6,.2);[add(fx,S('n2')+.35+j*.35,pop(500+j*70),.15) for j in range(4)]
add(fx,E('n3')+.08,cricket(),.07);add(fx,S('n3')-.1,tuba(36,.35),.25)
add(fx,S('a1')+.05,paper(),.2);add(fx,S('a1')+.92,pop(520),.35);add(fx,S('a1')+1.0,ding(1568),.12)
add(fx,S('a1b')+.6,bonk(),.6);add(fx,S('a1b')+.6,wood(),.4)
for j in range(9):add(fx,S('a1c')-.1+j*.19,lp(R.normal(size=5000),30)*np.exp(-tt(5000/SR)*30),1.6)
def tock():x=tt(.12);return np.sin(2*np.pi*(520*np.exp(-x*18)+240)*x)*np.exp(-x*34)
for j in range(3):add(fx,S('a2')-.08+j*1.0/.85,tock(),.55)
add(fx,E('r1')+.1,cricket(),.05);add(fx,S('r2')-.05,tuba(41,.3),.25);add(fx,E('r2')+.02,crowdm(.5),.25)
x_=np.concatenate([lp(R.normal(size=1100),4)*np.exp(-tt(1100/SR)*50) for _ in range(46)])[:int(1.9*SR)]
add(fx,S('a3')+1.0,x_*np.linspace(.3,1,len(x_)),.13)
B=E('c2')+.08;add(fx,B,boom(1.5),1.25);add(fx,B,clang(300),.2);add(fx,B+.05,slide(500,1500,.5),.1)
add(fx,B+.35,hiss(1.8),.05)
b=S('b1')-.35;add(fx,b-.35,slide(1700,260,.75),.13);add(fx,b+.42,boom(1.0),.85);add(fx,b+.45,bonk(),.6)
for j in range(5):add(fx,b+.75+j*.2,lp(R.normal(size=4000),20)*np.exp(-tt(4000/SR)*30),.8)
def crick(a,b,s=1.15,g=.03):
    for t in np.arange(a,b,s):add(fx,t,cricket(),g)
crick(S('b1')+.9,S('l3')+.7);crick(S('b4')-.1,S('l8')-.2);crick(S('b5')-.3,E('l10')+.8);crick(E('m3')+.6,E('l11')+.8)
add(fx,S('l1')-.15,paper(),.2)
[add(fx,S('ry')-1.6+j*.32,clang(1500),.03) for j in range(3)]
# kitchen
add(fx,S('l4')+.55,quack(300,.09),.16);add(fx,S('l4')+.72,quack(290,.09),.14);add(fx,S('l4')+1.1,ring()[:14000]*np.linspace(1,0,14000),.08)
add(fx,S('l6')-.15,fridge(E('l6')-S('l6')+.45),.17);add(fx,E('l6')+.18,clunk(),.2)
add(fx,S('l7')+.1,wood(),.4);add(fx,S('l7')+.35,slide(700,250,.4),.06)
for j in(0,1.0,1.95):add(fx,S('l8')+j-.1,hiss(.22),.12);add(fx,S('l8')+j-.12,clang(1300),.05)
add(fx,S('l8')+1.0,hiss(1.0),.05)
# memories
add(fx,S('m1')-.35,hiss(E('m1')-S('m1')+1.1),.055)
add(fx,S('m2')-.2,wood(),.12);x_=whoosh(E('m3')-S('m3')+1.2,60);add(fx,S('m3')-.35,x_,.12)
add(fx,E('l11')+.35,clang(1700),.16);add(fx,E('l11')+.55,clang(1900),.08);add(fx,E('l11')+.3,ding(1319),.12)
# morning
g=S('s1')-.1;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.6),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('q1')+.7,crowdm(1.0),.4);[add(fx,S('q1')+.7+i*.07,ding(q),.1) for i,q in enumerate((988,1319,1568))]
add(fx,S('q2')+1.7,clunk(),.8);add(fx,S('q2')+1.35,slide(500,1300,.35),.07)
for j in(0,.45,.9):add(fx,S('q2b')+.85+j,ring()[:15000]*np.linspace(1,.6,15000),.12)
add(fx,E('q3')-.4,ding(1568),.1)
add(fx,S('z1')+.1,engine(E('z1')-S('z1')+.2,50),.25);add(fx,S('z1')+.35,horn(),.12);add(fx,S('z1')+.55,horn(.22),.12)
H=E('z2')+.22;add(fx,S('z2')-.12,engine(H-S('z2')+.15,62),.42);add(fx,H,boom(1.0),.9);add(fx,H,clang(420),.5);add(fx,H+.02,bonk(),.6)
for j in range(6):add(fx,H+.12+j*.09,clang(1200+j*170),.1)
add(fx,H+.9,horn(1.2)*np.linspace(1,.7,len(horn(1.2))),.07)
TU=((67,.5),(69,.5),(72,1),(71,.5),(69,.5),(67,1),(None,.5),(64,.5),(67,.5),(72,.5),(74,1),(None,1),(76,.5),(74,.5),(72,.5),(69,.5),(72,1),(67,.5),(None,.5),(65,.5),(69,.5),(74,.5),(71,.5),(72,1),(None,1))
bounce(0,E('p3b')+.2,.95,122,TU);bounce(S('n1')-.1,E('n1b')+.3,.95,122,TU);bounce(S('n2')-.15,E('n2')+.15,.95,122,TU)
bounce(S('a1')-.1,E('a1c')+.2,.95,128,TU);bounce(S('a2')-.1,S('r1')-.2,.95,128,TU);bounce(S('a3')-.1,S('c2')-.1,.95,132,TU)
# night: slow piano, key of F
q=[(0,(53,57,60),72),(0,(50,57,65),69),(0,(46,53,62),70),(0,(48,55,64),67)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b-1.2:
        _,c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.25,piano(h),.12*g);add(mu,t+1.9,piano(h+(-2 if k%2 else 3)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.7),.035*g)
        k+=1;t+=2.6
slow(S('b3')-.2,S('l5')+1.6);slow(S('l7')-.1,S('b6')-.2)
# the reveal: silence, then warm chords under the three memories
c0=E('l10')+.55
for j,(c,h) in enumerate((((41,53,60,69),(72,77)),((46,53,62,70),(74,77)),((48,55,64,72),(76,79)),((41,53,60,69),(77,81)))):
    t=(S('m1')-.35,S('m2')-.35,S('m3')-.35,E('m3')+.45)[j]
    for i,n in enumerate(c):add(mu,t+i*.05,piano(n,3),.17);add(mu,t,pad(n,2.7),.045)
    for i,n in enumerate(h):add(mu,t+.7+i*.5,piano(n,2.4),.13)
for i,n in enumerate((53,57,60,65)):add(mu,S('l11')-.1,pad(n,2.2),.045);add(mu,S('l11')-.1+i*.1,piano(n+12,2.4),.1)
bounce(S('s1')-.1,S('c3')-.1,1,126,TU);bounce(S('c3')+.0,H-.02,1,138,TU)
add(mu,H+.75,tuba(36,.4),.4);add(mu,H+.55,pizz(67),.3);add(mu,H+.65,pizz(72),.3)
finish()
