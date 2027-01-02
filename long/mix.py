# python3 mix.py ep1 -> mix.wav (stereo, ducked music, effects from story.js fx/mu tags, automatic footsteps)
import json,sys,subprocess,hashlib,os,numpy as np,soundfile as sf
from synth import *
ep=sys.argv[1];tm=json.load(open(ep+'/timing.json'));T=tm['T'];N=int((T+3)*SR)
I=json.loads(subprocess.run(['node','--input-type=module','-e',f"import I from './{ep}/story.js';console.log(JSON.stringify(I.map(i=>({{fx:i.fx,mu:i.mu,spd:i.spd,set:i.set,sc:!!i.reset,tk:!!(i.ticket||i.title||i.end)}}))))"],capture_output=True,text=True,check=True).stdout)
v=sf.read(ep+'/voice.wav')[0];v=np.pad(v,(0,max(0,N-len(v))))[:N];fx=np.zeros((N,2));mu=np.zeros((N,2))
def put(b,t,s,g=1,p=0):
    i=int(t*SR);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*g*np.sqrt((1-p)/2)*1.41;b[i:i+len(s),1]+=s*g*np.sqrt((1+p)/2)*1.41
# human crowd sounds from the character voices
_k=None
def shout(x,vo,sp,p):
    global _k
    f=f"{ep}/vc/s{hashlib.md5(f'{x}{vo}{sp}{p}'.encode()).hexdigest()[:10]}.wav"
    if not os.path.exists(f):
        from kokoro_onnx import Kokoro
        _k=_k or Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin');a,sr=_k.create(x,voice=vo,speed=sp/p,lang='en-us');sf.write('/tmp/b.wav',a/abs(a).max()*.8,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/b.wav','-af',f'asetrate={int(sr*p)},aresample={SR}',f],check=True)
    a=sf.read(f)[0];nzz=np.where(abs(a)>.02)[0];return a[nzz[0]:nzz[-1]]
def group(kind):
    L={'cheer':[("Yay!",'af_bella',1,1.12),("Woohoo!",'am_puck',1,1.05),("Hooray!",'am_adam',1,.9),("Yes!",'am_fenrir',1,1),("Yeah!",'af_sky',1,1.15),("Hooray!",'bm_daniel',1,1.05)],'screams':[("Aaaah!",'am_puck',1,1.2),("Aaaaah!",'af_bella',1,1.15),("Nooo!",'am_adam',1,.9),("Aaah! Help!",'bm_daniel',1,1.05)]}[kind]
    for j,q in enumerate(L):yield (.02+.11*j*(1+.3*(j%2)),shout(*q),(-.7+1.4*j/(len(L)-1)))
cuts=[]
for i,(q,m) in enumerate(zip(I,tm['items'])):
    t0,t1=m['t0'],m['t1']
    if q.get('mu'):cuts.append((t0,q['mu']))
    for n,d in q.get('fx') or []:
        if n in('cheer','screams'):
            for a,s,p in group(n):put(fx,t0+d+a,s,.17,p)
            put(fx,t0+d,FX['cheerbed']() if n=='cheer' else FX['argue']()*.6,.7)
        elif n=='scream':put(fx,t0+d,shout("Aaaaaah!",'bm_george',1,1.0),.4)
        elif n=='surprise':
            for j,(vo,sp,p) in enumerate((('bm_george',1.0,.85),('af_bella',1.05,1.05),('af_nova',1.08,1.25),('am_adam',1.0,.92),('bf_emma',1.05,1.12),('am_puck',1.05,1.1),('am_fenrir',1.0,.98),('bm_daniel',1.02,1.05))):put(fx,t0+d+.012*j,shout('SURPRISE!',vo,sp,p),.3,-.8+1.6*j/7)
        elif n=='giggle6':put(fx,t0+d,shout('Ha ha ha ha!','af_sarah+0' if 0 else 'af_sarah',1.25,1.0),.42,.3);put(fx,t0+d+.12,shout('Ha ha ha!','bm_daniel',1.2,1.1),.42,-.3)
        elif n in('steps','steps2','slowsteps'):
            g={'steps':.36,'steps2':.21,'slowsteps':.55}[n];x=t0+d
            while x<t1-.1:put(fx,x,step(.8+.4*R.random()),1.2 if n!='steps2' else .9,.1*(R.random()-.5));x+=g
        elif n in('rush','furnace','rain','deep','engine','wind','waves','fire','rocket','hum','static','fluoro','deepspace','jingle','siren','stampede','stream','crickets6','projector8','antsteps8','fuse9'):
            s=FX[n]();s=np.tile(s,4)[:int((t1-t0+.3)*SR)] if t1-t0>len(s)/SR else s[:int((t1-t0+.3)*SR)];put(fx,t0+d,env(s,.12,.3))
        else:put(fx,t0+d,FX[n](),1,.25*(R.random()-.5))
# a train: wheels on the rails all the way through, in time with the speed of the scenery (ep14: spd on a shot)
if any(q.get('spd') is not None for q in I):
    sp=None;st='';dist=0;nx=0;import math
    lvl=np.zeros(N);rum=lp(R.normal(size=N),170);rum/=abs(rum).max();rr2=bp(R.normal(size=N),300,1500);rr2/=abs(rr2).max()
    for q,m in zip(I,tm['items']):
        if q['sc']:sp=q.get('spd')
        elif q.get('spd') is not None:sp=q['spd']
        st=q.get('set') or st;t0,t1=m['t0'],m['t1'];s2=sp if isinstance(sp,list) else [sp or 0]*2
        g={'out':1.0,'roof':.95,'cab':.75,'cabf':.6,'pantry':.5,'study':.45,'sleep':.42,'dance':.38,'quiet':.3}.get(st,0)
        if q['tk']:g=.25
        n0,n1=int(t0*SR),min(N,int(t1*SR));lvl[n0:n1]=g*min(1.5,.35+max(abs(s2[0]),abs(s2[1]))/24)*(1 if any(s2) else 0)
        t=t0
        while t<t1 and g:
            vel=abs(s2[0]+(s2[1]-s2[0])*(t-t0)/(t1-t0))
            if vel<.6:t+=.05;dist+=vel*.05;continue
            dt=(nx-dist)/vel
            if dt<0:dt=0
            if t+dt>=t1:dist+=vel*(t1-t);break
            t+=dt;dist=nx;nx+=7.4
            f=1500 if st in('out','roof','cab') else 620
            for o,a in((0,1),(.13*min(1.6,15/max(vel,6)),.72)):
                c=(lp(nz(.09),f)*np.exp(-tt(.09)*48)*.5+.5*np.sin(2*np.pi*np.cumsum(np.interp(tt(.09),(0,.09),(150,70)))/SR)*np.exp(-tt(.09)*40));put(fx,t+o,c,g*a*.62)
    lvl=lp(lvl,6);bed=(rum*.5+rr2*.1)*np.clip(lvl,0,2)*.34;fx+=bed[:,None]
cuts.append((T,'stop'))
for (a,n),(b,_) in zip(cuts,cuts[1:]):
    if n=='stop':continue
    T0[0]=(a-next(x for x,y in cuts if y.startswith('d14_'))) if n.startswith('d14_') else 0.0
    s=cue(n,b-a);L=s;put(mu,a,L,{'night14':.85,'title14':1.0,'hat14':.72,'study14':.72,'soft14':.7,'bean14':.72,'plum14':.78,'lean14':1.0,'chair14':.8,'quiet14':.6,'panic14':.85,'back14':.8,'roof14':.78,'hush14':.68,'bowl14':.9,'d14_0':.55,'d14_1':.72,'d14_2':.74,'d14_3':.78,'d14_4':.92,'d14_5':1.05,'d14_4q':.5,'sea14':.8,'sea14b':.75,'taxi14':.95,'dawn14':.75,'boat14':.85,'end14':1.0,'heat13':.75,'title13':1.0,'house13':.72,'notes13':.8,'carry13':.8,'fence13':.68,'sneak13':.72,'rush13':.85,'sled13':.95,'warm13':.75,'swell13':.55,'less13':.72,'desert13':.75,'hugh13':.8,'hush13':.7,'tiny13':.5,'lot13':.72,'row13':.95,'push13':.68,'bigrain13':1.1,'rain13':.8,'nice13':.85,'fog13':.7,'end13':1.0,'march':.62,'tense':.8,'chase':.85,'tense2':.8,'chase2':.8,'plan':.8,'plan2':.8,'finale2':.85,'hero':.75,'heroFull':.9,'burn':.95,'control':.8,'action':.8,'jband':.95,'caper2':.85,'hold':.7,'drumroll':.7,'zero':1.0,'war6':.9,'charge6':.95,'sun6':.9,'joy6':1.0,'duet6':1.0,'hope6':.95,'hush6':.7,'tip6':.75,'silent6':.6,'case7':.8,'dread7':.8,'tea7':.75,'jail7':.75,'jail7s':.75,'party7':1.0,'party7hit':1.0,'solve7':.95,'dark7':.7,'hush8':.7,'desk8':.65,'dol8':.7,'fuss8':.75,'ants8':.7,'hare8':.8,'race8':.95,'final8':1.0,'sport8':1.0,'hq9':.7,'farce9':.8,'hurry9':.85,'moss9':.8,'muffled9':1.0,'whale9a':.8,'whale9':.8,'win9':1.0,'low9':.8,'quiet9':.8,'wed9':1.05,'wed9b':1.05,'title9':1.0,'come9b':1.0,'vow9':.9,'show10':.8,'roll10':.7,'title10':1.0,'dress10':.65,'laces10a':.7,'laces10':1.0,'dive10':.85,'fall10':.85,'doves10':.75,'rabbits10':.65,'satin10':.85,'satin10b':.65,'town10':.75,'hole10':.95,'low10':.75,'letter10':.75,'rise10':.95,'burst10':1.05,'burst10b':1.05,'solve10':.85,'after10':.65,'after10b':.65,'lesson10':.85,'coin10':.7,'wonder10':.95,'home10':.8,'end10':1.0,'line12':.8,'title12':1.0,'cell12':.7,'snow12':.8,'town12':.75,'walk12':.7,'court12':.72,'pomp12':.75,'low12':.7,'night12':.72,'up12':.72,'hush12':.7,'solve12':.9,'march12':.9,'tower12':.75,'word12':1.0,'fair12':1.05,'fair12b':.8,'dodge12':.85,'end12':1.0,'burst12':.95,'hero11':.95,'doom11':.85,'lounge11':.65,'beach11':.7,'work11':.7,'store11':.65,'low11':.65,'talk11':.75,'rise11':1.0,'burst11':1.05,'parade11':.8,'parade11s':.6,'title11':1.0,'end11':1.0}.get(n,1))
# small room for effects and music
ir=np.exp(-tt(.9)*7)*nz(.9);ir=lp(ir,4200);ir/=np.sqrt((ir**2).sum())
for b,w in((fx,.1),(mu,.2)):
    for c in(0,1):b[:,c]+=fftconvolve(b[:,c],np.roll(ir,c*400),'full')[:N]*w
e=lp((abs(v)>.015).astype(float),3);e=np.clip(e*1.5,0,1)
rms=lambda x:np.sqrt((x[abs(x)>1e-4]**2).mean());mu*=.05/rms(mu)
o=v[:,None]*1.0+fx*(.58*(1-.5*e))[:,None]+mu*(1.1*(1-.68*e))[:,None];o=o[:int(T*SR)];o[-SR:]*=np.linspace(1,0,SR)[:,None];o=np.tanh(o*1.15)*.9
sf.write(ep+'/mix.wav',o,SR);print('voice',rms(v),'music',rms(mu),'fx',rms(fx),'peak',abs(o).max())
