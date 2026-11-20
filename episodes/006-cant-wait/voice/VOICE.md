# Sketch #006 "I Can't Wait": voices (20 Nov 2026)

Script: `episodes/006-cant-wait/script-v1.1.md`, "Lines for voice" (11 lines: BOY x6, GIRL x5). v1.1 added the greeting
(BOY 0, GIRL 0, BOY 0b, "Good." on GIRL 1) and shortened BOY 3 to "My neighbour's house is ON FIRE! Gotta go!".
Two NEW characters, both synthetic: Chatterbox voice transfer (standard model, chatterbox-tts 0.1.7) from Kokoro-82M
reference clips rendered by `voice/tts.py`, which checks each ref's sha256 and has no fallback voice. No real person, no
cloning. The output carries Resemble's inaudible Perth watermark.

## Script v1.2 update (21 Nov 2026): new opening, new BOY 3, BOY 5
`episodes/006-cant-wait/script-v1.2.md` restructured the opening (he starts lazy on the sofa, then springs up), changed
BOY 3 and added BOY 5. Same voice (am_eric, same ref), same pipeline and master. 120 new takes (one render job, one cached
score job). The finals below replace the v1.1 files of the same name; the v1.1 finals are now in `alt/` (first five
entries of `picks.json` "alt"). The GIRL lines and boy_04 are unchanged. In `voice_006.py` the new takes have their own
line ids (`boy_00L`, `boy_00bL`, `boy_01N`, `boy_03N` + pieces `boy_03Np1-3`, `boy_05`, `boy_02s`); `picks.json` maps
them to the output names with `src_line`.

| File | Line | Delivery / how | Settings | Seed | Speech (file) | ASR on master |
| --- | --- | --- | --- | --- | --- | --- |
| boy_00.wav | Hey, sweetheart. | lazy, flat: "Hey... sweetheart." in one call; the flattest, lowest take (f0 117 Hz, 4.4 st range) | 0.15 / 0.40 / 0.50 | 303 | 0.81 s (0.99) | Hey, sweetheart. |
| boy_00b.wav | Yeah. | lazy, the lowest pitch of the takes (107 Hz) | 0.15 / 0.40 / 0.50 | 606 | 0.34 s (0.51) | Yeah. |
| boy_01.wav | Oh REALLY? I can't WAIT! | bursting: one call "Oh really? I can't wait!" (f0 204 Hz, 13.6 st range) | 1.00 / 0.50 / 0.80 | 303 | 1.33 s (1.50) | Oh really? I can't wait! |
| boy_02.wav | I can't wait… I mean… | the first two pieces of the v1.1 final (s202 + s606) with the same 0.31 s pause | as v1.1 pieces 1-2 | 202 / 606 | 1.55 s (1.71) | I can't wait, I mean. |
| boy_03.wav | I can't… WAIT! My neighbour's house is on fire! I have to go! | 3 pieces: hesitant "I can't..." (0.35 / 0.30 / 0.60, s101) + 0.40 s + "WAIT!" (caps, 0.90 / 0.30 / 0.80, s101, peaks high and falls) + 0.12 s + "My neighbor's house is on fire! I have to go!" (0.85 / 0.50 / 0.80, 2 calls, 0.05 s gap, s404) | per piece | 101 / 101 / 404 | 4.21 s (4.41) | I can't. Wait! My neighbor's house is on fire. I have to go. |
| boy_05.wav | Sorry! Sorry! Sorry! | one call "Sorry, sorry, sorry!" | 1.00 / 0.50 / 0.80 | 505 | 1.48 s (1.64) | Sorry, sorry, sorry. |

"I have to go" was heard word-perfect in every BOY 3 take (all 8 one-call takes and all assemblies). The one-call
version (`alt/boy_03N__am_eric__s202-a.wav`, 3.82 s) scored best by the numbers, but its "I can't... WAIT!" pause is only
about 0.2 s; the assembled final guarantees the 0.4 s hesitation. Whisper writes "can't…" over 0.20-1.14 s (it spreads the
word over the pause): use the word start for captions. boy_05's words.json entry has the second "Sorry!" at zero length
(0.88-0.88 s, a Whisper glitch): place it by ear (it sits between about 0.5 and 1.1 s).

v1.2 alternates (`alt/`): `boy_00L__am_eric__s707-l1.wav` (0.69 s, a touch brighter), `boy_00bL__am_eric__s505-l2.wav`,
`boy_01N__am_eric__s101-r3.wav` (1.86 s, the highest energy), `boy_01N__am_eric__s808-r1.wav` (two calls, a clear rise on
"WAIT!"), `boy_03N__am_eric__s202-a.wav` (one generation, 3.82 s), `boy_03N__am_eric__s404-b.wav` (one seed's pieces),
`boy_05__am_eric__s303-c.wav` (1.52 s, higher and more panicked, rises at the end), `boy_05__am_eric__s101-b.wav` (1.31 s).
v1.1 finals kept: `boy_00__am_eric__s606-b.wav`, `boy_00b__am_eric__s404-b.wav`, `boy_01__am_eric__s202-b.wav`,
`boy_02__am_eric__s1-m.wav` (the full 3.31 s line), `boy_03__am_eric__s404-e.wav`.

The rest of this file describes the v1.1 delivery (casting, scores, the v1.1 timing flags; the shot-1 and BOY 3 flags are
superseded by the v1.2 structure).

**Nobody has listened to these yet.** The picks come from ASR (faster-whisper medium.en), duration and pitch, plus
speaker similarity to the existing cast (Chatterbox's own speaker encoder). Please listen to the finals and to `alt/`.

## Casting
| Character | Kokoro voice | Ref (in `cartoon_voice/refs/`) | Ref render | Why |
| --- | --- | --- | --- | --- |
| **BOY** | **am_eric** (Kokoro American male) | `ref_boy_am_eric.wav`, sha256 `552369b931c2...` | eager text (giddy, deflated, panicky), speed 1.05, 10.6 s | The most distinct of the 3 from the whole cast (mean cosine 0.65; narrator 0.64, Mr. Sure 0.58, Proof 0.57, Son 0.54, Mum 0.57), and the youngest-sounding pitch (median f0 about 150 Hz against 115-127 Hz). Second by score, 0.04 behind am_liam |
| **GIRL** | **af_sarah** (Kokoro American female) | `ref_girl_af_sarah.wav`, sha256 `3d6c14f1c772...` | warm, sincere text, speed 1.0, 14.7 s | Best score and the lowest broken rate (3%), and the least like Proof of the three (0.72, against 0.79 for af_nova and 0.76 for af_bella); warm, level pitch (median f0 about 190 Hz) |

Runner-ups (full sets in `alt/`): BOY **am_liam** (best by the numbers, deeper at about 125 Hz, closer to the narrator at
0.71); GIRL **af_nova** (slightly faster, closest to Proof of the three). Also auditioned, round 1 only: am_michael
(deepest, 115 Hz) and af_bella (closest to Proof, 0.86 at worst). Excluded: bm_fable (narrator), am_puck (Mr. Sure),
af_heart (Proof), hm_psi / hf_alpha (Son / Mum), am_echo (the retired #004 stinger), bf_emma (Proof's old runner-up).
BOY ~ GIRL similarity (voice means): am_eric ~ af_sarah 0.70.

**A judgement call to check by ear: BOY.** am_liam scored slightly better and has the shortest BOY 3 (1.80 s), but it
sits nearer the narrator and sounds older. I chose am_eric for "20s, eager" and distinctness. If you prefer Liam, all six
of his lines are in `alt/*__am_liam__*`.

## Final lines
All finals are 48 kHz mono 24-bit WAV with the same master as Cases #001-#004 (trimmed to the voice, -20 dBFS RMS,
-3 dBFS peak cap, 50 ms room tone at each end). No pitch shift, no time-stretch, no phase vocoder. Settings are
exaggeration / cfg_weight / temperature. GIRL 0 and GIRL 1 are delivered CLEAN: the phone filter goes on in the mix.

| File | Line | Voice | TTS text sent | Settings | Seed | Speech (file) | Slot | Fits | ASR on master |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| boy_00.wav | Hey, sweetheart! | am_eric | "Hey sweetheart!" | 0.85 / 0.50 / 0.80 | 606 | 0.62 s (0.79) | shot 1 | see shot 1 | Hey sweetheart. |
| girl_00.wav | Hey babe, you home? | af_sarah | as written | 0.65 / 0.50 / 0.75 | 303 | 0.89 s (1.04) | shot 1 | see shot 1 | Hey babe, you home? |
| boy_00b.wav | Yeah! | am_eric | as written | 0.90 / 0.40 / 0.80 | 404 | 0.46 s (0.64) | shot 1 | see shot 1 | Yeah! |
| girl_01.wav | Good. I'm on my way to see you. | af_sarah | "Good, I'm on my way to see you." (one call) | 0.75 / 0.60 / 0.75 | 101 | 1.22 s (1.38) | shot 1 | see shot 1 | Good. I'm on my way to see you. |
| boy_01.wav | I can't WAIT! | am_eric | "I can't wait!" | 0.90 / 0.30 / 0.80 | 202 | 0.79 s (0.99) | shot 1 | see shot 1 | I can't wait. |
| girl_02.wav | One thing… I'm on my period. | af_sarah | "One thing. I'm on my period." (2 calls, 0.28 s gap) | 0.45 / 0.50 / 0.70 | 404 | 1.83 s (2.00) | 2.0 s (shot 2) | yes, tight | One thing, I'm on my period. |
| boy_02.wav | I can't wait… I mean… I can't… wait. | am_eric | 4 pieces, see below | per piece | per piece | **3.31 s** (3.49) | 4.0 s (shot 3), target 3.0-3.5 | yes | I can't wait, I mean, I can't wait. |
| boy_03.wav | My neighbour's house is ON FIRE! Gotta go! | am_eric | "My neighbor's house is on fire! Gotta go!" (2 calls, no gap) | 1.00 / 0.70 / 0.80 | 404 | **2.01 s** (2.18) | ~1.5 s (2.0 s shot after a 0.5 s glance) | **NO, +0.5 s** | My neighbor's house is on fire. Gonna go. |
| girl_03.wav | Oh no! I'm on your street. I'll help! | af_sarah | as written (one call) | 0.60 / 0.70 / 0.70 | 505 | **1.86 s** (2.03) | 1.5 s (her close-up in shot 5) | **NO, +0.36 s** | Oh no. I'm on your street. I'll help. |
| girl_04.wav | I just came for cuddles. | af_sarah | as written | 0.35 / 0.50 / 0.60 | 101 | 1.03 s (1.22) | shot 6e (4.0 s) | yes | I just came for cuddles. |
| boy_04.wav | …Cuddles? | am_eric | "Cuddles?" (the ellipsis is a beat before) | 0.20 / 0.50 / 0.60 | 505 | 0.50 s (0.68) | shot 6e | yes | Cuddles. |

**BOY 2 (the key line)** is four separate generations with falling energy, joined with real silence (no stretching). The
pieces were hand-picked by pitch shape: "I can't wait..." (0.55 / 0.35 / 0.70, s202, median f0 156 Hz), "I mean..."
(0.30 / 0.30 / 0.60, s606, 121 Hz, flat), "I CAN'T..." (caps, 0.55 / 0.30 / 0.70, s101, 152 Hz with a 10-semitone swing:
the stress), "wait." (0.25 / 0.30 / 0.60, s101, 112 Hz, the lowest, falling). Pauses 0.31 / 0.28 / 0.39 s (the longest
before the last "wait"), sized so the line is about 3.3-3.4 s. The pauses can be lengthened in the edit if the 4 s shot
wants more air: the line has 0.5 s spare. Whisper writes the second "can't... wait" as "can't wait" in most takes, so ASR
cannot judge the stress: please listen.

**Timing problems (flag for the edit):**
- **Shot 1 does not fit 3.5 s.** Speech alone, back to back: 0.62 + 0.89 + 0.46 + 1.22 + 0.79 = **3.98 s**, before any
  turn gaps (about 4.3-4.5 s with natural 0.1 s turns). The faster alternates save little (am_liam's BOY lines are
  0.1-0.25 s shorter in total; af_nova's GIRL 0 is 0.77 s). Options: overlap the phone lines (his "Yeah!" over the end
  of "you home?", "I can't WAIT!" over "see you"), or grow shot 1 to about 4.3 s.
- **BOY 3 is 2.0 s, the slot is about 1.5 s.** Round 2 (hotter and higher-cfg settings, one call / no gap) got am_eric to
  2.01 s at best; am_liam reached 1.80 s (`alt/boy_03__am_liam__s707-d.wav`). Chatterbox will not say these 8 words in
  1.5 s at this voice's pace. Options: start the line under the end of the extinguisher glance (it is a reaction, it can
  begin as the face lights up), or grow shot 4 by about 0.5 s. ASR heard "Gonna go" on the master (the take scored
  "Gotta go"): check by ear.
- **GIRL 3 is 1.86 s, her close-up is 1.5 s.** Best of 102 takes over two rounds (3 voices in round 1, 2 in round 2); nothing came in under 1.86 s.
  Let the line run 0.35 s over the cut to the boy at the window (pre-lap the window shot), or make her
  close-up about 1.9 s. Delivery is the sincere one (moderate exaggeration, no edge); the hotter 0.75 variant scored no better.
- GIRL 2 is 1.83 s in a 2.0 s shot (the pause after "One thing" is 0.28 s): it fits but leaves no air. The one-call
  alt (`girl_02__af_sarah__s303-b.wav`) is 1.60 s with a shorter pause.
- boy_04 is mastered to the same loudness as the rest. Make it "tiny" in the mix (about -6 dB). Of the takes, s505 has
  the clearest rising "?" (+4 semitones at the end).

Lip sync: `boy_00.json` ... `girl_04.json` next to each wav, from `scripts/lipsync.sh` (Rhubarb 1.14.0, script line as the
dialog text with the ellipses removed). Shapes are A-F plus X only (`--extendedShapes X`), as in #004.

Word timings: `words.json` = {take: {duration, words: [{text, start, end}]}} from faster-whisper medium.en with
`word_timestamps` and the script line as the initial prompt. In every final take Whisper's word count matched the script,
so the words carry the script spelling ("forced" to the known text, incl. "WAIT!", "ON FIRE!", "…Cuddles?"). Whisper
stretches a word over the following pause (in boy_02 "can't…" runs 2.10-3.06 s), so for caption timing use the word
start. Starts are Whisper's: the first word tends to be clamped to 0.0 s although the master has about 70 ms of lead-in.

Copies for Remotion's `staticFile()`: `remotion/public/episodes/006/voice/` (since v1.2: the 12 WAVs + 12 Rhubarb JSONs + words.json).
`manifest.json` holds every final and alt with its full settings (per piece for BOY 2), ref, take path, ASR, fit and
speaker similarity.

## Scores
Penalty per take = 2 x broken (wrong or extra words, dead air, clipping) + WER + 0.5 x seconds over the slot (and under
2.8 s for BOY 2), with a small reward for livelier pitch on the giddy / panic / stressed lines, for a falling end on the
last "wait", and a small cost for sing-song pitch on her sweet lines. Voice total = mean of each line's best-take penalty
+ 0.5 x broken rate + 2 x (mean cast cosine - 0.75 if above). 648 takes in two rounds, plus BOY 2 assemblies.

| Role | Voice | Total | Best-take mean | Broken rate | Mean / max cosine to the cast | Nearest cast member | Median f0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| boy | am_liam | -0.058 | -0.095 | 0.07 | 0.709 / 0.776 | narrator 0.71 | 127 Hz |
| boy | **am_eric** | -0.014 | -0.082 | 0.14 | 0.653 / 0.762 | narrator 0.64 | 152 Hz |
| boy | am_michael | 0.025 | -0.061 | 0.17 | 0.700 / 0.796 | narrator 0.69 | 115 Hz |
| girl | **af_sarah** | 0.050 | 0.036 | 0.03 | 0.736 / 0.799 | Proof 0.72, Mum 0.71 | 191 Hz |
| girl | af_nova | 0.168 | 0.042 | 0.08 | 0.794 / 0.843 | Proof 0.79 | 165 Hz |
| girl | af_bella | 0.240 | 0.133 | 0.16 | 0.764 / 0.860 | Proof 0.76 | 216 Hz |

Round 1: every line, 3 voices per role, 4-6 seeds and 2-3 variants. BOY 2 one-call takes (variant a) mostly added an
extra "wait" or ran the ellipses together, so the 4-piece assembly is the final. Round 2 (top two voices per role) tried
faster settings for BOY 3 (1.00 / 0.70 / 0.80 one call or no gap, 1.20 / 0.50 / 0.85), GIRL 3 (0.60 / 0.70 / 0.70 and
0.75 / 0.60 / 0.70, one call) and the shot-1 lines: BOY 3 went from 2.10 to 2.01 s (Eric) and from 2.08 to 1.80 s (Liam); GIRL 3 from
2.07 to 1.86 s; GIRL 1 from 1.45 to 1.22 s.

## Alternates (`alt/`, same master)
| File | Note |
| --- | --- |
| boy_00__am_eric__s303.wav, boy_00b__am_eric__s202-b.wav, boy_01__am_eric__s505-b.wav, boy_04__am_eric__s606.wav | same voice, other seeds |
| boy_02__am_eric__s101-c.wav | BOY 2 from one seed's four pieces (caps "CAN'T"), 3.31 s |
| boy_02__am_eric__s2-x2.wav | BOY 2 from the second-best piece of each slot; Whisper heard "I can't. Wait." (the clearest split), 3.33 s |
| boy_03__am_eric__s808-f.wav | hottest setting (1.20 / 0.50), more shouted, 2.10 s |
| girl_00__af_sarah__s606-d.wav, girl_01__af_sarah__s101-d.wav, girl_04__af_sarah__s404.wav | same voice, other seeds/settings |
| girl_02__af_sarah__s303-b.wav | one call, 1.60 s (shorter pause after "One thing") |
| girl_03__af_sarah__s808-f.wav | "street, I'll help" with a comma, 1.90 s |
| *__am_liam__*.wav (6) | runner-up BOY voice, full set (boy_03 1.80 s; boy_04 "Cuddles?" with a clear rise) |
| *__af_nova__*.wav (5) | runner-up GIRL voice, full set (girl_00 0.77 s, girl_02 1.53 s) |

All raw takes, scores and the ranking: `/data/gpfs/projects/punim0406/cartoon_voice/ep006/` (`takes/`, `scores.json`,
`ranking.json`, `score_cache.json`, `jobs.jsonl`).

## Regenerate
Everything goes through Slurm (`run_006.sh` wraps `voice_006.py`; logs in `cartoon_voice/logs/ep006_*`):
```bash
cd episodes/006-cant-wait/voice
sbatch -p sapphire --cpus-per-task=4 --mem=8G -t 00:30:00 run_006.sh refs      # registers the 6 refs via tts.py ref
sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G --cpus-per-task=4 -t 00:40:00 run_006.sh render
sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 01:30:00 run_006.sh score    # cached: only new takes are ASR'd
sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 00:45:00 run_006.sh finalize picks.json   # masters, alt/, Rhubarb, words.json, remotion copy
```
Renders are seeded (`tts.py` seeds each sentence call with seed + 1000 x index). `render` is resumable. `score` rebuilds
the BOY 2 assemblies every time (variants b, c, x1, x2 and the hand-picked m in `LINES["boy_02"]`).

## What was added outside this folder
- Six refs in `cartoon_voice/refs/` (`ref_boy_{am_liam,am_michael,am_eric}.wav`, `ref_girl_{af_bella,af_sarah,af_nova}.wav`)
  plus their `refs_manifest.json` entries. All six Kokoro voices were already in the pinned `hf_cache`; nothing downloaded.
- `voice/tts.py`: roles `boy` and `girl` added to the allowlist (argparse choices and the ref-name pattern). The sha256
  check and the hard fail are unchanged.
- `brand/sound-credits.md`: voice config rows for Sketch #006.
- `remotion/public/episodes/006/voice/`: copies of the finals, their lip-sync JSON and words.json.
