---
name: sound-pass
description: Generate the voice lines and add sound effects and music to a composed episode from the licensed kit, with comedic timing and phone-speaker mix targets. Use after scene-composer.
---

# Sound pass
1. Voice (see voice/SETUP.md and the chosen config in brand/sound-credits.md). Narrator: one call per scene paragraph (`tts.py --whole`), then SoX tempo per line targeting about 190 wpm (0.85-1.10) and pitch -150 cents (template: episodes/002-brown-mms/voice/voice_v2.py + run_v2.sh); a long line that would need tempo below 0.85 is re-rendered at exaggeration 0.5 with sentence calls joined by 0.12 s. Mr. Sure / Proof: short lines may split per sentence; spell out numbers ("Case fourteen"). Chatterbox standard model for acted lines; Turbo only for tagged reaction clips ("[chuckle]"), since Turbo ignores exaggeration and cfg_weight. Starting grid:
   | Line type | exaggeration | cfg_weight | temperature | takes |
   | --- | --- | --- | --- | --- |
   | neutral setup | 0.5 | 0.5 | 0.8 | 3 |
   | smug guess / catchphrase | 0.7-0.85 | 0.3-0.4 | 0.8 | 6 |
   | caught out | 0.4 | 0.5 | 0.7 | 4 |
   | dry narrator | 0.35 | 0.5 | 0.7 | 3 |
   If speech rushes, lower cfg_weight before lowering exaggeration. Reject takes with ASR word error above ~5%, duration more than 25% off target, clipping or noisy tails. The creator picks from the top 2 by ear; log seed and settings.
2. Use only files listed in brand/sound-credits.md. If a new sound is needed, propose a CC0 source and add it to the credits first.
3. Place the signature three every time, identical in every reel: stamp thud on stamps, wrong-answer buzz 0.3-0.6 s after Mr. Sure's guess, cat chirp on Proof's reaction. One cartoon foley hit per visible action (tie adjust, paper, pen).
4. Timing: the music bed stops dead before the reveal; leave about half a second of near-silence there. No caption or sound over the punchline itself; hold at least 0.7 s after it before Proof.
5. Mix: -14 LUFS integrated, true peak -1 dBTP. Joke sketches: always a CC0 music bed, about 12 dB under dialogue and ~5 dB lower under each line, cut dead for silence gags; offer the creator 2-3 preview tracks (playbook 1d). True-story reels: bed 18-22 dB under dialogue, ducked a further 6 dB under speech. Voice: high-pass 100 Hz, cut 250-400 Hz mud, lift 2-4 kHz presence. Stamp thud needs 150-250 Hz body plus a click (phones have no sub-bass). Check every mix on a phone speaker.

## Lessons from Case #001 (see docs/production-playbook.md sections 8-9)
- Three distinct voices: narrator bm_fable v3 ref (Kokoro speed 1.15; SoX pitch -150 cents, never the phase vocoder), Mr. Sure am_puck (+5 st, formants half-shifted), Proof af_heart. Measure the median pitch of every final line; there must be clear gaps (about 95-120 / 145 / 190 Hz).
- Render extra seeds for fragile lines (short catchphrases, "No.", "Twice."). Use Turbo "Huh... [sigh]" for the deflated huh.
- Rhubarb lip-sync for Mr. Sure and Proof only.
- Master with limit_audio.py, then linear two-pass loudnorm (-14 LUFS, ≤ -1 dBTP); fail on dynamic mode. Silence under the punchline hold.
- New SFX: synthesise in remotion/scripts/make_sfx_v2.py and log them in brand/sound-credits.md.
