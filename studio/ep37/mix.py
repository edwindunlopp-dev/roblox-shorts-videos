import os;H=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(H,'../town/sound.py')).read());exec(open(os.path.join(H,'../town/laugh.py')).read())
TW=((72,.5),(76,.5),(79,1),(76,.5),(72,.5),(77,.5),(74,.5),(71,1),(None,1),(74,.5),(77,.5),(81,1),(79,.5),(76,.5),(74,.5),(76,.5),(72,1),(None,1))
for i in ('once','wait','day','wave','glen','a1','a1b','a2','a3','night','new','bday','back','cards','boss'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.16)
for i in ('s1','s4','s5'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
for t in (.6,1.8,15.2,16.6,S('back')+.4,S('cards')+.5):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def squeak(f=2100):x=tt(.09);return np.sin(2*np.pi*(f+300*np.sin(2*np.pi*9*x))*x)*np.sin(np.pi*x/.09)
# class
for i in range(5):add(fx,S('once')+.2+i*.27,tick(),.18)
add(fx,E('kid')+.55,tick(),.5);add(fx,E('kid')+.68,tick(),.3)
add(fx,E('kid')+.16,crowdl(1.1,7,seed=5),.30)
add(fx,S('time')-.05,ding(1319),.12)
# restaurant
def clink(f=2600):x=tt(.3);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(18+8*k)) for k in(1,1.47,2.1))/3
add(fx,S('wait')+.35,clink(),.15);add(fx,S('wait')+.6,clink(3000),.1)
add(fx,E('you')+.03,bonk(),.35)
add(fx,S('day')-.05,crowdm(1.5),.45);[add(fx,S('day')+i*.09,ding(q),.12) for i,q in enumerate((784,988,1175,1568))]
add(fx,S('wave')+1.15,slide(520,300,.45),.09);add(fx,S('coin')-.05,ding(1760),.16);add(fx,S('coin')+.06,ding(2093),.13)
# fire
def crackle(d):
    n=int(d*SR);o=lp(R.normal(size=n),40)*1.2
    for i in range(int(d*16)):
        j=R.integers(0,n-900);o[j:j+900]+=R.normal(size=900)*np.exp(-np.arange(900)/140)*(.3+R.random()*.7)
    x=np.arange(n)/SR;return o*np.minimum(1,x*8)*np.minimum(1,(d-x)*5)
add(fx,S('glen')-.1,crackle(E('want')-S('glen')+.2),.14)
for i in range(4):add(fx,S('save')+.1+i*.39,step(),.3)
add(fx,S('s2')-.28,pop(330),.35)
# cake
c=S('a1')+1.3;add(fx,c-.02,slide(700,260,.3),.12);add(fx,c+.28,splash(.8),1.0);add(fx,c+.28,bonk(),.6)
for i in range(5):add(fx,c+.6+i*.2,squeak(900),.04)
add(fx,S('a1b')-.1,ding(988),.12);add(fx,S('a1b')+.05,crowdm(1.2),.18)
# antarctica
def wind(d):x=tt(d);return whoosh(d,60)*(.7+.3*np.sin(2*np.pi*.7*x))
add(fx,S('a2')-.1,wind(E('s3')-S('a2')+.4),.3)
for i in range(8):add(fx,S('a2b')+.05+i*.15,step(),.18)
add(fx,S('s3')-.05,pop(520),.35);add(fx,E('s3')-.05,squeak(1500),.08)
# hypnosis
x=tt(3.0);add(fx,S('a3')-.05,np.sin(2*np.pi*(300+90*np.sin(2*np.pi*.6*x))*x/1.0)*np.minimum(1,x*3)*np.minimum(1,(3-x)*3),.03)
for i in range(3):add(fx,S('a3')+.3+i*.87,ding(660),.08)
add(fx,S('a3b')+.35,bonk(),.25);add(fx,S('a3b')+1.0,clang(700),.12);add(fx,E('a3b')+.15,ding(1568),.12)
# night
t=S('night')-.2
while t<S('new')-.8:
    if not(S('j3')-.4<t<S('j4')-.2 or S('j6')-.3<t<E('j6')):add(fx,t,cricket(),.035)
    t+=1.45
for i in range(6):add(fx,S('night')+i*.33,step(),.2)
for i in range(4):add(fx,S('some')+.05+i*.32,tick(),.35)
for i in range(4):add(fx,S('some')+.4+i*.35,squeak(),.05)
add(fx,S('some')+1.65,ding(1175),.16);add(fx,S('some')+1.65,tick(),.6)
add(fx,S('j3')+.55,tick(),.45);add(fx,S('j3')+.68,tick(),.25)
l=crowdl(E('j6')-S('j6')+.1,7,seed=5);add(fx,S('j6')-.2,lp(l,14),.22)
# new sign
f=S('new')+.45;add(fx,f,boom(1.4),.7);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(1.1),.5)
add(fx,S('bday')+.4,clink(),.13);add(fx,E('you2')+.03,bonk(),.35)
add(fx,S('back')+1.2,pop(600),.35);add(fx,S('back')+1.72,ding(1760),.15);add(fx,S('back')+1.83,ding(2093),.12)
for i in (0,.35):add(fx,S('cards')+.3+i,brush(),.3)
add(fx,E('love')+.1,tick(),.6)
add(fx,S('s5')-.35,slide(260,620,.28),.12)
add(fx,E('s5')+.12,bonk(),.25)
# music
bounce(0,S('kid')-.3,1,130,TW);bounce(S('time')-.05,S('you')-.1,1,130,TW);bounce(S('day')-.1,S('s2')-.35,1,130,TW)
bounce(S('want')+.1,S('a3')-.15,1,130,TW)
t=S('a3')-.05;q=0
while t<S('a3b')-.2:add(mu,t,pizz(48+[0,3,6,3][q%4]),.2);t+=.29;q+=1
bounce(S('a3b')-.05,E('a3b')+.7,1,130,TW)
q=[((57,60,64),72),((53,57,60),69),((48,55,60),76),((55,59,62),74)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b-1.2:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.28,piano(h),.12*g);add(mu,t+1.95,piano(h+(3 if k%2 else -2)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.6),.03*g)
        k+=1;t+=2.56
slow(S('night')-.1,E('j6')-.2)
# silence, "Mom?", silence, "Yes, Glenn?", then it opens up
for j,n in enumerate((53,60,65,69,72)):add(mu,E('yes')-.05+j*.2,piano(n),.17)
for n in (41,53,57,60):add(mu,E('yes')-.05,pad(n,2.4),.05)
bounce(f+.15,S('you2')-.1,1,130,TW);bounce(S('back')-.1,S('cards')-.2,1,130,TW)
slow(S('cards')-.1,E('cards')+.9,.9)
bounce(S('boss')-.05,S('love')-.1,1,130,TW)
for j,n in enumerate((60,64,67,72)):add(mu,E('s5')+.55+j*.09,pizz(n),.3)
add(mu,E('s5')+.97,tuba(36,.35),.4)
finish()
