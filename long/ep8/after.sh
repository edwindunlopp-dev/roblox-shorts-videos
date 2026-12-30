cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep8/build.log; do sleep 5; done
grep -q FAILED ep8/build.log && bash build.sh ep8 >> ep8/build.log 2>&1
python3 patch.py ep8 10 10 && python3 patch.py ep8 195 205 && echo PATCHED && bash finish.sh ep8 && echo FINISHED
