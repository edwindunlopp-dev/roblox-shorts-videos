import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def swell(d,k=40):x=tt(d);n=lp(R.normal(size=len(x)),k);n/=abs(n).max();return n*np.sin(np.pi*x/d)**1.5
def rainm(d):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,6);return lp(n,2)*.3*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def paper(d=.3):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,5);return lp(n,2)*np.sin(np.pi*x/d)**2*.6
def flap(d):x=tt(d);n=lp(R.normal(size=len(x)),5);return n*(.5+.5*np.sin(2*np.pi*9*x))**3*np.minimum(1,x*6)*np.minimum(1,(d-x)*6)*.7
def horn(d=1.0,f=147):x=tt(d);return sum(np.sin(2*np.pi*f*k*x)/k for k in(1,1.5,2,3))*.35*np.minimum(1,x*12)*np.minimum(1,(d-x)*8)
def squeak(f=900,d=.22):x=tt(d);return np.sin(2*np.pi*(f+380*np.sin(np.pi*x/d))*x)*np.sin(np.pi*x/d)
def gull(f=1500):x=tt(.4);return np.sin(2*np.pi*(f*x-500*x*x))*np.sin(np.pi*x/.4)*(.6+.4*np.sin(2*np.pi*14*x))
def blub(f=240):return pop(f)*.9
for i in('p1','p2','p3','n1','n2','a1','a2','a3','t1','k2','r3','s2','s3','s4','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('h1','h2','h3'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i)-.04,pop(420),.35)
add(fx,1.3,hit(.15,14),.4);add(fx,.4,bird(3100),.05);add(fx,S('d1')+.3,bird(2900),.05)
add(fx,S('p1')+.0,crowdm(1.0),.2);add(fx,S('p1')+1.2,bonk(),.12)
add(fx,S('p2')-.05,flap(2.6),.35);add(fx,E('p2')+.05,clang(520),.35);add(fx,E('p2')+.1,hit(.25,20),.6);add(fx,E('p2')+.1,flap(1.3),.22)
a=S('p3')-.35;add(fx,a,swell(1.3),.4);add(fx,a+.3,gull(),.06);add(fx,a+1.05,slide(520,170,.5),.12);add(fx,a+1.5,blub(),.2)
add(fx,E('n1')-.7,horn(.9),.14)
for i in('n1','n2','a1'):add(fx,S(i)-.1,swell(2.4,70),.16)
add(fx,S('n2')+.4,gull(1400),.05)
b=E('n2')+.18;add(fx,b+.25,whoosh(.35,16),.25);add(fx,b+1.35,whoosh(.35,16),.22);add(fx,E('n2b')+.15,tuba(41,.35),.16)
for k in range(5):add(fx,S('a1')+.3+k*.42,squeak(820+60*(k%2)),.045)
for k in range(5):add(fx,S('a1b')+.05+k*.22,step(),.25)
for k in range(3):add(fx,S('a1c')+.0+k*.5,squeak(700),.04)
o=E('a2')-.0;add(fx,o+.0,slide(300,900,.3),.12)
for k in range(8):add(fx,o+.1+k*.1,pop(330+k*45),.22)
for k in range(8):add(fx,S('a2b')-.05+k*.095,paper(.09),.5);add(fx,S('a2b')-.02+k*.095,hit(.05,8),.3)
r0=S('a3')-.12;add(fx,r0,rainm(S('a3e')+1.0-r0),.5)
for k in range(5):add(fx,r0+.2+k*1.85,swell(2.0,90),.5)
add(fx,S('a3')+.4,boom(1.8),.22);add(fx,S('a3c')+.1,boom(1.6),.2)
c=S('a3e')-.55;add(fx,c-.8,rumble(.8),.3);add(fx,c,boom(1.6),1.0);add(fx,c,hit(.3,26),.9);add(fx,c+.05,splash(1.0),.3);add(fx,c+.25,clang(330),.14);add(fx,c+.55,hit(.1,8),.35)
add(fx,S('t1')+.4,hit(.08,7),.2);add(fx,S('t1')+1.3,clang(1500),.03)
t=S('t1')
while t<S('k1')-.8:add(fx,t,cricket(),.03);t+=1.3
add(fx,S('k2')-.2,swell(2.4,70),.18);add(fx,S('k2')+.3,gull(1450),.05);add(fx,S('k2')-.2,horn(.7,175),.05)
for k in range(3):add(fx,S('k3')+.85+k*.507,pop(300),.13);add(fx,S('k3')+1.3+k*.507,step(),.35)
add(fx,S('k4')-.3,swell(2.8,90),.14)
w=E('r1')+1.05;add(fx,E('r1')+.3,whoosh(.45,20),.14);add(fx,w-.1,swell(1.9,110),.22)
add(fx,S('r3')-.2,swell(2.8,90),.16);add(fx,S('r4')+.1,pop(300),.1);add(fx,S('r4')+.6,pop(320),.1);add(fx,S('r4')-.2,swell(2.4,90),.14)
f=S('s1')+.2;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(1.1),.45)
add(fx,S('s2')+.1,ding(1568),.1)
for k in range(7):add(fx,S('s2')+.72+k*.13,hit(.14,20),.55)
add(fx,S('s3')-.05,flap(2.3),.35);add(fx,S('s3')+.5,crowdm(1.5),.35);add(fx,S('s3')+1.3,squeak(600,.3),.05)
add(fx,S('s4')+.6,swell(1.6),.6);add(fx,S('s4'),gull(),.05)
add(fx,S('z1')-.05,crowdm(1.5),.35)
u=S('z1')+1.0;n=E('k8')+.5-u;x=tt(n);rr=lp(R.normal(size=len(x)),120);rr/=abs(rr).max();add(fx,u,rr*(x/n)**2,1.0)
q=E('k8')+.45;add(fx,q,splash(1.3),1.1);add(fx,q,boom(1.5),.9);add(fx,q,swell(1.2,20),.7)
add(fx,E('k8')+1.15,blub(260),.35);add(fx,E('k8')+1.3,blub(330),.3);add(fx,S('z2')+.1,blub(290),.2)
e=E('z2');add(fx,e+.35,ding(1568),.2);add(fx,e+.5,ding(1319),.15)
# a rolling little sea tune in C
TUN=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(74,1),(71,.5),(67,.5),(69,.5),(72,.5),(77,1),(76,.5),(74,.5),(76,1),(None,1),(79,.5),(76,.5),(72,1),(77,.5),(74,.5),(71,1),(72,1.5),(None,.5))
bounce(0,S('h1')-.05,1,122,TUN);bounce(S('p1')-.1,E('p2')-.0,1,122,TUN);bounce(S('p3')-.3,E('n2')+.1,1,122,TUN)
bounce(S('n3')-.1,E('a2')-.05,1,122,TUN);bounce(S('a2b')-.1,S('a3')-.2,.9,122,TUN)
t=S('a3')-.05;i=0
while t<S('a3e')-.75:add(mu,t,pizz(45+(0,7,3,7,2,8,3,7)[i%8]),.2);add(mu,t,tuba(33 if i%8<4 else 32,.25),.14) if i%2==0 else None;t+=.25;i+=1
q=[(48,55,64,76),(45,52,60,72),(53,57,60,69),(43,55,59,74)]
def night(a,b,g=1,k=0,mel=0):
    t=a
    while t<b-.9:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((67,72,76,74),(72,74,71,67),(69,72,77,76),(74,76,79,76))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.4
night(S('t1')-.2,S('k1')-.4,.75);bounce(S('k2')-.2,E('k3')+.1,.55,122,TUN);night(S('k4')-.3,S('r1')-.3,.85,1)
night(S('r2')+.3,S('k7')-.5,.95,0,1)
night(S('w1')+.1,S('s1')-.3,1.1,0,1)
bounce(f+.1,S('h3')-.1,1,128,TUN)
for j,n in enumerate((60,64,67,72,76)):add(mu,e+.15+j*.12,piano(n),.17)
finish()
