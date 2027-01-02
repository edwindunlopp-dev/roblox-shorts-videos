cd "$(dirname "$0")/.."
bash build.sh ep14 > ep14/build.log 2>&1
grep -q FAILED ep14/build.log && bash build.sh ep14 >> ep14/build.log 2>&1
bash finish.sh ep14 && echo FINISHED
