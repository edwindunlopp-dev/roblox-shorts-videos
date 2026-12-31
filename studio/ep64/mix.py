import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def scrape(d=.3):x=tt(d);n=R.normal(size=len(x));n=lp(n-lp(n,8),3);return n/abs(n).max()*np.sin(np.pi*x/d)
def stomp():x=tt(.5);return np.sin(2*np.pi*(75*np.exp(-x*9)+34)*x)*np.exp(-x*9)+.5*lp(R.normal(size=len(x)),40)*np.exp(-x*16)*3
def creak(d=.6):x=tt(d);return np.tanh(3*np.sin(2*np.pi*(120+60*x/d)*x+2*np.sin(2*np.pi*17*x)))*np.sin(np.pi*x/d)*.6
def beep():x=tt(.26);return np.sin(2*np.pi*980*x)*np.minimum(1,x*80)*np.minimum(1,(.26-x)*40)
def toot(d=.55):
    x=tt(d);f=310+190*np.minimum(1,x*6)+25*np.sin(2*np.pi*31*x);ph=np.cumsum(f)/SR;o=np.tanh(2.2*(np.sin(2*np.pi*ph)+.6*np.sin(4*np.pi*ph)+.35*np.sin(6*np.pi*ph)))+.25*R.normal(size=len(x));return lp(o,5)*np.minimum(1,x*20)*np.minimum(1,(d-x)*9)
def wind(d,k=110):x=tt(d);n=lp(R.normal(size=len(x)),k);n/=abs(n).max();return n*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def clicks(a,b,g=.2):
    t=a
    while t<b:add(fx,t,brush(),g);t+=.07+R.random()*.08
for i in('car','mov','elv','bri','a1','a2','a3','q1','q2','q3','q5','z1','sg','d3'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('c1','c2','hi','c3'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.6,1.8,S('a3')+.3,S('a3b')+.8,S('sg')+.7,S('z1')+.2):add(fx,t,bird(3000+R.random()*500),.05)
h=S('car')+.72;add(fx,h-.55,slide(900,260,.5),.1);add(fx,h,stomp(),.75);add(fx,h,boom(1.2),.32);[add(fx,h+.02+i*.03,ding(1500+i*230),.05) for i in range(6)];add(fx,h+.05,scrape(.3),.4)
add(fx,S('car2')-.1,engine(1.4,40),.16);[add(fx,S('car2')+i*.17,scrape(.08),.09) for i in range(8)]
for i in range(int((E('mov')-S('mov'))/.09)):add(fx,S('mov')+i*.09,tick(),.07)
add(fx,S('elv')+.75,ding(1175),.22);add(fx,S('elv')+1.0,scrape(.6),.12)
f=S('elv')+2.4;add(fx,f-.35,creak(.4),.3);add(fx,f,slide(900,120,.9),.16);add(fx,f+.6,boom(1.6),.9);add(fx,f+.62,stomp(),1)
clicks(S('elv2')-.4,E('elv2')+.2,.16);add(fx,E('elv2')-.1,pop(230),.3)
add(fx,S('cou')+.1,creak(.5),.14);add(fx,S('gn')+.9,pop(520),.2);add(fx,S('gn')+2.0,pop(620),.2);add(fx,E('gn2')+.1,tuba(34,.35),.25)
add(fx,S('ld')-.25,slide(300,520,.3),.1);add(fx,S('ld')-.02,pop(350),.4);add(fx,S('a1c')-.05,pop(600),.4);add(fx,S('a1c')+.55,ding(1568),.16);add(fx,S('a1c')+.6,ding(2093),.1)
add(fx,S('a2')+.62,pop(900),.35);add(fx,E('a2')+.03,toot(.5),.3);[add(fx,S('a2b')-.35+i*.23,pop(700+i%3*120),.15) for i in range(8)]
for i in range(4):add(fx,S('a3')+i*.36,stomp(),.24);add(fx,S('a3c')+i*.33,stomp(),.2)
add(fx,S('a3b')+.1,toot(.4),.14)
for i in range(3):add(fx,S('a3b')+.7+i*.5,ding(660),.08)
# night: crickets, clock
t=S('nt')-.3
while t<S('d3')-.4:add(fx,t,cricket(),.026);t+=1.15
t=S('b4')-.2
while t<S('sg')-.6:
    if not E('d8')-.3<t<S('b5')-.3:add(fx,t,cricket(),.026)
    t+=1.15
add(fx,E('b1')+.55,creak(.5),.2)
# the clock tower
h=S('d3')+2.75
for i in range(5):add(fx,S('d3')+.05+i*.52,beep(),.09);add(fx,S('d3')+.25+i*.52,stomp(),.2)
add(fx,h,boom(1.8),.6);add(fx,h,stomp(),.8);add(fx,h+.08,ding(196),.5);add(fx,h+.1,creak(.7),.25);add(fx,h+.5,ding(185),.22);add(fx,h+.35,crowdm(.5),.35)
add(fx,S('d4')+.15,whoosh(.4,20),.2);add(fx,S('d5')+.75,step(),.3);[add(fx,S('d5')+1.4+i*.16,step(),.25) for i in range(4)]
add(fx,S('d7')+1.7,wind(2.4,60),.14)
# the scoot
k=E('d8')-.18;add(fx,k+.42,stomp(),1);add(fx,k+.4,creak(.4),.25);add(fx,k+.45,slide(420,760,.28),.12);[add(fx,k+.1+i*.3,scrape(.07),.14) for i in range(4)]
add(fx,S('d9')+.15,pop(480),.2);add(fx,S('b6')+.8,tick(),.9)
# morning
f=S('hi');[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.12,toot(.7),.28)
for i in range(5):add(fx,S('q1')+1.45+i*.36,stomp(),.45)
add(fx,E('q1')+.0,toot(.3),.12)
add(fx,S('q2')+1.3,ding(392),.15)
for i in range(4):add(fx,S('q3')+i*.33,stomp(),.4);add(fx,S('q3')+.15+i*.33,creak(.25),.2)
add(fx,E('q3')+.03,boom(1.6),1.0);[add(fx,E('q3')+.05+i*.09,bonk(),.3) for i in range(5)]
h=S('q5')+1.5
for i in range(3):add(fx,S('q5')+.1+i*.5,beep(),.08);add(fx,S('q5')+.3+i*.45,stomp(),.2)
add(fx,h,boom(1.2),.8);add(fx,h+.05,ding(196),.35);add(fx,h+.35,ding(1319),.18);add(fx,h+.4,crowdm(.7),.35)
f=S('z1')+1.35;[add(fx,S('z1')+i*.33,step(),.3) for i in range(4)];add(fx,f,slide(500,1000,.35),.14);add(fx,f+.4,splash(1.0),1.1);add(fx,f+.4,boom(.7),.4);add(fx,f+.65,crowdm(.35),.4)
for a,b in((S('z1')-.1,E('d10')+1.2),):
    add(fx,a,wind(b-a,7),.035)
for i in range(3):add(fx,E('z1')+.2+i*.27,pop(900+i*90),.1)
add(fx,E('d10')+.2,pop(520),.3)
# ---------- music: a slow, heavy waltzy tune for Denise
TUN=((60,.5),(64,.5),(67,1),(65,.5),(64,.5),(62,1),(None,1),(59,.5),(62,.5),(67,1),(65,.5),(62,.5),(64,1),(None,1),(72,.5),(71,.5),(69,1),(67,.5),(65,.5),(64,.5),(67,.5),(62,.5),(59,.5),(60,1),(None,1))
TUN=tuple((n+12 if n else n,l) for n,l in TUN)
bounce(0,S('elv')+2.35,1,112,TUN);bounce(S('bri')-.05,S('gn')-.2,.9,112,TUN)
bounce(S('a1')-.05,S('ld')-.3,.9,112,TUN);bounce(S('a1b')-.05,S('a2')+.55,.9,112,TUN);bounce(S('a2b')-.3,E('c2')+.2,1,116,TUN)
q=[(53,57,60,72),(55,59,62,74),(57,60,64,76),(52,55,60,67)]
def night(a,b,g=1,k=0,st=2.4):
    t=a
    while t<b-1.0:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(c[3]),.13*g);add(mu,t+1.8,piano(c[3]-2 if k%2 else c[3]+3),.09*g)
        for n in c[:3]:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=st
night(S('gn')-.1,S('a1')-.3,.7);night(S('nt')-.3,S('b1')-.1,.8)
night(S('d2')-.1,S('d3')-.2,.7,2)
bounce(S('d3')-.05,S('d3')+2.6,.7,112,TUN)
night(S('d4')-.1,E('d7')+.7,1)
night(S('b4')-.1,S('d8')-.2,.7,2)
for j,n in enumerate((48,55,60,64,67,72)):add(mu,E('d8')+.95+j*.13,piano(n,2.6),.17)
night(S('d9')-.1,S('sg')-.2,1,0,2.0)
bounce(S('sg')-.05,S('q3')-.1,1,120,TUN);bounce(S('q4')+.2,S('z1')+1.3,1,120,TUN)
for i,n in enumerate((60,59,57,55)):add(mu,S('z1')+1.9+i*.3,pizz(n),.25)
bounce(E('d10')+.15,E('d10')+1.5,1,120,TUN)
finish()
