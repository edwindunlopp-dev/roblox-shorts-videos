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

def shatter(d=1.3):
    o=np.zeros(int(d*SR));
    for i in range(26):
        q=clang(1300+R.random()*2600)[:int(.25*SR)]*np.linspace(1,0,int(.25*SR));j=int(R.random()**1.6*(d-.3)*SR);o[j:j+len(q)]+=q*.35
    n=R.normal(size=len(o));return o+(n-lp(n,6))*np.exp(-tt(d)[:len(o)]*7)*.5
C=json.load(open(ep+'/cues.json'));cut=dict(zip(C['names'],C['cut']))
def crunch(d=.13):x=tt(d);n=R.normal(size=len(x));return (lp(n,3)-lp(n,14))*np.exp(-x*26)*np.minimum(1,x*200)
def scrape(d):x=tt(d);n=lp(R.normal(size=len(x)),6);n/=abs(n).max();return n*np.minimum(1,x*20)*np.minimum(1,(d-x)*20)*(.5+.5*abs(np.sin(2*np.pi*4*x)))
def boing(f=170):x=tt(.32);return np.sin(2*np.pi*np.cumsum(f*(1+.9*x/.32+.12*np.sin(2*np.pi*17*x)))/SR)*np.exp(-x*7)
def snap():x=tt(.2);n=R.normal(size=len(x));return (n-lp(n,4))*np.exp(-x*38)+np.sin(2*np.pi*330*x)*np.exp(-x*30)
def freeze(d=1.):
    o=np.zeros(int(d*SR)+SR)
    for i in range(18):
        q=ding(1400+R.random()*2400)[:int(.3*SR)]*np.linspace(1,0,int(.3*SR));j=int(i/18*d*SR);o[j:j+len(q)]+=q*.3
    return o
for n in C['names'][1:]:
    if n not in('dust','bridge','impact','burst','poof','roll'):add(fx,cut[n]-.1,whoosh(.24,12),.14)
add(fx,.3,boing(150),.4);add(fx,.78,crunch(.2),1.1);add(fx,.8,bonk(),.35);add(fx,1.5,pop(700),.25);add(fx,2.4,boing(170),.25);add(fx,2.75,crunch(.18),.7)
g=C['go'];add(fx,g-.05,whoosh(.3,6),.8);add(fx,g+.1,splash(.8),.9);add(fx,g+.1,bonk(),.6);add(fx,g+.7,ding(1047),.22);add(fx,g+.72,ding(1568),.2)
t=cut['race']
while t<cut['oops']:add(fx,t,crunch(),.5);t+=.145
t=cut['race']+.2
while t<cut['oops']-.2:add(fx,t,boing(130),.24);add(fx,t+.33,boom(.3),.4);t+=.385
s=C['snap'];t=cut['bridge']
while t<C['stopz']:add(fx,t,crunch(),.35);t+=.14
for i in range(5):add(fx,s-.8+i*.16,scrape(.1),.25)
add(fx,C['stopz']-.25,whoosh(.35,9),.6);add(fx,C['stopz']+.1,crunch(.3),1.1);add(fx,C['stopz']+.1,boom(.6),.7)
add(fx,s,snap(),1.1);add(fx,s,boom(1.2),.9);add(fx,s+.1,slide(900,140,.9),.12)
for i in range(11):add(fx,s+.05+i*.05,bonk()[:7000],.22)
add(fx,s+1.15,boom(1),.35);add(fx,cut['saved']+.75,pop(520),.3)
a,b=C['wr']
for i in range(9):add(fx,a-.5+i*(b-a+.5)/9,scrape(.15),.5)
add(fx,b,ding(988),.16);add(fx,b+.12,ding(740),.16)
l=C['leap'];add(fx,l+.1,crunch(.2),.8);add(fx,l+.18,boing(140),.6);add(fx,l+.2,slide(300,1500,.6),.13);add(fx,l+.3,whoosh(1.0,9),.6);add(fx,l+1.3,boom(.8),.9)
k=C['kick'];h=C['hit'];add(fx,k,bonk(),.8);add(fx,k,rumble(h-k+.4),1.3)
for i in range(9):add(fx,k+.2+i*.19,boom(.3),.35+i*.05)
add(fx,h-.5,whoosh(.4,7),.7);add(fx,h,boom(1.7),1.7);add(fx,h,splash(1.4),1.);add(fx,h+.5,crunch(.3),.5)
for i in range(6):add(fx,cut['heap']+.2+i*.3,crunch(),.25)
t=cut['dig']-.1
while t<C['burst']:add(fx,t,crunch(.12),.7);t+=.1
add(fx,C['burst']-.3,slide(200,1200,.3),.2);add(fx,C['burst'],boom(1.4),1.2);add(fx,C['burst'],shatter(1.1),.45);add(fx,C['burst'],splash(1),.6)
for i,n in enumerate((784,988,1175,1568)):add(fx,C['burst']+.2+i*.09,ding(n),.13)
for i in range(8):add(fx,cut['blz']+i*.14,crunch(),.4)
for i,n in enumerate((1047,1319,1568,2093)):add(fx,cut['iwin']+.05+i*.07,ding(n),.12)
w=C['win'];add(fx,w-.25,freeze(.6),.3);add(fx,w,slide(1800,200,.34),.2);add(fx,w+.34,boom(1.3),1.3);add(fx,w+.34,splash(1),.7);add(fx,w+1.0,pop(300),.4);add(fx,w+1.25,pop(420),.3)
u=C['turn']
for i in range(15):add(fx,u+i*.028,scrape(.09),.4);add(fx,u+.35+i*.02,pop(600+(i*97)%500),.07)
add(fx,u+.05,boom(1.3),1.);add(fx,cut['help'],boing(120),.3);add(fx,C['black'],pop(420),.5);add(fx,C['black']+.02,ding(784),.18)
# original score: G major sleigh-ride chase at 152 bpm, tense minor for the mystery
B=60/152;m=lambda n:440*2**((n-69)/12)
def saw(n,d,c=9):x=tt(d);w=sum(np.sin(2*np.pi*m(n)*k*x)/k for k in range(1,c));return w*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def pluck(n,d=.3):x=tt(d);return saw(n,d,6)*np.exp(-x*11)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.25*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bell(n,d=1.4):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)*np.exp(-x*7))*np.exp(-x*3.2)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+46)*x)*np.exp(-x*16)
def sn():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*26)
def hat():x=tt(.04);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*110)

def bells(t,g=.05):x=tt(.09);n=R.normal(size=len(x));add(mu,t,(n-lp(n,3))*np.exp(-x*45)*(.6+.4*np.sin(2*np.pi*5200*x)),g)
MA=([(43,[67,71,74]),(48,[67,72,76]),(40,[64,67,71]),(38,[66,69,74])],[79,None,83,79,86,None,83,81,79,84,None,88,86,None,84,83,83,None,79,83,88,86,None,83,81,None,78,81,86,90,88,86])
MI=([(40,[64,67,71]),(36,[64,67,72]),(45,[64,69,72]),(35,[63,66,71])],[76,None,79,76,83,None,81,79,76,None,79,84,83,None,79,76,81,None,84,81,88,None,86,84,83,None,78,83,87,None,83,78])
def drive(a,b,K=MA,full=1):
    ch,mel=K;q=0;t=a
    while t<b-.05:
        r,c=ch[(q//4)%4]
        if q%2==0 or full:add(mu,t,kick(),.75)
        if q%2:add(mu,t,sn(),.2)
        for i in range(4):bells(t+i*B/4,.13 if i%2==0 else .07)
        for i in range(2):
            add(mu,t+i*B/2,saw(r+(12 if i else 0),B/2*.8,7),.1)
            n=mel[(q*2+i)%32]
            if full and n:add(mu,t+i*B/2,pluck(n),.1);add(mu,t+i*B/2,bell(n+12,.5),.035)
            if not full:add(mu,t+i*B/2,pluck(c[(q+i)%3]),.08)
        q+=1;t+=B
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.15),g)
pads(0,cut['dont'],[[40,52,55],[39,51,54]],.12);add(mu,.8,bell(76),.15);add(mu,1.2,bell(75),.15)
drive(cut['dont'],g,MA,0);drive(g+.1,cut['follow']);drive(cut['follow'],cut['oops'],MI)
drive(cut['oops'],s-.05,MI,0);pads(s,cut['write'],[[40,47,55,59],[36,48,55,64]],.09)
pads(cut['write'],cut['stop'],[[40,52,55,59],[39,51,54,59],[38,50,53,59]],.09)
for i,n in enumerate([76,79,83,82,76,79,82,81]):add(mu,cut['write']+.2+i*.52,bell(n),.12)
drive(cut['stop'],l,MI,0);drive(l,cut['slow'],MA);drive(cut['slow'],k,MI,0);drive(k,h-.03,MI)
pads(h+.3,cut['no'],[[40,52,55,59],[36,48,55,60]],.1);pads(cut['no'],cut['dig'],[[43,55,59,62]],.1);add(mu,cut['no']+.3,bell(79),.14);add(mu,cut['no']+1.,bell(83),.14)
for i in range(8):add(mu,cut['dig']+i*.13,sn(),.06+i*.02)
drive(C['burst'],cut['iwin'],MA);pads(cut['iwin'],w,[[43,55,62,67,71]],.09)
pads(w+.4,cut['those'],[[39,51,54,58],[40,52,55,59]],.1)
for i,n in enumerate([75,82,76,83,75,81]):add(mu,cut['bsnow']+.2+i*.45,bell(n),.11)
pads(cut['those'],cut['reveal']+.3,[[38,50,56,59]],.11);pads(u,cut['help'],[[37,49,52,58]],.14)
for i,n in enumerate([73,79,85,79]):add(mu,u+.2+i*.4,bell(n),.13)
drive(C['black']-.35,T-.4,MA);
for n in (43,55,62,67,71):add(mu,T-.45,pad(n,.45),.09)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
