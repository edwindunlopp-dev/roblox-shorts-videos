import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('tree','tree2','plane','doc','doc2','mag','dog','card','vet','det','prin','env','two','p1','p2','p3','gold'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('gn1','farm'):add(fx,S(i)-.02,crowdm(1.1),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.4,4.6,16.2,44.8,85.6,86.8,95.8):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),40);n/=abs(n).max();return n*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
def caw(f=300,d=.9):x=tt(d);return np.sign(np.sin(2*np.pi*(f*x+3*np.sin(2*np.pi*1.1*x))))*np.sin(np.pi*x/d)
def rustle(d=.35):x=tt(d);n=R.normal(size=len(x));return (n-lp(n,6))*np.sin(np.pi*x/d)*(.4+.6*(np.sin(2*np.pi*17*x)>0))
def moo(d=1.1):x=tt(d);f=135-22*x+9*np.sin(np.pi*x/d);return lp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)),26)*np.sin(np.pi*np.minimum(1,x/d))**.5
# tree falls
add(fx,1.75,slide(210,120,1.2),.12);add(fx,S('gn1')+.37,boom(1.0),.85);add(fx,S('gn1')+.37,rustle(.6),.25)
add(fx,E('tree')-.1,bonk(),.35);add(fx,S('tree2'),ding(1319),.14)
add(fx,S('plane')-.05,wind(4.8),.5);add(fx,S('plane')-.05,engine(4.8,70),.12);add(fx,S('plane2')-.08,ding(880),.16);add(fx,S('plane2')+.12,ding(698),.12)
add(fx,S('doc')+1.55,pop(500),.4);add(fx,S('doc2')+.25,slide(300,900,1.5),.05);add(fx,S('doc2')-.1,pop(620),.35)
add(fx,S('mag')+1.75,rustle(),.18);add(fx,E('mag')+.03,ding(988)[:16000]*np.linspace(1,0,16000),.1)
for i in range(3):add(fx,S('dog')+.7+i*.35,step(),.18)
add(fx,S('card')+.95,rustle(),.18);add(fx,S('card')+1.05,ding(1568),.12)
add(fx,S('vet')+.6,pop(260),.4);add(fx,S('vet2')-.2,pop(560),.5)
for i in range(3):add(fx,S('det')+.1+i*.3,step(),.3)
add(fx,S('det')+1.2,slide(620,380,.5),.05);add(fx,S('det')+1.9,slide(660,360,.5),.05);add(fx,S('det2')+.05,slide(300,1100,.6),.07)
for i in range(6):add(fx,S('prin')+i*.2,clang(420),.09);add(fx,S('prin')+i*.2,step(),.3)
add(fx,S('prin')+1.22,boom(.8),.4)
add(fx,S('fix')-.2,crowdm(1.1),.3);add(fx,S('fix')+1.02,rustle(.3),.2);add(fx,S('fix')+1.1,ding(1319),.12)
for t in np.arange(S('env'),S('yrs')+1.5,1.37):add(fx,t,cricket(),.05)
add(fx,S('env')+1.6,rustle(.45),.22)
for i in range(4):add(fx,S('real')-.2+i*.45,step(),.22)
add(fx,S('worst')+.95,moo(),.22);add(fx,S('dad')-.05,ding(587),.1)
add(fx,E('d3')+.15,bonk(),.0);add(fx,S('yrs')+1.0,moo(1.2),.3)
add(fx,S('grow')-.2,wind(6),.16);add(fx,S('d4')-.3,wind(12),.1)
for t in (S('grow')+.6,S('grow')+1.7,S('d4')-1.2,S('wait')+.5,S('wait')+2.2):add(fx,t,bird(2700),.035);add(fx,t+.22,bird(3100),.03)
add(fx,S('two')+1.25,rustle(),.2);add(fx,S('two')-.05,crowdm(.9),.25)
add(fx,S('p1')+.95,slide(500,1300,.7),.1);add(fx,S('p1')+1.0,bonk(),.4)
add(fx,S('p2')-.05,wind(2.9),.4);add(fx,S('p2')-.05,ding(880),.12)
for i in range(16):add(fx,E('p3')-.62+i*.035,pop(300+R.random()*500),.4)
add(fx,E('p3')-.62,boom(.6),.3)
add(fx,S('gold')+2.65,pop(240),.45);add(fx,E('gold')+.25,tick(),.3);add(fx,E('gold')+.5,tick(),.3)
b=S('boat')-.3
add(fx,b,splash(1.4),.4);add(fx,b+1.6,splash(1.4),.22);add(fx,b+.02,np.tanh(2*(np.sin(2*np.pi*110*tt(.8))+np.sin(2*np.pi*139*tt(.8))))*np.minimum(1,tt(.8)*20)*np.minimum(1,(.8-tt(.8))*8),.14)
for i in range(3):add(fx,b+1.0+i*.45,bird(1900),.05)
tuneA=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(71,.5),(74,.5),(77,1),(76,1),(None,1),(79,.5),(81,.5),(79,.5),(76,.5),(77,1),(74,.5),(76,.5),(72,1),(None,1))
bounce(0,E('doc2')+.4,1,132,tuneA);bounce(S('mag')-.1,S('dog')-.15,.9,132,tuneA)
def notes(a,b,q,step=2.4,v=1,p=1):
    t=a;k=0
    while t<b-.4:
        c,h=q[k%len(q)]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*v)
        add(mu,t+1.2,piano(h),.13*v);add(mu,t+1.8,piano(h-3),.08*v)
        if p:
            for n in c:add(mu,t,pad(n-12,2.6),.035*v)
        k+=1;t+=step
A=[((60,64,67),79),((57,60,64),76),((53,57,60),72),((55,59,62),74)]
notes(S('dog')-.05,S('farm')-.1,A);bounce(S('farm')-.05,E('farm')+.1,.8,132,tuneA)
notes(S('card')-.05,S('say')+1.2,A,2.4,.8)
bounce(S('vet')-.05,S('fix')+2.1,.85,140,tuneA)
B=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
notes(S('env')-.2,S('d2')+.9,B)
# silence around "So I had to go buy one", then the warm theme
notes(S('yrs')+.1,E('grow')+.1,A,2.4,1)
for n in (48,55,60,64):add(mu,E('grow')+.25,pad(n,2.6),.05)
for j,n in enumerate((60,64,67,72)):add(mu,E('grow')+.3+j*.34,piano(n,3),.17)
notes(S('d5')+1.6,E('wait')+.4,A,2.4,1.05)
bounce(S('two')-.1,S('gold')+1.85,1,132,tuneA)
for j,n in enumerate((60,64,67,72,76,79,84)):add(mu,E('boat')+.15+j*.1,pizz(n),.3)
add(mu,E('boat')+.95,tuba(36,.4),.45);add(mu,E('boat')+.95,pizz(72),.3)
finish()
