import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def crunch(g=1):
    o=np.zeros(int(.3*SR))
    for d,k in((0,3),(.05,5),(.11,4),(.17,6)):
        n=int(.07*SR);j=int(d*SR);o[j:j+n]+=lp(R.normal(size=n),k)*np.exp(-tt(.07)*50)
    return o/abs(o).max()*g
def chop():x=tt(.18);return np.sin(2*np.pi*(260*np.exp(-x*20)+110)*x)*np.exp(-x*28)+.5*lp(R.normal(size=len(x)),4)*np.exp(-x*60)
def glass(f=2350):x=tt(1.4);return (np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*1.503*x))*np.exp(-x*4)
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def horn(n,d):x=tt(d);return np.tanh(2*(np.sin(2*np.pi*m(n)*x)+.5*np.sin(4*np.pi*m(n)*x)))*np.minimum(1,x*30)*np.minimum(1,(d-x)*20)
def tummy():x=tt(.9);f=70+25*np.sin(2*np.pi*3.1*x)+12*np.sin(2*np.pi*11*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*(.6+.4*np.sin(2*np.pi*17*x))*np.hanning(len(x))
for i in('park','don','cous','cook','craig','a1','a2','a3','guard','p1','p2','p3','bake','got'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c3','c5'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.35)
add(fx,.9,bird(3000),.05);add(fx,1.2,bird(3400),.04);add(fx,.15,glass(),.05)
add(fx,S('park')-.05,engine(E('park2')-S('park')+.2,50),.25);add(fx,S('park2')+.7,horn(65,.16),.04);add(fx,S('park2')+.95,horn(65,.3),.04)
add(fx,S('don')+1.15,chop(),.9)
for d in(.25,.52,.79):add(fx,S('don2')+d,chop(),.7)
add(fx,S('don3')+.35,ding(3100),.12)
add(fx,S('cook')+.1,glass(),.12);add(fx,S('cook')+1.98,whoosh(.24,12),.12);add(fx,S('plate')-.1,glass(2800),.09)
add(fx,E('craig')-.7,pop(520),.2);add(fx,S('whole')+.6,crunch(),.35);add(fx,S('whole')+.85,crunch(),.3);add(fx,E('whole')-.1,tummy(),.5)
add(fx,S('a1')+.95,ding(1568),.12);add(fx,S('a1b')-.25,crunch(),.7);add(fx,S('a1b')-.02,crunch(),.4)
for t in(.4,1.1,1.8):add(fx,S('a2')+t,cricket(),.05)
steps(S('a2')+.5,S('a2')+2,3.3,.2);add(fx,S('a2b')-.55,pop(700),.4)
# one second of nothing after "Okay."
add(fx,E('ok')+.12,slide(700,240,.35),.10);add(fx,S('faint')+.38,bonk(),.6);add(fx,S('faint')+.36,rumble(.4),.4)
for t in(.6,1.4):add(fx,S('guard')+t,cricket(),.05)
steps(S('night')-.2,S('night')+1.8,2.6,.25)
for i in('m1','m3','m6'):add(fx,S(i)-.4,cricket(),.05)
add(fx,S('m4')-.15,ding(1568),.05);add(fx,S('m6')+1.1,glass(),.13)
add(fx,E('m6')+.3,glass(2100),.12);add(fx,E('m6')+1.0,cricket(),.05)
add(fx,E('w2')+.2,tummy(),.4)
add(fx,E('no')+.85,step(),.4);add(fx,E('no')+1.15,cricket(),.04)
add(fx,E('look')+.22,glass(1760),.16)
add(fx,E('ps')+1.4,crunch(),1.0);add(fx,E('ps')+1.65,crunch(),.7);add(fx,S('ter')-.3,crunch(),.35)
add(fx,E('fin')+.2,crunch(),.35)
f=S('chg')-.38;add(fx,f,boom(1.3),.6);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.2),.6)
for k,d in enumerate((.7,1.05,1.4,1.6)):add(fx,S('p1')+d,horn((60,64,67,62)[k],.22),.045)
add(fx,E('p2')-.75,tummy(),.3);add(fx,E('p2')-.7,pop(240),.3)
[add(fx,S('p3')+i*.12,ding(q),.1) for i,q in enumerate((1047,1319,1568))];add(fx,S('p3')+1.45,slide(700,320,.35),.1)
add(fx,S('bake')+.4,ding(2093),.18)
a=S('c5')-.45
for i in range(7):add(fx,a+i*.045,whoosh(.16,8),.3)
for i in range(6):add(fx,a+.06+i*.05,crunch(),.35)
add(fx,E('c5')+.25,crunch(),.4);add(fx,E('c5')+.5,crunch(),.3)
TU=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(74,1),(67,1),(None,.5),(69,.5),(72,.5),(77,1),(76,.5),(72,.5),(74,1.5),(None,.5),(67,.5),(72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,.5),(71,.5),(67,.5),(72,1.5),(None,1))
B1=120
bounce(0,S('don3')-.1,1,B1,TU);bounce(S('cous')-.1,S('cook')-.15,1,B1,TU)
for j,n in enumerate((60,64,67,72,71,67,64,62)):add(mu,S('cook')-.1+j*.6,piano(n),.13)
bounce(S('craig')-.1,S('whole')-.1,1,B1,TU)
for j,n in enumerate((67,64,60,55)):add(mu,S('whole')+j*.4,pizz(n),.16)
bounce(S('a1')-.1,E('a1')+.1,1,B1,TU)
t=S('a2')-.1
while t<S('a2b')-.7:add(mu,t,pizz(45+(int((t-S('a2')+.1)/.28)%4)*3),.2);t+=.28
bounce(S('a3')-.1,E('c3')+.05,1,B1,TU)
for j,n in enumerate((55,51,48)):add(mu,S('guard')+j*.5,pizz(n),.16)
q=[((48,55,64),79),((45,52,60),76),((53,57,60),72),((43,50,59),74)]
GAP=[(E('m6')+.1,S('soft')-.1),(E('no')+.1,E('look')+.1)]
t=S('night')-.2;k=0
while t<S('chg')-1.2:
    c,h=q[k%4]
    if not any(a<t+.4<b for a,b in GAP):
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.16)
        add(mu,t+1.25,piano(h),.13);add(mu,t+1.9,piano(h-2 if k%2 else h+3),.09)
        for n in c:add(mu,t,pad(n,2.6),.03)
    k+=1;t+=2.5
for n in(48,55,60,64,67):add(mu,E('look')+.2,pad(n,3.4),.055)
for j,n in enumerate((60,64,67,72,76,79)):add(mu,E('look')+.25+j*.3,piano(n),.16)
for n in(53,57,60,64,72):add(mu,S('ps')-.2,pad(n,3.2),.05)
bounce(S('chg')-.2,S('c5')-.5,1,B1,TU)
for j,n in enumerate((60,64,67,72)):add(mu,E('c5')+.7+j*.09,pizz(n),.3)
add(mu,E('c5')+1.2,tuba(36,.35),.4)
finish()
