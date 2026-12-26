import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();return n*(.6+.4*np.sin(2*np.pi*.5*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bleat():x=tt(.75);f=430-60*x;p=2*np.pi*np.cumsum(f*(1+.05*np.sin(2*np.pi*9*x)))/SR;return lp(np.sign(np.sin(p))*.5+np.sin(p),9)*(.6+.4*np.sin(2*np.pi*9*x))*np.minimum(1,x*25)*np.minimum(1,(.75-x)*8)
def clap(d,n):
    o=np.zeros(int(d*SR)+4000)
    for i in range(n):
        a=int(R.random()*d*SR);x=tt(.03);c=R.normal(size=len(x));c=(c-lp(c,6))*np.exp(-x*160);o[a:a+len(c)]+=c*(.4+R.random()*.6)
    return o
for i in ('mow','paint','son','aw','giv','im','ice','runs','plane','par','save','weeks','hole','pson','paw','pgoat','fell'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in ('dm1','dm2','dm3','dm4'):add(fx,S(i)-.02,crowdm(1.05),.5);add(fx,S(i),pop(420),.35)
add(fx,.02,pop(520),.4);add(fx,.1,ding(1568),.1)
for t in (.7,1.6,4.1,16.2,21.5,24.3,25.5,31.0,95.8,100.2):add(fx,t,bird(3000+R.random()*600),.045);add(fx,t+.2,bird(3400),.035)
add(fx,S('mow')-.05,engine(1.35,82),.3)
for i in range(3):add(fx,S('paint')+.05+i*.33,lp(R.normal(size=9000),20)*np.hanning(9000),.6)
add(fx,S('son')+.1,pop(640),.3)
add(fx,S('aw')-.05,clap(1.9,260),.35);add(fx,S('aw')+.1,ding(1319),.12)
add(fx,E('ok')-.05,step(),.4);add(fx,E('ok')+.08,step(),.4)
add(fx,S('goat')-.2,bonk(),.35);add(fx,S('goat')+.62,bleat(),.22)
add(fx,S('im')-.25,engine(1.0,60),.18);add(fx,S('im')+.35,slide(700,560,.18),.12)
add(fx,S('ice')-.1,wind(3.9),.35)
f=S('ice')-.12+1.25
add(fx,f-.35,clang(2400)[:9000]*np.linspace(1,0,9000),.18);add(fx,f+.05,bonk(),.6);add(fx,f+.1,splash(1.0),.6)
add(fx,S('norm')+.1,splash(.9),.4);add(fx,S('norm')+.35,ding(1175),.1)
add(fx,S('runs')+.4,splash(.4),.18);add(fx,S('runs')+1.4,splash(.4),.18);add(fx,S('july')-.15,tick(),.4)
add(fx,S('plane')-.1,engine(2.5,96),.3)
add(fx,S('smoke')-.5,engine(.7,70),.3)
for i in range(3):add(fx,S('smoke')+.1+i*.27,pop(190-i*30),.5)
add(fx,E('smoke')-.1,slide(900,260,.8),.07)
add(fx,S('par')-.1,clap(4.4,420),.2);add(fx,S('par')-.1,crowdm(1.7),.3);add(fx,S('corn')-.12,pop(300),.55);add(fx,S('corn'),ding(1568),.12)
add(fx,S('save')+.15,pop(520),.35);add(fx,E('save')-.35,boom(.6),.25)
for i in range(7):add(fx,S('weeks')+i*.22,step(),.25)
for i in range(5):add(fx,S('care')-.2+i*.3,tick(),.35)
h=S('hole')-.3+1.05
add(fx,h+.12,slide(900,220,.5),.16);add(fx,h+.66,bonk(),.7);add(fx,S('two')-.4,slide(240,420,.45),.12)
for t in np.arange(S('night')-.2,S('cold')-.6,1.15):add(fx,t,cricket(),.045)
for t in np.arange(S('know')-.6,S('saw')+.3,1.15):add(fx,t,cricket(),.045)
for t in np.arange(E('on')+.7,S('sign')-.5,1.3):add(fx,t,cricket(),.035)
add(fx,S('cold')-.2,wind(E('just')-S('cold')+.5),.4);add(fx,S('just')+.2,bonk(),.35)
for i in range(3):add(fx,S('just')+1.0+i*.2,step(),.35)
add(fx,S('medal')-.1,crowdm(2.0),.35);add(fx,S('medal')-.1,clap(2.0,260),.25);add(fx,S('mom'),pop(300),.2)
for i in range(4):add(fx,S('stand')-.2+i*.33,lp(R.normal(size=8000),20)*np.hanning(8000),.5)
add(fx,S('saw')+.85,wind(1.7),.35)
add(fx,S('forty')-.2,wind(E('on')-S('forty')+.6),.4)
for i in range(30):add(fx,S('forty')+.75+i*.075,step(),.35*(1-i/34))
add(fx,S('forty')+.8,crowdm(1.6),.4)
for i in range(6):add(fx,S('on')-.4+i*.2,step(),.8)
g=S('sign')-.1
add(fx,g,boom(1.2),.6);[add(fx,g+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,g+.1,crowdm(1.1),.5)
add(fx,S('pson')+1.9,pop(260),.4);add(fx,S('pgoat')+1.3,bonk(),.3)
for i in range(4):add(fx,S('pgoat')+1.45+i*.16,lp(R.normal(size=3000),5)*np.hanning(3000),.35)
w=S('fell')-.2+.85+.42
add(fx,w-.5,slide(800,300,.45),.13);add(fx,w,splash(1.3),1.0);add(fx,w,boom(.7),.35)
add(fx,S('one')-.2,splash(.9),.45);add(fx,S('nty')-.05,ding(1568),.13);add(fx,S('dm4'),clap(1.6,220),.2)
A=((79,.5),(76,.5),(79,1),(84,1),(None,.5),(83,.5),(81,.5),(77,.5),(74,1),(None,1),(76,.5),(74,.5),(72,1),(76,1),(79,.5),(81,.5),(79,.5),(74,.5),(72,1),(None,1))
bounce(0,S('ok')-.2,1,130,A);bounce(S('giv')-.05,S('goat')-.25,1,130,A);bounce(S('im')-.25,S('ice')-.1,1,130,A)
def slow(a,b,q,v=1,step_=2.4):
    t=a;k=0
    while t<b-.9:
        c,hh=q[k%len(q)]
        for j,n in enumerate(c):
            if t+j*.3<b:add(mu,t+j*.3,piano(n,min(2.2,b-t+.8)),.15*v)
        if t+1.2<b:add(mu,t+1.2,piano(hh),.12*v)
        if t+1.8<b:add(mu,t+1.8,piano(hh-2 if k%2 else hh+3),.08*v)
        d=min(2.6,b-t+.4)
        for n in c:add(mu,t,pad(n-12,d),.035*v)
        k+=1;t+=step_
q1=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
q2=[((53,57,60),77),((55,59,62),79),((57,60,64),84),((53,57,60),81)]
for j,n in enumerate((57,60,64,69)):add(mu,S('ice')+.0+j*.3,piano(n),.13)
for n in (45,52,57):add(mu,f+.1,pad(n,2.6),.05)
bounce(S('runs')-.05,E('july')+.1,.9,118,A);bounce(S('plane')-.05,S('smoke')-.1,1,138,A)
bounce(S('par')-.05,S('save')-.15,1.1,138,A)
t=S('save')-.05
while t<S('hole')+.55:add(mu,t,pizz(45+(int(round((t-S('save'))/.25))%4)*3),.22);t+=.25
slow(S('night')-.1,S('medal')-.5,q1)
slow(S('medal')-.05,S('know')-.8,q1,.9)
slow(S('know')-.4,S('forty')-.5,q1,.85)
for i in range(8):add(mu,S('forty')+.7+i*.42,heart(),.55)
for n in (41,48,53):add(mu,S('forty')+.6,pad(n,3.2),.06)
slow(E('on')+.55,S('dont')-.35,q2,1)
# silence, then the first "you're welcome" in 27 years
for j,n in enumerate((60,64,67,72,76)):add(mu,E('yw')+.05+j*.13,piano(n,2.4),.17)
for n in (48,55,60,64):add(mu,E('yw')+.05,pad(n,1.5),.06)
bounce(g+.25,S('plum')-.05,1,132,A);bounce(S('pgoat')-.1,w-.55,1,132,A);bounce(S('one')-.3,S('nty')-.1,1,132,A)
for j,n in enumerate((60,64,67,72)):add(mu,E('dm4')+.1+j*.09,pizz(n),.3)
add(mu,E('dm4')+.5,tuba(36,.35),.4)
finish()
