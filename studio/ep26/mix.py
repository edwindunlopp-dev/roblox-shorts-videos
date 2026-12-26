import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('wed','oni','baby','dale','stick','rain','play','duck','sher','elm','s1','s2','s3','flo'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('al1','al2','al3','let'):add(fx,S(i)-.02,crowdm(1.1),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.5,S('wed')+.6,S('stick')+1,S('s1')+.4,S('flo')+.5,S('flo')+1.9,E('last')+.6,E('last')+1.4):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def rainn(d):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,4))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)*.3
def slosh(d=.6):x=tt(d);n=lp(R.normal(size=len(x)),30);n/=abs(n).max();return n*np.sin(np.pi*x/d)*(.4+.6*np.sin(2*np.pi*5*x)**2)+.35*np.sin(2*np.pi*(180+120*np.sin(2*np.pi*4*x))*x/1.0)*np.exp(-x*6)
def drip(f=900):x=tt(.12);return sweep(f,f*1.8,.12)*np.exp(-x*30)
def wail(d=.8,f=520):x=tt(d);g=f*(1+.12*np.sin(np.pi*x/d))+14*np.sin(2*np.pi*7*x);p=2*np.pi*np.cumsum(g)/SR;return (np.sin(p)+.5*np.sin(2*p)+.35*np.sin(3*p))*np.sin(np.pi*x/d)*.5
def quack(d=.22):x=tt(d);return lp(np.sign(np.sin(2*np.pi*(330-160*x/d)*x)),14)*np.sin(np.pi*x/d)
def claps(d):
    o=np.zeros(int(d*SR)+9000)
    for _ in range(int(d*55)):
        i=int(R.random()*(d-.05)*SR);n=lp(R.normal(size=1400),3)*np.exp(-np.arange(1400)/260);o[i:i+1400]+=n*R.random()
    return o*.5
def gush(d):x=tt(d);n=lp(R.normal(size=len(x)),9);n/=abs(n).max();return n*np.minimum(1,x*5)*np.minimum(1,(d-x)*3)
# opening tears
for t in (1.2,1.5,1.8):add(fx,t,drip(),.14)
for i in range(3):add(fx,S('wed')+1.6+i*.42,slosh(.45),.2)
add(fx,S('oni')-.02,ding(523),.12);add(fx,S('oni')+1.28,bonk(),.35);add(fx,S('oni')+2.32,tick(),.5);add(fx,S('oni')+2.33,whoosh(.12,3),.25)
for i,(o,f) in enumerate(((.0,520),(.5,610),(1.1,560),(1.7,640))):add(fx,S('baby')+o,wail(.7,f),.07);add(fx,S('doc')+o+.1,wail(.6,f*1.05),.05)
add(fx,S('doc')-.05,ding(1046),.16);add(fx,S('doc')+.1,ding(1319),.14)
add(fx,S('dale')-.05,ding(1568),.1);add(fx,S('stick')+1.55,pop(500),.35)
add(fx,S('need')+.5,slide(900,600,.5),.05);add(fx,S('need')+1.1,slide(600,1300,.35),.07)
j=S('slosh')-.08
for q in (0,.95):add(fx,j+q,slide(260,520,.3),.08);add(fx,j+q+.92,bonk(),.3);add(fx,j+q+.95,slosh(.75),.6)
a=S('rain')-.55;add(fx,a,rainn(E('al2')-a+.1),.35);add(fx,a,rumble(1.6),.3)
for i in range(6):add(fx,S('umb')-.1+i*.07,pop(240+i*30),.35)
add(fx,S('spray')+.2,claps(2.9),.3);add(fx,S('spray')+.1,crowdm(2.6),.22)
for i in range(20):add(fx,S('spray')+1.45+R.random()*1.4,pop(300+R.random()*300),.16)
add(fx,S('duck')+1.35,rainn(S('fan')-S('duck')-1.5),.22);add(fx,E('duck')+.1,quack(),.22)
k=S('fan')-.14;add(fx,k,boom(1.0),.8)
for i in range(6):add(fx,k+.25+i*.13,step(),.35)
add(fx,S('fan')+1.7,engine(E('al3')-S('fan')-1.6,88),.2);add(fx,S('fan')+1.7,gush(E('al3')-S('fan')-1.6),.3)
for t in np.arange(S('night')-.4,S('b1')+2.6,1.37):add(fx,t,cricket(),.05)
for t in np.arange(S('elm')-.2,S('me')+.2,1.41):
    if not S('m3')-.3<t<S('m3')+.9 and not S('m4')-.4<t<S('b6')-.4:add(fx,t,cricket(),.04)
add(fx,S('sher')+1.0,pop(200),.4)
for i in range(5):add(fx,S('b4')+i*.28,step(),.25);add(fx,S('b4')+i*.28,clang(1300),.012)
for i in range(4):add(fx,S('elm')-.1+i*.5,step(),.25)
add(fx,S('elm')+2.1,slide(330,520,.5),.05)
for i in range(4):add(fx,S('m4')-.15+i*.57,lp(whoosh(.4,18),8),.35)
add(fx,S('b7')-.1,drip(700),.14)
add(fx,S('me')+.2,gush(1.2),.4);add(fx,S('me')+1.1,gush(E('me')-S('me')),.5);add(fx,S('me')+1.15,splash(1.2),.4);add(fx,E('me')-.05,quack(),.25);add(fx,E('me')+.25,quack(),.22)
add(fx,S('s1')+.75,splash(1.0),.5);add(fx,S('s1')+2.3,gush(1.1),.3);add(fx,S('s1')+1.65,ding(1568),.12)
for i in range(3):add(fx,S('s2')+1.5+i*.3,wail(.5,230+i*40),.06)
add(fx,S('s3')+.1,wail(.7,560),.05);add(fx,S('s3')+1.0,wail(.7,620),.05);add(fx,S('s3')+1.42,ding(1319),.12)
# the sneeze
z=E('flo')+.06
x=tt(.7);n=lp(R.normal(size=len(x)),5);n/=abs(n).max();add(fx,z+.18,n*(x/.7)**1.6*np.minimum(1,(.7-x)*20),.3)
x=tt(.6);p=2*np.pi*np.cumsum(190-90*x/.6)/SR;n=R.normal(size=len(x));n/=abs(n).max()
add(fx,z+.92,n*np.exp(-x*13)*1.1+(np.sin(p)+.6*np.sin(2*p)+.3*np.sin(3*p))*np.minimum(1,x*18)*np.exp(-x*7)*.55,.95);add(fx,z+.92,boom(.6),.3)
add(fx,S('let')-.05,whoosh(.3,9),.4);add(fx,S('let')+.25,bonk(),.35)
tuneA=((79,.5),(76,.5),(72,.5),(76,.5),(77,1),(74,1),(76,.5),(74,.5),(71,.5),(74,.5),(72,1),(None,1),(72,.5),(76,.5),(81,1),(79,.5),(77,.5),(76,1),(74,.5),(71,.5),(74,.5),(72,1.5),(None,1))
bounce(0,E('al1')+.1,1,130,tuneA);bounce(S('wed')-.1,E('stick')+.2,1,130,tuneA)
def notes(a,b,q,step=2.4,v=1):
    t=a;k=0
    while t<b-.4:
        c,h=q[k%len(q)]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*v)
        add(mu,t+1.2,piano(h),.13*v);add(mu,t+1.8,piano(h-5),.08*v)
        for n in c:add(mu,t,pad(n-12,2.6),.035*v)
        k+=1;t+=step
A=[((60,64,67),76),((55,59,62),74),((57,60,64),72),((53,57,60),69)]
B=[((57,60,64),76),((52,55,59),71),((53,57,60),72),((55,59,62),74)]
bounce(E('need')+.1,E('slosh')+.3,.8,130,tuneA)
notes(S('rain')-.5,S('umb')-.2,B,2.4,.8);bounce(S('umb')-.1,E('al2')+.1,.8,130,tuneA)
notes(S('play')-.05,S('spray')-.1,B,2.4,.8);bounce(S('spray')-.05,E('spray')+.2,.85,138,tuneA)
notes(S('duck')-.3,S('fan')-.3,B,2.4,.9);bounce(S('fan')-.05,E('al3')+.1,.9,146,tuneA)
notes(S('night')-.4,S('b3')+.6,B,2.4,.9)
# nothing under "It's just allergies, honey."
notes(E('m1')+.3,E('b5')+.2,A,2.3,1)
notes(S('elm')-.2,S('b6')-.5,B,2.4,.95)
notes(S('m5')+.9,S('b7')-.2,A,2.4,.7)
for j,n in enumerate((60,64,67,72,76)):add(mu,E('b7')+.35+j*.3,piano(n,3),.17)
for n in (48,55,60,64):add(mu,E('b7')+.35,pad(n,3.6),.055)
notes(E('b7')+2.0,S('me')-.1,A,2.4,.8)
bounce(S('me')+1.1,S('flo')-.1,1,130,tuneA);bounce(S('flo')-.05,E('flo')+.1,1,130,tuneA)
bounce(S('let')+.1,E('let')+.1,.8,130,tuneA)
f=E('last')+.15
for j,n in enumerate((60,64,67,72,76,79,84)):add(mu,f+j*.1,pizz(n),.3)
add(mu,f+.8,tuba(36,.4),.45);add(mu,f+.8,pizz(72),.3)
finish()
