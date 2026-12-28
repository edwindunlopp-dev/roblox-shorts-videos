# Roblox Shorts studio: how to make one episode

> **START HERE: every new episode uses the "In this town..." format in `TOWN.md` (owner's decision, 2026-12-24).** Where this guide and TOWN.md disagree on story, look, length, captions, titles or build steps, TOWN.md wins. The Last Player series is finished: do not continue it. This guide still rules on the live check, slots, audience check, hosting, upload, log and TikTok.

The owner approved the animated style of ep2, ep3 and ep4. He wants original Roblox stories with **complex plots**: competitions, heroes, rivals, twists, cliffhangers and multi-part series. He rejected a capybara lead: every cast is Roblox-style players with usernames.

## Pipeline (run inside `studio/`)
1. `bash setup.sh`
2. Write `epN/script.json`: list of `{id, who, text, gap}` (`gap` = silence before the line; optional `at`, `p` pitch, `sp` speed, `crowd`, `echo`). Voices live in `V` in `tts.py`; add a new `who` there AND a caption colour in `COL` in `mk.py`.
3. `python3 tts.py epN` prints each line's start/end. Leave 1-4 s gaps for action.
4. Write `epN/body.js` (sets, cast, `CUE`, `pose(t)`), `epN/ui.js` (`under(t)`, `over(t)` 2D overlays) and `epN/mix.py` (effects + original music, timed to the same cues). Read ep4 and ep2 first and reuse their code.
5. `python3 mk.py epN`, then `bash sheet.sh epN t1 t2 ...` with 25+ times and LOOK at `epN/sheet.jpg` (8x4 grid). Fix framing. Repeat until every shot reads.
6. `./build.sh epN` (4-6 min; give it a 600 s timeout), then `bash check.sh epN` and LOOK at `epN/f.jpg`.

## Rig
- `kid({shirt,pants,shoe,skin,hair,pack?})` returns `{g,b,up,lg[2],ar[2],hd,ey[2],br[2],mo,soot,ex}`; attach hats to `ex`, clothes to `up`. Height about 3.4 with hair, faces +z.
- Each frame call `rk(k,{x,y,z,ry,rx,rz,s})` first (resets pose), then `run`, `flail`, `shock`, `brow(k,a,y)` (**a>0 angry, a<0 worried**).
- `box(w,h,d,color|material,x,y,z,parent,radius)`, `grp(parent,x,y,z)`, `M(color,emissive)`, `P(...)` particle (max 260 a frame), `burst(...)`, `look(px,py,pz,tx,ty,tz,fov)`, `shake(a,t)`, `talk(t,who)`.
- Helpers `ss` smoothstep, `pr` clamped progress, `back` overshoot, `lerp`, `hash`.

## Lessons
- Vertical frame is narrow: two characters need the camera 8.5-11 units away at fov 46; a close-up needs 6-7 at fov 42.
- Captions sit at y=1395: keep faces above y=1150 by aiming the camera slightly low. Keep name tags off faces. Keep particles behind faces.
- Cut about every 1.5-2 s. First line within 0.1 s, first big action within 2-3 s. 35-55 s total.
- Avoid "Ew" and very fast lines: the check transcript must match the script closely.
- End on a twist, and in a series on a question.

## Audience: teens and adults (owner's decision, 2026-12-23)
Every NEW video is written for teens and adults who grew up on Roblox, not for children. ep2 to ep7 were made in the older kid-friendly style: reuse their code, not their tone or palette.
- **Stories:** betrayal, mystery, moral choices, unreliable narrators, slow-burn dread, twists that reward a second watch. Trust the viewer; do not explain the joke or the lesson.
- **Humor:** dry, ironic, nostalgic. 2008-2016 servers, trading scams, abandoned games, friends who went offline in 2014, power-hungry admins, grinding, group drama, adult life creeping in (jobs, rent, exams). No slapstick for its own sake, no baby talk, no "yay we learned something".
- **Look:** cinematic. Low key light, one strong accent color, fog, silhouettes, rain, night, neon or sunset. Avoid toy-bright primary palettes, big cute eyes and candy sets. Slower holds are fine when tension needs them.
- **Voices:** natural adult deliveries. Avoid squeaky or cartoonish pitch (`p` above 1.12).
- **Titles:** intriguing and grown-up, at most one emoji.
- **Still within limits:** tense is fine; no gore, sexual content, slurs, self-harm, real people or shock for its own sake.
- **Audience check, every upload:** `made_for_kids` must be TRUE to the finished video. Ask: do its subject, characters, language and look aim at children under 13? If no, upload with `made_for_kids` false. If it still plays like a kids' cartoon, rework it; if it cannot be reworked, upload it with `made_for_kids` true and say so in the report. Never mark a kids' video as not for kids to get comments or better ads.
- A short, natural question at the end is fine now that comments are on. No begging for likes.

## Story choice
- Run `python3 slot.py` BEFORE choosing the story. A series part may only take a slot after the previous part's publish time; slot.py says whether it is allowed. This overrides any instruction that a part is due.
- The owner wants 8 a day from 2026-12-23. That day: 9:00, 14:00 and 17:00 were made by hand; the runs fill 10:00, 12:30, 15:30, 18:30 and 20:00.

## Quality bar: skip the slot rather than publish something weak
- New premise, new set or new colour world, new central gag or twist each time. Read `log.json` and never repeat a story, or a set in two episodes running. YouTube removes monetization from repetitive, template-style AI video.
- Original characters only: no Roblox logo, no Roblox-owned characters or items, no characters, music or names from other games, films or shows, no real people.
- No gore or cruelty for its own sake, no begging for likes, no Robux giveaways or "free Robux".

## Publish
- **Live check first:** `python3 live.py` asks YouTube directly and beats the Windsor data, which can be hours old. If it prints STOP, upload nothing and tell the owner.
- `python3 slot.py` gives the next open time. `bash hosting.sh $PWD/epN/final.mp4 epN` gives a public URL. Storage branches `media-0` to `media-29` are reused in turn; TikTok still needs the file, so do not touch them otherwise.
- Upload with Windsor.ai: connector `youtube`, account `250947`, action `upload_video`; `category_id` "1", `made_for_kids` false after the audience check above, `privacy_status` "private", `publish_at` = the slot. Title under 100 characters, true to the video, ending `#Shorts #Roblox`. Never claim that no AI was used.
- **The log entry must include `video_url`** (the hosting.sh URL) next to `video_id` and `publish_at`. A separate task posts the same video to TikTok after its YouTube time, using `tiktok.py`. Do not post to TikTok from this run.
- Other runs also change `log.json`: `git pull --rebase` right before you push, and keep their entries.
- Add the episode to `log.json` and push `script.json, body.js, ui.js, mix.py`, `log.json`, `tts.py` and `mk.py` to `main`.

## Daily limit (owner's decision, 2026-12-28)
Windsor.ai accepted only 9 uploads a day on 2026-12-27, so the plan is 7 Shorts and 2 full-length videos. Full-length videos come first. The day resets at 1:00 AM Mountain. The 18:30 slot was dropped because a full-length video goes out at 19:00. A Short held back by the limit replaces the next new one; it is not made up with an extra one.
