import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def gasp(d=.5):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,12))*np.sin(np.pi*x/d)**2
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,5))*np.sin(np.pi*x/d)*(.45+.55*np.abs(np.sin(2*np.pi*9*x)))
def water(d):x=tt(d);n=lp(R.normal(size=len(x)),22);n/=abs(n).max();return n*(.55+.45*np.sin(2*np.pi*.8*x))*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def squeak(f=1500):x=tt(.16);return np.sin(2*np.pi*(f+500*np.sin(np.pi*x/.16))*x)*np.sin(np.pi*x/.16)
def cuffs():
    o=np.zeros(int(.6*SR))
    for j in range(5):q=tick();i=int(j*.045*SR);o[i:i+len(q)]+=q
    c=clang(1900)[:int(.35*SR)]*np.linspace(1,0,int(.35*SR));i=int(.22*SR);o[i:i+len(c)]+=c*.7;return o
for i in('p1','p2','p3','n1','d1','a1','a2','a3','s1','q1','q2','q3','w1','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c5'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.6,1.7,S('n1')+.8,S('n2')+.6,S('a1')+.6,S('s2')+.5,S('w1')+.4,S('w2')+.5,S('z1')+.8):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,S('p1b')+.02,slide(300,420,.5),.05);add(fx,S('p1b')+.55,ding(1319),.14)
for j in range(4):add(fx,S('p2')+.1+j*.33,engine(.25,38),.12)
add(fx,E('p2')+.02,ding(1760),.1)
add(fx,S('p3')-.1,water(E('p3')-S('p3')+.2),.12);add(fx,S('p3')+1.6,gasp(),.5)
add(fx,S('p3b')-.12,clang(330),.3);add(fx,S('p3b')-.12,boom(.5),.2);add(fx,E('p3b')+.06,squeak(),.14)
for t in(S('n2')+.1,S('n2')+.5,S('n2')+.9):add(fx,t,whoosh(.18,9),.07)
for j in range(5):add(fx,S('d2')+.1+j*.39,step(),.28)
add(fx,S('a1')+.3,pop(520),.25);add(fx,S('a1b')-.1,slide(300,760,.7),.09);add(fx,E('a1b')-.05,tuba(36,.35),.25)
add(fx,S('a2')-.36,tick(),.6);add(fx,S('a2')-.34,slide(420,160,.35),.05)
add(fx,S('c2')-.14,tick(),.7);add(fx,S('c2')-.12,pop(700),.4)
add(fx,E('a2b')+.02,bonk(),.3)
add(fx,S('a3')+1.65,cuffs(),.35);add(fx,S('a3b')-.2,cuffs(),.4);add(fx,E('a3b')+.05,squeak(1300),.2)
t=S('t0')-.2
while t<E('b13')+.5:
    if not(S('b5')-.4<t<E('b8')):add(fx,t,cricket(),.04)
    t+=1.15
for j in range(6):add(fx,S('t0')-.25+j*.48,step(),.2)
for t in(S('b5'),S('b5')+1.1,S('b7')+.7):add(fx,t,bird(2700),.03);add(fx,t,rustle(.7),.05)
for j in range(4):add(fx,S('b7')-.15+j*.31,step(),.22)
for j in range(3):add(fx,S('b8')+.25+j*.6,whoosh(.4,7),.06)
add(fx,S('b11')-.1,rustle(.4),.1);add(fx,S('b11b')+1.0,slide(330,240,.3),.05)
for j in range(4):add(fx,E('b13')+.15+j*.4,step(),.2)
g=S('s1')+.95;add(fx,S('s1')-.05,whoosh(.8,7),.12);add(fx,g,boom(.9),.35);add(fx,g+.03,crowdm(1.0),.5);[add(fx,g+i*.08,ding(q),.15) for i,q in enumerate((784,988,1175,1568))]
for j in range(4):add(fx,S('s2')+.1+j*.42,step(),.22)
add(fx,E('s2')-.25,clang(700),.12)
add(fx,E('q1')-.05,tuba(36,.35),.25);add(fx,E('q2')+.0,ding(1568),.1);add(fx,S('q2')+2.3,ding(1175),.08)
add(fx,S('q3')-.1,water(E('q3')-S('q3')+.2),.12);add(fx,S('q3')+1.4,splash(.7),.2);add(fx,E('q3')+.08,squeak(1500),.16)
add(fx,S('w2')+.7,pop(500),.25);add(fx,S('z2')+1.0,squeak(900),.08)
for j in range(4):add(fx,E('z2')+.25+j*.14,rustle(.13),.22)
# music: two voices that walk side by side; the tune is mostly pairs
TU=((67,.5),(67,.5),(72,1),(71,.5),(71,.5),(67,1),(69,.5),(69,.5),(74,1),(72,1),(None,1),(76,.5),(76,.5),(74,1),(72,.5),(72,.5),(69,1),(67,.5),(71,.5),(72,1),(None,1))
B=lambda a,b,v=.95,q=118:bounce(a,b,v,q,TU)
B(0,E('p1')+.05);B(S('p2')-.1,E('p3')-1.0);B(S('n1')-.05,E('n2')+.1);slowq=None
B(S('d1')-.05,E('d2')+.1,.85,108);B(S('a1')-.05,E('a1b')-.1);B(S('a3')-.05,E('a3b')-.35,1,126)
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
chord(S('n3')-.05,(53,57,60),(76,72),.7)
slow(S('t0')-.2,E('t1')+.2,.8);chord(S('b4')-.3,(45,52,57),(76,),.8)
slow(S('b5')-.25,S('b6')-.2,1,(((48,55,64),76),((53,57,60),77)))
chord(S('b7')-.1,(45,52,57,60),(72,),.95);chord(S('b8')-.05,(41,53,57),(69,72),.9)
chord(S('b9')-.05,(43,55,59),(74,),.7);chord(S('b10')+.7,(45,52,57,60),(76,),.75)
# silence, then the town tune comes back very slowly when she takes his hand
f=S('b11')+.0
for j,(n,d) in enumerate(((67,0),(67,.5),(72,1.0),(71,2.0),(71,2.5),(67,3.0))):add(mu,f+d,piano(n,2.4),.17)
for n in(48,55,60):add(mu,f,pad(n,2.4),.05)
for n in(43,55,59):add(mu,f+2,pad(n,2.4),.05)
chord(S('b12')-.1,(53,57,60,65),(69,),.85);chord(S('b13')+.0,(48,55,60,64),(72,76,79),1.1)
B(g,E('s2')+.05,1,122);B(S('q1')-.05,E('q1')-.1,1,122);B(S('q2')-.05,E('q2')-.6,.85,108);B(S('q3')-.05,E('q3')-.05,1,122)
slow(S('w1')-.1,E('w1')+.2,1.1,(((48,55,64),79),((53,57,65),81)));B(S('w2')-.05,E('w2')+.05,.9,126)
B(S('z1')-.05,E('z1')+.1,1,126);add(mu,S('z2')-.05,pizz(60),.25);add(mu,S('z2')+.45,pizz(64),.25)
for j,n in enumerate((67,67,72,71,71,67,72)):add(mu,E('c5')+.12+j*.12,pizz(n),.28)
add(mu,E('c5')+1.0,tuba(36,.35),.35)
finish()
