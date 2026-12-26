#!/bin/bash
# pick.sh ep1 frac n1 n2 ... -> stills of chosen shots
cd "$(dirname "$0")";e=$1;f=$2;shift 2;rm -rf $e/st;ts=$(python3 -c "
import json;I=json.load(open('$e/timing.json'))['items']
print(*[round(I[i]['t0']+(I[i]['t1']-I[i]['t0'])*$f,2) for i in sorted(map(int,'$*'.split()))])")
node render.mjs $e stills $ts;cd $e/st && ffmpeg -y -loglevel error -pattern_type glob -i '*.jpg' -vf "scale=480:-1,tile=4x7" -frames:v 1 ../pick.jpg
