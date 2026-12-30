import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def bark(f=330):x=tt(.16);n=lp(R.normal(size=len(x)),6);g=np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.5*np.sin(np.pi*x/.16)))/SR));return lp(g*.6+n*1.2,9)*np.sin(np.pi*x/.16)**.6
def honk(d=.35,f=370):x=tt(d);return lp(np.sign(np.sin(2*np.pi*f*x))+np.sign(np.sin(2*np.pi*f*1.26*x)),7)*.4*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def beep(f=880,d=.1):x=tt(d);return np.sin(2*np.pi*f*x)*np.minimum(1,x*200)*np.minimum(1,(d-x)*60)
def trill(d,f=3000):x=tt(d);return np.sin(2*np.pi*f*x)*np.sin(np.pi*x/d)
ST=E('b15')+.75
for i in('p1','p2','p3','n1','n2','n4','n5','a1','a1b','a2','a3','t0','b5','b7','b9','q1','q2','q3','z1','z3','z5'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
add(fx,S('c1'),crowdm(1.0),.5);add(fx,S('c1')-.05,pop(420),.35);add(fx,S('c2')-.05,pop(420),.35);add(fx,S('c5')-.05,pop(420),.35)
for t in(.6,1.8,S('n1')+.6,S('n3')+.5,S('a1')+1.2,S('n5')+.4):add(fx,t,bird(3000+R.random()*500),.05)
# the cone gets its forty scoops
g=E('p1')+.12
for i in range(12):add(fx,g+i*.075,pop(300+i*45),.22)
add(fx,g+.95,ding(1568),.12)
for i in range(4):add(fx,S('p2')+i*.46,crowdm(.42),.55 if i%2 else .3);add(fx,S('p2')+i*.46,slide(300,620,.3) if i%2 else slide(420,200,.3),.09)
add(fx,S('p2b')-.05,bonk(),.3)
add(fx,S('n3')+.35,bark(),.35);add(fx,S('n3')+.6,bark(350),.3)
add(fx,S('n4')-.1,engine(1.7,58)*np.linspace(1,.05,int(1.7*SR)),.4);add(fx,E('n4')-.2,trill(.5,2600),.02)
add(fx,S('a1')+.05,honk(.18),.16);add(fx,S('a1')+.3,honk(.4),.16);[add(fx,S('a1')+.35+i*.07,ding(q),.1) for i,q in enumerate((784,988,1175,1568))]
add(fx,S('a1b')+.9,ding(1319),.12)
add(fx,S('a2')+.5,ding(1568),.1)
for i in range(9):add(fx,S('a2b')-.1+i*.122,pop(360+i*50),.3)
add(fx,S('a2c')+.33,whoosh(.18,6),.35);add(fx,S('a2c')+.44,pop(260),.4)
t=S('a3')
while t<S('a3b')+.4:add(fx,t,beep(700+300*R.random(),.05),.09);t+=.13
[add(fx,S('a3b')+.5+i*.1,beep(q,.12),.16) for i,q in enumerate((880,1319))]
[add(fx,S('c3')-.3+i*.08,ding(q),.1) for i,q in enumerate((1047,1319,1568))]
t=S('t0')
while t<S('b14')-.6:
    if not S('b5')-.3<t<S('b10')-.6:add(fx,t,cricket(),.03)
    t+=1.25
for i in range(4):add(fx,S('t1')+.35+i*.45,step(),.25)
gg=S('b6')+1.35
add(fx,S('b5')-.12,engine(gg-S('b5')+.12,50),.2);add(fx,gg,engine(S('b7')-gg,44)*.6,.12);add(fx,gg,boom(1.0),.3)
b=S('b7')-.1;add(fx,b,slide(1500,900,.5),.13);add(fx,b,whoosh(.5,5),.35)
t=b+1.0
while t<S('b9')-.6:add(fx,t,step(),.55);t+=.182
for i in range(8):add(fx,b+.1+i*.45,tick(),.25)
add(fx,S('b9')-.25,lp(R.normal(size=12000),10)*np.hanning(12000),.8)
for i in range(3):add(fx,S('b9b')+1.75+i*.28,lp(R.normal(size=5000),6)*np.hanning(5000),.5)
add(fx,S('b9b')+.05,bonk(),.25)
add(fx,S('b14')-.6,honk(.12),.1)
for i in range(3):add(fx,S('b14')-.5+i*.18,step(),.35)
add(fx,E('b15')+.03,tuba(36,.4),.4)
add(fx,ST,boom(1.0),.45);[add(fx,ST+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,ST+.1,crowdm(1.1),.45)
add(fx,S('q1')+.35,ding(1568),.1);add(fx,S('q1')+1.05,slide(420,250,.5),.1)
add(fx,E('q2')-.95,crowdm(1.0),.6)
add(fx,S('z1')+.2,engine(1.1,44)*np.linspace(1,0,int(1.1*SR)),.25)
add(fx,E('z3')+.4,slide(300,900,.9),.08);add(fx,S('z4')+.7,pop(420),.4)
add(fx,E('z5')+.35,bark(),.55);add(fx,E('z5')+.6,bark(355),.5)
[add(fx,E('c5')+.3+i*.11,honk(.16,f),.13) for i,f in enumerate((370,440,330,494,294))];add(fx,E('c5')+.95,bark(),.45)
# ---------- music
bounce(0,S('p3')-.15)
up=tuple((n and n+5,l) for n,l in ((76,1),(79,.5),(76,.5),(72,1),(None,1),(74,.5),(77,.5),(76,.5),(74,.5),(71,1),(None,1)))
bounce(S('p3')-.05,S('p3b')-.12,1.1,132)
a,z=S('p3b')-.1,S('n1')-.3
wz=((67,.5),(72,.5),(76,.5),(79,1.5),(78,.5),(76,.5),(73,1))
bounce(a,z,1.5,132);bounce(a,z,1.5,97,up);bounce(a+.1,z,1.6,171,wz);bounce(a,z,1.2,210,tuple((n and n-11,l) for n,l in up))
for i in range(12):add(mu,a+i*.115,piano(int(48+R.integers(0,30)),.4),.22)
bounce(S('n1')-.1,S('n4')-.15)
for j,(n,q) in enumerate(((57,0),(64,.4),(60,.8),(64,1.2),(55,1.7),(62,2.1))):add(mu,S('n4')+q,piano(n),.16)
bounce(S('n5')-.1,S('a3')-.15);
t=S('a3')-.05;i=0
while t<S('c3')-.45:add(mu,t,pizz(45+(0,3,7,3)[i%4]),.25);i+=1;t+=.26
q=[(0,(57,60,64),76),(0,(53,57,60),72),(0,(48,55,64),79),(0,(55,59,62),74)]
def night(a,b,g=1,k=0):
    t=a
    while t<b-1.0:
        _,c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(h),.13*g);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09*g)
        for n in c:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=2.4
night(S('t0')-.1,S('b2')+.2);night(E('b3')+.35,gg)
# the run: the same chords, driving
t=b+1.0;i=0
while t<S('b9')-.7:
    c=((57,60,64),(53,57,60),(48,55,64),(55,59,62))[(i//8)%4];add(mu,t,pizz(c[i%3]),.2);add(mu,t,pizz(c[i%3]+12),.1)
    if i%4==0:add(mu,t,tuba(c[0]-12,.4),.2)
    if i%8==0:
        for n in c:add(mu,t,pad(n,1.8),.045)
    t+=.182;i+=1
night(S('b9')-.35,S('b9b')-.1,1.25,2);bounce(S('b9b')-.05,S('b10')-.6,.7,112);night(S('b10')-.35,E('b11')+.4,1.2)
bounce(ST+.15,S('q3')-.15);bounce(S('q3')-.05,S('z1')-.2,.8,84)
bounce(S('z1')-.1,E('z4')+.1);bounce(S('c5')-.1,T-.5,1,132)
for j,n in enumerate((60,64,67,72)):add(mu,T-.5+j*.07,pizz(n),.3)
finish()
