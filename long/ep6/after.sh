cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep6/build.log; do sleep 5; done
grep -q FAILED ep6/build.log && bash build.sh ep6
python3 patch.py ep6 7 9 && python3 patch.py ep6 121 121 && echo PATCHED && bash finish.sh ep6 && echo FINISHED
