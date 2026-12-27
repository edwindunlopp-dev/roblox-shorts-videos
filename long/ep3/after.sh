cd /home/claude/roblox-shorts-videos/long
until grep -q -E "BUILT|FAILED" ep3/build.log; do sleep 10; done
python3 patch.py ep3 5 5 && python3 patch.py ep3 7 7 && python3 patch.py ep3 67 67 && python3 patch.py ep3 108 108 && bash finish.sh ep3 && echo ALLDONE
