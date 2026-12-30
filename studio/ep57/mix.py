import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def bell():return clang(620)*.9
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,5))*np.sin(np.pi*x/d)*(.45+.55*np.abs(np.sin(2*np.pi*9*x)))
def gasp(d=.5):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,12))*np.sin(np.pi*x/d)**2
def rain(d):n=R.normal(size=int(d*SR));x=tt(d)[:len(n)];return (n-lp(n,6))*np.minimum(1,x*6)*np.minimum(1,(d-x)*6)
def snore(d=1.0):x=tt(d);return lp(R.normal(size=len(x)),30)*(.5+.5*np.sign(np.sin(2*np.pi*27*x)))*np.sin(np.pi*x/d)*4
for i in('p1','p2','p3','n1','a1','a2','a3','a3b','s1','q1','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c5'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.7,1.8,S('p3b')+.2,S('n1')+.6,S('a1')+.4,S('a3')+.5,S('a3c')+.4,S('z2')+.5):add(fx,t,bird(3000+R.random()*500),.05)
for j in range(3):add(fx,S('p1')-.02+j*.17,bell(),.22)
add(fx,S('p1b')+.1,snore(1.2),.1);add(fx,E('rf')+.05,tick(),.35)
add(fx,E('p2')-.35,pop(620),.35);add(fx,E('p2b')-.05,tuba(36,.35),.3)
for j in range(9):add(fx,S('p3')+.2+j*.19,step(),.26)
add(fx,S('p3')+2.05,rustle(.6),.35)
add(fx,S('p3b')+.0,rustle(.5),.2);add(fx,S('p3b')+.95,ding(1319),.12);add(fx,S('p3b')+1.05,crowdm(.9),.2)
add(fx,S('n1')+1.75,pop(300),.45)
add(fx,S('n2')-.05,rain(E('n2')-S('n2')+.2),.07);add(fx,E('n2')-.05,bonk(),.2)
for j in range(4):add(fx,S('a1')+j*.18,step(),.24)
add(fx,E('a1b')-.45,bonk(),.3)
for j in range(6):add(fx,S('a2')+.1+j*.32,tick(),.25)
add(fx,E('a2b')-.1,ding(1568),.1)
add(fx,S('a3')+.9,ding(1047),.14);add(fx,S('a3')+1.0,ding(1319),.12)
for j in range(5):add(fx,S('a3b')+.5+j*.3,step(),.24)
add(fx,E('a3b')-.1,slide(420,200,.4),.12);add(fx,S('a3c')-.1,tuba(36,.35),.3)
t=S('t0')-.2
while t<S('b13')-1.4:
    if not(S('b5')-.3<t<E('b7')+.2):add(fx,t,cricket(),.04)
    t+=1.15
for j in range(5):add(fx,S('t0')-.15+j*.4,step(),.18)
for t in(S('b5'),S('b5b')+.8,S('b6')+.9):add(fx,t,cricket(),.03)
add(fx,S('b11')+.1,rustle(.4),.12);add(fx,S('b11')+.75,rustle(.35),.1)
add(fx,E('b12')+.15,step(),.3)
# "Ten." after a real silence
add(fx,E('b13')+.05,ding(1175),.13)
for j in range(5):add(fx,S('r1')-.05+j*.32,step(),.38)
add(fx,S('r2')-.3,rustle(.45),.4)
g=S('s1')+1.2;add(fx,g-1.0,slide(260,620,.9),.06);add(fx,g,boom(1.0),.45);add(fx,g+.05,crowdm(1.4),.6);[add(fx,g+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
for j in range(2):add(fx,S('q1')+j*.17,bell(),.2)
add(fx,S('q1')+.2,crowdm(1.8),.3)
add(fx,S('q2')+1.15,gasp(),.5);add(fx,S('q2')+1.1,pop(700),.4);add(fx,E('q2')-.05,tuba(36,.35),.25)
add(fx,E('q3')-.1,ding(1175),.1);add(fx,S('q3b')+.05,rustle(.7),.35);add(fx,E('q3b')-.05,bonk(),.25)
for j in range(16):add(fx,S('z1')+1.3+j*.085,step(),.25)
add(fx,S('z2')+.9,cricket(),.05);add(fx,S('z3')-.3,rustle(.35),.25)
for j in range(9):add(fx,S('c5')-.06+j*.045,pop(300+j*45),.22)
# music: a hopscotch tune that climbs nine steps and never lands on the tenth
TU=((60,.5),(62,.5),(64,.5),(65,.5),(67,.5),(69,.5),(71,.5),(72,.5),(74,1),(None,1.5),(74,.5),(72,.5),(76,1),(74,.5),(71,.5),(67,1),(None,.5),(72,1),(None,1))
B=lambda a,b,v=.95,q=124:bounce(a,b,v,q,TU)
B(0,E('p1')+.05);B(S('p2')-.1,E('p2b')-.15);B(S('p3b')-.05,E('n1')+.05);B(S('n2')-.05,E('n2')-.1,.7,104)
B(S('a1')-.05,E('a1b')-.5);B(S('a2')-.05,E('a2b')-.1,.9);B(S('a3')-.05,E('a3b')-.1,1,132)
WZ=(((48,55,64),76),((53,57,60),77),((55,59,62),79),((48,55,64),72))
def slow(a,b,g=1,q=(((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74))):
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
slow(S('p3')-.1,E('p3')+.1,.9,WZ)
slow(S('t0')-.2,E('t1')+.2,.85);chord(S('b4')-.1,(45,52,57),(76,),.8)
slow(S('b5')-.15,E('b6')+.3,1,WZ);slow(S('b7')-.1,E('b7')+.3,1.05,(((53,57,60),77),((55,59,62),79)))
chord(S('b9')-.05,(45,52,57,60),(76,),.8);chord(S('b10')-.05,(41,53,57),(72,),.8);chord(S('b11')-.05,(43,55,59,62),(74,79),.95)
# the nine steps again, slowly, under "you can't find anybody"; the tenth note only comes with "Ten."
for j,n in enumerate((60,62,64,65,67,69,71,72,74)):add(mu,S('b12')+j*.27,piano(n,1.8),.13)
f=E('b13')+.05;add(mu,f,piano(76,3),.24)
for n in(48,55,60,64):add(mu,f,pad(n,2.4),.05)
B(S('b14')-.02,S('r2')-.45,.8,136)
chord(S('r2')+.15,(48,55,60,64),(79,));chord(S('r3')+.1,(53,57,60,65),(77,81));chord(S('r4')+.15,(48,55,60,64),(79,84),1.05)
B(g,E('q1')+.05,1,128);B(S('q2')-.05,E('q2')-.1,1,128);B(S('q3')-.05,E('q3b')-.1,.9,112);B(S('z1')-.05,E('z1')+.1,1,140)
for j in range(6):add(mu,S('z2')+j*.33,pizz(48+(j%3)*4),.2)
for j,n in enumerate((60,62,64,65,67,69,71,72,74)):add(mu,E('c5')+.12+j*.085,pizz(n),.28)
finish()
