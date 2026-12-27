import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def meow(f=620,d=.45):
    x=tt(d);g=f*(1+.45*np.sin(np.pi*(x/d)**.7)-.2*x/d);p=np.cumsum(g)/SR;return (np.sin(2*np.pi*p)+.5*np.sin(4*np.pi*p)+.3*np.sin(6*np.pi*p))*np.sin(np.pi*x/d)**.7*.5
def click():x=tt(.05);return (np.sin(2*np.pi*1300*x)+.6*lp(R.normal(size=len(x)),3))*np.exp(-x*110)
def fire(d):
    x=tt(d);o=lp(R.normal(size=len(x)),40)*.6
    for i in range(int(d*14)):
        j=int(R.random()*(len(x)-900));o[j:j+600]+=R.normal(size=600)*np.exp(-np.arange(600)/70)*(.2+R.random()*.5)
    return o*np.minimum(1,x*6)*np.minimum(1,(d-x)*6)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.5*x))*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def chatter(d=.45):
    o=np.zeros(int(d*SR));
    for i in range(int(d/.055)):j=int(i*.055*SR);q=tick();o[j:j+len(q)]+=q[:len(o)-j]
    return o
for i in ('cats','soup','film','pam','want','dad','ask','ice','rep','p1','p2','p3','end'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in ('c1','c2','c5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
add(fx,0,wind(5.6),.16)
add(fx,S('deg'),ding(1319),.1);add(fx,S('deg')+1.05,pop(300),.35)
add(fx,E('cats')+.02,meow(),.28);add(fx,S('cats2')-.2,pop(230),.4)
for i,f in enumerate((700,540,820)):add(fx,E('cats2')-.12+i*.09,meow(f,.3),.13)
for i in range(3):add(fx,S('soup')+.2+i*.22,ding((1047,1319,1568)[i]),.09)
for i in range(5):add(fx,S('soup2')+i*.17,splash(.16),.22)
add(fx,S('soup2')-.1,bonk(),.3)
add(fx,S('film')-.05,fire(E('film2')-S('film')+.2),.32)
add(fx,S('pam')+1.8,click(),.7);add(fx,S('pam')+1.82,slide(2600,5200,.5),.02)
add(fx,S('coat')-.3,pop(600),.4)
for t in (S('coat')+1.9,S('coat')+2.3,S('coat')+2.75):add(fx,t,whoosh(.16,8),.25)
add(fx,E('want')-.4,ding(1568),.1)
add(fx,E('hot')+.0,chatter(.3),.5);add(fx,E('dad')-.7,chatter(.4),.3)
add(fx,S('a3')-.1,wind(1.4),.3)
add(fx,S('ice')+.5,ding(2093),.12);[add(fx,S('ice')+1.2+i*.4,pop(900),.12) for i in range(3)]
add(fx,S('ice2')-.1,whoosh(.3,14),.4);add(fx,S('ice2')+.1,pop(240),.45)
for i in range(4):add(fx,S('rep')+.0+i*.3,step(),.35)
add(fx,S('rep')+1.2,slide(420,900,.28),.12);add(fx,S('rep')+2.0,clang(500)[:9000]*np.linspace(1,0,9000),.3)
add(fx,E('rep2')+.05,piano(36,1.6),.4);add(fx,E('rep2')+.05,piano(42,1.6),.25)
add(fx,E('rep3')+.0,heart(),.5)
for i in range(4):add(fx,S('night')-.25+i*.27,step(),.22)
add(fx,S('night')+1.02,whoosh(.3,8),.3)
add(fx,S('one')+.2,click(),.8)
for t in (E('one')-.05,E('nin')-.05,E('off')+.35,E('who')+.3,E('why')+.2,E('b2')+.2,E('b3')+.05):add(fx,t,cricket(),.05)
for i in range(16):add(fx,S('nin')+i*.042,click(),.4)
add(fx,S('off')+.73,pop(180),.6);add(fx,S('off')+.8,clang(420)[:20000]*np.linspace(1,0,20000),.25)
add(fx,S('b1')-.05,wind(1.9),.45);add(fx,S('b1')+.25,slide(300,60,1.1),.16)
add(fx,E('tag')+.06,ding(1175),.1);add(fx,E('tag')+1.1,wind(2.4),.3);add(fx,E('tag')+2.2,whoosh(.4,20),.3)
add(fx,S('b4')-.4,chatter(.35),.3);add(fx,S('put')+.4,whoosh(.45,20),.4)
f=S('fix')+1.25
for i in range(14):add(fx,S('fix')+.35+i*.064,tick(),.3)
add(fx,f,boom(1.3),.7);[add(fx,f+i*.08,ding(q),.2) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.0),.6);add(fx,f,whoosh(.6,9),.4)
for i,q in enumerate((640,760,560)):add(fx,S('p1')+.15+i*.55,meow(q,.32),.12)
for i in range(3):add(fx,S('p2')+.1+i*.2,ding((1047,1319,1568)[i]),.09)
add(fx,S('p2')+1.5,crowdm(1.4),.4)
d=E('p3')-S('p3')+.2;add(fx,S('p3')-.05,lp(R.normal(size=int(d*SR)),26)*(1+.6*np.sin(2*np.pi*13*tt(d)[:int(d*SR)]))*np.minimum(1,tt(d)[:int(d*SR)]*5),1.0);add(fx,S('p3')+1.3,crowdm(.7),.4)
add(fx,S('end')+1.6,slide(500,240,.6),.07);add(fx,E('cool')+.1,ding(1568),.08);add(fx,S('cold')-.1,pop(300),.3)
TU=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(71,.5),(74,.5),(77,1),(76,1),(None,1),(76,.5),(79,.5),(84,1),(81,.5),(79,.5),(77,1),(74,.5),(77,.5),(76,.5),(74,.5),(72,1),(None,1))
bounce(0,S('film')-.1,1,120,TU)
t=S('film')
while t<S('pam')-.5:
    for n in (53,57,60,64):add(mu,t,pad(n,2.4),.04)
    t+=2.0
bounce(S('pam')-.1,S('hot')-.15,1,120,TU);bounce(S('ask')-.1,S('rep2')-.4,1,124,TU)
t=S('night')-.2
while t<S('off')+.5:add(mu,t,pizz(45+(int((t-S('night'))/.3)%4)*3),.18);t+=.3
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
t=S('b1')-.2;k=0;GAP=[(S('b2')-.5,E('b2')+.5),(S('b4')-.8,E('b4')+.4)]
while t<S('fix')-1.6:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.16)
        add(mu,t+1.2,piano(h),.13);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n-12,2.6),.035)
    k+=1;t+=2.4
for n in (48,55,60,64,67):add(mu,E('tag')+1.16,pad(n,2.6),.05);add(mu,S('put')+.45,piano(n+12),.07)
bounce(f+.1,S('p3')-.1,1,124,TU);bounce(S('p3')-.05,E('cool')+.1,1,124,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c5')+.25+j*.09,pizz(n),.3)
add(mu,E('c5')+.7,tuba(36,.35),.4)
finish()
