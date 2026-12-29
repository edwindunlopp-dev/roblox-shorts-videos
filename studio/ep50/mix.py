import os;D_=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(D_,'../town/sound.py')).read())
exec(open(os.path.join(D_,'../town/laugh.py')).read())
BP=[E('be')+.22,E('n1')+.05,S('n6')-.55,E('m7')+.45,E('z1')+.35,E('c3')+.95]   # same as town.js
def chirp():x=tt(.13);return np.sin(2*np.pi*3150*x)*np.minimum(1,x*300)*np.minimum(1,(.13-x)*120)
for t in BP:add(fx,t,chirp(),.42)
def steps(a,b,rate=3.5,g=.25):
    t=a
    while t<b:add(fx,t,step(),g);t+=1/rate
def clunk():x=tt(.28);return np.sin(2*np.pi*(150*np.exp(-x*22)+75)*x)*np.exp(-x*18)+.4*lp(R.normal(size=len(x)),4)*np.exp(-x*90)
def wood():x=tt(.14);return np.sin(2*np.pi*(330*np.exp(-x*30)+170)*x)*np.exp(-x*32)+.3*lp(R.normal(size=len(x)),3)*np.exp(-x*120)
def hum(n,d,f):
    x=tt(d);p=2*np.pi*m(n)*x*f+.25*np.sin(2*np.pi*5*x)
    return (np.sin(p)+.55*np.sin(2*p)+.25*np.sin(3*p)+.08*np.sin(4*p))*np.minimum(1,x*18)*np.minimum(1,(d-x)*14)
def siren(d):x=tt(d);f=np.where((x*2.4)%1<.5,740,560);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,x*8)*np.minimum(1,(d-x)*4)
def paper():x=tt(.18);n=R.normal(size=len(x));return (n-lp(n,6))*np.hanning(len(x))
def scrib():x=tt(.1);n=R.normal(size=len(x));return (n-lp(n,4))*np.hanning(len(x))
for i in('me','ba','sc','iv2','iv5','a1','a2','a3','q1','q2','q3','q4','z1'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.15)
for i in('c1','c2','c3'):add(fx,S(i)+.3,crowdm(.9),.3);add(fx,S(i)-.1,pop(420),.25)
add(fx,.8,bird(3000),.05);add(fx,1.4,bird(3400),.04)
for i in range(3):add(fx,S('me')+.4+i*.3,clang(1100),.1)
[add(fx,S('me2')-.05+j*.012,piano(n,1.2),.2) for j,n in enumerate((36,48,55,60,63,67,72))];add(fx,E('me2')-.05,piano(84,.8),.12)
steps(S('ba')+1.3,E('ba')+.05,9,.25);add(fx,S('ba')+1.3,slide(400,1100,.35),.07)
x_=whoosh(1.1,40);add(fx,S('ba2')-.1,x_,.22);steps(S('ba2'),E('ba2'),5,.13)
for j in(0,.18):add(fx,S('sc')+1.6+j,wood(),.3)
# the kids hum R to Z (alphabet tune, 1761)
h=E('sc2')+.02
for k,(n,d) in enumerate(((67,.3),(65,.3),(65,.3),(64,.3),(64,.28))):
    for q,f in((0,1),(0,1.006),(12,.994),(-12,1.003)):add(fx,h+k*.28,hum(n+q,d,f),.075 if q else .1)
add(fx,S('iv2')+.75,clunk(),.25);steps(S('iv2'),S('iv2')+.8,4,.2)
add(fx,S('iv3')+1.7,pop(600),.5);add(fx,S('iv3')+1.75,ding(1319),.12);add(fx,S('iv4')-.05,tuba(36,.4),.25)
add(fx,S('iv5')+1.5,ding(1568),.1)
steps(S('iv6'),S('iv6')+1.1,4,.2);add(fx,S('iv6')+1.27,wood(),.6)
add(fx,E('be2')+.08,cricket(),.06)
add(fx,S('a1')+.85,wood(),.4);add(fx,S('a1')+.1,paper(),.2);add(fx,S('a1b')-.1,ding(1760),.16)
for i in range(3):add(fx,S('a1b')+.2+i*.3,slide(1500,1900,.12),.03)
for i in range(9):add(fx,S('a2')+.05+i*.2,scrib(),.16)
add(fx,S('a2b')-.1,paper(),.3);add(fx,S('a2b')+.35,ding(1319),.18);add(fx,S('a2b')+.43,ding(1760),.16)
add(fx,S('a3')+.6,clang(1300),.08);add(fx,S('a3b')-.1,siren(1.75),.085);steps(S('a3b'),E('a3b'),7,.2)
for j,n in enumerate((60,58,57,55)):add(mu,S('a3c')-.05+j*.36,piano(n,.9),.16);add(mu,S('a3c')-.05+j*.36,piano(n-12,.9),.1)
def crick(a,b,s=1.1,g=.035):
    for t in np.arange(a,b,s):add(fx,t,cricket(),g)
crick(S('n1')-.2,S('m3')-.3,1.15,.03);crick(S('k1')-.5,S('k2')-.3,1.0,.03);crick(S('n5')-1,S('k6'),1.1,.025)
steps(S('k1')-.75,S('k1')-.1,2.6,.3)
steps(S('k2')+1.45,E('k2')+.25,6,.16)
add(fx,S('k4')-.05,wood(),.45);add(fx,S('k4')+1.0,wood(),.2)
for i in range(4):add(fx,S('k5')-.2+i*.45,tick(),.12)
add(fx,E('k5')+.52,wood(),.6);add(fx,E('k5')+.9,wood(),.22)
def horn(d=.16):x=tt(d);return np.tanh(2*(np.sin(2*np.pi*392*x)+np.sin(2*np.pi*494*x)))*np.minimum(1,x*80)*np.minimum(1,(d-x)*60)
add(fx,S('k6')+.72,horn(),.13);add(fx,S('k6')+.95,horn(.24),.13)
# morning
g=S('s1')-.1;add(fx,g,boom(1.2),.5);add(fx,g+.1,crowdm(1.6),.5);[add(fx,g+.1+i*.08,ding(q),.16) for i,q in enumerate((784,988,1175,1568,1976))]
for i,n in enumerate((60,64,67,72,76,72,67,64,62,65,69,74,77,74)):add(fx,S('q1')+i*.13,piano(n,.6),.22)
add(fx,S('q2')+.35,slide(180,320,.35),.12);add(fx,S('q2')+.75,ding(1568),.12);add(fx,S('q2')+.75,crowdl(.6,1),.12)
add(fx,S('q3')+.65,crowdm(1.0),.5);[add(fx,S('q3')+.65+i*.07,ding(q),.12) for i,q in enumerate((988,1319,1568))]
add(fx,S('q4')+.7,clang(1200),.1);add(fx,S('q4')+1.1,clang(1350),.1)
add(fx,S('q5')+.38,clunk(),.6);add(fx,S('q5')+.5,ding(1760),.15);add(fx,S('q5')+.45,slide(300,620,.45),.07);add(fx,S('q5')+.65,paper(),.3)
for i in range(6):add(fx,S('z1')+1.5+i*.05,wood(),.2)
add(fx,E('z2')+.1,ding(988)[:20000]*np.linspace(1,0,20000),.06)
TU=((67,.5),(72,.5),(76,1),(74,.5),(72,.5),(74,1),(None,.5),(71,.5),(74,.5),(77,.5),(76,1),(None,1),(72,.5),(71,.5),(69,.5),(72,.5),(76,1),(74,.5),(None,.5),(79,.5),(77,.5),(74,.5),(71,.5),(72,1),(None,1))
B=122
bounce(0,E('me')+.1,1,B,TU);bounce(S('ba')-.05,E('sc')+.1,1,B,TU);bounce(S('iv')-.05,S('be')-.1,.8,B,TU)
bounce(S('wa')-.05,E('wa')+.1,.8,B,TU);bounce(S('a1b')-.1,E('a1b')+.2,1,B,TU);bounce(S('a2')-.05,E('a3')+.05,.9,B,TU)
q=[((45,52,57),72),((41,53,57),69),((48,55,60),76),((43,50,59),71)]
def slow(t,stop,k=0,g=1):
    while t<stop-1.0:
        c,hh=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.35,piano(n),.16*g)
        add(mu,t+1.4,piano(hh),.13*g);add(mu,t+2.05,piano(hh+3 if k%2 else hh-2),.09*g)
        for n in c:add(mu,t,pad(n,2.8),.03*g)
        k+=1;t+=2.75
slow(S('m3')-.2,E('m6')+.1);slow(S('k2')-.3,S('k4')-.6,1,.9)
# silence, he sits down, then it opens
for j,n in enumerate((53,60,65,69,72)):add(mu,E('k4')+.15+j*.2,piano(n,2.6),.16)
for n in(41,53,60,65):add(mu,E('k4')+.1,pad(n,3.0),.05)
for j,n in enumerate((48,55,64,67,72)):add(mu,E('k5')+.3+j*.17,piano(n,2.4),.13)
for n in(48,55,60,64):add(mu,E('k5')+.3,pad(n,2.4),.04)
for j,n in enumerate((60,64,67,72)):add(mu,E('m7')+.05+j*.11,pizz(n),.16)
bounce(S('s1')-.1,S('q1')-.1,1,B,TU);bounce(S('q2')-.05,E('q5')+.1,1,B,TU);bounce(S('z1')-.05,E('z1')-.1,.7,B,TU)
add(fx,E('c3')+1.4,cricket(),.05)
finish()
