import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def rasp(d=.16,up=1):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,6);return lp(n,2)*(.45+.55*(np.sin(2*np.pi*(95 if up else 70)*x)>0))*np.sin(np.pi*x/d)**.5*.35
def grating(a,b,g=.2,per=.185):
    t=a;i=0
    while t<b-.05:add(fx,t,rasp(per*.9,i%2),g*(1 if i%2 else .75));t+=per;i+=1
def pour(d):x=tt(d);n=lp(R.normal(size=len(x)),9);n/=abs(n).max();return n*(.7+.3*np.sin(2*np.pi*9*x))*np.minimum(1,x*8)*np.minimum(1,(d-x)*8)
def chip(d):x=tt(d);n=lp(R.normal(size=len(x)),4);n/=abs(n).max();return (.5*lp(np.sign(np.sin(2*np.pi*88*x)),14)+.7*n*(.5+.5*np.sin(2*np.pi*31*x)))*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
def creak(f=620,d=.35):return slide(f,f*1.35,d)
def swish():return whoosh(.3,14)
for i in('p0','p1','p2','p3','n1','n2','n3','a1','a2','a2c','a3','t0','b4','b8b','q0','q1','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
add(fx,S('c1'),crowdm(.9),.5);add(fx,S('c1')-.05,pop(420),.35);add(fx,S('c5'),crowdm(.9),.5);add(fx,S('c5')-.05,pop(420),.35);add(fx,S('c2')-.05,pop(420),.35)
for t in(.7,1.9,S('p1')+.6,S('p2b')+.4,S('n1')+.7,S('q1')+.5):add(fx,t,bird(3000+R.random()*500),.05)
grating(0,S('p1')-.15,.16,.185)
for i in range(2):add(fx,S('p1')+.15+i*1.05,creak(),.05)
for i in range(4):add(fx,S('p1b')-.1+i*.42,swish(),.4);add(fx,S('p1b')+i*.42,creak(820,.2),.05)
add(fx,S('p2')+.2,pour(E('p2')-S('p2')),.5);add(fx,S('p2')+1.0,splash(.9),.3);add(fx,S('p2b')-.1,splash(1.0),.35);add(fx,S('p2b')+.25,ding(1568),.1)
for i in range(4):add(fx,S('p3')+.2+i*.38,step(),.35)
add(fx,S('p3b')-.12,slide(180,640,.6),.14);add(fx,S('p3b')+.6,slide(620,300,.6),.08)
for i in range(4):add(fx,S('n1')+.4+i*.5,rasp(.2),.13)
grating(S('n2'),E('n2'),.14)
grating(S('n3')-.1,S('a1')+.6,.13)
hit=S('a1b')+.43
add(fx,hit-.3,whoosh(.35,7),.4);add(fx,hit,boom(.7),.5);add(fx,hit,step(),.9);add(fx,hit+.03,slide(400,1500,.32),.14);add(fx,hit+.34,boom(1.0),.75);add(fx,hit+.36,clang(320),.2)
for i in range(6):add(fx,hit+.5+i*.09,step(),.4*(1-i*.12))
add(fx,hit+1.05,ding(1319),.12)
for i in range(5):add(fx,S('a2')+.05+i*.36,step(),.3)
add(fx,S('a2b')-.12,chip(S('a2c')-S('a2b')-.05),.3)
add(fx,S('a2c'),crowdm(1.6),.5);add(fx,S('a2c')+.2,slide(300,900,1.0),.05)
add(fx,E('a3')+.4,rumble(1.6),.7);add(fx,E('a3')+.5,pour(1.4),.35)
grating(S('t0')-.3,S('b3')-.35,.075,.36)
for t in np.arange(S('t0'),S('b4')-.3,1.3):add(fx,t,cricket(),.025)
grating(S('b6')-.1,E('b6'),.08,.26)
add(fx,S('b8b')+.45,step(),.2)
for i in range(4):add(fx,S('b8b')+.75+i*.3,step(),.32)
add(fx,E('b8b')-.35,creak(300,.4),.05)
add(fx,S('d1')-.32,clang(700),.09);add(fx,S('d1')-.3,step(),.5);add(fx,S('d1')+1.3,step(),.4)
grating(S('b13')-.1,S('d2')-.2,.085,.24)
for i in range(4):add(fx,S('d2')-.05+i*.5,tick(),.3)
f=S('q0');add(fx,f,boom(1.0),.45);[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.0),.45)
o=S('q1')-.12+1.72
for i in range(3):add(fx,S('q1')+i*.5,swish(),.35)
add(fx,o,slide(500,1900,.8),.15);add(fx,o,pop(500),.4)
add(fx,S('q2')-.1,slide(200,560,.5),.11);add(fx,S('q2')+2.1,ding(1568),.12)
add(fx,S('q3')+.1,whoosh(1.0,20),.3);add(fx,S('q3b')-.45,pop(320),.45);add(fx,E('q3b')+.05,tuba(36,.4),.35)
add(fx,S('z2')-.22,slide(180,420,.25),.16);add(fx,S('z2')-.05,bonk(),.3)
grating(S('c5'),S('c5')+1.2,.2,.19)
# sneeze
sn=S('c5')+1.2;x=tt(.35);n=R.normal(size=len(x));add(fx,sn-.3,slide(300,520,.28),.09);add(fx,sn,(n-lp(n,5))*np.exp(-x*13)*np.minimum(1,x*200),.5);add(fx,sn,bonk(),.35)
# ---------- music
W3=((79,.5),(76,.5),(77,.5),(79,.5),(81,1),(None,.5),(79,.5),(77,.5),(74,.5),(76,1),(None,1),(76,.5),(77,.5),(79,.5),(84,.5),(83,.5),(81,.5),(79,1),(77,.5),(74,.5),(72,1),(None,1))
bounce(0,S('n3')-.15,1,122,W3)
bounce(S('n3')-.05,hit-.05,.9,122,W3)
t=S('a2')-.05;i=0
while t<S('a2b')-.2:add(mu,t,pizz(45+(0,3,7,6)[i%4]),.25);i+=1;t+=.18
bounce(S('a2b')-.05,E('a3')+.1,1.1,138,W3)
q=[(57,60,64,76),(53,57,60,72),(48,55,64,79),(55,59,62,74)]
def night(a,b,g=1,k=0,st=2.4):
    t=a
    while t<b-1.0:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(c[3]),.13*g);add(mu,t+1.8,piano(c[3]-2 if k%2 else c[3]+3),.09*g)
        for n in c[:3]:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=st
night(S('t0')-.3,E('b11')+.1)
# silence, then "When."
for j,n in enumerate((48,55,60,64)):add(mu,E('b12')+.35+j*.12,piano(n,3),.17)
night(S('d1')-.1,S('q0')-.3,1.25,1)
bounce(f+.15,S('q3b')-.55,1,122,W3);bounce(S('z1')-.1,S('z2')-.25,.9,122,W3);bounce(S('c5')-.05,sn-.35,1.1,138,W3)
for j,n in enumerate((60,64,67,72)):add(mu,sn+.35+j*.07,pizz(n),.3)
finish()
