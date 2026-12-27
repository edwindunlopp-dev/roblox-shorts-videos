# Synthetic laughter and duck quacks, tuned against an audio tagger (AudioSet): laughs score as laughter, quacks as "Quack" .88.
# exec after sound.py:  laugh(f0,n)  male f0 240-300, female 330-420 ; crowdl(seconds,people) ; quack(f) ; duckl(n) a duck laughing
from scipy.signal import lfilter
def reson(x,f,bw):
    r_=np.exp(-np.pi*bw/SR);return lfilter([1-r_],[1,-2*r_*np.cos(2*np.pi*f/SR),r_*r_],x)
LP=[dict(b=.345,a=.96,oq=.567,on=.043,v=.061,br=1.38,f1=671,f2=1110,T=.165,p0=.7),dict(b=.386,a=.95,oq=.575,on=.049,v=.057,br=1.33,f1=547,f2=1257,T=.161,p0=1.01),dict(b=.357,a=.98,oq=.611,on=.042,v=.057,br=1.25,f1=707,f2=1105,T=.173,p0=.73),dict(b=.364,a=.85,oq=.53,on=.045,v=.068,br=1.34,f1=689,f2=1317,T=.175,p0=.82)]
def ha_(f0,P,d):
    n=int(d*SR);x=np.arange(n)/SR;f=f0*(P['a']-P['b']*x/d)*(1+.015*np.sin(2*np.pi*30*x));ph=np.cumsum(f)/SR%1;oq=P['oq']
    g=np.diff(np.where(ph<oq,.5*(1-np.cos(np.pi*ph/oq)),0),prepend=0)*SR/f0/4
    vo=np.clip((x-P['on'])/.015,0,1)*np.clip((P['on']+P['v']-x)/.04,0,1);asp=R.normal(size=n)*(P['br']*np.exp(-((x-P['on'])/.03)**2)+P['br']*.6*np.clip((x-P['on']-P['v']*.7)/.03,0,1)*np.clip((d-x)/.05,0,1));e=g*vo+asp*.35
    return sum(A*reson(e,F,B)*F/800 for F,B,A in((P['f1'],110,1),(P['f2'],140,.8),(2700,220,.45),(3700,300,.3)))
def laugh(f0,n,k=0):
    P=LP[k%4];o=np.zeros(int(((n+2)*P['T']*(1+.02*n)+.4)*SR))
    for i in range(n):
        q=ha_(f0*(P['p0']+(1-P['p0'])*np.sin(np.pi*min(1,(i+1)/n)))*(1-.2*i/n)*(1+R.normal()*.04),P,P['T']*1.05);j=int(i*P['T']*(1+.02*i)*SR);o[j:j+len(q)]+=q/(abs(q).max()+1e-9)*(1-.6*i/n)
    return o
def crowdl(d,n=8,spread=1.2,seed=3):
    """a few clear laughers in front, the rest fading behind: more than 8 equal voices turn to mush"""
    global R
    R0=R;R=np.random.default_rng(seed);o=np.zeros(int((d+4)*SR))
    for i in range(n):
        t=i*.13+R.random()*.1;g=1/(1+spread*i)
        while t<d-.4:
            q=int(6+R.random()*4);s=laugh([300,390,265,350,240,420][i%6]*(.95+R.random()*.1),q,i);j=int(t*SR);m_=min(len(s),len(o)-j);o[j:j+m_]+=s[:m_]*g;t+=q*.18+.15+R.random()*.3
    x=np.arange(len(o))/SR;o*=np.clip((d+.8-x)*1.4,0,1);o=o[:int((d+.85)*SR)];R=R0;return o/abs(o).max()
def quack(f=205,d=.13):
    n=int(d*SR);x=np.arange(n)/SR;ph=np.cumsum(f*(1+.28*np.sin(np.pi*(x/d)**.6)-.15*x/d))/SR%1;g=np.where(ph<.25,1.,-.333)+.32*R.normal(size=n);o=reson(g,2200,370)+.66*reson(g,1900,370)+.9*reson(g,2400,550)
    o*=(1-.34+.34*np.sin(2*np.pi*67*x))*np.minimum(1,x*90)*np.minimum(1,(d-x)*20);return o/abs(o).max()
def duckl(n=6,gap=.13):
    o=[]
    for i in range(n):o+=[quack(200*(1.06-.02*i),.2 if i==0 else .125)*(1-.05*i),np.zeros(int((gap+.006*i)*SR))]
    return np.concatenate(o)
