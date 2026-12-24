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
ST=C['stomp'];LN=C['land'];BK=C['brk'];GB=C['grab'];FA=cu['fall'];FL=cu['flash'];ME=cu['me'];PR=C['press'];DI=C['diss'];TU=C['turn'];DO=C['door'];DZ=C['dz'];PF=C['poof']
def buzz(d,g=1):x=tt(d);return (np.sign(np.sin(2*np.pi*120*x))*.25+np.sin(2*np.pi*60*x)+.4*np.sin(2*np.pi*240*x))*np.minimum(1,x*6)*np.minimum(1,(d-x)*6)*g
def clink(f=2600):x=tt(.35);return (np.sin(2*np.pi*f*x)+.6*np.sin(2*np.pi*f*1.47*x))*np.exp(-x*17)
def key():return pop(1500)[:int(.025*SR)]
def glitch(d):
    o=np.zeros(int(d*SR));
    for i in range(int(d*26)):
        q=zap()[:int(.06*SR)]*R.random();j=int(R.random()*max(1,len(o)-len(q)-1));o[j:j+len(q)]+=q
    return o*np.linspace(.3,1,len(o))
def choir(n,d):
    x=tt(d);return sum(np.sin(2*np.pi*m(n)*q*x+.6*np.sin(2*np.pi*4.6*x+q))/q**1.7 for q in(1,1.003,2,3))*np.minimum(1,x*1.6)*np.minimum(1,(d-x)*2.2)*.4
def birds(d):
    o=np.zeros(int(d*SR))
    for i in range(int(d*2.2)):
        f=2600+R.random()*1500;q=sweep(f,f*1.25,.09)*np.hanning(int(.09*SR));j=int(R.random()*(len(o)-3*len(q)));o[j:j+len(q)]+=q;o[j+len(q)+900:j+2*len(q)+900]+=q*.7
    return o
add(fx,0,wind(FA),.2);add(fx,0,boom(1.5),1.1);add(fx,.02,sweep(70,46,1.4)*np.exp(-tt(1.4)*2),.6)
add(fx,LN,hum(FL-LN,49),.06);add(fx,LN,wind(FL-LN),.10);add(fx,FL,wind(ME-FL),.16);add(fx,FL+.1,birds(ME-FL-.3),.05);add(fx,ME,hum(T-ME,49),.06)
add(fx,cu['trio']-.1,whoosh(.25,20),.25)
add(fx,ST-.16,whoosh(.2,8),.6);add(fx,ST,boom(1.6),1.7);add(fx,ST,clunk(),1.3);add(fx,ST+.05,crumble(1.1),.7)
add(fx,FA,whoosh(1.1,16),1.1);add(fx,FA,sweep(900,120,LN-FA),.10);add(fx,LN,boom(1.2),1.6);add(fx,LN,clunk(),1.2);add(fx,LN+.05,crumble(.5),.25)
for i,q in enumerate((0,.33,.62,.9,1.15)):add(fx,cu['cards']+.12+q,bell((74,77,81,79,86)[i],.6),.07);add(fx,cu['cards']+.12+q,key(),.25)
for n_ in('re1','way','lies','emb','know','one','seen','wave','took','fine'):add(fx,cu[n_]-.08,whoosh(.22,24),.07)
def rise(a):add(fx,a,rumble(.5),.5);add(fx,a+.4,clunk(),1.0);add(fx,a+.42,bell(62,1.6),.13);add(fx,a+.42,bell(69,1.6),.09)
for a in(C['s2'],C['s3'],C['s4']):rise(a)
add(fx,C['s1'],rumble(.5),.5);add(fx,C['s1']+.4,clunk(),1.0);add(fx,C['s1']+.42,bell(61,1.2),.12)
for a in(s0('busy')+.6,cu['emb2']+.95,s0('sold')+.85,s0('back')+.95):add(fx,a,step(),1.0);add(fx,a,lp(bonk(),4),.35)
add(fx,BK-.42,crumble(.45),.5);add(fx,BK-.42,ding(277),.16);add(fx,BK,boom(1.1),1.3);add(fx,BK,crumble(1.1),.8);add(fx,BK+.05,sweep(700,180,.5),.10)
add(fx,GB-.05,whoosh(.2,6),.7);add(fx,GB,lp(bonk(),3),1.2);add(fx,GB+.35,crumble(.5),.12)
add(fx,FL-.25,whoosh(.45,10),.6);add(fx,FL,bell(81,2),.10)
q=cu['typing']+.15
while q<s0('del')-.15:add(fx,q,key(),.22);q+=.11+.09*R.random()
for i in range(8):add(fx,s0('del')+i*.13,pop(700)[:int(.03*SR)],.3)
add(fx,PF,pop(300),.6);add(fx,PF,whoosh(.4,12),.5)
add(fx,ME,boom(1.6),1.0)
add(fx,cu['send']+.05,pop(420),.25);add(fx,PR,clunk(),1.2);add(fx,PR+.02,slide(420,1500,.35),.16);add(fx,PR+.2,ding(1174),.28);add(fx,PR+.32,ding(1568),.22)
for i in range(24):add(fx,cu['msg']+.18+i*.032,key(),.16)
add(fx,TU,bell(74,2),.12);add(fx,DI,whoosh(1.1,14),.6)
for i in range(16):add(fx,DI+.04*i,bell(74+(0,3,7,10,12,15)[i%6]+(i//6)*2,1),.045)
add(fx,DO,rumble(.8),.5);add(fx,DZ-.5,whoosh(.55,6)[::-1],.6);add(fx,DZ,boom(2),1.7);add(fx,DZ,clang(180)*np.exp(-tt(1.0)*2),.5);add(fx,DZ+.05,buzz(T-DZ-.1),.06)
add(fx,cu['mine'],boom(1.6),1.0);add(fx,C['card'],clunk(),1.2);add(fx,C['card'],boom(1.8),1.2)
# score: B minor. Low strings and choir in the shaft, a music box for the message, silence before the blue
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

def beat(a,b,B=.62,g=.4):
    t=a;i=0
    while t<b-.1:add(mu,t,heart(),g);add(mu,t+.17,heart(),g*.6);t+=B*2 if i<2 else B;i+=1
def ch(a,b,cs,g=.07):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,choir(n,d+.3),g)
MB=[(0,74),(.42,78),(.84,81),(1.26,79),(1.9,78),(2.32,74),(2.74,73)]
pads(0,ST,[[23,35,42,48],[23,35,41,47]],.12);beat(.3,ST,.5,.6)
pads(LN,cu['way'],[[26,38,45,50],[31,43,47,50]],.08);ch(LN+.3,cu['way'],[[62,66],[59,62]],.05)
pads(cu['way'],BK,[[23,35,42,47],[31,43,50],[30,42,49,52]],.09);beat(cu['way'],BK,.6,.45)
for i in range(20):
    q=cu['lies']+.1+i*.3
    if q<BK-.1:add(mu,q,pluck((47,50,54,50)[i%4]),.07)
pads(GB,cu['emb'],[[24,36,43,51]],.09)
pads(cu['emb'],cu['one'],[[31,43,50,59],[26,38,45,54],[28,40,47,55]],.075)
for i in range(21):
    q=cu['emb2']+i*.3
    if q<cu['one']:add(mu,q,pluck((59,62,66,69,66,62)[i%6]),.075)
pads(cu['one'],FL,[[23,35,42,50],[31,43,47,54],[30,42,49,52]],.085);beat(cu['one'],FL,.7,.4)
pads(FL,ME,[[38,50,57,66],[35,47,54,62]],.06)
for r in range(1):
    for a,n in MB:add(mu,FL+.5+a*1.35,bell(n,2),.13)
pads(ME,PR,[[23,35,42,47],[30,42,49,54]],.10);beat(ME,PR,.55,.5)
pads(PR+.1,DI,[[31,43,50,59,62],[33,45,52,57,61]],.085);ch(PR+.1,DI,[[74,71],[73,69]],.045)
for a,n in MB:add(mu,cu['msg']+.3+a*1.1,bell(n,2.4),.17)
pads(DI,DO,[[26,38,45,54,62]],.09);ch(DI,DO,[[74,78,81]],.05)
for a,n in MB[:4]:add(mu,cu['fine']+.1+a,bell(n,2),.10)
pads(DO,DZ,[[24,35,36,42]],.10);beat(DO+.2,DZ,.45,.55)
pads(DZ,T,[[23,35,36,41,47]],.14);ch(DZ,T,[[59,60,65]],.05)
add(mu,C['card']+.1,bell(62,2.4),.18);add(mu,C['card']+.6,bell(61,2.2),.14)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*1.05+fx*.50*(1-.55*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
