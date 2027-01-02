# ep71 is finished but NOT on YouTube

Finished and checked on 2027-01-01. Windsor.ai refused the upload at 17:00 Mountain: "Windsor's daily YouTube upload capacity is used up. It resets at midnight Pacific Time" (1:00 AM Mountain). It was the 8th upload of that day (7 had gone through, both full-length videos included). The same thing happened to ep66 on 2026-12-31, also at the 8th.

Second run, 2027-01-01 22:23 Mountain: not attempted, because the limit above is in force until 1:00 AM Mountain (still 7 successful uploads that day). The hosted file was downloaded again: link works, size, specs, loudness and contact sheet good, nothing to rebuild (transcript not rerun). The next open slot was 2027-01-02 07:00. First check get_action_history that it is not up yet, then upload.

**Next run after 1:00 AM Mountain: upload this one instead of making a new episode.**
- The finished file is already hosted, so no rebuild is needed while this link answers (53659687 bytes):
  https://raw.githubusercontent.com/edwindunlopp-dev/roblox-shorts-videos/410cfda68ee8d288f46ae4c46efe55cbc4de0e3c/ep71.mp4
- If it does not: `TAIL=1.3 python3 tts.py ep71`, `./build.sh ep71`, `bash check.sh ep71`, `bash hosting.sh $PWD/ep71/final.mp4 ep71`.
- Run live.py, slot.py and the upload count again, and use the new slot. Then add the log entry below and delete this note.

Title: In This Town, Nobody Can Name Anything 🐔 #Shorts #Roblox
Description:
Hi. I'm 34. That's the whole introduction. Every morning the egg man leaves me a carton. Pearl brand.

What was the first animal you ever named?

An original animated story about a small town with one impossible rule.

#Shorts #Roblox #comedy
Tags: roblox, shorts, in this town, comedy, animation, roblox animation, roblox story, funny story, chicken, small town
category_id 1, languages en, made_for_kids false (adult narrator, theme of an old man's grief for a hen he never named, dry humor; not aimed at children).

Logline for log.json:
RULE: nobody may name anything (sign: NO NAMES! (SINCE THE CHICKEN); 'Nobody knows which chicken'). CATCHPHRASE: You'll get attached! (at the turn the egg man says it softly as the reason for the rule; then Pearl says it to him: 'You got attached.' 'Terribly.'; last time it is on the sign). The narrator has no name: 'Hi. I'm 34. That's the whole introduction.' She sells blank key chains; every morning the egg man leaves her a carton, 'Pearl brand'; one morning there was a chicken in it and she'd just like to call her something. Proofs: triplets (this one, that one, and the other one); the doctor says she has something, he's not allowed to say what; a hurricane nobody named left crying with a suitcase. Attempts: sneezes the name ('Ah. Ah. Agatha!' 'Bless you!', two weeks in a quarantine bubble); lets the hen write it down (chicken scratch); drives nine hours to a town where names are legal ('Name?' 'That's why I'm here.' 'No, ma'am. Yours.'). REVEAL: at night on her porch: he had a hen for eleven years who rode up front and never named her, 'I thought it would hurt less.' 'Did it?' 'No.' He still goes out at night to call her in and doesn't know what to yell. 'You named the eggs. Pearl.' 'That's not the eggs. That's you.' Every carton in the truck has a different name, one for every house: 'I thought it was a brand.' Only the hen died, long ago. (Clues: PEARL on the carton; JUNE on the triplets' porch carton; everybody wears a blank HELLO MY NAME IS sticker; small pink spots on Pearl from second 0.) Payoffs: sign says GO AHEAD. NAME IT! (YOU'LL GET ATTACHED ANYWAY); triplets are Truck, Big Truck, and Denise; it was chicken pox (the hen looks away); hurricane Linda moved in; he yells 'Doris!' and a feather comes down. Last joke: 'I'm Pearl. I'm 34. And this is... Agatha!' 'Bless you!', then the hen sneezes. SETS: plaza, porch house in three colors by day and night, doctor's office, country road by day, dusk and night, souvenir shop, names registry, egg truck front and back, chicken farm at dusk and night, quarantine bubble.
