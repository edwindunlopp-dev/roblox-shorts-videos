import numpy as np,soundfile as sf,json,sys
ep=sys.argv[1];SR=48000;tm=json.load(open(ep+'/timing.json'));T=tm['T'];N=int(T*SR)
v,_=sf.read(ep+'/voice.wav');v=v[:N]
fx=np.zeros(N+SR*4);mu=np.zeros(N+SR*4);R=np.random.default_rng(4)
def tt(d):return np.arange(int(d*SR))/SR
def add(b,t,s,g=1):i=int(t*SR);b[i:i+len(s)]+=s*g
def lp(x,k):
    k=max(1,int(k));return np.convolve(x,np.ones(k)/k,'same')
def sweep(f0,f1,d,p=1):x=tt(d);f=f0*(f1/f0)**((x/d)**p);return np.sin(2*np.pi*np.cumsum(f)/SR)
def whoosh(d=.35,k=10):n=lp(R.normal(size=int(d*SR)),k);return n/abs(n).max()*np.hanning(len(n))
def pop(f=500):x=tt(.09);return sweep(f,f*2.4,.09)*np.exp(-x*28)
def bonk():x=tt(.35);return np.sin(2*np.pi*(190*np.exp(-x*9)+70)*x)*np.exp(-x*11)+.5*lp(R.normal(size=len(x)),5)*np.exp(-x*45)
def ding(f):x=tt(1.1);return (np.sin(2*np.pi*f*x)+.4*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*8))*np.exp(-x*4.5)
def rumble(d):x=tt(d);n=lp(R.normal(size=len(x)),260);n/=abs(n).max();return n*np.minimum(1,x*8)*np.minimum(1,(d-x)*3)
def splash(d=.9):x=tt(d);n=lp(R.normal(size=len(x)),14);n/=abs(n).max();return n*np.exp(-x*5)*np.minimum(1,x*80)
def slide(a,b,d):return sweep(a,b,d,.8)*np.minimum(1,tt(d)*40)*np.minimum(1,(d-tt(d))*20)


def boom(d=1.8):x=tt(d);n=lp(R.normal(size=len(x)),90);n/=abs(n).max();return (n+.9*np.sin(2*np.pi*(60*np.exp(-x*3)+30)*x))*np.exp(-x*2.6)
def zap():x=tt(.7);f=np.floor(x*26)/26;return np.sign(np.sin(2*np.pi*(1500*np.exp(-f*5)+90)*x))*np.exp(-x*5)*.6+(lambda n:n-lp(n,5))(R.normal(size=len(x)))*np.exp(-x*8)*.35
def clang(f=900):x=tt(1.0);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(4+k))for k in(1,1.51,2.33,3.1))/3
def step():x=tt(.07);return lp(R.normal(size=len(x)),12)*np.exp(-x*60)*3
def heart():x=tt(.22);return np.sin(2*np.pi*(80*np.exp(-x*14)+42)*x)*np.exp(-x*13)


C=json.load(open(ep+'/cues.json'));L={l['id']:l for l in tm['lines']};s0=lambda i:L[i]['s'];e0=lambda i:L[i]['e'];cu=dict(zip(C['names'],C['cut']))
def spark():x=tt(.25);n=R.normal(size=len(x));return (n-lp(n,4))*np.exp(-x*18)
def clash():return np.pad(clang(1250),(0,0))*.8+np.pad(clang(1930),(0,0))*.5+np.pad(spark(),(0,SR-int(.25*SR)))*.8
def clunk():x=tt(.5);n=lp(R.normal(size=len(x)),30);n/=abs(n).max();return n*np.exp(-x*22)+.8*np.sin(2*np.pi*58*x)*np.exp(-x*12)+.25*np.sin(2*np.pi*410*x)*np.exp(-x*30)
def hum(d,f=60):x=tt(d);return (np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2*x+1)+.25*np.sin(2*np.pi*f*3*x))*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def crumble(d=1.6):
    o=np.zeros(int(d*SR))
    for i in range(70):
        q=pop(200+R.random()*900)*.4;j=int(R.random()*(d-.12)*SR);o[j:j+len(q)]+=q
    n=R.normal(size=len(o));return o+(n-lp(n,8))*np.exp(-tt(d)[:len(o)]*2.4)*.25
m=lambda n:440*2**((n-69)/12)
def saw(n,d,c=9):x=tt(d);w=sum(np.sin(2*np.pi*m(n)*k*x)/k for k in range(1,c));return w*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def pluck(n,d=.3):x=tt(d);return saw(n,d,6)*np.exp(-x*11)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.25*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bell(n,d=1.4):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)*np.exp(-x*7))*np.exp(-x*3.2)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+46)*x)*np.exp(-x*16)
def sn():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*26)
def hat():x=tt(.04);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*110)


def wind(d,g=1):
    x=tt(d);n=lp(R.normal(size=len(x)),70);n/=abs(n).max();return n*(.6+.4*np.sin(x*.9+1))*np.minimum(1,x*2)*np.minimum(1,(d-x)*4)*g
def rainn(d):
    x=tt(d);n=R.normal(size=len(x));q=lp(n,3)-lp(n,14);q/=abs(q).max();return q*(.85+.15*np.sin(x*.7))*np.minimum(1,x*20)*np.minimum(1,(d-x)*8)
def ringp(d=.62):
    x=tt(d);return (np.sin(2*np.pi*1180*x)+.8*np.sin(2*np.pi*1470*x)+.3*np.sin(2*np.pi*2950*x))*(.55+.45*np.sign(np.sin(2*np.pi*21*x)))*np.minimum(1,x*60)*np.exp(-x*1.2)*np.minimum(1,(d-x)*14)
def horn(d=1.3):
    x=tt(d);return sum(np.tanh(1.5*np.sin(2*np.pi*f*x+.02*np.sin(2*np.pi*5*x)))for f in(233,277,349))/3*np.minimum(1,x*14)*np.minimum(1,(d-x)*4)
def brake(d=.9):
    x=tt(d);f=2300-500*x;return np.sin(2*np.pi*np.cumsum(f)/SR+2*np.sin(2*np.pi*37*x))*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
def rails(d,r0,r1):
    o=np.zeros(int((d+.2)*SR));t=0
    while t<d:
        for q,g in((0,1),(.09,.7)):
            s=step()+.6*np.pad(heart(),(0,0))[:len(step())];i=int((t+q)*SR)
            if i+len(s)<len(o):o[i:i+len(s)]+=s*g
        t+=r0+(r1-r0)*t/d
    return o
def dial(d):x=tt(d);return (np.sin(2*np.pi*350*x)+np.sin(2*np.pi*440*x))*.5*np.minimum(1,x*60)*np.minimum(1,(d-x)*40)
SL_=C['slap'];GB=C['grab'];TU=C['turn'];HI=C['hit'];LN=C['land'];DE=C['dec'];TY=C['typ'];TO=C['toss'];ST=C['step'];VD=cu['void'];SE=cu['seat'];BY=cu['bye'];JB=cu['job'];BA=cu['back'];CA=cu['calm'];RO=cu['room']
def buzz(d,g=1):x=tt(d);return (np.sign(np.sin(2*np.pi*120*x))*.25+np.sin(2*np.pi*60*x)+.4*np.sin(2*np.pi*240*x))*np.minimum(1,x*6)*np.minimum(1,(d-x)*6)*g
def clink(f=2600):x=tt(.35);return (np.sin(2*np.pi*f*x)+.6*np.sin(2*np.pi*f*1.47*x))*np.exp(-x*17)
def key():return pop(1500)[:int(.025*SR)]
def glitch(d):
    o=np.zeros(int(d*SR));
    for i in range(int(d*26)):
        q=zap()[:int(.06*SR)]*R.random();j=int(R.random()*max(1,len(o)-len(q)-1));o[j:j+len(q)]+=q
    return o*np.linspace(.3,1,len(o))
# room tone: neon and fridge in the diner, thin air in the void
for a,b in((0,VD),(cu['btn'],SE),(BY,JB),(BA,CA)):add(fx,a,buzz(b-a),.028);add(fx,a,hum(b-a,98),.03)
for a,b in((VD,cu['btn']),(SE,BY),(JB,BA),(CA,T)):add(fx,a,wind(b-a),.16)
for n_ in('q','typed','long','dish','him','said','me'):add(fx,cu[n_]-.08,whoosh(.22,24),.06)
add(fx,.0,clunk(),1.4);add(fx,.0,boom(1.1),.9)
for i in range(4):add(fx,.05+i*.09,clink(2400+i*170),.16-.03*i)
add(fx,cu['wide']-.1,rumble(1.8),.35);add(fx,cu['wide']+.35,whoosh(1.1,40),.5)
add(fx,GB-.24,whoosh(.32,7),.9);add(fx,GB,bonk(),.7);add(fx,GB+.02,zap(),.22);add(fx,GB+.02,sweep(220,1320,.7,.7)*np.exp(-tt(.7)*3),.16);add(fx,GB+.75,lp(step(),3),.8)
for i in range(3):add(fx,GB+.06+i*.13,spark(),.14)
add(fx,TU,slide(210,330,.4),.05);add(fx,TU,whoosh(.42,30),.4);add(fx,TU+.42,clunk(),.6);add(fx,TU+.6,ding(1174),.08)
add(fx,VD-.12,whoosh(.4,6),.55);add(fx,VD,crumble(1.5),.10)
add(fx,HI-.18,whoosh(.2,8),.6);add(fx,HI,clunk(),1.6);add(fx,HI,boom(1.4),1.0)
for a in(HI+.35,HI+.6):add(fx,a,bell(93,.25),.10)
add(fx,LN-.7,sweep(1300,190,.7),.09);add(fx,LN,boom(.9),1.4);add(fx,LN,clang(260)*np.exp(-tt(1.0)*4),.5);add(fx,LN+.05,crumble(.5),.3)
add(fx,BY,glitch(JB-BY),.5);add(fx,BY+.1,whoosh(.3,9),.5)
for i in range(3):add(fx,BY+.02+i*(JB-BY)/3,bell(88,.4),.13)
add(fx,DE,clunk(),1.3);add(fx,DE,ding(392),.22);add(fx,DE+.05,crumble(.9),.6);add(fx,DE+.02,boom(1.2),.9)
add(fx,BA,whoosh(.5,6)[::-1],.6);add(fx,BA+.05,sweep(1500,300,.45),.06)
for i in range(13):add(fx,TY+.12+(i+1)*.55/13,key(),.32)
add(fx,TO-.1,whoosh(.45,14),.6);add(fx,TO+.45,lp(bonk(),6),.7)
for i in range(4):add(fx,ST+.12+i*.27,step(),.9+.2*i);add(fx,ST+.12+i*.27,heart(),.45)
add(fx,RO,boom(2),1.1);add(fx,C['card'],clunk(),1.0);add(fx,C['card'],boom(2),1.2)
# score: D minor. A slow tremolo organ for the diner, bells for the brothers, almost nothing in the void
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.25)*(.8+.2*np.sin(2*np.pi*5.2*tt(d+.25))),g)
def twang(n,d=1.6):x=tt(d);return sum(np.sin(2*np.pi*m(n)*k*x*(1+.0015*np.sin(2*np.pi*5*x)))/k**1.3 for k in range(1,7))*np.exp(-x*2.6)*np.minimum(1,x*200)
def walk(a,b,ns,B=.52,g=.13):
    t=a;q=0
    while t<b-.1:
        add(mu,t,twang(ns[q%len(ns)],1.1),g)
        if q%2:add(mu,t,sn(),.05)
        add(mu,t+B/2,hat(),.035);t+=B;q+=1
LOW=[26,33,38,33,24,31,36,31,22,29,34,29,21,28,33,37]
walk(.15,cu['wide'],LOW);pads(0,cu['wide'],[[38,45,53],[36,43,52],[34,41,50],[33,40,49]],.045)
for t_,n in((1.4,69),(3.0,74),(5.9,72),(7.6,65),(9.2,64)):add(mu,t_,twang(n,2.2),.06)
pads(cu['wide'],GB,[[33,44,45,51]],.09)
pads(GB,cu['on'],[[26,38,45,53,57],[34,46,53,57],[29,41,48,57]],.07);walk(cu['tue'],VD,[29,36,34,41,33,40],.52,.10)
pads(cu['on'],VD,[[31,43,50,58],[33,45,49,57]],.07)
pads(VD,cu['del'],[[62,69,74],[61,69,73]],.06)
pads(cu['del'],HI,[[26,38,45,50],[34,41,50],[33,45,49,55]],.09)
for i in range(9):
    q=cu['del']+.1+i*.6
    if q<HI:add(mu,q,heart(),.35+.05*i)
pads(HI,LN,[[32,44,50]],.12)
pads(LN,BY,[[29,41,57,60],[24,36,55,64],[26,38,53,57]],.065)
for i,n in enumerate((69,72,77,76,74)):add(mu,s0('good')+.1+i*.68,bell(n,2),.09)
t=BY
while t<JB-.03:add(mu,t,kick(),.7);add(mu,t,saw(26+(12 if int((t-BY)/.13)%2 else 0),.11,7),.13);t+=.13
pads(BY,JB,[[38,44,50,56]],.09);pads(JB,DE,[[34,46,53,57,62]],.09)
pads(DE,TY,[[29,41,48,53],[31,43,50,55]],.07)
for i,n in enumerate((69,72,77,76,74,72,69)):add(mu,TY+.4+i*.6,bell(n,2.4),.13)
pads(TY,cu['me'],[[34,46,53,57],[29,41,53,60]],.08);pads(cu['me'],cu['lap3'],[[31,43,50,58],[33,45,52,57]],.075)
walk(s0('do'),cu['lap3']-.1,[26,33,38,33],.52,.12)
pads(cu['lap3'],CA,[[26,38,44,51]],.12)
for i in range(8):
    q=cu['lap3']+.1+i*.5
    if q<RO:add(mu,q,heart(),.4+.06*i)
pads(RO,T,[[14+12,38,39,44,50]],.13);add(mu,C['card'],bell(50,2.4),.18);add(mu,C['card']+.4,bell(56,2.2),.10)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*1.05+fx*.50*(1-.55*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
