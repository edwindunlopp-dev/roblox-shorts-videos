import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def rustle(d=.5):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,5);return n*(np.sin(2*np.pi*17*x)*np.sin(2*np.pi*7.3*x)>.05)*np.sin(np.pi*x/d)*.5
def rip(d=.4):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,9);return n*(.5+.5*np.sign(np.sin(2*np.pi*(60+90*x/d)*x)))*np.sin(np.pi*x/d)**.5*.6
def shaker():x=tt(.05);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*70)
def kick():x=tt(.28);return np.sin(2*np.pi*(120*np.exp(-x*22)+48)*x)*np.exp(-x*12)
def snare():x=tt(.2);n=R.normal(size=len(x));return ((n-lp(n,8))*.6+np.sin(2*np.pi*190*x)*.5)*np.exp(-x*20)
def tom(f):x=tt(.35);return np.sin(2*np.pi*(f*np.exp(-x*5)+f*.6)*x)*np.exp(-x*9)
def crash():x=tt(1.6);n=R.normal(size=len(x));return (n-lp(n,4))*np.exp(-x*3)*.5
for i in ('car','hus','bank','im','dad','shake','xray','burg','night','hat','pcar','phus','ppup','last'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('you1','you2','you3','you4'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
# car on foot
for i in range(8):add(fx,S('car')-.05+i*.18,step(),.3)
add(fx,E('car')+.05,pop(300),.3);add(fx,E('car2')-.1,ding(1568),.1)
add(fx,E('hus')+.1,ding(1760),.07);add(fx,E('hus2')+.05,tick(),.3)
# the big box moves
add(fx,S('bank2')-.35,rumble(1.0),.7);add(fx,S('bank2')-.3,bonk(),.6);add(fx,S('bank2')-.02,bonk(),.35)
add(fx,E('im')+.12,ding(2093),.12)
for i in range(4):add(fx,E('im')+.3+i*.35,rustle(.16),.12)
# shake it: nothing at all
for i in range(9):add(fx,S('shake')+.32+i*.13,whoosh(.1,8),.13)
add(fx,S('xray')+.3,slide(420,440,.9),.12);add(fx,S('xray')+.35,zap(),.12);add(fx,S('xray2')-.28,rustle(.4),.3);add(fx,S('xray2')-.2,ding(1319),.12)
for t in np.arange(S('burg')-.1,S('you3')-.3,1.2):add(fx,t,cricket(),.04)
for i in range(4):add(fx,E('burg')+.12+i*.2,step(),.3)
add(fx,E('burg')+1.05,pop(240),.45);add(fx,E('burg')+1.1,rustle(.3),.2)
for i in range(4):add(fx,E('burg')+1.25+i*.17,step(),.22)
add(fx,S('you3')-.15,bonk(),.4)
def wind(a,d,g):x=tt(d);n=lp(R.normal(size=len(x)),70);n/=abs(n).max();add(fx,a,n*(.6+.4*np.sin(2*np.pi*.35*x))*np.minimum(1,x*1.5)*np.minimum(1,(d-x)*1.5),g)
wind(S('night')-.3,3.6,.16);wind(S('fac')-.1,2.7,.2);wind(S('next')-.3,E('each')-S('next')+.4,.16);wind(S('paint')-.3,2.2,.14)
for i in range(8):add(fx,S('night')-.2+i*.42,step(),.18)
add(fx,E('night')+.05,ding(2349),.12)
for i in range(3):add(fx,S('hat')+.1+i*.6,rustle(.45),.22)
add(fx,E('ask')+.12,pop(230),.2)
for i in range(6):add(fx,S('fac')+i*.36,step(),.2)
add(fx,S('eve')+1.5,whoosh(.4,20),.12);add(fx,S('next')-.25,ding(2349),.09);add(fx,S('two')-.3,ding(2349),.07)
for i in range(4):add(fx,S('paint')-.2+i*.45,rustle(.3),.12)
for i in range(6):add(fx,S('wish')+1.2+i*.21,tick(),.08)
for i in range(6):add(fx,S('wish')+2.5+i*.2,rustle(.14),.12)
add(fx,E('open')+.4,rustle(.5),.28);add(fx,E('open')+.75,ding(1760),.08);add(fx,E('open')+.95,ding(2217),.06)
f=E('read2')+.8
add(fx,f,boom(1.2),.7);[add(fx,f+i*.08,ding(q),.2) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.0),.6)
for i in range(7):add(fx,S('morn')+i*.36,rip(.35),.26)
add(fx,S('too')-1.05,pop(260),.12)
add(fx,S('pcar')-.1,splash(.6),.25);add(fx,E('pcar')+.05,pop(600),.25)
add(fx,S('phus')+.63,tick(),.7);add(fx,S('phus')+.65,ding(1568),.12);add(fx,E('phus2')-.05,ding(1175),.08)
add(fx,S('ppup')+.1,rumble(1.0),.5);add(fx,S('ppup')+1.03,boom(1.0),.7);add(fx,S('ppup')+1.05,rip(.4),.4)
def bark():x=tt(.26);p=2*np.pi*np.cumsum(230*np.exp(-x*3)+70*np.sin(np.pi*x/.26))/SR;return np.tanh(3*(np.sin(p)+.6*np.sin(2*p)+.4*np.sin(3*p)))*np.sin(np.pi*x/.26)**.7*.6
add(fx,E('ppup')+.12,bark(),.55);add(fx,E('ppup')+.42,bark(),.6)
for i in range(4):add(fx,S('last')+i*.28,step(),.25)
add(fx,S('last')+1.1,bonk(),.4);add(fx,S('last2')-.12,rip(.4),.4);add(fx,S('last2')-.05,ding(1568),.15)
# terrible, joyful drumming
t=E('last2')+.3;i=0
while t<S('you4')-.1:
    add(fx,t,[kick(),snare(),kick(),snare(),tom(170),tom(130),snare(),kick()][i%8],.75)
    if i%5==0:add(fx,t,crash(),.45)
    add(fx,t+.02,shaker(),.4);t+=.125+.05*(R.random()-.4);i+=1
add(fx,S('you4')-.12,crash(),.4)
for n,t0 in ((kick(),.35),(kick(),.0)):pass
add(fx,E('you4')+.95,snare(),.6);add(fx,E('you4')+1.12,kick(),.7);add(fx,E('you4')+1.12,crash(),.4)
# music
tuneB=((79,.5),(None,.5),(76,.5),(77,.5),(79,1),(84,1),(83,.5),(81,.5),(79,.5),(77,.5),(74,1.5),(None,.5),(77,.5),(None,.5),(74,.5),(76,.5),(77,1),(83,1),(81,.5),(79,.5),(77,.5),(74,.5),(72,1.5),(None,.5))
bounce(0,E('hus2')+.05,1,130,tuneB);bounce(S('bank')-.05,E('bank')+.05,1,130,tuneB);bounce(S('im')-.05,E('im')+.05,1,130,tuneB)
bounce(S('dad')-.05,S('shake')+.2,.8,118,tuneB)
bounce(S('xray')-.05,E('xray2')+.1,1,130,tuneB)
t=S('burg');i=0
while t<E('burg2')+.1:add(mu,t,pizz((45,48,52,51)[i%4]),.24);t+=.26;i+=1
def notes(a,b,q,step=2.4,v=1):
    t=a;k=0
    while t<b-.4:
        c,h=q[k%len(q)]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*v)
        add(mu,t+1.2,piano(h),.13*v);add(mu,t+1.8,piano(h-5),.08*v)
        for n in c:add(mu,t,pad(n-12,step+.3),.035*v)
        k+=1;t+=step
q1=[((53,57,60),76),((55,59,62),74),((52,55,59),71),((57,60,64),72)]
q2=[((53,57,60),77),((55,59,62),79),((57,60,64),81),((52,55,60),84)]
notes(S('night')-.2,E('ask')+.2,q1)
notes(S('fac')-.1,E('paint')+.3,q1,2.4,1)
notes(S('was')-.1,E('open')+.1,q2,2.4,.9)
for j,n in enumerate((53,57,60,64,69)):add(mu,S('read')-.35+j*.1,piano(n,3),.16)
notes(S('read')+.2,E('read2')+.3,q2,2.2,1.1)
bounce(f,E('morn')+.1,1,136,tuneB)
notes(S('too')-1.0,S('pcar')-.3,q2,1.8,1)
bounce(S('pcar')-.05,S('last2')-.15,1,136,tuneB)
finish()
