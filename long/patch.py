# python3 patch.py ep1 A B -> re-renders shots A..B (inclusive) and splices them into the part that holds them
import sys,json,subprocess as S
e,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);t=json.load(open(e+'/timing.json'));n=t['frames'];I=t['items'];f0=round(I[a]['t0']*24);f1=round(I[b]['t1']*24)
p=next(i for i in range(12) if f0<(i+1)*n//12);s=p*n//12;q=(p+1)*n//12;assert f1<=q,'crosses a part';P=f'{e}/part_{p:02}.mp4'
S.run(['node','render.mjs',e,'video',str(f0),str(f1),f'{e}/fix.mp4'],check=True)
S.run(['ffmpeg','-y','-loglevel','error','-i',P,'-i',f'{e}/fix.mp4','-filter_complex',f'[0:v]split[x][y];[x]trim=end_frame={f0-s},setpts=PTS-STARTPTS[A];[y]trim=start_frame={f1-s},setpts=PTS-STARTPTS[B];[1:v]setpts=PTS-STARTPTS[F];[A][F][B]concat=n=3','-c:v','libx264','-preset','veryfast','-crf','14','-g','48','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','24',f'{e}/tmp.mp4'],check=True)
c=lambda f:int(S.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','));print(c(P),c(f'{e}/tmp.mp4'));assert c(P)==c(f'{e}/tmp.mp4');S.run(['mv',f'{e}/tmp.mp4',P])
