# Case #003 SFX kit

All new files are original, synthesised in-house by `remotion/scripts/make_sfx_case003.py` (numpy/scipy, no third-party audio,
deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, peak-normalised to -3 dBFS.
Reused files are referenced in place (not copied); the signature three stay identical to Cases #001-#002.
Every file is logged in `brand/sound-credits.md`. No music bed. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G -- 'python3 scripts/make_sfx_case003.py'`.

| File | Scene | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
| poster_slap.wav | 1 | frame 0: WANTED poster slapped onto the pole + staple clack | 0.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `poster_slap` |
| convoy_pass.wav | 1 | the search convoy rolls past: cars hum, siren chirps, drone whine | 2.40 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `convoy_pass` |
| boop.wav | 1-11 | cartoon pop-in blip (GUESS cloud, labels, avatars, peeks) | 0.14 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `boop` |
| pole_bonk.wav | 2 | Mr. Sure hugs the pole: hollow wooden bonk | 0.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `pole_bonk` |
| paper_flap.wav | 2 | the poster flaps onto his face | 0.45 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `paper_flap` |
| paw_tap.wav | 2 | Proof's paw taps the poster | 0.12 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `paw_tap` |
| munch.wav | 3, 10 | munching (flowers, the leaf) | 0.75 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `munch` |
| bleat.wav | 3, 5, 6 | short smug sheep bleat | 0.62 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `bleat` |
| page_flip.wav | 3 | calendar flips back to SEPTEMBER | 0.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `page_flip` |
| bowl_clunk.wav | 5 | food bowl set down, kibble rattle | 0.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `bowl_clunk` |
| dust_poof.wav | 5 | she bolts: dust poof, zip, the bowl spins | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `dust_poof` |
| drone_buzz.wav | 6 | quadcopter whine (chase) | 2.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `drone_buzz` |
| western_sting.wav | 7 | western whistle sting (two notes) over a low twang | 1.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `western_sting` |
| tag_jingle.wav | 7, 10 | name tag / nameplate jingle | 0.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `tag_jingle` |
| hoofbeats.wav | 8 | galloping hooves on turf | 3.00 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `hoofbeats` |
| lasso_swish.wav | 8, 11 | rope loop swish (MISS!, the spin, the tail flick) | 0.45 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `lasso_swish` |
| lasso_snap.wav | 8, 11 | the rope lands and goes tight (snap + creak) | 0.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `lasso_snap` |
| sparkle.wav | 10 | fairy-light sparkle (random pings) | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `sparkle` |
| paper_slide.wav | 11 | Proof slides the photo across the desk | 0.55 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case003.py `paper_slide` |
| ../../../sfx/stamp_thud.wav (reused) | 5, 6, 11 | stamp thud (signature): FOOD/BACKUP FAILED, NO-GO, REPORTED, CASE #003 | 0.26 s | -3.0 dBFS | assets/sfx/make_sfx.py `stamp_thud()` (in-house) |
| ../../../sfx/wrong_buzz.wav (reused) | 2, 11 | wrong-answer buzz (signature): the pole hug, the lasso | 0.50 s | -3.0 dBFS | assets/sfx/make_sfx.py `wrong_buzz()` (in-house) |
| ../../../sfx/cat_chirp.wav (reused) | 2, 11 | cat chirp (signature): Proof's paw tap, the end | 0.63 s | -3.0 dBFS | Freesound #200336 by jsbarrett, CC0, https://freesound.org/people/jsbarrett/sounds/200336/ |
| ../../../sfx/whoosh.wav (reused) | 2-11 | whoosh: pop-ins, the lunge, the sun whip | 0.32 s | -3.0 dBFS | assets/sfx/make_sfx.py (in-house) |
| ../../../sfx/v2_chalk.wav (reused) | 11 | chalk scratch: PROOF 3 | 0.38 s | -3.0 dBFS | remotion/scripts/make_sfx_v2.py `chalk()` (in-house) |
| ../../002/sfx/record_scratch.wav (reused) | 3, 5 | record scratch: GOAT? -> SHEEP!, the hard cut after S02 | 0.45 s | -3.0 dBFS | remotion/scripts/make_sfx_case002.py `record_scratch` (in-house) |
