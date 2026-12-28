import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def click():x=tt(.03);return lp(R.normal(size=len(x)),2)*np.exp(-x*160)
def shopbell():
    o=np.zeros(int(1.2*SR))
    for d,f in((0,2100),(.12,2500),(.26,2100)):
        q=ding(f)[:int(.8*SR)];j=int(d*SR);o[j:j+len(q)]+=q
    return o*np.minimum(1,(1.2-tt(1.2))*4)
def clink():x=tt(.25);return (np.sin(2*np.pi*3100*x)+.6*np.sin(2*np.pi*4700*x))*np.exp(-x*26)
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def horn(n,d):x=tt(d);return np.tanh(2*(np.sin(2*np.pi*m(n)*x)+.5*np.sin(4*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)))*np.minimum(1,x*30)*np.minimum(1,(d-x)*20)
def fiddle(n,d):x=tt(d);p=(m(n)*x+.012*np.sin(2*np.pi*6*x))%1;return lp(2*p-1,5)*np.minimum(1,x*15)*np.minimum(1,(d-x)*15)
for i in('orch','elev','cous','nina','al','thu','bush','party','wed','lift','orc3','tues','now','nb'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
add(fx,S('c1')-.02,crowdm(1.0),.5);add(fx,S('c1'),pop(420),.35)
add(fx,.1,clink(),.12);add(fx,1.2,bird(3000),.05);add(fx,1.45,bird(3400),.04)
# one triangle
tri=S('orch2')+1.6;add(fx,tri,ding(2637),.4);add(fx,tri+.02,ding(3951),.15)
add(fx,S('orch')+.1,tick(),.3);add(fx,S('orch')+.3,tick(),.3)
add(fx,S('elev')+1.2,click(),.4);steps(S('elev')+1.2,S('elev')+2.2,3.4,.2);add(fx,S('elev2')+.1,slide(260,180,.6)*.4+lp(R.normal(size=int(.6*SR)),6)*np.hanning(int(.6*SR)),.2)
add(fx,S('cous')+1.5,cricket(),.06);steps(S('cous2')-.1,S('cous2')+1.3,4,.3);add(fx,E('cous2')-.1,bonk(),.2)
add(fx,E('nina2')-.9,whoosh(.9,30),.12)
add(fx,S('al')+1.9,tick(),.3);add(fx,S('al')+2.2,tick(),.3);add(fx,S('al2')+.9,clink(),.25)
add(fx,E('thu')+.02,pop(240),.45);add(fx,E('thu')+.15,engine(1.6,58),.5);add(fx,E('thu')+.2,slide(900,1300,.18),.1);add(fx,S('thu2')+.4,horn(65,.25),.05)
for t in(.5,1.4,2.2):add(fx,S('bush')+t,cricket(),.05)
add(fx,S('bush2')-.6,brush(),1.0);add(fx,S('bush2')-.55,pop(520),.4);steps(E('bush2')-.1,E('bush2')+.5,3.5,.25)
add(fx,S('party')-.05,pop(700),.4);add(fx,S('party')-.05,slide(500,1100,.35),.1);add(fx,S('party2')+.0,slide(700,180,1.0),.09)
for i in('two','still','see'):add(fx,S(i)-.3,cricket(),.04)
add(fx,E('two')+.1,clink(),.2);add(fx,S('s3')+.65,pop(300),.3)
for i in range(4):add(fx,S('s3')-.2+i*.28,brush(),.3)
# the clock is alone for a moment
for i in range(5):add(fx,E('say')+.05+i*.5,tick(),.1)
for i in range(4):add(fx,E('when')+.1+i*.45,tick(),.4)
add(fx,E('when')+.85,bird(3000),.08);add(fx,E('when')+1.0,bird(3400),.06)
add(fx,S('morn')-.18,piano(36,1.8),.35)
add(fx,S('lock')+.5,click(),.9);add(fx,S('lock')+.62,clink(),.12)
a=S('lock')+1.05
for i in range(22):add(fx,a+1.9*(i/22)**.8,tick(),.22)
add(fx,a+1.6,bird(2900),.09);add(fx,a+1.8,bird(3300),.07)
add(fx,S('two2')-.7,shopbell(),.3);steps(S('two2')-.6,S('two2')+.1,3.4,.3)
steps(E('two2')+.5,S('l12')-.2,2.4,.2)
add(fx,E('e12')+.5,step(),.4);add(fx,S('both')+1.75,clink(),.35);add(fx,S('both')+1.85,clink(),.25)
f=S('chg')-.33;add(fx,f,boom(1.3),.6);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.2),.6)
[add(fx,S('wed')+.9+i*.12,ding(q),.12) for i,q in enumerate((1047,1319,1568))];add(fx,S('wed')+.9,crowdm(.9),.25)
add(fx,S('lift')+.4,ding(1319),.2);add(fx,S('lift')+.45,slide(160,240,.6),.12);add(fx,S('lift')+1.0,crowdm(1.2),.4);add(fx,S('lift2')+.4,slide(240,160,.6),.12);add(fx,E('lift2')-.1,ding(988),.15)
# the whole orchestra, badly
a,b=S('orc3')-.1,S('orc4')-.1
t=a;k=0
while t<b:
    for n in(60,66,71):add(fx,t,horn(n+(k*5)%7-3,.24),.04)
    for n in(74,75,81):add(fx,t+.06,fiddle(n+(k*3)%5,.26),.16)
    add(fx,t,tuba(38+(k*4)%9,.2),.22);add(fx,t+.13,bonk(),.3);t+=.24;k+=1
t=b
while t<E('orc4'):
    add(fx,t,fiddle(75+(k*3)%6,.26),.035);add(fx,t,tuba(38+(k*4)%9,.2),.06);t+=.26;k+=1
add(fx,E('orc4')+.08,ding(2637),.22)
add(fx,S('tues')-.05,shopbell(),.22);steps(S('tues'),S('tues')+1.1,5,.22)
add(fx,E('three')+.1,clink(),.15);add(fx,S('sit')-.25,slide(170,150,.45)*.5+lp(R.normal(size=int(.45*SR)),20)*np.hanning(int(.45*SR))*2,.2)
add(fx,E('sit')+.1,step(),.5)
add(fx,S('now')+.2,brush(),.4);add(fx,S('c5')-.45,pop(240),.4);add(fx,S('c5')-.35,crowdm(.35),.25);steps(E('c5')+.1,E('c5')+.9,7,.35);add(fx,E('c5')+.1,slide(400,900,.35),.1)
TU=((72,1),(76,.5),(79,.5),(81,1),(79,1),(77,.5),(76,.5),(74,1),(None,1),(71,.5),(74,.5),(77,1),(76,.5),(74,.5),(72,1),(67,1),(72,.5),(74,.5),(76,1),(None,1),(79,.5),(76,.5),(72,1),(74,.5),(71,.5),(72,1),(None,1))
bounce(0,S('orch2')-.1,1,116,TU);bounce(S('elev')-.3,S('cous')+1.3,1,116,TU);bounce(S('cous2')-.1,S('want')-.2,1,116,TU)
for j,n in enumerate((60,64,67,71)):add(mu,S('want')+j*.45,piano(n),.14)
bounce(S('thu')-.1,E('thu')-.0,1,116,TU);bounce(E('thu')+.15,S('bush')-.3,.9,150,TU)
t=S('bush')-.1
while t<S('bush2')-.7:add(mu,t,pizz(45+(int((t-S('bush')+.1)/.28)%4)*3),.2);t+=.28
bounce(S('party')-.1,S('party2')-.2,1,116,TU)
for j,n in enumerate((67,64,60,55)):add(mu,S('party2')+j*.32,pizz(n),.16)
# night
q=[((45,52,60),76),((53,57,60),72),((48,55,64),79),((43,50,59),74)]
GAP=[(S('soft')-.7,S('soft')-.1),(E('soft')+.1,S('lock')-.3),(E('two2')-.1,S('l12')-.1)]
t=S('night')-.2;k=0
while t<S('chg')-1.0:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.16)
        add(mu,t+1.25,piano(h),.13);add(mu,t+1.9,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n,2.6),.03)
    k+=1;t+=2.5
for n in(48,55,60,64,67):add(mu,S('both')-.3,pad(n,3),.05)
bounce(S('chg')-.2,S('orc3')-.2,1,116,TU);bounce(S('tues')-.1,S('three')-.15,.9,116,TU)
for n in(48,55,60,64,67,72):add(mu,E('sit')+.05,pad(n,1.6),.07)
for j,n in enumerate((60,64,67,72,76)):add(mu,S('sit')-.2+j*.24,piano(n),.17)
bounce(S('now')-.1,S('c5')-.5,1,116,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c5')+.3+j*.09,pizz(n),.3)
add(mu,E('c5')+.8,tuba(36,.35),.4)
finish()
