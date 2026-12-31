# ep61 is finished but NOT uploaded

Held on 2026-12-30 at about 17:00 Mountain: Windsor.ai refused the upload ("daily YouTube upload capacity is used up. It resets at midnight Pacific Time" = 1:00 AM Mountain). That day had 7 successful uploads, 2 of them full-length. Nothing reached YouTube and there is no log.json entry.

The video passed every check (picture, transcript, -14.4 LUFS, 1080x1920, 103.9 s). The next run should upload it instead of making a new Short:

1. Hosted file (66,226,028 bytes, storage branch media-1): https://raw.githubusercontent.com/edwindunlopp-dev/roblox-shorts-videos/96a203c50a79e0e7361d87b7fa8623b9622b307f/ep61.mp4
   If that link no longer works: `python3 tts.py ep61`, `./build.sh ep61`, `bash check.sh ep61`, `bash hosting.sh $PWD/ep61/final.mp4 ep61`.
2. Upload with category_id "1", made_for_kids false, private, publish_at = the slot from slot.py.
3. Add the log entry below with the real video_id, publish_at and video_url, then delete this file.

**Title:** In This Town, Nobody Can Say "When" 🧀 #Shorts #Roblox

**Description:**
I ordered the spaghetti. I think it's under there.

Who always gave you more than enough?

An original animated story about a small town with one impossible rule.

#Shorts #Roblox #Comedy

**Tags:** roblox, shorts, in this town, comedy, animation, funny, storytime, small town, siblings, animated story

**Logline for log.json:** RULE: nobody may say when (sign: NOBODY SAYS WHEN! (UNTIL HE DOES)). CATCHPHRASE: Say when! (shouted while the cheese never stops; at the turn Carla says it softly; then Oscar says it to her; last time it is about pepper). Oscar, 34, sells shovels; his big sister Carla owns the restaurant, he has had dinner there every night since he was nine and would just like to see a noodle. Proofs: neighbor wanted a push on the swing, that was in April (full loops); aunt wanted a splash of milk in her coffee, she has a dock now; uncle got a massage, he's nine feet long (rolling pin). Attempts: holds up his hand (she gives him a high five, Oscar-shaped hole in the wall), hides her cheese grater (she rents a wood chipper, the next town closes its schools), stays home (it comes down the chimney). REVEAL: the 'he' on the sign is Oscar. He was nine, she was nineteen, it was just them; the first night all she had was spaghetti and some cheese, she said say when and he never said it, so she figured it was not enough yet. But when the cheese stopped she put on her coat and went to work: 'I wasn't hungry, Carla. I just didn't want you to go.' 'So, was it enough?' 'It was enough the first night.' 'When.' After twenty five years she sits down; he grates for her, 'Say when', she doesn't, until around four in the morning. (Clues: UNTIL HE DOES on the sign and US. FIRST NIGHT. photo on the wall; her coat on the door in the flashback.) Payoffs: sign says HE SAID WHEN! (IT WAS PLENTY); neighbor got off the swing, at the top; uncle kept the extra feet, he likes the high shelf; Oscar finally sees his spaghetti, it was ravioli. Last joke: Carla doesn't do the cheese anymore. 'Pepper?' 'Say when!' and he sneezes. SETS: plaza table, swing set, aunt's kitchen, milk lake with dock, massage room, shovel stand, Carla's restaurant by day and night, wood chipper, next town's school, bedroom with fireplace, old apartment.

**Rechecked 2026-12-30, about 22:35 Mountain:** still held, no new upload attempt, because the refusal above lasts until 1:00 AM Mountain. The hosted link works (66,226,028 bytes, 1080x1920, 103.9 s, -14.4 LUFS) and the contact sheet is fine. No rebuild is needed: any run after 1:00 AM can do steps 2 and 3 directly. Next slot at that time: 2026-12-31 07:00.
