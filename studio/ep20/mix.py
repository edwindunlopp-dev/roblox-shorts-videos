import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def crow():
    o=[]
    for a,b,d in((520,760,.13),(620,820,.12),(700,1050,.2),(1050,560,.62)):
        x=tt(d);f=a*(b/a)**(x/d)*(1+.02*np.sin(2*np.pi*31*x));p=2*np.pi*np.cumsum(f)/SR;o+=[(np.sin(p)+.6*np.sin(2*p)+.45*np.sin(3*p)+.25*np.sin(4*p))*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)*.5,np.zeros(int(.03*SR))]
    return np.concatenate(o)
def baa():x=tt(.7);f=310-60*x;p=2*np.pi*np.cumsum(f)/SR;return lp(np.sign(np.sin(p))*(.55+.45*np.sin(2*np.pi*9*x)),14)*np.minimum(1,x*20)*np.minimum(1,(.7-x)*6)
def snr():x=tt(.9);return lp(R.normal(size=len(x)),40)*(.5+.5*np.sign(np.sin(2*np.pi*34*x)))*np.sin(np.pi*x/.9)*5
def spring():x=tt(.45);return np.sin(2*np.pi*(260+180*x)*x+4*np.sin(2*np.pi*17*x))*np.exp(-x*7)
for i in('roo','hotel','sheep','sign','theo','a1','a1b','a2','a2b','a3','a3b','a3c','night','cont','pony','nights','hall','sold','last'):add(fx,max(0,S(i)-.17),whoosh(.24,12),.16)
for i in('fm1','fm2','fm3','fm5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.3)
add(fx,S('fm1')+.15,slide(300,700,.6),.08);add(fx,S('fm1')+.2,engine(.7,70),.12)
for i in range(16):
    t=S('roo')+i*.11+R.random()*.04
    if t<E('roo'):add(fx,t,tick(),.3)
add(fx,S('roo2')+.6,pop(300),.3);add(fx,S('roo2')+1.1,ding(1568),.12)
add(fx,S('hotel')+.1,ding(1319),.12);add(fx,S('hotel')+1.5,pop(240),.3)
for i in range(5):add(fx,S('sheep')+.3+i*.55,pop(330+i*40),.25)
add(fx,E('sheep')+.02,baa(),.14);add(fx,E('shp')+.05,ding(1175),.15)
for i in range(3):add(fx,S('theo')+1.95+i*.45,bonk(),.2)
add(fx,E('theo')+.1,slide(330,170,.4),.1)
for i in range(4):add(fx,S('a1')+.1+i*.18,brush(),.35)
add(fx,S('a1')+.88,pop(600),.35)
for q in(784,988,1175,1568):add(fx,S('a1b')+1.45+(q-784)/4000,ding(q),.14)
add(fx,S('a1b')+1.5,crowdm(1.1),.4);add(fx,S('a1c')-.2,snr(),.5);add(fx,E('a1c')-.5,snr(),.3)
for i in range(9):add(fx,S('a2')+i*.62,ding(1760)[:5000]*np.linspace(1,0,5000),.07)
add(fx,E('a2b')-.6,pop(520),.35)
add(fx,S('a3')+.95,pop(700),.3);add(fx,S('a3b')+1.7,bonk(),.5);add(fx,S('a3b')+1.72,ding(1976),.15)
t=S('a3c')-.1
while t<E('fm3')-.1:add(fx,t,spring(),.22);add(fx,t,bonk(),.2);t+=np.pi/5.2 if t<S('fm3') else np.pi/6.2
f=S('night')
for t in np.arange(f-.2,S('cont')-.6,1.25):add(fx,t,cricket(),.045)
for t in np.arange(E('never')+.2,S('jo')-1.5,1.4):add(fx,t,cricket(),.04)
for i in range(6):add(fx,f+i*.42,step(),.2)
add(fx,S('cont')+.1,crowdm(1.8),.4);add(fx,S('cont')+2.05,pop(500),.2);add(fx,S('pony')+.7,ding(1319),.1)
for i in range(4):add(fx,S('nights')+1.6+i*.32,step(),.28)
add(fx,E('kid')+.15,boom(.5),.12)
add(fx,S('orig')+.35,brush(),.4);add(fx,S('orig')+1.6,brush(),.3)
for i,q in enumerate((72,76,79,84)):add(mu,S('orig')+2.7+i*.28,piano(q),.16)
for i in range(5):add(fx,S('jo')-.4+i*.3,step(),.2)
for t in(S('jo')-.6,S('jo')+1.2,S('sat')+.4,S('two')-.3,S('two')+1,S('hall')-.8,S('last')+1.5,S('last')+2.1):add(fx,t,bird(3000+R.random()*600),.06);add(fx,t+.2,bird(3400),.04)
add(fx,E('two')-.3,snr(),.22)
for i in range(10):add(fx,S('fix')+.1+i*.2,brush(),.3)
g=E('fix')-.1;add(fx,g,boom(1.2),.5);[add(fx,g+i*.08,ding(q),.18) for i,q in enumerate((784,988,1175,1568,1976))];add(fx,g+.3,crowdm(1.0),.5)
add(fx,S('hall')+.5,snr(),.25);add(fx,S('sold')+.72,ding(1568),.2);add(fx,S('sold')+.72,crowdm(1.1),.4);add(fx,S('sold')+1.2,baa(),.08)
add(fx,E('last')-1.0,pop(300),.35);add(fx,E('last')+.17,crow(),.55)
add(fx,S('fm5')+.12,whoosh(.45,14),.3);add(fx,S('fm5')+.62,bonk(),.9);add(fx,S('fm5')+.62,lp(R.normal(size=9000),10)*np.exp(-tt(9000/SR)*20),1)
tn=((72,1),(74,.5),(76,.5),(79,1.5),(76,.5),(77,.5),(74,.5),(71,1),(None,1),(69,.5),(72,.5),(76,1),(74,.5),(72,.5),(71,1),(67,1),(None,1))
bounce(0,S('shp')-.35,1,112,tn);bounce(S('sign')-.1,S('a1c')-.35,1,112,tn);bounce(S('a2')-.1,E('a2b')+.1,.9,112,tn);bounce(S('a3')-.1,S('fm3')-.05,1,126,tn)
# lullaby at night
q=[((48,55,64),79,76),((45,52,60),76,72),((53,57,60),77,72),((43,50,59),74,71)]
def lull(a,b,g=1):
    t=a;k=0
    while t<b-.6:
        c,h1,h2=q[k%4]
        for j,n in enumerate(c+(c[1],)):add(mu,t+j*.55,piano(n+(0 if j<3 else 12)),.13*g)
        add(mu,t+.02,piano(h1),.13*g);add(mu,t+1.65,piano(h2),.1*g)
        for n in c:add(mu,t,pad(n,2.5),.03*g)
        k+=1;t+=2.2
lull(f-.3,S('ask')-.1,.9);lull(S('cont')-.1,E('nights')+.1);lull(S('orig')-.1,S('fm4')-.6)
for n in(48,55,60,64,67):add(mu,S('sat')-.1,pad(n,4),.035)
lull(S('sat')-.1,S('fix')-.2,1)
for n in(48,55,60,64):add(mu,g,pad(n,2),.05)
bounce(g+.35,E('last')+.05,1,118,tn)
for j,n in enumerate((67,64,62,60)):add(mu,E('fm5')+.3+j*.14,pizz(n),.3)
add(mu,E('fm5')+.95,tuba(36,.35),.4)
finish()
