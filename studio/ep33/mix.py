import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
BEAT=.66;STOPT=E('tol')+1.0
def pot(g=1):x=tt(.5);return g*(np.sin(2*np.pi*523*x)*np.exp(-x*13)+.55*np.sin(2*np.pi*1258*x)*np.exp(-x*20)+.35*np.sin(2*np.pi*2110*x)*np.exp(-x*32)+.4*lp(R.normal(size=len(x)),6)*np.exp(-x*90))
def far_(s,k=14):return lp(s,k)
def crash(d=.9):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,9);return n/abs(n).max()*np.exp(-x*5)
def drum():x=tt(.4);return np.sin(2*np.pi*(95*np.exp(-x*10)+48)*x)*np.exp(-x*9)+.3*lp(R.normal(size=len(x)),12)*np.exp(-x*40)
def brass(n,d=.25):x=tt(d);f=m(n);return np.tanh(1.3*sum(np.sin(2*np.pi*f*k*x)/k for k in range(1,6)))*np.minimum(1,x*45)*np.minimum(1,(d-x)*18)
def clap(d,dens=70):
    o=np.zeros(int(d*SR)+4000);c=lambda:(lambda n:(n-lp(n,8))*np.exp(-tt(.03)*160))(R.normal(size=int(.03*SR)))
    for _ in range(int(d*dens)):
        i=int(R.random()*d*SR);q=c();o[i:i+len(q)]+=q*(.4+R.random()*.6)
    return o/abs(o).max()*1.0
def cry(d):x=tt(d);f=430+90*np.sin(2*np.pi*1.7*x);return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR+.8*np.sin(2*np.pi*np.cumsum(2*f)/SR)))*(.55+.45*np.sin(2*np.pi*1.7*x))*np.minimum(1,x*8)*np.minimum(1,(d-x)*8)
def snore():x=tt(.9);return lp(R.normal(size=len(x)),40)*6*np.sin(np.pi*x/.9)*(.6+.4*np.sin(2*np.pi*27*x))
# the band: a loud little march. a..b seconds
MAR=((67,.5),(67,.5),(72,1),(67,.5),(69,.5),(71,.5),(72,.5),(76,1),(74,.5),(72,.5),(71,.5),(69,.5),(67,1),(None,1))
def march(a,b,v=1,bpm=142):
    B=60/bpm;t=a;q=0
    while t<b-.05:
        add(mu,t,drum(),.55*v);add(mu,t,tuba((48,43,45,43)[(q//4)%4]-(12 if q%2==0 else 5),.28),.3*v);add(mu,t+B/2,brush(),.35*v)
        if q%4==0:add(mu,t,crash(.6),.13*v)
        q+=1;t+=B
    t=a;i=0
    while t<b-.12:
        n,l=MAR[i%len(MAR)]
        if n:add(mu,t,brass(n,l*B*.88),.085*v);add(mu,t,brass(n-5,l*B*.88),.05*v)
        t+=l*B;i+=1
for i in ('golf','baby','mime','im','ear','roo','bear','nig','put','slp','bli'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in ('t1','t2','t3','t5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
march(0,E('golf')+.3,.9)
# a baby falls asleep: one soft music box second, then the ovation
for i,n in enumerate((84,79,76,79,72)):add(mu,S('baby')+i*.26,ding(m(n)),.07)
o=S('baby')+1.6;add(fx,o,clap(1.95),.75);add(fx,o,crowdm(1.9),.45);add(fx,S('baby')+2.85,cry(S('mime')-S('baby')-2.9),.16)
march(o+.1,S('mime')-.1,.55)
bounce(S('mime')-.1,S('box')-.1,.9,132);add(fx,S('box')-.15,slide(900,1900,.13),.12);add(fx,E('box')+.03,slide(1700,2100,.25),.05)
march(S('im')-.1,E('ten')+.05,.62)
for i in range(3):add(fx,S('ten')+1.0+i*.13,brass(79+i*3,.2),.22)
add(fx,S('ear')-.02,pop(560),.35);add(fx,S('ear')+.05,ding(1568),.12)
bounce(S('ear')-.05,S('tub')-.1,.9,132)
t=S('tub')-.1;i=0
while t<E('t2')+.1:add(mu,t,tuba((36,43,36,40)[i%4],.26),.42);add(fx,t+.02,pop(150),.12);t+=.33;i+=1
add(fx,S('roo')-.05,bonk(),.6);add(fx,S('roo')-.05,boom(.6),.3);bounce(S('roo'),S('out')-.2,.8,126)
add(fx,S('out')-.12,bonk(),.35);march(S('out')-.08,E('out')+.35,1.05)
add(fx,S('bear')+.1,snore(),.3);add(fx,S('bear')+1.35,snore(),.3)
for i in range(7):add(mu,S('bear')+i*.32,pizz((48,51,48,55)[i%4]),.2)
add(fx,S('ova')-.05,clap(1.9),.75);add(fx,S('ova')-.05,crowdm(1.7),.45);add(fx,S('ova')+1.0,pop(230),.5)
x=tt(.9);add(fx,E('ova')+.0,np.tanh(3*np.sin(2*np.pi*(78+18*np.sin(2*np.pi*1.2*x))*x+2*np.sin(2*np.pi*31*x)))*np.sin(np.pi*x/.9),.22)
t=S('awk')-.1
while t<E('t3')+.15:add(fx,t,crash(.5),.2);t+=.449
march(S('t3')-.05,E('t3')+.2,.9)
# ---- night: only the pot, on its beat, until she tells him
k=int((S('nig')-.2)/BEAT)+1
def lvl(t):
    if t<S('hug')-.1:return .16+.1*pr(S('nig'),S('hug'),t),12
    if S('saw')+1.3<t<S('fog')+1:return 0,1
    if S('nev')-.2<t<S('sto')-.2:return .1,14
    if S('lou')-.25<t<E('gt2')+.25:return 0,1
    if E('gt2')+.9<t<E('tol')+.35 and not S('hea')<t:return 0,1
    if S('hea')<=t<S('tol')-.1:return .16,16
    if S('tol')-.1<=t<E('tol')+.3:return .09,26
    return .3,1
def pr(a,b,x):return max(0,min(1,(x-a)/(b-a)))
while k*BEAT<STOPT-.35:
    t=k*BEAT;g,f=lvl(t)
    if g:
        s=pot()if f==1 else far_(pot(),f)*(1+f*.07);add(fx,t,s,g*1.15)
        if S('all')-.1<t<S('nev')-.2:
            for q in range(7):add(fx,t+q*.075,clang(620+q*140),.1)
            add(fx,t,drum(),.4)
    k+=1
add(fx,S('all'),crowdm(2.6),.3)
add(fx,STOPT,pot(),.4)
w=tt(3.2);wind=lp(R.normal(size=len(w)),300);wind/=abs(wind).max()
for t in (S('nig'),S('saw')+1.3,S('nev')-.1,S('eig')-.2):add(fx,t,wind*np.sin(np.pi*w/3.2),.2)
q=[(57,60,64,72),(53,57,60,69),(48,55,64,67),(55,59,62,71)];j=0;t=S('saw')-.3
while t<E('tol')-.9:
    if not(S('got')-.6<t<S('eig')-.5):
        c=q[j%4]
        for i,n in enumerate(c[:3]):add(mu,t+i*.33,piano(n),.12)
        add(mu,t+1.32,piano(c[3]),.1)
        for n in c[:3]:add(mu,t,pad(n-12,2.7),.03)
        j+=1
    t+=2.64
for i in range(4):add(fx,S('saw')+1.45+i*.4,step(),.2)
add(fx,S('gt2')+.75,far_(pop(380),3),.06)
# ---- the pot stops: two seconds of nothing, then the crickets
t=STOPT+1.9
while t<S('sig')-.35:add(fx,t,cricket(),.075+.03*R.random());add(fx,t+.23,cricket()[::2],.035);t+=.62
for i,n in enumerate((60,64,67,72,76)):add(mu,E('cri')+.15+i*.16,piano(n),.13)
for n in (48,55,64):add(mu,E('cri')+.15,pad(n,2),.035)
# ---- a quiet town
x=tt(2.0);add(fx,S('sig')-.1,np.sin(2*np.pi*120*x)*(.7+.3*np.sign(np.sin(2*np.pi*60*x)))*np.minimum(1,x*8)*np.minimum(1,(2-x)*6),.1)
add(fx,S('sig')+1.0,bird(3100),.06);add(fx,S('sig')+1.2,bird(3400),.05)
T0=E('put')+.12;add(fx,S('put')+.33,tick(),1.0);add(fx,T0,pop(300),.45);add(fx,T0+.09,pop(210),.3);add(fx,T0+.2,pop(180),.18)
add(fx,S('mi2')+1.05,step(),.3)
def soft(a,b,p=(60,64,67,64,62,65,69,65)):
    t=a;i=0
    while t<b-.2:add(mu,t,pizz(p[i%8]),.13);t+=.3;i+=1
soft(S('mi2')-.05,E('mi3')+.2)
for i,n in enumerate((84,79,76,79,72,76,79,84)):add(mu,S('slp')+i*.3,ding(m(n)),.05)
add(fx,E('slp')-.55,snore(),.2)
soft(S('p10')-.05,E('p10')+.05,(60,64,67,72,67,64,67,72));add(fx,E('p10')+.17,brush(),1.2);add(fx,E('p10')+.3,whoosh(.25,8),.12)
add(mu,E('see')+.12,tuba(36,.35),.35)
B0=S('bli')-.2
for b in (1.9,2.75,3.3):add(fx,B0+b,tick(),1.3);add(fx,B0+b+.12,tick(),.7)
add(fx,B0+.3,cricket(),.04);add(fx,B0+1.2,cricket(),.04);add(fx,S('nos')+.3,cricket(),.05)
k=int((E('nos')+.5)/BEAT)+1
while k*BEAT<T-.2:add(fx,k*BEAT,pot(),.2 if k*BEAT<S('t5') else .4);k+=1
march(S('t5')-.02,T-.45,.9)
finish()
