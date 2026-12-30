# python3 patch.py ep1 A B -> re-renders shots A..B (inclusive) and splices them into the part (or parts) that hold them
import sys,json,subprocess as S
e,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);t=json.load(open(e+'/timing.json'));n=t['frames'];I=t['items'];F0=round(I[a]['t0']*24);F1=round(I[b]['t1']*24)
c=lambda f:int(S.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','))
for p in range(12):
    s=p*n//12;q=(p+1)*n//12;f0=max(F0,s);f1=min(F1,q)
    if f0>=f1:continue
    P=f'{e}/part_{p:02}.mp4';S.run(['node','render.mjs',e,'video',str(f0),str(f1),f'{e}/fix.mp4'],check=True)
    A,B=f0>s,f1<q;k=A+B;g=[];o=''
    if k:g.append(f"[0:v]split={k}{'[x]' if A else ''}{'[y]' if B else ''}")
    if A:g.append(f'[x]trim=end_frame={f0-s},setpts=PTS-STARTPTS[A]');o+='[A]'
    g.append('[1:v]setpts=PTS-STARTPTS[F]');o+='[F]'
    if B:g.append(f'[y]trim=start_frame={f1-s},setpts=PTS-STARTPTS[B]');o+='[B]'
    S.run(['ffmpeg','-y','-loglevel','error','-i',P,'-i',f'{e}/fix.mp4','-filter_complex',';'.join(g)+f';{o}concat=n={k+1}','-c:v','libx264','-preset','veryfast','-crf','14','-g','48','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','24',f'{e}/tmp.mp4'],check=True)
    print(p,c(P),c(f'{e}/tmp.mp4'));assert c(P)==c(f'{e}/tmp.mp4');S.run(['mv',f'{e}/tmp.mp4',P])
