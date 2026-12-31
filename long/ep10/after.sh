cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep10/build.log; do sleep 5; done
grep -q FAILED ep10/build.log && bash build.sh ep10 >> ep10/build.log 2>&1
python3 patch.py ep10 170 173 && bash finish.sh ep10 && echo FINISHED
