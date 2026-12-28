import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.hanning(len(x))*(.5+.5*np.sin(2*np.pi*17*x))
def hiss(d):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,40))*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),50);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.5*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def jingle(t,g=.12):
    for i,q in enumerate((2637,3136,2794,3520)):add(fx,t+i*.05,ding(q),g*(1-.15*i))
def beep(f=880,d=.12):x=tt(d);return np.sign(np.sin(2*np.pi*f*x))*np.minimum(1,x*200)*np.minimum(1,(d-x)*200)*.5

def mower(d,f=62):x=tt(d);return lp(np.sign(np.sin(2*np.pi*f*x))*(.6+.4*np.sin(2*np.pi*f/2*x)),22)*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
def chop(d):x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();return n*(.5+.5*np.sin(2*np.pi*11*x))**3*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def moo(d=1.0,f=118):
    x=tt(d);g=f*(1+.16*np.sin(np.pi*x/d));ph=2*np.pi*np.cumsum(g)/SR;return lp(sum(np.sin(k*ph)/k for k in range(1,14)),18)*np.minimum(1,x*7)*np.minimum(1,(d-x)*5)
def dig():x=tt(.4);n=R.normal(size=len(x));return (lp(n,6)-lp(n,60))*np.exp(-x*9)*np.minimum(1,x*60)*1.6
def crack():x=tt(.2);return np.sin(2*np.pi*(820*np.exp(-x*12)+260)*x)*np.exp(-x*32)+.6*brush_(x)
def brush_(x):n=R.normal(size=len(x));return n*np.exp(-x*80)
def glass():
    o=np.zeros(int(1.2*SR))
    for i in range(26):
        q=ding(2200+R.random()*3800)[:int(.35*SR)];j=int(R.random()**1.8*.7*SR);o[j:j+len(q)]+=q*(.5+R.random()*.5)*.3
    n=R.normal(size=len(o));o+=(n-lp(n,4))*np.exp(-tt(1.2)*14)*.5;return o
for i in('he','so','co','a1','a1b','a2','a3','p1','p2','p3','boys','end'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c2','c5'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
add(fx,.05,ding(1568),.14);add(fx,.9,bird(3000),.05);add(fx,1.4,bird(3400),.04)
add(fx,S('he')-.05,chop(E('he')-S('he')+.15),.9);add(fx,S('he')-.05,mower(E('he')-S('he')+.1),.12)
add(fx,S('he2')+.55,clang(420),.13);add(fx,S('he2')+1.0,slide(500,160,.4),.06)
steps(S('so'),E('so2'),9,.2);add(fx,S('so')+.4,pop(210),.35);add(fx,S('so')+1.3,pop(210),.35)
add(fx,S('co')-.15,ding(1319),.15);add(fx,S('co')+.05,ding(1047),.15);add(fx,E('co')-.12,moo(.85),.42)
add(fx,S('gabe')+1.5,pop(520),.25)
add(fx,S('a1')+1.0,pop(620),.3);add(fx,S('a1')+1.05,rustle(.35),.3)
for i in range(4):add(fx,S('a1b')-.22+i*.07,bonk(),.16)
add(fx,S('a2')+.6,rustle(.5),.2);add(fx,S('a2x')+.3,pop(330),.2)
add(fx,S('a2b')-.32,slide(1100,280,.36),.22);add(fx,S('a2b')-.02,bonk(),.55);add(fx,S('a2b')+.05,crowdm(.7),.35);add(fx,S('a2b')-.02,rustle(.4),.3)
add(fx,S('ok2')-.02,crowdm(1.2),.4)
for j,q in enumerate((784,988,1175)):add(fx,S('ok2')+j*.07,ding(q),.1)
add(fx,S('a3')-.15,engine(E('a3')-S('a3')+.3,70),.22);add(fx,S('a3')+.5,slide(1300,420,1.1),.09);add(fx,S('a3')+.4,wind(1.5),.3)
add(fx,S('a3b')-.1,wind(1.4),.35);add(fx,S('a3b')-.05,whoosh(.4,6),.35)
z=S('a3c')-.45;add(fx,z,rumble(1.3),.4);add(fx,z,rustle(1.2),.4);steps(z,z+1.25,10,.22);add(fx,z+.2,slide(900,240,1.3),.09);add(fx,z+1.55,bonk(),.8);add(fx,z+1.55,boom(.7),.35);add(fx,z+1.8,whoosh(.45,16),.25)
steps(S('night')-.4,E('night'),3.2,.22)
for t in np.arange(S('night')-.3,S('h2')+1.0,.85):add(fx,t,cricket(),.045)
add(fx,S('q')+1.02,tick(),.2)
for a_,b_ in((S('g')-.2,S('h6')-.5),(E('h6')+.3,S('h8')-.3),(S('h9')-.2,S('soft')-.5)):
    for t in np.arange(a_,b_,1.1):add(fx,t,cricket(),.03)
add(fx,S('h2')+1.1,whoosh(.4,14),.14);add(fx,S('h3')+.1,bird(3100),.04);add(fx,S('h3')-.25,crack(),.12)
add(fx,S('h4')-.3,step(),.7);add(fx,S('h4')-.18,step(),.4)
add(fx,S('h6')-.35,bird(3000),.05);add(fx,S('h6')+.5,bird(3500),.04);add(fx,S('h6')+.7,bird(3200),.04)
d=E('h6')+.2;add(fx,d+.42,dig(),.9);add(fx,d+.95,rustle(.35),.3);add(fx,d+1.15,step(),.4)
add(fx,S('h8')+1.0,crowdm(.5),.15);steps(S('h8')-.1,S('h8')+1.1,6,.18)
b=E('h9')+1.35;add(fx,b-.05,whoosh(.5,9),.5);add(fx,b+.3,rustle(.4),.3);add(fx,b+1.0,step(),.6);add(fx,b+1.05,rustle(.3),.18)
g=S('chg')-.05;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.4),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('p1')-.05,mower(E('p1')-S('p1')+.1,50),.16);add(fx,S('p1')+1.5,slide(520,260,.8),.07)
add(fx,S('p2')-.02,crowdm(1.6),.4);add(fx,S('p2')+.2,ring(),.12);steps(S('p2b'),E('p2b')+.1,11,.26);add(fx,E('p2b')-.2,crowdm(.5),.12)
add(fx,S('p3')-.05,moo(.7,126),.3);add(fx,E('p3')-.1,moo(.55,96),.42);add(fx,S('p3')+1.45,pop(300),.25)
add(fx,S('boys')+.1,bird(3200),.05);k=E('boys')+.15;add(fx,k,crack(),1.1);add(fx,k+.05,slide(600,1500,.36),.12);add(fx,k+.37,glass(),.75)
add(fx,E('yell')+.1,crowdl(1.5,3),.22);[add(fx,E('yell')+.15+i*.08,ding(q),.1) for i,q in enumerate((784,988,1175,1568))]
add(fx,S('end')+.3,bird(3000),.05);add(fx,S('end2')-.38,splash(.4),.3);add(fx,S('end2')-.1,slide(300,220,.25),.06)
h=S('c5')+1.15;steps(S('c5'),S('c5')+.5,12,.3);add(fx,S('c5')+.35,rustle(.8),.5);add(fx,S('c5')+.3,slide(400,900,.8),.08);add(fx,h,bonk(),.9);add(fx,h,boom(.7),.45);add(fx,h+.05,splash(.5),.35);add(fx,h+.1,crowdm(1.1),.5);add(fx,h+.12,crowdl(1.0,4),.25)
TU=((72,.5),(72,.5),(76,.5),(79,.5),(77,1),(74,.5),(None,.5),(71,.5),(74,.5),(79,1),(76,1),(None,1),(81,.5),(79,.5),(77,.5),(76,.5),(74,1),(77,.5),(None,.5),(76,.5),(74,.5),(71,.5),(74,.5),(72,1.5),(None,.5))
B1=130
bounce(0,E('co')+.1,1,B1,TU);bounce(S('gabe')-.05,E('gabe2')+.05,.85,B1,TU)
bounce(S('a1')-.1,S('a2b')-.35,1,B1,TU);bounce(S('ok2')+.9,E('a3b'),1,B1+12,TU)
def sneak(a,b,r0=45,g=.2):
    t=a
    while t<b:add(mu,t,pizz(r0+(int((t-a)/.3+.01)%4)*3),g);t+=.3
sneak(S('night')-.3,S('q')-.3,43,.2)
q=[((48,55,64),76),((43,50,59),74),((45,52,60),72),((41,53,57),69)]
def slow(t,stop,k=0,g=1):
    while t<stop-1.0:
        c,hh=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.16*g)
        add(mu,t+1.25,piano(hh),.13*g);add(mu,t+1.9,piano(hh+3 if k%2 else hh-2),.09*g)
        for n in c:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.5
slow(S('h2')-.2,E('h6')-.2)
# silence while he digs, one low note under the line
for n in(41,53,60):add(mu,S('h7')-.05,pad(n,2.6),.05)
add(mu,S('h7')+1.75,piano(69),.13);add(mu,S('h7')+2.2,piano(72),.1)
slow(S('h8')-.1,E('h9')+.3,1,.9)
for j,n in enumerate((60,64,67,71)):add(mu,b+.1+j*.24,piano(n),.13)
for n in(41,53,57,64):add(mu,S('soft')-.1,pad(n,1.9),.045)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,E('soft')+.15+j*.19,piano(n),.17)
for n in(48,55,60,64,67):add(mu,E('soft')+.15,pad(n,1.7),.055)
bounce(S('chg')-.05,E('boys'),1,B1,TU);bounce(E('yell')+.1,S('end2')-.45,1,B1,TU)
bounce(S('c5')-.02,h-.05,1,B1+14,TU)
for j,n in enumerate((60,64,67,72)):add(mu,T-.62+j*.09,pizz(n),.3)
finish()
