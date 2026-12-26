#!/bin/bash
# sheet.sh ep1 first last [frac]  -> one still per shot number, tiled to ep1/sheet_first.jpg
cd "$(dirname "$0")";e=$1;f=${4:-.6};rm -rf $e/st;ts=$(python3 -c "
import json;I=json.load(open('$e/timing.json'))['items']
print(*[round(i['t0']+(i['t1']-i['t0'])*$f,2) for i in I[$2:$3]])")
node render.mjs $e stills $ts && (cd $e/st && ffmpeg -y -loglevel error -pattern_type glob -i '*.jpg' -vf "scale=480:-1,drawtext=text='%{eif\:n+$2\:d}':fontsize=34:fontcolor=yellow:box=1:boxcolor=black@.6:x=6:y=6,tile=4x7" -frames:v 1 ../sheet_$2.jpg)
