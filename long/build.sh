#!/bin/bash
# build.sh ep1 -> renders in 12 parts on 2 cores (about 90 min), then BUILT. Finished parts are kept: delete ep1/part_NN.mp4 to redo one.
cd "$(dirname "$0")";e=$1;n=$(python3 -c "import json;print(json.load(open('$e/timing.json'))['frames'])");K=12
part(){ [ -s $e/part_$(printf %02d $1).mp4 ] || node render.mjs $e video $(($1*n/K)) $((($1+1)*n/K)) $e/part_$(printf %02d $1).mp4; }
(for i in 0 2 4 6 8 10;do part $i;done) & (for i in 1 3 5 7 9 11;do part $i;done); wait
rm -f $e/l.txt;for i in $(seq 0 11);do f=part_$(printf %02d $i).mp4;[ -s $e/$f ]||{ echo FAILED $f;exit 1;};echo "file $f">>$e/l.txt;done;echo BUILT
