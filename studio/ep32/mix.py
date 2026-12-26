import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def horn():x=tt(.34);return np.tanh(1.5*(np.sin(2*np.pi*392*x)+np.sin(2*np.pi*494*x)))*np.minimum(1,x*60)*np.minimum(1,(.34-x)*25)
def wst(d=.45):x=tt(d);return np.sin(2*np.pi*(2350*x+18*np.sin(2*np.pi*32*x)/3))*np.minimum(1,x*60)*np.minimum(1,(d-x)*20)
for i in ('ele','tug','spe','im','car','loo','los','ask','sig','mr2','oh','tro','rac','din','pri'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('t1','t2','t3','t5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.5,S('jus')+.3,S('los')+.4,S('sig')+.7,S('din')+.4):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
add(fx,S('t1')-.12,wst(.25),.12)
for i in range(14):add(fx,S('may')-.03+i*.045,pop(300+i*35),.28)
for t in (S('ele')+.2,S('ele')+.9,S('may')+1.2):add(fx,t,tick(),.3)
for t in (0,.8,1.6,2.4):add(fx,S('tug')+t,slide(150,180,.5),.06)
add(fx,S('mai')+.1,brush(),.6);add(fx,S('mai')+.35,ding(1319),.12)
add(fx,E('kat')+.08,ding(1568),.14);add(fx,E('bea')+.05,crowdm(.4),.2)
for i in range(9):add(fx,S('im')+1.4+i*.2,step(),.25)
for i in range(7):add(fx,S('eve')+i*.17,step(),.3)
add(fx,S('jus')+1.15,pop(520),.35)
# race 1
a=E('car')+.1;add(fx,a-.02,wst(.4),.14)
for i in range(10):add(fx,a+.05+i*.11,step(),.35)
add(fx,a+.95,ding(1568),.12);add(fx,S('pho')-.2,tick(),.6);add(fx,S('pho')-.18,whoosh(.12,3),.3);add(fx,S('pho')+.45,bonk(),.3);add(fx,S('t2')-.12,bonk(),.6)
for n,t in ((1047,0),(1319,.1),(1568,.2)):add(fx,S('loo')-.05+t,ding(n),.13)
for i in range(4):add(fx,S('nin')-.03+i*.07,pop(360+i*70),.4)
add(fx,S('cac')+.45,pop(240),.45)
add(fx,S('los')+1.2,bonk(),.4)
for k in (3,1,0,2,6,4,8,5,7):add(fx,E('los')+.12+.3+k*.11,bonk(),.22)
for t in (S('mid')-.2,S('mid')+1.1,S('ask')+.7,S('slo')+.2,S('one')+.2,S('beh')+.3,S('nic')+.6,S('mad')+.5,S('but')+.9,E('but')+.3,S('hap')+.6,E('wai')+.5,S('sti')-.3):add(fx,t,cricket(),.05)
for i in range(6):add(fx,S('slo')+1.0+i*.36,step(),.28)
for i in range(5):add(fx,S('hom')+.1+i*.55,brush(),.4)
P0=S('one')+.35;P1=S('beh')+.75
add(fx,P0,whoosh(.2,8),.22);add(fx,P0+.14,pop(300),.25);add(fx,P1,whoosh(.45,16),.25);add(fx,P1+.55,ding(1175),.1)
for i in range(4):add(fx,S('two')+i*.33,step(),.25)
add(fx,S('sti')-.05,pop(420),.2)
f=S('sig')+.55;add(fx,f,boom(1.2),.6);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.2),.55)
add(fx,S('mr2')+1.15,ding(1760),.12);add(fx,S('mr2')+1.95,pop(230),.4)
o=S('oh')-.1+.62;add(fx,o,slide(300,1500,.7),.12);add(fx,o,pop(600),.5)
for i in range(3):add(fx,S('oh')+1.55+.28+i*.08,bonk(),.5)
add(fx,S('oh')+1.85,boom(.5),.35)
for n,t in ((784,.1),(988,.2),(1175,.3),(1568,.42)):add(fx,S('tro')+t,ding(n),.14)
add(fx,E('spl')+.03,pop(230),.4)
# race 2
add(fx,S('rac')+1.12,wst(.35),.15);a=S('rac')+1.25
while a<S('bac')+.5:add(fx,a,step(),.38);add(fx,a+.06,step(),.2);a+=.17
add(fx,S('bac')+.6,brush(),1.0);add(fx,S('bac')+.72,brush(),.7);add(fx,S('bac')+1.0,whoosh(.3,14),.12)
for i in range(3):add(fx,E('bac')+.25+i*.5,step(),.14)
add(fx,E('bac')+1.45+.38,bonk(),.35);add(fx,S('san')-.3,pop(480),.3)
add(fx,S('pcw')-.12,engine(1.9,40),.25);add(fx,S('pcw')+.75,ding(1568),.18);add(fx,S('pcw')+.72,crowdm(1.2),.6);add(fx,S('pcw')+.8,horn(),.12);add(fx,S('pcw')+.72,boom(.8),.35)
for i in range(4):add(fx,S('din')+i*.52,step(),.2)
add(fx,E('tie')-.2,step(),.35);add(fx,E('tie')-.12,step(),.3)
add(fx,S('pri')+1.3,slide(400,900,.35),.08)
for i,q in enumerate((784,988,1175,1568)):add(fx,S('t5')-.42+i*.07,ding(q),.16)
k=E('t5')+.4;add(fx,k,pop(260),.35);k2=E('t5')+1.65;add(fx,k2,pop(230),.35);add(fx,k2+.28,horn(),.2)
TA=((72,.5),(76,.5),(79,.5),(76,.5),(81,1),(79,.5),(None,.5),(77,.5),(81,.5),(79,.5),(77,.5),(74,1),(None,1),(76,.5),(77,.5),(79,.5),(84,.5),(83,1),(79,.5),(None,.5),(81,.5),(79,.5),(77,.5),(74,.5),(72,1),(None,1))
bounce(0,E('bea')+.1,1,136,TA);bounce(S('im')-.1,S('jus')-.1,.9,136,TA)
for i,n in enumerate((60,64,67)):add(mu,S('jus')+i*.3,pizz(n),.25)
bounce(S('car')-.1,E('car')+1.35,1,148,TA);bounce(S('t2')-.05,E('cac')+.05,1,136,TA);bounce(S('los')-.05,S('los')+1.15,.8,120,TA);bounce(S('t3')-.1,E('t3')+.2,1,136,TA)
q=[(57,60,64,72),(53,57,60,69),(48,55,64,67),(55,59,62,71)]
t=S('mid')-.3;j=0
while t<S('hap')-1.5:
    c=q[j%4];lo=P1-.4<t<S('sto')+.3
    for i,n in enumerate(c[:3]):add(mu,t+i*.32,piano(n),.05 if lo else .14)
    if not lo:add(mu,t+1.28,piano(c[3]),.12);add(mu,t+1.9,piano(c[3]-3),.08)
    for n in c[:3]:add(mu,t,pad(n-12,2.7),.03)
    j+=1;t+=2.56
# silence for the question; the answer is the lantern
w=E('wai')+.12
for i,n in enumerate((60,64,67,72,76,79)):add(mu,w+i*.13,piano(n),.15)
for n in (48,55,60,64):add(mu,w,pad(n,3),.05)
bounce(S('sig')-.05,E('spl')-.1,1,136,TA);bounce(S('rac')-.1,S('bac')+.5,1,156,TA)
for i,n in enumerate((60,64,67,72)):add(mu,S('san')+.1+i*.12,piano(n),.12)
bounce(S('pcw')-.05,S('din')-.15,1,148,TA)
t=S('din')-.05;j=2
while t<E('tie')+.1:
    c=q[j%4]
    for i,n in enumerate(c[:3]):add(mu,t+i*.3,piano(n),.13)
    for n in c[:3]:add(mu,t,pad(n-12,2.5),.03)
    j+=1;t+=2.4
for i in range(6):add(mu,S('pri')+i*.2,pizz(55+i%2*4+i),.2)
bounce(S('t5')-.05,E('t5')+.35,1,136,TA)
for i,n in enumerate((60,64,67,72)):add(mu,k+.15+i*.12,pizz(n),.3)
add(mu,k2+.75,tuba(36,.35),.4)
finish()
