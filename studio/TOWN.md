# "In this town..." format (the owner's chosen format since 2026-12-24; replaces everything older)

Every new episode is a narrated absurd-town story, 75-110 seconds. ep13 is the model: read `ep13/script.json`, `ep13/town.js` and `ep13/mix.py` in full before writing.

## Script recipe
1. **Line one is the rule:** "In this town, nobody is allowed to say goodbye." One impossible rule, clear in three seconds, that secretly describes something real (goodbyes, being on time, apologizing, group chats, being fine).
2. **Catchphrase** the whole town shouts (2-4 words, `"shout":1,"crowd":1`). Use it 4-5 times; each time it means something slightly different.
3. **Three quick proofs,** one sentence each, ordinary first half, absurd second half. Specific beats random: "since Tuesday", "in 2019", "a casserole".
4. **"I'm NAME. I'm 34."** A plain, tired adult narrator who wants one small thing the rule forbids.
5. **Three attempts, each worse,** 2 lines each. The town is always kind about it. Never mean.
6. **The turn:** night, one other person, quieter. They explain why the rule exists.
7. **The reveal,** in one object or one line, that changes what the rule meant. It must be planted earlier (Gus's suitcase).
8. **The rule breaks:** the sign changes, the three proofs pay off one by one.
9. **Last joke** brings the catchphrase back and loops to the start.
Write it out and cut 20% before voicing. If the reveal does not make you feel something, pick another rule.

**Every episode: new rule, new narrator (name, face, voice, job), new catchphrase, new reveal, and at least two new sets.** The town, its people and its big sign may return; that is the series. Never reuse a joke, a reveal shape or an attempt from `log.json`.

## Limits
- Original jokes, names and characters. The owner's two sample videos are for format only: never copy their lines, premises or characters.
- No real people, streamers or celebrities, by name, face or catchphrase. No song lyrics. No Roblox logo or Roblox-owned characters.
- No vapes, drugs, alcohol, smoking or gambling as jokes: this look also reaches children. Mild adult humor is fine; no slurs, no strong swearing.
- Death can appear lightly (a fake funeral), never self-harm.

## Kit (`town/kit.js`)
- Time comes from line ids: `Q('id')` start, `E('id')` end. `run([[startTime, fn(t,u)], ...],{capY})`: cut every 1.5-3 s; `u` is seconds into the shot.
- `person({...})` then each frame `k.put(x,y,z,ry)` first, then `walk sit wave cheer hold`, then `k.face({eye,mouth,m,lx,ly,brow,mad,worry})`. Eyes: normal tired wide closed happy sad. Mouth: flat smile open o frown grin. `m:talk(t,'NARR')` moves the lips. Faces +z.
- `crowd(n)`, `sign.set(key,draw)` with `stroke()`, `shop()`, `tree()`, `bench()`, `text()`/`panel()` for any written prop, `time({night,dusk})`, `lamp` (warm light at night; set intensity and position), `light(x,y,z)` centers the shadows: call it in every shot.
- Interiors sit far away (x=200, 300...) with `town.visible=false`. Hide every prop at the start of each shot (`base()` in ep13).
- Framing at fov 38-40: one person waist-up 7-8 units away, full figure 14, two people side by side 11-12, the big sign 15+. Look at `sheet.sh` stills of EVERY shot; check nobody blocks the face that matters and no text is cut.
- One-word captions are automatic. Long sentences drift, so keep each script line under 4 s.

## Voices and sound
- `NARR` am_michael. Vary the narrator between episodes (am_puck, am_fenrir, af_heart, af_bella, bm_george) by adding a new `who` in `tts.py` and using it in `talk()`.
- `town/sound.py`: `bounce(a,b)` is the town tune; vary its tune and bpm. Night scenes: `piano` and `pad`. `town/laugh.py` (exec it after sound.py) has tested laughs, crowd laughter and duck quacks. Go silent for a beat before the big line. End with `finish()`.

## Build
`TAIL=1.3 python3 tts.py epN` → write `epN/town.js` → `bash sheet.sh epN ...` → `nohup ./build.sh epN > epN/build.log 2>&1 &`, then poll with short sleeps until `BUILT` (5-15 min) → `bash check.sh epN` → look at `epN/f.jpg`.

## Title
The rule itself, no more than 70 characters, plus one emoji at most: "In This Town, Nobody Can Say Goodbye 😭 #Shorts #Roblox". TikTok uses the same words.
