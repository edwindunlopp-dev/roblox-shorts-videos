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

CUT=[1.72,2.35,3.3,5.28,6.15,7.4,9.15,11.95,13.6,16.35,19.4,21.75,24.0,25.1,29.45]
for t in CUT:add(fx,max(0,t-.1),whoosh(.22,12),.16)
def key():x=tt(.03);n=R.normal(size=len(x));return (n-lp(n,8))*np.exp(-x*160)
def zap(up=1):a=slide(300,1900,.28) if up else slide(1900,220,.35);return a+.4*slide(450,2850,.28)[:len(a)] if up else a
def boom(d=1.8):x=tt(d);n=lp(R.normal(size=len(x)),90);n/=abs(n).max();return (n+.9*np.sin(2*np.pi*(60*np.exp(-x*3)+30)*x))*np.exp(-x*2.6)
add(fx,1.86,bonk(),1.);add(fx,1.9,slide(500,1900,.45),.12);add(fx,2.4,bonk(),.9);add(fx,2.4,splash(.5),.35);add(fx,2.85,slide(900,260,.42),.13)
for a,b,txt in [(4.55,5.42,11),(8.45,9.28,14),(12.95,13.75,16),(17.2,18.08,13),(30.95,32.5,15)]:
    e=min(b-.15,a+.8)
    for i in range(txt):add(fx,a+(e-a)*(i+1)/txt,key(),.3)
    if b<32:add(fx,b-.12,ding(1319),.16);add(fx,b-.05,ding(1760),.14)
add(fx,5.5,zap(0),.3);add(fx,5.78,pop(900),.4)
for i in range(6):add(fx,6.2+i*.19,pop(1100+60*(i%2)),.12)
add(fx,9.35,slide(160,620,.6),.35);add(fx,9.95,pop(250),.5);add(fx,10.95,slide(500,110,.42),.2);add(fx,11.35,boom(.9),1.);add(fx,11.35,bonk(),.8)
for i in range(3):add(fx,12.2+i*.4,bonk()[:9000],.3)
for i in range(13):add(fx,14.06+i*.085,pop(260+(i*53)%300),.4);add(fx,13.62+i*.085,slide(1500,500,.4),.03)
add(fx,18.05,boom(.7),.5);add(fx,18.1,slide(200,2400,1.1),.18)
for i in range(6):add(fx,18.15+i*.06,slide(400+i*90,2600,.8),.04)
for i in range(4):add(fx,19.05+i*.08,ding(2093+i*200)[:9000]*np.linspace(1,0,9000),.08)
add(fx,19.42,slide(2000,400,.3),.12);add(fx,19.72,boom(.7),.9);add(fx,19.72,bonk(),.9);add(fx,20.15,pop(300),.4)
add(fx,21.6,rumble(1.1),.7);add(fx,22.5,boom(1.7),1.3);add(fx,22.5,bonk(),.8)
add(fx,26.3,ding(1568),.14);add(fx,26.42,ding(1976),.14)
def scratch():x=tt(.38);n=lp(R.normal(size=len(x)),7);n/=abs(n).max();return n*np.sin(2*np.pi*(9*x+22*x*x))*np.linspace(1,.2,len(x))
add(fx,25.2,scratch(),.4)
add(fx,27.35,slide(300,130,.4),.25);add(fx,27.8,slide(1500,500,.28),.1);add(fx,28.02,ding(2400)[:12000]*np.linspace(1,0,12000),.12)
add(fx,31.7,slide(180,1500,.8),.22);add(fx,32.5,boom(2.2),1.9);add(fx,32.5,splash(1.4),.7)
add(fx,33.5,ding(523),.2);add(fx,33.62,ding(392),.2);add(fx,34.75,pop(700),.35)
B=60/138;m=lambda n:440*2**((n-69)/12)
def pluck(n,d=.3):x=tt(d);return (np.sin(2*np.pi*m(n)*x)+.3*np.sign(np.sin(2*np.pi*m(n)*x))*np.exp(-x*18))*np.exp(-x*12)
def bass(n,d=.24):x=tt(d);return np.tanh(2.5*np.sin(2*np.pi*m(n)*x))*np.exp(-x*7)*np.minimum(1,(d-x)*60)
def kick():x=tt(.2);return np.sin(2*np.pi*(130*np.exp(-x*32)+48)*x)*np.exp(-x*17)
def hat():x=tt(.05);n=R.normal(size=len(x));return (n-lp(n,6))*np.exp(-x*95)
def clap():x=tt(.14);n=R.normal(size=len(x));return (n-lp(n,20))*np.exp(-x*32)
ro=[45,45,41,43];ch=[[69,72,76],[69,72,76],[65,69,72],[67,71,74]];mel=[81,None,81,79,None,76,None,79,81,None,84,81,None,79,76,None,77,None,77,76,None,72,None,76,79,None,83,79,None,78,79,80]
q=0;t=0.
while t<32.4:
    c=ch[(q//4)%4];b=ro[(q//4)%4]
    if 21.7<=t<25.1:                      # owner arrives: heavy half-time
        if q%2==0:add(mu,t,kick(),1.);add(mu,t,bass(33,.5),.5)
        add(mu,t+B/2,bass(34,.2),.25)
    elif 25.1<=t<26.3 or 27.2<=t<28.1:pass # comedic silence
    elif 26.3<=t<27.2:
        for i in range(2):add(mu,t+i*B/2,pluck(c[(q+i)%3],.6),.2)
    elif t<1.8 or t>=3.2:
        add(mu,t,kick(),.8)
        if q%2:add(mu,t,clap(),.25)
        add(mu,t+B/2,hat(),.16)
        for i in range(2):
            add(mu,t+i*B/2,bass(b+(12 if i else 0)),.26);n=mel[(q*2+i)%32]
            if n:add(mu,t+i*B/2,pluck(n),.15)
    q+=1;t+=B
fx=fx[:N];mu=mu[:N];e=lp((abs(v)>.02).astype(float),SR//6);e=np.minimum(1,e*2)
mix=v*.95+fx*.6+mu*(.36-.2*e);mix[-SR//8:]*=np.linspace(1,0,SR//8);mix=np.tanh(mix*1.05)
sf.write(ep+'/mix.wav',np.stack([mix,mix],1),SR)
