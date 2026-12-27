import os;H=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(H,'../town/sound.py')).read())
TU=((79,.5),(76,.5),(72,.5),(76,.5),(77,1),(74,1),(76,.5),(72,.5),(69,.5),(72,.5),(71,1),(None,1),(72,.5),(74,.5),(76,1),(81,.5),(79,.5),(76,1),(74,.5),(71,.5),(72,1),(None,1))
for i in ('couch','bridge','doc','dana','bev','first','dino','stache','move','mid','sign','new','pc','pb','glue','tire','reach'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.16)
for i in ('c1','c2','c3'):add(fx,S(i)-.02,crowdm(1.1),.45);add(fx,S(i),pop(420),.3)
for t in (.5,1.7,S('bridge')+.3,S('swim')+.2,S('move')+.5,S('move')+1.9,S('pb')+.4):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def clink(f=2600,d=.35):x=tt(d);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(16+8*k)) for k in(1,1.47,2.1,2.9))/3
def shing(g=1):return ding(2093)*.5+np.pad(ding(2637),(int(.06*SR),0))[:len(ding(2093))]*.5
add(fx,.1,shing(),.1)
add(fx,S('couch')+.2,shing(),.12);add(fx,E('couch2')+.02,bonk(),.25)
add(fx,S('bridge')+.35,shing(),.12)
add(fx,S('swim')-.3,splash(1.3),.45);add(fx,S('swim')+.35,splash(.7),.3)
add(fx,S('doc')+.2,shing(),.14);add(fx,S('doc2')+.1,slide(500,320,.35),.06);add(fx,S('knee')+.1,pop(300),.25);add(fx,E('knee')+.02,ding(660)[:20000]*np.linspace(1,0,20000),.08)
add(fx,S('dana')+1.95,pop(600),.35)
for i in range(4):add(fx,S('bev')+.2+i*.35,clink(2300+i*160),.07)
f=S('first');[add(fx,f+i*.09,ding(q),.14) for i,q in enumerate((784,988,1175,1568))];add(fx,f,crowdm(2.0),.5)
add(fx,S('all')+.1,clink(2700),.14);add(fx,S('all')+.3,clink(3100),.1);add(fx,S('all')+1.0,shing(),.1);add(fx,S('all')+1.85,shing(),.12)
add(fx,S('dino')+1.2,clink(1500),.25);add(fx,S('dino')+1.22,tick(),.5);add(fx,S('dino')+1.3,slide(420,260,.45),.08)
for i in range(8):add(fx,S('nine')-.1+i/4.2,tick(),.35)
add(fx,S('stache')+1.35,ding(1319),.28);add(fx,S('stache')+1.7,ding(1047),.28)
add(fx,S('st2')-.15,shing(),.16);add(fx,S('st3')+.75,bonk(),.3)
for i in range(7):add(fx,S('move')+.1+i*.39,step(),.28)
for i in range(6):add(fx,S('set')-.1+i*.3,tick(),.3)
# midnight
def creak(f=170,d=.5):x=tt(d);return np.sign(np.sin(2*np.pi*(f+60*np.sin(2*np.pi*2.2*x))*x))*np.sin(np.pi*x/d)*.4
for i in range(4):add(fx,S('mid')+.05+i*.3,step(),.22)
g=S('bottom')-.3;add(fx,g,clink(2500),.25);add(fx,g+.02,pop(520),.3)
C=E('bottom')+.75
for i in range(9):add(fx,E('bottom')-.1+i*.095,clink(1800+R.random()*900,.2),.05+.012*i)
add(fx,E('bottom')+.1,lp(creak(120,.6),4),.15);add(fx,C,slide(900,300,.4),.07)
for i in range(46):
    q=.3+R.random()**1.5*.75;n=int(.14*SR);x=np.arange(n)/SR
    add(fx,C+q,clink(1500+R.random()*2600,.4),.32*(1.2-q*.7));z=R.normal(size=n);add(fx,C+q,(z-lp(z,4))*np.exp(-x*38),.13)
add(fx,C+.38,boom(.9),.5)
for i in range(3):add(fx,C+1.05+i*.02,clink(2100),.05)
for k in range(12):add(fx,C+1.02+.95*(1-.8**k)/(1-.8**12),clink(1500+k*25,.1),.14)
for i in range(3):add(fx,S('robe')+.05+i*.42,step(),.22)
add(fx,S('floor')+1.7,lp(R.normal(size=9000),30)*np.exp(-tt(9000/SR)*20),1.0)
add(fx,S('floor')+.9,clink(2400),.06);add(fx,S('goes')+1.5,clink(2700),.05)
t=S('mid')-.2
while t<S('new')-.8:
    if not(C-.2<t<C+1.2 or S('son')+2<t<E('son') or S('sign')-.2<t<S('other')-.3 or E('other')<t<S('fam')+.9):add(fx,t,cricket(),.035)
    t+=1.45
add(fx,S('sign')+.05,tick(),.3)
FL=S('saw')+1.95;add(fx,FL,tick(),.7);add(fx,FL+.02,slide(480,240,.45),.1)
FF=E('other')+.85
for i in range(3):add(fx,E('other')+.3+i*.17,step(),.2)
[add(fx,FF+i*.1,ding(q),.2) for i,q in enumerate((1047,1319,1568,2093))]
f=S('new')+.1;add(fx,f,boom(1.3),.6);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.4),.5)
def boing():x=tt(.7);return np.sin(2*np.pi*(150+90*np.sin(2*np.pi*11*x)*np.exp(-x*4))*x)*np.exp(-x*5)
add(fx,S('pc')+1.08,boing(),.6);add(fx,S('pc')+1.1,bonk(),.3)
for i in range(4):add(fx,S('pb')+i*.36,step(),.25)
b=S('pb')+1.65;add(fx,b,shing(),.18);[add(fx,b+i*.1,ding(q),.12) for i,q in enumerate((1047,1319,1568))];add(fx,b+.1,crowdm(1.4),.2)
add(fx,S('pd')-.15,shing(),.12)
for i in range(3):add(fx,S('glue')+.2+i*.35,clink(1700+i*200),.1)
add(fx,S('one')+.05,shing(),.2)
F=S('tire')+1.85;add(fx,S('tire')+.1,slide(300,120,.8),.08);add(fx,F,tick(),.5);[add(fx,F+i*.08,ding(q),.16) for i,q in enumerate((784,1175,1568))];add(fx,F,crowdm(1.3),.55)
add(fx,S('reach')+.8,slide(300,520,.4),.08)
add(fx,S('poor')+.1,clink(2400),.12);add(fx,E('poor')+.15,clink(1800),.12)
# music
bounce(0,E('knee')+.05,1,124,TU);bounce(S('dana')-.05,S('dino')-.1,1,124,TU)
t=S('dino')
for j,(c) in enumerate(((57,60,64),(53,57,60),(55,59,62),(48,55,64))):
    for q in range(3):add(mu,t+j*1.55+q*.38,pizz(c[q]),.24)
bounce(S('want')-.05,S('mid')-.15,.9,130,TU)
t=S('mid')-.1;k=0
while t<S('bottom')-.45:add(mu,t,pizz(48+(k%4)*3),.24);k+=1;t+=.24
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
t=S('robe')+.1;k=0
while t<S('huh')-1.6:
    c,h=q[k%4]
    if not E('other')+.1<t<FF:
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.16)
        add(mu,t+1.2,piano(h),.13);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n-12,2.6),.035)
    k+=1;t+=2.4
for n in (48,55,60,64,67):add(mu,FF,pad(n,2.6),.05);add(mu,FF,piano(n+12),.07)
bounce(S('new')+.05,S('tire')-.1,1,126,TU);bounce(S('tire')+1.85,E('poor')+.2,1,126,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('poor')+.3+j*.09,pizz(n),.3)
add(mu,E('poor')+.75,tuba(36,.35),.4)
finish()
