# How to make a long episode (10-12 min, 1920x1080, 24 fps)
Read PLAN.md, then ep1/story.js, ep1/sets.js and ep1/film.js in full: ep1 is the model. Never copy its jokes or plot.

1. `cd long; bash ../studio/setup.sh` if node_modules or models are missing; link them: `ln -sfn ../studio/node_modules node_modules; ln -sfn ../studio/models models`. pip: kokoro-onnx soundfile scipy faster-whisper.
2. Write `epN/story.js`. `L(who,text,opts)` is a spoken shot, `B(seconds,opts)` a silent one, `scene(set,positions,opts)` starts a scene. Aim for 150-165 lines and 230+ shots; cut 20% and re-read for rhythm.
   Options: c camera ('cu|mcu|ms|fs:NAME', 'two:A,B', 'wide', or [px,py,pz,tx,ty,tz,fov] or a pair of those for a move), a acts, f moods, lk look, to (who the speaker looks at), m moves, p position/state changes that stay, g pause before the line, d pause after, mu music cue, fx [[sound,seconds]], sh shake, fadeIn, fadeOut. Any other flag is read by the set's tick() or film.js.
3. `python3 tts.py epN` prints the length. It must be 10:00-12:00 with real story, never padding.
4. Sets in `epN/sets.js` (reuse spring, lobby, office from ep1 by importing; build at least four new ones). New acts go in ACT.
5. `./sheet.sh epN 0 28`, 28 56, ... and LOOK at every shot. `./pick.sh epN .7 12 40` for chosen ones. Usual faults: big Moss blocks a face, a head is cropped, a face in full profile, brown on dark.
6. `python3 mix.py epN` and `python3 check.py epN` (the transcriber misses one-word lines; longer unclear lines are real problems: turn the music down there).
7. `nohup ./build.sh epN > epN/build.log 2>&1 &` renders in parts, about two hours. Keep polling with sleeps under 10 minutes; if the machine stops, run it again and finished parts are kept.
8. `bash finish.sh epN` makes final.mp4 under 95 MB (the uploader's limit is 100 MB). Watch contact sheets of the finished file and score the checklist in PLAN.md terms: story, hook, faces, sound, pacing, runtime. Fix anything under 7.
   To fix shots after rendering: `python3 patch.py epN A B` re-renders shots A..B and splices them in, then run finish.sh again (about 12 minutes; run it with nohup).
   Moss's mouth sits low: in 'cu:MOSS' it is cropped when he is in water. Use 'mcu:MOSS',dy:-.2 there.
9. Three thumbnails like ep1_thumb/film.js, 1280x720 under 2 MB. Biggest contrast of feelings, almost no text.
10. `EP=N bash host.sh epN/final.mp4 name.mp4 thumb.jpg name.jpg` prints a public URL (branches long-0..3 are reused in turn by episode number; never touch media-*).
11. Upload with Windsor.ai (connector youtube, account 250947, upload_video): category_id "1", private with publish_at = the slot.py time, NO #Shorts, honest description saying AI tools were used in making it, 10-15 tags. made_for_kids must be decided truthfully from the finished video. Then update_video_thumbnail. Log it in long/log.json.
Limits: original characters only, no real people, brands or songs, advertiser friendly, no paid tools, never delete videos.
Notes from ep2: move a run-in-progress log out of git's way before `git pull --autostash` (it replaces build.log and progress looks frozen; the size of part_NN.tmp.mp4 still shows it). For people around water, put them on a deck BEHIND the pool facing us, so they can talk to the water and to camera. In front of a character on the left, `an` alone can put a neighbour in the way: check two-person close-ups. tts.py takes an optional 4th value (ffmpeg filter) for voices heard through doors or bubbles.
Notes from ep3: `an` ADDS to a camera angle that already follows the character's turn: to see a face that looks sideways use an near 0, not a big value. Moving scenery past a still car is cheap (ep3/sets.js 'road', five landscapes). Put props held in close-ups below the mouth. View finished parts as contact sheets while the rest renders, and queue patch.py for single shots after BUILT.
