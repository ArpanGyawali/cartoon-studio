# v2 "more expression" (2026-11-26): CURRENT finals
v1 sounded flat: calm refs, "flat" direction, level takes picked, and Rohan and HR both near 130 Hz. v2 (`voice_007v2.py`, `fix_v2.py`): mood refs (up / low)
per character, one direction per line (DIR), 996 takes, picked on pitch target, melody width, ending, loudness movement and ASR, then light Praat shaping.
Rohan ~160-185 Hz, HR ~110-125 (squeaks up to ~165 when interviewed), Mum 175 deadpan to 229 outraged. `mum_02` / `mum_05` have an inserted beat.
`son_02` says "My... um, assistant?" (caption: script text). Checked by ASR, not by ear. v1 is in `v1/` (run v1 text below).

# Sketch #007 voices (2026-11-25)
SON hm_psi and MUM hf_alpha (the #004 refs, unchanged); HR hm_omega (new ref `ref_hr_hm_omega.wav`, Kokoro `--lang b`). Chatterbox std 0.1.7,
no pitch shift, no fallback. Settings, seeds and ASR per line: `manifest.json`; picks: `picks.json`.
Picked by ASR, length and pitch spread, NOT by ear. `mum_07` ("Age?") is the last word cut from a carrier sentence, because the word alone
is too short for Chatterbox; `hr_05a` is one call ("Finally... someone honest.") because "Finally." alone babbled.
