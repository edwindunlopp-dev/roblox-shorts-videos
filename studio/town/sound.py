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

def boom(d=1.8):x=tt(d);n=lp(R.normal(size=len(x)),90);n/=abs(n).max();return (n+.9*np.sin(2*np.pi*(60*np.exp(-x*3)+30)*x))*np.exp(-x*2.6)
def step():x=tt(.07);return lp(R.normal(size=len(x)),12)*np.exp(-x*60)*3
def bird(f=3200):x=tt(.16);return np.sin(2*np.pi*(f*x+260*np.sin(2*np.pi*22*x)/22))*np.sin(np.pi*x/.16)
def cricket():x=tt(.5);return np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*26*x)>.2)*np.sin(np.pi*x/.5)
def ring():x=tt(.8);return (np.sin(2*np.pi*1150*x)+np.sin(2*np.pi*1420*x))*(np.sin(2*np.pi*20*x)>0)*.5*np.minimum(1,(.8-x)*12)
def crowdm(d):
    x=tt(d);o=np.zeros(len(x))
    for k in range(9):o+=np.sin(2*np.pi*(150+k*31)*x+3*np.sin(2*np.pi*(3+k*.7)*x+k))*(.5+.5*np.sin(2*np.pi*(1.3+k*.31)*x+k*2))
    return lp(o,6)/9*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
def engine(d,f=46):x=tt(d);return lp(np.sign(np.sin(2*np.pi*f*x+.6*np.sin(2*np.pi*7*x))),50)*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
m=lambda n:440*2**((n-69)/12)
def pizz(n,d=.42):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.45*np.sin(4*np.pi*m(n)*x)*np.exp(-x*12)+.2*np.sin(6*np.pi*m(n)*x)*np.exp(-x*22))*np.exp(-x*10)
def tuba(n,d=.3):x=tt(d);return np.tanh(1.6*(np.sin(2*np.pi*m(n)*x)+.3*np.sin(4*np.pi*m(n)*x)))*np.minimum(1,x*50)*np.exp(-x*4)*np.minimum(1,(d-x)*30)
def whistle(n,d):x=tt(d);return np.sin(2*np.pi*m(n)*x+.35*np.sin(2*np.pi*5.5*x)*np.minimum(1,x*4))*np.minimum(1,x*25)*np.minimum(1,(d-x)*18)
def piano(n,d=2.2):x=tt(d);return sum(np.sin(2*np.pi*m(n)*k*x)*a*np.exp(-x*(1.6+k*.9)) for k,a in((1,1),(2,.5),(3,.22),(4,.12)))*np.minimum(1,x*200)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.2*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*1.5)*np.minimum(1,(d-x)*1.5)
def brush():x=tt(.08);n=R.normal(size=len(x));return (n-lp(n,7))*np.exp(-x*55)
def tick():x=tt(.03);return np.sin(2*np.pi*2100*x)*np.exp(-x*170)
# bouncy small-town tune, key of C. a..b seconds
def bounce(a,b,vol=1,bpm=126,tune=((76,1),(79,.5),(76,.5),(72,1),(None,1),(74,.5),(77,.5),(76,.5),(74,.5),(71,1),(None,1),(76,1),(79,.5),(84,.5),(81,1),(None,1),(79,.5),(77,.5),(74,.5),(71,.5),(72,1),(None,1))):
    B=60/bpm;ch=[(48,(64,67)),(43,(62,65)),(45,(60,64)),(43,(59,62))];t=a;q=0
    while t<b-.1:
        r_,c=ch[(q//4)%4];add(mu,t,tuba(r_-12 if q%2==0 else r_-5),.22*vol)
        for n in c:add(mu,t+B/2,pizz(n),.12*vol)
        add(mu,t+B/2,brush(),.1*vol);q+=1;t+=B
    t=a;i=0
    while t<b-.2:
        n,l=tune[i%len(tune)]
        if n:add(mu,t,whistle(n,l*B*.92),.075*vol)
        t+=l*B;i+=1
def finish(duck=.55):
    global fx,mu
    fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
    o=v*.97+fx*.5*(1-.3*e)+mu*(.8-duck*.8*e);k=SR//8;o[-k:]*=np.linspace(1,0,k);o=np.tanh(o*1.02);sf.write(ep+'/mix.wav',np.stack([o,o],1),SR)
Lm={l['id']:l for l in tm['lines']};S=lambda i:Lm[i]['s'];E=lambda i:Lm[i]['e']
