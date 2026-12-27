import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def bell():
    o=np.zeros(int(1.0*SR))
    for d in(0,.13):
        q=ding(2350)[:int(.8*SR)];j=int(d*SR);o[j:j+len(q)]+=q
    return o*np.minimum(1,(1.0-tt(1.0))*4)
def click():x=tt(.03);return lp(R.normal(size=len(x)),2)*np.exp(-x*160)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.5*x))*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def wheelrun(a,b,rate=16,g=.12):
    t=a
    while t<b:add(fx,t,click(),g);t+=1/rate
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def siren(d):x=tt(d);return np.sin(2*np.pi*np.cumsum(900+350*np.sign(np.sin(2*np.pi*2.6*x)))/SR)*np.minimum(1,x*10)*np.minimum(1,(d-x)*6)
def snore():x=tt(.7);return lp(R.normal(size=len(x)),30)*(np.sin(2*np.pi*38*x)>0)*np.sin(np.pi*x/.7)*1.6
def boing(f=180):x=tt(.5);return np.sin(2*np.pi*np.cumsum(f*(1+.5*np.sin(2*np.pi*9*x)*np.exp(-x*5)))/SR)*np.exp(-x*6)
for i in('hand','trap','door','frank','pete','mom','date','fast','ex','wire','net','lady','port'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c2','c5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for i in('g1','g2','g3'):add(fx,S(i)-.08,pop(620),.35)
wheelrun(0,S('c1'),14,.1);steps(0,S('c1'),3.5,.16);add(fx,.02,bell(),.1)
for i in range(6):add(fx,S('hand')+.2+i*.35,step(),.18)
add(fx,S('hand2')-.1,snore(),.35);add(fx,S('hand2')+.7,snore(),.25)
add(fx,S('trap')+.0,slide(300,900,1.2),.08);add(fx,S('trap')+1.35,clang(700)[:9000]*np.linspace(1,0,9000),.25);add(fx,S('trap')+1.35,ding(1568),.12)
add(fx,S('trap2')+.35,slide(700,1100,.3),.1);add(fx,S('trap2')+.7,slide(900,1500,.25),.1)
for i in range(3):add(fx,S('door')+.5+i*.8,bird(3000+i*300),.06)
add(fx,S('door2')-.25,wind(1.6),.3)
add(fx,E('frank')-.1,slide(260,200,.5),.1)
wheelrun(S('pete'),E('g1')+.2,14,.09);steps(S('mom'),E('g1')+.2,3.5,.2);add(fx,S('pete')-.05,bell(),.12)
for i in range(3):add(fx,S('date2')-.05+i*.42,slide(300,620,.22)+.5*lp(R.normal(size=len(tt(.22))),8),.12)
wheelrun(S('want'),E('want'),12,.08);steps(S('want'),E('want'),3.5,.14)
wheelrun(S('fast')-.1,S('fast2')-.4,30,.14);steps(S('fast')-.1,S('fast2')-.4,8.5,.35);add(fx,S('fast')-.1,wind(2.1),.6);add(fx,S('fast')+.2,engine(1.3,70),.25)
add(fx,S('fast2')-.4,siren(.75),.1);add(fx,S('fast2')+.55,click(),.6);add(fx,E('fast2')+.05,ding(1568),.1)
wheelrun(S('ex'),E('g2'),18,.1);steps(S('g2')-.3,E('g2')+.3,4,.4)
add(fx,S('wire')-.1,wind(S('night')-S('wire')-.3),.45);add(fx,S('wire')+.3,boing(120),.2);add(fx,S('g3')-.35,boing(220),.3);add(fx,S('wire')+1.0,slide(1800,1300,.6),.05)
steps(S('night')-.3,E('shad')+1.4,2.6,.14);wheelrun(S('night')-.3,E('shad')+1.4,9,.07)
add(fx,E('shad')+.75,lp(R.normal(size=int(.3*SR)),5)*np.hanning(int(.3*SR)),.12)
for t in(E('nots')+.2,E('c98')+.1,E('sand')+.1,E('why')+.15,E('hands')+.3,E('never')+.05):add(fx,t,cricket(),.05)
add(fx,E('nots')+.35,slide(900,500,.18),.1)
for i in('good','kid'):add(fx,S(i)-.2,whoosh(.5,24),.3);wheelrun(S(i)-.1,E(i)+.2,12,.09)
add(fx,S('sand')-.2,wind(1.5),.4)
f=S('town')+.55;add(fx,f,boom(1.0),.4);add(fx,f,crowdm(1.4),.45);[add(fx,f+i*.08,ding(q),.12) for i,q in enumerate((784,988,1175))]
add(fx,S('off')+1.5,clang(1200)[:7000]*np.linspace(1,0,7000),.1);add(fx,S('off')+1.9,bell(),.1)
wheelrun(S('dont')-.3,S('chg')-.4,11,.09);steps(S('dont')-.3,E('dont')+.1,3.6,.2)
f=S('chg')-.28;add(fx,f,boom(1.3),.6);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.2),.6)
add(fx,S('nail')+.5,pop(260),.4);add(fx,S('nail')+1.05,ding(1175),.12)
for i in range(4):add(fx,S('net')+.68+i*.17,boing(150+i*40),.35)
steps(S('lady'),S('lady')+1.5,3.4,.3);steps(S('lady2')-.1,E('lady2'),3.2,.25);add(fx,E('lady2')-.35,slide(420,190,.5),.12)
add(fx,S('port')+.35,whoosh(.4,14),.3);wheelrun(S('port'),E('port')+.4,16,.1);add(fx,S('port')+1.62,bell(),.16);add(fx,S('port')+1.62,splash(1.1),.14);add(fx,S('port')+1.7,bird(2600),.07)
for t in(.0,.6,1.2):add(fx,S('now')+t,pop(300+t*100),.22)
add(fx,S('shake')+.5,step(),1.0);add(fx,S('shake')+.5,pop(200),.4)
TU=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(74,.5),(71,.5),(67,1),(None,.5),(69,.5),(72,.5),(76,.5),(77,1),(76,.5),(74,.5),(72,1),(None,1),(76,.5),(77,.5),(79,1),(76,.5),(72,.5),(74,1),(67,.5),(71,.5),(72,1),(None,1))
bounce(0,S('door2')-.35,1,128,TU);bounce(S('frank')-.1,S('date2')-.25,1,128,TU);bounce(S('fast')-.1,S('fast2')-.4,1,160,TU);bounce(S('ex')-.1,S('g2')-.3,1,128,TU)
t=S('wire')-.1
while t<S('g3')-.5:add(mu,t,pizz(45+(int((t-S('wire')+.1)/.3)%4)*3),.18);t+=.3
bounce(S('g3')-.1,E('c2')+.1,1,128,TU)
# night: piano, silent for the shadow and before the big lines
q=[((48,55,64),76),((45,52,60),72),((53,57,60),69),((55,59,62),74)]
GAP=[(E('shad')-.2,E('nots')+.2),(S('c98')-.6,E('c98')+.2),(S('sand')-.3,E('sand')+.2)]
t=S('night')-.3;k=0
while t<E('dont')-.2:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.16)
        add(mu,t+1.2,piano(h),.13);add(mu,t+1.8,piano(h+3 if k%2 else h-2),.09)
        for n in c:add(mu,t,pad(n,2.6),.03)
    k+=1;t+=2.4
add(fx,E('shad')+.35,piano(36,1.8),.3)
for n in(48,55,60,64,67,72):add(mu,E('dont')+.05,pad(n,2.4),.07)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,E('dont')+.1+j*.16,piano(n),.2)
bounce(S('chg')-.2,S('port')+1.5,1,128,TU);bounce(S('port')+1.6,S('now')-.55,1,128,TU)
for j,n in enumerate((60,64,67)):add(mu,S('now')-.3+j*.45,piano(n),.14)
bounce(S('shake')-.1,E('shake')+.1,1,128,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c5')+.25+j*.09,pizz(n),.3)
add(mu,E('c5')+.7,tuba(36,.35),.4)
finish()
