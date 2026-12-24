import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
for i in ('cow','bank','nora','lic','tag','mom','court','night','first','wrench','din','tree','case','mug','morn'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('ce1','ce2','ce3','ce5'):add(fx,S(i)-.02,crowdm(1.0),.5);add(fx,S(i),pop(420),.35)
def moo(d=.9):x=tt(d);f=150-28*(x/d)**2+22*np.minimum(1,x*8);y=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR));return lp(y,45)*np.minimum(1,x*9)*np.minimum(1,(d-x)*5)
def bells(t0,n=4):
    for i in range(n):
        for f in (2637,3136,3520):add(fx,t0+i*.24,ding(f)[:9000]*np.linspace(1,0,9000),.05)
for t in (.6,1.7,14,15.2,21.6,23.2,28,83.6,86):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
bells(S('xmas')-.05,7);add(fx,S('xmas2')+.1,slide(700,380,.5),.05)
add(fx,E('cow')-.05,moo(.8),.35);add(fx,S('cow2')-.05,bonk(),.35);add(fx,S('cow2')+.2,ding(988),.12)
add(fx,S('bank')+.55,slide(300,520,.9),.06);add(fx,S('bank')+1.5,ding(1976),.18);add(fx,S('soup')+.6,lp(R.normal(size=9000),4)*np.hanning(9000),.1)
for i in range(4):add(fx,S('nora')+1.9+i*.3,step(),.25)
add(fx,S('lic')+1.42,pop(600),.4);add(fx,S('lic2'),bonk(),.4)
add(fx,S('tag')+.1,pop(700),.35);add(fx,S('tag2')+.1,crowdm(1.7),.3);add(fx,S('ce2')+.1,bonk(),.5)
add(fx,S('mom2')-.08,pop(520),.5);add(fx,S('mom2'),crowdm(.9),.3)
add(fx,S('court')+1.6,crowdm(.6),.3);[add(fx,S('court')+1.62+i*.07,ding(q),.13) for i,q in enumerate((784,988,1175,1568))]
for d in (.2,.4):add(fx,S('jud')-.1+d,bonk(),.6)
add(fx,E('jud')+.02,slide(520,240,.35),.06)
for i in range(5):add(fx,S('night')-.1+i*.4,step(),.3)
t=S('night')
while t<S('first')-.3:add(fx,t,cricket(),.035);t+=1.35
for i in range(5):add(fx,S('plum')+.3+i*.62,clang(1300)[:9000]*np.linspace(1,0,9000),.07)
t=S('plum')
while t<S('kk')-1.2:add(fx,t,pop(900),.07);t+=.85
add(fx,E('kk')+.22,ding(1175),.06)
for i,s_ in enumerate((S('all')-.1,S('all')+.55,S('all')+1.05)):add(fx,s_,whoosh(.2,8),.22)
bells(S('all')-.05,2);add(fx,S('all')+.6,moo(.45),.2);add(fx,S('all')+1.1,ding(1976),.1)
add(fx,S('wrench')+.35,ding(1568),.12);add(fx,S('din')+.6,ding(1568),.12);add(fx,S('din')+.75,ding(1245),.1)
bells(S('tree')-.2,6);add(fx,S('case')+.35,moo(.7),.3);[add(fx,S('case')+.35+i*.07,ding(q),.1) for i,q in enumerate((988,1175,1568))]
add(fx,S('mug')+.05,pop(640),.4);add(fx,E('nora2')+.1,bonk(),.3);add(fx,E('nora2')+.55,cricket(),.09)
bounce(0,S('night')-.75)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def soft(a,b,g=1,step_=2.4):
    t=a;k=0
    while t<b-1.0:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(h),.13*g);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09*g)
        for n in c:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=step_
soft(S('night')-.2,S('kt')-.4)
for n,d in ((57,0),(64,.35),(72,.7)):add(mu,E('kk')+.25+d,piano(n),.17)
soft(S('first')-.05,S('din')-.4,1.1)
bounce(S('din')-.3,E('din2')+.05,.55,112)
# silence for "you remind me of my son", then the answer lands
for n,d in ((48,0),(55,.02),(64,.3),(67,.6),(72,.9),(76,1.25)):add(mu,E('ce4')+.25+d,piano(n,3),.2)
for n in (48,55,60,64):add(mu,E('ce4')+.25,pad(n,2.4),.05)
bounce(S('tree')-.1,E('nora2')+.02)
bounce(S('ce5')-.05,T-.75,1,132)
for j,n in enumerate((60,64,67,72)):add(mu,T-.75+j*.08,pizz(n),.3)
finish()
