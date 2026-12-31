# run after tts.py: finds every S that Silas whistles and stores the times in timing.json as tw=[[time,note,place]]
import json,os,numpy as np,soundfile as sf
D=os.path.dirname(os.path.abspath(__file__));tm=json.load(open(D+'/timing.json'));v,SR=sf.read(D+'/voice.wav');L={l['id']:l for l in tm['lines']}
def sib(i,n):
    l=L[i];a=v[int(l['s']*SR):int(l['e']*SR)];h=480;w=np.hanning(2*h);f=np.fft.rfftfreq(2*h,1/SR);r=[]
    for j in range(0,len(a)-2*h,h):
        p=abs(np.fft.rfft(a[j:j+2*h]*w))**2;r.append(p[f>4200].sum())
    r=np.convolve(r,np.ones(5)/5,'same');out=[]
    for _ in range(n):
        k=int(np.argmax(r));out.append(l['s']+(k+1)*h/SR);r[max(0,k-16):k+17]=0
    return sorted(out)
tw=[]
for i in('sil','a1s','nts','z2'):tw+=[[round(t,3),n,i] for t,n in zip(sib(i,2),(0,1))]
tw+=[[round(t,3),n,'s6'] for t,n in zip(sib('s6',3),(0,1,2))]
tw+=[[round(L['rule']['e']+d,3),n,'rule'] for d,n in((.16,0),(.40,1))]
tw+=[[round(L['a2']['e']+d,3),n,'a2'] for d,n in((.3,0),(.68,1))]
tw+=[[round(L['a3']['e']+d,3),n,'a3'] for d,n in((.12,0),(.42,1))]
tm['tw']=sorted(tw);json.dump(tm,open(D+'/timing.json','w'));print(tm['tw'])
