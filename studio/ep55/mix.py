import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
from scipy.signal import lfilter
def reso(x,f,bw):
    r_=np.exp(-np.pi*bw/SR);return lfilter([1-r_],[1,-2*r_*np.cos(2*np.pi*f/SR),r_*r_],x)
RS=np.random.default_rng(11)
def creak(d=.62,a=92,b=165,hi=1.0):
    """dry wood: stick-slip clicks that speed up, ringing through a plank"""
    n=int(d*SR);x=np.arange(n)/SR;u=x/d
    f=(a+(b-a)*np.sin(np.pi*u**.8*.62))*(1+.05*np.sin(2*np.pi*9*x));ph=np.cumsum(f)/SR
    p=np.diff(np.floor(ph),prepend=0)*(0.7+.6*RS.random(n))
    o=reso(p,1180*hi,95)*1.0+reso(p,1790*hi,130)*.9+reso(p,2640*hi,200)*.5+reso(p,430,90)*.35
    o*=np.minimum(1,x*45)*np.minimum(1,(d-x)*9)*(.55+.45*np.sin(np.pi*u));return o/abs(o).max()
def squeak():a=creak(.5);b=creak(.24,170,110);z=np.zeros(int(.86*SR));z[:len(a)]+=a;i=int(.56*SR);z[i:i+len(b)]+=b*.6;return z
def rock(a,b,g=.2):
    t=a;k=0
    while t<b-.2:add(fx,t,creak(.3,*((120,170) if k%2 else (170,105)),1.12),g);t+=.683;k+=1
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def bell(f=330,d=3.2):x=tt(d);return sum(a*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,a,q in((.5,.5,.8),(1,1,1.2),(1.19,.5,1.8),(1.5,.4,2.2),(2,.6,2.6),(2.74,.3,4),(3.76,.2,6)))/2.6*np.minimum(1,x*400)
def cut(s,d):n=int(d*SR);s=s[:n].copy();k=int(.06*SR);s[-k:]*=np.linspace(1,0,k);return s
for i in('p1','p2','p3','n1','a1','a2','a3','q1','q2','q3'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c3','c4'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.6,1.7,S('n1')+.5,S('n1b')+.3,S('q3')+.4):add(fx,t,bird(3000+R.random()*500),.05)
h=E('rule')+.02;add(fx,h-.02,clang(520),.45);add(fx,h,clunk(),.9);add(fx,h+.12,creak(.4,70,120,.7),.3)
g=E('p1')+.12;add(fx,g,cut(bell(523),.95),.75);add(fx,g+.24,clunk(),.3)
for t in(S('p1b')+.1,S('p1b')+.9):add(fx,t,cricket(),.05)
add(fx,S('p2')+.35,tick(),.3);add(fx,S('p2')+.75,tick(),.3);add(fx,S('p2')+1.1,ding(1319),.18);add(fx,S('p2')+1.2,slide(180,240,.45),.08);add(fx,S('p2')+1.5,splash(.5),.15)
add(fx,S('p2b')+.1,splash(.6),.12)
add(fx,S('p3')+.85,slide(300,900,.25),.14);add(fx,S('p3')+1.15,tick(),.4);add(fx,S('p3b')+.05,boom(.6),.35);add(fx,S('p3b')+.08,pop(300),.6)
for j in range(5):add(fx,S('p3b')+.55+j*.13,wood(),.25)
SQ=[E('n2')+.3,E('a3b')+.3,E('b1')+.3,E('f3b')+.18,E('m1')+1.05,E('z1')+.32,S('f2b')+.45]
for t,v_ in zip(SQ,(1.0,1.0,1.0,.95,1.05,1.0,.35)):add(fx,t,squeak(),v_)
for t in(SQ[0]+.4,SQ[1]+.4,SQ[2]+.45,SQ[3]+.5,SQ[4]+.62,SQ[5]+.4,SQ[6]+.5):add(fx,t,tick(),.35)
rock(S('a1b')-.05,S('d1')-.05,1.3);rock(S('d1')-.05,E('d1')+.2,.6);rock(S('a2')-.05,E('a2')-.1,.35);rock(S('a3b')-.1,SQ[1]-.1,.6)
add(fx,S('n1b')-.05,pop(500),.4)
add(fx,S('a1b')+.05,pop(260),.4)
for j in range(6):add(fx,S('a2')+.2+j*.27,splash(.16),.25)
w=S('a2b')+.35;add(fx,w,slide(300,900,.75),.12);add(fx,w+.05,whoosh(.8,14),.35)
w=S('a2c')-.42;add(fx,w,whoosh(1.0,10),.6);add(fx,w,slide(500,1100,.95),.07);add(fx,w+1.0,whoosh(.55,10),.4);add(fx,S('a2c')+1.13,splash(1.2),1.0);add(fx,S('a2c')+1.13,boom(.6),.3)
for j in range(9):add(fx,S('a3')+.1+j*.24,wood(),.22)
for t in(S('n2')+.4,S('n2')+1.5,S('n3')+.4,S('a3b')-.1,S('a3c'),S('b1')+.5,S('b1')+2.2,E('f1')+.2,S('z1')+.2,S('z1')+1.2):add(fx,t,cricket(),.045)
for j in range(5):add(fx,S('b1')+.2+j*.36,step(),.2)
for j in range(3):add(fx,S('f2')+1.4+j*.55,step(),.12)
for j in range(5):add(fx,S('f3b')+.05+j*.3,step(),.22)
add(fx,S('f5')+.2,ding(1568),.09);add(fx,S('f5')+.05,pop(500),.25)
add(fx,S('b7b')+.12,whoosh(.55,14),.25);add(fx,S('b7b')+.72,step(),.18)
g=S('s1')+.62;add(fx,g,clang(700),.4);add(fx,g,clunk(),.8);add(fx,g+.05,crowdm(1.0),.45);[add(fx,g+i*.08,ding(q),.14) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('q1')+.45,tick(),.3);add(fx,S('q1')+.95,ding(1319),.2);add(fx,S('q1')+1.0,crowdm(.7),.2)
add(fx,E('q1b')-.1,tuba(36,.35),.25)
for j in range(4):add(fx,S('q2')+j*.45,creak(.22,150,110,1.5),.12)
b=S('q2b')-.08;add(fx,b+.1,tick(),.4);add(fx,b+.2,lp(np.sign(np.sin(2*np.pi*70*tt(.75))),20)*np.hanning(int(.75*SR)),.16);add(fx,b+1.2,clunk(),1.0);add(fx,b+1.24,boom(.6),.45);add(fx,b+1.4,clunk(),.6)
for j in range(4):add(fx,S('q3')-.15+j*.17,wood(),.4)
D=E('z2')+.45;add(fx,D-.4,creak(.35,60,140,.8),.25);add(fx,D,bell(262,3.4),1.15);add(fx,D,boom(1.0),.35)
# music
TU=((67,.5),(72,.5),(76,.5),(72,.5),(74,1),(None,.5),(71,.5),(67,.5),(71,.5),(74,.5),(77,.5),(76,1),(None,1),(69,.5),(72,.5),(76,.5),(81,.5),(79,1),(76,.5),(74,.5),(71,.5),(74,.5),(79,.5),(74,.5),(72,1),(None,1))
bounce(0,E('rule')-.05,.95,118,TU);bounce(S('c1'),S('p1')+1.9,.95,118,TU);bounce(S('p2')-.1,S('p2')+1.2,.95,118,TU);bounce(S('p2b')-.1,E('c2'),.95,118,TU);bounce(S('n1')-.1,S('n2')-.15,.95,118,TU)
bounce(S('n3')-.1,S('a1b')-.1,.8,118,TU);bounce(S('a2')-.05,S('a2b')-.1,.9,130,TU);bounce(S('a2c')-.42,S('a2c')+1.05,1,176,TU);bounce(S('a3')-.1,E('c3'),.95,124,TU)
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
for n in(45,52):add(mu,S('b1'),pad(n,3.4),.05)
slow(S('f2')-.1,S('f3b')+.3);chord(SQ[3]+.75,(48,55,60,64),(76,79));slow(S('b5')+.6,S('f5')-.6,.9)
chord(S('b7')-.1,(45,52,57,60),(76,));chord(S('b7b')+.1,(41,53,57,60),(72,))
# silence under Dad's question and Mom's voice; the squeak lands alone, then it opens
chord(SQ[4]+.95,(48,55,60,64),(76,79,84));chord(S('b8')+.35,(41,53,57,60),(72,77),.9)
g=S('s1');bounce(g+.55,S('q1b')-.05,1,122,TU);bounce(S('q2')-.1,S('q2b')+.95,.95,122,TU);bounce(S('q3')-.15,S('z1')-.2,1,122,TU)
chord(S('z1')-.05,(48,55,60),(72,76),.8);chord(SQ[5]+.9,(41,53,57,60),(72,77),.8);chord(S('z2')+.3,(48,55,60,64),(76,),.7)
for j,n in enumerate((67,72,76)):add(mu,E('c4')+.3+j*.1,pizz(n),.3)
add(mu,E('c4')+.62,tuba(36,.35),.4)
finish()
