import numpy as np,soundfile as sf,json,sys
ep=sys.argv[1];SR=48000;tm=json.load(open(ep+'/timing.json'));T=tm['T'];N=int(T*SR)
v,_=sf.read(ep+'/voice.wav');v=v[:N];fx=np.zeros(N+SR*4);mu=np.zeros(N+SR*4);R=np.random.default_rng(4)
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

CUT=[1.1,2.5,4.15,5.5,7.35,9.5,10.85,13.6,15.6,17.1,18.25,19.95,22.5,23.95,25.9,27.3,31.4,33.2,36.75]
for t in CUT:add(fx,t-.1,whoosh(.24,12),.16)
def buzz(d):x=tt(d);return np.sign(np.sin(2*np.pi*(90+60*np.sign(np.sin(2*np.pi*17*x)))*x))*.4*(np.sin(2*np.pi*11*x)>0)
def spark():x=tt(.18);n=R.normal(size=len(x));return (n-lp(n,4))*np.exp(-x*22)
def shatter(d=1.3):
    o=np.zeros(int(d*SR));
    for i in range(26):
        q=clang(1300+R.random()*2600)[:int(.25*SR)]*np.linspace(1,0,int(.25*SR));j=int(R.random()**1.6*(d-.3)*SR);o[j:j+len(q)]+=q*.35
    n=R.normal(size=len(o));return o+(n-lp(n,6))*np.exp(-tt(d)[:len(o)]*7)*.5
add(fx,0,boom(1.1),.7);add(fx,1.1,clang(1400),.15)
add(fx,4.36,whoosh(.42,7),.6);add(fx,4.78,boom(1.1),1.2);add(fx,4.78,clang(520),.6);add(fx,4.8,shatter(.8),.3)
for t in (4.95,5.5,6.1,6.7,7.0):add(fx,t,buzz(.22),.16);add(fx,t+.05,spark(),.25)
add(fx,7.3,rumble(3.2),.95)
for i in range(9):add(fx,7.5+i*.22,boom(.35),.4)
add(fx,8.1,slide(1700,500,.4),.1);add(fx,8.5,clang(1150),.55);add(fx,9.62,clang(1500),.35)
add(fx,10.95,whoosh(.9,9),.45);add(fx,12.0,clang(700),1.);add(fx,12.0,boom(1.2),1.3);add(fx,12.0,bonk(),.6)
add(fx,13.6,slide(140,1300,.75),.25);add(fx,14.35,boom(1.6),1.3);add(fx,14.36,shatter(1.3),.5)
for i,n in enumerate((784,988,1175,1568)):add(fx,14.6+i*.1,ding(n),.12)
add(fx,15.15,bonk(),.35);add(fx,17.05,slide(1300,400,.35),.14)
for i in range(5):add(fx,17.2+i*.22,pop(480-i*45),.12)
for i in range(6):add(fx,22.52+i*.07,step(),.42)
add(fx,22.95,pop(260),.6);add(fx,23.05,whoosh(.5,14),.45);add(fx,23.48,bonk(),.4);add(fx,25.0,clang(1300),.25)
for i in range(8):add(fx,27.32+i*.07,step(),.42)
add(fx,27.95,bonk(),.7);add(fx,27.95,slide(250,1900,.8),.2);add(fx,28.0,whoosh(.9,8),.6);add(fx,28.6,rumble(1.1),.3);add(fx,28.6,slide(180,900,1.2),.12)
add(fx,29.8,whoosh(.16,4),1.);add(fx,29.85,clang(1700),.6);add(fx,30.13,boom(2),1.9);add(fx,30.15,shatter(1.5),.7);add(fx,30.5,boom(1),.8)
add(fx,33.3,rumble(1.7),.3);add(fx,33.9,slide(210,150,.9),.12)
for t in (31.8,32.02,33.0,33.22,34.0,34.22,34.7,34.92,36.8,37.02,37.6,37.82):add(fx,t,heart(),.75)
add(fx,35.0,boom(1.2),.9);add(fx,38.35,boom(2),1.5);add(fx,38.35,clang(220),.35);add(fx,39.05,pop(500),.3)
# original score: D minor, 144 bpm drive with quiet flashback and reveal
B=60/144;m=lambda n:440*2**((n-69)/12)
def saw(n,d,c=9):x=tt(d);w=sum(np.sin(2*np.pi*m(n)*k*x)/k for k in range(1,c));return w*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def pluck(n,d=.3):x=tt(d);return saw(n,d,6)*np.exp(-x*11)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.25*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bell(n,d=1.4):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)*np.exp(-x*7))*np.exp(-x*3.2)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+46)*x)*np.exp(-x*16)
def sn():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*26)
def hat():x=tt(.04);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*110)
ch=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])];mel=[74,None,77,74,81,None,79,77,74,None,77,74,82,81,79,77,77,None,81,77,84,None,82,81,79,None,76,79,84,82,79,76]
def drive(a,b,full=1):
    q=0;t=a
    while t<b-.05:
        r,c=ch[(q//4)%4]
        if q%2==0 or full:add(mu,t,kick(),.75)
        if q%2:add(mu,t,sn(),.2)
        for i in range(4):add(mu,t+i*B/4,saw(r+(12 if i==2 else 0),B/4*.85,7),.09)
        for i in range(2):
            add(mu,t+i*B/2,hat(),.12)
            if full:
                n=mel[(q*2+i)%32]
                if n:add(mu,t+i*B/2,pluck(n),.1)
            else:add(mu,t+i*B/2,pluck(c[(q+i)%3]),.07)
        q+=1;t+=B
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.15),g)

pads(0,4.2,[[38,50,56],[37,49,56]],.12)
for i in range(9):add(mu,i*.48,kick(),.4)
drive(4.78,7.35,0);drive(7.35,11.9);pads(12.0,14.3,[[38,50,57,62]],.12)
pads(14.35,17.1,[[58,62,65,70],[60,64,67,72]],.1)
for t,n in [(14.8,74),(15.2,77),(15.6,81),(16.0,82),(16.4,81),(16.8,77)]:add(mu,t,bell(n),.15)
drive(17.1,19.95,0);pads(19.95,22.5,[[50,57,62,65]],.1);add(mu,20.2,bell(74),.12);add(mu,21.0,bell(77),.12);add(mu,21.8,bell(81),.12)
drive(22.5,23.9,0);pads(23.95,25.9,[[53,57,60,65]],.1)
for i in range(7):add(mu,25.9+i*.2,sn(),.05+i*.025)
drive(27.3,29.8);pads(30.2,33.2,[[38,50,57],[37,49,56]],.1);pads(33.2,36.7,[[38,44,50],[37,43,49]],.13)
for t,n in [(33.4,74),(33.9,80),(34.4,73),(35.3,62),(36.2,68),(36.9,74),(37.5,80)]:add(mu,t,bell(n),.13)
pads(36.7,38.35,[[38,50,56,62]],.12);drive(38.35,40.6);
for n in (38,50,57,62,65):add(mu,40.5,pad(n,.55),.09)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
