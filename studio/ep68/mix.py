import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*np.sin(np.pi*x/d)
def cloth(d=.3):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,6);return lp(n,3)*np.sin(np.pi*x/d)**2*.6
def sewm(d,r=19):
    o=np.zeros(int(d*SR)+4000);t=0;i=0
    while t<d-.03:
        s=lp(R.normal(size=1100),5)*np.exp(-np.arange(1100)/190);o[int(t*SR):int(t*SR)+1100]+=s*(1 if i%2 else .6);t+=1/r;i+=1
    x=np.arange(len(o))/SR;return (o+.12*np.sin(2*np.pi*110*x)*(x<d))*np.minimum(1,x*8)*np.clip((d-x)*10,0,1)
for i in('p1','p2','p3','n1','n2','n4','a1','a2','a3','s1','q1','q2','q3','q4','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('c1','c2','c5'):add(fx,E(i)-.35,crowdm(.8),.4);add(fx,S(i)-.04,pop(420),.35)
for t in(.5,1.5,S('p1')+.3,S('p2')+.4,S('a1')+.5,S('q1')+.3,S('q2')-.05):add(fx,t,bird(3000+R.random()*500),.05)
for i in range(7):add(fx,.1+i*.36,step(),.12)
add(fx,1.9,cloth(.35),.25);add(fx,S('p1')+.1,boom(.5),.2);add(fx,S('p1b')+.5,ding(1319),.12)
add(fx,S('p2')+.1,splash(.3),.12);add(fx,S('p2b')+.15,slide(500,1100,.4),.08);add(fx,S('p2b')+.95,splash(.5),.35)
add(fx,S('p3')+.3,ding(1568),.12);add(fx,S('p3')+.45,ding(1976),.1);add(fx,S('p3b')+.05,cloth(.25),.35);add(fx,E('p3b')-.05,bonk(),.25)
add(fx,S('n1b')+.5,slide(900,300,.28),.13);add(fx,S('n1b')+.78,hit(.2,14),.6)
add(fx,S('n3')-.1,wind(2.3),.35);add(fx,S('n4')+.15,cloth(),.3);add(fx,S('n5')+.1,cloth(),.3);add(fx,S('n5')+1.4,cloth(.25),.3)
for i in range(3):add(fx,S('a1')+.2+i*.55,lp(slide(180,230,.3),8),.12)
add(fx,S('a1b')+.25,ding(1568),.2);add(fx,S('a1c')+.3,tuba(43,.4),.35);add(fx,S('a1c')+.05,cloth(.3),.3)
d=S('a2b')-S('a2')-.3;add(fx,S('a2')-.1,rumble(d),.3);add(fx,S('a2')-.1,lp(splash(d),2),.1)
add(fx,S('a2b')-.35,slide(1500,500,.3),.16);add(fx,S('a2b')-.05,pop(700),.4);add(fx,S('a2b')+.3,ding(2637),.08)
add(fx,S('a3')+.3,cloth(.25),.3);add(fx,S('a3b')-.1,boom(.6),.35)
# the sewing machine: heard before it is seen
a=S('t1')-.5;add(fx,a,sewm(S('g1')-.2-a),.3)
for q in('t2','t4','g3','t6'):
    for k in range(2):add(fx,S(q)+k*1.1,tick(),.05)
d=S('t4')-S('g2')+.1
for i in range(28):add(fx,S('g2')-.28+i*1.5/28,tick(),.16)
add(fx,S('g4')-.1,wind(4.3),.35);add(fx,S('k1')-.1,hit(.15,10),.15)
add(fx,S('g6')+.95,ding(1319),.14);add(fx,S('g6')+1.05,ding(1760),.1);add(fx,S('c4')-.35,cloth(.45),.4);add(fx,E('c4')+.4,cloth(.3),.3)
for i in range(7):add(fx,S('g8')+i*.33,hit(.09,8),.25)
add(fx,S('g9'),crowdm(1.7),.35);add(fx,S('k2')-.1,wind(4.0),.2)
add(fx,S('t7')-.1,wind(2.4),.22);add(fx,S('t7')+1.4,cloth(.5),.5);add(fx,E('t7')+.2,cloth(.35),.35)
f=S('s1')+.25;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(.9),.45)
t=S('q1')+1.6
while t<S('q2')-.3:add(fx,t,cricket(),.07);t+=.55
add(fx,S('q2')-.05,rumble(1.3),.45);add(fx,S('q2')+.05,splash(1.3),.8);add(fx,S('q2')+.5,tuba(34,.5),.35)
add(fx,S('q3b')-.1,ding(1568),.1);add(fx,E('q3b')+.05,bonk(),.3)
add(fx,S('q4')+.05,pop(500),.25);add(fx,S('q4')+.2,pop(620),.25)
add(fx,S('z1')+1.3,hit(.15,12),.5);add(fx,S('z2')+.1,cloth(.45),.4);add(fx,S('k3')+.1,cloth(.3),.3)
f=E('c5')+.35
for i in range(6):add(fx,f+i*.42,cloth(.3),.3);add(fx,f+.1+i*.42,step(),.22)
TUN=((67,.5),(72,.5),(76,.5),(79,.5),(84,1),(None,.5),(83,.5),(81,.5),(77,.5),(74,.5),(77,.5),(71,1),(None,1),(67,.5),(71,.5),(74,.5),(79,.5),(77,1),(76,.5),(74,.5),(72,1),(None,1))
bounce(0,S('c1')-.05,1,124,TUN);bounce(S('c1')+.1,S('c2')-.05,1,124,TUN);bounce(S('n1')-.1,S('n3')-.15,1,124,TUN);bounce(S('n4')-.1,E('n5')+.1,1,124,TUN)
bounce(S('a1')-.05,S('a1c')-.2,1,130,TUN);bounce(S('a2')-.1,S('a2b')-.4,1,130,TUN);bounce(S('a3')-.1,S('c3')-.3,1,130,TUN)
q=[(48,55,60,76),(45,52,60,72),(53,57,60,77),(43,55,59,74)]
def night(a,b,g=1,k=0,st=2.4,mel=0):
    t=a
    while t<b-.9:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((67,72,76,79),(76,74,72,69),(69,72,77,81),(79,77,74,71))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=st
night(S('n3')-.05,S('n4')-.1,.6,1)
night(S('t3')-.2,S('k1')-.5,.75);night(S('g5')-.2,S('c4')-.3,.85,2)
night(E('c4')+.15,S('g8')-.2,1,0,2.4,1)
# the school yard: the town tune, slow, on the piano
t=S('g8')-.05
for n,l in TUN:
    if t>E('g9')-.2:break
    if n:add(mu,t,piano(n,1.4),.13);add(mu,t,pizz(n-12),.08)
    t+=l*.5
for a,c in((S('g8')-.05,(48,55,64)),(S('g8')+2.4,(53,57,65)),(S('g9')-.1,(43,55,62))):
    for n in c:add(mu,a,pad(n,2.6),.05)
night(E('g10')+.1,S('s1')-.3,1.2,0,2.4,1)
bounce(S('s1')-.05,S('q1')+1.45,1,128,TUN);bounce(S('q2')-.1,S('q3b')-.2,1,128,TUN);bounce(S('q4')-.1,E('q4')+.1,1,128,TUN)
night(S('z1')-.1,S('c5')-.2,.9,0,2.4,1);bounce(S('c5')-.05,f+1.9,1,128,TUN)
for j,n in enumerate((60,64,67,72)):add(mu,f+1.95+j*.1,pizz(n),.3)
finish()
