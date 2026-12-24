import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def bigbell(g=1):
    x=tt(4.2);f=196
    return g*sum(a*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,a,q in((.5,.5,.7),(1,.9,.9),(1.19,.5,1.3),(1.5,.4,1.6),(2,.6,1.9),(2.66,.3,2.8),(4.1,.2,5)))*np.minimum(1,x*600)/2
def clap():x=tt(.06);n=R.normal(size=len(x));return (n-lp(n,9))*np.exp(-x*75)
def crackle(d):
    o=np.zeros(int(d*SR));n=int(d*34)
    for i in R.integers(0,len(o)-600,n):o[i:i+500]+=R.normal(size=500)*np.exp(-np.arange(500)/70)*R.random()
    b=lp(R.normal(size=len(o)),70);return o*.5+b/abs(b).max()*.5
def strain(d=.5):return slide(170,260,d)
def applause(t,d,n=9,g=.3):
    for i in range(int(d*n)):add(fx,t+i/n+R.random()*.05,clap(),g*(.5+R.random()*.5))
for i in ('couch','mayor','fire','bell','june','chairs','note','night','snow','boots','couch2','push','hose'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('got1','got2','got3','got4','got5'):add(fx,S(i)-.02,crowdm(1.1),.5);add(fx,S(i),pop(440),.35)
applause(.1,2.4,14,.22)
for t in (1.7,17.4,19.2,31.2,33):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
for i in range(3):add(fx,S('couch')+.3+i*.85,slide(120+i*12,95,.5),.09)
for i in range(4):add(fx,S('mayor')+.6+i*.5,bonk(),.16)
add(fx,S('elect')+.1,crowdm(1.1),.4);[add(fx,S('elect')+.15+i*.1,ding(q),.1) for i,q in enumerate((1047,1319,1568))]
add(fx,S('fire'),crackle(E('chief')-S('fire')+.3),.35);add(fx,S('fire')+1.0,engine(1.5,60),.35)
for i in range(3):add(fx,S('fire')+.9+i*.42,slide(620,900,.2),.05);add(fx,S('fire')+1.1+i*.42,slide(900,620,.2),.05)
applause(E('fire')+.15,1.3,16,.4);add(fx,E('chief')+.02,ding(1568)[:20000]*np.linspace(1,0,20000),.14)
add(fx,S('bell')+.1,lp(R.normal(size=int(3.4*SR)),220)*np.hanning(int(3.4*SR)),2.2)
add(fx,22.2,strain(.55),.09);add(fx,22.85,strain(.5),.09);add(fx,S('hint')+.8,slide(180,420,.5),.16);add(fx,S('hint')+1.4,pop(700),.3)
for i in range(6):add(fx,S('chairs')-.1+i*.13,bonk(),.18+.03*(i%2))
f=E('drop')-.12;add(fx,f,slide(1500,420,.5),.13);add(fx,f+.5,boom(1.2),1.0);add(fx,f+.55,splash(1.2),.7)
for t in (30.6,31.1,31.9):add(fx,t,slide(520,390,.11),.14);add(fx,t+.14,slide(500,370,.11),.12)
add(fx,S('pond')-.05,pop(260),.35);add(fx,S('note')+.55,bonk(),.3)
add(fx,S('statue')+.1,crowdm(1.0),.35);[add(fx,S('statue')+i*.12,ding(q),.13) for i,q in enumerate((784,988,1175,1568))]
add(fx,E('open')-.05,ding(988)[:14000]*np.linspace(1,0,14000),.1)
for i in range(5):add(fx,S('night')+.1+i*.42,step(),.22)
for t in (38.6,40.4,42.2,43.9,45.0,51.3,53.9,56.0,58.0,67.6,70.9,72.0):add(fx,t,cricket(),.045)
add(fx,S('ida')+.3,brush(),.12);add(fx,S('ida')+.75,brush(),.12);add(fx,S('ida')+1.2,brush(),.12)
wd=lp(R.normal(size=int(4.3*SR)),60);wd/=abs(wd).max();add(fx,S('snow')-.15,wd*np.minimum(1,tt(4.3)*3)*np.minimum(1,(4.3-tt(4.3))*3),.3)
add(fx,S('snow')-.1,boom(1.2),.6)
for i in range(3):add(fx,S('rang')-.05+i*.56,bigbell(),.26)
for i in range(4):add(fx,S('ten')+.5+i*.9,bigbell(),.07)
for i in range(3):add(fx,S('boots')+.4+i*.9,bigbell(),.06)
add(fx,S('boots')+.45,bonk(),.2);add(fx,S('boots')+.95,bonk(),.2)
for i in range(4):add(fx,S('dad')+.3+i*.9,bigbell(),.05)
add(fx,S('every')-.15,bigbell(),.09)
# the ring, then nothing
for q,g in ((.35,.75),(1.1,.7),(1.85,.62)):add(fx,S('rang2')+q,bigbell(),g)
add(fx,S('one')+.02,tick(),.7);add(fx,S('one')+.04,ding(1047),.09)
for i in range(34):add(fx,S('all')+.05+(i/34)**1.2*1.5,tick(),.2+.2*R.random())
for i in range(46):add(fx,S('late')-.2+i*.05+R.random()*.03,step(),.24)
for q,g in ((.02,.4),(.6,.3)):add(fx,S('got4')+q,bigbell(),g)
for i in range(6):add(fx,S('couch2')+.1+i*.27,step(),.35)
add(fx,S('couch2')+2.0,bonk(),.6);add(fx,S('push')+.75,slide(200,520,.6),.12);add(fx,S('push')+1.35,pop(600),.45);add(fx,S('push')+1.3,crowdm(.7),.3)
n=int(2.4*SR);h=R.normal(size=n);h=h-lp(h,6);add(fx,S('hose')-.02,h/abs(h).max()*np.minimum(1,tt(2.4)*6)*np.minimum(1,(2.4-tt(2.4))*5),.32);add(fx,S('hose')+.8,splash(.9),.4)
j=E('jar')+.55
for i in range(4):add(fx,S('jar')+.05+i*.55,strain(.5),.1)
add(fx,j,pop(320),1.0);add(fx,j,bonk(),.5);[add(fx,j+.05+i*.07,ding(q),.17) for i,q in enumerate((784,988,1175,1568))];add(fx,j+.1,crowdm(.9),.5)
for i in range(4):add(fx,S('lid')+.95+i*.11,tick(),.45)
add(fx,E('lid')+.08,bonk(),.45)
A=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(None,1),(74,.5),(77,.5),(81,1),(79,.5),(77,.5),(76,1),(None,1),(79,1),(76,.5),(72,.5),(74,1),(71,1),(72,1.5),(None,.5))
bounce(0,S('clap')-.05,1,132,A);bounce(S('june')-.1,E('hint')-.05,1,132,A);bounce(S('got2'),f+.45,1,132,A);bounce(S('note')-.1,S('open')-.05,1,132,A)
q=[((53,57,60),72),((52,55,60),76),((50,53,57),74),((48,55,64),67)];t=S('night')-.1;k=0
while t<S('awake')+1.6:
    c,h_=q[k%4]
    for i,n in enumerate(c):add(mu,t+i*.35,piano(n),.14)
    add(mu,t+1.4,piano(h_),.12);add(mu,t+2.1,piano(h_+(3 if k%2 else -2)),.08)
    for n in c:add(mu,t,pad(n-12,3.0),.035)
    k+=1;t+=2.8
for i,n in enumerate((53,60,65,69)):add(mu,S('rope')+1.6+i*.3,piano(n,3),.13)
# hope: swells as the lights come on
for i,(c,h_) in enumerate((((48,55,64),72),((53,60,69),77),((55,62,71),79))):
    u=S('all')+i*1.15
    for n in c:add(mu,u,pad(n,2.2),.075);add(mu,u,piano(n),.17)
    add(mu,u+.3,piano(h_),.16);add(mu,u+.75,piano(h_+4),.12)
bounce(S('got4')-.02,j-.05,1,138,A);bounce(j+.35,S('lid')+1.3,1,132,A)
for i,n in enumerate((72,76,79,84)):add(mu,E('got5')+.3+i*.09,pizz(n),.3)
add(mu,E('got5')+.75,tuba(36,.35),.4)
finish()
