import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.5*np.sin(2*np.pi*1900*x)*np.exp(-x*130)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def jing(g=1):
    x=tt(.35);return g*sum(np.sin(2*np.pi*f*x)*np.exp(-x*d)*(x>o) for f,d,o in((3900,16,0),(4700,20,.05),(5600,24,.09)))/2
def thock():x=tt(.09);return np.sin(2*np.pi*(520*np.exp(-x*30)+240)*x)*np.exp(-x*45)+.3*R.normal(size=len(x))*np.exp(-x*200)
def creak():x=tt(.5);return np.sign(np.sin(2*np.pi*(90+60*x)*x))*lp(R.normal(size=len(x)),6)*np.hanning(len(x))
def flap():x=tt(.16);return lp(R.normal(size=len(x)),14)*np.hanning(len(x))*3
def shutter():x=tt(.12);n=R.normal(size=len(x));return n*np.exp(-x*70)+np.roll(n*np.exp(-x*90),3000)*.7
def patter(d):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,5);return n*(.5+.5*(R.random(len(x))>.997))*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def kibble():x=tt(.04);return (np.sin(2*np.pi*(900+R.random()*500)*x)+.5*R.normal(size=len(x)))*np.exp(-x*120)
for i in('li','ro','te','ho2','a1','a2','a3','q1','q2','q3','q4','z1'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c3','c4'):add(fx,S(i)+.3,crowdm(.9),.3);add(fx,S(i)-.1,pop(420),.25)
add(fx,.05,jing(),.16);add(fx,1.0,bird(3000),.05);add(fx,1.5,bird(3400),.04)
steps(S('li'),E('li')+.1,6,.16);add(fx,S('li')+1.0,ding(988),.1)
steps(S('ro'),S('ro')+1.6,5,.16);add(fx,S('ro')+1.72,slide(700,300,.3),.06);add(fx,E('ro')-.1,cricket(),.05)
h=S('te')-.06+.85;add(fx,h,thock(),.9);add(fx,h,whoosh(.4,8),.2);add(fx,h+.65,pop(260),.45);add(fx,h+.8,crowdl(.7,3),.08)
add(fx,S('ho')+1.45,jing(),.2)
add(fx,S('ho2')+1.2,jing(),.14)
for i in range(26):add(fx,S('ho3')+.1+i*.075,kibble(),.12)
for i in range(3):add(fx,S('ho4')+.3+i*.6,splash(.3),.05)
add(fx,S('ho5')+.55,ding(1319),.09)
steps(S('ho5')+1.4,E('ho5'),3,.1)
add(fx,S('ho6')+.55,pop(300),.12)
add(fx,S('wa')+.1,jing(),.13)
for i in range(8):add(fx,S('a1')+.1+i*.2,pizz(48+(i%4)*3),.16)
add(fx,S('a1')+.9,jing(.8),.16);add(fx,S('a1b')-.18,bonk(),.5)
for i in range(6):add(fx,S('a2')+.05+i*.2,pizz(50+(i%4)*3),.16)
add(fx,S('a2')+.9,jing(.8),.14);add(fx,S('a2')+1.15,clunk(),.3);add(fx,S('a2b')-.18,bonk(),.6);add(fx,S('a2b')-.05,clang(700),.12)
add(fx,S('a3')+.4,whoosh(.5,9),.3);add(fx,S('a3')+.45,slide(1300,420,.8),.07);add(fx,S('a3')+1.29,splash(1.0),.6)
for i in range(5):add(fx,S('a3b')-.35+i*.17,flap(),.5)
add(fx,S('a3b')+.42,bonk(),.35);add(fx,S('a3b')+.5,jing(),.2);add(fx,S('a3b')+.95,quack(150,.2),.12)
add(fx,S('a3c')-.2,shutter(),.6);add(fx,S('a3c')+.55,shutter(),.6)
# night
def crick(a,b,s=1.1,g=.035):
    for t in np.arange(a,b,s):add(fx,t,cricket(),g)
crick(S('n1')-.4,S('n2')-.2,.9,.045);steps(S('n1')-.35,S('n1')+.5,3.5,.25);add(fx,S('n1')+.55,jing(),.14);add(fx,S('n1')+.75,clunk(),.25);add(fx,S('n1')+.95,creak(),.3)
t0=S('v2')+1.55;add(fx,t0,clunk(),.4);add(fx,t0,ding(2093),.14);add(fx,t0-.77,tick(),.2);[add(fx,t0-.6+i*.2,tick(),.15) for i in range(3)]
crick(S('v3')-.2,S('v3b')-.4,1.0,.04)
add(fx,S('v3b')-.2,patter(1.55),.22)
add(fx,S('v4')+.4,bird(3000),.03)
add(fx,S('v6')+.9,jing(),.12)
add(fx,S('v8')-.1,crowdm(1.6),.25)
add(fx,S('n6')+.62,jing(),.2);add(fx,S('n6')+.65,thock(),.25)
x_=S('v10');
for i in range(7):add(fx,E('n6')+.6+i*.05,brush(),.12)
add(fx,E('n6')+.95,jing(.7),.1)
add(fx,E('v11')+.1,cricket(),.08)
# morning
g=S('s1')-.05;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.6),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
for i in range(5):add(fx,S('q1')+.05+i*.22,thock(),.22)
add(fx,S('q1')+1.42,ding(1568),.16);add(fx,S('q1')+1.5,clang(1400),.1);add(fx,E('q1')-.1,slide(500,240,.4),.05)
for i in range(7):add(fx,S('q2')+1.15+i*.11,clunk(),.25)
add(fx,S('q2')+1.15,slide(300,900,.8),.06)
add(fx,S('q3')+.29,thock(),.9);add(fx,S('q3')+.3,whoosh(.4,8),.2);add(fx,S('q3')+1.12,thock(),.35);add(fx,S('q3')+1.4,thock(),.18);add(fx,S('q3')+1.6,cricket(),.09);add(fx,E('q3')-.4,cricket(),.07)
add(fx,S('q4')+1.6,jing(),.22);add(fx,E('q4')-.15,quack(150,.18),.12)
for i in range(6):add(fx,S('q5')-.15+i*.2,kibble(),.25);add(fx,S('q5')-.1+i*.2,clunk(),.1)
add(fx,E('q5')+.08,quack(165,.2),.2)
add(fx,S('z1')+.9,bird(3000),.04);add(fx,S('z2')+.2,bird(3300),.03)
add(fx,E('g1')+.5,tick(),.3);add(fx,E('g1')+.55,ding(1319),.05);add(fx,E('z4')+.2,tick(),.2)
add(fx,S('c4')-.12,jing(),.25);add(fx,E('c4')+.35,quack(160,.2),.2)
TU=((72,.5),(76,.5),(79,1),(77,.5),(74,.5),(71,1),(None,.5),(67,.5),(72,.5),(74,.5),(76,.5),(72,.5),(74,1),(None,1),(76,.5),(77,.5),(79,.5),(84,.5),(83,1),(81,.5),(79,.5),(77,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
B1=118
bounce(0,E('ro')+.1,1,B1,TU);bounce(S('te')-.05,S('te')+.75,1,B1,TU);bounce(S('ho')-.05,E('ho5')+.05,.8,B1,TU)
bounce(S('wa')-.05,E('wa')+.1,.8,B1,TU);bounce(S('a1b')-.18,S('a1b')+1.2,1,B1,TU);bounce(S('a2b')-.18,E('c3'),1,B1,TU)
q=[((45,52,60),76),((41,53,57),72),((48,55,64),79),((43,50,59),74)]
def slow(t,stop,k=0,g=1):
    while t<stop-1.0:
        c,hh=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.33,piano(n),.16*g)
        add(mu,t+1.3,piano(hh),.13*g);add(mu,t+1.95,piano(hh+3 if k%2 else hh-2),.09*g)
        for n in c:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.6
slow(S('v3')-.35,S('v6')-.2)
for i,n in enumerate((60,64,67,64,65,69,72,69,62,65,71,67)):add(mu,S('v6')-.2+i*.5,pizz(n),.13)
add(mu,S('n5')-.4,piano(69),.13);add(mu,S('n5')+.6,piano(64),.11)
for j,n in enumerate((53,57,60,65,69)):add(mu,E('v9')-.35+j*.2,piano(n),.15)
for n in(41,53,57,60):add(mu,E('v9')-.3,pad(n,2.6),.045)
# silence around the key, then it opens up
for j,n in enumerate((60,64,67,72,76)):add(mu,E('v10')+.05+j*.15,piano(n),.14)
for n in(48,55,60,64):add(mu,E('v10'),pad(n,1.6),.045)
bounce(S('s1')-.05,S('q3')+1.2,1,B1,TU);bounce(S('q4')-.05,E('q5')+.05,1,B1,TU)
for i,(c,hh) in enumerate((((48,55,64),72),((45,52,60),76),((41,53,57),77),((43,50,59),74))):
    t=S('z1')-.2+i*1.9
    if t<S('g1')-.6:
        for j,n in enumerate(c):add(mu,t+j*.24,piano(n),.14)
        add(mu,t+.95,piano(hh),.12);[add(mu,t,pad(n,2),.03) for n in c]
for j,n in enumerate((60,64,67,72)):add(mu,E('c4')+.7+j*.1,pizz(n),.3)
add(mu,E('c4')+1.15,tuba(36,.35),.4)
finish()
