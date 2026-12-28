import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.hanning(len(x))*(.5+.5*np.sin(2*np.pi*17*x))
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.5*np.sin(2*np.pi*1900*x)*np.exp(-x*130)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def switch():x=tt(.06);return np.sin(2*np.pi*2600*x)*np.exp(-x*110)+.6*np.sin(2*np.pi*900*x)*np.exp(-x*90)
def clack(f=1500):x=tt(.05);return np.sin(2*np.pi*f*x)*np.exp(-x*110)+.4*R.normal(size=len(x))*np.exp(-x*190)
def squeak(d=.14,f=1500):return slide(f,f*1.35,d)*.6
def creak():x=tt(.5);return np.sign(np.sin(2*np.pi*(90+60*x)*x))*lp(R.normal(size=len(x)),6)*np.hanning(len(x))
for i in('ba','el','si','a1','a2','a3','q1','q2','q3','q4','q5'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c4'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
add(fx,.05,ding(1568),.14);add(fx,1.0,bird(3000),.05);add(fx,1.5,bird(3400),.04)
steps(S('ba')+.3,E('ba'),5,.16);add(fx,S('ba')+1.3,bonk(),.14)
add(fx,S('el')+1.5,slide(420,260,.3),.06);add(fx,S('el2')+.2,ding(1175),.09)
for i in range(9):add(fx,S('si')+.06+i*.15,rustle(.14),.3)
add(fx,S('c2')-.02,pop(420),.3)
add(fx,S('to')+1.4,bonk(),.16)
add(fx,S('to2')+.5,rustle(.35),.35);add(fx,S('to2')+.62,pop(520),.25)
add(fx,S('to3')+.95,ding(988),.08)
for i in range(3):add(fx,S('a1')+.95+i*.6,tick(),.25);add(fx,S('a1')+1.0+i*.62,cricket(),.04)
add(fx,S('a1x')-.28,pop(230),.3)
# dominoes: a tick wave that speeds up, thick thuds for the big ones, then nothing
t=S('a2')+1.47;k=0
while t<S('a2b')-.35:
    add(fx,t,clack(1150+(k%7)*90),.22);k+=1;t+=max(.022,.062-.0011*k)
b=S('a2b')-.35
for i in range(9):add(fx,b+.08+i*.06,clunk(),.22+.03*i)
add(fx,b+.62,bonk(),.75);add(fx,b+.7,slide(300,620,.35),.09);add(fx,b+1.1,slide(620,300,.4),.09)
h=S('a3')+.87;add(fx,S('a3')-.08,slide(1500,500,.95),.1)
for j,n in enumerate((72,76,79,84,88)):add(mu,S('a3')-.05+j*.17,pizz(n),.2)
add(fx,h,clunk(),.8);[add(fx,h+i*.07,ding(q),.18) for i,q in enumerate((1047,1319,1568,2093))]
add(fx,S('a3b')+.32,pop(260),.35)
# night
steps(S('n1')-.4,S('n1')+1.5,3.2,.22)
def crick(a,b,s=1.1,g=.035):
    for t in np.arange(a,b,s):add(fx,t,cricket(),g)
crick(S('n1')-.3,S('e4')-.3,.95,.04);crick(S('n6')-.2,S('e8b')-.3);crick(S('n7')-.5,E('p0'))
for i in range(12):add(fx,S('n1')+1.6+i*.349,squeak(.11,1350+90*(i%2)),.06)
steps(S('e4')+.1,S('e4')+1.9,4,.14);add(fx,S('e4')+1.6,slide(420,300,.4),.05)
for i in range(4):add(fx,S('e5')-.05+i*.45,clunk(),.4)
for t in np.arange(S('e6'),S('n5')+1.1,.5):add(fx,t,tick(),.3)
steps(S('e7')-.2,E('e7'),5,.12);add(fx,S('e7')+.3,bird(3100),.05)
add(fx,S('e9')-.2,crowdm(.9),.25);add(fx,S('e9')+.45,pop(600),.2)
steps(S('n8')-.3,S('n8')+.8,2.4,.2);steps(S('n9')-.2,S('n9')+.35,4,.25)
# THE PUSH
p=S('p0')+.6;add(fx,p,clunk(),1.1);add(fx,p,boom(.5),.2)
o=E('p0')+.8;add(fx,o,switch(),.75);add(fx,o+.02,ding(1568),.12);add(fx,E('p0')+1.68,creak(),.45);add(fx,E('p0')+1.95,bonk(),.2)
steps(S('p1')-.1,S('p1')+1.25,7,.3)
add(fx,S('p2')+1.3,ding(1760),.05)
# morning
g=S('s1')-.05;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.4),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
for i in range(3):add(fx,S('q1')+.15+i*.42,bonk(),.3)
add(fx,S('q1')+1.7,creak(),.6);add(fx,S('q1')+1.85,pop(300),.25)
add(fx,S('q2')+.9,bird(3100),.06);add(fx,S('q2')+1.3,bird(3500),.05)
steps(S('q3'),E('q3'),4.5,.18)
add(fx,S('q4')-.05,crowdm(2.1),.4);add(fx,S('q4')+.4,crowdl(1.3,3),.12);add(fx,S('q4')+.2,splash(.9),.1)
add(fx,S('q5')+.4,ding(1319),.12);add(fx,E('c5')+.05,ding(1976),.12)
f=E('c5')+.84;steps(E('c5')+.42,f,16,.3);add(fx,E('c5')+.42,crowdm(.45),.5);add(fx,f,clunk(),1.2);add(fx,f,boom(.9),.5);add(fx,f+.02,slide(700,60,.5),.25);add(fx,f+.6,cricket(),.09)
TU=((67,.5),(None,.5),(72,.5),(74,.5),(76,1),(72,.5),(None,.5),(74,.5),(71,.5),(67,1),(None,1),(69,.5),(72,.5),(76,.5),(81,.5),(79,1),(76,.5),(None,.5),(77,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
B1=122
bounce(0,E('el2')+.1,1,B1,TU);bounce(S('si')-.05,S('c2')-.05,1,B1,TU);bounce(S('to')-.05,E('to3')+.05,.85,B1,TU)
bounce(S('a1')-.1,S('a1x')-.4,1,B1,TU);bounce(S('a2')-.05,b,1,B1+14,TU)
def sneak(a,b_,r0=45,g=.2):
    t=a
    while t<b_:add(mu,t,pizz(r0+(int((t-a)/.3+.01)%4)*3),g);t+=.3
sneak(S('n1')-.35,S('e1')-.3,43,.18)
q=[((45,52,60),76),((41,53,57),72),((48,55,64),79),((43,50,59),74)]
def slow(t,stop,k=0,g=1):
    while t<stop-1.0:
        c,hh=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.33,piano(n),.16*g)
        add(mu,t+1.3,piano(hh),.13*g);add(mu,t+1.95,piano(hh+3 if k%2 else hh-2),.09*g)
        for n in c:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.6
slow(S('e4')-.2,S('n5')-.3);slow(S('e7')-.2,S('e9')-.4,1)
for n in(41,53,57,60):add(mu,S('e9')-.2,pad(n,2.4),.045)
add(mu,S('n7')-.1,piano(69),.13);add(mu,S('n7')+.9,piano(64),.12);add(mu,S('n7')+1.7,piano(60),.1)
add(mu,S('n9')-.3,piano(57),.11);add(mu,S('n9')+.6,piano(64),.11);add(mu,S('n9')+1.4,piano(67),.11)
# silence until the light, then it opens up
for j,n in enumerate((60,64,67,72,76)):add(mu,o+.05+j*.15,piano(n),.15)
for n in(48,55,60,64):add(mu,o,pad(n,2.6),.05)
for j,n in enumerate((65,69,72,77)):add(mu,S('p1')+.6+j*.2,piano(n),.12)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,E('e10')+.05+j*.17,piano(n),.16)
for n in(48,55,60,64,67):add(mu,E('e10')+.05,pad(n,2.5),.05)
bounce(S('s1')-.05,S('q6')-.1,1,B1,TU)
finish()
