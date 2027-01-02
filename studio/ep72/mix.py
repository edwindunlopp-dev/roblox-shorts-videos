import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def swell(d,k=40):x=tt(d);n=lp(R.normal(size=len(x)),k);n/=abs(n).max();return n*np.sin(np.pi*x/d)**1.5
def spray(d):x=tt(d);n=R.normal(size=len(x));n=n-lp(n,9);n=lp(n,3);return n/abs(n).max()*np.minimum(1,x*12)*np.minimum(1,(d-x)*8)
def blink(g=1):  # the smallest possible sound: two soft ticks
    o=np.zeros(int(.3*SR));a=tick();o[:len(a)]+=a*.8;j=int(.11*SR);b=np.sin(2*np.pi*1500*tt(.04))*np.exp(-tt(.04)*120);o[j:j+len(b)]+=b;return o*g
def snore(d=1.0,f=70):x=tt(d);return lp(np.sign(np.sin(2*np.pi*(f+10*np.sin(np.pi*x/d))*x)),30)*np.sin(np.pi*x/d)*(.6+.4*np.sin(2*np.pi*23*x))
def door(d=.7):x=tt(d);return np.sin(2*np.pi*(260+130*x/d+30*np.sin(2*np.pi*9*x))*x)*np.sin(np.pi*x/d)
def siren(d):x=tt(d);return np.sin(2*np.pi*np.cumsum(620+170*np.sin(2*np.pi*1.1*x))/SR)*np.minimum(1,x*5)*np.minimum(1,(d-x)*4)
def fire(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();c=(R.random(len(x))>.9996)*1.;c=lp(c,18)*14;return (n*.7+c)*np.minimum(1,x*4)*np.minimum(1,(d-x)*4)
for i in('p1','p2','p3','n1','n2','m1','a1','a1c','a3','s2','s3','s4','z1'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('h1','h2','h3'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i)-.04,pop(420),.35)
add(fx,.0,slide(880,900,.9),.03);add(fx,.95,pop(300),.25)
add(fx,S('p1')-.05,siren(2.4),.05);add(fx,S('p1')+.05,spray(2.35),.2);add(fx,S('p1')+1.2,splash(.5),.15)
add(fx,S('p2')-.05,hit(.06,3),.5);add(fx,S('p2b')+.42,boom(.5),.5);add(fx,S('p2b')+.42,hit(.14,10),.7)
for t in(S('p3')+.3,S('p3b')-.1):add(fx,t,cricket(),.06)
add(fx,S('p3b')+.1,snore(1.1),.14)
add(fx,S('n1b')+.9,slide(700,1100,.18),.05);add(fx,E('n2')+.02,cricket(),.05)
j=E('w1')+.3;add(fx,S('w1')+.9,slide(330,260,.2),.05);add(fx,j,slide(280,560,.24),.14);add(fx,j+.42,step(),.5);add(fx,E('n3')-.55,hit(.05,4),.25);add(fx,E('n3')-.3,hit(.05,4),.25)
for k,w in enumerate((.25,.7)):add(fx,S('a1')+w,ding((1568,1976)[k]),.14)
add(fx,S('a1b')-.05,slide(400,900,.5),.05)
for k in range(3):add(fx,S('a1b')+.15+k*.2,heart(),.5)
for k,f in enumerate((784,988,1175)):add(fx,S('a1c')+k*.16,ding(f),.13)
add(fx,S('a2')+1.15,hit(.05,3),.5)
b=E('a2')+.38;add(fx,b,blink(),.8)
for k in range(9):add(fx,S('b1')-.14+k*.03,pop(500+k*60),.1)
add(fx,S('a3')-.1,door(.5),.07);add(fx,S('a3')+.35,hit(.14,18),.7);add(fx,S('a3')+1.6,blink(),.35)
add(fx,S('w2')+.45,bonk(),.25);add(fx,E('w2')+.02,door(.6),.08);add(fx,S('w3')+.5,tuba(36,.5),.14)
t=S('t1')-.2
while t<S('r1')-.2:add(fx,t,cricket(),.03);t+=1.25
for k in range(3):add(fx,S('t2')-.2+k*.3,step(),.2)
add(fx,S('k1')+.3,slide(300,420,.2),.05);add(fx,S('k1b')-.5,ding(1568),.08)
add(fx,S('k7')-.25,swell(.5,20),.2);add(fx,S('k7')+.4,bird(3100),.05);add(fx,S('k7')+1.9,bird(2800),.04);add(fx,E('k7')-.22,pop(240),.35)
add(fx,S('r1')+.5,whoosh(.2,8),.1);add(fx,S('r1')+1.0,tick(),.25)
add(fx,S('k14')+.9,swell(.5,20),.2);add(fx,S('k14')+1.35,splash(.5),.14)
add(fx,S('c1')+.85,blink(),.35);add(fx,S('c2')-.5,swell(.6,20),.2);[add(fx,S('c2')-.1+i*.1,ding(q),.07) for i,q in enumerate((1047,1319,1568))]
add(fx,S('k16')-.45,swell(.5,20),.14);add(fx,S('o1')+.3,blink(),.3);add(fx,S('o1')+.75,ding(1319),.08)
add(fx,S('w4')+.62,ding(2093),.07)
f=S('s1')-.1;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(1.1),.45)
add(fx,S('s2')-.05,hit(.06,3),.5);add(fx,S('s2')+1.4,blink(),.4)
add(fx,S('s3')-.05,spray(1.8),.14);add(fx,S('s3')-.05,fire(3.1),.4);add(fx,S('s3b')+.1,siren(1.3),.05)
add(fx,S('s4')-.05,splash(.8),.1);add(fx,S('s4')+.5,splash(.8),.1);add(fx,S('s4')+1.2,snore(.8,90),.0);add(fx,S('s4')+.3,bird(3000),.05);add(fx,S('s4b')+.3,bird(3300),.05)
j=E('z1')+.38;add(fx,j,slide(280,560,.24),.14);add(fx,j+.02,blink(),.5);add(fx,j+.42,step(),.5)
t=S('z3')-.1;k=0
while t<S('z4')-.35:add(fx,t,slide(280+k*14,520+k*26,.2),.09);add(fx,t+.26,step(),.35);t+=.34;k+=1
add(fx,S('z4')-.3,slide(300,620,.35),.12);add(fx,E('z4')-.03,blink(),.5);add(fx,E('z4')+.25,ding(1568),.1)
# a wide awake, slightly over-caffeinated tune in C
TUN=((79,.5),(None,.5),(79,.5),(None,.5),(76,.5),(77,.5),(79,.5),(81,.5),(79,1),(None,1),(74,.5),(None,.5),(74,.5),(None,.5),(71,.5),(72,.5),(74,.5),(77,.5),(76,1),(None,1),(72,.5),(76,.5),(79,.5),(84,.5),(81,1),(77,1),(76,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1))
bounce(0,S('h1')-.05,1,128,TUN);bounce(S('p1')-.1,S('p3')-.1,1,128,TUN);bounce(S('p3')-.05,E('p3')+.05,.5,100,TUN)
bounce(S('g1')-.1,E('n2')-.35,1,128,TUN);bounce(S('m1')-.1,E('w1')+.2,1,128,TUN);bounce(S('n3')-.05,E('a1c')+.1,1,128,TUN)
t=S('a2');k=0
while t<S('a2')+1.1:add(mu,t,pizz(48+(k%4)*3),.22);t+=.24;k+=1
t=S('a3');k=0
while t<S('a3')+1.4:add(mu,t,pizz(48+(k%4)*3),.22);t+=.24;k+=1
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
night(S('t1')-.1,S('k1')-.1,.8);night(S('k2')-.1,S('k5')-.2,.6,2)
night(S('k7')-.2,E('k8'),.8,0,1);night(S('k11')-.1,S('r1')-.2,.8,1)
night(S('k14')-.1,S('s1')-.5,1.15,0,1)
bounce(f+.1,S('h3')-.35,1,128,TUN)
night(S('z2')+.1,E('z4')+.6,1.1,0,1)
finish()
