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

for n_,t in cu.items():
    if n_ in('stairs','loser','deleted','every','job','quit2','who','wait','touch','bought'):add(fx,t-.08,whoosh(.26,22),.1)
def wind(d,g=1):
    x=tt(d);n=lp(R.normal(size=len(x)),70);n/=abs(n).max();return n*(.6+.4*np.sin(x*.9+1))*np.minimum(1,x*2)*np.minimum(1,(d-x)*4)*g
OFF=C['off'];HIT=C['hit'];GO=C['go'];MISS=C['miss'];GRAB=C['grab'];BAND=C['band']
add(fx,0,wind(OFF+.05),.16)                       # the wind belongs to the sky: it stops when the sky does
add(fx,.02,boom(1.4),.8);add(fx,.02,clang(620),.12)
add(fx,s0('del')-.05,boom(1.6),1.0);add(fx,e0('del')-.1,crumble(1.0),.3)
# race: jumps, landings, steps being deleted behind them
add(fx,GO,boom(1),1.1);add(fx,GO,whoosh(.5,8),.7)
RATE=7.27/(MISS-GO)
for i in range(8):
    t=GO+i/RATE
    if t<MISS-.1:
        add(fx,t+.2/RATE,whoosh(.28,9),.2)
        for q,(d,g) in enumerate(((.82,.5),(.96,.35),(1.08,.35))):add(fx,t+d/RATE,step(),g)
        for d in(.7,.9,1.0):add(fx,t+d/RATE-.09,step(),.22)
    tv=GO+(i+1.9)/RATE
    if tv<GRAB:add(fx,tv,crumble(.8),.34);add(fx,tv,boom(.5),.3)
add(fx,MISS,crumble(1.2),.7);add(fx,MISS,boom(1.2),.9);add(fx,MISS+.12,slide(900,190,GRAB-MISS-.12),.16);add(fx,MISS+.2,whoosh(GRAB-MISS-.2,16),.5)
add(fx,GRAB,bonk(),1.0);add(fx,GRAB,boom(1.0),1.1)
for i in range(5):add(fx,GRAB+.7+i*.55,pop(180+30*i),.10)
add(fx,C['up'],whoosh(.45,12),.45);add(fx,C['up']+.45,step(),.7);add(fx,C['shove'],bonk(),.7);add(fx,C['shove'],whoosh(.3,8),.5)
t=C['shove']+.35
while t<s0('forty')-.1:add(fx,t,step(),.4);t+=.2
add(fx,HIT,clunk(),1.0);add(fx,HIT,boom(1.6),1.1)
for i,n in enumerate((62,69,74,78)):add(fx,HIT+.05+i*.07,ding(440*2**((n-69)/12)),.12)
add(fx,C['del'],zap(),.4);add(fx,C['del'],boom(1.2),.8);add(fx,C['del']+.2,crumble(1.8),.4);add(fx,C['del'],hum(OFF-C['del'],52),.05)
for i in range(5):add(fx,cu['no']+.02+i*.1,step(),.45)
add(fx,cu['glow']+1.05,ding(1318),.07);add(fx,cu['touch']+.3,ding(1318),.1);add(fx,cu['touch']+.05,heart(),.7);add(fx,cu['touch']+.3,heart(),.5)
# the sky switches off, tile by tile, then a dead room hum
for i in range(9):add(fx,OFF+i*.085,clunk(),.55-.03*i)
add(fx,OFF+.05,slide(480,38,.9),.32);add(fx,OFF+.78,boom(2.2),1.5)
add(fx,OFF+.8,hum(T-OFF-1.0,50),.075)
t=C['spin']+.1
while t<T-1.2:add(fx,t,pop(1250)[:int(.02*SR)],.05);t+=1/.7/2
for d in(0,.55,.95):add(fx,C['press']+d,pop(700),.4)
add(fx,C['deny'],slide(300,140,.35),.4);add(fx,C['deny']+.02,clunk(),.6);add(fx,s0('know')+.55,boom(1.8),.9)
add(fx,BAND-.6,sweep(180,1500,.6,1.6)*tt(.6)/.6,.16);add(fx,BAND-.45,whoosh(.45,6),.4);add(fx,BAND,clang(1180),.6);add(fx,BAND,clunk(),1.2);add(fx,BAND,boom(2),1.3);add(fx,BAND+.15,slide(420,300,.18),.25)
add(fx,C['card'],boom(2),.9)
# original score in D minor: an old music box tune over warm pads, a pulse for the climb, almost nothing after the sky goes out
B=60/126
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.25),g)
TUNE=(69,74,77,76,72,74,69,65)
def box_(t,g=.12,sp=.36,tr=0,k=8):
    for i,n in enumerate(TUNE[:k]):add(mu,t+i*sp,bell(n+tr,2.0),g)
def tk():x=tt(.5);return np.sin(2*np.pi*(92*np.exp(-x*18)+49)*x)*np.exp(-x*8)+.22*lp(R.normal(size=len(x)),14)*np.exp(-x*30)
def climbmus(a,b,g=1):
    t=a;q=0
    while t<b-.03:
        r=[38,38,34,36][(q//8)%4]
        if q%2==0:add(mu,t,kick(),.6*g)
        if q%8 in(3,6):add(mu,t,tk(),.55*g)
        add(mu,t,saw(r+(12 if q%4==3 else 0),B/2*.8,7),.11*g);add(mu,t,pluck(r+[24,31,36,31][q%4],.3),.10*g)
        add(mu,t+B/4,hat(),.07*g);q+=1;t+=B/2
pads(0,GO,[[26,38,45,50,57],[34,46,53,58],[31,43,50,55,58]],.085);box_(.25,.11,.5,0,8)
for i in range(7):add(mu,GO-1.05+i*.15,sn(),.03+.02*i)
climbmus(GO,MISS,1.1);pads(GO,MISS,[[50,57,62],[46,53,58],[48,55,60]],.05)
pads(GRAB,C['up'],[[34,46,53,57,62],[36,48,55,60,64],[38,45,50,57,62]],.085);box_(s0('why')+.1,.11,.42,0,8)
climbmus(C['shove'],HIT,.8);pads(HIT,C['del'],[[38,50,57,62,66]],.1)
pads(C['del'],cu['quit'],[[37,49,52,55],[38,50,53,57]],.11)
for i in range(6):add(mu,C['del']+i*B,tk(),.4)
pads(cu['quit'],cu['glow'],[[34,46,50,53],[31,43,50,58],[33,45,52,55]],.075);box_(cu['quit']+.3,.07,.55,-12,8)
pads(cu['glow'],OFF,[[38,45,50,53],[37,44,49,53]],.09);box_(cu['touch']-.1,.09,.3,0,5)
# after the switch-off: the tune again, too slow and one note wrong
pads(OFF+.8,s0('know'),[[26,38,39],[25,37,44]],.10)
for i,n in enumerate((69,74,77,75)):add(mu,s0('did')+.2+i*.95,bell(n-12,2.6),.10)
pads(s0('know'),BAND,[[25,37,43,49]],.12);pads(BAND,T,[[26,38,45,51],[26,38,45,50]],.12)
for i,n in enumerate((69,74,77,76,72,73)):add(mu,s0('end')-.3+i*.62,bell(n-12,2.4),.12)
add(mu,C['card']+.75,bell(57,2.4),.12)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
