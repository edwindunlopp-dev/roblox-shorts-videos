import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,9))*np.hanning(len(x))*(.5+.5*np.sin(2*np.pi*17*x))
def hiss(d):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,40))*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),50);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.5*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def jingle(t,g=.12):
    for i,q in enumerate((2637,3136,2794,3520)):add(fx,t+i*.05,ding(q),g*(1-.15*i))
def beep(f=880,d=.12):x=tt(d);return np.sign(np.sin(2*np.pi*f*x))*np.minimum(1,x*200)*np.minimum(1,(d-x)*200)*.5
for i in('tr','st','mo','mo2','rob','fi','a1','a2','a3','night','p1','p2','p3','now'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c3'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
add(fx,.05,ding(1568),.14);add(fx,.9,bird(3000),.05);add(fx,1.3,bird(3400),.04)
add(fx,S('tr')+.15,slide(120,300,.55),.25);add(fx,S('tr')+.7,bonk(),.35);add(fx,S('tr')+.2,crowdm(.9),.15)
jingle(S('tr2')+.55)
add(fx,E('st')+.05,rustle(.35),.2);add(fx,S('st2')+.8,pop(500),.2)
for t in(.1,1.0):add(fx,S('mo')+t,slide(260,420,.6),.07)
add(fx,S('mo2')+.9,pop(330),.25)
add(fx,E('rob2')+.03,tick(),.25)
steps(S('fi'),E('fi')+.3,5,.22)
add(fx,E('fi2')-.1,cricket(),.06);add(fx,E('fi2')+.15,cricket(),.05)
add(fx,S('a1')-.05,wind(2.3),.5);add(fx,S('a1')+.45,ding(1568),.12);add(fx,E('a1')+.1,ring(),.12)
for i,q in enumerate((1047,1319,1568,2093)):add(fx,S('a2')+1.2+i*.09,ding(q),.1)
add(fx,S('a3')+.45,boom(1.0),.6);add(fx,S('a3')-.05,hiss(E('a3x')-S('a3')+.2),.25);add(fx,S('a3')-.05,rumble(1.4),.3);add(fx,S('a3')+.95,bonk(),.4)
add(fx,S('a3b')-.2,hiss(1.5),.12);add(fx,S('a3b')+1.0,slide(300,700,.22),.12)
steps(S('night'),E('n2'),3.2,.22)
for t in np.arange(S('night'),S('b1'),.85):add(fx,t,cricket(),.045)
for i,k in(('b1',700),('b2',760)):add(fx,S(i)-.05,pop(k),.25);add(fx,E(i)-.15,crowdm(.7),.2)
for i in('b3b','b4b'):add(fx,E(i)-.05,crowdm(.6),.2)
add(fx,S('b5')+1.85,crowdm(1.0),.3);add(fx,S('b5')+1.9,ding(1976),.1)
add(fx,S('fsh')-.25,whoosh(.3,6),.4)
for i in range(6):add(fx,S('fsh')-.2+i*.03,tick(),.3)
add(fx,E('fsh')+.1,cricket(),.06);add(fx,E('fsh')+.5,cricket(),.05)
add(fx,S('d1')+.95,whoosh(.4,14),.15);add(fx,S('d1')+1.1,crowdm(1.7),.2)
add(fx,S('d2')+.0,pop(300),.3)
for i in('d4','ev','soft'):add(fx,S(i)-.35,cricket(),.03)
st=E('four')+.3
add(fx,st+.45,step(),.5);add(fx,st+.95,step(),.6)
g=S('chg')-.25;add(fx,g,boom(1.2),.55);add(fx,g+.1,crowdm(1.4),.55);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
add(fx,S('p1')+.1,crowdm(1.2),.18);add(fx,S('p1b')-.02,beep(980),.12);add(fx,S('p1b')+.46,beep(980),.12);jingle(S('p1b')+.7,.08)
add(fx,S('p2')+.8,rustle(.6),.45);add(fx,S('p2')+.95,slide(700,180,.35),.15);add(fx,E('p2')-.05,tuba(41,.4),.4);add(fx,E('p2')+.15,tuba(36,.35),.0)
add(fx,E('p3b')+.02,cricket(),.06)
add(fx,S('now')+.95,pop(520),.3)
h=E('end')+.35
add(fx,S('end')-.1,engine(h-S('end')+.1,60),.3);add(fx,h-.45,slide(900,700,.4),.05)
add(fx,h,bonk(),.9);add(fx,h,clang(500),.4);add(fx,h,boom(.7),.5);add(fx,h+.15,crowdm(1.3),.6);[add(fx,h+.25+i*.07,ding(q),.12) for i,q in enumerate((784,988,1175,1568))]
for i in range(3):add(fx,E('c5')+.45+i*.45,beep(620,.22),.07)
TU=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(69,1),(None,.5),(71,.5),(74,.5),(77,.5),(74,1),(None,1),(76,.5),(76,.5),(79,1),(77,.5),(76,.5),(72,1),(None,.5),(71,.5),(74,.5),(71,.5),(72,1.5),(None,.5))
B1=122
bounce(0,E('st2')+.1,1,B1,TU)
for j,n in enumerate((60,67,72,76)):add(mu,S('mo')-.05+j*.16,pad(n,1.5),.05)
bounce(S('mo2')-.1,E('rob')+.1,1,B1,TU);bounce(S('fi')-.1,E('fi'),1,B1,TU)
bounce(S('a1')-.1,E('a1'),1,B1,TU);bounce(S('a2')-.1,E('a2')+.1,1,B1,TU);bounce(S('a3')-.1,E('a3x'),1,B1+14,TU)
def sneak(a,b,r0=45,g=.2):
    t=a
    while t<b:add(mu,t,pizz(r0+(int((t-a)/.28+.01)%4)*3),g);t+=.28
sneak(S('night')-.2,S('n3')-.2,43,.2)
bounce(S('n3')-.1,E('b5'),.75,B1,TU)
q=[((48,55,64),79),((45,52,60),76),((41,53,57),72),((43,50,59),74)]
t=S('why')-.3;k=0
while t<S('hat')-1.0:
    c,hh=q[k%4]
    for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.16)
    add(mu,t+1.25,piano(hh),.13);add(mu,t+1.9,piano(hh-2 if k%2 else hh+3),.09)
    for n in c:add(mu,t,pad(n,2.6),.03)
    k+=1;t+=2.5
for n in(53,57,60,64):add(mu,S('hat')-.1,pad(n,2.4),.04)
add(fx,S('four')-.12,ding(1175),.12)
# silence, two footsteps, then the line
for n in(48,55,60,64):add(mu,S('pr')-.05,pad(n,2.0),.05)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,E('pr')+.1+j*.19,piano(n),.17)
for n in(48,55,60,64,67):add(mu,E('pr')+.1,pad(n,1.7),.055)
bounce(S('chg')-.25,E('p3')+.05,1,B1,TU);bounce(S('now')-.1,h-.1,1,B1,TU)
bounce(E('c5')+.1,T-.6,1,B1,TU)
for j,n in enumerate((60,64,67,72)):add(mu,T-.62+j*.09,pizz(n),.3)
finish()
