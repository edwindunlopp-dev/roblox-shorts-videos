# stills at every cut + .7
cd "$(dirname "$0")/.."; python3 - <<'P' > /tmp/ts
import json
L={l['id']:l for l in json.load(open('ep34/timing.json'))['lines']};Q=lambda i:L[i]['s'];E=lambda i:L[i]['e']
t=[1,Q('t1')+.4]+[Q('ban')+1.2]+[Q(i)+.9 for i in 'sil law car hye hil im gre ele one bes pur'.split()]+[Q('t2')+.4]+[Q('cop')+1.2,Q('duc')+1.7,Q('own')+.8,Q('own')+2.2,Q('jur')+.8,Q('t3')+.4]+[Q(i)+.9 for i in 'fre nig dot ask mur bak say did fun crd'.split()]+[E('crd')+1]
t+=[Q('lau')+.6,Q('lou')+.5,Q('lou')+1.8,Q('nic')+1,Q('sin')+.8,Q('frt')+.8,Q('kil')+.6,Q('ntf')+.4,E('ntf')+.8,E('ntf')+1.5,E('ntf')+2.7,Q('lik')+1.8,Q('leg')+.8,Q('okb')+1,Q('mar')+1,E('mar')+1,Q('cl2')+1,Q('tel')+.6,Q('bk2')+.7,Q('mu2')+.8,Q('tol')+.8,E('tol')+1.2,Q('imf')+.4,Q('end')+.5]
print(*[round(x,2) for x in t])
P
rm -f ep34/s_*; T=($(cat /tmp/ts)); n=${#T[@]}; h=$((n/2)); node render.mjs ep34 stills ${T[@]:0:$h} & node render.mjs ep34 stills ${T[@]:$h}; wait
cd ep34; ls s_*.jpg | sort -t_ -k2 -g > l1; for k in 0 1 2; do sed -n "$((k*20+1)),$((k*20+20))p" l1 | sed "s/.*/file '&'/" > l2; ffmpeg -y -loglevel error -f concat -i l2 -vf "scale=290:-1,tile=7x3" -frames:v 1 sh$k.jpg; done; rm l1 l2
