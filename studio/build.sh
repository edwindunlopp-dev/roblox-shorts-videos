#!/bin/bash
# usage: build.sh epN
set -e; cd "$(dirname "$0")"; e=$1; n=$(python3 -c "import json;print(json.load(open('$e/timing.json'))['frames'])"); h=$((n/2))
node render.mjs $e video 0 $h $e/a.mp4 & p=$!; node render.mjs $e video $h $n $e/b.mp4; wait $p
printf "file a.mp4\nfile b.mp4\n" > $e/l.txt; if [ -f $e/mix.py ]; then python3 $e/mix.py $e; else python3 mix.py $e; fi
ffmpeg -y -loglevel error -f concat -i $e/l.txt -i $e/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $e/final.mp4
