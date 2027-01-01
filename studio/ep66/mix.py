import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def shat():
    x=tt(.9);n=R.normal(size=len(x));n=(n-lp(n,4))*np.exp(-x*9)*.5
    for i in range(14):
        j=int(R.random()*.5*SR);q=ding(1800+R.random()*2600)[:12000]*np.linspace(1,0,12000)*.22;m_=min(len(q),len(n)-j);n[j:j+m_]+=q[:m_]
    return n
def shutter():x=tt(.06);n=R.normal(size=len(x));return (n-lp(n,5))*np.exp(-x*70)
def snap():return np.concatenate([shutter(),np.zeros(1400),shutter()*.8])
def jet(d):x=tt(d);n=lp(R.normal(size=len(x)),14);n/=abs(n).max();return (n+.12*np.sin(2*np.pi*np.cumsum(1500-700*x/d)/SR))*np.minimum(1,x*2)*np.minimum(1,(d-x)*3)
def squeal(d=.5):x=tt(d);return np.sin(2*np.pi*(1250-300*x/d)*x+3*np.sin(2*np.pi*55*x))*np.sin(np.pi*x/d)
for i in('lib','pho','pil','tod','bro','a1','a2','a3','sg','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('c1','c2'):add(fx,E(i)-.3,crowdm(.7),.35);add(fx,S(i)-.04,pop(420),.35)
for t in(.5,1.3,S('lib2'),S('pho')+.4,S('sg')+.3,S('q2')+.3):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,1.7,bonk(),.45)
for i in range(3):add(fx,S('lib')+.3+i*.55,hit(.12,9),.6)
for i in range(5):add(fx,S('lib2')+i*.2,step(),.25)
add(fx,E('lib3')+.02,tuba(34,.35),.3)
for t in(S('pho')+.5,S('pho')+1.15,S('pho')+1.9,S('pho')+2.65,S('q2')+.3,S('q2')+.9):add(fx,t,snap(),.45);add(fx,t+.05,slide(1800,3400,.3),.02)
add(fx,S('pho2')+.1,pop(300),.35);add(fx,S('q2b')-.05,pop(300),.35)
d=S('pil2')-S('pil');add(fx,S('pil')-.1,jet(d),.4);add(fx,S('pil')+d*.52,squeal(.45),.12)
add(fx,S('pil2')-.12,ding(784),.2);add(fx,S('pil2')+.12,ding(622),.2)
add(fx,S('tod2')-.2,lp(R.normal(size=int(1.5*SR)),70)*np.hanning(int(1.5*SR))*8,.12)
for i in range(4):add(fx,S('tod2')-.15+i*.42,step(),.16)
for i,t in enumerate((.75,1.2,1.65)):add(fx,S('bro')+t,ding((784,988,1175)[i]),.13)
for i in range(5):add(fx,S('pln')+1.5+i*.07,pop(500+i*60),.16)
add(fx,S('pln')+2.35,hit(.14,20),1.0);add(fx,S('six')+.1,bonk(),.2)
f=E('a1')-.05;add(fx,f-.02,pop(260),.3);add(fx,f+.02,slide(900,420,.38),.07);add(fx,f+.4,shat(),.75);add(fx,f+.42,bonk(),.3)
add(fx,S('a1b')-.05,crowdm(1.5),.25);add(fx,E('a1b'),ding(1568),.1)
for i in range(6):add(fx,S('a2')+i*.4,step(),.28)
add(fx,S('a2')+1.1,slide(300,620,.3),.09);add(fx,S('a2b')-.1,ding(1319),.18);add(fx,S('a2b')+.02,ding(1760),.14)
add(fx,E('oo')+.45,cricket(),.05)
for i in range(5):add(fx,S('a3b')+.05+i*.24,whoosh(.12,3),.16)
# night
t=S('nt')-.2
while t<S('t1')+.4:add(fx,t,cricket(),.022);t+=1.15
[add(fx,S('nt')+i*.42,step(),.22) for i in range(5)]
for t0,t1 in((S('d1')-.2,S('ft')-.4),(E('d9')+.5,S('sg')-.4)):
    t=t0
    while t<t1:add(fx,t,cricket(),.018);t+=1.3
for i in range(5):add(fx,S('t1')+.8+i*.3,tick(),.25)
add(fx,S('t2')-.3,hit(.05,3),.25);[add(fx,S('t2')+.05+i*.5,tick(),.4) for i in range(3)]
add(fx,E('d1')+.12,boom(1.4),.2)
add(fx,S('ft')-.35,lp(R.normal(size=20000),3)*np.hanning(20000),.2);add(fx,S('ft')-.02,hit(.12,14),.7)
add(fx,S('ft')+1.0,ding(1568),.1);add(fx,S('ft')+1.15,ding(1976),.08)
for t in(S('d7')+.2,S('d8')+.9,S('d9')+.3):add(fx,t,bird(3100),.03)
# payoffs
f=E('sg')-.55;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(.8),.4)
f=S('q1')+.2;add(fx,f,slide(140,420,1.0),.12);add(fx,f,rumble(1.2),.5);add(fx,f+1.15,boom(1.2),.9);add(fx,f+1.3,crowdm(.7),.35)
f=S('q1b')+.28;add(fx,f,bonk(),.4);add(fx,f,rumble(1.6),.5)
for i in range(46):add(fx,f+.15+R.random()*1.5,hit(.1,8+int(R.random()*20)),.35+R.random()*.5)
add(fx,S('q3b')-.35,ding(988),.2);add(fx,S('q3b')-.12,ding(784),.2);add(fx,E('q3b')-.5,crowdm(.7),.35)
for i in range(3):add(fx,S('z1')+.2+i*.483,hit(.1,5),1.0);add(fx,S('z1')+.2+i*.483,clang(1300)[:6000]*np.linspace(1,0,6000),.1)
f=E('z1')+.2;add(fx,f,bonk(),.35);[add(fx,f+.3+i*.42,slide(260,220,.16),.06) for i in range(2)]
add(fx,S('z3')-.05,pop(420),.35)
f=E('z3')+.95;add(fx,f,slide(700,240,.4),.12);add(fx,f+.42,boom(.7),.5);add(fx,f+.45,hit(.2,9),1.0)
# ---------- music. At the library the tune turns upside down with the building
TUN=((67,.5),(72,.5),(76,.5),(79,.5),(77,1),(74,.5),(71,.5),(72,1),(None,1),(76,.5),(74,.5),(72,.5),(69,.5),(71,1),(None,1),(67,.5),(72,.5),(76,.5),(81,.5),(79,1),(77,.5),(76,.5),(74,1),(71,1),(72,1),(None,1))
INV=tuple((None if n is None else 146-n,l) for n,l in TUN)
bounce(0,S('c1')-.05,1,122,TUN);bounce(S('c1')+.15,S('lib')-.1,1,122,TUN);bounce(S('lib')-.05,S('lib3')-.3,1,122,INV);bounce(E('lib3')+.2,S('tod2')-.35,1,122,TUN)
bounce(S('bro')-.05,S('six')-.35,1,122,TUN);bounce(S('wan')-.1,E('a1')-.1,1,126,TUN);bounce(S('a1b')-.05,E('a2')+.05,1,126,TUN);bounce(S('a2b')-.05,S('oo')-.35,1,130,TUN);bounce(S('c2')+.1,E('a3b')+.3,1,130,TUN)
q=[(48,55,60,76),(45,52,60,72),(53,57,60,77),(43,55,59,74)]
def night(a,b,g=1,k=0,st=2.4,mel=0):
    t=a
    while t<b-1.0:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((67,72,76,79),(76,72,69,67),(69,72,77,76),(74,71,67,71))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=st
night(S('nt')-.3,S('t2')-.2,.8);night(E('d1')+.1,S('d3')-.3,.9,2)
night(S('d5')-.1,S('d6')-.5,.8,1)
night(S('ft')-.2,S('d10')-.3,1.15,0,2.4,1);night(E('d10')+.1,S('sg')-.1,1.1,0,2.4,1)
bounce(S('sg')-.05,S('q1')+.15,1,126,TUN);bounce(S('q1')+1.4,S('q1b')+.25,1,126,TUN);bounce(E('q1b')+.35,S('q3b')-.4,1,126,TUN);bounce(S('z1')-.1,E('z1')+.1,1,126,TUN);bounce(S('z3')-.05,E('z3')+.95,1,126,TUN)
for n in(48,55,60,64):add(mu,E('z3')+1.45,pizz(n),.25)
finish()
