import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def bell(t,g=.3,k=1):
    add(fx,t,ding(1319*k),g);add(fx,t+.34,ding(1047*k),g)
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def click():x=tt(.05);return np.sin(2*np.pi*900*x)*np.exp(-x*120)+.6*lp(R.normal(size=len(x)),3)*np.exp(-x*140)
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.hanning(len(x))*(.5+.5*np.sin(2*np.pi*17*x))
def bark(f=330):x=tt(.16);p_=f*(1+.5*np.sin(np.pi*x/.16));o=np.tanh(3*np.sin(2*np.pi*np.cumsum(p_)/SR))+.5*lp(R.normal(size=len(x)),6);return lp(o,5)*np.hanning(len(x))
def snore():x=tt(1.0);return lp(np.sign(np.sin(2*np.pi*62*x))*(.6+.4*np.sin(2*np.pi*23*x)),30)*np.hanning(len(x))
def creak(d=.6):x=tt(d);f=210+90*np.sin(2*np.pi*1.4*x);return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),14)*np.hanning(len(x))*(.6+.4*np.sin(2*np.pi*31*x))
for i in('cur','boat','boat2','hal','fran','piz','a1','a2','a3','g5','p1','p2','p3','got'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c2','c5'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
add(fx,.7,bird(3000),.05);add(fx,1.1,bird(3400),.04)
bell(2.6,.32)
for i in range(7):add(fx,3.12+i*.03,bonk(),.22)
add(fx,3.1,rumble(.4),.35)
add(fx,S('cur2')+.1,ding(1568),.06);add(fx,E('cur2')-.1,cricket(),.05)
bell(S('boat')+1.15,.2);add(fx,S('boat')+.3,crowdm(.9),.3);add(fx,E('boat')+.02,click(),.5);add(fx,S('boat2')+.9,tick(),.2);add(fx,S('boat2')+1.3,tick(),.2)
for t in(.3,1.2,2.0):add(fx,S('hal')+t,cricket(),.05)
add(fx,S('c2')-.02,click(),.8);add(fx,S('c2')+.02,slide(500,200,.3),.1)
steps(S('sev')+.1,E('sev'),2.6,.2)
for i,k in enumerate((1,1.12,.9,1.26,.84)):bell(E('sev')+.02+i*.2,.13,k)
for i in range(5):add(fx,S('sev2')-.55+i*.24,click(),.6)
for t in(.2,1.0,1.7):add(fx,S('sev3')+t,cricket(),.05)
add(fx,S('fran')+1.0,ding(2093),.08);add(fx,S('fran')+1.9,click(),.7);add(fx,E('door')+.05,cricket(),.05)
add(fx,S('piz')+.2,bird(3100),.05);add(fx,S('piz2')+.95,pop(600),.3)
add(fx,S('a1')+.0,creak(.5),.15);add(fx,E('a1')+.4,pop(360),.4);add(fx,E('a1')+.45,bark(),.6);add(fx,E('a1b')+.02,bark(360),.45)
add(fx,S('a2')+.4,creak(.4),.18);add(fx,E('a2')+.08,slide(300,900,.35),.12);add(fx,E('a2')+.5,rustle(.45),.35);add(fx,E('a2')+.52,bonk(),.4)
bell(E('a3b')+.08,.34);add(fx,E('a3b')+.75,slide(300,900,.35),.12);add(fx,E('a3b')+1.12,rustle(.5),.35);add(fx,E('a3b')+1.12,bonk(),.45);add(fx,S('c3'),rustle(.8),.2)
add(fx,S('night')+.2,snore(),.4);add(fx,S('night')+1.4,snore(),.35)
bell(E('night')+.12,.2);bell(E('night')+.4,.12,1.12);bell(E('night')+.62,.1,.9)
for i in range(5):add(fx,E('night')+.95+i*.14,click(),.6)
add(fx,S('dog')-.15,creak(.5),.2);steps(S('dog')+.2,S('dog')+1.8,2.2,.4);add(fx,S('dog')+.35,rumble(1.5),.3);add(fx,E('dog')+.15,creak(.5),.16)
add(fx,S('f1')-.4,tick(),.25)
add(fx,S('g3')+1.5,click(),.6)
for i in('f3','f4','f5','f7'):add(fx,S(i)-.3,cricket(),.035)
add(fx,S('g5')+1.6,creak(.3),.1);add(fx,E('g6')-.35,bonk(),.35)
add(fx,E('g8')+.6,cricket(),.05)
bell(E('next')+.12,.34)
for t in(.3,1.0,1.6):add(fx,E('ev')+t,cricket(),.05)
add(fx,S('went')+.05,click(),1.0)
add(fx,S('c4')-.02,pop(420),.3)
f=E('okay')+.7;add(fx,f-.05,creak(.5),.2);add(fx,f+.6,crowdm(1.7),.5);[add(fx,f+.1+i*.09,ding(q),.14) for i,q in enumerate((784,988,1175,1568,1976))]
g=S('chg')-.25;add(fx,g,boom(1.2),.55);add(fx,g+.1,crowdm(1.2),.5)
add(fx,S('p1')+.85,slide(300,700,.35),.12);add(fx,S('p1')+.85,rustle(.4),.2);add(fx,E('p1')+.05,cricket(),.05)
add(fx,S('p2')+.25,pop(520),.25);add(fx,S('p2')+1.1,slide(700,260,.3),.12);add(fx,S('p2')+1.32,bonk(),.3)
add(fx,S('p3')+1.2,pop(300),.3);add(fx,E('got')-.1,bark(),.4)
bell(E('got2')+.42,.34);z=S('c5')-.5
for i in range(7):add(fx,z+i*.04,bonk(),.2)
add(fx,z,rumble(.4),.35);add(fx,S('c5')-.06,click(),1.0)
add(fx,E('c5')+.7,cricket(),.06);add(fx,E('c5')+1.35,cricket(),.06)
bell(E('c5')+1.5,.2)
TU=((72,.5),(76,.5),(79,1),(76,.5),(72,.5),(77,1),(None,.5),(74,.5),(77,.5),(74,.5),(71,1),(None,1),(72,.5),(74,.5),(76,1),(81,.5),(79,.5),(76,1),(None,.5),(74,.5),(71,.5),(74,.5),(72,1.5),(None,.5))
B1=128
bounce(0,2.55,1,B1,TU);bounce(S('cur')-.1,S('cur2')-.1,1,B1,TU);bounce(S('boat')-.1,E('boat2')+.1,1,B1,TU)
def sneak(a,b,r0=45,g=.2):
    t=a
    while t<b:add(mu,t,pizz(r0+(int((t-a)/.28+.01)%4)*3),g);t+=.28
sneak(S('hal')-.1,S('c2')-.15);sneak(S('sev')-.1,E('sev'),43);sneak(S('sev3')-.1,E('sev3'),43,.14)
bounce(S('fran')-.1,E('fran')+.1,1,B1,TU);bounce(S('piz')-.1,E('a1')+.05,1,B1,TU);bounce(S('a1b')-.1,E('a2')+.05,1,B1,TU);bounce(S('a3')-.1,E('a3b'),1,B1,TU)
for j,n in enumerate((60,64,67)):add(mu,S('night')+j*.55,piano(n),.14)
sneak(S('dog')-.3,E('dog')+.4,40,.22)
q=[((48,55,64),79),((45,52,60),76),((41,53,57),72),((43,50,59),74)]
GAP=[(S('g5')-.4,E('g6')+.2),(E('f7')+.1,S('g7')-.1)]
t=S('f2')-.2;k=0
while t<E('g8')+.6:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.16)
        add(mu,t+1.25,piano(h),.13);add(mu,t+1.9,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n,2.6),.03)
    k+=1;t+=2.5
bounce(S('g5')-.1,E('g6')+.1,.55,112,TU)
for j,n in enumerate((60,64,67,72)):add(mu,S('next')+j*.35,piano(n),.13)
for n in(48,55,60,64):add(mu,S('ev')-.1,pad(n,2.8),.05)
for n in(53,57,60,64):add(mu,E('ev')+1.0-.2,pad(n,1.2),.035)
for n in(53,57,60,65):add(mu,S('okay')-.1,pad(n,1.8),.055)
for j,n in enumerate((60,64,67,72,76,79,84)):add(mu,f+j*.2,piano(n),.17)
for n in(48,55,60,64,67):add(mu,f,pad(n,2.6),.055)
bounce(S('chg')-.25,E('got2')+.35,1,B1,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c5')+2.0+j*.09,pizz(n),.25)
finish()
