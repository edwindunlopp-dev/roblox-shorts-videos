import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def neigh():x=tt(.9);return np.sign(np.sin(2*np.pi*np.cumsum(620*np.exp(-x*.9)+90*np.sin(2*np.pi*11*x))/SR))*np.minimum(1,x*20)*np.exp(-x*3)*.5
def squawk():x=tt(.28);n=np.sin(2*np.pi*np.cumsum(900+500*np.sin(2*np.pi*3.4*x)+160*np.sign(np.sin(2*np.pi*48*x)))/SR);return np.tanh(2*n)*np.sin(np.pi*x/.28)
def knock():x=tt(.12);return (np.sin(2*np.pi*170*x)+.5*np.sin(2*np.pi*340*x))*np.exp(-x*38)
def vacu(d):x=tt(d);n=lp(R.normal(size=len(x)),6);n/=abs(n).max();return (n*.5+.4*np.sin(2*np.pi*210*x)+.25*np.sin(2*np.pi*423*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*4)
for i in ('sug','vac','bus','came','cal','jobs','may','hire','par','enc','night','e3','down','p1','p2','p3','sat','e7'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('w1','w4','w5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
add(fx,S('w3')-.02,pop(520),.35)
for t in (.5,1.15,1.8):add(fx,t,pop(380+t*160),.4)
add(fx,.9,bird(3200),.05);add(fx,S('sug')+.3,pop(500),.25);add(fx,S('sug')+1.85,ding(2093),.12)
add(fx,S('kit')-.1,rumble(1.4),.5);add(fx,S('kit')+.25,clang(700),.12)
add(fx,S('vac')+.4,vacu(1.6),.13);add(fx,S('vac2')-.02,vacu(2.2),.3);add(fx,S('vac2')+.05,boom(.8),.3)
add(fx,S('bus'),engine(3,46),.25);add(fx,S('bus2')-.05,boom(1.3),1.0);add(fx,S('bus2')-.03,clang(420),.3)
for i in range(5):add(fx,S('bus2')+.25+i*.19,bonk(),.14)
for i in range(6):add(fx,S('came')+i*.4,step(),.22)
for t in (0,.17,.34):add(fx,S('came2')+.12+t,knock(),1.0)
add(fx,S('came2')+1.2,slide(240,330,.4),.1)
add(fx,S('jobs')+.57,bonk(),.9);add(fx,S('jobs')+.6,crowdm(.6),.25);add(fx,S('jobs')+1.25,ding(1568),.12);add(fx,S('jobs')+2.15,neigh(),.3)
add(fx,S('want')+.05,pop(600),.3)
add(fx,S('baby')+.1,pop(300),.6)
for i in range(6):add(fx,S('baby')+.5+i*.13,step(),.35)
add(fx,S('linda')-.05,ding(1760),.14);add(fx,S('linda')+.12,ding(2217),.1)
add(fx,S('par')+.4,squawk(),.2);add(fx,S('par')+1.9,squawk(),.2)
add(fx,S('par2')-.2,neigh(),.35)
for i in range(8):add(fx,S('par2')+i*.23,step(),.35)
add(fx,S('par2')+.9,squawk(),.16);add(fx,S('enc')-.1,crowdm(1.6),.5)
for i in range(7):add(fx,S('night')+i*.42,step(),.25)
for t in [S('night')+x for x in (.3,1.9)]+[S('earl')+x for x in (.6,2.0)]+[S('never')+.9,S('ask')-.4,S('ask')+1.5]:add(fx,t,cricket(),.06)
add(fx,E('ask')+.45,cricket(),.05)
# the whole street wakes up
h=E('no')+.6
for i in range(9):add(fx,h+i*.17,tick(),.6);add(fx,h+i*.17+.12,slide(200+i*12,290+i*12,.22),.07)
add(fx,h+1.5,crowdm(1.3),.25);add(fx,S('heard')+1.7,crowdm(1.4),.2)
for i in range(9):add(fx,S('e3')-.13+i*.16,knock(),.5)
for i in range(4):add(fx,S('e4')+.32+i*.35,clang(1300),.12)
add(fx,S('e4')+1.2,ding(1319),.14);add(fx,S('key')-.12,ding(2349),.12);add(fx,S('key')+1.65,boom(1.0),.22)
f=S('down')+.25
add(fx,f,boom(1.3),.7);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.1),.55)
add(fx,S('p1'),rumble(1.3),.35);add(fx,S('p1')+1.32,bonk(),.6);add(fx,S('p1')+1.8,pop(700),.25)
add(fx,S('p2')+.6,pop(420),.3);add(fx,S('p3')+.4,vacu(1.8),.1)
[add(fx,S('w5')+i*.07,ding(q),.12) for i,q in enumerate((1047,1319,1568))]
for t in (S('sat')+.2,S('sat')+1.3,S('w6')+.6):add(fx,t,bird(3100),.06);add(fx,t+.2,bird(3500),.05)
add(fx,S('e6')-.2,neigh(),.22);add(fx,S('fin')+.62,neigh(),.25)
A=((72,.5),(74,.5),(76,1),(72,.5),(79,.5),(77,1),(None,1),(74,.5),(76,.5),(77,1),(74,.5),(71,.5),(74,1),(None,1),(76,.5),(77,.5),(79,1),(84,.5),(79,.5),(81,1),(None,1),(79,.5),(76,.5),(74,.5),(71,.5),(72,1),(None,1))
bounce(0,E('bus2')-.1,1,130,A);bounce(S('cal')-.1,S('linda')-.2,.95,130,A);bounce(S('hire')-.1,S('w3')-.1,.9,130,A);bounce(S('par')-.05,S('par2')-.35,.9,130,A);bounce(S('par2')-.1,E('w4'),1,142,A)
q=[(0,(48,55,64),76),(0,(45,52,60),72),(0,(53,57,60),69),(0,(55,59,62),74)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b:
        _,c,h2=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.15*g);add(mu,t,pad(n,2.8),.032*g)
        add(mu,t+1.28,piano(h2),.13*g);add(mu,t+1.92,piano(h2+(3 if k%2 else -2)),.08*g);k+=1;t+=2.56
slow(S('came')-.1,S('w2')-1.0,.8)
slow(S('night')-.1,S('ask')-1.2)
# silence around the question and the answer
for n in (48,55,60,64):add(mu,h+.1,pad(n,3.2),.045)
slow(S('e1')-.3,S('e5')-1.5)
for j,ch in enumerate(((53,57,60,65,69),(48,55,60,64,67))):
    a=S('e5')-.2+j*1.8
    for n in ch:add(mu,a,pad(n,2.4),.045)
    for i,n in enumerate(ch):add(mu,a+i*.14,piano(n+12),.12)
bounce(f+.2,E('w5'),1,134,A);bounce(S('sat')-.1,S('w6')-.5,.7,112,A)
for j,n in enumerate((60,64,67,72)):add(mu,E('fin')+.3+j*.09,pizz(n),.3)
add(mu,E('fin')+.72,tuba(36,.35),.4)
finish()
