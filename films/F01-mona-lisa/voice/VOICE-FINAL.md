# Film F01 voices: FINAL (script v1.2 -> v1.3, 2026-11-23/24)

Stage 6 of the film skill ("Final voices first"), from the approved `films/F01-mona-lisa/script-v1.2.md`. Replaces the
temporary table-read voices (`VOICE.md`, `TABLEREAD.md`). **I can't listen.** Every judgement below comes from ASR
(faster-whisper medium.en), pitch (pyin), speaker embeddings (Chatterbox's voice encoder), timing and level
measurements. A person has to listen through `voices-v1.mp3` once before the rough cut.

All voices are synthetic: Chatterbox standard (chatterbox-tts 0.1.7, pinned, MIT) voice transfer from Kokoro-82M
(Apache-2.0) refs rendered by `voice/tts.py` (sha256 manifest, hard fail, no fallback voice). No real person cloned, never
the creator's voice. Accents light, never the joke.

## Files
| What | Where |
| --- | --- |
| Final line files (one per line, 48 kHz / 24-bit, mastered) | `remotion/public/films/F01/voice/<line id>.wav` |
| Manifest (text, TTS text, file, duration, voice / ref / sha256, settings, seed, take, ASR, WER, wpm, tempo, f0) | `remotion/public/films/F01/voice/manifest.json` |
| Word timings for captions (script words aligned to Whisper word timestamps; invented tails dropped) | `remotion/public/films/F01/voice/words.json` |
| Rhubarb mouth cues (on-screen character lines only: not narrator, not V.O.) | `remotion/public/films/F01/voice/<line id>.json` |
| Voice-only assembly + Audacity labels | `voices-v2.mp3`, `voices-v2_labels.txt` (current); v1 kept |
| Narrator-only timing guide + labels | `narration-guide-v2.mp3`, `narration-guide-v2_labels.txt` (current); v1 kept |
| Recording script for the creator | `NARRATION-SCRIPT.md` |
| Line table parsed from the script | `lines-final.json` |
| Pipeline | `final.py` (parse / cast / render / score / finalize / words / assemble / docs), Slurm wrapper `run_final.sh` |
| Per-row timing of the assembly | `timing-final.json` |
| Raw takes, posted takes, scores, cast tests | `/data/gpfs/projects/punim0406/std/cart/cartoon_voice/f01/final/` |

Line ids: `r<row, 3 digits><row letter>_<speaker>[_a/_b/_c]`, e.g. `r007_narrator_a`, `r026b_curator`,
`r064b_peruggia_b`. Each row's HEAR is split by speaker. A narrator (or character) piece split by "(beat)" or
"(squeak)" in the script is its own file, so pauses stay editable.

## Casting (final)
Refs in `cartoon_voice/refs/` (sha256 in `refs_manifest.json` and in every manifest line), Kokoro `--lang b`, generic ref
texts (`REF_TEXT` in final.py). Median f0 = pyin over the picked final takes.

| Role | Kokoro voice / blend | Ref (sha256) | Settings exag / cfg / temp | Post | Median f0 |
| --- | --- | --- | --- | --- | --- |
| Narrator | bm_fable (locked v3, speed 1.15) | ref_narrator_bm_fable.wav (1c640ddb8f27) | 0.65 / 0.50 / 0.80; buttons 0.50 / 0.50 / 0.80; 10 lines picked from the round-3 cfg 0.35 / 0.30 takes (below) | SoX tempo to 187 wpm (buttons 172; clamp 0.85-1.10, buttons 0.80-1.10) + pitch -150 | 113 Hz |
| Mr. Sure | am_puck | ref_sure_am_puck.wav (8a10197da832) | 0.85 / 0.30 / 0.80, one call per sentence | +5 st, formants +2.5 | 142 Hz |
| Peruggia | im_nicola | ref_peruggia_im_nicola.wav (f2533023dbcd) | 0.55 / 0.50 / 0.80; quiet 0.40 / 0.50 / 0.70 (r04, r58, r65b); V.O. letters 0.50 / 0.45 / 0.75 (r43, r48); r63 0.55 / 0.30 / 0.80; indignant r65a 0.80 / 0.40 / 0.80 | SoX tempo toward 160-175 wpm | 77 Hz |
| Geri | im_nicola 60 + bm_george 40 | ref_geri_mix_im_nicola60_bm_george40.wav (edf9d1556e5b) | 0.55 / 0.50 / 0.80; r51b quiet; r54 V.O. 0.50 / 0.45 / 0.75 | tempo | 99 Hz |
| **Poggi (recast)** | **im_nicola 40 + am_fenrir 60** | ref_poggi_mix_im_nicola40_am_fenrir60.wav (4b1059cfc69c) | 0.55 / 0.50 / 0.80 | tempo | 120 Hz |
| Judge | im_nicola 50 + bm_george 50 | ref_judge_mix_im_nicola50_bm_george50.wav (9b802f190387) | 0.45 / 0.30 / 0.70 | tempo | 96 Hz |
| Prosecutor | im_nicola 60 + am_adam 40 | ref_prosecutor_... (eeb405bb7de8) | 0.55 / 0.50 / 0.80 | tempo | 103 Hz |
| Lawyer | im_nicola 60 + am_liam 40 | ref_lawyer_... (1ef486d1dd78) | 0.80 / 0.40 / 0.80 | tempo | 115 Hz |
| Hotel clerk | if_sara | ref_clerk_if_sara.wav (b360780c7f21) | 0.80 / 0.40 / 0.80 | tempo | 216 Hz |
| Plumber | ff_siwis 25 + am_michael 75 | (ae774b842164) | 0.55 / 0.50 / 0.80 | tempo | 128 Hz |
| Guard | ff_siwis 20 + im_nicola 20 + am_eric 60 | (5f6da5837600) | 0.55 / 0.50 / 0.80; r26 0.40 / 0.30 / 0.70, TTS "They... don't have her." | tempo | 150 Hz |
| Maintenance chief | ff_siwis 20 + im_nicola 20 + am_santa 60 | (4217d4163e3e) | r16 0.55 / 0.30 / 0.80 (round 3); r23 0.80 / 0.40 / 0.80 | tempo | 144 Hz |
| Béroud | ff_siwis 25 + bm_lewis 75 | (c5fcdf3e8f38) | 0.55 / 0.50 / 0.80 | | n/a (3 words) |
| **Curator (new)** | **ff_siwis 20 + im_nicola 20 + bm_daniel 60** | ref_curator_mix_ff_siwis20_im_nicola20_bm_daniel60.wav (8ee3eefcb326) | 0.45 / 0.50 / 0.75 (composed) | tempo | 126 Hz |
| Official (r14; r57b statement V.O.) | ff_siwis 20 + im_nicola 20 + bm_george 60 | (6ee96135f070) | r14 0.80 / 0.40 / 0.80; r57b 0.45 / 0.50 / 0.75 | tempo | 136 Hz |
| Newsboy | ff_siwis 60 + am_liam 40 | (bc6034a43d47) | 0.80 / 0.40 / 0.80 | | 185 Hz |
| Detective | ff_siwis 25 + am_adam 75 | (ae77a59b57f7) | 0.55 / 0.30 / 0.80 (round 3) | tempo | 130 Hz |
| Magistrate | ff_siwis 25 + am_onyx 75 | (90d3436c9a38) | 0.55 / 0.50 / 0.80 | | 126 Hz |
| Co-worker | ff_siwis 25 + am_echo 75 | (e963500bcf8f) | 0.80 / 0.40 / 0.80 | | 167 Hz |
| Picasso | em_alex | (6f273fa920c3) | 0.45 / 0.30 / 0.70, TTS "I have never seen... this man." | tempo | 119 Hz |
| **Singers (new)** | lead ff_siwis; backing ff_siwis 50 + af_bella 50, ff_siwis 50 + bf_lily 50 | ref_singers_ff_siwis.wav (960871bf6672), ..._af_bella50 (10986204b640), ..._bf_lily50 (a627f2c2f505) | 0.90 / 0.30 / 0.85 (chanted) | lead tempo; backing word-aligned to the lead (SoX tempo per word) and mixed at -5 / -7 dB, +25 / +45 ms, re-mastered | 219 Hz |

Every speaker in v1.2 has a voice (Bertillon and Apollinaire are silent). The Official voices both row 14 and the
row 57b statement.

### The casting fixes, measured
- **Geri vs Poggi.** The table read had them at 103 vs 102 Hz. `final.py cast` rendered two test lines x 2 seeds per
  candidate and measured pitch, speaker-embedding cosine (Chatterbox voice encoder) and MFCC distance against Geri,
  and against Peruggia, who shares rows 52-55 (`cast.json`). The first six candidates offered nothing 12% *above*
  Geri. The only one 12% away was im_nicola 50 + bm_lewis 50 at 86 Hz, which is lower and crowds Peruggia (cos 0.89 to
  him). Second batch pick: **im_nicola 40 + am_fenrir 60**: test takes 114.5 vs Geri 101.4 Hz (+12.9%); embedding cosine
  0.78 to Geri (old Poggi 0.92) and 0.75 to Peruggia; MFCC distance 30.6 (old 19.1). In the final picks Poggi sits at
  118-123 Hz and Geri at 87-113 Hz, about 3.4 semitones apart on the medians. The trade-off is less Italian: 40% im_nicola
  instead of 60%. Whether he still sounds Italian is an ear question.
- **Curator:** two candidates, picked by the lowest embedding cosine to the other Paris officials (official 0.90,
  detective 0.80; 123 Hz vs official 133 / detective 140 in the test takes).
- **Pitch consistency:** quiet takes drifted. Geri's "That's fine" seed 101 measured 78.7 Hz, which is Peruggia's
  range, in a two-shot with Peruggia. The picker now charges any take more than 2.5 semitones from its speaker's median.
  Geri's line is now 87 Hz, and narrator buttons that pyin put at 60-66 Hz were swapped for takes in the narrator's
  range.

## How the takes were made and picked
- **Round 1:** every line, seeds 101/202/303; the 24 key lines (narrator buttons r07ab, r18, r21b, r46, r58b, r60,
  r68bb, plus r08 guard, r09b, r20b, r26 guard, r26b curator, r32 Mr. Sure, r37 Picasso, r44b, r49 Geri / Poggi, r51b,
  r64b ab, r65 ab, r70) seeds 101-606. Picasso and r26 guard also got a respelled variant with an inner pause (6 seeds
  each); both variants won. Singers' backing voices got 6 seeds each.
- **Round 2:** 4 more seeds for all buttons, the 200+ wpm narrator lines, the rushed chief and plumber, and the pitch
  outliers.
- **Round 3:** 4 seeds at cfg 0.35 (narrator) / 0.30 (buttons, characters) for the lines still above 200 wpm. That
  fixed them: every narrator line of four or more words now reads at 143-200 wpm (median 187; the slow end is the deliberate buttons and "June 1914. The trial.").
- **Totals:** 591 takes scored for 101 lines (3-14 per line).
- **Scoring:** each take is posted (master + tempo) and then checked with faster-whisper medium.en (WER against the
  script and the TTS text, with ASR's digit and "Perugia / Jerry" spellings normalised), a names check, raw clipping
  (|x| > 0.99), the longest inner gap, junk tail / head after or before the words, wpm against target (narrator 187,
  buttons 172, characters 160-175), and pitch distance from the speaker's median. Lowest penalty wins. No manual
  overrides.
- **Result:** 0 lines flagged. Every pick has WER 0 after normalisation except r13 (0.035: "high -vis") and r60 (0.071:
  "100 ,000" for "a hundred thousand"), both ASR formatting. All names are written back by ASR. No picked raw take passes the clipping threshold (worst: 0.08% of
  samples above 0.99; the masters peak at -3 dBFS or lower). The final files are 48 kHz / 24-bit mono.
- **Respellings (TTS text only; captions keep the script):** lire -> "lee-reh", Yacht -> "Yot", "*we'd*" -> "we'd",
  leading "..." stripped (r26 guard, r49 Poggi, r60), years spelled out, hi-vis -> "high-viz". New names checked by ASR
  with the plain spelling: **Sarajevo ok, Raphael ok (r46, r64b)**, Rue de l'Hôpital Saint-Louis ok. Porte Jean Goujon,
  Tripoli and Corvisieri are not spoken in v1.2.

## Timing
| measure | time |
| --- | --- |
| Pure speech (sum of the 101 files' speech) | **6:44** (404.5 s; narrator 4:39 / 279 s, characters 2:05) |
| Voice assembly `voices-v1.mp3` (lines + script beats + holds + 1.25 s picture gap per spoken row + visual-only rows at their planned slot) | **9:13.6** |
| Narrator guide `narration-guide-v1.mp3` (narrator lines, 1 s apart) | 5:39.9 |

| act | voice assembly | speech only |
|---|---|---|
| Cold open | 0:38.4 | 0:19.6 |
| Act 1: The Job | 2:00.7 | 1:21.5 |
| Act 2: The Hunt | 2:21.1 | 1:53.2 |
| Act 3: Stuck | 2:13.7 | 1:41.1 |
| Act 4: The Return and the Trial | 1:37.9 | 1:16.0 |
| Payoff | 0:21.7 | 0:19.2 |

Pace: narrator 187 wpm overall (target 185-190); dialogue Peruggia 181, Geri 161, Poggi 175, others 171-193. Compared
with the table read (speech 4:58 on script v1), v1.2 has about 200 more words and every voice is slower, so speech grew
by about 1:45. The assembly's 9:14 includes only 1.25 s of picture per spoken row; the real cut sets the visual time.

Beats in the assembly: "(beat)" 0.5 s; Picasso's and Geri's long beats ("looks at the ceiling", "doesn't blink") 1.0 s;
"(squeak)" 0.6 s; 0.5 s before the prosecutor's correction (r64); 0.3 s between speakers; holds from the script
(r11 1 s, r37 1 s, r44 1.5 s, r65 1.5 s laugh, r67 1.5 s).

## What's still weak (from measurements; I could not listen)
1. **Accent colour is unverified.** At 20-25% ff_siwis the Paris men may sound plain English, and Poggi at 40%
   im_nicola may lose his Italian. ASR can't hear accents. Listen to rows 4-8, 14, 23-26b, 41 and 49-55.
2. **Short lines still read quickly:** r05 plumber "There you go." (0.8 s), r04 Peruggia "It fell off." (0.9 s),
   r51a Geri "And you want...?" (0.8 s), r63 judge "Why did you take it?" (205 wpm). Wpm is noisy on 3-5 words; in
   the cut, put the air around them rather than stretching them further.
3. **r65a Peruggia** ("Me? Sell the Mona Lisa to the English?...") is indignant at 207 wpm and +3 st above his median.
   That probably suits the outburst, but it is the line most likely to sound like a different voice.
4. **Round-3 narrator takes use cfg 0.35 / 0.30** instead of the locked 0.50 (r08, r12, r20b, r21a, r36, r40, r44a, r45,
   r60, r67a; also r16 chief, r41 detective, r43 / r48 Peruggia V.O., r63 judge at cfg 0.30; see the per-line table). Lower cfg slows Chatterbox down but can change its colour a little
   between neighbouring lines. If any of them stands out, the round-1/2 take at cfg 0.50 (faster) is in `takes/`.
5. **The singers' chorus is an approximation:** three TTS voices, word-aligned and layered, chanted rather than sung.
   It may sound like a crowd chant. Fallbacks: the lead alone (`post/r039_singers__a__s101.wav`), or the creator /
   friends recording it.
6. **Mr. Sure** (r32) has 0.58 s gaps between the staccato items (one call per sentence, as his recipe has it). That is
   intended; trim in the cut if it drags.
7. **Captions:** `words.json` aligns the script words to Whisper's timings. Hyphenated words and "a hundred and fifty"
   are spread evenly over Whisper's span (noted per line). Whisper's invented tails in the room tone ("Thanks for
   watching") are dropped. Check captions on r13, r31 and r33 in the rough cut.

## v2 narrator pace (2026-11-24, creator: "a bit fast in places"; more relaxed film pace)
- **Narrator only; character lines untouched.** Same chosen takes, same post chain (master, SoX `tempo -s`, `pitch -150`,
  master). Only the tempo step changed: each narrator file is the v1 file slowed by a step toward **170 wpm**, and
  toward **155 wpm** for the big moments (every narrator line in rows 7, 26, 44, 54, 67 and 70) and the buttons (rows 18,
  21b, 46, 58b, 60 and 68b). The step is clamped at 0.85-1.0 relative to v1, so nothing gets faster. It is applied as one SoX pass from the raw
  take (`final.py retempo`), so no second tempo pass is stacked on the v1 file. "Hold that thought." (r09b) keeps its v1
  read and gets 0.25 s more air before it (r09a pause 0.5 -> 0.75 s).
- **Result:** narrator median **170 wpm**; lines of four or more words now read at 143-172 wpm. Normal lines sit at
  161-172; the big moments and buttons at 152-167 (r58b "Italian law disagreed." 127, as in v1). Narrator speech
  is 279.4 -> **313.0 s**; total speech is **7:18** (438.1 s). The voice assembly `voices-v2.mp3` runs **9:47.4**
  (v1 9:13.6). The guide `narration-guide-v2.mp3` runs 6:13.5.

| act | v2 assembly | v2 speech |
|---|---|---|
| Cold open | 0:40.6 | 0:21.5 |
| Act 1 | 2:06.8 | 1:27.6 |
| Act 2 | 2:31.5 | 2:03.6 |
| Act 3 | 2:20.7 | 1:48.1 |
| Act 4 | 1:43.4 | 1:21.5 |
| Payoff | 0:24.4 | 0:21.9 |

- **Hit the 0.85 step floor** (they would need more than a 15% slowdown to reach the target): r07a and r07b (155),
  r26 narrator (164), r44a (159), r44b (159), r54 narrator (160), r58a (169), r67a (159), r67b (166), r70 (167). So
  r26, r67b and r70 land a little above the 150-160 aim. Counting the v1 step, the overall SoX tempo on the raw
  Chatterbox read is now 0.68-0.87; r07 (0.68) and r26 / r58a / r67ab / r70 (0.72) are slowed the most. **I cannot hear
  whether WSOLA at about 0.7 sounds smeared or drawly.** Listen to r07, r26 and r70 first. If any sound unnatural, the
  fix is a slower fresh take (cfg 0.30 / lower exaggeration) rather than more tempo.
- ASR on the v2 files: same words as v1 for every line. r13 shows a Whisper tail ("If you like this video...") with
  no audio behind it: the file ends 0.2 s after "liked". `words.json` drops it.
- Backups: the v1 narrator files plus the v1 `manifest.json` and `words.json` are in
  `/data/gpfs/projects/punim0406/std/cart/cartoon_voice/f01/final/narrator_v1/`; the v1 `lines-final.json` is next to them as
  `lines-final.v1.json`. `voices-v1.mp3` and `narration-guide-v1.mp3` are kept.
- Each manifest narrator line now carries `v1` (tempo, wpm, speech, duration), `v2_step`, `v2_target`, `floor`,
  `wer_final`.

## v3 narrator: script v1.3, varied pace (2026-11-24)
Creator: narration "quick and natural", Historically style, varied pace. **Character lines unchanged** (same files,
same Rhubarb); row 67's "nor an imbecile" is narrator-only.
- **Parse:** `final.py parse3` reads `script-v1.3.md`; unchanged lines keep their ids. New ids: r010_narrator_b,
  r014_narrator_b, r030_narrator_a/b, r037_narrator, r045_narrator_a/b/c, r047_narrator_a/b, r048_narrator_c,
  r059_narrator_a/b/c/d, r064b_narrator (old r030/r045/r047/r059_narrator files removed). Each narrator line has a pace
  class in `lines-final.json` / manifest `cls`: story, button ("(button)" asides plus r021b, r058b, r068b, r059b), big
  (every narrator line of rows 7, 26, 44, 54, 67, 70), keep (r009b, the v2 file). A 0.35 s pause goes before each
  aside unless the script already has a beat there.
- **Takes:** 22 new/changed narrator lines got fresh takes with the locked recipe (LIVE 0.65/0.50/0.80, buttons
  0.50/0.50/0.80, 6 seeds, plus cfg 0.35 variants). Rounds 5-6 added naturally slower takes (cfg 0.15-0.30, exaggeration
  0.30-0.50) for r007a/b, r026, r044a, r067a, r070 and for the story lines that sat above the band (r008, r021a,
  r036, r040, r043, r045c, r048a). 426 new takes, all scored (1017 in scores.json, 0 flagged). Tempo is one SoX pass
  from the raw take, clamped at 0.85-1.10 of it; no line goes below 0.85 total any more (v2 went down to 0.68).
- **TTS respellings:** r007a "That man... had just stolen the Mona Lisa." (pause only); r059b picked take is the plain
  spelling (ASR "Sorry, La Joconde."), r059a "La Gioconda" plain (ASR ok); "veeery" plain (ASR "very": the stretch
  is not measurable; "vairy" variants scored worse).
- **Result (ASR/measurement only):** story lines median 180 wpm (44 lines of 4+ words: 143-192); buttons median 156
  (154-164 for 4+ words; the three-word asides r037 123 and r064b 127 are short reads with a full stop inside);
  big moments median 160 (156-173). Narrator speech 320.6 s; total speech 445.6 s (7:26). `voices-v3.mp3` runs
  **10:01.0** (1.25 s picture gap after each spoken row and the planned visual slots, as in v1/v2);
  `narration-guide-v3.mp3` 6:33.7.
- **Off target:** r070 173 (v2 167) and r021a 192: best natural takes at the 0.85 floor. r062 "June 1914. The trial."
  143 and r010 161: the reads are slow and tempo is capped at 1.10.
- Backups: v2 narrator files plus v2 manifest/words in `cartoon_voice/f01/final/narrator_v2/`; v2 lines-final.json as
  `lines-final.v2.json` in `cartoon_voice/f01/final/`.

## Per-line picks (v1 numbers; v2 narrator numbers are in manifest.json)
"s" = speech seconds in the final file; set = exaggeration / cfg / temperature; WER after normalisation; ASR = what
Whisper heard in the posted take.

| line | speaker | s | wpm | tempo | seed/var | set | WER | ASR (final file) |
|---|---|---|---|---|---|---|---|---|
| r004_plumber | plumber | 1.00 | 180 | 0.85 | 202 | 0.55/0.5/0.8 | 0.0 | Lost your handle? |
| r004_peruggia | peruggia | 0.88 | 205 | 0.85 | 202 | 0.4/0.5/0.7 | 0.0 | It fell off. |
| r005_plumber | plumber | 0.81 | 222 | 0.85 | 101 | 0.55/0.5/0.8 | 0.0 | There you go! |
| r007_narrator_a | narrator | 2.63 | 183 | 0.8 | 606 | 0.5/0.5/0.8 | 0.0 | That man had just stolen the Mona Lisa. |
| r007_narrator_b | narrator | 1.64 | 183 | 0.8 | 606 | 0.5/0.5/0.8 | 0.0 | The plumber held the door. |
| r008_guard | guard | 0.78 | 77 | 1.0 | 202 | 0.55/0.5/0.8 | 0.0 | Photographers |
| r008_narrator | narrator | 3.40 | 194 | 0.85 | 1717 c | 0.65/0.35/0.8 | 0.0 | and nobody noticed she was gone for more than a day. |
| r009_narrator_a | narrator | 7.05 | 187 | 0.89 | 101 | 0.65/0.5/0.8 | 0.0 | this is the clumsiest perfect crime in history. Why do it? Hero? Thief? Or a man who just wanted to get rich? |
| r009_narrator_b | narrator | 0.83 | 217 | 0.85 | 202 | 0.65/0.5/0.8 | 0.0 | Hold that thought. |
| r010_narrator | narrator | 4.11 | 161 | 1.1 | 303 | 0.65/0.5/0.8 | 0.0 | Meet Vincenzo Perugia, Italian, 5 '3", house painter in Paris. |
| r010_coworker | coworker | 1.31 | 92 | 1.0 | 101 | 0.8/0.4/0.8 | 0.0 | Oi, macaroni! |
| r011_peruggia | peruggia | 1.69 | 142 | 1.1 | 101 | 0.55/0.5/0.8 | 0.0 | The best paintings, Italian. |
| r012_narrator | narrator | 5.77 | 187 | 0.858 | 1414 c | 0.65/0.35/0.8 | 0.0 | He'd even worked at the Louvre on its new glass cases, which meant he knew a few things. |
| r013_narrator | narrator | 17.95 | 187 | 0.984 | 202 | 0.65/0.5/0.8 | 0.035 | Mondays, the museum was closed. Inside, only staff, in white smocks. In 1911, a white smock was a high -vis vest. Put one on and nobody asks. Fewer than 150 guards for a quarter of a million objects. The paintings hung on four hooks, and the photographers took them away whenever they liked. |
| r014_narrator | narrator | 2.72 | 199 | 0.85 | 303 | 0.65/0.5/0.8 | 0.0 | One official, the story goes, put it like this. |
| r014_official | official | 4.76 | 176 | 0.85 | 101 | 0.8/0.4/0.8 | 0.0 | Steal from the Louvre? You might as well steal the towers of Notre Dame. |
| r015_narrator | narrator | 7.67 | 188 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | Monday, the 21st of August 1911, either he'd hidden in a closet overnight or, as he told the police, he just walked in. |
| r016_chief | chief | 3.10 | 174 | 0.916 | 1515 c | 0.55/0.3/0.8 | 0.0 | They say she's worth a million and a half. |
| r018_narrator | narrator | 4.53 | 172 | 0.811 | 202 | 0.5/0.5/0.8 | 0.0 | She was heavier than she looked, about 200 pounds, with the box. |
| r020_narrator_a | narrator | 1.32 | 182 | 1.1 | 303 | 0.65/0.5/0.8 | 0.0 | One last door, locked. |
| r020_narrator_b | narrator | 1.59 | 189 | 0.984 | 1616 c | 0.5/0.3/0.8 | 0.0 | You know who opened it. |
| r021_narrator_a | narrator | 6.62 | 199 | 0.85 | 1515 c | 0.65/0.35/0.8 | 0.0 | out through a side gate, onto the river. A witness saw a man with a flat parcel throw something into a ditch. |
| r021_narrator_b | narrator | 1.06 | 170 | 0.915 | 808 | 0.5/0.5/0.8 | 0.0 | the door handle. |
| r023_chief | chief | 4.12 | 175 | 0.866 | 303 | 0.8/0.4/0.8 | 0.0 | Ha! The bosses have taken her away. They think we'd steal her. |
| r024_narrator | narrator | 1.34 | 179 | 1.1 | 101 | 0.65/0.5/0.8 | 0.0 | Monday passed. Nobody asked. |
| r025_beroud | beroud | 1.03 | 175 | 0.941 | 101 | 0.55/0.5/0.8 | 0.0 | Where is she? |
| r025_guard | guard | 0.78 | 77 | 1.0 | 202 | 0.55/0.5/0.8 | 0.0 | Photographers |
| r026_guard | guard | 1.37 | 175 | 0.972 | 101 p | 0.4/0.3/0.7 | 0.0 | They don't have her. |
| r026_narrator | narrator | 1.55 | 194 | 0.85 | 202 | 0.65/0.5/0.8 | 0.0 | The Mona Lisa was gone. |
| r026b_curator | curator | 5.83 | 175 | 0.875 | 404 | 0.45/0.5/0.75 | 0.0 | Why anyone would steal it is a mystery to me. In private hands, the picture is worthless. |
| r027_narrator | narrator | 9.94 | 187 | 0.979 | 303 | 0.65/0.5/0.8 | 0.0 | France lost its mind. The Louvre shut for a week. Sixty detectives. The borders? Checked. Ships searched. All the way to New York. Six and a half thousand leaflets. Huge rewards. |
| r028_newsboy | newsboy | 5.58 | 140 | 1.0 | 101 | 0.8/0.4/0.8 | 0.0 | What audacious criminal, what maniac collector, what insane lover has committed this abduction? |
| r029_narrator | narrator | 6.08 | 188 | 0.979 | 303 | 0.65/0.5/0.8 | 0.0 | The police had a clue, a thumbprint on the frame. The great Alphonse Bertillon himself was on the case. |
| r030_narrator | narrator | 7.97 | 188 | 0.944 | 303 | 0.65/0.5/0.8 | 0.0 | They fingerprinted the whole staff, no match. Perugia's prints were already on file from an old arrest, but the system couldn't search them by fingerprint. |
| r031_narrator | narrator | 8.37 | 186 | 0.878 | 202 | 0.65/0.5/0.8 | 0.0 | The papers had theories. An American millionaire. J .P. Morgan had to deny it. A German plot. She was spotted in Brazil. In Russia. In Japan. |
| r032_sure | sure | 4.80 | 100 | 1.0 | 202 | 0.85/0.3/0.8 | 0.0 | Obviously a criminal mastermind. Monocle. Yacht. Secret gallery. |
| r033_narrator | narrator | 2.25 | 187 | 0.926 | 202 | 0.65/0.5/0.8 | 0.0 | One room, rue de l 'Hôpital Saint -Louis. |
| r034_narrator | narrator | 3.21 | 187 | 1.027 | 101 | 0.65/0.5/0.8 | 0.0 | But the police did arrest someone, the poet Guillaume Apollinaire. |
| r035_narrator | narrator | 6.27 | 191 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | Years earlier, his secretary had stolen little stoneheads from the Louvre and sold some to his friend Pablo Picasso. |
| r036_narrator | narrator | 6.63 | 199 | 0.85 | 1515 c | 0.65/0.35/0.8 | 0.0 | the story goes. the two friends dragged the statues to the river at midnight and couldn't bring themselves to throw them in. |
| r037_magistrate | magistrate | 2.40 | 175 | 0.989 | 101 | 0.55/0.5/0.8 | 0.0 | Monsieur Picasso, do you know this man? |
| r037_picasso | picasso | 2.04 | 176 | 0.893 | 606 p | 0.45/0.3/0.7 | 0.0 | I have never seen this man. |
| r038_narrator | narrator | 3.84 | 188 | 0.882 | 202 | 0.65/0.5/0.8 | 0.0 | Both were cleared. Neither had anything to do with the Mona Lisa. |
| r039_narrator_a | narrator | 6.43 | 187 | 0.954 | 202 | 0.65/0.5/0.8 | 0.0 | Meanwhile Paris queued up to look at the empty wall. People left flowers. Franz Kafka came to see the nothing. |
| r039_narrator_b | narrator | 1.29 | 186 | 0.85 | 303 | 0.65/0.5/0.8 | 0.0 | One cabaret song went… |
| r039_singers | singers | 4.35 | 181 | 0.85 | 101 | 0.9/0.3/0.85 | 0.0 | She couldn't be stolen. We guard her all the time, except on Mondays. |
| r040_narrator | narrator | 4.77 | 189 | 0.85 | 1515 c | 0.65/0.35/0.8 | 0.0 | Then the police knocked on Perugia's door. His name was on the glass company's list. |
| r041_detective | detective | 2.06 | 175 | 0.884 | 1414 c | 0.55/0.3/0.8 | 0.0 | Where were you on Monday morning? |
| r041_peruggia | peruggia | 1.89 | 190 | 0.85 | 303 | 0.55/0.5/0.8 | 0.0 | I had another job that morning. |
| r042_narrator | narrator | 0.97 | 186 | 1.1 | 808 | 0.65/0.5/0.8 | 0.0 | They believed him. |
| r043_narrator | narrator | 3.42 | 193 | 0.85 | 909 | 0.65/0.5/0.8 | 0.0 | On the 22nd of December, he wrote to his father. |
| r043_peruggia | peruggia | 4.03 | 179 | 0.85 | 1616 c | 0.5/0.3/0.75 | 0.0 | I will make my fortune and it will arrive in one shot. |
| r044_narrator_a | narrator | 10.24 | 188 | 0.858 | 1414 c | 0.65/0.35/0.8 | 0.0 | That's when it hit him. He had the most wanted object on Earth. He couldn't hang it. He couldn't sell it. He couldn't even tell the neighbours. The curator had been right. |
| r044_narrator_b | narrator | 2.89 | 187 | 1.005 | 404 | 0.65/0.5/0.8 | 0.0 | The perfect crime had become a very expensive tablecloth. |
| r045_narrator | narrator | 9.69 | 192 | 0.85 | 1616 c | 0.65/0.35/0.8 | 0.0 | Two years went by, she sat in his room. The damp worried him for a while, a friend kept her. Then he built her a wooden case with a false bottom. |
| r046_narrator | narrator | 3.82 | 173 | 0.8 | 909 | 0.5/0.5/0.8 | 0.0 | The Louvre gave up and hung a Raphael in her place. |
| r047_narrator | narrator | 9.86 | 189 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | In July 1913, he went to London to the great dealer Duveen and told him the whole story. He said he wanted advice. Duveen's advice, give it back to the Louvre. |
| r048_narrator_a | narrator | 3.33 | 198 | 0.85 | 303 | 0.65/0.5/0.8 | 0.0 | Then he spotted an advert from an art dealer in Florence. |
| r048_peruggia | peruggia | 7.43 | 186 | 0.85 | 1515 c | 0.5/0.3/0.75 | 0.0 | The stolen work of Leonardo da Vinci is in my possession. It seems to belong to Italy since its painter was an Italian. |
| r048_narrator_b | narrator | 3.85 | 187 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | He offered the dealer first refusal and a 25 % discount. |
| r049_geri | geri | 1.37 | 175 | 0.921 | 606 | 0.55/0.5/0.8 | 0.0 | It's either a madman |
| r049_poggi | poggi | 1.37 | 175 | 0.85 | 202 | 0.55/0.5/0.8 | 0.0 | or the Mona Lisa. |
| r049b_narrator | narrator | 4.50 | 187 | 0.858 | 202 | 0.65/0.5/0.8 | 0.0 | The next day he wrote to a dealer in Rome, almost the same offer. |
| r050_peruggia | peruggia | 2.52 | 190 | 0.85 | 303 | 0.55/0.5/0.8 | 0.0 | It's the real one. I took it myself. |
| r051_geri_a | geri | 0.84 | 214 | 0.85 | 101 | 0.55/0.5/0.8 | 0.0 | And you want? |
| r051_peruggia | peruggia | 2.47 | 146 | 1.0 | 101 | 0.55/0.5/0.8 | 0.0 | 500 ,000 lire for expenses. |
| r051_geri_b | geri | 2.06 | 175 | 0.871 | 505 | 0.4/0.5/0.7 | 0.0 | That's fine, that's not too high. |
| r052_narrator | narrator | 3.21 | 187 | 1.087 | 202 | 0.65/0.5/0.8 | 0.0 | Next day, Room 20, a cheap hotel near the station. |
| r054_geri | geri | 5.55 | 141 | 1.0 | 101 | 0.5/0.45/0.75 | 0.0 | To our astonished eyes, the divine Mona Lisa appeared intact and marvelously preserved. |
| r054_narrator | narrator | 3.20 | 188 | 1.022 | 101 | 0.65/0.5/0.8 | 0.0 | Jerry said, Perugia smiled, as if he'd painted it himself. |
| r055_poggi | poggi | 5.13 | 175 | 0.871 | 303 | 0.55/0.5/0.8 | 0.0 | The light in here is very poor, let's take her to the Uffizi to compare. |
| r055_geri | geri | 2.48 | 169 | 1.0 | 202 | 0.55/0.5/0.8 | 0.0 | And, may I say, what a patriot! |
| r056_clerk | clerk | 4.10 | 176 | 0.921 | 303 | 0.8/0.4/0.8 | 0.0 | Excuse me, where are you going with that? Is that hotel property? |
| r057_narrator | narrator | 5.76 | 188 | 0.979 | 101 | 0.65/0.5/0.8 | 0.0 | At the Uffizi, Poggi checked the tiny cracks in the paint against the Louvre's photographs. A perfect match! |
| r057b_narrator | narrator | 6.73 | 187 | 0.93 | 101 | 0.65/0.5/0.8 | 0.0 | In Paris, the story goes, one curator heard the news at dinner, called it impossible, and hung up. The Louvre's statement |
| r057b_official | official | 4.12 | 175 | 0.936 | 101 | 0.45/0.5/0.75 | 0.0 | the curators wish to say nothing until they have seen the painting. |
| r058_peruggia | peruggia | 0.55 | 109 | 1.0 | 303 | 0.4/0.5/0.7 | 0.0 | Me. |
| r058_narrator_a | narrator | 4.20 | 200 | 0.85 | 303 | 0.65/0.5/0.8 | 0.0 | He'd assumed that in Italy, nobody could charge him for a theft in France. |
| r058_narrator_b | narrator | 1.42 | 127 | 1.1 | 1111 | 0.5/0.5/0.8 | 0.0 | Italian law disagreed. |
| r059_narrator | narrator | 5.48 | 186 | 0.935 | 303 | 0.65/0.5/0.8 | 0.0 | Italy gave her back. On the 4th of January 1914, she returned to the very same wall. |
| r060_narrator | narrator | 4.86 | 173 | 0.815 | 1717 c | 0.5/0.3/0.8 | 0.071 | and more than 100 ,000 people came in two days to see her. |
| r061_narrator | narrator | 3.54 | 186 | 0.895 | 101 | 0.65/0.5/0.8 | 0.0 | The theft had turned a celebrated painting into a global celebrity. |
| r062_narrator | narrator | 1.68 | 143 | 1.1 | 303 | 0.65/0.5/0.8 | 0.0 | June 1914, the trial. |
| r063_judge | judge | 1.46 | 205 | 0.85 | 1717 c | 0.45/0.3/0.7 | 0.0 | Why did you take it? |
| r063_peruggia | peruggia | 5.05 | 190 | 0.85 | 202 | 0.55/0.3/0.8 | 0.0 | For Italy. I saw it in a book, carts full of paintings leaving Italy for France. |
| r064_prosecutor | prosecutor | 5.50 | 175 | 0.926 | 202 | 0.55/0.5/0.8 | 0.0 | Leonardo brought it to France himself, King Francis I bought it, 400 years ago. |
| r064b_judge | judge | 1.37 | 175 | 0.962 | 303 | 0.45/0.3/0.7 | 0.0 | and why that painting? |
| r064b_peruggia_a | peruggia | 2.40 | 175 | 0.911 | 101 | 0.55/0.5/0.8 | 0.0 | First I wanted a Raphael. Too big. |
| r064b_peruggia_b | peruggia | 2.74 | 175 | 0.871 | 101 | 0.55/0.5/0.8 | 0.0 | the Mona Lisa was smaller, easier to carry. |
| r065_prosecutor | prosecutor | 2.89 | 187 | 0.85 | 202 | 0.55/0.5/0.8 | 0.0 | and your visit to London to the dealer Duveen? |
| r065_peruggia_a | peruggia | 3.77 | 207 | 0.85 | 101 | 0.8/0.4/0.8 | 0.0 | Me? Sell the Mona Lisa to the English? Who says so? It's false. |
| r065_peruggia_b | peruggia | 1.83 | 164 | 1.0 | 101 | 0.4/0.5/0.7 | 0.0 | Duveen didn't take me seriously. |
| r066_lawyer | lawyer | 3.43 | 175 | 0.85 | 101 | 0.8/0.4/0.8 | 0.0 | There is nobody who desires the condemnation of the accused. |
| r067_narrator_a | narrator | 9.95 | 187 | 0.85 | 1717 c | 0.65/0.35/0.8 | 0.0 | So which was he? To Florence he wrote about Italy, to his father about a fortune, he told the court's doctor he was sure Italy would give him a nice reward. |
| r067_narrator_b | narrator | 6.77 | 195 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | An earlier judge called him neither a fanatical patriot nor a madman. The trial court went further. He'd done it for money. |
| r067_narrator_c | narrator | 0.76 | 158 | 1.1 | 303 | 0.65/0.5/0.8 | 0.0 | You decide. |
| r068_narrator | narrator | 6.72 | 188 | 0.85 | 101 | 0.65/0.5/0.8 | 0.0 | A year and fifteen days. On appeal, about seven months, and he'd already served it. He walked out almost straight away. |
| r068b_narrator_a | narrator | 2.90 | 186 | 0.882 | 101 | 0.65/0.5/0.8 | 0.0 | By then, an archduke had been shot in Sarajevo. |
| r068b_narrator_b | narrator | 1.74 | 172 | 0.8 | 202 | 0.5/0.5/0.8 | 0.0 | The world had bigger news. |
| r069_narrator | narrator | 9.30 | 187 | 0.935 | 202 | 0.65/0.5/0.8 | 0.0 | He went back to his old hotel. It had been renamed after her. The story goes, the staff didn't want a convicted thief until his lawyers vouched for him. |
| r070_narrator | narrator | 9.81 | 196 | 0.85 | 202 | 0.65/0.5/0.8 | 0.0 | patriot, thief or a man who wanted to get rich. Either way, he helped make her the most famous face in the world and the hotel named after her didn't want him. |


## v4 (2026-11-25): script v1.4, changed narrator lines only
Re-voiced with the same narrator ref, master, tempo and pitch rules as v3 (`v14.py`, `run_v14.sh`; Chatterbox on CPU because of the GPU queue): r013, r057, r057_b (new), r058_w (new), r058_a, r057b, r067_b. ASR WER 0.00 on the final files (r013 0.03, "hi-vis"); all names ok; 180 wpm story (r057_b, r058_w 180; r058_a 189 at the 0.85 tempo floor), r067_b 158. v3 files are backed up in `cartoon_voice/f01/final/narrator_v3/`. `timing-final-v4.json` = the film v2 timing (10:00.2). Rows of acts 1-4 with no gag after the words now leave 0.60 s of picture instead of 0.80.

## v5 (2026-11-25): r066_lawyer
"Nobody wants this man found guilty!" (paraphrase of Q16; `v15.py`): same lawyer ref and settings, seed 101, 165 wpm, WER 0.00, new Rhubarb lip sync. Old file backed up in `cartoon_voice/f01/final/lawyer_v3/`. `timing-final-v5.json` = the film v3 timing.

## v6: end-scene line (2026-11-25)
New row 71, `r071_sure` "Case closed. It was obviously the plumber." (`v16.py`, CPU; 8 seeds, pick s303, ASR word for word). `lines-final.json` has 116 lines.

## v7: Mr. Sure's subscribe lines (2026-11-25, creator's wording)
`r045_sure` "I subscribed in four seconds." (seed 101) and `r071_sure_b` "Subscribe for more. I am never wrong." (seed 101), `v17.py`; both transcribed word for word. 118 lines. Second Mr. Sure interruption in the film: creator's exception to the one-interruption rule.
