cd "$(dirname "$0")/.."
until grep -q -E "BUILT|FAILED" ep4/build.log; do sleep 10; done
grep -q FAILED ep4/build.log && bash build.sh ep4
python3 patch.py ep4 0 11 && python3 patch.py ep4 33 37 && python3 patch.py ep4 62 62 && echo PATCHED
