# contact sheets: every cut + ~.6 (or given times). usage: st.sh [times...]
cd "$(dirname "$0")/.."; T=($@); if [ ${#T[@]} = 0 ]; then T=($(python3 - <<'P'
import json,re
L={l['id']:l for l in json.load(open('ep35/timing.json'))['lines']};Q=lambda i:L[i]['s'];E=lambda i:L[i]['e']
c=[eval(m) for m in re.findall(r"^\[(0|[QE]\('\w+'\)[-+.\d]*),base",open('ep35/town.js').read(),re.M)]+[json.load(open('ep35/timing.json'))['T']]
print(*[round(a+(b-a)*.62,2) for a,b in zip(c,c[1:])])
P
)); fi
rm -f ep35/s_* ep35/sh*.jpg; n=${#T[@]}; h=$(((n+1)/2)); node render.mjs ep35 stills ${T[@]:0:$h} | grep -v '^[0-9.]* [0-9]*$' & node render.mjs ep35 stills ${T[@]:$h} | grep -v '^[0-9.]* [0-9]*$'; wait
cd ep35; ls s_*.jpg | sort -t_ -k2 -g > l1; for k in 0 1 2 3; do sed -n "$((k*18+1)),$((k*18+18))p" l1 | sed "s/.*/file '&'/" > l2; [ -s l2 ] && ffmpeg -y -loglevel error -f concat -i l2 -vf "scale=310:-1,tile=6x3" -frames:v 1 sh$k.jpg; done; rm l1 l2; ls sh*
