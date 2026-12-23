import numpy as np,soundfile as sf,json,sys
ep=sys.argv[1];SR=48000;tm=json.load(open(ep+'/timing.json'));T=tm['T'];N=int(T*SR)
v,_=sf.read(ep+'/voice.wav');v=v[:N];fx=np.zeros(N+SR*4);mu=np.zeros(N+SR*4);R=np.random.default_rng(7)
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

def engine(d,f=70,g=1.5):
    x=tt(d);ph=np.cumsum(f*(1+(g-1)*np.minimum(1,x/max(.3,d)))*(1+.02*np.sin(2*np.pi*9*x)))/SR
    w=np.sign(np.sin(2*np.pi*ph))*.5+np.sin(4*np.pi*ph)*.4;n=lp(R.normal(size=len(x)),8);return lp(w+n*.6,14)*np.minimum(1,x*12)*np.minimum(1,(d-x)*12)
def horn(f=520):x=tt(.16);return (np.sign(np.sin(2*np.pi*f*x))+np.sign(np.sin(2*np.pi*f*1.26*x)))*.2*np.minimum(1,x*90)*np.minimum(1,(.16-x)*60)
def creak(d=.35,a=180,b=420):x=tt(d);f=a+(b-a)*(x/d)+18*np.sin(2*np.pi*31*x);return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.hanning(len(x))*.5
def slam():return np.concatenate([bonk(),np.zeros(int(.5*SR))])[:int(.8*SR)]*1.0+boom(.8)[:int(.8*SR)]*.9
def suck(d=.45):x=tt(d);n=lp(R.normal(size=len(x)),9);n/=abs(n).max();return n*(x/d)**2*np.minimum(1,(d-x)*40)+sweep(200,900,d)*(x/d)**2*.4
def knock():x=tt(.12);return np.sin(2*np.pi*(260*np.exp(-x*20)+140)*x)*np.exp(-x*42)+lp(R.normal(size=len(x)),6)*np.exp(-x*90)
def munch(d=.14):x=tt(d);n=R.normal(size=len(x));return (lp(n,4)-lp(n,20))*np.exp(-x*20)*np.minimum(1,x*150)+.5*np.sin(2*np.pi*110*x)*np.exp(-x*24)
for n in C['names'][1:]:
    if n not in('cap','peek','sign','foot','loom','gulp','chew','wake','lights','more'):add(fx,cut[n]-.1,whoosh(.24,12),.13)
for i in range(3):add(fx,.02+i*.13,knock(),.9)
add(fx,.32,creak(.25),.35);add(fx,C['gulp1']-.12,suck(.42),.9);add(fx,C['slam1'],slam(),1.1);add(fx,C['out'],pop(380),.5);add(fx,C['out']+.05,slide(900,300,.6),.13)
add(fx,C['land'],bonk()[:6000]*np.linspace(1,0,6000),.4);add(fx,C['land']+.28,step(),.4)
add(fx,C['peek'],creak(.3,260,520),.4);add(fx,C['peek']+.2,squeak(900),.14)
add(fx,cut['chef']+.08,pop(480),.4)
for i,n in enumerate((1047,1319,1568,2093)):add(fx,cut['gold']+.05+i*.08,ding(n),.15)
add(fx,cut['mine']+.12,bonk(),.3);add(fx,cut['first']+.05,pop(520),.3)
add(fx,cut['full']+.05,whoosh(.35,9),.35);add(fx,cut['full']+.33,whoosh(.35,7),.35);add(fx,cut['full']+.62,pop(300),.4)
add(fx,cut['swap']+.12,pop(620),.35);add(fx,C['swapd'],bonk()[:7000]*np.linspace(1,0,7000),.35)
add(fx,C['go']-.42,horn(),.35);add(fx,C['go']-.2,horn(),.35)
add(fx,C['go'],engine(cut['kick']-C['go']+.3,75,2.3),1.3);add(fx,C['go']+.04,engine(cut['kick']-C['go'],97,2.1),.9);add(fx,C['go'],scrape(.4),.35)
add(fx,cut['race']+.2,squeak(1200),.18);add(fx,cut['lead']+.05,horn(620),.22)
k=C['kick'];add(fx,k,bonk(),1.);add(fx,k,clang(480),.4)
for i in range(9):add(fx,k+.08+i*(.07+i*.008),whoosh(.09,6),.35)
add(fx,k+1.0,boing(150),.4)
add(fx,cut['turn'],engine(.75,85,1.6),1.2);add(fx,cut['lot'],engine(.4,140,.6),1.);add(fx,cut['lot']+.12,scrape(.42),.7);add(fx,cut['lot']+.12,slide(1500,900,.35),.1)
add(fx,cut['foot'],boom(1.6),.75)
for i in range(4):add(fx,cut['foot']+.12+i*.2,bonk(),.38-i*.07)
add(fx,cut['here'],engine(.7,110,.5),1.)
x=tt(1.6);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();add(fx,cut['loom']-.2,n*np.sin(np.pi*x/1.6),.35)
for i in range(3):add(fx,C['knock']+i*.166,knock(),1.1)
w=C['wake'];add(fx,w,creak(.28,150,300),.55);add(fx,w+.32,boing(210),.28);add(fx,w+.2,boom(.6),.3)
r=C['rise'];add(fx,r,rumble(.8),.8);add(fx,r+.06,boing(90),.7);add(fx,r+.05,boom(1.3),.9);add(fx,r+.1,creak(.4,120,260),.4)
add(fx,cut['alive']+.1,slide(500,1400,.25),.15)
add(fx,cut['snatch']-.1,engine(1.1,130,.7),1.1);add(fx,C['snatch'],whoosh(.25,6),.8);add(fx,C['snatch']+.5,scrape(.3),.4)
add(fx,cut['offer']+.05,boom(.6),.4);add(fx,cut['empty']+.05,creak(.25,300,500),.3);add(fx,cut['empty']+1.0,slide(600,140,.55),.14)
g=C['gulp'];add(fx,g-.08,suck(.5),1.2);add(fx,C['slam'],slam(),1.3)
for i in range(3):add(fx,cut['chew']+.1+i*.19,munch(),.8);add(fx,cut['chew']+.1+i*.19,creak(.12,140,190),.2)
q=cut['real'];add(fx,q+.08,pop(560),.4)
for i,n in enumerate((784,988,1175,1568,1976)):add(fx,q+.1+i*.06,ding(n),.13)
for i in range(7):add(fx,C['toss']+i*.13,whoosh(.2,6),.4);add(fx,C['toss']+.4+i*.13,munch(),.6)
for i in range(4):add(fx,cut['yum']+.02+i*.17,munch(),.6)
for i,n in enumerate((659,784,1047)):add(fx,cut['yum']+.3+i*.1,ding(n),.14)
o=C['open'];add(fx,o,creak(.5,140,420),.5);add(fx,o+.15,ding(1319),.14);add(fx,o+.3,ding(1760),.12)
for i in range(16):add(fx,cut['wifi']+.1+i*.14,sweep(700+(i*347)%900,900+(i*211)%900,.05)*.5,.09)
add(fx,cut['friends']+.1,slide(520,330,.7),.12);add(fx,cut['friends']+1.35,pop(900),.15)
for i in range(3):add(fx,cut['asked']+.2+i*.3,ding(1175+i*150),.09)
p=cut['prize']
for i,n in enumerate((698,880,1047,1397,1760)):add(fx,p+i*.07,ding(n),.18)
x=tt(.95);n=lp(R.normal(size=len(x)),3);n-=lp(n,30);add(fx,p,n/abs(n).max()*np.minimum(1,x*8)*np.minimum(1,(.95-x)*3),.28);add(fx,p+.1,horn(700),.3);add(fx,p+.3,horn(700),.3)
l=C['lights']
for i in range(12):add(fx,l+.05+i*.13,creak(.1,240+i*18,420+i*20),.28);add(fx,l+.08+i*.13,ding(520*2**(i/12)),.12)
j=C['jump']
for i in range(7):add(fx,j-.1+i*.09,slide(900,240,.3),.1);add(fx,j+.2+i*.09,boom(.9),.8 if i==0 else .4);add(fx,j+.22+i*.09,boing(80+i*14),.22)
t=j+1.
while t<T-.5:add(fx,t,bonk(),.25);t+=.39
B=60/138;m=lambda n:440*2**((n-69)/12)
def saw(n,d,c=9):x=tt(d);w=sum(np.sin(2*np.pi*m(n)*k*x)/k for k in range(1,c));return w*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)
def pluck(n,d=.3):x=tt(d);return saw(n,d,6)*np.exp(-x*11)
def pad(n,d):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.5*np.sin(2*np.pi*m(n)*1.004*x)+.25*np.sin(4*np.pi*m(n)*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def bell(n,d=1.4):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sin(6*np.pi*m(n)*x)*np.exp(-x*7))*np.exp(-x*3.2)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+46)*x)*np.exp(-x*16)
def sn():x=tt(.16);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*26)
def hat():x=tt(.04);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*110)


# original score: brass-and-organ pizza ska in F major; the forest gets a slow music-box waltz
B=60/152
def org(n,d):x=tt(d);return sum(np.sin(2*np.pi*m(n)*k*x)*a for k,a in((1,1),(2,.5),(3,.25),(4,.12)))*np.minimum(1,x*120)*np.minimum(1,(d-x)*50)
def brass(n,d):x=tt(d);return lp(saw(n,d,9),3)*np.minimum(1,x*25)*(1+.03*np.sin(2*np.pi*6*x))
CH=[(41,[69,72,77]),(46,[70,74,77]),(48,[70,72,76]),(41,[69,72,77]),(50,[69,74,77]),(46,[70,74,77]),(43,[70,74,79]),(48,[72,76,79])]
ME=[77,None,81,84,None,82,81,None,79,77,None,74,None,None,72,74,77,None,77,79,None,81,None,84,86,None,84,82,79,None,76,None]
def ska(a,b,lead=True,g=1):
    q=0;t=a
    while t<b-.04:
        r,c=CH[(q//4)%8];o=(0,7,12,7)[q%4]
        add(mu,t,saw(r+o-(12 if o==12 else 0),B*.8,6),.15*g)
        for n in c:add(mu,t+B/2,org(n,.11),.07*g)
        add(mu,t+B/2,hat(),.2*g);add(mu,t,kick(),.55*g if q%2==0 else 0)
        if q%2:add(mu,t,sn(),.2*g)
        if lead:
            for i in(0,1):
                n=ME[(q*2+i)%32]
                if n:add(mu,t+i*B/2,brass(n-12,B*.45),.085*g);add(mu,t+i*B/2,pluck(n,.2),.05*g)
        q+=1;t+=B
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.15),g)
def waltz(a,b,g=1,mn=True):
    q=0;t=a;d=.3;A=[(45,[60,64],[76,75,76]),(44,[59,64],[80,76,71]),(45,[60,64],[72,71,72]),(40,[59,62],[68,71,76])] if mn else [(41,[60,69],[81,84,81]),(46,[62,70],[82,86,82]),(48,[64,70],[79,84,88]),(41,[60,69],[89,84,81])]
    while t<b-.05:
        r,c,ml=A[(q//3)%4];add(mu,t,bell(ml[q%3],1.),.14*g)
        if q%3==0:add(mu,t,saw(r,d*1.5,5),.12*g)
        else:
            for n in c:add(mu,t,org(n,.12),.05*g)
        q+=1;t+=d
pads(0,.98,[[45,57,60,64]],.07);waltz(1.15,cut['chef']-.1,1)
ska(cut['chef'],cut['full'],False,.9);waltz(cut['full'],cut['launch'],.9)
ska(C['go'],C['kick']);ska(cut['sign']+.9,cut['lot']+.4,True,.9)
pads(cut['where'],cut['here'],[[41,53,57,60],[44,53,56,59]],.09);waltz(cut['here'],C['wake'],1.)
pads(C['wake'],C['rise'],[[40,52,56,59,64]],.1);pads(C['rise'],cut['snatch'],[[45,52,57,60],[44,52,56,62]],.1)
ska(cut['snatch'],cut['offer'],False,1.);waltz(cut['offer'],cut['uhoh'],.8);pads(cut['uhoh'],C['gulp'],[[41,53,56,59]],.12)
ska(cut['real']+.1,cut['let'],True,.95);pads(cut['let'],C['open'],[[46,58,62,65]],.08)
ska(cut['wifi'],cut['friends']-.1,False,.6);waltz(cut['friends'],cut['prize'],1,False)
ska(cut['prize'],cut['hungry']-.05,True,1.1);waltz(cut['hungry'],C['lights'],.8,False)
pads(C['lights'],C['jump'],[[41,53,57,60],[43,55,58,61],[45,57,60,63]],.12)
ska(C['jump']+.1,T-.75,True,1.1)
for n in(41,53,65,69,72,77):add(mu,T-.72,brass(n,.4),.1)
add(mu,T-.72,kick(),.8)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
