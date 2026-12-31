import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
from scipy.signal import lfilter
# ---------- the whistle. Three notes: Silas has two of them in his name, Sassafras has all three
NOTE=(1175,1568,1976)
def tweet(n,d=.26,breath=.16):
    f=NOTE[n];x=tt(d);g=f*(1-.16*np.exp(-x*34)+.012*np.sin(2*np.pi*7*x));ph=2*np.pi*np.cumsum(g)/SR;b=R.normal(size=len(x));b=b-lp(b,6)
    return (np.sin(ph)+.06*np.sin(2*ph)+breath*b*.35)*np.minimum(1,x*55)*np.minimum(1,(d-x)*16)
def harm(n,d=.42):
    x=tt(d);o=0
    for k,q in enumerate((0,4,7,12)):
        f=NOTE[n]/4*2**(q/12);w=0
        for h in range(1,9):w=w+np.sin(2*np.pi*f*h*x*(1+.002*(k-1))+h)/h**.8
        o=o+w
    o=o-lp(o,20);return o/abs(o).max()*np.minimum(1,x*30)*np.minimum(1,(d-x)*12)*(1+.25*np.sin(2*np.pi*6*x))
def bub(d=.5):
    o=np.zeros(int((d+.2)*SR));t=0
    while t<d:
        q=pop(260+R.random()*420);i=int(t*SR);o[i:i+len(q)]+=q*(.4+R.random()*.6);t+=.03+R.random()*.07
    return o
def dolph(d=.4):
    x=tt(d);f=2300+1500*np.abs(np.sin(2*np.pi*4.5*x));c=np.sign(np.sin(2*np.pi*38*x))>.0;return np.sin(2*np.pi*np.cumsum(f)/SR)*(.45+.55*c)*np.sin(np.pi*x/d)
def horn(d=.26,f=415):x=tt(d);return np.tanh(2*(np.sin(2*np.pi*f*x)+np.sin(2*np.pi*f*1.26*x)))*np.minimum(1,x*90)*np.minimum(1,(d-x)*50)*.6
def air(d=.9):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,9);n=lp(n,3);return n/abs(n).max()*np.minimum(1,x*12)*np.minimum(1,(d-x)*5)*(.75+.25*np.sin(2*np.pi*13*x))
def bark(f=230):x=tt(.17);return np.tanh(3*np.sin(2*np.pi*np.cumsum(f*(1.5-2.2*x/.17*.35))/SR)+1.2*lp(R.normal(size=len(x)),6))*np.exp(-x*17)*np.minimum(1,x*200)
def whine(d=.55):x=tt(d);f=900-330*x/d+35*np.sin(2*np.pi*9*x);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/d)
def pant(d):
    x=tt(d);n=R.normal(size=len(x));n=lp(n,4);return n/abs(n).max()*np.maximum(0,np.sin(2*np.pi*4.2*x))**2*np.minimum(1,(d-x)*4)
def pea(d=.7):x=tt(d);return np.sin(2*np.pi*np.cumsum(2850+170*np.sign(np.sin(2*np.pi*34*x)))/SR)*(.6+.4*np.sin(2*np.pi*34*x))*np.minimum(1,x*50)*np.minimum(1,(d-x)*20)
def steamw(d=1.0,b=1):x=tt(d);o=sum(np.sin(2*np.pi*f*b*(1-.05*np.exp(-x*14))*x) for f in(620,740,932));n=R.normal(size=len(x));n=n-lp(n,5);return (o/3+.22*n)*np.minimum(1,x*14)*np.minimum(1,(d-x)*6)
def wind(d,k=90):x=tt(d);n=lp(R.normal(size=len(x)),k);n/=abs(n).max();return n*np.minimum(1,x*2)*np.minimum(1,(d-x)*2)
def paws(a,b,g=.4,st=.105):
    t=a;i=0
    while t<b:k=(t-a)/(b-a);add(fx,t,step(),g*(.35+.65*k) if g>0 else -g*(1-.7*k));t+=st*(1 if i%2 else .75);i+=1
def verb(s,ds=((.11,.4),(.23,.24),(.38,.12))):
    o=np.zeros(len(s)+int(1.0*SR));o[:len(s)]+=s
    for d,g in ds:i=int(d*SR);o[i:i+len(s)]+=s*g
    return o
G={'rule':.42,'sil':.5,'a1s':.5,'nts':.4,'s6':.62,'z2':.55,'a2':.4,'a3':.55}
for t,n,p in tm['tw']:
    if p=='a1s':add(fx,t-.03,harm(n),.62)
    elif p=='a2':add(fx,t,lp(tweet(n,.3),9)*np.sign(1)*(.6+.4*np.sin(2*np.pi*14*tt(.3))),.9);add(fx,t,bub(.3),.4)
    elif p=='a3':add(fx,t,verb(tweet(n,.28),((.3,.45),(.6,.22),(.9,.1))),G[p])
    elif p in('nts','s6'):add(fx,t,verb(tweet(n,.34 if p=='s6' else .28)),G[p])
    else:add(fx,t,tweet(n),G[p])
for i in('ref','ket','trn','bob','a1','a2','a3','q1','q2','q3','sg','w5','w8'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.13)
for i in('c1','c2','c3'):add(fx,S(i),crowdm(1.0),.5);add(fx,S(i)-.05,pop(420),.35)
for t in(.5,1.5,S('sg')+.3,S('z1')+.5):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,S('ref'),crowdm(2.2),.12);add(fx,E('ref2')-.05,bonk(),.35)
[add(fx,S('ref')+.2+i*.5,step(),.25) for i in range(4)]
add(fx,S('ket'),wind(E('ket2')-S('ket')+.3,8),.05);[add(fx,S('ket')+.3+i*.16,pop(300+R.random()*200),.07) for i in range(20)]
for i in range(9):add(fx,S('trn')+i*.33,lp(R.normal(size=5200),10)*np.exp(-tt(5200/SR)*26),1.0);add(fx,S('trn')+.12+i*.33,step(),.13)
add(fx,S('sil')+.45,pop(300),.12);add(fx,E('sil3')+.02,tuba(34,.35),.3);add(fx,S('bob')+1.0,pop(620),.3)
for i,f in enumerate((1568,2093,2637)):add(fx,E('a1')-.25+i*.07,ding(f),.12)
add(fx,S('a2'),lp(wind(E('a2')-S('a2')+1.1,40),4),.12)
for i in range(4):
    t=S('a2b')-.02+i*.22;add(fx,t,splash(.6),.42);add(fx,t+.12,dolph(.3),.13)
add(fx,E('a2c')-.1,dolph(.35),.16)
add(fx,S('a3')-.1,wind(E('a3b')-S('a3')+.3,30),.16)
for i in range(11):add(fx,S('a3b')-.05+i*.13,horn(.14,(415,370,466,440)[i%4]),.13)
add(fx,S('a3c')+.3,engine(1.2,42),.14);add(fx,E('a3c')+.02,dolph(.42),.24)
# the hill
t=S('nt')-.3
while t<S('w5')-.5:add(fx,t,cricket(),.024);t+=1.15
t=S('s3')-.1
while t<S('w8')-.3:add(fx,t,cricket(),.024);t+=1.15
t=S('w8')+1.4
while t<E('s9')+.3:add(fx,t,cricket(),.024);t+=1.15
[add(fx,S('nt')+i*.5,step(),.2) for i in range(5)]
paws(S('dg')-.35,E('dg')-.05,.42);add(fx,S('dg')-.1,bark(),.3);add(fx,S('dg')+.12,bark(250),.3)
add(fx,S('dg2')-.3,pant(1.4),.3);add(fx,E('dg2')+.05,whine(.6),.1)
[add(fx,S('w1')-.5+i*.24,step(),.22) for i in range(3)]
add(fx,E('w3')+.3,air(1.1),.42);add(fx,S('w3')+.6,tick(),.5);add(fx,S('w3')+.75,tick(),.5)
f=S('w5')+.85;add(fx,S('w5')+.45,tweet(1,.3),.25);paws(f,f+1.1,.42);paws(f+1.1,f+2.1,-.42);add(fx,f+1.0,whoosh(.35,18),.25)
add(fx,S('w6')-.1,pant(1.5),.25);add(fx,E('w6')+.0,whine(.5),.09)
[add(fx,S('w8')+.1+i*.3,brush(),.4) for i in range(4)];[add(fx,S('w8')+1.4+i*.55,step(),.35) for i in range(3)]
add(fx,E('w10')+.45,ding(1175),.1);add(fx,E('w10')+.6,ding(1568),.1);add(fx,E('w10')+.75,ding(1976),.1)
add(fx,S('nx')+1.8,lp(R.normal(size=16000),3)*np.hanning(16000),.12)
add(fx,E('s6')+.45,bark(240),.4);paws(E('s6')+.62,S('s7')+1.6,.5);add(fx,S('s7')+.8,whoosh(.35,18),.28);add(fx,E('s7')+.02,bark(250),.4);add(fx,E('s7')+.12,bonk(),.3);add(fx,E('s7')+.35,pant(1.1),.32)
add(fx,E('s9')-.25,bonk(),.2);add(fx,S('s9')-.2,whine(.35),.08)
# payoffs
f=E('sg')-.4;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3)
add(fx,S('q1')+.45,pea(.75),.3);add(fx,S('q1')+.95,crowdm(.7),.4)
for i in range(6):add(fx,E('q1')-.55+i*.06,bonk(),.32)
add(fx,S('q2')+.25,steamw(1.0,2.1),.13)
t=S('q2')+1.45;i=0
while t<E('q2')+.3:add(fx,t,pop(330+(i*137)%260),.11);t+=.09+(i%3)*.03;i+=1
add(fx,E('q3')+.08,steamw(.62),.62);add(fx,E('q3')+.7,steamw(.3),.3)
for i in range(4):add(fx,S('q3')+i*.33,lp(R.normal(size=5200),10)*np.exp(-tt(5200/SR)*26),1.0)
add(fx,S('z1')+.86,pop(700),.35);add(fx,S('z1')+.9,ding(1568),.12);add(fx,S('z3')+.2,step(),.5)
f=S('tx')-.6;add(fx,f,engine(1.0,50),.25);add(fx,f+.3,slide(1500,900,.2),.05);add(fx,f+.38,horn(.13),.2);add(fx,f+.55,horn(.2),.2)
add(fx,E('c3')+.35,dolph(.42),.3);add(fx,E('c3')+.95,bark(250),.28)
# ---------- music: the tune starts with the dog's three notes, D G B
TUN=((74,.5),(79,.5),(83,1),(None,.5),(79,.5),(76,1),(74,.5),(77,.5),(81,1),(None,1),(79,.5),(76,.5),(74,1),(None,1),(74,.5),(79,.5),(83,1),(84,.5),(83,.5),(79,1),(77,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
bounce(0,E('rule')+.02,1,124,TUN);bounce(S('c1')+.2,S('ahem')-.3,1,124,TUN);bounce(E('ahem')+.1,S('ket2')-.1,1,124,TUN);bounce(S('trn')-.1,S('sil')-.05,1,124,TUN)
bounce(S('sil2')-.05,S('a1s')-.1,1,124,TUN);bounce(S('c2')+.2,E('a2')+.1,1,130,TUN);bounce(S('a2b')-.05,E('a3')+.02,1,130,TUN);bounce(S('a3b')-.05,E('a3c')+.35,1,134,TUN)
q=[(55,59,62,74),(52,55,59,79),(48,52,55,76),(50,54,57,74)]
def night(a,b,g=1,k=0,st=2.4,mel=0):
    t=a
    while t<b-1.0:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate((74,79,83)):add(mu,t+1.2+j*.27,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-3 if k%2 else c[3]+5),.08*g)
        for n in c[:3]:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=st
night(S('nt')-.3,S('nts')-.1,.8);night(S('dg2')-.2,S('w3')-.2,.8,1)
night(S('w4')-.1,S('w6')+1.4,1,2);night(S('s3')-.1,S('s4')-.3,1,0,2.4,1)
night(S('nx')-.3,S('s6')-.3,.8,3)
t=S('s7')-.1
for j,n in enumerate((55,59,62,67,71,74,79,83)):add(mu,t+j*.17,piano(n,2.6),.17)
night(E('s7')+.15,S('sg')-.2,1.1,0,2.2,1)
bounce(S('sg')-.05,S('q1')+.4,1,126,TUN);bounce(S('q1')+1.25,E('q3')+.05,1,126,TUN);bounce(S('q3b')-.05,S('z2')-.05,1,126,TUN);bounce(S('z3')-.05,S('tx')-.6,1,126,TUN)
bounce(E('c3')+.05,E('c3')+1.75,1,130,TUN)
finish()
