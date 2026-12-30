cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep9/build.log; do sleep 5; done
grep -q FAILED ep9/build.log && bash build.sh ep9 >> ep9/build.log 2>&1
bash finish.sh ep9 && echo FINISHED
