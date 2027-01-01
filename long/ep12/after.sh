cd "$(dirname "$0")/.."
bash build.sh ep12 > ep12/build.log 2>&1
grep -q FAILED ep12/build.log && bash build.sh ep12 >> ep12/build.log 2>&1
bash finish.sh ep12 && echo FINISHED
