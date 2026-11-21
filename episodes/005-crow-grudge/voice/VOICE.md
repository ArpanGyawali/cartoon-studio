# #005 "The Crows Never Forgot": voices (21 Nov 2026)

Script: `episodes/005-crow-grudge/script-v4.1.md`, "Voice lines" (13 lines: narrator x1, Mr. Sure x2, Dave x8, Proof x2).
All takes are Chatterbox standard (chatterbox-tts 0.1.7, pinned) voice transfer from Kokoro-82M reference clips rendered
by `voice/tts.py`, which checks each ref's sha256 and has no fallback voice. No real person, no cloning. The output
carries Resemble's inaudible Perth watermark. Pipeline: `voice_005.py` + `run_005.sh` (copied from Sketch #006, with the
Case #003 narrator / Mr. Sure posts added).

**Nobody has listened to these yet.** The picks come from ASR (faster-whisper medium.en, run on the posted file, i.e. what
ships), duration, pitch and speaker similarity (Chatterbox's speaker encoder). All 13 finals are heard word-perfect (WER 0)
by Whisper on the final master. Please listen, especially to the flags below.

## Casting: Dave
| | Kokoro voice | Ref (`cartoon_voice/refs/`) | Total (lower = better) | Best-take mean | Broken rate | Mean / max cosine to cast | Nearest cast member | Median f0 | Low-to-high range |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **chosen** | **am_michael** (US male) | `ref_dave_am_michael.wav`, sha256 `893a63bce589...`, 17.8 s | **-0.194** | -0.131 | 0.16 | 0.702 / 0.769 | narrator 0.70, Boy 0.65 | 131 Hz | 7.5 st |
| runner-up | bm_lewis (UK male) | `ref_dave_bm_lewis.wav`, sha256 `dc081c550abe...`, 18.0 s | -0.148 | -0.124 | 0.27 | 0.672 / 0.768 | narrator 0.66, Son 0.62 | 131 Hz | 10.7 st |
| out | am_fenrir (US male) | `ref_dave_am_fenrir.wav`, sha256 `72db7940b23d...`, 15.8 s | 0.011 | -0.129 | 0.29 | 0.778 / 0.865 | **Mr. Sure 0.77** | 156 Hz | 10.9 st |

Ref text (one ref per candidate, Kokoro speed 1.0): an office guy going chirpy, nervous, panicked, hushed ("Morning,
everyone! Great news, the printer works again... I'm not panicking, you're panicking! Sorry. Sorry. Shh, here comes the
boss..."), so Chatterbox has range to transfer. Excluded: bm_fable, am_puck, af_heart, hm_psi, hf_alpha, am_eric, af_sarah,
am_echo. Score as in #006: mean best-take penalty + 0.5 x broken rate + 2 x (mean cast cosine above 0.70), minus a small
reward for range between the calm lines (D02, D08) and the big ones (D04, D07). 384 Dave takes (3 voices x 8 lines x 2
variants x 8 seeds).

**Why am_michael:** the best total and the most reliable (16% broken against 27-29%). He is American, so his accent
separates him from the British narrator, which the speaker encoder under-counts. **Judgement call for your ear:** bm_lewis is
slightly more distinct by the numbers (0.67) and has more range (10.7 st), but he breaks more often and is a second British
male next to the narrator. His full set of 8 lines is in `alt/*__bm_lewis__*`. am_fenrir sounds too much like Mr. Sure.

## Final lines
48 kHz mono 24-bit, the same master as #001-#006 (trimmed, -20 dBFS RMS over the speech, -3 dBFS peak cap, 50 ms room tone
each end). Settings are exaggeration / cfg_weight / temperature. "Speech" = voice on to voice off; the file is about 0.15 s
longer.

| File | Line | Voice | TTS text / calls | Settings | Seed | Post | Speech (file) | f0 | ASR on master |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N01.wav | Scientists wore a mask to catch some crows. Two years later, the crows STILL hadn't forgiven them. | bm_fable (v3 ref) | as written with caps STILL, one call | 0.65 / 0.50 / 0.80 | 808 | SoX `tempo -s 0.993 pitch -150`, 190 wpm | 5.37 s (5.66) | 125 Hz | as written |
| S01.wav | Relax. They're birds. They'll forget in five seconds. | am_puck | one call | 0.85 / 0.30 / 0.80 | 606 | +5 st, formants +2.5 | 2.36 s (2.51) | 186 Hz | as written |
| D01.wav | There you go, buddy! No hard feelings! | am_michael | one call | 0.85 / 0.40 / 0.80 | 303 | none | 1.87 s (2.03) | 140 Hz | There you go buddy, no hard feelings. |
| D02.wav | Two years. Surely they've forgotten. | am_michael | 2 calls, 0.20 s gap | 0.40 / 0.50 / 0.70 | 505 | none | 2.31 s (2.47) | 105 Hz | as written |
| D03.wav | Hey! Remember me? | am_michael | one call | 0.75 / 0.40 / 0.80 | 202 | none | 1.22 s (1.39) | 148 Hz | Hey, remember me? |
| D04.wav | OKAY! SO YOU REMEMBER! | am_michael | "Okay! So you remember!", one call | 1.20 / 0.40 / 0.85 | 606 | none | 1.49 s (1.65) | 189 Hz | Okay, so you remember... |
| D05.wav | See? New face. | am_michael | one call | 0.45 / 0.40 / 0.70 | 404 | stage whisper | 1.30 s (1.45) | (unvoiced) | See? New face. |
| D06.wav | Oh, come ON! | am_michael | "Oh, come on!", one call | 0.90 / 0.40 / 0.80 | 404 | stage whisper | 0.73 s (0.97) | (unvoiced) | Oh, come on. |
| D07.wav | YOU'RE TEACHING YOUR KIDS ABOUT ME?! | am_michael | "You're teaching your kids about me?!", one call | 1.20 / 0.40 / 0.85 | 303 | none | 1.54 s (1.71) | 194 Hz | You're teaching your kids about me! |
| D08.wav | Look... peanuts. Friends? | am_michael | 2 calls ("Look... peanuts." / "Friends?"), 0.30 s gap | 0.45 / 0.50 / 0.70 | 707 | none | 2.00 s (2.17) | 132 Hz | Look. Peanuts. Friends? |
| P01.wav | Real experiment. Crows remembered that caveman mask for at least two point seven years. | af_heart | 2 calls, 0.25 s gap | 0.35 / 0.50 / 0.70 | 1010 | none | 5.45 s (5.61) | 192 Hz | ...for at least 2.7 years. (= "two point seven") |
| S02.wav | Does it know me? | am_puck | one call | 0.30 / 0.50 / 0.60 | 505 | +5 st, formants +2.5 | 0.76 s (1.04) | 128 Hz | as written |
| P02.wav | Now it does. | af_heart | one call | 0.25 / 0.50 / 0.60 | 303 | none | 0.86 s (1.02) | 167 Hz | as written |

**Total speech 27.3 s** (narrator 5.4, Mr. Sure 3.1, Dave 12.5, Proof 6.3).

**Masked Dave (scenes 1-8):** `D01_masked.wav` ... `D08_masked.wav`: the same takes through a gentle rubber-mask muffle
(SoX `highpass 140 lowpass -2 3300 equalizer 900 1.2q 2.5`), gain only, so they have **exactly the same length and timing as
the clean files**. Their `.json` lip-sync files are copies of the clean ones; for captions use the clean line's `words.json`
entry. Whisper hears all 8 word-perfect except D04_masked ("so you'll remember", WER 0.25): listen. The clean versions are for
the office/research photo or if the muffle turns out too much.

**Whispers (D05, D06):** Chatterbox cannot whisper, so the rendered take is turned into a stage whisper: per 25 ms frame an
LPC filter (order 26) is fitted and re-excited with white noise (no pitch), 15% of the voiced take is mixed back so the words
stay clear, then a 200 Hz high-pass. Same length, no stretching. A/B files in `alt/`: `D05__fullwhisper.wav` /
`D06__fullwhisper.wav` (no voiced mix, breathier; also heard word-perfect) and `D05__voiced.wav` / `D06__voiced.wav` (the raw
spoken delivery). Mastered to the same loudness as the rest: sit them about 4-6 dB under Dave's normal lines in the mix.

## Flags: please listen
1. **N01 runs 5.37 s; scene 1 is 0-4 s.** 17 words at the v3 target of 190 wpm cannot fit 4 s (that would need 255 wpm). The
   tempo is already near 1.0 and SoX tempo is capped at 1.10 (it would save about 0.5 s). Let the hook run to about 5.5 s and
   start Mr. Sure at about 5.5 s, or trim the line. Every N01 take landed at 190 wpm with WER 0. Whisper cannot tell whether
   **STILL** is stressed: the final is the caps variant, `alt/N01__bm_fable__s404.wav` is another one.
2. **Dave sits near the narrator in pitch** (Dave 131 Hz median, narrator about 120 Hz after -150 cents, about 1.5 st). The
   playbook asks for about 3 st. His American accent and comic delivery separate them; the masked filter adds more. If they
   blur on a phone, lewis (`alt/`) is the alternative, or pitch Dave up with SoX `pitch +150` (no phase vocoder).
3. **D04 "OKAY!":** Whisper puts the first word at 0.44 s although speech starts at about 0.1 s; place the "OKAY!" caption
   from the file start. ASR wrote "remember..." (trailing off): check that it ends big. The caps one-call variant is
   `alt/D04__am_michael__s808.wav` (1.65 s).
4. **D07** is quick (1.54 s, about 234 wpm) and whether it rises at "ME?!" needs an ear (ASR punctuates "!"). Slower and
   higher: `alt/D07__bm_lewis__s303-b.wav` (2.04 s); same voice, faster: `alt/D07__am_michael__s707-b.wav`.
5. **Mr. Sure keeps his established +5 st / formants +2.5 post** (Case #003 `voice_pipeline.pitch_shift`, a torchaudio phase
   vocoder with formant correction), so he sounds as in #001-#003. The playbook bans the phase vocoder for the narrator; a SoX
   WSOLA version of each Mr. Sure final (`pitch 500`, no formant correction) is in `alt/S01__soxpitch500.wav` and
   `alt/S02__soxpitch500.wav` for an A/B. S02 is quiet and low (128 Hz) as directed.
6. **S01 is 2.36 s** in a 2.5 s scene (picked for that; the most-scored take is 3.0 s, `alt/S01__am_puck__s404-b.wav`).
7. **P01 "two point seven years"** is heard word-perfect (Whisper writes "2.7"; the scorer expands it to words). "Crows" is
   borderline: Whisper heard "Crowe's" in 6 of 20 takes, and on the first pick's re-master, so the final is a take heard as
   "Crows" both before and after mastering. It is two calls with a 0.25 s beat after "Real experiment."; the one-call
   alternative is `alt/P01__af_heart__s404.wav`.
8. D06's "come ON" stress is not audible to ASR. Whisper's punctuation ("Oh, come on.") says nothing about the whisper.

## Files
- Finals: `N01 S01 D01-D08 P01 S02 P02 .wav`; masked: `D01_masked.wav` ... `D08_masked.wav`.
- Lip sync: `S01 S02 D01-D08 P01 P02 .json` (Rhubarb 1.14.0 via `scripts/lipsync.sh`, script line as dialog, shapes A-F + X);
  `D0x_masked.json` = copies of the clean cues. No lip sync for the narrator.
- `words.json` = {line: {duration, words: [{text, start, end}]}} from faster-whisper with word timestamps; every line is forced
  to the script spelling (numerals expanded, split contractions joined). Use word starts for captions.
- `manifest.json`: every final, masked file and alt with ref, TTS text, settings, seed, post, durations, f0, ASR on the
  master, penalty and speaker similarity. `picks.json`: the picks finalize used.
- `alt/` (27 files): second-best take per line (same voice), the bm_lewis full Dave set, the Mr. Sure SoX-pitch A/B, the
  whisper A/Bs.
- Raw takes, posted takes, scores, ranking: `/data/gpfs/projects/punim0406/cartoon_voice/ep005/` (`takes/`, `posted/`,
  `scores.json`, `ranking.json`, `score_cache.json`, `jobs.jsonl`). 476 takes; delete rejected ones once approved (file quota).
- Not copied to `remotion/public/` yet: `episodes/005-disco-snail/` also claims the 005 number, so the public folder name is
  your call.

## Regenerate (all Slurm; logs `cartoon_voice/logs/ep005_*`)
```bash
cd episodes/005-crow-grudge/voice
sbatch -p sapphire --cpus-per-task=4 --mem=8G -t 00:30:00 run_005.sh refs
sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G --cpus-per-task=4 -t 01:30:00 run_005.sh render   # 13 min, resumable
sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 02:00:00 run_005.sh score      # 23 min, cached
sbatch -p sapphire --cpus-per-task=2 --mem=4G -t 00:10:00 run_005.sh picks       # optional: picks_auto.json from the ranking
sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 01:00:00 run_005.sh finalize   # 4 min: masters, masked, alt, Rhubarb, words
```

## Outside this folder
- `voice/tts.py`: role `dave` added to the allowlist (argparse choices + ref-name pattern); sha256 check and hard fail unchanged.
- Three refs `ref_dave_{am_michael,am_fenrir,bm_lewis}.wav` + their `refs_manifest.json` entries (voices already in the pinned cache).
- `brand/sound-credits.md`: "#005 voices" section.
