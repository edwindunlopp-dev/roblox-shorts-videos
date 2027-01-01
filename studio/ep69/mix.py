import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*np.sin(np.pi*x/d)
def paper(d=.3):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,5);return lp(n,2)*np.sin(np.pi*x/d)**2*.6
def wiper(d=.5):x=tt(d);return np.sin(2*np.pi*(620+160*np.sin(np.pi*x/d))*x+2*np.sin(2*np.pi*37*x))*np.sin(np.pi*x/d)
def rocketm(d):
    x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();return n*np.minimum(1,x*3)*np.clip((d-x)*1.2,0,1)
def cry(f=480,d=.62):x=tt(d);p=f*(1+.25*np.sin(np.pi*x/d))*x;return (np.sin(2*np.pi*p)+.6*np.sin(4*np.pi*p)+.4*np.sin(6*np.pi*p))*np.sin(np.pi*x/d)**.6*(1+.25*np.sin(2*np.pi*24*x))*.4
def pen(d=.9):
    o=np.zeros(int(d*SR)+3000);t=0
    while t<d:
        q=paper(.07+R.random()*.05);o[int(t*SR):int(t*SR)+len(q)]+=q;t+=.12
    return o
for i in('p1','p2','p3','n1','a1','a2','a3','t1','g1b','g3','g4','s2','s3','s4','z1','z3'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('h1','h3'):add(fx,S(i)-.02,crowdm(1.1),.45);add(fx,S(i)-.04,pop(420),.35)
for i in range(5):add(fx,S('h1')+.05+i*.16,paper(.25),.35)
for t in(.5,1.6,S('p2')+.2,S('n1')+.2):add(fx,t,bird(3000+R.random()*500),.05)
add(fx,S('p1')-.1,wind(3.2),.35);add(fx,S('p1')+.5,splash(.9),.12);add(fx,S('p1b')+.6,splash(.9),.12);add(fx,S('p1b')+.3,bird(1500),.07);add(fx,S('p1b')+.5,bird(1400),.07)
for k in range(7):add(fx,S('p2')+k*.625,tick(),.16)
add(fx,S('p2c')+.05,hit(.15,12),.3);add(fx,E('p2c')-.05,tuba(41,.4),.25)
for k in range(5):add(fx,S('p3b')-.1+k*.6,wiper(.5),.055)
add(fx,S('n2')+.1,bonk(),.25)
for i in range(4):add(fx,S('a1')+.05+i*.22,step(),.25)
add(fx,E('h2')+.02,hit(.1,8),.6);add(fx,E('h2')+.16,hit(.1,8),.6);add(fx,E('h2')+.3,hit(.1,8),.6);add(fx,E('h2')+.42,ding(1568),.1)
d=E('h2')+.1+.95;add(fx,d,slide(900,260,.42),.14);add(fx,d+.42,hit(.25,18),.8);add(fx,d+.46,pop(300),.2)
add(fx,S('a1d')-.25,pen(2.6),.35)
add(fx,S('a2')+1.15,paper(.45),.5);add(fx,S('a2')+1.3,pop(330),.25);add(fx,S('a2b')-.1,paper(.5),.5);add(fx,S('a2b')+.95,pop(520),.3);add(fx,S('a2c')-.02,pop(300),.45)
for i in range(3):add(fx,S('a2')+.1+i*.9,cricket(),.05)
for i in range(12):add(fx,S('h3')+i*.13,hit(.08,7+i%4),.45);
for i in range(3):add(fx,S('h3')+.2+i*.4,clang(700+i*130),.05)
a=E('h3')+.12;add(fx,a+.3,slide(300,620,1.45),.05);add(fx,a+1.75,ding(1568),.25);add(fx,a+1.9,ding(1319),.18)
a=S('a3c')-.25+.45;add(fx,a,slide(1100,240,.95),.14);add(fx,a+1.0,hit(.25,18),.85);add(fx,a+1.05,tuba(36,.5),.35)
t=S('t1')
while t<S('g1b')-1.2:add(fx,t,cricket(),.045);t+=1.1
add(fx,S('g1b')+.15,paper(.25),.15);add(fx,S('h4')-.05,ding(1568),.1)
for i in range(4):add(fx,S('g4')+.2+i*.35,paper(.3),.3)
add(fx,S('b1')+.3,paper(.3),.25);add(fx,S('b2')-.1,hit(.2,24),.5)
for i in range(4):add(fx,S('b3')-.08+i*.82,paper(.32),.55)
add(fx,S('b5')-.6,paper(.6),.4)
f=S('s1')+.25;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(1.1),.45)
add(fx,S('s2')+.7,ding(988),.25);add(fx,S('s2')+.85,ding(1319),.2);add(fx,S('s2')+.75,crowdm(1.6),.5)
add(fx,S('s3')+.1,bird(1500),.07);add(fx,S('s3')+1.9,wind(2),.35);add(fx,S('s3')+2.2,splash(1.1),.12)
add(fx,S('s4')+.1,wiper(.5),.05);add(fx,S('s4')+.45,pop(700),.5);add(fx,S('s4')+.55,rocketm(2.6),1.1);add(fx,S('s4')+1.0,boom(1.5),.5)
add(fx,S('z1')+.2,ding(1760),.08);add(fx,S('z2')+.2,paper(.3),.2);add(fx,E('z2')+.3,pop(380),.35)
for i,g in((0,.16),(1,.14)):add(fx,S('z3')-.1+i*.7,cry(470+i*30),g)
add(fx,S('h5')-.05,crowdm(1.6),.25);e=E('h5');add(fx,e+.55,ding(1568),.22);add(fx,e+.7,ding(1319),.16)
TUN=((72,.5),(None,.5),(76,.5),(74,.5),(72,.5),(69,.5),(67,1),(69,.5),(71,.5),(74,1),(79,.5),(None,.5),(77,.5),(76,.5),(81,.5),(None,.5),(79,.5),(76,.5),(77,1),(74,.5),(71,.5),(72,1),(None,1))
bounce(0,S('h1')-.05,1,128,TUN);bounce(S('p1')-.1,S('p2c')-.1,1,128,TUN);bounce(S('p3')-.1,S('h2')-.05,1,128,TUN)
bounce(E('h2')+.1,S('a1c')-.5,.8,128,TUN);bounce(S('a1d')-.3,S('a2')-.1,1,128,TUN)
t=S('a2')-.05;i=0
while t<S('a2c')-.15:add(mu,t,pizz(45+(0,3,7,3,6,3,7,10)[i%8]),.2);t+=.27;i+=1
bounce(S('a3')-.1,S('a3c')-.3,1,142,TUN)
q=[(48,55,64,76),(45,52,60,72),(53,57,60,69),(43,55,59,74)]
def night(a,b,g=1,k=0,mel=0):
    t=a
    while t<b-.9:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((67,72,76,79),(76,74,72,69),(69,72,77,81),(79,77,74,71))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.4
night(S('t1')-.4,S('h4')-.4,.75);night(S('g3')-.2,S('b4')-.1,.85,2)
night(E('b5')+.15,S('s1')-.4,.95,0,1)
bounce(f+.1,S('z1')-.9,1,132,TUN);night(S('z1')-.4,E('z2')-.3,.9,0,1)
bounce(S('z3')-.1,S('h5')-.1,.7,104,TUN)
for j,n in enumerate((60,64,67,72,76)):add(mu,e+.35+j*.14,piano(n),.17)
for n in(48,55,64):add(mu,e+.35,pad(n,1.9),.05)
finish()
