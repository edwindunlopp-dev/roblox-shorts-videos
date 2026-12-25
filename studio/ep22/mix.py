import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('piz','bread','tree','tess','tape','bin','mail','volc','night','hank','so','sign','p1','p2','p3','work','truck'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('y1','y2','y3','y5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.8,S('piz')+.6,S('tess')+.7,S('tess2')+.5,S('tape')+.8,S('work')+.5):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def creak(d=.6):x=tt(d);return np.sign(np.sin(2*np.pi*np.cumsum(60+50*np.sin(np.pi*x/d))/SR))*np.sin(np.pi*x/d)*.5
add(fx,S('piz2')+.5,pop(300),.3)
add(fx,S('bread2'),lp(creak(1.2),20),.4);add(fx,S('bread')+1.5,pop(260),.25)
for i,q in enumerate((1568,1318,1568,1976)):add(fx,S('tree')+i*.3,ding(q),.09)
add(fx,S('tree2')+1.15,pop(700),.35)
add(fx,S('tess2')-.05,cricket(),.05);add(fx,S('tess2')+.7,cricket(),.05)
add(fx,S('tape')+.1,pop(600),.3)
add(fx,S('bin')+1.0,bonk(),.35);add(fx,S('bin')+1.02,clang(520),.12)
add(fx,S('bin2')-.18,slide(300,700,.25),.08);add(fx,S('bin2')+.05,ding(1568),.14)
add(fx,S('mail')+1.25,bonk(),.3);add(fx,E('mail')+.1,splash(1.2),.14);add(fx,S('mail2')+.95,pop(240),.45)
add(fx,S('volc')-.2,rumble(2.0),.35);add(fx,E('volc'),slide(1200,300,.42),.09);add(fx,E('volc')+.42,splash(.5),.3)
add(fx,E('volc')+.52,boom(1.1),.7);add(fx,E('volc')+.56,slide(300,1300,.4),.1);add(fx,S('volc2')+.02,pop(500),.4)
add(fx,S('night')-.3,engine(2.6,44),.3)
t=S('night')
while t<S('hank')-.4:add(fx,t+.4,cricket(),.05);t+=1.15
for i in range(3):add(fx,S('edie')+i*.9-.4,lp(R.normal(size=9000),16)*np.exp(-tt(9000/SR)*18),1.2)
for i in range(6):add(fx,S('hank')+i*.42,step(),.25)
for i in range(3):add(fx,S('e4')-.1+i*.6,ding(880)[:6000]*np.linspace(1,0,6000),.05)
add(fx,S('so')+.2,bonk(),.25)
fl=S('turn')+1.35+.95;add(fx,fl,whoosh(.7,20),.25);add(fx,fl+.75,ding(1175),.14)
add(fx,S('dad')+2.7,engine(1.9,44),.25);add(fx,S('dad')+3.35,bonk(),.25)
add(fx,S('play')+1.75,bonk(),.35);add(fx,S('play')+1.8,tick(),.6);n=R.normal(size=int((E('h1')-S('play')-1.1)*SR));add(fx,S('play')+1.9,(n-lp(n,9))*np.minimum(1,tt(len(n)/SR)[:len(n)]*8),.022)
add(fx,E('h1')+.85,tick(),.7)
f=S('sign')+.75;add(fx,f,boom(1.2),.7);[add(fx,f+i*.08,ding(q),.2) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.0),.6)
add(fx,S('p1')+1.7,splash(1.9),.22);add(fx,S('p1')+2.3,slide(700,900,.12),.12)
add(fx,S('p2')+.2,splash(.5),.12);add(fx,S('p2')+1.2,ding(1568),.1)
add(fx,S('p3')+.6,whoosh(.7,20),.35);add(fx,E('p3')+.0,lp(creak(.45),20),.5)
c=E('p3')+.42+.24;add(fx,c,boom(1.6),1.1);add(fx,c,lp(R.normal(size=48000),30)*np.exp(-tt(1)*4),1.6);add(fx,c+.1,clang(420),.2)
for i in range(3):add(fx,S('work')+i*1.05+.9,bonk(),.3)
add(fx,E('truck')+.05,pop(230),.4)
bounce(0,S('tree2')+.2);bounce(S('tess')-.2,E('mail')+.1);bounce(S('mail2')+.9,S('volc')-.3,.9)
t=S('volc')-.2
while t<E('volc')-.1:add(mu,t,pizz(43+(int((t-S('volc')+.2)/.24)%4)*2),.24);t+=.24
q=[(0,(57,60,64),76),(2.4,(53,57,60),72),(4.8,(48,55,64),79),(7.2,(55,59,62),74)]
t=S('night')-.1;k=0
def bar(t,k,g=1):
    _,c,h=q[k%4]
    for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*g)
    add(mu,t+1.2,piano(h),.13*g);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09*g)
    for n in c:add(mu,t,pad(n-12,2.6),.035*g)
while t<S('turn')+.6:bar(t,k);k+=1;t+=2.4
t=S('hand')-.1
while t<S('play')-1.4:bar(t,k);k+=1;t+=2.4
bar(E('e5')-.75,2,1.2)
bounce(f+.2,E('p3')-.1);bounce(S('work')-.1,S('truck')-.2,1,132)
for j,n in enumerate((60,64,67,72)):add(mu,E('y5')+.3+j*.09,pizz(n),.3)
add(mu,E('y5')+.75,tuba(36,.35),.4)
finish()
