# python3 check.py ep1 [file] -> compares what a listener would hear with the script, line by line
import sys,re,difflib,json;from faster_whisper import WhisperModel
import soundfile as sf,subprocess
ep=sys.argv[1];f=sys.argv[2] if len(sys.argv)>2 else ep+'/mix.wav'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ac','1','-ar','16000','/tmp/ck.wav'],check=True);f=sf.read('/tmp/ck.wav',dtype='float32')[0]
m=WhisperModel('base.en',compute_type='int8',cpu_threads=1);seg,_=m.transcribe(f,beam_size=2,word_timestamps=True,condition_on_previous_text=False)
W=[(w.start,re.sub(r'[^a-z0-9]','',w.word.lower())) for s in seg for w in s.words]
b=open(ep+'/captions.srt').read().strip().split('\n\n');bad=0;tot=0
sec=lambda s:sum(float(x)*y for x,y in zip(s.replace(',','.').split(':'),(3600,60,1)))
for q in b:
    n,t,x=q.split('\n',2);a,e=map(sec,t.split(' --> '));want=re.sub(r"[^a-z0-9 ]",'',x.lower()).split();got=[w for s,w in W if a-.5<=s<=e+.3]
    r=difflib.SequenceMatcher(None,' '.join(want),' '.join(got)).ratio();tot+=1
    if r<.6:bad+=1;print(f'{a:6.1f} {r:.2f} | {x} | {" ".join(got)}')
print('lines',tot,'unclear',bad)
