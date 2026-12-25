import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
from kokoro_onnx import Kokoro
K=Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin')
def laugh(voice,q,txt='Ha ha ha ha ha!',sp=1.35):
    a,sr=K.create(txt,voice=voice,speed=sp,lang='en-us');nz=np.where(abs(a)>.012)[0];a=a[max(0,nz[0]-200):nz[-1]+800]
    b=np.interp(np.arange(0,len(a),sr*q/SR),np.arange(len(a)),a);return b/abs(b).max()
for i in ('car','car2','pool','st','wes','ros','let','dan','night','go','fst','fin'):add(fx,max(0,S(i)-.18),whoosh(.24,12),.16)
for i in ('s1','s2','we'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.35)
for t in (.6,1.7,8.8,12,13.6,88):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
add(fx,S('car'),engine(4.6,40),.16)
add(fx,S('car2')+.6,slide(400,800,.25),.12);add(fx,S('car2')+.9,ding(1568),.12)
add(fx,S('pool')-.1,splash(.7),.12);w=tt(1.9);add(fx,S('pool2')-.45,lp(R.normal(size=len(w)),70)*np.hanning(len(w))*(1+.5*np.sin(w*5)),1.6)
add(fx,S('wes2')+.7,pop(260),.25)
add(fx,E('let')-.45,whoosh(.2,8),.3);add(fx,E('let')+.42,pop(300),.6);add(fx,E('let')+.44,bonk(),.4);add(fx,S('let2')+.86,bonk(),.35)
add(fx,E('cnt')+.03,whistle(100,.42)*(1+.6*np.sign(np.sin(2*np.pi*24*tt(.42)))),.3)
add(fx,S('cop')-.33,slide(200,480,.22),.2)
for i in range(6):add(fx,S('night')-.1+i*.78,brush(),.2);add(fx,S('night')+i*.78,lp(R.normal(size=9000),6)*np.hanning(9000),.16)
# flashback laughter: one kid first, then all of them; again when Wes admits it; then grown-up Rosa
k1=laugh('am_puck',1.5);add(fx,E('r2')+.62,k1,.5)
for v_,q,d,g in (('af_heart',1.5,0,.3),('am_puck',1.5,.05,.4),('af_bella',1.65,.12,.3),('am_michael',1.6,.2,.3),('af_sarah',1.4,.3,.3)):add(fx,S('r4')-.1+d,laugh(v_,q),g)
add(fx,S('once')+.25,k1,.42)
rl=laugh('af_heart',1.0,'Ha! Ha ha ha ha!',1.15);add(fx,E('nob')+.95,rl[:int(.9*SR)]*np.linspace(1,.6,min(len(rl),int(.9*SR))),.4)
add(fx,E('some')+.1,rl,.75);add(fx,E('she')-.05,laugh('af_heart',1.03,'Ha ha ha ha ha!',1.1),.4)
add(fx,E('dad')-.75,bonk(),.6);add(fx,E('dad')-1.0,bonk(),.35)
for t in (E('r5')+.3,E('r5')+.95,E('n9')+.25,E('once')+.35,E('once')+.95,E('told')+.35):add(fx,t,heart(),.8)
cl=S('look')+2.67;add(fx,cl,tick(),.6);add(fx,cl,pop(240),.45)
add(fx,E('nob')+.15,cricket(),.09);add(fx,E('nob')+.55,cricket(),.07)
add(fx,E('she')+.2,crowdm(1.5),.5);add(fx,E('she')+1.35,crowdm(1.4),.7)
for i,q in enumerate((784,988,1175,1568)):add(fx,E('she')+1.35+i*.07,ding(q),.15)
h=S('go2')+.12;add(fx,S('go')+.5,engine(h-S('go')-.5,58),.4);add(fx,h,boom(1.3),.9);add(fx,h,clang(520),.45);add(fx,h+.35,clang(1400),.15);add(fx,h+.05,bonk(),.6)
add(fx,S('fst')+.05,ding(1568),.2);add(fx,S('fst')+.03,pop(500),.4)
e=E('end');add(fx,e+.1,slide(900,240,.62),.16);add(fx,e+.72,splash(1.2),1.5);add(fx,e+.72,boom(.7),.45)
# music
bounce(0,S('pool2')-.5);bounce(S('st')-.1,E('cnt')-.02,.9)
def disco(a,b,vol=1,bpm=126):
    B=60/bpm;t=a;q=0;ch=[(45,(69,72,76)),(41,(65,69,72)),(48,(67,72,76)),(43,(67,71,74))]
    while t<b-.1:
        r_,c=ch[(q//4)%4];k=tt(.2);add(mu,t,np.sin(2*np.pi*(120*np.exp(-k*22)+46)*k)*np.exp(-k*14),.5*vol)
        add(mu,t,tuba(r_-12,.2),.2*vol);add(mu,t+B/2,tuba(r_,.2),.2*vol);add(mu,t+B/2,brush(),.22*vol)
        if q%2:add(mu,t,lp(R.normal(size=5000),3)*np.exp(-tt(5000/SR)*30),.18*vol)
        for i,n in enumerate(c):add(mu,t+i*B/3 if q%4==3 else t+B/2,pizz(n),.11*vol)
        q+=1;t+=B
disco(E('cop')+.2,S('pair')-.05,.6)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
t=S('night')-.1;k=0
while t<E('r5')-1:
    if not(S('r3')-1.2<t<S('r4')+.3):
        c,hh=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15)
        add(mu,t+1.2,piano(hh),.12)
        for n in c:add(mu,t,pad(n-12,2.6),.035)
    k+=1;t+=2.4
t=S('told')+.1
for c in ((53,57,60),(52,55,60)):
    for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.14)
    t+=2.0
disco(cl+.05,S('nob')-.15,.75)       # the record she puts on; stops dead when nobody laughs
disco(E('she')+.2,S('go')-.2,1.15)
bounce(S('go')-.1,h-.02);bounce(S('fst')-.1,S('ily')-.15);bounce(S('we')-.05,S('end')-.4)
for j,n in enumerate((60,64,67,72)):add(mu,e+1.55+j*.09,pizz(n),.3)
finish()
