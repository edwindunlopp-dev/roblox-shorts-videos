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
for t in [2.72,4.18,8.45,12.42,13.62,15.48,18.9,20.2,22.62,26.6,28.7,30.9,32.2,35.2,38.7,40.15]:add(fx,t-.1,whoosh(.24,12),.17)
add(fx,.0,boom(1.2),.5);add(fx,3.5,zap(),.5);add(fx,3.5,boom(.7),.5);add(fx,5.9,whoosh(.4,5),.25);add(fx,6.55,zap(),.4);add(fx,7.08,whoosh(.3,6),.25)
add(fx,10.4,clang(440),.3);add(fx,10.4,boom(.9),.7);add(fx,10.3,rumble(3.3),.45)
for i in range(16):add(fx,10.5+i*.165,step(),.35)
for t in [11.2,11.75,12.25]:add(fx,t,slide(1300,260,.7),.05)
add(fx,12.95,bonk(),.9);add(fx,13.0,slide(1700,350,.7),.13);add(fx,13.75,pop(200),.4)
for i in range(5):add(fx,13.9+i*.3,pop(500-i*50),.12)
add(fx,15.4,rumble(1.5),.35)
for i in range(3):add(fx,15.6+i*.4,clang(300)[:12000]*np.linspace(1,0,12000),.12)
add(fx,16.85,whoosh(.3,14),.25)
for i in range(6):add(fx,18.92+i*.07,step(),.4)
add(fx,19.35,pop(260),.6);add(fx,19.5,whoosh(.5,14),.45);add(fx,19.95,bonk(),.4)
for i in range(13):add(fx,20.22+i*.086,step(),.4)
add(fx,20.2,rumble(2),.4);add(fx,21.35,whoosh(.8,7),.4);add(fx,22.2,boom(1.4),1.1);add(fx,22.2,clang(190),.6)
add(fx,24.6,rumble(2),.9);add(fx,25.7,boom(1.2),.8);add(fx,26.62,slide(120,55,.7),.35);add(fx,27.05,whoosh(.45,16),.5);add(fx,27.55,boom(1.5),1.3);add(fx,27.57,zap(),.4)
add(fx,29.2,bonk(),.6);add(fx,30.1,whoosh(.45,16),.55);add(fx,30.35,slide(400,1100,.35),.12);add(fx,30.55,boom(1.1),1.2)
for i in range(16):add(fx,32.22+i*.082,step(),.42)
add(fx,33.45,slide(300,1500,.55),.15);add(fx,33.95,whoosh(.7,20),.5);add(fx,34.62,boom(1.8),1.7);add(fx,34.62,clang(620),.6);add(fx,34.62,bonk(),1.)
for i in range(7):add(fx,34.75+i*.09+R.random()*.04,clang(900+R.random()*900)[:7000]*np.linspace(1,0,7000),.12)
for t in (35.5,35.72,36.6,36.82,37.6,37.82):add(fx,t,heart(),.8)
add(fx,38.7,boom(.9),.6);add(fx,40.45,whoosh(.35,8),.35);add(fx,40.75,clang(1150),.5);add(fx,40.75,boom(.8),.5)
for t in (42.0,42.65):add(fx,t,boom(.6),.8)
add(fx,42.3,slide(150,900,1.7),.12);add(fx,43.45,clang(1400),.3);add(fx,43.85,whoosh(.25,8),.6);add(fx,44.05,boom(2),1.5);add(fx,44.2,clang(220),.3)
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
pads(0,5.9,[[38,50,57,62],[34,46,53,62]],.09)
for i in range(12):add(mu,i*.49,kick(),.35)
pads(5.95,8.45,[[58,62,65],[60,64,67]],.09)
for i,n in enumerate([74,77,81,79,77,76]):add(mu,5.95+i*.4,bell(n),.13)
for i in range(8):add(mu,8.6+i*.22,sn(),.04+i*.02)
drive(10.4,16.8);pads(16.8,18.9,[[50,57,62,65]],.1);add(mu,17.0,bell(74),.12);add(mu,17.8,bell(77),.12);drive(18.9,22.2)
pads(22.6,26.6,[[38,50,57],[37,49,56]],.12);drive(26.6,30.9,0);drive(30.9,34.0);pads(34.0,34.6,[[62,69,74]],.06)
pads(35.2,38.7,[[50,57,65],[46,58,62]],.1)
for t,n in [(35.4,69),(35.9,74),(36.4,77),(37.1,76),(37.8,74),(38.3,69)]:add(mu,t,bell(n),.17)
pads(38.7,44.05,[[38,50,56],[37,49,56]],.12)
for i in range(16):add(mu,40.8+i*.2,kick(),.25+i*.03)
for n in (38,50,57,62,65):add(mu,44.1,pad(n,1.9),.09)
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.97+fx*.52*(1-.35*e)+mu*(.62-.32*e);mix[-SR//6:]*=np.linspace(1,0,SR//6);mix=np.tanh(mix*1.02)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
