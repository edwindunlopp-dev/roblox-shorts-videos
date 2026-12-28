import json,sys,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
ep=sys.argv[1]
k=Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin')
V={'TOBY':('am_fenrir+am_michael+am_puck',1.07,1.0),'EMME':('bm_george+am_adam+am_onyx',.98,.93),'XPRT':('bf_lily+af_kore',.97,.96),'GARY':('am_echo+bm_fable',1.04,.98),'MIDW':('af_sarah+af_alloy',1.08,1.04),'GABE':('am_eric+am_fenrir+am_liam',1.09,1.0),'HOWD':('bm_lewis+am_adam+bm_george',.96,.92),'ROBI':('af_river+af_heart',1.22,1.0),'DEBB':('af_sarah+bf_emma',1.07,.95),'WHIS':('am_fenrir+am_adam',1.08,.98),'AUNN':('af_nova+af_sky',1.06,1.0),'TOLL':('am_onyx+am_liam',.95,.95),'FRAN':('af_kore+af_jessica',1.03,1.16),'AGNE':('bf_emma+bf_lily',.93,.98),'CRAI':('am_michael+am_puck',1.13,1.0),'MORR':('bm_george+bm_lewis',.98,.94),'LADA':('af_sky+af_nova',1.04,1.02),'LADB':('bf_alice+af_bella',1.04,1.0),'RACC':('am_puck+af_sky',1.0,1.3),'NINA':('af_jessica+af_kore',1.19,1.0),'SIDD':('bm_fable+am_michael',1.03,.92),'ALLL':('am_echo+am_adam',.95,.9),'MAIG':('am_puck+am_liam',1.05,1.05),'NEIB':('af_sky+af_sarah',1.03,1.04),'PETE':('am_fenrir+am_eric',1.1,1.02),'CONN':('bf_isabella+af_nova',1.02,.96),'KIDP':('af_sky+am_puck',1.0,1.2),'PAM':('af_aoede+af_jessica',1.04,1.04),'BURT':('bm_lewis+am_eric',.97,.97),'REPA':('am_onyx+am_echo',1.0,.93),'NEDD':('am_eric+am_michael',1.18,1.01),'DOLO':('af_kore+bf_isabella',.98,.95),'FITC':('bm_george+am_adam',.97,.94),'UNCL':('am_fenrir+bm_lewis',1.03,.98),'WAND':('af_kore+af_heart',1.05,1.03),'GINN':('bf_alice+af_sarah',.93,.92),'LLOY':('am_adam+bm_lewis',.98,.93),'GPS':('af_alloy+af_nova',1.02,.98),'DANA':('af_nova+af_heart',1.09,1.04),'BEV':('bf_emma+af_bella',.96,.94),'ODOC':('am_puck+bm_fable',1.05,1.06),'GDOC':('bm_lewis+bm_daniel',.98,.95),'GLEN':('am_puck+am_eric',1.12,.98),'JOAN':('af_heart+bf_emma',.93,.93),'PENG':('am_puck+af_sky',1.05,1.3),'RESQ':('bm_lewis+am_echo',1.0,.93),'YOUT':('am_liam+am_puck',1.0,1.0),'KIDG':('af_sky+af_bella',.98,1.15),'VIN':('am_eric+am_echo',1.1,1.0),'ABE':('am_adam+bm_daniel',.95,.92),'DAN':('am_liam+am_eric',.97,.97),'DANP':('am_liam+am_eric',.92,.97),'BARR':('am_echo+am_puck',1.12,1.11),'VERN':('am_adam+bm_george',.97,.98),'MARG':('af_sarah+bf_isabella',.97,.98),'MAMA':('bf_alice+af_nova',1.0,.98),'STU':('am_liam+am_michael',1.12,1.0),'DOTT':('bf_emma+af_aoede',1.03,.93),'HYEN':('am_onyx+bm_lewis',.84,.88),'HAZ':('af_kore+af_bella',1.08,1.05),'HUGO':('bm_fable+am_onyx',.98,.92),'MIME':('am_puck+am_fenrir',1.02,1.06),'ROZ':('af_alloy+af_jessica',1.14,1.03),'CLEM':('bm_lewis+am_michael',1.02,.92),'LOTT':('bf_emma+af_sarah',1.0,.98),'TEEN':('am_onyx+am_liam',.94,.95),'PAULA':('af_bella+af_nova',1.02,1.09),'MABEL':('af_nova+bf_emma',.92,.95),'GREG':('am_michael+am_adam',1.0,.95),'ZACH':('am_puck+am_adam',1.02,.95),'RUDY':('am_eric+am_puck',1.1,1.0),'OTTO':('bm_george+am_onyx',.97,.9),'LOU':('am_fenrir+am_puck',1.08,1.02),'NORM':('am_adam+am_onyx',1.0,.92),'STAR':('af_nova+af_bella',1.06,1.0),'MARN':('af_sarah+af_heart',1.09,1.02),'HATT':('bf_isabella+bf_alice',.94,.94),'RAY':('am_michael+am_onyx',.97,.95),'ARLO':('am_michael+am_liam',1.1,1.03),'ALMA':('bf_emma+af_kore',.92,.93),'BABY':('am_onyx',.9,.86),'ALIEN':('bm_lewis',.9,1.16),'DALE':('bm_fable',1.25,1.0),'BOONE':('am_onyx',1.05,.93),'MOM':('af_aoede',.92,.92),'DOC':('bm_lewis',1.08,1.0),'MAG':('af_river',1.09,1.02),'POP':('bm_lewis',.97,.9),'FIRE':('am_fenrir',1.08,1.05),'PILOT':('am_liam',.98,1.0),'DET':('am_onyx',1.02,.98),'CAL':('am_echo',1.15,1.02),'EARL':('am_adam',1.0,.88),'GUY':('am_fenrir',1.08,1.03),'GWEN':('af_sarah',1.06,1.04),'LEN':('bm_george',.96,.93),'FAY':('af_alloy',.95,.94),'BALL':('am_fenrir',1.06,1.0),'TESS':('af_jessica',1.07,.97),'EDIE':('bf_emma',.9,.9),'HANK':('am_michael',.95,.92),'BAKER':('bm_fable',1.0,.93),'GIL':('am_eric',1.1,1.0),'OPAL':('bf_alice',.95,.95),'THEO':('am_liam',1.07,.99),'HAL':('bm_lewis',.98,.95),'JOSIE':('af_nova',1.0,.95),'KID':('af_sky',1.12,.95),'SHEEP':('bm_daniel',.92,.95),'WES':('am_puck',1.12,.99),'ROSA':('af_heart',1.0,.98),'PAIR':('am_puck',1.08,.99),'MILES':('bm_george',1.24,1.02),'WINNIE':('bf_lily',1.0,.95),'CLERK':('af_kore',1.0,1.0),'NORA':('af_aoede',1.08,1.0),'MAYOR':('am_onyx',1.0,.93),'KEV':('am_michael',.97,.92),'JUDGE':('bf_isabella',.93,.95),'BEA':('af_bella',1.15,1.0),'WALT':('am_adam',.92,.9),'ANN':('af_kore',.92,.93),'NEGO':('bm_fable',1.0,.95),'DAD':('am_echo',.9,.95),'BOTH':('am_fenrir',1.0,1.0),'NEIL':('am_fenrir',1.12,1.0),'DEAN':('am_eric',.95,.95),'PEG':('af_sarah',.95,.93),'COP':('am_adam',.98,.92),'JUNE':('af_heart',1.13,1.0),'IDA':('bf_isabella',.88,.92),'CHIEF':('am_fenrir',1.0,.96),'GRANPA':('am_onyx',.92,.93),'DRIVER':('am_echo',1.1,.96),'GRANB':('af_kore',.9,.94),'GRAN':('bf_emma',.95,1.0),'TOWN':('am_puck',1.15,1.0),'NARR':('am_michael',1.17,1.0),'DZ':('am_adam',.88,.84),'BIG':('am_michael',.93,.96),'COPY':('am_liam',1.03,1.0),'OUT':('am_adam',.98,.95),'REAL':('am_liam',1.0,.95),'PENNY':('af_sarah',1.14,1.1),'DASH':('am_eric',1.14,1.06),'CHEF':('bm_lewis',1.14,1.02),'HOUSE':('am_onyx',1.0,.74),'LARRY':('am_echo',1.15,1.12),'NORI':('af_nova',1.12,1.08),'TUCK':('am_puck',1.12,1.24),'VEX':('bm_fable',1.12,1.0),'GUS':('am_echo',1.0,.9),'MOON':('bm_george',.92,.8),'JUNO':('af_heart',1.12,1.03),'DOT':('af_sky',1.1,1.2),'BLAZE':('am_fenrir',1.12,1.04),'FINN':('am_michael',1.12,1.08),'ZAP':('am_adam',1.05,.94),'DARK':('am_liam',.9,.86),'ZIP':('am_liam',1.08,1.08),'MIA':('af_sky',1.12,1.08),'HOST':('bm_george',1.05,.86),'GUARD':('am_adam',.95,.74),'KYLE':('am_puck',1.2,1.06),'BEN':('am_michael',1.08,.97),'LILY':('af_bella',1.12,1.06),'MAX':('am_puck',1.12,1.10),'CAPY':('am_onyx',.92,.95),'BOSS':('am_fenrir',1.0,.74)}
SR=48000;t=0;out=[];parts=[]
for i,l in enumerate(json.load(open(ep+'/script.json'))):
    v,sp,p=V[l['who']];sp=l.get('sp',sp);p=l.get('p',p)
    if '+' in v: v=sum(k.get_voice_style(q) for q in v.split('+'))/len(v.split('+'))
    a,sr=k.create(l['text'],voice=v,speed=sp/p if l['who']!='BOSS' else 1.25,lang='en-gb' if l['who'] in ('DALE','DOC','MILES','WINNIE','OPAL','LEN') else 'en-us')
    nz=np.where(abs(a)>.012)[0];a=a[max(0,nz[0]-l.get('pre',400)):nz[-1]+l.get('post',1200)]
    if 'post' in l: a[-1200:]=a[-1200:]*np.linspace(1,0,1200)
    sf.write('/tmp/a.wav',a,sr)
    af=f'asetrate={int(sr*p)},aresample=48000'
    if l['who']=='BOSS': af+=',bass=g=7,aecho=0.8:0.6:45:0.25'
    if l['who']=='HOST': af+=',bass=g=5,flanger=depth=3:speed=0.6,aecho=0.8:0.6:38|75:0.3|0.18'
    if l['who'] in('GUARD','DARK','DZ','MOON','HOUSE'): af+=',bass=g=6,aecho=0.8:0.6:60:0.3'
    if l['who'] in('OUT','GPS','HANK','MIME','DANP'): af+=',highpass=f=320,lowpass=f=3300,acompressor=threshold=0.1:ratio=4,volume=1.4'
    if l['who']=='ALIEN': af+=',flanger=depth=5:speed=4,aecho=0.8:0.6:30|55:0.4|0.25'
    if l.get('echo'): af+=',bass=g=5,aecho=0.8:0.7:60|130:0.35|0.2'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-af',af,'-ac','1','/tmp/b.wav'],check=True)
    b,_=sf.read('/tmp/b.wav');b=b/abs(b).max()*.85
    if l['who']=='BOTH':  # the two brothers in unison
        a2,sr2=k.create(l['text'],voice='am_eric',speed=.95,lang='en-us');nz=np.where(abs(a2)>.012)[0];a2=a2[max(0,nz[0]-400):nz[-1]+1200]
        c=np.interp(np.arange(0,len(a2),sr2/SR/1.05),np.arange(len(a2)),a2);c=c/abs(c).max()*.7;z=np.zeros(max(len(b),len(c)+1500));z[:len(b)]+=b;z[1500:1500+len(c)]+=c;b=z/abs(z).max()*.85
    if l['who']=='PAIR':  # Wes and Rosa in unison
        a2,sr2=k.create(l['text'],voice='af_heart',speed=1.05,lang='en-us');nz=np.where(abs(a2)>.012)[0];a2=a2[max(0,nz[0]-400):nz[-1]+1200]
        c=np.interp(np.arange(0,len(a2),sr2/SR),np.arange(len(a2)),a2);c=c/abs(c).max()*.85;z=np.zeros(max(len(b),len(c)+900));z[:len(b)]+=b;z[900:900+len(c)]+=c;b=z/abs(z).max()*.85
    if l.get('crowd'):
        z=np.zeros(len(b)+9000);z[:len(b)]+=b
        for q,off in ((.86,2600),(1.18,5200),(1.4,1300),(.74,4000)):
            c=np.interp(np.arange(0,len(b),q),np.arange(len(b)),b);m=min(len(c),len(z)-off);z[off:off+m]+=c[:m]*l.get('cg',.33)
        b=z/abs(z).max()*.85
    t=l['at'] if 'at' in l else t+l['gap'];l['s']=round(t,3);l['e']=round(t+len(b)/SR,3);parts.append((int(t*SR),b));t=l['e'];out.append(l)
T=t+out[-1].get('tail',3.0)
tr=np.zeros(int(T*SR)+SR)
for s,b in parts: tr[s:s+len(b)]+=b
tr=tr[:int(T*SR)]
sf.write(ep+'/voice.wav',tr,SR)
n=int(T*30);env=[float(np.sqrt(np.mean(tr[int(i*1600):int(i*1600)+1600]**2)+1e-9)) for i in range(n)]
m=max(env);env=[round(min(1,e/m*1.5),2) for e in env]
json.dump({'T':T,'frames':n,'lines':out,'env':env},open(ep+'/timing.json','w'))
for l in out: print(l['s'],l['e'],l['who'],l['text'])
print(T)
