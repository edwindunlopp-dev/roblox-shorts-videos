# mot.sh ep n... -> six moments of each chosen shot, one row a shot (ep/mot.jpg)
cd "$(dirname "$0")";e=$1;shift;rm -rf $e/st;ts=$(python3 -c "
import json;I=json.load(open('$e/timing.json'))['items']
print(*[round(I[i]['t0']+(I[i]['t1']-I[i]['t0'])*f,2) for i in sorted(map(int,'$*'.split())) for f in(.05,.22,.4,.6,.78,.95)])")
node render.mjs $e stills $ts;cd $e/st && ffmpeg -y -loglevel error -pattern_type glob -i '*.jpg' -vf "scale=330:-1,tile=6x$#" -frames:v 1 ../mot.jpg
