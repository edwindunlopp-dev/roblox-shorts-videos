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

def bub(f=300):x=tt(.28);return np.sin(2*np.pi*np.cumsum(f*(1+2.2*(x/.28)**2+.1*np.sin(2*np.pi*23*x)))/SR)*np.exp(-x*7)*np.minimum(1,x*90)
def bpop():x=tt(.12);n=R.normal(size=len(x));return (n-lp(n,5))*np.exp(-x*70)*.6+sweep(900,2200,.12)*np.exp(-x*40)*.5
def buzz():x=tt(.5);return np.sign(np.sin(2*np.pi*150*x))*.35*np.minimum(1,(.5-x)*12)*np.minimum(1,x*60)
def flip():x=tt(.05);return lp(R.normal(size=len(x)),4)*np.exp(-x*70)*2
def squeak(f=900):x=tt(.13);return np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*x/.13)))/SR)*np.hanning(len(x))
def achoo():
    a=tt(.42);n=lp(R.normal(size=len(a)),3);i=n/abs(n).max()*(a/.42)**2*.45+np.sin(2*np.pi*np.cumsum(210+260*(a/.42))/SR)*(a/.42)**1.5*.4
    x=tt(.55);n=R.normal(size=len(x));o=(n-lp(n,7))*np.exp(-x*9)*.9+np.sin(2*np.pi*np.cumsum(330*np.exp(-x*3)+80)/SR)*np.exp(-x*9)*.8
    return np.concatenate([i,o])
for n in C['names'][1:]:
    if n not in('f2','f3','splat','board4','board2','moon','twitch'):add(fx,cut[n]-.1,whoosh(.24,12),.13)
for p in(C['p1'],C['p2'],C['p3']):add(fx,p-.2,bub(260),.6);add(fx,p,bpop(),.6);add(fx,p+.03,slide(400,1300,.35),.13)
add(fx,cut['hide']+.02,pop(420),.4);add(fx,cut['hide']+.14,pop(560),.35)
for i in range(4):add(fx,cut['board4']+.05+i*.06,flip(),.4)
add(fx,cut['board4']+.3,ding(988),.13);add(fx,cut['two']+.5,ding(1976),.1);add(fx,cut['two']+1.15,ding(1480),.08)
add(fx,cut['vexsee']+.35,slide(300,1500,.35),.15)
for i in range(5):add(fx,cut['xray']+.03+i*.14,sweep(1200,1300,.06),.13)
t=cut['run']
while t<C['tb']-.1:add(fx,t,step(),.5);add(fx,t+.05,clang(1500)[:4000]*np.linspace(1,0,4000),.12);t+=.12
for i in range(6):add(fx,cut['run']+i*.2,bub(300+i*20),.3)
b=C['tb'];add(fx,b,bub(200),.8);add(fx,b,bpop(),.6);add(fx,b+.05,slide(300,1200,.7),.14)
for i in range(3):add(fx,b+.05+i*.06,flip(),.35)
add(fx,cut['cheat']+.05,pop(500),.35)
t=cut['chase']
while t<cut['grab']+.45:add(fx,t,step(),.55);t+=.143
for i in range(9):add(fx,cut['chase']+i*.19,bub(280+(i*53)%160),.34)
add(fx,cut['grab']+.47,clang(620),.4);add(fx,cut['this'],whoosh(.4,14),.3)
s=C['thr'];add(fx,s,whoosh(.35,7),.9);p=C['spl'];add(fx,p,splash(.9),1.3);add(fx,p,bonk(),.8);add(fx,p+.02,boom(.8),.6)
for i in range(7):add(fx,p+.3+i*.12,pop(300+(i*91)%260),.16)
for i in range(9):add(fx,cut['gog']+.8+i*.17,squeak(700+(i%2)*160),.12)
for i in range(4):add(fx,cut['gog']+.12+i*.12,squeak(420),.22)
for i in range(11):add(fx,cut['prints']+i*.12,squeak(520+(i%2)*120),.2);add(fx,cut['prints']+i*.12,step(),.3)
add(fx,cut['nice']+.72,ding(1319),.16)
b=C['nb'];add(fx,b-.24,bub(300),.7);add(fx,b,bpop(),.7);add(fx,b+.05,slide(300,1300,.7),.15)
for i,n in enumerate((784,988,1175,1568)):add(fx,cut['iwin']+.05+i*.09,ding(n),.15)
b=C['b2']
for i in range(5):add(fx,b-.28+i*.055,flip(),.5)
add(fx,b,buzz(),.5);add(fx,b,boom(1.),.8)
add(fx,cut['uhoh']+.1,slide(700,160,.6),.16);add(fx,cut['uhoh']+.4,squeak(1100),.2);add(fx,cut['uhoh']+.62,squeak(1300),.2)
z=C['snz'];add(fx,z-.42,achoo(),1.15);add(fx,z,boom(1.),.8)
k=C['crk'];br=C['brk']
t=k;g=.2
while t<br-.03:add(fx,t,snap(),.45);add(fx,t,crunch(.1),.6);t+=g;g=max(.05,g*.85)
add(fx,k,rumble(br-k+.2),.7);add(fx,br,boom(1.5),1.3);add(fx,br,shatter(1.1),.6)
for i in range(8):add(fx,br+.3+i*.11,crunch(.07),.3)
add(fx,cut['year']+.1,pop(380),.3)
c=C['crown'];add(fx,c,boom(.8),.7)
for i in range(9):add(fx,c+i*.06,bpop(),.5)
for i,n in enumerate((784,988,1175,1568,1976)):add(fx,c+.05+i*.08,ding(n),.17)
x=tt(1.7);n=lp(R.normal(size=len(x)),3);n-=lp(n,30);add(fx,c+.1,n/abs(n).max()*np.minimum(1,x*8)*np.minimum(1,(1.7-x)*1.5)*(.7+.3*np.sin(2*np.pi*9*x)),.28)
for i in range(4):add(fx,C['b1']+i*.06,flip(),.4)
add(fx,C['b1']+.2,ding(740),.15)
q=C['eye'];add(fx,q,squeak(500),.25);add(fx,q,boom(1.6),.55);add(fx,q+.5,squeak(900),.16);add(fx,q+.75,squeak(1050),.16)
x=tt(.42);n=R.normal(size=len(x));n=n-lp(n,4);add(fx,C['end']+.0,n/abs(n).max()*np.hanning(len(x)),.0)
add(fx,C['end']+.12,pop(420),.5);add(fx,C['end']+.2,ding(1568),.2)
B=60/138;m=lambda n:440*2**((n-69)/12)
def saw(n,d,c=9):x=tt(d);w=sum(np.sin(2*np.pi*m(n)*k*x)/k for k in range(1,c));return w*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def pluck(n,d=.3):x=tt(d);return saw(n,d,6)*np.exp(-x*11)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.25*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bell(n,d=1.4):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)*np.exp(-x*7))*np.exp(-x*3.2)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+46)*x)*np.exp(-x*16)
def sn():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*26)
def hat():x=tt(.04);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*110)

# original score: sneaky swing in D minor, plucked bass and toy-piano
def upb(n,d=.34):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.45*np.sin(4*np.pi*m(n)*x)+.2*np.sin(6*np.pi*m(n)*x)*np.exp(-x*12))*np.exp(-x*6)*np.minimum(1,x*200)*np.minimum(1,(d-x)*30)
WALK=[38,41,45,47,46,45,43,41,43,46,50,51,45,49,52,49];CH=[[65,69,74],[65,70,74],[67,70,74],[67,73,76]]
MEL=[74,None,77,81,None,80,81,None,82,None,81,77,None,74,None,None,79,None,82,86,None,85,86,None,85,None,82,79,81,None,None,73]
def sneak(a,b,lv=2,g=1):
    q=0;t=a
    while t<b-.05:
        add(mu,t,upb(WALK[q%16]),.3*g);c=CH[(q//4)%4]
        if q%2 and lv>0:
            add(mu,t,sn(),.12*g)
            for n in c:add(mu,t,pluck(n,.16),.05*g)
        add(mu,t,hat(),.16*g);add(mu,t+B*.66,hat(),.1*g)
        if lv>1:
            if q%2==0:add(mu,t,kick(),.6*g)
            for i in(0,1):
                n=MEL[(q*2+i)%32]
                if n:add(mu,t+(B*.66 if i else 0),bell(n,.5),.13*g);add(mu,t+(B*.66 if i else 0),pluck(n,.2),.07*g)
        q+=1;t+=B
def fast(a,b):
    q=0;t=a;h=B/2
    while t<b-.03:
        r=[38,38,41,38,46,46,45,43][(q//2)%8];add(mu,t,saw(r,h*.85,7),.13);add(mu,t,hat(),.18)
        if q%2==0:add(mu,t,kick(),.75)
        else:add(mu,t,sn(),.22)
        add(mu,t,pluck([74,77,81,77,82,81,80,81][q%8],.2),.12);add(mu,t+h/2,pluck([69,69,74,69,74,74,73,73][q%8],.15),.06);q+=1;t+=h
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.15),g)
fast(0,cut['hide']);sneak(cut['hide'],cut['vexsee'],1);pads(cut['vexsee'],cut['run'],[[38,50,53,57],[37,49,55,58]],.1);sneak(cut['vexsee'],cut['run'],0)
fast(cut['run'],C['tb']);sneak(cut['tbub']+.3,cut['chase'],2);fast(cut['chase'],C['thr'])
pads(C['spl']+.3,cut['prints'],[[38,50,57,65],[43,50,58,62]],.07);sneak(cut['gog'],cut['nbub'],1)
for i,n in enumerate([62,67,71,74,79]):add(mu,cut['iwin']+.05+i*.09,bell(n+12),.12)
fast(cut['iwin']+.5,C['b2']-.3)
pads(C['b2']+.1,cut['twitch'],[[38,50,56,59],[37,49,55,58]],.12)
for i,n in enumerate([74,80,79,73]):add(mu,cut['says']+.1+i*.52,bell(n),.12)
sneak(cut['ask'],cut['crack'],0);pads(cut['crack'],C['brk'],[[45,49,55,58,61]],.12)
sneak(cut['gus']+.3,cut['okay'],2,.85);pads(cut['okay'],C['crown'],[[43,55,59,62],[45,57,61,64]],.09)
MAJ=[(38,[66,69,74]),(43,[67,71,74]),(45,[69,73,76]),(38,[66,69,78])]
t=C['crown'];q=0
while t<cut['wait']-.05:
    r,c=MAJ[q%4];add(mu,t,kick(),.7);add(mu,t+B/2,sn(),.2);add(mu,t,saw(r,B*.8,7),.12)
    for i,n in enumerate(c):add(mu,t+i*B/3,bell(n+12,.7),.13);add(mu,t,pluck(n),.08)
    q+=1;t+=B
pads(cut['wait'],cut['board1'],[[38,50,56,59]],.11);pads(cut['board1'],C['eye'],[[37,49,52,58]],.12)
for i,n in enumerate([74,80,79]):add(mu,cut['board1']+.2+i*.42,bell(n),.14)
pads(C['eye'],C['end'],[[43,55,62,66],[38,57,62,69]],.08)
for i,n in enumerate([86,81,78,81,86,90]):add(mu,C['eye']+.1+i*.45,bell(n),.09)
sneak(C['end']+.1,T-.5,2);add(mu,T-.5,upb(38),.35);add(mu,T-.5,bell(86,.5),.15)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
