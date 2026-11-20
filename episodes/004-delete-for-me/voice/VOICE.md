# Case #004 "Delete for me": voices (20 Nov 2026)

Script: `episodes/004-delete-for-me/script-v2.md`, "Lines for voice". v2.1 changes only the timing (a 1.4 s sip between
mum_02a and mum_02b); the lines are the same. Two NEW characters, both synthetic: Chatterbox voice transfer (standard
model, chatterbox-tts 0.1.7) from Kokoro-82M reference clips rendered by `voice/tts.py`, which checks each ref's sha256
and has no fallback voice. No real person, no cloning. The output carries Resemble's inaudible Perth watermark.

**Nobody has listened to these yet.** The picks come from ASR (faster-whisper medium.en), duration and pitch, plus
speaker similarity to the existing cast (Chatterbox's own speaker encoder). Please listen to the finals and to `alt/`.

## Casting
| Character | Kokoro voice | Ref (in `cartoon_voice/refs/`) | Ref render | Why |
| --- | --- | --- | --- | --- |
| **SON** | **hm_psi** (Kokoro v1.0 Hindi male) | `ref_son_hm_psi.wav`, sha256 `f7677fba1d1b...` | English text through Kokoro's British-English G2P (`--lang b`), speed 1.05, 15.2 s | Best combined score of 3 voices; the least like the existing cast (cosine 0.50-0.63 to the narrator, Mr. Sure and Proof, against 0.66-0.73 for hm_omega and 0.78-0.84 for am_echo); young, light (median f0 about 133-150 Hz) |
| **MUM** | **hf_alpha** (Kokoro v1.0 Hindi female) | `ref_mum_hf_alpha.wav`, sha256 `52d2bef4f8f9...` | English text, `--lang b`, speed 0.95, 15.0 s | South Asian timbre with clean English (the ref ASR'd word-perfect); more distinct from Proof than hf_beta (0.70-0.72 against 0.80-0.82); flat enough at low exaggeration |

Runner-ups (takes in `alt/`): SON **hm_omega** (Hindi male, slightly deeper); MUM **bf_emma** (British English female)
and **hf_beta** (Hindi female).

**A judgement call to check by ear: MUM.** By the numbers, bf_emma scored best (every take word-perfect, the flattest
pitch, the shortest mum_01 at 3.2 s). But it is a British-English voice, and it was Proof's runner-up in the first
audition. I chose hf_alpha because the brief is a South Asian mother and the Hindi voice gives that warmly, with no put-on
accent. hf_alpha's catch: Whisper (an English-only model) often mishears its "Beta" (Gaeta / Gita / Baita); the final take
is one where it heard "Beta". If you prefer bf_emma, use `alt/mum_*__bf_emma__*.wav` (all three lines are there).

How the Hindi voices are used: a Kokoro voice is a style vector, so `KPipeline(lang_code="b")` with `voice="hf_alpha"`
speaks English phonemes in the Hindi voice. A first test (`$CV/ep004/reftest.json`) rendered each Hindi voice's ref with
the American (a) and the British (b) G2P: both gave word-perfect ASR, and b was kept (tie rule). The Hindi G2P (espeak
`hi`) was not used.

## Final lines
All finals are 48 kHz mono 24-bit WAV with the same master as Cases #001-#003 (trimmed to the voice, -20 dBFS RMS,
-3 dBFS peak cap, 50 ms room tone at each end). No pitch shift. Settings are exaggeration / cfg_weight / temperature.

| File | Line | Voice | TTS text sent | Settings | Seed | Speech (file) | Shot allows | ASR on master |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| son_01.wav | No no no. Delete. Delete. DELETE! | hm_psi | "No, no, no! Delete, delete, delete!" (2 calls, 0.08 s gap) | 0.70 / 0.40 / 0.75 | 505 | 2.31 s (2.48) | 2.6 s | No, no, no. Delete, delete, delete. |
| mum_01.wav | Beta. Why is there a beach photo in the family group? | hf_alpha | "Bay-tah. Why is there ..." (2 calls, 0.30 s gap) | 0.15 / 0.60 / 0.50 | 101 | **3.79 s** (4.01) | 3.8 s | Beta, why is there a beach photo in the family group? |
| son_02.wav | There isn't. I deleted it. | hm_psi | as written (2 calls, 0.18 s gap) | 0.60 / 0.40 / 0.80 | 303 | 1.58 s (1.82) | 2.0 s | There isn't. I deleted it. |
| mum_02a.wav | From your phone. | hf_alpha | as written | 0.25 / 0.50 / 0.60 | 101 | 0.76 s (0.94) | sip between | from your phone. |
| mum_02b.wav | Not from ours. | hf_alpha | as written | 0.25 / 0.50 / 0.60 | 404 | 1.16 s (1.32) | (2.8 s shot) | not from ours. |
| son_03.wav | ...My boss? | hm_psi | "My boss?" (the ellipsis is a beat before, not spoken) | 0.30 / 0.50 / 0.70 | 303 | 0.62 s (0.81) | in shot 5 | My boss? |

Timing: everything fits the script-v2 shots. Tight: **mum_01 is 3.79 s of speech in a 3.8 s shot** (2.6-6.4 s), so start
it at the cut or trim the 0.6 s pause after "Beta" in the edit; bf_emma's alt is 3.2 s. Shot 4 under v2.1: 0.76 + 1.4 sip
+ 1.16 = 3.3 s against 2.8 s in the v2 table, so shot 4 has to grow by about 0.5 s (or shorten the sip).
son_03 is mastered to the same loudness as the rest. Make it "tiny" in the mix (about -6 dB) if it needs to be quieter.

Lip sync: `son_01.json` ... `mum_02b.json` next to each wav, from `scripts/lipsync.sh` (Rhubarb 1.14.0, script line as the
dialog text). Shapes are A-F plus X only: the script deliberately keeps the extended shapes G/H off (`--extendedShapes X`)
so the cues map to the existing mouth sets, and `lipsync.ts` would fold G/H anyway. I did not change that.

Word timings: `words.json` = {take: {duration, words: [{text, start, end}]}} from faster-whisper medium.en with
`word_timestamps` and the script line as the initial prompt. In every take Whisper's word count matched the script, so
the words carry the script spelling ("forced" to the known text). Starts are Whisper's: the first word tends to be clamped
to 0.0 s, although the master has about 70 ms of lead-in.

Copies for Remotion's `staticFile()`: `remotion/public/episodes/004/voice/` (the 6 WAVs + 6 Rhubarb JSONs).
`manifest.json` holds every final and alt with its full settings, ref, take path, ASR text and speaker similarity.

## Scores
Penalty per take = 2 x broken (wrong or extra words, dead air, clipping) + WER + 0.5 x seconds over the shot limit,
with a small reward for livelier pitch on the panic line and a small cost for a lively pitch on Mum's flat lines
(floor -0.2). Voice total = mean of each line's best-take penalty + 0.5 x broken rate + 2 x (mean cast cosine - 0.75 if
it is above that). 162 takes in two rounds.

| Role | Voice | Total | Best-take mean | Broken rate | Mean / max cosine to the cast | Median f0 |
| --- | --- | --- | --- | --- | --- | --- |
| son | **hm_psi** | 0.008 | -0.067 | 0.15 | 0.585 / 0.629 | 152 Hz |
| son | hm_omega | 0.058 | -0.067 | 0.25 | 0.689 / 0.734 | 141 Hz |
| son | am_echo | 0.416 | 0.171 | 0.38 | 0.779 / 0.842 | 115 Hz |
| mum | bf_emma | 0.021 | 0.021 | 0.00 | 0.683 / 0.740 | 171 Hz |
| mum | **hf_alpha** | 0.210 | 0.106 | 0.21 | 0.711 / 0.750 | 186 Hz |
| mum | hf_beta | 0.241 | 0.126 | 0.21 | 0.756 / 0.822 | 158 Hz |

Son vs Mum (voice means): hm_psi ~ hf_alpha 0.62.
Round 1 (0.90 / 0.30 / 0.80 for the panic line) gave no clean son_01: a dropped "no", or "Delete LAN", "kill it", and
2.5-4.8 s. Round 2 used commas and two calls at 0.70 / 0.40 / 0.75 (variant c), one call (d) and the hot setting with
commas (e). c and d gave clean takes of 2.2-2.5 s. Round 2 for mum_01 tried the respelling "Bay-tah" (b), and also
0.15 / 0.60 / 0.50 (c) for the Hindi voices. That improved hf_alpha only a little.

## Alternates (`alt/`, same master)
| File | Note |
| --- | --- |
| son_01__hm_psi__s505-d.wav | same voice, one generation call, 2.16 s |
| son_01__hm_psi__s707-c.wav | same voice; Whisper punctuated it with "!" in scoring (more shouted), 2.70 s |
| son_02__hm_psi__s101.wav, son_03__hm_psi__s404.wav | same voice, second seed |
| son_01/02/03__hm_omega__*.wav | runner-up SON voice, a full set |
| mum_01__hf_alpha__s606-c.wav, mum_02a__hf_alpha__s404.wav, mum_02b__hf_alpha__s202.wav | same voice, other seeds (s606's "Beta" was heard as "Feita") |
| mum_01/02a/02b__bf_emma__*.wav | runner-up MUM voice (best by numbers), a full set; mum_01 3.17 s |
| mum_01/02a/02b__hf_beta__*.wav | third MUM voice, a full set (closest to Proof of the three) |

All 162 raw takes, scores and the ranking: `/data/gpfs/projects/punim0406/cartoon_voice/ep004/` (`takes/`,
`scores.json`, `ranking.json`, `reftest/`, `reftest.json`).

## Regenerate
Everything goes through Slurm (`run_004.sh` wraps `voice_004.py`; logs in `cartoon_voice/logs/ep004_*`):
```bash
cd episodes/004-delete-for-me/voice
sbatch -p sapphire run_004.sh reftest      # downloads the 4 Hindi voice files (pinned revision), G2P test
sbatch -p sapphire run_004.sh refs         # registers the 6 refs via tts.py ref (manifest + sha256)
sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G --cpus-per-task=4 -t 00:20:00 run_004.sh render
sbatch -p sapphire run_004.sh score
sbatch -p sapphire -t 00:30:00 run_004.sh finalize picks.json   # masters, alt/, manifest, Rhubarb, words.json, remotion copy
```
Renders are seeded (`tts.py` seeds each sentence call with seed + 1000 x index), so the same ref, text, settings and seed
reproduce a take on the same software stack. `render` is resumable: it skips takes that exist.

## What was added outside this folder
- Kokoro voices `voices/hf_alpha.pt`, `hf_beta.pt`, `hm_omega.pt`, `hm_psi.pt` from `hexgrad/Kokoro-82M` at the pinned
  revision f3ff3571791e39611d31c381e3a41a3af07b4987, in `cartoon_voice/hf_cache`.
- Six refs in `cartoon_voice/refs/` (`ref_son_{hm_psi,hm_omega,am_echo}.wav`, `ref_mum_{hf_alpha,hf_beta,bf_emma}.wav`)
  plus their `refs_manifest.json` entries.
- `voice/tts.py`: roles `son` and `mum` added to the allowlist (argparse choices and the ref-name pattern); `hf_`/`hm_`
  voices allowed for refs only with an English G2P (`ref --lang a|b`, a new optional flag; the default stays the voice's
  own language, so existing refs and commands behave exactly as before).
- `brand/sound-credits.md`: voice config rows for Case #004.
- `remotion/public/episodes/004/voice/`: copies of the finals and their lip-sync JSON.
