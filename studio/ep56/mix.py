import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def bite():x=tt(.16);return (lambda n:n-lp(n,4))(R.normal(size=len(x)))*np.exp(-x*22)*(.5+.5*np.sign(np.sin(2*np.pi*38*x)))
def click():a=tick();z=np.zeros(int(.16*SR));z[:len(a)]+=a;i=int(.07*SR);z[i:i+len(a)]+=a*.8;return z+lp(R.normal(size=len(z)),3)*np.exp(-tt(.16)*40)[:len(z)]*.5
def siren(d):x=tt(d);f=620+240*np.sin(2*np.pi*1.4*x);return np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f)/SR))*np.minimum(1,x*4)*np.minimum(1,(d-x)*5)
def crackle(d):x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();o=n*.4;[add(o,R.random()*(d-.1),lp(R.normal(size=900),2)*np.exp(-np.arange(900)/130),.25) for _ in range(int(d*14))];return o*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def giggle():return np.concatenate([np.concatenate([slide(620+k*25,820+k*25,.1),np.zeros(int(.05*SR))]) for k in range(4)])
def gasp(d=.5):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,12))*np.sin(np.pi*x/d)**2
for i in('p1','p2','p3','n1','a1','a2','a3','a3b','t0','s1','q1','q2','q3','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.15)
for i in('c1','c2','c3','c4'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.7,1.8,S('n1')+.6,S('a2b')+.3,S('t0')+.5,S('q1')+.4,S('q3')-.4):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,S('p1b')-.05,slide(300,190,1.4),.08)
for j in range(5):add(fx,S('p1b')+.1+j*.25,step(),.18)
add(fx,E('p1b')-.1,ding(1568),.12)
add(fx,S('p2'),crackle(E('p2b')-S('p2')+.3),.5);add(fx,S('p2')+1.1,siren(1.25),.09);add(fx,S('p2')+2.3,lp(R.normal(size=int(.35*SR)),3)*np.exp(-tt(.35)*7),.12);add(fx,S('p2b')+.75,siren(.45),.06);add(fx,E('p2b')+.02,bonk(),.35)
add(fx,E('p3')-.5,giggle(),.12);add(fx,S('p3b')+.75,pop(260),.4)
f0=S('n1')+1.72;add(fx,f0,ding(1319),.12);add(fx,f0,whoosh(.5,14),.2)
for j in range(6):add(fx,S('n3')+1.1+j*.22,step(),.22)
add(fx,S('a1')+.06,pop(500),.5);add(fx,S('a1')+.12,bonk(),.25)
for j in range(4):add(fx,S('a1')+.75+j*.24,step(),.22)
add(fx,E('a1b')-.05,bonk(),.3)
for a,b in((S('a2')-.05,E('a2')+.2),(S('a2b')-.05,E('a2b')+.2)):
    t=a
    while t<b:add(fx,t,step(),.3);add(fx,t+.05,step(),.16);t+=.35
add(fx,S('a2b'),splash(1.0),.22);add(fx,S('a2b')+1.0,ding(1047),.12);add(fx,S('a2b')+1.15,ding(1319),.1)
for t in(S('a2c')-.05,S('a2c')+1.05):add(fx,t,click(),.8);add(fx,t+.02,slide(900,2400,.3),.02)
add(fx,S('a3b')-.1,lp(R.normal(size=int(1.2*SR)),30)*np.hanning(int(1.2*SR)),2.0);[add(fx,S('a3b')+.95+i*.08,ding(q),.08) for i,q in enumerate((1047,1319,1568))]
add(fx,E('d1')+.08+.0,pop(700),.6);[add(fx,E('d1')+.12+i*.14,ding(2093+(i%2)*260),.09) for i in range(4)]
add(fx,S('t0')+.55,whoosh(.2,10),.25);add(fx,S('t0')+1.3,whoosh(.2,10),.25);add(fx,S('t0')+1.5,pop(330),.3)
for t in(S('t1')+.2,S('t2')+.5,S('t4')+.4,S('t4')+1.6,S('b1')+.8,S('b4')+.6,S('b6')-.3,S('g1')+.3,S('r1')-.5,E('r2')+.6,S('z1')+.3,S('z2')+.3,E('z3')+.2):add(fx,t,cricket(),.05)
add(fx,S('b2')+.75,bite(),.35)
for j in range(5):add(fx,E('b7b')+.05+j*.11,ding(2093+(j%2)*260),.05)
add(fx,S('g3')-.6,whoosh(1.5,16),.4)
for j in range(4):add(fx,S('g6')-.25+j*.13,step(),.25)
for j in range(3):add(fx,S('g7')+.45+j*.28,pop(380+j*50),.3)
g=S('r1')+.5;add(fx,g-.02,step(),.9);add(fx,g+.12,gasp(),.5);add(fx,g+.1,crowdm(.7),.12)
for j in range(6):add(fx,S('r2')-.72+j*.3,step(),.3)
g=S('s1')+.75;add(fx,g,boom(1.0),.45);add(fx,g+.05,crowdm(1.4),.6);[add(fx,g+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('q1')+1.5,bite(),.5);add(fx,E('q1')-.05,tuba(36,.35),.25)
for j in range(3):add(fx,S('q2')+.92+j*.28,pop(300+j*70),.6)
add(fx,S('q3')+1.3,ding(1175),.12);add(fx,E('q3')-.1,tuba(36,.35),.25)
for j in range(6):add(fx,S('z1')+.05+j*.27,step(),.2)
for j in range(3):add(fx,S('z3')-.3+j*.13,step(),.25)
t=S('c4')-.45
for j in range(9):add(fx,t+j*.06,step(),.3)
add(fx,S('c4')+.85,crowdm(1.2),.45)
# music: a patient little march, always one step behind
TU=((72,.5),(72,.5),(76,1),(74,.5),(74,.5),(77,1),(76,.5),(79,.5),(76,.5),(72,.5),(74,1),(None,1),(72,.5),(72,.5),(76,1),(79,.5),(81,.5),(79,1),(77,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
B=lambda a,b,v=.95,q=116:bounce(a,b,v,q,TU)
B(0,E('p1')+.1);B(S('p1b')-.05,E('p2')+.3);B(S('p3')-.1,E('p3')+.2);B(S('c2')-.05,f0-.15)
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
WZ=(((48,55,64),76),((53,57,60),77),((55,59,62),79),((48,55,64),72))
slow(f0,E('n3')+.4,.95,WZ)
B(S('a1')-.05,E('a1b')-.1);B(S('a2')-.05,E('a2c')+.1,1,126);B(S('a3')-.05,E('a3')+.05,.8);B(S('a3b')-.05,S('w2')-.15,.85);B(S('t0')-.1,E('t0')-.05,.85,108)
slow(S('t1')-.05,E('t3')+.3,.9);chord(S('t4')-.05,(45,52,57),(76,),.8)
# silence around "Annie?"
chord(S('b2')-.1,(48,55,60,64),(76,79));slow(S('b3')+.4,S('b5')-.4,.85,WZ);chord(S('b5')-.05,(45,52,57,60),(76,),.95);chord(S('b6')+.1,(41,53,57,60),(72,77))
chord(S('b7')+.1,(48,55,64),(79,),.6);chord(S('g2')-.05,(45,52,57,60),(),.8)
chord(S('g3')-.55,(41,53,57,60),(72,77,81),1.1);slow(S('g4')-.1,E('g7')+.1,1,WZ)
chord(S('r2')-.75,(48,55,60),(76,));chord(S('r2')+.6,(53,57,60,65),(77,81));chord(E('r2')+.25,(48,55,60,64),(79,84),.9)
B(S('s1')+.72,E('q1b' if 'q1b' in Lm else 'q1')-.05,1,122);B(S('q2')-.1,E('q2')+.1,1,122);B(S('q3')-.1,E('q3')-.05,1,122)
slow(S('z1')-.1,E('z2')+.3,.95,WZ)
B(S('c4')-.02,E('c4')+.75,1.1,132)
for j,n in enumerate((67,72,76)):add(mu,E('c4')+.8+j*.1,pizz(n),.3)
add(mu,E('c4')+1.12,tuba(36,.35),.4)
finish()
