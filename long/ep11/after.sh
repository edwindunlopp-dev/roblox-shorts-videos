cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep11/build.log; do sleep 5; done
grep -q FAILED ep11/build.log && bash build.sh ep11 >> ep11/build.log 2>&1
bash finish.sh ep11 && echo FINISHED
