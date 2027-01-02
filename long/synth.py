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
# the ice cream van's tune (ours). The whole of episode 5 grows out of it: broken in the street, slow in the confessions, a full band at the end
def ad(*q):
    o=np.zeros(max(map(len,q)))
    for x in q:o[:len(x)]+=x
    return o
JM=[(67,1),(72,1),(76,1),(79,2),(76,1),(77,1),(74,1),(71,1),(72,2),(None,1),(69,1),(74,1),(77,1),(76,2),(72,1),(74,1),(71,1),(67,1),(72,2),(None,1)]
JC=[(48,(60,64,67)),(48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)),(50,(62,65,69)),(45,(60,64,69)),(43,(59,62,65)),(48,(60,64,67))]
def jing(B=.235):
    t=0
    for n,l in JM:
        if n:yield (t,bell(n+12+.18*np.sin(t*3),1.0));yield (t,.35*bell(n+24,.5))
        t+=l*B
# ---- episode 6: a bugle, a drum and a gate. DE = Day's End, the tune that means everybody go home
DE=[(67,1),(72,2),(67,.5),(72,.5),(76,3),(None,1),(79,1.5),(76,.5),(72,1),(67,1),(72,3),(None,1)]
def bug(n,d):x=tt(d);f=hz(n);v=2*np.pi*np.cumsum(f*(1+.0035*np.sin(2*np.pi*5.5*x)*np.minimum(1,x*2)))/SR;return env(np.tanh(1.1*sum(np.sin(k*v)/k**.85*np.minimum(1,x*(26/k)) for k in range(1,11))),.025,.09)*.42
def bugle(mel,B):return join(*[(t,bug(n,l*B*.94)) for t,n,l in(lambda o:[(sum(q[1] for q in o[:i])*B,o[i][0],o[i][1]) for i in range(len(o)) if o[i][0]])(mel)])
def tom(f=92,d=.5,w=.25):x=tt(d);return np.sin(2*np.pi*(f*x+.5*f*(1-np.exp(-x*34))/34*2))*np.exp(-x*9)+w*bp(nz(d),700,5200)*np.exp(-x*60)
def wood(f=300):x=tt(.28);return (np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.3*x))*np.exp(-x*24)+.3*bp(nz(.28),900,5000)*np.exp(-x*80)
DA=(0,.42,.84,1.05,1.47,1.68)
def creakg(d,f0,f1,seed=3):
    x=tt(d);r=np.random.default_rng(seed);w=np.interp(x,np.linspace(0,d,9),f0+(f1-f0)*np.linspace(0,1,9)+r.normal(0,14,9));p=np.cumsum(w)/SR;b=(np.sin(2*np.pi*p)>.72).astype(float)
    return nm(env(bp(b-b.mean(),500,3600)*(.55+.45*np.sin(2*np.pi*1.7*x+1)),.12,.2)+.35*env(np.sin(2*np.pi*np.cumsum(w*9.1)/SR)*np.exp(-((x-d*.55)/(d*.3))**2),.05,.1))
# ---- episode 7: the birthday tune (BT). Its first four notes are the town clock; it walks in minor while Hazel looks for Tuesday; it only gets its full band when the lights go on
BT=[(67,1),(72,1),(74,1),(76,1),(79,2),(76,1),(72,1),(77,1.5),(76,.5),(74,1),(71,1),(72,3),(None,1)]
BM=[(64,1),(69,1),(71,1),(72,1),(76,1.5),(75,.5),(72,1),(69,1),(74,1.5),(72,.5),(71,1),(68,1),(69,2),(None,2)]
def bong(n=48,d=3.2):x=tt(d);f=hz(n);return nm(sum(a*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,a,q in((1,.8,.9),(2,1,1.3),(2.4,.6,1.8),(3,.4,2.4),(4.2,.35,3.6),(5.4,.2,6))))
# ---- episode 9: the wedding tune, W9. It hurries in the plans, plays muffled under the ground, and only gets to finish at the end
W9=[(67,1),(72,1.5),(74,.5),(76,1),(74,1),(72,1),(69,2),(None,1),(69,1),(74,1.5),(76,.5),(77,1),(76,1),(74,1),(71,2),(None,1),(67,1),(76,1.5),(77,.5),(79,1),(77,1),(76,1),(81,2),(None,1),(79,1),(77,1),(76,.5),(74,.5),(72,1),(71,1),(72,3),(None,1)]
W9W=[(n,l if l!=1.5 else 1.5) for n,l in W9]
# ---- episode 8: one tune, L8. At full speed it is the broadcast's fanfare; at a walk it is lunch
L8=[(67,.5),(67,.5),(72,1),(76,1),(74,.5),(72,.5),(79,2),(77,1),(76,.5),(74,.5),(72,1),(69,1),(74,1.5),(None,.5),(67,.5),(67,.5),(72,1),(76,1),(74,.5),(72,.5),(81,2),(79,1),(76,.5),(72,.5),(74,1),(71,1),(72,1.5),(None,.5)]

# ---- episode 10: the music hall tune, M10. A brisk band for the show, a music box in Elsewhere, one finger on a piano for the laces, and the whole theatre at once when somebody finally says it
M10=[(67,.5),(69,.5),(72,1),(71,.5),(72,.5),(76,1.5),(74,.5),(72,1),(69,2),(None,1),(69,.5),(71,.5),(74,1),(73,.5),(74,.5),(77,1.5),(76,.5),(74,1),(71,2),(None,1),(67,.5),(69,.5),(72,1),(71,.5),(72,.5),(76,1),(79,1),(81,2),(79,1),(77,.5),(76,.5),(74,1),(71,1),(72,2),(None,1)]
H10=[(48,(60,64,67)),(48,(60,64,67)),(45,(60,64,69)),(50,(60,62,66)),(43,(59,62,65)),(43,(59,62,65)),(48,(60,64,67)),(43,(59,62,65))]
HU=[(67,.75),(67,.25),(72,1.5),(76,.5),(79,1),(77,.75),(76,.25),(74,1),(69,1.5),(None,.5),(69,.75),(69,.25),(74,1.5),(77,.5),(81,1),(79,.75),(77,.25),(76,1),(74,1.5),(None,.5),(67,.75),(67,.25),(76,1.5),(79,.5),(84,1),(83,.75),(81,.25),(79,1),(77,1),(76,1),(74,1),(76,.5),(77,.5),(79,1),(71,1),(72,3),(None,1)]
H11=[(48,(60,64,67)),(50,(62,65,69)),(50,(60,65,69)),(43,(59,62,65)),(48,(60,64,67)),(41,(60,65,69)),(43,(59,62,65)),(48,(60,64,67))]
def organ11(n,d):x=tt(d);f=hz(n);v=1+.004*np.sin(2*np.pi*6*x);p=2*np.pi*np.cumsum(f*v)/SR;return env(sum(a*np.sin(k*p) for k,a in((.5,.5),(1,1),(2,.7),(3,.35),(4,.4),(6,.2),(8,.15))),.03,.12)*.4
def quackg(f=310,d=.2):x=tt(d);v=2*np.pi*np.cumsum(f*(1+.35*np.exp(-x*30)-.25*x/d))/SR;return env(bp(np.sign(np.sin(v))*(.6+.4*np.sin(2*np.pi*46*x)),700,2900),.01,.06)
def coog(d=.75):x=tt(d);f=np.interp(x,(0,.12,.3,.5,.75),(430,540,500,560,470));return env(np.sin(2*np.pi*np.cumsum(f)/SR)*(.65+.35*np.sin(2*np.pi*27*x)),.06,.2)
def claps(d,n,seed=5):
    r=np.random.default_rng(seed);o=np.zeros(int((d+.1)*SR))
    for i in range(n):
        s=bp(r.normal(size=int(.05*SR)),700+900*r.random(),2600+2400*r.random())*np.exp(-tt(.05)*95)*(.3+.7*r.random());k=int(r.random()**.9*d*SR);o[k:k+len(s)]+=s[:len(o)-k]
    return o
def beesg(d=1.6):x=tt(d);return nm(env(sum(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*(3+k)*x+k)))/SR))*(.5+.5*np.sin(2*np.pi*(.7+.3*k)*x+k)) for k,f in enumerate((176,189,204,231))),.2,.5))
def boog(d=1.9):
    o=np.zeros(int((d+.2)*SR));r=np.random.default_rng(11)
    for i in range(16):
        f0=95+r.random()*150;x=tt(d-.4*r.random());f=f0*np.interp(x,(0,.15,d),(1.12,1.0,.8));v=2*np.pi*np.cumsum(f)/SR;s=sum(np.sin(k*v)/k*np.exp(-((k*f0-420)/420)**2) for k in range(1,9));s=env(s,.08,.6);j=int(r.random()*.18*SR);o[j:j+len(s)]+=s[:len(o)-j]
    return nm(lp(o,1500))
# ---- episode 12: one fairground waltz, F12. The grey town only has it as a stiff little march, with a beat missing; it gets its third beat back when the lights come on
F12=[(67,1),(72,1),(76,1),(79,2),(76,1),(77,1),(76,1),(74,1),(72,3),(69,1),(74,1),(77,1),(81,2),(77,1),(79,1),(77,1),(76,1),(74,3),(76,1),(79,1),(84,1),(83,2),(81,1),(79,1),(77,1),(76,1),(74,2),(71,1),(72,1),(74,1),(76,1),(79,2),(71,1),(72,3),(None,3)]
W12=[(48,(60,64,67)),(48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)),(50,(62,65,69)),(50,(62,65,69)),(48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)),(45,(60,64,69)),(41,(60,65,69)),(43,(59,62,65)),(48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)),(48,(60,64,67))]
S12=[(67,.5),(72,.5),(76,.5),(None,.5),(79,1),(76,.5),(None,.5),(77,.5),(76,.5),(74,.5),(None,.5),(72,1),(None,1),(69,.5),(74,.5),(77,.5),(None,.5),(81,1),(77,.5),(None,.5),(79,.5),(77,.5),(76,.5),(None,.5),(74,1),(None,1)]
H12=[(48,(60,64,67)),(43,(59,62,65)),(50,(62,65,69)),(43,(59,62,65))]
# ---- episode 13: two tunes over the same chords. G13 is Gusta's (a brisk clarinet in the house, a music box in the globe, the whole sky when she gets out); U13 is Hugh's (a slide guitar in a hammock). On the last day they argue, and that is the nice weather
G13=[(74,.5),(79,.5),(83,1),(81,.5),(79,.5),(86,1),(83,2),(None,1),(79,.5),(81,.5),(84,1),(79,.5),(76,.5),(84,1),(83,.5),(81,.5),(81,2),(None,2),(74,.5),(79,.5),(83,1),(86,1),(88,1),(86,1),(83,1),(79,1),(None,1),(81,.5),(83,.5),(84,1),(78,1),(81,1),(79,3),(None,1)]
U13=[(None,1),(71,.5),(74,.5),(79,2),(78,1.5),(74,.5),(71,2),(None,1),(72,.5),(76,.5),(79,2),(78,3),(None,1),(None,1),(74,.5),(79,.5),(83,2),(82,.5),(83,.5),(79,1),(76,2),(None,1),(72,.5),(76,.5),(74,1),(69,1),(71,3),(None,1)]
H13=[(43,(59,62,67)),(43,(59,62,67)),(48,(60,64,67)),(50,(57,62,66)),(43,(59,62,67)),(40,(59,64,67)),(45,(60,64,69)),(43,(59,62,67))]
def slide13(n,d):x=tt(d+.5);p=n-1.1*np.exp(-x*13)+.16*np.sin(2*np.pi*4.6*x)*np.minimum(1,x*1.6);v=2*np.pi*np.cumsum(440*2**((p-69)/12))/SR;return env(sum(np.sin(k*v)*np.exp(-x*(.7+k*.55))/k**1.1 for k in range(1,7)),.02,.25)*.6
def celesta13(n,d=1.2):x=tt(max(.9,d));f=hz(n);return (np.sin(2*np.pi*f*x)*np.exp(-x*4.5)+.3*np.sin(2*np.pi*f*4*x)*np.exp(-x*13))*np.minimum(1,x*500)
def storm13(d,a=1,seed=4):
    x=tt(d);r=np.random.default_rng(seed);q=np.interp(x,np.linspace(0,d,7),r.uniform(.45,1,7));return nm(env(bp(r.normal(size=len(x)),180,1500)*q+.5*lp(r.normal(size=len(x)),120),.25,.6))*a
# ---- episode 14: one tune for a whole train, N14. Every coach has only its own part of it (a growl, two notes for the cows, a tuba, a band that leans); when Fern conducts, the parts come in one after the other (d14_0 .. d14_5). T0 = when a cue starts, so that they stay in time
T0=[0.0]
N14=[(72,.5),(72,.5),(77,1),(79,.5),(81,.5),(77,1),(81,.5),(79,.5),(77,1),(74,2),(74,.5),(74,.5),(77,1),(79,.5),(81,.5),(82,1),(81,.5),(79,.5),(76,1),(72,2),(72,.5),(72,.5),(77,1),(79,.5),(81,.5),(84,1),(85,1),(81,1),(79,.5),(76,.5),(73,1),(77,1),(74,1),(81,1),(77,1),(79,1),(76,1),(77,1.5),(None,.5)]
H14=[(41,(57,60,65)),(38,(57,62,65)),(46,(58,62,65)),(48,(58,60,64)),(41,(57,60,65)),(45,(57,61,64)),(38,(57,62,65)),(48,(58,60,64))]
M14=[(62,.5),(62,.5),(65,1),(64,.5),(62,.5),(61,1),(62,.5),(65,.5),(69,1),(65,2),(67,.5),(67,.5),(70,1),(69,.5),(67,.5),(65,1),(64,1),(61,1),(62,2)]
K14=[(38,(57,62,65)),(38,(57,62,65)),(43,(58,62,67)),(45,(57,61,64))]
def tuba14(n,d):x=tt(d);f=hz(n);v=2*np.pi*f*x;return env(np.sin(v)+.5*np.sin(2*v)*np.exp(-x*3)+.25*np.sin(3*v)*np.exp(-x*5)+.1*np.sin(4*v),.025,.07)*.7
def kazoo14(n,d):x=tt(d);f=hz(n);v=2*np.pi*np.cumsum(f*(1+.008*np.sin(2*np.pi*6*x)))/SR;return env(bp(np.tanh(3*np.sin(v)+.6*np.sin(2*v)),350,4200),.03,.06)*.45
def whist14(fs,d,g=1):
    x=tt(d);p=1+.012*np.exp(-x*14)-.02*np.maximum(0,(x-d+.18)/.18)
    return nm(env(sum(np.sin(2*np.pi*np.cumsum(f*p)/SR)+.3*np.sin(4*np.pi*np.cumsum(f*p)/SR) for f in fs)+.5*bp(nz(d),900,5200),.035,.16))*g
def chuff14(d,r0,r1,g=1):
    o=np.zeros(int((d+.5)*SR));t=0;i=0
    while t<d:
        s=bp(nz(.3),180,2400)*np.exp(-tt(.3)*(15 if i%4 else 11))+.7*lp(nz(.3),200)*np.exp(-tt(.3)*13);j=int(t*SR);o[j:j+len(s)]+=s*(1 if i%4==0 else .65);t+=r0+(r1-r0)*t/d;i+=1
    return nm(o)*g
def brake14(d,f=2100,g=1):x=tt(d);w=1+.02*np.sin(2*np.pi*7*x)-.16*x/d;return nm(env(sum(np.sin(2*np.pi*np.cumsum(f*k*w)/SR+k)*a for k,a in((1,1),(1.507,.6),(2.02,.35),(2.71,.2)))*(.55+.45*bp(nz(d),20,90)*2)+.55*bp(nz(d),1400,6000),.12,.5))*g
FX={
 # episode 14
 'toot14':lambda:ad(whist14((392,494,587),.34),join((.44,whist14((392,494,587),.7))))*.3,'tootbig14':lambda:ad(whist14((392,494,587,784),.4),join((.5,whist14((392,494,587,784),1.5))))*.5,
 'chuff14':lambda:chuff14(2.2,.2,.11)*.5,'chuffslow14':lambda:chuff14(2.2,.42,.85)*.5,
 'curl14':lambda:nm(join((0,env(sw(900,240,.16),.005,.05)),(.13,sw(190,70,.25)*np.exp(-tt(.25)*16)),(.14,.5*bp(nz(.1),700,3000)*np.exp(-tt(.1)*45))))*.5,
 'peep14':lambda:nm(env(np.sin(2*np.pi*np.cumsum(2500+140*np.sign(np.sin(2*np.pi*34*tt(.5))))/SR)+.2*bp(nz(.5),2000,7000),.01,.08))*.26,
 'peep14s':lambda:nm(env(np.sin(2*np.pi*np.cumsum(np.interp(tt(.6),(0,.15,.6),(2100,2450,1500))+60*np.sign(np.sin(2*np.pi*22*tt(.6))))/SR)*np.linspace(1,.2,int(.6*SR)),.03,.2))*.16,
 'punch14':lambda:nm(join((0,wood(700)),(.05,sw(260,90,.18)*np.exp(-tt(.18)*22)),(.055,.8*bp(nz(.07),1500,7000)*np.exp(-tt(.07)*60)),(.3,.3*bell(96,.5))))*.55,'punch14s':lambda:FX['punch14']()*.22,
 'whoomph14':lambda:nm(join((0,lp(nz(1.1),420)*np.exp(-((tt(1.1)-.16)/.2)**2)*1.2),(.05,sw(60,120,.7)*np.exp(-tt(.7)*5)),(.1,.5*bp(nz(1.0),300,2200)*np.exp(-tt(1.0)*4))))*.75,
 'powerdown14':lambda:nm(chuff14(1.3,.16,.42)*np.linspace(1,.1,int(1.8*SR))+.35*env(sw(300,70,1.8),.05,.3))*.4,
 'moo14':lambda:nm(env(lp(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(tt(1.1),(0,.18,.8,1.1),(135,178,160,118)))/SR))*(1+.1*np.sin(2*np.pi*23*tt(1.1))),900),.1,.25))*.34,
 'creakrope14':lambda:creakg(.7,150,260,8)*.2,'brake14':lambda:brake14(1.2)*.17,'brakebig14':lambda:ad(brake14(2.1,1750),.6*lp(nz(2.1),300)*np.exp(-tt(2.1)*.8))*.24,
 'bingbong14':lambda:nm(join((0,bell(79,1.2)),(.38,bell(75,1.5))))*.34,'click14':lambda:nm(join((0,wood(900)),(.06,.5*wood(600))))*.3,
 'rollball14':lambda:nm(join((0,sw(160,60,.2)*np.exp(-tt(.2)*14)),(.05,env(lp(nz(2.1),520)*(.55+.45*np.sin(2*np.pi*(5+2.5*tt(2.1))*tt(2.1))),.05,.7)),*[(t,.9*wood(190)) for t in(.35,1.55,2.0)]))*.5,
 'spoon14':lambda:nm(join(*[(t*.4,ad(bell(n+12,.5),.5*clave())) for t,n in((0,72),(.5,72),(1,77),(2,79),(2.5,81),(3,77),(4,81),(4.5,79),(5,77))]))*.42,
 'tink14':lambda:nm(ad(bell(100,1.3),.4*bell(107,.9)))*.3,'bongs14':lambda:nm(join((0,bell(84,1.2)),(.3,bell(84,1.6))))*.25,
 # episode 13
 'hic13':lambda:nm(join((0,env(np.sin(2*np.pi*np.cumsum(np.interp(tt(.13),(0,.05,.13),(430,1050,700)))/SR),.006,.03)),(.0,.25*bp(nz(.1),1500,5000)*np.exp(-tt(.1)*40))))*.45,
 'snore13':lambda:nm(ad(env(bp(nz(2.2),150,900)*np.interp(tt(2.2),(0,.9,1.0,2.2),(.1,1,.12,.75)),.1,.3),.5*env(np.sin(2*np.pi*np.cumsum(np.interp(tt(2.2),(0,.9,1.1,2.2),(240,420,700,330)))/SR)*np.interp(tt(2.2),(0,.9,1.0,2.2),(.05,.5,1,.15)),.1,.3)))*.42,
 'thunder13':lambda:nm(join((0,bp(nz(.45),250,6000)*np.exp(-tt(.45)*13)),(.04,lp(nz(2.6),190)*np.exp(-tt(2.6)*1.5)*(1+.7*np.sin(2*np.pi*2.7*tt(2.6))))))*1.0,
 'thunder13s':lambda:nm(join((0,.5*bp(nz(.16),900,6000)*np.exp(-tt(.16)*30)),(.02,bp(nz(.7),170,500)*np.exp(-tt(.7)*6))))*.4,
 # episode 12
 'brush12':lambda:nm(env(bp(nz(.42),900,4200)*(.5+.5*np.sin(2*np.pi*5*tt(.42))),.08,.15))*.2,
 'bong12':lambda:nm(join((0,.8*bp(nz(.05),1200,6000)*np.exp(-tt(.05)*70)),(.0,bell(84,1.0)),(.0,.6*bell(91,.8))))*.4,
 # episode 11
 'bees11':lambda:beesg()*.16,'boo11':lambda:boog()*.62,'thunder11':lambda:nm(join((0,bp(nz(.5),200,5000)*np.exp(-tt(.5)*12)),(.05,lp(nz(2.8),150)*np.exp(-tt(2.8)*1.6)*(1+.6*np.sin(2*np.pi*2.3*tt(2.8))))))*.7,
 'ratchet11':lambda:nm(join(*[(i*.11,wood(520+40*(i%2))) for i in range(11)]))*.34,
 # episode 10
 'poof10':lambda:nm(join((0,.9*sw(150,46,.35)*np.exp(-tt(.35)*11)),(0,.8*bp(nz(.9),500,6000)*np.exp(-tt(.9)*6)*np.minimum(1,tt(.9)*80)),*[(.05+.055*i,.42*bell(n,1.0)) for i,n in enumerate((84,88,91,96,100,103))]))*.5,
 'quack10':lambda:nm(join((0,quackg(330,.17)),(.24,quackg(300,.2))))*.34,'coo10':lambda:nm(join((0,.7*coog(.45)),(.42,coog(.8))))*.16,
 'flap10':lambda:nm(env(sum(bp(nz(1.7),500+200*k,2600+500*k)*np.maximum(0,np.sin(2*np.pi*(8.5+1.7*k)*tt(1.7)+k))**2 for k in range(5)),.05,.7))*.4,
 'fluff10':lambda:nm(env(lp(nz(.6),900)*np.exp(-tt(.6)*7),.015,.2))*.5,'cough10':lambda:nm(join((0,env(bp(nz(.13),350,2400),.008,.08)),(.24,.8*env(bp(nz(.17),300,2100),.008,.1))))*.3,
 'clap10':lambda:nm(env(claps(2.3,520),.12,.9))*.5,'clap10s':lambda:nm(claps(2.4,26,9))*.2,
 'squawk10':lambda:nm(join((0,env(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(tt(.32),(0,.1,.32),(700,1250,800))*(1+.04*np.sin(2*np.pi*55*tt(.32))))/SR)),.01,.08)),(.4,.7*env(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(tt(.22),(0,.08,.22),(800,1100,900)))/SR)),.01,.06))))*.14,
 'yap10':lambda:nm(join(*[(i*.17,env(np.sin(2*np.pi*np.cumsum(np.interp(tt(.11),(0,.03,.11),(700,1300,760)))/SR)+.4*np.sin(4*np.pi*np.cumsum(np.interp(tt(.11),(0,.03,.11),(700,1300,760)))/SR),.006,.05)) for i in range(2)]))*.26,
 'saw10':lambda:nm(join(*[(i*.29,env(bp(nz(.24),900+300*(i%2),4200)*(.5+.5*np.sign(np.sin(2*np.pi*48*tt(.24)))),.03,.06)) for i in range(2)]))*.2,
 'slurp10':lambda:nm(join((0,.7*env(bp(nz(.42),400,3000)*np.linspace(.2,1,int(.42*SR)),.05,.03)),(0,.6*sw(180,1100,.42)*np.linspace(.1,1,int(.42*SR))),(.42,np.sin(2*np.pi*(620*tt(.12)-1500*tt(.12)**2))*np.exp(-tt(.12)*30))))*.5,
 'cards10':lambda:nm(join(*[(i*.028+.01*(i%3),bp(nz(.03),1800,7500)*np.exp(-tt(.03)*130)*(.5+.5*((i*7)%5)/4)) for i in range(24)]))*.3,
 'coin10':lambda:nm(join((0,bell(100,.9)),(.09,.5*bell(103,.8))))*.2,'coindrop10':lambda:nm(join(*[(t,g*(bell(101,.5)+.6*bell(106,.5))) for t,g in((0,1),(.22,.7),(.37,.5),(.47,.4),(.55,.32),(.61,.26),(.66,.22),(.7,.18),(.735,.15),(.765,.12))]))*.3,
 'splat10':lambda:nm(join((0,env(lp(nz(.22),700)*np.exp(-tt(.22)*16),.004,.05)),(0,.6*sw(240,70,.16)*np.exp(-tt(.16)*14))))*.6,
 'laugh10':lambda:nm(ad(crowd(1.5,1.5,18)*np.concatenate([np.minimum(1,tt(1.5)*8)*(.55+.45*np.sin(2*np.pi*5.2*tt(1.5)))]),.35*env(claps(1.4,60),.1,.4)))*.42,
 # episode 8
 'chain9':lambda:nm(join((0,sum(np.sin(2*np.pi*f*tt(.35))*np.exp(-tt(.35)*18) for f in(820,1390,2210))),(.1,.6*sum(np.sin(2*np.pi*f*tt(.3))*np.exp(-tt(.3)*22) for f in(700,1190,1910))),(.05,.8*sw(300,90,.25)*np.exp(-tt(.25)*16))))*.6,
 'bigsplash9':lambda:nm(join((0,sw(120,36,.6)*np.exp(-tt(.6)*7)),(0,bp(nz(1.6),300,5200)*np.exp(-tt(1.6)*3.2)*np.minimum(1,tt(1.6)*60))))*1.0,
 'bong9':lambda:nm(ad(bong(60,2.6),.5*bell(84,2.0)))*.36,'fuse9':lambda:nm(env(hp(nz(1.6),3200)*(.55+.45*np.abs(np.sin(2*np.pi*13*tt(1.6))*np.sin(2*np.pi*5.3*tt(1.6)))),.08,.2))*.26,
 'burner9':lambda:nm(env(bp(nz(1.1),200,2400)*(1+.3*np.sin(2*np.pi*19*tt(1.1))),.06,.5))*.4,'cart9':lambda:nm(join(*[(i*.11,wood(180+30*(i%3))) for i in range(20)],(0,.35*lp(nz(2.2),300))))*.4,
 'dig9':lambda:nm(join(*[(i*.21,bp(nz(.16),400,2600)*np.exp(-tt(.16)*22)) for i in range(16)]))*.24,'gulp9':lambda:nm(join((0,sw(210,60,.4)*np.exp(-tt(.4)*7)),(.1,.6*lp(nz(.5),260)*np.exp(-tt(.5)*8))))*.95,
 'muff9':lambda:nm(lp(join(*[(t,clar(n,.24)) for t,n in((0,60),(.25,64),(.5,67),(.75,72))]),620))*.3,
 'airhorn8':lambda:nm(env(np.tanh(2*sum(np.sin(2*np.pi*f*tt(.75)*(1+.004*np.sin(2*np.pi*6*tt(.75)))) for f in(466,587,698))),.02,.12))*.17,
 'projector8':lambda:nm(join(*[(i*.085,bp(nz(.03),1800,6000)*np.exp(-tt(.03)*120)*(.6+.4*(i%2))) for i in range(22)]))*.12,
 'clockspin8':lambda:nm(join(*[(.05+i*.075,(.5+.5*(i%2))*np.sin(2*np.pi*(1500+300*(i%2))*tt(.04))*np.exp(-tt(.04)*110)) for i in range(28)],(2.25,.7*bell(84,1.0))))*.3,
 'zoom8':lambda:nm(env(bp(nz(.75),300,3800)*np.exp(-((tt(.75)-.26)/.13)**2)+.5*np.sin(2*np.pi*np.cumsum(np.interp(tt(.75),(0,.22,.34,.75),(520,480,300,250)))/SR)*np.exp(-((tt(.75)-.27)/.16)**2),.01,.1))*.62,
 'whistle8':lambda:nm(env(np.sin(2*np.pi*np.cumsum(2350+120*np.sign(np.sin(2*np.pi*31*tt(.42))))/SR)+.18*hp(nz(.42),2500),.012,.06))*.13,
 'whistle8big':lambda:nm(env(np.sin(2*np.pi*np.cumsum(2450+150*np.sign(np.sin(2*np.pi*33*tt(1.05))))/SR)+.2*hp(nz(1.05),2500),.012,.12))*.2,
 'antsteps8':lambda:nm(join(*[(i*.095,wood(620+160*(i%3))*.7) for i in range(20)]))*.09,
 'aah8':lambda:nm(env(sum(bp(np.sign(np.sin(2*np.pi*f*tt(1.5)*(1+.006*np.sin(2*np.pi*5*tt(1.5))))),600,1500) for f in(262,330,392,523)),.35,.6))*.12,
 'paperloud8':lambda:nm(join(*[(a,bp(nz(.3),1500,9000)*(.2+.8*np.abs(np.sin(2*np.pi*(11+3*i)*tt(.3))))*np.hanning(int(.3*SR))) for i,a in enumerate((0,.24,.55,.8,1.15))]))*.55,
 'squeak8':lambda:nm(env(np.sin(2*np.pi*np.cumsum(np.interp(tt(.34),(0,.08,.2,.34),(700,1350,980,1500))*(1+.05*np.sin(2*np.pi*37*tt(.34))))/SR)*(.5+.5*(np.sin(2*np.pi*23*tt(.34))>-.3)),.01,.06))*.12,
 'feedback8':lambda:nm(env(np.sin(2*np.pi*np.cumsum(1750+260*tt(.9))/SR)+.4*np.sin(2*np.pi*np.cumsum(2600+260*tt(.9))/SR),.12,.18))*.09,
 'noo8':lambda:nm(env(sum(bp(np.sign(np.sin(2*np.pi*np.cumsum(f*np.interp(tt(1.5),(0,.2,1.5),(1.05,1.0,.72)))/SR)),320,900) for f in(131,165,196,220,262,311,392)),.05,.5))*.5,
 'boing8':lambda:nm(np.sin(2*np.pi*np.cumsum(240+130*np.sin(2*np.pi*9*tt(.7))*np.exp(-tt(.7)*3))/SR)*np.exp(-tt(.7)*4))*.32,
 'bong':lambda:nm(join(*[(i*.36,.5*bell(n,1.3)) for i,n in enumerate((67,72,74,76))],(1.5,bong())))*.34,
 'raspberry':lambda:nm(env(np.tanh(4*np.sin(2*np.pi*np.cumsum(np.linspace(150,62,int(1.35*SR))*(1+.25*np.sin(2*np.pi*21*tt(1.35))))/SR))*(.6+.4*np.sin(2*np.pi*27*tt(1.35))),.03,.25))*.26,
 'pianobump':lambda:nm(sum(piano(n,1.8) for n in(48,49,52,54,59,61)))*.4,
 'trumpetlet':lambda:nm(env(np.tanh(2.4*np.sin(2*np.pi*np.cumsum(np.interp(tt(.7),(0,.12,.45,.7),(420,760,820,560))*(1+.03*np.sin(2*np.pi*30*tt(.7))))/SR)),.03,.15))*.16,
 'buglecharge':lambda:nm(bugle([(67,.5),(67,.25),(67,.25),(72,.5),(72,.25),(72,.25),(76,.5),(72,.25),(76,.25),(79,2)],.36))*.42,
 'bugleend':lambda:nm(bugle(DE,.45))*.4,'drumroll6':lambda:nm(join(*[(i*.062,(.35+.65*i/24)*(tom(150,.2,.5))) for i in range(25)],(1.6,tom(80,.6))))*.5,
 'drumanswer':lambda:nm(join(*[(t,(1 if i in(0,1,2,4) else .7)*tom(96 if i!=5 else 78,.55)) for i,t in enumerate(DA)]))*.55,
 'tapwrong':lambda:nm(join(*[(t,wood(300-20*i)) for i,t in enumerate((.05,.32,.75,1.0))]))*.4,
 'stampede':lambda:nm(sum(join(*[(R.random()*3.6,(.3+.7*R.random())*(np.sin(2*np.pi*(60+30*R.random())*tt(.16))*np.exp(-tt(.16)*26)+.35*bp(nz(.16),300,1800)*np.exp(-tt(.16)*40))) for _ in range(120)],(3.75,np.zeros(100))) for _ in range(1)))*.55,
 'potclang':lambda:nm(sum(np.sin(2*np.pi*f*tt(.8)+f)*np.exp(-tt(.8)*q) for f,q in((640,8),(1130,10),(1790,13),(2610,17))))*.24,
 'shush':lambda:env(bp(nz(.75),2600,8200),.06,.3)*.2,
 'gatecreak':lambda:creakg(1.5,95,150)*.26,'gatecreakslow':lambda:creakg(1.75,150,88,5)*.3,'gatecreakbig':lambda:creakg(2.0,78,190,8)*.42,
 'gateclick':lambda:nm(join((0,.6*sw(900,500,.03)*np.exp(-tt(.03)*60)),(.07,sw(520,210,.13)*np.exp(-tt(.13)*30)+.5*bp(nz(.13),1500,6500)*np.exp(-tt(.13)*70))))*.5,
 'slideup':lambda:nm(env(sw(1250,320,1.25),.04,.1))*.12,'tinyjingle':lambda:nm(join(*[(i*.09,bell(n,.7)) for i,n in enumerate((84,88,91,96,91,96,100))]))*.13,
 'chirp':lambda:nm(join(*[(i*.075,np.sin(2*np.pi*4300*tt(.05))*np.hanning(len(tt(.05)))*(.6+.4*(i%2))) for i in range(5)]))*.13,
 'chop':lambda:nm(join(*[(i*.13,wood(420+30*(i%3))) for i in range(6)]))*.22,'plop':lambda:nm(sw(260,620,.11)*np.exp(-tt(.11)*18)+.25*bp(nz(.11),500,2500)*np.exp(-tt(.11)*50))*.32,
 'stream':lambda:nm(bp(nz(4),500,3400)*(.6+.25*np.sin(2*np.pi*.9*tt(4))+.15*np.sin(2*np.pi*2.3*tt(4))))*.075,
 'owls':lambda:nm(join(*[(t,env(np.sin(2*np.pi*np.cumsum(390+18*np.sin(2*np.pi*3*tt(d)))/SR),.05,.12)) for t,d in((0,.3),(.42,.16),(.62,.5))]))*.13,
 'giggle6':lambda:np.zeros(100),'kettle6':lambda:nm(env(sw(500,2300,2.3)*(1+.4*np.sin(2*np.pi*24*tt(2.3)))+.5*hp(nz(2.3),2500)[:len(tt(2.3))],1.6,.05))*.2,
 'pluck6':lambda:nm(pizz(88,.3)+.5*sw(700,1500,.3))*.3,'bikebell':lambda:nm(join((0,bell(96,.7)),(.11,bell(96,.7)),(.34,bell(96,.9)),(.45,bell(96,.9))))*.2,
 'inhale6':lambda:env(bp(nz(1.2),900,3800)*np.linspace(.2,1,int(1.2*SR)),.5,.12)*.2,'slowwhoosh':lambda:nm(env(lp(nz(2.4),700)*(1+np.sin(2*np.pi*.6*tt(2.4))),.8,.7))*.4,
 'honk6':lambda:nm(env(np.tanh(3*np.sin(2*np.pi*np.cumsum(np.linspace(330,240,int(.28*SR)))/SR)),.02,.1))*.14,
 'clatter6':lambda:nm(join(*[(R.random()*.8,(.4+.6*R.random())*wood(260+260*R.random())) for _ in range(26)]))*.42,
 'baa6':lambda:nm(env(np.tanh(2*np.sin(2*np.pi*np.cumsum(300+26*np.sign(np.sin(2*np.pi*9*tt(.75))))/SR))*(.6+.4*np.sin(2*np.pi*9*tt(.75))),.05,.2))*.17,
 'crickets6':lambda:np.tile(FX['chirp'](),3)*.4,
 # episode 5
 'clunk':lambda:nm(sw(420,180,.12)*np.exp(-tt(.12)*34)+.6*bp(nz(.12),900,4200)*np.exp(-tt(.12)*60))*.45,'zip':lambda:nm(sw(420,1500,1.3)*np.hanning(int(1.3*SR))*.3+bp(nz(1.3),1500,5200)*np.hanning(int(1.3*SR)))*.2,
 'boom':lambda:nm(sw(110,26,1.4)*np.exp(-tt(1.4)*3.4)+.8*lp(nz(1.4),900)*np.exp(-tt(1.4)*4.5))*1.0,'crunch':lambda:nm(join(*[(a,bp(nz(.09),1400,6500)*np.exp(-tt(.09)*38)) for a in(0,.07,.16,.34,.43)]))*.32,
 'ringing':lambda:nm(env((np.sin(2*np.pi*440*tt(1.0))+np.sin(2*np.pi*480*tt(1.0)))*(.6+.4*np.sin(2*np.pi*20*tt(1.0))),.02,.05))*.13,
 'siren':lambda:nm(env(np.sin(2*np.pi*np.cumsum(np.where((tt(3.2)*1.25)%1<.5,587,440))/SR)+.25*np.sin(6*np.pi*np.cumsum(np.where((tt(3.2)*1.25)%1<.5,587,440))/SR),.05,.2))*.1,
 'jingle':lambda:nm(join(*jing()))*.3,
 # episode 4
 'rocket':lambda:nm(env(lp(nz(5),420)*(1+.35*np.sin(2*np.pi*11*tt(5)))+.25*bp(nz(5),500,2600),.25,.5))*.62,'hum':lambda:nm(env(np.sin(2*np.pi*98*tt(6))+.5*np.sin(2*np.pi*147*tt(6)+.6*np.sin(2*np.pi*.4*tt(6)))+.12*lp(nz(6),500),.3,.5))*.05,
 'radio':lambda:nm(join((0,np.sin(2*np.pi*2400*tt(.1))*np.hanning(int(.1*SR))*.7),(.09,bp(nz(.2),1200,3600)*np.exp(-tt(.2)*16)*.5)))*.1,'static':lambda:nm(env(bp(nz(2.6),900,4200)*(.5+.5*np.abs(np.sin(2*np.pi*3.1*tt(2.6))*np.sin(2*np.pi*7.7*tt(2.6)))),.05,.5))*.13,
 'boop':lambda:nm(join((0,np.sin(2*np.pi*740*tt(.16))*np.hanning(int(.16*SR))),(.17,np.sin(2*np.pi*620*tt(.2))*np.hanning(int(.2*SR)))))*.26,'bang':lambda:nm(sw(120,28,1.1)*np.exp(-tt(1.1)*4.5)+.7*bp(nz(1.1),200,3200)*np.exp(-tt(1.1)*13)+.25*np.sin(2*np.pi*233*tt(1.1))*np.exp(-tt(1.1)*6))*1.25,
 'buzz':lambda:nm(env(np.sign(np.sin(2*np.pi*116*tt(.7)))+.5*np.sign(np.sin(2*np.pi*174*tt(.7))),.01,.08))*.17,'fluoro':lambda:nm(env(np.sin(2*np.pi*120*tt(5))+.4*np.sin(2*np.pi*240*tt(5))+.1*bp(nz(5),1800,3200),.2,.4))*.03,
 'heart':lambda:nm(join((0,sw(80,42,.2)*np.exp(-tt(.2)*16)),(.24,.75*sw(72,38,.24)*np.exp(-tt(.24)*15))))*.85,'stepone':lambda:nm(sw(150,60,.35)*np.exp(-tt(.35)*15)+.5*bp(nz(.35),300,2200)*np.exp(-tt(.35)*42))*.8,
 'powerdown':lambda:nm(sw(760,55,1.7)*np.minimum(1,(1.7-tt(1.7))*1.4)+.3*sw(1520,110,1.7)*np.minimum(1,(1.7-tt(1.7))*1.2))*.24,'snort':lambda:nm(bp(nz(.4),300,1600)*np.hanning(int(.4*SR))*(1+.8*np.sin(2*np.pi*32*tt(.4))))*.28,
 'snorer':lambda:nm(bp(np.concatenate([np.sign(np.sin(2*np.pi*(52+7*np.sin(2*np.pi*1.1*tt(.85)))*tt(.85)))*np.hanning(int(.85*SR)),np.zeros(int(.14*SR)),.35*flute(74,.6)]),380,2600))*.3,
 'deepspace':lambda:nm(env(lp(nz(6),120)+.25*np.sin(2*np.pi*55*tt(6)+2*np.sin(2*np.pi*.13*tt(6))),.8,.9))*.16,
 # episode 3
 'ping':lambda:nm(join((0,bell(93,.5)),(.12,bell(98,.9))))*.42,'tap':lambda:sw(900,500,.05)*np.exp(-tt(.05)*60)*.3,
 'deflate':lambda:nm(sw(520,120,1.6)*(1+.5*np.sin(2*np.pi*18*tt(1.6)))*np.hanning(int(1.6*SR))+.3*bp(nz(1.6),600,2400)*np.hanning(int(1.6*SR)))*.28,'inflate':lambda:nm(sw(220,900,.35)*np.hanning(int(.35*SR)))*.4,
 'fanlow':lambda:nm(join(*[(a,brass(n,d)) for a,n,d in((0,55,.18),(.22,60,.18),(.44,64,.7))]))*.32,'hiss':lambda:nm(env(hp(nz(1.8),2500),.1,1))*.18,'pour':lambda:nm(env(bp(nz(.9),500,2600)*(1+.5*np.sin(2*np.pi*14*tt(.9))),.1,.3))*.25,
 'slurp':lambda:nm(bp(nz(.55),700,3600)*(.4+.6*(np.sin(2*np.pi*(26*tt(.55)+14*tt(.55)**2))>0))*np.linspace(.3,1,int(.55*SR))*np.minimum(1,(.55-tt(.55))*22))*.3,'gulp':lambda:nm(sw(300,130,.16)*np.exp(-tt(.16)*12))*.4,
 'honk':lambda:nm(env(np.sign(np.sin(2*np.pi*392*tt(.28)))+np.sign(np.sin(2*np.pi*494*tt(.28))),.01,.06))*.13,'skid':lambda:nm(env(bp(np.sign(np.sin(2*np.pi*np.cumsum(900+180*np.sin(2*np.pi*7*tt(.7)))/SR))+.6*nz(.7),700,3200),.03,.3))*.2,
 'engine':lambda:nm(env(lp(np.sign(np.sin(2*np.pi*np.cumsum(38+2.5*np.sin(2*np.pi*1.7*tt(5)))/SR))*(.6+.4*np.sin(2*np.pi*9.5*tt(5))),240),.12,.3))*.15,'wind':lambda:nm(env(bp(nz(5),260,1100)*(.5+.5*np.sin(2*np.pi*.35*tt(5)+1)),.25,.5))*.3,
 'windlow':lambda:nm(env(bp(nz(3),180,600)*(.4+.6*np.sin(2*np.pi*.33*tt(3))**2),.4,.9))*.25,'waves':lambda:nm(env(lp(nz(6),900)*(.25+.75*np.sin(np.pi*tt(6)/3)**2),.4,.6))*.2,'wavebig':lambda:nm(env(lp(nz(2.4),1600)*np.hanning(int(2.4*SR)),.2,.8))*.5,
 'fire':lambda:nm(env(.35*lp(nz(5),320)+sum((lambda q:np.pad(q,(int(a*SR),5*SR-int(a*SR)-len(q))))(bp(nz(.04),900,5000)*np.exp(-tt(.04)*110)*R.random()*2) for a in np.sort(R.uniform(0,4.8,34))),.2,.4))*.17,
 'gull':lambda:nm(join(*[(a,sw(1500,980,.26)*np.hanning(int(.26*SR))+.4*sw(3000,1960,.26)*np.hanning(int(.26*SR))) for a in(0,.32,.6)]))*.12,'chicks':lambda:nm(join(*[(a,sw(2700+400*(i%3),3500,.07)*np.hanning(int(.07*SR))) for i,a in enumerate((0,.13,.21,.4,.5,.72,.8))]))*.2,
 'stomp':lambda:nm(sw(90,30,.6)*np.exp(-tt(.6)*7)+.5*lp(nz(.6),240)*np.exp(-tt(.6)*12))*1.0,'stompy':lambda:nm(sw(120,45,.35)*np.exp(-tt(.35)*12)+.4*bp(nz(.35),200,1600)*np.exp(-tt(.35)*30)+.12*np.pad(bell(100,.25),(int(.05*SR),int(.05*SR))))*.7,
 'roar':lambda:nm(env(lp(np.sign(np.sin(2*np.pi*np.cumsum(82+20*np.sin(np.pi*tt(1.3)/1.3)+6*np.sin(2*np.pi*23*tt(1.3)))/SR))+.8*nz(1.3),900),.08,.5))*.75,
 'laugh':lambda:nm(join(*[(i*.17,bp(np.sign(np.sin(2*np.pi*(150-i*3)*tt(.12)))*np.hanning(int(.12*SR)),300,1400)) for i in range(9)]))*.16,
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
    # ---- episode 6: the war tune (WT) is a march, then a tiptoe, then a soup song; Day's End (DE) is a lonely bugle until the drum gets a face
    Gm=(43,(58,62,67));A7=(45,(57,61,64));F7=(41,(57,60,65))
    WC=[Dm,F7,Gm,Dm];WT=[(62,1),(65,.5),(69,.5),(74,1),(72,.5),(70,.5),(69,1.5),(65,.5),(67,1),(69,1),(70,1),(69,.5),(67,.5),(65,1),(64,1),(62,3),(None,1)]
    MC=[F,(45,(60,64,69)),(46,(58,62,65)),F];WM=[(65,1),(69,.5),(72,.5),(77,1),(76,.5),(74,.5),(72,1.5),(69,.5),(70,1),(72,1),(74,1),(72,.5),(70,.5),(69,1),(67,1),(65,3),(None,1)]
    DC=[C,(41,(60,64,69)),(45,(60,64,67)),C];tup=lambda m,u:[(n+u if n else n,l) for n,l in m]
    def padc(B,ch,g,lo=12,rise=0):
        t=0;i=0
        while t<D:[a(t,strings(n-lo,B*4.3),g*(min(1,.3+i*rise) if rise else 1)) for n in ch[i%len(ch)][1]];i+=1;t+=B*4
    def drums6(B,g):
        t=0
        while t<D:[a(t+q*B*2.35,tom(96 if i!=5 else 78,.5),g*(1 if i in(0,1,2,4) else .7)) for i,q in enumerate(DA)];t+=B*8
    C7,Am7,F7m,E7,Dm7,Gs=(48,(60,64,67)),(45,(60,64,69)),(41,(60,65,69)),(40,(59,62,68)),(38,(57,62,65)),(43,(59,62,67))
    BC=[C7,Am7,Gs,C7];MC7=[Am7,Am7,E7,Am7]
    def ticks(B,g=.05):
        t=0;i=0
        while t<D:a(t,clave() if i%2 else wood(520),g*(1 if i%2 else 1.6));t+=B;i+=1
    if name=='town7':song(120,BC,BT,lambda n,d:ad(clar(n,d*.8),.4*bell(n+12,.6)),.1,lambda n:uke(n,.5),.1,sty='bossa')
    elif name=='panic7':song(182,[Am7,F7m,Dm7,E7],BM,lambda n,d:ad(clar(n+12,d*.7),.5*brass(n,d*.7)),.12,pizz,.12,sty='drive')
    elif name=='title7':
        for q,n in((.05,(48,55,64,67)),(.5,(45,57,60,69)),(1.5,(43,55,62,71,74))):[a(q,brass(m,.34 if q<1 else 1.3),.08) for m in n];a(q,kick(),.6);a(q,snare(),.15)
        [a(.62+i*.13,bell(n,.9),.05) for i,n in enumerate((88,86,83,81,79,76))]
    elif name=='case7':song(104,MC7,BM,lambda n,d:ad(pizz(n,.5),.45*clar(n-12,d*.6)),.17,lambda n:marimba(n-12,.4),.07,sty='walk');ticks(60/104,.035)
    elif name=='dread7':
        t=0;i=0
        while t<D:[a(t,strings(n,3.4),.06) for n in((33,45,52,60),(33,45,53,60),(32,44,53,59),(33,45,52,57))[i%4]];[a(t+j*.75,pizz((69,68,69,64)[j],.4),.08) for j in range(4)];t+=3;i+=1
    elif name in('jail7','jail7s'):song(88 if name=='jail7' else 66,[C7,(45,(60,64,67)),F7m,Gs],[(None,1),(67,.5),(None,.5),(72,.5),(None,.5),(74,1),(76,1.5),(74,.5),(72,1),(None,1),(69,1),(72,1),(74,2),(71,2),(None,2)],lambda n,d:(uke(n,1.0) if name=='jail7' else piano(n,d+1.2)),.15,lambda n:uke(n-12,.7),.07,sty='walk' if name=='jail7' else 'arp',bassf=name=='jail7')
    elif name=='tea7':song(72,[F7m,(45,(60,64,67)),Dm7,(43,(58,62,65))],[(84,1),(81,1),(77,1),(79,2),(76,1),(77,3),(74,1),(72,2),(None,1)],lambda n,d:bell(n,d+1),.07,lambda n:pizz(n,.7),.09,sty='waltz2')
    elif name=='leave7':song(168,[Am7,Dm7,F7m,E7],BM,lambda n,d:ad(strings(n,d),.5*brass(n-12,d*.8)),.12,pizz,.12,sty='drive')
    elif name=='solve7a':
        song(116,MC7,BM,lambda n,d:pizz(n,.5),.16,lambda n:pizz(n-12,.3),.08,sty='walk');ticks(60/116,.05);t=0;i=0
        while t<D:[a(t,strings(n,4.4),.03+.012*min(i,4)) for n in((57,64),(57,65),(59,64),(57,64))[i%4]];t+=60/116*4;i+=1
    elif name=='solve7':
        song(60,BC,[(None,4)]+BT,lambda n,d:piano(n,d+1.8),.19,lambda n:piano(n-12,2.8),.05,bassf=False,sty='arp');padc(1.0,BC,.06,12,.14)
    elif name=='plan7':song(132,[C7,F7m,Gs,C7],[(n,l*.5) if n else (n,l) for n,l in BT]+[(None,1)],lambda n,d:ad(marimba(n,.5),.4*clar(n-12,d*.7)),.14,pizz,.1,sty='march2')
    elif name=='dark7':
        B=.42;t=0;i=0
        while t<D:n=(45,None,52,None,48,51,52,None)[i%8];n and a(t,pizz(n,.35),.24);i%2 and a(t,hat(),.04);t+=B;i+=1
    elif name=='quiet7':song(58,BC,[(None,2),(67,2),(72,2),(74,2),(76,4),(None,4)],lambda n,d:piano(n,d+1.8),.17,lambda n:piano(n-12,2.8),.055,bassf=False,sty='arp');padc(60/58,BC,.035,12,.12)
    elif name=='drink7':song(66,BC,BT,lambda n,d:ad(flute(n,d),.5*bell(n+12,d+1)),.09,lambda n:piano(n,2.2),.06,bassf=False,sty='arp');padc(60/66,BC,.045)
    elif name=='walk7':
        t=0;i=0
        while t<D:a(t,bell((67,72,74,76)[i%4]+12,2),.07);a(t,pizz((48,45,43,40)[i%4],.6),.16);t+=.62;i+=1
    elif name=='party7hit':
        [a(.02,brass(n,1.1),.1) for n in(48,55,60,64,67,72)];a(0,kick(),.7);a(0,snare(),.4);[a(.1+i*.06,bell(n,1.2),.05) for i,n in enumerate((84,88,91,96,100))]
    elif name in('wonder7','wonder7b'):
        song(72,BC,BT if name=='wonder7' else [(None,2)]+BT,lambda n,d:ad(.7*bell(n+12,d+1.2),.6*strings(n,d)),.09,lambda n:piano(n,2.4),.06,bassf=False,sty='arp');padc(60/72,BC,.06,12,.2)
    elif name=='party7':song(142,BC,BT,lambda n,d:ad(brass(n,d),.6*clar(n+12,d),.4*bell(n+12,d)),.13,lambda n:ad(pizz(n),.5*uke(n)),.1,sty='bossa');padc(60/142,BC,.05);drums6(60/142,.12)
    elif name=='morning7':song(84,BC,BT,lambda n,d:ad(flute(n,d),.3*uke(n,d)),.1,lambda n:uke(n,.9),.1,sty='arp');padc(60/84,BC,.025)
    elif name=='sneak7':
        B=.24;t=0;i=0
        while t<D:n=(48,None,55,None,51,54,55,None,48,None,53,None,50,49,48,None)[i%16];n and a(t,ad(pizz(n,.3),.4*pizz(n+12,.3)),.24);t+=B;i+=1
    elif name in('end7a','end7'):song(118,BC,BT,lambda n,d:ad(clar(n,d),.4*bell(n+12,d)),.12,lambda n:ad(uke(n),.4*pizz(n)),.1,sty='bossa');padc(60/118,BC,.03)
    elif name=='war6':song(118,WC,WT,lambda n,d:flute(n+12,d)+.8*brass(n,d),.12,lambda n:strings(n-12,.32),.07,sty='march');padc(60/118,WC,.04)
    elif name=='charge6':song(186,[Dm,(46,(58,62,65)),Gm,A7],WT,lambda n,d:brass(n+(0),d)+.5*brass(n+12,d),.14,lambda n:np.tanh(2*pizz(n-12)),.13,sty='drive')
    elif name=='hush6':song(96,WC,[(n,l*.5 if n and l>=1 else l) for n,l in WT]+[(None,3)],lambda n,d:pizz(n-12,.5),.2,lambda n:marimba(n-12,.5),.07,sty='walk')
    elif name=='title6':
        for i,(q,n) in enumerate(((.05,(38,50,57,62)),(.45,(41,53,60,65)),(1.15,(45,57,61,64)))):[a(q,brass(m,.3 if i<2 else .5),.09) for m in n];a(q,kick(),.6);a(q,snare(),.2)
        [a(1.9+i*.17,bell(n,1.6),.06) for i,n in enumerate((74,77,81,86))]
    elif name=='tip6':
        B=.36;t=0;i=0
        while t<D:n=(50,None,57,None,53,56,57,None,50,None,55,None,52,51,50,None)[i%16];n and a(t,ad(pizz(n,.3),.5*clar(n,.12)),.24);i%2 and a(t,hat(),.05);t+=B;i+=1
    elif name=='silent6':song(150,MC,WM,lambda n,d:bell(n+12,.5),.07,lambda n:marimba(n,.3),.05,sty='bossa',bassf=False)
    elif name=='dusk6':song(66,DC,DE+[(None,8)],lambda n,d:clar(n-12,d),.1,lambda n:piano(n-12,2.6),.06,bassf=False,sty='arp');padc(60/66,DC,.022)
    elif name=='tent6':song(112,[F,(43,(58,62,65)),(48,(58,64,67)),F],[(77,1.5),(76,.5),(77,1),(81,1),(79,.5),(77,.5),(74,2),(None,1),(72,1),(74,.5),(76,.5),(79,2),(77,2),(None,1)],lambda n,d:clar(n-12,d*.8),.1,lambda n:uke(n,.4),.09,sty='waltz2')
    elif name=='road6':song(58,[(43,(59,62,67)),(48,(60,64,67))],[(67,1),(None,1),(71,1),(None,1),(74,1.5),(72,.5),(71,1),(None,1)],lambda n,d:ad(clar(n-24,d*.6),.3*flute(n,d)),.15,lambda n:pizz(n-12),.12,sty='walk')
    elif name=='den6':song(126,[Gm,(46,(58,62,65)),(39,(58,63,67)),(38,(57,60,66))],[(55,.5),(None,.5),(58,.5),(None,.5),(62,1),(61,.5),(62,.5),(63,1),(58,1),(57,1),(None,1)],lambda n,d:ad(brass(n-12,d*.8),.4*marimba(n,d)),.13,lambda n:marimba(n-12,.4),.1,sty='march2')
    elif name=='small6':song(64,[Gm,(46,(58,62,65)),(39,(58,63,67)),(41,(57,60,65))],[(None,1),(67,1),(70,1),(74,1),(72,2),(70,2),(None,1),(67,1),(65,2),(None,4)],lambda n,d:piano(n,d+1.6),.15,lambda n:piano(n-12,2.6),.06,bassf=False,sty='arp')
    elif name=='cook6':song(168,MC,WM,lambda n,d:ad(marimba(n+12,d),.5*clar(n,d*.8)),.12,pizz,.11,sty='march2')
    elif name=='creek6':
        song(58,DC,DE+[(None,2)],lambda n,d:piano(n,d+1.8),.18,lambda n:piano(n-12,2.8),.055,bassf=False,sty='arp');padc(60/58,DC,.04,12,.12)
    elif name=='feast6':song(150,[F,(43,(58,62,65)),C,F],[(72,1),(77,2),(76,1),(77,2),(79,1),(81,2),(79,1),(77,3),(74,1),(77,2),(74,1),(72,2),(70,1),(69,2),(67,1),(65,3)],lambda n,d:clar(n-12,d)+.35*strings(n,d),.095,lambda n:uke(n,.5),.09,sty='waltz2')
    elif name=='stars6':
        t=0;i=0
        while t<D:
            q=((41,53,60,64,69),(36,52,60,67,71),(38,53,57,60,65),(43,50,59,62,69))[i%4];[a(t,strings(n,4.3),.07*min(1,.5+i*.25)) for n in q]
            for j in range(9):a(t+.2+j*.4,bell(q[1+(j*2+i)%4]+24+(12 if j%3==2 else 0),1.8),.035)
            t+=3.7;i+=1
    elif name=='dread6':
        t=0;i=0
        while t<D:[a(t,strings(n,4.2),.055) for n in(38,45,(53,52,51,52)[i%4])];[a(t+j*.95,pizz(62 if j%2 else 57,.3),.1) for j in range(4)];t+=3.8;i+=1
    elif name=='sun6':
        song(144,[Dm,(46,(58,62,65)),C,A7],WT,lambda n,d:strings(n,d)+.5*brass(n,d),.11,lambda n:pizz(n),.11,sty='march');padc(60/144,[Dm,(46,(58,62,65)),C,A7],.05)
    elif name=='slowmo6':[a(0,strings(n,D+.6),.09) for n in(33,45,52,60)];[a(.1+i*.7,kick(),.7) for i in range(int(D/.7)+1)];[a(i*.35,bell(81-i,1.2),.03) for i in range(int(D/.35))]
    elif name=='sad6':song(60,[Am,F,(38,(57,62,65)),(40,(59,64,67))],[(64,1),(69,2),(64,.5),(69,.5),(72,3),(None,1),(76,1.5),(72,.5),(69,1),(64,1),(69,3),(None,1)],lambda n,d:ad(strings(n-12,d),.5*piano(n,d+1)),.13,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp')
    elif name=='hope6':song(112,DC,DE,lambda n,d:strings(n,d)+.5*brass(n,d),.12,lambda n:pizz(n),.1,sty='march2');padc(60/112,DC,.05);drums6(60/112,.22)
    elif name=='walk6':
        t=0;i=0
        while t<D:a(t,pizz((45,52,48,51)[i%4],.5),.24);a(t+.3,hat(),.05);[a(t,strings(n,1.4),.02+.012*min(i,4)) for n in(57,64)];t+=.62;i+=1
    elif name=='old6':song(120,[C,G,C,G],[(76,1),(79,1),(76,1),(74,1),(77,1),(74,1),(72,1),(76,1),(79,1),(77,2),(74,1)],lambda n,d:bell(n+12,.8),.08,lambda n:marimba(n+12,.3),.05,sty='waltz2')
    elif name=='whisper6':song(56,DC,[(None,4)]+DE,lambda n,d:piano(n,d+1.8),.17,lambda n:piano(n-12,2.8),.055,bassf=False,sty='arp');padc(60/56,DC,.045,12,.15)
    elif name=='joy6':song(138,DC,DE,lambda n,d:bug(n,d)+.5*strings(n+12,d)+.3*bell(n+12,d),.15,lambda n:ad(pizz(n),.4*uke(n)),.11,sty='march');padc(60/138,DC,.06);drums6(60/138,.3)
    elif name=='fair6':song(124,MC,WM,lambda n,d:flute(n+12,d)+.4*uke(n,d),.09,uke,.1,sty='bossa')
    elif name=='duet6':
        B=.45;[a(t+.25,s2,.95) for t,s2 in((0,nm(bugle(DE,B))*.3),(16*B,nm(bugle(tup(DE,-12),B))*.16))]
        for r0 in(3.0*B+.25,7*B+.25,15*B+.25):[a(r0+q*.9,tom(96 if i!=5 else 78,.5),.34) for i,q in enumerate(DA)]
        padc(B,DC,.05,12,.2);t=.25;q=0
        while t<D:a(t,uke(DC[(q//8)%4][1][q%3],.9),.09);t+=B/2;q+=1
    elif name=='end6':song(84,DC,DE,lambda n,d:ad(clar(n,d),.4*bell(n+12,d+.5)),.1,lambda n:uke(n,.9),.1,sty='arp');padc(60/84,DC,.03);drums6(60/84,.16)
    # ---- episode 8
    L8C=[C7,C7,(38,(57,62,65)),C7,F7m,Gs]
    if name=='sport8':song(148,L8C,L8,lambda n,d:ad(brass(n,d),.5*brass(n-12,d),.3*bell(n+12,d)),.14,lambda n:pizz(n),.1,sty='march');padc(60/148,L8C,.05)
    elif name=='title8':
        [a(i*.2027,snare(),.12+.03*i) for i in range(5)];song(148,L8C,L8,lambda n,d:ad(brass(n,d),.5*brass(n+12,d)),.13,lambda n:pizz(n),.1,sty='march')
    elif name=='hush8':
        t=0;i=0
        while t<D:[a(t,strings(n,2.6),.05*min(1,.5+i*.2)) for n in((45,57,64),(45,57,65))[i%2]];[a(t+j*.6,wood(420),.05) for j in range(4)];t+=2.4;i+=1
    elif name=='reel8':song(196,[C7,(45,(61,64,67)),(38,(60,65,69)),Gs],[(76,1),(79,.5),(76,.5),(72,1),(74,1),(73,.5),(74,.5),(76,1),(69,2),(77,1),(81,.5),(77,.5),(74,1),(76,1),(74,.5),(71,.5),(67,1),(72,2)],lambda n,d:bp(ad(clar(n,d),.4*brass(n,d)),350,3200),.15,lambda n:bp(uke(n,.4),350,3200),.13,sty='walk')
    elif name=='desk8':song(112,[C7,Am7,Dm7,Gs],[(n,l) for n,l in L8],lambda n,d:ad(marimba(n,.5),.3*clar(n-12,d*.6)),.09,lambda n:marimba(n-12,.4),.05,sty='bossa')
    elif name=='coach8':song(104,L8C,L8,lambda n,d:ad(clar(n-12,d*.9),.35*uke(n,d)),.1,lambda n:uke(n,.7),.09,sty='march2');padc(60/104,L8C,.025)
    elif name=='moss8':song(84,[F7m,(45,(60,64,67)),Dm7,C7],[(None,1),(72,.5),(None,.5),(69,1),(67,1),(None,2),(65,.5),(67,.5),(72,1),(None,4)],lambda n,d:flute(n,d),.1,lambda n:uke(n,.9),.1,sty='arp')
    elif name=='fuss8':song(138,[Dm7,Gs,C7,(45,(61,64,67))],[(74,.5),(77,.5),(76,.5),(74,.5),(None,1),(71,.5),(74,.5),(72,.5),(71,.5),(None,1),(67,1),(76,.5),(None,.5),(73,1)],lambda n,d:clar(n-12,d*.7),.11,pizz,.1,sty='walk')
    elif name=='dol8':
        t=0;i=0
        while t<D:a(t,bass((36,43)[i%2]+0,.8),.34);a(t+.62,ad(clar((55,53,51,50)[i%4],.45),.4*pizz((67,65,63,62)[i%4],.4)),.12);t+=1.24;i+=1
    elif name=='hare8':song(204,[(45,(57,60,64)),(41,(57,60,65)),(43,(59,62,67)),(40,(56,59,64))],[(81,.5),(80,.5),(81,.5),(84,.5),(83,.5),(81,.5),(79,.5),(77,.5),(76,1),(77,.5),(79,.5),(80,1),(76,1)],lambda n,d:ad(clar(n,d*.7),.5*marimba(n,d)),.12,lambda n:np.tanh(1.6*pizz(n)),.11,sty='drive')
    elif name=='race8':song(172,[C7,C7,(38,(57,62,65)),Gs],L8,lambda n,d:ad(brass(n,d),.4*strings(n+12,d)),.13,lambda n:np.tanh(1.5*pizz(n)),.11,sty='drive')
    elif name=='final8':song(186,[(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(43,(59,62,67))],[(n+2 if n else n,l) for n,l in L8],lambda n,d:ad(strings(n,d),.6*brass(n,d)),.13,lambda n:np.tanh(2*pizz(n)),.13,sty='drive')
    elif name=='ad8':song(92,[(48,(64,67,71)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(79,1.5),(76,.5),(74,2),(72,1.5),(71,.5),(69,2)],lambda n,d:bell(n,d+.6),.07,lambda n:piano(n,1.4),.06,sty='bossa')
    elif name=='ants8':song(168,[(48,(72,76,79)),(43,(71,74,79))],[(84,.5),(None,.5),(84,.5),(86,.5),(88,1),(84,1),(83,.5),(None,.5),(83,.5),(84,.5),(86,1),(79,1)],lambda n,d:pizz(n,.25),.12,lambda n:marimba(n,.2),.05,sty='march2')
    elif name=='wake8':[a(i*.11,bell(n,1.2),.06) for i,n in enumerate((72,76,79,84,88))];padc(60/84,[C7],.05);song(84,[C7,F7m],[(None,4),(67,.5),(67,.5),(72,1),(76,2)],lambda n,d:flute(n,d),.1,lambda n:uke(n),.07,sty='arp')
    elif name=='sad8':song(56,[Am7,F7m,Dm7,E7],[(None,1),(64,1),(69,1),(72,1),(71,2),(69,2),(None,1),(65,1),(69,1),(68,3),(None,2)],lambda n,d:piano(n,d+1.8),.17,lambda n:piano(n-12,2.8),.05,bassf=False,sty='arp')
    elif name=='lunch8a':song(76,L8C,L8,lambda n,d:uke(n,d+.5),.13,lambda n:uke(n-12,.8),.06,bassf=False,sty='arp')
    elif name=='lunch8':song(60,L8C,L8,lambda n,d:piano(n,d+1.8),.18,lambda n:piano(n-12,2.8),.055,bassf=False,sty='arp');padc(1.0,L8C,.045,12,.14)
    elif name=='lunch8b':song(92,L8C,L8,lambda n,d:ad(flute(n,d),.5*strings(n,d),.3*uke(n,d)),.11,lambda n:uke(n,.8),.1,sty='bossa');padc(60/92,L8C,.045)
    elif name=='end8':song(112,L8C,L8,lambda n,d:ad(clar(n,d),.4*bell(n+12,d),.4*brass(n-12,d)),.12,lambda n:ad(uke(n),.4*pizz(n)),.1,sty='bossa');padc(60/112,L8C,.035)
    # ---- episode 9
    W9C=[C7,Am7,(38,(57,62,65)),Gs,(40,(59,62,67)),F7m,Gs,C7];Wd=[(n,l*.5) for n,l in W9]
    if name=='hq9':song(116,[C7,Am7,(38,(57,62,65)),Gs],[(67,.5),(None,.5),(72,.5),(74,.5),(76,.5),(None,.5),(74,.5),(72,.5),(69,1),(None,2)],lambda n,d:pizz(n,.4),.16,lambda n:marimba(n-12,.35),.07,sty='walk');ticks(60/116,.035)
    elif name=='plan9':song(96,W9C,W9,lambda n,d:ad(clar(n,d),.5*bell(n+12,d+.5)),.12,lambda n:ad(pizz(n),.4*uke(n)),.1,sty='bossa');padc(60/96,W9C,.03)
    elif name=='title9':
        for q,n in((.03,(48,55,64,67)),(.42,(48,57,65,69)),(1.03,(43,55,62,71)),(1.43,(48,60,64,72,76))):[a(q,brass(m,.3 if q<1.4 else 1.5),.08) for m in n];a(q,kick(),.6);a(q,snare(),.18)
        [a(1.7+i*.1,bell(n,1.2),.05) for i,n in enumerate((84,88,91,96,91,96,100))]
    elif name=='float9':song(92,[C7,F7m,C7,Gs],[(79,2),(76,1),(77,2),(74,1),(76,1),(74,1),(72,1),(74,3)],lambda n,d:ad(flute(n,d),.4*bell(n,d)),.09,lambda n:uke(n,.8),.09,sty='waltz2');padc(60/92,[C7,F7m],.025)
    elif name=='farce9':song(176,W9C,Wd,lambda n,d:ad(clar(n,d*.7),.6*marimba(n+12,d)),.13,pizz,.12,sty='walk')
    elif name=='hurry9':song(208,[(45,(57,60,64)),(41,(57,60,65)),(43,(59,62,67)),(40,(56,59,64))],[(n-3 if n else n,l) for n,l in Wd],lambda n,d:ad(clar(n+12,d*.7),.5*marimba(n+12,d)),.12,lambda n:np.tanh(1.6*pizz(n)),.12,sty='drive')
    elif name=='moss9':song(80,[F7m,C7,(38,(57,62,65)),C7],[(None,1),(72,1),(69,.5),(None,.5),(67,2),(None,2),(65,1),(67,.5),(None,.5),(64,2),(None,2)],lambda n,d:flute(n,d),.1,lambda n:uke(n,.9),.1,sty='arp')
    elif name=='dawn9':song(140,[C7,F7m,Gs,C7],[(84,.5),(83,.5),(84,.5),(88,1),(86,.5),(84,.5),(81,1),(None,.5),(83,.5),(81,.5),(83,.5),(86,1),(84,.5),(83,.5),(79,1),(None,.5)],lambda n,d:ad(flute(n,d*.8),.5*bell(n,.6)),.085,lambda n:uke(n,.4),.1,sty='bossa')
    elif name=='cake9':song(92,[C7,(43,(59,62,65)),Am7,F7m],W9,lambda n,d:ad(strings(n-12,d),.5*clar(n,d)),.12,lambda n:pizz(n,.6),.1,sty='waltz2')
    elif name=='quiet9':song(66,W9C,[(None,2)]+W9,lambda n,d:piano(n,d+1.6),.16,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp');padc(60/66,W9C,.025)
    elif name=='up9':song(120,[C7,F7m],[(60+i*2 if i<4 else 65+(i-4)*2,.5) for i in range(9)],lambda n,d:ad(strings(n,d+.3),.4*bell(n+12,d)),.12,lambda n:uke(n),.1,sty='arp');[a(i*.25,flute(72+[0,2,4,5,7,9,11,12,14,16,17,19][min(11,i)],.3),.07) for i in range(12)]
    elif name=='under9':b[:]=0;song(132,W9C,W9,lambda n,d:ad(bug(n-12,d*.8),.3*clar(n,d*.8)),.16,lambda n:marimba(n-12,.4),.08,sty='march2');drums6(60/132,.3)
    elif name=='muffled9':song(132,W9C,W9,lambda n,d:ad(bug(n-12,d*.8),.4*clar(n-12,d*.8)),.2,lambda n:marimba(n-12,.4),.09,sty='march2');drums6(60/132,.35);b[:]=lp(b,430)
    elif name=='whale9a':
        t=0;i=0
        while t<D:[a(t,strings(n,3.4),.07) for n in((29,41,48),(30,42,49))[i%2]];t+=2.6;i+=1
    elif name=='whale9':song(58,[F7m,C7],[(None,1),(48,2),(55,2),(53,1),(52,2),(48,3),(None,1)],lambda n,d:ad(strings(n,d),.6*clar(n,d)),.16,lambda n:piano(n-12,2),.07,sty='arp')
    elif name=='win9':song(168,W9C,Wd,lambda n,d:ad(brass(n,d),.5*brass(n-12,d),.4*bell(n+12,d)),.14,lambda n:pizz(n),.11,sty='march');padc(60/168,W9C,.05)
    elif name=='low9':song(54,[Am7,F7m,C7,Gs],[(None,2),(64,1),(69,1),(71,1),(72,2),(None,1),(69,1),(72,1),(71,1),(67,3),(None,2)],lambda n,d:piano(n,d+1.9),.17,lambda n:piano(n-12,2.8),.05,bassf=False,sty='arp');padc(60/54,[Am7,F7m,C7,Gs],.03,12,.08)
    elif name=='sit9':song(60,[F7m,C7],[(None,.5),(72,1),(74,1),(76,2)],lambda n,d:ad(piano(n,d+1.8),.4*flute(n,d)),.16,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp');padc(1.0,[F7m,C7],.05)
    elif name=='come9':
        song(84,W9C,[(None,4)]+W9,lambda n,d:ad(uke(n,d+.6),.6*flute(n,d)),.12,lambda n:uke(n-12,.8),.07,sty='arp',bassf=False);padc(60/84,W9C,.045,12,.14)
    elif name=='come9b':song(96,W9C,W9,lambda n,d:ad(strings(n,d),.6*clar(n,d),.4*bell(n+12,d)),.12,lambda n:ad(uke(n,.8),.5*pizz(n)),.09,sty='bossa');padc(60/96,W9C,.07,12,.2)
    elif name in('wed9','wed9b'):song(126,W9C,W9 if name=='wed9' else W9[16:]+W9[:16],lambda n,d:ad(brass(n,d),.7*bug(n,d),.5*strings(n+12,d),.4*bell(n+12,d)),.14,lambda n:ad(pizz(n),.5*uke(n)),.11,sty='march2');padc(60/126,W9C,.07);drums6(60/126,.26)
    elif name=='vow9':song(66,W9C,[(None,3)]+W9,lambda n,d:ad(strings(n-12,d),.6*piano(n,d+1.4)),.13,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp');padc(60/66,W9C,.045)
    elif name=='dance9':song(168,W9C,W9,lambda n,d:ad(clar(n,d),.5*strings(n+12,d),.4*bell(n+12,d)),.12,lambda n:ad(uke(n),.4*pizz(n)),.11,sty='waltz2');padc(60/168,W9C,.04)
    elif name=='night9':song(56,W9C,[(None,3)]+W9,lambda n,d:ad(piano(n,d+1.9),.35*bell(n+12,d+1)),.15,lambda n:piano(n-12,2.8),.05,bassf=False,sty='arp');padc(60/56,W9C,.05,12,.1)
    elif name in('morn9','morn9b'):song(88,W9C,([(None,2)] if name=='morn9' else [])+W9,lambda n,d:ad(flute(n,d),.4*uke(n,d)),.1,lambda n:uke(n,.9),.1,sty='arp');padc(60/88,W9C,.025)
    elif name=='end9':song(120,W9C,W9,lambda n,d:ad(clar(n,d),.4*bell(n+12,d),.4*bug(n,d)),.12,lambda n:ad(uke(n),.4*pizz(n)),.1,sty='bossa');padc(60/120,W9C,.035)
    # ---- episode 5: a night caper in D minor, three ways of remembering it, and the van's tune
    NC=[(50,(60,65,69)),(50,(59,65,69)),(43,(58,62,65)),(45,(61,64,67))]
    def jz(b,ld,lg,cp,cg,sty='waltz2',up=0):song(b,JC,JM,ld,lg,cp,cg,sty=sty,up=up)
    if name=='noir':song(84,NC,[(None,1),(69,.66),(72,.34),(74,2),(None,1),(73,.66),(74,.34),(70,2),(None,1),(67,.66),(69,.34),(65,2.5),(None,3.5)],lambda n,d:clar(n-12,d)+.3*brass(n-12,d),.11,lambda n:piano(n,1.2),.05,sty='walk')
    elif name in('caper','caper2'):song(138 if name=='caper' else 164,NC,[(62,.66),(65,.34),(69,.66),(74,.34),(None,1),(72,.66),(69,.34),(70,1),(None,1),(67,.66),(70,.34),(69,1),(None,2),(62,.66),(65,.34),(68,1),(69,1.5),(None,.5),(76,.66),(74,.34),(73,1),(None,2)],lambda n,d:brass(n,d)*.8+.4*marimba(n+12,d),.13,pizz,.11,sty='walk',up=0 if name=='caper' else 2)
    elif name=='caper2intro':
        for i in range(max(1,int(D/.44))):a(i*.44,pizz((50,53,57,62,65,69)[min(5,i)]),.22);a(i*.44+.29,hat(),.2)
    elif name=='tango':
        song(118,[Am,Am,Dm,(40,(59,62,68))],[(76,1.5),(75,.25),(76,.25),(81,1),(76,1),(74,.5),(72,.5),(71,.5),(72,.5),(74,2),(77,1.5),(76,.25),(77,.25),(80,1),(77,1),(76,3),(None,1)],lambda n,d:strings(n,d)+.4*clar(n,d),.12,lambda n:ad(pizz(n),.4*piano(n,.5)),.12,sty='march2')
    elif name=='dainty':song(132,[F,C,Dm,(43,(59,62,65))],[(84,1),(81,1),(77,1),(79,2),(76,1),(77,1),(81,1),(84,1),(83,2),(None,1)],lambda n,d:bell(n,d+.6),.075,lambda n:pizz(n+12),.09,sty='waltz2')
    elif name=='action':song(176,[Em,Em,C,(47,(59,63,66))],[(64,.5),(67,.5),(71,1),(None,.5),(70,.5),(71,1),(76,1.5),(74,.5),(71,2),(64,.5),(67,.5),(72,1),(None,.5),(71,.5),(69,1),(66,1),(71,3)],lambda n,d:brass(n,d)+.4*np.tanh(3*brass(n-12,d)),.13,lambda n:np.tanh(2.5*pizz(n-12)),.12,sty='drive')
    elif name=='sneak5':song(98,[(50,(57,62,65)),(48,(57,60,65)),(43,(58,62,67)),(45,(57,61,64))],[(74,.5),(None,.5),(73,.5),(74,.5),(None,2),(69,.5),(None,.5),(67,.5),(69,.5),(None,2)],lambda n,d:clar(n-12,d*.7),.13,lambda n:marimba(n-12),.12,sty='walk')
    elif name=='drumroll':
        t=0
        while t<D:a(t,snare(),.05+.16*t/max(D,1));t+=.055
        [a(0,strings(n,D),.05) for n in(45,57,61,64)]
    elif name=='hold':song(108,[(48,(64,67,71)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(76,1.5),(79,.5),(83,1),(81,1),(79,3),(None,1),(77,1.5),(76,.5),(74,1),(72,1),(74,3),(None,1)],lambda n,d:bp(ad(clar(n,d),.4*bell(n,d+.3)),400,3200),.13,lambda n:bp(marimba(n),400,3200),.1,sty='bossa')
    elif name=='attic':
        jz(76,lambda n,d:ad(bell(n+12,d+1.2),.5*piano(n,d+1)),.06,lambda n:piano(n-12,2.2),.07);t=0;i=0;B=60/76
        while t<D:[a(t,strings(n-12,B*3.3),.03) for n in JC[i%8][1]];i+=1;t+=B*3
    elif name=='jslow':
        song(66,JC,JM,lambda n,d:piano(n,d+1.8),.19,lambda n:piano(n-12,2.6),.06,sty='waltz2',bassf=False);t=0;i=0;B=60/66
        while t<D:[a(t,strings(n-12,B*3.4),.045*min(1,.4+i*.15)) for n in JC[i%8][1]];i+=1;t+=B*3
    elif name=='dawnup':
        song(104,JC,JM,lambda n,d:ad(flute(n+12,d),.5*piano(n,d+.5)),.1,lambda n:pizz(n),.1);t=0;i=0;B=60/104
        while t<D:[a(t,strings(n,B*3.2),.02+.05*min(1,t/max(D*.8,1))) for n in JC[i%8][1]];i+=1;t+=B*3
    elif name=='jband':
        jz(196,lambda n,d:ad(clar(n+12,d)*.7,brass(n,d),.5*bell(n+12,d+.3)),.12,lambda n:ad(pizz(n),.5*uke(n)),.11);t=0;i=0
        while t<D:a(t,kick(),.4);a(t+60/196,snare(),.08);a(t+120/196,snare(),.08);t+=180/196
    elif name=='jend':
        jz(92,lambda n,d:ad(clar(n,d),.4*bell(n+12,d+.8)),.09,lambda n:uke(n,.9),.1);t=0;i=0;B=60/92
        while t<D:[a(t,strings(n,B*3.3),.04) for n in JC[i%8][1]];i+=1;t+=B*3
    elif name=='title5':
        for i,(q,n) in enumerate(((0,(38,50,57,62)),(.32,(38,50,58,64)),(.64,(37,49,57,64)),(1.1,(38,50,60,65,69)))):[a(q,brass(m,.25 if i<3 else 1.7),.09) for m in n];a(q,kick(),.55);a(q,snare(),.2)
    # ---- episode 4: one brave tune (HR). Rusk plays it too big in the mirror, it hides in the basement, holds its breath at 52, and only fits him at the very end
    HR=[(62,1.5),(69,.5),(74,2),(73,.5),(74,.5),(76,1),(69,2),(67,1.5),(71,.5),(74,1),(71,1),(69,3),(None,1),(62,1.5),(69,.5),(74,2),(76,.5),(78,.5),(79,1),(78,2),(76,1.5),(74,.5),(73,1),(71,1),(74,3),(None,1)]
    HC=[(50,(62,66,69)),(45,(61,64,69)),(43,(62,67,71)),(45,(61,64,69)),(47,(62,66,71)),(43,(62,67,71)),(45,(61,64,69)),(50,(62,66,69))]
    def pad4(B,ch,g,lo=12,grow=0):
        t=0;i=0
        while t<D:[a(t,strings(n-lo,B*4.3),g*min(1,.35+i*grow) if grow else g) for n in ch[i%len(ch)][1]];i+=1;t+=B*4
    if name=='hero':song(92,HC,HR,lambda n,d:brass(n,d)+.4*brass(n-12,d),.12,lambda n:strings(n,.5),.06,sty='march');pad4(60/92,HC,.045)
    elif name=='heroFull':song(100,HC,HR,lambda n,d:brass(n,d)+.6*strings(n+12,d)+.3*brass(n-12,d),.12,lambda n:marimba(n),.07,sty='march');pad4(.6,HC,.06)
    elif name=='heroSoft':song(76,HC,HR,lambda n,d:clar(n,d),.1,lambda n:uke(n,.9),.1,sty='arp');pad4(60/76,HC,.03)
    elif name=='title4':
        for i,(q,n) in enumerate(((0,(38,50,57,62)),(.4,(43,55,59,62)),(.8,(45,57,61,64)),(1.2,(50,62,66,69,74)))):[a(q,brass(m,.32 if i<3 else 1.6),.09) for m in n];a(q,kick(),.55)
    elif name=='control':song(126,[Dm,(43,(58,62,65)),(45,(60,64,67)),Dm],[(74,.5),(77,.5),(None,.5),(76,.5),(74,1),(69,1),(None,1),(70,.5),(72,.5),(74,.5),(72,.5),(None,1),(69,1),(65,1),(67,1),(69,2),(None,2)],lambda n,d:marimba(n+12,d)+.4*clar(n,d),.12,pizz,.1,sty='walk')
    elif name in('zero','zero2'):
        song(72 if name=='zero' else 60,[(41,(60,64,69)),(43,(59,62,69)),(40,(59,62,67)),(45,(60,64,67))],[(81,2),(84,1),(83,2),(79,1),(76,3),(None,1),(79,1),(81,1),(76,3),(None,3)],lambda n,d:bell(n,d+1.4),.06,lambda n:piano(n,2.2),.07,sty='waltz2',bassf=name=='zero')
        t=0;i=0
        while t<D:[a(t,strings(n,5.2),.04) for n in((53,60,64),(55,59,62),(52,59,62),(57,60,64))[i%4]];t+=2.5 if name=='zero' else 3;i+=1
    elif name=='towelman':song(112,[(48,(64,67,69)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(67,.5),(None,.5),(67,.5),(69,.5),(64,2),(None,1),(65,.5),(None,.5),(65,.5),(67,.5),(62,2),(None,1)],lambda n,d:uke(n+12,d)+.4*flute(n+12,d),.12,uke,.08,sty='bossa')
    elif name=='worry':
        t=0;i=0
        while t<D:
            [a(t,strings(n,3.4),.055) for n in((38,50,57,65),(38,50,58,65),(38,50,56,65),(37,49,57,64))[i%4]];
            for j in range(6):a(t+j*.5,pizz((62,69,65,69,62,68)[j]),.07)
            t+=3;i+=1
    elif name=='lesson':song(108,[(43,(59,62,67)),(48,(60,64,67)),(45,(60,64,69)),(50,(60,62,66))],[(71,.5),(None,.5),(74,.5),(None,.5),(72,.5),(71,.5),(69,1),(None,1),(67,.5),(69,.5),(71,1),(None,1)],lambda n,d:clar(n-12,d*.7),.13,pizz,.12,sty='walk')
    elif name=='basement':
        song(54,[(47,(62,66,71)),(43,(62,67,71)),(50,(62,66,69)),(45,(61,64,69))],[(62,1.5),(69,.5),(74,3),(None,3),(73,1),(71,1),(69,3),(None,3)],lambda n,d:piano(n,d+2),.15,lambda n:piano(n-12,2.8),.05,bassf=False,sty='arp')
    elif name=='secret':
        song(56,[(47,(62,66,71)),(43,(62,67,71)),(40,(59,64,67)),(45,(61,64,69))],[(None,2),(66,1),(69,1),(71,3),(None,1),(69,1),(66,1),(67,2),(64,3),(None,1)],lambda n,d:piano(n,d+2),.15,lambda n:piano(n-12,2.8),.065,bassf=False,sty='arp');pad4(60/56,[(47,(62,66,71)),(43,(62,67,71)),(40,(59,64,67)),(45,(61,64,69))],.028)
    elif name=='everybody':song(88,[(50,(62,66,69)),(47,(62,66,71)),(43,(62,67,71)),(45,(61,64,69))],[(62,1),(66,.5),(69,.5),(74,2),(None,1),(73,1),(71,.5),(69,.5),(66,2),(None,1),(67,1),(71,1),(69,2),(None,1)],lambda n,d:clar(n,d),.09,lambda n:uke(n,.8),.1,sty='bossa')
    elif name=='burn':
        t=0;B=60/112;q=0
        while t<D:
            z=min(1,.3+t/max(D,1)*.9);R4=((38,(62,65,69)),(38,(62,65,70)),(36,(60,64,69)),(34,(58,62,65)))[(q//8)%4]
            for j in range(4):a(t+j*B/4,pizz(R4[1][(q+j)%3]+(12 if t>D*.5 else 0)),.1*z*(1 if j%2==0 else .7))
            if q%2==0:a(t,kick(),.45*z)
            if q%4==0:[a(t,strings(n,B*4.4),.07*z) for n in(R4[0],R4[0]+12)+R4[1]]
            if q%8==4 and t>D*.35:a(t,brass(R4[1][2],B*3),.07*z)
            q+=1;t+=B
    elif name=='held':
        [a(0,strings(n,D+.5),.035) for n in(74,81)];[a(D*.5,strings(n,D*.6),.05) for n in(62,66,69)];a(D-1.2,strings(50,2.4),.09)
    elif name=='dread':
        t=0;i=0
        while t<D:[a(t,strings(n,4.4),.06) for n in(38,45,(53,52)[i%2])];a(t+.2,bell(69,2),.04);t+=4;i+=1
    elif name=='relief':song(84,[(43,(62,67,71)),(45,(61,64,69)),(50,(62,66,69)),(50,(62,66,69))],[(62,1),(69,1),(74,2),(76,1),(78,1),(74,2),(None,2)],lambda n,d:flute(n,d)+.4*piano(n,d),.1,lambda n:uke(n,.9),.1,sty='arp');pad4(60/84,[(43,(62,67,71)),(45,(61,64,69)),(50,(62,66,69)),(50,(62,66,69))],.045)
    elif name in('calm','calm2'):song(84 if name=='calm' else 70,[C,Am,F,G],[(76,1.5),(79,.5),(76,1),(None,1),(74,1),(72,1),(69,2),(72,1.5),(74,.5),(76,1),(None,1),(74,2),(None,2)],flute,.1,uke if name=='calm' else lambda n:piano(n,2),.1 if name=='calm' else .07,sty='arp')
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
    # ---- episode 10: music hall
    elif name=='show10':song(152,H10,M10,lambda n,d:brass(n,d*.8)+.5*clar(n+12,d*.8),.12,lambda n:pizz(n)+.4*uke(n,.45),.1,sty='march2')
    elif name=='roll10':
        t=0;i=0
        while t<D:a(t,snare(),.12+.16*t/max(D,.5));t+=.052;i+=1
        [a(0,strings(n,D+.4),.03) for n in(55,59,62)]
    elif name=='title10':
        for i,(q,ns) in enumerate(((0,(48,60,64,67)),(.45,(45,60,64,69)),(1.1,(50,62,66,69)),(1.55,(43,55,59,65,71)),(2.1,(48,60,64,67,72,76)))):[a(q,brass(m,.36 if i<4 else 1.1),.1) for m in ns];a(q,kick(),.55);a(q,snare(),.2)
        [a(1.55+i*.06,bell(n,1.3),.05) for i,n in enumerate((84,88,91,96,100))]
    elif name=='dress10':song(112,[(45,(60,64,69)),(50,(60,65,69)),(43,(59,65,69)),(48,(59,64,67))],[(76,.5),(75,.5),(76,1),(None,.5),(72,.5),(69,1),(74,.5),(73,.5),(74,1),(None,1),(71,.5),(72,.5),(71,1),(67,1),(None,2)],lambda n,d:clar(n-12,d*.8),.12,lambda n:pizz(n),.1,sty='walk')
    elif name in('laces10a','laces10'):
        song(66,H10,M10,lambda n,d:piano(n,d+1.6),.19,lambda n:piano(n-12,2.4),.05 if name=='laces10' else .035,bassf=False,sty='arp')
        if name=='laces10':
            t=0;i=0
            while t<D:[a(t,strings(n-12,60/66*4.3),.045*min(1,.25+i*.2)) for n in H10[i%8][1]];t+=60/66*4;i+=1
    elif name=='dive10':
        for i in range(int(D/.13)+1):a(i*.13,marimba((60,64,67,72,76,79,84,79,76,72,67,64)[i%12]+(i//12)%3*2),.12)
        a(0,strings(43,D),.07)
    elif name=='fall10':song(176,[(45,(57,60,64)),(41,(57,60,65)),(43,(55,59,62)),(40,(56,59,64))],[(81,.5),(79,.5),(77,.5),(76,.5),(74,.5),(72,.5),(71,.5),(69,.5),(80,.5),(77,.5),(76,.5),(74,.5),(71,.5),(69,.5),(68,1)],lambda n,d:clar(n,d)+.4*brass(n-12,d),.12,pizz,.11,sty='drive')
    elif name=='doves10':song(72,[(41,(60,64,69)),(48,(60,64,67)),(43,(59,62,69)),(45,(60,64,67))],[(81,1.5),(79,.5),(76,2),(None,.5),(77,.5),(79,1),(74,2),(None,1),(76,1),(72,2),(None,1)],lambda n,d:ad(flute(n,d),.35*bell(n,d+.8)),.09,lambda n:uke(n,1),.07,sty='arp');pad4(60/72,[(41,(60,64,69)),(48,(60,64,67)),(43,(59,62,69)),(45,(60,64,67))],.035)
    elif name=='rabbits10':song(124,[(43,(58,62,65)),(48,(58,64,67)),(41,(57,60,65)),(46,(58,62,65))],[(62,.5),(None,.5),(65,.5),(None,.5),(67,.5),(65,.5),(62,1),(None,1),(60,.5),(62,.5),(65,1),(None,1)],lambda n,d:ad(clar(n-12,d*.6),.5*pizz(n)),.15,pizz,.09,sty='walk')
    elif name in('satin10','satin10b'):
        z=name=='satin10b';song(84 if z else 92,[(45,(60,64,68)),(41,(60,65,69)),(38,(57,62,65)),(40,(56,62,64))],[(76,1.5),(77,.5),(76,1),(72,1),(74,2),(None,1),(69,1),(72,1.5),(74,.5),(71,2),(None,2)],lambda n,d:(clar(n-12,d) if z else flute(n,d)),.1,lambda n:uke(n,.9),.08,sty='bossa')
        t=.5;i=0
        while t<D:a(t,bell((88,93,84,91,86)[i%5],2),.03);t+=1.7;i+=1
    elif name=='town10':
        song(96,H10,M10,lambda n,d:bell(n+12,d+.7),.075,lambda n:bell(n,.8),.03,bassf=False,sty='arp')
    elif name=='hole10':
        for j,n in enumerate((48,55,60,64,67,71,74)):a(j*.12,strings(n,D),.065)
        [a(.9+j*.16,bell(n,2),.05) for j,n in enumerate((84,88,91,95,98))]
    elif name=='low10':
        [a(0,strings(n,D+.5),.06) for n in(45,52,57,60)];a(.6,piano(69,3),.12);a(1.8,piano(68,3),.1)
    elif name=='letter10':song(60,[(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62))],[(76,2),(74,1),(72,1),(72,2),(None,2),(71,1),(72,1),(67,3),(None,3)],lambda n,d:piano(n,d+1.8),.16,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp');pad4(1.0,[(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62))],.03)
    elif name=='rise10':
        t=0;i=0
        while t<D:
            q=t/max(D,1);a(t,snare(),.05+.22*q);a(t,marimba(60+(i%5)*3+int(q*14),.4),.05+.1*q);t+=.09;i+=1
        [a(0,strings(n,D+.3),.07) for n in(43,55,59,62,65)]
    elif name in('burst10','burst10b'):
        song(148,H10,M10,lambda n,d:brass(n,d)+.6*clar(n+12,d)+.35*flute(n+12,d)+.3*bell(n+12,d),.14,lambda n:uke(n)+.6*pizz(n,.6),.11,sty='march2');pad4(60/148,H10,.055)
        for i in range(int(D/(60/148*2))+1):a(i*60/148*2,kick(),.45);a(i*60/148*2+60/148,snare(),.28)
        if name=='burst10':a(0,bong(48,3),.5)
    elif name=='solve10':
        B=.5;i=0;t=0
        while t<D:[a(t+j*.125,marimba((60,64,67,72)[j]+(0,2,4,5,7,9,11,12)[i%8]),.15) for j in range(4)];a(t,bass(36+(0,2,4,5,7,9,11,12)[i%8],.4),.3);a(t+.25,hat(),.4);t+=B;i+=1
    elif name in('after10','after10b'):song(76 if name=='after10' else 80,[(48,(59,64,67)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(None,1),(67,.5),(69,.5),(72,1),(71,.5),(72,.5),(76,2),(None,1),(74,1),(72,1),(69,2),(None,2)],lambda n,d:(clar(n-0,d) if name=='after10' else flute(n,d)),.075,lambda n:piano(n,1.8),.075,sty='bossa')
    elif name=='lesson10':song(104,H10,M10,lambda n,d:marimba(n+12,d)+.5*pizz(n,d),.13,pizz,.09,sty='walk')
    elif name=='coin10':
        [a(0,strings(n,D+.5),.045) for n in(67,71,74)]
        for i in range(int(D/.42)+1):a(i*.42,pizz((67,71,74,71)[i%4]),.07)
    elif name=='wonder10':
        song(60,H10,M10,lambda n,d:piano(n,d+1.6),.17,lambda n:bell(n+12,1.6),.02,bassf=False,sty='arp');pad4(1.0,H10,.055)
    elif name=='home10':song(100,H10,M10,lambda n,d:clar(n,d)*.8+.4*uke(n,d),.1,lambda n:uke(n,.7),.1,sty='bossa')
    elif name=='end10':song(140,H10,M10,lambda n,d:brass(n,d*.8)+.5*clar(n+12,d*.8)+.4*marimba(n+12,d*.8),.12,lambda n:pizz(n)+.5*uke(n,.45),.1,sty='march2');pad4(60/140,H10,.04)
    # ---- episode 11: one tune, HU. A brass band for the Captain, a vibraphone in slippers for the Countess, an organ when she is on duty, one finger in the dark, and everybody when the sun comes back
    elif name=='hero11':song(144,H11,HU,lambda n,d:brass(n,d*.9)+.4*brass(n-12,d*.9),.13,lambda n:ad(pizz(n),.5*strings(n,.3)),.09,sty='march')
    elif name=='doom11':
        song(100,[(45,(60,64,69)),(41,(60,65,69)),(38,(57,62,65)),(40,(56,62,64))],[(69,.75),(69,.25),(74,1.5),(77,.5),(76,1),(74,.75),(72,.25),(71,1),(68,2)],lambda n,d:organ11(n-12,d),.12,lambda n:pizz(n-12),.09,sty='march');t=0;i=0
        while t<D:[a(t,organ11(n-12,2.5),.03) for n in((45,60,64,69),(41,60,65,69),(38,57,62,65),(40,56,62,64))[i%4]];i+=1;t+=2.4
    elif name=='lounge11':song(92,[(48,(59,64,67)),(45,(60,64,67)),(50,(60,65,69)),(43,(59,65,69))],[(q,l*1.0) for q,l in HU],lambda n,d:ad(bell(n,d+.5)*.9,.3*marimba(n,d)),.085,lambda n:uke(n,.7),.075,sty='bossa')
    elif name=='beach11':song(120,H11,HU,lambda n,d:ad(uke(n+12,d+.3),.35*flute(n+12,d)),.11,lambda n:uke(n,.5),.1,sty='bossa')
    elif name=='work11':song(138,[(45,(60,64,69)),(43,(59,62,67)),(41,(60,65,69)),(40,(56,62,64))],[(69,.5),(None,.5),(72,.5),(71,.5),(69,.5),(None,.5),(64,1),(67,.5),(None,.5),(71,.5),(69,.5),(67,1),(None,1)],lambda n,d:ad(marimba(n,d),.6*clar(n-12,d*.6)),.14,pizz,.1,sty='walk')
    elif name=='store11':song(88,[(45,(60,64,68)),(41,(60,65,69)),(38,(57,62,65)),(40,(56,62,64))],[(None,1),(64,.5),(69,.5),(68,1),(64,1),(65,1.5),(64,.5),(62,2)],lambda n,d:clar(n,d),.1,lambda n:marimba(n-12),.1,sty='walk')
    elif name=='low11':
        song(63,[(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(43,(59,62,67))],[(None,2),(72,1),(71,1),(69,3),(None,1),(67,1),(69,1),(64,3),(None,3)],lambda n,d:piano(n,d+1.6),.15,lambda n:piano(n-12,2.6),.05,bassf=False,sty='arp')
    elif name=='talk11':
        song(58,H11,HU,lambda n,d:piano(n,d+1.8),.16,lambda n:piano(n-12,2.6),.04,bassf=False,sty='arp');t=0;i=0
        while t<D:[a(t,strings(n-12,4.4),.05*min(1,.15+i*.055)) for n in H11[i%8][1]];i+=1;t+=60/58*4
    elif name=='rise11':
        t=0;i=0
        while t<D:q=t/max(D,1);a(t,snare(),.05+.2*q);a(t,marimba((60,64,67,72)[i%4]+int(q*12),.4),.06+.1*q);t+=.1;i+=1
        [a(j*.6,strings(n,D-j*.6+.3),.075) for j,n in enumerate((43,55,59,62,65,67))];[a(D*.25*j,brass(n,D*.27),.09) for j,n in enumerate((67,71,74,77))]
    elif name=='burst11':
        song(150,H11,HU,lambda n,d:brass(n,d)+.6*clar(n+12,d)+.35*flute(n+12,d)+.3*bell(n+12,d),.14,lambda n:ad(uke(n),.6*pizz(n,.6)),.11,sty='march2');pad4(60/150,H11,.055)
        for i in range(int(D/(60/150*2))+1):a(i*60/150*2,kick(),.45);a(i*60/150*2+60/150,snare(),.28)
    elif name in('parade11','parade11s'):
        song(116 if name=='parade11' else 96,H11,HU,lambda n,d:brass(n,d*.7)+.5*clar(n+12,d*.7),.11,lambda n:pizz(n),.09,sty='march')
        for i in range(int(D/1.034)+1):a(i*1.034,kick(),.35)
    elif name=='title11':
        for i,(q,ns) in enumerate(((0,(48,60,64,67)),(.4,(50,62,65,69)),(1.15,(43,59,62,65)),(1.6,(48,60,64,67,72,76)))):[a(q,brass(m,.34 if i<3 else 1.4),.1) for m in ns];a(q,kick(),.55);a(q,snare(),.2)
    elif name=='end11':song(132,H11,HU,lambda n,d:brass(n,d*.8)+.5*clar(n+12,d*.8)+.4*marimba(n+12,d*.8),.12,lambda n:ad(pizz(n),.5*uke(n,.45)),.1,sty='march2');pad4(60/132,H11,.04)
    # ---- episode 12: the fairground waltz
    elif name=='line12':
        t=0;i=0
        while t<D:a(t,pizz((60,63,60,62)[i%4],.3),.16);a(t,wood(420),.07);i%4==0 and a(t,strings(48,1.9),.06);t+=.3;i+=1
    elif name=='title12':
        for q,ns,l in((.05,(48,55,64,67),.28),(.35,(50,57,65,69),.3),(.75,(43,59,62,67),.28),(1.1,(36,48,60,64,72),.25)):[a(q,brass(m,l),.1) for m in ns];a(q,kick(),.55);a(q,snare(),.22)
        a(1.55,sw(700,240,.3)*np.exp(-tt(.3)*4),.2);a(1.9,quackg(150,.35),.25);[a(2.1+j*.1,pizz(n,.3),.1) for j,n in enumerate((72,67,60))]
    elif name=='cell12':song(96,[(45,(60,64,69)),(45,(60,64,69)),(41,(60,65,69)),(40,(56,62,64))],[(69,.5),(None,.5),(72,.5),(None,.5),(76,.5),(74,.5),(72,.5),(None,.5),(71,.5),(None,.5),(69,.5),(None,.5),(68,1),(None,1)],lambda n,d:ad(clar(n-12,d*.7),.4*marimba(n,d)),.13,lambda n:pizz(n-12),.09,sty='walk')
    elif name=='snow12':
        song(54,[(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62))],[(None,1),(76,1),(79,1),(84,1),(83,2),(81,2),(None,1),(72,1),(76,1),(79,1),(74,4)],lambda n,d:bell(n,d+1.6),.07,lambda n:piano(n-12,2.6),.04,bassf=False,sty='arp');pad4(60/54,[(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62))],.04)
    elif name=='town12':song(112,H12,S12,lambda n,d:ad(clar(n,d*.6),.5*pizz(n,.3)),.13,lambda n:pizz(n-12,.3),.1,sty='march')
    elif name=='walk12':song(88,H12,S12,lambda n,d:ad(clar(n-12,d*.8),.35*uke(n,.5)),.14,lambda n:pizz(n-12,.35),.1,sty='walk')
    elif name=='court12':song(104,[(38,(57,62,65)),(45,(57,61,64)),(38,(57,62,65)),(45,(57,61,64))],[(74,.75),(74,.25),(74,1),(69,1),(77,1),(76,.75),(74,.25),(73,1),(69,2)],lambda n,d:ad(brass(n-12,d*.7),.4*clar(n,d*.6)),.13,lambda n:pizz(n),.09,sty='march')
    elif name=='pomp12':
        song(72,[(48,(60,64,67)),(41,(60,65,69)),(43,(59,62,65)),(48,(60,64,67))],[(72,1.5),(71,.5),(72,1),(74,1),(69,2),(67,2),(65,1.5),(67,.5),(69,1),(71,1),(72,4)],lambda n,d:brass(n-12,d),.15,lambda n:strings(n-12,.7),.06,sty='bossa');pad4(60/72,[(48,(60,64,67)),(41,(60,65,69)),(43,(59,62,65)),(48,(60,64,67))],.05)
    elif name=='low12':song(60,[(45,(57,60,64)),(41,(57,60,65)),(38,(57,62,65)),(40,(56,59,64))],[(None,1),(72,1),(71,1),(69,1),(67,2),(65,2),(None,1),(69,1),(67,1),(65,1),(64,4)],lambda n,d:piano(n,d+1.6),.15,lambda n:piano(n-12,2.6),.045,bassf=False,sty='arp')
    elif name=='night12':song(63,[(48,(59,64,67)),(45,(60,64,67)),(41,(60,64,69)),(43,(59,62,69))],[(67,1),(72,1),(76,1),(None,1),(79,2),(76,2),(77,1),(76,1),(74,1),(None,1),(72,3),(None,1)],lambda n,d:piano(n,d+1.5),.14,lambda n:uke(n-12,1.1),.045,bassf=False,sty='arp');pad4(60/63,[(48,(59,64,67)),(45,(60,64,67)),(41,(60,64,69)),(43,(59,62,69))],.03)
    elif name=='up12':song(56,[(41,(60,64,69)),(43,(59,62,67)),(45,(60,64,67)),(48,(60,64,67))],[(None,1),(67,1),(72,1),(76,1),(79,3),(None,1),(77,1),(76,1),(74,2),(72,3),(None,1)],lambda n,d:ad(clar(n-12,d),.3*piano(n,d+1)),.13,lambda n:piano(n-12,2.4),.045,bassf=False,sty='arp')
    elif name=='hush12':
        [a(0,strings(n,D+.4),.04) for n in(48,55,62,67)];t=.4;i=0
        while t<D:a(t,pizz((67,72,76,74)[i%4],.5),.09);t+=.55;i+=1
    elif name=='solve12':
        B=.46;i=0;t=0
        while t<D:k=min(i,16);[a(t+j*B/4,ad(marimba((60,64,67,72)[j]+(0,2,4,5,7,9,11,12)[(i//2)%8]),.4*pizz((60,64,67,72)[j]+(0,2,4,5,7,9,11,12)[(i//2)%8])),.08+.005*k) for j in range(4)];a(t,bass(36+(0,2,4,5,7,9,11,12)[(i//2)%8],.4),.26);a(t+B/2,hat(),.3);t+=B;i+=1
    elif name=='march12':song(116,H12,S12,lambda n,d:brass(n-12 if n>76 else n,d)+.5*clar(n,d),.13,lambda n:ad(pizz(n),.5*uke(n,.4)),.1,sty='march');pad4(60/116,H12,.04)
    elif name=='tower12':
        song(100,[(45,(60,64,69)),(45,(60,64,69)),(47,(59,62,68)),(40,(56,62,64))],[(64,.5),(None,.5),(67,.5),(None,.5),(69,.5),(68,.5),(69,1),(None,1),(71,.5),(None,.5),(72,.5),(71,.5),(68,1),(None,1)],lambda n,d:ad(clar(n-12,d*.6),.5*pizz(n,.4)),.14,lambda n:pizz(n-12),.08,sty='walk');t=0
        while t<D:a(t,creakg(1.1,90,70,int(t)+2),.035);t+=2.7
    elif name=='rise12':
        t=0
        while t<D:q=t/max(D,1);a(t,snare(),.05+.2*q);a(t,marimba((60,64,67,72)[int(t*10)%4]+int(q*12),.4),.06+.1*q);t+=.1
        [a(j*D/7,strings(n,max(.5,D-j*D/7+.2)),.075) for j,n in enumerate((43,55,59,62,65))]
    elif name=='word12':
        for j,n in enumerate((60,64,67,72,76,79,84)):a(.1+j*.32,strings(n-12,D-j*.32+.5),.05);a(.1+j*.32,organ11(n,D-j*.32+.3),.04)
        t=.1
        while t<D:a(t,snare(),.03+.1*t/max(D,1));t+=.08
    elif name in('fair12','fair12b','dodge12','end12','burst12'):
        bp_={'fair12':176,'fair12b':176,'dodge12':164,'end12':172,'burst12':184}[name];B=60/bp_;st=0
        song(bp_,W12,F12,lambda n,d:ad(organ11(n,d),.55*organ11(n+12,d*.9),.5*bell(n+12,d+.3),.35*flute(n+12,d)),.15 if name!='dodge12' else .11,lambda n:ad(brass(n,.16),.7*uke(n,.3)),.075,sty='waltz2')
        for i in range(int(D/(B*3))+1):
            a(i*B*3,kick(),.5);a(i*B*3+B,snare(),.16);a(i*B*3+2*B,snare(),.16);a(i*B*3,tom(70,.4),.25)
            if i%4==0:a(i*B*3,hp(nz(1.3),4500)*np.exp(-tt(1.3)*3.5),.1)
        if name in('fair12','burst12','end12'):
            t=0;i=0
            while t<D:[a(t,strings(n+12,B*3.1),.03) for n in W12[i%16][1]];i+=1;t+=B*3
    # ---- episode 14
    def d14(L,g=1):
        B=60/152;LP=32*B;off=T0[0]%LP;t0=-off
        def put(mel,lead,lg,up=0,l0=0):
            t=t0;i=0
            while t<D-.05:
                n,l=mel[i%len(mel)]
                if n and t>=-.01:a(max(0,t),lead(n+up,l*B*.92),lg)
                t+=l*B;i+=1
        q=0;t=t0
        while t<D-.02:
            r,c=H14[(q//4)%8];k=q%4
            if t>=-.01:
                u=max(0,t);[a(u+j*B/4,brush(),(.2,.07,.12,.07)[j]*g) for j in range(4)]
                a(u,bass((r if k%2==0 else r+7)-(0 if r>42 else 0),B*.8),.24*g);
                if 'k' in L:a(u,kick(),.3*g);k%2 and a(u,snare(),.13*g)
                if 'A' in L:[a(u+j*B/2,clar(r+12-(1 if j else 0),B*.4),.11*g) for j in range(2)]
                if 'B' in L and k in(1,3):[a(u,celesta13(n+24,.9),.045*g) for n in c[1:]];a(u+B/2,celesta13(c[2]+24,.9),.05*g)
                if 'P' in L:a(u,tuba14(r+(0 if k%2==0 else 7)-(12 if r>43 else 0),B*.7),.2*g);k%2 and a(u+B/2,flute(c[2]+12,B*.4),.06*g)
                if 'L' in L:k in(1,3) and [a(u,uke(n,.4),.09*g) for n in c];a(u+B/2,ad(hat(),.4*claps(.05,6)),.16*g)
                if 'S' in L and k==0:[a(u,strings(n,B*4.1),.05*g) for n in c]
            q+=1;t+=B
        if 'L' in L:put(N14,lambda n,d:ad(brass(n-12,d),.6*brass(n,d)),.1*g)
        elif 'p' in L:put(N14,lambda n,d:pizz(n,.4),.12*g)
        if 'F' in L:put(N14,lambda n,d:ad(flute(n+12,d),.5*celesta13(n+12,d)),.075*g)
    if name in('d14_0','d14_1','d14_2','d14_3','d14_4','d14_5','d14_4q'):d14({'d14_0':'p','d14_1':'pkA','d14_2':'pkAB','d14_3':'pkABP','d14_4':'kABPL','d14_5':'kABPLSF','d14_4q':'pB'}[name])
    elif name=='night14':song(92,[H14[0],H14[1],H14[2],H14[3]],N14,lambda n,d:ad(.8*clar(n-12,d*.9),.4*celesta13(n,d)),.13,lambda n:uke(n,.7),.07,sty='bossa');pad4(60/92,H14,.03)
    elif name=='title14':
        for q,ns,l in((.05,(41,53,60,65,69),.3),(.6,(43,55,58,62,67),.3),(1.05,(48,55,64,70,76),.55),(1.75,(41,53,60,69,77),1.1)):[a(q,brass(m,l),.085) for m in ns];a(q,kick(),.6);a(q,snare(),.2)
        t=0
        while t<2.9:a(t,brush(),.22 if int(t/.11)%4==0 else .1);t+=.11
    elif name=='hat14':song(116,K14,M14,lambda n,d:ad(.9*clar(n,d*.6),.5*pizz(n+12,.35)),.13,lambda n:pizz(n,.35),.09,sty='walk')
    elif name=='study14':song(96,K14,M14,lambda n,d:ad(clar(n-12,d*.8),.5*marimba(n,d)),.15,lambda n:pizz(n-12,.4),.09,sty='walk')
    elif name=='soft14':song(66,H14,[(None,1),(81,1),(79,1),(77,1),(74,3),(None,1),(74,1),(77,1),(79,1),(81,1),(79,3),(None,1)],lambda n,d:ad(piano(n,d+1.4),.3*celesta13(n,d+.5)),.14,lambda n:piano(n-12,2.4),.05,bassf=False,sty='arp')
    elif name=='bean14':song(108,H14,[(84,.5),(None,.5),(79,1),(None,2),(84,.5),(None,.5),(79,1),(77,.5),(79,.5),(81,1)],lambda n,d:celesta13(n,d+.5),.13,lambda n:uke(n,.5),.08,sty='bossa')
    elif name=='plum14':song(138,[H14[0],H14[0],H14[2],H14[3]],[(77,2),(81,1),(84,2),(81,1),(82,1),(81,1),(79,1),(76,3),(79,2),(76,1),(77,3)],lambda n,d:flute(n,d),.11,lambda n:ad(tuba14(n-12,.25),.5*uke(n,.4)),.07,sty='waltz2')
    elif name=='lean14':song(152,H14,N14,lambda n,d:ad(brass(n-12,d*.85),.5*brass(n,d*.7)),.13,lambda n:ad(uke(n,.4),.4*pizz(n,.4)),.1,sty='march2');[a(i*60/152*2+60/152,snare(),.16) for i in range(int(D/(120/152))+1)]
    elif name=='chair14':song(84,H14,[(None,1),(77,.5),(76,.5),(74,1),(72,1),(None,1),(74,.5),(72,.5),(70,1),(69,1),(67,2),(69,2),(None,4)],lambda n,d:kazoo14(n,d),.1,lambda n:uke(n,.8),.1,sty='bossa')
    elif name=='quiet14':song(60,H14,[(None,2),(81,1),(79,1),(77,3),(None,1),(74,1),(77,1),(76,2),(None,4)],lambda n,d:uke(n,d+.8),.1,lambda n:uke(n-12,1.6),.05,bassf=False,sty='arp')
    elif name=='panic14':song(184,K14,tup(M14,12),lambda n,d:ad(clar(n,d*.7),.5*brass(n-12,d*.7)),.12,pizz,.12,sty='drive')
    elif name=='back14':
        [a(0,strings(n,D+.3),.07) for n in(33,38,45,50)];t=0;i=0
        while t<D:a(t,tuba14((38,37,36,33)[i%4],.8),.2);t+=.9+.1*i;i+=1
    elif name=='roof14':song(132,K14,M14,lambda n,d:ad(strings(n,d),.5*clar(n,d)),.13,lambda n:ad(pizz(n,.3),.4*strings(n,.2)),.09,sty='march2');pad4(60/132,K14,.04)
    elif name=='hush14':
        [a(0,strings(n,D+.4),.045) for n in(41,53,57,60,67)];t=.3;i=0
        while t<D:a(t,celesta13((77,81,84,79)[i%4],1.2),.05);t+=.66;i+=1
    elif name=='bowl14':
        t=0;i=0
        while t<D:a(t,ad(marimba((53,57,60,65,69,72,77,81)[i%8]+(i//8)*3,.4),.4*pizz(65,.3)),.14);a(t,brush(),.14);t+=.085;i+=1
    elif name in('sea14','sea14b'):
        if name=='sea14':song(126,H14,N14,lambda n,d:ad(flute(n,d),.4*celesta13(n+12,d)),.1,lambda n:uke(n,.5),.1,sty='march2')
        else:
            song(160,K14,[(None,4)],lambda n,d:clar(n,d),.1,lambda n:pizz(n,.25),.12,sty='drive')
    elif name=='taxi14':
        song(208,H14,N14,lambda n,d:ad(brass(n-12,d*.7),.7*clar(n,d*.7),.3*celesta13(n+12,d)),.14,lambda n:ad(uke(n,.3),.5*pizz(n,.3)),.11,sty='march2');[a(i*60/208,snare(),.13 if i%2 else .05) for i in range(int(D*208/60)+1)]
    elif name=='dawn14':song(88,H14,N14,lambda n,d:ad(.9*clar(n-12,d),.5*piano(n,d+1)),.12,lambda n:uke(n,.8),.07,sty='bossa');pad4(60/88,H14,.035)
    elif name=='boat14':song(112,[H14[0],H14[0],H14[2],H14[3]],[(72,1),(77,1),(81,1),(84,3),(82,1),(81,1),(79,1),(76,3),(72,1),(76,1),(79,1),(77,3)],lambda n,d:ad(clar(n,d),.4*flute(n+12,d)),.1,lambda n:uke(n,.7),.09,sty='waltz2')
    elif name=='end14':T0[0]=0;d14('kABPLSF',.9)
    # ---- episode 13
    elif name=='heat13':
        song(66,[(40,(55,59,64)),(40,(55,59,64)),(45,(57,60,64)),(40,(55,59,64))],U13,lambda n,d:slide13(n-12,d),.17,lambda n:uke(n-12,1.2),.05,sty='bossa')
        t=0
        while t<D:a(t,hp(nz(.9),5200)*np.hanning(int(.9*SR)),.035);t+=1.35
    elif name=='title13':
        [a(.05+i*.07,celesta13(n,1.4),.13) for i,n in enumerate((67,71,74,79,83,86,91))]
        for q,ns,l in((.75,(43,55,62,67,71),.3),(1.1,(48,55,64,67,72),.3),(1.55,(43,59,62,67,74,79),1.3)):[a(q,brass(m,l),.085) for m in ns];[a(q,strings(m+12,l+.2),.05) for m in ns[1:]];a(q,kick(),.55);a(q,snare(),.2)
        a(1.55,hp(nz(1.4),4500)*np.exp(-tt(1.4)*3),.12)
    elif name=='house13':song(126,H13,G13,lambda n,d:ad(clar(n-12,d*.8),.45*pizz(n,.35)),.14,lambda n:pizz(n,.35),.09,sty='walk')
    elif name=='notes13':song(138,H13,G13,lambda n,d:ad(marimba(n,d),.5*celesta13(n+12,d)),.14,lambda n:pizz(n,.3),.1,sty='bossa')
    elif name=='carry13':
        for i in range(int(D/.5)+1):a(i*.5,bass(31+(0,7)[i%2],.45),.35);a(i*.5+.25,[pizz(67,.25),pizz(71,.25)][i%2],.1);a(i*.5,wood(260),.1)
    elif name=='fence13':song(96,H13,G13,lambda n,d:ad(.8*clar(n-12,d*.9),.4*uke(n-12,d)),.12,lambda n:uke(n,.5),.08,sty='bossa')
    elif name=='sneak13':song(108,[(40,(55,59,64)),(40,(55,59,64)),(45,(57,60,64)),(47,(57,63,66))],[(64,.5),(None,.5),(67,.5),(None,.5),(71,.5),(70,.5),(71,1),(None,1),(69,.5),(None,.5),(67,.5),(None,.5),(63,1)],lambda n,d:ad(clar(n-12,d*.6),.4*marimba(n,d)),.14,lambda n:pizz(n-12),.09,sty='walk')
    elif name=='rush13':
        t=0;i=0
        while t<D:q=t/max(D,1);a(t,snare(),.08+.2*q);a(t,ad(marimba((55,59,62,67,71)[i%5]+int(q*12),.4),.3*pizz(67,.4)),.1+.1*q);t+=.09;i+=1
    elif name=='sled13':
        song(168,H13,G13,lambda n,d:ad(brass(n-12,d*.8),.6*clar(n,d*.8),.45*celesta13(n+12,d)),.13,lambda n:ad(uke(n,.4),.5*pizz(n,.4)),.1,sty='march2')
        for i in range(int(D/(60/168))+1):a(i*60/168,hp(nz(.09),6000)*np.exp(-tt(.09)*40),.1 if i%2 else .05)
    elif name=='warm13':song(72,H13,G13,lambda n,d:ad(piano(n-12,d+1.5),.25*clar(n-12,d)),.15,lambda n:piano(n-12,2.4),.045,bassf=False,sty='arp');[a(j*3.333,strings(n-12,3.6),.03) for j in range(int(D/3.333)+1) for n in H13[j%8][1]]
    elif name=='swell13':
        t=0
        while t<D:q=t/max(D,1);a(t,celesta13((67,71,74,79,83)[int(t*9)%5]+int(q*7),.6),.06+.08*q);t+=.11
        [a(0,strings(n,D+.3)*np.linspace(.2,1,len(strings(n,D+.3))),.08) for n in(43,55,59,62,66,69)]
        if D>4:[a(i*.5,tom(70,.4),.08+.25*i/(D*2)) for i in range(int(D*2))]
    elif name=='less13':song(54,[(40,(55,59,64)),(48,(55,60,64)),(45,(57,60,64)),(50,(57,60,66))],[(None,1),(83,.5),(81,.5),(79,2),(None,1),(79,.5),(76,.5),(74,2),(None,1),(72,1),(71,1),(69,1),(71,4)],lambda n,d:ad(celesta13(n,d+1),.5*piano(n-12,d+1.4)),.11,lambda n:piano(n-12,2.6),.04,bassf=False,sty='arp')
    elif name=='desert13':
        song(60,[(40,(55,59,64)),(40,(55,59,64)),(48,(55,60,64)),(47,(57,63,66))],U13,lambda n,d:slide13(n-12,d),.19,lambda n:uke(n-12,1.4),.04,bassf=False,sty='arp');[a(0,strings(n,D+.3),.035) for n in(40,52,59)]
    elif name=='hugh13':song(84,H13,U13,lambda n,d:slide13(n-12,d),.2,lambda n:uke(n-12,.9),.08,sty='bossa')
    elif name=='hush13':
        [a(0,strings(n,D+.4),.045) for n in(43,55,62,66,69)];t=.3;i=0
        while t<D:a(t,celesta13((79,83,86,81)[i%4],1.2),.05);t+=.62;i+=1
    elif name=='tiny13':song(84,H13,G13,lambda n,d:celesta13(n+12,d+.6),.11,lambda n:celesta13(n+12,.9),.035,bassf=False,sty='arp')
    elif name in('lot13','row13','push13','bigrain13'):
        bp_={'lot13':88,'row13':132,'push13':150,'bigrain13':160}[name];B=60/bp_
        if name in('row13','push13'):
            song(bp_,[(40,(55,59,64)),(48,(55,60,64)),(45,(57,60,64)),(47,(57,63,66))],[(76,1),(79,.5),(78,.5),(76,1),(71,1),(72,1),(76,.5),(74,.5),(72,1),(71,1)],lambda n,d:ad(brass(n-12,d),.5*strings(n,d)),.15,lambda n:ad(pizz(n-12),.5*strings(n-12,.25)),.1,sty='drive')
        else:
            song(bp_,H13,G13,lambda n,d:ad(brass(n-12,d),.8*strings(n,d),.5*flute(n,d),.4*celesta13(n+12,d)),.15,lambda n:ad(uke(n),.6*pizz(n,.5)),.1,sty='arp' if name=='lot13' else 'march2');pad4(B,H13,.06)
            for i in range(int(D/(B*2))+1):a(i*B*2,kick(),.5);a(i*B*2+B,snare(),.22);i%8==0 and a(i*B*2,hp(nz(1.5),4200)*np.exp(-tt(1.5)*3),.14)
        t=0
        while t<D:a(t,tom(62,.5),.22);t+=B*2
    elif name=='rain13':
        song(76,H13,G13,lambda n,d:piano(n,d+1.2),.1,lambda n:celesta13(n+12,1.0),.03,bassf=False,sty='arp')
    elif name in('nice13','end13'):
        q=112 if name=='nice13' else 126;B=60/q;t=0;i=0
        song(q,H13,G13,lambda n,d:ad(clar(n-12,d),.6*flute(n,d),.35*celesta13(n+12,d)),.11,lambda n:uke(n,.5),.1,sty='bossa')
        while t<D-.1:
            n,l=U13[i%len(U13)]
            if n:a(t,slide13(n-12,l*B*.95),.13)
            t+=l*B;i+=1
        pad4(B,H13,.035)
        if name=='end13':[a(i*B*2+B,snare(),.1) for i in range(int(D/(B*2))+1)]
    elif name=='fog13':
        [a(0,strings(n,D+.4),.06) for n in(41,53,56,59,63)];[a(.4+i*.7,celesta13((83,80,77,74)[i%4],1.4),.06) for i in range(int(D/.7))]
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
    # ---- episode 3: a swinging bistro, a night detective, five kinds of road, and one tune ('heart') that the party plays fast
    elif name=='bistro':song(172,[F,Dm,(43,(58,62,65)),C],[(77,1),(76,1),(77,1),(81,2),(77,1),(74,1),(72,1),(74,1),(77,3),(74,2),(70,1),(67,1),(70,1),(74,1),(72,2),(76,1),(79,3)],lambda n,d:clar(n,d)+.35*clar(n-.12,d),.085,pizz,.1,sty='waltz2')
    elif name=='title':
        for i,(q,n) in enumerate(((0,(41,53,60,65)),(.55,(40,52,58,64)),(1.1,(38,50,57,62)))):[a(q,brass(m,.5 if i<2 else 1.7),.1) for m in n];a(q,kick(),.6)
    elif name=='case':song(88,[Dm,Dm,(43,(58,62,65)),(45,(57,61,67))],[(69,1.5),(68,.5),(65,1),(62,1),(None,2),(64,.5),(65,.5),(61,1),(62,3),(None,1)],lambda n,d:brass(n-5,d)*.7,.1,lambda n:marimba(n-12),.12,sty='walk')
    elif name=='road':song(138,[(43,(59,62,67)),(48,(60,64,67)),(43,(59,62,67)),(50,(57,62,66))],[(74,.5),(76,.5),(79,1),(76,.5),(74,.5),(71,1),(72,.5),(74,.5),(76,1),(74,2),(79,1),(78,.5),(76,.5),(74,1),(71,1),(69,2),(None,2)],lambda n,d:flute(n+12,d),.075,uke,.12,sty='march2')
    elif name=='desert':song(96,[Em,Em,(45,(60,64,69)),(47,(59,63,66))],[(64,1.5),(67,.5),(66,1),(64,1),(59,3),(None,1),(69,1.5),(67,.5),(66,1),(63,1),(64,3),(None,1)],lambda n,d:uke(n,d+.6),.24,lambda n:uke(n-12),.09,sty='bossa')
    elif name=='night':song(58,[C,(45,(60,64,67)),F,(43,(59,62,65))],[(None,1),(79,1),(76,2),(None,1),(74,1),(72,2),(None,2),(69,1),(72,1),(74,3),(None,1)],lambda n,d:bell(n,d+1.5),.06,lambda n:piano(n-12,2.8),.1,bassf=False,sty='arp')
    elif name=='snow':
        song(104,[Am,(41,(60,65,69)),Dm,(40,(59,62,68))],[(88,1),(84,1),(81,1),(80,2),(83,1),(81,3),(None,3)],lambda n,d:bell(n,d+.8),.05,lambda n:pizz(n),.1,sty='waltz2')
    elif name=='cozy':song(76,[F,(45,(60,64,67)),(46,(58,62,65)),C],[(None,1),(72,1),(77,1),(76,1),(72,2),(69,1),(None,2),(70,1),(74,1),(72,1),(67,3)],lambda n,d:clar(n-12,d),.1,lambda n:uke(n),.09,sty='waltz2')
    elif name=='quiet':song(60,[Am,F,C,G],[(None,3),(76,1),(74,2),(None,2),(72,1),(71,3)],lambda n,d:piano(n,d+1.5),.13,lambda n:piano(n-12,2.6),.07,bassf=False,sty='arp')
    elif name=='showdown':
        t=0;i=0;B=60/76
        while t<D:
            [a(t+j*B,uke(n,1.6),.2) for j,n in enumerate(((45,57,60,64),(45,57,60,64),(41,57,60,65),(40,56,59,64))[i%4])];a(t,kick(),.35);a(t+2*B,kick(),.25)
            for q,n,l in(((0,76,.5),(.5,81,.5),(1,76,.5),(1.5,81,2.3)) if i%2==0 else ((0,77,.8),(1,76,.8),(2,72,1.8))):a(t+q*B,flute(n+12,l*B),.09)
            t+=4*B;i+=1
    elif name in('heart','home','party'):
        ML=[(72,1),(77,1),(81,1.5),(79,.5),(77,1),(74,1),(72,2),(70,1),(74,1),(77,1.5),(76,.5),(74,1),(72,1),(67,2)];CH=[F,Dm,(46,(58,62,65)),C]
        if name=='heart':
            song(63,CH,ML,lambda n,d:piano(n,d+1.7),.17,lambda n:piano(n-12,2.6),.075,bassf=False,sty='arp');t=0;B=60/63;i=0
            while t<D:[a(t,strings(n-12,B*4.3),.045*min(1,.3+i*.12)) for n in CH[i%4][1]];i+=1;t+=B*4
        elif name=='home':song(132,CH,ML,lambda n,d:flute(n+12,d)+.5*uke(n,d),.1,uke,.12,sty='march2')
        else:song(150,CH,ML,lambda n,d:clar(n,d)+.5*marimba(n+12,d),.11,lambda n:pizz(n,.6)+.5*uke(n),.1,sty='bossa')
    n=int(D*SR);b=b[:n+int(1.2*SR)];k=int(1.2*SR);b[-k:]*=np.linspace(1,0,k)**1.5
    return b
pizz_l=lambda n,d:pizz(n,.4)
