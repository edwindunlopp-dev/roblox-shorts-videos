# python3 tts.py ep1  -> timing.json, voice.wav, captions.srt. Voices: local Kokoro, free.
import json,sys,subprocess,hashlib,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
ep=sys.argv[1];FPS=24;SR=48000
V={'MOSS':('am_onyx+bm_lewis',.92,.9),'PIM':('am_puck+am_liam',1.14,1.1),'VELVET':('bm_george+bm_fable',1.0,.98),'GWEN':('af_nova+bf_isabella',1.1,1.04),'DOLORES':('bf_emma',.68,.86),'BERT':('am_echo+bm_daniel',1.1,1.12),'PIG':('am_fenrir+am_adam',1.08,.92),'RAB':('af_bella+af_sky',1.12,1.1),'DUCK':('am_eric+bm_daniel',1.15,1.08),'BEAR':('am_adam+am_onyx',.96,.84),'SHEEP':('bm_lewis+am_echo',.98,1.1),'FOX':('am_liam',1.05,1.0),
   # NARR = Velvet's voice-over; PELLB = Pell inside a bubble, PELLM = Pell behind a door (4th value: extra ffmpeg filter)
   'NARR':('bm_george+bm_fable',.96,.96),'PELL':('bm_fable',.9,1.13),'PELLB':('bm_fable',.9,1.13,'lowpass=f=4200,equalizer=f=900:g=4:w=600,tremolo=f=7:d=0.12'),'PELLM':('bm_fable',.9,1.13,'lowpass=f=3800,equalizer=f=1800:g=4:w=1200'),'WICK':('bf_lily',1.08,1.1),'DOLLY':('bf_emma',1.12,1.08),
   # ep3
   'ODO':('bm_lewis+am_fenrir',1.02,.9),'TILDA':('af_nova+af_sky',1.06,1.05),'DOT':('af_bella+bf_isabella',1.14,1.15),'CLEM':('am_michael+am_onyx',.84,.84),'BRENDA':('af_heart+bf_isabella',.94,.9),
   # ep4 (a name ending in R = heard over the radio)
   'RUSK':('am_michael+am_fenrir',1.04,.93),'MARGOT':('bf_isabella+af_aoede',1.04,.97),'KIP':('am_puck',1.14,1.27),'PATIENCE':('af_kore+af_sarah',.98,1.03,'highpass=f=250,lowpass=f=7000,aecho=.8:.5:18:.25'),'SIM':('bm_george',.86,.8,'highpass=f=350,lowpass=f=3400,acrusher=bits=8:mix=.25'),
   # ep5 (V = the same person as voice-over; MAGSB/NOODLEB = huge in Tiny's memory, TINYS/MAGSS = small, NOODLEH = Noodle the hero; GWENP = Gwen on the phone)
   'MAGS':('bf_alice+af_nova',1.03,.97),'TINY':('am_michael+bm_daniel',.96,.83),'NOODLE':('am_eric+am_puck',1.22,1.14),'DROOP':('bm_daniel+bm_lewis',.95,.88),'GUARD':('bm_fable+am_michael',.84,.98),'NEWS':('bf_isabella',1.06,1.0,'highpass=f=350,lowpass=f=3600,equalizer=f=1700:g=4:w=1400'),
   'MAGSB':('bf_alice+af_nova',.95,.76,'bass=g=5,volume=1.1'),'NOODLEB':('am_eric+am_puck',1.0,.78,'bass=g=5'),'TINYS':('am_michael+bm_daniel',1.05,1.22),'MAGSS':('bf_alice+af_nova',1.1,1.25),'NOODLEH':('am_onyx+am_fenrir',.92,.82,'bass=g=4')}
V.update({ # ep6 (a name ending in W = whispered; KINGP into a pillow, KINGB in a barrel, KINGQ not shouting; MOSSM mumbling in his sleep)
   'THISTLE':('bm_daniel+am_echo',1.06,1.09),'JUNE':('af_sarah+bf_emma',1.04,1.0),'QUEEN':('bf_isabella+bf_alice',.96,.84),'KING':('bm_lewis+am_fenrir',1.08,1.2,'acompressor=threshold=.05:ratio=8:makeup=2,equalizer=f=2400:g=5:w=1800,volume=1.25'),
   'GUS':('bm_fable+am_michael',1.02,.94),'BRAM':('am_fenrir+bm_lewis',1.0,.82),'COW1':('bf_isabella+bf_alice',1.04,.92),'SHREW1':('bm_lewis+am_fenrir',1.08,1.26)})
V['KINGP']=V['KING'][:3]+('lowpass=f=1300,equalizer=f=700:g=6:w=500,volume=1.0',);V['KINGB']=V['KING'][:3]+('lowpass=f=2600,equalizer=f=500:g=5:w=300,aecho=.8:.6:35|70:.5|.3',);V['KINGQ']=('bm_lewis+am_fenrir',.94,1.16);V['MOSSM']=(V['MOSS'][0],.8,.88);V['DOLORESV']=V['DOLORES'];V['KINGW']=('bm_lewis+am_fenrir',.86,1.16)
V.update({ # ep7 (HAZELV = the page Hazel wrote, read in her voice; BERTM = Bert with a plaster over his mouth)
   'HAZEL':('bf_lily+bf_isabella',1.04,1.0),'HAZELV':('bf_lily+bf_isabella',.98,1.0),'RORY':('af_nova+am_puck',1.12,1.27),'MAYOR':('bm_george+am_onyx',1.05,.8),'MABEL':('af_bella+af_aoede',1.12,1.03),'OLIVE':('bf_alice+af_nicole',.9,.94),'HOB':('am_adam+am_michael',1.04,.88),'TWILL':('bf_emma+af_bella',1.08,1.14),
   'BERTM':('am_echo+bm_daniel',1.0,1.12,'lowpass=f=700,equalizer=f=350:g=6:w=300,volume=1.3')})
V.update({ # ep8 (NEWS8 = the 1950 newsreel; LEEK etc. unchanged)
   'REX':('am_fenrir+am_puck',1.2,1.09),'SLOANE':('af_kore+bf_emma',.94,.9),'WALTER':('bm_lewis+bm_george',.84,.93),'DASH':('am_liam+am_echo',1.3,1.1),'BISCUIT':('af_bella+af_sky',1.12,1.2),'ANT':('bm_daniel+am_fenrir',1.1,1.42),
   'LEEK':('af_sky',1.05,1.32),'ADV':('am_michael+bm_george',.88,.93),
   'NEWS8':('am_eric+bm_daniel',1.12,1.05,'highpass=f=420,lowpass=f=3000,equalizer=f=1500:g=6:w=1200,volume=1.1')})
V.update({ # ep9 (DAWN is one mayfly at five ages: A new, B noon, C afternoon, D evening, E = tomorrow's; F = shouting far away, BERTS = Bert half asleep)
   'DAWNA':('bf_emma+af_bella',1.14,1.3),'DAWNB':('bf_emma+af_bella',1.0,1.14),'DAWNC':('bf_emma+af_bella',1.02,1.0),'DAWND':('bf_emma+bf_isabella',.88,.93),'DAWNE':('af_bella+bf_emma',1.16,1.42),
   'PRIM':('af_heart+bf_isabella',1.06,.94),'NED':('bm_fable+am_puck',1.06,1.13),'WINNIE':('bf_isabella+bf_alice',.9,.72,'bass=g=5,aecho=.8:.5:60:.2'),
   'BERTS':('am_echo+bm_daniel',.94,1.08)})
V.update({ # ep10 (MOSSH = Moss inside a hat; PEGS = Peg heard from the bottom of the hat; PEGV = her letter; TAN = theatre loudspeaker)
   'MERV':('bm_lewis+bm_fable',1.06,1.1),'PEG':('bf_alice+bf_emma',1.06,.97),'LOR':('bm_daniel+am_fenrir',1.06,.97),'ABRA':('bm_fable+am_puck',1.06,1.24),'DABRA':('bf_lily+af_nova',1.08,1.18),'TUP':('bm_lewis+bm_george',.98,1.0),
   'TAN':('bf_isabella',1.0,1.0,'highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,aecho=.8:.5:70:.25,volume=1.05')})
V['MOSSH']=V['MOSS'][:3]+('lowpass=f=2300,equalizer=f=600:g=5:w=400,aecho=.8:.7:45|90:.5|.3,volume=1.25',);V['PEGV']=(V['PEG'][0],.98,.97);V['PEGS']=(V['PEG'][0],1.0,.84,'bass=g=5,aecho=.8:.6:90|180:.35|.2')
V.update({ # ep11 (COUNV = the Countess reading her list; MOSSF = Moss heard down a pipe)
   'COUN':('bf_emma+bf_alice',.98,.85),'HUR':('am_fenrir+am_michael',1.1,.95),'MIDGE':('bf_lily+af_sky',1.12,1.22),'CLIVE':('bm_daniel+am_adam',1.08,.98)})
V['COUNV']=(V['COUN'][0],.95,.85);V['MOSSF']=V['MOSS'][:3]+('highpass=f=300,lowpass=f=2600,aecho=.8:.6:110|230:.4|.25,volume=1.2',)
V.update({ # ep12 (BRAYV = Miss Bray telling how the town began)
   'BRAY':('af_heart+bf_emma',1.07,1.08),'STAN':('bm_george+bm_lewis',.97,.91),'JUDGE':('bf_alice+bf_lily',.97,1.26),'STILL':('am_eric+bm_lewis',1.05,1.08),'TROT':('bf_isabella+af_bella',1.0,.94)})
V['BRAYV']=(V['BRAY'][0],1.0,1.05)
V.update({ # ep13 (BERTC = Bert seizing up with cold; GUSTAS small, GUSTAT in the snow globe, GUSTAB/HUGHB as big as the sky; WX = the man on the radio; FOG = about the shed)
   'GUSTA':('af_bella+bf_alice',1.1,.91),'HUGH':('am_michael+am_eric',.86,.88),'WX':('bm_daniel+bm_fable',1.02,1.02,'highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,volume=1.1'),'FOG':('bm_fable+bm_lewis',.9,1.06,'lowpass=f=5000,aecho=.8:.5:90|190:.22|.12,volume=1.3'),
   'BERTC':('am_echo+bm_daniel',.6,.92)})
V['GUSTAS']=(V['GUSTA'][0],1.06,1.16);V['GUSTAT']=(V['GUSTA'][0],1.06,1.42,'highpass=f=300,aecho=.8:.5:22:.3,volume=1.05');V['GUSTAB']=(V['GUSTA'][0],1.02,.82,'bass=g=4,aecho=.8:.55:70|150:.25|.14');V['HUGHB']=(V['HUGH'][0],.86,.78,'bass=g=4,aecho=.8:.55:80|170:.25|.14')
V.update({ # ep14 (FERNB = inside the ball, FERND = her driver voice, FERNR/PLATTR = over the loudspeaker; FERNW whispers)
   'FERN':('bf_emma+af_bella',1.1,1.1),'PLATT':('bm_george+am_eric',1.08,.96),'AMB':('bm_fable+bm_lewis',1.02,.95),'BEAN':('bf_lily+af_sky',1.06,1.34),'PLUM':('bf_isabella+bf_emma',1.04,.84),'LEFTY':('am_onyx+am_michael',1.0,.9)})
V['FERNB']=V['FERN'][:3]+('lowpass=f=2700,equalizer=f=600:g=5:w=400,aecho=.8:.6:24|48:.4|.25,volume=1.3',);V['FERNW']=V['FERN'][:3];V['FERND']=('bf_emma+bf_isabella',.96,.98);V['FERNR']=V['FERND'][:3]+('highpass=f=330,lowpass=f=3600,equalizer=f=1700:g=5:w=1400,aecho=.8:.5:60:.2,volume=1.1',);V['PLATTR']=V['PLATT'][:3]+('highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,aecho=.8:.5:60:.2,volume=1.15',)
FARV='highpass=f=260,lowpass=f=3600,aecho=.8:.55:130|260:.28|.14'
for _n in('PRIM','NED'):V[_n+'F']=V[_n][:3]+(FARV,);V[_n+'R']=V[_n][:3]+('highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,volume=1.15',)
V['PIMR']=V['PIM'][:3]+('highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,volume=1.15',)
for _n in('THISTLE','JUNE','QUEEN','GUS','BRAM','BERT'):V[_n+'W']=(V[_n][0],V[_n][1]*.96,V[_n][2])
for _n in('MAGS','TINY','NOODLE'):V[_n+'V']=V[_n]
V['NOODLER']=V['NOODLE'][:3]+('highpass=f=300,lowpass=f=4000,equalizer=f=1700:g=4:w=1400,volume=1.1',)
V['GWENP']=V['GWEN'][:3]+('highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400',)
RAD='highpass=f=380,lowpass=f=3300,equalizer=f=1700:g=5:w=1400,volume=1.15'
for _n in('MOSS','RUSK','KIP','PATIENCE'):V[_n+'R']=V[_n][:3]+(RAD,)
GB={'FERN','FERNB','FERNW','FERND','FERNR','PLATT','PLATTR','AMB','BEAN','PLUM','GUSTA','GUSTAS','GUSTAT','GUSTAB','WX','FOG','BRAY','BRAYV','STAN','JUDGE','STILL','TROT','COUN','COUNV','MIDGE','CLIVE','MERV','PEG','PEGV','PEGS','LOR','ABRA','DABRA','TUP','TAN','DAWNA','DAWNB','DAWNC','DAWND','DAWNE','NED','NEDF','NEDR','WINNIE','SLOANE','WALTER','ANT','HAZEL','HAZELV','MAYOR','OLIVE','TWILL','THISTLE','THISTLEW','QUEEN','QUEENW','GUS','GUSW','KING','KINGP','KINGB','KINGQ','KINGW','COW1','SHREW1','DOLORESV','VELVET','DOLORES','NARR','PELL','PELLB','PELLM','WICK','DOLLY','MAGS','MAGSV','MAGSB','MAGSS','DROOP','GUARD','NEWS'}
items=json.loads(subprocess.run(['node','--input-type=module','-e',f"import I from './{ep}/story.js';console.log(JSON.stringify(I.map(i=>({{w:i.w,x:i.x,g:i.g,d:i.d}}))))"],capture_output=True,text=True,check=True).stdout)
def whisper(a,mix=.42):
    # stage whisper: the same spectral shape, spoken by breath noise, with a little of the real voice kept underneath
    n,h=2048,512;w=np.hanning(n);x=np.pad(a,(n,n));F=np.array([np.fft.rfft(x[i:i+n]*w) for i in range(0,len(x)-n,h)]);lm=np.log(abs(F)+1e-7)
    c=np.fft.irfft(lm,axis=1);L=110;c[:,L:-L]=0;E=np.exp(np.fft.rfft(c,axis=1).real);f=np.fft.rfftfreq(n,1/SR);E*=np.clip((f/900)**.75,.12,2.2)
    G=np.random.default_rng(3);ph=np.exp(2j*np.pi*G.random(E.shape));o=np.zeros(len(x));z=np.zeros(len(x))
    for i in range(len(E)):o[i*h:i*h+n]+=np.fft.irfft(E[i]*ph[i])*w
    o=o[n:n+len(a)];rm=lambda q:np.sqrt((q[abs(q)>.1*abs(q).max()]**2).mean()+1e-12);o=o/rm(o)*rm(a);y=o*(1-mix)*1.25+a*mix
    y=y/rm(a if 0 else y)*rm(a)*.92;return np.clip(y,-1,1)
k=None;os.makedirs(ep+'/vc',exist_ok=True);t=0;out=[];voice=[];env=[];srt=[]
def say(w,x):
    global k
    v,sp,p=V[w][:3];xf=','+V[w][3] if len(V[w])>3 else '';h=hashlib.md5(f'{V[w]}{x}{w if w[-1]==chr(87) else str()}'.encode()).hexdigest()[:12];f=f'{ep}/vc/{h}.wav'
    if not os.path.exists(f):
        k=k or Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin')
        st=sum(k.get_voice_style(q) for q in v.split('+'))/len(v.split('+'))
        X={'PEG|Abracadabra!':'Abra cadabra!','MERV|S...':'Sorry.','BERT|Wheeeeeeeee!':'Weeeee!'}.get(f'{w}|{x}',x) # said one way, written another
        a,sr=k.create(X,voice=st,speed=sp/p*(.56 if x=='Wheeeeeeeee!' else 1),lang='en-gb' if w in GB and x!='HORNS!' else 'en-us')
        nz=np.where(abs(a)>.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1400]
        if x=='S...':a=a[:int(.21*sr)]
        a[-600:]*=np.linspace(1,0,600);a=a*(.11/np.sqrt((a[abs(a)>.02]**2).mean()));sf.write('/tmp/a.wav',np.clip(a,-1,1),sr)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-af',f'asetrate={int(sr*p)},aresample={SR},highpass=f=70,treble=g=1.5:f=5000{xf}',f],check=True)
        if w[-1]=='W' and w[:-1] in V:sf.write(f,whisper(sf.read(f)[0],.5 if w=='KINGW' else .42),SR)
    return sf.read(f)[0]
q=lambda s:round(s*FPS)/FPS
for i in items:
    o={'t0':t}
    if i.get('w'):
        a=say(i['w'],i['x']);vs=q(t+(i.get('g') if i.get('g') is not None else .18));o['vs']=vs;o['ve']=vs+len(a)/SR;o['eo']=len(env);n=int(len(a)/SR*FPS)+2
        e=[float(np.sqrt((a[int(j*SR/FPS):int((j+1)*SR/FPS)]**2).mean())) if int((j)*SR/FPS)<len(a)-10 else 0 for j in range(n)];mx=max(e);env+=[round(min(1,x/mx*1.15),2) if x/mx>.12 else 0 for x in e]
        voice.append((vs,a));end=q(o['ve']+(i.get('d') if i.get('d') is not None else .22));srt.append((vs,o['ve'],i['x']))
    else:end=q(t+i['d'])
    o['t1']=end;t=end;out.append(o)
T=t;b=np.zeros(int((T+1)*SR))
for s,a in voice:j=int(s*SR);b[j:j+len(a)]+=a
sf.write(ep+'/voice.wav',b,SR);json.dump({'T':T,'frames':round(T*FPS),'items':out,'env':env},open(ep+'/timing.json','w'))
f=lambda s:f'{int(s//3600):02}:{int(s%3600//60):02}:{int(s%60):02},{int(s%1*1000):03}'
open(ep+'/captions.srt','w').write('\n'.join(f'{i+1}\n{f(s)} --> {f(e+.15)}\n{x}\n' for i,(s,e,x) in enumerate(srt)))
print('LENGTH',T,'=',int(T//60),'min',round(T%60,1),'s; lines',len(srt),'shots',len(out))
