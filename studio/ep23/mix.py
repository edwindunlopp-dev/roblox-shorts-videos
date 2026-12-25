import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('sign','zoo','gym','gym2','bal','bal2','me','pud','lie','lad','l2','l3','l5','new','p1','p2','p3','p4'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in ('n1','n2','n3','n5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.6,4.6,26.3,31.2,37.6,92.2,102.6):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
for i in range(5):add(fx,S('sign2')+i*.2,step(),.22)
add(fx,E('sign2')-.1,bonk(),.25)
add(fx,S('zoo2')+.1,pop(260),.25);add(fx,E('zoo2')-.35,pop(330),.3)
for i in range(5):add(fx,S('gym')+.22+i*.449,bonk(),.3)
add(fx,E('gym')-.1,slide(420,300,.4),.06)
for t in (.2,1.3,2.4):add(fx,S('bal')+t,lp(R.normal(size=26000),9)*np.hanning(26000)*2,.4)
def wind(d):x=tt(d);n=lp(R.normal(size=len(x)),60);n/=abs(n).max();return n*np.sin(np.pi*x/d)
add(fx,S('bal2')-.1,wind(1.7),.3);add(fx,S('bal2')+.15,crowdm(1.1),.35)
add(fx,S('me2')+.35,whoosh(.2,7),.3);add(fx,S('me2')+.62,bonk(),.45)
add(fx,S('want')+.9,ding(1568),.08)
add(fx,S('pud')+.3,splash(.5),.18);add(fx,S('pud2'),whoosh(.4,14),.3);add(fx,S('pud2')+.42,splash(.6),.35);add(fx,S('pud2')+.42,bonk(),.3)
for i in range(5):add(fx,S('lie')+.95+i*.13,step(),.25)
add(fx,S('lie2')+.02,slide(200,130,.55),.12);add(fx,S('lie2')+.62,bonk(),.75);add(fx,S('lie2')+.62,boom(.6),.3)
for i in range(3):add(fx,S('lie2')+.8+i*.17,clang(700)[:9000]*np.linspace(1,0,9000),.16)
add(fx,E('lie3')-.05,ding(2093),.13);add(fx,E('lie3')+.05,ding(2637),.12)
for i in range(9):add(fx,S('lad')+i*.27,tick(),.3)
add(fx,S('lad2')-.1,wind(1.9),.28);add(fx,S('me3')-.5,wind(1.9),.4)
t=S('night')-.4
while t<S('l2')-.4:add(fx,t,cricket(),.05);t+=1.15
for a,b in ((S('l4')-.2,S('l5')-.3),(S('ask2'),E('up')),(S('bkt'),E('f2')+1.6)):
    t=a
    while t<b:add(fx,t,cricket(),.05);t+=1.3
for i in range(8):add(fx,S('l2')+i*.33,tick(),.22)
for i in range(4):add(fx,S('l3')+i*.42,lp(R.normal(size=14000),5)*np.hanning(14000),.12)
add(fx,S('l5')+1.45,crowdm(1.0),.35)
add(fx,E('up')+.3,wind(2.4),.4)
c=S('yes')-.35
for i,q in enumerate((784,988,1175,1568)):add(fx,c+i*.09,ding(q),.13)
for i in range(12):add(fx,S('yes2')-.1+i*.17,ding(1175+(i%5)*130),.035)
add(fx,S('bkt')+.62,clang(420),.4);add(fx,S('bkt')+.62,bonk(),.3)
f=S('new')+1
add(fx,f,boom(1),.4);[add(fx,f+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568))];add(fx,f+.1,crowdm(1.4),.5)
add(fx,S('p1')+.5,slide(300,900,1.0),.07);add(fx,S('p1')+1.6,ding(1568),.15);add(fx,S('p1')+1.5,crowdm(.9),.35)
add(fx,S('p2')+.6,whoosh(.3,9),.25);add(fx,S('p2')+1.65,bonk(),.35);add(fx,S('p2')+2.05,bonk(),.2)
for i,q in enumerate((1047,1319,1568,1319,1568,2093)):add(fx,S('p3')+1.4+i*.12,ding(q),.12)
add(fx,S('p3')+1.5,crowdm(1.2),.5);add(fx,S('p4')+1.3,ding(1319),.1)
h=S('b1')-.62
add(fx,E('n5')+.1,slide(1500,260,h-E('n5')-.12),.2)
add(fx,h,boom(1.5),1.1);add(fx,h,bonk(),.9);add(fx,h+.1,rumble(.8),.3);add(fx,h+.35,wind(1.6),.35)
A=((72,.5),(76,.5),(79,1),(77,.5),(76,.5),(74,1),(None,1),(71,.5),(74,.5),(77,1),(76,.5),(74,.5),(72,1),(None,1),(79,.5),(79,.5),(81,1),(79,.5),(76,.5),(77,1),(None,1),(74,.5),(76,.5),(77,.5),(71,.5),(72,1),(None,1))
bounce(0,E('sign2')-.2,1,132,A);bounce(S('zoo')-.05,E('zoo2')-.4,1,132,A);bounce(S('gym')-.1,S('bal2')-.15,1,132,A)
bounce(S('me')-.1,E('want')+.1,.8,116,A);bounce(S('pud')-.1,S('pud2')-.1,.9,132,A);bounce(S('lie')-.1,S('lie2')-.15,.9,132,A);bounce(S('lie3')-.05,S('lad2')-.15,.9,140,A)
q=[(0,(53,57,60),72),(0,(55,59,62),74),(0,(52,55,59),76),(0,(57,60,64),72)]
t=S('night')-.35;k=0
while t<S('l7')-.2:
    if not(S('l5')-.3<t<S('ask2')-.8):
        _,c,h2=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14)
        add(mu,t+1.28,piano(h2),.12);add(mu,t+1.92,piano(h2+(3 if k%2 else -2)),.08)
        for n in c:add(mu,t,pad(n-12,2.8),.033)
    k+=1;t+=2.56
bounce(S('l5')-.1,E('l5')-.2,.7,132,A)
# silence before the reveal, then the big warm chord
c=S('yes')-.35
for j,(a,ch) in enumerate(((c,(48,55,60,64,67)),(c+2.3,(53,57,60,65,69)),(c+4.6,(55,59,62,67,71)))):
    for n in ch:add(mu,a,pad(n,2.9),.05)
    for i,n in enumerate(ch):add(mu,a+i*.14,piano(n+12),.13)
t=S('l8')-.4;k=0
while t<S('new')-1.0:
    _,c,h2=q[k%4]
    for j,n in enumerate(c):add(mu,t+j*.32,piano(n+(0 if k<2 else 0)),.14);add(mu,t,pad(n,2.8),.03)
    add(mu,t+1.28,piano(h2+4),.12);k+=1;t+=2.56
bounce(S('new')-.1,E('n5')+.05,1,138,A)
for j,n in enumerate((60,64,67,72)):add(mu,E('b1')+.35+j*.09,pizz(n),.3)
add(mu,E('b1')+.8,tuba(36,.35),.4)
finish()
