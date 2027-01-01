import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
def hit(d=.12,k=16):n=int(d*SR);return lp(R.normal(size=n),k)*np.exp(-tt(n/SR)[:n]*26)
def water(d):x=tt(d);n=lp(R.normal(size=len(x)),9);n/=abs(n).max();return n*np.minimum(1,x*6)*np.minimum(1,(d-x)*4)
def grunt(f=95,d=.7):x=tt(d);return lp(np.sign(np.sin(2*np.pi*f*(1+.18*np.sin(np.pi*x/d))*x+2*np.sin(2*np.pi*17*x))),30)*np.sin(np.pi*x/d)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*np.sin(np.pi*x/d)
for i in('dash','ton','prop','til','walk','moo','zip','mail','cam','bus','sign','ton2','prop2','nine','din','thu'):add(fx,max(0,S(i)-.2),whoosh(.24,12),.14)
for i in('c1','c5'):add(fx,E(i)-.35,crowdm(.8),.4);add(fx,S(i)-.04,pop(420),.35)
for t in(.5,1.4,S('dash')+.4,S('prop')+.3,S('acr')+.2,S('want')+.3,S('nine')+.3,S('thu')+.4):add(fx,t,bird(3000+R.random()*500),.05)
for i in range(9):add(fx,.15+i*.3,step(),.12)
add(fx,S('dash')+.9,ding(1568),.14);add(fx,S('dash')+1.0,ding(1976),.12)
t=S('ton')
while t<S('prop')-.3:add(fx,t,ding(1046)[:5000]*np.linspace(1,0,5000),.08);t+=.62
add(fx,S('foot')+.55,slide(500,900,.35),.07);add(fx,E('foot')-.1,pop(300),.35)
add(fx,S('prop')+1.42,tick(),.4);add(fx,S('prop')+1.45,hit(.08,6),.5);add(fx,S('ice')-.1,tick(),.4);add(fx,S('ice')-.07,hit(.08,6),.5);add(fx,E('ice')+.05,cricket(),.06)
# the red line on the map
d=1.5;add(fx,S('two')-.03,slide(240,980,d),.05)
for i in range(14):add(fx,S('two')+i*.105,tick(),.1)
add(fx,S('two')+1.5,ding(1319),.2)
for i in range(4):add(fx,S('walk')+.1+i*.36,step(),.28)
x=tt(.45);add(fx,S('c2')-.35,np.sin(2*np.pi*2900*x+5*np.sin(2*np.pi*38*x))*np.minimum(1,x*60)*np.minimum(1,(.45-x)*20),.13);add(fx,S('c2')-.02,bonk(),.3)
d=S('zip')-S('moo');add(fx,S('moo')-.1,water(d),.2);add(fx,E('moo')-.15,grunt(80,.45),.35)
d=S('lay')-S('zip')-.35;add(fx,S('zip')-.05,slide(700,1500,d),.06);add(fx,S('zip')-.05,wind(d),.3);add(fx,S('lay')-.36,bonk(),.35)
for i,n in enumerate((784,988,1175)):add(fx,S('lay')-.1+i*.14,ding(n),.14)
for i in range(3):add(fx,S('mail')+.25+i*.63,hit(.14,14),.9)
add(fx,S('cam')-.1,wind(2.0),.35);add(fx,S('cam')+1.0,grunt(120,.6),.28)
# the bus
add(fx,S('bus')-.4,engine(2.6,50),.3);add(fx,S('last')-.1,engine(S('look')-S('last')-.5,44),.07)
add(fx,S('mom')+.05,ring(),.16);add(fx,S('mom')+.1,crowdm(1.5),.3)
add(fx,S('dark')+1.6,hit(.2,6),.3);add(fx,S('key')+.05,ding(2093),.1);add(fx,S('key')+.17,ding(2637),.07)
add(fx,E('c3')-.1,engine(3.0,50),.2);add(fx,S('look')-.55,hit(.25,7),.35)
t=S('look')
while t<S('circ')-.5:add(fx,t,cricket(),.02);t+=1.25
add(fx,S('circ')-.25,engine(E('circ')-S('circ')-.1,48),.17)
add(fx,E('circ')-.52,tick(),.6);add(fx,E('circ')-.48,ding(1568),.18);add(fx,E('circ')+.12,hit(.15,9),.4);add(fx,E('circ')+.3,ding(1976),.08)
for i in range(5):add(fx,E('circ')+.25+i*.2,step(),.16)
add(fx,S('bkey')-.3,ding(2093),.09);add(fx,S('bkey')-.18,ding(2637),.06)
add(fx,S('c4')-.25,engine(3.0,50),.22);add(fx,E('c4')+.75,np.concatenate([tuba(65,.16)+tuba(69,.16),np.zeros(2500),tuba(65,.3)+tuba(69,.3)]),.14)
f=S('sign')+.15;[add(fx,f+i*.07,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f,boom(.8),.3);add(fx,f+.05,crowdm(.9),.45)
for i in range(16):add(fx,S('dash2')-.25+i*.12,step(),.22)
add(fx,S('dash2')+.62,hit(.2,5),.5);add(fx,S('dash2')+.65,crowdm(.9),.35);add(fx,S('dash2')+1.9,slide(420,180,.5),.1)
t=S('ton2')
while t<S('prop2')-.3:add(fx,t,ding(1046)[:5000]*np.linspace(1,0,5000),.07);t+=.62
add(fx,S('ton2')+1.15,ding(1319),.16);add(fx,S('prop2')+.3,wind(2.6),.18);add(fx,S('yes')+.05,ding(2093),.1)
for i in range(6):add(fx,S('nine')+.05+i*.31,step(),.25)
for i in range(6):add(fx,S('thu')+.05+i*.33,hit(.07,20),.45)
add(fx,E('thu')-.3,grunt(120,.5),.18)
f=E('c5')+.5;t=f
while t<f+2:add(fx,t,cricket(),.04);t+=.9
add(fx,f+.15,bonk(),.3);add(fx,f+.7,grunt(80,.6),.45);add(fx,f+1.1,pop(500),.25)
# ---------- music: a little travelling tune that never goes straight to the last note
TUN=((72,.5),(74,.5),(71,.5),(72,.5),(76,1),(74,.5),(77,.5),(74,.5),(76,.5),(72,1),(69,.5),(71,.5),(72,.5),(76,.5),(74,1),(None,1),(79,.5),(77,.5),(76,.5),(74,.5),(71,1),(74,1),(72,1),(None,1))
bounce(0,S('c1')-.05,1,120,TUN);bounce(S('c1')+.1,S('foot')+.5,1,120,TUN);bounce(S('prop')-.1,S('ice')-.3,1,120,TUN);bounce(S('til')-.1,S('two')-.1,1,120,TUN)
bounce(S('walk')-.1,S('c2')-.4,1,126,TUN);bounce(S('moo')-.05,S('lay')-.45,1,126,TUN);bounce(S('mail')-.1,E('cam')+.1,1,126,TUN)
q=[(48,55,60,76),(45,52,60,72),(53,57,60,77),(43,55,59,74)]
def night(a,b,g=1,k=0,st=2.4,mel=0):
    t=a
    while t<b-1.0:
        c=q[k%4]
        for j,n in enumerate(c[:3]):add(mu,t+j*.3,piano(n),.15*g)
        if mel:
            for j,n in enumerate(((72,74,71,72),(76,74,72,69),(69,72,77,76),(74,71,67,71))[k%4]):add(mu,t+1.1+j*.3,piano(n),.1*g)
        else:add(mu,t+1.2,piano(c[3]),.12*g);add(mu,t+1.8,piano(c[3]-4 if k%2 else c[3]+3),.08*g)
        for n in c[:3]:add(mu,t,pad(n,2.6),.03*g)
        k+=1;t+=st
night(S('bus')-.35,S('ask')-.1,.8);night(S('kid')-.1,S('key')-.1,.9,2);night(S('c3')+.5,S('look')-.4,1,0,2.4,1)
night(S('forty')-.1,S('far')-.3,.7,1)
night(E('did')+.1,S('home')-.2,1.2,0,2.4,1);night(E('bkey')+.5,S('sign')-.4,1.2,0,2.4,1)
bounce(S('sign')-.05,S('dash2')+1.85,1,128,TUN);bounce(S('ton2')-.05,E('prop2')-.1,1,126,TUN);bounce(S('nine')-.1,S('c5')-.1,1,126,TUN)
for j,n in enumerate((60,64,67,71,72)):add(mu,f+1.35+j*.12,pizz(n),.28)
finish()
