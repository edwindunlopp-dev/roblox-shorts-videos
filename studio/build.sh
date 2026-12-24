#!/bin/bash
# usage: build.sh epN   Renders in 4 parts on 2 cores. Takes 5-15 min: run it in the background and wait for "BUILT" in epN/build.log
cd "$(dirname "$0")"; e=$1; n=$(python3 -c "import json;print(json.load(open('$e/timing.json'))['frames'])"); rm -f $e/p?.mp4 $e/final.mp4
part(){ node render.mjs $e video $(($1*n/4)) $((($1+1)*n/4)) $e/p$1.mp4; }
(part 0; part 1) & (part 2; part 3); wait
for i in 0 1 2 3; do [ -s $e/p$i.mp4 ] || { echo "FAILED part $i"; exit 1; }; done
printf "file p0.mp4\nfile p1.mp4\nfile p2.mp4\nfile p3.mp4\n" > $e/l.txt
if [ -f $e/mix.py ]; then python3 $e/mix.py $e; else python3 mix.py $e; fi || { echo FAILED mix; exit 1; }
ffmpeg -y -loglevel error -f concat -i $e/l.txt -i $e/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $e/final.mp4 && echo BUILT
