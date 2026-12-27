import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def gull(f=1500):x=tt(.42);return np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*(x/.42)**.6)))/SR)*np.sin(np.pi*x/.42)*(.7+.3*np.sin(2*np.pi*38*x))
def wave(d):x=tt(d);n=lp(R.normal(size=len(x)),10);n/=abs(n).max();return n*(.35+.65*np.sin(np.pi*x/2.6)**2)*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.6*x))*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def rain(d):x=tt(d);n=R.normal(size=len(x));n=lp(n-lp(n,6),2);n/=abs(n).max();return n*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
for i in ('house','seat','beach','wanda','map','gps','turn','umb','night','ocean','pull','sign','p1','p2','p3','late','drive'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('c1','c2'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.6,22.4,24.8):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
add(fx,S('house')+.05,slide(220,340,.4),.1);[add(fx,S('house')+.4+i*.33,step(),.3) for i in range(3)];add(fx,S('house')+1.6,pop(260),.3)
for i in range(4):add(fx,S('house2')+.1+i*.27,clang(2300)[:4000]*np.linspace(1,0,4000),.06)
add(fx,S('seat')-.1,engine(3.4,64),.16);add(fx,S('seat')+1.0,bonk(),.3);[add(fx,S('seat2')+.65+i*.22,ding(f),.12) for i,f in enumerate((988,784))]
add(fx,S('beach'),crowdm(1.7),.18);add(fx,S('beach')+.5,gull(),.16);add(fx,S('beach2')+.35,engine(1.3,40),.3)
for q,f in((0,330),(.28,330)):add(fx,S('beach2')+.95+q,np.sign(np.sin(2*np.pi*f*tt(.18)))*.5*np.minimum(1,(.18-tt(.18))*40),.16)
for i in range(5):add(fx,S('beach3')+i*.3,clang(500)[:3000]*np.linspace(1,0,3000),.14)
add(fx,S('beach3')+.7,gull(1700),.18);add(fx,S('wanda'),ding(1568),.14);add(fx,S('found')+.5,pop(240),.3)
for i in range(11):add(fx,S('since')+i*.17,step(),.16)
add(fx,S('map')+.05,brush(),.5);add(fx,S('map')+.2,brush(),.4);add(fx,S('map2')-.25,whoosh(.2,8),.2);add(fx,S('map2')+.25,bonk(),.4)
add(fx,S('gps')+.9,pop(620),.3);[add(fx,S('arr')-.3+i*.1,ding(f)[:9000]*np.linspace(1,0,9000),.16) for i,f in enumerate((1319,1760))];add(fx,S('gps2')+.75,pop(230),.4)
add(fx,S('turn')+.1,bonk(),.3);add(fx,E('turn'),ding(1976),.13);[add(fx,S('claim')+i*.16,step(),.3) for i in range(4)];add(fx,S('claim')+.7,ding(1568),.15)
add(fx,S('umb')-.25,rain(2.0),.5);[add(fx,S('umb')-.1+i*.5,splash(.3),.12) for i in range(4)];[add(fx,S('thu')-.2+i*.28,pop(900+(i%3)*140),.12) for i in range(6)];add(fx,S('thu')-.3,bonk(),.35)
for t in (42.3,43.6,46,49.3,51.6,55.7,57.9,66.2,68.5,74.6,79.0,81.0,82.9,85.0):add(fx,t,cricket(),.05)
[add(fx,S('gin')+1.9+i*.4,brush(),.14) for i in range(3)]
add(fx,S('ocean')-.1,engine(3.5,50),.22);add(fx,S('ocean')+2.15,slide(900,620,.7),.09)
[add(fx,E('built')+.4+i*.33,clang(420)[:12000]*np.linspace(1,0,12000),.4) for i in range(2)];[add(fx,E('built')+.4+i*.33,bonk(),.4) for i in range(2)]
for i in range(5):add(fx,S('pull')+.1+i*.52,engine(.7,44+i*4),.22);add(fx,S('pull')+.7+i*.52,pop(320+i*70),.32)
add(fx,S('pull')+1.2,crowdm(1.7),.2);add(fx,S('glove')+.65,clang(700)[:6000]*np.linspace(1,0,6000),.2);add(fx,S('glove')+1.0,brush(),.4);add(fx,E('glove')+.15,ding(1175),.14)
add(fx,S('liked')+1.2,crowdm(1.8),.14)
f=S('sign')-.05;add(fx,f,boom(1.4),.7);[add(fx,f+i*.08,ding(q),.2) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.0),.6)
add(fx,S('p1')+.05,slide(220,340,.35),.1);add(fx,S('p1')+1.0,pop(260),.35);add(fx,S('p1')+1.75,bonk(),.3)
add(fx,S('p2')-.1,engine(4.2,64),.16);add(fx,S('p2b')+.25,pop(300),.35);add(fx,S('p2b')+.72,sweep(620,1100,.45)*np.sin(np.pi*tt(.45)/.45),.1);add(fx,S('p2b')+.75,engine(.8,90),.25)
add(fx,S('p3')+.5,slide(300,700,1.3),.06);add(fx,S('p3')+1.2,wave(6.4),.55);add(fx,S('p3')+1.6,gull(),.18);add(fx,S('late')+.5,gull(1650),.12)
add(fx,S('drive')-.2,engine(4.7,46),.2);add(fx,S('nei')+.45,whoosh(.5,14),.4)
add(fx,S('c4')-.45,wind(3.6),.5);[add(fx,S('c4')-.4+i*.3,clang(420)[:9000]*np.linspace(1,0,9000),.35) for i in range(2)];[add(fx,S('c4')-.4+i*.3,bonk(),.4) for i in range(2)]
add(fx,S('c4'),crowdm(1.4),.5);add(fx,S('c4'),pop(420),.35)
TU=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(None,.5),(74,.5),(77,.5),(81,1),(79,.5),(77,.5),(76,1),(None,.5),(79,.5),(76,.5),(72,1),(74,.5),(71,.5),(72,1),(None,1))
bounce(0,S('beach2')-.05,1,130,TU);bounce(S('beach3'),S('map2')-.35,1,130,TU);bounce(S('c2')-.02,S('arr')-.35,1,130,TU);bounce(S('turn')-.1,S('umb')-.35,1,130,TU)
t=S('umb')-.3;k=0
while t<S('thu')-.35:add(mu,t,pizz(48+(k%4)*3),.24);k+=1;t+=.24
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
t=S('night')-.1;k=0;GAP=[(E('ask')+.0,E('built')+.1),(S('here')-.1,S('purp')-.5),(E('nob')-.3,S('c3')+.9)]
while t<S('sign')-1.6:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.16)
        add(mu,t+1.2,piano(h),.13);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n-12,2.6),.035)
    k+=1;t+=2.4
bounce(S('here')+.7,S('purp')-.2,.6,112,TU)
for n in (48,55,60,64,67):add(mu,S('c3')+.75,pad(n,1.6),.05);add(mu,S('c3')+.75,piano(n+12),.07)
bounce(f+.2,S('p2b')+.6,1,130,TU)
for j,(n,c) in enumerate(((72,(48,55,64)),(76,(53,57,60)),(79,(55,59,62)))):
    t=S('p3')+1.3+j*1.75
    for n2 in c:add(mu,t,pad(n2,2.2),.05);add(mu,t,piano(n2+12),.08)
    add(mu,t+.6,piano(n),.14);add(mu,t+1.1,piano(n+3),.09)
bounce(S('drive')-.15,S('nei')-.1,1,130,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c4')+.45+j*.09,pizz(n),.3)
add(mu,E('c4')+.9,tuba(36,.35),.4)
finish()
