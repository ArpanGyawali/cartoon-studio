# Film F01 sound: music cue sheet (film v5, 2026-11-25; creator chose B after the A/B test)

Creator's decisions: free public-domain/CC0 music; first an A/B test. Principle: spotted music (a quarter of the film at most), never under punchlines, 11-13 dB below the voice, no lyrics.
Placement and mix: `remotion/scripts/f01_score.py` (row/line anchors, so it survives re-timing). Test clips: `renders/F01-music-test-A-no-music.mp4`, `-B-music.mp4`.

Licence: FreePD.com, "This music is all licensed CC0 1.0 Universal" (site closed 2025; evidence: `licences/freepd-home-wayback-20241231.html`, https://web.archive.org/web/20241231185827/https://freepd.com/). Files from the mirror https://a.ocv.me/pub/stuff/music/freepd/ on 2026-11-25. Log in brand/sound-credits.md if used in the released film.

| Row | Track (composer) | Where, and why |
|---|---|---|
| 1-2 | Comic Game Loop - Mischief (MacLeod) | sneaking; dies on the clink |
| 8-9 | same (title theme) | title card; stops dead before "Hold that thought." |
| 17 | Managing Mischief (Teoh) | the theft; stops before "Slight problem" |
| 19 | same | the stairs |
| 22 | Comic Game Loop | jaunty, home with her |
| 27 | Attic Secrets (Krux) | France panics; under the newsreel |
| 36 | Wakka Wakka (Teoh) | Picasso and the poet; cut dead for the courtroom |
| 44 | A Waltz For Naseem (dogsounds) | after "expensive tablecloth", a little sad |
| 45 | same | two years in a trunk |
| 54 | same | the red-silk reveal, sincere |
| 59-61 | Village Tarantella (MacLeod) | the Italian tour |
| 71 | Comic Game Loop | end scene, after the bell |

Silence on purpose: "You decide." and the ballot (one plink), the courtroom lines, rows 57-58, the closing question, the cold-open hold. Music is 17% of the film, 9-12 dB under any voice, -14.1 LUFS. Build: `f01_score.py`, then `remotion/scripts/film-master.sh` ( `-aac_coder fast -b:a 320k`, the default coder had a +2.8 dB glitch at 7:12.6).

## sha256 of the candidates
- 8f8ff32f7b52535ae90336c410f0cd26c8190869cb6ef4382b5fddc9b29eff53  Alls_Fair_In_Love.mp3
- 989363a9d03c6ac5a511cb6c5df6e64ae12e20c8917c6a4d2c02c74b93de23f2  A_Waltz_For_Naseem.mp3
- f2679ace3c1756ee30392e625f89ba5d0a57b8a5e95ec43744b7d13c2fbd9d53  Barroom_Ballet.mp3
- e90b8f67d668f2e561ba6ce822050d0bcd4303961cdc120ef377e692f7635a7f  Comic_Game_Loop_-_Mischief.mp3
- 00082677a2ca637d3b415a2afee1a2bad145adaf6b37c44fbf323605c8d84482  Drop_Point.mp3
- bd4edf542d4875e79de7aa70a2d64aaab84624b22c4bb60b311a2a8590a4fb0b  Managing_Mischief.mp3
- c6b4f91b7fe6c2e61c0cf98149d7c7173d65cfd85d685bbbbd8131d7f11238c8  Silly_Boy.mp3
- a1177d3d36e13236d0499113aa08e986136a1a98b8a1cec427e7f3d8492c1d4f  Vintage_Party.mp3
