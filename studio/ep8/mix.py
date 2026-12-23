import numpy as np,soundfile as sf,json,sys
ep=sys.argv[1];SR=48000;tm=json.load(open(ep+'/timing.json'));T=tm['T'];N=int(T*SR)
v,_=sf.read(ep+'/voice.wav');v=v[:N]
# soften the breathy release after the last consonant of the opening lines (it was heard as 'Zippo', 'brothers')
for l in tm['lines']:
    if l['id'] in ('not','copy','liar'):
        d,g={'not':(.3,.12),'copy':(.24,.25),'liar':(.15,.2)}[l['id']];i=int((l['e']-d)*SR);r=int(.02*SR);k=np.ones(int(l['e']*SR)+200-i)*g;k[:r]=np.linspace(1,g,r);v[i:i+len(k)]*=k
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
    if n_ in('dkcu','zpcu','dk2','horror','stop','want','brb','him','made','nobody','wrote','real','zap2'):add(fx,t-.08,whoosh(.26,22),.1)
# opening clash and locked blades
add(fx,C['hit0'],clash(),.7);add(fx,C['hit0'],boom(1.0),.7)
for i in range(6):add(fx,.35+i*.19,spark(),.07)
# lights clunk on
for i in range(12):add(fx,C['lights']+i*.1+.0,clunk(),max(.25,1-.06*i))
add(fx,C['lights'],boom(2),.9);add(fx,C['lights'],hum(cu['f1']-C['lights']),.09)
for t in (cu['pods']+.05,cu['pods']+.9):add(fx,t,whoosh(.8,40),.2)
for a in(s0('dup')-.05,s0('dup2')-.05):add(fx,a,slide(520,260,.22),.2);add(fx,a+.16,slide(390,200,.3),.2)
# duel
add(fx,cu['f1']+.05,whoosh(.45,9),.6);add(fx,C['f1'],clash(),1.2);add(fx,C['f1'],boom(1.3),1.3)
for i,h in enumerate(C['h2']):add(fx,h-.16,whoosh(.2,7),.5);add(fx,h,clash(),.85);add(fx,h,boom(.5),.55)
add(fx,C['kick'],bonk(),1.);add(fx,C['kick'],boom(.8),1.);add(fx,C['kick']+.12,slide(900,200,.5),.08)
for i in range(6):add(fx,C['kick']+.15+i*.07,spark(),.18)
add(fx,C['lock']-.2,whoosh(.25,7),.5);add(fx,C['lock'],clang(1500),.5);add(fx,C['lock'],boom(1),.8)
for i in range(3):add(fx,cu['stop']+.02+i*.13,step(),.4)
for a,b in((cu['stop'],cu['him']),):
    t=a+.6
    while t<b:add(fx,t,heart(),.6);add(fx,t+.2,heart(),.45);t+=1.02
# deletion
add(fx,C['snap'],zap(),.35);add(fx,C['snap'],boom(1.5),1.);add(fx,C['snap'],hum(C['fall']-C['snap'],47),.16);add(fx,C['snap']+.3,crumble(2.2),.35);add(fx,C['fall']-.3,crumble(1.6),.7);add(fx,C['fall']-.2,slide(420,60,.8),.2)
add(fx,C['clang'],clang(980),.8);add(fx,C['clang']+.19,clang(1040),.35);add(fx,C['clang']+.36,clang(1100),.16)
for i in range(16):add(fx,C['boot']+i*.085,pop(1500+80*(i%3))[:int(.03*SR)],.16)
add(fx,C['boot']+1.15,boom(1.6),.9)
# joined
for i,n in enumerate((76,83)):add(fx,C['join']+i*.14,ding(440*2**((n-69)/12)),.2)
add(fx,C['door']+.1,rumble(1.4),.8);add(fx,C['door']+.1,slide(70,130,1.1),.3)
for i in range(5):add(fx,C['door']+.75+i*.24,step(),.22+.05*i)
add(fx,C['eyes'],boom(2.2),1.5);add(fx,C['eyes'],rumble(1.5),.6)
for i in range(15):add(fx,C['eyes']+i*.045,pop(300-i*8),.13)
add(fx,C['black']+.05,boom(2),1.1);add(fx,C['black']+.5,clang(1450),.3)
# original score: C minor, slow dread; taiko under the duel; a five note lullaby that belongs to the brothers
B=60/132
def tk():x=tt(.5);return np.sin(2*np.pi*(95*np.exp(-x*18)+52)*x)*np.exp(-x*8)+.25*lp(R.normal(size=len(x)),14)*np.exp(-x*30)
def pads(a,b,cs,g=.08):
    d=(b-a)/len(cs)
    for i,c in enumerate(cs):
        for n in c:add(mu,a+i*d,pad(n,d+.25),g)
def lull(t,g=.13,sp=.42,tr=0):
    for i,n in enumerate((67,72,75,74,67)):add(mu,t+i*sp,bell(n+tr,2.2),g)
def drive(a,b,g=1):
    t=a;q=0
    while t<b-.03:
        r=[36,36,39,34][(q//4)%4]
        if q%4 in(0,3) or q%8==6:add(mu,t,tk(),.8*g)
        for i in range(2):add(mu,t+i*B/4,saw(r+(12 if (q+i)%3==0 else 0),B/4*.8,7),.1*g)
        add(mu,t,hat(),.09*g);q+=1;t+=B/2
drive(0,cu['dkcu'],.5);pads(cu['dkcu'],cu['lights'],[[36,48,51],[35,47,54],[36,48,55]],.07)
for i in range(int((cu['lights']-cu['dkcu'])/.5)):add(mu,cu['dkcu']+i*.5,tk(),.3)
pads(C['lights'],s0('dup'),[[24,36,43,48,55,63],[24,32,44,51,56,60]],.09);lull(C['lights']+1.2,.12,.4)
pads(s0('dup'),cu['f1'],[[35,47,53,54]],.12)
for i in range(8):add(mu,cu['f1']-1.6+i*.2,sn(),.04+i*.022)
drive(cu['f1'],cu['f4']+.1,1.15);pads(C['lock'],cu['brb'],[[36,43,48],[35,42,47],[34,41,46]],.09)
pads(cu['brb'],C['snap'],[[32,44,51,56,60],[34,46,53,58,62]],.08);lull(s0('brb')-.1,.12,.36)
pads(C['snap'],C['clang'],[[36,42,48,54],[35,41,47,53]],.13)
pads(C['boot'],cu['made'],[[24,36,43]],.12)
pads(cu['made'],cu['nobody'],[[32,44,51,56,60],[39,46,51,55,58],[34,41,46,50,53]],.08);lull(s0('twelve')+.1,.11,.55)
pads(cu['nobody'],C['join'],[[36,43,48,51,55],[31,43,47,50,55],[32,44,48,51,56]],.08);lull(s0('nobody')+.2,.1,.5,-12);add(mu,s0('wrote')+.4,bell(63),.12);add(mu,s0('wrote')+1.4,bell(62),.12)
pads(C['door'],cu['eyes'],[[36,48,55,60,64],[32,44,51,56,60],[34,46,53,58,62]],.1);lull(C['door']+.7,.15,.5,12)
pads(cu['eyes'],C['black']+.1,[[24,36,42,48,54]],.14);drive(C['black'],T-.3,1.05);lull(C['black']+.2,.1,.36)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
