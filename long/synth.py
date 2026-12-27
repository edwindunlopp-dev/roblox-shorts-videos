# instruments, effects and music cues, all synthesized here (no samples, no licences needed)
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;R=np.random.default_rng(7)
tt=lambda d:np.arange(int(d*SR))/SR
def flt(x,k,f,o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
lp=lambda x,f:flt(x,'low',f);hp=lambda x,f:flt(x,'high',f);bp=lambda x,a,b:flt(x,'band',[a,b])
nz=lambda d:R.normal(size=int(d*SR));nm=lambda x:x/(abs(x).max()+1e-9)
env=lambda x,a,r:x*np.minimum(1,tt(len(x)/SR+.001)[:len(x)]/a)*np.minimum(1,(len(x)/SR-tt(len(x)/SR+.001)[:len(x)])/r)
hz=lambda n:440*2**((n-69)/12)
def sw(f0,f1,d):x=tt(d);return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(x/d))/SR)
# instruments
def marimba(n,d=.7):x=tt(d);f=hz(n);return (np.sin(2*np.pi*f*x)*np.exp(-x*7)+.35*np.sin(2*np.pi*f*3.93*x)*np.exp(-x*22)+.1*np.sin(2*np.pi*f*9.5*x)*np.exp(-x*45))*np.minimum(1,x*600)
def pizz(n,d=.45):x=tt(d);f=hz(n);return sum(np.sin(2*np.pi*f*k*x+.1*k)*np.exp(-x*(8+k*5))/k for k in range(1,7))*np.minimum(1,x*400)*.7
def bass(n,d=.5):x=tt(d);f=hz(n);return env(np.tanh(1.5*(np.sin(2*np.pi*f*x)+.45*np.sin(4*np.pi*f*x)*np.exp(-x*6)+.15*np.sin(6*np.pi*f*x)*np.exp(-x*12)))*np.exp(-x*2.6),.006,.04)
def piano(n,d=2.6):x=tt(d);f=hz(n);return env(sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*x)*np.exp(-x*(1.1+k*.75))*a for k,a in zip(range(1,8),(1,.55,.3,.18,.1,.06,.03))),.003,.2)*.7
def strings(n,d):
    x=tt(d);f=hz(n);v=1+.0035*np.sin(2*np.pi*5.2*x)*np.minimum(1,x);o=0
    for det in(-.004,0,.0045):
        ph=2*np.pi*np.cumsum(f*(1+det)*v)/SR;o=o+sum(np.sin(k*ph)/k**1.35 for k in range(1,9))
    return env(lp(o,2600)/3,min(.35,d*.3),min(.45,d*.35))
def clar(n,d):x=tt(d);f=hz(n);v=2*np.pi*np.cumsum(f*(1+.004*np.sin(2*np.pi*5*x)*np.minimum(1,x*3)))/SR;return env(np.sin(v)+.32*np.sin(3*v)+.14*np.sin(5*v)+.05*np.sin(2*v),.03,.07)*.7
def flute(n,d):x=tt(d);f=hz(n);v=2*np.pi*np.cumsum(f*(1+.005*np.sin(2*np.pi*5.4*x)*np.minimum(1,x*2)))/SR;return env(np.sin(v)+.18*np.sin(2*v)+.05*np.sin(3*v)+.03*bp(nz(d),1500,5000)[:len(x)],.05,.09)*.8
def brass(n,d):x=tt(d);f=hz(n);v=2*np.pi*f*x;return env(np.tanh(1.3*sum(np.sin(k*v)/k*np.minimum(1,x*(30/k)) for k in range(1,9))),.02,.08)*.5
def uke(n,d=.6):x=tt(d);f=hz(n);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(5+k*3))/k**1.2 for k in range(1,8))*np.minimum(1,x*700)*.6
def bell(n,d=1.6):x=tt(d);f=hz(n);return (np.sin(2*np.pi*f*x)+.4*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*6)+.2*np.sin(2*np.pi*f*5.4*x)*np.exp(-x*12))*np.exp(-x*3.2)
kick=lambda:(lambda x:np.sin(2*np.pi*(45*x+26*(1-np.exp(-x*30))/6))*np.exp(-x*12))(tt(.35))
brush=lambda:hp(nz(.12),3500)*np.exp(-tt(.12)*32)*.5
hat=lambda:hp(nz(.05),7000)*np.exp(-tt(.05)*90)*.4
snare=lambda:(bp(nz(.18),900,7000)*np.exp(-tt(.18)*22)+.5*np.sin(2*np.pi*190*tt(.18))*np.exp(-tt(.18)*28))*.6
clave=lambda:np.sin(2*np.pi*2300*tt(.06))*np.exp(-tt(.06)*70)
# effects
def join(*q):
    n=max(int(a*SR)+len(x) for a,x in q);o=np.zeros(n)
    for a,x in q:i=int(a*SR);o[i:i+len(x)]+=x
    return o
def crowd(d,f=1,n=14):
    x=tt(d);o=0
    for k in range(n):o=o+bp(nz(d),(260+k*37)*f,(420+k*70)*f)*(.4+.6*np.maximum(0,np.sin(2*np.pi*(1.3+.37*k)*x+k*2)))
    return nm(env(o,.12,.5))
FX={
 'alarm':lambda:nm(np.concatenate([sw(520,880,.42),sw(880,520,.42)]*2)*.6+.25*np.sign(np.concatenate([sw(520,880,.42),sw(880,520,.42)]*2)))*.32,
 'thud':lambda:nm(sw(130,38,.5)*np.exp(-tt(.5)*8)+.4*lp(nz(.5),500)*np.exp(-tt(.5)*24))*.9,
 'birds':lambda:sum((lambda b:np.pad(b,(int(a*SR),int(2.2*SR)-int(a*SR)-len(b))))(np.sin(2*np.pi*(f*tt(.14)+240*np.sin(2*np.pi*24*tt(.14))/24))*np.sin(np.pi*tt(.14)/.14)) for a,f in((.1,3100),(.32,3500),(.5,3000),(1.3,2700),(1.5,3300)))*.12,
 'gurgle':lambda:nm(sum((lambda q:np.pad(q,(int(a*SR),int(1.7*SR)-int(a*SR)-len(q))))(sw(170+60*(i%3),420+90*(i%4),.11)*np.hanning(int(.11*SR))) for i,a in enumerate(np.arange(0,1.5,.085))))*.5,
 'ice':lambda:nm(sum((lambda b:np.pad(b,(int(a*SR),int(1.2*SR)-int(a*SR)-len(b))))(bell(96+(i*5)%12,.4)) for i,a in enumerate((0,.09,.2,.27,.42,.5))))*.4,
 'splash':lambda:nm(bp(nz(1.3),350,6000)*np.exp(-tt(1.3)*4.2)*np.minimum(1,tt(1.3)*70)+.6*lp(nz(1.3),300)*np.exp(-tt(1.3)*7))*.75,
 'door':lambda:nm(np.concatenate([bp(nz(.35),200,900)*np.hanning(int(.35*SR))*.3,lp(nz(.3),380)*np.exp(-tt(.3)*22)]))*.6,
 'typing':lambda:nm(sum((lambda q:np.pad(q,(int(a*SR),int(1.7*SR)-int(a*SR)-len(q))))(bp(nz(.03),1200,5200)*np.exp(-tt(.03)*150)*(.5+.5*R.random())) for a in np.cumsum(R.uniform(.05,.13,16))[:16] if a<1.6))*.3,
 'whoosh':lambda:nm(bp(nz(.5),300,2600)*np.hanning(int(.5*SR))**2)*.5,
 'pop':lambda:sw(380,1100,.09)*np.exp(-tt(.09)*24)*.6,'ding':lambda:nm(join((0,bell(88)),(.22,.6*bell(84,1.3))))*.32,'tink':lambda:bell(91,.6)*.3,
 'gasp':lambda:nm(bp(nz(.45),900,4200)*np.linspace(.1,1,int(.45*SR))**2*np.minimum(1,(.45-tt(.45))*30))*.45,
 'bonk':lambda:nm(np.sin(2*np.pi*(210*np.exp(-tt(.4)*8)+80)*tt(.4))*np.exp(-tt(.4)*10)+.4*lp(nz(.4),900)*np.exp(-tt(.4)*40))*.8,
 'snore':lambda:nm(np.concatenate([lp(np.sign(np.sin(2*np.pi*(46+6*np.sin(2*np.pi*1.2*tt(.8)))*tt(.8))),420)*np.hanning(int(.8*SR)),np.zeros(int(.12*SR)),flute(74,.6)*.12]))*.33,
 'creak':lambda:nm(bp(np.sign(np.sin(2*np.pi*np.cumsum(60+50*np.sin(2*np.pi*.9*tt(.8)))/SR)),500,1900)*np.hanning(int(.8*SR)))*.3,
 'tick':lambda:np.sin(2*np.pi*1900*tt(.04))*np.exp(-tt(.04)*130)*.45,'stamp':lambda:nm(sw(170,45,.4)*np.exp(-tt(.4)*13)+.7*bp(nz(.4),200,1800)*np.exp(-tt(.4)*38))*1.0,
 'crash':lambda:nm(sum((lambda q:np.pad(q,(int(a*SR),int(1.2*SR)-int(a*SR)-len(q))))(bp(nz(.25),300+i*180,2600+i*400)*np.exp(-tt(.25)*20)) for i,a in enumerate((0,.08,.19,.27,.41,.55,.74))))*.6,
 'clink':lambda:nm(join((0,bell(98,.4)),(.08,.7*bell(101,.3))))*.3,'clang':lambda:nm(sum(np.sin(2*np.pi*330*k*tt(1.4))*np.exp(-tt(1.4)*(3+k)) for k in(1,1.51,2.33,3.1,4.2)))*.7,
 'slidey':lambda:nm(bp(nz(.9),500,1800)*np.hanning(int(.9*SR)))*.22,'slidedown':lambda:nm(sw(1500,260,1.9)*np.hanning(int(1.9*SR)))*.2,'paper':lambda:nm(bp(nz(.55),1800,8000)*(.3+.7*np.abs(np.sin(2*np.pi*9*tt(.55))))*np.hanning(int(.55*SR)))*.3,
 'furnace':lambda:nm(env(lp(nz(5),260),.5,1))*.4,'towel':lambda:nm(lp(nz(.3),700)*np.exp(-tt(.3)*16))*.75,'rumble':lambda:nm(env(lp(nz(3.4),90),.6,1))*.9,
 'rush':lambda:nm(env(bp(nz(4),250,3800),.35,.7)*(1+.25*np.sin(2*np.pi*2.2*tt(4))))*.4,'drip':lambda:sw(900,1700,.07)*np.exp(-tt(.07)*30)*.3,'purr':lambda:nm(env(lp(nz(3.6),220)*(.4+.6*(np.sin(2*np.pi*24*tt(3.6))>0)),.8,1))*.42,
 'rain':lambda:nm(env(hp(nz(6.5),1500)*.5+lp(nz(6.5),400),.25,.6))*.22,'knock':lambda:nm(sum((lambda q:np.pad(q,(int(a*SR),int(.8*SR)-int(a*SR)-len(q))))(sw(260,120,.12)*np.exp(-tt(.12)*32)) for a in(0,.19,.38)))*.6,
 'shut':lambda:nm(lp(nz(.6),300)*np.exp(-tt(.6)*12)+sw(110,50,.6)*np.exp(-tt(.6)*10))*.9,'crickets':lambda:np.sin(2*np.pi*4200*tt(1.4))*(np.sin(2*np.pi*22*tt(1.4))>.3)*(np.sin(2*np.pi*1.45*tt(1.4))>0)*np.hanning(int(1.4*SR))*.06,
 'sigh':lambda:nm(bp(nz(1),300,1400)*np.hanning(int(1*SR))**1.5)*.22,'cheerbed':lambda:crowd(1.9,1.3)*.5,'argue':lambda:crowd(1.8,.9)*.55,
 'bubble':lambda:nm(join(*[(a,sw(260+f,620+f*1.6,.09)*np.hanning(int(.09*SR))) for a,f in((0,0),(.1,60),(.17,140),(.27,40),(.36,220))]))*.4,
 'chalk':lambda:nm(np.concatenate([bp(nz(.16),2200,7000)*np.hanning(int(.16*SR))*g for g in(.8,.0,1,.6)]))*.22,
 'deep':lambda:nm(env(lp(nz(6),180)*(1+.4*np.sin(2*np.pi*.23*tt(6)))+.10*bp(nz(6),300,700)*(.5+.5*np.sin(2*np.pi*.4*tt(6))),.3,.4))*.3,
 'knock1':lambda:nm(sw(230,110,.16)*np.exp(-tt(.16)*26))*.4,
 'alarmlow':lambda:nm(join(*[(a,bell(81,.3)) for a in(0,.4,.8,1.2)]))*.3,
 'fanfare':lambda:nm(sum((lambda q:np.pad(q,(int(a*SR),int(1.7*SR)-int(a*SR)-len(q))))(sum(brass(n+s,d) for s in(0,4,7))) for a,n,d in((0,67,.13),(.15,67,.13),(.3,67,.13),(.45,72,.9))))*.42}
step=lambda s=1:nm(lp(nz(.09),700*s)*np.exp(-tt(.09)*55))*.22
# music. cue(name,duration) -> mono array
def cue(name,D):
    b=np.zeros(int((D+4)*SR))
    def a(t,s,g):
        i=int(t*SR)
        if 0<=i<len(b)-1:s=s[:len(b)-i];b[i:i+len(s)]+=s*g
    def song(bpm,ch,mel,lead,lg,comp,cg,bassf=True,sty='swing',up=0):
        B=60/bpm;t=0;q=0;bar=3 if sty in('waltz','waltz2') else 4
        while t<D:
            r,c=ch[(q//bar)%len(ch)];k=q%bar
            if bassf:
                if sty=='walk':a(t,bass(r-12+[0,4,7,9][k],B*.95),.3)
                elif sty=='bossa':
                    if k in(0,2):a(t,bass(r-12+(7 if k==2 else 0),B*.9),.32);a(t+B*.75,bass(r-12+(7 if k==0 else 0),B*.3),.2)
                elif k in(0,2):a(t,bass(r-12+(7 if k==2 else 0),B*.9),.32)
            if sty=='bossa':
                if k in(0,1,3):[a(t+(B/2 if k==1 else 0),comp(n+up),cg) for n in c]
                a(t,hat(),.12);a(t+B/2,hat(),.08);k in(1,3) and a(t,clave(),.05)
            elif sty=='walk':
                if k in(1,3):[a(t,comp(n+up),cg) for n in c];a(t,brush(),.3)
                a(t+B*.66,hat(),.1)
            elif sty=='waltz2':
                if k:[a(t,comp(n+up),cg) for n in c];a(t,hat(),.05)
            elif sty=='march2':
                if k in(1,3):[a(t,comp(n+up),cg) for n in c];a(t,brush(),.3)
                a(t+B/2,clave(),.05);k==0 and a(t,kick(),.25)
            elif sty=='arp':
                for j in range(2):a(t+j*B/2,comp(c[(q*2+j)%len(c)]+up),cg)
            elif sty=='march':
                if k in(1,3):[a(t,comp(n+up),cg) for n in c];a(t,snare(),.16)
                else:a(t,kick(),.4)
                a(t+B/2,snare(),.05);a(t+B*.75,snare(),.05)
            elif sty=='drive':
                for j in range(4):a(t+j*B/4,comp(c[(q*4+j)%len(c)]+up),cg*(1 if j%2==0 else .7))
                a(t,kick(),.5);k%2 and a(t,snare(),.3);a(t+B/2,hat(),.2)
            q+=1;t+=B
        t=0;i=0
        while mel and t<D-.1:
            n,l=mel[i%len(mel)]
            if n:a(t,lead(n+up,l*B*.93),lg)
            t+=l*B;i+=1
    C,Am,F,G,Dm,Em=(48,(60,64,67)),(45,(60,64,69)),(41,(60,65,69)),(43,(59,62,67)),(50,(62,65,69)),(52,(59,64,67))
    Cm,Ab,Eb,Bb,Fm,G7=(48,(60,63,67)),(44,(60,63,68)),(51,(58,63,67)),(46,(58,62,65)),(41,(60,65,68)),(43,(59,62,65))
    if name in('calm','calm2'):song(84 if name=='calm' else 70,[C,Am,F,G],[(76,1.5),(79,.5),(76,1),(None,1),(74,1),(72,1),(69,2),(72,1.5),(74,.5),(76,1),(None,1),(74,2),(None,2)],flute,.1,uke if name=='calm' else lambda n:piano(n,2),.1 if name=='calm' else .07,sty='arp')
    elif name in('muzak','muzak2'):song(118,[(48,(64,67,71)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(79,1.5),(76,.5),(74,1),(71,1),(72,2.5),(None,1.5),(77,1.5),(74,.5),(72,1),(69,1),(71,2.5),(None,1.5)],clar if name=='muzak' else bell,.085,marimba,.06,sty='bossa',up=0 if name=='muzak' else 1)
    elif name=='busy':song(152,[Am,Dm,(40,(59,62,68)),Am],[(69,.5),(72,.5),(76,.5),(72,.5),(74,.5),(77,.5),(74,.5),(69,.5),(68,.5),(71,.5),(74,.5),(71,.5),(72,1),(None,1)],pizz_l,.2,pizz,.09,sty='walk')
    elif name=='sneak':song(104,[Am,Am,Dm,(40,(59,62,68))],[(57,.75),(None,.25),(60,.5),(None,.5),(64,.5),(63,.5),(None,1),(62,.75),(None,.25),(59,.5),(None,.5),(56,1),(None,1)],clar,.14,pizz,.1,sty='walk')
    elif name=='march':song(112,[C,F,C,G],[(67,.5),(72,.5),(76,1),(74,.5),(72,.5),(74,1),(77,.5),(76,.5),(74,1),(71,1),(None,1),(67,1)],brass,.12,marimba,.1,sty='march')
    elif name=='dusk':song(72,[(48,(64,67,71)),(45,(60,64,67)),(41,(60,64,69)),(43,(59,62,69))],[(None,2),(79,1),(76,1),(74,3),(None,1),(72,1),(74,1),(76,2),(71,3),(None,1)],clar,.08,lambda n:piano(n,2.2),.09,sty='arp')
    elif name=='tender':
        song(62,[C,Em,F,(43,(60,62,67)),Am,Em,F,G],[(76,2),(74,1),(72,1),(71,3),(None,1),(72,2),(69,1),(72,1),(74,3),(None,1)],lambda n,d:piano(n,d+1.5),.2,lambda n:piano(n,2.6),.085,bassf=False,sty='arp')
        t=0;B=60/62;i=0
        while t<D:
            for n in[C,Em,F,G,Am,Em,F,G][i%8][1]:a(t,strings(n-12,B*4.2),.05)
            i+=1;t+=B*4
    elif name=='resolve':
        t=0
        for i,c in enumerate([F,G,Am,C,F,G,C,C]*3):
            if t>=D:break
            [a(t,strings(n,2.6),.07) for n in c[1]];a(t,strings(c[0]-12,2.6),.13);t+=2.4
    elif name=='dark':
        t=0
        while t<D:[a(t,strings(n,3.4),.08) for n in(36,43,51,54)];a(t,kick(),.6);a(t+.35,kick(),.4);t+=3
    elif name=='tense':song(132,[Cm,Cm,Ab,G7],[(63,1),(62,1),(60,1),(59,1)],lambda n,d:strings(n,d),.09,pizz,.12,sty='drive')
    elif name=='chase':song(168,[Dm,Bb,C,Am,Dm,Bb,(45,(61,64,69)),(45,(61,64,69))],[(74,.5),(76,.5),(77,1),(76,.5),(74,.5),(77,1),(79,.5),(77,.5),(76,1),(72,1),(74,1)],brass,.15,pizz,.12,sty='drive')
    elif name=='warm':
        song(80,[C,G,Am,F],[(79,2),(76,1),(74,1),(74,2),(71,2),(72,2),(76,1),(79,1),(81,3),(79,1)],flute,.1,uke,.1,sty='arp')
        t=0;i=0
        while t<D:[a(t,strings(n,3.3),.05) for n in[C,G,Am,F][i%4][1]];t+=3;i+=1
    elif name=='finale':song(124,[C,Am,F,G],[(76,.5),(79,.5),(84,1),(83,.5),(81,.5),(79,1),(81,.5),(79,.5),(77,1),(74,1),(None,1),(79,1)],clar,.12,marimba,.09,sty='bossa')
    # ---- episode 2: a night-time ghost waltz, a slow dive, and one 'waiting' tune (promise) that comes home in 'moment'
    elif name=='mystery':song(92,[Am,(41,(60,65,68)),Am,(40,(59,62,68))],[(81,2),(80,1),(76,3),(77,2),(76,1),(71,3),(None,3)],lambda n,d:bell(n,d+1),.1,lambda n:pizz(n-12),.13,sty='waltz2')
    elif name=='door':
        for i,ns in enumerate(((33,45,60,64,68),)):
            for j,n in enumerate(ns):a(.05*j,strings(n,min(D,3.4)),.12)
        [a(.6+i*.28,bell(n,2),.09) for i,n in enumerate((88,87,84,80))]
    elif name=='sneak2':song(92,[Dm,Dm,(43,(58,62,67)),(45,(57,61,64))],[(62,1),(None,.5),(65,.5),(64,1),(None,1),(62,.5),(61,.5),(62,1),(None,2)],clar,.12,lambda n:marimba(n-12),.11,sty='walk')
    elif name in('plan','plan2'):song(138 if name=='plan' else 150,[F,Dm,(43,(58,62,65)),(48,(58,64,67))],[(72,.5),(None,.5),(69,.5),(72,.5),(77,1),(None,1),(74,.5),(72,.5),(70,.5),(67,.5),(69,1),(None,1)],lambda n,d:marimba(n,.5),.17,pizz,.1,sty='march2',up=0 if name=='plan' else 2)
    elif name=='promise':
        song(66,[(50,(62,66,69)),(47,(62,66,71)),(43,(62,67,71)),(45,(61,64,69))],[(None,1),(78,1),(79,1),(81,1),(78,3),(None,1),(74,1),(76,1),(78,1),(76,3),(None,2)],lambda n,d:piano(n,d+1.6),.19,lambda n:piano(n-12,2.4),.08,bassf=False,sty='arp')
    elif name=='moment':
        song(66,[(50,(62,66,69)),(47,(62,66,71)),(43,(62,67,71)),(45,(61,64,69))],[(None,1),(78,1),(79,1),(81,1),(78,3),(None,1),(74,1),(76,1),(78,1),(76,3),(None,2)],lambda n,d:strings(n,d+.5),.13,lambda n:piano(n-12,2.4),.09,bassf=True,sty='arp')
        t=0;B=60/66;i=0
        while t<D:[a(t,strings(n-12,B*4.3),.05) for n in((62,66,69),(62,66,71),(62,67,71),(61,64,69))[i%4]];i+=1;t+=B*4
    elif name=='tense2':song(120,[Em,Em,C,(47,(59,63,66))],[(64,1),(None,.5),(64,.5),(67,1),(66,1),(64,1),(63,1),(None,2)],brass,.1,pizz,.12,sty='drive')
    elif name=='descent':
        t=0;i=0
        while t<D:
            for n in((33,45,52,59),(29,41,48,55),(31,43,50,57),(28,40,47,54))[i%4]:a(t,strings(n,5.4),.085)
            for j in range(3):a(t+.7+j*1.3,bell((76,83,79,88,74,81)[(i*3+j)%6],2.4),.05)
            t+=4.6;i+=1
    elif name=='awe':
        t=0;i=0
        while t<D:
            q=((38,50,57,62,66),(43,50,59,62,67),(47,54,59,62,66),(45,52,57,61,64))[i%4];g=min(1,.45+i*.25)
            for n in q:a(t,strings(n,3.6),.085*g)
            for j in range(8):a(t+j*.39,bell(q[1+j%4]+24+(12 if j>4 else 0),1.6),.035*g)
            t+=3.1;i+=1
    elif name=='chase2':song(156,[Em,C,G,(47,(59,63,66))],[(76,.5),(79,.5),(78,.5),(76,.5),(83,1),(81,.5),(79,.5),(78,1),(74,1),(71,1),(None,1)],clar,.13,pizz,.13,sty='drive')
    elif name=='finale2':song(116,[(50,(62,66,69)),(43,(62,67,71)),(45,(61,64,69)),(50,(62,66,69))],[(78,.5),(79,.5),(81,1),(78,1),(74,1),(76,.5),(78,.5),(79,1),(76,2),(None,1),(81,.5),(83,.5),(86,2)],flute,.11,uke,.11,sty='bossa')
    n=int(D*SR);b=b[:n+int(1.2*SR)];k=int(1.2*SR);b[-k:]*=np.linspace(1,0,k)**1.5
    return b
pizz_l=lambda n,d:pizz(n,.4)
