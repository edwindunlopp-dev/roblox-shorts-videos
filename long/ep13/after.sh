cd "$(dirname "$0")/.."
bash build.sh ep13 > ep13/build.log 2>&1
grep -q FAILED ep13/build.log && bash build.sh ep13 >> ep13/build.log 2>&1
bash finish.sh ep13 && echo FINISHED
