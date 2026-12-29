#!/bin/bash
# full.sh ep [frac] -> every shot of the episode on small sheets ep/full_0.jpg, full_1.jpg... (64 shots each)
cd "$(dirname "$0")";e=$1;f=${2:-.6};rm -rf $e/st $e/full_*.jpg;ts=$(python3 -c "
import json;I=json.load(open('$e/timing.json'))['items']
print(*[round(i['t0']+(i['t1']-i['t0'])*$f,2) for i in I])")
node render.mjs $e stills $ts;cd $e/st && ffmpeg -y -loglevel error -pattern_type glob -i '*.jpg' -vf "scale=240:-1,drawtext=text='%{eif\:n\:d}':fontsize=20:fontcolor=yellow:box=1:boxcolor=black@.6:x=3:y=3,tile=8x12" ../full_%d.jpg
