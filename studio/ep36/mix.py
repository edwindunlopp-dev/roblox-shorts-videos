import os;H=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(H,'../town/sound.py')).read())
TW=((79,.5),(76,.5),(72,.5),(76,.5),(77,1),(None,1),(76,.5),(74,.5),(71,.5),(74,.5),(76,1),(None,1),(81,.5),(79,.5),(77,.5),(76,.5),(74,1),(71,1),(72,1),(None,1))
for i in ('bulb','lane','hall','judge','vin','a1','a2','a3','a3b','sign','lane3','sun','me'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('s1','s2','s3','s4'):add(fx,S(i)+.3,crowdm(.9),.25);add(fx,S(i)-.1,pop(420),.25)
for t in (.6,1.7,4.2,19,21.5,37,93,96.5):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
def fork(f=2400):x=tt(.25);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(22+8*k)) for k in(1,1.47,2.1))/3
add(fx,S('bulb2')-.45,bonk(),.35)
for d in (-.25,.35,.62,1.2):add(fx,S('bulb2')+d,fork(2300+d*300),.16)
add(fx,S('lane')-.1,engine(2.5,62),.13);add(fx,S('lane')+1.1,slide(500,300,.7),.06);add(fx,S('lane2')-.1,engine(2.6,62),.13)
def wind(d):x=tt(d);return whoosh(d,60)*(.7+.3*np.sin(2*np.pi*.7*x))
add(fx,S('lane2')+1.2,wind(1.6),.35);add(fx,S('lane2')+1.2,ding(1175),.12)
for k in (.25,.45):add(fx,E('judge')+k-.3,bonk(),.5)
add(fx,S('vin')+1.7,slide(300,420,.4),.05)
def buzz(d,f=170):x=tt(d);return np.tanh(2*np.sin(2*np.pi*f*x+2*np.sin(2*np.pi*9*x)))*np.minimum(1,x*12)*np.minimum(1,(d-x)*8)
add(fx,E('want')-.1,buzz(.35),.05)
add(fx,E('a1')-.1,slide(700,900,.15),.1);add(fx,S('a1b')+.05,pop(300),.35)
for i in range(6):add(fx,S('a2')+.2+i*.3,step(),.3)
for i in range(9):add(fx,S('a2b')+i*.17,brush(),.35)
add(fx,S('a2b')+.5,bonk(),.3);add(fx,S('a2b')+1.1,fork(1800),.2)
add(fx,S('a2c')-.62,bonk(),.35);add(fx,S('a2c')+.05,tick(),.6);add(fx,S('a2c')+.2,tick(),.6);add(fx,E('a2c')+.05,tick(),.6);add(fx,E('a2c')+.2,tick(),.6);add(fx,S('a2c')+.25,pop(520),.35)
for i in range(6):add(fx,S('a3')+i*.18,slide(300+i*60,360+i*60,.16),.09)
for i in range(7):add(fx,S('a3b')+.95+i*.12,brush(),.2+.05*i)
c=E('a3b')+.35;add(fx,c,boom(.9),.5);[add(fx,c+i*.07,ding(q),.13) for i,q in enumerate((784,988,1175,1568))];add(fx,c+.43,boom(.6),.6);add(fx,S('a3c')-.1,buzz(1.0,110),.05)
# night
t=S('night')-.2
while t<S('dad'):
    if not (S('boy')+1.9<t<S('salt') or S('grew')-.2<t<E('grew')):add(fx,t,cricket(),.04)
    t+=1.45
# phone: loud, then behind the talk, then loud again
t0=S('ring')-.75;pu=E('still')+1.25;k=int(np.ceil(t0/1.6))
def ring2():x=tt(.95);return (np.sin(2*np.pi*1040*x)+np.sin(2*np.pi*1310*x)+.4*np.sin(2*np.pi*2350*x))*(.55+.45*np.sign(np.sin(2*np.pi*21*x)))*.4*np.minimum(1,x*60)*np.minimum(1,(.95-x)*10)
add(fx,t0,ring2()[:int(max(.05,(k*1.6-t0-.7))*SR)],.2)
while k*1.6<pu:
    t=k*1.6;g=.24 if t<S('ring')+.5 else .13 if t<E('never') else .03 if t<S('said')-1 else 0 if t<E('town') else .24
    s=ring2();s=s[:int(max(0,min(.95,pu-t))*SR)]
    if S('boy')+1.9<t<S('salt') or S('grew')-.2<t<E('grew'):g=0
    add(fx,t,s,g);k+=1
add(fx,pu,tick(),.8);add(fx,pu+.03,bonk(),.25)
for i in range(5):add(fx,S('grew')+.1+i*.36,step(),.22)
f=S('sign')+.75;add(fx,f,boom(1.4),.7);[add(fx,f+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,f+.1,crowdm(.9),.5)
add(fx,S('light')+.4,fork(),.12);add(fx,E('light')+.1,tick(),.9);add(fx,E('light')+.13,ding(1568),.2);add(fx,E('light')+.55,fork(1700),.2);add(fx,S('laun')+.35,pop(300),.35)
add(fx,S('lane3')-.1,engine(2.0,62),.13);add(fx,S('lane3')+.35,tick(),.4);add(fx,S('lane3')+.65,tick(),.4);add(fx,S('lane3')+.95,tick(),.4);add(fx,S('lane3')+1.95,ding(392)[:24000]*np.linspace(1,0,24000),.2)
add(fx,S('sun')-.1,engine(.7,50),.25)
for i in range(4):add(fx,S('sun')+.55+i*.42,step(),.25)
for i in range(5):add(fx,S('itch')-.1+i*.14,brush(),.2)
for i in range(6):add(fx,S('me')+i*.32,slide(620,700,.07),.08)
add(fx,E('me')+.2,pop(600),.4);add(fx,E('me')+.22,ding(1568),.18);add(fx,E('s4')+.1,bonk(),.3)
# music
bounce(0,S('bulb2')-.5,1,132,TW);bounce(S('lane')-.1,S('lane2')+1.15,1,132,TW)
bounce(S('hall')-.1,S('a2')-.1,1,132,TW)
t=S('a2');q=0
while t<S('a2c')-.7:add(mu,t,pizz(45+(q%4)*3),.22);t+=.23;q+=1
bounce(S('a2c')+.2,E('a3b')-.1,.9,132,TW);bounce(S('a3c')+.4,E('s3')+.1,1,132,TW)
q=[((57,60,64),72),((53,57,60),69),((48,55,60),76),((55,59,62),71)]
def slow(a,b,g=1):
    t=a;k=0
    while t<b-1.2:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.32,piano(n),.14*g)
        add(mu,t+1.28,piano(h),.12*g);add(mu,t+1.95,piano(h+(3 if k%2 else -2)),.08*g)
        for n in c:add(mu,t,pad(n-12,2.6),.03*g)
        k+=1;t+=2.56
slow(S('night')-.1,S('ring')-.9);slow(S('boy')-.1,S('said')-.3)
# after he picks up
for j,n in enumerate((48,55,60,64)):add(mu,S('dad')+.5,pad(n,3),.05);add(mu,S('dad')+.6+j*.18,piano(n+12),.15)
bounce(f+.2,S('light')+.3,1,132,TW);bounce(E('light')+.2,S('lane3')+1.9,1,132,TW)
slow(S('sun')-.1,S('porch')+1.2,.9)
for j,n in enumerate((53,60,65,69)):add(mu,E('itch')+.1+j*.1,piano(n),.16)
bounce(S('me')-.05,S('s4')-.1,1,138,TW)
for j,n in enumerate((60,64,67,72)):add(mu,E('s4')+.3+j*.09,pizz(n),.3)
add(mu,E('s4')+.72,tuba(36,.35),.4)
finish()
