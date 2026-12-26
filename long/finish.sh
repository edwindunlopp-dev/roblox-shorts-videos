#!/bin/bash
# finish.sh ep1 -> joins the parts, adds sound, encodes once to under 95 MB
cd "$(dirname "$0")";e=$1;D=$(python3 -c "import json;print(json.load(open('$e/timing.json'))['T'])");V=$(python3 -c "print(int(88*8*1024*1024/$D/1000-192))")
P="-c:v libx264 -preset medium -b:v ${V}k -maxrate $((V*4))k -bufsize $((V*8))k -g 48 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -passlogfile $e/pass"
ffmpeg -y -loglevel error -f concat -i $e/l.txt $P -pass 1 -an -f null /dev/null
ffmpeg -y -loglevel error -f concat -i $e/l.txt -i $e/mix.wav -map 0:v -map 1:a $P -pass 2 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $e/final.mp4
ls -la $e/final.mp4;ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration,size -of compact $e/final.mp4
