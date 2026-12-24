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
H=C['horn'];ST=C['stop'];OP=C['open'];DE=C['dep'];GR_=C['grab'];LA=C['lamp'];BK=C['blk'];DK=C['desk'];PU=C['pull'];CL=C['click'];SM=C['slam']
for n_ in('pair','pw','rest','who','nob','go','share','sold'):add(fx,cu[n_]-.08,whoosh(.24,22),.08)
add(fx,0,rainn(cu['in']),.20);add(fx,0,wind(cu['in']),.10)
add(fx,.02,boom(1.5),1.1);add(fx,.02,clunk(),.8)
for i in range(5):add(fx,cu['dark']-.1+i*.22,clunk(),.55+.08*i);add(fx,cu['dark']-.05+i*.22,crumble(.8),.35);add(fx,cu['dark']-.05+i*.22,boom(.7),.45)
add(fx,C['ring'],ringp(.7),.26);add(fx,C['ring']+1.05,ringp(.2),.2);add(fx,C['pick'],clunk(),.45)
for i in range(4):add(fx,cu['phone']+.32+i*.16,step(),.5)
# train in
add(fx,H-.3,horn(1.2),.24);add(fx,H-.5,rumble(ST-H+.7),1.0);add(fx,H,rails(ST-H,.14,.4),.7);add(fx,ST-.95,brake(1.0),.075);add(fx,H+.75,whoosh(.7,9),.6);add(fx,ST,boom(1),.7)
add(fx,OP,whoosh(.5,5),.35);add(fx,OP+.4,clunk(),.5);add(fx,OP+.45,ding(880),.1);add(fx,OP+.62,ding(659),.1)
add(fx,C['dead'],clunk(),.35);add(fx,C['dead']+.08,dial(.55),.14)
add(fx,SM-.3,slide(500,160,.3),.12);add(fx,SM,clang(330),.8);add(fx,SM,boom(1.6),1.3);add(fx,SM+.03,crumble(.6),.3)
add(fx,PU-.2,brake(.25),.03);add(fx,PU+.2,clunk(),1.1);add(fx,PU+.2,slide(140,420,.6),.16);add(fx,PU+.25,rails(.5,.07,.07),.4);add(fx,PU+.8,clang(420),.3)
# departure and chase
add(fx,DE-.1,horn(.7),.16);add(fx,DE,rumble(cu['in']-DE),1.0);add(fx,DE,rails(cu['alone']-DE,.42,.13),.7)
t=DE+.15
while t<GR_-.45:add(fx,t,step(),.75);t+=.158
for a in(DE+.4,DE+1.5,DE+2.6):add(fx,a,crumble(.9),.35);add(fx,a,boom(.7),.5)
add(fx,GR_-.42,whoosh(.42,8),.8);add(fx,GR_,bonk(),1.0);add(fx,GR_,boom(1),1.1)
add(fx,LA,clunk(),1.2);add(fx,LA+.02,boom(1.2),1.0)
# inside the train
d=BK-cu['in'];add(fx,cu['in'],rumble(d+.05),.55);add(fx,cu['in'],rails(d,.38,.38),.6);add(fx,cu['in'],hum(d,55),.05)
for i in range(6):add(fx,cu['sold']+1.0+i*.17+R.random()*.05,spark(),.10)
add(fx,BK,clunk(),1.4);add(fx,BK,rails(2.0,.3,.3),.35);add(fx,BK,wind(2.1),.3)
add(fx,BK+.34,bonk(),1.0);add(fx,BK+.38,boom(.8),1.0);add(fx,BK+.86,whoosh(.6,8),.9);add(fx,BK+.95,slide(700,170,.5),.10);add(fx,BK+1.42,clunk(),.9);add(fx,BK+1.44,boom(.7),.7)
# the room: rain on glass, a fan, a phone buzzing
add(fx,DK,rainn(T-DK),.045);add(fx,DK,hum(CL-DK,120),.028);add(fx,DK,hum(.5,155),.22)
import itertools
for i in range(24):
    tk_=cu['chat']+.12+i/19+(.25 if i>12 else 0)
    if tk_<CL-.3:add(fx,tk_,pop(1500)[:int(.025*SR)],.22)
add(fx,cu['chat']+.1,boom(1.4),.8)
add(fx,CL,clunk(),1.0);add(fx,CL+.3,sweep(180,900,.6,1.5)*tt(.6)/.6,.05);add(fx,CL+.75,boom(2),1.2);add(fx,CL+.75,clang(1180),.12)
# score: A minor, a clock in the bass; the brothers' music box only when Zap waves, and once more, wrong, in the room
B=60/120
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.25),g)
def tk():x=tt(.5);return np.sin(2*np.pi*(92*np.exp(-x*18)+49)*x)*np.exp(-x*8)+.22*lp(R.normal(size=len(x)),14)*np.exp(-x*30)
def tick(a,b,g=.1):
    t=a;q=0
    while t<b-.05:add(mu,t,pluck(69 if q%2==0 else 64,.12),g);add(mu,t,hat(),g*.8);t+=B;q+=1
def drive(a,b,g=1):
    t=a;q=0
    while t<b-.03:
        r=[33,33,29,31][(q//8)%4]
        if q%4==0:add(mu,t,kick(),.75*g)
        if q%8 in(3,6):add(mu,t,tk(),.55*g)
        add(mu,t,saw(r+(12 if q%2 else 0),B/2*.8,7),.12*g);add(mu,t,pluck(r+[36,39,43,48][q%4],.25),.10*g);add(mu,t+B/4,hat(),.08*g);t+=B/2;q+=1
pads(0,H,[[33,45,48,52],[29,41,48,53],[33,45,52,57],[31,43,47,55]],.085);tick(.1,H,.07)
drive(H,ST,.7);pads(ST,C['dead'],[[33,45,52,57,60],[29,41,48,53,57]],.085);tick(ST,C['dead'],.06)
pads(C['dead'],SM,[[32,44,47]],.13);tick(SM,DE,.09);pads(SM,PU,[[33,45,48,51]],.10)
pads(PU+.2,DE,[[29,41,48,57,60],[31,43,50,55,59]],.085)
for i,n in enumerate((76,72,74,69)):add(mu,s0('nob')+.2+i*.5,bell(n,1.8),.09)
drive(DE,GR_,1.15);pads(DE,GR_,[[45,52,57],[41,48,53],[43,50,55]],.06)
pads(GR_,cu['in'],[[29,41,48,53,57]],.10)
for i,n in enumerate((69,74,77,76)):add(mu,cu['alone']+.05+i*.27,bell(n,2.2),.15)
pads(cu['in'],BK,[[33,45,52,55],[33,44,52,56],[32,44,47,53]],.10)
for i in range(7):
    q=cu['share']+.3+i*.5
    if q<BK:add(mu,q,heart(),.35+.07*i)
pads(DK,cu['chat'],[[21,33,45,52],[21,33,44,52]],.09)
for i,n in enumerate((69,74,77,76,72,73)):add(mu,s0('yeah')+.3+i*.72,bell(n-12,2.4),.085)
pads(cu['chat'],CL,[[20,32,44,45,51]],.13);pads(CL+.6,T,[[21,33,45,51,52]],.12)
add(mu,CL+.85,bell(57,2.4),.16);add(mu,CL+1.25,bell(63,2.4),.10)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
