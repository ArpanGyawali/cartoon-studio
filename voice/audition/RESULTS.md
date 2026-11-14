# Voice audition results (15 Nov 2026)

Chatterbox voice transfer (standard model, plus a few Turbo reaction clips) from synthetic Kokoro reference clips.
No real person and no creator voice was used. Every ref passed `voice/tts.py`'s guard: it must sit in the refs folder,
be named `ref_<role>_<kokoro voice>.wav`, appear in `refs_manifest.json` and match its sha256. There is no fallback voice.

**Nobody has listened to these yet.** Everything below comes from ASR plus acoustic features. The final pick has
to be made by ear from the reels (see "What I could not judge").

All paths below are relative to `/data/gpfs/projects/punim0406/cartoon_voice/audition/`.

## Listen to these first
| Reel | What it is | wav / mp3 |
| --- | --- | --- |
| Mr. Sure #1 | am_puck, preset x85c30 (all 8 lines) | `reels/sure1_am_puck_x85c30.wav` / `.mp3` (22.2 s) |
| Mr. Sure #2 | am_fenrir, preset x70c40 | `reels/sure2_am_fenrir_x70c40.wav` / `.mp3` (22.5 s) |
| Mr. Sure #3 | am_michael, preset x70c40 | `reels/sure3_am_michael_x70c40.wav` / `.mp3` (22.3 s) |
| Narrator #1 | bm_fable, preset dry35 (3 lines) | `reels/narrator1_bm_fable_dry35.wav` / `.mp3` (17.0 s) |
| Narrator #2 | bm_george, preset dry45 | `reels/narrator2_bm_george_dry45.wav` / `.mp3` (16.8 s) |
| Scene demo | narrator setup, Mr. Sure guess, reveal, caught-out, tag (puck x fable) | `reels/scene_demo_am_puck_x_bm_fable.wav` / `.mp3` (27.3 s) |

Each reel uses the best-scoring seed per line for that voice and preset. Lines are loudness-matched (about -20 dBFS RMS)
with 0.7 s gaps (0.5 s in the scene demo).

## What was run
- Script: `voice/audition/script.md`. Eight Mr. Sure lines (three catchphrase candidates, the wrong guess, a smug
  aside, two caught-out lines, a fast setup line) and three narrator lines (setup, dry reveal, dry tag). Two Turbo
  reaction clips were added as extras.
- Kokoro refs (speed 1.0, 11-15 s each; Mr. Sure refs read a lively "I'm almost certain" text, narrator refs a
  dry one): `../refs/ref_sure_{am_puck,am_michael,am_fenrir,am_liam,bm_george,bm_lewis}.wav` and
  `../refs/ref_narrator_{bm_fable,bm_george,bf_emma,af_heart}.wav`.
- Shortlist. Mr. Sure: am_puck, am_michael and am_fenrir (the best US males in Kokoro's VOICES.md, C+), am_liam,
  plus bm_george and bm_lewis for the UK lean. Narrator: bm_fable and bm_george (the best UK males, C), bf_emma, af_heart.
- Settings as `[exaggeration, cfg_weight, temperature]`, standard model, one sentence per generation call:

| Role | Preset | smug / setup lines | caught-out lines | neutral setup line |
| --- | --- | --- | --- | --- |
| Mr. Sure | x70c30 | 0.70 / 0.30 / 0.80 | 0.40 / 0.50 / 0.70 | 0.50 / 0.50 / 0.80 |
| Mr. Sure | x85c30 | 0.85 / 0.30 / 0.80 | same | same |
| Mr. Sure | x70c40 | 0.70 / 0.40 / 0.80 | same | same |
| Narrator | dry35 | setup 0.50 / 0.50 / 0.80 | dry lines 0.35 / 0.50 / 0.70 | |
| Narrator | dry45 | setup 0.55 / 0.50 / 0.80 | dry lines 0.45 / 0.50 / 0.75 | |

  Seeds were 101 and 202 for everything. The caught-out and neutral settings are the same in every Mr. Sure preset,
  so those lines were rendered once per seed and shared. Turbo used seed 303, temperature 0.8.
- Totals: 264 standard takes and 12 Turbo takes, 724 s of audio.

## How the takes were scored (`score.py`)
- ASR with faster-whisper medium.en, then WER against the script. Number words, "Mr"/"mister" and "okay"/"ok"
  count as the same word, and so do "huh"/"hm" for the "Huh." line.
- A take is **broken** if any of these hold:
  - the words are wrong (WER > 0.2, or any error on a one- or two-word line);
  - it adds even one extra word (babble);
  - it has a pause longer than 1 s;
  - its length is far off for its word count;
  - it clips.
- The check for Whisper's own hallucinations was left out of the broken count. That was one take, where Whisper
  "heard" a YouTube outro in 0.6 s of audio.
- Pacing targets (wpm over the whole line): wrong guess 140 ± 20 and Mr. Sure setup 165 ± 15 (from characters.md);
  narrator setup 175 ± 20 and narrator dry lines 170 ± 20 ("quick").
- The take penalty is broken × 2 + WER + the pacing miss. Two small bonuses reduce it: a wider pitch spread on smug
  lines (a proxy for a performed read) and a falling final pitch on caught-out lines (a proxy for deflation).
- Combo ranking: the mean penalty of the best seed per line, plus a term for the combo's breakage rate across all
  its takes.
- Full ranking, the per-line top 3, every broken take and every flag: `voice/audition/results_tables.md`
  (copy of `results_tables.md`). Raw numbers: `scores.csv` and `selection.json`.

32 of 276 takes were broken.

## Finalists and the exact take per line
WER is from ASR. wpm counts the whole line including pauses. Spread is the p10-p90 pitch range in semitones.

### Mr. Sure #1: am_puck, x85c30 (ranked first; 1 of 16 preset takes broken; mean WER 0.008)
| voice | line | settings (x / cfg / t) | seed | WER | wpm | spread | file |
| --- | --- | --- | --- | --- | --- | --- | --- |
| am_puck | ms01_easy | 0.85 / 0.30 / 0.80 | 101 | 0 | 118 | 13.9 | `takes/sure/am_puck/ms01_easy__x0.85_c0.30_t0.80__s101.wav` |
| am_puck | ms02_obviously | 0.85 / 0.30 / 0.80 | 202 | 0 | 107 | 8.5 | `takes/sure/am_puck/ms02_obviously__x0.85_c0.30_t0.80__s202.wav` |
| am_puck | ms03_iknow | 0.85 / 0.30 / 0.80 | 202 | 0 | 203 | 17.9 | `takes/sure/am_puck/ms03_iknow__x0.85_c0.30_t0.80__s202.wav` |
| am_puck | ms04_wrong | 0.85 / 0.30 / 0.80 | 101 | 0 | 136 | 11.2 | `takes/sure/am_puck/ms04_wrong__x0.85_c0.30_t0.80__s101.wav` |
| am_puck | ms05_aside | 0.85 / 0.30 / 0.80 | 202 | 0 | 234 | 12.6 | `takes/sure/am_puck/ms05_aside__x0.85_c0.30_t0.80__s202.wav` |
| am_puck | ms06_huh | 0.40 / 0.50 / 0.70 | 101 | 0 | - | - | `takes/sure/am_puck/ms06_huh__x0.40_c0.50_t0.70__s101.wav` |
| am_puck | ms07_new | 0.40 / 0.50 / 0.70 | 202 | 0 | 165 | 8.0 | `takes/sure/am_puck/ms07_new__x0.40_c0.50_t0.70__s202.wav` |
| am_puck | ms08_setup | 0.50 / 0.50 / 0.80 | 202 | 0 | 176 | 6.2 | `takes/sure/am_puck/ms08_setup__x0.50_c0.50_t0.80__s202.wav` |

Why it won:
- It is the only high-exaggeration combo that stayed clean.
- The wrong guess lands on target (136 wpm).
- It has the widest pitch range on the catchphrases ("I know this one!" was transcribed with an exclamation mark).
- Its pitch is the lowest of the three (about 111 Hz), so it reads as a warm baritone.

### Mr. Sure #2: am_fenrir, x70c40 (2 of 16 preset takes broken; mean WER 0.076)
| voice | line | settings | seed | WER | wpm | spread | file |
| --- | --- | --- | --- | --- | --- | --- | --- |
| am_fenrir | ms01_easy | 0.70 / 0.40 / 0.80 | 101 | 0 | 158 | 6.7 | `takes/sure/am_fenrir/ms01_easy__x0.70_c0.40_t0.80__s101.wav` |
| am_fenrir | ms02_obviously | 0.70 / 0.40 / 0.80 | 101 | 0 | 85 | 11.0 | `takes/sure/am_fenrir/ms02_obviously__x0.70_c0.40_t0.80__s101.wav` |
| am_fenrir | ms03_iknow | 0.70 / 0.40 / 0.80 | 101 | 0 | 231 | 7.9 | `takes/sure/am_fenrir/ms03_iknow__x0.70_c0.40_t0.80__s101.wav` |
| am_fenrir | ms04_wrong | 0.70 / 0.40 / 0.80 | 101 | 0 | 144 | 8.9 | `takes/sure/am_fenrir/ms04_wrong__x0.70_c0.40_t0.80__s101.wav` |
| am_fenrir | ms05_aside | 0.70 / 0.40 / 0.80 | 101 | 0 | 206 | 12.3 | `takes/sure/am_fenrir/ms05_aside__x0.70_c0.40_t0.80__s101.wav` |
| am_fenrir | ms06_huh | 0.40 / 0.50 / 0.70 | 101 | 0 | - | - | `takes/sure/am_fenrir/ms06_huh__x0.40_c0.50_t0.70__s101.wav` |
| am_fenrir | ms07_new | 0.40 / 0.50 / 0.70 | 101 | 0 | 102 | 7.6 | `takes/sure/am_fenrir/ms07_new__x0.40_c0.50_t0.70__s101.wav` |
| am_fenrir | ms08_setup | 0.50 / 0.50 / 0.80 | 101 | 0 | 167 | 10.9 | `takes/sure/am_fenrir/ms08_setup__x0.50_c0.50_t0.80__s101.wav` |

Why it is here:
- The wrong guess is on target (144 wpm).
- ASR kept the ellipsis in "Ok, that's… new", and the line runs at a slow 102 wpm, so the pause reads as a real deflated beat.
- Its setup line hits the 165 wpm target exactly.

Risk: fenrir is the least reliable voice overall, with 9 of 36 takes broken across all presets. At x85c30 it fell
apart (5 of 16 broken, including garbled non-English "Easy" takes). Do not push its exaggeration above 0.7.

### Mr. Sure #3: am_michael, x70c40 (0 of 16 preset takes broken; mean WER 0.000)
| voice | line | settings | seed | WER | wpm | spread | file |
| --- | --- | --- | --- | --- | --- | --- | --- |
| am_michael | ms01_easy | 0.70 / 0.40 / 0.80 | 101 | 0 | 133 | 19.8 | `takes/sure/am_michael/ms01_easy__x0.70_c0.40_t0.80__s101.wav` |
| am_michael | ms02_obviously | 0.70 / 0.40 / 0.80 | 101 | 0 | 100 | 12.6 | `takes/sure/am_michael/ms02_obviously__x0.70_c0.40_t0.80__s101.wav` |
| am_michael | ms03_iknow | 0.70 / 0.40 / 0.80 | 202 | 0 | 316 | 10.1 | `takes/sure/am_michael/ms03_iknow__x0.70_c0.40_t0.80__s202.wav` |
| am_michael | ms04_wrong | 0.70 / 0.40 / 0.80 | 202 | 0 | 145 | 11.1 | `takes/sure/am_michael/ms04_wrong__x0.70_c0.40_t0.80__s202.wav` |
| am_michael | ms05_aside | 0.70 / 0.40 / 0.80 | 202 | 0 | 184 | 8.7 | `takes/sure/am_michael/ms05_aside__x0.70_c0.40_t0.80__s202.wav` |
| am_michael | ms06_huh | 0.40 / 0.50 / 0.70 | 101 | 0 | - | - | `takes/sure/am_michael/ms06_huh__x0.40_c0.50_t0.70__s101.wav` |
| am_michael | ms07_new | 0.40 / 0.50 / 0.70 | 101 | 0 | 145 | 6.9 | `takes/sure/am_michael/ms07_new__x0.40_c0.50_t0.70__s101.wav` |
| am_michael | ms08_setup | 0.50 / 0.50 / 0.80 | 101 | 0 | 164 | 10.0 | `takes/sure/am_michael/ms08_setup__x0.50_c0.50_t0.80__s101.wav` |

Why it is here:
- It is the most reliable finalist: none of the 16 takes in this preset broke.
- "Easy!" has the widest pitch swing of any catchphrase take (19.8 semitones).

Risk: "I know this one" comes out very rushed (316 wpm). Re-roll it with more seeds or a lower cfg.

### Narrator #1: bm_fable, dry35 (0 of 6 takes broken; ranked first overall)
| voice | line | settings | seed | WER | wpm | spread | file |
| --- | --- | --- | --- | --- | --- | --- | --- |
| bm_fable | nr01_setup | 0.50 / 0.50 / 0.80 | 101 | 0 | 183 | 15.7 | `takes/narrator/bm_fable/nr01_setup__x0.50_c0.50_t0.80__s101.wav` |
| bm_fable | nr02_reveal | 0.35 / 0.50 / 0.70 | 202 | 0 | 190 | 13.7 | `takes/narrator/bm_fable/nr02_reveal__x0.35_c0.50_t0.70__s202.wav` |
| bm_fable | nr03_tag | 0.35 / 0.50 / 0.70 | 101 | 0 | 157 | 7.7 | `takes/narrator/bm_fable/nr03_tag__x0.35_c0.50_t0.70__s101.wav` |

Why it won:
- It is the only narrator with zero broken takes in both presets.
- ASR heard "Sure" as "Sure" in all four tag takes.
- It is quick (183-190 wpm on setup and reveal) without being flat (wide pitch spread).

### Narrator #2: bm_george, dry45 (0 of 6 takes broken)
| voice | line | settings | seed | WER | wpm | spread | file |
| --- | --- | --- | --- | --- | --- | --- | --- |
| bm_george | nr01_setup | 0.55 / 0.50 / 0.80 | 101 | 0 | 171 | 10.5 | `takes/narrator/bm_george/nr01_setup__x0.55_c0.50_t0.80__s101.wav` |
| bm_george | nr02_reveal | 0.45 / 0.50 / 0.75 | 202 | 0 | 193 | 10.7 | `takes/narrator/bm_george/nr02_reveal__x0.45_c0.50_t0.75__s202.wav` |
| bm_george | nr03_tag | 0.45 / 0.50 / 0.75 | 101 | 0 | 137 | 5.8 | `takes/narrator/bm_george/nr03_tag__x0.45_c0.50_t0.75__s101.wav` |

Caveat: ASR heard george's "Sure" as "Shaw" in 3 of his 4 tag takes. That is the RP pronunciation. See the risks below.

### Turbo reaction extras (`takes/turbo/<voice>/`)
The tags were not reliably rendered as laughs.
- ASR heard a laugh in 4 of 12 clips:
  - am_liam "Easy. [chuckle]" (as "hahaha")
  - am_michael, bm_george and bm_lewis "Obviously. [laugh]" (as "heh" or "haha")
- The other 8 clips just say the word. ASR may miss a soft chuckle, so check by ear.

Turbo is usable for a reaction bank only with several seeds per clip and an ear check. It is not a dependable
one-shot tool.

## Per-line picks (top clean takes across all combos)
See the "Per-line top 3" table in `results_tables.md`. Among the finalists, the strongest per line are:
- Catchphrases: am_michael "Easy!" (widest swing) and am_puck "I know this one!".
- Wrong guess: puck 136 wpm, michael 145 and fenrir 144, all on target.
- Caught-out: fenrir "that's… new" (slowest, with an audible ellipsis).
- Narrator: fable on all three lines.

## Listening notes from features (not ears)
- **Catchphrase choice:** one-word lines are Chatterbox's weak spot.
  - "Easy." broke in 6 of 36 takes: garbled into "LZ", "Ikiri hikaru", "Oh", or doubled into "Easy. Easy.".
  - "I know this one." broke in 7 of 36, mostly by repeating itself.
  - "Obviously." broke in 3 of 36, the fewest.
  - If "Easy." is chosen, render it with 4-6 seeds and keep a vetted take in the reaction bank instead of
    regenerating it each episode.
  - With the same seed, cfg 0.3 and 0.4 gave bit-identical audio on "Easy.": cfg barely matters for a one-word line,
    while exaggeration and seed do.
- **"Huh." is a 0.2-0.3 s blip** in every voice. That is probably too short to read as a deflated beat. Try "Huh..."
  or "Hm. Huh." with more seeds, or use a held frame plus a short SFX.
- **Smug aside is rushed:** 184-234 wpm in the finalists against roughly 140 wanted. A future run should lower cfg to
  0.25-0.3 on that line or split it ("Honestly." / "They should let me run this place.").
- **Pitch:** puck about 111 Hz, fenrir and michael about 128 Hz, fable about 107 Hz, george about 131 Hz.
  Puck x fable are both low male voices. The US vs UK accent should separate them, but check the scene demo for
  contrast. Michael or fenrir would sit higher than fable.
- **Narrators run fast** (170-200 wpm). That suits "quick", but listen for whether the dry reveal still has room
  before "It's just not very wide."
- af_heart put a stray syllable before "Case fourteen" in all 4 setup takes ("Link", "Global", "Likas"). That is a
  systematic onset artefact, so it is dropped as narrator.
- bf_emma was clean on words, but ASR heard "Shaw" in all 4 tag takes.

## What I could and could not judge without ears
- **Could:** whether the words are right (ASR), extra or garbled words, dead air, length and pacing against
  targets, pitch range and final pitch movement, clipping.
- **Could not:**
  - whether "smug but warm" actually comes across, and whether the caught-out beat sounds deflated rather than
    flat;
  - comic timing;
  - accent quality (the Chatterbox transfer may blur Kokoro's US/UK accent);
  - metallic or robotic artefacts that ASR transcribes correctly;
  - how the voices pair in the scene demo.
- Pitch spread is a crude stand-in for expressiveness: a wide spread can also mean a squeak or a glitch.
- **Treat the ranking as a shortlist, not a decision.**

## Risks
1. **"Mr. Sure" can sound like "Mr. Shaw"** in British voices (RP "sure" = /ʃɔː/). ASR heard it that way in 3 of 4
   bm_george tag takes and 4 of 4 bf_emma takes; af_heart was heard as "Shore". For a show whose name is the joke,
   that matters. bm_fable was clean in 4 of 4. Check by ear, and consider an American narrator (none clean here) or
   respelling the name in the TTS text (e.g. "Mister Shoor") if a UK narrator is chosen.
2. bm_george is a finalist in both roles. Do not pick him for both.
3. Chatterbox is retired upstream; all versions are pinned in `voice/SETUP.md` and `voice/requirements.lock`.
4. Every output carries Resemble's Perth watermark (inaudible).
5. The Great Wall line is audition copy only. It still needs a fact-check before any reel uses it.

## Jobs and compute
| Job | What | Partition | Elapsed |
| --- | --- | --- | --- |
| 35081071 | first render submission, cancelled while queued (gpu-a100 estimate was more than a day) | gpu-a100 | 0 |
| 35081109 | render, failed at model load (perth needs pkg_resources) | gpu-a100-short | 0:29 |
| 35081209 | env fix: setuptools 80.9.0, re-tar | sapphire (CPU) | 0:25 |
| 35081215 | **render, all 276 takes** | gpu-a100-short (A100 80GB) | 8:47 |
| 35081216, 35081985, 35082060 | scoring (ASR) + reels; the last two re-judged from cached ASR | sapphire (CPU) | 8:01, 0:15, 0:16 |

GPU total: 9 min 16 s of one A100 (about 0.15 GPU-hours).
