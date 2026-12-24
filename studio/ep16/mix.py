import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def knock(g=1):x=tt(.16);return (np.sin(2*np.pi*(310*np.exp(-x*20)+150)*x)*np.exp(-x*32)+.6*clang(1500)[:len(x)]*np.exp(-x*30)+.5*lp(R.normal(size=len(x)),4)*np.exp(-x*70))*g
def squeak():return slide(620,1250,.5)*.7+slide(900,1700,.5)*.2
for i in ('race','film','butl','wed','bea','try','sand','run','night','wint','slow','all','rec','not','piec','door','end'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('ad1','ad2','ad3'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for t in (.7,1.9,4.6,13.0,18.9,20.4,86.6,88.0):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
for i in range(4):add(fx,S('race2')-.1+i*.33,tick(),.22)
add(fx,S('film')+1.0,bonk(),.45);add(fx,S('film')+1.05,crowdm(1.0),.5)
add(fx,S('butl')+.05,clang(520),.2);add(fx,S('butl')+1.3,ding(2093),.08)
add(fx,E('dad1')+.35,cricket(),.09);add(fx,S('bea')+1.95,ding(1568),.1);add(fx,S('one')-.05,pop(520),.35)
add(fx,S('try')+.1,slide(300,620,1.2),.05);add(fx,S('tabl')-.1,whoosh(.4,8),.4)
for i in range(6):add(fx,S('tabl')+.1+i*.14,step(),.3)
add(fx,S('sand')+1.5,pop(330),.35)
for i in range(4):add(fx,S('nego')-.1+i*.62,slide(560,860,.31),.07);add(fx,S('nego')+.21+i*.62,slide(860,560,.31),.07)
for i in range(24):
    if S('run')+i*.19<E('ocean'):add(fx,S('run')+i*.19,step(),.35)
add(fx,S('move')-.1,slide(300,900,.45),.1);add(fx,S('ocean')+.45,pop(260),.35)
for i in range(6):add(fx,S('night')-.1+i*.898,knock(),.28)
n0=S('nail')-.06
for h,g in((.45,.6),(1.05,.7),(1.65,.9)):add(fx,n0+h,knock(),g)
add(fx,E('nail')+.2,ding(1568),.12);add(fx,S('pull')+.12,squeak(),.12);add(fx,S('pull')+.9,pop(420),.4)
for t in (39.4,42.2,49.2,51.0,61.9,65.6,68.9,70.5):add(fx,t,cricket(),.05)
for i in range(3):add(fx,S('slow')-.1+i*(.5+i*.2),knock(),.25-.05*i)
x=tt(3.6);wind=lp(R.normal(size=len(x)),60);wind=wind/abs(wind).max()*np.sin(np.pi*x/3.6);add(fx,S('wint')-.3,wind,.12);add(fx,S('slow')-.4,wind,.1)
add(fx,S('isit')-.22,tick(),.6)
h=S('ham')+1.25
add(fx,h,knock(),1.3);add(fx,h,boom(1.3),.6);[add(fx,h+.05+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('ham')+2.2,ding(2349),.2);add(fx,S('ham')+2.2,crowdm(.8),.6)
add(fx,S('mom')+.75,slide(520,240,.5),.07);add(fx,S('rec')+.05,boom(.8),.3);add(fx,S('rec')+.05,crowdm(2.4),.5);add(fx,S('rec')+.1,ding(1568),.15)
add(fx,S('not')-.05,clang(420),.2);add(fx,S('not')+.75,ding(2093),.08)
p=S('piec')-.1+1.35;add(fx,p,pop(300),.6);[add(fx,p+.05+i*.07,ding(q),.14) for i,q in enumerate((1047,1319,1568))]
add(fx,S('gar')+.62,bonk(),.25)
P0=((67,.5),(72,.5),(76,.5),(72,.5),(74,1),(None,.5),(71,.5),(74,.5),(77,.5),(74,.5),(71,.5),(72,1),(None,1),(76,.5),(77,.5),(79,1),(76,.5),(72,.5),(77,1),(74,.5),(71,.5),(74,1),(72,1),(None,1))
bounce(0,S('dad1')-.25,1,122,P0);bounce(S('bea')-.1,E('ad3')-.05,1,130,P0)
# night: the same tune on piano, slow, and it never lands on its last note until the nail goes in
q=[((57,60,64),76),((53,57,60),72),((48,55,60),79),((55,59,62),74)];t=S('walt')-.1;k=0
while t<S('stay')-1.0:
    if not(S('nail')-.2<t<S('why')-.3 or S('isit')-1.1<t<S('hear')-.3):
        c,hi=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.31,piano(n),.14)
        add(mu,t+1.2,piano(hi),.12);add(mu,t+1.85,piano(hi+(3 if k%2 else -2)),.085)
        for n in c:add(mu,t,pad(n-12,2.6),.035)
    k+=1;t+=2.45
for n in (53,57,60,64):add(mu,S('stay')+.1,pad(n,3.0),.045)
for j,n in enumerate((72,76,79,83)):add(mu,E('stay')+.05+j*.33,piano(n),.13)
for n in (48,55,60,64,67):add(mu,h,pad(n,1.6),.05)
add(mu,h+.02,piano(84),.2)
bounce(S('dad2')+.75,S('piec')-.2,1,132,P0)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,S('piec')+j*.22,piano(n),.14)
for n in (48,55,60,64):add(mu,S('piec')+1.2,pad(n,2.6),.05)
bounce(S('gar')+.65,T-.12,1,126,P0)
finish()
