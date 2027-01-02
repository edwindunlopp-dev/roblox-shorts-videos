import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def swell(d,k=40):x=tt(d);n=lp(R.normal(size=len(x)),k);n/=abs(n).max();return n*np.sin(np.pi*x/d)**1.5
def paper(d=.3):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,5);return lp(n,2)*np.sin(np.pi*x/d)**2*.6
def flap(d,f=13):x=tt(d);n=lp(R.normal(size=len(x)),5);return n*(.5+.5*np.sin(2*np.pi*f*x))**3*np.minimum(1,x*12)*np.minimum(1,(d-x)*6)*.7
def squeak(f=900,d=.22):x=tt(d);return np.sin(2*np.pi*(f+380*np.sin(np.pi*x/d))*x)*np.sin(np.pi*x/d)
# a hen: short voiced cluck, pitch falls, two formants
def bok(f=430,d=.11,up=0):
    x=tt(d);k=x/d;ff=f*(1+(.55*k if up else -.35*k));ph=np.cumsum(ff)/SR%1;g=np.where(ph<.4,1.,-.66)+.18*R.normal(size=len(x))
    o=reson(g,1050,220)+.7*reson(g,1750,300)+.4*reson(g,2900,500);o*=np.minimum(1,x*120)*np.minimum(1,(d-x)*(14 if up else 30));return o/abs(o).max()
def cluck(t,n=2,g=.12,f=430):
    for i in range(n):add(fx,t+i*.19+R.random()*.03,bok(f*(.94+R.random()*.12),.09),g)
def bagawk(t,g=.16,f=430):cluck(t,2,g*.8,f);add(fx,t+.4,bok(f*1.15,.34,1),g)
for i in('p1','p2','p3','g1','n1','n2','n3','a1','a2','a3','c1','s2','s3','s4','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
add(fx,S('h1')-.02,crowdm(1.0),.45);add(fx,S('h1')-.04,pop(420),.35)
add(fx,.5,bird(3100),.05);add(fx,1.6,bird(2800),.04)
for k,w in enumerate((0,.45,.85)):add(fx,S('p1b')+w,pop(380+k*90),.3);add(fx,S('p1b')+w+.35,step(),.35)
add(fx,S('p2')+.3,paper(.2),.35);add(fx,S('p2b')+.35,hit(.1,8),.35);add(fx,E('p2b')-.1,tuba(41,.35),.12)
def wind(d,g=1):x=tt(d);n=lp(R.normal(size=len(x)),34);n/=abs(n).max();return n*(.65+.35*np.sin(2*np.pi*1.3*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)*g
add(fx,S('p3')-.1,wind(E('p3')-S('p3')+.35),.75);add(fx,S('p3')-.1,rumble(2.2),.35);add(fx,S('p3b')-.2,wind(1.5),.3)
for k in range(3):add(fx,S('p3b')+.0+k*.42,squeak(520-40*k,.3),.05)
add(fx,E('g1')-.5,cricket(),.05);add(fx,S('n1b')+.0,tuba(36,.3),.0);add(fx,E('n1')+.15,cricket(),.06)
for k in range(8):add(fx,S('n2')+.05+k*.14,tick(),.14)
add(fx,S('n3')+.1,hit(.14,14),.45);add(fx,S('n3')+.8,step(),.3);add(fx,S('n3')+1.8,slide(240,420,.22),.08);add(fx,S('n3')+2.1,ding(1568),.07)
add(fx,S('n4')+.35,pop(260),.4);bagawk(S('n4')+.45,.17);cluck(S('n5')+.95,1,.12,480)
cluck(S('a1')+.9,2,.06);a=S('a1b')+.5;add(fx,a,whoosh(.28,4),.13);add(fx,a+.3,flap(.5),.25)
add(fx,S('b1')-.03,crowdm(.9),.4)
b=S('a1c')-.05;add(fx,b,slide(200,760,.3),.1);add(fx,b+.3,ding(1047),.06);cluck(b+1.0,1,.05,330)
t=S('a2')
while t<E('a2')+.2:add(fx,t,paper(.09),.55);t+=.13+R.random()*.05
add(fx,S('a2b')-.3,paper(.35),.5);cluck(S('a2c')-.15,1,.08);add(fx,E('a2c')+.05,tuba(36,.35),.16)
add(fx,S('a3')-.15,engine(E('a3')-S('a3')+.3,52),.13);cluck(S('a3')+1.3,2,.07)
add(fx,S('c1')-.1,hit(.1,9),.3);add(fx,S('c2')+.9,tick(),.0)
add(fx,S('a3c')-.12,engine(1.7,44),.1);add(fx,S('a3c')-.1,swell(1.7,120),.14)
t=S('t1')-.2
while t<S('k1')+.8:add(fx,t,cricket(),.03);t+=1.25
for k in range(4):add(fx,S('t1')-.2+k*.32,step(),.22)
add(fx,S('k1')+1.0,engine(2.5,40),.07);cluck(S('k1')+1.9,2,.07,370)
cluck(S('k2')+1.0,1,.05,350)
t=S('k4')-.2
while t<S('k6')-.4:add(fx,t,cricket(),.035);t+=1.15
add(fx,S('k4')-.3,swell(4.6,140),.13)
t=S('k6')
while t<S('s1')-1.2:add(fx,t,cricket(),.02);t+=1.9
add(fx,S('r1')+.5,slide(240,420,.22),.05)
f=S('s1')+.2;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(1.1),.45)
for k,w in enumerate((-.05,.4,.98)):add(fx,S('s2b')+w,(hornn:=lambda d,f0:(lambda x:sum(np.sin(2*np.pi*f0*q*x)/q for q in(1,1.26,2))*np.minimum(1,x*40)*np.minimum(1,(d-x)*20)*.5)(tt(d)))(.2,(330,220)[min(k,1)]) if k<2 else ding(1760),.13)
add(fx,S('s3')+.2,paper(.2),.35);cluck(E('s3')-.05,1,.1,400)
add(fx,S('s4')-.1,wind(E('s4b')-S('s4')+.4),.45);add(fx,S('s4')+.7,crowdm(1.0),.35)
for k in range(4):add(fx,S('s4b')+k*.24,clang(500+k*130),.04)
t=S('s5')-.1
while t<S('z1')-.6:add(fx,t,cricket(),.035);t+=1.15
add(fx,E('k10')+.12,swell(1.5,120),.16);add(fx,E('k10')+.05,lp(np.concatenate([np.zeros(int(.28*SR)),v[int(S('k10')*SR):int(E('k10')*SR)]]),14),.22)  # the hills answer
cluck(S('z1')+.9,1,.07);a=S('z2')+.78;add(fx,a,whoosh(.28,4),.13);add(fx,a+.3,flap(.5),.25)
add(fx,S('b2')-.03,crowdm(.9),.4)
q=E('b2')+.85;add(fx,q-.45,bok(360,.3,1),.12);add(fx,q,whoosh(.16,3),.5);add(fx,q,pop(700),.5);add(fx,q,bok(620,.12),.25);add(fx,q+.05,flap(.5,16),.35)
# a strutting little hen tune in C
TUN=((72,.5),(72,.25),(74,.25),(76,.5),(72,.5),(79,.5),(76,.5),(None,1),(74,.5),(74,.25),(76,.25),(77,.5),(74,.5),(71,.5),(67,.5),(None,1),(72,.5),(76,.5),(81,1),(79,.5),(76,.5),(77,.5),(74,.5),(72,.5),(None,.5),(72,.5),(None,.5))
bounce(0,S('h1')-.05,1,120,TUN);bounce(S('p1')-.1,S('p3')-.15,1,120,TUN);bounce(S('p3')-.1,E('p3b')+.1,.6,104,TUN)
bounce(S('g1')-.1,E('n1')+.05,1,120,TUN);bounce(S('n2')-.1,E('a1')+.1,1,120,TUN);bounce(S('a1c')-.1,E('a2b')+.05,1,120,TUN);bounce(S('a3')-.1,E('a3b')+.05,1,120,TUN)
qd=[(48,55,64,76),(45,52,60,72),(53,57,60,69),(43,55,59,74)]
def night(a,b,g=1,k=0,mel=0):
    t=a
    while t<b-.9:
        c=qd[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((72,76,79,76),(72,76,81,79),(69,72,77,76),(74,76,79,76))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=2.4
night(S('a3c')-.1,S('k1')-.2,.7);bounce(S('k1')+1.0,E('k2')-1.5,.45,104,TUN)
night(S('k4')-.5,S('k5')+.4,.85,1);night(S('k6')-.1,S('k7')-.5,.75,2)
night(E('k8')+.15,S('s1')-.3,1.1,0,1)
bounce(f+.1,E('s4b')+.15,1,126,TUN);night(S('s5')-.1,S('k10')-.5,.9,0);night(E('k10')+.15,S('z1')+.1,1.1,0,1)
bounce(S('z1')-.05,S('z2')+.3,1,126,TUN)
e=q+.45;add(mu,e,tuba(36,.3),.25);add(mu,e,pizz(72),.2);add(mu,e,pizz(76),.15)
finish()
