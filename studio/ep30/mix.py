import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def cry(d=.75,f=470):
    x=tt(d);p=f*(1+.22*np.sin(np.pi*np.minimum(1,x/d*1.15))+.018*np.sin(2*np.pi*8*x));ph=2*np.pi*np.cumsum(p)/SR
    o=sum(np.sin(k*ph)*(np.exp(-((k*f-1150)/520)**2)+.5*np.exp(-((k*f-3000)/700)**2)+.25/k) for k in range(1,9));return np.tanh(o*1.2)*np.minimum(1,x*22)*np.minimum(1,(d-x)*9)
def snore(d=.9):x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();return n*(.55+.45*np.sign(np.sin(2*np.pi*34*x)))*np.sin(np.pi*x/d)
def tock(f=1500):x=tt(.06);return np.sin(2*np.pi*f*x)*np.exp(-x*90)+.5*np.sin(2*np.pi*f*.42*x)*np.exp(-x*60)
def cash(t,g=.2):
    for i,q in enumerate((784,988,1175,1568,1976)):add(fx,t+i*.07,ding(q),g)
for i in ('wed','pln','sun','im','born','baby','alarm','traf','tur','night','fri','nine','sign','sun2','bride','fly','slept'):add(fx,max(0,S(i)-.18),whoosh(.24,12),.16)
for i in ('ye1','ye2','ye3','yl'):add(fx,S(i)-.02,crowdm(1.1),.5);add(fx,S(i),pop(420),.35)
for i in range(22):add(fx,.05+i*.08,step(),.22)
for t in (1.0,3.6,5.9,15.6,17,30,33,89.5,93.5):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
add(fx,S('wed')+.1,ding(1047),.14);add(fx,S('wed')+.45,ding(1319),.12);add(fx,S('meet')+.95,pop(300),.4)
add(fx,S('pln')-.1,engine(2.0,88),.3);add(fx,S('pln')+.5,whoosh(1.5,30),.4);add(fx,S('on')-.05,ding(880),.16);add(fx,S('on')+.2,ding(698),.13)
for i in range(9):add(fx,S('sun')+i*.42,cricket(),.05)
for i in range(6):add(fx,S('sun')+.2+i*.32,step(),.25)
add(fx,S('let'),pop(260),.45);add(fx,S('im')+1.7,pop(500),.35);add(fx,S('born')+1.35,ding(1568),.2);add(fx,S('born')+1.45,ding(1976),.16)
add(fx,S('alarm')-.12,ring()[:int(.5*SR)],.3);add(fx,S('alarm')+.32,bonk(),.35)
add(fx,E('alarm')+.12,slide(200,150,.4),.12);add(fx,S('work')-.02,pop(700),.5);add(fx,S('ye2'),bonk(),.3)
add(fx,S('traf')-.1,engine(2.1,52),.22);add(fx,S('none')-.3,engine(2.6,40),.12);add(fx,S('none')-.35,whoosh(2.4,40),.3)
for i in range(4):add(fx,S('none')+.0+i*.63,step(),.25)
for i in range(3):add(fx,S('tur')+i*.42,step(),.45)
add(fx,E('tur')+.2,slide(320,420,.25),.12)
for i in range(3):add(fx,E('tur')+.3+i*.16,tock(),.35)
add(fx,S('here')-.14,zap(),.18);add(fx,S('here')-.1,engine(1.6,120),.35);add(fx,S('here')-.1,whoosh(1.6,8),.5);add(fx,S('ye3')-.12,slide(1500,500,.3),.1)
for i in range(5):add(fx,S('night')-.2+i*.45,cricket(),.05)
for i in range(4):add(fx,S('night')+.0+i*.52,step(),.25)
# the big clock: it ticks until "You."
t=S('dad')-.1;i=0
while t<S('you')-1.0:
    add(fx,t,tock(1300 if i%2 else 1000),.3);t+=.5;i+=1
for i in range(8):add(fx,S('dad')+.85+i*.17,clang(300)[:5000]*np.linspace(1,0,5000),.1)
add(fx,S('early')-.15,ding(1319),.07)
add(fx,S('miss')-.45,bonk(),.6);add(fx,S('miss')-.45,boom(.7),.35)
for i in range(6):add(fx,S('miss')-.4+i*.12,step(),.5)
add(fx,S('miss')+1.1,clang(1250),.22);add(fx,S('miss')+1.28,clang(1500)[:16000]*np.linspace(1,0,16000),.1)
for a in (0,.5,.85):add(fx,S('made')-.2+a,pop(300),.3)
for i in range(34):add(fx,S('yrs')-.1+2.1*(i/34),tock(1100+i*18),.2)
add(fx,S('expl')-.05,ding(1175),.1);add(fx,S('rest')+.1,ding(1568),.05)
add(fx,S('fri')-.25,crowdm(1.7),.5);add(fx,S('fri')+1.18,slide(420,160,.5),.14)
for i in range(3):add(fx,S('fri')+1.4+i*.2,tock(),.2)
add(fx,S('first')+.75,crowdm(.9),.45);add(fx,S('first')+.78,bonk(),.4)
for i in range(9):add(fx,S('nine')-.12+i*.27,tock(1200),.28);add(fx,S('nine')-.12+i*.27,brush(),.2)
c=E('nine')
add(fx,c+.28,cry(.6,480),.13);add(fx,c+1.0,cry(.5,500),.15);add(fx,c+1.32,bonk(),.15);add(fx,c+1.55,cry(.65,470),.22)
for i in range(16):add(fx,S('sign')-.05+i*.075,tock(1500-i*40),.22)
f=S('sign')+1.2
add(fx,f,boom(1.3),.6);cash(f);add(fx,f+.1,crowdm(1.0),.55)
add(fx,S('sun2')+.2,crowdm(1.4),.35);add(fx,S('sun2')+1.65,pop(500),.35)
for i in range(7):add(fx,S('bride')+i*.14,step(),.35)
add(fx,S('bride')+1.5,crowdm(.9),.35);cash(S('bride')+1.5,.1)
add(fx,S('fly')-.1,engine(1.5,88),.2);add(fx,S('fly')-.1,whoosh(1.5,30),.3);add(fx,S('fly')+1.35,ding(880),.12);add(fx,S('fly')+1.95,pop(420),.35)
add(fx,S('slept')+.1,snore(),.5);add(fx,S('slept')+1.7,snore(),.45);add(fx,S('slept')+.95,cry(.6,480),.08);add(fx,S('slept')+2.35,cry(.5,500),.07)
for i in range(6):add(fx,S('got')-.05+i*.13,step(),.45)
add(fx,S('got')+.25,bonk(),.35);cash(S('yl')+.05,.14);add(fx,S('fin')-.1,ding(1568),.14)
tune=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(71,.5),(74,.5),(77,1),(76,.5),(74,.5),(72,1),(79,.5),(79,.5),(81,1),(79,.5),(76,.5),(77,1),(74,.5),(76,.5),(72,1),(None,1))
bounce(0,S('sun')-.12,1,134,tune);bounce(S('im')-.1,S('alarm')-.2,1,134,tune)
for j,n in enumerate((72,71,69,67,65,64,62,60)):add(mu,S('alarm')-.05+j*.2,pizz(n-12),.16)
bounce(S('ye2'),S('none')-.4,1,134,tune);bounce(S('tur')-.1,E('tur')+.1,.8,100,tune);bounce(S('here')-.12,E('ye3')+.15,1,176,tune)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def soft(a,b,g=1,k=0):
    t=a
    while t<b-.4:
        c_,h=q[k%4]
        for j,n in enumerate(c_):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(h),.13*g);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09*g)
        for n in c_:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=2.4
soft(S('night')-.3,S('what')-.6,.85)
soft(S('stop')-.2,S('fri')-1.0,1,1)          # silence around "You."
bounce(S('fri')-.3,S('fri')+1.15,.8,134,tune)
soft(S('late')-.45,S('sign')-.6,1.1,2)
bounce(f,S('slept')-.25,1,134,tune)
for j,n in enumerate((64,60,57,60)):add(mu,S('slept')+j*.6,piano(n+12,1.4),.12)
bounce(S('yl')-.02,E('fin')+.05,1,134,tune)
for j,n in enumerate((60,64,67,72)):add(mu,E('fin')+.3+j*.09,pizz(n),.3)
add(mu,E('fin')+.75,tuba(36,.35),.4)
finish()
