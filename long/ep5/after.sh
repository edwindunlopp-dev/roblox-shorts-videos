cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep5/build.log; do sleep 5; done
grep -q FAILED ep5/build.log && bash build.sh ep5
python3 patch.py ep5 158 158 && echo PATCHED && python3 mix.py ep5 && bash finish.sh ep5 && echo FINISHED
