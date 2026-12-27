import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/laugh.py')).read())
LA=E('ntf')+.95
def hyen(d):
    o=np.zeros(int((d+.4)*SR));t=0;i=0
    while t<d:
        l=.11+R.random()*.05;n=int(l*SR);x=np.arange(n)/SR;f=(520+260*np.sin(i*.9))*(1+.5*x/l);s=np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*x/l);k=int(t*SR);o[k:k+n]+=s;t+=l+.03;i+=1
    return o
def snort(d=.22):x=tt(d);n=lp(R.normal(size=len(x)),7);return n/abs(n).max()*np.sin(np.pi*x/d)*(.6+.4*np.sin(2*np.pi*48*x))
def squeak(d=.3,f=700):x=tt(d);return np.sin(2*np.pi*np.cumsum(f+130*np.sin(2*np.pi*9*x))/SR)*np.sin(np.pi*x/d)
def horn():x=tt(.28);f=310*(1-.25*x/.28);return np.tanh(2.5*np.sin(2*np.pi*np.cumsum(f)/SR))*np.minimum(1,x*60)*np.minimum(1,(.28-x)*20)
def wh():x=tt(.45);return np.sin(2*np.pi*(2300*x+30*np.sin(2*np.pi*24*x)/3))*np.minimum(1,x*40)*np.minimum(1,(.45-x)*20)
def gavel():return bonk()+.0
for i in ('ban','law','hye','im','bes','cop','duc','jur','nig','okb','cl2','bk2','tol'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.14)
for i in ('t1','t2','t3'):add(fx,S(i)-.02,crowdm(1.0),.45);add(fx,S(i),pop(420),.3)
TU=((67,1),(None,.5),(67,.5),(70,.5),(69,.5),(67,1),(None,1),(64,1),(None,.5),(64,.5),(67,.5),(65,.5),(62,1),(None,1),(60,.5),(62,.5),(64,.5),(65,.5),(67,1),(72,1),(71,.5),(67,.5),(60,1),(None,1))
def tune(a,b,v=.9,bpm=118):bounce(a,b,v,bpm,TU)
tune(0,S('ban')+.85)
# the banana
T0=S('ban')-.08+.95;add(fx,T0,slide(500,1700,.45),.22);add(fx,T0+.58,boom(.7),.35);add(fx,T0+.6,bonk(),.7);add(fx,T0+1.0,pop(300),.2)
for k in range(3):add(fx,S('sil')+.7+k*.62,snort(),.22);add(fx,S('sil')+.95+k*.62,squeak(.18,820+k*60),.05)
add(fx,E('sil')+.35,cricket(),.05)
tune(S('law')-.1,S('hye')-.15)
add(fx,S('law')+1.05,horn(),.16);add(fx,S('car')-.05,engine(1.5,58),.25)
for k in range(2):add(fx,S('car')+.75+k*.32,horn(),.2)
add(fx,S('hye')-.05,clang(420),.4);bounce(S('hye')+.05,S('hil')-.1,.8,118,((60,1),(None,1),(63,1),(None,1)))
add(fx,S('hil')+.05,hyen(E('hil')-S('hil')+.45),.15)
tune(S('im')-.1,S('ele')-.15,.8)
for k in range(3):add(mu,S('ele')+k*.7,tuba((36,34,31)[k],.4),.25)
add(fx,S('ele')+1.3,squeak(.25,900),.05);add(fx,S('ele')+1.7,snort(),.2)
for i,n in enumerate((60,64,67)):add(mu,S('one')+.1+i*.3,piano(n),.1)
tune(S('bes')-.05,S('pur')-.1,.9)
x=tt(1.9);add(fx,S('pur')-.1,sweep(180,620,1.9)*x/1.9,.07)
for k in range(4):add(fx,S('pur')+.2+k*.4,snort(),.2);add(fx,S('pur')+.4+k*.4,squeak(.2,760+k*90),.055)
tune(S('cop')-.05,S('duc')-.1,.85,126)
for k in range(5):add(fx,S('cop')+.3+k*.3,brush(),.4)
add(fx,E('cop')-.35,squeak(.35,980),.07)
bounce(S('duc')-.05,S('own')-.25,.75,112,((60,.5),(None,.5),(58,.5),(None,.5),(57,.5),(None,.5),(55,1)))
add(fx,S('duc')+1.55,quack(),.32);add(fx,S('duc')+1.85,quack(195),.26);add(fx,E('duc')+.08,quack(215,.2),.34)
o=laugh(270,6);add(fx,S('own')+.05,o,.3);add(fx,E('own')-1.35,wh(),.16)
for k in range(3):add(fx,S('own')+1.7+k*.3,sweep(700,1100,.28),.05)
add(fx,S('jur')-.1,bonk(),.6);add(fx,S('jur')+.12,bonk(),.5)
for k in range(5):add(mu,S('jur')+.1+k*.36,tuba((36,43)[k%2],.3),.25)
for k in range(2):add(fx,E('jur')+.12+k*.25,snort(),.2)
add(fx,E('t3')+.05,bonk(),.7);add(mu,S('fre')+.2,tuba(41,.35),.3);add(mu,S('fre')+.62,tuba(39,.35),.3);add(mu,S('fre')+1.04,tuba(36,.7),.32)
# night
def night(a,b,ch,v=1,st=2.6):
    j=0;t=a
    while t<b:
        c=ch[j%len(ch)]
        for i,n in enumerate(c[:3]):add(mu,t+i*.32,piano(n),.12*v)
        add(mu,t+1.28,piano(c[3]),.1*v)
        for n in c[:3]:add(mu,t,pad(n-12,min(2.8,max(.8,b-t+.6))),.03*v)
        t+=st;j+=1
C1=[(57,60,64,72),(53,57,60,69),(48,55,64,67),(55,59,62,71)]
night(S('nig')-.1,S('mur')-1.0,C1,.9)
# Murray's old club: warm little waltz and a real laugh, far away
bounce(S('mur')-.2,E('say')-.3,.45,104,((72,1),(76,.5),(79,.5),(81,1),(79,1),(76,1),(74,.5),(72,.5),(71,1),(74,1)))
add(fx,S('mur')-.1,lp(crowdl(3.6,10),9),.5)
add(mu,S('did')-.1,piano(57),.14);add(mu,S('did')+.5,piano(64),.12)
night(S('fun')-.1,S('crd')+1.2,[(53,57,60,65),(52,55,60,64)],.9,1.9)
c0=E('crd')+.08;add(fx,c0,ding(1318),.05);add(mu,c0,piano(48,3),.13)
add(fx,S('lau')-.45,snort(),.2);add(fx,S('lau')-.2,squeak(.2,880),.05)
night(S('nic')-.1,S('kil')-1.2,C1,.9)
# silence until she breaks
add(fx,E('ntf')+.18,squeak(.22,760),.05);add(fx,E('ntf')+.42,snort(),.24);add(fx,E('ntf')+.66,squeak(.24,980),.07)
t=LA
for n in (7,6,8):add(fx,t,duckl(n),1.6);t+=n*.27+.4
add(fx,LA+1.55,laugh(270,7),.4);
bounce(LA+1.6,S('leg')-.1,.6,122,((72,1),(76,.5),(79,.5),(84,1),(81,.5),(79,.5),(76,1),(77,.5),(79,.5),(72,1)))
add(fx,S('leg')-.02,lp(duckl(7),7),.6);add(fx,S('leg')+1.45,lp(duckl(3),7),.5)
for k in range(4):add(fx,S('leg')+.2+k*.45,cricket(),.04)
# the laugh the town has been holding since March
for i,n in enumerate((60,64,67,72)):add(mu,S('okb')+i*.18,piano(n),.1)
x=tt(E('mar')-S('okb')-.1);add(fx,S('okb')+.1,sweep(140,760,len(x)/SR)*(x/x[-1])**1.5,.08)
for k in range(8):add(fx,S('okb')+.5+k*.55,snort(),.12+.02*k)
B=E('mar')+.12;add(fx,B,boom(.8),.2);add(fx,B,crowdl(1.75,8),1.9);bounce(B+.9,S('cl2')-.1,.55,140)
tune(S('cl2')-.1,E('tel')-.1);add(fx,S('cl2')+1.05,horn(),.16);add(fx,E('tel')-.45,splash(.6),.3)
for i,n in enumerate((60,64,67,72,76,72,67,64,65,69,72,77)):add(mu,S('bk2')-.05+i*.3,piano(n),.13)
add(fx,E('bk2')-.1,quack(205),.2)
tune(S('tol')-.05,E('tol')+.1,.9)
B=E('tol')+.35;add(fx,B,crowdl(1.75,5,1.0),1.9);add(fx,B+.5,lp(duckl(7),3),.35);bounce(B+1.1,S('imf')-.4,.5,136)
add(fx,S('imf')-.4,lp(crowdl(1.6,5),8),.25)
for i,n in enumerate((60,64,67,72)):add(mu,S('imf')-.25+i*.26,piano(n),.14)
add(fx,E('imf')+.1,lp(crowdl(1.0,8),6),.2)
add(fx,E('end')+.55,duckl(3),.4);bounce(E('end')+.5,T-.1,.9,126,TU)
finish()
