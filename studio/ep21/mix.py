import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def horn(n,d,bend=0,wob=.012):
    x=tt(d);f=m(n)*(1+bend*x/d)*(1+wob*np.sin(2*np.pi*5.6*x)*np.minimum(1,x*4));p=2*np.pi*np.cumsum(f)/SR
    o=sum(np.sin(k*p)*a for k,a in((1,1),(2,.8),(3,.6),(4,.42),(5,.28),(6,.18),(7,.1)))/3
    return o*np.minimum(1,x*45)*np.minimum(1,(d-x)*22)
def crack(d=.12):x=tt(d);return np.sin(2*np.pi*(900+2600*x/d)*x)*np.sin(np.pi*x/d)
def shutter():return np.concatenate([lp(R.normal(size=1400),3)*np.linspace(1,0,1400),np.zeros(2600),lp(R.normal(size=2200),4)*np.linspace(1,0,2200)])
def squeak(f=1500):x=tt(.16);return np.sin(2*np.pi*(f+900*x/.16)*x)*np.sin(np.pi*x/.16)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*np.sin(np.pi*x/d)
for i in('shw','dia','bike','tues','pho','gil','tent','isl','night','ask','new','run','push','slow','sgn','dia2','bk2'):add(fx,max(0,S(i)-.17),whoosh(.24,12),.16)
for i in('ro1','ro2','ro5'):add(fx,S(i)-.02,crowdm(1.1),.5);add(fx,S(i),pop(420),.3)
for i in range(4):add(fx,.9+i*.16,bonk(),.3);add(fx,.95+i*.16,squeak(700+i*120),.06)
for t in(.3,6.4,16.8,84.0,92.5,94.2):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.035)
for a,b in((S('shw')-.05,S('dia')-.05),(S('shw2')-.1,S('dia2')-.1)):x=tt(b-a);n=R.normal(size=len(x));add(fx,a,(n-lp(n,6))*np.minimum(1,x*12)*np.minimum(1,(b-a-x)*10),.03)
add(fx,E('shw')-.1,squeak(1300),.12);add(fx,E('dia')-.1,slide(500,300,.3),.08)
for i in range(5):add(fx,S('bike')+.1+i*.2,tick(),.25)
add(fx,S('bike')+.4,ding(2093),.1);add(fx,S('bike')+.55,ding(2093),.1);add(fx,S('bike')+1.2,clang(420),.4);add(fx,S('bike')+1.22,boom(.5),.35)
add(fx,S('split')+.75,pop(520),.25);add(fx,S('tues')-.02,slide(300,900,.4),.06);add(fx,S('tues')+.1,crowdm(1.1),.3)
for i in range(7):add(fx,S('tues')+i*.18,step(),.2)
add(fx,S('gap')+1.45,pop(300),.3)
add(fx,E('gil')-.02,horn(72,.32),.16)
for n in(60,64,67,72,76):add(fx,S('nine')-.35,horn(n,.7),.075);add(fx,E('nine')-.05,horn(n,.32),.07)
for i in range(8):
    for n in((60,64,67) if i%2 else (59,62,67)):add(fx,S('want')+i*.18,horn(n,.17),.03)
add(fx,S('tent')+.1,pop(560),.2);add(fx,S('forty')-.25,slide(120,420,.4),.25);add(fx,S('forty')-.05,pop(260),.45)
for i in range(5):add(fx,S('forty')+.1+i*.13,pop(420+i*60),.2)
x=tt(E('isl2')-S('isl')+.4);n=lp(R.normal(size=len(x)),30);add(fx,S('isl')-.1,n/abs(n).max()*(.6+.4*np.sin(2*np.pi*.6*x)),.09)
for i in range(3):add(fx,S('isl')+.1+i*.62,splash(.5),.2)
for i in range(9):add(fx,E('isl')+.7+i*.16,pop(200+R.random()*160),.14)
add(fx,S('isl2')+.3,slide(420,140,1.0),.1)
add(fx,S('moon')-.1,rumble(1.25),.8);add(fx,S('moon')+.95,boom(.8),.5)
add(fx,S('nin')+1.08,bonk(),.35);add(fx,S('nin')+1.28,bonk(),.35)
c=crowdm(1.1);add(fx,S('ro3')-.02,lp(c,5),.4);add(fx,S('ro3'),pop(300),.3)
for t in np.arange(S('night')-.1,E('ask'),1.3):add(fx,t,cricket(),.045)
for i in range(5):add(fx,S('night')+i*.33,step(),.22)
add(fx,E('btn')-1.75,tick(),.6);add(fx,E('btn')-1.72,pop(700),.2)
for i in range(3):add(fx,E('btn')-1.0+i*.5,ding(1760)[:4000]*np.linspace(1,0,4000),.07)
c=crowdm(1.2);add(fx,S('ro4'),c,.5)
add(fx,S('run')+.05,tick(),.6)
for i in range(14):add(fx,S('run')+.2+i*.125,step(),.26)
i=0
while S('run')+.3+i*.33<E('ten')+.1:add(fx,S('run')+.3+i*.33,ding(1760)[:4000]*np.linspace(1,0,4000),.06);i+=1
for q in(S('made')-.35,S('alm')-.15,S('shoe')-.15):add(fx,q-.02,shutter(),.9)
add(fx,S('after')-.2,shutter(),.6);add(fx,S('after')+.35,shutter(),.45);add(fx,S('after')+.9,shutter(),.35)
add(fx,S('kept')-.1,lp(crowdm(1.0),8),.3)
for i in range(5):add(fx,S('slow')-.1+i*.7,step(),.22)
add(fx,E('slow')+.45,wind(4.6),.11);add(fx,S('alone')-.4,tick(),.5)
b=S('ran')-.1
for i in range(6):add(fx,b+i*.42,ding(1976)[:4000]*np.linspace(1,0,4000),.09)
for i in range(14):add(fx,b+.2+i*.095,step(),.3)
add(fx,E('ran')+.3,whoosh(.9,16),.35);add(fx,b,crowdm(2.4),.35)
f=S('blink')-.75;add(fx,f-.05,shutter(),1.6);add(fx,f,boom(.7),.45);add(fx,f+.05,slide(3000,6000,.7),.03)
add(fx,E('blink')-.85,ding(1568),.16);add(fx,E('blink')-.7,ding(2093),.13)
g=S('sgn')+.55;add(fx,g,boom(1.0),.45);[add(fx,g+i*.08,ding(q),.17) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,g+.2,crowdm(.9),.45)
add(fx,S('shw2')+1.3,pop(300),.35);add(fx,E('shw2')-.25,squeak(1300),.12);add(fx,S('dia2')+.1,crowdm(1.2),.35)
for i in range(5):add(fx,S('bk2')+i*.3,ding(2093)[:9000]*np.linspace(1,0,9000),.05)
# the solo. he should not have done this alone
t=E('solo')+.05
for n,d,bd in((67,.26,.0),(72,.24,-.05),(75,.4,.09),(66,.16,-.1),(78,.34,-.16),(61,.36,.05)):
    add(fx,t,horn(n,d,bd,.05),.42);t+=d*.93
    if n in(75,78):add(fx,t-.08,crack(),.16)
add(fx,E('cov')-.3,pop(240),.25)
j=S('ro5')
for a,ns in((.0,(60,64,67,72)),(.22,(60,64,67,72)),(.44,(65,69,72,77)),(.8,(67,71,74,79)),(1.2,(60,64,67,72,76,84))):
    for n in ns:add(fx,j+a,horn(n,.95 if a>1 else .24),.075 if a<1 else .085)
add(fx,j+1.2,tuba(36,.8),.4);add(fx,j+1.2,crowdm(1.4),.35);add(fx,j-.3,whoosh(.4,12),.3)
tn=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(69,1),(None,.5),(67,.5),(71,.5),(74,.5),(77,1),(76,.5),(74,.5),(72,1.5),(None,.5))
bounce(0,S('gil')-.45,1,120,tn);bounce(S('gil')-.1,S('nine')-.4,.9,120,tn);bounce(S('tent')-.1,S('isl2')+.4,1,126,tn)
for n in(48,55,62,67):add(mu,E('moon')+.05,pad(n,S('nin')+1.1-E('moon')),.035)
add(mu,E('moon')+.25,piano(79,2.4),.07);add(mu,E('moon')+1.0,piano(86,2.4),.05)
q=[((45,52,60),76,71),((41,48,57),72,76),((48,55,64),79,74),((43,50,59),74,67)]
def lull(a,b,g=1,st=2.3):
    t=a;k=0
    while t<b-.5:
        c,h1,h2=q[k%4]
        for j,n in enumerate(c+(c[1]+12,)):add(mu,t+j*st/4,piano(n),.13*g)
        add(mu,t+.02,piano(h1),.12*g);add(mu,t+st*.74,piano(h2),.09*g)
        for n in c:add(mu,t,pad(n,st+.3),.03*g)
        k+=1;t+=st
lull(S('night')-.2,E('yell')-.1)
bounce(S('ro4')+.0,E('ten')+.05,.75,150,tn)
for i,(c,h) in enumerate((((48,55,64),79),((45,52,60),76),((41,48,57),72))):
    t=(S('made')-.3,S('alm')-.1,S('shoe')-.1)[i]
    for n in c+(h,):add(mu,t,piano(n),.14)
lull(S('op2')-.2,E('slow')+.2,1)
bounce(S('op3')+.1,f-.15,.85,150,tn)
for n in(48,55,60,64,67):add(mu,f+.25,pad(n,2.6),.045)
for j,n in enumerate((60,64,67,72,76)):add(mu,f+.3+j*.16,piano(n),.14)
bounce(g+.2,S('solo')-.1,1,126,tn)
finish()
